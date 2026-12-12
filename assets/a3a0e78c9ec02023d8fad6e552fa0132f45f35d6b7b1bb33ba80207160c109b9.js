

// Game Vibes injects its keyboard bridge before this module runs.
const NAME='noctua';
const inVibes=window.parent!==window && history.state?.vibesBridge===1;
const launchParam=name=>new URLSearchParams(location.hash.slice(1)).get(name);

// Saved data. Storage can fail or hold junk; the game must still run.
const saved = {
  get(key, fallback) { try { const v = JSON.parse(localStorage.getItem(`omarchy-game:${NAME}:${key}`)); return v ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`omarchy-game:${NAME}:${key}`, JSON.stringify(value)); } catch {} },
  remove(key) { try { localStorage.removeItem(`omarchy-game:${NAME}:${key}`); } catch {} },
};

// Seeded randomness, so #seed=1 plays the same round on every run.
const FIXED_SEED = launchParam('seed') !== null;
let _seed = Number(launchParam('seed') ?? Date.now()) >>> 0;
function random() {
  _seed = (_seed + 0x6d2b79f5) >>> 0;
  let t = Math.imul(_seed ^ (_seed >>> 15), _seed | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// Without WebGL nothing can draw, so say so in the window rather than show a title screen that never starts.
let renderer;
try {
  // The main scene has a sampled depth texture. The browser canvas only
  // receives full-screen colour passes and needs no second depth buffer.
  renderer = new THREE.WebGLRenderer({ antialias:false, powerPreference:'high-performance', alpha:false, depth:false });
} catch (error) {
  for (const screen of document.querySelectorAll('.screen, #hud, #utilities, #loader')) screen.remove();
  document.body.insertAdjacentHTML('beforeend', '<div class="screen modal show"><div><h1>NO 3D</h1><p>This game needs WebGL, and the browser could not start it on this computer.</p><p class="dim"></p></div></div>');
  document.querySelector('.screen .dim').textContent = error.message;
  throw error;
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#122235');
const camera = new THREE.PerspectiveCamera(56, innerWidth / innerHeight, 0.025, 2400);
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  resized();
});

// Keys. isHeld() is what is down now. wasPressed() is what went down since it was last asked: once per
// frame for the screens, and once per simulation step inside update(), so a press is never lost or doubled.
const ACTIONS = {
  left: ['ArrowLeft', 'KeyA'], right: ['ArrowRight', 'KeyD'], up: ['ArrowUp', 'KeyW'], down: ['ArrowDown', 'KeyS'],
  action: ['Space', 'Enter'], pause: ['Escape', 'KeyP'], leave: ['KeyQ'], mute: ['KeyM'], help: ['Slash','KeyH'],
  focus:['ShiftLeft','ShiftRight'], fullscreen:['KeyF'], boost:['KeyE'],horizon:['KeyC'],photo:['KeyX'],
};
const _held = new Set(), _pressed = new Set(), _stepPressed = new Set();
let _inStep = false;
const isHeld = action => ACTIONS[action].some(code => _held.has(code));
const wasPressed = action => ACTIONS[action].some(code => (_inStep ? _stepPressed : _pressed).has(code));
const actionCodes=new Set(Object.values(ACTIONS).flat());
addEventListener('keydown',event=>{
  const {code,target}=event;
  if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey)return;
  if(target.matches?.('select, input')&&code!=='Escape')return;
  if(target.closest?.('button')&&ACTIONS.action.includes(code))return;
  if(actionCodes.has(code))event.preventDefault();
  if(!event.repeat){_pressed.add(code);_stepPressed.add(code);}
  _held.add(code);
  _unlockSound();
});
addEventListener('keyup', event => _held.delete(event.code));
addEventListener('blur', () => _held.clear());

// Mouse coordinates are in normalized screen space, +Y up.
const pointer=new THREE.Vector2(),_stepClicks=new Set();
const wasClicked=(button=0)=>_stepClicks.has(button);
renderer.domElement.addEventListener('pointermove',e=>{
  if(state==='playing')pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
});
renderer.domElement.addEventListener('pointerdown',e=>{
  if(state==='playing')_stepClicks.add(e.button);
  _unlockSound();
});
renderer.domElement.addEventListener('contextmenu',event=>event.preventDefault());
document.addEventListener('mousedown',event=>{
  // Leave Space available for takeoff after a mouse click.
  if(event.target.closest('button'))event.preventDefault();
});

// Unlock spatial audio inside a trusted mouse or key gesture.
let _audio=null,_muted=saved.get('muted',false)===true;
function _unlockSound(){
  if(!window.AudioContext)return;
  try{
    _audio??=new AudioContext({latencyHint:'interactive'});
    if(_audio.state==='suspended')_audio.resume().catch(()=>{});
    audio??=createSoundscape(_audio);
  }catch(e){console.warn('Audio unavailable',e.message);}
}

const $ = id => document.getElementById(id);
let state='title',score=0,best=null;
let _helpFrom='title';

// Sustained flight uses SI units. Headings increase clockwise from local north (-Z).
const T = THREE, V3 = T.Vector3, V2 = T.Vector2, PI = Math.PI, TAU = 2 * PI, RAD = PI / 180;
const { sin, cos, pow, abs, sqrt, min, max, exp, atan2, hypot } = Math;
const { clamp, lerp, damp, smoothstep } = T.MathUtils;
const sat = x => clamp(x, 0, 1);
const ease = t => t*t*(3-2*t);
const angleDiff = (a,b) => atan2(sin(b-a),cos(b-a));
const word = n => Math.round(n).toLocaleString('en-US');
const clockText = t => Math.floor(Math.ceil(t)/60)+':'+String(Math.ceil(t)%60).padStart(2,'0');
import media from "./37f96593b9b78e70ddede6601fe6f5b5d36cdb240ef0321d7511e9128b8c3f83.js";
// The atlas and a single hunt have distinct GPU lifetimes. Keep the
// globe images decoded for immediate navigation.
const globeTextures=new Map(),worldTextures=new Map();
function assetBytes(key){
  const encoded=media[key].slice(media[key].indexOf(',')+1);
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(encoded);
  const raw=atob(encoded),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  return bytes;
}
// One WebP per material in the file. On desktops with BPTC support, convert
// opaque landscape and sky maps into native 8-bit-per-pixel BC7 during
// descent. Keep animals, normal maps and cutout edges uncompressed.
const surfaces=new Set(['oak','pine','stone','mountain','meadow','grass','snow','floor','riverbed',
  'sky0','sky1','ice','siding','plank','mansion','shingles','lichenMap','logMap']);

// This function runs in a worker. All the inputs for each level are still
// uncompressed, so errors never propagate down the mip chain.
function packSurfaces(){
  const samples=new Uint8Array(16*3),dots=new Float32Array(16);
  function blocks(p,w,h){
    // Mode 6. One colour line per 4 x 4 block, 16 steps, opaque endpoints.
    const out=new Uint32Array(Math.ceil(w/4)*Math.ceil(h/4)*4);
    let cursor=0;
    for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
      let sr=0,sg=0,sb=0,rr=0,gg=0,bb=0,rg=0,gb=0,br=0,j=0;
      for(let dy=0;dy<4;dy++){
        const row=Math.min(h-1,y+dy)*w;
        for(let dx=0;dx<4;dx++){
          const k=(row+Math.min(w-1,x+dx))*4;
          const r=p[k],g=p[k+1],b=p[k+2];
          samples[j++]=r;samples[j++]=g;samples[j++]=b;
          sr+=r;sg+=g;sb+=b;
          rr+=r*r;gg+=g*g;bb+=b*b;rg+=r*g;gb+=g*b;br+=b*r;
        }
      }
      sr/=16;sg/=16;sb/=16;
      rr-=16*sr*sr;gg-=16*sg*sg;bb-=16*sb*sb;
      rg-=16*sr*sg;gb-=16*sg*sb;br-=16*sb*sr;
      // Power iteration on the covariance matrix. Starting on the
      // strongest channel also handles equal-luminance colour changes.
      let r=0,g=0,b=0;
      if(rr>=gg&&rr>=bb){r=rr;g=rg;b=br;}
      else if(gg>=bb){r=rg;g=gg;b=gb;}
      else {r=br;g=gb;b=bb;}
      const u=r*rr+g*rg+b*br,v=r*rg+g*gg+b*gb,z=r*br+g*gb+b*bb;
      const len=1/Math.sqrt(u*u+v*v+z*z||1);
      r=u*len;g=v*len;b=z*len;
      let lo=0,hi=0;
      for(let i=0;i<16;i++){
        const n=i*3,along=(samples[n]-sr)*r+(samples[n+1]-sg)*g+(samples[n+2]-sb)*b;
        dots[i]=along;
        lo=Math.min(lo,along);hi=Math.max(hi,along);
      }
      let a=0,d=0;
      const scale=15/(hi-lo||1);
      for(let i=0;i<8;i++){
        a|=Math.min(15,((dots[i]-lo)*scale+.5)|0)<<(i*4);
        d|=Math.min(15,((dots[i+8]-lo)*scale+.5)|0)<<(i*4);
      }
      // The anchor has only three bits. Reverse the colour line if needed.
      if(a&8){const swap=lo;lo=hi;hi=swap;a=~a;d=~d;}
      const r0=Math.max(0,Math.min(255,sr+r*lo))>>1,r1=Math.max(0,Math.min(255,sr+r*hi))>>1;
      const g0=Math.max(0,Math.min(255,sg+g*lo))>>1,g1=Math.max(0,Math.min(255,sg+g*hi))>>1;
      const b0=Math.max(0,Math.min(255,sb+b*lo))>>1,b1=Math.max(0,Math.min(255,sb+b*hi))>>1;
      out[cursor++]=64|r0<<7|r1<<14|g0<<21|g1<<28;
      out[cursor++]=g1>>>4|b0<<3|b1<<10|0xfffe0000;
      out[cursor++]=1|(a&7)<<1|(a&~15);
      out[cursor++]=d;
    }
    return new Uint8Array(out.buffer);
  }
  function encode(bitmap){
    let {width,height}=bitmap;
    const canvas=new OffscreenCanvas(width,height);
    const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
    ctx.setTransform(1,0,0,-1,0,height);ctx.drawImage(bitmap,0,0);
    const pixels=ctx.getImageData(0,0,width,height).data;
    const levels=[];
    for(;;){
      levels.push({width,height,data:blocks(pixels,width,height)});
      if(width===1&&height===1)return levels;
      const w=Math.max(1,width>>1),h=Math.max(1,height>>1);
      // Each texel covers its entire patch of the previous level.
      // A centre sample of 3 x 3 would throw away eight of nine texels.
      // Use the fast 2 x 2 box for even dimensions. Only the last few
      // levels of a non-power-of-two image need fractional coverage.
      if(width===2*w&&height===2*h){
        const stride=width*4;
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const top=(2*y*width+2*x)*4,base=(y*w+x)*4;
          for(let j=0;j<3;j++){
            const t=top+j,b=t+stride;
            pixels[base+j]=(pixels[t]+pixels[t+4]+pixels[b]+pixels[b+4])*.25;
          }
        }
      }else{
        const dx=width/w,dy=height/h;
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const left=x*dx,right=(x+1)*dx,top=y*dy,bottom=(y+1)*dy;
          let r=0,g=0,b=0;
          for(let sy=Math.floor(top);sy<bottom;sy++)for(let sx=Math.floor(left);sx<right;sx++){
            const area=(Math.min(right,sx+1)-Math.max(left,sx))*(Math.min(bottom,sy+1)-Math.max(top,sy));
            const i=(sy*width+sx)*4;
            r+=pixels[i]*area;g+=pixels[i+1]*area;b+=pixels[i+2]*area;
          }
          const i=(y*w+x)*4,inv=1/(dx*dy);
          pixels[i]=r*inv;pixels[i+1]=g*inv;pixels[i+2]=b*inv;
        }
      }
      width=w;height=h;
    }
  }
  self.onmessage=({data:{id,bitmap}})=>{
    try{
      const levels=encode(bitmap);
      self.postMessage({id,levels},levels.map(m=>m.data.buffer));
    }catch{self.postMessage({id});}
    finally{bitmap.close();}
  };
}

let surfaceWorker=null,packingDisabled=false,packId=0;
const packingJobs=new Map();
function closeSurfaceWorker(){
  surfaceWorker?.terminate();surfaceWorker=null;
  for(const finish of packingJobs.values())finish(null);
  packingJobs.clear();
}
async function packTexture(name,image,map){
  if(packingDisabled||!name.startsWith('world/')||!surfaces.has(name.slice(6))||
     !renderer.extensions.has('EXT_texture_compression_bptc')||
     typeof OffscreenCanvas!=='function'||typeof createImageBitmap!=='function'||typeof Worker!=='function')return;
  // Worker or canvas access can be blocked in a local file viewer. The
  // decoded WebP is already a usable texture if any part of packing fails.
  try{
    if(!surfaceWorker){
      const program='('+packSurfaces.toString()+')()';
      const url=URL.createObjectURL(new Blob([program],{type:'text/javascript'}));
      try{surfaceWorker=new Worker(url);}finally{URL.revokeObjectURL(url);}
      surfaceWorker.onmessage=({data:{id,levels}})=>{
        packingJobs.get(id)?.(levels);
        packingJobs.delete(id);
      };
      surfaceWorker.onerror=event=>{
        event.preventDefault();packingDisabled=true;closeSurfaceWorker();
      };
    }
    const worker=surfaceWorker,bitmap=await createImageBitmap(image);
    if(worker!==surfaceWorker){bitmap.close();return;}
    const id=packId++;
    const ready=new Promise(resolve=>packingJobs.set(id,resolve));
    worker.postMessage({id,bitmap},[bitmap]);
    const levels=await ready;
    if(!levels)return;
    // Preserve the Texture reference already bound in each material.
    map.image={width:image.naturalWidth,height:image.naturalHeight};
    map.isCompressedTexture=true;
    map.format=T.RGBA_BPTC_Format;
    map.mipmaps=levels;map.flipY=map.generateMipmaps=false;
  }catch{
    packingDisabled=true;closeSurfaceWorker();
  }
}

function texture(name,repeat=true,anisotropy=1) {
  const textures=name.startsWith('globe/')?globeTextures:worldTextures;
  if (!textures.has(name)) {
    // Orbit uses the colours of individual stars. From within the valley
    // only their intensity is sampled. Share the decoded image in RAM.
    const stars=name==='world/stars'?globeTextures.get('globe/stars'):null;
    const data=media[name];
    if(!data&&!stars) throw new Error('Missing texture '+name);
    const im = stars?stars.map.image:new Image();
    const map = new T.Texture(im);
    map.name=name;
    if(stars||['globe/night','globe/clouds','world/moon','world/inclusions'].includes(name))map.format=T.RedFormat;
    // Rock relief uses only the two slope components.
    if(name==='world/stoneN')map.format=T.RGFormat;
    if (repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
    map.anisotropy=min(renderer.capabilities.getMaxAnisotropy(),anisotropy);
    if(!stars)im.src=data;
    const ready=(stars?.ready??im.decode()).then(async()=>{
      if(textures===worldTextures&&textures.get(name)?.map===map)await packTexture(name,im,map);
      map.needsUpdate=true;
      return map;
    });
    textures.set(name,{map,ready});
  }
  return textures.get(name).map;
}
const waitTextures = cache => Promise.all([...cache.values()].map(x=>x.ready));
function releaseTextures(cache){
  for(const {map} of cache.values())map.dispose();
}
function sequence(seed) {
  return () => {
    seed = (Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
}
function quad(shader, uniformValues) {
  const uniforms={};
  for(const [name,value] of Object.entries(uniformValues)) uniforms[name]={value};
  const material=new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,vertexShader:`
    varying vec2 vUv;
    void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}
  `,fragmentShader:'varying vec2 vUv;\n'+shader});
  const mesh = new T.Mesh(new T.PlaneGeometry(2,2),material);
  mesh.frustumCulled=false;
  return mesh;
}
const locations=[
  {name:'Blue Ridge',country:'United States',owl:'American barn owl',lat:35.62,lon:-82.24,center:[-40,39],seed:4401},
  {name:'Lapland',country:'Finland',owl:'Snowy owl',lat:67.8,lon:25.85,center:[-18,53],seed:9261}
];
let region = saved.get('region',0)===1 ? 1 : 0;
let place = locations[region];
const preset = {
  ultra:{maxPixels:8294400,ratio:2,minRatio:1.25,detail:1},
  regular:{maxPixels:1474560,ratio:1,minRatio:.5,detail:.65}
};
const settings = {quality:'ultra',resolution:'auto',steering:'both',sensitivity:100,volume:70,motion:matchMedia('(prefers-reduced-motion:reduce)').matches?'reduced':'full',tips:true};
const userPrefs=saved.get('settings',{});
for(const name of Object.keys(settings)) {
  const el=$(name);
  if(typeof userPrefs[name]===typeof settings[name]) {
    if(el.type==='checkbox') settings[name]=userPrefs[name];
    else {el.value=userPrefs[name]; if(el.value!=='')settings[name]=el.type==='range'? +el.value:el.value;}
  }
  if(el.type==='checkbox') el.checked=settings[name]; else el.value=settings[name];
  el.addEventListener('input',()=>{
    settings[name]=el.type==='checkbox'?el.checked:el.type==='range'? +el.value:el.value;
    saved.set('settings',settings);
    if(name==='quality') {syncQuality();resized();refreshQuality();}
    if(name==='resolution'){world?.resize();displayRenderer();}
    if(name==='volume'&&settings.volume>0&&_muted) muteGame();
  });
}
const reduced = () => settings.motion==='reduced';
let elapsed=0, introZoom=0, ready=false, uiMode='';
const gameScoreKey=(id=region)=>'record-'+id;
function loadBest() {
  document.querySelectorAll('.place').forEach(button=>{
    const id=Number(button.dataset.region);
    const score=saved.get(gameScoreKey(id),null);
    const value=Number.isSafeInteger(score)&&score>0?score:null;
    if(id===region)best=value;
    const label=button.querySelector('.record');
    label.textContent=value?'Best '+word(value):'';
    label.hidden=!value;
  });
  $('best').textContent=best===null?'—':word(best);
}

function syncQuality(){
  $('resolution').parentElement.hidden=settings.quality!=='ultra';
  document.querySelectorAll('[data-quality]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.quality===settings.quality));
}
function setQuality(q) {
  if(!preset[q])return;
  $('quality').value=q;$('quality').dispatchEvent(new Event('input'));
}

// A browser can issue callbacks at 60 Hz while the GPU is still processing
// images from seconds ago. Allow one frame to be prepared while the previous
// one finishes. Zero-timeout polls never block input or the simulation.
function makeFrameQueue(gl){
  const pending=[];
  let enabled=true;
  function ready(){
    while(pending.length){
      const result=gl.clientWaitSync(pending[0],0,0);
      if(result===gl.TIMEOUT_EXPIRED)break;
      gl.deleteSync(pending.shift());
      if(result===gl.WAIT_FAILED)enabled=false;
    }
    return pending.length<2;
  }
  function submit(){
    if(!enabled)return;
    const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    if(fence)pending.push(fence);
    else enabled=false;
  }
  // A lost context invalidates every old fence.
  function reset(){pending.length=0;enabled=true;}
  return {ready,submit,reset};
}

// Keep the presentation canvas and the photo sensor at the selected
// resolution. Only the 3D scene and its intermediate passes can scale.
function makeSceneResolution(){
  let levels=[],level=0,floor=0;
  let stamp=null,stable=0,trial=0,pressure=false;
  let count=0,span=0,slow=0,severe=0,fast=0,shortest=Infinity,longest=0,deferred=0;
  function clear(){
    count=span=slow=severe=fast=longest=deferred=0;shortest=Infinity;
  }
  function reset(width,height,adaptive){
    levels=[{width,height}];level=floor=0;stamp=null;stable=trial=0;pressure=false;clear();
    if(!adaptive)return;
    // Preserve aspect ratio on wide and high-density screens. A small
    // window already below the 1080p pixel budget always stays full size.
    let previous=width*height;
    for(const pixels of [3200*1800,2560*1440,1920*1080]){
      if(pixels>previous*.88)continue;
      const ratio=Math.sqrt(pixels/(width*height));
      levels.push({width:Math.max(1,Math.round(width*ratio)),height:Math.max(1,Math.round(height*ratio))});
      previous=pixels;
    }
  }
  function sample(time,active,backlog=false){
    if(levels.length<2)return;
    const ms=time-stamp;
    const valid=active&&stamp!==null&&ms>0&&ms<400;
    stamp=active?time:null;
    if(!valid){clear();stable=0;pressure=false;return;}
    span+=ms;count++;deferred+=+backlog;
    slow+=+(ms>24);severe+=+(ms>42);fast+=+(ms<19);
    shortest=Math.min(shortest,ms);longest=Math.max(longest,ms);
    if(span<1250||count<10)return;
    // Ignore isolated stalls, screenshots and a steady 30 Hz display.
    // A second reduction requires another full window of slow frames.
    const locked=shortest>31.5&&longest<34.8&&deferred<count*.2;
    const strained=!locked&&slow>=count*.35;
    if(strained&&(pressure||severe>=count*.20)&&level+1<levels.length){
      if(trial>0)floor=level+1;
      const drop=severe>=count*.5&&levels[level].width*levels[level].height>6500000?2:1;
      level=Math.min(level+drop,levels.length-1);
      stable=trial=0;pressure=false;
    }else{
      pressure=strained;
      trial=Math.max(0,trial-span);
      stable=fast>=count*.94?stable+span:0;
      // Try a higher resolution after sustained headroom. If it stalls
      // again, avoid oscillating across the same limit during this hunt.
      if(level>floor&&stable>=10000){
        level--;stable=0;trial=5000;
      }
    }
    clear();
  }
  return {reset,sample,get live(){return levels[level];},get full(){return levels[0];}};
}

// The Earth and its pins share one inverse orthographic projection. Light and
// cloud rotation are independent, so the terminator moves across the terrain.
const earthShader = `
  uniform sampler2D uDay,uNight,uCloud,uStars;
  uniform vec2 uScreen,uCenter;
  uniform float uRadius,uTime;
  uniform mat3 uBasis;
  uniform float uPortrait;
  const float pi=3.14159265;
  float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  vec2 globeUV(vec3 v){
    return vec2(atan(v.x,v.z)/(2.*pi),asin(clamp(v.y,-1.,1.))/pi)+.5;
  }
  vec3 space(vec2 p){
    vec2 s=(p-.5)*vec2(uScreen.x/uScreen.y,1.);
    vec2 starUV=mat2(.954,-.299,.299,.954)*s*vec2(.325,.54)+vec2(.665,.55);
    starUV.x+=uTime*.00022;
    vec3 stars=texture2D(uStars,starUV).rgb;
    vec3 haze=texture2D(uStars,starUV,3.).rgb;
    float milky=smoothstep(.03,.25,dot(haze,vec3(.36,.44,.2)));
    vec3 dust=vec3(.007,.021,.042)+vec3(.034,.076,.12)*exp(-2.*length(s));
    dust+=mix(vec3(.09,.25,.47),vec3(.36,.42,.48),milky)*haze*.76;
    dust+=pow(max(stars-.56*haze,0.),vec3(1.32))*vec3(.68,.82,1.)*1.45;
    vec2 point=p*uScreen/68.;
    float rnd=hash(floor(point)); vec2 offset=fract(point)-.15-.7*vec2(hash(floor(point)+11.),hash(floor(point)+21.));
    float d=length(offset)*68.;
    float spark=smoothstep(.84,1.,rnd);
    dust+=vec3(.72,.84,1.)*spark*(exp(-d*d*1.2)+.09*exp(-d*.19))*(.8+.2*sin(uTime*1.5+rnd*670.));
    return dust;
  }
  void main(){
    vec2 p=(vUv*uScreen-uCenter)/uRadius;
    float r=length(p);
    float inside=1.-smoothstep(1.-1.1/uRadius,1.+.4/uRadius,r);
    vec3 light=normalize(vec3(.52,.87,-.43));
    vec3 n=vec3(p,sqrt(max(0.,1.-dot(p,p))));
    float sun=dot(n,light);
    float day=smoothstep(-.18,.29,sun);
    float dawn=smoothstep(-.46,.05,sun);
    float atmoLight=clamp(dot(normalize(p+vec2(.0001)),light.xy),0.,1.);
    vec3 outColor=vec3(0.);
    if(inside<1.){
      outColor=space(vUv);
      float edge=max(0.,r-1.);
      vec3 glow=mix(vec3(.025,.088,.19),vec3(.145,.415,.79),pow(atmoLight,2.));
      outColor+=glow*(exp(-edge*43.)+.43*exp(-edge*9.));
      outColor+=pow(atmoLight,7.)*vec3(.63,.80,1.)*exp(-edge*152.);
      outColor+=pow(atmoLight,38.)*vec3(.33,.43,.49)*exp(-edge*5.7);
    }
    if(inside>0.){
      vec3 world=uBasis*n;
      vec2 uv=globeUV(world);
      vec2 cuv=uv+vec2(uTime*.0004,0.);
      vec3 land=texture2D(uDay,uv).rgb;
      float ocean=smoothstep(.045,.175,land.b-land.r);
      float terrain=dot(land,vec3(.39,.50,.11));
      float cap=1.-smoothstep(.399,.495,abs(uv.y-.5));
      float cloud=texture2D(uCloud,cuv).r*cap;
      float shadow=texture2D(uCloud,cuv+vec2(.0011,.0017)).r*cap;
      float cloudRelief=clamp((cloud-shadow)*.9+.5,.05,1.);
      float facing=max(.0,sun);
      vec3 night=vec3(.009,.028,.064)+mix(vec3(.285,.455,.65)*pow(terrain,.91),vec3(.014,.04,.075)+terrain*.035,ocean);
      vec3 colorDay=mix(land*vec3(.91,.94,.94)+vec3(.015,.038,.085),vec3(.019,.088,.17)+land*vec3(.15,.4,.55),ocean);
      colorDay*=mix(.61,1.13,sqrt(facing));
      vec3 rock=mix(night,colorDay,day);
      rock+=vec3(.012,.052,.105)*dawn*(1.-day);
      float lights=texture2D(uNight,uv).r;
      float cityGlow=texture2D(uNight,uv,2.35).r;
      float haze=texture2D(uNight,uv,4.9).r;
      float wattage=max(0.,lights-.03)*1.66;
      vec3 street=mix(vec3(1.,.48,.16),vec3(1.,.87,.61),min(1.,wattage*.77));
      vec3 cities=street*(wattage+.64*max(0.,cityGlow-.05)+.73*max(0.,haze-.062));
      cities*=1.-smoothstep(-.12,.33,sun);
      vec3 clouds=mix(vec3(.14,.245,.36),vec3(.88,.913,.972)*(.69+.42*sqrt(facing)),day);
      clouds*=.68+.61*cloudRelief;
      vec3 planet=mix(rock*(1.-.43*day*shadow),clouds,cloud*(.48+.51*day));
      planet+=cities*(1.-.64*cloud);
      float fres=1.-max(0.,n.z);
      float rimStrength=pow(fres,2.5);
      vec3 atmColor=mix(vec3(.03,.105,.23),vec3(.13,.49,.96),dawn);
      planet=planet*mix(1.,.60,rimStrength)+atmColor*(.14*fres+rimStrength*.9);
      planet+=pow(fres,8.)*vec3(.76,.88,1.)*pow(atmoLight,4.);
      planet+=vec3(.38,.45,.46)*pow(atmoLight,42.)*pow(fres,1.6);
      outColor=mix(outColor,planet,inside);
    }
    float vignette=smoothstep(.32,.76,length(vUv-.5));
    float dim=mix(smoothstep(.18,.56,vUv.x),smoothstep(.24,.54,vUv.y),uPortrait);
    outColor*=mix(.58,1.,dim)*(1.-vignette*.6);
    outColor+=vec3(.012,.022,.035)*(1.-dim);
    outColor+=(hash(gl_FragCoord.xy)-.5)/255.;
    gl_FragColor=vec4(outColor,1.);
  }
`;
let globe;
function makeGlobe(){
  const basis=new T.Matrix3(), east=new V3(),front=new V3(),north=new V3(), center=new V2();
  const globeScene=new T.Scene(), projection=new T.OrthographicCamera(-1,1,1,-1,.1,2);
  const surface=quad(earthShader,{
    uDay:texture('globe/day'),uNight:texture('globe/night'),uCloud:texture('globe/clouds'),
    uStars:texture('globe/stars'),uTime:0,uScreen:new V2(),uCenter:center,uRadius:1,uBasis:basis,uPortrait:0
  });
  globeScene.add(surface);
  const u=surface.material.uniforms;
  const pins=[...document.querySelectorAll('#pins .pin')];
  const ll=(lon,lat)=>new V3(sin(lon*RAD)*cos(lat*RAD),sin(lat*RAD),cos(lon*RAD)*cos(lat*RAD));
  const points=locations.map(loc=>ll(loc.lon,loc.lat));
  const initial=place.center;
  let zoom=1,toZoom=1,lon=initial[0],lat=initial[1],toLon=lon,toLat=lat,drag=null,vx=0,vy=0,radius=1;
  const canvas=renderer.domElement;
  const canDrag=()=>state==='title' && ready;
  function stop(){drag=null;document.body.classList.remove('isDragging');}
  canvas.addEventListener('pointerdown',e=>{
    if(!canDrag()||e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,originX:e.clientX,originY:e.clientY,id:e.pointerId};
    toLon=lon;toLat=lat;vx=vy=0;
    document.body.classList.add('isDragging');
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag || !canDrag() || drag.id!==e.pointerId) return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    toLon-=dx*69/radius;toLat=clamp(toLat+dy*68/radius,-78,82);
    vx=-dx*59/radius;vy=dy*56/radius;
    drag.x=e.clientX;drag.y=e.clientY;
  });
  canvas.addEventListener('pointerup',e=>{
    if(!drag||!canDrag()) return stop();
    if(hypot(e.clientX-drag.originX,e.clientY-drag.originY)<5){
      const x=(e.clientX-center.x)/radius,y=(innerHeight-e.clientY-center.y)/radius;
      if(hypot(x,y)<1) {
        const w=new V3(x,y,sqrt(1-x*x-y*y)).applyMatrix3(basis);
        const near=points.map(p=>p.distanceTo(w));
        if(min(...near)<.44) selectPlace(near[0]<near[1]?0:1);
      }
    }
    stop();
  });
  canvas.addEventListener('lostpointercapture',stop);
  canvas.addEventListener('wheel',e=>{
    if(!canDrag())return;
    e.preventDefault();toZoom=clamp(toZoom*exp(-e.deltaY*.00115),.8,1.85);
  },{passive:false});
  function target(instant=false) {
    stop();
    vx=vy=0;
    toLon=lon+angleDiff(lon*RAD,place.center[0]*RAD)/RAD;
    toLat=place.center[1];toZoom=1;
    if(instant||reduced()){lon=toLon;lat=toLat;zoom=1;}
  }
  function update(dt,t) {
    if(!drag){
      toLon+=vx*min(2,dt*28);toLat=clamp(toLat+vy*min(2,dt*28),-78,82);
      vx*=exp(-7*dt);vy*=exp(-7*dt);
    }
    const w=innerWidth,h=innerHeight,portrait=w/h<.901;
    const speed=drag?28:5.3, z=ease(sat(t));
    lon=damp(lon,toLon,speed,dt);lat=damp(lat,toLat,speed,dt);
    zoom=damp(zoom,toZoom,7,dt);
    const lonR=lon*RAD+z*angleDiff(lon*RAD,place.lon*RAD);
    const latR=lerp(lat,place.lat,z)*RAD;
    east.set(cos(lonR),0,-sin(lonR));front.set(sin(lonR)*cos(latR),sin(latR),cos(lonR)*cos(latR));
    north.crossVectors(front,east);
    basis.set(east.x,north.x,front.x,east.y,north.y,front.y,east.z,north.z,front.z);
    const x=portrait?w*.5:w*(w/h<1.334||w<660?.727:.696),y=h*(portrait?.628:.494);
    center.set(lerp(x,w*.5,z),lerp(y,h*.5,z));
    radius=zoom*(portrait?min(w*.42,h*.202):min(w*(w/h<1.334||w<660?.237:.282),h*.467))*exp(z*z*1.85);
    u.uScreen.value.set(w,h);u.uRadius.value=radius;u.uTime.value=elapsed;u.uPortrait.value=portrait?1:0;
    for(let i=0;i<2;i++){
      const p=points[i],px=center.x+p.dot(east)*radius,py=h-center.y-p.dot(north)*radius;
      if(t>0&&i===region){
        const dest=$('descent');
        const k=ease(sat((t-.53)/.32));
        const x=lerp(px,w*.5,k),y=lerp(py,h*.46,k);
        dest.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
        dest.style.opacity=p.dot(front)>.08&&t>.04?1:0;
      }
      const vis=p.dot(front)>.015 && (portrait?py<h*.84:px>w*.39) && px<w-15 && py>14 && py<h-28;
      pins[i].style.transform='translate3d('+px.toFixed(2)+'px,'+py.toFixed(2)+'px,0)';
      pins[i].style.opacity=vis?1:0;
      pins[i].style.pointerEvents=vis?'auto':'none';
      pins[i].tabIndex=vis?0:-1;
    }
  }
  function release(){surface.material.dispose();surface.geometry.dispose();}
  return {update,target,stop,release,visible:true,
    hide(){
      if(!this.visible)return;
      this.visible=false;
      // Three restores these textures from their source images when the
      // player next opens the atlas.
      releaseTextures(globeTextures);
    },
    render:()=>renderer.render(globeScene,projection)
  };
}
function selectPlace(i,instant=false) {
  region=i;
  place=locations[i];
  if(!instant)audio?.effect('location');
  loadBest();
  if(!FIXED_SEED)saved.set('region',i);
  $('destination').textContent=place.name;
  const coord=(value,pos,neg)=>abs(value).toFixed(2)+'° '+(value>=0?pos:neg);
  $('coordinates').textContent=coord(place.lat,'N','S')+'  ·  '+coord(place.lon,'E','W');
  document.querySelectorAll('[data-region]').forEach(el=>{
    const active=+el.dataset.region===i;
    el.classList.toggle(el.classList.contains('place')?'selected':'chosen',active);
    el.setAttribute('aria-pressed',active);
    const art=media['ui/location'+el.dataset.region];
    if(art&&el.classList.contains('place'))el.style.setProperty('--art','url('+art+')');
  });
  document.querySelectorAll('.current').forEach(el=>el.textContent=place.name+'  ·  '+place.country);
  globe.target(instant);
}

// Shared geometry tools. Batch static scenery into a handful of indexed meshes.
const Y = new V3(0,1,0), X = new V3(1,0,0), Z = new V3(0,0,1);
// Pack unit vectors and bounded material attributes once, keeping
// position and simulation data in full precision.
function unitNormals(values){
  const packed=new Int16Array(values.length);
  for(let i=0;i<values.length;i++)packed[i]=Math.round(32767*values[i]);
  return new T.BufferAttribute(packed,3,true);
}
function halfAttribute(values,size){
  const packed=new Uint16Array(values.length);
  for(let i=0;i<values.length;i++)packed[i]=T.DataUtils.toHalfFloat(values[i]);
  return new T.Float16BufferAttribute(packed,size);
}
class Batch {
  constructor() {
    this.p=[]; this.n=[]; this.uv=[]; this.c=[]; this.i=[];
  }
  vertex(x,y,z,nx,ny,nz,u,v,r=1,g=1,b=1) {
    const id=this.p.length/3;
    this.p.push(x,y,z);this.n.push(nx,ny,nz);this.uv.push(u,v);this.c.push(r,g,b);
    return id;
  }
  quad(a,b,c,d) { this.i.push(a,b,d,b,c,d); }
  face(a,b,c,d,col=[1,1,1],u=1,v=1) {
    const n = new V3().subVectors(b,a).cross(new V3().subVectors(d,a)).normalize();
    const k=this.vertex(a.x,a.y,a.z,n.x,n.y,n.z,0,0,...col);
    this.vertex(b.x,b.y,b.z,n.x,n.y,n.z,u,0,...col);
    this.vertex(c.x,c.y,c.z,n.x,n.y,n.z,u,v,...col);
    this.vertex(d.x,d.y,d.z,n.x,n.y,n.z,0,v,...col);
    this.quad(k,k+1,k+2,k+3);
  }
  box(center,size,col,yaw=0,u=1,v=1) {
    const pt=(x,y,z)=>new V3(x*size[0]/2,y*size[1]/2,z*size[2]/2).applyAxisAngle(Y,yaw).add(center);
    const a=pt(-1,-1,1),b=pt(1,-1,1),c=pt(1,1,1),d=pt(-1,1,1);
    const e=pt(-1,-1,-1),f=pt(1,-1,-1),g=pt(1,1,-1),h=pt(-1,1,-1);
    this.face(a,b,c,d,col,u,v);this.face(f,e,h,g,col,u,v);
    this.face(b,f,g,c,col,u,v);this.face(e,a,d,h,col,u,v);
    this.face(d,c,g,h,col,u,v);this.face(e,f,b,a,col,u,v);
  }
  // A generalized cylinder with parallel-transport frames along its spine.
  tube(points,radii,segments=8,col=[1,1,1],roughness=0,uvScale=1,cap=true) {
    let a=this.p.length/3,last=null,axis=new V3(),d=new V3(),e=new V3(),p=new V3();
    let v=0;
    for(let j=0;j<points.length;j++){
      const pt=points[j],rad=radii[j];
      axis.subVectors(points[min(j+1,points.length-1)],points[max(0,j-1)]).normalize();
      if(!j)d.crossVectors(axis,abs(axis.z)<.96?Z:Y).normalize();
      else {d.addScaledVector(axis,-d.dot(axis)).normalize();v+=last.distanceTo(pt)*uvScale;}
      e.crossVectors(axis,d);
      last=pt;
      for(let k=0;k<=segments;k++){
        const t=k/segments*TAU;
        p.copy(d).multiplyScalar(cos(t)).addScaledVector(e,sin(t));
        const rr=rad*(1+roughness*(sin(t*5+j*.3)+.7*sin(t*11+j*.2)+.6*cos(t*17-j*.7)));
        const index=this.vertex(pt.x+p.x*rr,pt.y+p.y*rr,pt.z+p.z*rr,p.x,p.y,p.z,k/segments*max(.2,radii[0]*uvScale*TAU),v,...col);
        if(j&&k)this.quad(index-segments-2,index-segments-1,index,index-1);
      }
    }
    if(cap) {
      const b=this.p.length/3-segments-1;
      for(let i=1;i<segments-1;i++)this.i.push(a,a+i+1,a+i,b,b+i,b+i+1);
    }
  }
  geometry(smooth=false) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2));
    g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));
    g.setIndex(this.i);
    if(smooth)g.computeVertexNormals();
    return g;
  }
}
function addInstances(geometry,mat,rows,stride,attrs,count=rows.length/stride) {
  const geo = new T.InstancedBufferGeometry();
  geo.index=geometry.index;
  for(const [key,a] of Object.entries(geometry.attributes))geo.setAttribute(key,a);
  const data=new T.InstancedInterleavedBuffer(Float32Array.from(rows),stride);
  let offset=0;
  for(const [name,size] of attrs){geo.setAttribute(name,new T.InterleavedBufferAttribute(data,size,offset));offset+=size;}
  geo.instanceCount=count;
  const mesh=new T.Mesh(geo,mat);
  mesh.frustumCulled=false;
  return mesh;
}
// Cull whole instances against the latest camera frustum. Expand by the
// allowed movement and rotation between rebuilds, plus the plant's radius.
function makeVisibility(){
  const last=new V3(1e5,0,0),rotation=new T.Quaternion(),vp=new T.Matrix4();
  const volume=new T.Frustum(),sphere=new T.Sphere();
  let lens=0,aspect=0,quality='';
  function changed(){
    if(last.distanceToSquared(camera.position)<1.7**2 &&
       abs(rotation.dot(camera.quaternion))>.99838 && abs(lens-camera.fov)<4.25 &&
       aspect===camera.aspect && quality===settings.quality)return false;
    lens=camera.fov;aspect=camera.aspect;quality=settings.quality;
    last.copy(camera.position);rotation.copy(camera.quaternion);
    volume.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    return true;
  }
  function visible(x,y,z,radius,distance,mirrored=false){
    sphere.radius=radius+1.86+distance*.17;
    sphere.center.set(x,y,z);
    if(volume.intersectsSphere(sphere))return true;
    if(!mirrored)return false;
    sphere.center.y=-y;
    return volume.intersectsSphere(sphere);
  }
  return {changed,visible};
}
// Small, pre-quantized scans. Positions are in metres with 13 fractional
// bits. The two UV components use a little headroom for UVs outside [0, 1].
function readModel(name){
  const bytes=assetBytes(name);
  const count=new DataView(bytes.buffer).getUint32(0,true);
  const data=new Int16Array(bytes.buffer,4,count*8);
  const geo=new T.BufferGeometry();
  for(const [key,stride,first,scale] of [['position',3,0,8192],['normal',3,3,32767],['uv',2,6,30000]]){
    const a=new Float32Array(count*stride);
    for(let i=0;i<count;i++)for(let j=0;j<stride;j++)a[i*stride+j]=data[i*8+first+j]/scale;
    geo.setAttribute(key,new T.BufferAttribute(a,stride));
  }
  geo.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer,4+count*16),1));
  return geo;
}
function hash2(x,z) {
  let n=Math.imul(x,374761393)+Math.imul(z,668265263)|0;
  n=Math.imul(n^(n>>>13),1274126177);
  return ((n^(n>>>16))>>>0)/4294967296;
}
function noise2(x,z) {
  const i=Math.floor(x),j=Math.floor(z);
  const a=ease(x-i),b=ease(z-j);
  return lerp(lerp(hash2(i,j),hash2(i+1,j),a),lerp(hash2(i,j+1),hash2(i+1,j+1),a),b);
}
function fbm(x,z,n=5) {
  let f=.52,sum=0;
  for(let i=0;i<n;i++){
    sum+=f*(noise2(x,z)-.5);
    const q=x*1.75+z*1.053+8.1;z=1.75*z-1.053*x+4.7;x=q;f*=.51;
  }
  return sum;
}
function makeLand(snow) {
  const offset = snow?62.19:0;
  const creek=z=>snow?-32+21*cos(z*.030+1.5)-z*.09+7*sin(.066*z):27+13*sin(.061*z+.54)+.06*z+3*sin(z*.105);
  const width=z=>snow?10+18*exp(-((z-7)**2)/3800)+1.7*cos(.079*z):4.6+3.9*exp(-((z+126)**2)/1720)+.85*sin(.124*z);
  const waterDist=(x,z)=>abs(x-creek(z))-width(z)-1.9*fbm(x*.17+1,z*.155,3);
  const path=z=>snow?16.5+3.6*sin(.056*z+2.14)+1.8*cos(.1*z)-.069*z:10+10*sin(z*.045+.3)+5*sin(z*.026);
  const ridge=(x,z)=>max(abs(x),abs(z));
  function height(x,z){
    const r=hypot(x,z),rs=ridge(x,z);
    if(rs>240){
      const high=fbm(x*.0054+offset+20,z*.0054+52,7);
      const spur=abs(fbm(x*.008+6,z*.008,6));
      const a=clamp((r-220)/650,0,1);
      const peaks=pow(max(0,high+.34-spur*.43),1.22);
      const mountain=9+(snow?1.1:1)*((r-150)*(.053+peaks*.20)+14*spur+sin(a*13)*8);
      if(rs>=300)return mountain;
      return lerp(inner(x,z,r),mountain,smoothstep(rs,240,300));
    }
    return inner(x,z,r);
  }
  function inner(x,z,r){
    const d=waterDist(x,z);
    const h=fbm(x*.0138+offset,z*.0143,5);
    const rolling=2.5+4.8*h+1.14*sin((x+z)*.036)+.4*cos(z*.041);
    const drifts=snow?1.4*abs(fbm(x*.048,z*.048,4)):.3*fbm(x*.096,z*.096,3);
    const slopes=smoothstep(r,95,295)*(9+31*abs(fbm(x*.01+31,z*.011+offset,5))+11*h);
    const mound=4.2*exp(-(x*x*.00072+(z-91)**2*.00136));
    const raw=max(.74,rolling+drifts+slopes+mound);
    const bank=lerp(.15+.48*max(0,h),raw,smoothstep(d,0,17+6*abs(h)));
    return lerp(-1.3,bank,smoothstep(d,-3.8,.7));
  }
  const ground=(x,z)=>max(0,height(x,z));
  function cover(x,z){
    const f=fbm(x*.022+offset+37,z*.025,4);
    const edge=smoothstep(hypot(x,z),55,210);
    const gaps=.4+.35*sin(z*.048+x*.03)+.27*cos(x*.063-z*.021);
    const glade=1-smoothstep(abs(x+5+14*sin(z*.042)),14,42);
    const homestead=1-smoothstep(hypot(x-60,z+48),39,63);
    const clear=1-smoothstep(abs(x-path(z)),2,15);
    return sat((f+.17+.29*edge-.23*glade-.28*homestead-.23*clear+.13*gaps)*1.35);
  }
  return {height,ground,waterDist,creek,width,cover,path};
}

// Generate the same metric terrain in a worker and in the synchronous
// fallback. Only typed arrays cross the worker boundary. All tile edges
// share vertex normals, including those on the stepped mountain rings.
function terrainData(snow){
  const land=makeLand(snow);
  function grid(span,count,hole,block){
    const step=span/count,n=count+1;
    const p=new Float32Array(n*n*3),c=new Float32Array(p.length);
    const inside=span<600;
    for(let j=0;j<n;j++){
      for(let i=0;i<n;i++){
        const x=i*step-span*.5,z=j*step-span*.5,k=j*n+i,b=k*3;
        // Retain a narrow apron inside the hole so curvature, slope
        // and exposure samples near the rim never hit missing heights.
        if(hole>0 && max(abs(x),abs(z))<hole-33*step) continue;
        const h=land.height(x,z);
        p[b]=x;p[b+1]=h;p[b+2]=z;

        c[b]=inside?land.cover(x,z):.73;
        c[b+1]=inside?land.waterDist(x,z):99;
        c[b+2]=inside?min(42,abs(x-land.path(z))):42;
      }
    }

    const index=new Uint32Array(count*count*6),normals=new Float32Array(p.length);
    const parts=[];
    let cursor=0;
    for(let row=0;row<count;row+=block)for(let col=0;col<count;col+=block){
      let start=cursor,low=Infinity,high=-Infinity;
      for(let j=row;j<row+block;j++)for(let i=col;i<col+block;i++){
        const x=(i+.5)*step-span*.5,z=(j+.5)*step-span*.5;
        // Leave the first row of cells for the join to the finer grid.
        if(hole&&max(abs(x),abs(z))<hole+step)continue;
        const k=j*n+i;
        index[cursor++]=k;index[cursor++]=k+n;index[cursor++]=k+1;
        index[cursor++]=k+n;index[cursor++]=k+n+1;index[cursor++]=k+1;
        const a=p[k*3+1],b=p[(k+n)*3+1],e=p[(k+1)*3+1],f=p[(k+n+1)*3+1];
        low=min(low,a,b,e,f);high=max(high,a,b,e,f);
      }
      if(cursor===start)continue;
      const half=block*step*.5;
      parts.push({start,count:cursor-start,x:col*step+half-span*.5,y:(high+low)*.5,
        z:row*step+half-span*.5,r:sqrt(half*half*2+(high-low)**2*.25)});
    }
    for(let i=0;i<cursor;i+=3){
      const a=3*index[i],b=3*index[i+1],d=3*index[i+2];
      const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
      const u=p[d]-p[a],v=p[d+1]-p[a+1],w=p[d+2]-p[a+2];
      const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
      for(let j=i;j<i+3;j++){
        const k=index[j]*3;
        normals[k]+=nx;normals[k+1]+=ny;normals[k+2]+=nz;
      }
    }
    for(let k=0;k<normals.length;k+=3){
      const a=normals[k],b=normals[k+1],d=normals[k+2];
      if(b===0)continue;
      const scale=1/sqrt(a*a+b*b+d*d);
      normals[k]*=scale;normals[k+1]*=scale;normals[k+2]*=scale;
    }
    if(hole){
      // Bake ridge curvature at two scales, then trace toward the moon
      // across the height grid to find the shelter of a neighbouring peak.
      const heights=(i,j)=>p[(j*n+i)*3+1];
      const lengths=[1,2,4,7,11,17,24,33];
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        const k=3*(i+j*n),h=p[k+1];
        if(!h)continue;
        let exposed=0,curve=0;
        for(const r of [1,5]){
          if(j<r||i<r||i+r>=n||j+r>=n)continue;
          const surrounding=heights(i,j-r)+heights(i,j+r)+heights(i+r,j)+heights(i-r,j);
          curve+=(4*h-surrounding)/(r*step);
        }
        for(const r of lengths){
          const x=i+Math.round(.34*r);
          if(x>=n||j<r)break;
          exposed=max(exposed,(heights(x,j-r)-h)/(r*step));
        }
        c[k]=sat(.52+curve*.196);
        c[k+1]=1-smoothstep(exposed,.29,.53);
        const slopeX=heights(min(i+3,count),j)-heights(max(0,i-3),j);
        const slopeZ=heights(i,min(j+3,count))-heights(i,max(0,j-3));
        c[k+2]=1/sqrt(1+(slopeX*slopeX+slopeZ*slopeZ)/(36*step*step));
      }
    }
    return {span,count,hole,p,c,index:index.subarray(0,cursor),normals,parts};
  }
  return [grid(512,448,0,56),grid(1280,320,256,40),grid(3072,480,640,60)];
}

// Begin preparing the selected terrain alongside the globe. Keep the two
// immutable height grids available across replays and GPU context restores.
const terrainCache=[];
function prepareTerrain(){
  if(typeof Worker!=='function')return;
  const program=`
    const {sin,cos,pow,abs,sqrt,min,max,exp,hypot}=Math;
    const clamp=(x,a,b)=>max(a,min(b,x)),sat=x=>clamp(x,0,1);
    const lerp=(a,b,t)=>(1-t)*a+t*b,ease=t=>t*t*(3-2*t);
    const smoothstep=(x,low,high)=>ease(sat((x-low)/(high-low)));
    ${hash2}
    ${noise2}
    ${fbm}
    ${makeLand}
    ${terrainData}
    self.onmessage=({data:id})=>{
      const data=terrainData(id===1);
      const buffers=data.flatMap(g=>[g.p.buffer,g.c.buffer,g.index.buffer,g.normals.buffer]);
      self.postMessage({id,data},buffers);
    };`;
  const url=URL.createObjectURL(new Blob([program],{type:'text/javascript'}));
  try{
    const worker=new Worker(url);
    let remaining=2;
    worker.onmessage=({data:{id,data}})=>{
      terrainCache[id]??=data;
      if(!--remaining)worker.terminate();
    };
    worker.onerror=event=>{event.preventDefault();worker.terminate();};
    worker.postMessage(region);worker.postMessage(1-region);
  }catch{
    // Some file viewers block blob workers. makeGround builds on demand.
  }finally{URL.revokeObjectURL(url);}
}


// The terrain, feathers, buildings and foliage share the same atmosphere.
// Textures in these shaders retain their photographic (display referred) values.
// Damp, cool hollows and patches of dry seed heads share one colour
// field. Sample it on both the distant ground and individual grass stems.
const pastureGLSL=`
vec3 pastureTint(vec2 p){
  vec3 moisture=textureLod(uNoise,p*.0132+vec2(.193,.677),.53).rgb;
  float dry=smoothstep(.399,.723,moisture.x*.47+moisture.y*.37+moisture.z*.16);
  vec3 hue=mix(vec3(.677,.868,.971),vec3(1.29,1.008,.698),dry);
  float gaps=.765+.38*moisture.y+.093*moisture.z;
  return hue*gaps;
}
`;
const lightingGLSL=`
uniform float uTime,uNight,uSnow,uFocus,uReflect,uShadowGain,uInFlight;
uniform vec3 uSun,uMoon,uLight,uAmbient,uKey,uMist,uEye,uBird,uForward;
uniform sampler2D uNoise,uOcclusion;
uniform highp sampler2DShadow uShadow;
uniform mat4 uShadowMatrix;
uniform sampler2D uMovingDepth;
uniform mat4 uMovingVP;
uniform float uMovingLight;
float saturate(float x){return clamp(x,0.,1.);}
// The soil grid stores world origin at the centre of pixel (512,512).
vec2 soilUV(vec2 p){return (p+256.)/512.+.5/vec2(textureSize(uOcclusion,0));}
float noiseAt(vec2 x){return texture2D(uNoise,x).r;}
float randAt(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
// The vertex shader moves foliage around the swept flight path. This
// small inner guard only catches a twig that crosses the lens or the owl.
void clearLens(vec3 p){
  if(uInFlight<.001||uReflect>.5)return;
  vec3 offset=p-uEye;
  if(dot(offset,offset)>49.)return;
  vec3 axis=uBird-uEye;
  float f=clamp(dot(offset,axis)/max(.001,dot(axis,axis)),0.,1.);
  vec3 gap=offset-axis*min(.84,f);
  float limit=(.48+.34*f)*uInFlight;
  if(dot(gap,gap)<limit*limit)discard;
}
float movingShadow(vec3 p){
  if(uMovingLight<.5)return 1.;
  vec3 uv=(uMovingVP*vec4(p,1.)).xyz*.5+.5;
  float boundary=max(abs(uv.x-.5),abs(uv.y-.5));
  if(boundary>.499||uv.z<.0||uv.z>1.)return 1.;
  float depth=texture2D(uMovingDepth,uv.xy).r;
  float reach=clamp((uv.z-depth)*10.,0.,1.);
  vec2 a=vec2(.00073,.00034)*(1.+reach*6.);
  vec2 b=vec2(a.y,-a.x);
  float z=uv.z-.000076;
  float sh=step(z,depth)+step(z,texture2D(uMovingDepth,uv.xy+a).r)+step(z,texture2D(uMovingDepth,uv.xy-a).r)
    +step(z,texture2D(uMovingDepth,uv.xy+b).r)+step(z,texture2D(uMovingDepth,uv.xy-b).r);
  return mix(1.,sh*.2,(1.-smoothstep(.395,.497,boundary))*(.95-.34*reach));
}
float shadowAt(vec3 p){
  if(uShadowGain<.01)return 1.;
  vec3 uv=(uShadowMatrix*vec4(p,1.)).xyz*.5+.5;
  vec2 bound=abs(uv.xy-.5);
  float edge=smoothstep(.455,.497,max(bound.x,bound.y));
  if(edge>=1.)return 1.;
  float z=uv.z-.00051;
  // Hardware depth comparisons bilinearly filter four texels at every tap.
  vec2 off=vec2(.89,.48)/vec2(textureSize(uShadow,0));
  vec2 b=vec2(-off.y,off.x);
  float shadow=.2*(texture(uShadow,vec3(uv.xy,z))+
    texture(uShadow,vec3(uv.xy+off,z))+texture(uShadow,vec3(uv.xy-off,z))+
    texture(uShadow,vec3(uv.xy+b,z))+texture(uShadow,vec3(uv.xy-b,z)));
  return mix(1.,shadow,(1.-edge)*uShadowGain);
}
vec3 sunColor(vec3 norm, float shadow){
  float hemi=norm.y*.5+.5;
  float lambert=dot(norm,uLight);
  return uAmbient*(.67+.43*hemi)+uKey*(.055+max(0.,lambert)*shadow);
}
vec3 foggy(vec3 c,vec3 p){
  if(uReflect>.5 && p.y<-.03)discard;
  vec3 toPixel=p-uEye;
  float dist=max(.001,length(toPixel));
  vec3 d=toPixel/dist;
  float ray=saturate(dot(d,mix(uSun,uMoon,uNight)));
  float gain=pow(ray,7.);
  float valley=exp(-max(0.,p.y-1.)*.09);
  float peaks=smoothstep(21.,83.,p.y)*smoothstep(233.,540.,dist);
  float stratum=(.67+.41*uSnow+.51*valley)*(1.-(.31+.24*uSnow)*peaks);
  float density=mix(.00325,.0046,uNight)*stratum;
  float f=1.-exp(-density*max(0.,dist-3.5));
  vec3 fog=uMist+mix(vec3(.43,.19,.026),vec3(.093,.121,.163),uNight)*gain;
  fog+=vec3(.022,.038,.064)*peaks*uNight;
  vec3 color=mix(c,fog,f);
  color+=mix(vec3(.13,.059,.014),vec3(.018,.026,.035),uNight)*pow(ray,28.)*(1.-exp(-dist*.037));
  return color;
}
vec3 tangentNormal(vec3 N,vec3 a,vec3 b,vec2 x,vec2 y,vec3 n){
  vec3 B1=cross(b,N),B2=cross(N,a);
  vec3 t=B1*x.x+B2*y.x;
  vec3 bitan=B1*x.y+B2*y.y;
  float scale=inversesqrt(max(.0000001,max(dot(t,t),dot(bitan,bitan))));
  return normalize(t*n.x*scale+bitan*n.y*scale+N*max(.15,n.z));
}
vec3 tangentNormal(vec3 N,vec3 p,vec2 coord,vec3 n){
  return tangentNormal(N,dFdx(p),dFdy(p),dFdx(coord),dFdy(coord),n);
}
`;
const skyShader=`
${lightingGLSL}
uniform sampler2D uSky,uStars,uMoonMap;
uniform mat4 uCam;
uniform vec2 uLens,uLensOffset;
const float pi=3.14159265;
vec3 northernLights(vec3 d){
  // Several curtains, sampled along different heights of the magnetic oval.
  float heading=atan(d.x,-d.z);
  float h=d.y;
  vec3 color=vec3(0.);
  // Integer cycles join exactly over the south meridian. Fixed mip
  // levels avoid an erroneous derivative spike where atan wraps.
  float x=heading/(2.*pi);
  float t=uTime*.022;
  for(int i=0;i<4;i++){
    float k=float(i);
    float bend=sin(heading*3.+t+k*.67)*.071+.032*sin(7.*heading+k*1.76+t*1.3);
    float fold=textureLod(uNoise,vec2(x*2.+.035*t,.32+k*.113+t*.036),.12).r;
    float base=.157+.080*k+bend*.78+fold*.084+.065*sin(heading*2.-k*.52-t);
    float v=h-base;
    float veil=smoothstep(-.035,.012,v)*exp(-max(0.,v)*(10.+k));
    float arc=exp(-abs(v)*72.)*.57;
    float rays=textureLod(uNoise,vec2(x*16.+t*.19+v*.27,.3+.05*k+t*.08),1.04).g;
    float bright=saturate(.46+.5*sin(heading*2.+k*2.+t*.74)+.6*(fold-.4));
    float strands=.45+rays*rays*1.75;
    vec3 tint=mix(vec3(.045,.96,.66),vec3(.41,.23,.76),smoothstep(.015,.23,v));
    color+=tint*((veil+.49*arc)*strands*bright)*.49;
  }
  return color*smoothstep(0.,.15,h);
}
// Intersect the viewing ray with a bank of thin high cloud. Two wind
// directions stretch the filaments independently under a silver lining.
vec3 nightVeil(vec3 radiance,vec3 d,float md){
  if(d.y<.042)return radiance;
  vec2 pos=d.xz/(d.y+.073)*.127+uEye.xz*.00012;
  vec2 wind=vec2(.00091,-.00031)*uTime;
  vec2 advect=texture2D(uNoise,pos*.56+wind).rg-.5;
  vec2 uv=mat2(.67,.55,-.41,1.92)*pos;
  vec3 broad=texture2D(uNoise,uv*.71+advect*.069+wind).rgb;
  vec3 curl=texture2D(uNoise,uv*2.4+advect*.064+wind*3.24).rgb;
  float cover=.65*broad.x+.21*broad.y+.14*curl.x+.072*(curl.g-.5);
  float density=smoothstep(.419,.713,cover);
  float high=smoothstep(.50,.86,d.y);
  float strength=(1.-high)*smoothstep(.043,.155,d.y)*mix(.73,.23,uSnow);
  float rim=exp(-abs(cover-.508)*17.);
  float glow=exp(-md*3.51);
  vec3 vapor=vec3(.092,.139,.218)+vec3(.17,.237,.335)*glow;
  vapor+=(.19+glow)*rim*vec3(.13,.184,.221);
  vapor+=vec3(.084,.123,.165)*(curl.g-.5);
  return mix(radiance,vapor,density*strength)+strength*rim*glow*vec3(.014,.018,.026);
}
vec3 sky(vec3 d){
  float alt=max(0.,d.y);
  float a=atan(d.x,-d.z)*.15915494;
  float az=asin(clamp(alt,0.,1.))*.63662;
  vec2 uv=vec2(.5+a-.044+uTime*.00025,clamp(az*.96+.012,.002,.998));
  vec3 clouds=texture2D(uSky,uv).rgb;
  vec3 s=exp(clouds*3.48)-1.;
  float l=dot(s,vec3(.38,.47,.15));
  float sunDot=dot(d,uSun),moonDot=dot(d,uMoon);
  float sd=length(d-uSun),md=length(d-uMoon);
  float horizon=exp(-alt*5.4);
  float forward=pow(max(sunDot,0.),5.);
  float cloudMask=smoothstep(.85,3.5,l);
  vec3 upper=mix(vec3(.135,.289,.484),vec3(.19,.30,.524),uSnow);
  vec3 warm=mix(vec3(1.1,.55,.236),vec3(1.,.478,.37),uSnow);
  vec3 dusk=mix(upper,mix(vec3(.825,.545,.407),warm,forward),horizon);
  dusk+=vec3(.20,.046,-.087)*forward*exp(-alt*1.8);
  vec3 tint=mix(vec3(.29,.321,.481),vec3(.96,.43,.25),horizon*.53+forward*.4);
  vec3 cloudCol=tint*(.3+.54*sqrt(min(5.,l)))+s.rgb*vec3(.023,.015,.009);
  dusk=mix(dusk,cloudCol,.4+.31*cloudMask);
  float through=mix(.75,1.,cloudMask);
  dusk+=vec3(1.,.59,.239)*through*(.6*exp(-sd*6.)+.43*exp(-sd*17.)+1.05*exp(-sd*51.));
  dusk+=vec3(1.8,1.71,1.45)*(1.-smoothstep(.029,.032,sd));
  dusk*=mix(1.,.7,smoothstep(.1,.72,uNight));
  float stars=texture2D(uStars,vec2(a+.46+uTime*.00009,.36+az*.47)).r;
  vec3 top=vec3(.017,.039,.108);
  vec3 low=mix(vec3(.145,.255,.385),vec3(.12,.243,.38),uSnow);
  vec3 night=mix(top,low,exp(-alt*3.6));
  night+=vec3(.055,.068,.091)*clamp(l*.61-.48,-.2,1.)*(.3+.7*horizon);
  night+=pow(stars,1.47)*vec3(.7,.81,1.)*1.42*smoothstep(.022,.3,alt);
  night+=vec3(.19,.264,.38)*(.65*exp(-md*5.5)+.83*exp(-md*25.));
  if(uSnow>.5&&alt>.01)night+=northernLights(d);
  if(md<.041){
    vec3 right=normalize(cross(uMoon,vec3(0.,1.,0.)));
    vec3 up=cross(right,uMoon);
    vec2 q=vec2(dot(d,right),dot(d,up))/.037;
    float a=1.-smoothstep(.977,1.,length(q));
    float maria=texture2D(uMoonMap,q*.5+.5).r;
    float limb=sqrt(saturate(1.-dot(q,q)));
    vec3 moonColor=vec3(.935,.964,1.)*(.35+.989*maria)*(.91+.09*limb);
    night=mix(night,moonColor,a);
  }
  if(uNight>.025)night=nightVeil(night,d,md);
  float phase=smoothstep(.025,.93,uNight);
  vec3 col=mix(dusk,night,phase);
  col+=sin(phase*3.14159)*vec3(.122,.008,.081)*horizon;
  col=mix(uMist,col,smoothstep(-.08,.023,d.y));
  return col;
}
void main(){
  vec3 d=normalize(mat3(uCam)*vec3((vUv*2.-1.+uLensOffset)*uLens,-1.));
  gl_FragColor=vec4(sky(d),1.);
}
`;
function makeSky(ctx) {
  const sky=quad( skyShader,{
    uSky:texture('world/sky'+ctx.region),uStars:texture('world/stars'),uMoonMap:texture('world/moon',false),
    uCam:camera.matrixWorld,uLens:new V2(),uLensOffset:new V2()
  });
  Object.assign(sky.material.uniforms,ctx.shared);
  sky.renderOrder=-1000;
  ctx.group.add(sky);
  return sky.material.uniforms;
}
function updateLighting(ctx) {
  const u=ctx.shared;
  u.uNight.value=night;
  u.uTime.value=ctx.time;
  const day=1-night;
  const dawn=phase==='daybreak'?day:0;
  u.uSun.value.set(.263+.085*night-.237*dawn,.211-.44*night,-1).normalize();
  u.uMoon.value.set(.30-.065*night,-.35+.577*night,-1).normalize();
  u.uLight.value.set(.34,.46+.125*night,-1).normalize();
  u.uAmbient.value.set(.515,.521,.565).lerp(ctx.snow?new V3(.315,.419,.559):new V3(.345,.454,.628),night);
  u.uKey.value.set(.985,.571,.267).lerp(new V3(.27,.369,.543),night);
  u.uKey.value.multiplyScalar(1.-.35*sin(PI*night));
  u.uMist.value.set(.596,.441,.389).lerp(ctx.snow?new V3(.128,.224,.335):new V3(.12,.197,.3),night);
  u.uMist.value.y+=day*ctx.snow*.025;
  if(dawn){
    u.uMist.value.addScaledVector(new V3(.049,.119,.13),dawn);
    u.uAmbient.value.addScaledVector(new V3(.051,.055,.025),dawn);
    u.uKey.value.addScaledVector(new V3(-.03,.109,.102),dawn);
  }
  // Listening highlights belong to the hunt. Keep natural light on
  // the animals in photographs and best-dive playback.
  u.uFocus.value=state==='photo'||state==='replay'?0:ctx.focus;
  u.uInFlight.value=phase==='flight'||ctx.replayTime!=null?smoothstep(gameTime,.53,1.23):0;
}


const baseVertex=`
attribute vec3 color;
varying vec3 vP,vN,vC; varying vec2 vUV;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  vP=w.xyz; vN=mat3(modelMatrix)*normal; vC=color;vUV=uv;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;
const baseVaryings=`
varying vec3 vP,vN,vC; varying vec2 vUV;
`;
// Blend the two terrain materials through a shared foothill texture and
// lighting model. It reaches full weight on the common ring of vertices.
const foothillsGLSL=`
vec3 foothills(vec3 lit,vec3 turf){
  float edge=abs(max(abs(vP.x),abs(vP.z))-256.);
  float width=27.+19.*turf.g;
  if(edge>=width)return lit;
  vec3 n=normalize(vN);
  float up=smoothstep(.55,.936,n.y+.23*(turf.g-.4));
  vec3 stone=turf*vec3(.65,.69,.72);
  vec3 woodland=vec3(.038,.067,.052)+turf*vec3(.46,.52,.46);
  vec3 ice=vec3(.828,.864,.94)*(.72+.46*turf.r);
  vec3 base=mix(stone,mix(woodland,ice,uSnow),up);
  vec3 slope=base*sunColor(n,.76)*(.79+.33*turf.g);
  return mix(slope,lit,smoothstep(0.,width,edge));
}
`;
const groundFragment=`
${lightingGLSL}
${pastureGLSL}
${baseVaryings}
${foothillsGLSL}
uniform sampler2D uPasture,uDetail,uTurfN,uLitter,uMountain,uBed;
uniform vec3 uTrack,uQuarry;
void main(){
  vec2 p=vP.xz;
  vec2 terrainUV=p*.01085;
  float dist=length(uEye-vP);
  vec2 v=texture2D(uNoise,p*.00286).rg;
  float cover=vC.x;
  float waterDist=vC.y,track=vC.z;
  float dirt=1.-smoothstep(1.12,1.8,abs(track)+v.x*.56);
  float rough=1.-smoothstep(0.,3.7,waterDist+v.x);
  vec3 grass=texture2D(uPasture,terrainUV).rgb;
  vec3 detail=texture2D(uDetail,p*.158).rgb;
  vec3 litter=texture2D(uLitter,p*.138).rgb;
  vec3 mountain=texture2D(uMountain,p*.0055).rgb;
  vec3 normalTS=texture2D(uTurfN,p*.158).rgb*2.-1.;
  // At talon height resolve individual leaves and stalks on the ground.
  // Fade into the larger pasture texture as the viewer climbs.
  if(uSnow<.5&&dist<10.){
    float local=1.-smoothstep(1.55,10.,dist);
    vec2 turfUV=p*.628+vec2(.528,.179);
    vec3 turf=texture2D(uDetail,turfUV).rgb;
    vec3 down=texture2D(uLitter,p*.473).rgb;
    vec3 fiber=texture2D(uTurfN,turfUV).rgb*2.-1.;
    vec3 fresh=turf*vec3(.78,.91,.82);
    float bed=smoothstep(.45,.82,texture2D(uNoise,p*.032).r);
    detail=mix(detail,mix(fresh,down,.19*bed),.85*local);
    litter=mix(litter,down,local*.81);
    normalTS=mix(normalTS,fiber,.79*local);
  }
  if(uSnow>.5){
    // Crossfade a second orientation of the snowfield over irregular
    // patches, rotating tangent-space normals back to the first basis.
    mat2 turn=mat2(.6,-.8,.8,.6);
    vec2 alternate=turn*p*.113+vec2(.311,.583);
    float change=smoothstep(.32,.69,texture2D(uNoise,p*.00921).r);
    vec3 other=texture2D(uTurfN,alternate).rgb*2.-1.;
    other.xy=other.xy*turn;
    normalTS=mix(normalTS,other,change);
    detail=mix(detail,texture2D(uDetail,alternate).rgb,change);
  }
  vec3 n=normalize(vN);
  float steep=1.-smoothstep(.56,.933,n.y);
  vec3 tangent=normalize(cross(n,vec3(0.,0.,1.)));
  vec3 detailNormal=normalize(n*max(.38,normalTS.z)+(tangent*normalTS.x+cross(n,tangent)*normalTS.y)*.64);
  n=normalize(mix(n,detailNormal,.8*(1.-smoothstep(6.,69.,dist))));
  vec2 uv=soilUV(p);
  vec3 ao=texture2D(uOcclusion,clamp(uv,.001,.999)).rgb;
  ao=mix(ao,vec3(1.,1.,0.),smoothstep(241.,256.,max(abs(p.x),abs(p.y))));
  float path=1.-smoothstep(.36,.89,ao.g+.24*(detail.g-.39)+.11*(v.y-.35));
  dirt=max(dirt,path);
  vec3 base;
  float ridge=smoothstep(135.,455.,length(p))*.77;
  if(uSnow<.5){
    base=mix(grass*vec3(.87,1.01,.78),detail*vec3(.89,1.04,.82),.53);
    base*=(.812+.29*texture2D(uNoise,p*.021).g+.18*v.x)*pastureTint(p);
    base=mix(base,litter*.78,min(1.,cover*.95+rough*.8));
    vec3 gravel=vec3(.49,.407,.31)*(.57+detail.r*.57+.53*litter.r);
    float center=1.-smoothstep(.0,.49,min(track,ao.g*1.68));
    base=mix(base,gravel*(.94+center*.053),dirt*(.95-.27*center));
    base=mix(base,mountain*vec3(.78,.85,.74),max(steep,ridge));
    // Use the submerged bed at the waterline too. The wet stones darken
    // just above the surface and give way to grass on the bank.
    vec3 stones=texture2D(uBed,p*.52).rgb;
    float shore=1.-smoothstep(.031,.25,vP.y+.091*(v.x-.5));
    base=mix(base,stones*(.76+.24*smoothstep(.0,.177,vP.y)),shore);
    base*=1.-.48*ridge;
  } else {
    base=mix(vec3(.825,.863,.91),detail,.57);
    base*=.89+.13*v.y+.055*grass.r;
    base*=1.-.14*dirt-.068*path;
    base=mix(base,mountain*.86,clamp(steep+cover*.15-.125,0.,1.));
    base*=1.-max(0.,ridge*.44);
    if(vP.y>26.){
      // Exposed rock on the steeper faces, snow in the breaks below a ridge.
      vec2 face=vec2(vP.x*.79-vP.z*.62,vP.y+vP.z*.27);
      vec3 crag=texture2D(uMountain,face*.011).rgb;
      float slope=smoothstep(.565,.956,n.y+.29*(crag.r-.35)+.25*(v.g-.5));
      vec3 cliff=mix(crag*vec3(.46,.51,.58),vec3(.73,.84,.96)*(.69+.41*crag.y),slope);
      base=mix(base,cliff,smoothstep(26.,63.,vP.y));
    }
  }
  base*=.5+.5*ao.r;
  float shadow=shadowAt(vP+vec3(0.,.043,0.));
  float cloudShade=.72+.41*v.r;
  float actor=movingShadow(vP);
  vec3 light=sunColor(n,shadow*cloudShade*actor);
  vec3 lit=base*light*(1.-.28*rough*(1.-uSnow))*(.81+.19*actor);
  lit+=vec3(1.,.484,.161)*ao.b*(.32+.68*uNight);
  vec2 l=vP.xz-uBird.xz;
  float h=max(0.,uBird.y-vP.y);
  float birdShadow=exp(-dot(l,l)/(.109+h*.069))*exp(-h*.25);
  lit*=1.-(.61-.3*uMovingLight)*birdShadow;
  if(uTrack.z>.0){
    vec2 offset=p-uQuarry.xz;
    vec2 local=vec2(dot(offset,uTrack.yx),dot(offset,vec2(-uTrack.x,uTrack.y)))/uTrack.z;
    lit*=1.-.61*exp(-104.*local.x*local.x-39.*local.y*local.y);
  }
  if(uSnow>.5) {
    float spec=max(0.,dot(n,normalize(normalize(uEye-vP)+uLight)));
    lit+=uKey*.17*pow(spec,10.)*shadow;
    // Tiny facets in the snow. Fade unresolved flakes to avoid square
    // flashes in close-up and shimmering high-frequency noise at altitude.
    vec2 crystal=p*213.;
    float aa=clamp(length(fwidth(crystal))*.33,.015,.42);
    vec2 cell=floor(crystal);
    float seed=randAt(cell);
    float spark=step(.943,seed)*(1.-smoothstep(.23-aa,.30+aa,length(fract(crystal)-.5)));
    lit+=spark*pow(spec,32.)*shadow*(.53-.61*aa)*(1.-smoothstep(1.9,8.4,dist));
  }
  gl_FragColor=vec4(foggy(foothills(lit,mountain),vP),1.);
}
`;
// View-facing crags and treelines on the two outer rings. The three vertex
// channels here store local relief, exposure to the key light and slope.
const ridgeFragment=`
${lightingGLSL}
${baseVaryings}
${foothillsGLSL}
uniform sampler2D uCliff,uMountain;
void main(){
  vec3 n=normalize(vN);
  float altitude=smoothstep(48.,132.,vP.y);
  vec3 grain=texture2D(uNoise,vP.xz*.00119+vP.y*.00334).rgb-.5;
  vec2 face=vec2(vP.x*.76-vP.z*.63,vP.y+.21*vP.z);
  vec3 stone=texture2D(uCliff,face*.0067+.06*grain.xy).rgb;
  vec3 turf=texture2D(uMountain,vP.xz*.0055).rgb;
  float relief=vC.r+.19*grain.g+.31*(stone.g-.42);
  float shine=vC.g*max(0.,dot(uLight,n));
  float faceUp=.73*n.y+.27*vC.b;
  float drift=faceUp+.38*grain.x+.38*(stone.g-.39);
  float snowCover=smoothstep(.645,.961,drift);
  float rock=smoothstep(.22,.53,1.-drift);
  vec3 crag=stone*vec3(.61,.68,.8)*(.76+.44*relief);
  vec3 snow=vec3(.835,.873,.96)*(.61+.49*stone.g+.21*grain.b);
  vec3 forest=vec3(.063,.129,.121)+turf*vec3(.25,.21,.24);
  forest*=.76+.27*relief+.5*grain.y;
  vec3 base=mix(mix(forest,crag,rock),mix(crag,snow,snowCover),uSnow);
  vec3 light=uAmbient*(.54+.39*relief)+uKey*(.03+shine);
  vec3 lit=base*light*(.59+.52*relief);
  // Dense haze settles in the valleys. Give the highest ridgelines a
  // shorter optical path, preserving the shadows on their leeward faces.
  lit=foothills(lit,turf);
  float high=altitude*(.79+.14*grain.r)*(.48+.52*uNight)*smoothstep(256.,307.,max(abs(vP.x),abs(vP.z)));
  vec3 mist=foggy(lit,vP);
  vec3 farBlue=vec3(.025,.055,.107)*uNight;
  gl_FragColor=vec4(mix(mist,lit+farBlue,high*mix(.47,.57,uSnow)),1.);
}
`;
function makeGround(ctx) {
  const {snow}=ctx;
  const mat=ctx.material(baseVertex,groundFragment,{
    uPasture:texture('world/meadow',true,8),
    uDetail:texture(snow?'world/snow':'world/grass',true,8),
    uTurfN:texture(snow?'world/snowN':'world/grassN',true,4),
    uLitter:texture('world/floor',true,4),uMountain:texture('world/mountain',true,4),
    uBed:ctx.snow?null:texture('world/riverbed',true,4)
  });
  const mountains=ctx.material(baseVertex,ridgeFragment,{
    uCliff:texture('world/stone',true,4),uMountain:texture('world/mountain',true,4)
  });
  function grid({span,count,hole,p,c,index,normals,parts}) {
    const step=span/count,n=count+1;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('color',halfAttribute(c,3));
    g.setIndex(new T.BufferAttribute(index,1));
    g.setAttribute('normal',unitNormals(normals));
    for(const part of parts){
      const patch=new T.BufferGeometry();
      for(const [attr,data] of Object.entries(g.attributes))patch.setAttribute(attr,data);
      patch.setIndex(g.index);patch.setDrawRange(part.start,part.count);
      patch.boundingSphere=new T.Sphere(new V3(part.x,part.y,part.z),part.r);
      ctx.add(patch,hole?mountains:mat);
    }
    if(!hole){
      ctx.cast(new T.Mesh(g,mat));ctx.extra.push(g);
      // Match each of the two rendered triangles exactly, including bank
      // slopes. Plants, tracks and small animals share this ground contact.
      ctx.surface=(x,z,out)=>{
        const u=clamp(x/step+count*.5,0,count-.001),v=clamp(z/step+count*.5,0,count-.001);
        const i=Math.floor(u),j=Math.floor(v),sx=u-i,sz=v-j;
        const corner=(i+j*n)*3,k=corner+3,l=corner+n*3;
        const low=sx+sz<=1, a=low?corner:l+3;
        const wa=abs(1.-sx-sz), wb=low?sx:1.-sz,wc=low?sz:1.-sx;
        out.y=p[a+1]*wa+p[k+1]*wb+p[l+1]*wc;
        out.cover=c[a]*wa+c[k]*wb+c[l]*wc;
        out.water=c[a+1]*wa+c[k+1]*wb+c[l+1]*wc;
        out.path=c[a+2]*wa+c[k+2]*wb+c[l+2]*wc;
        // Exact plane of this triangle. A widespread tuft can sit on a
        // steep bank, where using a single base height exposes its roots.
        if(out.fit){
          out.dx=(low?p[k+1]-p[a+1]:p[a+1]-p[l+1])/step;
          out.dz=(low?p[l+1]-p[a+1]:p[a+1]-p[k+1])/step;
        }
        return out;
      };
    }
  }
  // Each grid samples the edge at a different interval. Join the two
  // actual perimeters in order, so there is no vertical wall at the
  // valley edge and no gap on steep slopes, even at grazing angles.
  function joinRings(inner,outer){
    const band=new Batch();
    const inset=Math.round(outer.count*(.5-outer.hole/outer.span))-1;
    const a=inner.count,b=outer.count-2*inset;
    function edge(g,side,lo,length){
      const hi=g.count-lo,first=band.p.length/3;
      for(let k=0;k<=length;k++){
        const x=[lo+k,hi,hi-k,lo][side],z=[lo,lo+k,hi,hi-k][side];
        const i=3*(z*(g.count+1)+x),{p,normals:n,c}=g;
        band.vertex(p[i],p[i+1],p[i+2],n[i],n[i+1],n[i+2],0,0,
          g.hole?c[i]:.62,g.hole?c[i+1]:.76,g.hole?c[i+2]:n[i+1]);
      }
      return first;
    }
    for(let side=0;side<4;side++){
      const left=edge(inner,side,0,a),right=edge(outer,side,inset,b);
      let i=0,j=0;
      while(i<a||j<b){
        if((i+1)*b<=(j+1)*a){
          band.i.push(left+i,left+i+1,right+j);i++;
        }else{
          band.i.push(left+i,right+j+1,right+j);j++;
        }
      }
    }
    const strip=band.geometry();
    strip.setAttribute('normal',unitNormals(band.n));
    strip.setAttribute('color',halfAttribute(band.c,3));
    ctx.add(strip,mountains).name='Ridge join '+outer.hole;
  }
  const ground=terrainCache[ctx.region]??=terrainData(snow);
  for(const patch of ground)grid(patch);
  for(let i=1;i<ground.length;i++)joinRings(ground[i-1],ground[i]);
  makeWater(ctx);
}
const waterFragment=`
${lightingGLSL}
${baseVaryings}
uniform vec3 uWater;
uniform sampler2D uMirror;
uniform sampler2D uIce,uIceN,uBed,uInclusions;
uniform mat4 uRefVP;
uniform float uMirrorReady;
void main(){
  vec2 p=vP.xz;
  float dist=length(vP-uEye);
  vec3 V=normalize(uEye-vP);
  vec2 uv=p*vec2(.024,.057);
  float rate=1.-uSnow;
  vec2 a=texture2D(uNoise,uv+vec2(.002,.018)*uTime*rate).gb;
  vec2 b=texture2D(uNoise,p*vec2(.082,.133)+vec2(-.022,.037)*uTime*rate).rg;
  vec2 w=((a-.5)*.62+(b-.5)*.4)*(.86-.82*uSnow);
  float ripples=0.;
  if(uSnow<.5){
    // Capillary waves and a short, expanding wake under low wingbeats.
    vec2 wind=texture2D(uNoise,p*vec2(.117,.73)+vec2(.041,-.181)*uTime).gb-.5;
    w+=wind*.111*(1.-smoothstep(5.,49.,dist));
    vec2 wake=p-uBird.xz;
    float radius=length(wake);
    float ring=sin(radius*41.-uTime*14.+b.g*1.57);
    ripples=exp(-radius*.97-max(0.,uBird.y-.36)*1.47)*smoothstep(.07,.52,radius);
    w+=wake/max(.01,radius)*ring*ripples*.41;
  }
  vec3 frozen=vec3(0.);
  float frost=0.;
  if(uSnow>.5){
    vec2 shift=texture2D(uNoise,p*.013).rg-.5;
    vec2 tex=p*.048+shift*.071;
    vec3 detail=texture2D(uIceN,tex).rgb;
    vec2 slab=mat2(.8,-.6,.6,.8)*p*.125;
    vec3 crystal=texture2D(uIce,slab+V.xz*.004).rgb;
    frozen=texture2D(uIce,tex+V.xz*.0016).rgb*.77+crystal*.23;
    frost=smoothstep(.09,.63,detail.b+.17*crystal.r);
    w+=(detail.rg-.5)*.51+(b-.5)*.027;
  }
  vec3 n=normalize(vec3(w.x,.98,w.y));
  vec3 R=reflect(-V,n);
  float fresnel=.11+.84*pow(1.-max(0.,dot(n,V)),3.3);
  vec3 reflection=mix(uMist*1.28,vec3(.091,.168,.321),smoothstep(-.11,.84,R.y));
  vec4 projected=uRefVP*vec4(vP,1.);
  vec2 refUV=projected.xy/max(.01,projected.w)*.5+.5;
  float margin=min(min(refUV.x,1.-refUV.x),min(refUV.y,1.-refUV.y));
  vec3 reflected=texture2D(uMirror,clamp(refUV+w*.082,.001,.999)).rgb;
  reflection=mix(reflection,reflected,uMirrorReady*smoothstep(-.015,.075,margin)*.93);
  vec3 body=mix(vec3(.025,.071,.083),vec3(.162,.28,.336),uSnow)*(.8+smoothstep(0.,1.,a.r)*.47);
  if(uSnow>.5){
    body=(frozen*vec3(.73,.98,1.24)+vec3(.052,.108,.152))*sunColor(n,.84);
    // A glaze of clear lake ice over trapped air and hairline fractures.
    // Trace two layers at different depths. The surface reflection and
    // fine marks move independently when looking across the ice.
    vec3 ray=refract(-V,n,.763);
    vec2 slope=ray.xz/max(.3,-ray.y);
    vec2 top=(p+.047*slope)*.171;
    vec2 deep=mat2(.8,.6,-.6,.8)*(p+.214*slope)*.114;
    float air=texture2D(uInclusions,top).r;
    float seams=texture2D(uInclusions,top+.008*slope).r;
    float lower=texture2D(uInclusions,deep).r;
    float white=.73*air+.28*seams+.42*lower;
    body+=white*(.44+.58*frost)*vec3(.66,.87,1.05)*(.51+uAmbient);
    fresnel*=1.-frost*.69;
  }
  if(uSnow<.5){
    // Trace the ray through the moving surface to the sampled riverbed.
    // Wavelength-dependent attenuation retains blue-green light at depth.
    float depth=max(0.,vC.g);
    vec3 ray=refract(-V,n,.751);
    float travel=depth/max(.3,-ray.y);
    vec2 bed=p+travel*ray.xz;
    vec3 gravel=texture2D(uBed,bed*.52).rgb;
    vec3 tint=exp(-vec3(2.42,1.91,1.58)*travel);
    vec2 current=texture2D(uNoise,bed*.127+vec2(.006,-.032)*uTime).gb;
    float caustic=1.-smoothstep(.007,.082,abs(current.x+current.y-1.));
    vec3 wet=gravel*sunColor(vec3(0,1,0),.76)*(.82+caustic*.44*min(1.,depth*3.));
    body=mix(body+vec3(.027,.068,.072),wet,tint);
  }
  vec3 color=mix(body,reflection,.21+.79*fresnel);
  color+=vec3(.114,.178,.177)*ripples;
  vec3 src=normalize(mix(uSun,uMoon,uNight));
  float spec=dot(reflect(-V,n),src);
  vec3 glint=mix(vec3(1.34,.65,.19),vec3(.61,.805,1.08),uNight);
  color+=glint*(.84*pow(max(0.,spec),240.)+.28*pow(max(0.,spec),20.));
  color*=.76+.24*shadowAt(vP)*movingShadow(vP);
  if(uSnow>.5){
    vec2 ice=texture2D(uNoise,p*.014).gr;
    float snowdrift=smoothstep(.638,.777,ice.r*.67+.28*abs(vC.r)+ice.g*.24+.05*frost);
    vec3 rime=vec3(.71,.82,.91)*sunColor(vec3(0,1,0),.7)*(.91+.22*b.y);
    color=mix(color,rime,snowdrift);
    color+=.052*(b.y-.4)+frost*vec3(.046,.067,.079);
  }else{
    float coast=1.-smoothstep(.048,.29,vC.g+.084*(b.x-.5));
    float froth=smoothstep(.61,.79,a.x*.31+b.y*.69);
    color+=vec3(.63,.72,.77)*uAmbient*coast*froth*.46;
  }
  color*=1.-.46*exp(-dot(vP.xz-uBird.xz,vP.xz-uBird.xz)/.44)*exp(-uBird.y*.33);
  gl_FragColor=vec4(foggy(color,vP),1.);
}
`;
function makeWater(ctx){
  const batch=new Batch();
  const {land}=ctx;
  const banks=ctx.waterBounds=[],point=new V3();
  let bounds=new T.Box3();
  const slices=ctx.snow?4:28;
  for(let i=0;i<=512;i++){
    const z=i-256,x=land.creek(z),dx=land.width(z)+4;
    bounds.expandByPoint(point.set(x-dx,0,z));bounds.expandByPoint(point.set(x+dx,0,z));
    if(i&&i%16===0){
      banks.push(bounds);
      bounds=new T.Box3();bounds.expandByPoint(point.set(x-dx,0,z));bounds.expandByPoint(point.set(x+dx,0,z));
    }
    for(let j=0;j<=slices;j++){
      const t=j*2/slices-1,px=x+t*dx;
      const depth=ctx.snow?1:-land.height(px,z);
      const k=batch.vertex(px,0,z,0,1,0,0,0,t*dx/land.width(z),depth,1);
      if(j&&i)batch.quad(k-slices-2,k-1,k,k-slices-1);
    }
  }
  const mat=ctx.material(baseVertex,waterFragment,{
    uMirror:null,uRefVP:new T.Matrix4(),uMirrorReady:0,
    uBed:ctx.snow?null:texture('world/riverbed',true,4),
    uInclusions:ctx.snow?texture('world/inclusions',true,4):null,
    uIce:ctx.snow?texture('world/ice',true,8):null,uIceN:ctx.snow?texture('world/iceN',true,4):null
  });
  ctx.water=ctx.add(batch.geometry(),mat);
}


// Pairs of opposite depth samples cancel across a flat, sloping surface. The
// remaining positive horizons shade recesses under feathers, stones and leaves.
const contactShader=`
uniform sampler2D tDepth;
uniform vec2 px;
uniform float uNear,uFar,uLens;
float linearDistance(vec2 st){
  float z=texture2D(tDepth,st).r;
  return uNear*uFar/(uFar-(uFar-uNear)*z);
}
float horizon(float delta,float span,float radius){
  float h=delta*inversesqrt(span*span+delta*delta+.0000004);
  return h*(1.-smoothstep(.29*radius,radius,abs(delta)));
}
void main(){
  float depth=linearDistance(vUv);
  if(depth>83.){gl_FragColor=vec4(0.);return;}
  float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  float a=rand*3.14159;
  vec2 dir=vec2(cos(a),sin(a));
  float radius=min(1.3,.046+.029*depth);
  float metre=depth*uLens*px.y;
  float scale=min(42.,radius*.605/metre);
  float sum=0.;
  for(int i=0;i<8;i++){
    float r=1.4+scale*pow((float(i)+rand+.25)*.123,1.64);
    vec2 d=px*dir*r;
    float h=horizon(depth-linearDistance(vUv+d),metre*r,radius);
    h+=horizon(depth-linearDistance(vUv-d),metre*r,radius);
    sum+=max(h-.082,0.);
    dir=mat2(.362358,.932039,-.932039,.362358)*dir;
  }
  gl_FragColor=vec4(min(.78,sum*.091)*(1.-smoothstep(43.,83.,depth)),0.,0.,1.);
}
`;
// Integrate lit, wind-driven haze only up to the first surface on each ray.
// The forest depth atlas lets even an off-screen tree block the sunlight.
// A quarter-resolution pass stores lit and total optical depth separately.
const airShader=`
uniform sampler2D tDepth,uNoise;
uniform highp sampler2DShadow uShadow;
uniform mat4 uCam,uShadowMatrix;
uniform float uNear,uFar,uTime;
uniform vec2 uLens,uLensOffset;
uniform vec3 uSun,uMoon;
uniform float uNight;
void main(){
  float z=texture2D(tDepth,vUv).r;
  float distance=(uNear*uFar)/(uFar-(uFar-uNear)*z);
  vec3 ray=mat3(uCam)*vec3((vUv*2.-1.+uLensOffset)*uLens,-1.);
  float reach=min(length(ray)*distance,119.);
  vec3 d=normalize(ray);
  vec3 eye=uCam[3].xyz;
  float j=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 from=(uShadowMatrix*vec4(eye,1.)).xyz*.5+.5;
  vec3 along=mat3(uShadowMatrix)*d*.5;
  float stepSize=reach/26.;
  float lit=0.,total=0.;
  if(reach>1.5){
    for(int i=0;i<26;i++){
      float r=(float(i)+j)*stepSize;
      vec3 p=eye+d*r;
      vec2 drift=p.xz*.0038+vec2(-.0018,-.00087)*uTime+vec2(.0053,.012)*p.y;
      vec2 field=texture2D(uNoise,drift).rg;
      float fog=exp(-max(.0,p.y-2.)*.127);
      float cloud=smoothstep(.21,.86,.72*field.x+.28*field.y);
      float density=(.21+1.28*cloud)*(.153+.96*fog)*exp(-r*.009);
      vec3 q=from+along*r;
      float light=texture(uShadow,vec3(q.xy,q.z-.00023));
      lit+=density*light;
      total+=density;
    }
  }
  vec3 sun=normalize(mix(uSun,uMoon,uNight));
  float phase=pow(max(0.,dot(d,sun)),7.);
  gl_FragColor=vec4(lit*stepSize*.014,total*stepSize*.014,phase,min(1.,distance/119.));
}
`;
// Light scattering, depth-aware focus and a final filmic shoulder.
const shaftsShader=`
uniform sampler2D tScene,tDepth;
uniform vec2 source,px;
uniform float light;
void main(){
  vec2 stepUV=(source-vUv)*.024;
  vec2 uv=vUv;
  float occ=0.;
  float power=1.;
  for(int i=0;i<22;i++){
    float z=texture2D(tDepth,uv).x;
    occ+=smoothstep(.99971,.999935,z)*power;
    power*=.965;
    uv+=stepUV;
  }
  float halo=exp(-length(source-vUv)*3.9);
  vec3 col=vec3(0.);
  for(int i=0;i<9;i++){
    vec2 d=vec2(float(i%3)-1.,float(i/3)-1.);
    vec3 c=texture2D(tScene,vUv+d*px*2.).rgb;
    col+=max(vec3(0.),c-.635);
  }
  gl_FragColor=vec4(col/9.,occ*.062*light*halo);
}
`;
// Jitter the projection, never the controls or HUD. History lives in display
// colour with logarithmic depth in alpha, so two RGBA8 targets suffice.
const cubicFilter=`
// The central four taps fit in one bilinear lookup. Retain the negative
// lobes on both axes for sharper subpixel motion without ringing at edges.
vec4 sampleCubic(sampler2D source,vec2 uv,float weight){
  vec2 s=uv/px,k=floor(s-.5)+.5,f=s-k;
  vec2 w0=-.5*f*(1.-f)*(1.-f);
  vec2 w3=-.5*f*f*(1.-f);
  vec2 m=1.-w0-w3;
  vec2 w2=f*(.5+f*(2.-1.5*f));
  vec2 mid=(k+w2/m)*px;
  vec4 center=textureLod(source,mid,0.);
  vec3 taps=textureLod(source,vec2((k.x-1.)*px.x,mid.y),0.).rgb*(w0.x*m.y)+
            textureLod(source,vec2((k.x+2.)*px.x,mid.y),0.).rgb*(w3.x*m.y)+
            textureLod(source,vec2(mid.x,(k.y-1.)*px.y),0.).rgb*(m.x*w0.y)+
            textureLod(source,vec2(mid.x,(k.y+2.)*px.y),0.).rgb*(m.x*w3.y);
  vec3 cubic=(taps+center.rgb*m.x*m.y)/(m.x+m.y-m.x*m.y);
  return vec4(mix(center.rgb,cubic,weight),center.a);
}`;

const temporalGLSL=`
uniform sampler2D tHistory;
uniform float uTemporal;
uniform mat4 uOldView,uOldOwl,uToOwl;

${cubicFilter}

vec3 reproject(vec3 color,vec3 low,vec3 high,float depth,float z){
  vec4 clip=vec4(vUv*2.-1.,z*2.-1.,1.);
  // The owl translates with the camera. Reproject it in the moving
  // frame of the rig rather than onto the ground behind its wings.
  vec4 local=uToOwl*clip;
  bool bird=depth<5.&&dot(local.xyz,local.xyz)<.61*local.w*local.w;
  vec4 prev=bird?uOldOwl*clip:uOldView*clip;
  if(prev.w<.001)return color;
  vec2 uv=prev.xy/prev.w*.5+.5;
  if(max(abs(uv.x-.5),abs(uv.y-.5))>.4999)return color;
  vec4 old=sampleCubic(tHistory,uv,.745);
  float change=abs(old.a*16.-4.-log2(prev.w*depth));
  float confidence=1.-smoothstep(.045,.175,change);
  float velocity=length((uv-vUv)/px);
  float weight=mix(.847,.54,smoothstep(.7,38.,velocity));
  if(bird)weight=min(weight,.683-.22*smoothstep(.4,8.,velocity));
  // Trim changes to the contrast of this frame's neighbourhood. Large
  // changes in luminance (newly exposed terrain, snow, flapping wings)
  // independently reduce the influence of history.
  vec3 diff=old.rgb-color;
  float surprise=abs(dot(diff,vec3(.22,.68,.1)));
  if(depth>5.)confidence=max(confidence,.48*(1.-smoothstep(.49,1.23,change)));
  confidence*=1.-.86*smoothstep(.049,.237,surprise);
  return color+clamp(diff,low,high)*(weight*confidence);
}`;

function makeTemporal(ctx,film,lens,px,dims){
  const u=film.material.uniforms;
  const toOwl=new T.Matrix4(),oldView=new T.Matrix4(),oldOwl=new T.Matrix4();
  const vp=new T.Matrix4(),actorVP=new T.Matrix4(),inverseVP=new T.Matrix4();
  const eye=new V3(),rotation=new T.Quaternion();
  const samples=[[-1,3],[3,7],[7,1],[5,-5],[1,-3],[-3,-7],[-7,-1],[-5,5]];
  Object.assign(u,{tHistory:{value:null},uTemporal:{value:0},
    uToOwl:{value:toOwl},uOldView:{value:oldView},uOldOwl:{value:oldOwl}});
  const display=new T.Scene();
  const finish=quad(`
    uniform sampler2D image;
    uniform vec2 px;
    uniform float uTime,uUpscale;
    ${cubicFilter}
    void main(){
      vec3 c=uUpscale>.5?sampleCubic(image,vUv,1.).rgb:texture2D(image,vUv).rgb;
      vec2 x=vec2(px.x,0.),y=vec2(0.,px.y);
      vec3 mean=(texture2D(image,vUv+x).rgb+texture2D(image,vUv-x).rgb+
        texture2D(image,vUv+y).rgb+texture2D(image,vUv-y).rgb)*.25;
      vec3 sharp=c+clamp((c-mean)*.196,-.022,.022);
      vec2 pos=gl_FragCoord.xy+mod(floor(uTime*20.),60.);
      float grain=fract(52.982*fract(dot(pos,vec2(.06711056,.00583715))));
      gl_FragColor=vec4(sharp+(grain-.5)*.009,1.);
    }`,{image:null,uTime:0,uUpscale:0,px});
  const out=finish.material.uniforms;
  display.add(finish);
  let last=null,next=null,index=0,stamp=-1,cut=true,previousPhase='';
  function release(){
    u.tHistory.value=out.image.value=null;
    last?.dispose();next?.dispose();last=next=null;
    u.uTemporal.value=0;cut=true;
  }
  function begin(){
    const active=settings.quality==='ultra'&&(state==='playing'||state==='replay'&&replay.playing);
    if(!active){
      cut=true;u.uTemporal.value=0;
      if(state==='photo'||settings.quality!=='ultra')release();
      return;
    }
    const t=ctx.replayTime??ctx.time;
    if(previousPhase!==phase||t<stamp||t-stamp>.155||eye.distanceToSquared(camera.position)>6.25||
       abs(rotation.dot(camera.quaternion))<.976)cut=true;
    if(!last){
      last=new T.WebGLRenderTarget(dims.x,dims.y,{depthBuffer:false});
      next=new T.WebGLRenderTarget(dims.x,dims.y,{depthBuffer:false});
    }
    if(cut)index=0;
    const projection=camera.projectionMatrix,e=projection.elements;
    // History is resolved on the unjittered pixel grid. Include camera
    // and rig motion here but keep the sampling offset out of the warp.
    ctx.actor.updateWorldMatrix(true,false);
    inverseVP.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);
    toOwl.copy(ctx.actor.matrixWorld).invert().multiply(inverseVP);
    oldView.multiplyMatrices(vp,inverseVP);
    oldOwl.multiplyMatrices(actorVP,toOwl);
    vp.multiplyMatrices(projection,camera.matrixWorldInverse);
    actorVP.multiplyMatrices(vp,ctx.actor.matrixWorld);
    eye.copy(camera.position);rotation.copy(camera.quaternion);
    previousPhase=phase;stamp=t;
    u.tHistory.value=cut?null:last.texture;
    u.uTemporal.value=cut?1:2;
    if(!cut){
      const [x,y]=samples[index++%samples.length];
      e[8]=x*.087*px.x;e[9]=y*.087*px.y;
      camera.projectionMatrixInverse.copy(projection).invert();
    }
    cut=false;
  }
  function present(scene){
    if(!u.uTemporal.value){
      renderer.setRenderTarget(null);renderer.render(scene,lens);
      return;
    }
    renderer.setRenderTarget(next);renderer.render(scene,lens);
    out.image.value=next.texture;out.uTime.value=ctx.time;
    out.uUpscale.value=+(dims.x<renderer.domElement.width);
    renderer.setRenderTarget(null);renderer.render(display,lens);
    [last,next]=[next,last];
    camera.updateProjectionMatrix();
  }
  return {begin,present,release,dispose(){
    release();finish.geometry.dispose();finish.material.dispose();
  }};
}

const filmShader=`
uniform sampler2D tScene,tDepth,tBeams,tContact,tAir;
uniform float uContact,uExposure;
uniform vec2 px,uSource;
uniform float uTime,uDepthFocus,uBlur,uDiving,uLight,uNight,uFocus,uHit,uAspect,uNear,uFar;
${temporalGLSL}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float depthAt(vec2 p){
  float z=texture2D(tDepth,p).r;
  return (uNear*uFar)/(uFar-(uFar-uNear)*z);
}
float lumaNoctua(vec3 c){return dot(c,vec3(.22,.68,.1));}
vec3 mist(vec2 st,float distance){
  // Keep mountains and sunbeams from bleeding across the owl's silhouette.
  vec3 integral=vec3(0.);
  float sum=.00001;
  for(int i=0;i<5;i++){
    vec2 offset=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);
    vec4 tap=texture2D(tAir,st+(i==4?vec2(0.):offset*px*2.65));
    float cost=abs(tap.a*119.-distance)/(.75+.16*distance);
    float weight=(i==4?1.34:1.)/(1.+cost*cost);
    integral+=tap.rgb*weight;
    sum+=weight;
  }
  return integral/sum;
}
vec3 film(vec3 x){
  vec3 p=max(x-.73,0.);
  return min(x,vec3(.73))+.27*(1.-exp(-p*3.704));
}
void main(){
  float z=texture2D(tDepth,vUv).r;
  float depth=(uNear*uFar)/(uFar-(uFar-uNear)*z);
  vec2 delta=vUv-.5;
  float edge=length(delta);
  vec3 color=texture2D(tScene,vUv).rgb;
  vec3 low=vec3(-.023),high=vec3(.023);
  float blur=clamp(abs(depth-uDepthFocus)/max(depth,.04),0.,1.)*uBlur;
  float streak=uDiving*smoothstep(.105,.62,edge);
  if(blur>.07 || streak>.006){
    vec2 radius=vec2(1./uAspect,1.)*blur*.004;
    vec2 dir=delta*streak*.069;
    vec2 rot=vec2(.91,.41);
    vec3 sum=color;
    float total=1.;
    for(int i=1;i<=12;i++){
      float k=float(i)/12.;
      rot=mat2(-.73737,.67549,-.67549,-.73737)*rot;
      vec2 coord=vUv+radius*rot*sqrt(k)+dir*(k-.5);
      float sd=depthAt(coord);
      float weight=mix(1.,smoothstep(.42,.84,sd/max(.001,depth)),blur);
      sum+=texture2D(tScene,coord).rgb*weight;
      total+=weight;
    }
    color=sum/total;
  } else {
    // Adaptive four-neighbour resolve for moving silhouettes and fine branches.
    vec3 N=texture2D(tScene,vUv+vec2(0.,px.y)).rgb,S=texture2D(tScene,vUv-vec2(0.,px.y)).rgb;
    vec3 E=texture2D(tScene,vUv+vec2(px.x,0.)).rgb,W=texture2D(tScene,vUv-vec2(px.x,0.)).rgb;
    if(uTemporal>1.5){
      vec3 mean=(N+S+E+W+color)*.2;
      vec3 variance=(N*N+S*S+E*E+W*W+color*color)*.2-mean*mean;
      vec3 sigma=sqrt(max(variance,vec3(.000016)))*1.37;
      low=min(vec3(-.008),mean-color-sigma);
      high=max(vec3(.008),mean-color+sigma);
    }
    float diff=abs(lumaNoctua((N+S+W+E)*.25-color));
    float edgeAA=smoothstep(.042,.21,diff);
    color=mix(color,(N+S+E+W)*.25,-.12+.48*edgeAA);
  }
  if(uContact>.5){
    vec2 q=px*1.3;
    float edgeShadow=texture2D(tContact,vUv).r*.36;
    edgeShadow+=.16*(texture2D(tContact,vUv+q).r+texture2D(tContact,vUv-q).r+
      texture2D(tContact,vUv+vec2(q.x,-q.y)).r+texture2D(tContact,vUv-vec2(q.x,-q.y)).r);
    color*=1.-.47*edgeShadow;
    if(depth>1.56){
      vec3 column=mist(vUv,min(depth,119.));
      float strength=smoothstep(1.56,5.,depth);
      float scatter=column.r*(.118+.345*column.b);
      vec3 sunColor=mix(vec3(1.04,.666,.277),vec3(.31,.44,.66),uNight);
      vec3 lit=column.g*mix(vec3(.063,.044,.052),vec3(.015,.027,.042),uNight);
      lit+=sunColor*scatter*(1.-.59*sin(uNight*3.14159));
      color+=strength*(lit-.255*column.g*color);
    }
  }
  vec4 b=texture2D(tBeams,vUv)*.28;
  for(int i=0;i<8;i++){
    float a=float(i)*.785398;
    vec2 offset=vec2(cos(a),sin(a))*px;
    b+=texture2D(tBeams,vUv+offset*5.2)*.056;
    b+=texture2D(tBeams,vUv+offset*14.)*.034;
  }
  color+=b.rgb*.28;
  color+=b.a*mix(vec3(.29,.14,.052),vec3(.067,.089,.121),uNight);
  float veil=exp(-length((vUv-uSource)*vec2(uAspect,1.))*3.);
  color+=uLight*veil*mix(vec3(.065,.031,.013),vec3(.01,.015,.023),uNight);
  color=mix(color,vec3(lumaNoctua(color))*vec3(.89,1.11,1.18)*1.17,uFocus*.57);
  vec3 grade=mix(vec3(1.045,1.01,1.),vec3(.965,1.014,1.036),uNight);
  color*=grade;
  color=mix(vec3(lumaNoctua(color)),color,1.072);
  color=max(vec3(.0),(color-.26)*1.06+.26);
  color*=1.-smoothstep(.19,.79,edge)*(.31+.36*uFocus);
  color+=vec3(.27,.14,.05)*uHit*(.22+edge);
  color=film(color);
  if(uTemporal>.5){
    if(uTemporal>1.5)color=reproject(color,low,high,depth,z);
    gl_FragColor=vec4(color,(log2(depth)+4.)/16.);
    return;
  }
  color+=(grain(gl_FragCoord.xy+mod(floor(uTime*20.),60.))-.5)*.009;
  // Integrate the energy of defocused highlights in approximately linear
  // light. Otherwise a bright window loses its glow across the aperture.
  gl_FragColor=vec4(mix(color,color*color,uExposure),1.);
}
`;
function makePost(ctx){
  const useHDR=!!renderer.extensions.has('EXT_color_buffer_float');
  // The scene is opaque at the end of its pass. R11F_G11F_B10F retains
  // light above 1.0 without a fourth channel or a 64-bit pixel. Keep
  // full half-float precision for the multi-exposure photograph.
  const packed=useHDR&&T.UnsignedInt101111Type!==undefined;
  const target=new T.WebGLRenderTarget(8,8,{
    format:packed?T.RGBFormat:T.RGBAFormat,
    type:packed?T.UnsignedInt101111Type:useHDR?T.HalfFloatType:T.UnsignedByteType,
    depthTexture:new T.DepthTexture(8,8,T.UnsignedIntType)
  });
  const shafts=new T.WebGLRenderTarget(8,8,{depthBuffer:false});
  const air=new T.WebGLRenderTarget(8,8,{depthBuffer:false});
  const recess=new T.WebGLRenderTarget(8,8,{format:T.RedFormat,depthBuffer:false});
  const dims=new V2(), px=new V2(),source=new V2(),screenLight=new V3();
  const contact=quad(contactShader,{tDepth:target.depthTexture,px,uNear:camera.near,uFar:camera.far,uLens:1});
  const exposure=quad(shaftsShader,{tScene:target.texture,tDepth:target.depthTexture,source,px,light:1});
  const scatter=quad(airShader,{tDepth:target.depthTexture,uNear:camera.near,uFar:camera.far,
    uCam:camera.matrixWorld,uLens:ctx.sky.uLens.value,uLensOffset:ctx.sky.uLensOffset.value});
  Object.assign(scatter.material.uniforms,ctx.shared);
  const film=quad(filmShader,{tScene:target.texture,tDepth:target.depthTexture,tBeams:shafts.texture,tContact:recess.texture,tAir:air.texture,uContact:0,uExposure:0,px,
    uTime:0,uDepthFocus:1,uBlur:0,uDiving:0,uSource:source,uLight:0,uFocus:0,uNight:0,uHit:0,uAspect:1,uNear:camera.near,uFar:camera.far});
  const u=film.material.uniforms;
  const lens=new T.OrthographicCamera(-1,1,1,-1,0,1),a=new T.Scene(),b=new T.Scene(),c=new T.Scene();
  const history=makeTemporal(ctx,film,lens,px,dims);
  a.add(exposure);b.add(film);c.add(contact);
  const volume=new T.Scene();volume.add(scatter);
  // Only still photographs allocate a full-size accumulation target.
  // Half float colour blending keeps 32 individual exposures above 8 bits.
  let print=null;
  const paper=new T.Scene();
  const resolve=quad(`
    uniform sampler2D tPrint;
    uniform float uWeight;
    void main(){gl_FragColor=vec4(sqrt(max(vec3(0.),texture2D(tPrint,vUv).rgb*uWeight)),1.);}
  `,{tPrint:null,uWeight:1});
  paper.add(resolve);
  ctx.canAccumulate=useHDR;
  ctx.showPhoto=count=>{
    resolve.material.uniforms.tPrint.value=print.texture;
    resolve.material.uniforms.uWeight.value=1/count;
    renderer.setRenderTarget(null);renderer.render(paper,lens);
  };
  ctx.discardPhoto=()=>{
    print?.dispose();print=null;
    resolve.material.uniforms.tPrint.value=null;
  };
  function accumulate(sample){
    print??=new T.WebGLRenderTarget(dims.x,dims.y,{depthBuffer:false,type:T.HalfFloatType});
    print.setSize(dims.x,dims.y);
    renderer.setRenderTarget(print);
    const clear=renderer.autoClear;
    try{
      renderer.autoClear=false;
      // The first sample overwrites every pixel. Subsequent exposures add.
      film.material.blending=sample===1?T.NoBlending:T.AdditiveBlending;
      renderer.render(b,lens);
    }finally{
      film.material.blending=T.NormalBlending;
      renderer.autoClear=clear;
      renderer.setRenderTarget(null);
    }
    ctx.showPhoto(sample);
  }
  // A single, user-initiated depth read picks the focus plane. Convert to
  // millimetres in the shader so no float readback extension is required.
  const pick=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const pickScene=new T.Scene(),pixel=new Uint8Array(4);
  const spot=quad(`
    uniform sampler2D tDepth;
    uniform vec2 uPoint;
    uniform float uNear,uFar;
    void main(){
      float z=texture2D(tDepth,uPoint).r;
      float mm=floor(1000.*uNear*uFar/(uFar-(uFar-uNear)*z)+.5);
      gl_FragColor=vec4(mod(mm,256.),mod(floor(mm/256.),256.),floor(mm/65536.),255.)/255.;
    }
  `,{tDepth:target.depthTexture,uPoint:new V2(),uNear:camera.near,uFar:camera.far});
  pickScene.add(spot);
  ctx.pickDepth=(x,y)=>{
    spot.material.uniforms.uPoint.value.set(x,y);
    renderer.setRenderTarget(pick);renderer.render(pickScene,lens);renderer.setRenderTarget(null);
    renderer.readRenderTargetPixels(pick,0,0,1,1,pixel);
    return (pixel[0]+256*pixel[1]+65536*pixel[2])*.001;
  };
  function resize(width=renderer.domElement.width,height=renderer.domElement.height){
    history.release();
    ctx.discardPhoto();
    dims.set(width,height);
    target.setSize(dims.x,dims.y);
    shafts.setSize(max(1,Math.ceil(dims.x/4)),max(1,Math.ceil(dims.y/4)));
    air.setSize(shafts.width,shafts.height);
    recess.setSize(max(1,Math.ceil(dims.x/2)),max(1,Math.ceil(dims.y/2)));
    px.set(1/dims.x,1/dims.y);
  }
  // Link the forest, animals and full-screen passes while the globe is
  // still in view. Three keys the program by the output color space, so
  // use the same targets as the real draw, including the final display.
  function* prepare(){
    const materials=new Set(),meshes=[];
    scene.traverse(o=>{
      if(o.isMesh&&!materials.has(o.material)){
        materials.add(o.material);meshes.push(o);
      }
    });
    const compile=(obj,cam,output)=>{
      const previous=renderer.getRenderTarget();
      try{
        renderer.setRenderTarget(output);
        renderer.compile(obj,cam,scene);
      }finally{renderer.setRenderTarget(previous);}
    };
    for(const mesh of meshes){
      compile(mesh,camera,target);
      yield;
    }
    compile(a,lens,shafts);
    yield;
    if(settings.quality==='ultra'){
      compile(c,lens,recess);compile(volume,lens,air);
      yield;
    }
    compile(b,lens,null);
    yield;
  }
  function render(photoSample){
    if(packed){
      const capture=state==='photo';
      if(capture!==(target.texture.type===T.HalfFloatType)){
        target.dispose();
        target.texture.format=capture?T.RGBAFormat:T.RGBFormat;
        target.texture.type=capture?T.HalfFloatType:T.UnsignedInt101111Type;
      }
    }
    renderer.setRenderTarget(target);
    renderer.render(scene,camera);
    screenLight.copy(night>.58?ctx.shared.uMoon.value:ctx.shared.uSun.value).multiplyScalar(1200).add(camera.position).project(camera);
    const visible=screenLight.z<=1&&abs(screenLight.x)<1.9&&abs(screenLight.y)<1.9?1:0;
    source.set(screenLight.x*.5+.5,screenLight.y*.5+.5);
    const light=visible*(1.-.91*sin(night*PI));
    exposure.material.uniforms.light.value=light;
    renderer.setRenderTarget(shafts);renderer.render(a,lens);
    u.uContact.value=+(settings.quality==='ultra');
    if(u.uContact.value){
      contact.material.uniforms.uLens.value=2.*Math.tan(camera.fov*.5*RAD);
      renderer.setRenderTarget(recess);renderer.render(c,lens);
      renderer.setRenderTarget(air);renderer.render(volume,lens);
    }
    u.uTime.value=ctx.time;u.uAspect.value=camera.aspect;u.uDepthFocus.value=ctx.focusDistance;
    const still=state==='photo'||state==='replay';
    u.uExposure.value=+!!photoSample;
    u.uBlur.value=photoSample?0:ctx.blur;u.uDiving.value=reduced()||still?0:ctx.dive;u.uFocus.value=still?0:ctx.focus;
    u.uHit.value=still?0:ctx.flash;u.uNight.value=night;u.uLight.value=light;
    if(photoSample)accumulate(photoSample);
    else history.present(b);
  }
  function releaseFrame(){
    history.release();
    ctx.discardPhoto();
    target.dispose();shafts.dispose();recess.dispose();air.dispose();
  }
  function dispose(){
    releaseFrame();history.dispose();pick.dispose();
    for(const o of [exposure,film,contact,scatter,resolve,spot]){o.material.dispose();o.geometry.dispose();}
  }
  // Compile against the eight-pixel targets. The loader expands them
  // to the drawing buffer size after the map has been released.
  return {resize,render,dispose,prepare,releaseFrame,begin:history.begin};
}
function makeReflection(ctx){
  const tex=new T.WebGLRenderTarget(512,320), cam=new T.PerspectiveCamera(), d=new V3(), up=new V3();
  const view=new T.Frustum(),vp=new T.Matrix4();
  const u=ctx.water.material.uniforms;
  u.uMirror.value=tex.texture;
  let i=0,sky=-1;
  function resize(width=renderer.domElement.width){
    // Keep soft, distorted reflections in proportion to the main image.
    const w=settings.quality==='ultra'?clamp(Math.round(.55*width),min(768,Math.round(1792*camera.aspect)),1792):512;
    tex.setSize(max(1,w),clamp(Math.ceil(w/camera.aspect),1,1792));
    u.uMirrorReady.value=0;
  }
  function render(){
    const dist=ctx.land.waterDist(camera.position.x,camera.position.z);
    if(settings.quality==='regular' || camera.position.y<.05 || dist>138){
      u.uMirrorReady.value=0;return;
    }
    view.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    if(!ctx.waterBounds.some(b=>view.intersectsBox(b))){u.uMirrorReady.value=0;return;}
    if(ctx.blur>0&&state!=='photo'&&u.uMirrorReady.value&&abs(sky-night)<.038&&i++%4!==0)return;
    sky=night;
    cam.copy(camera);cam.position.y*=-1;
    camera.getWorldDirection(d);d.y*=-1;
    up.set(0,1,0).applyQuaternion(camera.quaternion);up.y*=-1;cam.up.copy(up);
    cam.lookAt(d.add(cam.position));cam.updateMatrixWorld();
    u.uRefVP.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
    u.uMirrorReady.value=1;
    ctx.water.visible=false;ctx.shared.uReflect.value=1;
    const visible=ctx.actor.visible;
    ctx.actor.visible=visible&&dist<11.;
    const vis=ctx.noMirror.map(obj=>obj.visible);
    ctx.noMirror.forEach(obj=>obj.visible=false);
    ctx.sky.uCam.value=cam.matrixWorld;
    ctx.shared.uEye.value=cam.position;
    renderer.setRenderTarget(tex);renderer.render(scene,cam);renderer.setRenderTarget(null);
    ctx.shared.uEye.value=camera.position;
    ctx.actor.visible=visible;
    ctx.noMirror.forEach((obj,k)=>obj.visible=vis[k]);
    ctx.sky.uCam.value=camera.matrixWorld;
    ctx.shared.uReflect.value=0;ctx.water.visible=true;
  }
  resize();
  return {resize,render,dispose(){tex.dispose();u.uMirrorReady.value=0;}};
}


// Close trees use bent branch meshes. We draw those same specimens into an
// atlas once for the far canopy to retain their profile at long distances.
const woodlandHeader=`
attribute vec4 root;
attribute vec4 variation;
uniform float uRange,uTime,uBake;
uniform vec3 uEye,uBird,uForward;
uniform float uInFlight;
varying vec3 vP,vN,vC;varying vec2 vUV;
varying vec3 vHue;
varying float vFade;
`;
const treeVertex=`
${woodlandHeader}
attribute vec3 color,hinge,limb,bud;
uniform float uBranchRange,uReflect,uSnow;
vec3 toPath(vec3 p){
  vec3 offset=p-uBird;
  vec3 back=uEye-uBird;
  vec3 behind=offset-back*clamp(dot(offset,back)/max(.001,dot(back,back)),0.,1.);
  vec3 ahead=offset-uForward*clamp(dot(offset,uForward),0.,2.64);
  return dot(ahead,ahead)<dot(behind,behind)?ahead:behind;
}
void main(){
  float a=variation.x,c=cos(a),s=sin(a);
  mat2 turn=mat2(c,-s,s,c);
  vec3 p=position;
  p.xz=turn*p.xz*variation.y;
  vN=normal;vN.xz=turn*vN.xz;
  float range=length(uEye.xz-root.xz);
  vFade=uBake>.5?1.:1.-smoothstep(uRange*.72,uRange,range);
  bool leaf=color.r>.5;
  bool trunk=!leaf&&color.g>.84;
  if(!trunk&&range<26.&&uBake<.5&&uReflect<.5){
    vec3 base=hinge*2.;
    base.xz=turn*base.xz*variation.y;
    vec3 joint=base*root.w+root.xyz;
    vec3 arm=limb*(2.*root.w);
    arm.xz=turn*arm.xz*variation.y;
    // The whole bough shares its joint, including the spine and all
    // of its secondary shoots. Resolve a coarse silhouette into an
    // overlapping fork as the lens approaches, without pixel dithering.
    if(uBranchRange!=0.){
      float d=distance(uEye,joint+arm*.53)/abs(uBranchRange);
      float close=1.-smoothstep(.42,1.,d);
      vec3 shoot=bud*2.;
      shoot.xz=turn*shoot.xz*variation.y;
      if(uBranchRange>0.)p=mix(shoot,p,smoothstep(.0,.73,close));
      else if(leaf)p=mix(shoot,p,1.-smoothstep(.32,.995,close));
    }
    if(uInFlight>.001&&range<16.){
      // Find the closest point on the branch to the swept path. The
      // eye can bank around the bird, so measure both halves separately.
      vec3 axis=uBird+2.64*uForward-uEye;
      axis*=inversesqrt(max(.001,dot(axis,axis)));
      vec3 lateral=arm-axis*dot(arm,axis);
      bool broad=color.r<-.5||(color.r>2.5&&uSnow<.5);
      float t=clamp(dot(uEye-joint,lateral)/(.076+dot(lateral,lateral)),.2,broad?1.64:1.);
      vec3 away=toPath(joint+arm*t);
      float side=length(away);
      float spread=broad?root.w*.21:.0;
      float pressure=uInFlight*(1.-smoothstep(.38+.47*spread,2.35+spread,side));
      // Fold inward at the attachment and lift or depress the flexible
      // end. Every shoot inherits this motion from its parent limb.
      vec3 offset=p-base;
      float reach=clamp(dot(offset*root.w,arm)/(.002+dot(arm,arm)),0.,1.18);
      float fold=pressure*(broad?.89:.66+.26*(1.-t));
      offset*=1.-fold;
      // If the tip has already crossed the flight path, swing back
      // toward the supporting tree instead of through the bird.
      vec3 swing=toPath(joint)*.54+away*.48+vec3(0.,-.16,0.);
      float bend=pressure*reach*min(1.06,length(arm)*.64);
      p=base+offset+swing*(bend/(.29+length(swing)))/root.w;
    }
  }
  float motion=sin(uTime*1.36+dot(root.xz,vec2(.41,.64))+p.y*1.51);
  p.x+=.0038*motion*p.y*p.y;
  if(leaf){
    p.z+=.0027*motion*uv.y;
    float phase=dot(root.xz,vec2(.63,.97))+p.x*33.+p.z*21.+uTime*3.1;
    p.y+=.0021*(.65*sin(phase)+.31*cos(phase*2.37))*uv.y*uv.y;
  }
  vP=root.xyz+p*root.w;vUV=uv;vC=color;
  vHue=vec3(variation.z,variation.w,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`;
const canopyShared=`
${lightingGLSL}
${baseVaryings}
varying vec3 vHue;
varying float vFade;
vec3 foliageLight(vec3 color, vec3 normal, float occ, float transmission){
  vec3 n=normalize(normal);
  float lam=max(-.19,dot(n,uLight));
  float facing=max(0.,dot(normalize(vP-uEye),uLight));
  float rim=pow(facing,3.)*transmission;
  float shadow=shadowAt(vP+vec3(0.,.09,0.));
  vec3 w=uAmbient*(.82+.17*n.y)+uKey*((.078+.67*max(.0,lam)+.29*rim)*(.35+.65*shadow));
  vec3 brightness=color*w*occ;
  // Cool, diffuse light enters a shaded crown through the sky hemisphere.
  // The waxy cuticle reflects a tighter highlight on the newest leaves.
  vec3 V=normalize(uEye-vP);
  float fres=pow(1.-min(1.,abs(dot(n,V))),3.);
  float glint=pow(abs(dot(n,normalize(V+uLight))),19.);
  float frost=smoothstep(.29,.7,color.b)*uSnow;
  brightness+=uNight*vec3(.056,.098,.162)*(.27+.47*fres+.18*n.y)*occ*(1.-.37*frost);
  brightness+=uKey*transmission*(.206*glint+.06*fres)*(.16+.84*shadow)*occ;
  return brightness+color*uKey*(.25*rim*occ);
}
`;
const treeFragment=`
${canopyShared}
uniform sampler2D uBark,uBarkN,uOak,uOakN,uA,uB,uLeaf,uTwigN;
void main(){
  vec4 al;
  // Compute the gradients before the alpha and distance cuts. Keep the
  // actual detail fetches limited to the portion near the camera.
  vec2 dx=dFdx(vUV),dy=dFdy(vUV);
  #ifndef TREE_ATLAS
  vec3 dpdx=dFdx(vP),dpdy=dFdy(vP);
  #endif
  if(vFade<.001)discard;
  bool bark=vC.r<.5;
  if(vFade<.999&&randAt(gl_FragCoord.xy)>vFade)discard;
  if(bark)al=vC.r<-.5?textureGrad(uOak,vUV,dx,dy):textureGrad(uBark,vUV,dx,dy);
  else if(vC.r<1.5)al=textureGrad(uA,vUV,dx,dy);
  else if(vC.r<2.5)al=textureGrad(uB,vUV,dx,dy);
  else al=textureGrad(uLeaf,vUV,dx,dy);
  if(al.a<.345)discard;
  float conifer=float((vC.r<2.5||uSnow>.5)&&!bark);
  vec3 leafTint=mix(vec3(.82,.78,.79),vec3(.66,.82,.67),conifer);
  leafTint=mix(leafTint,vec3(1.),uSnow*smoothstep(.29,.64,al.b));
  vec3 col=al.rgb*(bark?vec3(.87):leafTint)*vC.b;
  if(!bark)col*=1.+.36*(1.-al.a);
  #ifdef TREE_ATLAS
  gl_FragColor=vec4(col*vC.g*(.92+.16*vN.y),1.);
  #else
  col*=bark?vec3(1.):vec3(vHue.xy,.91);
  vec3 normal=normalize(vN);
  float distanceToEye=distance(vP,uEye);
  float occ=vC.g;
  if(distanceToEye<31.){
    float fine=1.-smoothstep(13.,31.,distanceToEye);
    if(bark){
      vec3 detail=(vC.r<-.5?textureGrad(uOakN,vUV,dx,dy):textureGrad(uBarkN,vUV,dx,dy)).rgb*2.-1.;
      normal=tangentNormal(normal,dpdx,dpdy,dx,dy,vec3(detail.xy*.72*fine,detail.z));
    }else{
      // Each spray has its own relief and occlusion fields. Tangents
      // follow the bend of this branch, including its movement in wind.
      vec2 tile=vec2(vC.r-1.,1.-uSnow);
      if(uSnow>.5&&vC.r>2.5)tile=vec2(0.,1.);
      vec2 scale=1./vec2(3.,2.);
      vec3 detail=textureGrad(uTwigN,(tile+vUV)*scale,dx*scale,dy*scale).rgb;
      normal=tangentNormal(normal,dpdx,dpdy,dx,dy,vec3((detail.xy-.5)*2.4*fine,.87));
      occ*=mix(1.,detail.z*1.105,fine);
      if(uSnow>.5&&vC.r<2.5){
        // Show the shaded needles below the upper layer of snow.
        float back=1.-smoothstep(-.59,.03,dot(normalize(vN),normalize(uEye-vP)));
        if(back>.01){
          vec3 lower=textureGrad(uLeaf,vUV,dx,dy).rgb;
          col=mix(col,lower*vec3(.69,.83,.65),.73*back*fine);
          occ*=1.-.198*back*fine;
        }
      }
    }
  }
  vec3 lit=foliageLight(col,normal,occ,bark?.0:.71);
  gl_FragColor=vec4(foggy(lit,vP),1.);
  #endif
}
`;
const forestVertex=`
${woodlandHeader}
attribute float treeIndex;
uniform float uCasting;
void main(){
  vec2 look=normalize(uEye.xz-root.xz+vec2(.0001,.0002));
  if(uCasting>.5)look=normalize(vec2(.34,-1.));
  vec2 side=vec2(look.y,-look.x);
  vec3 p=root.xyz;
  p.y+=(uv.y*1.20-.074)*root.w;
  p.xz+=side*(uv.x-.5)*root.w*variation.y*1.12;
  p.x+=.0038*root.w*uv.y*uv.y*sin(uTime*1.36+dot(root.xz,vec2(.41,.64))+uv.y*1.51);
  float dist=length(root.xz-uEye.xz);
  vFade=uCasting>.5?1.:smoothstep(uRange*.72,uRange,dist);
  vP=p;vUV=vec2((uv.x+treeIndex)*.25,uv.y);
  vC=vec3(1.);
  vHue=vec3(variation.z,variation.w,.94);
  vec2 normal=look*.5+side*(uv.x-.5)*3.;
  vN=vec3(normal.x,.3+uv.y*.45,normal.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  if(vFade<.001||dist>1030.)gl_Position=vec4(0.,-3.,0.,1.);
}
`;
const forestFragment=`
${canopyShared}
uniform sampler2D uTree;
void main(){
  vec4 t=texture2D(uTree,vUV);
  if(t.a<.305)discard;
  if(vFade<.999&&randAt(gl_FragCoord.xy)<1.-vFade)discard;
  vec3 col=t.rgb/max(.31,t.a);
  vec3 lit=foliageLight(col*vHue,vN,1.,.63);
  float high=smoothstep(49.,129.,vP.y)*smoothstep(285.,653.,length(vP-uEye));
  vec3 exposed=lit*.51+vec3(.034,.054,.091)*uNight;
  gl_FragColor=vec4(mix(foggy(lit,vP),exposed,high*(.21+.23*uNight)),1.);
}
`;
// A hinge belongs to one complete branch. Fixed-point local coordinates
// resolve less than 1.3 mm on even the tallest foreground trees.
class TreeBatch extends Batch{
  hinges=[];limbs=[];buds=[];
  attach(p,d,len){
    this.origin=p;
    this.arm=d.clone().multiplyScalar(len);
  }
  pin(first,point,d,len){
    const p=this.origin||point,arm=this.origin?this.arm:d.clone().multiplyScalar(len);
    const bud=this.shoot||point;
    const bx=Math.round(bud.x*16383.5),by=Math.round(bud.y*16383.5),bz=Math.round(bud.z*16383.5);
    const x=Math.round(p.x*16383.5),y=Math.round(p.y*16383.5),z=Math.round(p.z*16383.5);
    const a=Math.round(arm.x*16383.5),b=Math.round(arm.y*16383.5),c=Math.round(arm.z*16383.5);
    for(let i=first;i<this.p.length;i+=3){
      this.hinges.push(x,y,z);this.limbs.push(a,b,c);this.buds.push(bx,by,bz);
    }
  }
  tube(points,...args){
    const first=this.p.length;
    super.tube(points,...args);
    this.pin(first,points[0],points.at(-1).clone().sub(points[0]),1);
  }
  geometry(){
    const model=new T.BufferGeometry();
    model.setAttribute('position',new T.Float32BufferAttribute(this.p,3));
    model.setAttribute('normal',unitNormals(this.n));
    model.setAttribute('color',halfAttribute(this.c,3));
    model.setAttribute('uv',halfAttribute(this.uv,2));
    model.setIndex(this.i);
    model.setAttribute('hinge',new T.Int16BufferAttribute(this.hinges,3,true));
    model.setAttribute('limb',new T.Int16BufferAttribute(this.limbs,3,true));
    model.setAttribute('bud',new T.Int16BufferAttribute(this.buds,3,true));
    return model;
  }
}
function spray(g,p,dir,len,width,roll,bend,type,brightness){
  const first=g.p.length;
  const side=new V3().crossVectors(Y,dir).normalize().applyAxisAngle(dir,roll);
  const n=new V3().crossVectors(dir,side).normalize();
  const q=new V3(),nor=new V3();
  const cv=type===3?.15:.21;
  for(let j=0;j<=3;j++){
    const f=j/3;
    for(let k=0;k<=2;k++){
      const x=k-1;
      q.copy(p).addScaledVector(dir,f*len).addScaledVector(side,width*x*(.39+.61*sin(f*PI*.76)));
      q.y+=len*bend*f*(1.-f)-cv*width*x*x;
      nor.copy(n).addScaledVector(side,x*.55).addScaledVector(dir,-bend*(1.-2.*f)).normalize();
      const idx=g.vertex(q.x,q.y,q.z,nor.x,nor.y,nor.z,k/2,f,type,.47+.29*f+.24*q.y,brightness);
      if(j&&k)g.quad(idx-4,idx-3,idx,idx-1);
    }
  }
  g.pin(first,p,dir,len);
}
// A distant spray splits into an arched stem and staggered lateral shoots
// at close range. Keep a separate random stream so the two levels always
// meet at the same joints, including under wind and wing displacement.
function branchGrowth(g,fine,snow,index){
  const random=sequence(9113+index*727);
  const side=new V3(),stem=new V3(),start=new V3(),tip=new V3(),mid=new V3();
  return function branch(p,dir,len,width,roll,bend,type,brightness){
    spray(g,p,dir,len,width,roll,bend,type,brightness);
    // Detail unfolds from this shoot while the entire limb bends at its
    // parent joint. Secondary sprays never move away from their host.
    fine.shoot=p;
    const broad=type===3;
    side.crossVectors(Y,dir).normalize().applyAxisAngle(dir,roll);
    function onStem(v,t){
      v.copy(p).addScaledVector(dir,len*t);
      v.y+=len*bend*t*(1.-t);
      return v;
    }
    const reach=.83+.09*random();
    onStem(mid,.43);onStem(tip,reach);
    const r=len*(broad?.008:.0086);
    fine.tube([p,mid,tip],[r,r*.65,r*.165],3,[broad?-1:0,.69,.83],0,4,false);
    const fork=t=>t<.43?start.copy(p).lerp(mid,t/.43):start.copy(mid).lerp(tip,(t-.43)/(reach-.43));
    const rows=broad?3:4;
    for(let i=0;i<rows;i++)for(const sign of [-1,1]){
      const t=.13+.68*(i+.46*random())/rows;
      fork(t);
      const out=width*(.66+.46*random())*(1.-.43*t);
      const run=len*(.21+.138*random())*(1.-.37*t);
      stem.copy(dir).multiplyScalar(run).addScaledVector(side,sign*out);
      // Weighted tips hang lower. The dry needles on the underside of a
      // snow-covered fork project below the clump which shades them.
      stem.y+=len*(broad?.19*random()-.05:snow?-.068-.12*random():-.146*random());
      const length=stem.length();stem.normalize();
      const tilt=roll*.67+sign*(.27+.864*random());
      const span=width*(.32+.19*random())*(1.-.24*t)*(broad?1.:.78);
      const albedo=brightness*(.86+.28*random());
      const growth=broad?3:1+((i+type+(sign>0?1:0))%2);
      spray(fine,start,stem,length,span,tilt,.08+.374*random(),growth,albedo);
      if(snow&&i%2===0){
        stem.y-=.56;stem.normalize();
        spray(fine,start,stem,length*.94,span*.74,tilt+.31,-.16,3,albedo*.77);
      }
    }
    fork(.626);
    spray(fine,start,dir,len*.392,width*.303,roll+.37,.07,type,brightness*1.1);
    fine.shoot=null;
  };
}
function specimen(index,ctx){
  const rng=sequence(843+index*205);
  const g=new TreeBatch(),fine=new TreeBatch(),branch=branchGrowth(g,fine,ctx.snow,index);
  const broad=!ctx.snow&&index>1;
  const s=ctx.snow?1:0;
  const height=broad?.85:1;
  const radius=broad?.022:.014;
  const trunk=[],radii=[];
  const lean=(rng()-.5)*(broad?.14:.044);
  const pos=t=>new V3(lean*t*t,t,.0028*sin(t*9+index));
  for(let i=0;i<=14;i++){
    const t=i/14;
    trunk.push(pos(t*height-.012));radii.push((1.07-t)**.91*radius*(i===0?1.65:1));
  }
  g.tube(trunk,radii,12,[broad?-1:0,.86,.92],.036,3.7);
  function hinge(p,dir,len=1){
    g.attach(p,dir,len);fine.attach(p,dir,len);
  }
  function stick(p,q,r,l=4) {
    g.tube([p,q],[r,r*.25],l,[broad?-1:0,.72,.83],0,4,false);
  }
  const dir=a=>new V3(cos(a),0,sin(a));
  if(!broad) {
    const start=[.11,.24,.083,.35][index];
    const width=[.205,.187,.147,.21][index];
    const levels=22+index;
    for(let j=0;j<levels;j++){
      const t=j/(levels-1),f=start+(.963-start)*t;
      const count=Math.floor(4+rng()*4);
      const l0=(.92+rng()*.24)*width*(1.-t*.932)**.69;
      for(let k=0;k<count;k++){
        if(rng()<.066)continue;
        const yaw=k*TAU/count+j*2.372+.52*rng();
        const d=dir(yaw);
        const len=l0*(.68+.49*rng());
        const origin=pos(f+(rng()-.5)*.033);
        d.y=-.31-.23*s+.72*t*t+.29*(rng()-.5);
        if(j===levels-1)d.y+=.81;
        d.normalize();
        const pitch=(rng()-.5)*.97;
        const w=len*(.246+.19*rng());
        hinge(origin,d,len);
        const curve=-.17+.24*rng();
        branch(origin,d,len,w,pitch,curve,1+(k%2),.77+.38*rng());
        const tip=dir(yaw+.37*(rng()-.5));
        tip.y=d.y-.21-.45*rng();
        tip.normalize();
        if(k%2===0){
          const fork=origin.clone().addScaledVector(d,len*.26);
          fork.y+=len*curve*.26*.57;
          branch(fork,tip,len*.63,w*.82,pitch+1.12,.24,1+(j%2),.83+.31*rng());
        }
      }
    }
    // Shaded lower limbs are broken off at different ages. Give the
    // survivors a crooked, drooping spine and brittle, tapering forks.
    for(let i=0;i<29;i++){
      const p=pos(start*.21+rng()*(start+.076)),angle=rng()*TAU;
      const reach=.022+rng()**2*.085,slope=-.44+rng()*.63;
      const r=.0016+.012*reach;
      const elbow=p.clone().addScaledVector(dir(angle),.58*reach);
      elbow.y+=reach*(.035+slope*.37);
      const tip=elbow.clone().addScaledVector(dir(angle+.55*(rng()-.5)),.42*reach);
      tip.y+=reach*(slope*.66-.135);
      hinge(p,tip.clone().sub(p));
      g.tube([p,elbow,tip],[r,r*.59,r*.17],4,[0,.72,.83],.04,6,false);
      if(reach<.045)continue;
      for(let fork=0;fork<3;fork++){
        const a=angle+(fork%2?-1:1)*(.55+.78*rng());
        const joint=elbow.clone().lerp(fork<2?tip:p,rng()*.49);
        const end=joint.clone().addScaledVector(dir(a),reach*(.14+.32*rng()));
        end.y+=reach*(rng()*.29-.24);
        fine.tube([joint,end],[r*.4,r*.046],3,[0,.71,.95],0,8,false);
      }
    }
  } else {
    const spread=index===2?.295:.335;
    for(let j=0;j<14;j++) {
      const yaw=j*2.399+rng()*.43;
      const f=j/14;
      const p=pos(.259+f*.51);
      const q=p.clone().addScaledVector(dir(yaw),spread*(1-f*.49)*(.38+.28*rng()));
      q.y+=.119+rng()*.093;
      const mid=p.clone().lerp(q,.53).add(new V3(.023*rng(),.012,-.021));
      hinge(p,q.clone().sub(p));
      g.tube([p,mid,q],[.014*(1.-.56*f),.006,.0035],5,[-1,.8,.95],.05,4,false);
      for(let i=0;i<5;i++){
        const a=yaw+(rng()-.5)*2.91;
        const end=q.clone().addScaledVector(dir(a),.034+rng()*.092);
        end.y=clamp(q.y+rng()*.121-.035,.21,.949);
        stick(i===0?mid:q,end,.0042);
        for(let k=0;k<5;k++){
          const d=dir(a+(rng()-.5)*4.2);
          d.y=(rng()-.35)*1.59;d.normalize();
          const len=.095+rng()*.089;
          branch(end,d,len,len*(.36+.31*rng()),(rng()-.5)*2.34,.05+rng()*.38,3,.7+.54*rng());
        }
      }
    }
  }
  return {model:g.geometry(),detail:fine.geometry(),profile:{height,lean,radius}};
}
function treeRows(maxCount) { return new Float32Array(maxCount*8); }
function makeForest(ctx) {
  const {land,snow}=ctx;
  const rng=sequence(snow?32422:73913);
  const trees=ctx.trees,roots=new Map();
  function plant(x,z,h,kind,wide=.83+rng()*.48){
    const y=land.height(x,z);
    const hue=snow?.9+rng()*.14:.76+rng()*.39;
    const bright=snow?.92+.17*rng():.77+.34*rng();
    const a=rng()*TAU;
    const r=(kind>=2&&!snow?.028:.019)*h;
    if(max(abs(x),abs(z))<271){
      const tx=Math.floor(x/4),tz=Math.floor(z/4);
      for(let i=tx-1;i<=tx+1;i++)for(let j=tz-1;j<=tz+1;j++){
        if(roots.get(i*1024+j)?.some(t=>(x-t.x)**2+(z-t.z)**2<(r+t.r+2.13)**2))return;
      }
      const cell=tx*1024+tz;
      if(!roots.has(cell))roots.set(cell,[]);
      roots.get(cell).push({x,z,r});
    }
    const params=[x,y-.025*h,z,h,a,wide,hue,bright];
    trees.push({x,y,z,r,h,kind,params});
    if(max(abs(x),abs(z))<256)ctx.splat(x,z,1.5+h*(kind>=2&&!snow?.33:.23),.78);
  }
  // The first corridor remains clear enough to learn how to bank and strike.
  const density=snow?5.25:5.1;
  for(let i=-51;i<=51;i++)for(let j=-51;j<=51;j++){
    const x=(i+.94*rng())*density,z=(j+.94*rng())*density;
    const v=land.cover(x,z),edge=land.waterDist(x,z);
    if(rng()>v*.93||edge<.95||abs(x-land.path(z))<2.2)continue;
    if(abs(x)<15&&z>22&&z<94)continue;
    if(x>-16&&x<19&&z>64&&z<97)continue;
    if(!snow&&z>-22&&z<79&&x>-5&&x<.78*(87-z)+4&&rng()>.065)continue;
    if(snow&&z>-15&&z<78&&x>8&&x<.68*(87-z)+4&&rng()>.28)continue;
    if(ctx.houses.some(h=>hypot(h.x-x,h.z-z)<h.r+1.15))continue;
    if(ctx.trailDistance(x,z)<.98||ctx.poles.some(p=>(p.x-x)**2+(p.z-z)**2<3.1))continue;
    if(abs(x-ctx.bridge.x)<ctx.bridge.half+2 && abs(z-ctx.bridge.z)<4)continue;
    const kind=snow?Math.floor(rng()*4):rng()<.52?Math.floor(rng()*2):2+Math.floor(rng()*2);
    const h=(snow?8:9)+(rng()**.85)*12;
    plant(x,z,h*(rng()<.17?.47:1)*(x>-5&&z<75&&z>-27&&x<(87-z)*.75?.55:1),kind);
  }
  for(let i=0;i<24600;i++){
    const r=254+pow(rng(),1.47)*682,a=rng()*TAU;
    const x=r*sin(a),z=r*cos(a);
    if(max(abs(x),abs(z))<265)continue;
    const y=land.height(x,z);
    if(y>125||y<.4||fbm(x*.016,z*.016,3)<-.181)continue;
    plant(x,z,9+rng()*13,Math.floor(rng()*4));
  }
  for(const [x,z,h,k] of [[-9,61,15,0],[-14,55,18,1],[-20,62,12,3],[-27,49,17,2],[24,64,15,0],[29,72,18,2],[22,57,10,1],[-9,5,13,3],[-17,-2,16,1]]){
    if(land.waterDist(x,z)>1)plant(x,z,h,k);
  }
  ctx.localTrees=trees.filter(t=>max(abs(t.x),abs(t.z))<265);
  const textureSize=min(renderer.capabilities.maxTextureSize/4,640);
  const atlas=new T.WebGLRenderTarget(textureSize*4,textureSize,{
    type:T.UnsignedByteType,minFilter:T.LinearMipMapLinearFilter,magFilter:T.LinearFilter,
    generateMipmaps:true,depthBuffer:false
  });
  ctx.extra.push(atlas);
  const treeM=ctx.material(treeVertex,treeFragment,{
    uBark:texture('world/pine',true,4),uBarkN:texture('world/pineN',true,4),
    uOak:texture(snow?'world/pine':'world/oak',true,4),uOakN:texture(snow?'world/pineN':'world/oakN',true,4),
    uTwigN:texture('world/twigN',false,4),
    uA:texture('world/'+(snow?'frost':'spray')+'0',false,4),
    uB:texture('world/'+(snow?'frost':'spray')+'1',false,4),uLeaf:texture(snow?'world/spray0':'world/spray2',false,4),
    uRange:68,uBake:0,uBranchRange:0
  });
  const closeM=ctx.material(treeVertex,treeFragment);
  closeM.uniforms={...treeM.uniforms,uBranchRange:{value:0}};
  const billM=ctx.material(forestVertex,forestFragment,{uRange:68,uTree:atlas.texture,uCasting:0});
  // The atlas is baked before a depth texture exists. Compile its unlit
  // fragment path separately so it never binds a placeholder shadow sampler.
  const bakeM=ctx.material(treeVertex,treeFragment,{},{defines:{TREE_ATLAS:1}});
  bakeM.uniforms={...treeM.uniforms,uBake:{value:1},uBranchRange:{value:0}};
  ctx.extra.push(bakeM);
  const labels=[['root',4],['variation',4]];
  const meshes=[],bakers=[],forks=[],profiles=[];
  for(let i=0;i<4;i++){
    const {model,detail,profile}=specimen(i,ctx);
    profiles.push(profile);
    const sample=addInstances(model,bakeM,[0,0,0,1,0,1,1,1],8,labels);
    const mesh=addInstances(model,treeM,treeRows(280),8,labels);
    const nearby=addInstances(detail,closeM,treeRows(64),8,labels,0);
    forks.push(nearby);ctx.group.add(nearby);ctx.noMirror.push(nearby);
    bakers.push(sample);
    meshes.push(mesh);ctx.group.add(mesh);ctx.extra.push(sample.geometry);
  }
  // Match the centre and taper of a trunk at the height of the wing
  // or camera. The bend at the top can exceed the radius at the base.
  ctx.stem=(tree,y,out,time=ctx.time)=>{
    if(!tree.params)return out.set(tree.x,tree.r,tree.z);
    const [x,ground,z,h,a,width]=tree.params;
    const {lean,radius,height}=profiles[tree.kind];
    const t=clamp((y-ground)/h,-.012,height-.012);
    const c=cos(a),s=sin(a),dx=lean*t*t,dz=.0028*sin(t*9+tree.kind);
    const sway=.0038*sin(time*1.36+x*.41+z*.64+t*1.51)*t*t;
    const f=(t+.012)/height;
    const size=radius*h*width*(1.07-f)**.91*(1+.65*max(0,1.-14*f));
    return out.set(x+h*(width*(c*dx+s*dz)+sway),size,z+h*width*(c*dz-s*dx));
  };
  // Far crowns are depth tested and shaded in the same air as the near trees.
  // Sparse hulls reduce overdraw in the conifers' transparent corners.
  const billboard=new Batch();
  for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]])billboard.vertex(0,0,0,0,1,0,u,v);
  billboard.quad(0,1,2,3);
  const allRows=trees.flatMap(t=>[...t.params,t.kind]);
  const far=addInstances(billboard.geometry(),billM,allRows,9,[...labels,['treeIndex',1]]);
  ctx.group.add(far);
  const shadow=ctx.material(forestVertex,forestFragment,{uTree:atlas.texture,uCasting:1,uRange:0});
  const caster=new T.Mesh(far.geometry,shadow);
  ctx.extra.push(shadow);
  ctx.cast(caster,`varying vec2 vUV;uniform sampler2D uTree;
    void main(){if(texture2D(uTree,vUV).a<.31)discard;gl_FragColor=vec4(1.);}`);
  function bake(){
    // Render the four specimens at twice the final size. Only a filtered
    // colour atlas remains resident during flight, with no multisample or
    // depth buffers. The temporary target is gone before shadow allocation.
    const size=atlas.width*2<=renderer.capabilities.maxTextureSize?textureSize*2:textureSize;
    const supersampled=new T.WebGLRenderTarget(size*4,size);
    const s=new T.Scene(),c=new T.OrthographicCamera(-.56,.56,.60,-.60,.01,6);
    c.position.set(0,.526,2.2);c.lookAt(0,.526,0);
    const col=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha();
    renderer.setClearColor(0,0);renderer.setRenderTarget(supersampled);renderer.clear();
    renderer.autoClear=false;
    for(let i=0;i<4;i++){
      s.add(bakers[i]);supersampled.viewport.set(i*size,0,size,size);renderer.setRenderTarget(supersampled);
      renderer.render(s,c);s.remove(bakers[i]);
    }
    const filter=quad(`
      uniform sampler2D crowns;
      void main(){gl_FragColor=texture2D(crowns,vUv);}
    `,{crowns:supersampled.texture});
    s.add(filter);renderer.setRenderTarget(atlas);renderer.render(s,c);
    renderer.setRenderTarget(null);renderer.autoClear=true;renderer.setClearColor(col,alpha);
    filter.material.dispose();filter.geometry.dispose();supersampled.dispose();
  }
  let baked=false;
  ctx.rebakeTrees=()=>{baked=false;};
  const sight=makeVisibility();
  ctx.prepareTrees=()=>{
    if(!baked){bake();baked=true;}
    if(!sight.changed())return;
    const range=65*preset[settings.quality].detail;
    const close=settings.quality==='ultra'?9.4:0;
    treeM.uniforms.uBranchRange.value=-close;
    closeM.uniforms.uBranchRange.value=close;
    const x=camera.position.x,z=camera.position.z;
    treeM.uniforms.uRange.value=billM.uniforms.uRange.value=range;
    const counts=[0,0,0,0],detailCounts=[0,0,0,0];
    for(const t of ctx.localTrees){
      if(t.perch)continue;
      const d=(t.x-x)**2+(t.z-z)**2;
      if(d>(range+2)**2||counts[t.kind]>=280)continue;
      if(!sight.visible(t.x,t.y+t.h*.52,t.z,t.h*.79,sqrt(d),settings.quality==='ultra'))continue;
      const data=meshes[t.kind].geometry.getAttribute('root').data;
      data.array.set(t.params,counts[t.kind]++*8);
      const radius=t.h*(t.kind>1&&!snow?.61:.34);
      if(close&&d<(close+radius+2)**2&&detailCounts[t.kind]<64){
        const nearby=forks[t.kind].geometry.attributes.root.data;
        nearby.array.set(t.params,detailCounts[t.kind]++*8);
      }
    }
    for(let i=0;i<4;i++){
      const geo=meshes[i].geometry;
      geo.instanceCount=counts[i];geo.attributes.root.data.needsUpdate=true;
      const detail=forks[i].geometry;
      detail.instanceCount=detailCounts[i];detail.attributes.root.data.needsUpdate=true;
    }
  };
  makePerch(ctx,treeM);
}
// Perch and understory at the scale seen from talon height.
const barkFragment=`
${lightingGLSL}
${baseVaryings}
uniform sampler2D uBark,uDetailN;
uniform vec3 uRoost;
void main(){
  vec3 N=normalize(vN);
  vec3 n=tangentNormal(N,vP,vUV,texture2D(uDetailN,vUV).rgb*2.-1.);
  vec3 wood=texture2D(uBark,vUV).rgb*vC*1.05;
  vec3 micro=texture2D(uNoise,vP.xz*.98+.47*vP.y).rgb;
  float moss=smoothstep(.32,.86,N.y*.47+micro.g*.67+micro.b*.14);
  vec3 mossy=mix(vec3(.113,.133,.051),vec3(.343,.409,.18),micro.r)*(wood.r+.48);
  wood=mix(wood,mossy,moss);
  float white=uSnow*smoothstep(.51,.96,.7*N.y+.46*micro.b+.23*micro.r);
  wood=mix(wood,vec3(.847,.859,.87)*(.94+.11*micro.g),white);
  vec2 d=vP.xz-uBird.xz;
  float contact=exp(-dot(d,d)*72.)*exp(-3.0*abs(uBird.y-.177-vP.y));
  vec3 color=wood*sunColor(n,.93*movingShadow(vP))*(1.-.66*contact);
  float back=pow(max(0.,dot(uLight,normalize(vP-uEye))),3.7);
  color+=uKey*.17*pow(max(0.,1.-abs(dot(normalize(vP-uEye),n))),3.)*back;
  gl_FragColor=vec4(foggy(color,vP),1.);
}
`;
const leafVertex=`
attribute vec3 color;
varying vec3 vP,vN,vC;varying vec2 vUV;
uniform float uTime;
void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  float ripple=sin(w.x*7.+w.y*11.+uTime*2.2)+.6*sin(31.*w.z+w.x*17.+uTime*3.8);
  w.y+=uv.y*.0032*ripple;
  w.x+=uv.y*.0023*ripple;
  vP=w.xyz; vN=mat3(modelMatrix)*normal;vC=color;vUV=uv;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;
const leafFragment=`
${lightingGLSL}
${baseVaryings}
uniform sampler2D uLeaf;
void main(){
  vec4 a=texture2D(uLeaf,vUV);
  float dust=uSnow>.5?texture2D(uNoise,vUV*.33+vP.xz*.45).g:0.;
  if(a.a<.35||length(vP-uEye)<.64)discard;
  clearLens(vP);
  vec3 n=normalize(vN);
  vec3 c=a.rgb*vC;
  float back=max(0.,dot(normalize(vP-uEye),uLight));
  vec3 sunlit=sunColor(n,1.);
  if(uSnow>.5){
    float frost=smoothstep(.443,.77,.24*dust+.58*vUV.y+.16*n.y);
    c=mix(c*vec3(.64,.72,.72),vec3(.87,.89,.92),frost*.846);
  }
  c*=sunlit+uKey*(.19+.61*pow(back,4.));
  gl_FragColor=vec4(foggy(c,vP),1.);
}
`;
function makePerch(ctx,treeMaterial) {
  const {spawn,snow}=ctx;
  const rng=sequence(873);
  const bark=new Batch(),leaves=new Batch();
  const trunkMat=ctx.material(baseVertex,barkFragment,{
    uBark:texture(snow?'world/pine':'world/oak',true,12),uDetailN:texture(snow?'world/pineN':'world/oakN',true,12),uRoost:spawn
  });
  const leafMat=ctx.material(leafVertex,leafFragment,{uLeaf:texture(snow?'world/needle':'world/leaf',false,8)});
  const pt=(x,y,z)=>new V3(x,y,z).add(spawn);
  const guide=[pt(-1.83,-10.43,.64),pt(-1.77,-8.16,.63),pt(-2,-5.52,.4),pt(-1.62,-2.1,.29),
    pt(-1.52,-.64,.41),pt(-1.56,.51,.46),pt(-1.67,2.45,.69),pt(-2.6,4.67,.44),pt(-2.32,7.14,.04)];
  const trunk=new T.CatmullRomCurve3(guide);
  bark.tube(trunk.getPoints(49),Array.from({length:50},(_,i)=>.54*(1.-i/57)**.86),28,[.88,.87,.86],.062,.54);
  const branch=(path,r,width,detail=18)=>{
    const curve=new T.CatmullRomCurve3(path);
    const radii=[];
    for(let i=0;i<=detail;i++)radii.push(lerp(r,width,(i/detail)**.84)*(1+.028*sin(i*.6)));
    bark.tube(curve.getPoints(detail),radii,min(44,max(6,Math.round(6+r*183))),[1,1,1],.042,min(4,.23/r));
  };
  const bough=[pt(-1.57,-.67,.4),pt(-1.16,-.4,.37),pt(-.82,-.27,.29),pt(-.57,-.22,.236),pt(-.36,-.164,.131),
    pt(-.186,-.113,.068),pt(-.093,-.087,.046),pt(.001,-.072,0),pt(.126,-.066,-.077),pt(.249,-.08,-.174),
    pt(.336,-.069,-.18),pt(.464,-.083,-.244),pt(.657,-.051,-.412),pt(.748,-.075,-.63)];
  const radii=[.231,.186,.154,.127,.105,.087,.08,.072,.062,.058,.05,.039,.027,.011];
  const spine=new T.CatmullRomCurve3(bough);
  const startBough=bark.i.length;
  bark.tube(spine.getPoints(91),Array.from({length:92},(_,i)=>{
    const j=i/7,k=min(12,Math.floor(j));return lerp(radii[k],radii[k+1],j-k)*(1.+.027*sin(i*1.72));
  }),44,[.89,.91,.86],.047,1.55);
  // Retain the small patch under the owl's feet while the rig is being
  // built. Project toe joints onto the actual triangles, including knots.
  const patch=[];
  for(let i=startBough;i<bark.i.length;i+=3){
    const a=new V3().fromArray(bark.p,bark.i[i]*3).sub(spawn);
    if(abs(a.x)>.14||abs(a.z)>.14||a.y<-.085)continue;
    const b=new V3().fromArray(bark.p,bark.i[i+1]*3).sub(spawn);
    const c=new V3().fromArray(bark.p,bark.i[i+2]*3).sub(spawn);
    patch.push(new T.Triangle(a,b,c));
  }
  const ray=new T.Ray(new V3(),new V3(0,-1,0)),hit=new V3();
  ctx.branchHeight=(x,z)=>{
    ray.origin.set(x,.08,z);
    let h=-.076;
    for(const tri of patch)if(ray.intersectTriangle(tri.a,tri.b,tri.c,false,hit))h=max(h,hit.y);
    return h;
  };
  function frond(p,dir,length,a,c) {
    const across=new V3().crossVectors(dir,abs(dir.y)<.91?Y:X).normalize().applyAxisAngle(dir,a);
    const n=new V3().crossVectors(dir,across).normalize();
    const tip=new V3();
    for(let j=0;j<=4;j++){
      const t=j/4;
      for(let k=0;k<3;k++){
        tip.copy(p).addScaledVector(dir,length*t).addScaledVector(across,(k-1)*length*(snow?.44:.233));
        tip.y-=length*(.18*t*t+.075*(k-1)**2);
        const v=leaves.vertex(tip.x,tip.y,tip.z,n.x,n.y,n.z,k/2,t,...c);
        if(j&&k)leaves.quad(v-4,v-3,v,v-1);
      }
    }
  }
  function twig(origin,a,length,w,layers=2){
    const pts=[origin.clone()];
    const segments=5;
    const p=origin.clone(),dir=a.clone().normalize();
    for(let j=1;j<=segments;j++){
      dir.x+=rng()*.36-.18;dir.y+=rng()*.28-.12;dir.z+=rng()*.38-.19;dir.normalize();
      p.addScaledVector(dir,length/segments);
      pts.push(p.clone());
      if(layers>0&&j%2===0){
        twig(p,new V3(dir.x+rng()-.43,dir.y+rng()-.5,dir.z+rng()-.5),length*(.36+rng()*.28),w*.56,layers-1);
      }
      if(layers===0||j===segments){
        for(let i=0;i<3;i++){
          const ldir=new V3(dir.x+(rng()-.5)*1.64,dir.y+rng()-.47,dir.z+(rng()-.5)*1.4).normalize();
          const color=snow?[.85,1.,.86]:[1.21+rng()*.44,.83+rng()*.27,.54+rng()*.28];
          frond(p,ldir,(snow?.13:.09)*(.58+rng()*.62),rng()*PI,color);
        }
      }
    }
    bark.tube(pts,pts.map((_,i)=>w*(1.-.8*i/segments)),w>.018?14:6,[.85,.81,.773],.045,3.);
  }
  twig(bough.at(-2),new V3(.63,.67,-.96),.4,.017);
  twig(bough.at(-1),new V3(.79,.36,.21),.31,.009);
  twig(bough[10],new V3(.64,-.74,.17),.13,.004,1);
  twig(bough[3],new V3(.25,.28,.65),.21,.013);
  twig(bough[5],new V3(-.56,.18,-.24),.17,.007,1);
  branch([bough[4],pt(-.35,-.063,.179),pt(-.345,.014,.208)],.032,.015);
  twig(pt(-.345,.014,.208),new V3(-.43,.47,-.075),.23,.012);
  // Sweep the limb back towards the trunk above the launch path. Keep the
  // low leaves at the edge of the perched view, clear of the first upstroke.
  const overhead=[pt(-1.5,.67,.55),pt(-.94,.91,.12),pt(-.68,1.11,.035),
    pt(-.51,1.28,-.083),pt(-.42,1.54,-.32)];
  branch(overhead,.136,.012,28);
  twig(overhead[2],new V3(.38,-.5,-.1),.29,.01);
  twig(overhead[3],new V3(.72,-.34,.15),.27,.012);
  // The crown is grafted onto the curved trunk itself, with a gap for
  // the first wing stroke. Use the same wind and foliage as the forest.
  const crown=new TreeBatch(),base=guide[0],scale=18;
  function foliage(start,yaw,rise,length,type){
    const d=new V3(cos(yaw),rise,sin(yaw)).normalize();
    const p=start.clone().sub(base).multiplyScalar(1/scale);
    const span=length/scale;
    spray(crown,p,d,span,span*(snow?.32+.15*rng():.47+.21*rng()),
      (rng()-.5)*(snow?1.64:2.32),snow?-.24:.11+.22*rng(),type,.79+.41*rng());
  }
  const levels=snow?16:12;
  for(let i=snow?-6:-4;i<levels;i++){
    const lower=i<0,t=max(0,i/(levels-1)),count=snow?6:2;
    const growth=snow?.793:.74;
    const origin=trunk.getPoint(lower?.36+i*.039:growth+(.998-growth)*t);
    for(let k=0;k<count;k++){
      const yaw=k*TAU/count+i*2.39+rng()*.55;
      const len=(.81+.34*rng())*(snow?3.85*(1.-.91*t):4.37*(1.-.54*t))*(lower?.832:1);
      const dir=new V3(cos(yaw),snow?-.088+t*.36:.18+.52*rng(),sin(yaw)).normalize();
      if(lower&&cos(yaw)>.51&&!snow)dir.y*=.18;
      if(!lower&&snow)dir.y+=max(0,-dir.z)*.32*(1.-t);
      const mid=origin.clone().addScaledVector(dir,len*.54).addScaledVector(Y,-.09*len);
      const end=origin.clone().addScaledVector(dir,len);
      const radius=(snow?.072:.161)*(1.-t*.64);
      branch([origin,mid,end],radius,.017,snow?5:9);
      for(let j=0;j<(snow?8:11);j++){
        const f=(j+.82)/(snow?8:11),sgn=j%2?-1:1;
        const joint=f<.5?origin.clone().lerp(mid,2*f):mid.clone().lerp(end,f*2-1);
        const a=yaw+sgn*(.52+.56*rng());
        const r=(snow?.22+.36*rng():.34+.71*rng())*len*.48;
        const line=new V3(cos(a),snow?-.32+.14*rng():rng(),sin(a)).normalize();
        const tip=joint.clone().addScaledVector(line,r);
        bark.tube([joint,tip],[.038,.008],5,[.78,.79,.81],.07,.73,false);
        for(let m=0;m<(snow?3:5);m++){
          const size=snow?.54+len*.25:1.02+rng()*.97;
          const up=snow?-.21-.56*rng():-.54+1.61*rng();
          const start=joint.clone().lerp(tip,m/(snow?2:4));
          foliage(start,a+(rng()-.5)*2.57,up,size,snow?1+(m+i+6)%2:3);
        }
      }
      if(!snow&&i%2===0)twig(end,dir,.81,.017,1);
    }
  }
  for(let i=0;i<8;i++){
    const a=TAU*i/8+rng()*.39;
    const p=trunk.getPoint(.046);
    const q=p.clone().addScaledVector(new V3(cos(a),0,sin(a)),.77+rng()*.67);
    q.y=ctx.land.ground(q.x,q.z)-.157;
    branch([p,p.clone().lerp(q,.38).addScaledVector(Y,-.24),q],.273,.063,8);
  }
  ctx.splat(guide[0].x,guide[0].z,2.6,.91);
  const crownMat=ctx.material(treeVertex,treeFragment);
  crownMat.uniforms={...treeMaterial.uniforms,uRange:{value:2000},uBranchRange:{value:0}};
  const crownMesh=addInstances(crown.geometry(),crownMat,
    [base.x,base.y,base.z,scale,0,1,snow?.96:1.19,snow?.97:.99],8,[['root',4],['variation',4]]);
  crownMesh.geometry.boundingSphere=new T.Sphere(pt(-1.9,4,.26),9.6);
  crownMesh.frustumCulled=true;
  ctx.group.add(crownMesh);
  ctx.cast(crownMesh,`
    varying vec3 vC;varying vec2 vUV;uniform sampler2D uA,uB,uLeaf;
    void main(){
      float a=vC.r<1.5?texture2D(uA,vUV).a:vC.r<2.5?texture2D(uB,vUV).a:texture2D(uLeaf,vUV).a;
      if(a<.345)discard;gl_FragColor=vec4(1.);
    }`);
  const roost=ctx.add(bark.geometry(),trunkMat);
  const canopy=ctx.add(leaves.geometry(),leafMat);
  ctx.cast(roost);
  ctx.noMirror.push(canopy);
  ctx.roost=[roost,canopy,crownMesh];
  ctx.localTrees.push({x:spawn.x-1.76,y:ctx.land.ground(-1.76,87.4),z:spawn.z+.4,h:16,r:.4,perch:true});
}
// The same deterministic tiles grow back into view wherever the player returns.
// A cached tile costs a few KiB, so only a neighbourhood of the bird is kept.
const grassVS=`
attribute vec4 root,habit;
#ifdef TURF
attribute vec2 slope;
uniform float uInFlight,uSeedReach;
#endif
#ifdef BLADE
attribute vec3 color;
#endif
#ifdef BLOOM
varying vec3 vFlower;
#endif
uniform vec3 uEye,uBird,uQuarry;
uniform float uReach,uTime,uSnow;
uniform sampler2D uNoise;
${pastureGLSL}
varying vec3 vP,vC;
varying vec2 vUV;
varying float vBlade;
void main(){
  vec3 p=position;
  float d=length(uEye-root.xyz);
  float len=uReach;
  float farFade=1.-smoothstep(len*.67,len,d);
  float h=root.w*farFade;
  float c=cos(habit.x),s=sin(habit.x);
  mat2 turn=mat2(c,s,-s,c);
  #if defined(TURF) && !defined(BLADE)
    if(habit.w>.5)h*=smoothstep(.52,.865,d/uSeedReach);
    if(habit.w<.5){
      // Keep the single-blade layer nearest the camera. Further out the
      // tuft opens from a narrow base into two offset, curved sprays.
      h*=smoothstep(8.,16.,d);
      float lean=fract(habit.x*41.83)-.5;
      p.xz*=.55+.53*p.y;
      p.xz+=p.y*vec2(lean*.34,uv.x*.144-.072);
    }
  #endif
  if(h<.0001){gl_Position=vec4(0.,-3.,0.,1.);return;}
  p.xz=turn*p.xz*habit.y;
  vec2 stem=root.xz;
  #ifdef BLADE
    // normal.xz carries the unbent position of each root. All vertices
    // on one blade see the same wind gust and the same ground height.
    stem+=turn*normal.xz*habit.y;
  #endif
  #ifdef TURF
    // Fold the whole plant away from a low camera. Clipping individual
    // fragments here would leave a horizontal cut through the tips.
    if(d<6.5&&uInFlight>.001){
      vec2 axis=uBird.xz-uEye.xz;
      float t=clamp(dot(stem-uEye.xz,axis)/max(.001,dot(axis,axis)),0.,1.);
      vec2 gap=stem-uEye.xz-axis*t;
      float room=mix(uEye.y,uBird.y,t)-root.y-dot(stem-root.xz,slope)-.055-.15*t;
      float weight=uInFlight*(1.-smoothstep(.11,.53+.21*t,length(gap)));
      float fold=weight*clamp((h-room)/max(.04,h),0.,.90);
      // A reed below a descending wing can still stand in front of
      // the animal. Part the stalks along that lower approach too.
      vec2 ray=uQuarry.xz-uEye.xz;
      vec3 reach=uQuarry-uBird;
      float near=1.-smoothstep(1.65,4.85,length(reach));
      if(near>0.){
        float q=clamp(dot(stem-uEye.xz,ray)/max(.001,dot(ray,ray)),0.,1.);
        vec2 side=stem-uEye.xz-ray*q;
        float height=mix(uEye.y,uQuarry.y+.043,q)-root.y-dot(stem-root.xz,slope);
        float amount=uInFlight*near*(1.-smoothstep(.119,.38+q*.22,length(side)));
        float lower=amount*clamp((h-height+.089)/max(.04,h),0.,.962);
        gap=mix(gap,side,smoothstep(-.06,.06,lower-fold));
        fold=max(fold,lower);
      }
      p.xz+=p.y*p.y*h*fold*gap*2.6;
      h*=1.-fold;
    }
  #endif
  vec2 bend=stem-uBird.xz;
  float sweep=exp(-dot(bend,bend)*1.72)*exp(-max(0.,uBird.y-root.y)*2.27);
  vec2 trail=stem-uQuarry.xz;
  float nesting=exp(-dot(trail,trail)*6.69);
  #ifdef BLADE
    h*=1.-.645*nesting;
  #else
    h*=1.-.83*nesting;
  #endif
  float breeze=.52+.48*sin(dot(stem,vec2(.52,.24))-uTime*.89);
  float wind=sin(stem.x*1.4+stem.y*.94-uTime*1.87)+.72*sin(stem.y*2.7+stem.x*2.1+uTime*2.34);
  wind+=.38*sin(dot(stem,vec2(6.8,9.2))+uTime*3.36);
  wind=wind*(.4+.86*breeze)+breeze*.62;
  vBlade=p.y;
  float lean=p.y*p.y;
  #ifdef BLADE
    p.y=h*p.y*(1.-sweep*.43)+dot(stem-root.xz,slope)-.006;
    p.xz+=root.w*lean*farFade*(vec2(.103,.047)*wind+1.74*bend*sweep+2.14*trail*nesting);
  #else
    p.y=h*p.y*(1.-sweep*.66)-.016;
    #ifdef TURF
      p.y+=dot(p.xz,slope);
    #endif
    p.xz+=h*lean*(vec2(.117,.054)*wind+1.7*bend*sweep+1.83*trail*nesting);
  #endif
  vP=p+root.xyz;
  float card=habit.w;
  vUV=(vec2(mod(card,4.),1.-floor(card*.25))+uv)*vec2(.25,.5);
  float seed=fract(habit.x*2.31);
  vC=vec3(.82+.30*seed,1.,.82+.16*seed)*habit.z;
  if(uSnow<.5) vC*=mix(pastureTint(root.xz),vec3(1.),.67*step(3.,card));
  #ifdef BLADE
    vC*=color;
    vUV=uv;
    #ifdef BLOOM
      // Anchor the pollen and nap to the unbent plant. The spare
      // component of its stem position identifies the surface.
      vFlower=vec3(position.xz+vec2(.41,.31)*position.y,normal.y);
    #endif
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`;
const grassFS=`
${lightingGLSL}
varying vec3 vP,vC;
varying vec2 vUV;
varying float vBlade;
uniform sampler2D uField;
void main(){
  vec4 grass=texture2D(uField,vUV);
  if(grass.a<.28)discard;
  vec3 albedo=grass.rgb*min(1.44,1./max(.24,grass.a));
  vec3 d=normalize(vP-uEye);
  float trans=pow(max(0.,dot(d,uLight)),3.);
  float shade=shadowAt(vP+vec3(0.,.076,0.))*movingShadow(vP);
  vec3 meadow=vec3(.487,.478,.207);
  float low=1.-smoothstep(.035,.75,vBlade);
  albedo=mix(albedo,meadow,.74*low*(1.-uSnow));
  float light=.81+.26*smoothstep(.0,.78,vBlade);
  if(grass.a<.26+.36*low)discard;
  vec3 lighting=uAmbient*(.94+.16*vBlade)+uKey*(.085+shade*(.46+.44*trans));
  vec3 col=albedo*mix(vC,vec3(1.),low*.39)*lighting*light;
  col+=uKey*shade*vC*(.027+.142*trans)*pow(vBlade,3.);
  vec2 delta=vP.xz-uBird.xz;
  col*=1.-.61*exp(-dot(delta,delta)*5.-.32*abs(uBird.y-vP.y));
  col=mix(col,col*vec3(.94,1.01,1.08)+uAmbient*.22,uSnow*.68*vBlade);
  gl_FragColor=vec4(foggy(col,vP),1.);
}
`;
// Near the ground each stand has individually curved, tapering blades as
// well as broad tufts. Both are displaced by the same air and downwash.
const turfAttributes=[['root',4],['habit',4],['slope',2]];
function createBlades(ctx,close){
  const b=new Batch(),rand=sequence(close?76542:6318);
  for(let i=0;i<(close?132:35);i++){
    const radius=(close?.86:.57)*sqrt(rand()),a=TAU*rand(),r=a+rand()*2.6-1.3;
    const x=radius*cos(a),z=radius*sin(a);
    const h=(.29+.72*rand())*(close?.83:1),length=rand()*.138+.022;
    const width=(close?.003:.007)+rand()*.006;
    const value=.69+.56*rand(),hue=.72+.59*rand();
    const draw=(t,k)=>{
      const s=t*t*length,w=(1-t*t)*width*k,twist=r+.84*t;
      return b.vertex(x+cos(r)*s-sin(twist)*w,h*t,z+sin(r)*s+cos(twist)*w,x,1,z,k,t,
        .435*value*hue,.494*value,.194*value);
    };
    let left=draw(0,-1),right=draw(0,1);
    for(const t of close?[.38,.73]:[.55]){
      const k=draw(t,-1);draw(t,1);
      b.quad(left,right,k+1,k);left=k;right=k+1;
    }
    b.i.push(left,right,draw(1,0));
  }
  return tuftLayer(ctx,b,close?2800:24600);
}
// Inside the last few metres the stems are round, with a spray of
// individual spikelets. Grass and its seed head share the same root
// so that they stay attached in the wind and in the owl's downwash.
function seedHeads(ctx){
  const b=new Batch(),rand=sequence(189371);
  for(let i=0;i<(ctx.snow?35:16);i++){
    const a=i*2.39996,dx=cos(a),dz=sin(a);
    const radius=.065+rand()*.231,x=dx*radius,z=dz*radius;
    const stem=i<6;
    const length=stem?.73+.26*rand():.25+.5*rand();
    const sway=stem?.018+.085*rand():.047+.215*rand();
    const tone=.72+.48*rand(),hue=.89+.19*rand();
    const straw=ctx.snow?[.61*hue,.468,.285]:[.546*hue,.578,.233];
    const grain=ctx.snow?[.846,.733,.515]:[.831,.757,.413];
    const point=(t,u,v,w,rgb,strength=1)=>b.vertex(
      x+dx*(sway*t*t+u)-dz*v,length*t,z+dz*(sway*t*t+u)+dx*v,x,1,z,
      w,t,rgb[0]*tone*strength,rgb[1]*tone*strength,rgb[2]*tone*strength);
    if(!stem){
      const width=.004+rand()*.009;
      const k=point(0,0,-width,-1,straw);
      point(0,0,width,1,straw);
      point(.54,width*.5,width*.68,1,straw);
      point(.54,-width*.5,-width*.68,-1,straw);
      point(1,0,0,0,straw);
      b.quad(k,k+1,k+2,k+3);b.i.push(k+3,k+2,k+4);
      continue;
    }
    let base;
    function ring(t){
      const r=.0042-.0026*t;
      const color=t>.72?grain:straw;
      const k=point(t,r,0,0,color);
      point(t,-r*.5,r*.866,1,color);point(t,-r*.5,-r*.866,-1,color);
      if(t)for(let j=0;j<3;j++)b.quad(base+j,base+(j+1)%3,k+(j+1)%3,k+j);
      base=k;
    }
    ring(0);ring(.34);ring(.603);
    const count=8+i%4;
    for(let j=0;j<count;j++){
      const t=.79+.19*j/(count-1);
      ring(t);
      const angle=j*2.4+rand()*.55;
      const u=cos(angle),v=sin(angle);
      const side=(1.045-t)*(.097+rand()*.111);
      const height=.032+rand()*.029;
      const k=point(t+height*.54,u*side*.55-v*.006,v*side*.55+u*.006,1,grain);
      point(t+height,u*side,v*side,0,grain,1.14);
      point(t+height*.54,u*side*.55+v*.006,v*side*.55-u*.006,-1,grain,.79);
      b.quad(base,k,k+1,k+2);
      // A finer awn extends above the grain.
      point(t+height*1.84,u*side*1.28,v*side*1.28,0,grain,.93);
      b.i.push(k,k+1,k+3);
    }
  }
  return tuftLayer(ctx,b,ctx.snow?29000:3600);
}

// At eye level the riverbank shows the rounded heads of the cattails.
// On the meadow each flower has a bent stalk, leaves and a domed disk
// inside a whorl of cupped petals. Each species uses one instanced draw.
function flowers(ctx,type){
  const b=new Batch(),rand=sequence(6253+641*type);
  const reed=type===2,daisy=type===3,aster=type===6;
  const petals=daisy?[.926,.912,.818]:aster?[.661,.396,.884]:[.982,.57,.056];
  const disk=daisy?[.866,.54,.114]:aster?[.823,.44,.148]:[.251,.111,.032];
  const leaves=[.247,.422,.108],stem=[.363,.462,.156],brown=[.408,.193,.071];
  for(let i=0;i<3;i++){
    const a=i*TAU/3+rand()*.83,dx=cos(a),dz=sin(a);
    const r=.086+rand()*.178,x=r*dx,z=r*dz,h=.74+.195*rand();
    const lean=.06+rand()*.132,tone=.811+.249*rand();
    const point=(t,u,v,color,light=1,edge=0)=>b.vertex(
      x+dx*(lean*t*t+u)-dz*v,t*h,z+dz*(lean*t*t+u)+dx*v,
      x,color===petals?1:color===disk?2:color===brown?3:0,z,
      edge,t,...color.map(c=>c*light*tone));
    let base;
    function round(t,radius,color,light=1){
      const sides=reed?7:5;
      for(let j=0;j<sides;j++){
        const a=j*TAU/sides;
        const k=point(t,cos(a)*radius,sin(a)*radius,color,light*(.808+.171*cos(a)));
        if(base!=null&&j)b.quad(base+j-1,base+j,k,k-1);
      }
      const start=b.p.length/3-sides;
      if(base!=null)b.quad(base+sides-1,base,start,start+sides-1);
      base=start;
    }
    const thickness=reed?.008:.0047;
    round(0,thickness,stem);round(.34,thickness,stem);round(.591,thickness*.81,stem);
    for(let j=0;j<(reed?7:3);j++){
      const a=j*2.4,u=cos(a),v=sin(a);
      const y=reed?0:[0,.34,.591][j],top=reed?.49+rand()*.55:.133;
      const width=reed?.014+rand()*.009:.021+rand()*.018,reach=.131+.172*rand();
      const edge=(t,k)=>{
        const l=reach*t*t,s=width*(1.-t*t)*k;
        return point(y+t*top,u*l-v*s,v*l+u*s,leaves,.88+.34*t,k);
      };
      const k=edge(0,-1);edge(0,1);edge(.54,1);edge(.54,-1);edge(1,0);
      b.quad(k,k+1,k+2,k+3);b.i.push(k+3,k+2,k+4);
    }
    if(reed){
      round(.724,.006,stem);round(.736,.021,brown,.66);
      round(.754,.025,brown);round(.917,.024,brown);
      round(.934,.018,brown);round(.942,.004,stem);round(1.04,.0002,stem);
      continue;
    }
    round(.82,.0039,stem);round(.975,.0046,leaves);round(1.,.013,leaves);
    const count=daisy?22:aster?25:15;
    const radius=(daisy?.075:aster?.059:.092)*(.84+rand()*.21);
    const tilt=rand()*.82-.23;
    // Tilt the disk and petals together in the stalk's local frame.
    function bloom(u,v,y,color,level,edge=0){
      return point(1.+(y-u*tilt)/h,u,v,color,level,edge);
    }
    for(let j=0;j<count;j++){
      const phi=TAU*(j+rand()*.12)/count,u=cos(phi),v=sin(phi);
      const length=radius*(.839+.194*rand());
      const curl=(rand()-.46)*.48,level=.749+.28*rand();
      const petal=(d,k,w,rise)=>{
        const l=d*length,s=k*w*length*(aster?3.2:4.21)/count;
        return bloom(l*u-s*v,l*v+s*u,(rise+curl*d*d)*length,petals,level*(.45+.61*d),k);
      };
      const k=petal(.16,0,0,.02);
      petal(.43,-1,.64,.15);petal(.77,-1,.921,.22);
      petal(.958,-1,.62,.192);petal(1,-.48,.6,.157);
      petal(.989,0,0,.149);petal(.997,.48,.6,.159);
      petal(.962,1,.63,.195);petal(.768,1,.943,.218);petal(.424,1,.624,.149);
      petal(.62,0,0,.097);
      for(let m=0;m<10;m++)b.i.push(k+m,k+(m+1)%10,k+10);
    }
    const top=bloom(0,0,radius*.294,disk,.83);
    for(let j=0;j<=count;j++){
      const a=TAU*j/count,u=cos(a)*radius,v=sin(a)*radius;
      const k=bloom(.335*u,.335*v,.04*radius,disk,.56);
      bloom(.281*u,.281*v,.184*radius,disk,.84+.24*rand());
      bloom(.162*u,.162*v,.265*radius,disk,.91+.33*rand());
      if(j){
        b.quad(k-3,k,k+1,k-2);b.quad(k-2,k+1,k+2,k-1);
        b.i.push(k-1,k+2,top);
      }
    }
  }
  return tuftLayer(ctx,b,2700,true);
}

function tuftLayer(ctx,b,capacity,bloom=false){
  const flag=bloom?'#define BLOOM\n':'';
  const material=ctx.material(flag+'#define BLADE\n#define TURF\n'+grassVS,flag+`
    ${lightingGLSL}
    #ifdef BLOOM
    varying vec3 vFlower;
    #endif
    varying vec3 vP,vC;
    varying vec2 vUV;
    varying float vBlade;
    void main(){
      vec3 area=cross(dFdx(vP),dFdy(vP));
      vec3 toBlade=normalize(vP-uEye);
      float glint=pow(max(0.,dot(toBlade,uLight)),3.);
      float shade=shadowAt(vP+vec3(0.,.085,0.))*movingShadow(vP);
      float light=.61+.64*vUV.y+.18*vBlade+.125*vUV.x;
      float vein=.12*(1.-smoothstep(.0,.203,abs(vUV.x)));
      vec3 soil=mix(vec3(.403,.431,.219),vec3(.62,.577,.49),uSnow);
      vec3 base=mix(soil,vC,.58+.42*vUV.y);
      #ifdef BLOOM
        vec2 grid=vFlower.xy*412.;
        float detail=1.-smoothstep(.31,1.34,length(fwidth(grid)));
        if(vFlower.z>1.5){
          vec2 cell=floor(grid);
          float value=randAt(cell);
          vec2 offset=vec2(.18)+.64*vec2(value,randAt(cell+4.2));
          float pollen=1.-smoothstep(.07,.62,length(fract(grid)-offset));
          float grain=.61+.44*value+.64*pollen;
          base*=mix(1.,grain,detail);
          base+=detail*pollen*pollen*vec3(.28,.176,.039)*step(vFlower.z,2.1);
        }else if(vFlower.z>.5){
          float ribs=cos(25.*vUV.x+2.*sin(4.*vUV.x));
          base*=1.+.07*ribs*detail;
        }
      #endif
      vec3 lit=base*(light+vein)*(uAmbient+uKey*(.06+shade*(.53+glint*.25)));
      // Grazing light catches the fine, wet edges at the top of a blade.
      vec3 n=area*inversesqrt(max(1.e-26,dot(area,area)));
      vec3 H=normalize(uLight-toBlade);
      float shine=pow(abs(dot(n,H)),20.);
      lit+=uKey*shade*(.11*shine+.075*glint)*vUV.y;
      vec2 delta=vP.xz-uBird.xz;
      lit*=1.-.37*exp(-dot(delta,delta)*5.-.56*abs(uBird.y-vP.y));
      gl_FragColor=vec4(foggy(lit,vP),1.);
    }
    `,{uReach:24});
  return fieldLayer(ctx,b,material,capacity);
}

function fieldLayer(ctx,b,mat,capacity){
  const mesh=addInstances(b.geometry(),mat,new Float32Array(capacity*10),10,turfAttributes,0);
  const data=mesh.geometry.attributes.root.data;
  data.setUsage(T.DynamicDrawUsage);
  ctx.group.add(mesh);ctx.noMirror.push(mesh);
  let n=0;
  function append(list,start){
    if(n+10>data.array.length)return;
    for(let a=0;a<10;a++)data.array[n++]=list[start+a];
  }
  function commit(range){
    mat.uniforms.uReach.value=range;
    mesh.geometry.instanceCount=n/10;
    data.clearUpdateRanges();
    if(n)data.addUpdateRange(0,n);
    data.needsUpdate=true;n=0;
  }
  return {append,commit,mat};
}

function broadTufts(ctx){
  const batch=new Batch();
  // Crossed, cupped stems read as volume at high approach angles.
  for(const a of [0,PI*.638]){
    for(let i=0;i<2;i++)for(let j=0;j<3;j++){
      const x=(j-1)*.5,z=(j===1?-.077:.117)+i*.136;
      const k=batch.vertex(x*cos(a)+z*sin(a),i,z*cos(a)-x*sin(a),0,1,0,j*.5,i);
      if(i&&j)batch.quad(k-4,k-3,k,k-1);
    }
  }
  const grass=ctx.material('#define TURF\n'+grassVS,'#define TURF\n'+grassFS,
    {uField:texture('world/field',false,4),uReach:55,uSeedReach:11});
  return fieldLayer(ctx,batch,grass,112000);
}

function meadow(ctx){
  // Winter clumps are sparse enough to draw as individual stems all
  // the way to the horizon of the field, without a rectangular base.
  const {snow}=ctx;
  const fields=snow?seedHeads(ctx):broadTufts(ctx);
  const heads=[];
  if(!snow){
    heads[1]=seedHeads(ctx);
    for(const type of [2,3,6,7])heads[type]=flowers(ctx,type);
  }
  const blades=snow?null:createBlades(ctx,false),fine=snow?null:createBlades(ctx,true);
  const tiles=new Map(),srf={fit:true};
  const size=9;
  function create(i,j){
    const pick=sequence((Math.imul(i,8440727)^Math.imul(j,3453443))>>>0);
    const candidates=[];
    const blades=snow?11:31;
    for(let k=0;k<blades*blades;k++){
      const x=size*(i+(k%blades+pick())/blades);
      const z=size*(j+(Math.floor(k/blades)+pick())/blades);
      ctx.surface(x,z,srf);
      if(srf.y<-.06||srf.path<.96+pick()*.63||ctx.trailDistance(x,z)<.78)continue;
      const bank=srf.water<1.3+pick()*2.5;
      const patch=noise2(x*.124+22,z*.127);
      const f=noise2(x*.39,z*.46);
      if(snow){
        const cold=bank?.58:(.53*patch+f*.47-.58)*.83+max(0,srf.cover-.17)*.42;
        if(pick()>cold)continue;
      }else if(!bank&&pick()<.025+srf.cover*.54+.15*(1.-patch))continue;
      let h,w,type;
      const dry=noise2(x*.28+33,z*.29+43);
      if(snow){
        type=4;h=(bank?.49:.23)*(.35+pick()*.89);w=h*(.72+pick()*.38);
      }else if(bank){
        type=(patch>.48&&srf.water<2.31)?2:(pick()>.44?1:0);
        h=.27+(.23+pick()*.63)*patch*(type===2?1.:.6);w=.32+pick()*.43;
      }else{
        const seed=pick();
        const bloom=patch*.35+f*.31+dry*.34;
        type=bloom>.64 && seed<.42 && srf.cover<.45 ? (dry>.76?3:f>.74?7:6):
             (seed<.04+patch*.13?1:0);
        h=(.116+.206*patch+.086*f)*(.62+.81*pick())*(type===0?.83:type===1?1.28:1.48);
        w=h*(type===0?2.62:type===1?1.59:1.14)*(.8+.43*pick());
      }
      const shade=(.81+pick()*.362)*(1.-srf.cover*.29)*(.71+.42*dry);
      candidates.push(x,srf.y,z,h,pick()*TAU,w,shade,type,srf.dx,srf.dz);
    }
    return new Float32Array(candidates);
  }
  const sight=makeVisibility();
  function refresh(){
    if(!sight.changed())return;
    const {x,y,z}=camera.position,reach=settings.quality==='ultra'?61:36;
    const count=Math.ceil(reach/size)+1;
    const i0=Math.floor(x/size),j0=Math.floor(z/size);
    const shortRange=reach===61?24:15;
    const seedRange=reach===61?11:7,seedLimit=(seedRange+1.86)**2;
    const nearLimit=(shortRange+2)**2,farLimit=(reach+2)**2;
    const fineRange=reach===61?6.3:4.9,fineLimit=(fineRange+1.85)**2;
    for(let i=i0-count;i<=i0+count;i++)for(let j=j0-count;j<=j0+count;j++){
      const dx=(i+.5)*size-x,dz=(j+.5)*size-z;
      const d=dx*dx+dz*dz;
      if(d>(reach+10)**2)continue;
      if(!sight.visible(dx+x,ctx.surface(dx+x,dz+z,srf).y,dz+z,10,sqrt(d)))continue;
      const key=i*2048+j;
      if(!tiles.has(key))tiles.set(key,{i,j,plants:create(i,j)});
      const list=tiles.get(key).plants;
      for(let k=0;k<list.length;k+=10){
        const px=list[k],py=list[k+1],pz=list[k+2];
        const d2=(px-x)**2+(py-y)**2+(pz-z)**2;
        if(d2>farLimit||!sight.visible(px,py,pz,1.1,sqrt(d2)))continue;
        fields.append(list,k);
        if(!snow&&d2<nearLimit){
          blades.append(list,k);
          if(d2<fineLimit)fine.append(list,k);
          if(d2<seedLimit)heads[list[k+7]]?.append(list,k);
        }
      }
    }
    for(const [id,t] of tiles)if(max(abs(t.i-i0),abs(t.j-j0))>count+2)tiles.delete(id);
    fields.commit(reach);
    if(!snow){
      fields.mat.uniforms.uSeedReach.value=seedRange;
      for(const layer of heads)layer?.commit(seedRange);
      blades.commit(shortRange);fine.commit(fineRange);
    }
  }
  ctx.visibility.push(refresh);
}


// Stones, deadfall and fronds use a second distribution with longer visibility.
// Our vertex positions use the same ground samples as the meadow.
const floorVS=`
attribute vec4 root,habit;
uniform float uReach,uTime,uKind;
uniform vec3 uEye;
#ifdef FIT
attribute vec2 grade;
// Rotate the scan into the fitted tangent plane. Keep the rock and
// the normal rigid so a steep bank cannot shear the exposed edge.
vec3 settle(vec3 point,vec3 up){
  float rise=dot(up.xz,point.xz);
  vec2 plane=point.xz+up.xz*(point.y-rise/(1.+up.y));
  return vec3(plane.x,point.y*up.y-rise,plane.y);
}
#endif
varying vec3 vP,vN,vC;
varying vec2 vUV;
void main(){
  float d=length(root.xyz-uEye);
  float fade=1.-smoothstep(.7*uReach,uReach,d);
  float c=cos(habit.x),s=sin(habit.x);
  vec3 q=position;
  q.y*=habit.y;
  vN=normal;
  vN.y/=habit.y;
  mat2 turn=mat2(c,-s,s,c);
  q.xz=turn*q.xz;vN.xz=turn*vN.xz;
  #ifdef FIT
    vec3 up=normalize(vec3(-grade.x,1.,-grade.y));
    q=settle(q,up);vN=settle(vN,up);
  #endif
  if(uKind>1.5)q.x+=.41*q.y*q.y*sin(uTime*1.57+root.x+root.z*.3);
  vC=vec3(habit.z,habit.w,position.y);
  vP=root.xyz+q*root.w*fade;
  vUV=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`;
const floorFS=`
${lightingGLSL}
${baseVaryings}
uniform sampler2D uScan, uRock,uRockN;
uniform float uKind;
void main(){
  vec4 d=texture2D(uScan,vUV);
  vec2 p=(vP.xz+vP.y*.44)*.46;
  vec2 dx=dFdx(p),dy=dFdy(p);
  if(d.a<.27)discard;
  if(uKind>1.5)clearLens(vP);
  vec3 albedo=d.rgb*vC.x;
  vec3 n=normalize(vN);
  float occ=smoothstep(-.27,.54,vC.z);
  if(uKind<.5) {
    vec3 t=textureGrad(uRock,p,dx,dy).rgb;
    vec3 detail=textureGrad(uRockN,p,dx,dy).rgb*2.-1.;
    n=normalize(n+vec3(detail.x,.06,detail.y)*.32);
    albedo=mix(albedo,t,.47)*mix(vec3(.65,.62,.58),vec3(1.),vC.y);
    albedo*=.56+.5*smoothstep(-.16,.72,vP.y);
  }
  if(uKind>1.5){
    albedo*=vec3(.84,1.08,.77);
    occ=smoothstep(.0,.186,vC.z);
  }
  if(uSnow>.5){
    float r=textureGrad(uNoise,p*.26,dx*.26,dy*.26).g;
    float mask=smoothstep(.48,.86,n.y*.68+r*.58);
    albedo=mix(albedo,vec3(.82,.883,.943)*(.87+r*.28),mask);
  }
  vec3 lit=albedo*sunColor(n,shadowAt(vP+vec3(0.,.07,0.)))*(.56+.48*occ);
  gl_FragColor=vec4(foggy(lit,vP),1.);
}
`;
// Fit the rigid scan to the ground under the bark on either side of the
// bend. The twig underneath the broken fork can sink into the soil.
function settleDeadfall(ctx,geometry,rows){
  const points=geometry.attributes.position.array,soil={fit:true},supports=[];
  for(let k=0;k<points.length;k+=3){
    const x=points[k],y=points[k+1];
    if((x>=-1.17&&x<-.48&&y<.2)||(x>=.9&&y<.39))supports.push(x,y,points[k+2]);
  }
  for(let i=0;i<rows.length;i+=10){
    const x=rows[i],z=rows[i+2],s=rows[i+3],yaw=rows[i+4],stretch=rows[i+5];
    const c=cos(yaw),d=-sin(yaw);
    let pitch=Math.atan(c*rows[i+8]+d*rows[i+9])-.1;
    let base,tip,left,right;
    // At each end find the first point to touch the ground. Its change
    // in clearance per radian also depends on the slope under that point.
    for(let pass=0;pass<4;pass++){
      const a=cos(pitch),b=sin(pitch);
      base=tip=-Infinity;
      for(let k=0;k<supports.length;k+=3){
        const u=supports[k],v=supports[k+1]*stretch,w=supports[k+2]*s;
        const along=(u*a-v*b)*s,rise=(u*b+v*a)*s;
        ctx.surface(x+c*along-d*w,z+d*along+c*w,soil);
        const h=soil.y-rise;
        if(u<0){
          if(h>base){base=h;left=along+rise*(c*soil.dx+d*soil.dz);}
        }else if(h>tip){tip=h;right=along+rise*(c*soil.dx+d*soil.dz);}
      }
      if(abs(tip-base)<.001||pass===3)break;
      pitch+=clamp((tip-base)/max(s,right-left),-.34,.34);
    }
    rows[i+1]=min(base,tip)-s*(ctx.snow?.053:.024);
    const slope=Math.tan(pitch);
    rows[i+8]=slope*c;rows[i+9]=slope*d;
    // The footprint on a steep bank shortens as the log pitches.
    for(let k=-3;k<=3;k++){
      const along=s*(k*.55*cos(pitch)-.16*sin(pitch));
      ctx.splat(x+c*along,z+d*along,s*.94,.89);
    }
  }
}

// Share the top surface of the scanned rocks and logs between prey feet,
// diving talons and the low camera. Resolve only the objects a flight
// actually visits. Away from those objects we use the original terrain.
function makeFooting(ctx){
  const cells=new Map(),unit=16,step=1/unit;
  const bucket=x=>Math.floor(x*.5);
  const key=(x,z)=>x*1024+z;
  function register(geometry,rows,stride){
    const p=geometry.attributes.position.array;
    let reach=0;
    for(let i=0;i<p.length;i+=3)reach=max(reach,hypot(p[i],p[i+1]*1.1,p[i+2]));
    for(let i=0;i<rows.length;i+=stride){
      const x=rows[i],z=rows[i+2],scale=rows[i+3];
      if(scale<.097)continue;
      const radius=Math.ceil((reach+.75)*scale*unit)+2;
      const bound=radius*step;
      const item={x,z,radius,geometry,rows,i,field:null};
      for(let j=bucket(z-bound);j<=bucket(z+bound);j++)for(let k=bucket(x-bound);k<=bucket(x+bound);k++){
        const id=key(k,j);
        if(!cells.has(id))cells.set(id,[]);
        cells.get(id).push(item);
      }
    }
  }
  // Project each triangle into a small local height map, using the
  // identical yaw, vertical scale and tangent rotation as floorVS.
  function project({geometry,rows,i,radius}){
    const p=geometry.attributes.position.array,tri=geometry.index.array;
    const c=cos(rows[i+4]),s=sin(rows[i+4]),stretch=rows[i+5],size=rows[i+3];
    const normal=new V3(-rows[i+8],1,-rows[i+9]).normalize();
    const data=new Float32Array(p.length),width=2*radius+1;
    for(let k=0;k<p.length;k+=3){
      const x=c*p[k]+s*p[k+2],z=c*p[k+2]-s*p[k],y=p[k+1]*stretch;
      const rise=normal.x*x+normal.z*z,t=y-rise/(1.+normal.y);
      data[k]=radius+unit*size*(x+normal.x*t);
      data[k+1]=size*(y*normal.y-rise);
      data[k+2]=radius+unit*size*(z+normal.z*t);
    }
    const h=new Float32Array(width*width).fill(-16);
    for(let k=0;k<tri.length;k+=3){
      const a=tri[k]*3,b=tri[k+1]*3,d=tri[k+2]*3;
      const x=data[a],z=data[a+2];
      const ux=data[b]-x,uz=data[b+2]-z,vx=data[d]-x,vz=data[d+2]-z;
      const det=ux*vz-uz*vx;
      if(abs(det)<1e-6)continue;
      const first=Math.ceil(min(x,data[b],data[d])),last=Math.floor(max(x,data[b],data[d]));
      const top=Math.ceil(min(z,data[b+2],data[d+2])),bottom=Math.floor(max(z,data[b+2],data[d+2]));
      for(let r=top;r<=bottom;r++)for(let col=first;col<=last;col++){
        const u=((col-x)*vz-(r-z)*vx)/det,v=((r-z)*ux-(col-x)*uz)/det;
        if(u<0||v<0||u+v>1)continue;
        const at=r*width+col;
        h[at]=max(h[at],data[a+1]*(1-u-v)+data[b+1]*u+data[d+1]*v);
      }
    }
    // Roll off an overhang to a short ramp. This caps the change in
    // height in a physics step as an animal bounds over a vertical lip.
    const drop=step*1.39;
    for(let j=0;j<width;j++){
      for(let k=j*width+1;k<(j+1)*width;k++)h[k]=max(h[k],h[k-1]-drop);
      for(let k=(j+1)*width-2;k>=j*width;k--)h[k]=max(h[k],h[k+1]-drop);
    }
    for(let k=width;k<h.length;k++)h[k]=max(h[k],h[k-width]-drop);
    for(let k=h.length-width-1;k>=0;k--)h[k]=max(h[k],h[k+width]-drop);
    return h;
  }
  function top(x,z){
    let high=-1e3;
    const list=cells.get(key(bucket(x),bucket(z)));
    if(!list)return high;
    for(const item of list){
      const {radius,rows,i}=item,width=2*radius+1;
      const dx=(x-item.x)*unit,dz=(z-item.z)*unit;
      if(max(abs(dx),abs(dz))>=radius)continue;
      const h=item.field??=project(item);
      const col=Math.floor(dx),row=Math.floor(dz),n=col+radius+(row+radius)*width;
      const a=lerp(h[n],h[n+1],dx-col),b=lerp(h[n+width],h[n+width+1],dx-col);
      high=max(high,rows[i+1]+lerp(a,b,dz-row));
    }
    return high;
  }
  const slope={};
  const height=(x,z)=>max(ctx.surface(x,z,slope).y,top(x,z));
  ctx.footing=(x,z,out)=>{
    ctx.surface(x,z,out);
    const y=top(x,z);
    if(y>out.y){
      out.y=y;
      if(out.fit){
        out.dx=(height(x+step,z)-height(x-step,z))/(2*step);
        out.dz=(height(x,z+step)-height(x,z-step))/(2*step);
      }
    }
    return out;
  };
  ctx.solidHeight=top;
  return register;
}

// Each shrub is a cluster of separately rotated saplings. Build the
// wood and folded leaves together so a gust moves the whole shoot.
function makeShrub(ctx,rows){
  const b=new Batch(),random=sequence(914165);
  const wood=[.331,.253,-.178];
  for(let j=0;j<5;j++){
    const a=j*2.4+.44*random(),dx=sin(a),dz=cos(a);
    const height=j?.51+random()*.32:.912;
    const spread=j?.21+random()*.162:.083;
    const line=[];
    for(let i=0;i<=6;i++){
      const t=i/6,reach=spread*pow(t,1.25),sway=.032*sin(t*5)*t;
      line.push(new V3(dx*reach+dz*sway,height*t,dz*reach-dx*sway));
    }
    b.tube(line,[.014,.012,.009,.007,.005,.0034,.0019],4,wood,0,1,false);
    for(let i=0;i<10;i++){
      const f=1.89+.45*i,k=Math.floor(f);
      const base=line[k].clone().lerp(line[k+1],f-k);
      const angle=a+i*2.4+random()*.93;
      const d=new V3(sin(angle),.35+random()*.89,cos(angle));
      const size=.103+random()*.061;
      const across=new V3(-d.z,.53*random()-.265,d.x).multiplyScalar(size*.312);
      d.normalize().multiplyScalar(size);
      const tint=.76+.53*random(),green=[tint*(.828+.28*random()),tint*1.073,tint*.81];
      const first=b.p.length/3;
      for(const t of [0,.56,1]){
        const center=base.clone().addScaledVector(d,t);
        center.y-=size*.356*t*t;
        for(const side of [-1,0,1]){
          const v=center.clone().addScaledVector(across,side);
          v.y+=abs(side)*size*.082;
          b.vertex(v.x,v.y,v.z,0,1,0,.5+.5*side,t,...green);
        }
      }
      for(const u of [first,first+1,first+3,first+4])b.quad(u,u+1,u+4,u+3);
    }
  }
  const vertex=`
    attribute vec4 root,habit;
    attribute vec3 color;
    uniform vec3 uBird,uQuarry,uEye;
    uniform float uInFlight,uTime,uReach;
    ${baseVaryings}
    void main(){
      vec2 base=root.xz;
      float distanceToEye=distance(root.xyz,uEye);
      float scale=1.-smoothstep(.69*uReach,uReach,distanceToEye);
      float c=cos(habit.x),s=sin(habit.x);
      mat2 turn=mat2(c,s,-s,c);
      vec3 p=position;
      p.xz=turn*p.xz*habit.y;
      p.y*=root.w;
      vN=normal;
      vN.xz=turn*vN.xz;
      vC=color*habit.z;vUV=uv;
      float ripple=sin(dot(root.xz,vec2(.53,.32))+uTime*1.7);
      p.x+=p.y*p.y*(.018+.031*ripple);
      if(color.b>0.)p.y+=.0067*uv.y*sin(14.*p.x+21.*p.z+4.73*uTime);
      if(distanceToEye<7.5&&uInFlight>.0){
        vec3 end=uBird;
        float low=1.-smoothstep(1.55,4.91,distance(uQuarry,uBird));
        end=mix(end,uQuarry,low);
        vec2 axis=end.xz-uEye.xz;
        float t=clamp(dot(base-uEye.xz,axis)/max(.001,dot(axis,axis)),0.,1.);
        vec2 gap=base-uEye.xz-axis*t;
        float width=habit.y*.38;
        float height=mix(uEye.y,end.y,t)-root.y;
        float room=1.-smoothstep(.14+width*.19,.63+width,length(gap));
        float bend=uInFlight*room*(1.-smoothstep(.49,1.34,height/root.w));
        vec2 outward=gap/(.17+length(gap));
        p.xz=p.xz*(1.-.52*bend)+outward*p.y*(.96*bend);
        p.y*=1.-bend*.938;
      }
      vP=root.xyz+scale*p;
      gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
    }`;
  const fragment=`
    ${lightingGLSL}
    ${baseVaryings}
    uniform sampler2D uLeaf;
    void main(){
      vec4 d=texture2D(uLeaf,vUV);
      bool leaf=vC.b>0.;
      if(leaf&&d.a<.32)discard;
      vec3 n=normalize(vN);
      if(leaf&&n.y<0.)n=-n;
      vec3 base=abs(vC)*(leaf?d.rgb:vec3(.83));
      float shade=shadowAt(vP+vec3(0.,.055,0.))*movingShadow(vP);
      vec3 light=sunColor(n,shade);
      float trans=max(.0,dot(normalize(vP-uEye),uLight));
      if(leaf)light+=uKey*shade*(.104+.423*pow(trans,3.1));
      gl_FragColor=vec4(foggy(base*light,vP),1.);
    }`;
  const mat=ctx.material(vertex,fragment,{uLeaf:texture('world/leaf',false,8),uReach:94});
  return {shape:b.geometry(true),mat,range:94,rows};
}

function forestFloor(ctx){
  const {land,snow}=ctx,srf={fit:true},rng=sequence(123912+ctx.region);
  const layers=[];
  function layer(name,tex,kind,range){
    const fit=kind<2;
    const mat=ctx.material((fit?'#define FIT\n':'')+floorVS,floorFS,{uKind:kind,uScan:texture('world/'+tex,false,4),
      uRock:texture('world/stone',true,4),uRockN:texture('world/stoneN',true,4),uReach:range});
    const obj={name,mat,range,rows:[],fit};
    layers.push(obj);return obj.rows;
  }
  const rocks=[0,1,2].map((k)=>layer('erratic'+k,'lichenMap',0,[135,101,63][k]));
  const logs=layer('log','logMap',1,104);
  const ferns=snow?null:layer('fern','fernMap',2,38);
  const bushes=[];
  function rock(x,z,s,kind=0) {
    ctx.surface(x,z,srf);
    if(srf.y<-.5||srf.path<1.16||srf.y<.08&&s<.12||ctx.trailDistance(x,z)<.83)return;
    const grade=hypot(srf.dx,srf.dz),tilt=.88/max(1.,grade);
    const y=srf.y-s*(.076+.087*min(1.,grade));
    rocks[kind].push(x,y,z,s,rng()*TAU,.48+rng()*.61,.8+rng()*.29,rng(),srf.dx*tilt,srf.dz*tilt);
    if(s>.21)ctx.splat(x,z,s*1.98,.84);
  }
  for(let i=0;i<1425;i++){
    const z=rng()*427-213.5;
    const s=rng()>.48?1:-1;
    const x=land.creek(z)+s*(land.width(z)+rng()*3.-.79);
    if(noise2(x*.074,z*.084)<.36)continue;
    const sz=(.09+rng()**2*.5)*(1.+.65*rng());
    rock(x,z,sz,sz>.52?0:1);
    for(let k=0;k<4;k++)rock(x+2*rng()-1,z+2*rng()-1,.038+sz*rng()*.48,2);
  }
  for(let i=0;i<2060;i++){
    const x=rng()*444-222,z=rng()*444-222;
    ctx.surface(x,z,srf);
    if(srf.y<.12||srf.path<2.3||srf.water<2||ctx.trailDistance(x,z)<.98)continue;
    if(ctx.houses.some(h=>(h.x-x)**2+(h.z-z)**2<(h.r+1.8)**2))continue;
    const cover=srf.cover;
    if(cover<.15&&rng()>.13)continue;
    if(rng()<.08&&cover>.25){
      const yaw=rng()*TAU,s=.53+rng()*.64;
      logs.push(x,srf.y,z,s,yaw,.92,.89+rng()*.29,1,srf.dx,srf.dz);
    }else if(rng()<.68){
      const radius=(.12+rng()**2*.87)*(cover+.33);
      rock(x,z,radius,0);
      for(let j=0;j<4;j++)rock(x+(rng()-.5)*3.6,z+(rng()-.5)*3.6,radius*(.22+rng()*.65),j%2+1);
    }
  }
  if(!snow){
    for(let i=0;i<7900;i++){
      let x=rng()*450-225,z=rng()*450-225;
      ctx.surface(x,z,srf);
      if(srf.path<2.2||srf.water<.41||srf.y<.03||ctx.trailDistance(x,z)<.97)continue;
      const edge=srf.water<6.77;
      if(!edge&&rng()>srf.cover*1.64)continue;
      if(ctx.houses.some(h=>(h.x-x)**2+(h.z-z)**2<(h.r+.86)**2))continue;
      if(rng()<.42){
        const h=.51+rng()**1.4*1.45;
        for(let k=0;k<4;k++){
          const u=x+rng()*.54,v=z+rng()*.43;
          bushes.push(u,ctx.surface(u,v,srf).y-.026,v,h*(.59+.53*rng()),k*.81+rng()*.66,h*(.93+.43*rng()),.74+.37*rng(),5);
        }
        ctx.splat(x,z,h*1.32,.867);
      }else{
        const count=1+Math.floor(rng()*6);
        for(let k=0;k<count;k++){
          const u=x+rng()*2.2-1.1,v=z+rng()*2.2-1.1;
          const h=.92+rng()*1.69;
          ferns.push(u,ctx.surface(u,v,srf).y-.018,v,h,rng()*TAU,.92+rng()*.37,1.09+rng()*.27,1.);
          ctx.splat(u,v,.446*h,.62);
        }
      }
    }
    layers.push(makeShrub(ctx,bushes));
  }
  const register=makeFooting(ctx);
  const attrs=[['root',4],['habit',4]];
  for(const l of layers) {
    const geo=l.shape||readModel('world/'+l.name);
    l.rows=new Float32Array(l.rows);
    l.stride=l.fit?10:8;
    if(l.name==='log')settleDeadfall(ctx,geo,l.rows);
    if(l.fit)register(geo,l.rows,l.stride);
    const mesh=addInstances(geo,l.mat,new Float32Array(l.rows.length),l.stride,
      l.fit?[...attrs,['grade',2]]:attrs,0);
    const buf=mesh.geometry.attributes.root.data;
    buf.setUsage(T.DynamicDrawUsage);l.buffer=buf;l.mesh=mesh;
    ctx.group.add(mesh);
    ctx.noMirror.push(mesh);
  }
  const sight=makeVisibility();
  ctx.visibility.push(()=>{
    if(!sight.changed())return;
    const {x,y,z}=camera.position,detail=preset[settings.quality].detail;
    for(const l of layers){
      const {rows,buffer,mesh,mat,stride}=l;
      const range=l.range*detail;
      const d2=(range+2)**2;
      mat.uniforms.uReach.value=range;
      let c=0;
      for(let i=0;i<rows.length;i+=stride){
        const d=(rows[i]-x)**2+(rows[i+1]-y)**2+(rows[i+2]-z)**2;
        if(d>d2||!sight.visible(rows[i],rows[i+1],rows[i+2],rows[i+3]*3,sqrt(d)))continue;
        for(let k=0;k<stride;k++)buffer.array[c++]=rows[i+k];
      }
      mesh.geometry.instanceCount=c/stride;
      buffer.clearUpdateRanges();if(c)buffer.addUpdateRange(0,c);buffer.needsUpdate=true;
    }
  });
}


// Slow eddies along the water and chimney plumes follow the prevailing wind.
const mistVS=`
attribute vec4 center;
attribute vec3 motion;
uniform float uTime,uNight;
varying float opacity;
varying vec2 coords,noiseUV;
void main(){
  coords=uv*2.-1.;
  vec3 p=center.xyz;
  float radius=center.w;
  float seed=motion.x;
  float t=uTime;
  if(motion.z>0.){
    float u=fract(seed+t*.081);
    p.y+=u*9.*motion.z;
    p.x+=u*u*6.1+sin(p.y*1.93+seed*8.+t)*.19;
    p.z+=u*u*1.7+sin(p.x*1.5+u*3.12)*u*.52;
    radius*=.31+u*2.47;
    opacity=(1.-smoothstep(.06,.97,u))*.29*smoothstep(-.03,.09,u);
  }else{
    p.x+=sin(t*.073+seed*23.)*6.3;
    p.z+=sin(t*.045+seed*4.)*2.2;
    opacity=.118*(.64+.36*sin(seed*31.+t*.18));
  }
  vec4 mv=viewMatrix*vec4(p,1.);
  float depth=-mv.z;
  opacity*=smoothstep(.7*radius,1.37*radius,depth)*(1.-smoothstep(86.,232.,depth));
  mv.xy+=coords*vec2(radius,radius*motion.y);
  noiseUV=vec2(seed*.71,.9*seed)+uv*vec2(.41,.263)+vec2(-.022,-.009)*t;
  gl_Position=projectionMatrix*mv;
}
`;
const mistFS=`
varying float opacity;
varying vec2 coords,noiseUV;
uniform float uNight;
uniform sampler2D uNoise;
void main(){
  vec3 a=texture2D(uNoise,noiseUV).rgb;
  float vapor=smoothstep(.20,.83,.5*a.x+.33*a.y+.17*a.z);
  float falloff=1.-smoothstep(.02,.98,dot(coords,coords));
  vec3 c=mix(vec3(1.,.781,.63),vec3(.45,.57,.699),uNight);
  gl_FragColor=vec4(c,opacity*vapor*falloff*falloff);
}
`;
const dustVS=`
attribute vec4 start;
attribute vec3 drift;
uniform float uTime,uNight,uSnow,uFlakes;
uniform vec3 uEye,uBird;
varying vec2 coord;
varying vec3 tint;
varying float fade,mode;
void main(){
  mode=drift.z;
  coord=uv*2.-1.;
  vec3 p=start.xyz;
  float seed=drift.x,t=uTime*drift.y;
  float r=start.w;
  if(mode>1.5){
    p.xz+=vec2(sin(t*.57+seed*9.),cos(t*.86+seed*2.))*1.24;
    p.y+=.38*sin(t*1.23+seed*11.);
    float flash=pow(.5+.5*sin(6.28*seed+t*1.89),3.);
    fade=flash*uNight*(1.-smoothstep(16.,47.,length(p-uEye)));
    tint=vec3(1.65,1.17,.326);
  }else{
    float span=uFlakes;
    p+=vec3(.36*t+.35*sin(t*1.72+seed*9.),t*(.12-uSnow*.85)+.15*sin(t*1.92),
      .18*t+.53*cos(seed*71.+t*.83));
    p=uEye+mod(p-uEye+.5*span,span)-.5*span;
    vec3 rel=p-uBird;
    p.xz+=.61*rel.xz*exp(-dot(rel,rel)*.98);
    float d=length(p-uEye);
    float twinkle=.56+.44*sin(t*2.74+seed*36.);
    fade=(.56+.43*twinkle)*(1.-smoothstep(span*.25,span*.49,d))*smoothstep(.66,1.68,d);
    if(uSnow>.5){
      tint=mix(vec3(1.11,1.04,.95),vec3(.727,.851,.975),uNight);
      fade*=.83;
    }else{
      tint=mix(vec3(1.33,.878,.46),vec3(.988,.78,.44),uNight);
      fade*=.7-.38*uNight;
    }
  }
  vec4 mv=viewMatrix*vec4(p,1.);
  float size=max(r,-mv.z*(mode>1.5?.005:.00174+uSnow*.00049));
  mv.xy+=coord*size;
  if(uSnow>.5)mv.y+=coord.y*size*.38;
  gl_Position=projectionMatrix*mv;
}
`;
const dustFS=`
varying vec2 coord;
varying vec3 tint;
varying float fade,mode;
void main(){
  float d=dot(coord,coord);
  float glow=mode>1.5?exp(-d*58.)+.21*exp(-d*5.7):exp(-d*3.59);
  gl_FragColor=vec4(tint,glow*fade);
}
`;
function weather(ctx){
  const {snow,land,group}=ctx;
  const rng=sequence(2794+ctx.region);
  const sprite=new T.PlaneGeometry(1,1);
  const mist=[],dust=[];
  for(const p of ctx.chimneys){
    for(let i=0;i<16;i++)mist.push(p.x,p.y+.21,p.z,1.62,i/16,1.14,.88);
  }
  for(let i=0;i<93;i++){
    const z=rng()*430-215;
    const x=i<53?land.creek(z)+land.width(z)*(rng()*2-1):rng()*356-178;
    const y=land.ground(x,z)+.28+rng()*.89;
    mist.push(x,y,z,8+rng()*19,rng(),.078+rng()*.067,0);
  }
  const transparent={depthWrite:false,transparent:true,side:T.FrontSide};
  const vapor=addInstances(sprite,ctx.material(mistVS,mistFS,{},transparent),mist,7,[['center',4],['motion',3]]);
  vapor.renderOrder=6;group.add(vapor);
  const extent=snow?39:34;
  for(let i=0;i<(snow?11700:1580);i++){
    const r=(snow?.006:.004)+rng()**2*(snow?.016:.014);
    dust.push(rng()*extent,rng()*extent,rng()*extent,r,rng(),.56+rng()*.91,0);
  }
  if(!snow){
    for(let i=0;i<1700;i++){
      const z=rng()*401-207;
      const x=i<340?land.creek(z)+(rng()-.5)*26:rng()*408-204;
      dust.push(x,land.ground(x,z)+.36+rng()**1.65*2.1,z,.075+rng()*.13,rng(),.73+rng()*.61,2);
    }
    // Mix pollen and fireflies before selecting a subset for Regular.
    for(let i=dust.length/7-1;i>0;i--){
      const j=Math.floor(rng()*(i+1));
      for(let k=0;k<7;k++){
        const a=i*7+k,b=j*7+k,v=dust[a];
        dust[a]=dust[b];dust[b]=v;
      }
    }
  }
  const flecks=addInstances(sprite,ctx.material(dustVS,dustFS,{uFlakes:extent},transparent),dust,7,[['start',4],['drift',3]]);
  flecks.renderOrder=23;group.add(flecks);ctx.noMirror.push(flecks,vapor);
  const mode=()=>flecks.geometry.instanceCount=Math.round((settings.quality==='ultra'?1:.62)*dust.length/7);
  mode();ctx.qualityHooks.push(mode);
  landingDebris(ctx,rng,sprite);
  eveningBirds(ctx,rng);
}


function landingDebris(ctx,rng,sprite){
  const rows=[];
  for(let i=0;i<185;i++){
    const a=rng()*TAU,r=.49+2.71*rng(),powder=i<31;
    const size=powder?.064+.13*rng():.0018+rng()**3*(ctx.snow?.007:.012);
    rows.push(cos(a)*r,(.96+2.18*rng())*(powder?.73:1.),sin(a)*r,size,rng(),rng());
  }
  const vert=`
    attribute vec4 launch;
    attribute vec2 seed;
    uniform float uAge,uCatch,uSnow;
    uniform vec3 uOrigin;
    varying vec2 vUV;
    varying float fade,v,powder;
    void main(){
      float t=uAge*(.83+.33*seed.y);
      powder=step(.06,launch.w);
      vec3 p=uOrigin+launch.xyz*(.78+uCatch*.32)*(t-.5*t*t);
      p.y-=mix(4.73,1.22,powder)*t*t;
      p.xz+=launch.xz*.052;
      vec4 m=viewMatrix*vec4(p,1.);
      float a=seed.x*42.+t*12.;
      float s=sin(a),c=cos(a);
      vUV=uv*2.-1.;
      vec2 shape=mix(vec2(.48,1.31-.42*uSnow),vec2(.64+t*1.73),powder);
      m.xy+=mat2(c,s,-s,c)*(vUV*shape)*launch.w;
      fade=(1.-smoothstep(.10,.54+.28*powder,t))*(.4+.45*seed.y);
      fade*=smoothstep(.002,.064,t)*mix(1.,.17,powder);
      v=seed.y;
      gl_Position=projectionMatrix*m;
    }`;
  const frag=`
    varying vec2 vUV;
    varying float fade,v,powder;
    uniform float uSnow;
    uniform sampler2D uNoise;
    void main(){
      float k=dot(vUV,vUV);
      vec3 c=mix(vec3(.137,.215,.044),vec3(.521,.48,.238),v);
      vec3 col=mix(c,vec3(.74,.82,.97)*(.71+.31*v),uSnow);
      float speck=1.-smoothstep(.07,1.,k);
      float mist=texture2D(uNoise,vUV*.164+v).y*1.64*exp(-k*3.68);
      gl_FragColor=vec4(col,fade*mix(speck,mist,powder));
    }`;
  const mat=ctx.material(vert,frag,{uOrigin:new V3(),uAge:1,uCatch:0},{depthWrite:false,transparent:true,side:T.FrontSide});
  const burst=addInstances(sprite,mat,rows,6,[['launch',4],['seed',2]]);
  ctx.group.add(burst);ctx.noMirror.push(burst);
  burst.renderOrder=17;burst.visible=false;
  const u=mat.uniforms;
  ctx.scatter=(p,caught)=>{
    u.uOrigin.value.copy(p);
    u.uOrigin.value.y=max(0,ctx.surface(p.x,p.z,{}).y)+.081;
    u.uAge.value=caught?.046:0;u.uCatch.value=+caught;burst.visible=true;
  };
  ctx.replayDebris=(p,age)=>{
    burst.visible=age>=0&&age<.77;
    if(burst.visible){ctx.scatter(p,true);u.uAge.value+=age;}
  };
  ctx.updates.push(dt=>{
    if(!burst.visible)return;
    u.uAge.value+=dt;
    if(u.uAge.value>.77||phase!=='flight'&&ctx.replayTime==null)burst.visible=false;
  });
}
// A loose flock crosses the valley on the way to its evening roost.
function eveningBirds(ctx,rng) {
  const g=new Batch(),instances=[];
  for(const sign of [-1,1]){
    for(const [x,y,z,r] of [[0,0,-.21,.43],[.29,.05,-.13,.264],[.68,-.03,.094,.019]]){
      const k=g.vertex(x*sign,y,z,0,1,0,x,0);
      g.vertex(x*sign,y,z+r,0,1,0,x,1);
      if(x>0)g.quad(k-2,k-1,k+1,k);
    }
  }
  for(let i=0;i<14;i++)instances.push(96+i*2.26+rng()*4,31+rng()*6,-32+sin(i*2.6)*9+rng()*5,rng()*TAU);
  const mat=ctx.material(`
    attribute vec4 home;
    uniform float uTime;
    void main(){
      vec3 p=home.xyz;
      float w=sin(uTime*17.23+home.w);
      p.x-=uTime*8.47;
      p.z+=uTime*2.2;
      p.y+=sin(uTime*.68+home.w)*.66;
      vec3 q=position;
      q.y+=w*pow(abs(q.x),1.29)*.74*smoothstep(-.88,.04,sin(.92*uTime+home.w));
      p+=vec3(q.z+.24*q.x,q.y,q.x-.24*q.z)*1.29;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `,`
    uniform float uNight;
    void main(){gl_FragColor=vec4(mix(vec3(.36,.2,.141),vec3(.086,.142,.208),uNight),1.);}
  `);
  const flock=addInstances(g.geometry(),mat,instances,4,[['home',4]]);
  ctx.group.add(flock);ctx.noMirror.push(flock);
  ctx.updates.push(()=>flock.visible=ctx.time<23&&night<.97);
}


function makeDetails(ctx) {
  meadow(ctx);
  forestFloor(ctx);
  weather(ctx);
}




const cabinVertex=`
attribute vec3 color,fixture;
varying vec3 vP,vN,vC,vBulb;
varying vec2 vUV;
void main(){
  vP=position;vN=normal;vC=color;vUV=uv;vBulb=fixture;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}
`;
const cabinFragment=`
${lightingGLSL}
${baseVaryings}
varying vec3 vBulb;
uniform sampler2D uSurface;
uniform float uRoof;
void main(){
  vec3 n=normalize(vN);
  vec3 t=texture2D(uSurface,vUV).rgb;
  float lightness=dot(t,vec3(.21,.68,.11));
  vec2 gradient=vec2(dFdx(lightness),dFdy(lightness));
  vec3 dx=dFdx(vP),dy=dFdy(vP);
  vec3 a=cross(dy,n),b=cross(n,dx);
  float det=dot(dx,a);
  vec3 bump=(a*gradient.x+b*gradient.y)*sign(det)/max(.000004,abs(det));
  n=normalize(n-bump*.022*(1.-smoothstep(9.,43.,length(uEye-vP))));
  vec3 albedo=t*vC;
  if(uRoof>.5&&uSnow>.5){
    vec2 clouds=texture2D(uNoise,vP.xz*.084).rg;
    albedo=mix(albedo,vec3(.845,.861,.918)*(.7+.24*clouds.g+.18*t.g),.9);
  }
  float shadow=shadowAt(vP+vec3(0,.065,0));
  vec3 c=albedo*sunColor(n,shadow*movingShadow(vP+n*.005));
  // Scattered light from the closest porch or bridge lantern. The source
  // position is constant across each of the batched buildings.
  vec3 d=vBulb-vP;
  float r2=dot(d,d);
  if(r2<42.){
    float facing=dot(n,d*inversesqrt(r2+.001));
    float falloff=(1.-smoothstep(12.,42.,r2))/(.47+r2);
    float lamp=(.22+.78*uNight)*(.99+.011*sin(uTime*8.17+vBulb.x));
    vec3 warm=vec3(1.24,.573,.169)*lamp*falloff;
    c+=warm*albedo*(.41+1.34*max(0.,facing));
  }
  vec2 uv=soilUV(vP.xz);
  vec3 ground=texture2D(uOcclusion,uv).rgb;
  c+=vec3(.42,.185,.056)*ground.b*(.17+uNight*.57)*max(.15,.78-n.y);
  gl_FragColor=vec4(foggy(c,vP),1.);
}
`;
const windowFragment=`
${lightingGLSL}
${baseVaryings}
void main(){
  float off=smoothstep(vC.r,vC.r+.021,uNight);
  float power=(.35+.8*smoothstep(.0,.47,uNight))*(1.-off);
  float flicker=1.+.022*sin(8.2*uTime+42.*vC.b);
  vec3 V=normalize(uEye-vP);
  float angle=max(.17,dot(normalize(vN),V));
  // The folds of the curtains sit a short distance behind the glass.
  vec2 shift=vec2(dot(V,cross(vec3(0.,1.,0.),vN)),V.y)*(.052/angle);
  vec2 curtainUV=vUV-shift;
  vec2 pane=abs(vUV-.5);
  float edge=smoothstep(.31,.51,max(pane.x,pane.y));
  float curtain=smoothstep(.12+vC.b*.23,.41+vC.b*.06,abs(curtainUV.x-.5)-.09*sin(curtainUV.y*3.14));
  float fold=.46+.31*sin(77.*curtainUV.x+curtainUV.y*1.7+vC.b*21.);
  float shade=(1.-curtain*fold)*(1.-.46*edge)*(.83+.21*vUV.y);
  vec3 tinted=mix(vec3(1.42,.587,.18),vec3(1.29,.858,.422),vC.b);
  vec3 glass=vec3(.016,.03,.046)+uMist*(.11+.21*vUV.y)*(1.-.73*edge);
  vec3 R=reflect(-V,normalize(vN));
  float sky=smoothstep(-.08,.19,R.y);
  glass+=(1.-.79*edge)*(.094+.53*pow(1.-angle,4.))*mix(vec3(.038,.063,.071),uMist,sky);
  glass+=vec3(.45,.61,.81)*pow(max(0.,dot(R,uMoon)),573.)*uNight;
  vec3 color=glass+tinted*power*flicker*vC.g*mix(1.,shade,step(.001,vC.b));
  gl_FragColor=vec4(foggy(color,vP),1.);
}
`;
const lightVertex=`
attribute vec4 lightPos;
attribute vec2 tone;
varying vec2 coord;
varying float strength;
uniform float uNight;
void main(){
  vec4 m=viewMatrix*vec4(lightPos.xyz,1.);
  coord=uv*2.-1.;
  float dist=length(m.xyz);
  float fade=1.-smoothstep(tone.x,tone.x+.04,uNight);
  strength=fade*tone.y*(.13+.82*uNight)*exp(-dist*.0037);
  m.xy+=coord*(lightPos.w+dist*.0023);
  m.z+=min(.32,dist*.01);
  gl_Position=projectionMatrix*m;
}
`;
const lightFragment=`
varying vec2 coord;
varying float strength;
void main(){
  float d=length(coord);
  float glow=(.73*exp(-d*4.)+.93*exp(-d*15.))*(1.-smoothstep(.65,1.,d));
  gl_FragColor=vec4(vec3(1.,.486,.139)*strength,glow);
}
`;
function makeVillage(ctx){
  const rng=sequence(4135+ctx.region),{snow,land}=ctx;
  const siding=new Batch(),planks=new Batch(),roofs=new Batch(),stone=new Batch(),glass=new Batch();
  const surfaces=[siding,planks,roofs,stone];
  const dark=new V3(0,-1e3,0);
  function illuminate(fixture){
    for(const geo of surfaces){
      geo.lights??=[];
      while(geo.lights.length<geo.p.length)geo.lights.push(fixture.x,fixture.y,fixture.z);
    }
  }
  const lamps=[],chimneys=[],doorways=[];
  const brown=[.83,.71,.63],wood=[.917,.804,.68],cream=[1.53,1.51,1.38];
  function glow(p,r,strength=1,off=2){
    lamps.push(p.x,p.y,p.z,r,off,strength);
  }
  function home(x,z,width,depth,H,yaw,style=0) {
    const W=width/2,D=depth/2;
    const eave=H;
    const rise=width*(snow?[.514,.406,.497]:[.425,.359,.326,.46])[style];
    const roofHeight=eave+rise;
    const pt=(x,y,z)=>new V3(x,y,z).applyAxisAngle(Y,yaw).add(center);
    const center=new V3(x,land.ground(x,z)+.19,z);
    let footing=center.y;
    for(const side of [-1,1])for(const end of [-1,1]){
      const q=pt(side*W,0,end*D);
      footing=max(footing,land.ground(q.x,q.z)+.08);
    }
    center.y=footing;
    ctx.houses.push({x,z,r:hypot(W,D)+.58,top:footing+roofHeight+rise*.5+.42});
    ctx.splat(x,z,width*1.24,.85);
    const wallTint=snow?[[1.45,.525,.411],[.78,.648,.55],[1.46,1.14,.845]][style]:
        [[1.31,1.04,.81],[1.77,1.86,1.99],[1.24,.624,.397],[.793,1.01,1.074]][style];
    const trim=snow||style===3?cream:style===1?[1.65,1.76,1.61]:wood;
    const accent=style===1?[.361,.602,.52]:style===3?[.41,.53,.628]:[.581,.422,.316];
    const porch=style===1||style===2,deck=porch?W+.06:1.835;
    stone.box(pt(0,-1.045,0),[width+.19,2.76,depth+.19],[.765,.708,.693],yaw,width/3,1.5);
    siding.box(pt(0,H/2+.1,0),[width,H-.1,depth],wallTint,yaw,width/2,H/2);
    function window(x,y,z,side=0,lit=1,w=1.07,h=1.35) {
      const rot=yaw+side;
      const at=(u,v,f=0)=>pt(x+u*cos(side)+sin(side)*f,y+v,z-u*sin(side)+cos(side)*f);
      // The last lights still visible after moonrise are scattered night
      // lights. Porch and bridge lamps remain on until the morning.
      const evening=rng();
      const power=evening<.48?.44+.41*rng():evening<.79?.84+.14*(evening-.48)/.31:2.;
      planks.box(at(0,0,.03),[w+.23,h+.21,.13],trim,rot);
      glass.box(at(0,0,.097),[w,h,.025],[power,lit,rng()],rot);
      planks.box(at(0,0,.12),[w,.066,.05],trim,rot);
      planks.box(at(0,0,.125),[.061,h,.05],trim,rot);
      planks.box(at(0,-h/2-.1,.144),[w+.37,.13,.31],cream,rot);
      if(w>.9&&style===1)for(const s of [-1,1]){
        planks.box(at(0,h*.253*s,.122),[w,.027,.036],trim,rot);
      }
      if(w>.86&&style!==2)for(const s of [-1,1]){
        const x=s*(w*.5+.36);
        planks.box(at(x,0,.15),[.395,h+.24,.119],accent,rot,.63,1.33);
        for(const k of [-1,1])planks.box(at(x,k*h*.375,.212),[.37,.086,.039],brown,rot);
      }
      glow(at(0,.033,.21),1.95,lit*.87,power);
      const q=at(0,0,1.31);
      if(power>1.)ctx.splat(q.x,q.z,4.3,.07,.22*lit);
    }
    for(const side of [-1,1]){
      // Gable walls.
      const u=pt(-W,eave,side*D),v=pt(W,eave,side*D),peak=pt(0,roofHeight,side*D);
      // Preserve horizontal clapboards across the triangular gable.
      const norm=new V3(sin(yaw)*side,0,cos(yaw)*side);
      const vertex=(p,x,y)=>siding.vertex(p.x,p.y,p.z,norm.x,0,norm.z,x,y,...wallTint);
      const k=vertex(u,0,0);vertex(v,width/2,0);vertex(peak,width/4,rise/2);
      siding.i.push(k,k+1,k+2);
      const A=pt(side*(W+.48),eave-.36,-D-.57),B=pt(side*(W+.48),eave-.36,D+.57);
      const C=pt(0,roofHeight,D+.57),E=pt(0,roofHeight,-D-.57);
      const tint=[[.376,.403,.462],[.4,.45,.48],[.578,.4,.318],[.3,.365,.432]][style];
      if(side<0)roofs.face(A,B,C,E,tint,depth/2.32,rise/1.75);
      else roofs.face(B,A,E,C,tint,depth/2.32,rise/1.75);
      for(const pt2 of [[A,E],[B,C]])planks.tube(pt2,[.145,.134],7,trim);
      planks.box(pt((W+.42)*side,H-.39,0),[.21,.228,depth+1.14],trim,yaw);
      if(snow){
        roofs.tube([A,B],[.123,.123],9,cream,.062,.44);
        for(let k=0;k<29;k++){
          const a=.5+.5*sin(k*11.279+x);
          if(a<.19)continue;
          const p=pt((W+.532)*side,H-.446,(k/29-.5)*depth);
          planks.tube([p,p.clone().addScaledVector(Y,-.089-.37*a*a)],[.028,.003],5,[1.64,2.06,2.6]);
        }
      }
      planks.box(pt(0,H-.032,side*(D+.078)),[width+.26,.133,.14],trim,yaw,3,.21);
      if(style===0||style===3){
        const front=side*(D+.1);
        for(const s of [-1,1]){
          planks.tube([pt(s*W*.78,H+.047,front),pt(s*W*.185,H+rise*.745,front)],[.071,.071],5,wood);
          planks.box(pt(s*W*.185,H+rise*.369,front),[.115,rise*.795,.138],wood,yaw);
        }
      }
      for(const end of [-1,1]){
        planks.box(pt(side*W,H*.5,end*D),[.26,H+.18,.26],trim,yaw);
        window(side*W*.62,1.86,end*(D+.009),end<0?PI:0,.86+rng()*.32);
        if(H>5)window(side*W*.61,4.72,end*(D+.01),end<0?PI:0,.72);
        window(side*W+.01*side,1.91,end*D*.54,side*PI/2,.85);
      }
      if(H>5)window(side*W,4.75,0,side*PI/2,.85);
      window(0,H+rise*.35,side*D,side<0?PI:0,.7,.72,.82);
    }
    planks.box(pt(0,H+rise,0),[.18,.19,depth+1.17],wood,yaw);
    const end=style%2===0?1:-1;
    const flue=end*W*(style===2?.31:.486),back=style===1?-D*.66:style===3?.86:-.8;
    const chimney=style===3?.95:.635;
    const lip=roofHeight+(style===0?1.15:style===3?.5:.78);
    const a=pt(flue,(lip+H)/2,back);
    stone.box(a,[chimney,lip-H,.749],style===1?[1.13,.715,.6]:[1.15,1.14,1.09],yaw,.64,2.46);
    const top=pt(flue,lip,back);
    stone.box(top,[chimney+.189,.168,.89],brown,yaw);
    if(style===1||style===2){
      for(const s of [-1,1])planks.tube([pt(flue+s*.164,lip,back),pt(flue+s*.164,lip+.317,back)],[.129,.103],9,accent);
      top.y+=.314;
    }
    chimneys.push(top);
    const entry=[.503,.42,.335];
    planks.box(pt(0,1.39,D+.048),[1.37,2.58,.18],entry,yaw);
    for(const s of [-1,1]){
      planks.box(pt(.708*s,1.39,D+.147),[.107,2.6,.128],wood,yaw);
      for(const h of [.81,1.94]){
        planks.box(pt(.29*s,h,D+.154),[.45,.89,.068],[.62,.49,.406],yaw);
      }
      planks.tube([pt(1.53*s,2.1,D+1.7),pt(.86*s,2.88,D+1.7)],[.066,.066],5,wood);
    }
    planks.box(pt(0,2.72,D+.14),[1.67,.14,.138],wood,yaw);
    planks.box(pt(.56,1.37,D+.22),[.082,.129,.102],cream,yaw);
    planks.box(pt(0,.109,D+.91),[deck*2,.386,2.05],wood,yaw,deck*.84,1.4);
    // Fit the stairs and the exposed supports to the local terrain.
    for(const s of [-1,1]){
      const q=pt(1.57*s,0,D+1.7);
      const length=max(.18,footing-land.ground(q.x,q.z)+.27);
      planks.box(pt(1.57*s,-length*.5,D+1.7),[.23,length+.18,.23],wood,yaw);
    }
    let bottom;
    for(let step=0;step<15;step++){
      const y=.027-step*.177,z=D+2.097+step*.314;
      const q=pt(0,y,z),gap=q.y-land.ground(q.x,q.z);
      bottom={q,y,z,step};
      planks.box(q,[2.81,.189,.362],wood,yaw,1.1,.21);
      planks.box(pt(0,y+.079,z+.021),[2.86,.042,.384],cream,yaw,1.4,.18);
      if(gap<.079)break;
      if(step%3===0)for(const s of [-1,1]){
        planks.box(pt(s*1.21,y-gap*.5,z),[.184,gap+.168,.174],brown,yaw);
      }
    }
    doorways.push([bottom.q.x,bottom.q.z]);
    const front=pt(0,0,D+.23);
    ctx.trail([[front.x,front.z],doorways.at(-1)],2.1);
    ctx.houses.at(-1).landing=bottom.q;
    if(bottom.step>2){
      for(const s of [-1,1]){
        const start=pt(1.33*s,1.082,D+1.967);
        const finish=pt(1.33*s,bottom.y+.861,bottom.z+.066);
        planks.tube([start,finish],[.054,.054],8,wood,.013,1.7);
        planks.tube([pt(1.27*s,-.095,D+1.93),pt(1.27*s,bottom.y-.12,bottom.z+.05)],[.107,.118],5,brown);
        const n=Math.ceil((bottom.step+1)/1.64);
        for(let i=0;i<=n;i++){
          const rail=start.clone().lerp(finish,i/n);
          planks.box(rail.clone().addScaledVector(Y,-.441),[.087,.96,.092],wood,yaw,.27,1.);
        }
      }
    }
    for(const s of [-1,1]){
      planks.box(pt(s*1.57,1.45,D+1.7),[.18,2.91,.18],trim,yaw);
      if(porch){
        const outside=deck-.183;
        const support=pt(outside*s,0,D+1.7);
        const drop=max(.17,footing-land.ground(support.x,support.z)+.25);
        planks.box(pt(s*outside,1.45-.5*drop,D+1.7),[.21,2.91+drop,.206],trim,yaw);
        planks.tube([pt(s*outside,2.19,D+1.7),pt(s*(outside-.626),2.897,D+1.7)],[.064,.071],5,wood);
        for(const yy of [.49,1.19]){
          planks.box(pt(s*(outside+1.57)*.5,yy,D+1.7),[outside-1.57,.089,.117],trim,yaw);
          planks.box(pt(s*outside,yy,D+.85),[.131,.089,1.7],trim,yaw);
        }
        const posts=Math.round((outside-1.57)*4.65);
        for(let i=1;i<posts;i++)planks.box(pt(s*lerp(1.57,outside,i/posts),.87,D+1.7),[.057,.77,.061],wood,yaw);
        for(let i=1;i<8;i++)planks.box(pt(s*outside,.87,D+.212*i),[.057,.77,.061],wood,yaw);
      }
    }
    const awning=deck+.15;
    planks.box(pt(0,2.86,D+1.856),[awning*2,.14,.29],trim,yaw,deck,.18);
    if(style===0){
      const high=3.87;
      for(const s of [-1,1]){
        const A=pt(s*awning,2.91,D),B=pt(s*awning,2.91,D+2.136);
        const C=pt(0,high,D+2.136),E=pt(0,high,D);
        if(s<0)roofs.face(A,B,C,E,[.47,.51,.566],1,1);
        else roofs.face(B,A,E,C,[.47,.51,.566],1,1);
        planks.tube([B,C],[.095,.088],6,trim);
        planks.tube([pt(.796*s,2.896,D+1.813),pt(0,3.684,D+1.813)],[.06,.065],6,wood);
      }
    }else{
      roofs.face(pt(-awning,2.92,D+2.1),pt(awning,2.92,D+2.1),pt(awning,3.48,D),pt(-awning,3.48,D),[.44,.46,.49],deck,1);
    }
    const door=pt(.94,2.22,D+.276);
    glass.box(door,[.19,.35,.16],[2,1.49,0],yaw);
    planks.box(pt(.94,2.423,D+.28),[.265,.076,.25],accent,yaw);
    planks.box(pt(.94,2.022,D+.28),[.224,.061,.224],accent,yaw);
    planks.box(pt(.94,2.413,D+.159),[.088,.089,.29],accent,yaw);
    for(const s of [-1,1])planks.box(pt(.94+s*.094,2.22,D+.359),[.022,.37,.021],accent,yaw);
    illuminate(pt(.94,2.22,D+.48));
    glow(door,1.36,1.4);
    const steps=pt(.78,.29,D+1.83);
    ctx.splat(steps.x,steps.z,5.2,.017,.36);
  }
  if(!snow){
    for(const args of [[48,-12,7.6,8.2,4.1,-.48,0],[58,-1,8.3,7.7,5.97,-.32,1],[74,-9,7.63,8.1,4.2,-.65,2],[50,-27,7,9,4.3,-.92,3],
      [66,-32,10.2,10.6,6.12,-.3,0],[83,-27,6.7,8.4,4.2,-.48,1],[34,-47,8.1,10,4.06,-.53,2],[52,-58,7.6,9.35,5.8,.23,0],
      [71,-57,7.3,8.2,4.4,-.97,3],[90,-66,9,8.8,4.2,1.81,2],[-71,71,8.4,7.2,4.2,.82,3],[-111,-76,8.3,9,4.4,2.63,0]])home(...args);
  } else {
    for(const args of [[26,8,7.2,8,3.89,-.27,0],[42,-4,7.8,8.1,4.12,-.61,1],[50,-24,8.25,9,4.1,-.63,2],
      [32,-38,6.3,7,3.7,-.41,0],[-79,42,7.2,8.15,3.7,-.61,1],[-98,-109,6.9,7.8,3.62,.87,0]])home(...args);
  }
  function lantern(x,y,z) {
    const iron=[.28,.325,.36],at=(u,v,w=0)=>new V3(x+u,y+v,z+w);
    illuminate(dark);
    ctx.poles.push({x,y,z,r:.106,h:2.96});
    planks.box(at(0,1.32),[.143,3.18,.145],brown,0,.24,1.63);
    planks.box(at(.1,2.799),[.631,.11,.16],wood,0,.44,.19);
    planks.tube([at(0,2.41),at(-.161,2.755)],[.041,.046],6,wood);
    for(const h of [.23,2.58,2.906])planks.box(at(0,h),[.169,.064,.169],iron);
    const u=.272;
    planks.tube([at(u,2.616),at(u,2.784)],[.029,.021],8,iron);
    planks.tube([at(u,2.624),at(u,2.681),at(u,2.732)],[.219,.164,.052],4,iron);
    planks.box(at(u,2.303),[.247,.047,.247],iron);
    glass.box(at(u,2.476),[.209,.324,.213],[2,1.26,0]);
    for(const side of [-1,1])for(const end of [-1,1]){
      planks.box(at(u+side*.11,2.471,end*.11),[.02,.318,.02],iron);
    }
    if(snow){
      roofs.box(at(.1,2.862),[.637,.031,.177],cream);
      roofs.tube([at(u,2.65),at(u,2.749)],[.20,.05],4,cream);
    }
    glow(at(u,2.48),1.36,1.14);
    illuminate(at(u,2.48));
    ctx.splat(x,z,6.55,.2,.48);
  }
  function bridge(z){
    const x=land.creek(z),half=land.width(z)+6;
    const ends=[land.ground(x-half,z),land.ground(x+half,z)];
    const y=t=>lerp(ends[0],ends[1],t)+.24+sin(t*PI)*1.31;
    const len=Math.ceil(half*2/.413);
    for(let i=0;i<=len;i++){
      const f=i/len;
      planks.box(new V3(x+(f-.5)*2*half,y(f),z),[2*half/len-.008,.22,3.87+(rng()-.5)*.12],wood,0,1,2);
    }
    for(const s of [-1,1]){
      const t=z+s*1.65;
      for(let i=0;i<=8;i++){
        const f=i/8,k=x+(2*f-1)*half;
        planks.box(new V3(k,y(f)*.5-.21,t),[.192,y(f)+2.56,.184],brown);
        if(i>0){
          for(const l of [.52,1.01])planks.tube([new V3(k-.25*half,y(f-.125)+l,t),new V3(k,y(f)+l,t)],[.067,.067],7,brown);
        }
        if(i===1||i===7)lantern(k,y(f),t);
      }
    }
    ctx.bridge={x,z,half,top:max(...ends)+3.71};
  }
  bridge(snow?-112:-12);
  const [a,b,c,d,e,f,g,h,i,j]=doorways;
  const {x:crossing,half,z:crossZ}=ctx.bridge;
  const west=[crossing-half,crossZ],east=[crossing+half,crossZ];
  if(!snow){
    ctx.trail([[land.path(crossZ),crossZ],west],2.1);
    ctx.trail([east,[36,-11],[40,-6],[47,.3],[51,4.4],b,[62,5],[68,1],c],2.02);
    ctx.trail([[40,-6],a]);
    ctx.trail([[36,-11],[38,-18],[36,-29],g],1.95);
    ctx.trail([[37,-20],d,[55,-19],e,[70,-20],f],1.77);
    ctx.trail([[55,-19],[57,-31],[53,-41],h,[60,-55],i],1.68);
    ctx.trail([[70,-20],[75,-37],[86,-50],[96,-59],j]);
  }else{
    for(const step of [a,b,c,d]){
      const corner=[land.path(step[1]+.8),step[1]+.8];
      ctx.trail([step,[lerp(step[0],corner[0],.34),step[1]+1.6],corner],1.68);
    }
    ctx.trail([f,[-84,-101],[-66,-107],west]);
    ctx.trail([east,[-5,-115],[12,-110],[land.path(-106),-106]]);
  }
  function fence(x,z,dx,dz,count){
    let last;
    for(let i=0;i<count;i++){
      let y=land.ground(x,z);
      if(land.waterDist(x,z)<1.8)break;
      const high=1.04+rng()*.22;
      planks.box(new V3(x,y+high*.42,z),[.155,high*1.22,.155],wood,rng()*.18);
      if(last)for(const h of [.41,.86]){
        const v=new V3(x,y+h,z);
        planks.tube([last.clone().addScaledVector(Y,h),v],[.052,.068],6,brown,0,.85);
      }
      last=new V3(x,y,z);
      x+=dx;z+=dz;
    }
  }
  if(!snow){
    fence(-16,19,2.28,-.14,11);fence(15,48,2.35,-.09,5);fence(50,11,2.13,.11,14);
    fence(76,12,.07,-2.1,9);fence(89,-41,.3,-2.43,9);
    for(const [x,z] of [[39,-10],[43,-.92],[52,7],[64,1.36],[38.4,-27],[49,-21.3],[59,-31],[55,-44]]){
      lantern(x,land.ground(x,z),z);
    }
  } else {
    fence(18,15,2.29,.35,11);fence(44,15,.11,-2.35,6);
    for(let i=0;i<7;i++){
      const z=4-i*8.32,x=land.path(z)-1.97;
      lantern(x,land.ground(x,z),z);
    }
  }
  illuminate(dark);
  for(const [geo,tex] of [[siding,'siding'],[stone,'mansion'],[roofs,'shingles'],[planks,'plank']]){
    const m=ctx.material(cabinVertex,cabinFragment,{uSurface:texture('world/'+tex,true,8),uRoof:+(tex==='shingles')});
    const mesh=geo.geometry().setAttribute('fixture',new T.Float32BufferAttribute(geo.lights,3));
    ctx.cast(ctx.add(mesh,m));
  }
  ctx.add(glass.geometry(),ctx.material(baseVertex,windowFragment));
  const mat=ctx.material(lightVertex,lightFragment,{},{
    depthWrite:false,transparent:true,blending:T.AdditiveBlending,side:T.FrontSide
  });
  const halos=addInstances(new T.PlaneGeometry(1,1),mat,lamps,6,[['lightPos',4],['tone',2]]);
  halos.renderOrder=18;
  ctx.group.add(halos);ctx.chimneys=chimneys;
  // Over the bridge and village, sum the local irradiance at the owl.
  // One direction and intensity is enough at the scale of a wingspan.
  const lanternLight=new T.Vector4(0,1,0,0);
  ctx.shared.uLantern={value:lanternLight};
  ctx.visibility.push(()=>{
    const eye=ctx.shared.uBird.value;
    let x=0,y=0,z=0,energy=0;
    for(let i=0;i<lamps.length;i+=6){
      const dx=lamps[i]-eye.x,dz=lamps[i+2]-eye.z;
      if(abs(dx)>10||abs(dz)>10)continue;
      const dy=lamps[i+1]-eye.y,d2=dx*dx+dy*dy+dz*dz;
      if(d2>100)continue;
      const power=1.-smoothstep(night,lamps[i+4],lamps[i+4]+.025);
      const light=lamps[i+5]*power*(1.-smoothstep(d2,29,100))/(1.+d2*.34);
      const k=light/sqrt(.07+d2);
      energy+=light;x+=dx*k;y+=dy*k;z+=dz*k;
    }
    const length=max(.001,hypot(x,y,z));
    lanternLight.set(x/length,y/length,z/length,(1.-exp(-energy))*(.18+.82*night));
  });
}


function makeWorld(id) {
  const snow=id===1, group=new T.Group();
  scene.add(group);
  const land=makeLand(snow);
  const ctx={
    region:id,snow,land,group,time:0,ready:false,disposed:false,shared:{},focus:0,dive:0,flash:0,
    noMirror:[],trees:[],houses:[],poles:[],updates:[],visibility:[],qualityHooks:[],shadowCasters:[],moving:[],extra:[],
    focusDistance:1,blur:0,spawn:new V3(0,land.ground(0,87)+9.7,87),rng:sequence(locations[id].seed)
  };
  const aoN=1024,ao=new Uint8Array(aoN*aoN*4);
  for(let i=0;i<ao.length;i+=4){ao[i]=ao[i+1]=ao[i+3]=255;}
  const soil=new T.DataTexture(ao,aoN,aoN);
  soil.magFilter=T.LinearFilter;soil.minFilter=T.LinearMipMapLinearFilter;soil.generateMipmaps=true;
  ctx.extra.push(soil);
  // The green channel stores footpaths and steps in the same world grid used
  // by the terrain shader, grass patches, rocks and tree placement.
  ctx.trail=(points,radius=1.45)=>{
    const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new V3(x,0,z)));
    for(const p of curve.getSpacedPoints(Math.ceil(curve.getLength()*3.5))){
      const u=(p.x+256)*2,v=(p.z+256)*2,r=2*radius;
      for(let y=Math.floor(v-r);y<=v+r;y++)for(let x=Math.floor(u-r);x<=u+r;x++){
        const index=(y*aoN+x)*4+1;
        ao[index]=min(ao[index],255*hypot(x-u,y-v)/r);
      }
    }
  };
  ctx.trailDistance=(x,z)=>ao[(Math.round((z+256)*2)*aoN+Math.round((x+256)*2))*4+1]/255;
  ctx.splat=(x,z,r,strength=.55,light=0)=>{
    const u=(x+256)*2,v=(z+256)*2,r2=r*2;
    for(let j=max(0,Math.floor(v-r2));j<=min(aoN-1,v+r2);j++){
      for(let i=max(0,Math.floor(u-r2));i<=min(aoN-1,u+r2);i++){
        const b=(j*aoN+i)*4,t=max(0,1-((i-u)**2+(j-v)**2)/(r2*r2));
        ao[b]=min(ao[b],255*(1-strength*t*t));
        if(light>0)ao[b+2]=min(255,ao[b+2]+255*light*t*t);
      }
    }
  };
  const uniform=(name,value)=>ctx.shared[name]={value};
  for(const key of ['Sun','Moon','Light','Ambient','Key','Mist','Bird','Forward'])uniform('u'+key,new V3());
  for(const key of ['Time','Night','Focus','Reflect','ShadowGain','InFlight'])uniform('u'+key,0);
  uniform('uQuarry',new V3(1e4,0,0));uniform('uSnow',+snow);uniform('uEye',camera.position);uniform('uShadowMatrix',new T.Matrix4());
  uniform('uShadow',null);uniform('uNoise',texture('world/noise'));uniform('uOcclusion',soil);
  uniform('uMovingDepth',null);uniform('uMovingVP',new T.Matrix4());uniform('uMovingLight',0);
  uniform('uTrack',new V3());
  ctx.material=(vert,frag,values={},config={})=>{
    const uniforms={...ctx.shared};
    for(const [k,value] of Object.entries(values))uniforms[k]={value};
    return new T.ShaderMaterial({vertexShader:vert,fragmentShader:frag,uniforms,side:T.DoubleSide,...config});
  };
  ctx.add=(geometry,material,obj=group)=>{
    const mesh=new T.Mesh(geometry,material);obj.add(mesh);return mesh;
  };
  ctx.cast=(obj,alpha='')=>{ctx.shadowCasters.push({obj,alpha});return obj;};
  let shadow,local,post,mirror,targets;
  const resolution=ctx.resolution=makeSceneResolution();
  function fitTargets(){
    const size=state==='photo'?resolution.full:resolution.live;
    if(targets===size)return;
    targets=size;
    post?.resize(size.width,size.height);
    mirror?.resize(size.width);
    displayResolution();
  }
  // The animation loop advances this generator alongside the descent
  // from orbit. No simulation ticks run until every stage is ready.
  ctx.construct=function*(){
    ctx.sky=makeSky(ctx);
    makeGround(ctx);
    yield;
    makeVillage(ctx);
    yield;
    makeForest(ctx);
    yield;
    makeDetails(ctx);
    soil.needsUpdate=true;
    yield;
    shadow=makeShadow(ctx);local=makeMovingShadow(ctx);
    post=makePost(ctx);mirror=makeReflection(ctx);
  };
  ctx.prepare=function*(){
    let decoded=false;
    waitTextures(worldTextures).then(()=>{decoded=true;},error=>ctx.loadError=error);
    yield* post.prepare();
    // Never allocate a valley's full texture set while the orbit view
    // still owns its high-resolution Earth imagery.
    while((!decoded||globe.visible)&&!ctx.loadError)yield;
    closeSurfaceWorker();
    if(ctx.loadError)throw ctx.loadError;
    ctx.resize();
    let count=0;
    for(const {map} of worldTextures.values()){
      renderer.initTexture(map);
      if(++count%3===0)yield;
    }
    updateLighting(ctx);
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    ctx.prepareTrees();
    yield;
    shadow.render();
    yield;
    local.render();
    yield;
    ctx.ready=true;
  };
  ctx.quality=()=>{for(const fn of ctx.qualityHooks)fn();shadow?.invalidate();ctx.resize();};
  ctx.restore=()=>{
    ctx.rebakeTrees?.();shadow?.invalidate();
    if(ctx.water)ctx.water.material.uniforms.uMirrorReady.value=0;
  };
  ctx.resize=(width=renderer.domElement.width,height=renderer.domElement.height)=>{
    resolution.reset(width,height,settings.quality==='ultra'&&settings.resolution==='auto');
    fitTargets();
  };
  ctx.reset=()=>{
    ctx.replayTime=null;
    ctx.time=0;ctx.dive=ctx.flash=ctx.focus=0;
    ctx.shared.uBird.value.copy(ctx.spawn);ctx.shared.uQuarry.value.set(1e4,0,0);
  };
  ctx.draw=(dt)=>{
    ctx.time+=dt;
    ctx.flash=max(0,ctx.flash-dt*2.35);
    updateLighting(ctx);
    for(const fn of ctx.updates)fn(dt);
  };
  ctx.render=(photoSample=0)=>{
    if(!ctx.ready)return;
    fitTargets();
    camera.updateMatrixWorld();
    post.begin();
    const tan=Math.tan(camera.fov*RAD*.5);
    ctx.sky.uLens.value.set(tan*camera.aspect,tan);
    const projection=camera.projectionMatrix.elements;
    ctx.sky.uLensOffset.value.set(projection[8],projection[9]);
    for(const fn of ctx.visibility)fn();
    ctx.prepareTrees();
    shadow.render();
    local.render();
    mirror.render();
    post.render(photoSample);
    // The browser retains the presented image while a menu is open.
    // Keep the world, but let go of the large working buffers until
    // the next draw. A window resize may need that memory first.
    if(state==='paused'||state==='help'||state==='options')ctx.releaseFrame();
  };
  ctx.releaseFrame=()=>{
    post?.releaseFrame();mirror?.dispose();
    shadow?.release();local?.release();
    // These maps already have device-ready mip levels in main memory.
    // Let the compositor use the GPU copies' space during resize. Keep the
    // decoded WebP maps in place to avoid decoding them again on resume.
    if(settings.quality==='ultra'){
      for(const {map} of worldTextures.values())if(map.isCompressedTexture)map.dispose();
    }
    renderer.getContext().flush();
  };
  ctx.release=()=>{
    releaseTextures(worldTextures);
    const geometries=new Set(),materials=new Set();
    group.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material);});
    for(const x of [...geometries,...materials,...ctx.extra])x.dispose();
    shadow?.dispose();local?.dispose();post?.dispose();mirror?.dispose();
  };
  ctx.dispose=()=>{
    ctx.disposed=true;closeSurfaceWorker();ctx.release();scene.remove(group);
    worldTextures.clear();
    renderer.renderLists.dispose();
  };
  return ctx;
}

// A second, tightly fitted shadow map follows the animal. It uses the live
// wing and running vertex shaders so the silhouettes match each animation.
function makeMovingShadow(ctx){
  const stage=new T.Scene(),sunCam=new T.OrthographicCamera(-3.6,3.6,3.6,-3.6,.1,69);
  const u=ctx.shared,draws=[],materials=new Map();
  let target;
  function init(){
    const size=1024;
    target=new T.WebGLRenderTarget(size,size,{format:T.RedFormat,
      depthTexture:new T.DepthTexture(size,size,T.UnsignedIntType)});
    u.uMovingDepth.value=target.depthTexture;
    if(draws.length)return;
    for(const caster of ctx.moving){
      if(!materials.has(caster.material)){
        const source=caster.material,plumes=caster.geometry.hasAttribute('folded');
        const opacity=plumes?'varying vec2 vUV;uniform sampler2D uFeather;void main(){if(texture2D(uFeather,vUV).a<.35)discard;gl_FragColor=vec4(1.);}':'void main(){gl_FragColor=vec4(1.);}';
        const mat=ctx.material(source.vertexShader,opacity,{},{colorWrite:false});
        mat.uniforms=source.uniforms;materials.set(source,mat);
      }
      const mesh=new T.Mesh(caster.geometry,materials.get(caster.material));
      mesh.matrixAutoUpdate=mesh.frustumCulled=false;
      stage.add(mesh);draws.push({caster,mesh});
    }
  }
  function release(){
    target?.dispose();target=null;
    u.uMovingDepth.value=null;u.uMovingLight.value=0;
  }
  function render(){
    if(settings.quality!=='ultra')return release();
    u.uMovingLight.value=1;
    if(!target)init();
    const bird=u.uBird.value;
    sunCam.position.copy(bird).addScaledVector(u.uLight.value,24);
    sunCam.lookAt(bird);sunCam.updateMatrixWorld();
    u.uMovingVP.value.multiplyMatrices(sunCam.projectionMatrix,sunCam.matrixWorldInverse);
    for(const {caster,mesh} of draws){
      caster.updateWorldMatrix(true,false);
      mesh.matrix.copy(caster.matrixWorld);mesh.matrixWorldNeedsUpdate=true;
      mesh.visible=caster.visible&&caster.geometry.instanceCount!==0;
    }
    renderer.setRenderTarget(target);renderer.render(stage,sunCam);renderer.setRenderTarget(null);
  }
  return {render,release,dispose:()=>{release();for(const m of materials.values())m.dispose();}};
}
// The distant sun and moon illuminate the same valley. The shared depth map is
// rendered when the trees are placed, never rebuilt on every wingbeat.
function makeShadow(ctx){
  let fresh=false,depth=null;
  const shadows=new T.Scene(),lightCam=new T.OrthographicCamera(-287,287,277,-277,20,1150);
  lightCam.position.set(170,272,-500);lightCam.lookAt(0,0,0);lightCam.updateMatrixWorld();
  ctx.shared.uShadowMatrix.value.multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse);
  const cache=new Map();
  function render(){
    if(fresh)return;
    const size=min(renderer.capabilities.maxTextureSize,settings.quality==='ultra'?4096:2048);
    depth?.dispose();
    // At this orthographic scale a 16-bit depth interval is under 1.8 cm.
    // Each texel covers at least 13.5 cm. Keep full precision for moving
    // shadows and the perspective depth buffer used by the camera.
    depth=new T.DepthTexture(size,size,T.UnsignedShortType);
    depth.compareFunction=T.LessEqualCompare;
    depth.minFilter=depth.magFilter=T.LinearFilter;
    const atlas=new T.WebGLRenderTarget(size,size,{format:T.RedFormat,depthTexture:depth});
    ctx.group.updateMatrixWorld();
    for(const {obj,alpha} of ctx.shadowCasters){
      const original=obj.material;
      if(!cache.has(original)){
        const program=ctx.material(original.vertexShader,alpha||'void main(){gl_FragColor=vec4(1.);}',{},{colorWrite:false});
        program.uniforms=original.uniforms;
        cache.set(original,program);
      }
      const mesh=new T.Mesh(obj.geometry,cache.get(original));
      mesh.frustumCulled=false;mesh.matrixAutoUpdate=false;mesh.matrix.copy(obj.matrixWorld);
      shadows.add(mesh);
    }
    renderer.setRenderTarget(atlas);renderer.render(shadows,lightCam);renderer.setRenderTarget(null);
    shadows.clear();
    // Only depth is sampled after this single bake. Detach it before
    // disposing of the framebuffer and its 16 MiB colour attachment.
    atlas.depthTexture=null;atlas.dispose();
    ctx.shared.uShadow.value=depth;ctx.shared.uShadowGain.value=1;
    fresh=true;
  }
  function release(){
    depth?.dispose();depth=null;fresh=false;
    ctx.shared.uShadow.value=null;ctx.shared.uShadowGain.value=0;
  }
  return {render,release,invalidate:()=>fresh=false,dispose:()=>{release();for(const m of cache.values())m.dispose();}};
}


// Local coordinates: -Z is the beak, +Z the tail, +Y the back in flight.
// The primary feathers fan from the wrist. Secondaries attach along the ulna.
const birdVertex=`
attribute vec3 color;
varying vec3 vP,vN,vC,vLocal; varying vec2 vUV;
#ifdef PERCH_FOOT
attribute vec3 onBark,onBarkN;
attribute vec3 closedToe,closedToeN;
uniform float uOpen,uCurl;
#endif
void main(){
  vec3 p=position,n=normal;
  #ifdef PERCH_FOOT
  float release=smoothstep(0.,.49,uOpen);
  p=mix(onBark,position,release);
  n=mix(onBarkN,normal,release);
  p=mix(p,closedToe,uCurl);
  n=mix(n,closedToeN,uCurl);
  #endif
  vLocal=p;
  vec4 w=modelMatrix*vec4(p,1.);
  vP=w.xyz;vN=mat3(modelMatrix)*n;vUV=uv;vC=color;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;
const birdLight=`
${lightingGLSL}
${baseVaryings}
varying vec3 vLocal;
uniform sampler2D uCoat,uFace,uFeather;
uniform vec4 uLantern;
uniform float uBlink,uOpen,uBeat,uStrength,uTuck,uRoll,uFan;
vec3 plumage(vec3 albedo,vec3 N,float softness,float ao){
  vec3 V=normalize(uEye-vP);
  vec3 n=normalize(N);
  float wrap=clamp((dot(n,uLight)+.33)/1.33,0.,1.);
  float fres=pow(max(0.,1.-abs(dot(n,V))),2.65);
  float against=pow(max(0.,-dot(uLight,V)),3.5);
  float self=movingShadow(vP+n*.0023);
  float shade=.37+.63*shadowAt(vP+vec3(0.,.04,0.))*self;
  vec3 diffuse=albedo*(uAmbient*(.91+.26*n.y)+uKey*(.046+.79*wrap*shade));
  vec3 rim=(.21+albedo*.62)*uKey*fres*(.41+1.7*against)*softness;
  vec3 skyBounce=vec3(.042,.049,.069)*(n.y*.22+.55)*(.56+uNight);
  diffuse+=skyBounce*albedo+.05*albedo;
  float lamp=.27+.73*max(0.,dot(n,uLantern.xyz));
  diffuse+=uLantern.w*vec3(1.22,.542,.167)*(albedo*lamp+.19*fres*softness);
  return diffuse*ao*(.935+.065*self)+rim*shade;
}
`;
const coatFragment=`
${birdLight}
uniform mat4 modelMatrix;
uniform float uHead;
void main(){
  vec3 n=normalize(vN);
  vec3 coat=texture2D(uCoat,vUV).rgb;
  vec3 a=coat*vC.r;
  float shadow=vC.g;
  float glint=0.;
  if(uHead>.5){
    vec2 q=vLocal.xy/vec2(.081,.077);
    float chin=smoothstep(.17,.92,-q.y);
    q.x*=mix(1.,1.+.064*chin,1.-uSnow);
    q.y+=chin*.031*(1.-uSnow);
    float eyex=mix(.345,.39,uSnow);
    float eyey=mix(.039,.014-.009*sign(q.x),uSnow);
    vec2 eye=(vec2(abs(q.x),q.y)-vec2(eyex,eyey))/mix(vec2(.135,.119),vec2(.159,.183),uSnow);
    eye.y-=eye.x*mix(.29,-.015,uSnow);
    float r=length(eye);
    float d=length(q*vec2(1.,.96));
    float mask=smoothstep(.001,.026,-vLocal.z)*(1.-smoothstep(.93-.124*uSnow,1.016-.05*uSnow,d));
    // Carry the down alongside the bill under its profile. Otherwise a
    // second, printed tip is visible when viewed from off axis.
    float hood=smoothstep(.41-.17*uSnow,.68-.21*uSnow,-q.y)*(1.-smoothstep(.064,.175,abs(q.x)));
    vec3 faceColor=texture2D(uFace,clamp(q*.5+.5,.001,.999)).rgb;
    vec2 downUV=vec2(.19+.43*abs(q.x),q.y);
    faceColor=mix(faceColor,texture2D(uFace,downUV*.5+.5).rgb,hood);
    vec3 crown=mix(vec3(.966,.868,.68),vec3(1.),uSnow);
    vec3 trim=mix(coat,coat*crown*1.16,.65);
    float throat=smoothstep(.04,.77,-q.y)*uOpen;
    float cheek=smoothstep(-.49,.06,-vLocal.z*13.5-.095*max(0.,q.y)+throat);
    a=mix(trim,mix(vec3(.836,.727,.537),vec3(.87,.87,.861),uSnow)*(.82+coat*.28),cheek);
    // A snowy owl narrows its eyelids against the last of the sun.
    float lid=(1.-uBlink)*(1.-.166*uSnow*(1.-uNight));
    if(r<1.47&&mask>.15){
      // The two arches meet in a soft crescent. Sample the plumage
      // above the eye socket so the lower lid cannot pick up the iris.
      float curve=min(1.,eye.x*eye.x);
      float lidY=eye.y+(.16-.178*curve)*uBlink+.026*uSnow;
      float aperture=lid*sqrt(max(.0,1.-.85*curve));
      float edge=abs(lidY)-aperture;
      float openEye=(1.-smoothstep(.91,1.,r))*(1.-smoothstep(-.038,.046,edge))*smoothstep(.003,.047,lid);
      vec2 uv=vec2(q.x,.406+.109*eye.y)*.5+.5;
      vec3 closed=texture2D(uFace,uv).rgb*(.84+.11*smoothstep(-.73,.71,eye.y));
      closed*=1.-.66*exp(-abs(edge)*16.)-.13*exp(-abs(edge)*4.);
      float lidArea=(1.-smoothstep(.97,1.32,r))*smoothstep(.0,.135,1.-lid)*(1.-openEye);
      faceColor=mix(faceColor,closed,lidArea);
      // Deepening pupils and damped corneal reflections at night.
      float pupilRim=.35+.324*uNight+.093*uSnow*(1.-uNight);
      if(uSnow>.5){
        float angle=atan(eye.y,eye.x);
        float fiber=textureLod(uNoise,vec2(angle*.31831+sin(r*6.)*.0019,.14*r),1.4).y;
        vec3 iris=mix(vec3(.889,.674,.255),vec3(.36,.20,.038),smoothstep(.48,.96,r));
        iris*=.793+.47*fiber-.135*eye.y+.13*exp(-abs(r-pupilRim)*13.);
        iris*=1.-.49*smoothstep(aperture-.49,aperture+.025,lidY);
        faceColor=mix(faceColor,iris,openEye*(1.-smoothstep(.79,.96,r)));
      }
      float pupil=1.-smoothstep(pupilRim-.018,pupilRim+.018,r);
      faceColor=mix(faceColor,vec3(.012,.009,.014),pupil*openEye);
      faceColor*=1.+uSnow*.15*openEye;
      // The reflection travels across the cornea as the head swivels.
      vec3 view=normalize(uEye-vP);
      vec3 H=normalize(view+normalize(vec3(-.502,.694,.789)));
      vec3 right=normalize(modelMatrix[0].xyz),up=normalize(modelMatrix[1].xyz);
      vec2 gleam=vec2(dot(H,right),dot(H,up))*1.18;
      vec2 pt=eye*vec2(sign(q.x),1.)-gleam;
      float sky=exp(-abs(eye.y-.03-.39*gleam.y-.12*eye.x*eye.x)*11.)*.063;
      float light=1.12*exp(-dot(pt,pt)*121.)+.106*exp(-dot(pt,pt)*5.);
      glint=openEye*(light+sky+.039*smoothstep(-.16,.68,eye.y));
    }
    float border=length(vec2(q.x*1.07,q.y*1.133+.124))-.051*abs(q.x);
    float line=exp(-pow(abs(border-.946)*42.,2.))*smoothstep(.25,.87,-q.y+.36);
    faceColor*=1.-.18*line*(1.-uSnow);
    a=mix(a,faceColor*vC.r,mask);
    shadow=mix(.72,1.,smoothstep(-.08,-.028,vLocal.y));
  }else{
    float throat=(1.-smoothstep(-.102,-.049,vLocal.z));
    a*=1.-.12*throat*(1.-uOpen);
  }
  vec3 lit=plumage(a,n,1.,shadow);
  gl_FragColor=vec4(lit+vec3(1.,.943,.87)*glint,1.);
}
`;
const detailFragment=`
${birdLight}
void main(){
  vec3 n=normalize(vN);
  float grit=texture2D(uNoise,vUV*vec2(16.,39.)).g;
  vec3 V=normalize(uEye-vP);
  vec3 albedo=vC;
  float sheen=1.,ao=1.;
  #ifdef PERCH_FOOT
  float skin=smoothstep(.23,.43,vC.x);
  float t=vUV.y*480.+.21*grit+.11*cos(vUV.x*31.4);
  float scute=pow(.5+.5*cos(t*6.283),5.)*(1.-smoothstep(.29,.63,fwidth(t)));
  float knuckle=pow(.5+.5*sin(vUV.y*442.),2.);
  albedo*=.87+.25*grit+skin*(.095*knuckle-.24*scute);
  ao=.69+.31*smoothstep(-.009,.012,vLocal.y);
  sheen=1.-.71*skin;
  if(vC.r>.8){
    albedo=vC*(.782+.406*grit);
    sheen=.15;
  }
  #else
  float hood=smoothstep(-.051,-.03,vLocal.y-uSnow*.019);
  float edge=clamp(abs(vLocal.x)*164.,0.,1.);
  float barbs=texture2D(uNoise,vec2(vLocal.x*27.,vLocal.y*1.42)).g;
  float down=smoothstep(-.05,-.036,vLocal.y-uSnow*.021+.004*(barbs-.5)+.003*edge);
  albedo=mix(albedo,albedo*vec3(.67,.48,.29),edge);
  albedo*=.79+.2*grit+.17*(1.-edge);
  albedo=mix(albedo,mix(vec3(.815,.775,.703),vec3(.48,.473,.46),uSnow)*(.48+barbs*.82),down);
  ao=1.-.37*hood;
  #endif
  vec3 color=plumage(albedo,n,.18,ao);
  color+=pow(max(0.,dot(n,normalize(uLight+V))),22.)*uKey*.23*sheen;
  color+=pow(max(0.,dot(n,normalize(V+vec3(-.53,.85,.36)))),28.)*vec3(.11,.12,.14)*sheen;
  gl_FragColor=vec4(color,1.);
}
`;
// The outer toe can turn backwards to oppose the two forward toes on a
// perch. Both poses share topology so they cast matching moving shadows.
const perchYaw=-.679;
// Insulating down covers a snowy owl's tarsi and follows the upper toe
// joints almost to the claw. Generate the same fibres in all three poses.
function toePlumage(toes,joints,dx,dz,seed){
  const rand=sequence(seed),side=new V3(dz,0,-dx).normalize();
  const tangent=new V3(),up=new V3(),normal=new V3(),q=new V3(),base=new V3();
  const last=joints.length-1;
  function frame(t){
    const k=min(last-1,Math.floor(t*last));
    base.lerpVectors(joints[k],joints[k+1],t*last-k);
    tangent.subVectors(joints[k+1],joints[k]).normalize();
    up.crossVectors(tangent,side).normalize();
  }
  function emit(t,angle,h,along,shade){
    normal.copy(up).multiplyScalar(cos(angle)).addScaledVector(side,sin(angle));
    q.copy(base).addScaledVector(normal,h).addScaledVector(tangent,along);
    return toes.vertex(q.x,q.y,q.z,normal.x,normal.y,normal.z,angle*.13,t*.035,
      shade,shade*.983,shade*.934);
  }
  for(let j=0;j<=10;j++){
    const t=j*.1;
    frame(t);
    for(let i=0;i<=12;i++){
      const angle=(i-6)*.352;
      const r=(.0141-.0103*t)*(.99+.081*rand());
      const v=emit(t,angle,r,0,.899+.061*rand());
      if(i&&j)toes.quad(v-14,v-13,v,v-1);
    }
  }
  for(let i=0;i<324;i++){
    const t=rand()*.936,angle=rand()*4.04-2.02;
    frame(t);
    const r=.0134-.0101*t,shade=.89+.108*rand();
    const length=(.0045+.0051*rand())*(1.-.56*t);
    const v=emit(t,angle-.071,r,0,shade*.925);
    emit(t,angle+.071,r,0,shade*.925);
    emit(t+.09,angle+.34*(rand()-.5),r+.0011+rand()*.0019,length,shade);
    toes.i.push(v,v+1,v+2);
  }
}
function buildFoot(ctx,side){
  const tone=ctx.snow?[.694,.662,.585]:[.48,.381,.327];
  const nail=[.148,.131,.11];
  function flex(perched,closed=false){
    const toes=new Batch();
    const scale=ctx.snow?1.19:1;
    const surface=(x,z)=>{
      if(!perched)return 0;
      const q=new V3(x,0,z).applyAxisAngle(Y,-.093*side);
      q.x+=.036*side;q.multiplyScalar(scale).applyAxisAngle(Y,-1.93+perchYaw);
      return ctx.branchHeight(q.x,q.z)/scale;
    };
    const footY=surface(0,0)+.0061;
    const limb=[new V3(0,.093,0),new V3(0,.061,.009),new V3(0,.032,.006),new V3(0,.016,.002),new V3(0,footY,0)];
    toes.tube(limb,[.016,.012,.0077,.0072,.0098],16,tone,.035);
    for(let i=0;i<4;i++){
      const t=(perched?[-.39,.31,2.62,3.46]:closed?[-.54,.315,2.71,3.59]:[-.92,-.24,.45,2.79])[i];
      const length=[.039,.048,.041,.035][i];
      const dx=sin(t)*side*length,dz=-cos(t)*length;
      const pt=(f,h)=>new V3(dx*f,h,dz*f);
      const radii=[.0062,.0065,.0057,.0049,.0054,.0049,.0045,.0047,.0038,.0036,.0031];
      const joints=radii.map((r,k)=>{
        const f=k/(radii.length-1),curve=sin(PI*f);
        if(closed){
          const bend=2.23*f;
          return pt(.411*sin(bend),.0055-.0178*(1.-cos(bend)));
        }
        const low=surface(dx*f,dz*f)+r*.76;
        return pt(f,perched?max(low,footY-f*.031)+curve*.0011:.0061-.012*f*f+.002*curve);
      });
      toes.tube(joints,radii,14,tone,.021);
      if(ctx.snow)toePlumage(toes,joints,dx,dz,2911+i*85+side);
      const start=joints.at(-1).y;
      const end=perched?min(start-.011,surface(dx*1.12,dz*1.12)-.003):start-.023;
      const hook=new T.CatmullRomCurve3(closed?
        [pt(.343,start+.001),pt(.287,start-.003),pt(.203,start-.006),pt(.086,start-.006),pt(.038,start-.002)]:
        [pt(.935,start+.001),pt(1.045,start+.0014),pt(1.188,lerp(start,end,.18)),pt(1.225,lerp(start,end,.57)),pt(1.1,end)]);
      toes.tube(hook.getPoints(13),Array.from({length:14},(_,k)=>.0034*(1.-(k/13)**1.49)+.00008),14,nail,.011);
    }
    return toes;
  }
  const open=flex(false).geometry(),grip=flex(true),closed=flex(false,true);
  open.setAttribute('onBark',new T.Float32BufferAttribute(grip.p,3));
  open.setAttribute('onBarkN',new T.Float32BufferAttribute(grip.n,3));
  open.setAttribute('closedToe',new T.Float32BufferAttribute(closed.p,3));
  open.setAttribute('closedToeN',new T.Float32BufferAttribute(closed.n,3));
  return open;
}
function birdSurface(fn,cols,rows,tufts=0,seed=73,contours=false,disc=false){
  const positions=new Batch();
  for(let y=0;y<=rows;y++){
    const v=y/rows;
    for(let x=0;x<=cols;x++){
      const u=x/cols;
      const [p,st,shade,ao]=fn(u,v);
      const k=positions.vertex(p.x,p.y,p.z,0,0,1,st.x,st.y,shade,ao,1);
      if(x&&y)positions.quad(k-cols-2,k-1,k,k-cols-1);
    }
  }
  const geo=positions.geometry(true);
  if(!tufts)return geo;
  // Fine silhouette strands follow the local feather direction, rather than
  // extruding straight from the skin like bristles.
  const rng=sequence(seed),pos=geo.attributes.position,nor=geo.attributes.normal;
  positions.n=Array.from(nor.array);
  const normal=new V3(),a=new V3(),b=new V3(),across=new V3(),tangent=new V3();
  if(contours){
    // Small, overlapping contour feathers lead from the nape and throat
    // down onto the breast. Lay each one on the curved skin so the down
    // follows the breathing motion and flattens along with the body.
    const count=36;
    for(let row=0;row<10;row++)for(let col=0;col<count;col++){
      const u=(col+.5*(row%2)+rng()*.3)/count;
      const v=.052+.038*row+rng()*.025;
      const width=(.54+rng()*.31)/count,length=.057+.035*rng();
      const bend=(rng()-.5)*.023;
      const lift=.0016+.0029*rng();
      const tone=.925+.114*rng();
      for(let i=0;i<=3;i++){
        const along=i/3;
        for(let k=0;k<=4;k++){
          const side=(k-2)*.5;
          const s=u+side*width*(.72+.28*sin(along*PI))+.5*along*bend;
          const t=v+along*length*(1.-.26*side*side)+rng()*.0034;
          const [pt,uv,,ao]=fn(s,t);
          const j=Math.round((s-Math.floor(s))*cols)+Math.round(t*rows)*(cols+1);
          normal.fromBufferAttribute(nor,j).normalize();
          pt.addScaledVector(normal,lerp(-.0014,lift,along)-.0017*side*side);
          tangent.fromBufferAttribute(pos,j+cols+1).sub(a.fromBufferAttribute(pos,j)).normalize();
          normal.addScaledVector(tangent,.23*(along-.44));
          const id=positions.vertex(pt.x,pt.y,pt.z,normal.x,normal.y,normal.z,
            uv.x,uv.y,tone*(.89+.135*along-.035*side*side),ao,1);
          if(i&&k)positions.quad(id-6,id-5,id,id-1);
        }
      }
    }
  }
  for(let i=0;i<tufts;i++){
    const x=Math.floor(rng()*cols),y=1+Math.floor(rng()*(rows-2)),j=x+(cols+1)*y;
    a.fromBufferAttribute(pos,j);
    if(disc&&a.z<-.027)continue;
    const tx=rng(),ty=rng();
    across.fromBufferAttribute(pos,j+1).sub(a);
    tangent.fromBufferAttribute(pos,j+cols+1).sub(a);
    a.addScaledVector(across,tx).addScaledVector(tangent,ty);
    normal.fromBufferAttribute(nor,j).normalize();
    if(disc)tangent.multiplyScalar(-1);
    tangent.normalize();across.normalize();
    const l=.0015+rng()**2*.005,w=.00023+rng()*.00059;
    const uv=geo.attributes.uv;
    const k=positions.p.length/3;
    for(let n=0;n<3;n++){
      b.copy(a).addScaledVector(across,n===0?-w:n===1?w:(rng()-.5)*.0024);
      b.addScaledVector(normal,n===2?l*(.31+rng()*.48):-.00022);
      if(n===2)b.addScaledVector(tangent,l);
      positions.vertex(b.x,b.y,b.z,normal.x,normal.y,normal.z,uv.getX(j),uv.getY(j),.88+.18*rng(),geo.attributes.color.getY(j),.4);
    }
    positions.i.push(k,k+1,k+2);
  }
  if(disc){
    // The short, stiff feathers of the facial disc radiate from the
    // orbits. Lay them on the local tangent plane of the brow and cheeks.
    for(let i=0;i<9300;i++){
      const u=.272+rng()*.456,v=.107+rng()*.786;
      const [p,uv]=fn(u,v);
      const eyeX=p.x-Math.sign(p.x)*.03,eyeY=p.y-.0027;
      const radius=hypot(eyeX,eyeY);
      if(radius<.0161||abs(p.x)<.011&&p.y<.01)continue;
      const j=Math.round(u*cols)+Math.round(v*rows)*(cols+1);
      normal.fromBufferAttribute(nor,j).normalize();
      const slope=atan2(eyeY,eyeX)+.42*(rng()-.5);
      tangent.set(cos(slope),sin(slope),0).projectOnPlane(normal).normalize();
      across.crossVectors(normal,tangent).normalize();
      const length=.0017+.0045*rng()**2;
      const lift=.00041+.0011*rng();
      const width=.00013+.00028*rng();
      const tone=.868+.245*rng();
      const id=positions.p.length/3;
      for(let k=0;k<3;k++){
        const tip=k===2;
        b.copy(p).addScaledVector(normal,tip?lift:-.00014);
        b.addScaledVector(tangent,tip?length:0).addScaledVector(across,(k?1:-1)*width);
        positions.vertex(b.x,b.y,b.z,normal.x,normal.y,normal.z,uv.x,uv.y,tip?tone+.048:tone-.021,1,.4);
      }
      positions.i.push(id,id+1,id+2);
    }
  }
  geo.dispose();
  return positions.geometry();
}
function makeBody(ctx,bird,rig,params) {
  const head=new T.Group(),torso=new T.Group(),tail=new T.Group(),legs=new T.Group();
  bird.add(head,torso,legs);torso.add(tail);
  const coat=ctx.material(birdVertex,coatFragment,{...params,uHead:0});
  const face=ctx.material(birdVertex,coatFragment,{...params,uHead:1});
  rig.mats.push(coat,face);
  const hide=ctx.material(birdVertex,detailFragment,params);
  const bodyShape=(u,v)=>{
    const theta=(u-.5)*TAU;
    const f=sin(PI*clamp(v,.0001,.9999))**.643*(1.22-v*.41);
    // The neck stays broad beneath the independently turning facial disc.
    // Its centre line curves from the skull into the shoulder girdle.
    const neck=1-smoothstep(v,.136,.284);
    const collar=(.061+.035*v)*smoothstep(v,0,.134);
    const rx=lerp(.081*f,collar,neck),ry=lerp(.089*f,collar*1.04,neck);
    const center=lerp(-.008*sin(v*PI*1.6),.024-.096*v,neck);
    const x=rx*sin(theta),y=ry*cos(theta)+center,z=-.164+v*.35;
    return [new V3(x,y,z),new V2(u,v),1,.73+.27*smoothstep(v,.117,.4)];
  };
  rig.chest=ctx.add(birdSurface(bodyShape,84,74,10500,66,true),coat,torso);
  const disc=(u,v)=>{
    const a=(u-.5)*TAU,t=(v-.5)*PI;
    const ry=cos(t)**.81,sy=sin(t),fy=Math.sign(sy)*abs(sy)**.925;
    const x=.081*ry*sin(a)*(1.018+.036*fy)*(1.-(ctx.snow?0:.051)*smoothstep(-fy,.16,.79));
    const y=.077*fy-.0058*smoothstep(-fy,.47,.94);
    const front=cos(a);
    let z=front<0?-.084*front*ry:-.068*pow(front,.47)*pow(ry,.61);
    if(front>0){
      const q=x/.081;
      const eye=(abs(q)-(ctx.snow?.395:.345))**2+(fy-.042)**2;
      const rim=hypot(q,fy*.93);
      z+=(.0061*exp(-eye*16.)-.006*exp(-((rim-.787)**2)*45.)-.011*exp(-q*q*20-(fy+.24)**2*2.9))*front;
      z-=.0039*exp(-eye*96);
      const edge=hypot(q,fy*1.14+.12);
      z-=.004*exp(-((edge-.874)**2)*147)*smoothstep(-fy,-.06,.54);
      z-=.012*exp(-q*q*49-(fy+.50)**2*10);
    }
    // Rear half of the head has a darker crown and fine buff markings.
    const uCoat=.5+(u<.5?u:u-1)*.94;
    return [new V3(x,y,z),new V2(uCoat,.28+.44*v),1,1];
  };
  ctx.add(birdSurface(disc,128,77,7800,31,false,true),face,head);
  // The upper mandible emerges from a deep hood of down. The lower end
  // curls back towards the centre of the facial disc.
  const beak=new Batch(),c=ctx.snow?[.117,.112,.102]:[.726,.607,.42];
  const y=ctx.snow?-.018:-.042;
  const profile=ctx.snow?[[.009,-.065,.008],[0,-.078,.0073],[-.011,-.086,.0065],[-.021,-.089,.0049],[-.03,-.087,.0031],[-.036,-.081,.00017]]:
    [[.017,-.066,.0065],[.01,-.076,.0063],[.001,-.084,.0051],[-.005,-.087,.0042],[-.011,-.087,.0032],[-.018,-.083,.0017],[-.023,-.077,.00011]];
  const bill=new T.CatmullRomCurve3(profile.map(([h,z])=>new V3(0,y+h,z)));
  beak.tube(bill.getPoints(24),Array.from({length:25},(_,i)=>{
    const a=i*(profile.length-1)/24,j=Math.floor(a);
    return lerp(profile[j][2],profile[min(profile.length-1,j+1)][2],a-j);
  }),24,c,.008,10);
  ctx.add(beak.geometry(),hide,head);
  // The facial disc continues in short, fine vanes over the root of the
  // bill. These curve out from the face and break up the hard boundary.
  const wisps=new Batch(),fibers=sequence(351);
  for(let i=0;i<490;i++){
    const x=(fibers()-.5)*.019;
    const baseY=y+.004+fibers()*.009;
    const rootZ=-.073+abs(x)*.25;
    const lean=(fibers()-.5)*.0035-x*.13;
    const length=(.009+fibers()*.008)*(1.-.24*abs(x)/.0095);
    const shade=(ctx.snow?.66:1.16)+.39*fibers();
    const width=.00013+.00034*fibers();
    const depth=(ctx.snow?.087:.091)+.0017*fibers()-.005*abs(x)/.0095;
    const u=.082+.065*fibers();
    for(let j=0;j<=4;j++){
      const t=j*.25;
      for(let k=0;k<2;k++){
        const px=x+lean*t+(k-.5)*width*(1.-t);
        const py=baseY-t*length;
        const pz=lerp(rootZ,-depth,sin(t*1.72));
        const v=wisps.vertex(px,py,pz,x*27,-.19,-1,u,.33+.08*t,shade,.82+t*.18,.7);
        if(j&&k)wisps.quad(v-3,v-2,v,v-1);
      }
    }
  }
  ctx.add(wisps.geometry(),coat,head);
  const feet=[];
  const toeMat=ctx.material('#define PERCH_FOOT\n'+birdVertex,'#define PERCH_FOOT\n'+detailFragment,{...params,uCurl:0});
  rig.curl=toeMat.uniforms.uCurl;
  rig.mats.push(toeMat);
  for(const side of [-1,1]){
    const leg=new T.Group();legs.add(leg);feet.push(leg);
    ctx.add(buildFoot(ctx,side),toeMat,leg);
    const pants=(u,v)=>{
      const a=u*TAU,r=ctx.snow?.036*sin(v*PI)**.31*(.812+.384*v):.027*sin(v*PI)**.45*(.59+v*.7);
      return [new V3(r*sin(a),(ctx.snow?-.005:.018)+.133*v+.0023*sin(a*7),.005-r*cos(a)),new V2(.075+u*.12,.52*v+.2),1,.93];
    };
    ctx.add(birdSurface(pants,42,25,1210,side+11),coat,leg);
  }
  rig.head=head;rig.feet=feet;rig.body=torso;rig.tail=tail;rig.legs=legs;
  delete ctx.branchHeight;
}

const flightVertex=`
attribute vec3 color;
attribute vec3 folded;
attribute vec3 vane;
uniform float uOpen,uBeat,uStrength,uTuck,uRoll,uFan,uTail,uFlare;
uniform vec2 uFold;
uniform float uTime;
varying vec3 vP,vN,vC,vLocal; varying vec2 vUV;
mat2 spin(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
// Integrate a linear bend across the elbow and carpus, keeping the total
// span of each segment while distributing curvature across its joint.
float hinge(float d,float radius){
  float t=clamp(d+radius,0.,2.*radius);
  return max(d-radius,0.)+.25*t*t/radius;
}
void main(){
  vec3 p=position;
  float side=sign(p.x);
  float wind=sin(uTime*2.07+side*1.47+p.z*12.4)+.32*cos(uTime*5.9-p.x*3.4);
  float freeEnd=vane.x*vane.x*vane.x;
  if(uTail>.5){
    p.x*=uFan;
    p.y+=uRoll*p.x*.49+sin(uBeat-2.)*.003*uStrength+.0038*wind*freeEnd*uOpen;
    p.z+=.003*freeEnd*vane.y;
  }else{
    p.x=abs(p.x);
    float fold=(side<0.?uFold.x:uFold.y)*uOpen;
    float travel=clamp((p.x-.043)/.616,0.,1.);
    float hand=smoothstep(.395,.95,travel);
    float elbow=sin(travel*3.14159);
    float w=uStrength*(1.-uFlare)*(1.-.77*fold);
    float flap=uBeat-.045*side*uRoll;
    float base=.11+sin(flap)*w*.83-.109*uTuck+uRoll*side*.091;
    float bend=-.16-.61*cos(flap+.16)*w+.18*uTuck-.15*max(0.,sin(flap+.66))*w;
    float flex=-.073-.306*cos(flap-.24)*w+.076*hand+.043*wind;
    base+=.72*uFlare+.52*fold;
    bend+=.076*uFlare-.91*fold;
    // A primary bends increasingly from its shaft to its free tip. Adjacent
    // primaries separate under load as the owl flares to arrest a dive.
    float pressure=.26+.53*w+.47*uFlare+.23*abs(uRoll);
    float ripple=sin(uTime*11.+vane.y*2.2+p.x*6.)*.29+vane.y*.71;
    float tip=vane.z*freeEnd;
    p.y+=tip*pressure*(.014*ripple+.036*uFlare);
    p.z+=tip*(.0037*vane.y+.012*side*uRoll-.042*uFlare*(.4-p.z*5.4));
    p.x+=tip*.004*pressure*vane.y;
    float lift=.049*w*cos(flap-.06)*travel;
    p.z+=.019*w*sin(flap-.68)*elbow+lift;
    p.y+=.085*sin(uOpen*3.14159)*elbow;
    p.y-=w*cos(flap-.59)*p.z*(.44+.33*hand);
    p.z+=.018*uTuck*elbow;
    p.y+=.014*uTuck*elbow;
    vec2 q=vec2(p.x-.035,p.y-.018);
    float wingLen=max(0.,q.x);
    float ext=hinge(wingLen-.28,.064);
    float tips=hinge(wingLen-.418,.067);
    q.x-=ext;
    q=spin(base)*q+spin(base+bend)*vec2(ext-tips,0.)+spin(base+bend+flex)*vec2(tips,0.);
    float sweep=(.67*uTuck+.42*fold)*travel+.188*w*(1.+cos(flap))*travel-.063*uRoll*side*hand;
    p.x=q.x*cos(sweep)+.035;
    p.y=q.y+.018;
    p.z+=q.x*sin(sweep);
    // A small elastic deflection runs from shoulder to the outer
    // primaries as each downstroke unloads.
    p.y+=.015*w*hand*sin(flap*1.92-2.4*travel);
    p.x*=side;
    p=mix(folded,p,uOpen*(1.-.686*fold));
  }
  vec4 world=modelMatrix*vec4(p,1.);
  vLocal=position; vP=world.xyz;
  vN=mat3(modelMatrix)*normal;vUV=uv;vC=color;
  gl_Position=projectionMatrix*viewMatrix*world;
}
`;
const flightFragment=`
${birdLight}
uniform float uTail;
void main(){
  vec4 t=texture2D(uFeather,vUV);
  // Derivatives require the whole fragment quad, including the invisible
  // samples at a feather's edge. A discard first can produce NaNs on ANGLE.
  vec3 dx=dFdx(vP),dy=dFdy(vP);
  vec2 vane=vec2(dFdx(vUV.x),dFdy(vUV.x));
  if(t.a<.35)discard;
  vec3 area=cross(dx,dy);
  float sq=dot(area,area);
  vec3 norm=sq>1.e-26?area*inversesqrt(sq):normalize(vN);
  vec3 base=t.rgb*vC.r;
  float facing=dot(normalize(vN),norm);
  float underside=(1.-smoothstep(-.3,.34,facing))*uOpen*(1.-uTail);
  vec3 ivory=vec3(.864,.824,.737);
  base=mix(base,base*.48+ivory*.55,underside);
  vec3 V=normalize(uEye-vP);
  vec3 H=normalize(V+uLight);
  vec3 slope=dx*vane.y-dy*vane.x;
  vec3 shaft=slope*inversesqrt(max(dot(slope,slope),1.e-22));
  float sheen=pow(1.-pow(saturate(abs(dot(shaft,H))),2.),6.);
  float spec=pow(saturate(dot(norm,H)),12.);
  float ao=mix(vC.b,vC.g,uOpen);
  vec3 color=plumage(base,norm,.8,ao);
  color+=(.023+.058*spec+.051*sheen*sqrt(spec))*uKey*ao;
  color+=pow(max(0.,-dot(V,uLight)),3.)*uKey*base*.057;
  gl_FragColor=vec4(color,1.);
}
`;
function makePlumes(ctx,rig,params) {
  const rand=sequence(1128);
  const leading=t=>-.128+.041*sin(t*TAU*1.37)-.018*t;
  const chord=x=>{
    const a=clamp((x-.042)/.63,0.,1.);
    return .298-.023*sin(a*PI)-.181*smoothstep(a,.645,1.07);
  };
  const batch=new Batch(),closed=[],vanes=[];
  function plume(start,end,width,variant,layer,side,angle=0,tail=false) {
    const n=variant>4?7:13,m=6;
    const [x0,z0]=start,[x1,z1]=end;
    const len=hypot(x1-x0,z1-z0),dx=(z1-z0)/len,dz=-(x1-x0)/len;
    const k=variant;
    const value=.837+.225*rand();
    const flex=rand()*2-1;
    const cols=4,rr=Math.floor(k/cols);
    const tip=variant>4?.6:.755;
    for(let j=0;j<=n;j++){
      const t=j/n;
      for(let i=0;i<=m;i++){
        const fx=i/m*2-1;
        const offset=width*fx*(.54+.46*smoothstep(t,0,.48));
        let a=t;
        if(t>tip)a-=(t-tip)*(1.-sqrt(1.-min(.999,fx**2)))*.68;
        const x=lerp(x0,x1,a)+dx*offset+sin(PI*a)*angle;
        const z=lerp(z0,z1,a)+dz*offset;
        const span=sat((x-.032)/.627),front=leading(span);
        const h=sat((z-front)/chord(x));
        const scale=1-.48*span;
        let lift=.021+.025*scale*sin(PI*pow(h,.71))-.033*h-.012*span;
        lift+=layer*(1.-.32*span)+(.0028+width*.06)*(1.-fx*fx)+.0026*fx+.0023*sin(PI*a);
        lift+=.0016*sin(38*x+5*z);
        const y=tail?.004-.012*a-.01*fx*fx:.002+lift;
        // Closed primaries stack along the tail. The bent elbow forms a smooth
        // mantle that sits just above the sides of the torso.
        const s=sat(.685*span+.313*h);
        const cz=-.063+.328*s+.009*span*h+.037*(h-.44)**2;
        const kx=sin(PI*clamp(.084+s*1.075,0,1))**.55;
        const taper=1.-.44*smoothstep(s,.53,.89);
        const arch=lerp(.48,2.35,h)+.06*cos(span*5);
        const bulk=tail?0:(.074+.009*kx+layer*.39)*taper*(.69+.31*smoothstep(s,0,.167));
        const cx=side*(bulk*sin(arch)+.007*(1.-span)+.008*span+.002*(1.-fx*fx));
        const cy=bulk*cos(arch)+.009-.021*span+.0018*(1.-fx*fx)+.0015*fx;
        closed.push(cx*(ctx.snow?1.155:1),cy*(ctx.snow?1.105:1),cz);
        vanes.push(t,flex,variant<2?1:variant<4?.32:.087);
        const occlusion=.68+.29*smoothstep(a,.05,.83);
        const root=1.-.35*exp(-span*18.);
        const id=batch.vertex(side*x,y,z,0,1,0,
          (k%4+.016+.968*i/m)/4,(1-rr+.011+.978*t)/2,
          value,occlusion*root,.96-(1.-a)*.22);
        if(i&&j)batch.quad(id-m-2,id-m-1,id,id-1);
      }
    }
  }
  function finish(parent,isTail) {
    const geo=batch.geometry();
    geo.setAttribute('folded',new T.Float32BufferAttribute(closed,3));
    geo.setAttribute('vane',new T.Float32BufferAttribute(vanes,3));
    const material=ctx.material(flightVertex,flightFragment,{...params,uTail:+isTail});
    rig.mats.push(material);
    const mesh=ctx.add(geo,material,parent);
    mesh.frustumCulled=false;
  }
  for(let i=0;i<12;i++){
    const a=(i-5.5)/5.5;
    plume([a*.023,.092],[a*.088,.286-.029*a*a],.0195,4,.0,1,0,true);
  }
  finish(rig.tail,true);
  batch.p=[];batch.i=[];batch.c=[];batch.uv=[];batch.n=[];closed.length=vanes.length=0;
  for(const side of [-1,1]){
    // Broad, nearly level secondary fan.
    for(let i=0;i<14;i++){
      const f=i/13,x=.056+.359*f;
      const z=.168+.021*sin(f*PI*.79)+.006*cos(f*TAU);
      plume([.037+.286*f,leading(f*.5)+.028],[x,z+rand()*.009],.0267,2+(i%2),.0028-f*.004,side,-.006);
    }
    // Ten long primaries on each hand with the outer vane swept back.
    const tips=[[.441,.187],[.48,.177],[.524,.16],[.565,.146],[.605,.119],[.635,.087],[.66,.056],[.681,.015],[.673,-.023],[.642,-.058]];
    tips.forEach(([x,z],i)=>{
      const f=i/9;
      plume([.287+.121*f,-.084-.057*f],[x,z],.032-.0079*f,i<4?1:0,.0033-.004*f,side,.009);
    });
    // The wrist's leading edge is filled by the alula and rows of coverts.
    for(let j=0;j<4;j++){
      const count=[23,27,29,31][j];
      for(let i=0;i<count;i++) {
        const f=(i+.25*rand())/(count-1);
        const x0=.038+(.455+.018*j)*f, x1=.063+(.492+.016*j)*f;
        const span=sat((x0-.032)/.627);
        const z0=leading(span)-.009-j*.001;
        const z1=lerp(.092,-.072,f**2)-j*(.041-.018*f)+.012*(rand()-.5);
        const w=.0257-.0016*j;
        plume([x0,z0],[x1,z1],w,5+Math.floor(rand()*3),.0094+j*.005,side,-.005);
      }
    }
    // Rounded front edge and innermost wrist feathers.
    for(let j=0;j<35;j++){
      const f=j/34,x=.04+.545*f,z=leading(f*.87)-.009;
      plume([x,z],[x+.023+.014*f,z+.073],.021,6+j%2,.027,side);
    }
    for(let j=0;j<4;j++)plume([.317+.008*j,-.134],[.45+.025*j,-.116+.018*j],.021,5+j%2,.031,side,.01);
  }
  finish(rig.body,false);
}
function makeOwl(ctx){
  const bird=new T.Group(),rig={mats:[]};
  ctx.group.add(bird);
  ctx.actor=bird;
  const params={
    uFace:texture('owl/face'+ctx.region,false,8),
    uCoat:texture('owl/coat'+ctx.region,true,8),
    uFeather:texture('owl/plumes'+ctx.region,false,8),
    uBlink:0,uOpen:0,uBeat:0,uStrength:0,uTuck:0,uRoll:0,uFan:1,uFlare:0,uFold:new V2()
  };
  makeBody(ctx,bird,rig,params);
  makePlumes(ctx,rig,params);
  bird.traverse(node=>{if(node.isMesh)ctx.moving.push(node);});
  const size=ctx.snow?1.19:1.;
  bird.scale.setScalar(size);
  if(ctx.snow)rig.head.scale.set(1.056,.96,1.038);
  const pivot=new V3();
  function pose({open=0,phase=0,strength=0,tuck=0,roll=0,pitch=0,face=0,tilt=0,dip=0,blink=0,
                 fan=1,grip=0,flare=0,clasp=0,large=false,foldLeft=0,foldRight=0}={}) {
    params.uFold.set(foldLeft,foldRight);
    for(const m of rig.mats){
      const u=m.uniforms;
      u.uOpen.value=open;u.uBeat.value=phase;u.uStrength.value=strength;
      u.uTuck.value=tuck;u.uRoll.value=roll;u.uBlink.value=blink;u.uFan.value=fan;u.uFlare.value=flare;
    }
    const wing=1-open;
    const breath=sin(ctx.time*3.71);
    const slope=(ctx.snow?.954:1.021)*wing+.035+pitch*.12-.059*strength*cos(phase);
    rig.body.rotation.set(slope,0,0);
    rig.body.scale.set(1+.012*breath*wing,1+.015*breath*wing,1);
    // Breast feathers lie flatter in the airstream. Keep the shoulders
    // full and let the legs draw into the down above the undertail.
    const winter=ctx.snow?.151-.079*open:0;
    rig.chest.scale.set(1+winter-.054*open,1+winter-.204*open,1+.039*open);
    rig.chest.position.y=.0067*open;
    pivot.set(0,.017+.008*wing,-.148-.002*open).applyAxisAngle(X,slope);
    pivot.y-=.0005*wing;
    // The head rises as it passes over the shoulder. The facial ruff
    // needs to clear the lifted mantle when the owl looks behind it.
    const swivel=smoothstep(abs(face),.88,1.67)*wing;
    const reach=.008*wing+.013*swivel;
    pivot.x-=sin(face)*reach;pivot.z-=cos(face)*reach;
    pivot.y+=.008*swivel;
    rig.head.position.copy(pivot);rig.head.position.y+=.0016*breath*wing;
    rig.head.rotation.set(tilt-pitch*.49,face,dip+roll*.52,'YXZ');
    const trim=clamp(-pitch*.61,-.152,.326);
    rig.tail.rotation.set(.029+.055*open+.089*grip+trim-.021*strength*sin(phase-.69),roll*.25,roll*.29);
    rig.tail.position.y=-.016+.019*open;rig.tail.position.z=.013;
    const lowered=max(grip,wing);
    rig.curl.value=max(clasp*(large?.38:.67),smoothstep(open,.51,.92)*(1.-smoothstep(grip,.37,.92)));
    rig.legs.position.set(0,-.176*wing+open*lerp(-.043,-.16,grip),.123*open-.211*grip);
    rig.legs.scale.set(lerp(.794,1,lowered),lerp(.83,1,lowered),lerp(.78,1,lowered));
    rig.legs.rotation.set(-1.31*(1-lowered)+grip*.44,perchYaw*wing,0,'YXZ');
    for(let i=0;i<2;i++){
      rig.feet[i].position.x=(i?1:-1)*lerp(.036+grip*.017,large?.048:.026,clasp);
      rig.feet[i].rotation.y=(i?1:-1)*(-.093-grip*.21);
    }
    ctx.shared.uBird.value.copy(bird.position);
    ctx.shared.uForward.value.set(0,0,-1).applyQuaternion(bird.quaternion);
  }
  ctx.talons=rig.legs;
  return {bird,rig,pose,size};
}


// Two shared meshes, deformed per individual. The rear-leg push leads the
// running cycle. Hares have a suspension phase between footfalls.
const quarryVS=`
attribute vec4 place;
attribute vec4 action;
attribute float variety;
attribute float lift;
attribute vec2 incline;
uniform float uHare,uSnow;
uniform vec3 uBird;
varying vec3 vP,vN,vC,vModel;varying vec2 vUV;
// Shortest rotation from world up into the terrain's tangent frame.
vec3 alignGrade(vec3 p,vec3 n){
  vec3 axis=vec3(n.z,0.,-n.x);
  vec3 bend=cross(axis,p);
  return p+bend+cross(axis,bend)/(1.+n.y);
}
void main(){
  float t=action.x,run=action.y,scale=action.z;
  vec3 p=position;
  vec3 n=normal;
  vModel=position;
  float rear=smoothstep(-.035,.087,p.z);
  float feet=1.-smoothstep(.012,.077,p.y);
  float stride=sin(t+step(0.,p.x)*.39+rear*3.14);
  if(uHare>.5){
    // Rotate the pinnae at their bases. They lie back as a hare runs
    // and flatten under the first gust of the owl's downstroke.
    float ears=smoothstep(.224,.266,p.y);
    float close=1.-smoothstep(.214,.693,length(place.xyz-uBird));
    float angle=ears*(.077*sin(t*.23)+mix(.38*run,1.035,max(lift,close)));
    float si=sin(angle),co=cos(angle);
    p.yz=mat2(co,si,-si,co)*(p.yz-vec2(.221,-.112))+vec2(.221,-.112);
    p.x+=sign(p.x)*ears*.011*sin(t*.43);
    p.y+=pow(max(0.,sin(t-.29)),1.56)*run*.107;
  }else{
    // A field mouse has a pointed face and a long mobile tail. Voles
    // have rounder cheeks. A lemming's small ears sit down in its coat.
    float lemming=uSnow*(1.-variety);
    float stout=.59*variety+lemming;
    float head=1.-smoothstep(-.133,-.034,p.z);
    float tail=smoothstep(.139,.216,p.z);
    float muzzle=max(0.,-.093-p.z);
    float width=1.+stout*(.121+.19*head);
    p.x*=width;
    p.y+=stout*(.014*head*smoothstep(.028,.067,p.y)
                 -.016*(1.-smoothstep(.0,.055,abs(p.y-.049)))*(1.-head)*(1.-tail));
    p.y-=max(0.,p.y-.151)*stout*.59*(1.-smoothstep(-.054,.015,p.z));
    p.z+=muzzle*stout*.36;
    n.x/=width;
    n.z/=1.-.36*stout*head;
    // Rescale from the rump, including lateral bends and droop. Keeping
    // this monotone avoids doubling a shortened tail back on itself.
    float lengthScale=1.-(.69-.22*uSnow)*variety-.929*lemming;
    float tip=smoothstep(.157,.418,position.z);
    float along=max(0.,p.z-.155);
    float shortened=1.-lengthScale;
    p.z-=shortened*(along-.029*(1.-exp(-along/.029)));
    p.z*=1.-.127*stout;
    float arc=.051*(1.-smoothstep(0.,.092,abs(position.z-.294)))-.05*smoothstep(.356,.45,position.z);
    vec2 axis=vec2(arc,max(.0,.073-.166*position.z));
    vec2 stub=vec2(0.,.051-.101*along)+(position.xy-axis)*.86;
    p.xy=mix(p.xy,stub,tail*shortened);
    p.x+=.039*tip*lengthScale*sin(t*.62-position.z*9.);
    p.y-=tip*lift*.168*lengthScale;
    feet*=1.-smoothstep(.145,.189,position.z);
  }
  p.z+=feet*stride*run*.057;
  p.y+=feet*max(0.,cos(t+rear*3.12))*.029*run;
  p.y+=sin(t*.43)*.007*(1.-rear);
  p.y+=sin(t)*run*.119*p.z;
  p.y-=lift*feet*.025;
  p.z+=lift*feet*(rear-.3)*.047;
  p.y+=lift*p.z*.21;
  float c=cos(place.w),s=sin(place.w);
  mat2 turn=mat2(c,s,-s,c);
  p.xz=turn*p.xz;
  vN=n;vN.xz=turn*n.xz;
  vec3 groundN=normalize(vec3(-incline.x,1.,-incline.y));
  p=alignGrade(p,groundN);
  vN=alignGrade(vN,groundN);
  vP=place.xyz+p*scale;vC=vec3(action.w,variety,feet);vUV=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}
`;
const quarryFS=`
${lightingGLSL}
${baseVaryings}
uniform float uHare;
uniform sampler2D uFur,uMouseN;
varying vec3 vModel;
void main(){
  vec3 n=normalize(vN);
  vec3 albedo;
  float gloss;
  if(uHare>.5){
    // Alternate the comb direction across the back, haunches and ears.
    float ear=smoothstep(.20,.36,vModel.y);
    vec2 uv=vec2(vModel.z*3.1+vModel.x*.91,vModel.y*3.9+vModel.x*2.17);
    uv+=.021*sin(vModel.yx*83.+vModel.zy*39.);
    vec3 fibers=texture2D(uFur,uv).rgb-.5;
    fibers=mix(fibers,texture2D(uFur,vModel.yx*6.+vModel.z*2.2).rgb-.5,ear*.76+.13);
    float dark=smoothstep(.63,.951,vUV.y);
    vec3 winter=vec3(.814,.792,.722),sable=vec3(.47,.338,.211);
    vec3 base=mix(sable,winter,uSnow);
    base=mix(base,vec3(.93,.87,.774),smoothstep(.18,.8,vUV.x));
    base=mix(base,vec3(.39,.268,.201),smoothstep(.04,.63,-vUV.y));
    base*=1.-.62*smoothstep(.05,.43,vUV.y);
    base*=1.+dot(fibers,vec3(.92,.45,.25))*(1.-.57*uSnow);
    base*=.81+.17*smoothstep(.026,.172,vModel.y);
    albedo=mix(base,vec3(.023,.014,.012),dark);
    gloss=dark;
  }else{
    vec3 f=texture2D(uFur,vUV).rgb;
    vec3 micro=texture2D(uMouseN,vUV).rgb*2.-1.;
    n=tangentNormal(n,vP,vUV,micro*vec3(.68,.68,1.));
    float eye=1.-smoothstep(.03,.087,f.r);
    float vole=vC.y,lemming=uSnow*(1.-vole);
    float hairs=clamp(dot(f,vec3(.59,.31,.1))-.18,-.134,.16);
    float height=vModel.y-.067*hairs;
    vec3 brown=vec3(1.64,1.42,1.21);
    vec3 russet=mix(vec3(1.46,1.39,1.31),vec3(2.08,1.27,.91),uSnow*smoothstep(.065,.141,height));
    albedo=f*mix(brown,russet,vole);
    if(lemming>.5){
      // Broken charcoal cap and saddle against the ochre flanks of
      // a Norway lemming. Let the underlying fur break up the borders.
      float z=vModel.z+hairs*.096;
      float cap=(1.-smoothstep(-.077,-.039,z))*smoothstep(.048,.087,height);
      float mantle=smoothstep(.03,.088,z)*smoothstep(.094,.147,height);
      float back=smoothstep(.044,.065,.071-abs(vModel.x)+hairs*.078)*smoothstep(.117,.158,height);
      float mask=max(cap,max(mantle,back));
      vec3 fur=vec3(.64,.38,.116)+hairs*1.46;
      fur=mix(fur,vec3(.079,.064,.055)+hairs*.65,mask);
      float ear=smoothstep(.158,.171,height)*(1.-smoothstep(-.085,-.044,z));
      fur=mix(fur,vec3(.29,.199,.112)+hairs,ear);
      albedo=mix(max(vec3(.012),fur),albedo,max(eye,smoothstep(.128,.176,z)));
    }
    float belly=(1.-smoothstep(.035,.085,height))*(1.-smoothstep(.128,.19,vModel.z));
    vec3 cream=vec3(.71,.648,.535)+hairs*1.14;
    albedo=mix(albedo,cream,belly*(.54+.38*lemming+.16*vole));
    float nose=(1.-smoothstep(-.2,-.193,vModel.z))*smoothstep(.043,.059,vModel.y);
    albedo=mix(albedo,mix(vec3(.536,.334,.276),vec3(.125,.083,.075),lemming),nose);
    gloss=eye*smoothstep(.06,.094,vModel.y)+.12*nose;
  }
  vec3 view=normalize(uEye-vP);
  float key=1.-smoothstep(1.,16.,length(uEye-vP));
  vec3 light=sunColor(n,shadowAt(vP+vec3(0.,.056,0.))*movingShadow(vP+n*.003));
  vec3 coat=albedo*vC.x*(light+.106+key*(.266-.172*uHare))*(.83+.17*smoothstep(.013,.086,vModel.y));
  float rim=1.-abs(dot(view,n));
  coat+=pow(max(0.,rim),2.7)*uKey*(.25+.157*key);
  coat+=gloss*(vec3(.82,.88,1.)*pow(max(0.,dot(n,normalize(view+uLight))),63.)+.23*rim);
  coat+=vec3(1.,.762,.32)*uFocus*(.33+.55*rim);
  gl_FragColor=vec4(foggy(coat,vP),1.);
}
`;

// One small terrain-conforming patch per bound. A ring buffer keeps the cost
// independent of how long the player circles a clearing. These marks use the
// travelled path, not the random stream used to steer individual animals.
function makeSnowTracks(ctx){
  const vertex=`
    attribute vec4 stamp;
    attribute vec4 corners;
    attribute vec4 basis;
    uniform vec3 uEye;
    uniform float uAge;
    varying vec2 local,light;
    varying float alpha,kind;
    void main(){
      vec2 q=uv*2.-1.;
      local=q;kind=stamp.w;
      float y=mix(mix(corners.x,corners.y,uv.x),mix(corners.z,corners.w,uv.x),uv.y);
      vec2 pos=stamp.xy+q.x*basis.xy+q.y*basis.zw;
      float d=length(uEye.xz-pos);
      float range=kind>1.5?31.:20.;
      alpha=(1.-smoothstep(range*.5,range,d))*(1.-smoothstep(13.,21.,uAge-stamp.z));
      alpha*=step(stamp.z,uAge);
      light=vec2(dot(normalize(basis.xy),vec2(.32,-.94)),dot(normalize(basis.zw),vec2(.32,-.94)));
      gl_Position=projectionMatrix*viewMatrix*vec4(pos.x,y+.002,pos.y,1.);
      if(alpha<.002)gl_Position=vec4(0.,0.,-2.,1.);
    }`;
  const fragment=`
    uniform sampler2D uNoise;
    uniform vec3 uAmbient,uKey;
    varying vec2 local,light;
    varying float alpha,kind;
    float printAt(vec2 q,vec2 width){
      vec2 v=q/width;
      return length(v)+.045*sin(v.x*9.+v.y*3.);
    }
    float pad(vec2 p){
      if(kind>2.5){
        // Two talons slide forward in the direction of the strike.
        float x=abs(p.x)-.32;
        float heel=printAt(vec2(x,p.y+.13),vec2(.26,.58));
        float tips=printAt(vec2(abs(x)-.105,p.y-.32),vec2(.079,.45));
        return min(heel,tips);
      }
      // The larger hind feet land ahead of the forefeet in a hare's bound.
      float hare=step(1.5,kind);
      vec2 q=vec2(abs(p.x+.056*p.y)-.437,p.y-.383);
      float rear=printAt(vec2(q.x+.073*q.y,q.y),vec2(.254,.31+.091*hare));
      vec2 front=vec2(abs(p.x)-.224,p.y+.414+.139*sign(p.x)*hare);
      return min(rear,printAt(front,vec2(.18,.216)));
    }
    void main(){
      vec2 p=local;
      float fleck=texture2D(uNoise,p*.043).g;
      float r=pad(p)+.21*(fleck-.5);
      float aa=min(.32,.5*fwidth(r));
      float pressed=1.-smoothstep(.52-aa,.97+aa,r);
      float bank=exp(-abs(r-.966)*5.);
      float slope=clamp((pad(p+.04*light)-pad(p-.04*light))*2.72,-1.,1.);
      vec3 pale=uAmbient+uKey*.49;
      vec3 col=mix(pale*(1.03+slope*.49),pale*vec3(.25,.32,.45),pressed);
      gl_FragColor=vec4(col,alpha*clamp((.67*pressed+.56*bank)*(.69+fleck*.55),0.,.88));
    }`;
  const material=ctx.material(vertex,fragment,{uAge:0},{
    transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.4,polygonOffsetUnits:-2,
    side:T.FrontSide
  });
  const slots=2048,stride=12;
  const mesh=addInstances(new T.PlaneGeometry(1,1),material,new Float32Array(slots*stride),stride,
    [['stamp',4],['corners',4],['basis',4]],0);
  mesh.renderOrder=2;
  ctx.group.add(mesh);ctx.noMirror.push(mesh);
  const data=mesh.geometry.attributes.stamp.data;
  data.setUsage(T.DynamicDrawUsage);
  const a=data.array,ground={};
  const height=(x,z)=>ctx.surface(x,z,ground).y;
  let next=0,dirty=false;
  function place(x,z,yaw,kind,r){
    const halfWidth=(kind>2?.176:kind===2?.122:.059)*r;
    const halfLength=(kind>2?.231:kind===2?.166:.087)*r;
    const u=cos(yaw)*halfWidth,v=sin(yaw)*halfWidth;
    const s=sin(yaw)*halfLength,t=-cos(yaw)*halfLength;
    const i=next*stride;
    a[i]=x;a[i+1]=z;a[i+2]=gameTime;a[i+3]=kind;
    a[i+4]=height(x-u-s,z-v-t);a[i+5]=height(x+u-s,z+v-t);
    a[i+6]=height(x-u+s,z-v+t);a[i+7]=height(x+u+s,z+v+t);
    a[i+8]=u;a[i+9]=v;a[i+10]=s;a[i+11]=t;
    next=(next+1)%slots;
    mesh.geometry.instanceCount=min(slots,mesh.geometry.instanceCount+1);
    dirty=true;
  }
  function step(animal,travel,dist){
    animal.untilPrint-=travel;
    if(animal.untilPrint>0||dist>36)return;
    const {kind,scale,p,yaw,speed}=animal;
    const stride=(kind===2?.36+.103*speed:.165+.074*speed)*scale;
    animal.untilPrint=stride*(1.+.047*sin(animal.stride));
    const rear=kind===2?.081:.037;
    place(p.x-sin(yaw)*rear,p.z+cos(yaw)*rear,yaw,kind,scale);
  }
  function strike(player){
    const {p,yaw}=player;
    if(ctx.surface(p.x,p.z,ground).water>.2)place(p.x,p.z,yaw,3,1.);
  }
  function reset(){mesh.geometry.instanceCount=next=0;}
  ctx.updates.push(()=>{
    material.uniforms.uAge.value=ctx.replayTime??gameTime;
    mesh.visible=phase==='flight'||ctx.replayTime!=null;
    if(dirty){data.needsUpdate=true;dirty=false;}
  });
  function capture(){return a.slice(0,mesh.geometry.instanceCount*stride);}
  function restore(prints){a.set(prints);mesh.geometry.instanceCount=prints.length/stride;dirty=true;}
  return {step,strike,reset,capture,restore};
}

const herdSize=44;
// Match the suspension phase in quarryVS so the talons meet the back
// of an airborne hare as well as they meet one standing on the ground.
function backHeight(a){
  if(a.kind!==2)return a.scale*.149;
  const leap=.107*min(1,a.speed*.82)*pow(max(0,sin(a.stride-.29)),1.56);
  return (.213+leap)*a.scale;
}
function makeWildlife(ctx){
  const pool=[];
  const {land,snow}=ctx;
  const tracks=snow?makeSnowTracks(ctx):null;
  const sample={},surface={fit:true};
  const names=snow?['Lemming','Bank vole','Mountain hare']:['Field mouse','Meadow vole','Cottontail'];
  const points=[100,140,210];
  for(let i=0;i<herdSize;i++)pool.push({id:i,p:new V3(),screen:new V3(),speed:0,yaw:0,sneak:false,hidden:0});
  const models=[];
  for(let k=0;k<2;k++){
    const hare=!!k;
    const mat=ctx.material(quarryVS,quarryFS,{uHare:k,
      uFur:texture(hare?'world/pelt':'world/mouseFur',hare,4),uMouseN:texture('world/mouseN',false,4)});
    const mesh=addInstances(readModel('world/'+(hare?'hare':'mouse')),mat,new Float32Array(herdSize*12),12,[['place',4],['action',4],['variety',1],['lift',1],['incline',2]]);
    ctx.group.add(mesh);ctx.noMirror.push(mesh);ctx.moving.push(mesh);models.push(mesh);
  }
  function clear(x,z){
    if(abs(x)>191||abs(z)>191||land.waterDist(x,z)<2.1)return false;
    if(ctx.inVillage(x,z,3.1))return false;
    if(ctx.trunks&&ctx.trunks(x,z,1.12))return false;
    return true;
  }
  function spawn(a,player,first=false,forward=false){
    const start=[[.35,55],[-8,33],[10,6],[-23,12],[12,-20],[1,-41],[-38,-22],[45,37]];
    let x,z;
    if(first && a.id<start.length)[x,z]=start[a.id];
    let tries=0;
    // Keep the launch corridor clear of random spawns. Otherwise a second
    // animal directly under the branch can steal the first dive prompt.
    const belowPerch=()=>first&&a.id>=start.length&&z>43&&z<94&&abs(x)<(94-z)*.53+4;
    while((x===undefined||belowPerch()||!clear(x,z)||pool.some(other=>other!==a&&other.alive&&(other.p.x-x)**2+(other.p.z-z)**2<8**2))&&tries<45){
      const distance=forward?36+random()*25:20+91*random();
      const heading=player.yaw+(forward?(random()-.5)*(.58+.05*tries):(random()*2-1)*PI);
      x=player.p.x+sin(heading)*distance;z=player.p.z-cos(heading)*distance;
      tries++;
    }
    if(!clear(x,z)){a.alive=false;a.hidden=1.6;return;}
    const v=random();
    const kind=first&&a.id<3?a.id:v<.49?0:v<.81?1:2;
    a.kind=kind;a.name=names[kind];a.value=points[kind];a.alive=true;a.hidden=0;
    a.scale=[.547,.611,snow?.843:.714][kind]*(.93+random()*.16);a.tint=.87+.28*random();
    a.yaw=random()*TAU;a.turn=a.yaw;
    a.p.set(x,ctx.footing(x,z,sample).y+.006,z);
    a.speed=0;a.stride=TAU*random();a.run=0;a.pause=.3+2.6*random();
    a.nextSound=gameTime+random()*2.5;
    a.brave=first&&a.id===0;
    a.flee=0;a.line=0;a.untilPrint=.083;
  }
  let refresh=0;
  function reset(player){
    refresh=2.35;
    tracks?.reset();
    for(const a of pool)a.alive=false;
    for(const a of pool)spawn(a,player,true);
  }
  function move(dt,player,difficulty){
    refresh-=dt;
    let front=0,far=null,farDist=-1;
    const look=player.yaw,focus=ctx.focus;
    for(const a of pool){
      if(!a.alive){a.hidden-=dt;if(a.hidden<=0)spawn(a,player);continue;}
      const x=a.p.x,z=a.p.z,dx=x-player.p.x,dz=z-player.p.z;
      const dist=hypot(dx,dz),side=dx*cos(look)+dz*sin(look),ahead=dx*sin(look)-dz*cos(look);
      if(ahead>9&&ahead<58&&abs(side)<.56*ahead)front++;
      const v=dist-ahead*.49;
      if(v>farDist&&a!==player.dive?.target){far=a;farDist=v;}
      if(dist>145&&a!==player.dive?.target){spawn(a,player,false,front===0);continue;}
      if(dist>90)continue;
      if(gameTime>14)a.brave=false;
      const danger=(10.8+13*difficulty+a.kind*1.6+max(0,player.speed-10)*1.6)*(1.-focus*.4);
      const alert=!a.brave&&dist<danger;
      if(alert)a.flee=1.1;
      a.flee-=dt;
      const fleeing=a.flee>0;
      a.pause-=dt;
      if(a.pause<=0||alert&&a.run<.36){
        if(fleeing){
          a.turn=atan2(dx,-dz)+(random()>.5?1:-1)*(.27+random()*1.18);
          a.pause=.33+random()*(.8-.48*difficulty);a.run=1;
        }else{
          a.turn+=random()*3.9-1.95;
          a.run=(a.run>.28||random()<.19)?0:.32+random()*.29;
          a.pause=a.run>0?.36+random()*1.12:1.05+random()*2.35;
        }
      }
      a.yaw+=angleDiff(a.yaw,a.turn)*(1.-exp(-dt*(fleeing?14:5)));
      let speed=(1.73+a.kind*.58+2.15*difficulty)*a.run;
      if(!fleeing)speed*=.55;
      if(a.brave)speed*=.31;
      a.speed=damp(a.speed,speed,9,dt);
      if(a.speed>.022){
        const tx=x+sin(a.yaw)*a.speed*dt,tz=z-cos(a.yaw)*a.speed*dt;
        if(land.waterDist(tx,tz)>.39&&max(abs(tx),abs(tz))<196&&
          !ctx.inVillage(tx,tz,2.2)&&!ctx.trunks(tx,tz,.75)){
          a.p.x=tx;a.p.z=tz;a.p.y=ctx.footing(tx,tz,sample).y+.006;
          tracks?.step(a,a.speed*dt,dist);
        }else{a.turn+=PI;a.yaw=a.turn;a.pause=.55;}
      }
      a.stride+=dt*(1.+min(1,a.speed*2)*(a.kind===2?12:19)+a.speed*(a.kind===2?2.24:4.2));
      if(dist<33+focus*42&&a.nextSound<gameTime){
        if(ahead>0||focus>.38)audio?.rustle(a,sat(1.-dist/66),clamp(side/18,-1,1));
        a.nextSound=gameTime+2.5+3*random();
      }
    }
    if(far&&front<2&&refresh<0){
      spawn(far,player,false,true);refresh=.82;
    }
  }
  const sight=new T.Frustum(),vp=new T.Matrix4(),bounds=new T.Sphere(new V3(),.86),hook=new V3();
  function draw(player,animals=pool){
    sight.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    const contact=player.carry&&player.recover>.88;
    const follow=contact?player.carry:player.dive?.target||player.target;
    if(follow){
      ctx.shared.uQuarry.value.copy(follow.p);
      ctx.shared.uTrack.value.set(sin(follow.yaw),cos(follow.yaw),contact?0:follow.scale*(follow.kind===2?1.5:1));
    }else{
      ctx.shared.uTrack.value.z=0;
      if(player.recover<=.88)ctx.shared.uQuarry.value.set(1e4,0,0);
    }
    const counts=[0,0];
    for(const a of animals){
      // The AI stops at contact. During the first recovery beat the
      // animal is drawn from the live ankle transform, with exactly the
      // same pose when a replay is scrubbed directly to this frame.
      const held=a===player.carry&&(phase==='flight'||ctx.replayTime!=null);
      if(!held&&(!a.alive||a.p.distanceToSquared(player.p)>64**2))continue;
      let position=a.p,yaw=a.yaw,lift=0,scale=a.scale;
      if(held){
        const age=1.32-player.recover;
        lift=smoothstep(age,0,.085);
        // The recoverable pose lasts through the replay. In normal play
        // the bird tucks the catch away as it reacquires another target.
        const tucked=smoothstep(age,1.05,1.308);
        scale*=1.-tucked;
        if(scale<.01)continue;
        ctx.talons.getWorldPosition(hook);
        const back=a.kind===2?.213:.149;
        hook.y-=lerp(backHeight(a),back*scale,lift);
        hook.y=max(a.p.y,hook.y);
        hook.lerp(a.p,1-smoothstep(age,0,.024));
        position=hook;
        // Align the catch across the feet as the owl draws them back.
        const turn=angleDiff(a.yaw,player.yaw);
        yaw+=angleDiff(a.yaw,player.yaw+(turn>0?-1:1)*PI*.5)*smoothstep(age,.016,.249);
      }
      bounds.center.copy(position);
      if(!sight.intersectsSphere(bounds)&&position.distanceToSquared(player.p)>6**2)continue;
      const k=+(a.kind===2),attr=models[k].geometry.attributes.place.data;
      const j=12*counts[k]++;
      const row=attr.array;
      row[j]=position.x;row[j+1]=position.y;row[j+2]=position.z;row[j+3]=yaw;
      row[j+4]=a.stride;row[j+5]=min(1,a.speed*.82)*(1-lift);row[j+6]=scale;
      row[j+7]=a.tint;row[j+8]=+(a.kind===1);row[j+9]=lift;
      ctx.footing(a.p.x,a.p.z,surface);
      const weight=(1.-lift)/max(1,hypot(surface.dx,surface.dz)*1.38);
      row[j+10]=surface.dx*weight;row[j+11]=surface.dz*weight;
    }
    for(let i=0;i<2;i++){
      const g=models[i].geometry;g.instanceCount=counts[i];g.attributes.place.data.needsUpdate=true;
    }
  }
  return {pool,move,draw,reset,spawn,tracks};
}


function showHuntInfo() {
  $('where').textContent=place.country;
  $('land').textContent=place.name;
  $('species').textContent=place.owl;
  $('sunLabel').textContent=phase==='dusk'?'Waiting for nightfall':'The hunt begins';
  $('skip').innerHTML=phase==='dusk'?'<kbd>Space</kbd> Skip to night':'<kbd>Space</kbd> Take flight';
  $('track').hidden=phase!=='dusk';
  $('perch').classList.toggle('awake',phase==='perch');
}
function makeInstruments(ctx,wildlife) {
  const marks=$('marks'),guide=$('alert'),award=$('award'),hint=$('hints');
  const stageNames=['Moonrise','Midnight','Last watch'];
  const meter=$('track').firstElementChild;
  marks.replaceChildren();
  const nodes=Array.from({length:5},()=>{
    const el=document.createElement('div');
    el.className='quarry';el.hidden=true;
    el.innerHTML='<div class="pulse"></div><i></i><b></b><span></span>';
    marks.append(el);
    return el;
  });
  const compass=document.createElement('div');
  compass.id='bearing';
  compass.innerHTML='<div><svg class="icon"><use href="#i-feather"/></svg><span></span></div>';
  marks.append(compass);
  const dot=new V3(),candidates=[];
  let timeout=0,fade=0,previousKey='',lastNum=-1,oldScore=-1;
  function label(el,value){
    if(el.textContent!==value)el.textContent=value;
  }
  function reset(){
    timeout=fade=0;guide.textContent='';award.textContent='';previousKey='';lastNum=oldScore=-1;
    award.getAnimations().forEach(a=>a.cancel());
    document.body.classList.remove('scenic');
    $('countdown').classList.remove('urgent');
    $('streak').hidden=true;
    $('stageHint').textContent='';
    for(const n of nodes)n.hidden=true;
  }
  function message(str,t=1.7) {timeout=gameTime+t;guide.textContent=str;}
  function caught(a,points,streak){
    timeout=0;
    fade=gameTime+1.78;
    award.innerHTML='<strong>+'+word(points)+'</strong><span>'+a.name+(streak>1?' &nbsp; · &nbsp; '+streak+' in a row':'')+'</span>';
    award.getAnimations().forEach(a=>a.cancel());
    if(!reduced())award.animate([{opacity:0,transform:'translate(-50%,18px)'},{opacity:1,transform:'translate(-50%,0px)',offset:.25},{opacity:1,transform:'translate(-50%,-5px)',offset:.76},{opacity:0,transform:'translate(-50%,-19px)'}],{duration:1690});
  }
  function tips(key,html){
    if(previousKey===key)return;
    previousKey=key;hint.innerHTML=html;
  }
  function draw(p){
    if(phase!=='flight'){
      meter.style.transform='scaleX('+sat(gameTime/15.5)+')';
      return;
    }
    const remaining=max(0,HUNT_SECONDS-gameTime);
    document.body.classList.toggle('mousePilot',mouseSteer&&settings.steering==='both');
    if(oldScore!==score){
      $('score').textContent=word(score);oldScore=score;
      $('stageHint').textContent=p.caught+' caught';
    }
    const time=Math.ceil(remaining);
    if(time!==lastNum){
      $('time').textContent=clockText(remaining);
      $('countdown').classList.toggle('urgent',remaining<=15);
      $('wave').textContent=stageNames[p.stage];
      if(time<=10&&time>0)audio?.effect('tick');
      lastNum=time;
    }
    const streak=$('streak');
    streak.hidden=p.combo===0;
    if(!streak.hidden){
      const factor=multiplier(p.combo+1);
      label(streak,(p.combo>1?p.combo+' in a row  ·  ':'')+'Next catch '+factor+'×');
      streak.style.setProperty('--remaining',sat(p.chainTime/STREAK_SECONDS).toFixed(3));
    }
    label($('airSpeed'),String(Math.round(p.speed*3.6)));
    label($('altitude'),max(0,p.alt).toFixed(1));
    const ready=!!p.target&&!p.dive&&p.recover<.36&&gameTime>.74&&!p.turning;
    const active=gameTime>.64&&!p.dive&&p.recover<.48&&!p.turning;
    const listening=ctx.focus>.45;
    $('focus').style.opacity=ctx.focus;
    $('reticle').classList.toggle('listen',listening);
    $('reticle').classList.toggle('lock',ready);
    $('reticle').hidden=!active;
    document.body.classList.toggle('scenic',isHeld('horizon')&&!p.dive&&!listening&&remaining>10);
    candidates.length=0;
    for(const a of wildlife.pool)if(a.alive&&(a.visible||a===p.dive?.target))candidates.push(a);
    candidates.sort((a,b)=> (a===p.target?-1:b===p.target?1:(a.flat+abs(a.angle)*30)-(b.flat+abs(b.angle)*30)));
    let n=0;
    const ww=innerWidth,wh=innerHeight;
    let ahead=false,tracking=false;
    for(const a of candidates) {
      if(!active&&a!==p.dive?.target||n>=(listening?5:3))continue;
      if(p.dive&&p.strike>.5)continue;
      dot.copy(a.p);dot.y+=.14*a.scale;dot.project(camera);
      if(dot.z>1||dot.z<0||abs(dot.x)>.967||abs(dot.y)>.91)continue;
      if(abs(a.angle)<.69&&a.flat<43)ahead=true;
      a.screen.copy(dot);
      const el=nodes[n++],locked=a===p.target && (ready||p.dive);
      const liningUp=!locked&&!p.dive&&a.tracking>0&&a===p.nearest;
      const showText=locked||liningUp||listening&&a===p.nearest;
      tracking=tracking||liningUp;
      const y=(.5-dot.y*.5)*wh;
      el.hidden=false;
      const x=(dot.x*.5+.5)*ww;
      el.style.left=x.toFixed(1)+'px';
      el.style.top=y.toFixed(1)+'px';
      el.classList.toggle('golden',!!locked);
      el.classList.toggle('strong',listening);
      el.classList.toggle('following',liningUp);
      if(liningUp)el.style.setProperty('--progress',(a.tracking*360).toFixed(0)+'deg');
      el.classList.toggle('below',y<wh*.16);
      el.style.opacity=locked?1:clamp(1.-a.distance/92+ctx.focus*.39,.47,.94);
      const caption=el.querySelector('span');
      const distance=p.dive?p.p.distanceTo(a.p):a.distance;
      if(showText)caption.style.transform='translateX('+(clamp(x,85,ww-85)-x).toFixed(1)+'px)';
      label(caption,showText?a.name+'  ·  '+Math.round(distance)+' m':'');
    }
    for(;n<nodes.length;n++)nodes[n].hidden=true;
    const a=p.guide;
    compass.hidden=!active||!a||!!p.target||ahead;
    if(!compass.hidden){
      const right=a.angle>0;
      compass.classList.toggle('east',right);
      label(compass.querySelector('span'),right?'Turn right':'Turn left');
    }
    if(ready){
      tips('strike','<kbd>Space</kbd> Dive <i>or</i> Left click');
    }else if(p.dive){
      tips('diving','');
    }else if(tracking){
      tips('track','Keep steady');
    }else if(listening){
      tips('hearing','<svg class="icon"><use href="#i-feather"/></svg> Listening');
    }else if(settings.tips&&p.caught<2){
      if(gameTime<5.5)tips('glide','<kbd>A</kbd><kbd>D</kbd> Steer &nbsp; <kbd>W</kbd><kbd>S</kbd> Climb &amp; descend');
      else if(p.nearest?.distance>27)tips('follow','Follow the rustle &nbsp; <kbd>Shift</kbd> Listen');
      else tips('find','<kbd>Shift</kbd> Listen &nbsp; Track a ring until it turns gold');
    }else if(settings.tips)tips('air','<kbd>Shift</kbd> Listen &nbsp; <kbd>E</kbd> Power flight');
    else tips('none','');
    hint.classList.toggle('go',ready);
    hint.style.opacity=gameTime<.4?0:1;
    guide.style.opacity=sat((timeout-gameTime)*3.3);
    award.style.opacity=ready?0:sat((fade-gameTime)*4.);
  }
  return {draw,reset,caught,message};
}

const HUNT_SECONDS=120;
const STREAK_SECONDS=14;
const multiplier=streak=>1+.25*clamp(streak-1,0,4);
let mouseSteer=false, listenButton=false;
renderer.domElement.addEventListener('pointermove',e=>{
  if(state==='playing'&&phase==='flight'&&(abs(e.movementX)+abs(e.movementY)>0))mouseSteer=true;
});
renderer.domElement.addEventListener('pointerdown',e=>{
  if(state==='playing'&&phase==='flight'&&e.button===2)listenButton=true;
});
renderer.domElement.addEventListener('pointerleave',()=>{mouseSteer=false;listenButton=false;});
addEventListener('pointerup',e=>{if(e.button===2)listenButton=false;});
addEventListener('blur',()=>{mouseSteer=false;listenButton=false;});
function makeFlight(ctx){
  const owl=makeOwl(ctx),b=owl.bird,r=owl.size;
  const {spawn}=ctx;
  const sample={};
  const ground=(x,z)=>max(0,ctx.footing(x,z,sample).y);
  // Bucket nearby trunks for flight clearance, prey placement and line of sight.
  const buckets=new Map(),key=(x,z)=>Math.floor(x/9)*2048+Math.floor(z/9);
  for(const h of [...ctx.localTrees,...ctx.poles]){
    for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){
      const id=key(h.x+i*9,h.z+j*9);
      if(!buckets.has(id))buckets.set(id,[]);
      buckets.get(id).push(h);
    }
  }
  const none=[];
  const nearby=(x,z)=>buckets.get(key(x,z))||none;
  ctx.trunks=(x,z,pad)=>nearby(x,z).some(t=>(t.x-x)**2+(t.z-z)**2<(t.r+pad)**2);
  const bridge=ctx.bridge;
  function bridgeDistance(x,z){
    return max(abs(x-bridge.x)-bridge.half,abs(z-bridge.z)-2.);
  }
  ctx.inVillage=(x,z,pad)=>bridgeDistance(x,z)<pad||ctx.houses.some(h=>(h.x-x)**2+(h.z-z)**2<(h.r+pad)**2);
  function obstacleFloor(x,z,margin=0){
    let floor=bridge.top+.53-max(0,bridgeDistance(x,z)-.6-margin)*1.38;
    for(const house of ctx.houses){
      const dx=x-house.x,dz=z-house.z;
      if(abs(dx)>29||abs(dz)>29)continue;
      const distance=hypot(dx,dz)-house.r;
      floor=max(floor,house.top+.59-max(0,distance-.75-margin)*1.58);
    }
    return floor;
  }
  // Resolve the trunk to the nearest side and carry speed around it. A small
  // tangential impulse keeps a straight-on approach from sticking to the bark.
  function clearTrunks(dt,diving){
    for(const tree of nearby(p.x,p.z)){
      const top=tree.y+tree.h;
      if(p.y>top+2.25||gameTime<1.6&&tree.perch)continue;
      const dx=p.x-tree.x,dz=p.z-tree.z;
      // Taper the cap as the bird descends from above the crown.
      const radius=tree.r+.46+(diving?0:.27*smoothstep(1.32-player.recover,0,.62));
      const pad=radius*(1-smoothstep(p.y-top,.12,2.25));
      const d2=dx*dx+dz*dz;
      if(d2>=pad*pad)continue;
      const d=max(.00001,sqrt(d2)),nx=dx/d,nz=dz/d;
      const side=dx*cos(player.yaw)+dz*sin(player.yaw);
      const direction=side>=0?1:-1;
      const hit=clamp(-sin(player.yaw)*nx+cos(player.yaw)*nz,0,1);
      if(!diving){
        const slide=direction*dt*player.speed*hit*.72;
        p.x+=nz*slide;p.z-=nx*slide;
        player.yaw+=dt*direction*1.83*hit;
        player.speed=max(5.2,player.speed-dt*4);
      }
      p.x+=nx*(pad-d);p.z+=nz*(pad-d);
    }
  }

  const prey=makeWildlife(ctx),hud=makeInstruments(ctx,prey);
  const player={
    p:new V3(),yaw:0,pitch:0,bank:0,rate:0,vy:0,speed:9,alt:10,
    look:0,tilt:.23,gaze:0,nod:-.12,beat:0,strength:0,strike:0,combo:0,caught:0,dives:0,chainTime:0,
    chainBest:0,dive:null,target:null,nearest:null,stage:0,difficulty:0,
    recover:0,turning:false,hintTime:0,anim:0,lockSound:0,diveBuffer:0
  };
  const p=player.p,track=new V3(),v=new V3(),offset=new V3(),back=new V3();
  const recording=makeRecording(player,prey,ctx);
  function clearLine(a){
    const dx=a.p.x-p.x,dz=a.p.z-p.z,len2=dx*dx+dz*dz;
    for(let i=1;i<=7;i++){
      const k=i/8, x=p.x+k*dx,z=p.z+k*dz;
      const y=lerp(p.y,a.p.y,pow(k,1.32))+.165;
      if(y<ground(x,z)+.04||y<obstacleFloor(x,z)-.42)return false;
      for(const t of nearby(x,z)){
        if(t.y+t.h<y-.3)continue;
        const f=clamp(((t.x-p.x)*dx+(t.z-p.z)*dz)/len2,0.,1.);
        if((t.x-p.x-dx*f)**2+(t.z-p.z-dz*f)**2<(t.r+.48)**2)return false;
      }

    }
    return a.p.y+.22>=obstacleFloor(a.p.x,a.p.z);
  }
  function reset(){
    recording.reset();
    pan=1;sweep=armTurn=armPull=0;lastFrame=-1;
    Object.assign(player,{yaw:0,pitch:0,bank:0,rate:0,vy:0,speed:9,alt:10,look:0,tilt:.23,
      gaze:0,nod:-.12,beat:0,strength:0,strike:0,combo:0,caught:0,dives:0,chainTime:0,chainBest:0,
      dive:null,carry:null,target:null,nearest:null,guide:null,stage:0,difficulty:0,
      recover:0,turning:false,hintTime:0,anim:0,lockSound:0,diveBuffer:0});
    p.copy(spawn);p.y+=.176*r;
    for(const obj of ctx.roost)obj.visible=true;
    mouseSteer=false;listenButton=false;
    prey.reset(player);
    hud.reset();
    lookFromTree();
  }
  function launch(){
    mouseSteer=false;listenButton=false;
    player.vy=-.6;player.speed=7.9;
    player.strength=.93;player.tilt=.02;player.beat=.06;
    audio?.effect('launch');
  }
  function target(dt){
    let near=null,gold=null,guide=null,dist=1e10,lock=1e10,guideCost=1e10;
    const f=ctx.focus,yaw=player.yaw,difficulty=player.difficulty;
    const angle=.302-.158*difficulty+.077*f;
    const range=27.4-8.36*difficulty+2.7*f;
    const detect=57+35*f;
    for(const a of prey.pool){
      a.visible=false;a.tracking=0;
      a.line=max(0,(a.line||0)-dt*2.3);
      if(!a.alive)continue;
      const dx=a.p.x-p.x,dz=a.p.z-p.z;
      const flat=hypot(dx,dz);
      if(flat>detect)continue;
      const turn=angleDiff(yaw,atan2(dx,-dz));
      const off=abs(turn);
      const cost=flat+off*29;
      if(cost<guideCost&&flat>3){guide=a;guideCost=cost;}
      a.angle=turn;a.flat=flat;a.distance=hypot(flat,p.y-a.p.y);
      if(off>1.13||flat<1.15||flat<max(0,(p.y-a.p.y-1)*.31))continue;
      const visibleRange=flat<44+f*25||a.speed>.68||a.brave;
      a.visible=visibleRange;
      if(!visibleRange)continue;
      const nearestScore=off*31+flat+max(0,(5.-flat))*4;
      if(nearestScore<dist&&off<.88){near=a;dist=nearestScore;}
      const eligible=off<angle&&a.distance<=range&&a.distance>3.4&&flat>3.06;
      if(!eligible)continue;
      const weight=off*56+abs(flat-11)*.4-(a===player.target?3.:0.);
      if(!clearLine(a))continue;
      // The first mouse gives a long, immediate opportunity to learn.
      // Later prey require the player to hold a steadier line, or listen.
      const hold=.133+.254*difficulty+a.kind*.045;
      a.line=min(hold+.087,a.line+dt*(3.3+f*.83));
      a.tracking=sat(a.line/hold);
      if(!a.brave&&a.line<hold)continue;
      if(weight<lock){gold=a;lock=weight;}
    }
    if(gold!==player.target&&gold&&player.lockSound<=0&&!player.dive&&player.recover<.26&&gameTime>1){
      audio?.effect('lock');player.lockSound=1.75;
    }
    player.target=gold;
    player.nearest=gold||near;
    player.guide=guide;
  }
  function startDive(){
    const a=player.target;
    player.carry=null;
    const distance=a?a.distance:clamp(8.5+player.alt*.54,8.8,19.8);
    const duration=.44+distance*.036;
    const finish=new V3();
    if(a)finish.copy(a.p);
    else {
      finish.copy(p).addScaledVector(v.set(sin(player.yaw),0,-cos(player.yaw)),distance);
      finish.y=ground(finish.x,finish.z);
    }
    player.dive={start:p.clone(),end:finish,target:a,heading:player.yaw,t:0,duration,amount:0,passes:new Map()};
    recording.begin();
    for(const animal of prey.pool)animal.line=0;
    player.dives++;
    player.diveBuffer=0;
    player.strike=0;player.recover=0;
    audio?.effect('dive');
    if(!a)hud.message('Aim for a gold ring',.89);
  }
  function finishDive(d) {
    let catchAnimal=d.target;
    if(!catchAnimal)catchAnimal=prey.pool.find(a=>a.alive&&a.p.distanceToSquared(p)<.9);
    // On a rising bank, trade horizontal speed for lift before the
    // first recovery stroke. Look ahead past a single terrain triangle.
    const rise=length=>(ground(p.x+sin(player.yaw)*length,p.z-cos(player.yaw)*length)
      -ground(p.x,p.z))/length;
    const steep=smoothstep(max(rise(1.15),rise(3.3)),.26,.86);
    player.dive=null;player.recover=1.32;
    player.vy=6.7+steep*1.18;
    player.speed=10.25-steep*7.62;
    player.strength=.94;player.beat=1.92;
    const caught=catchAnimal?.alive&&catchAnimal.p.distanceToSquared(p)<.68;
    player.carry=caught?catchAnimal:null;
    if(caught){
      catchAnimal.alive=false;
      catchAnimal.hidden=4.2;
      player.caught++;
      player.combo=(player.chainTime>0?player.combo:0)+1;
      player.chainBest=max(player.chainBest,player.combo);player.chainTime=STREAK_SECONDS;
      const amount=Math.round(catchAnimal.value*multiplier(player.combo));
      recording.caught(catchAnimal,amount);
      score+=amount;
      ctx.flash=.62;
      hud.caught(catchAnimal,amount,player.combo);
      audio?.effect('catch',player.combo);
    }else{
      recording.missed();
      player.combo=0;player.chainTime=0;
      hud.message('Missed  ·  Listen for movement',1.43);
      audio?.effect('miss');
    }
    ctx.scatter(p,!!caught);
    prey.tracks?.strike(player);
    player.target=player.nearest=null;
  }
  function strike(dt) {
    const d=player.dive;
    // Accelerate through the drop. Stretch the last few metres so the feet,
    // flare and ground contact remain visible at ordinary frame rates.
    d.t+=dt*(1.-.59*smoothstep(d.amount,.73,.925));
    const a=d.amount=sat(d.t/d.duration),u=.74*a+.26*a*a;
    if(d.target?.alive)d.end.copy(d.target.p);
    else {
      const steer=+isHeld('right')-isHeld('left');
      d.end.x+=cos(d.heading)*steer*dt*3;
      d.end.z+=sin(d.heading)*steer*dt*3;
      d.end.y=ground(d.end.x,d.end.z);
    }
    if(a>=.58&&player.strike<.58)pan=choosePan(d);
    const dir=atan2(d.end.x-d.start.x,d.start.z-d.end.z);
    let x=lerp(d.start.x,d.end.x,u),z=lerp(d.start.z,d.end.z,u);
    // A fleeing animal can change the intercept after launch. Pass each
    // trunk on one consistent side, even if the animal crosses the line.
    const sx=sin(dir),cz=cos(dir);
    // The feet reach ahead of the breast. Flare a little higher for a
    // hare so the talons arrive at its back before the owl's body does.
    const reach=d.target?smoothstep(u,.74,1.)*r:0;
    x-=sx*.124*reach;z+=cz*.124*reach;
    for(const t of nearby(x,z)){
      if(t.y+t.h<p.y-.86)continue;
      const across=(x-t.x)*cz+(z-t.z)*sx;
      const along=(x-t.x)*sx-(z-t.z)*cz;
      const width=t.r+.61;
      if(abs(along)>3.3||abs(across)>width&&!d.passes.has(t))continue;
      if(!d.passes.has(t))d.passes.set(t,across>=0?1:-1);
      const side=d.passes.get(t);
      const offset=side*max(0,width-side*across)*(1.-smoothstep(abs(along),.18,3.3));
      x+=cz*offset;z+=sx*offset;
    }
    const step=max(.001,hypot(x-p.x,z-p.z));
    const limit=min(1,dt*31.4/step);
    x=lerp(p.x,x,limit);z=lerp(p.z,z,limit);
    let h=ground(x,z);
    let height=lerp(d.start.y,d.end.y+.168*r,pow(u,1.31))+.17*sin(a*PI);
    if(d.target)height+=reach*(backHeight(d.target)/r-.041);
    height=max(h+.16*r,height,obstacleFloor(x,z));
    // A steep bank or a roof under a missed dive can convert a small
    // horizontal step into a much larger vertical hop. Budget the full
    // displacement, then recheck clearance at the shortened endpoint.
    const budget=dt*34.5;
    for(let i=0;i<3;i++){
      const span=hypot(x-p.x,height-p.y,z-p.z);
      if(span<=budget+.0001)break;
      const fraction=budget/span;
      x=lerp(p.x,x,fraction);z=lerp(p.z,z,fraction);
      h=ground(x,z);
      height=max(h+.16*r,lerp(p.y,height,fraction),obstacleFloor(x,z));
    }
    const pitch=atan2(height-p.y,max(.00001,hypot(p.x-x,p.z-z)));
    player.pitch=damp(player.pitch,lerp(clamp(pitch,-1.19,.31),.37,smoothstep(a,.796,.997)),17,dt);
    player.bank=damp(player.bank,-angleDiff(player.yaw,dir)*.55,9,dt);
    player.yaw+=angleDiff(player.yaw,dir)*(1-exp(-dt*9));
    player.rate=0;player.vy=(height-p.y)/dt;player.speed=d.start.distanceTo(d.end)/d.duration*(.74+.52*a);
    p.set(x,height,z);clearTrunks(dt,true);player.alt=p.y-h;
    player.strike=a;player.strength=damp(player.strength,.11,10,dt);
    if(a>=1)finishDive(d);
  }
  const tiltInput=(x,zone)=>Math.sign(x)*sat((abs(x)-zone)/(1-zone));
  function glide(dt) {
    const fromStart=smoothstep(gameTime,.18,1.1),up=+isHeld('up')-isHeld('down');
    const keys=+isHeld('right')-isHeld('left');
    if(keys||up||settings.steering!=='both')mouseSteer=false;
    const useMouse=mouseSteer&&settings.steering==='both';
    let steer=keys||(useMouse?clamp(tiltInput(pointer.x,.12)*1.39*settings.sensitivity*.01,-1,1):0);
    let climb=up||(useMouse?clamp(tiltInput(pointer.y,.25)*settings.sensitivity*.01,-1,1):0);
    const edge=max(abs(p.x),abs(p.z));
    if(edge>196&&!player.turning&&(abs(p.x)>192&&p.x*sin(player.yaw)>0||abs(p.z)>192&&p.z*cos(player.yaw)<0)){
      player.turning=true;hud.message('Returning to the valley',1.82);
    }
    if(player.turning) {
      const toward=angleDiff(player.yaw,atan2(-p.x,p.z));
      steer=clamp(toward*1.9,-1.,1.);
      if(abs(toward)<.21||edge<185)player.turning=false;
    }
    const recover=player.recover;
    const fast=isHeld('boost')&&recover<=0;
    const targetSpeed=(fast?14.3:9.18)-climb*1.55-1.12*abs(steer)+max(0,-player.pitch)*1.45;
    player.speed=damp(player.speed,targetSpeed,1.75,dt);
    const rate=steer*(1.49+.32*ctx.focus)*fromStart*(fast?.77:1.);
    player.rate=damp(player.rate,rate,6.9,dt);
    player.yaw+=player.rate*dt;
    player.bank=damp(player.bank,clamp(-player.rate*.55,-.94,.94),6.,dt);
    const forwardX=sin(player.yaw),forwardZ=-cos(player.yaw);
    if(recover>.35&&player.alt<.97){
      // Hold enough room for a downstroke past an abrupt change of grade.
      const grade=ground(p.x+forwardX,p.z+forwardZ)-ground(p.x,p.z);
      if(grade>.42)player.speed=min(player.speed,4.19/grade);
    }
    const delta=player.speed*dt*smoothstep(gameTime,.22,.82);
    const x=p.x+delta*forwardX,z=p.z+delta*forwardZ;
    // Follow the broader terrain while cruising. Small stones matter
    // for contact, but should not pump the autopilot on every pass.
    const base=max(0,ctx.surface(x,z,sample).y);
    const h=max(base,ctx.solidHeight(x,z));
    const under=p.y-base;
    const floor=max(h+1.16,obstacleFloor(x,z));
    const avoid=max(1.5,ctx.surface(x+forwardX*5,z+forwardZ*5,sample).y+1.5,
      obstacleFloor(x+forwardX*4.8,z+forwardZ*4.8,2.4),obstacleFloor(x,z,1.03));
    let dy=climb*(climb>0?5.6:6.12);
    if(climb===0){
      const clearance=7.25+.7*sin(gameTime*.46);
      dy=clamp((clearance-under)*.45,-1.165,1.56);
    }
    if(gameTime<1.36)dy=-3.16*smoothstep(gameTime,.14,.88);
    if(recover>0)dy=max(dy,5.6*sat(recover*1.24));
    if(under>23)dy=min(dy,(25-under)*.97);
    dy=max(dy,min(8.,(avoid-p.y)*2.05));
    const drive=clamp(dy,-6.65,8.);
    player.vy=damp(player.vy,drive,5.2,dt);
    const startLift=.176*r-.069*sin(min(1,gameTime/.31)*PI)+.37*sin(min(1,max(0,gameTime-.18)/.84)*PI);
    // Recover continuously even when the hillside rises faster than our pull-up.
    const cushion=lerp(h+(player.carry ? .265 : .17),floor,smoothstep(1.32-recover,.03,.91));
    let py=max(h+.17,p.y+player.vy*dt,min(cushion,p.y+dt*8.5));
    if(gameTime<.58)py=spawn.y+startLift;
    else if(gameTime<1.02)py+=.37*(sin((gameTime-.18)/.84*PI)-sin((gameTime-.18-dt)/.84*PI));
    p.set(x,max(py,obstacleFloor(x,z)),z);
    clearTrunks(dt,false);
    player.alt=p.y-ground(p.x,p.z);
    const pitch=atan2(player.vy,player.speed);
    player.pitch=damp(player.pitch,clamp(pitch,-.67,.69),6.2,dt);
    const flap=gameTime<1.21||recover>.56||climb>.24||fast;
    const active=flap?.87:smoothstep(sin(gameTime*1.25-.7),.43,.93)*.53+.022;
    player.strength=damp(player.strength,active,5.7,dt);
    player.strike=0;
  }
  function update(dt){
    const oldStage=player.stage;
    player.stage=min(2,Math.floor(gameTime/40));
    player.difficulty=smoothstep(gameTime,9,HUNT_SECONDS-6);
    if(oldStage!==player.stage) {
      hud.message(player.stage===1?'Midnight  ·  Prey are faster':'Last watch  ·  Prey flee sooner',2.6);
      audio?.effect('stage');
    }
    if(gameTime>=HUNT_SECONDS-STEP*.5){endRound(player);return;}
    const ears=(isHeld('focus')||listenButton)&&!player.dive;
    const old=ctx.focus;
    ctx.focus=damp(ctx.focus,ears?1:0,6.9,dt);
    if(ctx.focus>.3&&old<=.3)audio?.effect('listen');
    player.chainTime=max(0,player.chainTime-dt);
    if(player.chainTime===0)player.combo=0;
    player.lockSound-=dt;player.hintTime-=dt;
    const scale=1.-ctx.focus*.47,step=dt*scale;
    player.anim+=step;
    player.recover=max(0,player.recover-step);
    if(player.recover<=0)player.carry=null;
    prey.move(step,player,player.difficulty);
    const request=wasPressed('action')||wasClicked(0);
    if(player.dive)strike(step);
    else {
      glide(step);
      target(dt);
      if(request&&gameTime>.66&&player.recover<.36&&!player.turning)player.diveBuffer=.105;
      if(player.diveBuffer>0) {
        player.diveBuffer-=dt;
        if((player.target||player.diveBuffer<=0)&&gameTime>.72)startDive();
      }
    }
    const oldBeat=sin(player.beat);
    player.beat+=step*TAU*(2.19+.8*player.strength);
    if(oldBeat>=0&&sin(player.beat)<0&&player.strength>.22)audio?.wing(player.strength);
    const dive=player.dive, progress=dive?dive.amount:0;
    ctx.dive=damp(ctx.dive,dive?sin(PI*progress):0,10,dt);
    const diveAngle=dive?atan2(max(0,dive.start.y-dive.end.y),max(1,hypot(dive.start.x-dive.end.x,dive.start.z-dive.end.z))):0;
    const a=player.nearest;
    let targetTilt=.086+min(.21,player.alt*.0145)+.22*ctx.focus;
    if(a&&a.flat<43&&abs(a.angle)<.69){
      const depression=atan2(max(0,p.y-a.p.y+.44),max(1.,a.flat-.68));
      targetTilt=max(targetTilt,min(1.135,depression+.083));
    }
    if(!dive&&!ears&&isHeld('horizon'))targetTilt=-.087-.016*max(0,player.vy);
    else if(!dive&&!a&&!ears)targetTilt-=.26*smoothstep(player.vy,2.,5.6);
    // Let the wings open against the horizon, then lead the player's eye
    // down to the meadow. Listening and an early dive can override the pan.
    if(!dive&&!ears&&!isHeld('horizon')&&gameTime<1.42)
      targetTilt=lerp(.015,targetTilt,smoothstep(gameTime,.57,1.42));
    if(dive)targetTilt=lerp(min(1.194,max(.24,diveAngle+.097)),.395,smoothstep(progress,.76,1.));
    if(player.recover>.35)targetTilt=.11+.18*smoothstep(1.32-player.recover,.21,1.1);
    player.tilt=damp(player.tilt,targetTilt,dive?8.5:targetTilt>player.tilt?6.75:3.98,dt);
    player.look+=angleDiff(player.look,player.yaw)*(1.-exp(-dt*(reduced()?14:7.6)));
    // The owl looks into a turn or down at its quarry. Damp sudden
    // changes of subject independently from the chase camera.
    const eye=dive?dive.target:a;
    let gaze=player.rate*.21,nod=-.092;
    if(eye){
      const dx=eye.p.x-p.x,dz=eye.p.z-p.z;
      const depression=atan2(p.y-eye.p.y,max(.46,hypot(dx,dz)));
      gaze=angleDiff(player.yaw,atan2(dx,-dz))*(.61+.25*ctx.focus);
      nod-=min(.37,max(0.,depression*.46));
    }
    player.gaze=damp(player.gaze,clamp(-gaze,-.73,.73),14.,step);
    player.nod=damp(player.nod,nod,9.3,step);
    recording.sample();
  }
  // Perched and flying views share a continuous physical camera. During a
// strike, tilt forward before contact so the animal stays above the wings.
function headPose() {
  const t=ctx.time;
  const blinkTime=t%5.83;
  const blink=max(1.-abs(blinkTime-3.85)*10.,1.-abs((t%9.7)-6.06)*13.,0.);
  const watch=phase==='daybreak'?(dawnAge+19)%24.6:t%24.6;
  const turn=smoothstep(watch,3.34,4.48)*(1-smoothstep(watch,7.3,8.37));
  const ear=smoothstep(watch,9.8,10.43)*(1-smoothstep(watch,12.65,14.06));
  const face=-1.12+2.73*turn+1.04*ear+.091*sin(t*1.62)-.085*pointer.x;
  return {face,tilt:-.047-.146*ear+sin(t*1.33)*.043+pointer.y*.034,dip:-.045+.067*sin(t*1.47),blink};
}
function restingCamera() {
  const t=reduced()?0:ctx.time;
  const dx=.065*sin(.303*t-.16);
  const u=clamp(1.52/camera.aspect,1,1.44);
  const home=phase==='daybreak'?1-smoothstep(dawnAge,.28,4.29):0;
  const distance=(1.096+.059*sin(.31*t)+.21*home)*r*u;
  camera.position.copy(spawn).add(offset.set((.078+dx)*r,(.21+.019*sin(.42*t))*r,distance));
  const angle=.219*min(camera.aspect/1.53,1);
  const atX=angle-dx*.68;
  camera.up.copy(Y);
  camera.lookAt(track.set(camera.position.x+atX,camera.position.y-.017,camera.position.z-1.));
  camera.fov=39;
  ctx.blur=reduced()?.23:.53;
  ctx.focusDistance=distance;
}
function lookFromTree() {
  b.position.copy(spawn);b.position.y+=.176*r;
  b.rotation.set(0,-1.93,0,'YXZ');
  owl.pose(headPose());restingCamera();
}
const stem=new V3();
// Sweep the camera arm against each nearby trunk. Rotate toward the
// nearest clear tangent so the distance to the owl stays constant.
function cameraCorrection(subject,eye,margin=.32,time=ctx.time){
  const bx=eye.x-subject.x,bz=eye.z-subject.z,reach=hypot(bx,bz);
  if(reach<.08)return 0;
  let turn=0;
  for(const tree of nearby(subject.x,subject.z)){
    if(min(subject.y,eye.y)>tree.y+tree.h+.42)continue;
    const qx=tree.x-subject.x,qz=tree.z-subject.z;
    if(qx*qx+qz*qz>(reach+2.3)**2)continue;
    const t=sat((qx*bx+qz*bz)/(reach*reach));
    ctx.stem(tree,lerp(subject.y,eye.y,t),stem,time);
    const dx=stem.x-subject.x,dz=stem.z-subject.z;
    const d=hypot(dx,dz),along=(dx*bx+dz*bz)/reach;
    const clearance=stem.y+margin*r;
    if(along<0||d>reach+clearance+.33)continue;
    const side=(dx*bz-dz*bx)/reach;
    const angle=Math.asin(min(.975,clearance/max(.01,d)))-atan2(abs(side),along);
    if(angle<=0)continue;
    const correction=angle*(1.-smoothstep(d-reach,clearance*.22,clearance+.33));
    if(correction>abs(turn))turn=side>=0?correction:-correction;
  }
  return turn;
}
// Pick a clear side for the low pass while both views still coincide.
// Sample the approach and the pull-up. In tight gaps keep the lens
// directly behind the owl, following the path it just cleared.
const candidate=new V3(),subject=new V3();
function choosePan(d){
  const dx=d.end.x-d.start.x,dz=d.end.z-d.start.z;
  const length=max(.1,hypot(dx,dz)),yaw=atan2(dx,-dz);
  let best=Infinity,pan=1;
  for(const sign of [1,-1,0]){
    let cost=sign===0?.018:0;
    for(let i=-9;i<=10;i++){
      const f=i*.52/length;
      subject.copy(d.end).addScaledVector(v.set(dx,0,dz),f);
      subject.y+=.2+max(0,-f)*(d.start.y-d.end.y)+max(0,i)*.18;
      const weight=1-smoothstep(abs(i),1,10);
      const heading=yaw-.94*sign*weight;
      const dist=(1.46-.24*weight)*r;
      candidate.set(-sin(heading)*dist,.42*r,cos(heading)*dist).add(subject);
      cost+=cameraCorrection(subject,candidate,.55)**2;
    }
    if(cost<best){best=cost;pan=sign;}
    if(best===0)break;
  }
  return pan;
}
function roomToSwing(yaw){
  // Prey can sidestep after the approach is chosen. Give up the
  // side view early if a trunk enters the sweep of the camera arm.
  const c=cos(yaw),s=sin(yaw);
  let room=1;
  for(const tree of nearby(p.x,p.z)){
    if(p.y>tree.y+tree.h+.42||abs(tree.x-p.x)>7||abs(tree.z-p.z)>7)continue;
    ctx.stem(tree,p.y+.25,stem);
    const dx=stem.x-p.x,dz=stem.z-p.z;
    const across=pan*(dx*c+dz*s),ahead=dx*s-dz*c;
    const danger=smoothstep(across,-.94,-.136)*(1-smoothstep(across-stem.y,.77*r,2.18*r));
    room=min(room,1.-danger*(1.-smoothstep(abs(ahead+.62),1.92,5.28)));
  }
  return room;
}
// A trunk may pass from one side of the arm to the other during
// a fast dive. Draw the lens forward while it crosses the tip of
// the arm, then let it ease back out after the trunk has cleared.
function pullCamera(p,eye,dt,continuous){
  const x=eye.x-p.x,z=eye.z-p.z,reach=max(.01,hypot(x,z));
  let snug=0,limit=0;
  for(const tree of nearby(p.x,p.z)){
    if(p.y>tree.y+tree.h+.54||abs(tree.x-p.x)>6||abs(tree.z-p.z)>6)continue;
    const t=sat(((tree.x-p.x)*x+(tree.z-p.z)*z)/(reach*reach));
    ctx.stem(tree,lerp(p.y,eye.y,t),stem);
    const dx=stem.x-p.x,dz=stem.z-p.z;
    const along=(dx*x+dz*z)/reach;
    if(along<=0)continue;
    const side=abs(dx*z-dz*x)/reach;
    const radius=stem.y+.058*r;
    const close=1.-smoothstep(side,radius,radius+.375*r);
    const room=(reach+radius-along)/reach;
    if(close>0&&room>0){
      const overlap=max(0,(reach-along+sqrt(max(0,radius*radius-side*side)))/reach);
      if(side<radius)limit=max(limit,overlap);
      snug=max(snug,min(.109,room)*close);
    }
  }
  if(dt!==0||!lastSubject.equals(p)){
    const change=continuous?clamp(snug-armPull,-dt*.62,dt*1.91):snug-armPull;
    armPull=clamp(max(armPull+change,limit),0,.34);
  }
  if(armPull>0){
    eye.lerp(p,armPull);
    eye.y=max(eye.y,ground(eye.x,eye.z)+.27);
  }
}
const lastSubject=new V3();
let pan=1,sweep=0,armTurn=0,armPull=0,terrainPitch=0,lastFrame=-1;
function clearCamera(p,eye){
  const dt=gameTime-lastFrame;
  const continuous=dt>0&&dt<.15&&lastSubject.distanceToSquared(p)<4;
  if(dt!==0||!lastSubject.equals(p)){
    const desired=cameraCorrection(p,eye);
    armTurn=continuous?armTurn+clamp(desired-armTurn,-4.4*dt,4.4*dt):desired;
  }
  if(armTurn){
    const bx=eye.x-p.x,bz=eye.z-p.z;
    eye.x=p.x+bx*cos(armTurn)-bz*sin(armTurn);
    eye.z=p.z+bz*cos(armTurn)+bx*sin(armTurn);
    eye.y=max(eye.y,ground(eye.x,eye.z)+.32);
  }
  pullCamera(p,eye,dt,continuous);
  lastSubject.copy(p);lastFrame=gameTime;
  return armTurn;
}
function chaseCamera(){
  const launchTime=smoothstep(gameTime,.03,1.04);
  const wake=reduced()?0:1;
  const dive=player.dive,progress=player.strike;
  const dtBank=player.bank;
  const yaw=player.look,tilt=player.tilt;
  const divePan=wake*(dive?smoothstep(progress,.595,.992):smoothstep(player.recover,.64,1.32));
  // As the owl brakes, tip the lens up to fit its raised primaries.
  // Keep the target in the lower right until the feet touch down.
  const flareRoom=wake*(dive?smoothstep(progress,.792,.965):smoothstep(player.recover,.842,1.232));
  const targetSweep=divePan&&pan?pan*divePan*roomToSwing(yaw):0;
  const elapsed=gameTime-lastFrame;
  if(elapsed>0&&elapsed<.15){
    sweep+=clamp(targetSweep-sweep,-5.6*elapsed,5.6*elapsed);
  }else if(elapsed!==0||!lastSubject.equals(p))sweep=targetSweep;
  const around=yaw-.94*sweep;
  const vista=1.-smoothstep(tilt,-.086,.115);
  // The low wing can extend nearly a full half-span below the owl.
  // Use stroke amplitude so the horizon stays steady through each beat.
  const power=smoothstep(player.strength,.16,.90),bank=smoothstep(abs(dtBank),.08,.70);
  const descent=1.-smoothstep(player.pitch,-.53,.16);
  const reserve=sat(.69*power+.58*bank+.141*descent);
  const gap=lerp(.194+.029*ctx.focus+.055*vista,.052,reserve);
  // Leave a line of sight to the prey above the owl when looking down.
  const aimDown=smoothstep(tilt,-.014,.20)*(1.-smoothstep(player.recover,.26,.76));
  const sightline=aimDown*max(0,.212+.022*ctx.focus-gap);
  const elevation=lerp(min(1.46,tilt+gap+sightline),.295,divePan);
  const scale=clamp(1.43/camera.aspect,1,1.72);
  const distance=(1.48+.07*ctx.dive+.092*ctx.focus-.242*divePan-.067*vista+.066*reserve*(1.-divePan))*r*scale;
  const side=.085*dtBank*wake;
  const radius=cos(elevation)*distance;
  back.set(-sin(around)*radius+cos(around)*side,sin(elevation)*distance,cos(around)*radius+sin(around)*side);
  const worldX=p.x+back.x,worldZ=p.z+back.z;
  back.y=max(back.y,ground(worldX,worldZ)+.36-p.y);
  if(launchTime<1){
    restingCamera();
    camera.position.lerp(back.add(p),launchTime);
    // Follow the launch immediately, keeping the departure bough behind us.
    camera.position.z+=min(0,p.z-spawn.z)*(1-launchTime);
    camera.position.x+=.034*(1.-launchTime)*smoothstep(gameTime,.14,.56);
    camera.position.y+=max(0,p.y-spawn.y-.18)*.56*(1.-launchTime);
  }else camera.position.copy(p).add(back);
  camera.up.copy(Y);
  const shakeY=sin(player.beat)*player.strength*.009*wake;
  const aim=lerp(.019,lerp(tilt+sightline,.475,divePan)-.138*flareRoom+shakeY,launchTime);
  const tracking=launchTime===1&&lastSubject.distanceToSquared(p)<4;
  const moved=elapsed!==0||!lastSubject.equals(p);
  const correction=launchTime===1?clearCamera(p,camera.position):0;
  // The lens can ride over a slope behind the owl. Follow that change
  // without snapping down at the instant the feet reach the ground.
  const rise=atan2(camera.position.y-p.y,hypot(camera.position.x-p.x,camera.position.z-p.z));
  const margin=lerp(min(gap+.015,.208),.185,divePan);
  const extra=max(0,rise-lerp(.34,margin,smoothstep(gameTime,.09,.56))-aim);
  if(tracking&&elapsed>0&&elapsed<.15)terrainPitch+=clamp(extra-terrainPitch,-3*elapsed,3*elapsed);
  else if(!tracking||moved)terrainPitch=extra;
  const pitch=aim+terrainPitch;
  const dir=lerp(.22,around+.242*sweep,launchTime)+correction;
  track.set(sin(dir)*cos(pitch),-sin(pitch),-cos(dir)*cos(pitch));
  camera.lookAt(track.add(camera.position));
  camera.rotateZ((dtBank*.138+sin(player.beat*.5)*.0036*player.strength)*wake);
  camera.fov=lerp(39,57+ctx.dive*9*wake-ctx.focus*6.+max(0,player.speed-10)*.41,launchTime);
  if(armPull>0)camera.fov=2*Math.atan(Math.tan(camera.fov*.5*RAD)/(1.-.85*armPull))/RAD;
  ctx.focusDistance=distance*(1.-armPull);ctx.blur=(1-launchTime)*.49;
}
// Draw the nearer wing in a fraction of a second before a close pass.
// Position and heading alone determine the pose, including in a replay.
function clearWings(player){
  const {x,y,z}=player.p,s=sin(player.yaw),c=cos(player.yaw);
  let left=0,right=0;
  for(const tree of nearby(x,z)){
    if(y>tree.y+tree.h+.63)continue;
    if(abs(tree.x-x)>6||abs(tree.z-z)>6)continue;
    ctx.stem(tree,y,stem);
    const dx=stem.x-x,dz=stem.z-z;
    const ahead=dx*s-dz*c;
    const side=dx*c+dz*s;
    const span=abs(side)-stem.y;
    if(ahead< -2.3||ahead>4.5||span>1.34*r)continue;
    const cover=smoothstep(ahead,-2.3,-.22)*(1.-smoothstep(ahead,.22,2.1+min(2.4,player.speed*.093)));
    const bend=cover*(1.-smoothstep(span,.44*r,1.34*r))*(1.-smoothstep(y-tree.y-tree.h,-.07,.63));
    const bias=smoothstep(side,-.46,.46);
    left=max(left,bend*(1.-.77*bias));right=max(right,bend*(.23+.77*bias));
  }
  return [left,right];
}
function poseFlight(player){
    const launch=smoothstep(gameTime,.11,.67),twist=smoothstep(gameTime,.055,.66);
    const roll=player.bank;
    const pull=player.recover,progress=player.strike;
    const opening=1.-smoothstep(gameTime,.0,.63);
    const limb=player.dive?smoothstep(progress,.62,.96):smoothstep(pull,.84,1.32);
    const clasp=player.carry?smoothstep(1.32-pull,.0,.075)*smoothstep(pull,.012,.225):0;
    b.position.copy(player.p);
    b.position.y+=r*launch*player.strength*.016*cos(player.beat+.065);
    b.rotation.set(player.pitch*launch,-player.yaw-1.93*(1.-twist),roll,'YXZ');
    const rest=headPose();
    const flare=player.dive?smoothstep(progress,.78,.987):smoothstep(pull,1.08,1.32);
    const beat=player.beat;
    const [foldLeft,foldRight]=clearWings(player);
    owl.pose({
      open:launch,phase:beat,flare,foldLeft,foldRight,
      strength:player.strength*launch,tuck:.87*ctx.dive*(1.-limb),
      roll:-roll,pitch:player.pitch,face:lerp(rest.face,player.gaze,twist),
      tilt:lerp(rest.tilt,player.nod,twist),dip:opening*rest.dip,
      blink:max(rest.blink*opening,player.dive?smoothstep(progress,.978,1.):smoothstep(pull,1.24,1.317)),
      fan:.93+abs(roll)*.48+.43*limb-.16*ctx.dive,
      grip:max(limb,(player.carry?.kind===2 ? .66 : .428)*clasp),clasp,large:player.carry?.kind===2
    });
}
function draw(dt){
  if(phase==='flight'||phase==='daybreak'&&dawnAge<.38){
    poseFlight(player);
    chaseCamera();
  } else lookFromTree();
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  prey.draw(player);
  if(state==='playing')hud.draw(player);
}

  return {reset,launch,update,draw,owl,player,prey,hud,recording,poseFlight,cameraCorrection};
}


// Short field recordings are decoded once. Ambience, wind and nearby sounds
// have independent dynamics so a small animal remains audible while gliding.
function createSoundscape(ac){
  const buffers=new Map(),beds=new Map();
  const gain=(parent,level=1)=>{
    const g=ac.createGain();g.gain.value=level;g.connect(parent);return g;
  };
  const compressor=ac.createDynamicsCompressor();
  compressor.threshold.value=-12;compressor.ratio.value=3.8;
  compressor.attack.value=.008;compressor.release.value=.21;
  const meter=ac.createAnalyser();
  compressor.connect(meter);meter.connect(ac.destination);
  const master=gain(compressor,0),field=gain(master,0),near=gain(master),wings=gain(master);
  const filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=15000;filter.Q.value=.56;
  filter.connect(field);
  const air=ac.createBiquadFilter();air.type='lowpass';air.Q.value=.32;air.frequency.value=1270;air.connect(field);
  const echo=ac.createDelay(1);echo.delayTime.value=.193;
  const feedback=gain(echo,.23);echo.connect(feedback);
  echo.connect(gain(master,.138));
  const reverberation=ac.createConvolver();
  const ir=ac.createBuffer(2,Math.round(ac.sampleRate*1.35),ac.sampleRate);
  const rng=sequence(3357);
  for(let c=0;c<2;c++){
    const a=ir.getChannelData(c);
    for(let i=0;i<a.length;i++)a[i]=(rng()*2-1)*pow(1-i/a.length,3.56)*min(1,i/632);
  }
  reverberation.buffer=ir;reverberation.connect(gain(master,.16));
  const move=(param,v,t=.1)=>param.setTargetAtTime(v,ac.currentTime,t);
  const loops=['evening','forest','cricket','frost','wind','water'];
  let alarm=0,nextOwl=9,wingCount=0,scuffle=0,echoAt=0,nightCall=false,sceneAge=0,listenAt=0;
  const spatial=new Map();
  // Map the valley into the listener's frame, with north at -Z. Bearing
  // follows the flight camera, independent of its automatic downward tilt.
  // Keep distance gain in the mixer so the same cues work on stereo output.
  function locate(node,animal,initial=false){
    const p=flight.player;
    const dx=animal.p.x-p.p.x,dz=animal.p.z-p.p.z;
    const s=sin(p.look),c=cos(p.look);
    const x=dx*c+dz*s,y=animal.p.y+.073-p.p.y,z=dz*c-dx*s;
    if(initial){
      node.positionX.value=x;node.positionY.value=y;node.positionZ.value=z;
    }else{
      move(node.positionX,x,.023);move(node.positionY,y,.023);move(node.positionZ,z,.023);
    }
  }
  function positionSound(animal,pan){
    if(animal&&ac.createPanner){
      const node=ac.createPanner();
      if(node.positionX){
        node.panningModel='HRTF';node.rolloffFactor=0;
        locate(node,animal,true);spatial.set(node,animal);
        return node;
      }
    }
    const node=ac.createStereoPanner();
    node.pan.value=clamp(pan,-1,1);
    return node;
  }
  const ready=Promise.all(Object.keys(media).filter(k=>k.startsWith('audio/')).map(async path=>{
    try{
      const key=path.slice(6);
      const bytes=assetBytes(path);
      const clip=await ac.decodeAudioData(bytes.buffer);
      buffers.set(key,clip);
      if(loops.includes(key)){
        const source=ac.createBufferSource(),pan=ac.createStereoPanner();
        const node=gain(key==='wind'?air:filter,0);
        source.buffer=clip;source.loop=true;source.connect(pan);pan.connect(node);
        source.start(0,clip.duration*rng()*.58);beds.set(key,{node,source,pan});
      }
    }catch(e){console.warn('Could not decode '+path,e.message);}
  }));
  function level(key,value,pan=0,speed=1){
    const b=beds.get(key);
    if(!b)return;
    move(b.node.gain,value,.29);move(b.pan.pan,pan,.21);move(b.source.playbackRate,speed,.17);
  }
  function clip(name,volume,pan=0,speed=1,options={}){
    const buffer=buffers.get(name);
    if(!buffer||_muted||volume<=.0001||settings.volume<=0)return;
    const {when=0,offset=0,span=buffer.duration-offset,attack=.009,release=.035,far=false,bus=near}=options;
    const start=ac.currentTime+when,stop=start+span/speed;
    const player=ac.createBufferSource(),pos=positionSound(options.animal,pan),env=gain(bus,0);
    player.connect(pos);pos.connect(env);
    player.buffer=buffer;player.playbackRate.value=speed;
    env.gain.setValueAtTime(0,start);
    env.gain.linearRampToValueAtTime(volume,start+min(attack,(stop-start)*.32));
    env.gain.setValueAtTime(volume,max(start+attack,stop-release));
    env.gain.linearRampToValueAtTime(0,stop);
    if(far)env.connect(reverberation);
    player.start(start,offset,span);player.stop(stop+.04);
    player.onended=()=>{spatial.delete(pos);player.disconnect();pos.disconnect();env.disconnect();};
  }
  // A soft struck tone with a faint inharmonic overtone and a long valley echo.
  function note(frequency,amplitude,duration,delay=0,end=1,pan=0){
    if(_muted||settings.volume<=0)return;
    const t=ac.currentTime+delay,at=t+min(.045,duration*.16);
    const stereo=ac.createStereoPanner();stereo.pan.value=pan;
    stereo.connect(master);stereo.connect(echo);stereo.connect(reverberation);
    for(const [harmonic,strength] of [[1,1],[2.008,.127],[2.973,.074]]){
      const s=ac.createOscillator(),g=gain(stereo,0);
      s.frequency.setValueAtTime(frequency*harmonic,t);
      s.frequency.exponentialRampToValueAtTime(frequency*harmonic*end,t+duration);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amplitude*strength,at);
      g.gain.exponentialRampToValueAtTime(.00001,t+duration);
      s.connect(g);s.start(t);s.stop(t+duration+.01);
      s.onended=()=>{s.disconnect();g.disconnect();};
    }
  }
  function effect(name,quantity=1){
    switch(name){
      case 'replay':
        clip('sweep',.205,-.13,.49,{attack:.38,release:.47,far:true});
        break;
      case 'touchdown':
        clip(region?'snow':'rustle',.44,.08,.61,{span:.68,release:.35});
        clip('wing',.27,-.14,.57,{offset:.66,span:.61,when:.22});
        break;
      case 'launch':
        clip('sweep',.28,-.11,.86,{far:true});clip('wing',.21,.19,.98,{offset:.3,span:.68});
        break;
      case 'dive':
        clip('sweep',.19,.06,.54,{attack:.28,release:.33});
        note(111,.044,.84,0,.45);
        break;
      case 'lock':
        if(ac.currentTime<alarm)return;
        alarm=ac.currentTime+1.65;
        note(739.99,.024,.44);note(1108.73,.015,.62,.082);
        break;
      case 'listen':
        note(277.18,.037,.69,0,1.26,-.26);note(415.3,.026,.77,.09,1.26,.26);
        break;
      case 'catch':{
        const pitch=[369.99,440.,554.37,659.26,739.99][min(4,quantity-1)];
        clip(region?'snow':'rustle',.41,.034,.99,{span:.56,release:.18});
        clip('wing',.33,.13,.74,{offset:.76,span:.57,when:.08});
        note(pitch,.075,1.43,.05,1,-.1);note(1.5*pitch,.052,1.46,.155,1,.11);
        if(quantity>1)note(pitch*2,.035,1.23,.281,1,.25);
        break;
      }
      case 'miss':
        clip(region?'snow':'rustle',.235,-.13,.91,{span:.49,release:.17});
        note(196,.044,.76,.02,.73);
        break;
      case 'stage':
        note(293.66,.059,1.71,0,1,-.26);note(440,.049,1.68,.16,.991,.27);
        break;
      case 'tick':note(554.365,.018,.19,0,.996);break;
      case 'end':{
        const chord=score?[220,329.63,440,554.365,659.26]:[220,329.63,415.3,293.66];
        chord.forEach((f,i)=>note(f,.068-i*.006,3.96-i*.14,i*.237,1,(i-2)*.18));
        break;
      }
      case 'location':
        note(region?493.88:369.99,.039,.66,0,1,region?.17:-.17);
        break;
    }
  }

  function wing(strength){
    const flip=++wingCount%2===0?-1:1;
    clip('wing',.055+.103*strength,flip*.24,.78+.28*rng(),{offset:rng()*1.32,span:.247,attack:.07,release:.077,bus:wings});
  }
  function rustle(animal,loudness,pan){
    const f=world.focus;
    if(ac.currentTime<scuffle || loudness<.05)return;
    scuffle=ac.currentTime+.11;
    const hare=animal.kind===2;
    const volume=(.078+f*.53)*loudness*(hare?1.23:1)*(.81+.19*min(1,animal.speed));
    const winter=world.snow;
    clip(winter?'snow':'rustle',volume,pan,.88+rng()*.48,{animal,offset:winter?0:rng()*3.9,span:.25+rng()*.31,attack:.038,release:.112});
    if(!hare&&rng()>.79)clip('squeak',volume*.56,pan,1.03+rng()*.24,{animal,span:.51,when:.083});
  }
  function begin(){
    nightCall=false;sceneAge=0;nextOwl=18+rng()*9;listenAt=scuffle=alarm=0;
    note(164.81,.072,2.61,0,1,-.29);note(246.94,.053,2.16,.18,1,.18);note(329.63,.051,2.65,.34);
  }
  function update(){
    const worldView=sceneMode==='world';
    const highlight=state==='replay'&&replay.playing;
    const playing=state==='playing'&&worldView||highlight;
    const stopped=document.hidden||_muted||settings.volume===0||renderer.getContext().isContextLost();
    const menu=state==='title'||sceneMode==='globe';
    const pause=state==='paused'||state==='options'||state==='help'||state==='photo';
    const inAir=playing&&phase==='flight'||highlight;
    const f=inAir?world.focus:0;
    const snow=region===1;
    const current=ac.currentTime;
    if(current-echoAt<.044&&!stopped)return;
    const delta=min(.11,current-echoAt);echoAt=current;
    const musicLevel=pow(settings.volume*.01,1.37);
    move(master.gain,stopped?0:musicLevel*(pause?.31:1),stopped?.012:.039);
    move(field.gain,menu?0:playing?1:pause?.13:.42,.233);
    move(near.gain,playing?1:0,.092);move(wings.gain,playing?1-f*.87:0,.12);
    move(filter.frequency,lerp(14900,1130,pow(f,.5)),.1);
    if(menu)return;
    const p=highlight?replay.player:flight.player;
    const rush=inAir?sat((p.speed-5)/13):0;
    const dive=inAir&&p.dive?sin(p.strike*PI):0;
    const wind=(snow?.12:.049)+rush*.243+dive*.33;
    move(air.frequency,538+1109*rush+460*dive,.093);
    level('wind',wind*(1-.84*f),-.21*p.bank,.74+rush*.42);
    level('evening',(1-night)*(snow?.064:.29));
    level('forest',snow?0:.073+.122*night);
    level('frost',snow?.255:0);
    level('cricket',snow?0:.112*night);
    const land=world.land,dist=land.waterDist(p.p.x,p.p.z);
    const side=clamp((land.creek(p.p.z)-p.p.x)*cos(p.yaw)/17,-1,1);
    const close=exp(-max(0,dist)*.117-max(0,p.p.y)*.098);
    level('water',snow?0:close*.62,side*.74);
    if(!playing||highlight)return;
    if(inAir){
      for(const [node,animal] of spatial)if(animal.alive)locate(node,animal);
      // Hearing a rustle immediately on listening is useful even when the
      // animal is hidden behind the owl. Running feet recur more often.
      const q=p.target||p.nearest||p.guide;
      if(f<.22)listenAt=current;
      if(f>.57&&q?.alive&&!p.dive&&current>=listenAt&&current>=scuffle){
        rustle(q,.29+.71*sat(1.-q.distance/88),sin(q.angle));
        listenAt=current+1.61-.79*sat(q.speed*.43)+.23*rng();
      }
    }
    sceneAge+=delta;
    if(!nightCall&&night>.66){
      nightCall=true;
      clip('hoot',.246,.36,snow?.89:1.04,{far:true,release:.48});
    }
    if(sceneAge>nextOwl){
      nextOwl=sceneAge+22+rng()*24;
      clip(snow?'hoot':'barred',.082+rng()*.063,rng()>.5?.72:-.72,.86+rng()*.24,{far:true,attack:.3,release:.71});
    }
  }
  return {ready,buffers,beds,ac,meter,master,near,begin,update,effect,rustle,wing};
}


// Compose a still around the frozen pose. The hunt clock, particles and
// animal animation stay fixed, and the game camera resumes from its own pose.
function makePhotoMode(){
  const canvas=renderer.domElement;
  const pivot=new V3(),offset=new V3(),right=new V3(),up=new V3(),sample={};
  const frame=$('photo'),status=$('shutter'),range=$('aperture');
  let from='playing',drag=null,yaw=0,pitch=0,distance=1,timer=0;
  let focused=false,pending=false,exposures=0,settleAt=0;
  const focalPoint=new V3(),origin=new V3(),ray=new V3();
  const saveButton=frame.querySelector('[data-cmd=save-photo]');
  const sampleCount=32;
  const useLens=()=>settings.quality==='ultra'&&world.canAccumulate;
  const home={};
  function reset(){
    if(pending)return;
    focused=false;
    offset.copy(home.camera).sub(pivot);
    yaw=atan2(offset.x,offset.z);
    pitch=atan2(offset.y,hypot(offset.x,offset.z));
    distance=offset.length();
    // The chase lens moves in close during a dive. Leave enough room
    // for the nearer primary feathers as the photographer orbits.
    if(phase==='flight'||from==='replay'){
      distance=max(distance,1.88*flight.owl.size*max(1,1.04/camera.aspect));
    }
    range.value=home.blur;
    offset.set(0,0,0);
    invalidate();
  }
  function begin(){
    if(sceneMode!=='world'||!world?.ready||!['playing','paused','replay'].includes(state))return;
    from=state;
    home.camera=camera.position.clone();
    home.blur=Math.round(max(.21,world.blur)*100);
    pivot.copy(flight.owl.bird.position);
    if(phase!=='flight'&&from!=='replay')pivot.y+=.043*flight.owl.size;
    frame.classList.remove('clean');
    status.textContent='';
    reset();
    show('photo');
  }
  function close(){
    drag=null;document.body.classList.remove('isDragging');
    queue(false);world.discardPhoto();
    if(document.activeElement!==document.body)document.activeElement?.blur();
    show(from);
  }
  function draw(){
    const x=distance*sin(yaw)*cos(pitch),y=distance*sin(pitch),z=distance*cos(yaw)*cos(pitch);
    camera.position.set(x,y,z).add(pivot);
    const eye=camera.position;
    eye.y=max(eye.y,max(0,world.surface(eye.x,eye.z,sample).y)+.2);
    camera.up.copy(Y);camera.lookAt(pivot);camera.updateMatrixWorld();
    right.setFromMatrixColumn(camera.matrixWorld,0);
    up.setFromMatrixColumn(camera.matrixWorld,1);
    eye.addScaledVector(right,offset.x).addScaledVector(up,offset.y);
    eye.y=max(eye.y,max(0,world.surface(eye.x,eye.z,sample).y)+.14);
    camera.fov=phase==='flight'||from==='replay'?51:38;
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    const depth=-ray.copy(focused?focalPoint:pivot).applyMatrix4(camera.matrixWorldInverse).z;
    world.focusDistance=depth>camera.near?depth:distance;
    world.blur=Number(range.value)*.01;
    exposures=0;settleAt=performance.now()+135;
    if(from==='replay')replay.drawPrey();
    else flight.prey.draw(flight.player);
  }
  function notice(msg){
    status.textContent=msg;clearTimeout(timer);
    timer=setTimeout(()=>status.textContent='',2020);
  }
  function focusAt(x,y){
    // Resolve the centre ray first so a previous lens sample can't pick
    // through the outline of a feather or a branch.
    draw();world.render();
    const depth=world.pickDepth(x,y);
    ray.set(2*x-1,2*y-1,.5).applyMatrix4(camera.projectionMatrixInverse);
    focalPoint.copy(ray).multiplyScalar(-depth/ray.z).applyMatrix4(camera.matrixWorld);
    focused=true;
    notice(depth>1000?'Focus at infinity':'Focus  ·  '+depth.toFixed(depth<10?2:1)+' m');
    invalidate();
  }
  function queue(value){
    pending=value;
    range.disabled=saveButton.disabled=value;
    saveButton.textContent=value?'Rendering…':'Save photo';
  }
  // Low-discrepancy samples of a circular lens and the area of each pixel.
  // A parallel camera offset plus an off-axis projection keeps every point
  // on the focal plane stationary. Near and distant geometry moves in
  // opposite directions, including highlights, reflections and occlusions.
  function radicalInverse(n,base){
    let v=0;
    for(let f=1/base;n>0;f/=base){
      v+=(n%base)*f;n=Math.floor(n/base);
    }
    return v;
  }
  function refine(){
    if(!useLens()||exposures>=sampleCount||!pending&&(drag||performance.now()<settleAt))return;
    const i=exposures+1;
    const angle=TAU*radicalInverse(i,3);
    const focus=world.focusDistance;
    const lensRadius=2*Math.tan(camera.fov*RAD*.5)*min(distance,focus)*world.blur*.004;
    const radius=lensRadius*sqrt(radicalInverse(i,2));
    const dx=radius*cos(angle),dy=radius*sin(angle);
    origin.copy(camera.position);
    camera.position.addScaledVector(right,dx).addScaledVector(up,dy);
    const proj=camera.projectionMatrix.elements;
    proj[8]=-proj[0]*dx/focus+(2*radicalInverse(i,5)-1)/canvas.width;
    proj[9]=-proj[5]*dy/focus+(2*radicalInverse(i,7)-1)/canvas.height;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    try{world.render(i);}
    finally{
      camera.position.copy(origin);camera.updateProjectionMatrix();camera.updateMatrixWorld();
    }
    exposures=i;
    if(pending&&i===sampleCount)download();
    return true;
  }
  function save(){
    if(pending)return;
    if(useLens()){
      if(exposures<sampleCount||dirty){
        queue(true);return;
      }
      world.showPhoto(exposures);
    }else {draw();world.render();}
    download();
  }
  function download(){
    // Read in the same turn as the final render. Normal play never needs
    // preserveDrawingBuffer or a copy of a completed frame.
    queue(false);
    const name='Noctua-'+place.name.replace(' ','-')+'-'+Date.now()+'.png';
    canvas.toBlob(blob=>{
      if(!blob){notice('Could not capture this frame');return;}
      const url=URL.createObjectURL(blob);
      const link=document.createElement('a');
      link.href=url;link.download=name;link.click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
      notice('Photo captured');
    },'image/png');
  }
  function input(){
    if(wasPressed('pause')||wasPressed('photo'))close();
    else if(wasPressed('help'))frame.classList.toggle('clean');
    else if(wasPressed('action'))save();
    else if(_pressed.has('Digit0'))reset();
  }
  canvas.addEventListener('pointerdown',event=>{
    if(state!=='photo'||pending||event.button===1)return;
    canvas.setPointerCapture(event.pointerId);
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,moved:0,pan:event.button===2||event.shiftKey};
    document.body.classList.add('isDragging');
  });
  canvas.addEventListener('pointermove',event=>{
    if(state!=='photo'||pending||!drag||drag.id!==event.pointerId)return;
    const dx=(event.clientX-drag.x)/innerHeight,dy=(event.clientY-drag.y)/innerHeight;
    drag.x=event.clientX;drag.y=event.clientY;
    drag.moved+=hypot(dx,dy)*innerHeight;
    if(drag.pan){
      offset.x=clamp(offset.x-dx*distance,-1.6,1.6);
      offset.y=clamp(offset.y+dy*distance,-.96,.96);
    }else{
      yaw-=dx*4.6;pitch=clamp(pitch+dy*3.5,-1.27,1.45);
    }
    invalidate();
  });
  canvas.addEventListener('pointerup',event=>{
    if(state==='photo'&&!pending&&drag&&drag.id===event.pointerId&&!drag.pan&&drag.moved<4)
      focusAt(event.clientX/innerWidth,1.-event.clientY/innerHeight);
  });
  canvas.addEventListener('lostpointercapture',()=>{
    drag=null;document.body.classList.remove('isDragging');
  });
  canvas.addEventListener('wheel',event=>{
    if(state!=='photo'||pending)return;
    event.preventDefault();
    distance=clamp(distance*exp(event.deltaY*.00104),.39*flight.owl.size,6.1);
    invalidate();
  },{passive:false});
  range.addEventListener('input',invalidate);
  range.addEventListener('change',()=>range.blur());
  return {begin,draw,input,save,close,reset,refine};
}

// Only record dives and the first second of recovery. Reuse two fixed-size
// buffers so the cost stays bounded even if a player dives continuously.
function makeRecording(player,prey,ctx){
  const stride=19+herdSize*10,capacity=440;
  function clip(){return {data:new Float32Array(stride*capacity),point:new V3()};}
  const first=clip(),second=clip();
  let best=null,current=null;
  function reset(){best=current=null;}
  function begin(){
    current=best===first?second:first;
    Object.assign(current,{count:0,hit:null,points:0,start:gameTime,time:ctx.time,animal:-1,
      target:player.dive.target?.id??-1,heading:player.yaw,prints:null});
  }
  function caught(animal,points){
    if(!current||best&&points<=best.points){current=null;return;}
    current.hit=current.count;
    current.point.copy(player.p);
    current.points=points;current.animal=animal.id;current.name=animal.name;
    current.heading=atan2(player.p.x-current.data[0],current.data[2]-player.p.z);
    best=current;
  }
  function sample(){
    if(!current)return;
    const clip=current;
    const {p}=player;
    if(clip.hit===clip.count)clip.prints=prey.tracks?.capture();
    let i=clip.count*stride;
    const d=clip.data;
    d[i++]=p.x;d[i++]=p.y;d[i++]=p.z;d[i++]=player.yaw;d[i++]=player.pitch;
    d[i++]=player.bank;d[i++]=player.beat;d[i++]=player.strength;d[i++]=player.strike;
    d[i++]=player.recover;d[i++]=ctx.dive;d[i++]=player.gaze;d[i++]=player.nod;
    d[i++]=player.speed;d[i++]=ctx.focus;d[i++]=player.look;
    d[i++]=player.tilt;d[i++]=player.vy;d[i++]=player.alt;
    for(const a of prey.pool){
      d[i++]=a.alive?1:0;
      d[i++]=a.p.x;d[i++]=a.p.y;d[i++]=a.p.z;d[i++]=a.yaw;
      d[i++]=a.stride;d[i++]=a.speed;d[i++]=a.scale;d[i++]=a.tint;d[i++]=a.kind;
    }
    clip.count++;
    if(clip.count>=capacity||clip.hit!==null&&clip.count-clip.hit>124)current=null;
  }
  return {reset,begin,caught,missed:()=>{current=null;},sample,stride,get best(){return best;}};
}

// Replay poses are reconstructed separately from the live simulation. Seeking
// never runs an AI update, advances a random stream or changes the score.
function makeReplay(){
  const player={p:new V3()};
  const animals=Array.from({length:herdSize},()=>({p:new V3()}));
  const cameraTarget=new V3(),side=new V3(),ahead=new V3(),sample={};
  const slider=$('scrub'),control=$('playReplay'),panel=$('replay');
  let clip=null,index=0,playing=false,dayTime=0;
  const atEnd=()=>clip&&index>=clip.count-1;
  function sync(){
    const label=playing?'Pause':atEnd()?'Replay':'Play';
    control.setAttribute('aria-label',label);
    control.title=label+' (Space)';
    control.querySelector('use').setAttribute('href',playing?'#i-pause':atEnd()?'#i-reset':'#i-play');
    slider.value=index;
  }
  function read(){
    const a=Math.floor(index),b=min(a+1,clip.count-1);
    const stride=flight.recording.stride,u=index-a;
    let i=a*stride,j=b*stride;
    const d=clip.data;
    function next(){return lerp(d[i++],d[j++],u);}
    const p=player;
    p.p.set(next(),next(),next());
    p.yaw=next();p.pitch=next();p.bank=next();p.beat=next();
    p.strength=next();p.strike=next();p.recover=next();world.dive=next();
    p.gaze=next();p.nod=next();p.speed=next();world.focus=next();
    p.look=next();p.tilt=next();p.vy=next();p.alt=next();
    for(const animal of animals){
      animal.alive=d[i]>.5;
      const jump=d[i]!==d[j]||d[i+9]!==d[j+9]||abs(d[i+1]-d[j+1])+abs(d[i+3]-d[j+3])>2;
      const t=jump?0:u;
      const get=k=>lerp(d[i+k],d[j+k],t);
      animal.p.set(get(1),get(2),get(3));
      animal.yaw=get(4);animal.stride=get(5);animal.speed=get(6);
      animal.scale=get(7);animal.tint=get(8);animal.kind=d[i+9];
      i+=10;j+=10;
    }
    p.dive=index<clip.hit?{target:animals[clip.animal]}:null;
    p.carry=index>=clip.hit?animals[clip.animal]:null;
    world.replayTime=clip.start+index*STEP;
    world.time=clip.time+index*STEP;
    night=1;world.flash=0;
  }
  // Evaluate both orbits before playback. Each sample can stay at its
  // current offset or move one angular step. Work backwards from the
  // cheapest final position to get a continuous, seekable camera path.
  const spacing=4,bands=37,interval=.064;
  let path,aspect;
  function field(t){
    const delta=(t-clip.hit)*STEP,scale=flight.owl.size;
    const near=1.-smoothstep(abs(delta),.02,.74);
    const progress=smoothstep(delta,-1.02,1.025);
    // Start the last turn before the first recovery downstroke.
    const pass=smoothstep(delta,-.227,.115)*(1.-smoothstep(delta,.27,.91));
    const angle=reduced()?2.44:lerp(.42,2.68,progress)+.34*pass;
    const radius=(1.79+.54*near+.38*(1.-progress))*scale*clamp(1.56/camera.aspect,1,1.86);
    const height=scale*(lerp(1.27,.383,smoothstep(delta,-1.05,-.025))+.16*smoothstep(delta,.21,.83));
    return {angle,radius,height,near,delta};
  }
  // Positive levels raise the camera on an arc. Negative levels pull
  // the lens in through a narrow opening without hiding the owl's feet.
  // The field of view compensates for the change in viewing distance.
  function boom(f,lift){
    const base=atan2(f.height,f.radius);
    const tilt=lerp(base,1.305,max(0,lift));
    const distance=hypot(f.radius,f.height);
    const scale=lerp(1,max(.608,1.49*flight.owl.size/distance),max(0,-lift));
    return {radius:cos(tilt)*distance*scale,height:sin(tilt)*distance*scale,scale};
  }
  function viewpoint(eye,p,arm,angle){
    eye.copy(p).addScaledVector(side,arm.radius*sin(angle)).addScaledVector(ahead,-arm.radius*cos(angle));
    eye.y+=arm.height;
  }
  function planOrbit(){
    aspect=camera.aspect;
    ahead.set(sin(clip.heading),0,-cos(clip.heading));
    side.set(cos(clip.heading),0,sin(clip.heading));
    const n=Math.ceil((clip.count-1)/spacing)+1,middle=(bands-1)/2;
    const p=new V3(),eye=new V3();
    const shots=Array.from({length:n},(_,i)=>{
      const t=min(i*spacing,clip.count-1);
      const at=t*flight.recording.stride,f=field(t);
      // Follow the original animal on approach and the feet on lift-off.
      const q=at+19+10*clip.animal,d=clip.data;
      const aim=new V3().fromArray(d,q+1);
      aim.y+=d[q+7]*(d[q+9]===2?.151:.086);
      const lift=smoothstep(f.delta,.006,.069);
      aim.lerp(new V3(d[at],d[at+1]-.185*flight.owl.size,d[at+2]),lift);
      return {f,at,aim,time:clip.time+t*STEP};
    });
    // A log can pass between the camera and the animal even when
    // both endpoints are clear. Check the full ray around contact.
    function obstruction(aim,f){
      if(f.delta<-.19||f.delta>.22)return 0;
      let depth=0;
      const half=.144*flight.owl.size/max(1.2,hypot(eye.x-aim.x,eye.z-aim.z));
      const dx=(aim.z-eye.z)*half,dz=(eye.x-aim.x)*half;
      for(let k=1;k<=13;k++){
        const u=k/14,x=lerp(aim.x,eye.x,u),z=lerp(aim.z,eye.z,u);
        const h=world.solidHeight(x,z);
        const y=lerp(aim.y,eye.y,u);
        if(h<y-.43)continue;
        const w=1.-.61*u;
        const side=max(world.solidHeight(x+dx*w,z+dz*w),world.solidHeight(x-dx*w,z-dz*w));
        depth=max(depth,max(h+.052,side+.014)+u*.152-y);
      }
      return depth;
    }
    // Most catches have an unobstructed view from one side.
    for(const sign of [1,-1]){
      const clear=shots.every(({at,f,time,aim})=>{
        p.fromArray(clip.data,at);
        viewpoint(eye,p,f,f.angle*sign);
        if(abs(f.delta)<.08&&world.footing(eye.x,eye.z,sample).y+.29>eye.y)return false;
        return !obstruction(aim,f)&&flight.cameraCorrection(p,eye,.43,time)===0;
      });
      if(clear){
        path={sign,turn:new Float32Array(n),lift:new Float32Array(n)};
        return;
      }
    }
    // At each point the camera can stay put, bank one angular step in
    // either direction or rise or fall one level. A diagonal costs both.
    const home=5,levels=home+11,size=bands*levels,link=new Uint16Array(n*size);
    const offset=k=>(k-home)/(k<home?home:10);
    let last=new Float32Array(size),next=new Float32Array(size),best=Infinity;
    for(const sign of [1,-1]){
      last.fill(0);
      for(let i=0;i<n;i++){
        const {f,at,time,aim}=shots[i];
        p.fromArray(clip.data,at);
        const near=f.near*f.near;
        const turn=angleDiff(clip.heading,clip.data[at+3]);
        const stroke=smoothstep(f.delta,-.14,.047)*(1.-smoothstep(f.delta,.274,.442));
        const hit=1.-smoothstep(abs(f.delta),.017,.11);
        for(let level=0;level<levels;level++){
          const lift=offset(level),arm=boom(f,lift);
          const rise=max(0,lift),pull=max(0,-lift);
          const heightCost=rise*rise*(.74+9.5*near)+pull*pull*(1.16+1.74*near);
          for(let j=0;j<bands;j++){
            const bias=(j-middle)*interval,id=level*bands+j;
            viewpoint(eye,p,arm,f.angle*sign+bias);
            const blocked=abs(flight.cameraCorrection(p,eye,.43,time));
            let prev=id,cost=last[id];
            for(let a=max(level-1,0);a<=min(level+1,levels-1);a++){
              for(let b=max(j-1,0);b<=min(j+1,bands-1);b++){
                const from=a*bands+b;
                const value=last[from]+(a===level?0:.38)+(b===j?0:.28);
                if(value<cost){prev=from;cost=value;}
              }
            }
            // During the first downstroke a high or trailing camera can
            // put the primary feathers between the lens and the talons.
            const behind=max(0,1.97-abs(f.angle*sign+bias+turn));
            const bank=hit?max(0,world.footing(eye.x,eye.z,sample).y+.32-eye.y)/arm.radius:0;
            const stone=obstruction(aim,f);
            const occlusion=stone*(115.+730.*stone)+stroke*(behind*behind*27+rise*rise*19)
              +hit*(behind*behind*68+rise*rise*72+bank*bank*112);
            next[id]=cost+bias*bias*(1.+2.6*near)+heightCost+occlusion+blocked*(1270+62500*blocked);
            link[i*size+id]=prev;
          }
        }
        [last,next]=[next,last];
      }
      const score=Math.min(...last);
      if(score>=best)continue;
      best=score;
      const rotation=new Float32Array(n),elevation=new Float32Array(n);
      let id=last.indexOf(score);
      for(let i=n-1;i>=0;i--){
        rotation[i]=(id%bands-middle)*interval;
        elevation[i]=offset(Math.floor(id/bands));
        id=link[i*size+id];
      }
      const smooth=route=>{
        const curve=new Float32Array(n);
        for(let i=0;i<n;i++){
          for(let k=-2;k<=2;k++)curve[i]+=route[clamp(i+k,0,n-1)]*(3-abs(k))/9;
        }
        return curve;
      };
      path={sign,turn:smooth(rotation),lift:smooth(elevation)};
    }
  }
  function compose(){
    if(camera.aspect!==aspect)planOrbit();
    const p=player.p,f=field(index),{delta,near}=f;
    const t=index/spacing,i=Math.floor(t);
    const value=curve=>lerp(curve[i],curve[min(i+1,curve.length-1)],t-i);
    const arm=boom(f,value(path.lift));
    viewpoint(camera.position,p,arm,path.sign*f.angle+value(path.turn));
    const floor=world.footing(camera.position.x,camera.position.z,sample);
    camera.position.y=max(camera.position.y,max(0,floor.y)+.32);
    cameraTarget.copy(p);
    cameraTarget.addScaledVector(ahead,.42*(1.-smoothstep(delta,-.21,.025)));
    cameraTarget.y+=.085-.35*(1.-smoothstep(delta,-.86,-.053))+.031*near;
    if(player.dive){
      const q=player.dive.target;
      const align=(1.-smoothstep(q.p.distanceTo(p),1.,3.1))*(reduced()?.45:.38)*smoothstep(-delta,.002,.073);
      cameraTarget.lerp(q.p,align);
      cameraTarget.y+=align*.13;
    }
    camera.up.copy(Y);camera.lookAt(cameraTarget);
    // A steady wider lens keeps a steep approach in frame without
    // a compensating zoom when reduced motion is selected.
    const lens=reduced()?52:lerp(48,38.5,near);
    camera.fov=2*Math.atan(Math.tan(lens*RAD*.5)/arm.scale)/RAD;
    camera.updateProjectionMatrix();camera.updateMatrixWorld();
    world.focusDistance=camera.position.distanceTo(p);
    world.blur=.18+.34*near;
  }
  function play(){
    if(atEnd())index=0;
    playing=!playing;
    sync();invalidate();
  }
  function begin(){
    if(state!=='won'||!flight?.recording.best)return;
    clip=flight.recording.best;
    dayTime=world.time;planOrbit();
    index=0;playing=true;
    slider.max=clip.count-1;
    if(clip.prints)flight.prey.tracks.restore(clip.prints);
    $('replayName').textContent=clip.name+'  ·  +'+word(clip.points);
    $('replayHit').style.left=100*clip.hit/(clip.count-1)+'%';
    panel.classList.remove('clean');
    $('curtain').style.opacity=0;
    show('replay');sync();
    audio?.effect('replay');
  }
  function close(){
    playing=false;world.replayTime=null;world.time=dayTime;
    world.dive=world.focus=world.flash=0;
    dawnAge=max(dawnAge,5.1);night=.044;
    $('over').classList.add('instant');show('won');
  }
  function stop(){playing=false;sync();invalidate();}
  function seek(v){index=clamp(v,0,clip.count-1);stop();}
  function input(){
    if(wasPressed('pause')||_pressed.has('KeyR'))close();
    else if(wasPressed('action'))play();
    else if(wasPressed('photo')){stop();photo.begin();}
    else if(wasPressed('help'))panel.classList.toggle('clean');
    else if(wasPressed('left'))seek(index-12);
    else if(wasPressed('right'))seek(index+12);
  }
  slider.addEventListener('input',()=>seek(+slider.value));
  slider.addEventListener('change',()=>slider.blur());
  slider.addEventListener('pointerdown',stop);
  function drawPrey(){flight.prey.draw(player,animals);}
  function draw(dt){
    if(playing){
      const distance=abs(index-clip.hit)*STEP;
      const rate=.172+.424*smoothstep(distance,.062,.76);
      const before=index;
      index=min(clip.count-1,index+dt*rate/STEP);
      if(before<clip.hit&&index>=clip.hit)audio?.effect('touchdown');
      if(atEnd())playing=false;
      sync();
    }
    read();
    world.draw(0);
    world.replayDebris(clip.point,(index-clip.hit)*STEP);
    flight.poseFlight(player);
    compose();drawPrey();
  }
  return {player,begin,close,draw,drawPrey,input,play,stop,get playing(){return playing;}};
}

let sceneMode='globe',phase='intro',gameTime=0,night=0;
let world=null, flight=null, audio=null, intro=0, dawnAge=0;
let dirty=true,loading=null,quickStart=false,skipNightfall=false;
const invalidate=()=>{dirty=true;};
const photo=makePhotoMode();
const replay=makeReplay();
const getPanel = key=>document.querySelector('[data-cmd="'+key+'"]');
function muteGame() {
  _muted=!_muted;saved.set('muted',_muted);syncMute();
}
function syncMute() {
  const b=getPanel('mute');
  b.title=(_muted?'Unmute':'Mute')+' (M)';b.setAttribute('aria-label',_muted?'Unmute':'Mute');
  b.querySelector('use').setAttribute('href',_muted?'#i-muted':'#i-volume');
}
let displayChange=0;
function finishDisplayChange(){
  if(!displayChange)return;
  clearTimeout(displayChange);displayChange=0;invalidate();
}
function fullscreen() {
  if(!inVibes&&!document.fullscreenEnabled)return;
  if(world?.ready&&sceneMode==='world'){
    // Chromium can grow its compositing surfaces before firing resize.
    // Submit deletions before asking it to change display size, then
    // redraw at the new size. The timeout also covers a host with no
    // fullscreen support or a display that is already the same size.
    world.releaseFrame();
    clearTimeout(displayChange);
    displayChange=setTimeout(finishDisplayChange,320);
    invalidate();
  }
  if(inVibes){
    window.parent.postMessage({type:'vibes:fullscreen'},document.referrer?new URL(document.referrer).origin:'*');
    return;
  }
  if (document.fullscreenElement) document.exitFullscreen().catch(finishDisplayChange);
  else document.documentElement.requestFullscreen().catch(finishDisplayChange);
}
function openDialog(name) {
  if(state==='playing') show('paused');
  if(!['help','options'].includes(state)) _helpFrom=state;
  show(name);
  if(name==='options')displayRenderer();
}
function displayRenderer(){
  const gl=renderer.getContext();
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  const adapter=String(gl.getParameter(info?.UNMASKED_RENDERER_WEBGL??gl.RENDERER)||'');
  const name=adapter.replace(/^ANGLE \([^,]+, /,'').replace(/, (?:OpenGL|Vulkan|Direct3D|Metal).+$/,'');
  const slow=/swiftshader|llvmpipe|lavapipe|softpipe|software rasterizer/i.test(name);
  $('renderDevice').textContent=slow?'Software rendering detected. Enable hardware acceleration for smoother flight.':name;
  $('renderDevice').title=adapter;
  displayResolution();
}
function displayResolution(){
  const sensor=renderer.domElement;
  const live=world?.resolution.live;
  const maximum=sensor.width+' × '+sensor.height;
  const scaled=live&&(live.width!==sensor.width||live.height!==sensor.height);
  $('renderSize').textContent=scaled?'Flight '+live.width+' × '+live.height+'  ·  Photos '+maximum:'WebGL 2  ·  '+maximum;
}
function act(cmd) {
  if(!ready)return;
  _unlockSound();
  switch(cmd) {
    case 'start':case 'restart':startRound();break;
    case 'atlas':goHome();break;
    case 'leave':if(inVibes)history.back();else goHome();break;
    case 'skip':advance();break;
    case 'pause':show('paused');break;
    case 'resume':show('playing');break;
    case 'mute':muteGame();break;
    case 'settings':openDialog('options');break;
    case 'guide':openDialog('help');break;
    case 'close':show(_helpFrom);break;
    case 'fullscreen':fullscreen();break;
    case 'photo':if(state==='replay')replay.stop();photo.begin();break;
    case 'replay':replay.begin();break;
    case 'play-replay':replay.play();break;
    case 'exit-replay':replay.close();break;
    case 'reset-photo':photo.reset();break;
    case 'save-photo':photo.save();break;
    case 'exit-photo':photo.close();break;
  }
}
function goHome() {
  loading=null;
  world?.dispose();
  world=flight=null;
  globe.visible=true;
  introZoom=0;sceneMode='globe';
  document.body.classList.remove('scenic');
  $('curtain').style.opacity=0;$('title').style.opacity=1;
  selectPlace(region,true);show('title');
}
function screenInput(code) {
  if(code==='KeyR'&&state==='won'&&dawnAge>.81){replay.begin();return true;}
  if(state==='title'&&code==='KeyG'){setQuality(settings.quality==='ultra'?'regular':'ultra');return true;}
  if(state==='title'&&['KeyA','KeyD','KeyW','KeyS','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Digit1','Digit2'].includes(code)){
    selectPlace(code==='Digit1'?0:code==='Digit2'?1:1-region);return true;
  }
  if(code==='KeyG' && (state==='won'||state==='over')){goHome();return true;}
  return false;
}
function build() {
  globe = makeGlobe();
  prepareTerrain();
  selectPlace(region,true);
  syncMute();syncQuality();
  $('reload').addEventListener('click',()=>location.reload());
  $('lowMemory').addEventListener('click',()=>{
    saved.set('settings',{...settings,quality:'regular'});
    location.reload();
  });
  let lastReset=-Infinity,reduceLoad=false;
  renderer.domElement.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    frameQueue.reset();deferredTime=0;
    const now=performance.now();
    reduceLoad=settings.quality==='ultra'&&now-lastReset<60000;
    lastReset=now;
    $('lowMemory').hidden=settings.quality==='regular';
    if(state==='photo')photo.close();
    if(state==='playing')show('paused');
    if(state==='replay')replay.stop();
    $('recovery').classList.add('show');
    // Drop disposal callbacks tied to the lost context before Three
    // recreates its caches. Keep CPU-side buffers and decoded images.
    world?.release();globe.release();
    releaseTextures(globeTextures);
    audio?.update();
  });
  renderer.domElement.addEventListener('webglcontextrestored',()=>{
    // Three restores its backing resources. Regenerate the off-screen
    // images that only existed on the GPU, preserving the paused hunt.
    if(reduceLoad){
      // A single GPU switch should keep the selected quality. After two
      // resets give the browser a smaller working set before re-uploading.
      settings.quality=$('quality').value='regular';
      syncQuality();
      $('graphicsNotice').hidden=false;
      setTimeout(()=>$('graphicsNotice').hidden=true,6500);
    }
    world?.restore();
    resized();
    if(reduceLoad)refreshQuality();
    $('recovery').classList.remove('show');
    _clock.getDelta();
  });
  document.addEventListener('click',e=>{
    const button=e.target.closest('button');if(!button||!ready)return;
    if(button.dataset.region!==undefined){_unlockSound();selectPlace(+button.dataset.region);}
    else if(button.dataset.quality)setQuality(button.dataset.quality);
    else if(button.dataset.cmd)act(button.dataset.cmd);
  });
  document.addEventListener('fullscreenchange',()=>{
    finishDisplayChange();
    getPanel('fullscreen').querySelector('use').setAttribute('href',document.fullscreenElement?'#i-contract':'#i-expand');
  });
  if(!inVibes&&!document.fullscreenEnabled)getPanel('fullscreen').hidden=true;
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden&&state==='playing')show('paused');
    if(document.hidden&&state==='replay')replay.stop();
  });
  addEventListener('blur',()=>{if(state==='playing'&&phase!=='intro')show('paused');});
  waitTextures(globeTextures).then(()=>{
    ready=true;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      $('loader').style.opacity='0';setTimeout(()=>$('loader').hidden=true,670);
    }));
  }).catch(err=>{
    $('loader').querySelector('.small').textContent='Unable to load the map';
    console.error(err);
  });
}
function resized() {
  finishDisplayChange();
  invalidate();
  if(renderer.getContext().isContextLost())return;
  const q=preset[settings.quality];
  // Set both together so crossing a pixel-cap threshold never creates
  // an intermediate high-resolution canvas at the previous window size.
  const w=max(1,innerWidth),h=max(1,innerHeight);
  const scale=min(max(devicePixelRatio,q.minRatio),q.ratio,sqrt(q.maxPixels/(w*h)));
  // Free the previous frame's full-size targets before Chromium allocates
  // a larger drawing buffer, especially on the way into 4K fullscreen.
  const width=max(1,Math.floor(w*scale)),height=max(1,Math.floor(h*scale));
  if(world&&(renderer.domElement.width!==width||renderer.domElement.height!==height)){
    world.resize(width,height);
  }
  renderer.setDrawingBufferSize(w,h,scale);
  if(state==='options')displayRenderer();
  else displayResolution();
}
function refreshQuality(){if(world)world.quality();}
function reset(){
  score=0;
  if(!ready)return;
  gameTime=0;night=0;intro=0;dawnAge=0;
  if(FIXED_SEED)_seed=Number(launchParam('seed'))>>>0;
  const replay=sceneMode==='world';
  sceneMode='globe';introZoom=0;phase='intro';
  $('title').style.opacity='1';
  globe.target(replay);
  prepareHunt(replay);
}
function* loadRegion(id){
  world?.dispose();
  world=makeWorld(id);
  flight=null;
  yield* world.construct();
  flight=makeFlight(world);
  world.reset();flight.reset();
  yield;
  yield* world.prepare();
}
function prepareHunt(replay) {
  quickStart=replay;
  skipNightfall=false;
  if(world?.region!==region||!world.ready){
    loading=loadRegion(region);
  }else{
    world.reset();flight.reset();
  }
  intro=replay?1.45:0;
}
function advance() { if(phase==='dusk') gameTime=15.5;else if(phase==='perch')launch(); }
function launch(){phase='flight';gameTime=0;flight.launch();}
function endRound(player){
  if(state!=='playing')return;
  gameTime=HUNT_SECONDS;
  phase='daybreak';dawnAge=reduced()?6:0;
  const isBest=!FIXED_SEED&&score>(best??0);
  if(isBest){best=score;saved.set(gameScoreKey(),best);}
  $('time').textContent='0:00';
  $('over-score').textContent=word(score);
  $('bestDive').hidden=!flight.recording.best;
  $('total-caught').textContent=word(player.caught);
  $('rate').textContent=player.dives?Math.round(100*player.caught/player.dives)+'%':'—';
  $('longest').textContent=word(player.chainBest);
  $('over-rank').textContent=score>=6500?'Master hunter':score>=3600?'Expert hunter':
    score>=1800?'Silent wings':score>=600?'Night hunter':score?'First catch':'First flight';
  $('record-label').textContent=isBest?'New personal best':'Personal best';
  $('over-best').classList.toggle('record',isBest);
  $('best').textContent=best===null?'—':word(best);
  $('over').classList.toggle('instant',reduced());
  show(score>0?'won':'over');
  audio?.effect('end');
}
function update(dt) {
  if(phase==='intro'){
    if(wasPressed('action'))skipNightfall=true;
    intro+=dt*(reduced()?2:1);
    introZoom=min(1,intro/1.8);
    if(intro>=1.55&&!loading&&world?.ready) {
      phase=skipNightfall?'perch':'dusk';sceneMode='world';
      gameTime=skipNightfall?15.5:0;night=+skipNightfall;
    }
    return;
  }
  gameTime+=dt;
  if(phase==='dusk'||phase==='perch') {
    if(wasPressed('action')||wasClicked(0))advance();
    if(phase==='dusk') {
      night=ease(sat((gameTime-1)/14.5));
      if(gameTime>=15.5)phase='perch';
    }
  } else flight.update(dt);
}
function draw(dt) {
  if(!ready)return;
  if(state==='options'||state==='paused'||state==='help')$('curtain').style.opacity=0;
  if(state==='title'||state==='playing')elapsed+=dt;
  if(sceneMode==='globe') {
    globe.update(dt,introZoom);
    if(state==='playing') {
      const opacity=quickStart?1:sat((intro-1.05)/.46);
      $('curtain').style.opacity=opacity;
      if(opacity===1)globe.hide();
    }
  } else if(state==='replay'){
    replay.draw(dt);
  } else {
    if(state==='playing') $('curtain').style.opacity=phase==='dusk'?sat(1-gameTime*1.65):0;
    const ending=state==='won'||state==='over';
    if(ending){
      dawnAge+=dt;
      $('curtain').style.opacity=dawnAge<.38?smoothstep(dawnAge,0,.36):1-smoothstep(dawnAge,.39,1.24);
      if(dawnAge>=.38) {
        night=1-.956*smoothstep(dawnAge,.31,4.85);
        world.dive=world.focus=world.flash=0;
      }
    }
    world.draw(state==='playing'||ending?dt:0);
    if(state==='photo'){
      $('curtain').style.opacity=0;
      photo.draw();
    }else flight.draw(dt);
  }
  const mode=state+'-'+phase+'-'+sceneMode;
  if(mode!==uiMode) {
    uiMode=mode;
    document.body.dataset.mode=state;
    const playing=state==='playing',perched=phase==='perch'||phase==='dusk';
    document.body.classList.toggle('flying',playing&&phase==='flight');
    $('descent').hidden=!playing||phase!=='intro'||quickStart;
    $('hud').hidden=!playing||phase==='intro';
    $('flightHud').hidden=perched;
    $('perch').hidden=!perched;
    getPanel('pause').hidden=!playing;
    $('utilities').hidden=!(state==='title'||playing&&phase!=='intro');
    getPanel('settings').hidden=playing;
    getPanel('photo').hidden=sceneMode!=='world';
    getPanel('fullscreen').hidden=playing||(!inVibes&&!document.fullscreenEnabled);
    if(sceneMode==='world'&&playing)showHuntInfo();
  }
  if(audio)audio.update(dt);
}
function present() {
  if(sceneMode==='globe'){
    if(globe.visible)globe.render();
    if(state==='playing'&&loading&&loading.next().done)loading=null;
  }else world.render();
}


for(const item of document.querySelectorAll('.leave'))item.hidden=!inVibes;

function show(next) {
  state = next;
  invalidate();
  _stepClicks.clear();_stepPressed.clear();_pressed.clear();_held.clear();
  listenButton=false;mouseSteer=false;
  if(document.activeElement!==document.body)document.activeElement?.blur();
  for (const id of ['title','paused','over','help','options','photo','replay']) $(id).classList.toggle('show',id===next||(id==='over'&&next==='won'));
}

function startRound() {
  if(!ready)return;
  reset();
  show('playing');
  audio?.begin();
}

// The loop: keys → fixed-step simulation → draw → render. Game rules never run in draw.
const STEP = 1 / 120, _clock = new THREE.Clock();
const frameQueue=makeFrameQueue(renderer.getContext());
let _accumulator = 0, deferredTime=0;

function frame(timestamp) {
  if(renderer.getContext().isContextLost())return;
  // Long render frames still count against the hunt. Keep the small fixed
  // physics step, and bound catch-up after a device or browser wakes up.
  const elapsedFrame=_clock.getDelta();
  const dt=Math.min(elapsedFrame,.1);

  if (wasPressed('mute')) muteGame();
  if (wasPressed('fullscreen')) fullscreen();
  if(state==='photo')photo.input();
  else if(state==='replay')replay.input();
  else if(wasPressed('photo')&&(state==='paused'||state==='playing'))photo.begin();
  else if (state === 'help'||state === 'options') {
    if (wasPressed('pause') || wasPressed('help') || wasPressed('action')) show(_helpFrom);
  } else if (wasPressed('help')) {
    openDialog('help');
  } else if (state==='title'||state==='over'||state==='won') {
    if(wasPressed('pause')){
      if(inVibes)history.back();
      else if(state!=='title')goHome();
    }else if(state==='title'){
      // Keep map commands in arrival order even on a slow frame. The
      // player can select a valley and press Enter before the next draw.
      for(const code of _pressed){
        if(ACTIONS.action.includes(code)){startRound();break;}
        screenInput(code);
      }
    }else if(![..._pressed].some(screenInput)&&wasPressed('action')&&dawnAge>.81)startRound();
  } else if (state==='paused') {
    if(wasPressed('pause'))show('playing');
    else if(wasPressed('leave'))act('leave');
  } else if (wasPressed('pause')) {
    show('paused');
  } else {
    _accumulator+=phase==='flight'?min(elapsedFrame,1):dt;
    for (let steps=0;_accumulator>=STEP&&steps<120&&state==='playing';steps++) {
      _inStep = true;
      update(STEP);
      _inStep = false;
      _stepPressed.clear();
      _stepClicks.clear();
      _accumulator -= STEP;
    }
  }
  if (state !== 'playing') { _accumulator = 0; _stepPressed.clear(); _stepClicks.clear(); }
  _pressed.clear();

  if(displayChange){deferredTime=0;return;}
  if(!frameQueue.ready()){
    deferredTime+=dt;
    audio?.update(dt);
    return;
  }
  if(world?.ready)world.resolution.sample(timestamp,
    sceneMode==='world'&&!document.hidden&&(state==='playing'||state==='replay'&&replay.playing),
    deferredTime>0);
  const drawTime=min(.1,dt+deferredTime);
  deferredTime=0;
  if(dirty||!['paused','help','options','photo','replay'].includes(state)||state==='replay'&&replay.playing){
    draw(drawTime);present();dirty=false;frameQueue.submit();
  }else {
    if(state==='photo'&&photo.refine())frameQueue.submit();
    audio?.update(dt);
  }
}

build();
resized();
/* @test */
renderer.setAnimationLoop(frame);
