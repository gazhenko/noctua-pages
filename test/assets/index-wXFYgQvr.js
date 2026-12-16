const El="attached",cf="detached";const Ei="srgb",Gr="srgb-linear",Hr="linear",De="srgb";const Al="300 es";function lf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Da(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hf(){const s=Da("canvas");return s.style.display="block",s}const Rl={};function Cl(...s){const t="THREE."+s.shift();console.log(t,...s)}function Nd(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=Nd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Se(...s){s=Nd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Pr(...s){const t=s.join(" ");t in Rl||(Rl[t]=!0,Zt(...s))}function df(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const uf={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yo=Math.PI/180,fc=180/Math.PI;function sa(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[s&255]+mi[s>>8&255]+mi[s>>16&255]+mi[s>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function ye(s,t,e){return Math.max(t,Math.min(e,s))}function ff(s,t){return(s%t+t)%t}function bo(s,t,e){return(1-e)*s+e*t}function pf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(s,t){if(t.constructor===Float32Array)return s;const e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gf(s,t){if(t.constructor===Float32Array)return s;const e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const dl=class dl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dl.prototype.isVector2=!0;let re=dl;class ze{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(d!==v||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const x=Math.acos(g),y=Math.sin(x);m=Math.sin(m*x)/y,o=Math.sin(o*x)/y,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(a/2),u=l(i/2),f=l(n/2),p=l(a/2);switch(r){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-n)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-a*l,this._y=n*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+a*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ul=class ul{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+l*c+r*d-o*h,this.y=i+l*h+o*c-a*d,this.z=n+l*d+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ul.prototype.isVector3=!0;let K=ul;const _o=new K,Pl=new ze,fl=class fl{constructor(t,e,i,n,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c)}set(t,e,i,n,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],x=n[1],y=n[4],M=n[7],S=n[2],T=n[5],_=n[8];return a[0]=r*v+o*x+l*S,a[3]=r*g+o*y+l*T,a[6]=r*m+o*M+l*_,a[1]=c*v+h*x+d*S,a[4]=c*g+h*y+d*T,a[7]=c*m+h*M+d*_,a[2]=u*v+f*x+p*S,a[5]=u*g+f*y+p*T,a[8]=u*m+f*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+n*a*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*a,f=c*a-r*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(t,e)),this}rotate(t){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-t)),this}translate(t,e){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fl.prototype.isMatrix3=!0;let ee=fl;const Mo=new ee,Ll=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dl=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){const s={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===De&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===De&&(n.r=qs(n.r),n.g=qs(n.g),n.b=qs(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?Hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Gr]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:t,whitePoint:i,transfer:De,toXYZ:Ll,fromXYZ:Dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),s}const xe=vf();function An(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let _s;class xf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_s===void 0&&(_s=Da("canvas")),_s.width=t.width,_s.height=t.height;const n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=_s}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Da("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=An(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(An(e[i]/255)*255):e[i]=An(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yf=0;class Uc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=sa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(So(n[r].image)):a.push(So(n[r]))}else a=So(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function So(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?xf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let bf=0;const wo=new K;class di extends bs{constructor(t=di.DEFAULT_IMAGE,e=di.DEFAULT_MAPPING,i=1001,n=1001,a=1006,r=1008,o=1023,l=1009,c=di.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=sa(),this.name="",this.source=new Uc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wo).x}get height(){return this.source.getSize(wo).y}get depth(){return this.source.getSize(wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=300;di.DEFAULT_ANISOTROPY=1;const pl=class pl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(f+1)/2,S=(m+1)/2,T=(h+u)/4,_=(d+v)/4,w=(p+g)/4;return y>M&&y>S?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=T/i,a=_/i):M>S?M<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(M),i=T/n,a=w/n):S<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),i=_/a,n=w/a),this.set(i,n,a,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pl.prototype.isVector4=!0;let Te=pl;class _f extends bs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new di({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Uc(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends _f{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class kd extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Mf extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const no=class no{constructor(t,e,i,n,a,r,o,l,c,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c,h,d,u,f,p,v,g)}set(t,e,i,n,a,r,o,l,c,h,d,u,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new no().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/Ms.setFromMatrixColumn(t,0).length(),a=1/Ms.setFromMatrixColumn(t,1).length(),r=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-r*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,f=r*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sf,t,wf)}lookAt(t,e,i){const n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Fn.crossVectors(i,Ii),Fn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Fn.crossVectors(i,Ii)),Fn.normalize(),Ka.crossVectors(Ii,Fn),n[0]=Fn.x,n[4]=Ka.x,n[8]=Ii.x,n[1]=Fn.y,n[5]=Ka.y,n[9]=Ii.y,n[2]=Fn.z,n[6]=Ka.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],y=i[7],M=i[11],S=i[15],T=n[0],_=n[4],w=n[8],A=n[12],E=n[1],D=n[5],N=n[9],z=n[13],R=n[2],F=n[6],O=n[10],G=n[14],I=n[3],k=n[7],B=n[11],W=n[15];return a[0]=r*T+o*E+l*R+c*I,a[4]=r*_+o*D+l*F+c*k,a[8]=r*w+o*N+l*O+c*B,a[12]=r*A+o*z+l*G+c*W,a[1]=h*T+d*E+u*R+f*I,a[5]=h*_+d*D+u*F+f*k,a[9]=h*w+d*N+u*O+f*B,a[13]=h*A+d*z+u*G+f*W,a[2]=p*T+v*E+g*R+m*I,a[6]=p*_+v*D+g*F+m*k,a[10]=p*w+v*N+g*O+m*B,a[14]=p*A+v*z+g*G+m*W,a[3]=x*T+y*E+M*R+S*I,a[7]=x*_+y*D+M*F+S*k,a[11]=x*w+y*N+M*O+S*B,a[15]=x*A+y*z+M*G+S*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*f-c*u,y=o*f-c*d,M=o*u-l*d,S=r*f-c*h,T=r*u-l*h,_=r*d-o*h;return e*(v*x-g*y+m*M)-i*(p*x-g*S+m*T)+n*(p*y-v*S+m*_)-a*(p*M-v*T+g*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-o*c)-i*(a*h-o*l)+n*(a*c-r*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-i*r,y=e*l-n*r,M=e*c-a*r,S=i*l-n*o,T=i*c-a*o,_=n*c-a*l,w=h*v-d*p,A=h*g-u*p,E=h*m-f*p,D=d*g-u*v,N=d*m-f*v,z=u*m-f*g,R=x*z-y*N+M*D+S*E-T*A+_*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/R;return t[0]=(o*z-l*N+c*D)*F,t[1]=(n*N-i*z-a*D)*F,t[2]=(v*_-g*T+m*S)*F,t[3]=(u*T-d*_-f*S)*F,t[4]=(l*E-r*z-c*A)*F,t[5]=(e*z-n*E+a*A)*F,t[6]=(g*M-p*_-m*y)*F,t[7]=(h*_-u*M+f*y)*F,t[8]=(r*N-o*E+c*w)*F,t[9]=(i*E-e*N-a*w)*F,t[10]=(p*T-v*M+m*x)*F,t[11]=(d*M-h*T-f*x)*F,t[12]=(o*A-r*D-l*w)*F,t[13]=(e*D-i*A+n*w)*F,t[14]=(v*y-p*S-g*x)*F,t[15]=(h*S-d*y+u*x)*F,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,d=o+o,u=a*c,f=a*h,p=a*d,v=r*h,g=r*d,m=o*d,x=l*c,y=l*h,M=l*d,S=i.x,T=i.y,_=i.z;return n[0]=(1-(v+m))*S,n[1]=(f+M)*S,n[2]=(p-y)*S,n[3]=0,n[4]=(f-M)*T,n[5]=(1-(u+m))*T,n[6]=(g+x)*T,n[7]=0,n[8]=(p+y)*_,n[9]=(g-x)*_,n[10]=(1-(u+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=Ms.set(n[0],n[1],n[2]).length();const o=Ms.set(n[4],n[5],n[6]).length(),l=Ms.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Yi.copy(this);const c=1/r,h=1/o,d=1/l;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=d,Yi.elements[9]*=d,Yi.elements[10]*=d,e.setFromRotationMatrix(Yi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,n,a,r,o=2e3,l=!1){const c=this.elements,h=2*a/(e-t),d=2*a/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let p,v;if(l)p=a/(r-a),v=r*a/(r-a);else if(o===2e3)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===2001)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=2e3,l=!1){const c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,v;if(l)p=1/(r-a),v=r/(r-a);else if(o===2e3)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===2001)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};no.prototype.isMatrix4=!0;let Ht=no;const Ms=new K,Yi=new Ht,Sf=new K(0,0,0),wf=new K(1,1,1),Fn=new K,Ka=new K,Ii=new K,Il=new Ht,Fl=new ze;class Li{constructor(t=0,e=0,i=0,n=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ye(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Il,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tf=0;const Nl=new K,Ss=new ze,mn=new Ht,Za=new K,ca=new K,Ef=new K,Af=new ze,kl=new K(1,0,0),Ul=new K(0,1,0),zl=new K(0,0,1),Bl={type:"added"},Rf={type:"removed"},ws={type:"childadded",child:null},To={type:"childremoved",child:null};class ii extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ii.DEFAULT_UP.clone();const t=new K,e=new Li,i=new ze,n=new K(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ht},normalMatrix:{value:new ee}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=ii.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(kl,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Nl.copy(t).applyQuaternion(this.quaternion),this.position.add(Nl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kl,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Za.copy(t):Za.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(ca,Za,this.up):mn.lookAt(Za,ca,this.up),this.quaternion.setFromRotationMatrix(mn),n&&(mn.extractRotation(n.matrixWorld),Ss.setFromRotationMatrix(mn),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bl),ws.child=t,this.dispatchEvent(ws),ws.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rf),To.child=t,this.dispatchEvent(To),To.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bl),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*n,a[13]+=i-a[1]*e-a[5]*i-a[9]*n,a[14]+=n-a[2]*e-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ii.DEFAULT_UP=new K(0,1,0);ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ke extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cf={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Ao(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=ff(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Ao(r,a,t+1/3),this.g=Ao(r,a,t),this.b=Ao(r,a,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=Ei){function i(a){a!==void 0&&parseFloat(a)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ei){const i=Ud[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ei){return xe.workingToColorSpace(gi.copy(this),t),Math.round(ye(gi.r*255,0,255))*65536+Math.round(ye(gi.g*255,0,255))*256+Math.round(ye(gi.b*255,0,255))}getHexString(t=Ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(gi.copy(this),e);const i=gi.r,n=gi.g,a=gi.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-a)/d+(n<a?6:0);break;case n:l=(a-i)/d+2;break;case a:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=Ei){xe.workingToColorSpace(gi.copy(this),t);const e=gi.r,i=gi.g,n=gi.b;return t!==Ei?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(ja);const i=bo(Nn.h,ja.h,e),n=bo(Nn.s,ja.s,e),a=bo(Nn.l,ja.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gi=new Xt;Xt.NAMES=Ud;class Bc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new Bc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ha extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const $i=new K,gn=new K,Ro=new K,vn=new K,Ts=new K,Es=new K,Ol=new K,Co=new K,Po=new K,Lo=new K,Do=new Te,Io=new Te,Fo=new Te;class Vi{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),$i.subVectors(t,e),n.cross($i);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){$i.subVectors(n,e),gn.subVectors(i,e),Ro.subVectors(t,e);const r=$i.dot($i),o=$i.dot(gn),l=$i.dot(Ro),c=gn.dot(gn),h=gn.dot(Ro),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(r*h-o*l)*u;return a.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,vn.x),l.addScaledVector(r,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return Do.setScalar(0),Io.setScalar(0),Fo.setScalar(0),Do.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,i),Fo.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Do,a.x),r.addScaledVector(Io,a.y),r.addScaledVector(Fo,a.z),r}static isFrontFacing(t,e,i,n){return $i.subVectors(i,e),gn.subVectors(t,e),$i.cross(gn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),$i.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Vi.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Ts.subVectors(n,i),Es.subVectors(a,i),Co.subVectors(t,i);const l=Ts.dot(Co),c=Es.dot(Co);if(l<=0&&c<=0)return e.copy(i);Po.subVectors(t,n);const h=Ts.dot(Po),d=Es.dot(Po);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(Ts,r);Lo.subVectors(t,a);const f=Ts.dot(Lo),p=Es.dot(Lo);if(p>=0&&f<=p)return e.copy(a);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Es,o);const g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Ol.subVectors(a,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(Ol,o);const m=1/(g+v+u);return r=v*m,o=u*m,e.copy(i).addScaledVector(Ts,r).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Qn{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ki):Ki.fromBufferAttribute(a,r),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ja.copy(i.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(la),Qa.subVectors(this.max,la),As.subVectors(t.a,la),Rs.subVectors(t.b,la),Cs.subVectors(t.c,la),kn.subVectors(Rs,As),Un.subVectors(Cs,Rs),ss.subVectors(As,Cs);let e=[0,-kn.z,kn.y,0,-Un.z,Un.y,0,-ss.z,ss.y,kn.z,0,-kn.x,Un.z,0,-Un.x,ss.z,0,-ss.x,-kn.y,kn.x,0,-Un.y,Un.x,0,-ss.y,ss.x,0];return!No(e,As,Rs,Cs,Qa)||(e=[1,0,0,0,1,0,0,0,1],!No(e,As,Rs,Cs,Qa))?!1:(tr.crossVectors(kn,Un),e=[tr.x,tr.y,tr.z],No(e,As,Rs,Cs,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xn=[new K,new K,new K,new K,new K,new K,new K,new K],Ki=new K,Ja=new Qn,As=new K,Rs=new K,Cs=new K,kn=new K,Un=new K,ss=new K,la=new K,Qa=new K,tr=new K,as=new K;function No(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){as.fromArray(s,a);const o=n.x*Math.abs(as.x)+n.y*Math.abs(as.y)+n.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=i.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Qe=new K,er=new re;let Pf=0;class We extends bs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.array)}}class zd extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Bd extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xe extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Lf=new Qn,ha=new K,ko=new K;class Cn{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Lf.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ha.subVectors(t,this.center);const e=ha.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ha,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ha.copy(t.center).add(ko)),this.expandByPoint(ha.copy(t.center).sub(ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Df=0;const zi=new Ht,Uo=new ii,Ps=new K,Fi=new Qn,da=new Qn,ci=new K;class li extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lf(t)?Bd:zd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ee().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,i){return zi.makeTranslation(t,e,i),this.applyMatrix4(zi),this}scale(t,e,i){return zi.makeScale(t,e,i),this.applyMatrix4(zi),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Fi.setFromBufferAttribute(a),this.morphTargetsRelative?(ci.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(ci),ci.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ci)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];da.setFromBufferAttribute(o),this.morphTargetsRelative?(ci.addVectors(Fi.min,da.min),Fi.expandByPoint(ci),ci.addVectors(Fi.max,da.max),Fi.expandByPoint(ci)):(Fi.expandByPoint(da.min),Fi.expandByPoint(da.max))}Fi.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)ci.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(ci));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ci.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),ci.add(Ps)),n=Math.max(n,i.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new K,l[A]=new K;const h=new K,d=new K,u=new K,f=new re,p=new re,v=new re,g=new K,m=new K;function x(A,E,D){c[A]=c[E]=c[D]=1,h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,D),f.fromBufferAttribute(a,A),p.fromBufferAttribute(a,E),v.fromBufferAttribute(a,D),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(N),o[A].add(g),o[E].add(g),o[D].add(g),l[A].add(m),l[E].add(m),l[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){const D=y[A],N=D.start,z=D.count;for(let R=N,F=N+z;R<F;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const M=new K,S=new K,T=new K,_=new K;function w(A){T.fromBufferAttribute(n,A),_.copy(T);const E=o[A];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),S.crossVectors(_,E);const N=S.dot(l[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,N)}for(let A=0,E=i.count;A<E;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new K,a=new K,r=new K,o=new K,l=new K,c=new K,h=new K,d=new K;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new We(u,h,d)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new li,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zo=new K,If=new K,Ff=new ee;class Vn{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=zo.subVectors(i,e).cross(If.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(zo),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ff.getNormalMatrix(t),n=this.coplanarPoint(zo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Nf=0;class ts extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Vn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const yn=new K,Bo=new K,ir=new K,nr=new K;class Va{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Bo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(Bo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ir),o=nr.dot(this.direction),l=-nr.dot(ir),c=nr.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*l-o,u=r*o-l,p=a*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+c):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+c);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Bo).addScaledVector(ir,u),f}intersectSphere(t,e){if(t.radius<0)return null;yn.subVectors(t.center,this.origin);const i=yn.dot(this.direction),n=yn.dot(yn)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,i,n,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,f=t.z-r.z,p=e.x-r.x,v=e.y-r.y,g=e.z-r.z,m=i.x-r.x,x=i.y-r.y,y=i.z-r.z,M=Math.abs(l),S=Math.abs(c),T=Math.abs(h);let _,w,A,E,D,N,z,R,F,O,G,I;if(M>=S&&M>=T?(A=l,N=d,F=p,I=m,l>=0?(_=c,w=h,E=u,D=f,z=v,R=g,O=x,G=y):(_=h,w=c,E=f,D=u,z=g,R=v,O=y,G=x)):S>=T?(A=c,N=u,F=v,I=x,c>=0?(_=h,w=l,E=f,D=d,z=g,R=p,O=y,G=m):(_=l,w=h,E=d,D=f,z=p,R=g,O=m,G=y)):(A=h,N=f,F=g,I=y,h>=0?(_=l,w=c,E=d,D=u,z=p,R=v,O=m,G=x):(_=c,w=l,E=u,D=d,z=v,R=p,O=x,G=m)),A===0)return null;const k=_/A,B=w/A,W=1/A,Y=E-k*N,nt=D-B*N,H=z-k*F,et=R-B*F,rt=O-k*I,ct=G-B*I,ot=rt*et-ct*H,dt=Y*ct-nt*rt,ut=H*nt-et*Y;if(n){if(ot<0||dt<0||ut<0)return null}else if((ot<0||dt<0||ut<0)&&(ot>0||dt>0||ut>0))return null;const lt=ot+dt+ut;if(lt===0)return null;const Mt=W*(ot*N+dt*F+ut*I);return(lt>0?Mt<0:Mt>0)?null:this.at(Mt/lt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oc extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Gl=new Ht,rs=new Va,sr=new Cn,Hl=new K,ar=new K,rr=new K,or=new K,Oo=new K,cr=new K,Vl=new K,lr=new K;class Oe extends ii{constructor(t=new li,e=new Oc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){cr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],d=a[l];h!==0&&(Oo.fromBufferAttribute(d,t),r?cr.addScaledVector(Oo,h):cr.addScaledVector(Oo.sub(e),h))}e.add(cr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sr.copy(i.boundingSphere),sr.applyMatrix4(a),rs.copy(t.ray).recast(t.near),!(sr.containsPoint(rs.origin)===!1&&(rs.intersectSphere(sr,Hl)===null||rs.origin.distanceToSquared(Hl)>(t.far-t.near)**2))&&(Gl.copy(a).invert(),rs.copy(t.ray).applyMatrix4(Gl),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,S=y;M<S;M+=3){const T=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);n=hr(this,m,t,i,c,h,d,T,_,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);n=hr(this,r,t,i,c,h,d,x,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,S=y;M<S;M+=3){const T=M,_=M+1,w=M+2;n=hr(this,m,t,i,c,h,d,T,_,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=g,y=g+1,M=g+2;n=hr(this,r,t,i,c,h,d,x,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function kf(s,t,e,i,n,a,r,o){let l;if(t.side===1?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===0,o),l===null)return null;lr.copy(o),lr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:s}}function hr(s,t,e,i,n,a,r,o,l,c){s.getVertexPosition(o,ar),s.getVertexPosition(l,rr),s.getVertexPosition(c,or);const h=kf(s,t,e,i,ar,rr,or,Vl);if(h){const d=new K;Vi.getBarycoord(Vl,ar,rr,or,d),n&&(h.uv=Vi.getInterpolatedAttribute(n,o,l,c,d,new re)),a&&(h.uv1=Vi.getInterpolatedAttribute(a,o,l,c,d,new re)),r&&(h.normal=Vi.getInterpolatedAttribute(r,o,l,c,d,new K),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new K,materialIndex:0};Vi.getNormal(ar,rr,or,u.normal),h.face=u,h.barycoord=d}return h}const ua=new Te,Wl=new Te,Xl=new Te,Uf=new Te,ql=new Ht,dr=new K,Go=new Cn,Yl=new Ht,Ho=new Va;class zf extends Oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=El,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,dr),this.boundingBox.expandByPoint(dr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,dr),this.boundingSphere.expandByPoint(dr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(n),t.ray.intersectsSphere(Go)!==!1&&(Yl.copy(n).invert(),Ho.copy(t.ray).applyMatrix4(Yl),!(this.boundingBox!==null&&Ho.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ho)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Te,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===El?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;Wl.fromBufferAttribute(n.attributes.skinIndex,t),Xl.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(ua.copy(e),e.set(0,0,0,0)):(ua.set(e.x,e.y,e.z,1),e.set(0,0,0)),ua.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=Xl.getComponent(a);if(r!==0){const o=Wl.getComponent(a);ql.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Uf.copy(ua).applyMatrix4(ql),r)}}return e.isVector4&&(e.w=ua.w),e.applyMatrix4(this.bindMatrixInverse)}}class Od extends ii{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qs extends di{constructor(t=null,e=1,i=1,n,a,r,o,l,c=1003,h=1003,d,u){super(null,r,o,l,c,h,n,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $l=new Ht,Bf=new Ht;class Gc{constructor(t=[],e=[]){this.uuid=sa(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Ht;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:Bf;$l.multiplyMatrices(o,e[a]),$l.toArray(i,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Gc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Qs(e,t,t,1023,1015);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const a=t.bones[i];let r=e[a];r===void 0&&(Zt("Skeleton: No bone found with UUID:",a),r=new Od),this.bones.push(r),this.boneInverses.push(new Ht().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,a=e.length;n<a;n++){const r=e[n];t.bones.push(r.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class Vr extends We{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new Ht,Kl=new Ht,ur=[],Zl=new Qn,Of=new Ht,fa=new Oe,pa=new Cn;class Ys extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Of)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),Zl.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),pa.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),t.ray.intersectsSphere(pa)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Ls),Kl.multiplyMatrices(i,Ls),fa.matrixWorld=Kl,fa.raycast(t,ur);for(let r=0,o=ur.length;r<o;r++){const l=ur[r];l.instanceId=a,l.object=this,e.push(l)}ur.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(n*this.count),n,this.count,1028,1015));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const os=new Cn,Gf=new re(.5,.5),fr=new K;class Ia{constructor(t=new Vn,e=new Vn,i=new Vn,n=new Vn,a=new Vn,r=new Vn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const n=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],d=a[5],u=a[6],f=a[7],p=a[8],v=a[9],g=a[10],m=a[11],x=a[12],y=a[13],M=a[14],S=a[15];if(n[0].setComponents(c-r,f-h,m-p,S-x).normalize(),n[1].setComponents(c+r,f+h,m+p,S+x).normalize(),n[2].setComponents(c+o,f+d,m+v,S+y).normalize(),n[3].setComponents(c-o,f-d,m-v,S-y).normalize(),i)n[4].setComponents(l,u,g,M).normalize(),n[5].setComponents(c-l,f-u,m-g,S-M).normalize();else if(n[4].setComponents(c-l,f-u,m-g,S-M).normalize(),e===2e3)n[5].setComponents(c+l,f+u,m+g,S+M).normalize();else if(e===2001)n[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);const e=Gf.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(fr.x=n.normal.x>0?t.max.x:t.min.x,fr.y=n.normal.y>0?t.max.y:t.min.y,fr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const jl=new Ht;class Hc{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const a=e[n];jl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ia),i[n].setFromProjectionMatrix(jl,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ia),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Hc().copy(this)}}class Hf extends ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wr=new K,Xr=new K,Jl=new Ht,ma=new Va,pr=new Cn,Vo=new K,Ql=new K;class Vf extends ii{constructor(t=new li,e=new Hf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)Wr.fromBufferAttribute(e,n-1),Xr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Wr.distanceTo(Xr);t.setAttribute("lineDistance",new Xe(i,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(n),pr.radius+=a,t.ray.intersectsSphere(pr)===!1)return;Jl.copy(n).invert(),ma.copy(t.ray).applyMatrix4(Jl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=c){const m=h.getX(v),x=h.getX(v+1),y=mr(this,t,ma,l,m,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(f),m=mr(this,t,ma,l,v,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=c){const m=mr(this,t,ma,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=mr(this,t,ma,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function mr(s,t,e,i,n,a,r){const o=s.geometry.attributes.position;if(Wr.fromBufferAttribute(o,n),Xr.fromBufferAttribute(o,a),e.distanceSqToSegment(Wr,Xr,Vo,Ql)>i)return;Vo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Vo);if(!(c<t.near||c>t.far))return{distance:c,point:Ql.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const th=new K,eh=new K;class Wf extends Vf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)th.fromBufferAttribute(e,n),eh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+th.distanceTo(eh);t.setAttribute("lineDistance",new Xe(i,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xf extends ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ih=new Ht,pc=new Va,gr=new Cn,vr=new K;class qf extends ii{constructor(t=new li,e=new Xf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(n),gr.radius+=a,t.ray.intersectsSphere(gr)===!1)return;ih.copy(n).invert(),pc.copy(t.ray).applyMatrix4(ih);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=u,v=f;p<v;p++){const g=c.getX(p);vr.fromBufferAttribute(d,g),nh(vr,g,l,n,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,v=f;p<v;p++)vr.fromBufferAttribute(d,p),nh(vr,p,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function nh(s,t,e,i,n,a,r){const o=pc.distanceSqToPoint(s);if(o<e){const l=new K;pc.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Gd extends di{constructor(t=[],e=301,i,n,a,r,o,l,c,h){super(t,e,i,n,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gs extends di{constructor(t,e,i=1014,n,a,r,o=1003,l=1003,c,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,n,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Hd extends gs{constructor(t,e=1014,i=301,n,a,r=1003,o=1003,l,c=1026){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Vd extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vs extends li{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,r,a,0),p("z","y","x",1,-1,i,e,-t,r,a,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,a,4),p("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function p(v,g,m,x,y,M,S,T,_,w,A){const E=M/_,D=S/w,N=M/2,z=S/2,R=T/2,F=_+1,O=w+1;let G=0,I=0;const k=new K;for(let B=0;B<O;B++){const W=B*D-z;for(let Y=0;Y<F;Y++){const nt=Y*E-N;k[v]=nt*x,k[g]=W*y,k[m]=R,c.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[m]=T>0?1:-1,h.push(k.x,k.y,k.z),d.push(Y/_),d.push(1-B/w),G+=1}}for(let B=0;B<w;B++)for(let W=0;W<_;W++){const Y=u+W+F*B,nt=u+W+F*(B+1),H=u+(W+1)+F*(B+1),et=u+(W+1)+F*B;l.push(Y,nt,et),l.push(nt,H,et),I+=6}o.addGroup(f,I,A),f+=I,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Vc extends li{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),c(i),h(),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(a.slice(),3)),this.setAttribute("uv",new Xe(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new K,M=new K,S=new K;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],M),f(e[T+2],S),l(y,M,S,x)}function l(x,y,M,S){const T=S+1,_=[];for(let w=0;w<=T;w++){_[w]=[];const A=x.clone().lerp(M,w/T),E=y.clone().lerp(M,w/T),D=T-w;for(let N=0;N<=D;N++)N===0&&w===T?_[w][N]=A:_[w][N]=A.clone().lerp(E,N/D)}for(let w=0;w<T;w++)for(let A=0;A<2*(T-w)-1;A++){const E=Math.floor(A/2);A%2===0?(u(_[w][E+1]),u(_[w+1][E]),u(_[w][E])):(u(_[w][E+1]),u(_[w+1][E+1]),u(_[w+1][E]))}}function c(x){const y=new K;for(let M=0;M<a.length;M+=3)y.x=a[M+0],y.y=a[M+1],y.z=a[M+2],y.normalize().multiplyScalar(x),a[M+0]=y.x,a[M+1]=y.y,a[M+2]=y.z}function h(){const x=new K;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const M=g(x)/2/Math.PI+.5,S=m(x)/Math.PI+.5;r.push(M,1-S)}p(),d()}function d(){for(let x=0;x<r.length;x+=6){const y=r[x+0],M=r[x+2],S=r[x+4],T=Math.max(y,M,S),_=Math.min(y,M,S);T>.9&&_<.1&&(y<.2&&(r[x+0]+=1),M<.2&&(r[x+2]+=1),S<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){const x=new K,y=new K,M=new K,S=new K,T=new re,_=new re,w=new re;for(let A=0,E=0;A<a.length;A+=9,E+=6){x.set(a[A+0],a[A+1],a[A+2]),y.set(a[A+3],a[A+4],a[A+5]),M.set(a[A+6],a[A+7],a[A+8]),T.set(r[E+0],r[E+1]),_.set(r[E+2],r[E+3]),w.set(r[E+4],r[E+5]),S.copy(x).add(y).add(M).divideScalar(3);const D=g(S);v(T,E+0,x,D),v(_,E+2,y,D),v(w,E+4,M,D)}}function v(x,y,M,S){S<0&&x.x===1&&(r[y]=x.x-1),M.x===0&&M.z===0&&(r[y]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.vertices,t.indices,t.radius,t.detail)}}class Wc extends Vc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wc(t.radius,t.detail)}}class Pn extends li{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const x=m*u-r;for(let y=0;y<c;y++){const M=y*d-a;p.push(M,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const y=x+c*m,M=x+c*(m+1),S=x+1+c*(m+1),T=x+1+c*m;f.push(y,M,T),f.push(M,S,T)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ln extends li{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],d=new K,u=new K,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const x=[],y=m/i,M=r+y*o,S=t*Math.cos(M),T=Math.sqrt(t*t-S*S);let _=0;m===0&&r===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const A=w/e,E=n+A*a;d.x=-T*Math.cos(E),d.y=S,d.z=T*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(A+_,1-y),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const y=h[m][x+1],M=h[m][x],S=h[m+1][x],T=h[m+1][x+1];(m!==0||r>0)&&f.push(y,M,T),(m!==i-1||l<Math.PI)&&f.push(M,S,T)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function ta(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(sh(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(sh(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();t[e][i]=a}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ti(s){const t={};for(let e=0;e<s.length;e++){const i=ta(s[e]);for(const n in i)t[n]=i[n]}return t}function sh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Yf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Wd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Xd={clone:ta,merge:Ti};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ta(t.uniforms),this.uniformsGroups=Yf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(n.value);break;case"v2":this.uniforms[i].value=new re().fromArray(n.value);break;case"v3":this.uniforms[i].value=new K().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Zf extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ae extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wn extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xc extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jf extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const us={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(ah(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!ah(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ah(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Jf{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Qf=new Jf;class so{constructor(t){this.manager=t!==void 0?t:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}so.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ds=new WeakMap;class t0 extends so{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=us.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let d=Ds.get(r);d===void 0&&(d=[],Ds.set(r,d)),d.push({onLoad:e,onError:n})}return r}const o=Da("img");function l(){h(),e&&e(this);const d=Ds.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Ds.delete(this),a.manager.itemEnd(t)}function c(d){h(),n&&n(d),us.remove(`image:${t}`);const u=Ds.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}Ds.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),us.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class e0 extends so{constructor(t){super(t)}load(t,e,i,n){const a=new di,r=new t0(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class qd extends ii{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ao extends qd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Wo=new Ht,rh=new K,oh=new K;class i0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Wo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wo,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,l=n?n.x/a.x:0,c=n?n.y/a.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xr=new K,yr=new ze,on=new K;let Yd=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xr,yr,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,yr,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(xr,yr,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xr,yr,on.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const zn=new K,ch=new re,lh=new re;class Hi extends Yd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zn.x,zn.y).multiplyScalar(-t/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-t/zn.z)}getViewSize(t,e){return this.getViewBounds(t,ch,lh),e.subVectors(lh,ch)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class aa extends Yd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class n0 extends i0{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ea extends qd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new n0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class s0 extends li{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Xo=new WeakMap;class a0 extends so{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=us.get(`image-bitmap:${t}`);if(r!==void 0){if(a.manager.itemStart(t),r.then){r.then(c=>{Xo.has(r)===!0?(n&&n(Xo.get(r)),a.manager.itemError(t),a.manager.itemEnd(t)):(e&&e(c),a.manager.itemEnd(t))});return}setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return us.add(`image-bitmap:${t}`,c),e&&e(c),a.manager.itemEnd(t),c}).catch(function(c){n&&n(c),Xo.set(l,c),us.remove(`image-bitmap:${t}`),a.manager.itemError(t),a.manager.itemEnd(t)});us.add(`image-bitmap:${t}`,l),a.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Is=-90,Fs=1;class mc extends ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Hi(Is,Fs,t,e);n.layers=this.layers,this.add(n);const a=new Hi(Is,Fs,t,e);a.layers=this.layers,this.add(a);const r=new Hi(Is,Fs,t,e);r.layers=this.layers,this.add(r);const o=new Hi(Is,Fs,t,e);o.layers=this.layers,this.add(o);const l=new Hi(Is,Fs,t,e);l.layers=this.layers,this.add(l);const c=new Hi(Is,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class r0 extends Hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class qc{constructor(t){this.value=t}clone(){return new qc(this.value.clone===void 0?this.value:this.value.clone())}}const hh=new Ht;class o0{constructor(t,e,i=0,n=1/0){this.ray=new Va(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hh),this}intersectObject(t,e=!0,i=[]){return gc(t,this,i,e),i.sort(dh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)gc(t[n],this,i,e);return i.sort(dh),i}}function dh(s,t){return s.distance-t.distance}function gc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)gc(a[r],t,e,!0)}}function uh(s,t,e,i){const n=c0(i);switch(e){case 1021:return s*t;case 1028:return s*t/n.components*n.byteLength;case 1029:return s*t/n.components*n.byteLength;case 1030:return s*t*2/n.components*n.byteLength;case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case 1023:return s*t*4/n.components*n.byteLength;case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $d(){let s=null,t=!1,e=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function l0(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:r}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,w0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,F0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,op=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,yp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$p=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,im=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Lm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Bm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:h0,alphahash_pars_fragment:d0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:v0,batching_pars_vertex:x0,batching_vertex:y0,begin_vertex:b0,beginnormal_vertex:_0,bsdfs:M0,iridescence_fragment:S0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:L0,color_vertex:D0,common:I0,defaultnormal_vertex:F0,displacementmap_pars_vertex:N0,displacementmap_vertex:k0,emissivemap_fragment:U0,emissivemap_pars_fragment:z0,colorspace_fragment:B0,colorspace_pars_fragment:O0,envmap_fragment:G0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:ep,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:$0,fog_pars_fragment:K0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:j0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tp,lights_toon_fragment:ip,lights_toon_pars_fragment:np,lights_phong_fragment:sp,lights_phong_pars_fragment:ap,lights_physical_fragment:rp,lights_physical_pars_fragment:op,lights_fragment_begin:cp,lights_fragment_maps:lp,lights_fragment_end:hp,lightprobes_pars_fragment:dp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:vp,map_particle_fragment:xp,map_particle_pars_fragment:yp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:_p,morphinstance_vertex:Mp,morphcolor_vertex:Sp,morphnormal_vertex:wp,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ep,normal_fragment_begin:Ap,normal_fragment_maps:Rp,normal_pars_fragment:Cp,normal_pars_vertex:Pp,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Np,iridescence_pars_fragment:kp,opaque_fragment:Up,packing:zp,premultiplied_alpha_fragment:Bp,project_vertex:Op,dithering_fragment:Gp,dithering_pars_fragment:Hp,roughnessmap_fragment:Vp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Xp,shadowmap_pars_vertex:qp,shadowmap_vertex:Yp,shadowmask_pars_fragment:$p,skinbase_vertex:Kp,skinning_pars_vertex:Zp,skinning_vertex:jp,skinnormal_vertex:Jp,specularmap_fragment:Qp,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:im,transmission_fragment:nm,transmission_pars_fragment:sm,uv_pars_fragment:am,uv_pars_vertex:rm,uv_vertex:om,worldpos_vertex:cm,background_vert:lm,background_frag:hm,backgroundCube_vert:dm,backgroundCube_frag:um,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distance_vert:vm,distance_frag:xm,equirect_vert:ym,equirect_frag:bm,linedashed_vert:_m,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:wm,meshlambert_vert:Tm,meshlambert_frag:Em,meshmatcap_vert:Am,meshmatcap_frag:Rm,meshnormal_vert:Cm,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Im,meshphysical_frag:Fm,meshtoon_vert:Nm,meshtoon_frag:km,points_vert:Um,points_frag:zm,shadow_vert:Bm,shadow_frag:Om,sprite_vert:Gm,sprite_frag:Hm},Ct={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},dn={basic:{uniforms:Ti([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ti([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ti([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ti([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ti([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Xt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ti([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ti([Ct.points,Ct.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ti([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ti([Ct.common,Ct.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ti([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ti([Ct.sprite,Ct.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Ti([Ct.common,Ct.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Ti([Ct.lights,Ct.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};dn.physical={uniforms:Ti([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const br={r:0,b:0,g:0},Vm=new Ht,Kd=new ee;Kd.set(-1,0,0,0,1,0,0,0,1);function Wm(s,t,e,i,n,a){const r=new Xt(0);let o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1;const M=f(x);M===null?g(r,o):M&&M.isColor&&(g(M,1),y=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,y){const M=f(y);M&&M.isCubeTexture?(c===void 0&&(c=new Oe(new vs(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:ta(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kd),c.material.toneMapped=xe.getTransfer(M.colorSpace)!==De,(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Oe(new Pn(2,2),new ui({name:"BackgroundMaterial",uniforms:ta(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(M.colorSpace)!==De,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,y){x.getRGB(br,Wd(s)),e.buffers.color.setClear(br.r,br.g,br.b,y,a)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,y=1){r.set(x),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(r,o)},render:p,addToRenderList:v,dispose:m}}function Xm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(D,N,z,R,F){let O=!1;const G=d(D,R,z,N);a!==G&&(a=G,c(a.object)),O=f(D,R,z,F),O&&p(D,R,z,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,M(D,N,z,R),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,N,z,R){const F=R.wireframe===!0;let O=i[N.id];O===void 0&&(O={},i[N.id]=O);const G=D.isInstancedMesh===!0?D.id:0;let I=O[G];I===void 0&&(I={},O[G]=I);let k=I[z.id];k===void 0&&(k={},I[z.id]=k);let B=k[F];return B===void 0&&(B=u(l()),k[F]=B),B}function u(D){const N=[],z=[],R=[];for(let F=0;F<e;F++)N[F]=0,z[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:R,object:D,attributes:{},index:null}}function f(D,N,z,R){const F=a.attributes,O=N.attributes;let G=0;const I=z.getAttributes();for(const k in I)if(I[k].location>=0){const W=F[k];let Y=O[k];if(Y===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;G++}return a.attributesNum!==G||a.index!==R}function p(D,N,z,R){const F={},O=N.attributes;let G=0;const I=z.getAttributes();for(const k in I)if(I[k].location>=0){let W=O[k];W===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(W=D.instanceColor));const Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),F[k]=Y,G++}a.attributes=F,a.attributesNum=G,a.index=R}function v(){const D=a.newAttributes;for(let N=0,z=D.length;N<z;N++)D[N]=0}function g(D){m(D,0)}function m(D,N){const z=a.newAttributes,R=a.enabledAttributes,F=a.attributeDivisors;z[D]=1,R[D]===0&&(s.enableVertexAttribArray(D),R[D]=1),F[D]!==N&&(s.vertexAttribDivisor(D,N),F[D]=N)}function x(){const D=a.newAttributes,N=a.enabledAttributes;for(let z=0,R=N.length;z<R;z++)N[z]!==D[z]&&(s.disableVertexAttribArray(z),N[z]=0)}function y(D,N,z,R,F,O,G){G===!0?s.vertexAttribIPointer(D,N,z,F,O):s.vertexAttribPointer(D,N,z,R,F,O)}function M(D,N,z,R){v();const F=R.attributes,O=z.getAttributes(),G=N.defaultAttributeValues;for(const I in O){const k=O[I];if(k.location>=0){let B=F[I];if(B===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),B!==void 0){const W=B.normalized,Y=B.itemSize,nt=t.get(B);if(nt===void 0)continue;const H=nt.buffer,et=nt.type,rt=nt.bytesPerElement,ct=et===s.INT||et===s.UNSIGNED_INT||B.gpuType===1013;if(B.isInterleavedBufferAttribute){const ot=B.data,dt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,ut=B.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)m(k.location+lt,ot.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let lt=0;lt<k.locationSize;lt++)g(k.location+lt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let lt=0;lt<k.locationSize;lt++)y(k.location+lt,Y/k.locationSize,et,W,dt*rt,(ut+Y/k.locationSize*lt)*rt,ct)}else{if(B.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot,B.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ot=0;ot<k.locationSize;ot++)g(k.location+ot);s.bindBuffer(s.ARRAY_BUFFER,H);for(let ot=0;ot<k.locationSize;ot++)y(k.location+ot,Y/k.locationSize,et,W,Y*rt,Y/k.locationSize*ot*rt,ct)}}else if(G!==void 0){const W=G[I];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(k.location,W);break;case 3:s.vertexAttrib3fv(k.location,W);break;case 4:s.vertexAttrib4fv(k.location,W);break;default:s.vertexAttrib1fv(k.location,W)}}}}x()}function S(){A();for(const D in i){const N=i[D];for(const z in N){const R=N[z];for(const F in R){const O=R[F];for(const G in O)h(O[G].object),delete O[G];delete R[F]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const N=i[D.id];for(const z in N){const R=N[z];for(const F in R){const O=R[F];for(const G in O)h(O[G].object),delete O[G];delete R[F]}}delete i[D.id]}function _(D){for(const N in i){const z=i[N];for(const R in z){const F=z[R];if(F[D.id]===void 0)continue;const O=F[D.id];for(const G in O)h(O[G].object),delete O[G];delete F[D.id]}}}function w(D){for(const N in i){const z=i[N],R=D.isInstancedMesh===!0?D.id:0,F=z[R];if(F!==void 0){for(const O in F){const G=F[O];for(const I in G)h(G[I].object),delete G[I];delete F[O]}delete z[R],Object.keys(z).length===0&&delete i[N]}}}function A(){E(),r=!0,a!==n&&(a=n,c(a.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function qm(s,t,e){let i;function n(l){i=l}function a(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Ym(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(_){return!(_!==1023&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!w&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:T}}function $m(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new Vn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!n||p===null||p.length===0||a&&!g)a?h(null):c();else{const x=a?0:i,y=x*4;let M=m.clippingState||null;l.value=M,M=h(p,u,y,f);for(let S=0;S!==y;++S)M[S]=e[S];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=f;y!==v;++y,M+=4)r.copy(d[y]).applyMatrix4(x,o),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class Yc extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Gd(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new vs(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=e;const r=new Oe(n,a),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new mc(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const fh=256,Km=3,Zm=20,Zd=256,jd=16,jm=3,Jm=new K,Qm=new Xt;class qr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mc(1,10,null),this._boxMesh=new Oe(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=Jm}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Qm));const g=new mc(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fh,pf(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=ph(t,!1,!1),i=Math.log2(t)-Km;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ph(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=eg());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/jd);for(let r=0;r<=i;r++){const o=qr.lodToRoughness(r,i);if(r>i-jm)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Zd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ig());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(a,0,i)}}function ph(s,t,e){return new Yc(s,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:Gr,depthBuffer:e})}function Wa(s,t,e){return new ui({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tg(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eg(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ig(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mh(){return Wa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gh(){return Wa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ng(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===303||f===304)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Yc(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===303||f===304,v=f===301||f===302;if(p||v){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new qr(s)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new qr(s)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===303?u.mapping=301:f===304&&(u.mapping=302),u}function l(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function sg(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Pr("WebGLRenderer: "+i+" extension not supported."),n}}}function ag(s,t,e,i){const n={},a=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],r.unregister(p);const v=a.get(p);v&&(t.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,y=g.count>=65535?Bd:zd,M=new y(Math.ceil(x/3)*6,1),S=M.array;if(v!==null){const _=v.array;m=v.version;for(let w=0,A=0;w<x;w+=3){const E=_[w+0],D=_[w+1],N=_[w+2];S[A++]=E,S[A++]=D,S[A++]=D,S[A++]=N,S[A++]=N,S[A++]=E}}else{m=g.version;for(let _=0,w=0;_<x;_+=3){const A=_+0,E=_+1,D=_+2;S[w++]=A,S[w++]=E,S[w++]=E,S[w++]=D,S[w++]=D,S[w++]=A}}M.version=m;const T=a.get(p);T&&t.remove(T),a.set(p,M)}function u(p){const v=a.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in n){const v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function rg(s,t,e){let i;function n(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){s.drawElements(i,u,a,d*r),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,a,d*r,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function og(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:Se("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function cg(s,t,e){const i=new WeakMap,n=new Te;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let E=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var f=E;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const _=new Float32Array(S*T*4*d),w=new kd(_,S,T,d);w.type=1015,w.needsUpdate=!0;const A=M*4;for(let D=0;D<d;D++){const N=m[D],z=x[D],R=y[D],F=S*T*4*D;for(let O=0;O<N.count;O++){const G=O*A;p===!0&&(n.fromBufferAttribute(N,O),_[F+G+0]=n.x,_[F+G+1]=n.y,_[F+G+2]=n.z,_[F+G+3]=0),v===!0&&(n.fromBufferAttribute(z,O),_[F+G+4]=n.x,_[F+G+5]=n.y,_[F+G+6]=n.z,_[F+G+7]=0),g===!0&&(n.fromBufferAttribute(R,O),_[F+G+8]=n.x,_[F+G+9]=n.y,_[F+G+10]=n.z,_[F+G+11]=R.itemSize===4?n.w:1)}}u={count:d,texture:w,size:new re(S,T)},i.set(o,u),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function lg(s,t,e,i,n){let a=new WeakMap;function r(c){const h=n.render.frame,d=c.geometry,u=t.get(c,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const hg={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function dg(s,t,e,i,n,a){const r=new Ci(t,e,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new li;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));const d=new Zf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,d),f=new aa(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,x=null,y=[],M=!1;this.setSize=function(S,T){r.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let _=0;_<y.length;_++){const w=y[_];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const T=r.width,_=r.height;y.length>0&&o===null&&(o=new Ci(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const w=n===!0&&y.some(A=>A.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&c===null&&(c=new gs(T,_),a===!0&&(c.format=1027,c.type=1020)),r.dispose(),r.depthTexture=w?c:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let A=0;A<y.length;A++){const E=y[A];E.setSize&&E.setSize(T,_),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(S,T){if(g||S.toneMapping===0&&y.length===0)return!1;if(x=T,T!==null){const _=T.width,w=T.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return M===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(S,T){S.toneMapping=m,g=!0;let _=r,w=o;for(let A=0;A<y.length;A++){const E=y[A];E.enabled!==!1&&(E.render(S,w,_,T),E.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,d.defines={},xe.getTransfer(p)===De&&(d.defines.SRGB_TRANSFER="");const A=hg[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(x),S.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Jd=new di,Qd=new gs(1,1),tu=new Hd(1),eu=new kd,iu=new Mf,nu=new Gd,vh=[],xh=[],yh=new Float32Array(16),bh=new Float32Array(9),_h=new Float32Array(4);function ra(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=vh[n];if(a===void 0&&(a=new Float32Array(n),vh[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function si(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ai(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function ro(s,t){let e=xh[t];e===void 0&&(e=new Int32Array(t),xh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ug(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;s.uniform2fv(this.addr,t),ai(e,t)}}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;s.uniform3fv(this.addr,t),ai(e,t)}}function mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;s.uniform4fv(this.addr,t),ai(e,t)}}function gg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ai(e,t)}else{if(si(e,i))return;_h.set(i),s.uniformMatrix2fv(this.addr,!1,_h),ai(e,i)}}function vg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ai(e,t)}else{if(si(e,i))return;bh.set(i),s.uniformMatrix3fv(this.addr,!1,bh),ai(e,i)}}function xg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ai(e,t)}else{if(si(e,i))return;yh.set(i),s.uniformMatrix4fv(this.addr,!1,yh),ai(e,i)}}function yg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;s.uniform2iv(this.addr,t),ai(e,t)}}function _g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;s.uniform3iv(this.addr,t),ai(e,t)}}function Mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;s.uniform4iv(this.addr,t),ai(e,t)}}function Sg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;s.uniform2uiv(this.addr,t),ai(e,t)}}function Tg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;s.uniform3uiv(this.addr,t),ai(e,t)}}function Eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;s.uniform4uiv(this.addr,t),ai(e,t)}}function oo(s){return s.version===0&&(s.compareFunction=519,s.needsUpdate=!0),s}function Ag(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=oo(Qd):a=Jd,e.setTexture2D(t||a,n)}function Rg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||iu,n)}function Cg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=oo(tu):a=nu,e.setTextureCube(t||a,n)}function Pg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||eu,n)}function Lg(s){switch(s){case 5126:return ug;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return wg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(s,t){s.uniform1fv(this.addr,t)}function Ig(s,t){const e=ra(t,this.size,2);s.uniform2fv(this.addr,e)}function Fg(s,t){const e=ra(t,this.size,3);s.uniform3fv(this.addr,e)}function Ng(s,t){const e=ra(t,this.size,4);s.uniform4fv(this.addr,e)}function kg(s,t){const e=ra(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ug(s,t){const e=ra(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function zg(s,t){const e=ra(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Bg(s,t){s.uniform1iv(this.addr,t)}function Og(s,t){s.uniform2iv(this.addr,t)}function Gg(s,t){s.uniform3iv(this.addr,t)}function Hg(s,t){s.uniform4iv(this.addr,t)}function Vg(s,t){s.uniform1uiv(this.addr,t)}function Wg(s,t){s.uniform2uiv(this.addr,t)}function Xg(s,t){s.uniform3uiv(this.addr,t)}function qg(s,t){s.uniform4uiv(this.addr,t)}function Yg(s,t,e){const i=this.cache,n=t.length,a=ro(e,n);si(i,a)||(s.uniform1iv(this.addr,a),ai(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=oo(Qd):r=Jd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,a[o])}function $g(s,t,e){const i=this.cache,n=t.length,a=ro(e,n);si(i,a)||(s.uniform1iv(this.addr,a),ai(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||iu,a[r])}function Kg(s,t,e){const i=this.cache,n=t.length,a=ro(e,n);si(i,a)||(s.uniform1iv(this.addr,a),ai(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=oo(tu):r=nu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,a[o])}function Zg(s,t,e){const i=this.cache,n=t.length,a=ro(e,n);si(i,a)||(s.uniform1iv(this.addr,a),ai(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||eu,a[r])}function jg(s){switch(s){case 5126:return Dg;case 35664:return Ig;case 35665:return Fg;case 35666:return Ng;case 35674:return kg;case 35675:return Ug;case 35676:return zg;case 5124:case 35670:return Bg;case 35667:case 35671:return Og;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Zg}}class Jg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}}class Qg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class t1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Mh(s,t){s.seq.push(t),s.map[t.id]=t}function e1(s,t,e){const i=s.name,n=i.length;for(qo.lastIndex=0;;){const a=qo.exec(i),r=qo.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){Mh(e,c===void 0?new Jg(o,s,t):new Qg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new t1(o),Mh(e,d)),e=d}}}class Lr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),l=t.getUniformLocation(e,o.name);e1(o,l,this)}const n=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Sh(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const i1=37297;let n1=0;function s1(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const wh=new ee;function a1(s){xe._getMatrix(wh,xe.workingColorSpace,s);const t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case Hr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Th(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+s1(s.getShaderSource(t),o)}else return a}function r1(s,t){const e=a1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const o1={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function c1(s,t){const e=o1[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new K;function l1(){xe.getLuminanceCoefficients(_r);const s=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function d1(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function u1(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ba(s){return s!==""}function Eh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ah(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(s){return s.replace(f1,p1)}function p1(s,t){const e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vc(e)}const m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(s){return s.replace(m1,g1)}function g1(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Ch(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const v1={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function x1(s){return v1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const y1={302:"ENVMAP_MODE_REFRACTION"};function b1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":y1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _1={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function M1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_1[s.combine]||"ENVMAP_BLENDING_NONE"}function S1(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=x1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=b1(e),d=M1(e),u=h1(e),f=d1(a),p=n.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ba).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ba).join(`
`),g.length>0&&(g+=`
`)):(v=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),g=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?le.tonemapping_pars_fragment:"",e.toneMapping!==0?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),l1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),r=vc(r),r=Eh(r,e),r=Ah(r,e),o=vc(o),o=Eh(o,e),o=Ah(o,e),r=Rh(r),o=Rh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+v+r,y=m+g+o,M=Sh(n,n.VERTEX_SHADER,x),S=Sh(n,n.FRAGMENT_SHADER,y);n.attachShader(p,M),n.attachShader(p,S),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(E){if(s.debug.checkShaderErrors){const D=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(M)||"",z=n.getShaderInfoLog(S)||"",R=D.trim(),F=N.trim(),O=z.trim();let G=!0,I=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,S);else{const k=Th(n,M,"vertex"),B=Th(n,S,"fragment");Se("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+k+`
`+B)}else R!==""?Zt("WebGLProgram: Program Info Log:",R):(F===""||O==="")&&(I=!1);I&&(E.diagnostics={runnable:G,programLog:R,vertexShader:{log:F,prefix:v},fragmentShader:{log:O,prefix:g}})}n.deleteShader(M),n.deleteShader(S),_=new Lr(n,p),w=u1(n,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(p,i1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}let w1=0;class T1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new E1(t),e.set(t,i)),i}}class E1{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}}function A1(s){return s===1030||s===37490||s===36285}function R1(s,t,e,i,n,a){const r=new zc,o=new T1,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,A,E,D,N){const z=E.fog,R=D.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||F,O),I=u[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Zt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const B=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,W=B!==void 0?B.length:0;let Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let nt,H,et,rt;if(I){const Pt=dn[I];nt=Pt.vertexShader,H=Pt.fragmentShader}else{nt=_.vertexShader,H=_.fragmentShader;const Pt=o.getVertexShaderStage(_),Le=o.getFragmentShaderStage(_);o.update(_,Pt,Le),et=Pt.id,rt=Le.id}const ct=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,ut=D.isBatchedMesh===!0,lt=!!_.map,Mt=!!_.matcap,It=!!G,Rt=It&&G.isPMREMTexture===!0,Ft=!!_.aoMap,kt=!!_.lightMap,Ot=!!_.bumpMap&&_.wireframe===!1,Jt=!!_.normalMap,$t=!!_.displacementMap,he=!!_.emissiveMap,Re=!!_.metalnessMap,ge=!!_.roughnessMap,Ie=_.anisotropy>0,q=_.clearcoat>0,Ke=_.diffuseRoughness>0,Ce=_.dispersion>0,fe=_.retroreflectivity>0,St=_.iridescence>0,Ze=_.sheen>0,Kt=_.transmission>0,te=Ie&&!!_.anisotropyMap,U=q&&!!_.clearcoatMap,C=q&&!!_.clearcoatNormalMap,j=q&&!!_.clearcoatRoughnessMap,mt=Ke&&!!_.diffuseRoughnessMap,ft=St&&!!_.iridescenceMap,yt=St&&!!_.iridescenceThicknessMap,_t=Ze&&!!_.sheenColorMap,at=Ze&&!!_.sheenRoughnessMap,ht=!!_.specularMap,bt=!!_.specularColorMap,V=!!_.specularIntensityMap,Z=Kt&&!!_.transmissionMap,tt=Kt&&!!_.thicknessMap,pt=!!_.gradientMap,vt=!!_.alphaMap,xt=_.alphaTest>0,Nt=!!_.alphaHash,jt=!!_.extensions;let gt=0;_.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(gt=s.toneMapping);const Wt=Rt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Qt={shaderID:I,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:H,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:rt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:ut,batchingColor:ut&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:Mt,envMap:It,envMapMode:It&&G.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?Wt.length-1:null,envMapSize:Rt?Wt[0].width:null,aoMap:Ft,lightMap:kt,bumpMap:Ot,normalMap:Jt,displacementMap:$t,emissiveMap:he,normalMapObjectSpace:Jt&&_.normalMapType===1,normalMapTangentSpace:Jt&&_.normalMapType===0,packedNormalMap:Jt&&_.normalMapType===0&&A1(_.normalMap.format),metalnessMap:Re,roughnessMap:ge,anisotropy:Ie,anisotropyMap:te,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:Ke,diffuseRoughnessMap:mt,dispersion:Ce,retroreflection:fe,iridescence:St,iridescenceMap:ft,iridescenceThicknessMap:yt,sheen:Ze,sheenColorMap:_t,sheenRoughnessMap:at,specularMap:ht,specularColorMap:bt,specularIntensityMap:V,transmission:Kt,transmissionMap:Z,thicknessMap:tt,gradientMap:pt,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:vt,alphaTest:xt,alphaHash:Nt,combine:_.combine,mapUv:lt&&f(_.map.channel),aoMapUv:Ft&&f(_.aoMap.channel),lightMapUv:kt&&f(_.lightMap.channel),bumpMapUv:Ot&&f(_.bumpMap.channel),normalMapUv:Jt&&f(_.normalMap.channel),displacementMapUv:$t&&f(_.displacementMap.channel),emissiveMapUv:he&&f(_.emissiveMap.channel),metalnessMapUv:Re&&f(_.metalnessMap.channel),roughnessMapUv:ge&&f(_.roughnessMap.channel),anisotropyMapUv:te&&f(_.anisotropyMap.channel),clearcoatMapUv:U&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(_.sheenRoughnessMap.channel),specularMapUv:ht&&f(_.specularMap.channel),specularColorMapUv:bt&&f(_.specularColorMap.channel),specularIntensityMapUv:V&&f(_.specularIntensityMap.channel),transmissionMapUv:Z&&f(_.transmissionMap.channel),thicknessMapUv:tt&&f(_.thicknessMap.channel),alphaMapUv:vt&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Jt||Ie),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(lt||vt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&Jt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Y,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&xe.getTransfer(_.map.colorSpace)===De,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&xe.getTransfer(_.emissiveMap.colorSpace)===De,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)w.push(A),w.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(w,_),m(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function x(_){const w=u[_.type];let A;if(w){const E=dn[w];A=Xd.clone(E.uniforms)}else A=_.uniforms;return A}function y(_,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new S1(s,w,_,n),c.push(A),h.set(w,A)),A}function M(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:T}}function C1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function P1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ph(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Lh(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=r(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);const y=o(u,f,p,v,g,m);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):e.push(y)}function c(u,f,p,v,g,m){const x=o(u,f,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||P1),i.length>1&&i.sort(f||Ph),n.length>1&&n.sort(f||Ph)}function d(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:l,unshift:c,finish:d,sort:h}}function L1(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Lh,s.set(i,[r])):n>=a.length?(r=new Lh,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function D1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Xt};break;case"SpotLight":e={position:new K,direction:new K,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new K,halfWidth:new K,halfHeight:new K};break}return s[t.id]=e,e}}}function I1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let F1=0;function N1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k1(s){const t=new D1,e=I1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);const n=new K,a=new Ht,r=new Ht;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,y=0,M=0,S=0,T=0,_=0,w=0,A=0,E=0;c.sort(N1);for(let N=0,z=c.length;N<z;N++){const R=c[N],F=R.color,O=R.intensity,G=R.distance;let I=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===1030?I=R.shadow.map.texture:I=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*O,d+=F.g*O,u+=F.b*O;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],O);E++}else if(R.isSunLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=I;const Y=B.getViewportCount();for(let nt=0;nt<Y;nt++)i.sunShadowMatrix[v+nt]=B.getMatrix(nt),i.sunShadowCascade[v+nt]=B._cascadeData[nt];v+=Y,p++}i.sun[f]=k,f++}else if(R.isDirectionalLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=I,i.directionalShadowMatrix[g]=R.shadow.matrix,S++}i.directional[g]=k,g++}else if(R.isSpotLight){const k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(F).multiplyScalar(O),k.distance=G,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[x]=k;const B=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,B.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=B.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=I,_++}x++}else if(R.isRectAreaLight){const k=t.get(R);k.color.copy(F).multiplyScalar(O),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=k,y++}else if(R.isPointLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=R.shadow.matrix,T++}i.point[m]=k,m++}else if(R.isHemisphereLight){const k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(O),k.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[M]=k,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==y||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==S||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=x,D.rectAreaLength=y,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=S,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=E,i.version=F1++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=0;const m=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const M=c[x];if(M.isSunLight){const S=i.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),d++}else if(M.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(M.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Dh(s){const t=new k1(s),e=[],i=[],n=[];function a(d){h.camera=d,e.length=0,i.length=0,n.length=0}function r(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function U1(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Dh(s),t.set(n,[o])):a>=r.length?(o=new Dh(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,O1=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],G1=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Ih=new Ht,ga=new K,Yo=new K;function H1(s,t,e){let i=new Ia;const n=new re,a=new re,r=new Te,o=new Xc,l=new jf,c={},h=e.maxTextureSize,d={0:1,1:0,2:2},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:z1,fragmentShader:B1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new li;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Oe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(T,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const A=s.getRenderTarget(),E=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(0),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=m!==this.type;z&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=T.length;R<F;R++){const O=T[R],G=O.shadow;if(G===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const I=G.getFrameExtents();n.multiply(I),a.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/I.x),n.x=a.x*I.x,G.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/I.y),n.y=a.y*I.y,G.mapSize.y=a.y));const k=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===3){if(O.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ci(n.x,n.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),G.map.texture.name=O.name+".shadowMap",G.map.depthTexture=new gs(n.x,n.y,1015),G.map.depthTexture.name=O.name+".shadowMapDepth",G.map.depthTexture.format=1026,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=1003,G.map.depthTexture.magFilter=1003}else O.isPointLight?(G.map=new Yc(n.x),G.map.depthTexture=new Hd(n.x,1014)):(G.map=new Ci(n.x,n.y),G.map.depthTexture=new gs(n.x,n.y,1014)),G.map.depthTexture.name=O.name+".shadowMap",G.map.depthTexture.format=1026,this.type===1?(G.map.depthTexture.compareFunction=k?518:515,G.map.depthTexture.minFilter=1006,G.map.depthTexture.magFilter=1006):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=1003,G.map.depthTexture.magFilter=1003);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);const B=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();O.isPointLight!==!0&&G.updateMatrices(O,w);const W=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let Y=0;Y<B;Y++){const nt=G.getCamera(Y);if(O.isPointLight){const H=G.camera,et=G.matrix,rt=O.distance||H.far;rt!==H.far&&(H.far=rt,H.updateProjectionMatrix()),ga.setFromMatrixPosition(O.matrixWorld),H.position.copy(ga),Yo.copy(H.position),Yo.add(O1[Y]),H.up.copy(G1[Y]),H.lookAt(Yo),H.updateMatrixWorld(),et.makeTranslation(-ga.x,-ga.y,-ga.z),Ih.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ih,H.coordinateSystem,H.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Y),s.clear();else{Y===0&&(s.setRenderTarget(G.map),s.clear());const H=G.getViewport(Y);r.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),N.viewport(r)}i=G.getFrustum(Y),M(_,w,nt,O,W,this.type)}G.isPointLightShadow!==!0&&this.type===3&&x(G,w),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(A,E,D)};function x(T,_){const w=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ci(n.x,n.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,w,f,v,null)}function y(T,_,w,A){let E=null;const D=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)E=D;else if(E=w.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=E.uuid,z=_.uuid;let R=c[N];R===void 0&&(R={},c[N]=R);let F=R[z];F===void 0&&(F=E.clone(),R[z]=F,_.addEventListener("dispose",S)),E=F}if(E.visible=_.visible,E.wireframe=_.wireframe,A===3?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=s.properties.get(E);N.light=w}return E}function M(T,_,w,A,E,D){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===3)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const R=t.update(T),F=T.material;if(Array.isArray(F)){const O=R.groups;for(let G=0,I=O.length;G<I;G++){const k=O[G],B=F[k.materialIndex];if(B&&B.visible){const W=y(T,B,A,D);T.onBeforeShadow(s,T,_,w,R,W,k),s.renderBufferDirect(w,null,R,W,T,k),T.onAfterShadow(s,T,_,w,R,W,k)}}}else if(F.visible){const O=y(T,F,A,D);T.onBeforeShadow(s,T,_,w,R,O,null),s.renderBufferDirect(w,null,R,O,T,null),T.onAfterShadow(s,T,_,w,R,O,null)}}const z=T.children;for(let R=0,F=z.length;R<F;R++)M(z[R],_,w,A,E,D)}function S(T){T.target.removeEventListener("dispose",S);for(const w in c){const A=c[w],E=T.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function V1(s,t){function e(){let V=!1;const Z=new Te;let tt=null;const pt=new Te(0,0,0,0);return{setMask:function(vt){tt!==vt&&!V&&(s.colorMask(vt,vt,vt,vt),tt=vt)},setLocked:function(vt){V=vt},setClear:function(vt,xt,Nt,jt,gt){gt===!0&&(vt*=jt,xt*=jt,Nt*=jt),Z.set(vt,xt,Nt,jt),pt.equals(Z)===!1&&(s.clearColor(vt,xt,Nt,jt),pt.copy(Z))},reset:function(){V=!1,tt=null,pt.set(-1,0,0,0)}}}function i(){let V=!1,Z=!1,tt=null,pt=null,vt=null;return{setReversed:function(xt){if(Z!==xt){const Nt=t.get("EXT_clip_control");xt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Z=xt;const jt=vt;vt=null,this.setClear(jt)}},getReversed:function(){return Z},setTest:function(xt){xt?ot(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(xt){tt!==xt&&!V&&(s.depthMask(xt),tt=xt)},setFunc:function(xt){if(Z&&(xt=uf[xt]),pt!==xt){switch(xt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=xt}},setLocked:function(xt){V=xt},setClear:function(xt){vt!==xt&&(vt=xt,Z&&(xt=1-xt),s.clearDepth(xt))},reset:function(){V=!1,tt=null,pt=null,vt=null,Z=!1}}}function n(){let V=!1,Z=null,tt=null,pt=null,vt=null,xt=null,Nt=null,jt=null,gt=null;return{setTest:function(Wt){V||(Wt?ot(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Wt){Z!==Wt&&!V&&(s.stencilMask(Wt),Z=Wt)},setFunc:function(Wt,Qt,Pt){(tt!==Wt||pt!==Qt||vt!==Pt)&&(s.stencilFunc(Wt,Qt,Pt),tt=Wt,pt=Qt,vt=Pt)},setOp:function(Wt,Qt,Pt){(xt!==Wt||Nt!==Qt||jt!==Pt)&&(s.stencilOp(Wt,Qt,Pt),xt=Wt,Nt=Qt,jt=Pt)},setLocked:function(Wt){V=Wt},setClear:function(Wt){gt!==Wt&&(s.clearStencil(Wt),gt=Wt)},reset:function(){V=!1,Z=null,tt=null,pt=null,vt=null,xt=null,Nt=null,jt=null,gt=null}}}const a=new e,r=new i,o=new n;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,S=null,T=null,_=null,w=new Xt(0,0,0),A=0,E=!1,D=null,N=null,z=null,R=null,F=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,I=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=I>=1):k.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=I>=2);let B=null,W={};const Y=s.getParameter(s.SCISSOR_BOX),nt=s.getParameter(s.VIEWPORT),H=new Te().fromArray(Y),et=new Te().fromArray(nt);function rt(V,Z,tt,pt){const vt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(V,xt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<tt;Nt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(Z+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return xt}const ct={};ct[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),r.setFunc(3),Ot(!1),Jt(1),ot(s.CULL_FACE),Ft(0);function ot(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function dt(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function ut(V,Z){return u[V]!==Z?(s.bindFramebuffer(V,Z),u[V]=Z,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Z),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function lt(V,Z){let tt=p,pt=!1;if(V){tt=f.get(Z),tt===void 0&&(tt=[],f.set(Z,tt));const vt=V.textures;if(tt.length!==vt.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Nt=vt.length;xt<Nt;xt++)tt[xt]=s.COLOR_ATTACHMENT0+xt;tt.length=vt.length,pt=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,pt=!0);pt&&s.drawBuffers(tt)}function Mt(V){return v!==V?(s.useProgram(V),v=V,!0):!1}const It={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};It[103]=s.MIN,It[104]=s.MAX;const Rt={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function Ft(V,Z,tt,pt,vt,xt,Nt,jt,gt,Wt){if(V===0){g===!0&&(dt(s.BLEND),g=!1);return}if(g===!1&&(ot(s.BLEND),g=!0),V!==5){if(V!==m||Wt!==E){if((x!==100||S!==100)&&(s.blendEquation(s.FUNC_ADD),x=100,S=100),Wt)switch(V){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Se("WebGLState: Invalid blending: ",V);break}else switch(V){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case 3:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",V);break}y=null,M=null,T=null,_=null,w.set(0,0,0),A=0,m=V,E=Wt}return}vt=vt||Z,xt=xt||tt,Nt=Nt||pt,(Z!==x||vt!==S)&&(s.blendEquationSeparate(It[Z],It[vt]),x=Z,S=vt),(tt!==y||pt!==M||xt!==T||Nt!==_)&&(s.blendFuncSeparate(Rt[tt],Rt[pt],Rt[xt],Rt[Nt]),y=tt,M=pt,T=xt,_=Nt),(jt.equals(w)===!1||gt!==A)&&(s.blendColor(jt.r,jt.g,jt.b,gt),w.copy(jt),A=gt),m=V,E=!1}function kt(V,Z){V.side===2?dt(s.CULL_FACE):ot(s.CULL_FACE);let tt=V.side===1;Z&&(tt=!tt),Ot(tt),V.blending===1&&V.transparent===!1?Ft(0):Ft(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),a.setMask(V.colorWrite);const pt=V.stencilWrite;o.setTest(pt),pt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),he(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(V){D!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),D=V)}function Jt(V){V!==0?(ot(s.CULL_FACE),V!==N&&(V===1?s.cullFace(s.BACK):V===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),N=V}function $t(V){V!==z&&(G&&s.lineWidth(V),z=V)}function he(V,Z,tt){V?(ot(s.POLYGON_OFFSET_FILL),(R!==Z||F!==tt)&&(R=Z,F=tt,r.getReversed()&&(Z=-Z,tt=-tt),s.polygonOffset(Z,tt))):dt(s.POLYGON_OFFSET_FILL)}function Re(V){V?ot(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function ge(V){V===void 0&&(V=s.TEXTURE0+O-1),B!==V&&(s.activeTexture(V),B=V)}function Ie(V,Z,tt){tt===void 0&&(B===null?tt=s.TEXTURE0+O-1:tt=B);let pt=W[tt];pt===void 0&&(pt={type:void 0,texture:void 0},W[tt]=pt),(pt.type!==V||pt.texture!==Z)&&(B!==tt&&(s.activeTexture(tt),B=tt),s.bindTexture(V,Z||ct[V]),pt.type=V,pt.texture=Z)}function q(){const V=W[B];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ke(){try{s.compressedTexImage2D(...arguments)}catch(V){Se("WebGLState:",V)}}function Ce(){try{s.compressedTexImage3D(...arguments)}catch(V){Se("WebGLState:",V)}}function fe(){try{s.texSubImage2D(...arguments)}catch(V){Se("WebGLState:",V)}}function St(){try{s.texSubImage3D(...arguments)}catch(V){Se("WebGLState:",V)}}function Ze(){try{s.compressedTexSubImage2D(...arguments)}catch(V){Se("WebGLState:",V)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){Se("WebGLState:",V)}}function te(){try{s.texStorage2D(...arguments)}catch(V){Se("WebGLState:",V)}}function U(){try{s.texStorage3D(...arguments)}catch(V){Se("WebGLState:",V)}}function C(){try{s.texImage2D(...arguments)}catch(V){Se("WebGLState:",V)}}function j(){try{s.texImage3D(...arguments)}catch(V){Se("WebGLState:",V)}}function mt(V){return d[V]!==void 0?d[V]:s.getParameter(V)}function ft(V,Z){d[V]!==Z&&(s.pixelStorei(V,Z),d[V]=Z)}function yt(V){H.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function _t(V){et.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),et.copy(V))}function at(V,Z){let tt=c.get(Z);tt===void 0&&(tt=new WeakMap,c.set(Z,tt));let pt=tt.get(V);pt===void 0&&(pt=s.getUniformBlockIndex(Z,V.name),s.uniformBlockBinding(Z,pt,pt),tt.set(V,pt))}function ht(V,Z,tt){const vt=c.get(Z).get(V);l[vt]!==tt&&(s.bindBufferBase(s.UNIFORM_BUFFER,vt,tt),l[vt]=tt)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,W={},u={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,S=null,T=null,_=null,w=new Xt(0,0,0),A=0,E=!1,D=null,N=null,z=null,R=null,F=null,H.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ot,disable:dt,bindFramebuffer:ut,drawBuffers:lt,useProgram:Mt,setBlending:Ft,setMaterial:kt,setFlipSided:Ot,setCullFace:Jt,setLineWidth:$t,setPolygonOffset:he,setScissorTest:Re,activeTexture:ge,bindTexture:Ie,unbindTexture:q,compressedTexImage2D:Ke,compressedTexImage3D:Ce,texImage2D:C,texImage3D:j,pixelStorei:ft,getParameter:mt,updateUBOMapping:at,uniformBlockBinding:ht,texStorage2D:te,texStorage3D:U,texSubImage2D:fe,texSubImage3D:St,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Kt,scissor:yt,viewport:_t,reset:bt}}function W1(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(U=>p.delete(U));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return g?new OffscreenCanvas(U,C):Da("canvas")}function x(U,C,j){let mt=1;const ft=te(U);if((ft.width>j||ft.height>j)&&(mt=j/Math.max(ft.width,ft.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const yt=Math.floor(mt*ft.width),_t=Math.floor(mt*ft.height);u===void 0&&(u=m(yt,_t));const at=C?m(yt,_t):u;return at.width=yt,at.height=_t,at.getContext("2d").drawImage(U,0,0,yt,_t),Zt("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+yt+"x"+_t+")."),at}else return"data"in U&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function y(U){return U.generateMipmaps}function M(U){s.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(U,C,j,mt,ft,yt=!1){if(U!==null){if(s[U]!==void 0)return s[U];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let _t;mt&&(_t=t.get("EXT_texture_norm16"),_t||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=C;if(C===s.RED&&(j===s.FLOAT&&(at=s.R32F),j===s.HALF_FLOAT&&(at=s.R16F),j===s.UNSIGNED_BYTE&&(at=s.R8),j===s.UNSIGNED_SHORT&&_t&&(at=_t.R16_EXT),j===s.SHORT&&_t&&(at=_t.R16_SNORM_EXT)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.R8UI),j===s.UNSIGNED_SHORT&&(at=s.R16UI),j===s.UNSIGNED_INT&&(at=s.R32UI),j===s.BYTE&&(at=s.R8I),j===s.SHORT&&(at=s.R16I),j===s.INT&&(at=s.R32I)),C===s.RG&&(j===s.FLOAT&&(at=s.RG32F),j===s.HALF_FLOAT&&(at=s.RG16F),j===s.UNSIGNED_BYTE&&(at=s.RG8),j===s.UNSIGNED_SHORT&&_t&&(at=_t.RG16_EXT),j===s.SHORT&&_t&&(at=_t.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RG8UI),j===s.UNSIGNED_SHORT&&(at=s.RG16UI),j===s.UNSIGNED_INT&&(at=s.RG32UI),j===s.BYTE&&(at=s.RG8I),j===s.SHORT&&(at=s.RG16I),j===s.INT&&(at=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RGB8UI),j===s.UNSIGNED_SHORT&&(at=s.RGB16UI),j===s.UNSIGNED_INT&&(at=s.RGB32UI),j===s.BYTE&&(at=s.RGB8I),j===s.SHORT&&(at=s.RGB16I),j===s.INT&&(at=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),j===s.UNSIGNED_INT&&(at=s.RGBA32UI),j===s.BYTE&&(at=s.RGBA8I),j===s.SHORT&&(at=s.RGBA16I),j===s.INT&&(at=s.RGBA32I)),C===s.RGB&&(j===s.UNSIGNED_SHORT&&_t&&(at=_t.RGB16_EXT),j===s.SHORT&&_t&&(at=_t.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(at=s.R11F_G11F_B10F)),C===s.RGBA){const ht=yt?Hr:xe.getTransfer(ft);j===s.FLOAT&&(at=s.RGBA32F),j===s.HALF_FLOAT&&(at=s.RGBA16F),j===s.UNSIGNED_BYTE&&(at=ht===De?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&_t&&(at=_t.RGBA16_EXT),j===s.SHORT&&_t&&(at=_t.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(U,C){let j;return U?C===null||C===1014||C===1020?j=s.DEPTH24_STENCIL8:C===1015?j=s.DEPTH32F_STENCIL8:C===1012&&(j=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===1014||C===1020?j=s.DEPTH_COMPONENT24:C===1015?j=s.DEPTH_COMPONENT32F:C===1012&&(j=s.DEPTH_COMPONENT16),j}function w(U,C){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function A(U){const C=new WeakRef(U);i.get(U).__ref=C,p.add(C),v.register(U,C,C)}function E(U){const C=i.get(U).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function D(U){z(U.target)}function N(U){R(U.target)}function z(U){U.removeEventListener("dispose",D),E(U),O(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&d.delete(U)}function R(U){U.removeEventListener("dispose",N),E(U),I(U)}function F(){for(const U of p){const C=U.deref();C!==void 0&&(C.isRenderTarget===!0?R(C):z(C))}p.clear(),d.clear()}function O(U){const C=i.get(U);if(C.__webglInit===void 0)return;const j=U.source,mt=f.get(j);if(mt){const ft=mt[C.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&G(U),Object.keys(mt).length===0&&f.delete(j)}i.remove(U)}function G(U){const C=i.get(U);s.deleteTexture(C.__webglTexture);const j=U.source,mt=f.get(j);delete mt[C.__cacheKey],r.memory.textures--}function I(U){const C=i.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();const j=U.depthTexture;if(j&&j.renderTarget===U&&z(j),U.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(C.__webglFramebuffer[ft]))for(let yt=0;yt<C.__webglFramebuffer[ft].length;yt++)s.deleteFramebuffer(C.__webglFramebuffer[ft][yt]);else s.deleteFramebuffer(C.__webglFramebuffer[ft]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ft])}else{if(Array.isArray(C.__webglFramebuffer))for(let ft=0;ft<C.__webglFramebuffer.length;ft++)s.deleteFramebuffer(C.__webglFramebuffer[ft]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ft=0;ft<C.__webglColorRenderbuffer.length;ft++)C.__webglColorRenderbuffer[ft]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ft]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const mt=U.textures;for(let ft=0,yt=mt.length;ft<yt;ft++){const _t=i.get(mt[ft]);_t.__webglTexture&&(s.deleteTexture(_t.__webglTexture),r.memory.textures--),i.remove(mt[ft])}i.remove(U)}let k=0;function B(){k=0}function W(){return k}function Y(U){k=U}function nt(){const U=k;return U>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,U}function H(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function et(U,C){const j=i.get(U);if(U.isVideoTexture&&Ze(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){const mt=U.image;if(mt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(j,U,C);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function rt(U,C){const j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){kt(j,U,C);return}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function ct(U,C){const j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){kt(j,U,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function ot(U,C){const j=i.get(U);if(U.version>0&&j.__version!==U.version){Ot(j,U,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}const dt={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},ut={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},lt={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Mt(U,C){if(C.type===1015&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===1006||C.magFilter===1007||C.magFilter===1005||C.magFilter===1008||C.minFilter===1006||C.minFilter===1007||C.minFilter===1005||C.minFilter===1008)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,dt[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,dt[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,dt[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,ut[C.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,ut[C.minFilter]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,lt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===1003||C.minFilter!==1005&&C.minFilter!==1008||C.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function It(U,C){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",D),A(C));const mt=C.source;let ft=f.get(mt);ft===void 0&&(ft={},f.set(mt,ft));const yt=H(C);if(yt!==U.__cacheKey){ft[yt]===void 0&&(ft[yt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,j=!0),ft[yt].usedTimes++;const _t=ft[U.__cacheKey];_t!==void 0&&(ft[U.__cacheKey].usedTimes--,_t.usedTimes===0&&G(C)),U.__cacheKey=yt,U.__webglTexture=ft[yt].texture}return j}function Rt(U,C,j){return Math.floor(Math.floor(U/j)/C)}function Ft(U,C,j,mt){const yt=U.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,j,mt,C.data);else{yt.sort((V,Z)=>V.start-Z.start);let _t=0;for(let V=1;V<yt.length;V++){const Z=yt[_t],tt=yt[V],pt=Z.start+Z.count,vt=Rt(tt.start,C.width,4),xt=Rt(Z.start,C.width,4);tt.start<=pt+1&&vt===xt&&Rt(tt.start+tt.count-1,C.width,4)===vt?Z.count=Math.max(Z.count,tt.start+tt.count-Z.start):(++_t,yt[_t]=tt)}yt.length=_t+1;const at=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),bt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let V=0,Z=yt.length;V<Z;V++){const tt=yt[V],pt=Math.floor(tt.start/4),vt=Math.ceil(tt.count/4),xt=pt%C.width,Nt=Math.floor(pt/C.width),jt=vt,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,xt,Nt,jt,gt,j,mt,C.data)}U.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,at),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function kt(U,C,j){let mt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(mt=s.TEXTURE_3D);const ft=It(U,C),yt=C.source;e.bindTexture(mt,U.__webglTexture,s.TEXTURE0+j);const _t=i.get(yt);if(yt.version!==_t.__version||ft===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const gt=xe.getPrimaries(xe.workingColorSpace),Wt=C.colorSpace===""?null:xe.getPrimaries(C.colorSpace),Qt=C.colorSpace===""||gt===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let ht=x(C.image,!1,n.maxTextureSize);ht=Kt(C,ht);const bt=a.convert(C.format,C.colorSpace),V=a.convert(C.type);let Z=T(C.internalFormat,bt,V,C.normalized,C.colorSpace,C.isVideoTexture);Mt(mt,C);let tt;const pt=C.mipmaps,vt=C.isVideoTexture!==!0,xt=_t.__version===void 0||ft===!0,Nt=yt.dataReady,jt=w(C,ht);if(C.isDepthTexture)Z=_(C.format===1027,C.type),xt&&(vt?e.texStorage2D(s.TEXTURE_2D,1,Z,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,Z,ht.width,ht.height,0,bt,V,null));else if(C.isDataTexture)if(pt.length>0){vt&&xt&&e.texStorage2D(s.TEXTURE_2D,jt,Z,pt[0].width,pt[0].height);for(let gt=0,Wt=pt.length;gt<Wt;gt++)tt=pt[gt],vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,tt.width,tt.height,bt,V,tt.data):e.texImage2D(s.TEXTURE_2D,gt,Z,tt.width,tt.height,0,bt,V,tt.data);C.generateMipmaps=!1}else vt?(xt&&e.texStorage2D(s.TEXTURE_2D,jt,Z,ht.width,ht.height),Nt&&Ft(C,ht,bt,V)):e.texImage2D(s.TEXTURE_2D,0,Z,ht.width,ht.height,0,bt,V,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){vt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Z,pt[0].width,pt[0].height,ht.depth);for(let gt=0,Wt=pt.length;gt<Wt;gt++)if(tt=pt[gt],C.format!==1023)if(bt!==null)if(vt){if(Nt)if(C.layerUpdates.size>0){const Qt=uh(tt.width,tt.height,C.format,C.type);for(const Pt of C.layerUpdates){const Le=tt.data.subarray(Pt*Qt/tt.data.BYTES_PER_ELEMENT,(Pt+1)*Qt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Pt,tt.width,tt.height,1,bt,Le)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,ht.depth,bt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,Z,tt.width,tt.height,ht.depth,0,tt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,tt.width,tt.height,ht.depth,bt,V,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,Z,tt.width,tt.height,ht.depth,0,bt,V,tt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{vt&&xt&&e.texStorage2D(s.TEXTURE_2D,jt,Z,pt[0].width,pt[0].height);for(let gt=0,Wt=pt.length;gt<Wt;gt++)tt=pt[gt],C.format!==1023?bt!==null?vt?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,tt.width,tt.height,bt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,Z,tt.width,tt.height,0,tt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,tt.width,tt.height,bt,V,tt.data):e.texImage2D(s.TEXTURE_2D,gt,Z,tt.width,tt.height,0,bt,V,tt.data)}else if(C.isDataArrayTexture)if(vt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Z,ht.width,ht.height,ht.depth),Nt)if(C.layerUpdates.size>0){const gt=uh(ht.width,ht.height,C.format,C.type);for(const Wt of C.layerUpdates){const Qt=ht.data.subarray(Wt*gt/ht.data.BYTES_PER_ELEMENT,(Wt+1)*gt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Wt,ht.width,ht.height,1,bt,V,Qt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,V,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,ht.width,ht.height,ht.depth,0,bt,V,ht.data);else if(C.isData3DTexture)vt?(xt&&e.texStorage3D(s.TEXTURE_3D,jt,Z,ht.width,ht.height,ht.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,V,ht.data)):e.texImage3D(s.TEXTURE_3D,0,Z,ht.width,ht.height,ht.depth,0,bt,V,ht.data);else if(C.isFramebufferTexture){if(xt)if(vt)e.texStorage2D(s.TEXTURE_2D,jt,Z,ht.width,ht.height);else{let gt=ht.width,Wt=ht.height;for(let Qt=0;Qt<jt;Qt++)e.texImage2D(s.TEXTURE_2D,Qt,Z,gt,Wt,0,bt,V,null),gt>>=1,Wt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in s){const gt=s.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),ht.parentNode!==gt){gt.appendChild(ht),d.add(C),gt.onpaint=Wt=>{const Qt=Wt.changedElements;for(const Pt of d)Qt.includes(Pt.image)&&(Pt.needsUpdate=!0)},gt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ht);else{const Qt=s.RGBA,Pt=s.RGBA,Le=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Qt,Pt,Le,ht)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(vt&&xt){const gt=te(pt[0]);e.texStorage2D(s.TEXTURE_2D,jt,Z,gt.width,gt.height)}for(let gt=0,Wt=pt.length;gt<Wt;gt++)tt=pt[gt],vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,bt,V,tt):e.texImage2D(s.TEXTURE_2D,gt,Z,bt,V,tt);C.generateMipmaps=!1}else if(vt){if(xt){const gt=te(ht);e.texStorage2D(s.TEXTURE_2D,jt,Z,gt.width,gt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,V,ht)}else e.texImage2D(s.TEXTURE_2D,0,Z,bt,V,ht);y(C)&&C.mipmapsAutoUpdate===!0&&M(mt),_t.__version=yt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Ot(U,C,j){if(C.image.length!==6)return;const mt=It(U,C),ft=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+j);const yt=i.get(ft);if(ft.version!==yt.__version||mt===!0){e.activeTexture(s.TEXTURE0+j);const _t=xe.getPrimaries(xe.workingColorSpace),at=C.colorSpace===""?null:xe.getPrimaries(C.colorSpace),ht=C.colorSpace===""||_t===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const bt=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,Z=[];for(let Pt=0;Pt<6;Pt++)!bt&&!V?Z[Pt]=x(C.image[Pt],!0,n.maxCubemapSize):Z[Pt]=V?C.image[Pt].image:C.image[Pt],Z[Pt]=Kt(C,Z[Pt]);const tt=Z[0],pt=a.convert(C.format,C.colorSpace),vt=a.convert(C.type);let xt=T(C.internalFormat,pt,vt,C.normalized,C.colorSpace);const Nt=C.isVideoTexture!==!0,jt=yt.__version===void 0||mt===!0,gt=ft.dataReady;let Wt=w(C,tt);Mt(s.TEXTURE_CUBE_MAP,C);let Qt;if(C.isDepthTexture){if(xt=_(C.format===1027,C.type),jt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,tt.width,tt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,tt.width,tt.height,0,pt,vt,null)}else if(bt){Nt&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,xt,tt.width,tt.height);for(let Pt=0;Pt<6;Pt++){Qt=Z[Pt].mipmaps;for(let Le=0;Le<Qt.length;Le++){const ri=Qt[Le];C.format!==1023?pt!==null?Nt?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le,0,0,ri.width,ri.height,pt,ri.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le,xt,ri.width,ri.height,0,ri.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le,0,0,ri.width,ri.height,pt,vt,ri.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le,xt,ri.width,ri.height,0,pt,vt,ri.data)}}}else{if(Qt=C.mipmaps,Nt&&jt){Qt.length>0&&Wt++;const Pt=te(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,xt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(V){Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,Z[Pt].width,Z[Pt].height,pt,vt,Z[Pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,Z[Pt].width,Z[Pt].height,0,pt,vt,Z[Pt].data);for(let Le=0;Le<Qt.length;Le++){const Dn=Qt[Le].image[Pt].image;Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le+1,0,0,Dn.width,Dn.height,pt,vt,Dn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le+1,xt,Dn.width,Dn.height,0,pt,vt,Dn.data)}}else{Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,pt,vt,Z[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,xt,pt,vt,Z[Pt]);for(let Le=0;Le<Qt.length;Le++){const ri=Qt[Le];Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le+1,0,0,pt,vt,ri.image[Pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Le+1,xt,pt,vt,ri.image[Pt])}}}y(C)&&C.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),yt.__version=ft.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Jt(U,C,j,mt,ft,yt){const _t=a.convert(j.format,j.colorSpace),at=a.convert(j.type),ht=T(j.internalFormat,_t,at,j.normalized,j.colorSpace),bt=i.get(C),V=i.get(j);if(V.__renderTarget=C,!bt.__hasExternalTextures){const Z=Math.max(1,C.width>>yt),tt=Math.max(1,C.height>>yt);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,yt,ht,Z,tt,C.depth,0,_t,at,null):e.texImage2D(ft,yt,ht,Z,tt,0,_t,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),St(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,ft,V.__webglTexture,0,fe(C)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,ft,V.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $t(U,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){const mt=C.depthTexture,ft=mt&&mt.isDepthTexture?mt.type:null,yt=_(C.stencilBuffer,ft),_t=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(C),yt,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(C),yt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,yt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,U)}else{const mt=C.textures;for(let ft=0;ft<mt.length;ft++){const yt=mt[ft],_t=a.convert(yt.format,yt.colorSpace),at=a.convert(yt.type),ht=T(yt.internalFormat,_t,at,yt.normalized,yt.colorSpace);St(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(C),ht,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(C),ht,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ht,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(U,C,j){const mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ft=i.get(C.depthTexture);ft.__renderTarget=C;const yt=mt?C.depthTexture.image[0]:C.depthTexture.image;(!ft.__webglTexture||yt.width!==C.width||yt.height!==C.height)&&(yt.width=C.width,yt.height=C.height,C.depthTexture.needsUpdate=!0),mt?ot(C.depthTexture,0):et(C.depthTexture,0);const _t=ft.__webglTexture,at=fe(C),ht=mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,bt=C.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===1026)St(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,ht,_t,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,bt,ht,_t,0);else if(C.depthTexture.format===1027)St(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,ht,_t,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,bt,ht,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(U){const C=i.get(U),j=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const mt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),mt){const ft=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,mt.removeEventListener("dispose",ft)};mt.addEventListener("dispose",ft),C.__depthDisposeCallback=ft}C.__boundDepthTexture=mt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let mt=0;mt<6;mt++)he(C.__webglFramebuffer[mt],U,mt);else U.texture.mipmaps.length>0?he(C.__webglFramebuffer[0],U,0):he(C.__webglFramebuffer,U,0);else if(j){C.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[mt]),C.__webglDepthbuffer[mt]===void 0)C.__webglDepthbuffer[mt]=s.createRenderbuffer(),$t(C.__webglDepthbuffer[mt],U,!1);else{const ft=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,yt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),$t(C.__webglDepthbuffer,U,!1);else{const ft=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(U,C,j){const mt=i.get(U);C!==void 0&&Jt(mt.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Re(U)}function Ie(U){const C=U.texture,j=i.get(U),mt=i.get(C);U.addEventListener("dispose",N),A(U);const ft=U.textures,yt=U.isWebGLCubeRenderTarget===!0,_t=ft.length>1;if(_t||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=C.version,r.memory.textures++),yt){j.__webglFramebuffer=[];for(let at=0;at<6;at++)if(C.mipmaps.length>0){j.__webglFramebuffer[at]=[];for(let ht=0;ht<C.mipmaps.length;ht++)j.__webglFramebuffer[at][ht]=s.createFramebuffer()}else j.__webglFramebuffer[at]=s.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let at=0;at<C.mipmaps.length;at++)j.__webglFramebuffer[at]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(_t)for(let at=0,ht=ft.length;at<ht;at++){const bt=i.get(ft[at]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),r.memory.textures++)}if(U.samples>0&&St(U)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let at=0;at<ft.length;at++){const ht=ft[at];j.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[at]);const bt=a.convert(ht.format,ht.colorSpace),V=a.convert(ht.type),Z=T(ht.internalFormat,bt,V,ht.normalized,ht.colorSpace,U.isXRRenderTarget===!0),tt=fe(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,Z,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,j.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),$t(j.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,C);for(let at=0;at<6;at++)if(C.mipmaps.length>0)for(let ht=0;ht<C.mipmaps.length;ht++)Jt(j.__webglFramebuffer[at][ht],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,ht);else Jt(j.__webglFramebuffer[at],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);y(C)?M(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let at=0,ht=ft.length;at<ht;at++){const bt=ft[at],V=i.get(bt);let Z=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Z=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,V.__webglTexture),Mt(Z,bt),Jt(j.__webglFramebuffer,U,bt,s.COLOR_ATTACHMENT0+at,Z,0),y(bt)&&M(Z)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(at=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,mt.__webglTexture),Mt(at,C),C.mipmaps.length>0)for(let ht=0;ht<C.mipmaps.length;ht++)Jt(j.__webglFramebuffer[ht],U,C,s.COLOR_ATTACHMENT0,at,ht);else Jt(j.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,at,0);y(C)?M(at):C.mipmaps.length>0&&s.texParameteri(at,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Re(U)}function q(U){const C=U.textures;for(let j=0,mt=C.length;j<mt;j++){const ft=C[j];if(y(ft)&&ft.mipmapsAutoUpdate===!0){const yt=S(U),_t=i.get(ft).__webglTexture;e.bindTexture(yt,_t),M(yt),e.unbindTexture()}}}const Ke=[];function Ce(U){if(U.samples>0){if(St(U)===!1){const C=U.textures,j=U.width,mt=U.height;let ft=s.COLOR_BUFFER_BIT;const yt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=i.get(U),at=C.length>1;if(at)for(let bt=0;bt<C.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let bt=0;bt<C.length;bt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);const V=i.get(C[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,V,0)}s.blitFramebuffer(0,0,j,mt,0,0,j,mt,ft,s.NEAREST),l===!0&&(Ke.length=0,Ke.push(s.COLOR_ATTACHMENT0+bt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Ke.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let bt=0;bt<C.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[bt]);const V=i.get(C[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,V,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function fe(U){return Math.min(n.maxSamples,U.samples)}function St(U){const C=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ze(U){const C=r.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Kt(U,C){const j=U.colorSpace,mt=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Gr&&j!==""&&(xe.getTransfer(j)===De?(mt!==1023||ft!==1009)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",j)),C}function te(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=B,this.getTextureUnits=W,this.setTextureUnits=Y,this.setTexture2D=et,this.setTexture2DArray=rt,this.setTexture3D=ct,this.setTextureCube=ot,this.rebindTextures=ge,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=St,this.dispose=F}function X1(s,t){function e(i,n=""){let a;const r=xe.getTransfer(n);if(i===1009)return s.UNSIGNED_BYTE;if(i===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===1012)return s.UNSIGNED_SHORT;if(i===1013)return s.INT;if(i===1014)return s.UNSIGNED_INT;if(i===1015)return s.FLOAT;if(i===1016)return s.HALF_FLOAT;if(i===1021)return s.ALPHA;if(i===1022)return s.RGB;if(i===1023)return s.RGBA;if(i===1026)return s.DEPTH_COMPONENT;if(i===1027)return s.DEPTH_STENCIL;if(i===1028)return s.RED;if(i===1029)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===1031)return s.RG_INTEGER;if(i===1033)return s.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(r===De)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===36196||i===37492)return r===De?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===37808)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return r===De?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===36492)return r===De?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class $1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Vd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ui({vertexShader:q1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K1 extends bs{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new $1,m={},x=e.getContextAttributes();let y=null,M=null;const S=[],T=[],_=new re;let w=null,A=null;const E=new Hi;E.viewport=new Te;const D=new Hi;D.viewport=new Te;const N=[E,D],z=new r0;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let et=S[H];return et===void 0&&(et=new Eo,S[H]=et),et.getTargetRaySpace()},this.getControllerGrip=function(H){let et=S[H];return et===void 0&&(et=new Eo,S[H]=et),et.getGripSpace()},this.getHand=function(H){let et=S[H];return et===void 0&&(et=new Eo,S[H]=et),et.getHandSpace()};function O(H){const et=T.indexOf(H.inputSource);if(et===-1)return;const rt=S[et];rt!==void 0&&(rt.update(H.inputSource,H.frame,c||r),rt.dispatchEvent({type:H.type,data:H.inputSource}))}function G(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",I);for(let H=0;H<S.length;H++){const et=T[H];et!==null&&(T[H]=null,S[H].disconnect(et))}R=null,F=null,g.reset();for(const H in m)delete m[H];if(t.setRenderTarget(y),f=null,u=null,d=null,n=null,M=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),A!==null){const H=A.camera;H.fov=A.fov,H.zoom=A.zoom,H.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",G),n.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ct=null,ot=null;x.depth&&(ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?1027:1026,ct=x.stencil?1020:1014);const dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ci(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new gs(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ci(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),nt.setContext(n),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(H){for(let et=0;et<H.removed.length;et++){const rt=H.removed[et],ct=T.indexOf(rt);ct>=0&&(T[ct]=null,S[ct].disconnect(rt))}for(let et=0;et<H.added.length;et++){const rt=H.added[et];let ct=T.indexOf(rt);if(ct===-1){for(let dt=0;dt<S.length;dt++)if(dt>=T.length){T.push(rt),ct=dt;break}else if(T[dt]===null){T[dt]=rt,ct=dt;break}if(ct===-1)break}const ot=S[ct];ot&&ot.connect(rt)}}function k(H,et){et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let et=H.near,rt=H.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),z.near=D.near=E.near=et,z.far=D.far=E.far=rt,(R!==z.near||F!==z.far)&&(n.updateRenderState({depthNear:z.near,depthFar:z.far}),R=z.near,F=z.far),z.layers.mask=H.layers.mask|6,E.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;const ct=H.parent,ot=z.cameras;k(z,ct);for(let dt=0;dt<ot.length;dt++)k(ot[dt],ct);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&H.isPerspectiveCamera&&(A={camera:H,fov:H.fov,zoom:H.zoom}),B(H,z,ct)};function B(H,et,rt){rt===null?H.matrix.copy(et.matrixWorld):(H.matrix.copy(rt.matrixWorld),H.matrix.invert(),H.matrix.multiply(et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(et.projectionMatrix),H.projectionMatrixInverse.copy(et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=fc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(H){return m[H]};let W=null;function Y(H,et){if(h=et.getViewerPose(c||r),p=et,h!==null){const rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ct=!1;rt.length!==z.cameras.length&&(z.cameras.length=0,ct=!0);for(let lt=0;lt<rt.length;lt++){const Mt=rt[lt];let It=null;if(f!==null)It=f.getViewport(Mt);else{const Ft=d.getViewSubImage(u,Mt);It=Ft.viewport,lt===0&&(t.setRenderTargetTextures(M,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(M))}let Rt=N[lt];Rt===void 0&&(Rt=new Hi,Rt.layers.enable(lt),Rt.viewport=new Te,N[lt]=Rt),Rt.matrix.fromArray(Mt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Mt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(It.x,It.y,It.width,It.height),lt===0&&(z.matrix.copy(Rt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ct===!0&&z.cameras.push(Rt)}const ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const lt=d.getDepthInformation(rt[0]);lt&&lt.isValid&&lt.texture&&g.init(lt,n.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let lt=0;lt<rt.length;lt++){const Mt=rt[lt].camera;if(Mt){let It=m[Mt];It||(It=new Vd,m[Mt]=It);const Rt=d.getCameraImage(Mt);It.sourceTexture=Rt}}}}for(let rt=0;rt<S.length;rt++){const ct=T[rt],ot=S[rt];ct!==null&&ot!==void 0&&ot.update(ct,et,c||r)}W&&W(H,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}const nt=new $d;nt.setAnimationLoop(Y),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}}const Z1=new Ht,su=new ee;su.set(-1,0,0,0,1,0,0,0,1);function j1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Wd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),d(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(su),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function J1(s,t,e,i){let n={},a={};function r(x,y){const M=y.program;i.uniformBlockBinding(x,M,n[x.id])}function o(x,y){let M=n[x.id];M===void 0&&(p(x),M=l(x),n[x.id]=M,x.addEventListener("dispose",g));const S=y.program;i.updateUBOMapping(x,S);const T=t.render.frame;a[x.id]!==T&&(c(x),a[x.id]=T)}function l(x){const y=s.createBuffer(),M=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(x){const y=n[x.id],M=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){const w=M[T];if(Array.isArray(w))for(let A=0,E=w.length;A<E;A++)h(w[A],T,A,S);else h(w,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,M,S){if(u(x,y,M,S)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let A=0;A<_.length;A++){const E=_[A],D=v(E,!0);d(E,x.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function u(x,y,M,S){const T=x.value,_=y+"_"+M;if(Array.isArray(T)){S[_]===void 0&&(S[_]=[]);const w=S[_];let A=!1;for(let E=0;E<T.length;E++)f(T[E],w,E)===!0&&(A=!0);return A}return f(T,S,_)}function f(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const S=y[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let M=0;const S=16;for(let _=0,w=y.length;_<w;_++){const A=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,D=A.length;E<D;E++){const N=A[E],z=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(y[_])||Array.isArray(N.value);let F=M;for(let G=0,I=z.length;G<I;G++){const k=z[G],B=v(k,R),W=M%S,Y=W%B.boundary,nt=W+Y;M+=Y,nt!==0&&S-nt<B.storage&&(M+=S-nt),G===0&&(F=M),M+=B.storage}const O=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new O((M-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}const T=M%S;return T>0&&(M+=S-T),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const y=x.target;y.removeEventListener("dispose",g),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function m(){for(const x in n)s.deleteBuffer(n[x]);n={},a={}}return{bind:r,update:o,dispose:m}}const Q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let cn=null;function tv(){return cn===null&&(cn=new Qs(Q1,16,16,1030,1016),cn.name="DFG_LUT",cn.minFilter=1006,cn.magFilter=1006,cn.wrapS=1001,cn.wrapT=1001,cn.generateMipmaps=!1,cn.needsUpdate=!0),cn}class ev{constructor(t={}){const{canvas:e=hf(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=1009}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=f,g=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const _=[],w=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let D=!1,N=null,z=null,R=null,F=null;this._outputColorSpace=Ei;let O=0,G=0,I=null,k=-1,B=null;const W=new Te,Y=new Te;let nt=null;const H=new Xt(0);let et=0,rt=e.width,ct=e.height,ot=1,dt=null,ut=null;const lt=new Te(0,0,rt,ct),Mt=new Te(0,0,rt,ct);let It=!1;const Rt=new Ia,Ft=new Hc;let kt=!1,Ot=!1;const Jt=new Ht,$t=new K,he=new Te,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function Ie(){return I===null?ot:1}let q=i;function Ke(L,X){return e.getContext(L,X)}let Ce,fe,St,Ze,Kt,te,U,C,j,mt,ft,yt,_t,at,ht,bt,V,Z,tt,pt,vt,xt,Nt;try{const L={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r187"),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),q===null){const X="webgl2";if(q=Ke(X,L),q===null)throw Ke(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(L){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Se("WebGLRenderer: "+L.message),L}function jt(){Ce=new sg(q),Ce.init(),vt=new X1(q,Ce),fe=new Ym(q,Ce,t,vt),St=new V1(q,Ce),fe.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),z=q.createFramebuffer(),R=q.createFramebuffer(),F=q.createFramebuffer(),Ze=new og(q),Kt=new C1,te=new W1(q,Ce,St,Kt,fe,vt,Ze),U=new ng(E),C=new l0(q),xt=new Xm(q,C),j=new ag(q,C,Ze,xt),mt=new lg(q,j,C,xt,Ze),Z=new cg(q,fe,te),ht=new $m(Kt),ft=new R1(E,U,Ce,fe,xt,ht),yt=new j1(E,Kt),_t=new L1,at=new U1(Ce),V=new Wm(E,U,St,mt,p,l),bt=new H1(E,mt,fe),Nt=new J1(q,Ze,fe,St),tt=new qm(q,Ce,Ze),pt=new rg(q,Ce,Ze),Ze.programs=ft.programs,E.capabilities=fe,E.extensions=Ce,E.properties=Kt,E.renderLists=_t,E.shadowMap=bt,E.state=St,E.info=Ze}v!==1009&&(A=new dg(v,e.width,e.height,o,n,a));const gt=new K1(E,q);this.xr=gt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const L=Ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(L){L!==void 0&&(ot=L,this.setSize(rt,ct,!1))},this.getSize=function(L){return L.set(rt,ct)},this.setSize=function(L,X,st=!0){if(gt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=L,ct=X,e.width=Math.floor(L*ot),e.height=Math.floor(X*ot),st===!0&&(e.style.width=L+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(rt*ot,ct*ot).floor()},this.setDrawingBufferSize=function(L,X,st){rt=L,ct=X,ot=st,e.width=Math.floor(L*st),e.height=Math.floor(X*st),this.setViewport(0,0,L,X)},this.setEffects=function(L){if(v===1009){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let X=0;X<L.length;X++)if(L[X].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(lt)},this.setViewport=function(L,X,st,J){L.isVector4?lt.set(L.x,L.y,L.z,L.w):lt.set(L,X,st,J),St.viewport(W.copy(lt).multiplyScalar(Ie()).round())},this.getScissor=function(L){return L.copy(Mt)},this.setScissor=function(L,X,st,J){L.isVector4?Mt.set(L.x,L.y,L.z,L.w):Mt.set(L,X,st,J),St.scissor(Y.copy(Mt).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(L){St.setScissorTest(It=L)},this.setOpaqueSort=function(L){dt=L},this.setTransparentSort=function(L){ut=L},this.getClearColor=function(L){return L.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,st=!0){let J=0;if(L){let Q=!1;if(I!==null){const Tt=I.texture.format;Q=g.has(Tt)}if(Q){const Tt=I.texture.type,Ut=m.has(Tt),wt=V.getClearColor(),Lt=V.getClearAlpha(),Gt=wt.r,oe=wt.g,pe=wt.b;Ut?(x[0]=Gt,x[1]=oe,x[2]=pe,x[3]=Lt,q.clearBufferuiv(q.COLOR,0,x)):(y[0]=Gt,y[1]=oe,y[2]=pe,y[3]=Lt,q.clearBufferiv(q.COLOR,0,y))}else J|=q.COLOR_BUFFER_BIT}X&&(J|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(J|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&q.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),N=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),V.dispose(),_t.dispose(),at.dispose(),te.dispose(),Kt.dispose(),U.dispose(),mt.dispose(),j.dispose(),xt.dispose(),Nt.dispose(),ft.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",gl),gt.removeEventListener("sessionend",vl),es.stop()};function Wt(L){L.preventDefault(),Cl("WebGLRenderer: Context Lost."),D=!0}function Qt(){Cl("WebGLRenderer: Context Restored."),D=!1;const L=Ze.autoReset,X=bt.enabled,st=bt.autoUpdate,J=bt.needsUpdate,Q=bt.type;jt(),Ze.autoReset=L,bt.enabled=X,bt.autoUpdate=st,bt.needsUpdate=J,bt.type=Q}function Pt(L){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Le(L){const X=L.target;X.removeEventListener("dispose",Le),ri(X)}function ri(L){Dn(L),Kt.remove(L)}function Dn(L){const X=Kt.get(L).programs;X!==void 0&&(X.forEach(function(st){ft.releaseProgram(st)}),L.isShaderMaterial&&ft.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,st,J,Q,Tt){X===null&&(X=Re);const Ut=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,wt=af(L,X,st,J,Q);St.setMaterial(J,Ut);let Lt=st.index,Gt=1;if(J.wireframe===!0){if(Lt=j.getWireframeAttribute(st),Lt===void 0)return;Gt=2}const oe=st.drawRange,pe=st.attributes.position;let zt=oe.start*Gt,me=(oe.start+oe.count)*Gt;Tt!==null&&(zt=Math.max(zt,Tt.start*Gt),me=Math.min(me,(Tt.start+Tt.count)*Gt)),Lt!==null?(zt=Math.max(zt,0),me=Math.min(me,Lt.count)):pe!=null&&(zt=Math.max(zt,0),me=Math.min(me,pe.count));const Je=me-zt;if(Je<0||Je===1/0)return;xt.setup(Q,J,wt,st,Lt);let Ge,Ue=tt;if(Lt!==null&&(Ge=C.get(Lt),Ue=pt,Ue.setIndex(Ge)),Q.isMesh)J.wireframe===!0?(St.setLineWidth(J.wireframeLinewidth*Ie()),Ue.setMode(q.LINES)):Ue.setMode(q.TRIANGLES);else if(Q.isLine){let fi=J.linewidth;fi===void 0&&(fi=1),St.setLineWidth(fi*Ie()),Q.isLineSegments?Ue.setMode(q.LINES):Q.isLineLoop?Ue.setMode(q.LINE_LOOP):Ue.setMode(q.LINE_STRIP)}else Q.isPoints?Ue.setMode(q.POINTS):Q.isSprite&&Ue.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))Ue.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const fi=Q._multiDrawStarts,Bt=Q._multiDrawCounts,_i=Q._multiDrawCount,Ee=Lt?C.get(Lt).bytesPerElement:1,is=Kt.get(J).currentProgram.getUniforms();for(let pi=0;pi<_i;pi++)is.setValue(q,"_gl_DrawID",pi),Ue.render(fi[pi]/Ee,Bt[pi])}else if(Q.isInstancedMesh)Ue.renderInstances(zt,Je,Q.count);else if(st.isInstancedBufferGeometry){const fi=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Bt=Math.min(st.instanceCount,fi);Ue.renderInstances(zt,Je,Bt)}else Ue.render(zt,Je)};function ml(L,X,st,J){N!==null&&L.isNodeMaterial&&N.setObject(J,L),kt===!0&&ht.setState(L,st,!1),L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=1,L.needsUpdate=!0,oa(L,X,J),L.side=0,L.needsUpdate=!0,oa(L,X,J),L.side=2):oa(L,X,J)}this.compile=function(L,X,st=null){st===null&&(st=L),N!==null&&N.renderStart(L,X,st),T=at.get(st),T.init(X),w.push(T),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),L!==st&&L.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Ot=this.localClippingEnabled,kt=ht.init(this.clippingPlanes,Ot),kt===!0&&ht.setGlobalState(this.clippingPlanes,X),N!==null&&bt.render(T.state.shadowsArray,st,X);const J=new Set;return L.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Tt=Q.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){const wt=Tt[Ut];ml(wt,st,X,Q),J.add(wt)}else ml(Tt,st,X,Q),J.add(Tt)}),T=w.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(L,X,st=null){const J=this.compile(L,X,st);return new Promise(Q=>{function Tt(){if(J.forEach(function(Ut){const Lt=Kt.get(Ut).currentProgram;(Lt===void 0||Lt.isReady())&&J.delete(Ut)}),J.size===0){Q(L);return}setTimeout(Tt,10)}Ce.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let vo=null;function nf(L){vo&&vo(L)}function gl(){es.stop()}function vl(){es.start()}const es=new $d;es.setAnimationLoop(nf),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(L){vo=L,gt.setAnimationLoop(L),L===null?es.stop():es.start()},gt.addEventListener("sessionstart",gl),gt.addEventListener("sessionend",vl),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(L,X);const st=gt.enabled===!0&&gt.isPresenting===!0,J=A!==null&&(I===null||st)&&A.begin(E,I);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(X),X=gt.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,X,I),T=at.get(L,w.length),T.init(X),T.state.textureUnits=te.getTextureUnits(),w.push(T),Jt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Ft.setFromArrayCamera(X):Rt.setFromProjectionMatrix(Jt,2e3,X.reversedDepth),Ot=this.localClippingEnabled,kt=ht.init(this.clippingPlanes,Ot),S=_t.get(L,_.length),S.init(),_.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){const Ut=E.xr.getDepthSensingMesh();Ut!==null&&xo(Ut,X,-1/0,E.sortObjects)}xo(L,X,0,E.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),E.sortObjects===!0&&S.sort(dt,ut),ge=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ge&&V.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ht.beginShadows();const Q=T.state.shadowsArray;if(bt.render(Q,L,X),kt===!0&&ht.endShadows(),(J&&A.hasRenderPass())===!1){const Ut=S.opaque,wt=S.transmissive;if(T.setupLights(),X.isArrayCamera){const Lt=X.cameras;if(wt.length>0)for(let Gt=0,oe=Lt.length;Gt<oe;Gt++){const pe=Lt[Gt];yl(Ut,wt,L,pe)}ge&&V.render(L);for(let Gt=0,oe=Lt.length;Gt<oe;Gt++){const pe=Lt[Gt];xl(S,L,pe,pe.viewport)}}else wt.length>0&&yl(Ut,wt,L,X),ge&&V.render(L),xl(S,L,X)}I!==null&&G===0&&(te.updateMultisampleRenderTarget(I),te.updateRenderTargetMipmap(I)),J&&A.end(E),L.isScene===!0&&L.onAfterRender(E,L,X),xt.resetDefaultState(),k=-1,B=null,w.pop(),w.length>0?(T=w[w.length-1],te.setTextureUnits(T.state.textureUnits),kt===!0&&ht.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function xo(L,X,st,J){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)st=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){const Ut=X.isArrayCamera?Ft:Rt;if(!L.frustumCulled||L.intersectsFrustum(Ut)){J&&he.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Jt);const wt=mt.update(L),Lt=L.material;Lt.visible&&S.push(L,wt,Lt,st,he.z,null,X)}}else if(L.isMesh||L.isLine||L.isPoints){const Ut=X.isArrayCamera?Ft:Rt;if(!L.frustumCulled||L.intersectsFrustum(Ut)){const wt=mt.update(L),Lt=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),he.copy(L.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),he.copy(wt.boundingSphere.center)),he.applyMatrix4(L.matrixWorld).applyMatrix4(Jt)),Array.isArray(Lt)){const Gt=wt.groups;for(let oe=0,pe=Gt.length;oe<pe;oe++){const zt=Gt[oe],me=Lt[zt.materialIndex];me&&me.visible&&S.push(L,wt,me,st,he.z,zt,X)}}else Lt.visible&&S.push(L,wt,Lt,st,he.z,null,X)}}}const Tt=L.children;for(let Ut=0,wt=Tt.length;Ut<wt;Ut++)xo(Tt[Ut],X,st,J)}function xl(L,X,st,J){const{opaque:Q,transmissive:Tt,transparent:Ut}=L;T.setupLightsView(st),kt===!0&&ht.setGlobalState(E.clippingPlanes,st),J&&St.viewport(W.copy(J)),Q.length>0&&Ya(Q,X,st),Tt.length>0&&Ya(Tt,X,st),Ut.length>0&&Ya(Ut,X,st),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function yl(L,X,st,J){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){const zt=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new Ci(1,1,{generateMipmaps:!0,type:zt?1016:1009,minFilter:1008,samples:Math.max(4,fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}const Tt=T.state.transmissionRenderTarget[J.id],Ut=J.viewport||W;Tt.setSize(Ut.z*E.transmissionResolutionScale,Ut.w*E.transmissionResolutionScale);const wt=E.getRenderTarget(),Lt=E.getActiveCubeFace(),Gt=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(H),et=E.getClearAlpha(),et<1&&E.setClearColor(16777215,.5),E.clear(),ge&&V.render(st);const oe=E.toneMapping;E.toneMapping=0;const pe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),kt===!0&&ht.setGlobalState(E.clippingPlanes,J),Ya(L,st,J),te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let me=0,Je=X.length;me<Je;me++){const Ge=X[me],{object:Ue,geometry:fi,material:Bt,group:_i}=Ge;if(Bt.side===2&&Ue.layers.test(J.layers)){const Ee=Bt.side;Bt.side=1,Bt.needsUpdate=!0,bl(Ue,st,J,fi,Bt,_i),Bt.side=Ee,Bt.needsUpdate=!0,zt=!0}}zt===!0&&(te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt))}E.setRenderTarget(wt,Lt,Gt),E.setClearColor(H,et),pe!==void 0&&(J.viewport=pe),E.toneMapping=oe}function Ya(L,X,st){const J=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Tt=L.length;Q<Tt;Q++){const Ut=L[Q],{object:wt,geometry:Lt,group:Gt}=Ut;let oe=Ut.material;oe.allowOverride===!0&&J!==null&&(oe=J),wt.layers.test(st.layers)&&bl(wt,X,st,Lt,oe,Gt)}}function bl(L,X,st,J,Q,Tt){N!==null&&Q.isNodeMaterial&&N.setObject(L,Q),L.onBeforeRender(E,X,st,J,Q,Tt),L.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Q.onBeforeRender(E,X,st,J,L,Tt),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=1,Q.needsUpdate=!0,E.renderBufferDirect(st,X,J,Q,L,Tt),Q.side=0,Q.needsUpdate=!0,E.renderBufferDirect(st,X,J,Q,L,Tt),Q.side=2):E.renderBufferDirect(st,X,J,Q,L,Tt),L.onAfterRender(E,X,st,J,Q,Tt)}function _l(L){let X=0;for(const st of L)st.texture!==null&&X++;return X}function oa(L,X,st){X.isScene!==!0&&(X=Re);const J=Kt.get(L),Q=T.state.lights,Tt=T.state.shadowsArray,Ut=Q.state.version,wt=ft.getParameters(L,Q.state,Tt,X,st,T.state.lightProbeGridArray),Lt=ft.getProgramCacheKey(wt);let Gt=J.programs;J.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;const oe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;J.envMap=U.get(L.envMap||J.environment,oe),J.envMapRotation=J.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,Gt===void 0&&(L.addEventListener("dispose",Le),Gt=new Map,J.programs=Gt,J.programVariants=new Map);let pe=Gt.get(Lt);if(pe!==void 0){if(J.currentProgram===pe&&J.lightsStateVersion===Ut)return Sl(L,wt),pe}else wt.uniforms=ft.getUniforms(L),N!==null&&L.isNodeMaterial&&N.build(L,st,wt),L.onBeforeCompile(wt,E),pe=ft.acquireProgram(wt,Lt),Gt.set(Lt,pe),J.uniforms=wt.uniforms;const zt=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(zt.clippingPlanes=ht.uniform),Sl(L,wt),J.needsLights=of(L),J.lightsStateVersion=Ut,J.needsLights&&(zt.ambientLightColor.value=Q.state.ambient,zt.lightProbe.value=Q.state.probe,zt.sunLights.value=Q.state.sun,zt.sunLightShadows.value=Q.state.sunShadow,zt.directionalLights.value=Q.state.directional,zt.directionalLightShadows.value=Q.state.directionalShadow,zt.spotLights.value=Q.state.spot,zt.spotLightShadows.value=Q.state.spotShadow,zt.rectAreaLights.value=Q.state.rectArea,zt.ltc_1.value=Q.state.rectAreaLTC1,zt.ltc_2.value=Q.state.rectAreaLTC2,zt.pointLights.value=Q.state.point,zt.pointLightShadows.value=Q.state.pointShadow,zt.hemisphereLights.value=Q.state.hemi,zt.sunShadowMatrix.value=Q.state.sunShadowMatrix,zt.sunShadowCascade.value=Q.state.sunShadowCascade,zt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,zt.spotLightMatrix.value=Q.state.spotLightMatrix,zt.spotLightMap.value=Q.state.spotLightMap,zt.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=_l(T.state.lightProbeGridArray),J.currentProgram=pe,J.uniformsList=null,pe}function sf(L,X,st,J,Q){const Tt=Kt.get(L),Ut=Tt.currentProgram.id+","+J+","+Q;let wt=Tt.programVariants.get(Ut);return wt===void 0?(wt=oa(L,X,st),Tt.programVariants.set(Ut,wt)):(Tt.currentProgram=wt,Tt.uniformsList=null,Tt.outputColorSpace=J,Tt.toneMapping=Q),wt}function Ml(L){if(L.uniformsList===null){const X=L.currentProgram.getUniforms();L.uniformsList=Lr.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function Sl(L,X){const st=Kt.get(L);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function af(L,X,st,J,Q){X.isScene!==!0&&(X=Re),te.resetTextureUnits();const Tt=X.fog,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,wt=I===null?E.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xe.workingColorSpace,Lt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Gt=U.get(J.envMap||Ut,Lt),oe=J.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pe=!!st.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!st.morphAttributes.position,me=!!st.morphAttributes.normal,Je=!!st.morphAttributes.color;let Ge=0;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ge=E.toneMapping);const Ue=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,fi=Ue!==void 0?Ue.length:0,Bt=Kt.get(J),_i=T.state.lights;if(kt===!0&&(Ot===!0||L!==B)){const qe=L===B&&J.id===k;ht.setState(J,L,qe)}let Ee=!1,is=!1;J.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==_i.state.version||Q.isBatchedMesh&&Bt.batching===!1||!Q.isBatchedMesh&&Bt.batching===!0||Q.isBatchedMesh&&Bt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Bt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Bt.instancing===!1||!Q.isInstancedMesh&&Bt.instancing===!0||Q.isSkinnedMesh&&Bt.skinning===!1||!Q.isSkinnedMesh&&Bt.skinning===!0||Q.isInstancedMesh&&Bt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Bt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Bt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Bt.instancingMorph===!1&&Q.morphTexture!==null||Bt.envMap!==Gt||J.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ht.numPlanes||Bt.numIntersection!==ht.numIntersection)||Bt.vertexAlphas!==oe||Bt.vertexTangents!==pe||Bt.morphTargets!==zt||Bt.morphNormals!==me||Bt.morphColors!==Je||Bt.morphTargetsCount!==fi||Bt.numLightProbeGrids!==_l(T.state.lightProbeGridArray)?Ee=!0:(Bt.outputColorSpace!==wt||Bt.toneMapping!==Ge)&&(is=!0):(Ee=!0,Bt.__version=J.version);let pi=Bt.currentProgram;(Ee===!0||is===!0)&&(pi=is===!0?sf(J,X,Q,wt,Ge):oa(J,X,Q),N&&J.isNodeMaterial&&N.onUpdateProgram(J,pi,Bt));let $a=!1,In=!1,ns=!1;const _e=pi.getUniforms(),hi=Bt.uniforms;if(St.useProgram(pi.program)&&($a=!0,In=!0,ns=!0),J.id!==k&&(k=J.id,In=!0),$a||B!==L){St.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),_e.setValue(q,"projectionMatrix",L.projectionMatrix),_e.setValue(q,"viewMatrix",L.matrixWorldInverse);const oi=_e.map.cameraPosition;oi!==void 0&&oi.setValue(q,$t.setFromMatrixPosition(L.matrixWorld)),fe.logarithmicDepthBuffer&&_e.setValue(q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(q,"isOrthographic",L.isOrthographicCamera===!0),B!==L&&(B=L,In=!0,ns=!0)}if(Bt.needsLights&&(_i.state.sunShadowMap.length>0&&_e.setValue(q,"sunShadowMap",_i.state.sunShadowMap,te),_i.state.directionalShadowMap.length>0&&_e.setValue(q,"directionalShadowMap",_i.state.directionalShadowMap,te),_i.state.spotShadowMap.length>0&&_e.setValue(q,"spotShadowMap",_i.state.spotShadowMap,te),_i.state.pointShadowMap.length>0&&_e.setValue(q,"pointShadowMap",_i.state.pointShadowMap,te)),Q.isSkinnedMesh){_e.setOptional(q,Q,"bindMatrix"),_e.setOptional(q,Q,"bindMatrixInverse");const qe=Q.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),_e.setValue(q,"boneTexture",qe.boneTexture,te))}Q.isBatchedMesh&&(_e.setOptional(q,Q,"batchingTexture"),_e.setValue(q,"batchingTexture",Q._matricesTexture,te),_e.setOptional(q,Q,"batchingIdTexture"),_e.setValue(q,"batchingIdTexture",Q._indirectTexture,te),_e.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_e.setValue(q,"batchingColorTexture",Q._colorsTexture,te));const qi=st.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&Z.update(Q,st,pi),(In||Bt.receiveShadow!==Q.receiveShadow)&&(Bt.receiveShadow=Q.receiveShadow,_e.setValue(q,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(hi.envMapIntensity.value=X.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=tv()),In){if(_e.setValue(q,"toneMappingExposure",E.toneMappingExposure),Bt.needsLights&&rf(hi,ns),Tt&&J.fog===!0&&yt.refreshFogUniforms(hi,Tt),yt.refreshMaterialUniforms(hi,J,ot,ct,T.state.transmissionRenderTarget[L.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){const qe=M;let oi=0;for(const pn of T.state.lightProbeGridArray)pn.texture!==null&&(qe.textures[oi]=pn.texture,qe.min[oi]=pn.boundingBox.min,qe.max[oi]=pn.boundingBox.max,qe.resolution[oi]=pn.resolution,oi++);for(const pn in qe)qe[pn].length=oi;hi.probesSH.value=qe.textures,hi.probesMin.value=qe.min,hi.probesMax.value=qe.max,hi.probesResolution.value=qe.resolution}Lr.upload(q,Ml(Bt),hi,te)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Lr.upload(q,Ml(Bt),hi,te),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(q,"center",Q.center),_e.setValue(q,"modelViewMatrix",Q.modelViewMatrix),_e.setValue(q,"normalMatrix",Q.normalMatrix),_e.setValue(q,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const qe=J.uniformsGroups;for(let oi=0,pn=qe.length;oi<pn;oi++){const Tl=qe[oi];Nt.update(Tl,pi),Nt.bind(Tl,pi)}}return pi}function rf(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.sunLights.needsUpdate=X,L.sunLightShadows.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function of(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,X,st){const J=Kt.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Kt.get(L.texture).__webglTexture=X,Kt.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:st,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){const st=Kt.get(L);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(L,X=0,st=0){I=L,O=X,G=st;let J=null,Q=!1,Tt=!1;if(L){const wt=Kt.get(L);if(wt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(q.FRAMEBUFFER,wt.__webglFramebuffer),W.copy(L.viewport),Y.copy(L.scissor),nt=L.scissorTest,St.viewport(W),St.scissor(Y),St.setScissorTest(nt),k=-1;return}else if(wt.__webglFramebuffer===void 0)te.setupRenderTarget(L);else if(wt.__hasExternalTextures)te.rebindTextures(L,Kt.get(L.texture).__webglTexture,Kt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const oe=L.depthTexture;if(wt.__boundDepthTexture!==oe){if(oe!==null&&Kt.has(oe)&&(L.width!==oe.image.width||L.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(L)}}const Lt=L.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);const Gt=Kt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Gt[X])?J=Gt[X][st]:J=Gt[X],Q=!0):L.samples>0&&te.useMultisampledRTT(L)===!1?J=Kt.get(L).__webglMultisampledFramebuffer:Array.isArray(Gt)?J=Gt[st]:J=Gt,W.copy(L.viewport),Y.copy(L.scissor),nt=L.scissorTest}else W.copy(lt).multiplyScalar(ot).floor(),Y.copy(Mt).multiplyScalar(ot).floor(),nt=It;if(st!==0&&(J=z),St.bindFramebuffer(q.FRAMEBUFFER,J)&&St.drawBuffers(L,J),St.viewport(W),St.scissor(Y),St.setScissorTest(nt),Q){const wt=Kt.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,st)}else if(Tt){const wt=X;for(let Lt=0;Lt<L.textures.length;Lt++){const Gt=Kt.get(L.textures[Lt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Lt,Gt.__webglTexture,st,wt)}}else if(L!==null&&st!==0){const wt=Kt.get(L.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,wt.__webglTexture,st)}k=-1};function wl(L){const X=Kt.get(L);return(X.__readFormat!==L.format||X.__readType!==L.type)&&(X.__readFormat=L.format,X.__readType=L.type,X.__formatReadable=fe.textureFormatReadable(L.format),X.__typeReadable=fe.textureTypeReadable(L.type)),X}this.readRenderTargetPixels=function(L,X,st,J,Q,Tt,Ut,wt=0){if(!(L&&L.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){St.bindFramebuffer(q.FRAMEBUFFER,Lt);try{const Gt=L.textures[wt],oe=Gt.format,pe=Gt.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+wt);const zt=wl(Gt);if(zt.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-J&&st>=0&&st<=L.height-Q&&q.readPixels(X,st,J,Q,vt.convert(oe),vt.convert(pe),Tt)}finally{const Gt=I!==null?Kt.get(I).__webglFramebuffer:null;St.bindFramebuffer(q.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(L,X,st,J,Q,Tt,Ut,wt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(X>=0&&X<=L.width-J&&st>=0&&st<=L.height-Q){St.bindFramebuffer(q.FRAMEBUFFER,Lt);const Gt=L.textures[wt],oe=Gt.format,pe=Gt.type;L.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+wt);const zt=wl(Gt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const me=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,me),q.bufferData(q.PIXEL_PACK_BUFFER,Tt.byteLength,q.STREAM_READ),q.readPixels(X,st,J,Q,vt.convert(oe),vt.convert(pe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Je=I!==null?Kt.get(I).__webglFramebuffer:null;St.bindFramebuffer(q.FRAMEBUFFER,Je);const Ge=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await df(q,Ge,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,me),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Tt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(me),q.deleteSync(Ge),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,st=0){const J=Math.pow(2,-st),Q=Math.floor(L.image.width*J),Tt=Math.floor(L.image.height*J),Ut=X!==null?X.x:0,wt=X!==null?X.y:0;te.setTexture2D(L,0),q.copyTexSubImage2D(q.TEXTURE_2D,st,0,0,Ut,wt,Q,Tt),St.unbindTexture()},this.copyTextureToTexture=function(L,X,st=null,J=null,Q=0,Tt=0){let Ut,wt,Lt,Gt,oe,pe,zt,me,Je;const Ge=L.isCompressedTexture?L.mipmaps[Tt]:L.image;if(st!==null)Ut=st.max.x-st.min.x,wt=st.max.y-st.min.y,Lt=st.isBox3?st.max.z-st.min.z:1,Gt=st.min.x,oe=st.min.y,pe=st.isBox3?st.min.z:0;else{const _e=Math.pow(2,-Q);Ut=Math.floor(Ge.width*_e),wt=Math.floor(Ge.height*_e),L.isDataArrayTexture?Lt=Ge.depth:L.isData3DTexture?Lt=Math.floor(Ge.depth*_e):Lt=1,Gt=0,oe=0,pe=0}J!==null?(zt=J.x,me=J.y,Je=J.z):(zt=0,me=0,Je=0);const Ue=vt.convert(X.format),fi=vt.convert(X.type);let Bt;X.isData3DTexture?(te.setTexture3D(X,0),Bt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(te.setTexture2DArray(X,0),Bt=q.TEXTURE_2D_ARRAY):(te.setTexture2D(X,0),Bt=q.TEXTURE_2D),St.activeTexture(q.TEXTURE0),St.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),St.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),St.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const _i=St.getParameter(q.UNPACK_ROW_LENGTH),Ee=St.getParameter(q.UNPACK_IMAGE_HEIGHT),is=St.getParameter(q.UNPACK_SKIP_PIXELS),pi=St.getParameter(q.UNPACK_SKIP_ROWS),$a=St.getParameter(q.UNPACK_SKIP_IMAGES);St.pixelStorei(q.UNPACK_ROW_LENGTH,Ge.width),St.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ge.height),St.pixelStorei(q.UNPACK_SKIP_PIXELS,Gt),St.pixelStorei(q.UNPACK_SKIP_ROWS,oe),St.pixelStorei(q.UNPACK_SKIP_IMAGES,pe);const In=L.isDataArrayTexture||L.isData3DTexture,ns=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){const _e=Kt.get(L),hi=Kt.get(X),qi=Kt.get(_e.__renderTarget),qe=Kt.get(hi.__renderTarget);St.bindFramebuffer(q.READ_FRAMEBUFFER,qi.__webglFramebuffer),St.bindFramebuffer(q.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let oi=0;oi<Lt;oi++)In&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Kt.get(L).__webglTexture,Q,pe+oi),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Kt.get(X).__webglTexture,Tt,Je+oi)),q.blitFramebuffer(Gt,oe,Gt+Ut,oe+wt,zt,me,zt+Ut,me+wt,q.DEPTH_BUFFER_BIT,q.NEAREST);St.bindFramebuffer(q.READ_FRAMEBUFFER,null),St.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||L.isRenderTargetTexture||Kt.has(L)){const _e=Kt.get(L),hi=Kt.get(X);St.bindFramebuffer(q.READ_FRAMEBUFFER,R),St.bindFramebuffer(q.DRAW_FRAMEBUFFER,F);for(let qi=0;qi<Lt;qi++)In?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,_e.__webglTexture,Q,pe+qi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,_e.__webglTexture,Q),ns?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,hi.__webglTexture,Tt,Je+qi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,hi.__webglTexture,Tt),Q!==0?q.blitFramebuffer(Gt,oe,Gt+Ut,oe+wt,zt,me,zt+Ut,me+wt,q.COLOR_BUFFER_BIT,q.NEAREST):ns?q.copyTexSubImage3D(Bt,Tt,zt,me,Je+qi,Gt,oe,Ut,wt):q.copyTexSubImage2D(Bt,Tt,zt,me,Gt,oe,Ut,wt);St.bindFramebuffer(q.READ_FRAMEBUFFER,null),St.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ns?L.isDataTexture||L.isData3DTexture?q.texSubImage3D(Bt,Tt,zt,me,Je,Ut,wt,Lt,Ue,fi,Ge.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Bt,Tt,zt,me,Je,Ut,wt,Lt,Ue,Ge.data):q.texSubImage3D(Bt,Tt,zt,me,Je,Ut,wt,Lt,Ue,fi,Ge):L.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Tt,zt,me,Ut,wt,Ue,fi,Ge.data):L.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Tt,zt,me,Ge.width,Ge.height,Ue,Ge.data):q.texSubImage2D(q.TEXTURE_2D,Tt,zt,me,Ut,wt,Ue,fi,Ge);St.pixelStorei(q.UNPACK_ROW_LENGTH,_i),St.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ee),St.pixelStorei(q.UNPACK_SKIP_PIXELS,is),St.pixelStorei(q.UNPACK_SKIP_ROWS,pi),St.pixelStorei(q.UNPACK_SKIP_IMAGES,$a),Tt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(Bt),St.unbindTexture()},this.initRenderTarget=function(L){Kt.get(L).__webglFramebuffer===void 0&&te.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?te.setTextureCube(L,0):L.isData3DTexture?te.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?te.setTexture2DArray(L,0):te.setTexture2D(L,0),St.unbindTexture()},this.resetState=function(){O=0,G=0,I=null,St.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const Fh=["spruce","aspen"],Nh=["spruce","aspen","stump","raccoon-n","fox-n","raccoon","fox","crow","rat","rabbit","mantle","mantle-n","branch","branch-n","bark","bark-n","stone","stone-n","sky","fir","sedge","prairie","moss","soil","cedar","feathers","down","willow","weed","fern"],kh=["spruce","aspen","bole","stump","raccoon","fox","crow","rat","rabbit","juvenile","owl","stone","branch","willow","weed","fern"],Fa=s=>window.fieldFiles?.[s]??"./field/"+s;async function iv(s){return nv(await(await fetch(Fa(s+".bin"))).arrayBuffer())}function nv(s){const t=new DataView(s),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=t.getFloat32(8,!0),a=new Float32Array(e*3),r=new Float32Array(e*3),o=new Float32Array(e*2);for(let d=0;d<e;d++){const u=12+d*14;for(let f=0;f<3;f++)a[d*3+f]=t.getInt16(u+f*2,!0)*n/32767,r[d*3+f]=t.getInt8(u+6+f)/127;for(let f=0;f<2;f++)o[d*2+f]=t.getUint16(u+10+f*2,!0)/65535}const l=12+14*e,c=e>65535?new Uint32Array(s.slice(l),0,i):new Uint16Array(s,l,i),h=new li;return h.setAttribute("position",new We(a,3)),h.setAttribute("normal",new We(r,3)),h.setAttribute("uv",new We(o,2)),h.setIndex(new We(c,1)),h}async function sv(s){const t={},e={},i={},n=new e0,a=typeof createImageBitmap=="function"?new a0:null;let r=0;const o=()=>s(++r/(Nh.length+kh.length+Fh.length));return await Promise.all([...Fh.map(async l=>{const c=await fetch(Fa(l+"-tips.bin"));t[l]=new Float32Array(await c.arrayBuffer()),o()}),...Nh.map(async l=>{const c=Fa(l+".webp"),h=l.startsWith("raccoon")||l.startsWith("fox"),d=a&&!h?await a.loadAsync(c).catch(()=>null):null,u=d?new di(d):await n.loadAsync(c);d&&(u.needsUpdate=!0),u.flipY=!1,u.wrapS=1e3,l!=="sky"&&(u.wrapT=1e3),!l.endsWith("-n")&&l!=="sky"&&l!=="down"&&(u.colorSpace=Ei),u.anisotropy=l==="mantle"?8:4,e[l]=u,o()}),...kh.map(async l=>{i[l]=await iv(l),o()})]),{maps:e,meshes:i,tips:t}}const Vt=Math.PI*2,av=Math.PI/180,$=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),it=(s,t,e)=>s+(t-s)*e,xc=s=>s*s*(3-2*s),b=(s,t,e)=>xc($((e-s)/(t-s))),ne=(s,t,e,i)=>it(s,t,1-Math.exp(-e*i)),Yt=s=>s-Vt*Math.floor((s+Math.PI)/Vt),au=s=>Math.round(360+s*180/Math.PI)%360,Xa=s=>["N","NE","E","SE","S","SW","W","NW"][Math.round(au(s)/45)%8],He=s=>({x:Math.sin(s),z:-Math.cos(s)}),Dt=(s,t)=>Math.atan2(t.x-s.x,s.z-t.z),Et=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z),Pe=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z);function be(s){let t=s;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Ne(s,t){const e=Math.floor(s),i=Math.floor(t),n=(r,o)=>{let l=Math.imul(r,1588635695)^Math.imul(o,1117695901);return l=Math.imul(l^l>>>15,2246822519),((l^l>>>13)>>>0)/2147483648-1},a=xc(s-e);return it(it(n(e,i),n(e+1,i),a),it(n(e,i+1),n(e+1,i+1),a),xc(t-i))}const Sa=s=>{const t=Math.floor((s+24)%24*60+1e-4);return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},rv=13.34,$c=8.64,ov=17.76,ru=13.65,ou=7.48,qt=(s,t,e,i,n)=>b(t,e,s)*(1-b(i,n,s));function Kc(s,t=!1){return t?4.78+s-.49*b(.1,1.72,s)+.53*b(2.23,3.86,s):s}function $o(s){let t=0,e=ru;for(let i=0;i<22;i++){const n=(t+e)/2;Kc(n,!0)<s?t=n:e=n}return(t+e)/2}const Hn=[[-1,1,-1],[-3,-1,.79],[1,3,1.83],[3,6,2.13],[-6,-3,3.29],[6,10,3.48],[10,14,4.33],[14,18,4.52],[18,22,4.67],[-10,-6,5.88],[-14,-10,7.45]],Uh=[[Hn[1][2],.33],[Hn[2][2],.41],[Hn[3][2],.39],[Hn[4][2],.49],[Hn[7][2],.71],[Hn[9][2],.57],[6.21,.38],[Hn[10][2],.88]];function cu(s,t=!1){const e=qt(s,.45,.73,.82,1.18)+.61*qt(s,1.54,1.81,1.85,2.01)+.82*qt(s,1.97,2.11,2.16,2.59),i=qt(s,2.93,3.32,3.46,4.03),n=qt(s,4.16,4.56,4.69,5.35),a=qt(s,5.47,5.94,6.01,6.16)+.77*qt(s,6.08,6.29,6.37,6.94),r=qt(s,7.02,7.61,7.83,8.36),o=.12*e+.36*i+.51*n+.73*a+r,l=b(7.44,8.91,s),c=qt(s,8.33,8.79,8.88,9.61)+.63*qt(s,9.83,10.14,10.24,10.76),h=b(8.48,9.37,s),d=b(9.92,10.96,s),u=qt(s,11.17,11.49,11.61,11.91)+.47*qt(s,11.88,12.06,12.12,12.52)+.76*qt(s,14.55,14.84,14.93,15.34),f=qt(s,11.07,11.54,11.71,12.39)+.44*qt(s,14.44,14.91,15.02,15.87),p=Math.sin((t?4.73:4.18)*s+.37*Math.sin(2.32*s))+.22*Math.cos(9.1*s+.34),v=(Math.sin(33*s+.6)+.41*Math.sin(52*s))*(o+.71*c+.22*f),g=.13*b(.55,.81,s)+.14*b(1.76,2.16,s)+.18*b(3.12,3.36,s)+.19*b(4.35,4.58,s)+.21*b(5.76,6.21,s)+.15*b(7.14,7.53,s),m=.032*b(3.12,3.51,s)+.059*b(4.26,4.73,s)+.15*b(5.61,6.44,s)+.188*b(7.06,7.52,s),x=.051*i+.109*n+.179*a+.297*r,y=m+x+.008*v*b(2.86,3.38,s),M=b(ou,8.48,s);return{t:s,tick:e,breach:g,shoulder:i,brace:n,strain:a,thrust:r,effort:o,roll:l,scramble:c,rest:h,settle:d,peep:u,tryLift:f,breath:p,quiver:v,open:y,release:M}}const wa=216;function Zc(s){return 45+Math.sin(s*.035+.42)*18+Math.sin(s*.088-.73)*4+Math.sin(s*.016)*12}function Xi(s,t){const e=Zc(t),i=6.4+2.9*Math.cos(t*.06)+30*Math.exp(-((t+102)**2)/1440)+8*Math.exp(-((t-85)**2)/1511);return Math.abs(s-e)-i+Ne(s*.1,t*.1)*1.65+Ne(s*.34,t*.34)*.31}function Ui(s,t){const e=Math.sqrt(s*s+t*t),i=Xi(s,t),n=Ne(s*.024+7,t*.024+9),a=2.7+1.9*Ne(s*.012+12,t*.012-2)+.86*n+.21*Ne(s*.056,t*.056)+.04*Ne(s*.19,t*.19),r=Math.max(.57,a)+b(58,231,e)*(6+6*Ne(s*.009,t*.009+34)),o=3.4*Math.exp(-(s*s/790+(t-5)**2/340)),l=1-.71*Math.exp(-(((s+.162*t)/97)**2)),c=b(203,451,e)*(55+37*Ne(s*.005,t*.005)+17*n+6*Ne(s*.055,t*.055))*l;return it(Math.max(-2.4,i*.16),r+o,b(.4,26,i))+c}const Be=(s,t)=>Math.max(0,Ui(s,t)),rn=(s,t,e=0)=>({x:s,y:Be(s,t)+e,z:t}),yi=(s,t,e,i,n,a="post")=>({...rn(s,t,e),name:i,angle:n,kind:a}),At=yi(0,0,5.8,"Nest tree",0,"nest"),ce=[At,yi(-14,-30,1.77,"North fence",.42),yi(13,-46,2.9,"River snag",.72,"snag"),yi(-56,-16,3.55,"Old pine",1.42,"snag"),yi(-53,14,1.72,"South fence",1.55),yi(-12,42,2.95,"Grove edge",2.63,"snag"),yi(25,29,1.82,"Marsh post",-2.47),yi(76,-15,4.2,"East bank",-1.07,"snag"),yi(102,-93,3.8,"Oxbow",-1,"snag"),yi(-41,-90,4.3,"Aspen rise",.41,"snag"),yi(-93,-67,1.9,"West gate",1.12),yi(-105,84,3.59,"Upper meadow",2.71,"snag"),yi(73,104,2.93,"Sand bar",-.73,"snag"),yi(-31,134,2.59,"South saddle",2.33,"snag"),yi(125,27,1.91,"High pass",-.8),yi(-4,-152,3.7,"North ridge",.24,"snag")],ni={x:-.815,z:.088,y:At.y+.17},Sn={x:-.61,z:.289,y:ni.y-.041},zh=[Sn,{x:Sn.x+.049,y:Sn.y+.005,z:Sn.z-.074},{x:Sn.x+.026,y:Sn.y+.023,z:Sn.z-.031}],ps=s=>zh[Math.min(s,zh.length-1)],yc={x:-1.37,y:At.y+.543,z:.467},co=[[{x:-.681,y:At.y+.215,z:-.234},{x:-1.19,y:At.y+1.59,z:-1.93}],[{x:-.957,y:At.y+.174,z:.456},{x:-.59,y:At.y+1.16,z:-1.37}]],Yr=[{x:-.272,y:At.y+.126,z:-.598},{x:-.343,y:At.y+.083,z:.628}],jc=s=>({x:s.x-Math.cos(s.angle)*1.33,z:s.z-Math.sin(s.angle)*1.33});function lo(s,t){return Et({x:s,z:t},At)<16?"Nest tree":Math.abs(Xi(s,t))<8?"Reed beds":Xi(s,t)<0?t<-52?"Oxbow":"River bend":t<-112?"North ridge":t>84?"Upper meadow":s>50?"East bank":s<-64?"Pine hollow":"West meadow"}function Zn(s,t){const e=Ne(15+s*.018,t*.018)+.34*Ne(s*.05,t*.05-55),i=b(14,93,Math.hypot(s,t));return $(b(-.15,.57,e)*i+.78*b(137,200,Math.hypot(s,t))+.22*b(19,1,Math.abs(Xi(s,t)))*i)}function Jc(s,t){return(.19+.24*b(-.6,.8,Ne(s*.14,t*.14))+.11*Ne(s*.46,t*.46))*(1-.54*Zn(s,t))}function cv(){const s=be(9411),t=[],e=(i,n,a,r=!0)=>{t.push({...rn(i,n,-.23),height:a,radius:a*.0125,seed:Math.floor(s()*1e8),live:r})};for(let i=0;i<4900;i++){const n=(s()-.5)*492,a=(s()-.5)*492;Xi(n,a)<.7||s()>.012+Zn(n,a)*.57||Math.abs(n)<15&&a<12&&a>-73||Math.hypot(n,a)<16||ce.some(r=>Et({x:n,z:a},r)<7)||t.some(r=>Et(r,{x:n,z:a})<3.05)||e(n,a,4.5+s()*11+Zn(n,a)*5.4,s()>.05)}for(const[i,n,a]of[[-5,5,14],[6,9,17],[9,12,14],[-9,-8,12],[-16,-13,16],[-12,-10,9],[16,-13,8],[18,-15,14],[22,-19,9],[-21,-4,11],[25,-4,12],[-5,12,19],[3,14,10]])e(i,n,a);return t}const ia=cv();function lv(){const s=[],t=new Map;for(const e of ia){if(e.live||e.height<7||Math.hypot(e.x,e.z)>180)continue;const i=Math.atan2(-e.z,-e.x),n=ia.filter(c=>c!==e&&Et(c,e)<12);let a=-1,r=i;for(let c=0;c<12;c++){const h=i+c*Math.PI/6,d=Math.cos(h),u=Math.sin(h),f={x:e.x+d*2.4,z:e.z+u*2.4},v=n.reduce((g,m)=>Math.min(g,Et(m,f)-m.radius),5)+.44*Math.cos(i-h);v>a&&(a=v,r=h)}const o=lo(e.x,e.z),l=(t.get(o)??0)+1;t.set(o,l),s.push({x:e.x+1.33*Math.cos(r),z:e.z+1.33*Math.sin(r),y:e.y+e.height*(.532+e.seed%9*.005),angle:Math.atan2(Math.sin(r),Math.cos(r)),name:o+" · dead limb "+l,kind:"branch"})}return s}const lu=lv(),Na=[...ce,...lu],hv={opening:17.6,hatch:ov,siblings:ru,loss:21.45},dv={opening:[[1.17,"call",.81],[4.13,"answer",.77],[6.54,"twig",.4],[8.43,"pip",.81],[9.35,"shell",.37],[11.74,"pip",1],[14.57,"rustle",1.1]],hatch:[[.63,"pip",.69],...Uh.map(([s,t])=>[s,"shell",t]),[8.19,"twig",.19],[9.26,"rustle",.23],[11.42,"hatchling",.58],[14.79,"hatchling",.52]],siblings:[[.31,"pip",.42],...Uh.slice(-3).map(([s,t])=>[$o(s),"shell",t*.91]),[$o(8.37),"twig",.21],[$o(11.42),"hatchling",.59],[9.16,"hatchling",.72],[12.13,"feeding",.38]],loss:[[.41,"call",.69],[2.78,"answer",.78],[5.02,"takeoff",.9],[5.29,"flap",.9],[5.63,"flap",.79],[5.95,"flap",.62],[6.27,"flap",.48],[8.32,"flap",.35],[8.65,"flap",.29],[10.92,"report",1],[12.65,"splash",.23]]},hu=5.14,Qc=10.92;function Tn(s){const t=co[0][0],e=Math.max(0,s-hu),i=Math.max(0,s-Qc),n=8.83*e-1.92*(1-Math.exp(-e*2.52))-.83*i*i,a=.604-.118*b(1.6,4.22,e),r=He(.59),o=4.73*b(1.17,6.98,e),l=1.06*Math.sin(e*.86),c=3.13*e-.265*Math.sin(e*1.77)+.754,h=(1-b(1.35,1.96,e)+b(2.58,3.06,e)-b(3.53,4.1,e))*(1-b(0,.23,i)),d=.287*(1-Math.exp(-e*8))-.69*Math.sin(Math.min(Math.PI,e*1.84))+.4*b(1,3.45,e)+.095*l,u=4.21*i*i;return{x:t.x+r.x*n-o,y:t.y+.25+d-.033*h*Math.cos(Vt*c)*b(0,.22,e)-u,z:t.z+r.z*n-.61*o,heading:a,phase:c,beat:h}}function uv(s,t,e=0){const i=Tn(t),n=t-hu,a=t-Qc,r=b(-.15,.22,n),o=b(0,.69,a),l=b(-.72,-.21,n)*(1-b(-.21,.11,n));return s.mode=n>=0?"air":"perch",s.x=i.x,s.z=i.z,s.y=i.y-.022*l,s.heading=i.heading,s.pitch=-.347*Math.sin(Math.PI*$(n/1.75))-1.24*o+.13*r,s.bank=r*.17*Math.sin(n*1.53)-1.98*b(.1,1.16,a),s.spread=r*(1-.405*o),s.feet=1-b(.04,.56,n),s.beating=i.beat*(1-b(0,.2,a)),s.phase=i.phase%1,{bearing:i.heading-.23*(1-r),stance:i.heading,pitch:it(-.24,-.12,r)-.94*o,call:e,listening:!1,settle:.42*l,bow:.32*l,eyelids:b(.11,.38,a),looseWing:o}}const Ta=(()=>{const s=Tn(Qc),t=s.x-10,e=s.z+5.3;return{x:t,y:Be(t,e),z:e}})(),du={...ni,y:ni.y-.057};function fv(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new li;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(const h in a){const d=Bh(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][u]);const p=Bh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Bh(s){let t,e,i,n=-1,a=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new We(r,e,i);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else r.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const P=(s=0,t=0,e=0)=>new K(s,t,e),ae=s=>P(s.x,s.y,s.z);function bi(s){const t=fv(s);if(!t)throw Error("Incompatible vertex layouts");for(const e of s)e.dispose();return t}function se(s,t,e=!0){const i=new Oe(s,t);return i.castShadow=e,i.receiveShadow=!0,i}function ki(s,t,e=.6,i=16777215){const n=new Ae({map:s,color:i,roughness:.88});return t&&(n.normalMap=t,n.normalScale.setScalar(e)),n}class Me{pos=[];uv=[];faces=[];col=[];normals=[];add(t,e,i,n,a){return this.pos.push(t,e,i),this.uv.push(n,a),this.pos.length/3-1}quad(t,e,i,n,a=!1){a?this.faces.push(t,i,e,t,n,i):this.faces.push(t,e,i,t,i,n)}finish(){const t=new li;return t.setAttribute("position",new Xe(this.pos,3)),this.uv.length&&t.setAttribute("uv",new Xe(this.uv,2)),this.col.length&&t.setAttribute("color",new Xe(this.col,3)),t.setIndex(this.faces),this.normals.length?t.setAttribute("normal",new Xe(this.normals,3)):t.computeVertexNormals(),t.computeBoundingSphere(),t}}function ve(s,t,e,i=7,n=1,a=.065){const r=new Me;let o=P(0,0,1),l=0;for(let c=0;c<s.length;c++){const h=s[c];c&&(l+=h.distanceTo(s[c-1]));const d=s[Math.min(c+1,s.length-1)].clone().sub(s[Math.max(0,c-1)]).normalize();Math.abs(o.dot(d))>.995&&(o=P(1,0,0));const u=d.clone().cross(o).normalize();o=u.clone().cross(d).normalize();const f=it(t,e,c/(s.length-1));for(let p=0;p<=i;p++){const v=Vt*p/i,g=f*(1+a*(Math.sin(v*3+c*.4)+.5*Math.cos(v*5+c*2))),m=h.clone().addScaledVector(o,g*Math.cos(v)).addScaledVector(u,g*Math.sin(v)),x=r.add(m.x,m.y,m.z,p/i*n,l/(Vt*t)*n);c&&p&&r.quad(x-i-2,x-i-1,x,x-1)}}return r.finish()}function $r(s,t,e,i=!1){const n=new Ys(s,t,e.length);return e.forEach((a,r)=>n.setMatrixAt(r,a)),n.castShadow=i,n.receiveShadow=!0,n.computeBoundingSphere(),n}const ka=(s,t=0,e=1,i=e,n=e)=>new Ht().makeRotationY(t).scale(P(e,i,n)).setPosition(s.x,s.y,s.z);function cs(s,t,e=0){const i=new Me;for(const[n,[a,r,o,l=0]]of s.entries())for(let c=0;c<=48;c++){const h=c/48,d=Vt*h,u=e*(.58*Math.sin(d*12+a*16)+.21*Math.sin(d*7-a*28)+.21*Math.sin(d*21+a*33)),f=e*Math.sin(5*d+a*31)*.58,p=i.add((r+u)*Math.sin(d),a+f,l+(o+u)*Math.cos(d),h,a);n&&c&&i.quad(p-50,p-49,p,p-1)}return se(i.finish(),t,!1)}function Ns(s,t=!1){const e=new Ae({color:s,roughness:.891,side:2});return e.onBeforeCompile=i=>{i.vertexShader=`varying vec3 fabric;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fabric=position;`),i.fragmentShader=`varying vec3 fabric;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=fabric.xy+fabric.z*vec2(.6,.25);
    float weave=.032*sin(720.*p.x)*sin(620.*p.y)+.035*sin(850.*p.y);
    float fibre=fract(sin(dot(floor(p*490.),vec2(19.73,39.871)))*8344.044);
    diffuseColor.rgb*=.77+.25*fibre+weave+.065*sin(128.*p.y+2.1*sin(36.*p.x));
    `)},t&&(e.roughness=.74),e}function Zi(s,t,e,i,n){const a=se(new Ln(1,34,24).scale(e,i,n),s,!1);return a.position.copy(t),a}function pv(){const s=new ke,t=new ke,e=Ns(4604720),i=Ns(2498325),n=Ns(14505753,!0),a=Ns(3484707),r=Ns(2631195),o=Ns(10052419);for(const u of[-1,1]){const f=cs([[.106,.093,.073],[.26,.078,.082],[.41,.076,.087],[.53,.097,.093,-.033],[.63,.092,.094,-.029],[.79,.112,.118],[1,.113,.133]],e,.008);f.position.x=u*.118,f.rotation.z=u*.043,f.position.z=u*.067,s.add(f,Zi(a,P(u*.132,.079,u*.067-.054),.094,.077,.155));const p=cs([[0,.061,.069],[.06,.077,.077],[.17,.072,.083],[.28,.083,.086],[.34,.072,.077],[.44,.085,.092],[.56,.091,.106],[.608,.072,.087],[.631,.031,.041]],e,.009);p.rotation.set(-.251,.2*u,.087*u),p.position.set(.279*u,.854,-.025),s.add(p,Zi(a,P(u*.279,.79,-.038),.056,.124,.073));const v=Zi(i,P(.143*u,1.073,.134),.088,.069,.024);v.rotation.y=.47*u,s.add(v)}s.add(cs([[.88,.208,.132],[.956,.22,.13],[1.09,.21,.145],[1.25,.224,.142],[1.37,.238,.148],[1.435,.23,.122],[1.488,.16,.116],[1.499,.117,.097]],n,.0058)),s.add(cs([[1.41,.2,.137,.019],[1.446,.181,.145,.021],[1.503,.145,.134,.016],[1.565,.141,.112,.016],[1.567,.084,.092]],r,.0059)),s.add(cs([[1.465,.213,.139],[1.493,.169,.144],[1.511,.15,.124]],e,.006));for(const u of[-1,1]){const f=[P(.09*u,.96,.135),P(.112*u,1.16,.132),P(.153*u,1.298,.116),P(.144*u,1.428,.097),P(.136*u,1.488,.04)];s.add(se(ve(f,.021,.027,10),i,!1)),s.add(Zi(e,P(.207*u,1.39,-.008),.092,.105,.132))}t.position.set(-.014,1.527,-.036),t.add(Zi(o,P(0,.102,0),.092,.133,.107),Zi(r,P(0,.123,.035),.093,.117,.087),Zi(i,P(0,.039,-.058),.088,.074,.068));for(const u of[-1,1])t.add(Zi(o,P(.091*u,.093,.012),.016,.034,.019));const l=cs([[.145,.104,.119],[.168,.106,.126],[.209,.104,.122],[.235,.079,.105],[.253,.037,.058],[.254,.001,.002]],n,.0011),c=Zi(i,P(0,.154,-.125),.102,.008,.088),h=Zi(n,P(0,.159,-.124),.101,.0066,.087),d=cs([[.134,.103,.121],[.145,.108,.123],[.16,.106,.121]],i);t.add(l,c,h,d,Zi(n,P(0,.255,0),.009,.005,.009));for(const u of[-1,1])t.add(se(ve([P(.086*u,.153,.068),P(.08*u,.208,.069),P(.064*u,.235,.059),P(.019*u,.252,.022),P(0,.253,0)],.0016,.0014,6),a,!1));return s.add(t),{body:s,head:t}}function mv(s){const t=new ke,e=new Me,i=a=>P(.243*(a-.5),.0039+.021*(a-.56)**2,.009*Math.sin(Math.PI*a));for(let a=0;a<=122;a++)for(let r=0;r<=8;r++){const o=a/122,l=r/4-1,c=.002+.998*Math.sqrt(1-b(.79,1,o)),h=b(.08,.33,o),d=l*(l>0?.018:.027)*c*h,u=Math.pow(.5+.5*Math.sin(71*o+Math.cos(o*53)),31)*.007,f=i(o),p=Math.abs(l)**4*u,v=e.add(f.x+Math.abs(d)*.77,f.y-l*l*.002+d*.07,f.z+d-Math.sign(l)*p,.25*(1.013+.974*r/8),.25*(.008+o*.984));a&&r&&e.quad(v-10,v-9,v,v-1)}t.add(se(e.finish(),new Ae({map:s.maps.feathers,color:14140068,roughness:.51,side:2}),!1));const n=se(ve(Array.from({length:14},(a,r)=>i(r/13).add(P(0,1e-4,0))),.00166,25e-5,10),new Ae({color:11899746}),!1);return t.add(n),t}const Oh=Tn(12.645);function uu(s){const t=$((s-12.58)/3.9);return P(Oh.x+.052*Math.sin(2.5*t),.0015+.0013*Math.cos(7.8*s)+.37*(1-b(12.79,13.86,s))**1.37,Oh.z+t*.452)}class gv{person=pv();feather;group=new ke;constructor(t){this.feather=mv(t),this.group.add(this.person.body,this.feather),this.person.body.position.copy(ae(Ta))}update(t){const{body:e,head:i}=this.person;if(e.visible=t>=9.3&&t<11.04,this.feather.visible=t>=12.58&&t<16.48,e.visible){const n=Dt(Ta,Tn(t));e.rotation.y=-1.44-.31*(n-1.44),i.rotation.set(.39+.047*Math.sin(t*2.14),-n-e.rotation.y,.088,"YXZ"),e.scale.y=1+.0026*Math.sin(t*2.6)}if(this.feather.visible){const n=1-b(12.81,13.86,t);this.feather.position.copy(uu(t)),this.feather.rotation.set(-.018+.074*Math.sin(4.37*t)+.65*n,it(.15,.37,b(13.48,16.74,t))+.03*Math.cos(4.31*t)+n*.53,.011*Math.sin(5.2*t)+.41*n*Math.cos(8.51*t),"YXZ")}}}const vv=(s,t=!1)=>(s==="rabbit"?6.42:2.92)+(t?2.07:0);function vi(s,t,e,i,n){return b(t,e,s)*b(n,i,s)}function fu({kind:s,start:t,fromCache:e},i){const n=i-t-(e?1.06:0);if(s==="rabbit"){const l=n>=4.25?2:n>=1.91?1:0,c=(n-[0,1.91,4.25][l])*[1.07,.91,1.01][l],h=vi(c,0,.44,.71,1.02),d=vi(c,.48,.73,.76,.96),u=vi(c,1.122,1.28,1.334,1.61);return{dip:h,pull:d,gulp:u,contact:vi(c,.27,.455,.657,.858),lift:vi(c,.79,1.13,1.35,1.79),gape:vi(c,.255,.467,.48,.614)+.53*vi(c,1,1.12,1.19,1.37),hold:(1-.36*(l+b(.68,1.19,c))/3)*(1-b(5.79,6.34,n)),portion:vi(c,.55,.64,1.2,1.31),swallow:b(1.034,1.264,c),release:b(5.4,6.08,n),eaten:(l+b(.68,1.19,c))/3,take:l}}const a=n*(s==="mouse"?1.08:1),r=vi(a,.92,1.14,1.178,1.39),o=vi(a,1.51,1.726,1.83,2.18);return{dip:vi(a,0,.474,.563,.979),pull:0,contact:vi(a,.29,.448,.59,.754),lift:vi(a,.717,1.061,1.882,2.595),gulp:.84*r+o,gape:vi(a,.334,.458,.561,.657)+.76*vi(a,.869,1.018,1.11,1.272)+.62*vi(a,1.411,1.621,1.76,1.94),hold:1-b(.519,.685,a),portion:0,swallow:0,release:0,eaten:.49*b(.915,1.293,a)+.125*b(1.234,1.572,a)+.385*b(1.53,1.958,a),take:0}}const qa={mouse:.032,vole:.043,rabbit:.082},ho=()=>({bank:0,pitch:0,beat:!1,tuck:!1,feet:!1,brake:!1}),jn=.237,xv=1.37,tl=8.6,Mr=9.81,yv=.318,bv=1.21;class na{x=At.x;y=At.y+jn;z=At.z;perch=At;mode="perch";heading=0;bank=0;gamma=0;pitch=0;speed=0;vx=0;vy=0;vz=0;stamina=1;phase=.38;beating=0;flare=0;feet=1;spread=0;tuck=0;airTime=0;restTime=0;stall=0;dive=0;load=0;travel=0;high=0;lift=0;drag=0;alpha=0;launchBeat=0;get flying(){return this.mode==="air"}get agl(){return Math.max(0,this.y-Be(this.x,this.z))}get groundSpeed(){return Math.hypot(this.vx,this.vz)}setDown(t,e){this.x=t.x,this.z=t.z,this.y=t.y+jn,this.mode=e?"perch":"earth",this.perch=e,this.restTime=0,this.speed=this.vx=this.vy=this.vz=this.alpha=this.stall=this.drag=this.lift=0,this.bank=this.pitch=this.gamma=this.dive=0,this.feet=1,this.tuck=0,this.beating=0,this.flare=0}launch(t=this.heading,e){if(this.flying)return;this.heading=t;const i=!!this.perch&&e!==void 0&&e<-.3;this.speed=i?5.86:this.perch?6.58:5.32,this.gamma=i?$(e*.53,-.44,-.12):this.perch?.105:.53,this.vy=this.speed*Math.sin(this.gamma),this.phase=.69,this.stamina=Math.max(.075,this.stamina-.022),this.beating=i?0:1,this.launchBeat=i?0:this.perch?.54:1.36,this.airTime=0,this.mode="air",this.perch=null}step(t,e,i,n){if(!this.flying)return this.restTime+=t,this.spread=ne(this.spread,0,tl,t),this.stamina=$(this.stamina+t*.048),!1;this.airTime+=t,this.launchBeat=Math.max(0,this.launchBeat-t);const a=this.launchBeat>0,r=n?.flare??(e.brake?1:0),o=n?.tuck??(e.tuck&&!e.brake?1:0),l=(n?.beat??e.beat)||a,c=e.pitch,h=this.speed,d=xv+this.load+i.wet*.11,u=1-b(.24,1.6,this.agl),f=$(.59+.45*b(.045,.33,this.stamina)-.12*i.wet);this.tuck=ne(this.tuck,o,6.9,t),this.feet=ne(this.feet,(n?.feet??e.feet)||r>.58?1:0,14,t),this.flare=ne(this.flare,r,10,t),this.spread=ne(this.spread,1-this.tuck*.45,12,t);const p=l&&this.tuck<.45?f:0;this.beating=ne(this.beating,p,11,t);const v=this.phase;this.phase=(this.phase+t*(3.42+this.beating*.69+.43*this.flare))%1;const g=this.beating>.19&&v>.8&&this.phase<.2,m=(n?1.148:.935)-.32*this.flare,x=$(n?.bank??e.bank*m,-m,m);this.bank=ne(this.bank,x,this.tuck>.5?3.4:4.5,t);const y=Math.sin(this.bank),M=Math.cos(this.bank),S=.5+.5*Math.cos(this.phase*Vt),T=yv*(1-.53*this.tuck+.09*this.flare),_=.5*bv*h*h*T,w=n?.path??-.102+c*.515+.31*this.beating-.9*this.tuck+.28*this.flare,A=a?Math.max(w,this.airTime<.17?.24:.035):w,E=$(A-this.gamma,-.95,.87),D=d*(Mr*Math.cos(this.gamma)+h*E*2.38)/Math.max(.51,M),N=d*this.beating*(4.12+S*2.85+2.8*this.flare),z=$((D-N)/Math.max(.25,_),-.32,1.63+.36*this.flare),R=$((D-N-_*1.7)/(d*Mr));this.stall=ne(this.stall,R,6,t),this.alpha=ne(this.alpha,z*.184-.048,11,t),this.lift=_*z+N;const F=(.071+.016*this.tuck)*(1-.31*u),O=.048-.017*this.tuck+.014*i.wet+.017*this.feet;this.drag=_*(O+F*z**2+this.flare*(.46+.33*this.feet));const G=n?$(1-(h-n.speed)*.33,.12,1):1-.48*b(10,17,h),k=(d*this.beating*(3.48+S*2.16+1.96*$((7-h)/3))*(1-.85*this.flare)*G-this.drag)/d-Mr*Math.sin(this.gamma),B=(this.lift*M/d-Mr*Math.cos(this.gamma))/Math.max(h,3.2),W=this.lift*y/(d*Math.max(h,3.9)*Math.max(.46,Math.cos(this.gamma)));this.gamma=$(this.gamma+B*t,-1.29,.89),this.heading=Yt(this.heading+W*t),this.speed=$(this.speed+k*t,2.3,26);const Y=this.speed*Math.cos(this.gamma),nt=He(this.heading);return this.vx=nt.x*Y+i.wind.x,this.vz=nt.z*Y+i.wind.z,this.vy=this.speed*Math.sin(this.gamma)+i.vertical(this),this.pitch=ne(this.pitch,this.gamma+this.alpha*.56+.58*this.flare,10,t),this.dive=ne(this.dive,b(-.38,-1.07,this.gamma),9,t),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t,this.travel+=t*Math.hypot(this.vx,this.vy,this.vz),this.high=Math.max(this.high,this.agl),this.stamina=$(this.stamina+t*it(.006,-.018-this.load*.02,this.beating)),g}}function pu(s,t,e){const i=s.feet,n=e*(1-.39*s.flare),a=i*e,r=n*(1-i),o=-.132*(1+.12*n),l=-.021*(1-.306*n);return{y:o*Math.cos(t)-l*Math.sin(t)+.041*r-.023*a,z:o*Math.sin(t)+l*Math.cos(t)-.055*a,angle:-1.19*r+.68*a,length:1-.58*r,width:1-.32*r,depth:1-.64*r}}function Ko(s){const t=b(.04,.96,s.spread+.36*s.tuck),e=pu(s,-1.26*t*(1-.39*s.flare),t),i=e.y-.105*e.length*Math.cos(e.angle)+.016*e.depth*Math.sin(e.angle),n=e.z-.105*e.length*Math.sin(e.angle)-.016*e.depth*Math.cos(e.angle),a=Math.sin(s.bank)*i,r=i*Math.cos(s.bank),o=n*Math.cos(s.pitch)+r*Math.sin(s.pitch);return{x:s.x+a*Math.cos(s.heading)-o*Math.sin(s.heading),y:s.y+r*Math.cos(s.pitch)-n*Math.sin(s.pitch),z:s.z+o*Math.cos(s.heading)+a*Math.sin(s.heading)}}const el=[...ia.map(s=>({x:s.x,z:s.z,base:s.y,tip:s.y+s.height,radius:s.radius})),...ce.filter(s=>s.kind!=="post").map(s=>{const t=jc(s);return{...t,base:Be(t.x,t.z),tip:s.y+(s===At?4.67:1.72),radius:s===At?.39:.225}})],bc=new Map,_c=(s,t)=>s+t*1e3;for(const s of el){const t=_c(Math.floor(s.x/12),Math.floor(s.z/12)),e=bc.get(t)??[];e.push(s),bc.set(t,e)}const Gh=new Map;function Ua(s){const t=Math.floor(s.x/12),e=Math.floor(s.z/12),i=_c(t,e);let n=Gh.get(i);if(!n){n=[];for(let a=-1;a<=1;a++)for(let r=-1;r<=1;r++){const o=bc.get(_c(t+a,e+r));o&&n.push(...o)}Gh.set(i,n)}return n}class Dr{constructor(t,e,i){this.to=t;const n=t.kind==="hunt"?t.point.sound:t.point;this.target={x:n.x,y:t.kind==="hunt"?Be(n.x,n.z):t.point.y,z:n.z};const a=t.point,r=Et(a,e),o=Math.abs(Yt(Dt(e,a)-e.heading)),l=e.flying?Math.max(5,e.speed*.94+o*e.speed*.53):3.7,c=a.y+jn-e.y,h=c>0?c*(1.83+i.windSpeed*.14):Math.abs(c)*1.23;t.kind==="perch"&&(r<Math.max(l,h)||o>1.43&&e.flying&&r<23)&&this.circle(e,i)}to;age=0;closest=1/0;retries=0;waypoint=null;committed=!1;target;last=1/0;climb=!1;behind=0;get point(){return this.waypoint??this.target}circle(t,e){const i=this.to.point,a=(t.flying&&t.speed>9?t.heading:e.windFrom+Math.PI)+(this.retries%2===0?.37:-.46),r=He(a),o=$(19+Math.max(0,t.y-i.y)*1.19+t.speed*.46,21,65),l=i.x+r.x*o,c=i.z+r.z*o;this.waypoint={x:l,z:c,y:Math.max(i.y+4,Be(l,c)+8)},this.last=1/0,this.committed=!1,this.behind=0}guide(t,e,i){this.age+=t;const n=this.to,a=n.point,r=n.kind==="hunt",o=n.kind==="perch",l=Et(e,a);if(r){const $t=n.point,he=$t.mode!=="hidden"&&l<8.7;if(he||i.time-$t.heardAt<.6){const Re=He($t.heading),ge=$(l/Math.max(4,e.groundSpeed),.025,.78),Ie=he?$t.speed*ge*.88:0;this.target.x=(he?$t.x:$t.sound.x)+Re.x*Ie,this.target.z=(he?$t.z:$t.sound.z)+Re.z*Ie,this.target.y=Be(this.target.x,this.target.z)}}if(this.waypoint){const $t=Et(e,this.waypoint);$t<6.7||$t>this.last+.018&&this.last<14?(this.waypoint=null,this.closest=1/0,this.last=1/0,this.behind=0):this.last=Math.min(this.last,$t)}const c=this.point,h=Et(e,c),d=Dt(e,c),u=He(d),f=e.vx*u.x+e.vz*u.z,p=!this.waypoint&&n.kind!=="return",v=p&&h<12,g=i.wind.x*Math.cos(d)+i.wind.z*Math.sin(d),m=u.x*i.wind.x+u.z*i.wind.z,x=Math.asin($(g/Math.max(e.speed*Math.cos(e.gamma),4),-.87,.87));let y=d-x;if(p){this.closest=Math.min(this.closest,h),this.behind=f<-.13?this.behind+t:0;const $t=this.behind>1.9+3.6*b(17,34,this.closest);o&&(h>this.closest+1.38&&this.closest<7||$t)&&this.age>1.4&&(this.retries++,this.circle(e,i))}const M=p&&h<(r?5.5:6.4);M&&(this.committed=!0);let S=13,T=0;for(const $t of Ua(e)){if(e.y>$t.tip+.45||$t.base>e.y+3)continue;const he=$t.x-e.x,Re=$t.z-e.z,ge=u.x*he+u.z*Re;if(ge<=0||ge>=S||ge>h-.76)continue;const Ie=he*u.z-Re*u.x,q=$t.radius+.98;if(Math.abs(Ie)>q)continue;T=(Ie>=0?1:-1)*Math.atan2(q-Math.abs(Ie)+.43,Math.max(1,ge-1.4)),S=ge}y+=T;const _=Yt(y-e.heading),w=$(_*(h<5?5.26:3.38),-2.1,2.1),A=Math.atan2(w*Math.max(e.speed,4)*Math.max(.51,Math.cos(e.gamma)),9.81)+.18*_,E=Math.abs(_),D=b(.35,1.58,E),N=c.y+jn,z=e.agl,R=Math.min(h,Math.max(3,Math.min(11,e.speed*1.15))),O=Be(e.x+u.x*R,e.z+u.z*R)+Math.min(5.2,Math.max(0,h-R)*.31),G=p?N+b(11,56,h)*6.4:N+2,I=Math.max(O,G),B=(v?N:Math.max(N,I))-e.y,W=$(Math.max(2,f,e.speed*.44+m*.57),1.7,23),Y=Math.max(.16,h/W),nt=B/Y,H=$((nt-e.vy)*.38/Math.max(Y,.32),-3.9,3.9),et=i.vertical(e),rt=nt+H-et;let ct=Math.asin($(rt/Math.max(3,e.speed),-.89,.69));if(!v){const $t=$((O-e.y)/Math.max(R,3),-.94,.63);ct=Math.max(ct,$t)}D>.01&&!M&&(ct=it(ct,$((Math.max(N+2,O)-e.y)*.15,-.18,.5),D));const ot=B>1.1&&ct>.18,dt=Math.hypot(Math.max(0,2.54-m),g),ut=o?$(dt,5.2,8.87):5.92,lt=$(9.35+Math.max(0,-m)*.63,8.5,13.3),Mt=p?it(ut,lt,b(.7,r?8:14,h)):lt+1,It=$((e.speed-Mt)*.116),Rt=o?b(7.2,1.25,h):b(4.8,.25,h),Ft=p&&h<(r?4.35:4.04),kt=o?.54-.34*b(5.2,7.1,dt)*b(4.4,1.85,f):.38,Ot=$(It*(1-.64*D)+Rt*kt,0,.89);this.climb?this.climb=e.speed<Mt+.27||ct>.04:this.climb=e.speed<Mt-1.3&&ct>-.31||ct>.161;const Jt=(this.climb||ot||e.stall>.18||z<1.4&&!M||D>.48&&e.speed<9.8)&&!(r&&ct<-.09&&e.speed>5.28);return{bank:A,path:$(ct,-1.05,.75),beat:Jt,flare:p?Ot:It*.6,tuck:ct<-.72&&h>9?.46:0,feet:Ft,speed:Mt}}}const _v=["solitary","calling","reply","duet","follow","lead","paired"],ln={...At,...co[0][0],name:"Upper fork"},Zo=ce[3],Hh=7.5,Vh=8.5,Wh={x:47,z:-69},Sr=ho();function uo(s,t,e,i,n,a=0){const r=t.wind.x*Math.cos(e)+t.wind.z*Math.sin(e),o=Math.asin($(r/Math.max(6.7,s.speed),-.61,.61)),l=Yt(e-o-s.heading),c=Math.atan(Math.max(6,s.speed)/9.81*(a+1.91*l)),h=$((i-s.y)*.109,-.37,.268),d=s.speed<n+(s.beating>.39?.76:-.63)+.83*h||s.agl<2.26;return{bank:$(c,-.993,.993),path:h,speed:n,beat:d,flare:$((s.speed-n-1.42)*.08,0,.28),feet:!1,tuck:0}}function _a(s,t,e){const i=Et(s,Wh),n=Math.PI/2-Math.atan((i-32)/20),a=Dt(s,Wh)-it(Math.asin(Math.min(1,32/Math.max(32,i))),n,b(65,35,i)),r=13.4+1.87*Math.sin(s.z*.056)+1.24*Math.sin(s.x*.061);return uo(s,t,a,r,e,b(62,33,i)*s.groundSpeed/32)}function Mc(s,t,e,i,n,a){const r=t.groundSpeed>3?Math.atan2(t.vx,-t.vz):t.heading,o=He(r),l=He(r+Math.PI/2),c=t.x-s.x,h=t.z-s.z,d=c*o.x+h*o.z-n,u=c*l.x+h*l.z+i,f=Math.tan(t.bank)*9.81/Math.max(7,t.speed),p=Math.hypot(c,h),v=f*t.speed*Math.cos(r-t.heading)/Math.max(t.groundSpeed,3),g=(t.vx-s.vx)*l.x+(t.vz-s.vz)*l.z-v*(d+n),m=$(g*.31,-2,2)*b(8,3,p),x=r+Math.atan2(u+m+.21*f*d,Math.max(4.7,d+.4)),y=Dt(s,{x:t.x+t.vx*1.04,z:t.z+t.vz*1.04}),M=b(22,6.4,p),S=y+Yt(x-y)*M,T=it(13.52,$(t.speed-f*i+.96*d,7.33,14.03),M),_=Math.max(Be(s.x,s.z)+2.69,t.y+a+t.vy*.86+(1-M)*2.6+b(2.4,.98,p)*1.4);return uo(s,e,S,_,T,f*M)}function Kr(s,t,e=s.t){const i=e-2.72-1.14*t,a=(t===1?-1:1)*(i*7.78+1.18),r=He(s.h),o=He(s.h+Math.PI/2),l=Math.max(0,e-4),c=2.16-1.17*i+.61*Math.sin(2*i)-l*l,h=s.retreat>0?b(0,2.78,s.retreat):0,d=s.start.x+s.vx*e+r.x*c+o.x*a,u=s.start.z+s.vz*e+r.z*c+o.z*a;return{x:d,z:u,y:Math.max(Be(d,u)+1.21,s.start.y+s.vy*Math.min(e,4.5)+.58-(s.vy<-.4?.112:0)*Math.min(22,e*e)+Math.min(14,i*i*1.33)+h*9)}}class mu{chapter="solitary";full=.32;meals=0;gifts=0;heard=-100;followed=0;led=0;launched=-100;paired=-100;joined=-100;shown=!1;wingmate=new na;assisted=!1;attack=null;nextAttack=1.4;nextCall=1/0;nextVisitor=79;homeward=null;lastPass=0;loop=!1;lastReply=-100;landed=-100;followAt=1/0;constructor(){this.wingmate.setDown(ln,ln),this.wingmate.heading=1.62}get firstNight(){return this.chapter==="solitary"&&this.meals>0}get found(){return this.chapter!=="solitary"&&this.chapter!=="calling"}get ready(){return this.chapter==="duet"||this.inFlight}get inFlight(){return this.chapter==="follow"||this.chapter==="lead"||this.chapter==="paired"}get trade(){return this.chapter==="follow"&&this.followed>=Hh}get close(){return this.wingmate.perch===ln}get settled(){return this.chapter==="paired"&&this.close}get low(){return this.full<.23}get condition(){return this.full<.11?"Weak":this.full<.39?"Hungry":this.full<.66?"Resting":"Fed"}accept(t){this.gifts++,this.chapter==="reply"&&(this.chapter="duet"),this.heard=t.air.time+3.46}eat(t){this.meals++,this.full=$(this.full+{mouse:.53,vole:.71,rabbit:.94}[t])}firstLight(t){this.firstNight&&(this.chapter="calling",this.nextCall=t.air.time+4.2,t.note("First light after my first hunt"))}answer(t,e){const i=t.air.time;if(this.chapter==="solitary"){this.firstNight||e("rival",ce[9],.56);return}this.heard=i,e("answer",this.wingmate,1.21),this.found?this.chapter==="reply"&&t.home&&(this.chapter="duet",e("progress",t.bird,.55),t.note("We called to each other from the same tree"),t.say("She turns toward the river",3.28)):(this.chapter="reply",e("progress",t.bird,.55),t.note("A higher voice answered from the fork of the nest tree"),t.say(t.home?"A female in the fork above":"A higher voice answers from the nest tree",4.15))}call(t){if(this.chapter==="calling"&&(this.nextCall=t.air.time+27),this.attack&&(this.attack.retreat=.001),this.trade&&t.bird.flying&&this.wingmate.flying&&Pe(t.bird,this.wingmate)<17){this.chapter="lead",this.joined=t.air.time,t.note("She came alongside when I called");return}}takeWing(t,e){if(t.feeding||!this.ready||!t.home&&this.chapter==="duet"||t.carry)return!1;t.abort(),t.listen(!1),this.chapter==="duet"&&(this.chapter="follow");const i=this.wingmate;return this.followAt=e&&t.home&&!i.flying?t.air.time+.354:1/0,!t.bird.flying&&this.followAt===1/0&&t.launch(t.home?.49:Dt(t.bird,i)),i.flying||(this.chapter==="lead"&&(this.joined=t.air.time),i.launch(.056),i.phase=.34,this.launched=t.air.time,this.homeward=null),this.assisted=e,!0}guide(t,e){if(!this.assisted||!this.wingmate.flying)return;const i=t.bird;if(t.guide||e&&i.airTime>.32){this.assisted=!1;return}return this.chapter==="follow"?Mc(i,this.wingmate,t.air,2.65,2.96,.27):_a(i,t.air,10.51)}land(t,e,i){const n=this.wingmate;this.homeward??=new Dr({kind:"perch",point:ln},n,t.air);const a=this.homeward.guide(e,n,t.air);if(t.bird.flying&&t.approaching===At){const r=Et(n,ln)-Et(t.bird,At),o=$(t.bird.speed+(r-4.25)*.67,5.91,10.1);a.speed=Math.min(a.speed,o),n.speed>o-.16&&(a.beat=!1),a.flare=Math.max(a.flare,$(.16+(n.speed-o)*.19,0,.62))}n.step(e,Sr,t.air,a)&&i("youngWing",n,.72),Et(n,ln)<.62&&Math.abs(n.y-ln.y-jn)<.45&&n.speed<10.81&&(n.setDown(ln,ln),this.homeward=null,this.landed=t.air.time,this.assisted=!1,i("bough",n,.44),this.chapter==="paired"&&t.note("We settled together in the fork"))}fly(t,e,i){const n=this.wingmate,a=t.bird,r=t.air.time;if(this.followAt!==1/0){if(this.assisted&&t.home&&r<this.followAt){n.step(e,Sr,t.air,_a(n,t.air,10.72))&&i("youngWing",n,.91);return}this.followAt=1/0,this.assisted&&t.home&&t.launch(.49)}if(!n.flying){n.step(e,Sr,t.air),t.home&&this.settled&&r-this.landed>1.2&&r-this.landed<1.2+e&&i("answer",n,.62);return}if(a.flying||(this.assisted=!1),t.home||t.approaching===At&&(Et(a,At)<21||Et(n,At)<23)){this.land(t,e,i);return}this.homeward=null;const l=Pe(n,a),c=Math.abs(Yt(n.heading-a.heading));(l>28||!a.flying)&&(this.loop=!0),l<11&&a.flying&&(this.loop=!1);const h=r-this.launched,d=this.chapter!=="follow",u=b(0,2.87,r-this.joined),f=t.approaching===At,p=f?1.09+2.86*b(63,22,Et(a,At)):it(-2.92,.26,u)+.78*Math.sin(h*.57),v=f?1.24+2.07*b(.26,.77,Math.abs(a.bank))+1.3*b(3.26,1.75,l):it(-.3,.34,u)+.47*Math.sin(h*.88),g=a.flying?d||this.loop||f?Mc(n,a,t.air,-2.59-.38*Math.sin(r*.84),p,v):_a(n,t.air,h<1.76?10.72:10.07+.62*Math.sin(.43*h)):_a(n,t.air,9.8);if(n.step(e,Sr,t.air,g)&&i("youngWing",n,.68),a.flying&&!t.guide&&l>1.37&&l<12&&c<.67&&Math.abs(n.speed-a.speed)<4.71&&h>.86){if(this.chapter==="follow"&&!this.trade)this.followed=Math.min(Hh,this.followed+e),this.trade&&(t.note("I held her course across the river bend"),this.heard=r,i("answer",n,.71));else if(this.chapter==="lead"&&l<8.5){const x=this.led;this.led=Math.min(Vh,this.led+e),x<4.59&&this.led>=4.59&&i("bond",a,1),this.led>=Vh&&(this.chapter="paired",this.paired=r,t.note("We flew wing to wing above the valley"))}}l>19&&r-this.lastReply>11&&r-this.heard>8&&(this.lastReply=this.heard=r,i("answer",n,.84))}visitors(t,e,i){const n=t.air,a=t.bird,r=n.time;if(!t.encounters.enabled||this.ready||n.skipping){this.attack=null;return}!this.attack&&r>=this.nextAttack&&a.flying&&a.agl>3&&!t.carry&&!t.listening&&t.guide?.to.kind!=="hunt"&&n.night<.54&&(this.attack={t:0,h:a.heading,start:{x:a.x,y:a.y,z:a.z},vx:a.vx,vy:$(a.vy,-1.95,1.5),vz:a.vz,retreat:0},this.lastPass=0,this.nextAttack=r+132,t.note("Crows mobbed me over the meadow"),t.say("Crows overhead",2.26));const o=this.attack;if(o){if(o.t+=e,o.retreat&&(o.retreat+=e),o.t>7.8||o.retreat>3.1){this.attack=null;return}this.lastPass<3&&o.t>.54+this.lastPass*1.14&&(i("caw",Kr(o,this.lastPass),.62),this.lastPass++);for(let l=0;l<3;l++){const c=2.72+l*1.14;o.t>=c&&o.t<c+e&&Pe(Kr(o,l),a)<5.9&&(i("flutter",a,.51),a.stamina=$(a.stamina-.061),t.startle=.37)}}r>this.nextVisitor&&a.flying&&!t.guide&&!this.attack&&(i("rival",ce[9],.58),this.nextVisitor=r+107)}step(t,e,i,n){const a=t.bird,r=t.air.time,o=this.low;this.full=$(this.full-i*.021-e*(a.flying?39e-5+.00127*a.beating:19e-5)),!o&&this.low&&t.say("Hunger is wearing you down",3),this.low&&(a.stamina=Math.min(a.stamina,.24+this.full*3.31)),!t.brood.clutch&&(this.visitors(t,e,n),this.chapter==="calling"&&r>this.nextCall&&!t.air.skipping&&!t.listening&&!t.guide&&(this.nextCall=r+27,n("rival",ce[9],.55),this.shown||(t.note("A low hoot carries from the ridge"),t.say("A distant owl is calling",3.2),this.shown=!0)),this.found&&this.fly(t,e,n))}}const Mv=el.filter(s=>s.tip>14&&(s.x===18&&s.z===-15||s.x===3&&s.z===14)),Sv=15.84,wv=9.48;function Pi(s,t=s.time){const e=s.escape?Math.max(0,t-s.time+s.escape):0,i=e?1.21*(1-Math.exp(-e/1.21)):0,n=t-e+i,a=Vt*(n-wv)/Sv,r=a+.284*Math.sin(a),o=1-Math.cos(r),l=.46*Math.sin(.45*a),c=24.86*Math.sin(r),h=4.45*b(2,.6,o)*b(-3,-21,c),d=1.49+l+24.86*o-h,u=.366+.067*Math.sin(a*.55),f=Math.cos(u),p=Math.sin(u),v=e-i,g=u-r+Math.PI,m=s.breakaway,x=m?t-m.at:0,y=m?b(0,.762,x)*b(4.71,1.16,x):0,M=m?y*m.side*3.21*(m.side<0?b(1,12,Et({x:d,z:c},At)):1):0,S=m?y*m.elevation:0,T=1.57*Math.sin(a*.82)*o,_=d*f-c*p-M*Math.cos(g)+Math.sin(g)*v*10.87,w=d*p+c*f-M*Math.sin(g)-Math.cos(g)*v*10.87;let A=At.y+1.048+9.53*o+T+S+v*4.67;for(const E of Mv){const D=(E.x-_)**2+(E.z-w)**2,N=E.tip+1.07-.044*D;A+=.62*Math.log1p(Math.exp((N-A)/.62))}return{x:_,y:A,z:w}}function gu(s){const t=s.time,e=Pi(s),i=Pi(s,t-.073),n=Pi(s,t+.073),a=Dt(i,n),r=Math.atan2(n.y-i.y,Et(i,n)),o=Pe(i,n)/.146,l=Yt(Dt(e,n)-Dt(i,e))/.073,c=$(Math.atan2(l*o,9.81),-1.153,1.153),h=Et(e,At),d=t-(s.breakaway?.at??-99),u=Math.max(b(5.8,1.5,h),b(0,.18,d)*b(.81,.26,d)),f=b(-.12,-.356,r)*b(8,21,h),p=b(-.08,.28,r),v=Math.max(u*.69,p*b(-.51,.44,Math.sin(t*2.1)+.32));return{p:e,heading:a,pitch:r,bank:c,speed:o,flare:u,tuck:f,beat:v}}const Wi=s=>s.time-(s.breakaway?.at??-100),vu=s=>Et(Pi(s),At)<18&&Wi(s)>7;function Tv(s,t){const e=s.bird,i=Pi(t),n=Pe(e,i),a=$(n/16,.1,1.94),r=Pi(t,t.time+a),o=Dt(e,r),l=t.guard?1:-1,c=o+l*Math.atan2(1.23,Math.max(2.7,n)),h=$(r.y+.65,At.y+1.6,At.y+19.7),d=uo(e,s.air,c,h,it(9.51,14.61,b(4.3,19.8,n)));d.bank=$(d.bank*1.18,-1.116,1.116),d.path=$((h-e.y)*.134,-.485,.44);const u=b(6.3,2.8,n);return d.feet=u>.45,d.flare=Math.max(d.flare,u*.77),d}function Ev(s,t){if(Wi(t)<8.53)return!1;const e=Pi(t),i=s.bird,n=Pe(i,e),a=s.sinceCall>.08&&s.sinceCall<2.95&&Pe(i,At)<4.1&&n<13.8,r=Yt(Dt(i,e)-i.heading),o=!!s.strikeTime||s.input.feet,l=i.flying&&(!s.guide||o)&&n<(o?9.13:6.9)&&Math.abs(r)<1.33&&i.speed>4.3;if(!a&&!l)return!1;const{heading:c}=gu(t),h=He(c+Math.PI/2),d=Pi(t,t.time+.035),u=e.x-i.x,f=e.z-i.z,p=e.y-i.y,v=(d.x-e.x)/.035-i.vx,g=(d.z-e.z)/.035-i.vz,m=(d.y-e.y)/.035-i.vy,x=$(-(u*v+p*m+f*g)/Math.max(.01,v*v+m*m+g*g),0,.42),y=h.x*(u+x*v)+h.z*(f+x*g);return t.breakaway={at:t.time,side:y>0?1:-1,elevation:l&&p+m*x<-.34?-1.31:2.38},!0}const Ve={vole:{name:"Meadow vole",mass:.048,length:.137,earshot:29,run:1.72},mouse:{name:"Deer mouse",mass:.023,length:.094,earshot:23,run:2.06},rabbit:{name:"Young cottontail",mass:.284,length:.281,earshot:44,run:3.95}};function jo(s,t){return Ui(s,t)>.14&&Math.hypot(s,t)<208&&ce.every(e=>Et({x:s,z:t},e)>2.9)}class Av{animals=[];rand=be(682991);tick=0;constructor(){this.add("vole",1.94,-19.8,.2),this.add("mouse",-11.2,-11.1,1.4),this.add("rabbit",16.2,-23.8,3.4),this.add("vole",10.7,-6.3,5.2),this.add("vole",-3.4,17,2.6),this.add("mouse",-7.8,-34.5,4.2);for(const t of ce.slice(1))for(let e=0;e<4;e++){const i=this.rand()*Vt,n=8+this.rand()*15,a=t.x+Math.sin(i)*n,r=t.z+Math.cos(i)*n;jo(a,r)&&this.add(this.choose(a,r),a,r,.5+this.rand()*7)}for(let t=0;t<185;t++){const e=this.rand()*392-196,i=this.rand()*392-196;!jo(e,i)||Math.hypot(e,i)<31||this.animals.some(n=>Et(n,{x:e,z:i})<5)||this.add(this.choose(e,i),e,i,.4+this.rand()*7)}}choose(t,e){const i=this.rand();return i<.18?"rabbit":i<.43+.34*Zn(t,e)?"mouse":"vole"}add(t,e,i,n){const a=Vt*this.rand(),r=2.85+this.rand()*3.3;let o={x:e+Math.sin(a)*r,z:i+Math.cos(a)*r};jo(o.x,o.z)||(o={x:e,z:i});const l={...rn(e,i),id:this.animals.length,species:t,den:o,mode:"forage",heading:this.rand()*Vt,speed:0,until:.5+this.rand(),stride:this.rand(),nextNoise:n,heardAt:-100,sound:{x:e,z:i},volume:0,alarm:0,steps:0};this.animals.push(l)}take(t,e){t.mode="hidden",t.until=e+54+this.rand()*68,t.heardAt=-100,t.alarm=0,t.x=t.den.x,t.z=t.den.z,t.y=Be(t.x,t.z)}scatter(t,e,i){t.mode="startle",t.until=i+(t.species==="rabbit"?.19:.27)+this.rand()*.21,t.heading=Dt(e,t)+.84*(this.rand()-.5),t.speed=0}step(t,e,i,n){const a=e.time;this.tick++;for(const r of this.animals){const o=r.x-i.x,l=r.z-i.z,c=o*o+l*l<3364;if(!c&&this.tick%18!==r.id%18)continue;const h=c?t:t*18,d=Ve[r.species],u=r.species==="rabbit",f=Math.hypot(o,l);if(r.mode==="hidden"){a>r.until&&f>3.3&&(r.mode="forage",r.until=a+.65+this.rand(),r.nextNoise=a+.23);continue}if(c&&f<16&&r.mode!=="running"&&r.mode!=="startle"){const g=Math.hypot(f,i.y-r.y),m=i.beating*(1-.44*e.rain),x=(u?1.29:1)*(.88+.28*e.sunlight),y=(i.flying?2.64+m*8.6+.053*i.speed:i.perch?2.25:5.1)*x,M=b(y,y*.25,g);r.alarm=$(r.alarm+h*(M*(3.1+m*3.4)-(1-M)*.84)),r.alarm>.56&&this.scatter(r,i,a)}if(a>=r.until)if(r.mode==="startle")r.mode="running",r.until=a+1.07+this.rand()*1.48,r.nextNoise=a;else if(r.mode==="running"){r.mode="hidden",r.until=a+5.4+this.rand()*8.4,r.alarm=0,r.speed=0,r.heardAt=-100;continue}else r.mode==="forage"?(r.mode="still",r.until=a+.36+this.rand()*(2.7+e.rain*2),r.steps>8&&this.rand()<.19+.06*e.rain+.11*(1-e.night-e.dusk)&&(r.mode="hidden",r.until=a+3+this.rand()*12,r.steps=0,r.heardAt=-100)):(r.mode="forage",r.until=a+.32+this.rand()*1.12,r.heading=Et(r,r.den)>7.2?Dt(r,r.den):r.heading+(this.rand()-.5)*3.87,r.steps++);const p=r.mode==="running",v=p?d.run:r.mode==="forage"?u?.47:.252:0;if(r.speed+=(v-r.speed)*(1-Math.exp(-h*(p?13:7))),r.speed>.007){const g=He(r.heading),m=r.speed*h,x=r.x+g.x*m,y=r.z+g.z*m,M=Ui(x,y);M<.12||x*x+y*y>44521?(r.heading=Yt(r.heading+2.07),r.speed*=.31):(r.x=x,r.z=y,r.y=M,r.stride=(r.stride+m/(u?.61:.19))%1)}r.mode!=="hidden"&&a>r.nextNoise&&(r.speed>.04||r.mode==="still")&&(r.nextNoise=a+(p?.25+.21*this.rand():1.46+this.rand()*3.85),c&&(r.heardAt=a,r.sound={x:r.x,z:r.z},r.volume=$((p?1.36:r.mode==="still"?.48:.96)*(.83+.44*Jc(r.x,r.z)),.31,1.3),this.audibility(i,r,e)>.018&&n({x:r.x,y:r.y,z:r.z,volume:r.volume,species:r.species})))}}audibility(t,e,i){if(e.mode==="hidden")return 0;const n=Ve[e.species].earshot*(1-.37*i.rain)*(1-.034*i.windSpeed),a=Math.hypot(Et(t,e),t.y-e.y);return b(n*1.24,n*.15,a)*e.volume*(1-.41*t.beating)}heard(t,e,i){const n=[];for(const a of this.animals){const r=e.time-a.heardAt;if(r>6.6)continue;const o=this.audibility(t,a,e);if(o<.016)continue;const l=Math.abs(Yt(Dt(t,a.sound)-i)),c=o*(.21+.79*b(2.7,.15,l))*(1-.52*r/6.6);n.push({p:a,score:c})}return n.sort((a,r)=>r.score-a.score).map(a=>a.p)}}const ms=4.42,$n=34,xu=41,yu=49,an=61,za=68,Kn=80,Ea=96,ue=126,Rv=.67,va=.91,bu=.05,$e=["elder","younger"],fs=[{day:0,name:"Pale down",event:"is covered in pale down",next:"Small tufts will show above the eyes."},{day:23,name:"Ear tufts",event:"has two small tufts above the eyes",next:"Look for a dark rim around the face."},{day:26,name:"Facial disc",event:"has a darker outline around the face",next:"Soon the young will stand at the nest rim."},{day:30,name:"Nest rim",event:"can stand at the rim of the nest",next:"The next step is out onto a branch."},{day:$n,name:"Branching",event:"can climb onto the nearest branch",next:"Watch for the first wing exercises."},{day:xu,name:"Wingbeats",event:"is ready to exercise its wings",next:"Short hops will become practice pounces."},{day:yu,name:"Practice pounces",event:"can pounce on a loose stick",next:"The first flight will only cross the fork."},{day:an,name:"First flight",event:"can fly between branches",next:"Watch the upper fork of the nest tree."},{day:za,name:"Following",event:"can follow you to other trees",next:"Listen for begging calls when you have a catch."},{day:Kn,name:"Learning to hunt",event:"is ready to chase live prey",next:"Practice helps the young find their own food."},{day:Ea,name:"Hunting alone",event:"is ready to hunt without help",next:"Stay on its branch and watch for a dive into the grass."},{day:113,name:"Longer flights",event:"can travel farther from home",next:"Soon the young will leave the valley."},{day:ue,name:"Independence",event:"has left the valley",next:"This owl now hunts on its own."}];function Ba(s){let t=fs.length-1;for(;t&&s<fs[t].day;)t--;return t}const Zr=s=>fs[Ba(s)],il=s=>s<$n?"Nestling":s<an?"Brancher":s<ue?"Fledgling":"Independent",Cv=s=>s.full>Rv?"Fed":s.full>.27?"Resting":s.full>bu?"Hungry":"Starving",jr=s=>s>=1?"fed":s>0?"partly fed":"not yet fed",Pv=s=>s.strength>.75?"Strong":s.strength>.4?"Thin":"Weak",Lv=s=>$((s.full-bu)/.3)*(.4+.6*s.strength),Xh=s=>it(.092,.143,b(27,62,s.age)),Dv=(s,t)=>$((s.age-Kn)/(ue-Kn)*(1+Math.min(4,t)*.08)),Jo=(s,t=0)=>24*.029*(1-Dv(s,t)),Iv=["opening","hatch","siblings","loss"],nl=[22,20];class Fv{empty=!1;clutch=null;get attended(){return this.clutch?.aloneSince===null}get hatched(){return this.empty?0:this.clutch?.hatched??2}incubate(){this.empty=!1,this.clutch={hatched:0,aloneSince:null,pending:"opening"},this.young.forEach(t=>{t.age=0,t.full=.46})}young=nl.map((t,e)=>({age:t,full:e?.37:.29,feeds:0,behind:0,strength:1}));tonight=[0,0];sites=[0,0];landings=[0,0];catches=[0,0];wildMeals=[0,0];startled=[0,0];dawns=[];fast=!0;cache=0;served=0;meals=0;recipient=-1;serving=0;servingPrey=null;cachedBefore=0;servingSite=0;shared=!1;nextBeg=8.2;get hunger(){return 1-Math.min(...this.young.map(t=>t.full))}get mealProgress(){return this.serving>0?1-this.serving/ms:0}get sharing(){return this.shared&&this.recipient>=0&&!!this.servingPrey}get divided(){return this.recipient>=0&&!!this.servingPrey&&(this.shared||this.servingPrey==="rabbit"||this.young[this.recipient].age<30)}get passingTo(){return this.sharing&&this.mealProgress>.609?1-this.recipient:this.recipient}get mature(){return this.empty||this.young.every(t=>t.age>=ue)}get loneDependent(){const t=this.young[0].age<ue,e=this.young[1].age<ue;return t===e?-1:t?0:1}get atNest(){return!this.empty&&this.young.some((t,e)=>!this.sites[e]&&t.age<ue)}get fed(){return this.tonight.map(t=>t>=1)}get satisfied(){return this.tonight.every(t=>t>=1)}firstLight(t){const e=this.fed;if(this.clutch&&this.attended){const i=this.clutch;if(i.hatched<2)i.hatched===1&&(this.young[0].age=this.fast?2:1),i.hatched++,i.pending=i.hatched===1?"hatch":"siblings";else for(const n of this.young){const a=this.fast?e[0]?8:6:1;n.age+=a,n.strength=$(n.strength+(e[0]?.12:-.065)),this.fast&&(n.behind+=8-a)}}else this.fast&&this.young.forEach((i,n)=>{if(i.age>=ue)return;const a=5*this.tonight[n]*(.4+.6*i.strength);i.age=Math.min(ue,i.age+a),i.behind+=5-a,i.age===ue&&this.leave(n)});return this.dawns.push({night:t,fed:e,ages:this.young.map(i=>i.age),strength:this.young.map(i=>i.strength),...this.attended?{hatched:this.hatched}:{}}),this.dawns.length>160&&this.dawns.splice(1,1),e}leave(t){this.young[t].full=1,this.tonight[t]=1,this.startled[t]=0}step(t,e,i=!0){if(this.serving=Math.max(0,this.serving-e),!this.empty){for(let n=0;n<2;n++)this.startled[n]=Math.max(0,this.startled[n]-e);for(let n=t;n>0;n-=.25)this.grow(Math.min(.25,n),i)}}grow(t,e){if(this.attended){for(let i=0;i<this.hatched;i++){const n=this.young[i];n.full=$(n.full-t*.023)}return}if(this.young.forEach((i,n)=>{if(i.age>=ue)return this.leave(n);i.full=$(i.full-t/24*Jo(i,this.catches[n]));const a=Lv(i);i.age=Math.min(ue,i.age+t/24*a),i.behind+=t/24*(1-a),i.strength=$(i.strength+t*(i.full<.1?-.022:i.full>.5?.012:0)),i.age===ue?this.leave(n):i.full>va&&(this.tonight[n]=1)}),e&&this.cache>0&&!this.serving){const i=this.waitingAt(0);i>=0&&this.young[i].full<.32&&this.feed(null)}}dusk(){if(this.attended){this.tonight=[0,0],this.clutch&&this.young[1].age>=16&&(this.clutch.pending="loss");return}this.tonight=this.young.map((t,e)=>t.age>=ue||t.full>va||!Jo(t,this.catches[e])?1:0)}waitingAt(t){if(this.empty||this.attended)return-1;let e=-1;for(let i=0;i<2;i++){const n=this.young[i];this.sites[i]!==t||n.age>=ue||this.startled[i]||(e<0||n.full<this.young[e].full)&&(e=i)}return e}eat(t,e){const i=this.young[t],n=Math.min(1-i.full,e/Xh(i));i.full=$(i.full+n),i.feeds++;const a=Jo(i,this.catches[t]);return this.tonight[t]=i.full>va||!a?1:Math.min(1,this.tonight[t]+n/a),e-n*Xh(i)}forage(t,e){this.wildMeals[t]++,this.eat(t,Ve[e].mass)}present(t){this.servingSite=0,this.cachedBefore=this.cache,this.recipient=-1,this.servingPrey=t,this.serving=ms,this.shared=this.hatched===2}feed(t,e=0){if(!t&&(!this.cache||e!==0))return!1;if(this.attended){if(e!==0)return!1;this.present(t),t?this.served++:this.cache--,this.satisfied&&t&&this.cache++,t==="rabbit"&&this.cache++,this.hatched&&this.meals++;for(let l=0;l<this.hatched;l++)this.young[l].full=1,this.young[l].feeds++;return this.tonight=[1,1],!0}const i=this.waitingAt(e),n=i<0||this.young[i].full>va;if(n&&(e!==0||!t))return!1;const a=t?Ve[t].mass:.042;if(this.cachedBefore=this.cache,t?this.served++:this.cache--,this.recipient=n?-1:i,this.servingPrey=t,this.servingSite=e,this.serving=ms,this.shared=!1,n)return this.cache+=Math.max(1,Math.round(a/.053)),!0;let r=this.eat(i,a);this.meals++;const o=1-i;return r>.009&&this.sites[o]===e&&this.young[o].age<ue&&!this.startled[o]&&this.young[o].full<=va&&(r=this.eat(o,r),this.shared=!0),e===0&&(this.cache+=Math.max(0,Math.round(r/.052))),!0}}const Nv=["raccoon","crows","fox","rival"],kv=[...Nv,"hawk"],fo={hawk:"Red-tailed hawk",raccoon:"Claws on the nest tree",crows:"Crows over the nest",fox:"An owlet on the ground",rival:"An unfamiliar hoot"},Xn=rn(-1.24,.713),Ws=rn(.98,2.38),$s=ce[1],po={hawk:2,raccoon:11,crows:9,fox:14,rival:12},Oa={hawk:60.6,raccoon:67,crows:49,fox:76,rival:63};function qh(s){return s.escape>0||s.guard>=po[s.kind]}const Uv=s=>$(Math.max(s.guard/po.fox,s.time/Oa.fox));function _u(s){const t=$((s.time-s.escape)/Oa.raccoon),e=.21+.27*b(0,.16,t)+.52*t,n=(e-.006*Math.sin(e*Vt*16))*(1-b(0,6.4,s.escape)),a=1-n;return{x:-1.241-.113*a,y:it(Xn.y+.42,At.y-.08,n)+.018*Math.sin(63*n),z:.351+.284*a}}function Jr(s){const t=$((s.time-s.escape)/Oa.fox),e=b(0,.076,t)*.57+t*.43,i=b(0,5,s.escape),n=it(4.72,.95,e)+i*15;return rn(n,1.48+.38*Math.sin(e*5.63)+4.3*i)}function Sc(s,t=0){const e=s.time*(1.47+t*.088)+t*Vt/3,i=3.51+t*.51+1.03*Math.sin(e*.58+t),n=b(0,5.8,s.escape);return{x:.39+Math.sin(e)*i+(t-1.3)*n*18,z:-.48+Math.cos(e)*i-n*26,y:At.y+2.44+.83*Math.sin(e+.3)-.99*Math.cos(e*2)+n*11}}function Ks(s){if(s.kind==="hawk")return Pi(s);if(s.kind==="raccoon")return _u(s);if(s.kind==="fox")return Jr(s);if(s.kind==="crows")return Sc(s);const t=b(0,6,s.escape);return{x:$s.x+t*27,z:$s.z-t*36,y:$s.y+.24+t*12}}function Qr(s){return s.kind==="fox"?Ws:s.kind==="crows"?ni:Ks(s)}function zv(s,t,e){if(t.attended)return s===3&&e!==s?{kind:"raccoon",child:0,hour:20.17}:null;const i=t.clutch?.aloneSince??0;if(s-=i,e=Math.max(0,e-i),i&&s===2||s<2||s-e<2||t.mature||!t.served)return null;const n=be(62347+s*7927),a=t.young.findIndex((h,d)=>h.age<ue&&!t.sites[d]),r=[1,0].find(h=>t.young[h].age>=$n&&t.young[h].age<an&&!t.sites[h])??-1,o=r>=0?.68:a>=0?.36:.19;if(s!==2&&!(r>=0&&(s===4||s===6))&&s-e<(a>=0?4:6)&&n()>=o)return null;const l=a<0?"rival":s===2?"raccoon":r>=0&&s!==6&&(s===4||n()<.44)?"fox":s===6||n()<.57?"crows":n()<.67?"raccoon":"rival",c=l==="crows"?5.01:19.68+n()*1.83;return{kind:l,child:l==="fox"?r:Math.max(0,a),hour:c}}class Bv{active=null;enabled=!0;hawkSeen=!1;pursuing=!1;warned=!1;contact=!1;last=0;nextNoise=0;checked=-1;due=null;get alert(){return this.active&&!this.active.escape?this.active:null}get hawk(){const t=this.alert;return t?.kind==="hawk"?t:null}guide(t,e){const i=this.hawk;if(!(!this.pursuing||!i)){if(e&&t.bird.airTime>.22){this.pursuing=!1;return}return Tv(t,i)}}begin(t,e,i){this.hawkSeen||=e==="hawk",this.pursuing=this.contact=this.warned=!1,this.last=t.nights+1,this.nextNoise=0,this.active={kind:e,child:i,time:0,guard:0,escape:0,safe:!1},t.air.stop(),t.note(fo[e])}end(t,e){const i=this.active;i.safe=e,i.escape=.001;const n=t.brood,a=n.young[i.child];let r="";if(e)r={hawk:"The red-tail climbed away over the river",raccoon:"The raccoon backed down the trunk",crows:"The crows broke away",fox:"The "+$e[i.child]+" owlet climbed back to safety",rival:"The other owl turned away"}[i.kind];else if(i.kind==="raccoon"&&n.cache){const o=Math.min(2,n.cache);n.cache-=o,r="The raccoon took "+(o===1?"one cached portion":"two cached portions")}else a.strength=$(a.strength-(i.kind==="fox"?.17:.1)),n.startled[i.child]=22,r="The "+$e[i.child]+" owlet is shaken and needs time to settle";t.note(r),t.hints&&t.say(r,4.6)}step(t,e,i,n,a){if(!this.enabled){this.pursuing=!1,this.active=null;return}const r=t.air,o=t.nights+1,l=t.brood.clutch?.aloneSince;if(!this.active&&!this.hawkSeen&&l!=null&&t.nights===l+2&&!t.brood.sites.some(Boolean)&&!t.practice&&!t.brood.mature&&r.hour>=5.46&&r.hour<6.7&&this.begin(t,"hawk",t.brood.young[1].strength<t.brood.young[0].strength?1:0),!this.active&&this.last!==o&&t.brood.served&&!t.brood.mature){this.checked!==o&&(this.checked=o,this.due=zv(o,t.brood,this.last));const p=this.due;if(p){const v=(p.hour-i+24)%24;v>0&&v<=n&&!t.practice&&(p.kind==="rival"||!t.brood.sites[p.child])&&this.begin(t,p.kind,p.child)}}const c=this.active;if(!c)return;if(c.time+=e,c.escape){c.escape+=e,c.escape>6.5&&(this.active=null);return}if(r.stop(),c.kind==="hawk"){const p=Pi(c),v=vu(c);if((!this.warned||v&&!this.contact)&&(this.warned=!0,c.cry=c.time,a("hawk",p,v?.94:.88),v||a("alarm",ni,.92)),this.contact=v,Ev(t,c)){const g=t.bird.flying;c.guard++,g&&(t.strikeTime=.44,a("youngWing",p,1.4),a("flutter",p,.8)),c.time-(c.cry??-100)>1.06&&(c.cry=c.time,a("hawk",p,.75)),this.pursuing&&g&&t.go(At),this.pursuing=!1,qh(c)?this.end(t,!0):t.note(g?"I turned the red-tail away above the meadow":"My warning call turned the red-tail from the fork")}else c.time>=Oa.hawk||t.brood.mature?(this.pursuing&&t.bird.flying&&t.go(At),this.pursuing=!1,this.end(t,t.brood.mature)):Wi(c)>6&&c.time>=this.nextNoise&&Pe(t.bird,p)<11&&(this.nextNoise=c.time+.31,a("youngWing",p,.74));return}const h=Pe(t.bird,At)<8,d=t.brood.attended||h||c.kind==="rival"&&Pe(t.bird,$s)<14,u=t.sinceCall>=.09&&t.sinceCall<1.894&&(d||c.kind==="rival"),f=c.kind==="fox"?1:u?9:1;if(c.guard=$(c.guard+e*(d||u?f:c.kind==="fox"?0:-.45),0,po[c.kind]),c.time>=this.nextNoise){const p=Ks(c);a({raccoon:"claws",crows:"caw",fox:"alarm",rival:"rival"}[c.kind],c.kind==="fox"?Ws:p,1),(c.kind==="raccoon"||c.kind==="crows")&&a("alarm",ni,.96),this.nextNoise=c.time+(c.kind==="rival"?6.2:c.kind==="crows"?1.42:3.7)+Math.sin(4.92*c.time)*.32}qh(c)||t.brood.mature?this.end(t,!0):c.time>=Oa[c.kind]&&this.end(t,!1)}}class Mu{points=[];lengths=[0];length=0;constructor(t,e,i,n=!1){const a=Et(t,e),r=He(Dt(t,e)),o=Math.ceil(a/.14),l=i*Math.min(5.6,a*.078),c=Array.from({length:o+1},(f,p)=>Math.sin(Math.PI*p/o)*l),h=n?Math.min(.84,.045*a):Math.min(17,3+a*.11),d=f=>{const p=f/o;return{x:it(t.x,e.x,p)-r.z*c[f],z:it(t.z,e.z,p)+r.x*c[f],y:it(t.y,e.y,p)+h*Math.sin(p*Math.PI)}},u=new Set;for(let f=0;f<=o;f+=31)for(const p of Ua(d(f)))u.add(p);for(const f of u){const p=f.x-t.x,v=f.z-t.z,g=p*r.x+v*r.z,m=v*r.x-p*r.z,x=Math.min(g,a-g),y=f.radius+it(.287,1.42,b(.7,9,x)),M=Math.max(1,Math.floor((g-y)*o/a)),S=Math.min(o-1,Math.ceil((g+y)*o/a));if(M>S||Math.abs(m)>Math.abs(l)+y+2)continue;const T=3.4+2.5*y,_=$(g,.74,a-.74),w=N=>b(1,0,Math.abs(N-_)/T)*(1-$(1-N/Math.min(_,T))**2)*(1-$(1-(a-N)/Math.min(a-_,T))**2);let A=0,E=0;for(let N=M;N<=S;N++){const z=a*N/o;if(Math.abs(z-g)>y||d(N).y>f.tip+.48)continue;const R=Math.sqrt(Math.max(0,y**2-(z-g)**2)),F=w(z);A=Math.max(A,(m+R-c[N])/F),E=Math.max(E,(c[N]-m+R)/F)}if(!E||!A)continue;const D=E<A?-E:A;for(let N=Math.max(1,Math.floor((_-T)*o/a));N<Math.min(o,(_+T)*o/a);N++)c[N]+=D*w(a*N/o)}for(let f=0;f<=o;f++){const p=d(f);p.y=Math.max(p.y,Be(p.x,p.z)+Math.min(1.36,f*a/o*(n?.38:1),(o-f)*a/o*(n?.22:1))),this.points.push(p),f&&(this.length+=Pe(this.points[f-1],p),this.lengths.push(this.length))}}at(t){if(t<=0)return this.points[0];let e=0,i=this.points.length-1;if(t>=this.length)return this.points[i];for(;i-e>1;){const o=i+e>>1;this.lengths[o]<t?e=o:i=o}const n=this.points[e],a=this.points[i],r=(t-this.lengths[e])/(this.lengths[i]-this.lengths[e]);return{x:it(n.x,a.x,r),y:it(n.y,a.y,r),z:it(n.z,a.z,r)}}sample(t){const e=this.length*t,i=this.at(e),n=this.at(e-.63),a=this.at(e+.63),r=Yt(Dt(i,this.at(e+2.84))-Dt(this.at(e-1.16),i));return{p:i,heading:Dt(n,a),pitch:Math.atan2(a.y-n.y,Et(n,a)),bank:$(r*1.7,-.69,.69)}}}const wc=[2,5,3,7,9,11,8,13,15];function qn(s){return{x:s.x-.52*Math.cos(s.angle),y:s.y-.035,z:s.z-.52*Math.sin(s.angle)}}const Su=(s,t)=>(.515-t*.021+.227*b(18,39,s.age)+.194*b(39,66,s.age)+.044*b(65,103,s.age))*(.93+.07*s.strength);function Tc(s,t){const e=t?-1:1,i=Su(s,t);return{x:ni.x+e*(.058+i*.095),y:ni.y-.078,z:ni.z-e*(.04+i*.048)}}const un=2.56,sl=5.76;function Rn(s,t=s.time){const e=ce[s.site],i=s.child?1:-1,n=He(e.angle+i*.15),a=$((t-.7)/(un-.7)),r=.37+Ve[s.kind].run*1.2*(a*.7+.3*a*a),o=i*(.15+.18*Math.sin(a*4.5)),l=rn(e.x+n.x*r-n.z*o,e.z+n.z*r+n.x*o);if(t<.7){const c=$(t/.7);l.x=it(e.x,l.x,c),l.z=it(e.z,l.z,c),l.y=it(e.y+.065,l.y,c*c)}return l}function ks(s,t,e,i,n=!1){const a=Pe(s,t),r=e!=="hop",o=n||Et(s,t)>5?new Mu(s,t,i,n):null,l=r?.35:.074,c=o?(n?.55:1.16)+o.length/7.41:r?.58+a*.321:.32+a*.66;return{from:{x:s.x,y:s.y,z:s.z},to:t,time:0,length:c,high:l,bend:i*a*.078,mode:e,route:o}}class tn{constructor(t){this.i=t,this.nextPractice=t*4.8}i;x=0;y=0;z=0;heading=2.2;bank=0;pitch=0;spread=0;beat=0;flare=0;phase=0;jump=0;step=0;cling=0;scamper=0;stride=0;crouch=0;reaching=0;peck=0;calling=0;alert=!1;visible=!0;journey=null;station="cup";lastSite=-1;since=0;lastOut=-1e3;fallen=!1;departure=!1;summoned=-100;takingStep=0;alighted=-100;replied=!1;get approachingParent(){return this.summoned>-100||this.station==="near"}canAnswer(t){const e=this.i,i=t.brood.young[e];return t.home&&!t.brood.sites[e]&&!t.brood.attended&&!t.brood.empty&&!t.air.skipping&&!t.vigil&&!t.encounters.alert&&!t.carry&&!t.feeding&&i.age>=$n&&i.age<za&&!t.brood.startled[e]&&t.air.time>this.alighted+8}invite(t){return!this.canAnswer(t)||this.approachingParent?!1:(this.summoned=t.air.time,this.replied=!1,!0)}nextHunt=0;hunting=null;lastPractice=-1e3;nextPractice=0;exercised=!1;place(t){this.x=t.x,this.y=t.y,this.z=t.z}roost(t,e){const i=Tc(t.brood.young[this.i],this.i);return e==="near"?Yr[this.i]:e==="cup"?i:e==="feeding"?{x:-.701,y:i.y+.009,z:this.i?.197:.031}:e==="waiting"?{x:-.918,y:i.y+.012,z:this.i?.217:-.099}:e==="shelter"?yc:e==="rim"?{...i,z:i.z+(this.i?.155:.14),y:i.y+.066}:co[this.i][e==="fork"?1:0]}turn(t,e,i=9){this.heading=Yt(this.heading+Yt(t-this.heading)*(1-Math.exp(-e*i)))}travel(t){const e=this.journey;if(e.time+=t,e.mode==="bound")return this.bound(e,t);if(e.time<0){this.turn(Dt(e.from,e.to),t,5),this.crouch=.81*b(-.47,-.09,e.time),this.spread=.14*b(-.23,0,e.time);return}const i=$(e.time/e.length),n=e.mode!=="hop",a=Math.sin(i*Math.PI),r=Dt(e.from,e.to),o=e.length>2?it(i,b(0,1,i),.22)*b(-.12,.35,e.time):b(.08,.94,i),l=e.route?Math.min(.18,.57/e.length):.25,c=b(0,l,i)*(1-b(1-l,1,i)),h=e.route?.sample(o);if(h?(this.place(h.p),this.turn(h.heading,t,14)):(this.x=it(e.from.x,e.to.x,o)+Math.cos(r)*a*e.bend,this.z=it(e.from.z,e.to.z,o)+Math.sin(r)*a*e.bend,this.y=it(e.from.y,e.to.y,o)+Math.sin(Math.PI*o)*e.high,this.turn(r+.22*Math.cos(Math.PI*i)*Math.sign(e.bend),t,12)),this.crouch=(e.mode==="depart"?.81:b(0,.32*l,i))*(1-b(.32*l,.9*l,i))+.74*b(1-.76*l,1-.24*l,i)*(1-b(1-.24*l,1,i)),this.jump=c,this.step=n?0:Math.sin(2*Math.PI*i)*a,n){this.flare=b(1-1.48*l,1-.36*l,i)*(1-b(1-.17*l,1,i)),this.pitch=$(h?.pitch??Math.atan2(e.to.y-e.from.y+Math.PI*e.high*Math.cos(Math.PI*o),Et(e.to,e.from)),-.58,.58)*c,this.bank=(h?.bank??-.22*Math.sign(e.bend))*c,this.spread=it(e.mode==="depart"?.14:0,1,b(0,Math.min(.2,.26/e.length),i))*(1-b(1-Math.min(.24,.35/e.length),1,i));const d=h?b(.24,-.18,this.pitch)*b(-.81,.33,Math.sin(2.12*e.time+2.79*this.i)):0;this.beat=this.spread*(1-.98*c*d),this.y+=.014*this.beat*Math.cos(Vt*this.phase)}else this.spread=a*.26,this.beat=a*.24;i>=1&&(this.journey=null,e.mode==="depart"&&(this.visible=!1),this.since=0)}bound(t,e){const i=t.time,n=$(i/t.length),a=Math.sin(Math.PI*n),r=b(-.127,.068,i)*b(t.length+.226,t.length-.043,i),o=b(-.36,-.109,i)*b(.036,-.076,i),l=b(t.length-.04,t.length+.053,i)*b(t.length+.285,t.length+.056,i);this.turn(Dt(t.from,t.to),e,12),this.crouch=.94*o+.75*l,this.jump=.63*a,this.step=.59*a*Math.cos(Math.PI*n),this.spread=r*(.54+this.i*.125+.152*a),this.beat=.54*this.spread,this.flare=r*b(.44,.97,n)*.61,this.pitch=a*(.21-.36*n),this.bank=(this.i?-1:1)*(.063*a+.093*Math.sin(15*(i-t.length))*l),this.x=it(t.from.x,t.to.x,n),this.z=it(t.from.z,t.to.z,n),this.y=it(t.from.y,t.to.y,n)+4.905*t.length*t.length*n*(1-n),i>t.length+.295&&(this.since=0,this.journey=null)}answer(t,e){const i=t.air.time,n=this.i,a=t.brood.young[n];if(this.summoned<0)return!1;if(!this.canAnswer(t))return this.summoned=-100,!1;const r=i-this.summoned,o=t.brood.landings[n]>0,l=n?o?3.56:4.28:1.89,c=l+(n?.92:.41),h=Yr[n];if(this.turn(Dt(this,h),e,5.76),n&&!o&&(this.crouch=.59*b(2.38,2.81,r)*b(3.32,2.88,r),this.spread=.28*this.crouch,this.step=.54*Math.sin(8.2*r)*this.crouch),!this.replied&&r>=l&&(this.replied=!0,t.beg(n,.69)),r<c)return!0;const d=this.station==="fork"&&a.age>=an;return this.takingStep=d?2:1,this.journey=ks(this,h,d?"fly":"bound",n?-1:1),d?(this.journey.time=-.29,this.journey.length=.97+n*.17,this.journey.high=.129):(this.journey.time=-.371,this.journey.length=$(Pe(this,h)/2.03,.272,.374)),this.station="near",!0}follow(t,e){const i=this.i,n=t.bird,a=t.brood.young[i],r=t.air.time;if(a.age<za||t.practice||t.encounters.alert||t.feeding||t.air.skipping||t.approaching===ce[e]||t.signal?.child===i||n.perch===ce[e]&&e!==0)return;const o=t.brood.sites[1-i],l=wc.slice(0,a.age<85?3:a.age<113?5:wc.length);let c=e;if(!e&&this.since>2.5+i*2.4)c=l[(i+t.nights)%3],c===o&&(c=l[(i+t.nights+1)%3]);else if(e&&r-this.lastOut>48&&!t.carry&&n.perch&&n.restTime>6+i*3){const h=ce.indexOf(n.perch);l.includes(h)&&o!==h&&(c=h)}c!==e&&(this.lastSite=t.brood.sites[i]=c,this.lastOut=r,this.journey=ks(this,qn(ce[c]),"fly",i?1:-1),t.note("The "+$e[i]+" owlet flew to "+ce[c].name.toLowerCase()),t.brood.nextBeg=Math.min(t.brood.nextBeg,r+this.journey.length+.3))}findFood(t,e){const i=t.bird,n=t.air.time;if(!e||t.site!==e||t.brood.young[this.i].age<Ea||i.restTime<14||n<this.nextHunt||t.carry||this.alert||t.feeding||t.listening||t.air.skipping||t.practice||t.brood.fed[this.i])return;this.nextHunt=n+4.5;let a=20,r=null;for(const o of t.life.animals){if(o.species==="rabbit"||o.mode!=="forage"&&o.mode!=="still"||o===t.quarry||n-o.heardAt>4.5)continue;const l=Et(this,o),c=l+(o.mode==="still"?0:1.5);l>3.6&&c<a&&(a=c,r=o)}r&&(this.hunting={target:r,heading:Dt(this,r),stage:"watch",age:0},this.nextHunt=n+39)}solo(t,e,i){const n=this.hunting,a=n.target;if(n.age+=i,n.stage==="watch"){if(this.turn(Dt(this,a),i),this.crouch=.75*b(0,1.14,n.age),a.mode==="hidden"||t.listening||t.carry||this.alert||t.air.skipping){this.hunting=null;return}if(n.age>1.14){const r=He(a.heading),o=a.speed*.7;this.journey=ks(this,rn(a.x+o*r.x,a.z+o*r.z),"fly",this.i?1:-1,!0),n.stage="down",n.age=0}return}if(n.stage==="eat"){this.crouch=.6,this.peck=b(0,.28,n.age)*(1-b(.78,1.1,n.age)),this.turn(Dt(this,ce[e]),i,5),n.age>1.22&&(this.journey=ks(this,qn(ce[e]),"fly",this.i?-1:1,!0),n.stage="up",n.age=0);return}if(this.travel(i),this.journey){n.stage==="down"&&(this.beat*=.14);return}if(n.stage==="up"){this.hunting=null;return}a!==t.quarry&&a.mode!=="hidden"&&Pe(a,this)<.32&&(n.caught={x:a.x,y:a.y,z:a.z},t.foraged(this.i,a)),n.stage="eat",n.age=0}chase(t,e){const i=ce[t.site],n=Rn(t,un),a=qn(i),r=t.time,o=$((r-1.48)/(un-1.48)),l=$((r-3.5)/(sl-3.5)),c=b(0,1,o),h=b(0,1,l),d=c-h;this.x=it(a.x,n.x,d),this.z=it(a.z,n.z,d),this.y=it(a.y,n.y,d)+.22*Math.sin(c*Math.PI)+.56*Math.sin(h*Math.PI),this.turn(r<3.1?Dt(a,n):Dt(n,a),e),this.crouch=b(.71,1.46,r)*(1-b(1.48,1.73,r))+b(2.44,2.61,r)*(1-b(2.95,3.54,r)),this.spread=b(0,.19,o)*(1-b(2.55,2.99,r))+b(0,.18,l)*(1-b(.82,1,l)),this.beat=l>0?this.spread:.23*this.spread,this.pitch=-.7*Math.sin(Math.PI*o)+.42*Math.sin(Math.PI*l),this.jump=Math.sin(Math.PI*o)+Math.sin(Math.PI*l),this.flare=b(.55,.91,o)*(1-b(2.52,2.87,r))+b(.65,.9,l)*(1-b(.9,1,l)),this.peck=b(2.58,2.85,r)*(1-b(3.04,3.4,r))}get enRoute(){return!!this.journey||!!this.hunting}get leaving(){return this.journey?.mode==="depart"?this.journey.time:null}update(t,e){const i=this.i,n=t.brood,a=n.young[i],r=n.sites[i],o=t.air,l=o.time,c=i?-1:1,h=t.encounters.active;if(this.since+=e,this.calling=Math.max(0,this.calling-e),this.phase=(this.phase+e*(4.39+.18*i+.44*(1-this.beat)))%1,this.spread=this.beat=this.jump=this.flare=this.pitch=this.bank=this.step=this.crouch=this.peck=this.reaching=0,this.cling=this.scamper=this.stride=0,this.alert=!!t.encounters.alert&&(!r||h?.child===i)||n.startled[i]>0,this.lastSite!==r&&(this.lastSite=r,this.nextPractice=l+i*4.8,this.visible=a.age<ue,this.station=a.age>=an?"fork":a.age>=$n?"branch":"cup",this.place(r?qn(ce[r]):this.roost(t,this.station)),this.heading=r?ce[r].angle+1.15:2.57-c*.25,this.since=0),n.attended||n.empty){this.visible=!1,this.place(Tc(a,i));return}if(!this.visible||(a.age>=ue&&!this.departure&&(this.hunting=null,this.departure=!0,this.journey=ks(this,{x:this.x+c*92,y:this.y+40,z:this.z-182},"depart",c),this.journey.time=-.79-i*.42),this.departure&&o.skipping&&this.journey&&this.journey.time<0))return;if(h?.kind==="fox"&&h.child===i&&!r&&!this.departure){const m=Uv(h),x=b(0,.56,h.time),y=$((h.time-.44)/1.21),M=b(.09,.364,m),S=b(.36,.96,m),T=S-.0046*Math.sin(S*Vt*25),_=b(.34,.41,m)*(1-b(.866,.966,m)),w=this.roost(t,"branch"),A=yc;this.journey=null,this.summoned=-100,this.takingStep=0,this.fallen=!0,this.station="shelter",this.x=it(it(w.x,-.523,x),it(Ws.x,Xn.x,M),y),this.z=it(it(w.z,.517,x),it(Ws.z,Xn.z,M),y),this.y=it(w.y+.19*Math.sin(x*Math.PI),Be(this.x,this.z),y**1.83);const E=.36-.39*T,D=.636-.181*T;this.x=it(it(this.x,A.x,T),-1.46+.13*T+D*Math.sin(E),_),this.z=it(it(this.z,A.z,T),.11*(1-T)+D*Math.cos(E),_),this.cling=_,this.scamper=y*b(0,.1,M)*(1-b(.91,1,M));const N=M*Et(Ws,Xn)/.223;this.y=it(this.y,A.y,T)+.024*Math.abs(Math.sin(Vt*N))*this.scamper,this.turn(y<1?2.42:m>.9?2.28:_>0?-E:Dt(Ws,Xn),e),this.stride=_?(this.y-Xn.y)/.237:N,this.step=Math.sin(Vt*this.stride)*Math.max(_,this.scamper),this.spread=.53*Math.sin(x*Math.PI)+Math.sin(y*Math.PI)*.84+_*(.64+.22*Math.sin(Vt*S*7))+.19*this.scamper,this.beat=this.spread,this.crouch=.53*(1-T)*y+.21*_*(1+Math.sin(this.stride*Vt*2));return}if(this.fallen&&(this.fallen=!1,this.since=0),t.practice?.child===i){this.chase(t.practice,e);return}if(!this.journey&&!this.departure&&!this.hunting&&this.findFood(t,r),this.hunting){this.solo(t,r,e);return}if(this.journey){this.travel(e),!this.journey&&this.takingStep&&(t.home&&t.brood.landings[i]<this.takingStep&&(t.brood.landings[i]=this.takingStep,t.note("The "+$e[i]+" owlet "+(this.takingStep===2?"flew down from the fork":"hopped across the gap")+" to my call")),this.summoned=-100,this.alighted=l,this.takingStep=0);return}if(this.answer(t,e)||(this.follow(t,r),this.journey))return;const d=Pe(this,t.bird)<10,u=t.carry&&(t.bird.perch===ce[r]||t.approaching===ce[r]&&d)||n.serving>0&&n.servingSite===r,f=n.serving>0&&n.servingSite===r&&(n.recipient===i||n.shared),p=(l+11.7*i)%26;if(!r){const m=n.serving>0&&n.servingSite===r?n.sharing?i:n.recipient:n.waitingAt(r),x=u&&m>=0?m===i?"feeding":"waiting":this.station==="near"&&l-this.alighted<4.6&&!this.alert?"near":a.age>=an&&p<17.5?"fork":a.age>=$n?"branch":a.age>=30&&p<16?"rim":"cup";if(x!==this.station&&this.since>(u?.03:this.station==="shelter"?2.6:.74)){const y=this.station==="fork"||x==="fork",M=y?this.station==="branch"?"fork":"branch":x,S=this.roost(t,M);if(Pe(this,S)>.042){const T=y||this.station==="shelter",_=this.station==="near"&&M==="branch";this.journey=ks(this,S,_?"bound":T?"fly":"hop",c),_&&(this.journey.time=-.36,this.journey.length=.337)}if(this.station=M,this.journey)return}}this.place(r?qn(ce[r]):this.roost(t,this.station));const v=2.58-.29*c,g=f&&!n.servingPrey;if(this.turn(g?Dt(this,Sn):u||this.station==="near"?Dt(this,t.bird):r?ce[r].angle+1.08:v,e,u?6:3.8),!r&&this.station==="branch"&&!this.alert&&a.age>=xu&&this.since>.25){this.exercised||(this.exercised=!0,this.nextPractice=l+i*4.8),l>=this.nextPractice&&(this.lastPractice=l,this.nextPractice=l+8.4+3.7*i+2.43*Math.sin(l*.41));const m=l-this.lastPractice,x=b(0,.46,m)*(1-b(1.55,2.17,m));if(this.beat=x*.91,this.spread=x*.91,this.crouch=.22*x*(1+Math.sin(Vt*this.phase)),a.age>=yu){const y=$((m-2.38)/.49);this.jump=Math.sin(Math.PI*y),this.y+=.097*this.jump,this.x+=c*.019*this.jump,this.peck=b(2.78,2.94,m)*(1-b(3.22,3.57,m)),this.crouch=b(2.06,2.34,m)*(1-b(2.36,2.56,m))+this.peck*.64,this.spread+=this.jump*.49}}if(g){const m=n.mealProgress;this.peck=b(.24,.49,m)*(1-b(.69,.94,m)),this.crouch=this.peck*.91}else if(f){const m=n.mealProgress-(n.sharing?n.recipient===i?-.026:.148:n.recipient!==i?.124:0);this.reaching=b(.26,.49,m)*(1-b(.71,.9,m)),this.peck=b(.56,.68,m)*(1-b(.75,.87,m))}if(t.vigil||t.air.time-t.aloneAt<3.4){const m=t.vigil?-1:t.air.time-t.aloneAt,x=i?.35:2.51;this.crouch+=.36*(1-b(x-.27,x+.42,m))}this.alert&&(this.crouch=.42),!u&&!this.alert&&a.age<30&&(this.crouch+=.15)}}const wu={follow:"Close follow",eyes:"Owl’s view",wide:"Wide follow"},Ir=["follow","eyes","wide"],Yh=(s,t,e,i)=>Yt(s+ne(0,Yt(t-s),e,i));class Ov{lens=new Hi(35,1,.022,1480);mode="follow";reduced=!1;focus=1.32;aperture=3.2;zoom=1;yaw=0;pitch=0;dragging=!1;hold=0;first=!0;pivot=P();offset=P();aim=P();yawTrail=.08;roll=0;airborne=!1;zero=P();observed="follow";tracking=!1;nestShot=!1;restLook=0;roosting=0;lookingHome=!1;surveying=!1;orbitingHome=!1;get manualView(){return this.surveying||this.orbitingHome}lastGaze=0;lastTilt=0;orbitX=0;orbitY=0;lastSound=-1;pairArc=0;pairRoom=0;pairLift=0;watchingBelow=!1;get firstPerson(){return this.mode==="eyes"}get isPortrait(){return!this.firstPerson&&this.mode==="follow"&&!this.tracking}resize(t,e){this.lens.aspect=t/e,this.lens.updateProjectionMatrix()}resetSession(){this.first=!0,this.airborne=!1,this.surveying=this.lookingHome=this.orbitingHome=!1,this.watchingBelow=!1,this.lastSound=-1,this.roosting=0,this.roll=0,this.resetDrag()}cycle(t){this.set(Ir[(Ir.indexOf(this.mode)+1)%Ir.length],t)}set(t,e){!this.first&&!e.bird.flying&&!e.listening&&this.isPortrait&&t!=="follow"&&this.startSurvey(e),this.mode=t,e.home&&t==="wide"&&!e.listening&&(this.surveying=!0),this.lookingHome=!1,this.resetDrag(),!e.bird.flying&&!e.listening&&!this.surveying&&(e.look=e.bird.perch?-.19:-.03)}watchNest(t){if(!t.home)return;t.listen(!1);const e=!this.lookingHome;this.surveying=!1,this.set("follow",t),this.lookingHome=e,this.surveying=!e}get watchingNest(){return this.lookingHome}resetDrag(){this.orbitingHome=!1,this.pitch=this.yaw=this.hold=this.orbitX=this.orbitY=0,this.zoom=1}startSurvey(t){this.surveying||((this.isPortrait||this.firstPerson)&&!this.first&&(t.intent=Yt(this.lastGaze),t.look=this.lastTilt),this.surveying=!0,this.lookingHome=!1)}survey(t,e,i){if(t.bird.flying||t.listening){this.pan(t,e,i);return}this.startSurvey(t),t.intent=Yt(t.intent+e),t.look=$(t.look-i,-1.26,.9),this.mode==="wide"&&(this.orbitY=$(this.orbitY-i,-1.3,.82))}pan(t,e,i){const n=t.bird;!n.flying&&this.firstPerson?(t.listening||this.startSurvey(t),t.intent=Yt(t.intent+e),t.look=$(t.look-i,-1.45,1.24)):n.flying?(this.yaw=Yt(this.yaw+e),this.pitch=$(this.pitch-i,-1.21,1.09)):(this.mode==="wide"&&!t.listening&&this.startSurvey(t),t.home&&!t.listening&&(this.orbitingHome=!0,this.lookingHome=!1),this.orbitX=Yt(this.orbitX+e),this.orbitY=$(this.orbitY-i,-1.3,.82),(this.mode==="wide"||t.listening)&&(t.intent=Yt(t.intent+e))),this.hold=3.4}magnify(t){this.zoom=$(this.zoom*Math.exp(t),.62,3.35)}attention(t,e){const i=t.bird,n=t.air.time;this.hold=Math.max(0,this.hold-e);const a=t.quarry,r=t.signal;let o=t.intent,l=t.look,c=0;const h=t.listening&&a,d=t.home;(!d||t.listening)&&(this.lookingHome=!1),i.flying&&(this.surveying=!1),d||(this.orbitingHome=!1);const u=d&&!this.lookingHome&&!t.carry&&!t.brood.attended&&!t.courtship?.found&&!t.watchingMeal&&!t.encounters.alert&&n-t.dawnTime>15&&(t.flights===0||i.restTime>=5.6);this.tracking=i.flying||t.listening||this.mode==="wide",this.nestShot=d&&!this.manualView&&(!u||t.teaching||t.canEncourage||!!t.vigil||n-t.aloneAt<16.7||!!t.encounters.active);const f=t.feeding||!this.surveying&&(t.watchingMeal||t.carry&&(d||t.brood.waitingAt(t.site)>=0)||this.lookingHome||this.nestShot);if(this.first&&(this.restLook=i.perch?.angle??i.heading),i.flying!==this.airborne&&(this.airborne=i.flying,this.resetDrag(),i.flying?this.yawTrail=i.heading:this.restLook=i.perch?.angle??i.heading),!this.dragging&&this.hold===0&&i.flying&&(this.yaw=Yh(this.yaw,0,4.6,e),this.pitch=ne(this.pitch,0,4.6,e)),i.flying){o=i.heading+$(this.yaw,-2.09,2.09)+i.bank*.29,l=i.gamma*.66+this.pitch-.065;const A=t.guide?.point;if(A&&!this.dragging&&!this.hold){const E=Et(i,A);E>.8&&(o=i.heading+$(Yt(Dt(i,A)-i.heading),-1.3,1.3),l=$(Math.atan2(A.y-i.y,E),-1.19,.66))}}else if(t.homecoming?.gathered&&d&&!this.surveying&&!t.listening){const A=t.homecoming,E=A.voice>=0?t.young[A.voice]:A.phase==="ready"?t.young[1]:null,D=b(1.55,2.83,A.time);o=E?Dt(i,E):it(2.56,.54,D),l=E?$(Math.atan2(E.y+.17-i.y,Et(i,E)),-.44,.62):it(-.16,.11,D)}else if(t.vigil&&d&&!this.surveying&&!t.listening){const A=t.vigil,E=A.elapsed-(A.last??0),D=A.last===null?2.24:1.74,N=b(D,D+.38,E)*(1-b(5.43,5.82,E)),z=b(9.16,9.47,E)*(1-b(12.42,12.78,E)),R=Dt(i,ln);o=R+Yt(.54-R)*N+.78*z+.035*Math.sin(1.59*A.elapsed),l=it(.16,-.072,N)-.11*z+.019*Math.sin(A.elapsed*2.04)}else if(t.courtship?.found&&d&&!t.listening&&!this.surveying){const A=t.courtship.wingmate;if(o=Dt(i,A),l=$(Math.atan2(A.y-i.y,Et(i,A)),-.75,.51),t.feeding){const E=.382*b(.24,.52,t.offering)*b(1,.787,t.offering);o=Dt({x:i.x-E,z:i.z-E*.042},A),l=.04}else if(t.courtship.chapter==="duet"&&t.courtship.close){const E=b(2.32,2.79,n-t.courtship.heard);o+=Yt(.32-o)*E,l=it(l,-.17,E)}}else if(r||t.encounters.alert&&d&&!t.listening&&!this.surveying){const A=r?.point??Ks(t.encounters.alert);o=Dt(i,A),l=$(Math.atan2(A.y-i.y,Et(A,i)),-1.19,.69)}else if(t.teaching&&!this.surveying&&!t.listening){const A=t.young.find(E=>E.calling>0)??t.young.find(E=>E.approachingParent&&E.enRoute)??t.young[1];o=Dt(i,A),l=$(Math.atan2(A.y-i.y+.1,Et(i,A)),-.46,.68)}else if((t.hunter||t.departing)&&!t.listening&&!this.surveying){const A=t.hunter??t.departing;o=Dt(i,A),l=Math.atan2(A.y+.18-i.y,Et(i,A))}else if(t.practice&&t.site===t.practice.site&&!this.surveying){const A=Rn(t.practice);o=Dt(i,A),l=Math.atan2(A.y-i.y,Et(A,i))}else if(!t.listening&&f){const A=t.brood.passingTo,E=t.feeding&&A>=0?t.young[A]:d?ni:qn(i.perch),D=t.offering,N=d?.38*b(.24,.52,D)*(1-b(.787,1,D)):0;o=Dt({x:i.x-N,z:i.z+N*.11},E),l=(d?-.149:.015)-.05*Math.sin(4.6*t.brood.serving)}else if(h&&!this.firstPerson){const A=a.sound;o=Dt(i,A),l=Math.atan2(a.y-i.y,Et(i,A)),this.lastSound!==a.id&&(this.orbitX=0,this.orbitY=0),o+=this.orbitX,l+=this.orbitY}else if(this.isPortrait&&!this.surveying){const A=(i.restTime+1)%23.7,E=A<6.1?1.12:A<9.76?.59:A<10.78?.33:A<12.14?.08:A<17.72?.89:1.22,D=u?1.437:this.restLook;if(o=D+E+.009*Math.sin(n*.65),l=(A>9.76&&A<12.14?-.44:-.06)+.008*Math.sin(n*.91),!t.carry&&!this.dragging&&this.hold===0){const N=i.restTime%(48.31-22*t.air.wet);c=b(16.1,16.57,N)*(1-b(18.94,19.46,N))*(1-t.call),o+=c*(D+1.94-o+.122*Math.sin(n*8.3)),l+=c*(-1.04+.13*Math.cos(n*9.4))}}let p;!t.listening&&(f||!this.surveying&&t.practice)?p=o-.133:this.isPortrait&&!this.surveying&&(p=u?1.435:this.restLook),t.vigil&&d&&!this.surveying&&!t.listening&&(p=-1.18);const v=t.meal&&!i.flying?fu(t.meal,n):null,g=v?.dip??0,m=t.courtship?.firstNight&&t.air.skipping&&i.perch&&!t.carry&&!t.listening&&!t.call&&!this.surveying?b(.08,.72,t.air.night):0;this.roosting=ne(this.roosting,m,m>this.roosting?3.9:7.2,e);const x=this.roosting*(i.flying||t.listening||t.carry||t.call||v||this.surveying?0:1);x>0&&(o+=x*Yt(i.heading+.48-o),l=it(l,-.45,x),c*=1-x);const y=t.offering,M=t.carry??t.meal?.kind??(t.feeding?t.brood.servingPrey:null),S=v?.contact??b(.067,.115,y)*b(.201,.142,y),T=t.brood.sharing?b(.432,.503,y)*b(.583,.533,y)+b(.641,.685,y)*b(.777,.721,y):b(.464,.516,y)*b(.661,.574,y),_=v&&t.meal?.fromCache?ps(t.brood.cache):void 0,w=M&&!_?{depth:qa[M],hold:v?.hold??1-b(.134,.186,y),pick:S,tug:v?.pull??0}:void 0;return v&&(p=o=_?Dt(i,_):i.heading,l=-.12-.953*g+.69*v.lift+.11*v.pull,c=0),this.lastSound=t.selected?.id??-1,{bearing:o,touch:_?{point:ae(_),weight:S}:void 0,walk:_&&t.meal?b(0,1.06,n-t.meal.start)*b(4.982,3.83,n-t.meal.start):void 0,bow:g+.106*x,settle:g*.36+.235*x,eyelids:g*.56+.34*(v?.gulp??0),resting:b(.06,.87,x),gulp:v?.gulp,gape:v?.gape??Math.max(S,T)*.46,prey:w,stance:p,pitch:l,call:t.call,display:t.voices.display("call",n),listening:t.listening||!!t.vigil,walkBearing:t.courtship&&t.feeding?.042:void 0,offering:t.offering,sharing:t.feeding&&t.brood.sharing,small:t.feeding&&t.brood.recipient>=0?1-b(23,43,t.brood.young[t.brood.passingTo].age):0,outlying:!d,preen:c,startle:t.startle}}framePair(t,e,i,n,a,r,o){let l=0;const c=i.x-n.x,h=i.z-n.z,d=c*c+h*h;if(d>.01)for(const M of Ua(t)){const S=M.x-t.x-n.x,T=M.z-t.z-n.z,_=$((S*c+T*h)/d),w=M.tip+.85-t.y-it(n.y,i.y,_);if(_===0||w<=0)continue;const A=Math.hypot(S-_*c,T-_*h)-M.radius,E=b(0,.43,_)*b(3.5,.64,A);l=Math.max(l,E*Math.min(4.2,w/Math.max(_,.33)))}this.pairLift=ne(this.pairLift,l,l>this.pairLift?6:2.4,r),i.y+=this.pairLift;const u=n.clone().sub(i),f=u.length();u.normalize();const p=P(-u.z,0,u.x).normalize(),v=p.clone().cross(u),g=Math.tan(a*Math.PI/360),m=(o?1.28:.95)+.14*b(.51,.37,this.lens.aspect),x=M=>{const S=(Math.abs(M.dot(p))+m)/(g*this.lens.aspect),T=(Math.abs(M.dot(v))+.88)/g;return Math.max(S,T)-M.dot(u)},y=$(Math.max(x(n.clone().negate()),x(e.clone().sub(n)),o?x(o.clone().sub(n)):0)-f,0,o?14:5);this.pairRoom=ne(this.pairRoom,y,y>this.pairRoom?9.5:1.7,r),i.addScaledVector(u,-this.pairRoom)}update(t,e,i){this.lastGaze=e.gazeBearing,this.lastTilt=e.tilt;const n=t.bird,a=this.lens,r=t.air.time;let o=this.first||this.observed!==this.mode;(o||!n.flying||!t.courtship?.wingmate.flying&&!t.homecoming?.airborne&&t.encounters.active?.kind!=="hawk")&&(this.pairArc=this.pairRoom=this.pairLift=0);const l=ae(n),c=e.landing;c?l.add(c.offset):e.takingOff&&l.copy(e.takingOff);const h=c?i*b(0,.16,c.time+.5*i):i,d=P(),u=P();let f=1,p=0,v=-1,g=0,m=35;const x=this.mode==="wide",y=$(1.34-a.aspect,0,1),M=this.reduced?0:1,S=t.encounters.active,T=S&&t.home&&(!t.listening||t.signal?.child===-1)&&!this.manualView&&!x&&S.escape<2&&(!this.reduced||this.lookingHome||t.listening),_=!!T&&(S.kind==="fox"||S.kind==="raccoon");this.watchingBelow!==_&&t.home&&!this.manualView&&!t.listening&&!this.reduced&&!x&&(o=!0),this.watchingBelow=_;const w=t.practice?.site===t.site?t.practice:null,A=t.hunter,E=!x&&!this.reduced&&!t.listening&&!this.manualView?t.departing:null,D=!!(A||w)&&!x&&!this.reduced&&!t.listening&&!this.manualView;if(a.near=this.firstPerson?.044:.022,this.firstPerson){a.position.copy(e.eye);const N=e.gazeBearing,z=e.tilt;a.rotation.set(z,-N,M*(-n.bank*.1-e.tilt*.005),"YXZ"),m=(t.listening?55:74)+y*11,v=t.selected?Et(n,t.selected):11,f=t.listening?.5:0}else{if(n.flying){this.yawTrail=Yh(this.yawTrail,n.heading,this.reduced?5.5:8.7,i);const R=this.yawTrail+this.yaw,F=He(R),O=(x?3.85:2.14)+Math.min(1.08,n.speed*.049)+y*1.11,G=t.guide?.to.kind==="hunt",I=$(n.gamma*(G?.83:.63)+this.pitch-.294-(G?.112:0),-1.26,1.05),k=O*Math.cos(I);d.set(-F.x*k,-O*Math.sin(I),-F.z*k);const B=x?.88:.46;u.set(F.x*B,.105+B*Math.sin(I)*.61,F.z*B),m=(x?62:49)+y*7+M*b(7,19,n.speed)*7,g=-n.bank*(this.reduced?.028:.178),f=G?.59:.34;const W=t.courtship,Y=t.homecoming;if(Y?.airborne){const nt=Y.time,H=b(35.6,48.5,nt),et=M*b(5.2,14.14,nt)*b(25.13,15.7,nt),rt=b(5.46,.56,nt),ct=R+.956*Math.PI*et-rt*1.235,ot=He(ct),dt=t.young.map(Jt=>ae(Jt).add(P(0,.21,0)).sub(l)),ut=dt[0].clone().add(dt[1]).multiplyScalar(.32),lt=ut.clone().add(P(F.x*.32,.023,F.z*.32)),Mt=b(0,.52,nt);lt.lerp(P(-.165,.084,-.07),1-Mt);const It=(x?9.6:6.2)+y*2.75+H*42+(2.9+y*4.7)*b(4.16,1.28,nt),Rt=1.02+2.44*Math.sin(Math.PI*et)-1.59*et-H*13.9,Ft=ut.clone().add(P(-ot.x*It,Rt-this.pitch*It,-ot.z*It)),kt=(x?48:38)+y*42+H*6,Ot=1-(1-$(nt/.92))**2;this.framePair(l,dt[0],Ft,lt,kt,i,dt[1]),p=1,d.set(2+.34*y,.73,.99+y*.67),u.set(-.165,.084,-.07),d.lerp(Ft,Ot),u.copy(lt),m=it(36.78+y*42.6,kt,Ot),g*=(1-.87*Ot)*(1-H),f=.46,v=d.distanceTo(u)}if(S?.kind==="hawk"&&!this.dragging&&!this.hold&&!t.listening&&!x&&(t.encounters.pursuing||Wi(S)<1.82)){const nt=t.encounters.pursuing?0:Wi(S),H=ae(Pi(S)).sub(l),et=H.length(),rt=b(20,9.4,et)*b(1.82,.82,nt),ct=b(1.32,.36,nt)*b(0,.55,n.airTime)*b(5,15,et),ot=R+$(Yt(Math.atan2(H.x,-H.z)-R),-1.42,1.42)*ct,dt=He(ot),ut=$(H.y/Math.max(.01,et),-.52,.52),lt=O+y*1.36;if(d.lerp(P(-dt.x*lt,lt*(.18-ut),-dt.z*lt),ct),u.lerp(P(dt.x*.58,ut*.58+.12,dt.z*.58),ct),m+=ct*(5+16*y),rt>0){const Mt=He(ot+M*rt*.87),It=H.clone().multiplyScalar(.41),Rt=4.94+y*2.73,Ft=It.clone().add(P(-Mt.x*Rt,.59+rt*.33,-Mt.z*Rt)),kt=45+y*40;this.framePair(l,H,Ft,It,kt,i),d.lerp(Ft,rt),u.lerp(It,rt),m=it(m,kt,rt),v=d.distanceTo(u),p=rt,g*=1-.88*rt}}if(W?.attack&&!x&&!G&&!this.dragging&&!this.hold){const nt=W.attack,H=b(.08,1.2,nt.t)*(1-b(3.93,5.61,nt.t))*(1-b(0,1.47,nt.retreat));d.lerp(P(-F.x*3.27,.44,-F.z*3.27),H),u.y+=H*.51,m+=H*6.4}if(W?.wingmate.flying&&!t.listening&&!x&&!G){const nt=W.wingmate,H=ae(nt).sub(l),et=H.length(),rt=b(14,8.5,et)*b(.22,1.34,n.airTime)*(1-b(.27,.86,Math.abs(this.yaw)))*(1-b(.62,1.25,Math.abs(n.gamma))),ct=r-W.joined,dt=W.assisted&&!this.dragging&&!this.hold&&!this.reduced?b(.8,9.47,ct)*(1-b(12.49,19.38,ct)):0,ut=t.approaching===At?.46:1.27,lt=this.pairArc+=$(dt-this.pairArc,-ut*i,1.27*i),Mt=lt*Math.PI*.96,It=He(R+Mt),Rt=H.clone().multiplyScalar(.47),Ft=.77*b(.51,.37,a.aspect),kt=5.26+.96*b(2.2,5,et)+1.96*y+Ft,Ot=.78+1.85*Math.sin(Mt)-1.29*lt-this.pitch*kt,Jt=Rt.clone().add(P(-It.x*kt,Ot,-It.z*kt)),$t=Rt.clone().add(P(F.x*.24,.047,F.z*.24)),he=32+y*44+b(3.52,7,et)*16;p=rt,this.framePair(l,H,Jt,$t,he,i),d.lerp(Jt,rt),u.lerp($t,rt),m=it(m,he,rt),g*=1-.81*rt,v=it(O,d.distanceTo(u),rt),f=1.25}}else if(T&&S?.kind==="hawk"){const R=ae(Pi(S,S.time+.165)).sub(l),F=b(6,25,R.length());d.set(it(5.14+y*2.48,.45,F),it(-.41,.47,F),it(1.47,.37,F)),u.copy(R).multiplyScalar(it(.52+y*.26,1,F)),v=d.distanceTo(u),u.sub(d).setLength(2.67).add(d),m=it(58,12.4,F)+y*(30-19*F),f=.95}else if(T&&S&&S.kind==="rival"){const R=Ks(S);u.copy(ae(R)).sub(l),d.set(.36,.52,.23),v=d.distanceTo(u),f=.65,m=12+y*6}else if(T&&S){const R=S.kind==="fox"?t.young[S.child]:Qr(S),F=S.kind==="crows",O=S.kind==="fox",G=O?R.y-Be(R.x,R.z):0,I=b(.19,1.49,G),k=(F?.34:O?.07+I*1.16-.66*b(4.45,5.97,G):1.207)+this.orbitX,B=F?7.85:O?it(4.54,2.08,I):1.973;u.copy(ae(R)).sub(l),F&&(u.y+=1.55,u.z-=.4),O?(u.lerp(ae(Ks(S)).sub(l),.48*(1-I)*(1-b(0,.92,S.escape))),u.y+=.29):F||(u.z+=.136,u.y+=.056),d.copy(u).add(P(Math.sin(k)*B,(F?-1.14:O?1.03-.59*I:.747)-this.orbitY*B,Math.cos(k)*B)),m=(F?43:O?39-9*I:29)+y*(O?46:26),v=d.distanceTo(u),f=F?.71:1.41}else if(E){const R=(E.i?-1:1)*Math.atan2(92,182),F=Math.cos(n.perch.angle-R),O=R-Math.sign(F)*.68+this.orbitX,G=.42+1.28*b(.56,.08,Math.abs(F));d.set(-Math.sin(O)*1.97,G-this.orbitY*1.8,Math.cos(O)*1.97),u.copy(ae(E)).sub(l),u.y+=.23,v=u.distanceTo(d),u.sub(d).setLength(2.65).add(d),m=43-29*b(3,32,v)+y*17,f=.6}else if(A?.hunting&&D){const R=qn(n.perch),F=A.hunting.stage==="watch"?A.hunting.target:A,O=A.hunting.heading+this.orbitX,G=Et(R,F),I=He(O),k=b(0,.92,A.hunting.age),B=A.hunting.stage==="watch"?k:b(0,1.2,G);u.copy(ae(A)).sub(l),u.y+=.21,d.copy(u).add(P(-I.z*2.4-I.x*1.58,1.16-this.orbitY*2.7,I.x*2.4-I.z*1.58)),m=29+B*9+y*25,v=d.distanceTo(u),f=1.32}else if(w&&D){const R=t.young[w.child],F=Rn(w),O=(n.perch?.angle??0)+this.orbitX+.33,G=b(0,1.3,w.time)*(1-b(4.6,5.73,w.time));u.copy(ae(R)).lerp(ae(F),.174*(1-b(1.5,2.38,w.time))).sub(l),u.y+=.19;const I=b(1.42,2.46,w.time)*(1-b(3.68,4.87,w.time)),k=3.53-I*1.61;d.set(Math.cos(O)*k,1.3+I*.31-this.orbitY*k,Math.sin(O)*k),d.addScaledVector(u,.84*G),v=d.distanceTo(u),m=44-12*I+y*23,f=1.07}else if(t.listening||x){const R=t.signal,F=R?{sound:R.point,y:R.point.y}:t.listening?t.selected:null,O=F?Dt(n,F.sound)+this.orbitX:t.intent,G=He(O),I=F?1.44:x?2.75:1.67,k=F?.41:.54,B=F?Math.atan2(F.y-n.y-k,Et(n,F.sound)+I):-.27,W=$(B+this.orbitY,-1.35,.85),Y=F?.34*(1-y*.72):0;if(d.set(-G.x*I-G.z*Y,k-Math.sin(W)*I,-G.z*I+G.x*Y),F){const nt=Et(n,F.sound);u.set(G.x*nt,F.y-n.y+.14+Math.tan(this.orbitY)*nt,G.z*nt),v=d.distanceTo(u),u.sub(d).setLength(2.35).add(d)}else u.set(G.x*.97,.1+Math.tan(W),G.z*.97);m=R?22:F?30:x?59:43,f=F?1.28:.85}else if(t.home&&!this.manualView&&!this.lookingHome&&!t.carry&&(t.vigil||r-t.aloneAt<10.5)){const R=r-t.aloneAt,F=t.vigil?0:M*b(.52,4.17,R)*(1-b(7.23,10.5,R)),O=this.orbitX-.193+.34*F,G=2.1-.98*F,I=.24+.092*F-this.orbitY*G;u.set(it(-.34,-.818,F),it(.123,-.034,F),it(-.11,.071,F)),d.copy(u).add(P(Math.sin(O)*G,I,Math.cos(O)*G)),m=it(26+y*35,25+y*22,F),v=d.distanceTo(u),f=2.89+1.2*F}else if(t.home&&t.courtship?.found&&!this.manualView){const R=this.orbitX-.193+.372*M*b(-.24,1.65,r-t.courtship.heard)*(1-b(3.62,6.9,r-t.courtship.heard)),F=(this.lookingHome?1.71:2.1)-(t.feeding?.29*Math.sin(Math.PI*t.offering):0);u.set(-.34,.123,-.11),d.copy(u).add(P(Math.sin(R)*F,.24-this.orbitY*F,Math.cos(R)*F)),m=26+y*35,v=d.distanceTo(u),f=2.89}else if(t.homecoming&&t.homecoming.phase!=="dawn"&&t.home&&!this.manualView&&!t.listening){const R=t.homecoming,F=R.phase==="ready"?1:R.phase==="listening"?b(11.83,15.2,R.time):0,O=R.phase==="listening"?M*b(1.66,6.48,R.time)*(1-F):0,G=this.reduced?1:F;d.set(1.12+.88*G-1.5*O+y*.34,.49+.24*G+.175*O,1.51-.52*G+.88*O+y*.67),u.set(-.294+.129*(G+O),.084,-.07),m=29+7.78*(G+O)+y*(35+7.6*(G+O)),v=d.distanceTo(u),f=2.28-1.32*(G+O)}else if(t.teaching&&!this.manualView&&!t.listening){const R=b(59,61,Math.max(...t.brood.young.map(F=>F.age)));d.set(1.11+.58*y,.75+.11*R,1.82+.49*y),u.set(-.48-.16*R,.057+.47*R,-.038-.45*R),m=33+11*R+y*(33+6*R),v=d.distanceTo(u),f=1.46}else if(t.home&&t.brood.attended&&!this.manualView){const R=t.feeding||!!t.carry,F=!R&&(this.lookingHome||t.watchingMeal),O=1-b(1,17,t.brood.young[0].age),G=F?1:0,I=this.orbitX+(R?.09:F?.29:.21),k=R?1.74:F?1.21-.59*O:2.1,B=(F?.32+.036*O:.44)-this.orbitY*k;u.set(F?-.816:-.47,F?-.018-.056*O:.083,F?.119:.037),d.copy(u).add(P(Math.sin(I)*k,B,Math.cos(I)*k)),m=F?22+y*19:27+y*37,f=2.4+G*2.35,v=d.distanceTo(u)}else if(t.site>0&&t.brood.sites.some((R,F)=>R===t.site&&t.young[F].visible&&t.young[F].leaving===null)&&n.perch&&!this.surveying){const R=n.perch,F=R.angle-this.orbitX,O=ae(qn(R)).sub(l);u.copy(O).multiplyScalar(.53),u.y=.02,d.copy(u).add(P(-Math.sin(F)*1.58,.257-this.orbitY*1.6,Math.cos(F)*1.58)),m=32+y*35,v=d.distanceTo(u),f=2.45}else{const R=t.home&&!this.nestShot,F=this.nestShot,O=t.brood.young,G=Math.max(...O.map((Mt,It)=>t.brood.sites[It]||Mt.age>=ue?0:Mt.age)),I=F&&!t.feeding&&!t.carry?b(54,61,G):0,k=F&&(t.feeding||!!t.carry),B=F&&!k&&t.brood.atNest&&(this.lookingHome||t.watchingMeal),W=b(28,33.2,G),Y=B?1-I:0,nt=W*Y*b(.84,1.51,a.aspect),H=W*Y*b(.86,.48,a.aspect),et=F?(k?-.318:.08)-.13*Y-.19*nt-.27*H:R?.245:this.restLook-1.17,rt=F?1.71+I*.475+.23*nt+.49*H:R?1.317:1.49,ct=et+this.orbitX+M*.018*Math.sin(r*.286),ot=(F?.27-I*.095+Y*.043:R?-.012:.11)-this.orbitY,dt=F?it(k?-.473-.056*y:-.378-I*.153,-.816-y*.013,Y)+.241*nt-.035*H:R?(this.manualView?.018:.284)*(1-y*1.23):.081*(1-y);d.set(Math.sin(ct)*rt*Math.cos(ot),Math.sin(ot)*rt,Math.cos(ct)*rt*Math.cos(ot)),u.set(dt*Math.cos(this.orbitX),F?it(.016+I*.43,-.044+.209*W,Y):.026+Math.min(.12,(this.zoom-1)*.078),-dt*Math.sin(this.orbitX)),t.home||(d.applyAxisAngle(P(0,1,0),-2*this.restLook+Math.PI),u.applyAxisAngle(P(0,1,0),-this.restLook)),R&&(u.x/=Math.max(1,this.zoom),u.z/=Math.max(1,this.zoom));const ut=n.mode==="earth";ut&&(d.y+=.325,u.y-=.022,u.x-=.056*y,d.multiplyScalar(1+.155*y));const lt=F||ut?0:b(1.07,2.93,this.zoom);if(lt){const Mt=e.eye.clone().sub(l);u.x=it(u.x,Mt.x,.75*lt),u.z=it(u.z,Mt.z,.75*lt),u.y=it(u.y,Mt.y-.012,.72*lt)}f=F?2.38-I*1.4:3.19+9.33*lt,m=(F?35+10*I:34.7)+y*(F?32:9),B?(m=it(m,17.9+10.8*W+y*(21+8*W),Y)+6.4*nt+4*H,f=2.29-I*1.32):k&&(m=30+40*y),v=F?d.distanceTo(u):d.distanceTo(e.eye.clone().sub(l))}const N=o?1:1-Math.exp(-h*(n.flying?12.7:E?9:t.listening?6.3:this.dragging?18:4.31));if(!o&&D){const R=this.offset.sub(this.aim),F=d.sub(u),O=Math.atan2(R.x,R.z),G=Yt(Math.atan2(F.x,F.z)-O),I=O+$(G*N,-i*3.9,i*3.9),k=ne(Math.hypot(R.x,R.z),Math.hypot(F.x,F.z),9,i);this.aim.lerp(u,1-Math.exp(-i*22)),this.offset.set(k*Math.sin(I),ne(R.y,F.y,10,i),k*Math.cos(I)).add(this.aim)}else if(!o&&(!n.flying||this.offset.dot(d)<0)&&this.offset.lengthSq()>.01){const R=Math.hypot(d.x,d.z),F=Math.atan2(this.offset.x,this.offset.z),O=Math.atan2(d.x,d.z),G=n.flying?24:this.dragging?7.5:this.reduced||t.teaching?2.5:4.3,I=F+$(Yt(O-F)*N,-G*h,G*h),k=ne(Math.hypot(this.offset.x,this.offset.z),R,8,h);this.offset.set(k*Math.sin(I),ne(this.offset.y,d.y,8,h),k*Math.cos(I))}else this.offset.lerp(d,N);!D&&this.offset.lengthSq()<.397&&this.offset.setLength(.63),(o||!D)&&this.aim.lerp(u,N),this.roll=o?g:ne(this.roll,g,9,i),this.pivot.copy(l).add(this.aim),a.position.copy(l).add(this.offset);const z=this.clip(D?this.pivot:l,a.position,!n.flying,p);if(!n.flying&&z<1&&(m+=Math.min(23,(1-z)*m*.85),v>0&&!t.listening&&(v=a.position.distanceTo(D?this.pivot:e.eye))),S?.kind==="hawk"&&!x&&!this.dragging&&!this.hold&&(n.flying?(t.encounters.pursuing||Wi(S)<1.82)&&n.airTime>.33:T)){const R=this.pivot.clone().sub(a.position),F=(n.flying?l.clone():ae(Pi(S))).sub(a.position),O=R.clone().normalize(),G=P(-O.z,0,O.x).normalize(),I=G.clone().cross(O),k=Math.tan(Math.min(m/this.zoom,a.fov)*Math.PI/360),B=Math.min(1.8,a.aspect),W=Math.max(.01,F.dot(O)),Y=Math.max(Math.abs(F.dot(G))/B,Math.abs(F.dot(I)))/(k*W),nt=n.flying?.56:.72;if(Y>nt){const H=F.setLength(R.length());this.pivot.copy(a.position).add(R.lerp(H,1-nt/Y))}}a.up.set(0,1,0),a.lookAt(this.pivot),a.rotateZ(this.roll),v<0&&(v=Math.max(.14,a.position.distanceTo(l)))}a.fov=o?m/this.zoom:ne(a.fov,m/this.zoom,11.4,h),a.fov=$(a.fov,11,94),this.focus=o?v:ne(this.focus,v,9,i),this.aperture=o?f:ne(this.aperture,f,7.6,i),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.first=!1,this.observed=this.mode}clip(t,e,i,n){const a=this.zero.copy(e).sub(t),r=a.x**2+a.z**2;let o=1;if(r>.001)for(const l of Ua(t)){const c=l.x-t.x,h=l.z-t.z,d=$((c*a.x+h*a.z)/r);if(t.y+a.y*d>l.tip+.13)continue;const f=l.radius+.14,p=(a.x*d-c)**2+(a.z*d-h)**2;if(i){const g=Math.hypot(c,h),m=(g-f)/Math.sqrt(r);if(m<=0||m>=1)continue;const x=b(f,Math.min(f+.74,g),Math.sqrt(p));o=Math.min(o,it(m,1,x));continue}if(p>f*f)continue;const v=d-Math.sqrt((f*f-p)/r);v>.15&&(o=Math.min(o,v))}return o=it(o,1,n),e.copy(t).addScaledVector(a,o),e.y=Math.max(e.y,Be(e.x,e.z)+.28),o}}const Gv=`
uniform sampler2D clouds;
uniform vec3 sunDir, moonDir, hazeColor;
uniform float night, dusk, sun, overcast, moon, seconds;
const float pi=3.14159265359;
float hash21(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
vec3 firmament(vec3 rd){
 vec2 d=vec2(atan(rd.x,-rd.z)/6.2831853,acos(clamp(rd.y,0.,1.))/1.5707963);
 float lng=d.x-atan(sunDir.x,-sunDir.z)/6.2831853;
 d.x=lng+.599+seconds*.000012;
 // Finite differences across the longitude seam must use the short arc.
 vec2 dx=dFdx(d),dy=dFdy(d);
 dx.x-=floor(dx.x+.5);
 dy.x-=floor(dy.x+.5);
 vec3 t=textureGrad(clouds,d,dx,dy).rgb;
 vec3 sky=(exp2(t*(255./35.))-1.)*.25;
 float value=dot(sky,vec3(.27,.58,.15));
 float glow=clamp(dot(rd,sunDir),0.,1.);
 float altitude=max(0.,rd.y);
 float ridge=pow(1.-altitude,4.);
 float auburn=dusk*(.15+.85*pow(glow,5.));
 vec3 day=mix(sky,vec3(value)*vec3(.65,.86,1.1),.38);
 vec3 blue=vec3(.074,.153,.265)*pow(1.-altitude,2.)+vec3(.014,.028,.076);
 day=day*mix(1.23,.33,dusk)+blue*.67;
 day=mix(day,vec3(1.7,.43,.115)*sky*vec3(.80,1.,1.48),auburn*.82);
 day+=vec3(1.6,.45,.09)*auburn*ridge*(.2+pow(glow,19.));
 day=mix(day,mix(vec3(.027,.082,.154),vec3(.54,.21,.089),pow(glow,7.)*ridge)*(.45+value*.31),dusk*(1.-sun)*.87);
 vec3 nocturne=vec3(.004,.012,.027)+vec3(.036,.062,.093)*(ridge+value*.15);
 float md=length(rd-moonDir);
 nocturne+=vec3(.12,.19,.27)*(.19*exp(-md*4.)+.8*exp(-md*26.))*moon;
 nocturne+=vec3(1.75,2.,2.28)*(1.-smoothstep(.0088,.0096,md))*moon;
 vec2 st=rd.xz/(.01+max(.012,rd.y)+.8)*750.;
 float star=smoothstep(.995,1.,hash21(floor(st)))*(1.-smoothstep(.018,.27,length(fract(st)-.5)));
 nocturne+=star*vec3(1.,.96,.86)*smoothstep(.035,.35,altitude)*.9;
 vec3 color=mix(day,nocturne,night);
 float delta=length(rd-sunDir);
 vec3 disk=vec3(4.3,2.42,1.07)*(1.-smoothstep(.008,.0095,delta))*4.;
 vec3 rays=vec3(1.6,.67,.19)*(.5*exp(-delta*8.)+1.05*exp(-delta*23.)+3.2*exp(-delta*90.));
 color+=(disk+rays)*sun;
 float haze=1.-smoothstep(-.035,.053,rd.y);
 color=mix(color,hazeColor*1.23,haze*.69);
 float dim=.64*sun+.2*(1.-sun)+.09;
 vec3 grey=vec3(.49,.59,.68)*dim*(.31+value*.5)*(1.-night*.82);
 return mix(color,grey,overcast*.9);
}
`,Hv=`
varying vec3 vDir;
void main() {
 vDir=position;
 vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=p.xyww;
}
`,Vv=Gv+`
varying vec3 vDir;
void main(){gl_FragColor=vec4(firmament(normalize(vDir)),1.);}
`;class Wv{sun=new ea;ambient=new ao;bounce=new ea;key=new K;target=new K;mood={ripple:{value:new K(0,0,-30)},disturbance:{value:Array.from({length:8},()=>new Te(0,-40,0,0))},clouds:{value:null},hazeColor:{value:new Xt},sunDir:{value:new K},moonDir:{value:new K},sun:{value:1},dusk:{value:1},night:{value:0},overcast:{value:0},moon:{value:0},seconds:{value:0},keyLight:{value:new Xt},ambientLight:{value:new Xt},haze:{value:.004},drift:{value:new re},wind:{value:new re},wet:{value:0}};fog=new Bc("#9d9e99",.005);constructor(t,e){this.mood.clouds.value=e.maps.sky;const i=new Oe(new Ln(1300,48,24),new ui({uniforms:this.mood,vertexShader:Hv,fragmentShader:Vv,depthWrite:!1,side:1}));i.frustumCulled=!1,i.renderOrder=800;for(const r of[i,this.sun,this.ambient,this.bounce])r.layers.enable(1);const n=this.sun;n.castShadow=!0;const a=n.shadow;a.mapSize.set(2048,2048),a.camera.near=.1,a.camera.far=146,a.radius=2.3,a.bias=-18e-5,a.normalBias=.013,t.fog=this.fog,t.add(i,n,n.target,this.ambient,this.bounce)}update(t,e,i){const n=this.mood,a=t.sunBearing,r=t.solar,o=n.sunDir.value.set(Math.sin(a)*Math.cos(r),Math.sin(r),-Math.cos(a)*Math.cos(r)),l=n.moonDir.value.set(-.224,.243+t.night*.187,-.94).normalize(),c=t.rain+.42*t.fog,h=t.sunlight,d=t.night,u=t.dusk;n.dusk.value=u,n.moon.value=t.moonlight,n.night.value=d,n.sun.value=h,n.overcast.value=$(c),n.seconds.value=t.time,n.wind.value.set(t.wind.x,t.wind.z),n.drift.value.set(t.drift.x,t.drift.z),n.wet.value=t.groundWet;const f=n.hazeColor.value.setRGB(.497,.637,.731);f.lerp(Bn.setRGB(it(.054,.269,h),it(.061,.231,h),it(.096,.211,h)),u),f.lerp(Bn.setRGB(.25,.334,.413),$(c)),f.lerp(Bn.setRGB(.035,.065,.099),d),this.fog.color.copy(f),this.fog.density=n.haze.value=.0039+t.fog*.018+t.rain*.003+d*.0011,this.key.copy(o).lerp(l,b(.16,.68,d)).normalize(),this.key.y=Math.max(.15,this.key.y),this.key.normalize();const p=this.sun.shadow,v=i?6.8:24;Object.assign(p.camera,{left:-v,right:v,bottom:-v,top:v}),p.camera.updateProjectionMatrix(),p.normalBias=i?.0022:.012,this.sun.position.copy(e).addScaledVector(this.key,65),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.color.setRGB(1,.904,.79).lerp(Bn.setRGB(1,.555,.271),u),this.sun.color.lerp(Bn.setRGB(.476,.684,1),d),this.sun.intensity=(h*it(3.48,5.15,u)+d*.57*t.moonlight)*(1-c*.78),this.ambient.color.setRGB(.645,.792,1).lerp(Bn.setRGB(.34,.565,.85),d),this.ambient.groundColor.setRGB(.373,.291,.204).lerp(Bn.setRGB(.077,.11,.161),d),this.ambient.intensity=it(it(1.18,1.85,h),.49,d)*(1-c*.18),this.bounce.position.set(-3,1.7,4),this.bounce.intensity=(.53+.32*h)*(1-d*.82),this.bounce.color.setRGB(.83,.84,1).lerp(Bn.setRGB(1,.82,.68),u*h),n.keyLight.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI),n.ambientLight.value.copy(this.ambient.color).multiplyScalar(this.ambient.intensity/Math.PI)}}const Bn=new Xt,Tu=`
uniform vec3 hazeColor,sunDir;
uniform float haze,sun;
vec3 atmosphere(vec3 c,vec3 position,float mult){
 vec3 v=position-cameraPosition;
 float depth=length(v)*haze*mult;
 float sunlit=pow(max(dot(normalize(v),sunDir),.0),9.)*sun;
 vec3 fogColor=hazeColor*vec3(.79,.88,1.)+sunlit*vec3(.168,.07,.018);
 float amount=1.-exp(-depth*depth-.20*depth);
 return mix(c,fogColor,clamp(amount,0.,1.));
}
`;function Eu(s){return s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float")?1016:1009}const Xv=`
varying vec2 vUv;
uniform sampler2D frame,depthTex;
uniform vec2 resolution;
uniform float focus,aperture,nearPlane,farPlane,exposure,night,adapt,grain;
float rangeAt(vec2 uv){
 float z=texture2D(depthTex,uv).r;
 return nearPlane*farPlane/(farPlane-z*(farPlane-nearPlane));
}
float rand(vec2 q){return fract(52.982*(fract(dot(q,vec2(.06711056,.00583715)))));}
// The floating-point target can carry negative samples at sub-pixel
// edges. Keep them out of the aperture integral, where one bad sample
// would otherwise darken a whole disc around an out-of-focus feather.
vec3 radiance(vec2 uv){
 return max(vec3(0.),texture2D(frame,uv).rgb);
}
vec3 lens(vec2 uv,float dist){
 vec3 tex=radiance(uv);
 float coc=clamp(abs(1.-focus/dist)*aperture*resolution.y/830.,0.,10.);
 if(coc<.54)return tex;
 vec3 sum=tex;
 float tot=1.;
 vec2 ring=vec2(.56,.82);
 for(int i=0;i<16;i++) {
  float f=float(i);
  ring=mat2(-.7373688,-.67549,.67549,-.7373688)*ring;
  vec2 tap=uv+ring*sqrt((f+.5)/16.)*coc/resolution;
  float r=rangeAt(tap);
  float w=1.-smoothstep(.0,.32,1.-r/min(dist,focus*1.7));
  vec3 c=radiance(tap);
  w*=1.+min(1.2,max(c.r,c.g)*.18);
  sum+=c*w;tot+=w;
 }
 return sum/tot;
}
vec3 shoulder(vec3 x){
 vec3 a=x*(x+.029)-.0002;
 vec3 b=x*(.941*x+.36)+.048;
 return clamp(a/b,.0,1.);
}
void main(){
 float z=rangeAt(vUv);
 vec3 c=lens(vUv,z);
 vec2 lensPos=(vUv-.5)*vec2(1.,.8);
 float edge=smoothstep(.21,.71,length(lensPos));
 c=max(vec3(.0),c*exposure*(1.-edge*.37));
 vec3 graded=c*vec3(1.055,1.003,.965);
 float Y=dot(c,vec3(.213,.705,.082));
 graded=mix(graded,vec3(Y)*vec3(.899,.984,1.045),night*.45+adapt*.4);
 graded+=vec3(.0005,.0017,.0032)*(1.-smoothstep(.0,.21,Y));
 c=shoulder(graded);
 c=mix(c,vec3(dot(c,vec3(.23,.71,.06))),.061);
 c=pow(c,vec3(1./2.22));
 c+=(rand(gl_FragCoord.xy+grain)-.5)*(.011+.015*night);
 gl_FragColor=vec4(c,1.);
}
`;class qv{constructor(t){this.gl=t;const e=t.extensions.has("EXT_color_buffer_float")?Math.min(2,t.capabilities.maxSamples):0;this.rt=new Ci(8,8,{type:Eu(t),depthTexture:new gs(8,8,1014),samples:e}),this.material=new ui({uniforms:{frame:{value:this.rt.texture},depthTex:{value:this.rt.depthTexture},resolution:{value:new re(8,8)},focus:{value:1},aperture:{value:0},night:{value:0},adapt:{value:0},nearPlane:{value:0},farPlane:{value:0},grain:{value:0},exposure:{value:1}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Xv,depthTest:!1,depthWrite:!1}),this.scene.add(new Oe(new Pn(2,2),this.material))}gl;rt;scene=new Ha;screen=new aa(-1,1,1,-1,0,1);material;prepare(t,e){const i=this.gl.getRenderTarget();this.gl.setRenderTarget(this.rt),this.gl.compile(t,e),this.gl.setRenderTarget(i)}resize(t,e){this.rt.setSize(t,e),this.material.uniforms.resolution.value.set(t,e),this.gl.setSize(t,e,!1)}draw(t,e,i,n,a,r=0){const o=this.material.uniforms;o.focus.value=n,o.aperture.value=a,o.nearPlane.value=e.near,o.farPlane.value=e.far,o.night.value=i.night,o.adapt.value=r,o.exposure.value=1.07+.64*i.night+.28*i.rain+r*(.24+i.night*1.96),o.grain.value=$(Math.floor(i.time*17)%127,0,127),this.gl.setRenderTarget(this.rt),this.gl.render(t,e),this.gl.setRenderTarget(null),this.gl.render(this.scene,this.screen)}dispose(){this.material.dispose(),this.rt.dispose()}}const Mi=1024,Us=512;class Yv{shade=new Uint8Array(Mi*Mi*4);constructor(){const t=Us/Mi;for(let e=0;e<Mi;e++){const i=(e+.5)*t-Us/2;for(let n=Mi/2-110;n<Mi/2+269;n++){const a=(n+.5)*t-Us/2,r=$(-Xi(a,i)*.16+.012,0,2);this.shade[(e*Mi+n)*4+3]=Math.round(r*127.5)}}for(const e of ia)this.paint(e.x,e.z,e.height*.18,e.height,1);for(const e of ce)e.kind!=="post"&&this.paint(e.x-1.35,e.z,1.1,3,.64)}paint(t,e,i,n,a){const r=(t/Us+.5)*Mi,o=(e/Us+.5)*Mi,l=Math.max(1.4,i*1.44*Mi/Us);for(let c=Math.max(0,Math.floor(o-l));c<Math.min(Mi,o+l);c++)for(let h=Math.max(0,Math.floor(r-l));h<Math.min(Mi,r+l);h++){const d=((c-o)**2+(h-r)**2)/(l*l);if(d>1)continue;const u=4*(c*Mi+h),f=(1-d)*a*255;n>=3.5&&(this.shade[u]=Math.max(this.shade[u],f),this.shade[u+2]=Math.max(this.shade[u+2],Math.min(255,n*10*(1-d*.78)))),this.shade[u+1]=Math.max(this.shade[u+1],f*(n>3.5?.71:1))}}texture(){const t=new Qs(this.shade,Mi,Mi);return t.magFilter=1006,t.minFilter=1008,t.generateMipmaps=!0,t.needsUpdate=!0,t}}const $v=`
uniform sampler2D canopy;
vec2 forestLight(vec2 xz){
 vec2 uv=xz/512.+.5;
 vec2 stepDir=sunDir.xz/512.;
 vec2 here=texture2D(canopy,uv).rg;
 float ao=max(here.r,here.g);
 float depth=here.r*.76;
 for(int i=0;i<5;i++){
  float reach=2.7+float(i)*4.5;
  vec3 o=texture2D(canopy,uv+stepDir*reach).rgb;
  depth=max(depth,o.r*smoothstep(.0,.22,o.b-reach*max(sunDir.y,.04)*.039));
 }
 return vec2(1.-ao*.65,1.-max(depth,here.g)*.88);
}
`;function Kv(s,t,e){const i=new Ha,n=new aa(-1.14,1.14,1.84,-.08,.1,8),a=new ea(16772554,1.42);a.position.set(2,4,3),i.add(new ao(14938111,10454098,2.65),a,new Oe(t,e)),n.position.set(-.15,0,3);const r=new Ci(384,320,{samples:4,generateMipmaps:!0,minFilter:1008}),o=s.getRenderTarget();return s.setClearColor(0,0),s.setRenderTarget(r),s.render(i,n),s.setRenderTarget(o),r}class Zv{rows=[];x=-1024;z=-1024;shade=new Yv;constructor(t,e,i,n){const a=be(7058),r={willow:[],stone:[],fern:[],weed:[]},o=(l,c,h,d)=>{const u=Ui(c,h);if(u<(l==="stone"?-.18:.025)||ce.some(g=>Et(g,{x:c,z:h})<2.32))return;const f=l==="stone",p=f?u-d*.33:u-.054,v=d*(f?.49+a()*.74:.78+a()*.5);r[l].push({x:c,z:h,matrix:ka({x:c,y:p,z:h},a()*Vt,d,v,d*(.77+a()*.55))}),(f||l==="willow")&&this.shade.paint(c,h,d*(f?.99:.78),d*(f?.69:1.61),.89)};for(let l=0;l<17400;l++){const c=a()*431-213,h=a()*431-213,d=Xi(c,h);if(d<-.25)continue;const u=b(9,1,d),f=Zn(c,h),p=Ne(c*.079+26,h*.079);if((p>.07||u>.6)&&a()<.072+f*.21+u*.69){const v=.45+a()**2*1.33;for(let g=0;g<2+a()*3;g++)o("willow",c+a()*4-2,h+a()*4-2,v*(.59+.51*a()))}else if(a()<.23+f*.4+u*.24){const v=a()>.29+f*.57?"weed":"fern";for(let g=0;g<3;g++)o(v,c+a()*2,h+a()*2,.67+a()*.97)}if(a()<u*.57+b(.48,.84,p)*.28){const v=.36+a()**3*1.46;for(let g=0;g<4;g++)o("stone",c+a()*2.4,h+a()*2.4,v*(.14+a()**2))}}for(let l=0;l<77;l++){const c=a()*Vt,h=2+a()*20;o(l%4===2?"fern":"weed",Math.sin(c)*h,Math.cos(c)*h,.64+a()*.8)}for(const l of["willow","fern","weed","stone"]){const c=r[l],h=l==="stone"?ki(e.maps.stone,e.maps["stone-n"],.74,11316895):new Wn({side:2,map:e.maps[l],color:l==="willow"?11712913:10855552,alphaTest:.34});l!=="stone"&&(h.onBeforeCompile=v=>{v.uniforms.disturbance=n.disturbance,v.uniforms.seconds=n.seconds,v.uniforms.wind=n.wind,v.vertexShader=`uniform vec4 disturbance[8];uniform vec2 wind;uniform float seconds;
`+v.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       #ifdef USE_INSTANCING
       vec3 d=instanceMatrix[3].xyz-cameraPosition;
       vec3 feet=disturbance[0].xyz-cameraPosition;
       float reach=clamp(dot(d,feet)/max(.001,dot(feet,feet)),0.,1.);
       float mask=(1.-smoothstep(.28,.87,length(d-feet*reach)))*(1.-smoothstep(2.,3.32,length(feet)));
       transformed.y*=1.-.91*mask;
       transformed.xz+=.026*wind*transformed.y*transformed.y*sin(1.68*seconds+instanceMatrix[3].x);
       #endif
      `)});const d={stone:180,willow:180,fern:120,weed:160}[l],u=new Ys(e.meshes[l],h,d),f={stone:37,willow:35,fern:18,weed:16}[l];u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const p={kind:l,items:c,object:u,radius:f};if(l==="willow"){const v=Kv(i,e.meshes.willow,h),g=new Ys(new Pn(2.28,1.92).translate(0,.88,0),new Wn({map:v.texture,side:2,alphaTest:.23,color:14013893}),c.length*3);g.frustumCulled=!1,g.layers.enable(1),t.add(g),p.far=g}this.rows.push(p)}}update(t,e){if(Math.abs(t-this.x)+Math.abs(e-this.z)<3)return;this.x=t,this.z=e;const i=new Ht,n=new Ht,a=new Ht;for(const r of this.rows){let o=0,l=0;const c=r.radius,h=r.object,d=r.far,u=[],f=m=>(m.x-t)**2+(m.z-e)**2;for(const m of r.items)f(m)<c*c&&u.push(m);const p=h.instanceMatrix.count;u.length>p&&u.sort((m,x)=>f(m)-f(x));const v=u.length>p?Math.sqrt(f(u[p])):c,g=d?r.items:u;for(const m of g){const x=(m.x-t)**2+(m.z-e)**2;let y=0;if(x<v*v&&o<p&&(y=$((v-Math.sqrt(x))*.27),a.copy(m.matrix),d||a.multiply(i.makeScale(1,y,1)),h.setMatrixAt(o++,a)),d&&y<1&&x<36100)for(let M=0;M<3;M++)a.copy(m.matrix).multiply(n.makeRotationY(M*1.046)),a.multiply(i.makeScale(1,(1-y)*(1-.1*M),1)),d.setMatrixAt(l++,a)}h.count=o,h.instanceMatrix.needsUpdate=!0,d&&(d.count=l,d.instanceMatrix.needsUpdate=!0)}}}function jv(s,t){let e=Zc(s),i=e+t*53;for(let n=0;n<11;n++){const a=(e+i)*.5;Xi(a,s)>0?i=a:e=a}return(e+i)*.5}function Jv(s,t,e,i){const n=be(24865),a=[],r=[];for(const p of[-1,1])for(let v=-231;v<231;v+=.65+n()*.41){const g=jv(v,p),m=Ne(g*.088,v*.081+9),x=Ne(g*.21,v*.073);if(m>.04&&n()<.29+.42*m){const S=.17+.73*n()**2;for(let T=0;T<4+n()*5;T++){const _=g+(n()*2-.81)*2.6*p,w=v+(n()-.5)*4,A=Ui(_,w),E=S*(.17+n()**2*1.2);A<-.51*E||(a.push(ka({x:_,y:A-.11*E,z:w},Vt*n(),E,E*(.25+n()*.48),E*(.77+n()*.87))),i.paint(_,w,E*1.23,1,.71))}}if(x<-.34||m>.61||n()<.21)continue;const y=.71+n()*2.62,M=.58+.64*n()+.34*x;for(let S=0;S<6+n()*9;S++){const T=g+(n()-.56)*y*p,_=v+(n()-.5)*2.46,w=Ui(T,_);if(w<-.42||w>.34)continue;const A=M*(.55+n()*.58);r.push(ka({x:T,y:w-.038,z:_},n()*Vt,.63+n()*.48,A,.67+n()*.53))}}const o=new Ln(1,14,10),l=o.getAttribute("position");for(let p=0;p<l.count;p++){const v=l.getX(p),g=l.getZ(p),m=l.getY(p),x=1+.18*Ne(v*3+m,g*2);l.setXYZ(p,(v+.21*m)*x,(m-.13*g)*x,g*x)}o.computeVertexNormals();const c=ki(t.maps.moss,void 0,0,12369859);c.roughness=.65,c.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float grain = dot(diffuseColor.rgb, vec3(.25, .6, .15));
      diffuseColor.rgb = mix(vec3(.97, 1., 1.05) * grain, diffuseColor.rgb, .36);
    `)};const h=$r(o,c,a);h.layers.enable(1);const d=new Me;for(let p=0;p<17;p++){const v=p*2.4+n()*.34,g=Math.cos(v),m=Math.sin(v),x=.19*n(),y=.009+n()*.016,M=.45+n()*.73,S=n()*.39+.047,T=d.add(g*x-y*m,0,m*x+y*g,0,0);d.add(g*x+y*m,0,m*x-y*g,1,0),d.add(g*(x+S*.21)+y*m*.62,M*.68,m*(x+S*.21)-y*g*.62,.86,.64),d.add(g*(x+S*.21)-y*m*.62,M*.68,m*(x+S*.21)+y*g*.62,.14,.64),d.add(g*(x+S),M,m*(x+S),.5,1),d.quad(T,T+1,T+2,T+3),d.faces.push(T+3,T+2,T+4);const _=n(),w=.165+.175*_,A=.252+.116*_,E=.069+.067*_;for(const D of[.19,.24,.68,.74,1.38])d.col.push(w*D,A*D,E*D)}const u=new Wn({vertexColors:!0,side:2,color:12301723});u.onBeforeCompile=p=>{p.uniforms.wind=e.wind,p.uniforms.seconds=e.seconds,p.vertexShader=`uniform vec2 wind;uniform float seconds;
`+p.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 base=instanceMatrix[3].xz;
    float bend=sin(dot(base,vec2(.59,.22))+seconds*2.)*.056+.079;
    vec2 delta=bend*wind*position.y*position.y;
    transformed.xz+=delta.x*instanceMatrix[0].xz+delta.y*instanceMatrix[2].xz;
   `)};const f=$r(d.finish(),u,r);f.layers.enable(1),s.add(h,f)}class Qv{mirror=new Hi;target;projection=new Ht;dir=P();origin=P();mesh;constructor(t,e,i,n){this.target=new Ci(864,512,{type:Eu(e)}),this.mirror.layers.set(1),this.mesh=new Oe(new Pn(920,1e3),new ui({uniforms:{...t,shore:{value:i},bed:{value:n},bank:{value:this.target.texture},reflection:{value:this.projection}},vertexShader:`
    varying vec3 vWorld;
    void main(){
     vec4 p=modelMatrix*vec4(position,1.);
     vWorld=p.xyz;
     gl_Position=projectionMatrix*viewMatrix*p;
    }
   `,fragmentShader:`
    varying vec3 vWorld;
    uniform sampler2D bank,shore,bed;
    uniform vec4 disturbance[8];
    uniform vec3 ripple,keyLight,ambientLight;
    uniform mat4 reflection;
    uniform vec2 wind,drift;
    uniform vec3 hazeColor,sunDir,moonDir;
    uniform float night,seconds,sun,overcast,moon;
    float hash21(vec2 p){
     vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
     q+=dot(q,q.yzx+33.33);
     return fract((q.x+q.y)*q.z);
    }
    float noise2(vec2 p){
     vec2 i=floor(p), f=fract(p);
     f=f*f*(3.-2.*f);
     return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),f.x),mix(hash21(i+vec2(0.,1.)),hash21(i+1.),f.x),f.y);
    }
    void main(){
     vec3 view=normalize(vWorld-cameraPosition);
     float d=distance(cameraPosition,vWorld);
     vec2 xz=vWorld.xz;
     float depth=texture2D(shore,xz/512.+.5).a*2.;
     float shallows=1.-smoothstep(.025,.64,depth);
     // Separate the moving current from the shorter waves the wind raises.
     float current=noise2(xz*vec2(.25,.08)+seconds*vec2(.013,-.06));
     vec2 w=xz*.78+drift*.092+vec2(current*.25,-seconds*.145);
     float a=noise2(w*vec2(4.,21.))-.5;
     float b=noise2(w*vec2(2.,7.)-seconds*.49)-.5;
     float c=noise2(w*vec2(.86,1.93)-seconds*.37)-.5;
     float rough=.049+min(length(wind)*.008,.054)+current*.027;
     float detail=1.-smoothstep(14.,59.,d);
     vec2 n=vec2(b+c*.77,(a*.86+b*.49))*rough+vec2(c,-b)*.014;
     n+=vec2(noise2(w.yx*vec2(15.,28.)+seconds*.31)-.5,noise2(w*vec2(32.,15.)-seconds*.47)-.5)*.021*detail;
     vec2 delta=xz-ripple.xy;
     float age=seconds-ripple.z;
     float wave=length(delta)-age*.87;
     float contact=exp(-abs(wave)*4.)*(1.-smoothstep(.4,3.9,age));
     n+=delta/max(.05,length(delta))*contact*cos(wave*27.)*.19;
     vec3 bird=disturbance[0].xyz;
     vec2 air=xz-bird.xz;
     float wash=exp(-dot(air,air)*1.31)*(1.-smoothstep(.14,.77,bird.y));
     n+=air*wash*(a+b)*.37;
     vec3 norm=normalize(vec3(n.x,1.,n.y));
     vec3 refl=reflect(view,norm);
     vec4 p=reflection*vec4(vWorld,1.);
     vec2 uv=p.xy/p.w*.5+.5;
     vec2 warp=norm.xz*(.67-.21*smoothstep(12.,134.,d));
     vec3 reflected=texture2D(bank,clamp(uv+warp,.002,.998)).rgb;
     vec3 deep=vec3(.011,.032,.036)*(1.-.81*night)*(.69+.46*current+.29*c);
     vec3 gravel=texture2D(bed,xz*.46+n*.26).rgb*vec3(.36,.45,.38);
     gravel*=ambientLight+keyLight*.26;
     deep=mix(deep,gravel,shallows*.92);
     float fres=pow(clamp(1.+dot(view,norm),0.,1.),3.);
     float flash=pow(max(0.,dot(refl,sunDir)),2110.)*sun;
     float lunar=pow(max(0.,dot(refl,moonDir)),1340.)*night*moon;
     float glancing=clamp(.095+.73*fres,0.,1.);
     vec3 color=mix(deep,reflected*vec3(.62,.725,.78),glancing*(1.-.53*shallows));
     color*=1.-.31*shallows;
     color+=(.38*contact+.14*wash)*max(0.,a+b)*ambientLight;
     color+=(vec3(1.37,.71,.27)*flash+vec3(.159,.227,.29)*lunar)*(1.-overcast);
     color=mix(color,hazeColor,.67*smoothstep(63.,300.,d));
     gl_FragColor=vec4(color,1.);
    }
   `})),this.mesh.rotation.x=-Math.PI/2}draw(t,e,i){const n=this.mirror;i.getWorldPosition(this.origin),i.getWorldDirection(this.dir),this.origin.y*=-1,this.dir.y*=-1,n.position.copy(this.origin),n.up.set(0,1,0).applyQuaternion(i.quaternion),n.up.y*=-1,n.lookAt(this.origin.add(this.dir)),n.aspect=i.aspect,n.fov=i.fov*1.07,n.near=.04,n.far=i.far,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.projection.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);const a=t.getRenderTarget(),r=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.target),t.render(e,n),t.setRenderTarget(a),t.shadowMap.autoUpdate=r}}const tx=`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec3 habitat;
varying vec3 vWorld,vNormal,vHabitat;
void main(){
 vWorld=position;vNormal=normal;vHabitat=habitat;
 vec4 worldPosition=vec4(position,1.);
 vec4 mvPosition=viewMatrix*worldPosition;
 vec3 transformedNormal=normalMatrix*normal;
 gl_Position=projectionMatrix*mvPosition;
 #include <shadowmap_vertex>
}
`,ex=Tu+$v+`
#include <common>
#include <shadowmap_pars_fragment>
uniform bool receiveShadow;
#include <shadowmask_pars_fragment>
uniform vec4 disturbance[8];
varying vec3 vWorld,vNormal,vHabitat;
uniform sampler2D prairie,soil,moss;
uniform vec3 keyLight,ambientLight;
uniform float wet;
void main(){
 if(vWorld.y<-.025)discard;
 vec2 xz=vWorld.xz;
 float d=distance(cameraPosition,vWorld);
 float pines=vHabitat.y;
 float bank=1.-smoothstep(-.16,1.8,vHabitat.x);
 vec3 green=texture2D(prairie,xz*.115).rgb;
 vec3 dirt=texture2D(soil,xz*.45).rgb;
 vec3 m=texture2D(moss,xz*.028).rgb;
 float height=vHabitat.z;
 vec3 c=mix(dirt*.87,green*vec3(.55,.71,.59),smoothstep(.06,.24,height));
 c=c*mix(.56,1.26,smoothstep(.038,.165,m.g))*(.6+height*1.11);
 c=mix(c,dirt*vec3(.52,.64,.67),pines*.78);
 c=mix(c,dirt*vec3(.53,.59,.48),bank);
 c=mix(c,m*vec3(.36,.44,.48),smoothstep(155.,441.,d)*.82);
 float nl=max(0.,dot(normalize(vNormal),sunDir));
 vec2 light=forestLight(xz);
 c*=ambientLight*vec3(.64,.72,.76)*light.x+keyLight*light.y*(.04+nl*.67);
 vec3 body=disturbance[0].xyz-vWorld;
 float distance2=dot(body.xz,body.xz);
 float contact=exp(-distance2*26.)*(1.-smoothstep(.14,.67,body.y));
 c*=(1.-wet*.37)*(1.-contact*.75)*(.42+.58*getShadowMask());
 gl_FragColor=vec4(atmosphere(c,vWorld,.72),1.);
}
`;function $h(s=1){const t=new Me,e=[],i=[];for(let r=-362;r<=362;r+=s)i.push(Math.sign(r)*(Math.abs(r)*.82+.044*Math.max(0,Math.abs(r)-230)**2));const n=i.length;for(let r=0;r<n;r++)for(let o=0;o<n;o++){const l=i[o],c=i[r],h=t.add(l,Ui(l,c)-.012,c,l,c);e.push(Xi(l,c),Zn(l,c),Jc(l,c)),o&&r&&t.quad(h-n-1,h-n,h,h-1,!0)}const a=t.finish();return a.setAttribute("habitat",new Xe(e,3)),a}const ix=`
uniform vec2 wind;
uniform vec4 disturbance[8];
uniform float seconds;
attribute vec4 place;
attribute vec2 blade;
varying vec2 vUv;
varying vec3 vPos;
varying float val;
void main(){
 float h=place.w;
 vec3 root=place.xyz;
 float flow=dot(root.xz,vec2(.383,.144));
 float flutter=sin(3.45*seconds+flow*3.+place.y*7.)*.07+sin(1.16*seconds+flow)*.17;
 vec3 p=position*h;
 p.xz=mat2(blade.x,blade.y,-blade.y,blade.x)*p.xz;
 p.xz+=wind*h*p.y*(.125+flutter);
 for(int i=0;i<8;i++){
  vec3 gap=root-disturbance[i].xyz;
  float r=disturbance[i].w;
  float bend=1.-smoothstep(.02,.03+r,length(gap));
  p.xz+=bend*gap.xz*uv.y;
  p.y*=1.-.87*bend;
 }
 // Part nearby grass around the line of sight after a landing. Taller
 // cover stays intact behind the bird and at the sides of the frame.
 vec3 toFeet=disturbance[0].xyz-cameraPosition;
 vec3 toRoot=root-cameraPosition;
 float a=clamp(dot(toRoot,toFeet)/max(.001,dot(toFeet,toFeet)),0.,1.);
 float clearance=distance(toRoot,toFeet*a);
 float down=(1.-smoothstep(.25,.82,clearance))*(1.-smoothstep(2.,3.3,length(toFeet)));
 p.y*=1.-down*.93;
 vec3 pos=p+root;
 float dist=length(cameraPosition-pos);
 #ifdef REEDS
 pos.y-=smoothstep(29.,52.,dist)*h*1.08;
 #else
 pos.y-=smoothstep(9.,16.,dist)*h*1.21;
 #endif
 vPos=pos;
 vUv=uv;
 val=(.91+.27*sin(flow*1.56)+.12*cos(flow*24.))*(.38+.88*uv.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,nx=Tu+`
varying vec2 vUv;
varying vec3 vPos;
varying float val;
uniform vec4 disturbance[8];
uniform vec3 keyLight,ambientLight;
uniform sampler2D sedge,canopy;
void main(){
 #ifdef REEDS
  vec4 sampleColor=texture2D(sedge,vec2(vUv.x,1.-vUv.y));
  if(sampleColor.a<.38)discard;
  vec3 reed=mix(vec3(.115,.131,.066),sampleColor.rgb,.65)*vec3(.76,1.,.86);
 #else
  vec3 reed=mix(vec3(.105,.102,.043),vec3(.34,.268,.113),vUv.y);
 #endif
 float lit=pow(max(0.,dot(normalize(vPos-cameraPosition),sunDir)),4.);
 vec2 light=texture2D(canopy,vPos.xz/512.+.5).rg;
 float shade=1.-max(light.r,light.g)*.82;
 vec3 eye=disturbance[0].xyz-vPos;
 vec2 offset=eye.xz-sunDir.xz*max(0.,eye.y)/max(sunDir.y,.22);
 shade*=1.-.71*exp(-dot(offset,offset)*14.)*(1.-smoothstep(.12,1.35,eye.y));
 vec3 c=reed*val*shade*(ambientLight*.75+keyLight*(.11+.56*lit));
 gl_FragColor=vec4(atmosphere(c,vPos,1.),1.);
}
`;class Kh{constructor(t,e,i,n){this.reed=n;const a=new s0,r=new Me,o=be(86);if(n)for(let h=0;h<2;h++){const d=h*.53*Math.PI,u=Math.cos(d)*1.05,f=Math.sin(d)*1.05;r.add(-u,0,-f,0,0),r.add(u,0,f,1,0),r.add(u-.21,1,f,1,1),r.add(-u-.21,1,-f,0,1),r.quad(h*4,h*4+1,h*4+2,h*4+3)}else for(let h=0;h<6;h++){const d=o()*Vt,u=Math.cos(d),f=Math.sin(d),p=.69+o()*.56,v=.012+.011*o(),g=.04+o()*.22,m=.1+.23*o(),x=r.add(u*g-f*v,0,f*g+u*v,0,0);r.add(u*g+f*v,0,f*g-u*v,1,0),r.add(u*(g+m*.34)+f*v*.62,p*.64,f*(g+m*.34)-u*v*.62,1,.61),r.add(u*(g+m*.34)-f*v*.62,p*.64,f*(g+m*.34)+u*v*.62,0,.61),r.add(u*(g+m),p,f*(g+m),.5,1),r.quad(x,x+1,x+2,x+3),r.faces.push(x+3,x+2,x+4)}const l=r.finish();a.setAttribute("position",l.attributes.position),a.setAttribute("uv",l.attributes.uv),a.setIndex(l.index);const c=n?71e3:41500;this.places=new Vr(new Float32Array(c*4),4).setUsage(35048),this.blades=new Vr(new Float32Array(c*2),2).setUsage(35048),a.setAttribute("place",this.places),a.setAttribute("blade",this.blades),this.object=new Oe(a,new ui({side:2,uniforms:{...t,canopy:{value:i},sedge:{value:e.maps.sedge}},defines:n?{REEDS:1}:{},vertexShader:ix,fragmentShader:nx})),this.object.frustumCulled=!1}reed;object;places;blades;lastX=-1024;lastZ=-1024;cache=new Map;update(t,e){const i=this.reed?10:3.6,n=Math.floor(t/i),a=Math.floor(e/i);if(this.lastX===n&&this.lastZ===a)return;this.lastX=n,this.lastZ=a;const r=new Set;let o=0;for(let l=-5;l<=5;l++)for(let c=-5;c<=5;c++){if(l*l+c*c>32)continue;const h=n+l,d=a+c,u=h+","+d;r.add(u);let f=this.cache.get(u);if(!f){const p=be((Math.imul(h,7347352)^Math.imul(d,72559))+(this.reed?55:777)),v=[];for(let g=0;g<(this.reed?655:395);g++){const m=(h+p())*i,x=(d+p())*i,y=Ui(m,x);if(y<.03||Zn(m,x)*.44>p())continue;const M=p()*Vt,S=this.reed&&Xi(m,x)<2.1,T=Jc(m,x)*(.62+p()*.71)*(S?2.58:this.reed?1.34:.99);v.push(m,y-.036,x,T,Math.cos(M),Math.sin(M))}f=new Float32Array(v),this.cache.set(u,f)}for(let p=0;p<f.length;p+=6)this.places.setXYZW(o,f[p],f[p+1],f[p+2],f[p+3]),this.blades.setXY(o,f[p+4],f[p+5]),o++}for(const l of this.cache.keys())r.has(l)||this.cache.delete(l);this.places.needsUpdate=this.blades.needsUpdate=!0,this.object.geometry.instanceCount=o}}class sx{river;brush;clumps;blades;constructor(t,e,i,n){this.brush=new Zv(t,e,n,i),Jv(t,e,i,this.brush.shade);const a=this.brush.shade.texture(),r=new Oe($h(),new ui({lights:!0,uniforms:{...Xd.clone(Ct.lights),...i,canopy:{value:a},prairie:{value:e.maps.prairie},soil:{value:e.maps.soil},moss:{value:e.maps.moss}},vertexShader:tx,fragmentShader:ex}));r.receiveShadow=!0;const o=new Oe($h(4),r.material);o.layers.set(1),t.add(r,o),this.river=new Qv(i,n,a,e.maps.soil),t.add(this.river.mesh),this.clumps=new Kh(i,e,a,!0),this.blades=new Kh(i,e,a,!1),t.add(this.clumps.object,this.blades.object),this.update(At.x,At.z)}update(t,e){this.brush.update(t,e),this.clumps.update(t,e),this.blades.update(t,e)}}class xs{mesh;joints;constructor(t,e,i,n){if(!t.hasAttribute("skinIndex")){const r=t.getAttribute("position"),o=new Uint16Array(r.count*4),l=new Float32Array(r.count*4);for(let c=0;c<r.count;c++){const h=n(r.getX(c),r.getY(c),r.getZ(c),c);let d=0,u=0;for(let f=0;f<h.length;f++)if(h[f]>1e-5){if(d>=4)throw Error("Too many joint influences");o[4*c+d]=f,l[4*c+d]=h[f],u+=h[f],d++}if(!u)throw Error("Unbound vertex");for(let f=0;f<d;f++)l[4*c+f]/=u}t.setAttribute("skinIndex",new We(o,4)),t.setAttribute("skinWeight",new We(l,4))}const a=this.mesh=new zf(t,e);this.joints=Array.from({length:i},()=>new Od);for(const r of this.joints)r.matrixAutoUpdate=!1,a.add(r);a.bind(new Gc(this.joints,this.joints.map(()=>new Ht)),new Ht),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0}set(t,e){const i=this.joints[t];i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0}}const Ai=(s=0,t=0,e=0)=>new Ht().makeTranslation(s,t,e),ie=(s=0,t=0,e=0,i="YXZ")=>new Ht().makeRotationFromEuler(new Li(s,t,e,i));function we(s,t,e=s){return Ai(e.x,e.y,e.z).multiply(t).multiply(Ai(-s.x,-s.y,-s.z))}const ei=(s,t,e)=>new Ht().makeScale(s,t,e);function Au(s){const t=s.kind==="nest",e=t?.43:.24,i=t?4.62:1.72,n=jc(s),a=Be(n.x,n.z)-s.y-.37,r=[P(-1.49,a),P(-1.46,a+.49,.11),P(-1.36,-1.65,.04),P(-1.33,-.095,0),P(-1.52,1.12,-.12),P(-1.44,i-.32,-.19),P(-1.34,i,-.17)];return{trunk:r,w:e,height:i,bottom:a,geometry:ve(r,e*1.44,e*.31,24,2.3)}}const Ec=.24,ds=P(Math.sin(Ec),0,Math.cos(Ec)),Zh=P(ds.z,0,-ds.x),jh=.271;class ax{tree=new Oe(Au(At).geometry,new Oc({side:2}));ray=new o0;constructor(){this.tree.position.copy(At),this.tree.rotation.y=-At.angle,this.tree.updateMatrixWorld(),this.ray.ray.direction.copy(ds).negate()}surface(t,e=0){const i=$((t-Xn.y-.42)/(At.y-Xn.y-.5)),n=P(-1.354+.113*i,t,.635-.284*i).addScaledVector(Zh,e);return this.ray.ray.origin.copy(n).addScaledVector(ds,.81),this.ray.intersectObject(this.tree,!1)[0]?.point??n}pose(t,e){t.position.copy(this.surface(e)).addScaledVector(ds,.01),t.rotation.set(Math.PI/2,Ec,0,"YXZ")}grip(t,e){const i=e<2,n=e%2?1:-1,a=P(n*(i?.071:.069),i?.006:.011,i?-.278:-.003),r=t.y/jh+e%2*.5+(i?0:.31),o=r-Math.floor(r),l=b(.61,1,o),c=Math.sin(Math.PI*l),h=(o-l-.305)*jh,d=t.y-a.z-h,u=n*((i?.128:.105)+c*.021),f=this.surface(d,u).addScaledVector(ds,a.y+c*(i?.064:.047)),p=f.clone().sub(t),v=P(p.dot(Zh),p.dot(ds),-p.y),g=we(a,ie(.32*c,-.12*n*c,-.22*n),v),m=Ai(n*(.023+.019*c),.39*(v.y-a.y)+.009*c,h*.49);return{toe:a,wrist:g,elbow:m,lift:c,point:f}}}function rx(s,t){const e=t==="rabbit",i=e?13240:t==="mouse"?3530:4180,n=be(e?803:342),a=s.getAttribute("position"),r=s.getAttribute("normal"),o=s.getAttribute("uv"),l=new Me,c=[],h=P(),d=P(),u=P(),f=P(),p=P();for(let v=0;v<i;v++){const g=Math.floor(a.count*n());h.fromBufferAttribute(a,g),d.fromBufferAttribute(r,g).normalize();const{y:m,z:x}=h,y=e&&x>.106,M=e&&m>.328;if(e?!y&&m<.052||m>.241&&m<.332&&x<-.113:m<.058||m>.159&&x<-.019)continue;const S=M?b(.329,.361,m):0,T=(.0027+Math.pow(n(),1.41)*.0069)*(e?y?1.4:1-.47*S:.59);if(u.set((n()-.5)*.48,M?1:y?.12:-.94,M?.039:.49+n()*.39),u.addScaledVector(d,-u.dot(d)).normalize(),p.crossVectors(u,d),p.lengthSq()<.6)continue;p.multiplyScalar((e?51e-5:28e-5)*(.27+.75*n())),h.addScaledVector(d,-T*.082),f.copy(h).addScaledVector(d,T*(.3+.38*n())).addScaledVector(u,T*.81);const _=o.getX(g),w=o.getY(g),A=l.add(h.x-p.x,h.y-p.y,h.z-p.z,_,w);l.add(h.x+p.x,h.y+p.y,h.z+p.z,_,w),l.add(f.x,f.y,f.z,_,w),l.faces.push(A,A+1,A+2);for(let E=0;E<3;E++)l.normals.push(d.x,d.y,d.z);c.push(g)}return{geometry:bi([s,l.finish()]),anchors:c,points:a.count,base:s.index.count}}class ox{end=P();velocity=P();start=P();aim=P();axis=P();pivot=P();last=P();direction=P();travel=P();rotation=new ze;ready=!1;moving=!1;reset(){this.ready=!1}advance(t,e,i,n,a,r,o){const l=e.length(),c=this.axis.copy(e).divideScalar(l),h=this.velocity;(!this.ready||n<0||n>.16||this.start.distanceToSquared(t)>1.69)&&(this.ready=!0,this.moving=!1,this.start.copy(t),this.aim.copy(c),h.set(0,0,0),this.end.copy(t).add(e),n=0);const d=Math.max(1,Math.ceil(n*240-1e-7)),u=n/d,f=Math.exp(-a*1.11*u),p=Math.cos(r),v=Math.sin(r),g=this.travel.subVectors(t,this.start),m=this.end.sub(this.start);n>0&&(g.divideScalar(n),this.moving?h.sub(g):h.set(0,0,0),this.moving=!0);const x=this.pivot,y=this.direction;for(let M=1;M<=d;M++){const S=M/d,T=this.start,_=T.y+(t.y-T.y)*S;x.lerpVectors(this.aim,c,S).normalize(),this.last.copy(m),u>0&&(y.copy(x).multiplyScalar(l).sub(m),h.multiplyScalar(f).addScaledVector(i,u).addScaledVector(y,a*a*u),m.addScaledVector(h,u)),y.copy(m),y.lengthSq()<1e-15?y.copy(x):y.normalize();const w=y.dot(x);w<p&&(y.addScaledVector(x,-w),y.lengthSq()<1e-13?y.copy(x):y.setLength(v).addScaledVector(x,p));const A=(o-_)/l,E=y.y<A;if(E){const D=Math.min(A,1),N=Math.sqrt(1-D*D);y.y=0,y.lengthSq()<1e-13&&y.set(1,0,0),y.setLength(N),y.y=D}if(m.copy(y).multiplyScalar(l),u>0&&(h.subVectors(m,this.last).divideScalar(u),E)){const D=Math.exp(-38*u);h.x*=D,h.z*=D,h.y=Math.max(0,h.y)}}return n>0&&h.add(g),this.end.add(t),this.start.copy(t),this.aim.copy(c),this.rotation.setFromUnitVectors(c,y)}}function Ru(s,t){s.uniforms.restPlane=t,s.vertexShader=`uniform float restPlane;
`+s.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
    float gap=transformed.y-restPlane;
    float contact=clamp(0.5-gap/.012,0.,1.);
    transformed.y=mix(transformed.y,restPlane,contact)+.006*contact*(1.-contact);`)}function Cu(s,t,e){const i=ki(t==="rabbit"?s.maps.rabbit:s.maps.rat,void 0,0,t==="rabbit"?12696753:t==="vole"?10001821:12631733),n=t==="vole"?.78:t==="mouse"?.57:.165;return i.onBeforeCompile=a=>{e&&Ru(a,e),a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    float coatValue = dot(diffuseColor.rgb,vec3(.233,.699,.068));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(coatValue),${n});`)},i.customProgramCacheKey=()=>t+(e?"-held":""),i}const xa=1,Zs=2,Gi=3,Aa=5,js=7,Xs=9,Ac=14,to=9,Ra=11,Ca=13,en=[[4,44,42],[7,28,57],[10,13,71],[17,7,81],[31,4,92],[43,4,97],[53,4,94],[64,4,87],[72,3,77],[78,3,59],[79,3,49],[75,2,35],[69,1,21],[60,1,3],[56,0,-11]].map(([s,t,e])=>P(s*.001,t*.001,e*.001)),Yn=[0];for(let s=1;s<en.length;s++)Yn.push(Yn[s-1]+en[s].distanceTo(en[s-1]));function cx(s,t,e){const i=P(),n=P();let a=1/0,r=0,o=0;for(let p=1;p<en.length;p++){i.subVectors(en[p],en[p-1]);const v=$(n.subVectors(s,en[p-1]).dot(i)/i.lengthSq()),g=n.addScaledVector(i,-v).lengthSq();g<a&&(a=g,o=p,r=v)}const l=it(Yn[o-1],Yn[o],r);i.subVectors(en[o],en[o-1]).normalize(),n.subVectors(s,en[o-1]).addScaledVector(i,-r*(Yn[o]-Yn[o-1]));const c=P(i.z,0,-i.x).normalize(),h=n.dot(c),d=P().crossVectors(i,c),u=n.dot(d),f=b(0,.019,l);return t.lerp(P(t.dot(c),-t.dot(i),t.dot(d)),f).normalize(),s.lerp(P(.004+h,.044-l*(e?.26:1),.042+u),f),l}function lx(s){const t=s.getAttribute("position"),e=s.getIndex(),i=Int32Array.from({length:t.count},(c,h)=>h),n=c=>{for(;i[c]!==c;)i[c]=i[i[c]],c=i[c];return c},a=(c,h)=>{i[n(c)]=n(h)},r=c=>t.getY(c)<.068,o=new Map;for(let c=0;c<t.count;c++){if(!r(c))continue;const h=t.getX(c)+","+t.getY(c)+","+t.getZ(c),d=o.get(h);d!==void 0?a(c,d):o.set(h,c)}for(let c=0;c<e.count;c+=3){const h=e.getX(c),d=e.getX(c+1),u=e.getX(c+2);r(h)&&r(d)&&r(u)&&(a(h,d),a(d,u))}const l=new Set;for(let c=0;c<t.count;c++)r(c)&&t.getZ(c)<-.121&&l.add(n(c));return Uint8Array.from(i,(c,h)=>Number(l.has(n(h))))}function hx(s,t){const e=t==="rabbit",i=e?.628:t==="vole"?.615:.487,n=e?s.meshes.rabbit.clone():s.meshes.rat.clone().translate(-.019,0,-.022);n.rotateY(Math.PI);const a=e?lx(n):null,{geometry:r,anchors:o,points:l,base:c}=rx(n,t),h=e?P(0,.19,-.054):P(0,.121,.002),d=ie(e?.64:.11),u=P(i*(e?.91:t==="vole"?1.12:1),i,i*(e?.862:1)),f=new ee().getNormalMatrix(ei(u.x,u.y,u.z).multiply(d)),p=I=>I.sub(h).applyMatrix4(d).multiply(u),v=(I,k,B)=>p(P(I,k,B)),g=e?v(0,.247,-.095):v(0,.164,-.013),m=e?v(0,.124,.025):v(0,.077,.008),x=p(en[0].clone()),y=Yn.at(-1)/5*i*(t==="vole"?.26:1),M=e?.095:.083*i,S=[],T=(I,k,B,W,Y,nt,H)=>{S[I]={parent:k,root:B,end:W,spring:Y,limit:nt,radius:H,swing:new ox}},_=qa[t]/2;T(0,-1,P(),P(0,-_*.89,-_*.62),e?22:27,.62,_*.14),T(xa,0,m,e?v(0,.05,.085):v(0,.035,.021),e?25:26,e?.57:.76,_*(e?.95:1.016)),T(Zs,0,g,e?v(0,.286,-.171):v(0,.208,-.054),e?23:28,e?.87:1.13,_*.48);for(let I=0;I<2;I++){const k=I?1:-1;T(Gi+I,Zs,e?v(k*.026,.33,-.092):v(k*.016,.186,-.006),e?v(k*.066,.445,-.078):v(k*.021,.216,.004),e?21+I*2:45,e?.64:1.14,.0028),T(Aa+I,0,e?v(k*.026,.124,-.094):v(k*.024,.137,-.019),e?v(k*.029,.014,-.136):v(k*.024,.134,-.049),e?18+I:24,e?.67:1.26,e?.007:.0026),T(js+I,xa,e?v(k*.057,.108,-.013):v(k*.028,.035,.003),e?v(k*.055,.022,.042):v(k*.032,.008,-.028),e?21+I:23+I,e?.54:1.24,e?.016:.0052),e&&(T(to+I,js+I,v(k*.055,.022,.042),v(k*.056,.008,-.091),20+I*2,.53,.0056),T(Ra+I,Aa+I,v(k*.026,.04,-.101),v(k*.026,.012,-.14),27+I,.485,.0044),T(Ca+I,Gi+I,v(k*.053,.392,-.081),v(k*.066,.445,-.078),28+I*2,.416,.0017))}if(!e)for(let I=0;I<5;I++){const k=x.clone().add(P(0,-y*I,0));T(Xs+I,I?Xs+I-1:xa,k,k.clone().add(P(0,-y,0)),t==="vole"?43:27-I*1.3,.94,.0018)}const w=r.getAttribute("position"),A=r.getAttribute("normal"),E=[];for(let I=0;I<w.count;I++){const k=P().fromBufferAttribute(w,I),B=P().fromBufferAttribute(A,I);if(I>=l){p(k),B.applyNormalMatrix(f),A.setXYZ(I,B.x,B.y,B.z),w.setXYZ(I,k.x,k.y,k.z),E.push(E[o[Math.floor((I-l)/3)]]);continue}const{x:W,y:Y,z:nt}=k,H=W>0?1:0,et=[],rt=!e&&Y<.056&&(nt>.044+.47*(Y-.044)||W>.05)?cx(k,B,t==="vole"):0,ct=b(0,.018,rt);if(ct){const ot=$(rt/Yn.at(-1)*5-.49,0,4),dt=Math.floor(ot);et[xa]=1-ct,et[Xs+dt]=(1-ot+dt)*ct,dt<4&&(et[Xs+dt+1]=(ot-dt)*ct)}else{const ot=a?it(a[I],b(.06,.039,Math.abs(W)-.09*Y)*b(-.051,-.081,nt),b(.045,.068,Y)):0,dt=e?b(.16,.086,Y)*ot:b(.149,.135,Y)*b(.115,.127,Y)*b(-.023,-.037,nt),ut=(1-dt)*(e?b(.116,.034,Y)*b(.11,.051,nt)*b(.004,.038,Math.abs(W)):b(.045,.013,Y)),lt=(1-dt-ut)*(e?Math.max(b(.112,.076,Y),b(.182,.081,Y+.5*(-nt-.03))):b(.107,.047,Y)),Mt=e?b(.222,.276,Y):b(.149,.181,Y),It=Mt*(e?b(.312,.365,Y):b(.19,.218,Y)*b(-.016,0,nt)),Rt=e?dt*b(.041,.018,Y)*b(-.088,-.122,nt):0,Ft=e?ut*b(.076,.016,Y)*b(.053,-.019,nt):0;et[Aa+H]=dt-Rt,et[js+H]=ut-Ft,e&&(et[Ra+H]=Rt,et[to+H]=Ft),et[Zs]=Mt-It;const kt=e?It*b(.373,.423,Y):0;if(e&&It>0&&Y<.373){const Ot=it(b(-.012,.012,W),H,b(.353,.373,Y));et[Gi]=It*(1-Ot),et[Gi+1]=It*Ot}else et[Gi+H]=It-kt;e&&(et[Ca+H]=kt),et[xa]=lt,et[0]=Math.max(0,1-dt-ut-lt-Mt)}p(k),B.applyNormalMatrix(f),A.setXYZ(I,B.x,B.y,B.z),w.setXYZ(I,k.x,k.y,k.z),E.push(et)}const D=new qc(-1),N=Cu(s,t,D),z=new xs(r,N,Ac+1,(I,k,B,W)=>E[W]),R=new Xc({depthPacking:3201});R.onBeforeCompile=I=>Ru(I,D),R.customProgramCacheKey=()=>"held-depth",z.mesh.customDepthMaterial=R;const F=r.getAttribute("skinIndex"),O=r.getAttribute("skinWeight");if(!e)for(let I=0;I<O.count;I++){if(O.getW(I)>1e-6)throw Error("No free mouth influence");F.setW(I,Ac)}!e&&O instanceof We&&O.setUsage(35048),!e&&w instanceof We&&w.setUsage(35048);const G=e?-.143:x.y-5*y;return{rig:z,base:c,plane:D,weights:O,original:O.array.slice(),points:w,bind:w.array.slice(),links:S,up:M,end:G,tailRoot:x}}class Fr{constructor(t,e){this.kind=e,this.model=hx(t,e),this.mesh=this.model.rig.mesh,this.pose=this.model.links.map(()=>new Ht),this.mesh.visible=!1}kind;model;mesh;pressure=0;pose;force=P();orientation=new ze;axis=P();root=P();end=P();rest=P();lastRoot=P();correction=new ze;previous=0;detail(t,e){if(!this.mesh.visible)return;const n=t.position.distanceTo(this.mesh.position)*Math.tan(t.fov*Math.PI/360)<(this.kind==="rabbit"?1.68:.86)*(e?.43:1);this.mesh.geometry.setDrawRange(0,n?1/0:this.model.base)}reset(){for(const t of this.model.links)t.swing.reset();this.pressure=0}swallow(t,e,i){if(this.kind==="rabbit")return;const{bind:n,points:a,weights:r,original:o,rig:l,tailRoot:c}=this.model;if(t>0&&l.set(Ac,new Ht().makeScale(.012,.012,.012).setPosition(i)),t===this.previous)return;this.previous=t;const h=b(.01,.24,t);for(let d=0;d<a.count;d++){const u=n[3*d],f=n[3*d+1],p=n[3*d+2],v=t===0?0:t===1?1:b(e-.021,e+.006,f),g=h*b(e-.065,e+.004,f),m=b(c.y*.73,c.y-.008,f);a.setXYZ(d,it(u,c.x*m,.61*g),f,it(p,c.z*m,.49*g));const x=1-v;r.setXYZW(d,x*o[d*4],x*o[d*4+1],x*o[d*4+2],v)}r.needsUpdate=a.needsUpdate=!0}update(t,e){const{point:i,heading:n,bill:a,airborne:r,velocity:o,floor:l,eaten:c,inside:h,tug:d}=t,{links:u,rig:f,up:p,end:v,tailRoot:g}=this.model,m=this.kind==="rabbit",x=t.removed??0;if((!this.mesh.visible||this.lastRoot.distanceToSquared(i)>1.69||e<0||e>.16)&&(this.reset(),this.pressure=r,e=0),this.mesh.visible=m||c<1,!this.mesh.visible)return;this.lastRoot.copy(i),this.mesh.position.copy(i),this.model.plane.value=l-i.y-.0023,this.pressure=it(this.pressure,r,1-Math.exp(-e*14));const y=this.pressure,M=qa[this.kind]/2,S=.5*1.208*.86*Math.PI*M*M/Ve[this.kind].mass;this.force.copy(o).multiplyScalar(-Math.min(1.52,S*o.length())*y),this.force.y-=9.81;const T=it(-1.573+(m?-.119:.155)*y,.139+.412*b(.08,.53,c),a),_=-n+it(1.04-(m?1.03:.91)*y,.13,a),w=it(m?-1.43:-1.24,m?-.047:-.24,Math.max(y,a));this.orientation.setFromEuler(new Li(T,_,0,"YXZ")).multiply(new ze().setFromAxisAngle(this.axis.set(0,1,0),w));const A=g.y*.76,E=m?.037:c<.605?it(p+.006,A,c/.605):it(A,v-.023,(c-.605)/.395),D=m?0:b(A*.79,g.y-.012,E),N=this.rest.set(g.x*D*a,it(M*(m?-.19:.19)*y,E,a),it(M*(m?.574:.63)*y,g.z*D,a)),z=m?0:b(0,.8,c),R=(1-y)*(1-a),F=1-x*(m?.36:.46),O=i.y+(l-i.y)/F;for(let I=0;I<u.length;I++){const k=u[I],{parent:B,root:W,end:Y,spring:nt,limit:H,swing:et}=k,rt=I?W:N,ct=this.pose[I];I?(this.root.copy(W).applyMatrix4(this.pose[B]),this.correction.setFromRotationMatrix(this.pose[B])):(this.root.set(0,0,0),this.correction.copy(this.orientation));let ot=0;m&&I===Zs&&(this.root.y-=.023*y),I===Zs&&(ot=it(-.07-(m?.09:.39)*y,.63,a)+.22*d),(I===Gi||I===Gi+1)&&(ot=m?1.91+.12*(I-Gi)+.434*y:0),I>=Aa&&I<js&&(ot=m?-.16+.49*y+.12*(I-Aa):-.43),I>=js&&I<Xs&&(ot=m?.022+.102*y+.053*(I-js):-.48),m&&I>=to&&I<Ra&&(ot=-.134-.689*y+.104*(I-to)),m&&I>=Ra&&I<Ca&&(ot=-.196-.319*y+.12*(I-Ra)),m&&I>=Ca&&(ot=.124*y+.06*(I-Ca)),ot&&this.correction.multiply(new ze().setFromAxisAngle(this.axis.set(1,0,0),ot)),m&&(I===Gi||I===Gi+1)&&this.correction.multiply(new ze().setFromAxisAngle(this.axis.set(0,0,1),(I===Gi?1:-1)*.416*y)),this.axis.subVectors(Y,W).applyQuaternion(this.correction),this.end.copy(this.root).add(i);const dt=m||I<Xs?z:b(W.y+.034,W.y-.003,E),ut=Math.max(I===Zs?a:I===0?Math.max(z,a*.83):dt,R*(I===0?.87:I<Gi?.56:.22)),lt=et.advance(this.end,this.axis,this.force,e,nt+ut*52,H*(1-.87*ut),O+k.radius);this.correction.premultiply(lt),ct.makeRotationFromQuaternion(this.correction),this.end.copy(rt).applyMatrix4(ct),ct.setPosition(this.root.sub(this.end))}const G=x?ei(1+.042*x,F,1):null;for(let I=0;I<u.length;I++)f.set(I,G?this.pose[I].premultiply(G):this.pose[I]);this.swallow(c,E,this.end.copy(h).sub(i))}}function dx(s,t){const e=new ke,i=be(54951);e.position.copy(t);const n=new Me,a=new Me;for(let r=0;r<2140;r++){const o=i()*Vt,l=r%13===0,c=Math.sqrt(i())*.372,h=(.36+i()*.7)*(i()<.5?1:-1),d=-.088+i()*.017+.091*Math.pow(c/.375,2.74),u=.051+i()*.168,f=(l?.0059:.00181)*(.36+.75*i()),p=(i()-.47)*.058,v=o+i()*.94-.47,g=l?[.63,.392,.19]:[1.28,1.006,.624],m=(.23+i()*.84)*(.69+Math.min(.34,c));for(let x=0;x<=6;x++){const y=x/6,M=y-.5,S=o+M*h,T=c*Math.sin(S)+Math.cos(v)*u*M,_=c*Math.cos(S)-Math.sin(v)*u*M,w=f*(1-.92*y*y)*(.89+.28*Math.sin(x*.69+o*8)),A=d+p*M+Math.sin(y*Math.PI*1.5)*.007;for(const E of[-1,1]){const D=n.add(T+w*E*Math.sin(S),A+w*(.32+.47*Math.sin(y*5+o))*E,_+w*E*Math.cos(S),.64*y+o*.053,.42+c+E*(l?.0082:.0029));n.col.push(...g.map(N=>N*m*(.83+.17*E))),E>0&&x&&n.quad(D-3,D-2,D,D-1)}}}e.add(se(n.finish(),new Ae({map:s.maps.cedar,roughness:.97,vertexColors:!0,side:2})));for(let r=0;r<39;r++){const o=i()*Vt,l=.125+.22*i(),c=-.064+.095*(l/.36)**2.75,h=o+i()-.5,d=.041+i()*.086,u=r%4,f=.44+i()*.86;for(let p=0;p<=9;p++){const v=p/9,g=d*.119*(.15+.85*Math.sin(v*Math.PI)**.51);for(const m of[-1,1]){const x=l*Math.sin(o)+Math.cos(h)*d*(v-.5),y=l*Math.cos(o)-Math.sin(h)*d*(v-.5),M=a.add(x+m*g*Math.sin(h),c+.011*Math.sin(v*Math.PI)+.01*g*m,y+m*g*Math.cos(h),(u+.5+.48*m)/4,it(.52,.747,v));a.col.push(f,f*.96,f*.89),m>0&&p&&a.quad(M-3,M-2,M,M-1)}}}return e.add(se(a.finish(),new Ae({map:s.maps.feathers,alphaTest:.44,vertexColors:!0,side:2,roughness:.93}))),e}class ux{pieces=[];still=P();point=P();constructor(t,e){for(let i=0;i<3;i++){const n=new Fr(e,"vole");this.pieces.push(n),t.add(n.mesh)}}detail(t,e){for(const i of this.pieces)i.detail(t,e)}update(t,e,i,n,a){const r=t.mealProgress,o=t.serving>0&&!t.servingPrey&&e,l=Math.min(t.cache,this.pieces.length-1);for(const[c,h]of this.pieces.entries()){const d=c===l&&o;if(!i||!d&&c>=n){h.mesh.visible=!1;continue}const u=ps(c),f=this.point.copy(ae(u)),p=d?b(.385,.537,r):0;d&&f.lerp(d.beak,p);const v=.46-.24*c+(c===1?Math.PI:0);h.update({point:f,heading:v,bill:p,inside:d?d.inside:f,airborne:0,velocity:this.still,eaten:d?b(.523,.782,r):0,tug:0,removed:.17*(1-p),floor:u.y-.017},a)}}}function Ma(s,t,e,i,n){const a=e.clone().sub(t).normalize(),r=P(a.z,0,-a.x).normalize().applyAxisAngle(a,n).multiplyScalar(i),o=s.add(t.x-r.x,t.y-r.y,t.z-r.z,0,1);s.add(t.x+r.x,t.y+r.y,t.z+r.z,1,1),s.add(e.x+r.x,e.y+r.y,e.z+r.z,1,0),s.add(e.x-r.x,e.y-r.y,e.z-r.z,0,0),s.quad(o,o+1,o+2,o+3)}function fx(s,t){const e=be(s),i=[],n=new Me,a=(e()-.5)*.047,r=.66+e()*.78;i.push(ve([P(0,-.02,0),P(0,.09,0),P(a*.22,.42),P(a,.98,0)],.014,.0018,9));for(let o=0;o<128;o++){const l=o*2.4+e()*.57,c=.085+.905*o/128;if(t&&c>.49&&c<.65)continue;const h=Math.cos(l),d=Math.sin(l),u=!t&&c>.054+e()*.33,f=Math.pow(1-c,.65)*r*(u?.125+.116*e():.027+.125*e()),p=P(c*a,c,0),v=p.clone().add(P(h*f,f*(c*.62-.54+e()*.25),d*f)),g=p.clone().lerp(v,.59);if(g.y-=f*.12,i.push(ve([p,g,v],.0014+f*.011,35e-5,4,1,.12)),!u)continue;const m=v.clone().add(P(h*.021,.009,d*.021)),x=4+Math.floor(e()*5);for(let y=0;y<x;y++){const M=y%2===0?1:-1,S=.14+y/x*.8,T=p.clone().lerp(m,S);T.y-=Math.sin(S*Math.PI)*f*.12;const _=(.04+e()*.044)*(.078+Math.pow(1-c,.53))*(1-S*.36),w=l+M*(.47+.32*e()),A=e()*.8-.54+c*.22,E=T.clone().add(P(Math.cos(w)*_,_*A,Math.sin(w)*_));Ma(n,T,E,_*.5,M*(.3+e()*.92)),y<3&&Ma(n,T,E,_*.44,-M*(.5+e()*.51))}Ma(n,g,m,.032*(1.1-c),.3),Ma(n,g,m,.04*(1.1-c),-1.03)}return{trunk:bi(i),leaves:t?null:n.finish()}}function px(s,t,e){const i=be(e),n=t==="aspen",a=s.tips[t],r=new Me,o=P(),l=P(),c=P();for(let u=0;u<a.length;u+=4){const f=a[u],p=a[u+1],v=a[u+2],g=a[u+3],m=Math.atan2(v-(n?.196*p:0),f),x=i()<g*.53?3:n&&i()<.38?1:2;for(let y=0;y<x;y++){const M=m+i()*2.4-1.2,S=(n?.058:.064)*(.6+.68*i())*(.91+.34*g),T=n?i()*1.78-.91:.05+i()*.76-.32*(1-p);o.set(Math.cos(M),T,Math.sin(M)).normalize(),l.set(f,p,v).addScaledVector(o,-.46*S),c.copy(l).addScaledVector(o,S),Ma(r,l,c,S*(n?.29:.496),y*1.46+i()-.57)}}const h=s.meshes[t].clone();if(n)return{trunk:bi([h,s.meshes.bole.clone()]),leaves:r.finish()};const d=ve([P(0,-.02),P(0,.04),P(.001,.118,.001),P(0,.26)],.011,.0039,8);return{trunk:bi([h,d]),leaves:r.finish()}}function mx(s){return s.live?s.height<11.6&&(s.seed%13===3||Xi(s.x,s.z)<15&&s.seed%4!==1)?7:s.height<15.1&&s.seed%9<4?6:s.seed%5:5}function gx(s,t,e,i,n=!1){const a=new Ha,r=new ea(16776172,1.8);r.position.set(-3,5,2),a.add(new ao(14018558,9273182,2.4),r,se(t.trunk,e)),t.leaves&&a.add(se(t.leaves,i));const o=n?.53:.32,l=new aa(-o,o,.53,-.53,.05,6);l.position.set(0,.5,2);const c=new Ci(n?640:384,640,{generateMipmaps:!0,minFilter:1008,samples:4}),h=s.getRenderTarget();return s.setRenderTarget(c),s.setClearColor(0,0),s.render(a,l),s.setRenderTarget(h),c}function Qo(s,t,e){const i=s.onBeforeCompile.bind(s);s.customProgramCacheKey=()=>"canopy-"+e,s.onBeforeCompile=(n,a)=>{i(n,a);const r=n;r.uniforms.wind=t.wind,r.uniforms.seconds=t.seconds,r.uniforms.traveler={value:t.disturbance.value[0]};const o=`
   #ifdef USE_INSTANCING
    vec2 stem=instanceMatrix[3].xz;
    vec2 offsetWind=wind*position.y*position.y;
    float sway=.0021+.0023*sin(seconds*1.74+dot(stem,vec2(.135,.193)))+.00084*cos(3.41*seconds-stem.y);
    float variant=fract(stem.y*2.16+stem.x*7.32);
    float dist=length(stem-traveler.xz);
    transition=smoothstep(30.,42.,dist+variant*2.-1.);
    hue=.85+.27*variant;
    ${e==="tips"?"sway+=.00084*sin(5.93*seconds+dot(position.xz,vec2(53.,37.)));":""}
    transformed.xz+=sway*vec2(dot(offsetWind,normalize(instanceMatrix[0].xz)),dot(offsetWind,normalize(instanceMatrix[2].xz)));
   #else
    hue=1.;transition=-1.;
   #endif
   #ifdef USE_INSTANCING
    branchPosition=(instanceMatrix*vec4(transformed,1.)).xyz;
   #else
    branchPosition=vec3(0.);
   #endif
  `,l=`varying float hue,transition;varying vec3 branchPosition;uniform vec4 traveler;
`,c="#include <morphtarget_vertex>";r.vertexShader=l+`uniform vec2 wind;uniform float seconds;
`+r.vertexShader.replace(c,o+c),r.fragmentShader=l+r.fragmentShader.replace("#include <alphatest_fragment>",`
   #include <alphatest_fragment>
   // Three.js only defines USE_INSTANCING in the vertex shader.
   if(transition>=0.){
    float coverage=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(coverage ${e==="far"?">=":"<"} transition)discard;
    ${e==="tips"?`
     // Keep the follow camera clear when the owl skims beneath a canopy.
     vec3 toOwl=traveler.xyz+vec3(0.,.15,0.)-cameraPosition;
     vec3 toBranch=branchPosition-cameraPosition;
     float along=clamp(dot(toBranch,toOwl)/max(.001,dot(toOwl,toOwl)),0.,1.);
     float clearance=length(toBranch-toOwl*along);
     if(coverage>smoothstep(.34,.83,clearance))discard;
    `:""}
   }
   diffuseColor.rgb*=vec3(hue,.39+.61*hue,.52+.48*hue);
  `)}}class vx{stands=[];x=1e3;z=0;constructor(t,e,i,n){const a=ki(i.maps.bark,i.maps["bark-n"],.42,12367791),r=new Wn({map:i.maps.bark,color:11644328}),o=new Wn({map:i.maps.fir,alphaTest:.24,color:8426617,side:2}),l=new Wn({map:i.maps.spruce,side:2,color:12371897,alphaTest:.22}),c=new Wn({map:i.maps.aspen,side:2,color:12170898,alphaTest:.45});Qo(r,n,"stem");for(const p of[o,l,c])Qo(p,n,"tips");const h=be(617),d=ia.slice();for(let p=0;p<7200;p++){const v=h()*Vt,g=192+h()*318,m=Math.sin(v)*g,x=Math.cos(v)*g;Math.max(Math.abs(m),Math.abs(x))<228||d.push({x:m,z:x,y:Ui(m,x)-.58,height:5+h()*18,seed:p*23,radius:.13,live:!0})}const u=Array.from({length:8},()=>[]);for(const p of d)u[mx(p)].push(p);for(let p=0;p<8;p++){const v=u[p],g=p===7?c:p===6?l:o,m=p<6?fx(651+p*211,p===5):px(i,p===7?"aspen":"spruce",p*213),x=gx(e,m,a,g,p===7),y=new Wn({map:x.texture,side:2,alphaTest:.38,color:12960696});y.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <beginnormal_vertex>",`
       vec3 offset=cameraPosition-instanceMatrix[3].xyz;
       vec3 objectNormal=normalize(vec3(offset.x,length(offset.xz)*.61,offset.z));
      `).replace("#include <begin_vertex>",`
        vec3 transformed=vec3(position.x*objectNormal.z,position.y,-position.x*objectNormal.x);
      `)},Qo(y,n,"far");const M=new Ys(new Pn(p===7?1.15:.72,1.06).translate(0,.5,0),y,v.length),S=new Ys(m.trunk,r,175),T=m.leaves?new Ys(m.leaves,g,175):null;for(const _ of[S,M,T])_&&(_.frustumCulled=!1,_!==M&&(_.receiveShadow=_.castShadow=!0),t.add(_),_.layers.enable(1));this.stands.push({near:S,needles:T,far:M,trees:v,map:x})}const f=[];for(let p=0;p<97;p++){const v=h()*Vt,g=12+h()*161,m=Math.sin(v)*g,x=Math.cos(v)*g;Ui(m,x)<.17||f.push(ka({x:m,y:Be(m,x)-.055,z:x},h()*Vt,.45+h()*.88))}t.add($r(i.meshes.stump,ki(i.maps.stump),f)),this.update(At),this.perches(t,i,a)}update(t){if(Math.abs(t.x-this.x)+Math.abs(t.z-this.z)<3.5)return;this.x=t.x,this.z=t.z;const e=new Ht,i=P();for(const n of this.stands){let a=0,r=0;for(const o of n.trees){const l=(t.x-o.x)**2+(t.z-o.z)**2,c=l<47**2&&a<n.near.instanceMatrix.count,h=o.height*(.63+o.seed%82*.0099);i.set(h,o.height,h),c&&(e.makeRotationY(o.seed).scale(i).setPosition(o.x,o.y,o.z),n.near.setMatrixAt(a,e),n.needles?.setMatrixAt(a,e),a++),(!c||l>25**2)&&(e.identity().scale(i).setPosition(o.x,o.y,o.z),n.far.setMatrixAt(r++,e))}for(const o of[n.near,n.needles,n.far])o&&(o.count=o===n.far?r:a,o.instanceMatrix.needsUpdate=!0)}}perches(t,e,i){const n=ki(e.maps.branch,e.maps["branch-n"],.94),a=be(36),r=[],o=ki(e.maps.cedar),l=[];for(const c of ce){const h=new ke;h.position.set(c.x,c.y,c.z),h.rotation.y=-c.angle;const d=Be(c.x,c.z)-c.y-.25;if(c.kind==="post"){const f=se(new vs(.243,-d,.243),o);f.position.y=d/2,h.add(f);const p=a()-.5;for(const v of[-2,-1,1,2]){const g=v*3.25,m=c.x+g*Math.cos(c.angle),x=c.z+g*Math.sin(c.angle),y=1.1+a()*.47;l.push(ka({x:m,y:Be(m,x)+y*.44,z:x},p*.29,.115,y,.12))}}else{const u=se(e.meshes.branch,n);u.scale.set(1.08,.74,1.26),u.position.set(-.28,-.117,.022),h.add(u);const f=c.kind==="nest",{w:p,height:v,bottom:g,trunk:m,geometry:x}=Au(c);h.add(se(x,i));for(let y=0;y<9;y++){const M=y*2.4,S=P(-1.43+Math.sin(M)*1.28,g,Math.cos(M)*1.3);h.add(se(ve([m[1],S],p*.51,p*.12,7),i))}for(let y=0;y<14;y++){const M=y*2.41+1.41,S=a()*v*.91,T=(.8+a()*.86)*(f?1.44:1),_=Math.sin(M)*T,w=Math.cos(M)*T;if(_>0&&S<2)continue;const A=P(-1.45,S,-.1),E=A.clone().add(P(_,T*(.14+a()*.77),w)),D=A.clone().lerp(E,.6);D.y-=.17,h.add(se(ve([A,D,E],.056+a()*.037,.013,7),i));for(let N=0;N<6;N++){const z=D.clone().lerp(E,N/6),R=z.clone().add(P(a()-.52,a()*.6,a()-.49));h.add(se(ve([z,R],.013,.0019,4),i))}}if(f){const y=[],M=ae(ni).sub(ae(c));for(const A of[-1,1]){const E=[P(-1.39,-.33,A*.05),P(-.995,-.16,A*.24),P(-.755,-.044,A*.29),P(-.49,-.065,A*.26)];y.push(ve(E,.072,.023,8))}y.push(ve([P(-.781,-.115,-.126),P(-.529,-.092,-.137),P(-.368,-.071,-.101),P(-.24,-.059,-.068),P(-.068,-.054,-.023),P(.166,-.089,.033)],.104,.043,11));const S=ae(yc).sub(ae(c));S.y-=.035,y.push(ve([P(-1.45,.204,.043),P(-1.565,.414,.344),S.clone().add(P(-.114,.006,.018)),S,S.clone().add(P(.132,-.008,-.052)),S.clone().add(P(.227,.041,-.104))],.064,.014,9));for(const A of Yr){const E=Math.sign(A.z),D=ae(A).sub(ae(c));D.y-=.032;const N=P(.124,0,.055*E),z=D.clone().sub(N),R=D.clone().add(N);y.push(ve([P(-.87,-.124,0),P(-.55,-.059,E*.318),z,D,R,R.clone().add(P(.137,.041,.077*E))],.059,.016,9),ve([z,z.clone().add(P(-.026,.053,E*.118)),z.clone().add(P(-.052,.101,E*.167))],.009,.0019,5))}for(const[A,E]of co.entries())for(const[D,N]of E.entries()){const z=ae(N).sub(ae(c));z.y-=.036;const R=P(-1.42,z.y-(D?.69:.41),-.1),F=A?P(D?.138:.101,.001,D?-.049:-.023):P(.083,.001,-.133),O=z.clone().sub(F),G=z.clone().add(F),I=G.clone().addScaledVector(F,.55);I.y+=D?.025:-.019;const k=R.clone().lerp(O,.66);if(k.y-=D?.102:.035,y.push(ve([R,k,O,z,G,I],D?.078:.069,.014,10)),!D){const B=z.clone().add(P(-.042,.038,.024)),W=B.clone().add(P(.101,-.002,-.025));y.push(ve([B,W,W.clone().add(P(.037,.012,-.016))],.0048,.0024,5)),y.push(ve([W,W.clone().add(P(.019,.023,.019))],.0034,.0017,5))}if(D){const B=k.clone().add(P(-.17,.38,-.31));y.push(ve([k,B,B.clone().add(P(.058,.21,-.16))],.021,.006,6))}}for(let A=0;A<435;A++){const E=a()*Vt,D=P(Math.sin(E),0,Math.cos(E)),N=P(Math.cos(E),0,-Math.sin(E)),z=.113+a()*.223,R=.119+a()*.179,F=M.clone().addScaledVector(D,z);F.y-=.149+a()*.106-(z-.15)*.36;const O=a()*.06-.026,G=F.clone().addScaledVector(N,-R).addScaledVector(D,a()*.09-.034),I=F.clone().addScaledVector(N,R).addScaledVector(D,a()*.037);G.y+=O+.084*(z-.15),I.y-=O-.019;const k=.0026+a()**2*.01;y.push(ve([G,F,I],k,k*.44,5))}for(let A=0;A<325;A++){const E=A*2.39,D=.146+a()*.269,N=a()*.36+.16,z=M.y+(D-.226)*.53-.067-a()*.082,R=I=>P(M.x+Math.sin(E+I)*D,z+a()*.027,M.z+Math.cos(E+I)*D*.91),F=R(-N),O=R(0),G=R(N);O.y-=.018,y.push(ve([F,O,G],.0029+a()**2*.01,.0012,6))}h.add(se(bi(y),i));const T=new Ln(1,38,17),_=T.getAttribute("position");for(let A=0;A<_.count;A++){const E=_.getX(A),D=_.getZ(A),N=a()*.108+.935;_.setXYZ(A,E*N,_.getY(A)*N+.29*(E*E+D*D),D*N)}T.computeVertexNormals();const w=se(T,ki(e.maps.soil,void 0,.5,7828850));w.scale.set(.292,.044,.249),w.position.copy(ae(ni).sub(ae(c))),w.position.y-=.117,h.add(w,dx(e,M))}}h.updateMatrixWorld();for(const u of[...h.children])u instanceof Oe&&u.material===i&&(r.push(u.geometry.applyMatrix4(u.matrixWorld)),h.remove(u));t.add(h)}for(const c of lu){const h=(p,v,g=0)=>P(c.x+p*Math.cos(c.angle)-g*Math.sin(c.angle),c.y+v,c.z+p*Math.sin(c.angle)+g*Math.cos(c.angle)),d=h(-.83,-.18,.035),u=h(.71,.067,.02);r.push(ve([h(-1.51,-.31),d,h(-.23,-.098),h(.19,-.079),u,h(.95,.126,-.075)],.155,.024,14));const f=h(-.31,.169,.27);r.push(ve([d,f,h(-.092,.275,.48)],.06,.009,8));for(let p=0;p<5;p++){const v=u.clone().lerp(d,a()*.2);r.push(ve([v,h(.74+a()*.39,.17+a()*.42,a()-.5)],.012,.002,5))}}t.add(se(bi(r),i),$r(new vs,o,l,!0))}}function Pu(){const s=new Me,t=40;for(let e=0;e<=11;e++)for(let i=0;i<=t;i++){const n=i*2*Math.PI/t,a=Math.max(.001,e/11),r=a*Math.cos(n),o=a*Math.sin(n),l=.0057*(1-a*a)+29e-5,c=s.add(.0136*r,.01295*o,l,r,o);e&&i&&s.quad(c-t-2,c-1,c,c-t-1)}return s.finish()}const Lu=`
 varying vec2 disc;
 varying vec3 worldNormal;
 varying vec3 look;
 void main(){
   disc=uv;
   worldNormal=normalize(mat3(modelMatrix)*normal);
   vec4 p=modelMatrix*vec4(position,1.);
   look=cameraPosition-p.xyz;
   gl_Position=projectionMatrix*viewMatrix*p;
 }
`,Du=`
uniform float radius,blink,night,sun,hatch,resting;
uniform vec3 sunDir,ambientLight,keyLight;
varying vec2 disc;
varying vec3 worldNormal,look;
float hash(float a){return fract(sin(a*33.14)*733.209);}
void main(){
 vec3 n=normalize(worldNormal);
 vec3 v=normalize(look);
 vec3 r=reflect(-v,n);
 float a=atan(disc.y,disc.x);
 float dist=length(disc);
 float fibre=hash(floor((a+3.1415)*78.));
 float fiber2=hash(floor((a+.006*sin(dist*8.))*107.));
 float rim=smoothstep(.8,.97,dist);
 float iris=smoothstep(radius-.038,radius+.013,dist);
 float color=.7+fibre*.15+fiber2*.19+.12*cos(18.*dist+3.*fibre);
 vec3 pigment=mix(vec3(.38,.111,.006),vec3(.84,.379,.032),smoothstep(radius,.83,dist))*color;
 pigment=mix(pigment,mix(vec3(.055,.034,.018),vec3(.27,.209,.116),smoothstep(radius,.86,dist))*color,hatch);
 pigment=mix(pigment,vec3(.044,.025,.01),rim);
 pigment*=1.-.72*smoothstep(-.19,.82,disc.y);
 vec3 lamp=ambientLight*1.76+keyLight*(.12+.71*max(0.,dot(n,sunDir)));
 vec3 body=mix(vec3(.002,.003,.004),pigment*lamp,iris);
 float ridge=.07+.095*sin(8.*r.x)+.038*cos(21.*r.x)+.038*hash(floor(94.*r.x));
 float sky=smoothstep(-.06,.09,r.y-ridge);
 float edge=pow(max(0.,1.-dot(v,n)),3.);
 float glint=pow(max(0.,dot(r,sunDir)),531.);
 vec3 reflection=vec3(.61,.79,1.)*(.004+.029*sky+.082*edge);
 float pin=length(disc-vec2(-.19,.22));
 reflection+=vec3(.96,.93,.87)*(.75*(1.-smoothstep(.012,.069,pin))+.14*exp(-15.*pin));
 body+=reflection*(1.-night*.75)*(1.-rim*.86)+vec3(2.,1.38,.61)*glint*sun;
 // The upper lid sweeps down for an alert blink. A sleeping bird
 // draws the lower lid up. Keep the globe and its reflections still.
 float x2=disc.x*disc.x;
 float shut=max(blink,resting);
 float seam=mix(-.32+.216*x2,.29-.42*x2,resting);
 seam=mix(seam,-.085+.18*x2,hatch);
 float top=mix(.92-.38*x2,seam-.046,shut);
 float bottom=mix(-1.04+.36*x2,seam+.046,shut);
 float rimDist=max(disc.y-top,bottom-disc.y);
 float lid=smoothstep(-.038,.033,rimDist);
 body*=1.-.44*smoothstep(-.64,.04,disc.y-top);
 float curve=disc.y-seam;
 float lash=hash(floor((disc.x+.193*disc.y+.09*sin(3.4*disc.x+disc.y))*41.));
 float crease=(1.-smoothstep(.025,.129,abs(curve)))*smoothstep(.79,.97,shut);
 float edgeFeather=.81+.37*lash+.16*cos(21.*curve+3.*lash);
 vec3 skin=mix(vec3(.135,.082,.048),vec3(.224,.15,.091),smoothstep(-.74,.51,disc.y));
 skin=mix(skin,vec3(.123,.063,.048),hatch)*edgeFeather*lamp;
 skin*=(1.-.91*crease)*(1.-.29*rim);
 skin*=.75+.21*cos(5.*curve)-.21*smoothstep(.28,.85,disc.y);
 skin+=lamp*vec3(.047,.032,.013)*exp(-58.*(curve+.2)*(curve+.2));
 gl_FragColor=vec4(mix(body,skin,lid),1.);
}
`;function xx(s,t){const e=new ui({uniforms:{...s,blink:t,resting:{value:0},radius:{value:.696},hatch:{value:1}},vertexShader:Lu,fragmentShader:Du}),i=new Oe(Pu(),e);return i.scale.set(209,198,227),i.position.z=.416,i}class Iu{group=new ke;blink={value:0};resting={value:0};radius={value:.48};constructor(t,e){const i=Pu(),n=new ui({uniforms:{...t,blink:this.blink,resting:this.resting,radius:this.radius,hatch:{value:0}},vertexShader:Lu,fragmentShader:Du});for(const a of[-1,1]){const r=new Oe(i,n);a<0?r.position.set(.00364,.4435,.11355):r.position.set(.0673,.44225,.11208),r.rotation.y=a*.272,r.applyMatrix4(e),this.group.add(r)}}update(t,e,i=0){this.radius.value=$(.435+.313*t,.43,.78),this.blink.value=$(e),this.resting.value=$(i)}}function Jh(s,t,e=!1){const i=e?2:6,n=$(s)*(i+1),a=2*Math.floor((n-Number(t))/2)+Number(t),r=b(.04,.96,n-a),o=$((a-1)/i),l=$((a+1)/i);return{position:o+(l-o)*r,lift:l>o?Math.sin(r*Math.PI):0}}function Qh(s,t){const e=Yt(s);return Math.abs(e)>Math.PI-.32&&e*t<0&&Math.abs(t)>.3?e-Math.sign(e)*Math.PI*2:e}class Ga{velocity=0;reset(){this.velocity=0}update(t,e,i,n,a){const r=Math.ceil(a*120);for(let o=0;o<r;o++){const l=a/r,c=Math.exp(-i*l),h=t-e,d=this.velocity+i*h,u=e+(h+d*l)*c;this.velocity=$((this.velocity-d*i*l)*c,-n,n),t+=$(u-t,-n*l,n*l)}return t}}class Fu{bearing=0;gaze=0;shift=0;dip=0;left={bearing:0,lift:0};right={bearing:0,lift:0};pivot=null;sight=new Ga;reset(t,e){this.bearing=this.left.bearing=this.right.bearing=Yt(t),this.gaze=e,this.sight.reset(),this.left.lift=this.right.lift=this.shift=this.dip=0,this.pivot=null}update(t,e,i){const n=Math.ceil(i*120);for(let a=0;a<n;a++)this.advance(t,e,i/n)}advance(t,e,i){const n=this.bearing;if(!this.pivot){const o=Qh((e??t)-this.bearing,this.gaze),l=e!==void 0;if(Math.abs(o)>(l?.045:1.34)){const c=Math.sign(o)*Math.min(.82,Math.abs(o)-(l?0:.53));this.pivot={from:this.bearing,arc:c,elapsed:0,duration:.26+.17*Math.abs(c)-.11*b(1.45,2.4,Math.abs(o))}}}if(this.pivot){const o=this.pivot;o.elapsed+=i;const l=$(o.elapsed/o.duration),c=Math.sign(o.arc),h=c>0?this.right:this.left,d=c>0?this.left:this.right,u=b(.08,.47,l),f=b(.53,.92,l),p=b(0,.6,Math.abs(o.arc)),v=.008+.016*p;h.bearing=Yt(o.from+o.arc*u),d.bearing=Yt(o.from+o.arc*f),h.lift=v*4*u*(1-u),d.lift=v*4*f*(1-f),this.bearing=Yt(o.from+o.arc*b(.03,.97,l));const g=b(0,.18,l)-2*b(.33,.67,l)+b(.82,1,l);this.shift=-c*g*(.005+.009*p),this.dip=(.003+.003*p)*Math.sin(2*Math.PI*l)**2,l===1&&(this.pivot=null)}const a=this.gaze-Yt(this.bearing-n),r=$(Qh(t-this.bearing,a),-2.04,2.04);this.gaze=$(this.sight.update(a,r,32,8.15,i),-2.04,2.04)}}const Nr=[[.409,.162],[.457,.158],[.505,.145],[.552,.133],[.592,.11],[.632,.075],[.658,.033],[.677,-.016],[.653,-.073],[.605,-.132]],al=s=>[.309+s*.119/9,-.092-.048*s/9],yx=Nr.map(([s,t],e)=>{const[i,n]=al(e),a=Math.hypot(s-i,t-n);return{x:(s-i)/a,z:(t-n)/a}});function td(s,t=!1,e=!1,i=!1){const n=[],a=[],r=new Me,o=be(s<0?7892:201),l=(h,d)=>{const u=$((d+.167)/.33);return .027-.026*u+.037*Math.sin(u*Math.PI)-.012*b(.45,.67,h)};function c(h,d,u,f,p,v=0,g=0,m=-1){const x=Math.floor(o()*4),y=d[0]-h[0],M=d[1]-h[1],S=Math.hypot(y,M),T=f<2?17:8,_=f<2?6:4,w=(.83+.46*o())*(f===3?1.49:f===2?1.23:1.11),A=(o()-.5)*.004+g;for(let E=0;E<=T;E++){const D=Math.sin(.5*Math.PI*E/T),N=Math.sin(D*Math.PI),z=Math.sqrt(Math.max(9e-4,1-$((D-(f<2?.852:.753))/(f<2?.148:.247))**2))*it(.38,1,b(0,.34,D)),R=v*N;for(let F=0;F<=_;F++){const O=2*F/_-1,G=O*u*z*(O>0&&f===0?.72:1),I=h[0]+y*D+(G+R)*M/S,k=h[1]+M*D-(G+R)*y/S,B=t?.029-.036*b(.095,.37,k):l(I,k),W=f===3?-.017*(1-b(0,.31,D))+.003*N:0,nt=(m===-2?-.064*(1-b(0,.94,D)):0)+B+p+A*D+u*(.135*(1-O*O)+O*.085)*z+.0028*N+W,H=r.add(s*I,nt,k,(x+.014+.972*F/_)*.25,(f+.006+.986*D)*.25);n.push(m),a.push(b(.075,1,D));const et=it(f===3?.86:.46,1.15,b(.04,.88,D))*(1-.185*O*O);if(i){const rt=b(.842,.899,D)*b(.98,.937,D),ct=b(.962,1,D),ot=t?new Xt(12081457).lerp(new Xt(3743512),rt).lerp(new Xt(15517338),ct):new Xt(f>=2?6505260:5390901).lerp(new Xt(12228973),ct*(f>=2?.82:.27));ot.multiplyScalar(w*et*.974),r.col.push(ot.r,ot.g,ot.b)}else r.col.push(...[1.03,.97,.94].map(rt=>rt*w*et));E&&F&&r.quad(H-_-2,H-_-1,H,H-1,s>0)}}}if(t)for(let h=0;h<12;h++){const d=(h-5.5)/5.5;c([d*.037,.092],[d*.107,.362-d*d*.043],.023,1,.012*(1-d*d),d*.009,0,h)}else{for(let h=0;h<21;h++){const d=h/20,u=.039+d*.453,f=Math.min(-.115,-.124-.042*b(.12,.361,u))+.034*b(.386,.5,u);c([u,f],[u+.032,.092+.04*(1-d)],.036,1,-.008,.008)}for(let h=0;h<14;h++){const d=h/13,u=.056+.266*d,f=-.076+.018*Math.sin(d*Math.PI)-.043*d*d;c([u,f],[u+.012+.047*d,.167+.021*Math.sin(d*Math.PI)],.028,1,.001,-.004,-.001)}for(let h=0;h<10;h++){const d=h/9;c(al(h),i?[Nr[h][0]+.014*Math.sin(d*Math.PI),Nr[h][1]-.034*d*d]:Nr[h],(i&&h>=6?.026:.034)+.004*Math.sin(d*3.14),0,.001+.004*d,.005+.012*d,-.008*d,h)}for(let h=0;h<3;h++){const d=21+h*3;for(let u=0;u<=d;u++){const f=u/d,p=.042+.36*f,v=-.104-.071*b(.1,.385,p),g=.024*Math.sin(Math.PI*f),m=[.222,.157,.11][h],x=b(.58,1,f),y=v+g+o()*.011,M=p+x*(.16-h*.035)+.013,S=y+m*(1-x*.64+o()*.048);c([p,y],[M,S],.023+.008*x,h===0?2:3,.008+h*.0045,.004)}}for(let h=0;h<9;h++){const d=.022+h*.013;c([d,-.089-h*.004],[d+.055,.069+.032*o()],.018+o()*.007,3,.026-.001*h,-.024,-.002*h)}if(e)for(let h=0;h<14;h++){const d=Math.sin(h*Math.PI/13),u=-.119+h*.012,f=.114+.039*d+.018*o();c([.037+d*.012,u],[f,u+.065+o()*.027],.0137,3,-.009-.004*o(),-.009,0,-2)}for(let h=0;h<4;h++)c([.305+.015*h,-.14],[.419+h*.017,-.096-.013*h],.021,2,.021,-.009,.001*h,10)}return{g:r.finish(),slot:n,bendWeight:a}}class mo{group=new ke;pair=[];tail;constructor(t,e={value:0},i="owl"){const n=i==="crow",a=i==="hawk",r=new Ae({map:t.maps.feathers,roughness:.89,alphaTest:.4,side:2,vertexColors:!0});r.onBeforeCompile=l=>{l.uniforms.plumageWet=e,l.uniforms.corvid={value:n},l.fragmentShader=`uniform bool corvid; uniform float plumageWet;
`+l.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     // The underside is much paler, with the bars still visible
     // through the warm, translucent vanes of the remiges.
     if(!gl_FrontFacing && !corvid){
       float outer=smoothstep(.06,.36,diffuseColor.r);
       diffuseColor.rgb=diffuseColor.rgb*1.77+vec3(.118,.096,.068)+vec3(.19,.15,.114)*outer;
     }
     if(corvid) {
       float vane=dot(diffuseColor.rgb,vec3(.24,.67,.09));
       diffuseColor.rgb=vec3(.009,.011,.017)+vec3(.067,.084,.111)*vane;
     }
     diffuseColor.rgb*=1.-.32*plumageWet;
    `)},a&&(r.onBeforeCompile=l=>{l.uniforms.plumageWet=e;const c=`varying vec3 featherPoint;
`;l.vertexShader=c+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
featherPoint=position;`),l.fragmentShader=`uniform float plumageWet;
`+c+l.fragmentShader.replace("#include <color_fragment>",`
          float grain=.58+1.9*dot(diffuseColor.rgb,vec3(.43,.45,.12));
          vec3 tone=vColor.rgb;
          float x=abs(featherPoint.x);
          float z=featherPoint.z;
          if(!gl_FrontFacing){
            float bar=smoothstep(.086,.18,x)*(1.-smoothstep(.328,.406,x))*(1.-smoothstep(-.123,-.059,z));
            float wrist=smoothstep(.38,.53,x)*(1.-smoothstep(-.122,-.044,z));
            float tip=max(smoothstep(.493,.637,x),smoothstep(.11,.188,z));
            vec3 pale=mix(vec3(.71,.59,.422),vec3(.083,.056,.041),max(max(bar,wrist),tip));
            tone=z>.194?mix(tone,vec3(.72,.45,.26),.49):pale;
          }
          diffuseColor.rgb=grain*tone*(1.-.28*plumageWet);
        `)});for(const l of[-1,1]){const c=td(l,!1,!n,a),h=new xs(c.g,r,15,(d,u,f,p)=>{if(c.slot[p]===-2){const x=c.bendWeight[p],y=[x];return y[14]=1-x,y}const v=b(.129,.256,Math.abs(d)),g=b(.307,.43,Math.abs(d)),m=[1-v,v-g,g];if(c.slot[p]>=0){const x=g*c.bendWeight[p];m[2]-=x,m[3+c.slot[p]]=x}return m});this.group.add(h.mesh),this.pair.push(h)}const o=td(1,!0,!1,a);this.tail=new xs(o.g,r,12,(l,c,h,d)=>{const u=[];return u[o.slot[d]]=1,u}),this.group.add(this.tail.mesh)}update(t,e,i=0,n,a,r){const o=b(.045,.96,t.spread);if(this.group.visible=o>.01,!this.group.visible)return;const l=t.phase*Vt,c=Math.cos(l),h=.5-.5*c,d=t.beating*(1-t.tuck)*b(0,.74,t.spread),u=1-o,f=a!==void 0,p=b(f?.045:.078,.77,t.spread+.52*t.tuck),v=f?b(0,.09,a)*4*u*o:0,g=f?0:b(.04,.37,t.spread)*(1-b(.38,.89,t.spread))*t.beating*(1-t.tuck),m=t.flare,x=d*Math.cos(l-.57),y=d*h;for(const[N,z]of this.pair.entries()){const R=N?1:-1,F=v*(.86+R*(.039+.088*t.bank)),O=P(.339*R,.056,-.121),G=P(.192*R,.053,-.058),I=P(.059*R,.049,-.077),k=.023*Math.sin(e*4.2+R*.61)+.008*Math.sin(e*11.7),B=R*t.bank*(.077+.021*c),W=-d*(.76*Math.sin(l+.12)+.064*Math.sin(l*2+.3)),Y=.105+F*(.246+.023*R)+k+m*.29-B+W+.866*g+i*(.32+R*.39),nt=.91*u+.476*F+.18*y-.11*m-.062*g+i*(.27-R*.12),H=.202*F+.154*d*c+.295*m,et=ie(H,-R*nt,R*Y),rt=I.clone(),ct=f?b(0,.147,a):0;if(p<1||ct>0){const Ft=P(R*.052,.04,-.005),kt=ie(0,.12*R,-1.43*R);n&&(Ft.applyMatrix4(n),kt.premultiply(new Ht().extractRotation(n))),rt.lerp(Ft,1-p*(1-ct));const Ot=new ze().setFromRotationMatrix(kt);Ot.slerp(new ze().setFromRotationMatrix(et),p),et.makeRotationFromQuaternion(Ot)}const ot=ei(1-.632*u,1-.576*u,1-.644*u+.206*g),dt=new ze().setFromRotationMatrix(et).slerp(new ze().setFromRotationMatrix(ie(.51*m,0,R*.12*Y)),p*(1-ct));z.set(14,we(I,new Ht().makeRotationFromQuaternion(dt).multiply(ot),rt));const ut=we(I,et.multiply(ot),rt);z.set(0,ut);const lt=-.081+.39*F+.38*g+.41*y+.159*d*Math.cos(l+.46),Mt=ut.clone().multiply(we(G,ie(-.1*y,R*(.065+.827*F+.54*y-.17*u),R*lt)));z.set(1,Mt);const It=.009-.62*F-.42*g+.362*d*Math.cos(l-.37)-.639*y-.116*m+i*(.26+R*.08),Rt=Mt.clone().multiply(we(O,ie(.106*m-.407*y,-R*(.062+1.22*F+.557*y+u*.51),R*It)));z.set(2,Rt);for(let Ft=0;Ft<10;Ft++){const kt=Ft/9,Ot=yx[Ft],[Jt,$t]=al(Ft),he=P(Jt*R,.043,$t),Re=P(-Ot.z,0,Ot.x*R),ge=P(Ot.x*R,0,Ot.z),Ie=(.069+.112*kt)*d*Math.cos(l-.53-.31*kt)+k*kt*.49+.069*F*kt-.025*m+.016*Math.sin(31*e+Ft*.47)*kt*y,q=(.012*m-.071*F+.005*y+.002*d)*(Ft-4.5),Ke=new Ht().makeRotationAxis(Re,Ie).multiply(ie(0,R*q)).multiply(new Ht().makeRotationAxis(ge,R*(.23+.31*kt)*(y+.33*F)));z.set(3+Ft,Rt.clone().multiply(we(he,Ke)))}z.set(13,Rt.clone().multiply(we(O,ie(0,.102*m*R,R*(.22*m+.097*y)))))}const M=.51+.93*m+.245*Math.abs(t.bank)+.11*d-.22*t.tuck,S=.65*t.alpha-.129*t.dive+.29*m+.061*x,T=ie(S,-t.bank*.164,-t.bank*.115),_=f?Math.min(t.spread,Math.exp(-tl*a)):t.spread,w=n?b(1.17,.16,Math.atan2(-n.elements[6],n.elements[5])):0,A=Math.max(w,1-b(.03,.65,_+.51*t.tuck)),E=P(0,0,.098);if(A>0){const N=P(0,-.078,.012);n&&N.applyMatrix4(n),E.lerp(N,A);const z=ie(1.28);n&&z.premultiply(new Ht().extractRotation(n));const R=new ze().setFromRotationMatrix(T);T.makeRotationFromQuaternion(R.slerp(new ze().setFromRotationMatrix(z),A))}if(r){const N=b(.036,.81,_+.51*t.tuck),z=P(0,-.121,.117).applyMatrix4(r);E.lerp(z,N);const R=P(0,-.247,.182).applyMatrix4(r),F=new ze().setFromRotationMatrix(ie(Math.atan2(z.y-R.y,R.z-z.z))),O=new ze().setFromRotationMatrix(T);T.makeRotationFromQuaternion(O.slerp(F,4*N*(1-N)))}const D=we(P(0,r?.028:0,.098),T.multiply(ei(1-.55*A,1-.38*A,1-.55*A)),E);for(let N=0;N<12;N++){const z=(N-5.5)/5.5,R=.27-.043*z*z,F=Math.atan2(z*(.107*M-.037),R)-Math.atan2(z*.07,R);this.tail.set(N,D.clone().multiply(we(P(.037*z,.026,.092),ie(.049*z*z*m+.021*z*t.bank,F,.012*z))))}}}function Rc(s,t,e){const i=s.getAttribute("position"),n=s.getAttribute("uv"),a=s.getAttribute("normal"),r=s.getIndex(),o=new Me,l=new Int32Array(i.count),c=P();function h(u){l.fill(-1);const f=u?.053:.085;for(let p=0;p<i.count;p++){const v=i.getX(p),g=i.getY(p),m=i.getZ(p),x=g+e,y=(u?.383-x:x-.329)/f;if(y>1.02)continue;c.fromBufferAttribute(a,p);let M=1;if(y>0){M=Math.sqrt(Math.max(1e-4,1-y*y));const S=(u?1:-1)*y/(M*f);c.y=c.y*M-S*((v-t.x)*c.x+(m-t.z)*c.z),c.normalize()}l[p]=o.add(t.x+(v-t.x)*M,g,t.z+(m-t.z)*M,n.getX(p),n.getY(p)),o.normals.push(c.x,c.y,c.z)}for(let p=0;p<r.count;p+=3){const v=l[r.getX(p)],g=l[r.getX(p+1)],m=l[r.getX(p+2)];v>=0&&g>=0&&m>=0&&o.faces.push(v,g,m)}}h(!1);const d=o.pos.length/3;return h(!0),s.dispose(),{full:o.finish(),firstHead:d}}const nn=[.271,.312,.351,.396];function Nu(s){const t=b(nn[0],nn[1],s),e=b(nn[1],nn[2],s),i=b(nn[2],nn[3],s);return[1-t,t-e,e-i,i]}class ku{turn=0;nod=0;delayedTurn=0;delayedNod=0;speed=0;ready=!1;reset(){this.ready=!1}follow(t,e,i){this.ready||(this.turn=this.delayedTurn=t,this.nod=this.delayedNod=e,this.speed=0,this.ready=!0);const n=1-Math.exp(-27*i),a=1-Math.exp(-12*i);return this.turn=it(this.turn,t,n),this.nod=it(this.nod,e,n),this.delayedTurn=it(this.delayedTurn,this.turn,a),this.delayedNod=it(this.delayedNod,this.nod,a),this.speed=it(this.speed,$(Math.hypot(t-this.turn,e-this.nod)*6),n),{turn:$(t-this.turn,-.31,.31),nod:$(e-this.nod,-.25,.25),motion:this.speed}}pose(t,e,i,n,a,r,o,l,c=0,h=.256){const u=P(i.x,nn[0]-h,i.z+.032).clone().applyMatrix4(n),f=i.clone().applyMatrix4(n),p=f.clone().sub(u).normalize(),v=a.clone().sub(u).normalize(),g=new ze().setFromUnitVectors(p,v),m=a.clone().sub(f),x=new ze,y=P();n.decompose(P(),x,y);const M=$(this.delayedTurn,-1.95,1.95),S=$(this.delayedNod,-1.13,.73);for(let T=0;T<3;T++){const _=nn[T+1],w=(_-nn[0])/(nn[3]-nn[0]),A=4*w*(1-w),E=P(i.x,_-h,i.z+.032*(1-w)**2),D=E.clone().applyMatrix4(n).addScaledVector(m,w*(1-.67*c));D.x+=A*(.006*Math.sin(M)+.007*(this.turn-this.delayedTurn)),D.y+=A*(.003*l+.005*r),D.z-=A*(.007*r+.006*o);const N=[.29,.72,.9][T]*(1-.84*c),z=new ze().slerp(g,N).multiply(x),R=$(this.turn-this.delayedTurn,-.41,.41)*.12,F=S*w*.18*(1-r)*(1-c),O=new Ht().makeRotationFromQuaternion(z).multiply(ie(F,-M*[.052,.15,.295][T],-R*w)),G=1+.035*A*this.speed+.034*A*l-.041*w*(1-r);O.multiply(ei(it(y.x,1-.049*r,w)*G,y.y,it(y.z,1-.07*r,Math.min(1,w*1.56))*(1+.022*A*l-.19*c*w))),t.set(e+T,we(E,O,D))}}}function bx(s,t,e,i){const n=[];let a=s[s.length-1],r=t*a.s+e*a.t-i;for(const o of s){const l=t*o.s+e*o.t-i;if(l<0!=r<0){const c=r/(r-l);n.push({s:it(a.s,o.s,c),t:it(a.t,o.t,c),a:it(a.a,o.a,c),b:it(a.b,o.b,c)})}l<0&&n.push(o),r=l,a=o}return n}const _x=[[0,-1,0],[0,1,1],[1,0,1],[-1,0,1],[1,-1.16,.49],[-1,-1.16,.49],[1,1.14,1.81],[-1,1.14,1.81],[1,4.4,4.76],[-1,4.4,4.76]],ed=(s,t,e)=>(e+32)*4096+(t+32)*64+(s+32),bn=s=>Math.floor(s/.023);function Mx(s,t,e,i){const n=s.getAttribute("position"),a=s.getAttribute("normal"),r=s.getAttribute("uv"),o=s.getIndex(),l=new Me,c=be(94218),h=P(),d=P(),u=P(),f=P(),p=P(),v=P(),g=P(),m=P(),x=[],y=[],M=P(0,0,1).applyAxisAngle(P(0,1,0),-.59),S=new Map,T=[],_=(B,W)=>{const Y=S.get(B);Y?Y.push(W):S.set(B,[W])};for(let B=0;B<o.count;B+=3){const W=o.getX(B),Y=W>=t,nt=n.getY(W)+.256;if(Y?nt<.317||nt>.492:nt<.165||nt>.395)continue;h.fromBufferAttribute(n,W),d.fromBufferAttribute(n,o.getX(B+1)).sub(h),u.fromBufferAttribute(n,o.getX(B+2)).sub(h);const H=m.crossVectors(d,u).length();if(H<25e-8||Math.abs(m.normalize().dot(f.fromBufferAttribute(a,W)))<.72||(m.copy(h).addScaledVector(d,1/3).addScaledVector(u,1/3),_(ed(bn(m.x),bn(m.y),bn(m.z)),B),Y?nt<.36||nt>.478:nt<.22||nt>.354))continue;const et=Math.floor(H*(Y?8050:3260)+c());for(let rt=0;rt<et;rt++)T.push(B)}function w(B,W,Y){return m.fromBufferAttribute(n,B).sub(p),{s:m.dot(g)/E,t:m.dot(v)/A,a:W,b:Y}}let A=0,E=0,D=0,N=0,z=0;function R(B,W){const Y=o.getX(B),nt=o.getX(B+1),H=o.getX(B+2);if(Y>=t!==W||m.fromBufferAttribute(a,Y).dot(f)<.58)return;const et=m.fromBufferAttribute(n,Y).sub(p);if(Math.abs(et.dot(f))>.019||Math.abs(et.dot(g))>E+.012||Math.abs(et.dot(v)-.5*A)>.5*A+.012)return;let rt=[w(Y,1,0),w(nt,0,1),w(H,0,0)];for(const[dt,ut,lt]of _x)if(rt=bx(rt,dt,ut,lt),rt.length<3)return;const ct=l.pos.length/3,ot=(dt,ut)=>m.fromBufferAttribute(dt,Y).multiplyScalar(ut.a).addScaledVector(h.fromBufferAttribute(dt,nt),ut.b).addScaledVector(d.fromBufferAttribute(dt,H),1-ut.a-ut.b);for(const dt of rt){const{s:ut,t:lt}=dt;ot(a,dt).normalize(),m.addScaledVector(g,ut*.085).addScaledVector(v,.083*(lt-.5)).normalize(),l.normals.push(m.x,m.y,m.z),ot(n,dt);const Mt=D*(1-(1-lt)**1.4)-.0011*(1-lt)**2-51e-5*ut*ut*lt;m.addScaledVector(f,Mt).addScaledVector(g,N*lt*lt).addScaledVector(v,.0012*lt*lt);const It=r.getX(Y)*dt.a+r.getX(nt)*dt.b+r.getX(H)*(1-dt.a-dt.b),Rt=r.getY(Y)*dt.a+r.getY(nt)*dt.b+r.getY(H)*(1-dt.a-dt.b),Ft=l.add(m.x,m.y,m.z,It,Rt);Ft>=ct+2&&l.faces.push(ct,Ft-1,Ft),x.push(ut,lt,z),y.push(Number(W))}}for(const B of T){const W=o.getX(B),Y=o.getX(B+1),nt=o.getX(B+2),H=W>=t,et=Math.sqrt(c()),rt=et*c();p.fromBufferAttribute(n,W).multiplyScalar(1-et).addScaledVector(d.fromBufferAttribute(n,Y),et-rt).addScaledVector(u.fromBufferAttribute(n,nt),rt),f.fromBufferAttribute(a,W).multiplyScalar(1-et).addScaledVector(d.fromBufferAttribute(a,Y),et-rt).addScaledVector(u.fromBufferAttribute(a,nt),rt).normalize();const ct=m.copy(p).sub(e).dot(M),ot=p.y+.256;if(Math.abs(f.y)>.77||H&&(ct<-.035||ct<.001&&ot>.398))continue;const dt=(H?.28:.42)+c()*.14;if(v.set(H?M.x*dt:0,-1,H?M.z*dt:dt),v.addScaledVector(f,-f.dot(v)).normalize(),v.lengthSq()<.8)continue;v.applyAxisAngle(f,(c()-.5)*.32+.086*Math.cos(66*p.x+28*p.z)),g.crossVectors(v,f).normalize(),A=(.014+.014*c())*(H?.86:1.19)*(1-.38*b(.417,.48,ot)),E=A*(.15+.109*c()),D=A*(.058+.065*c()),N=A*(c()-.5)*.108,z=.03+.96*c();const ut=A*.55+.012,lt=p.clone().addScaledVector(v,.5*A);for(let Mt=bn(lt.x-ut);Mt<=bn(lt.x+ut);Mt++)for(let It=bn(lt.y-ut);It<=bn(lt.y+ut);It++)for(let Rt=bn(lt.z-ut);Rt<=bn(lt.z+ut);Rt++){const Ft=S.get(ed(Mt,It,Rt));if(Ft)for(const kt of Ft)R(kt,H)}}const F=P(),O=P();for(let B=0;B<o.count;B+=3){const W=o.getX(B),Y=o.getX(B+1),nt=o.getX(B+2),H=W<t,et=n.getY(W)+.256;if(H?et<.294||et>.356:et<.353||et>.408)continue;p.fromBufferAttribute(n,W);const rt=m.copy(p).sub(e).dot(M),ct=!H&&rt<-.038&&et<.376;if((H?Math.hypot(p.x-.006,et-.325)>.063||p.z>-.096:!ct&&(et<.36||rt<-.073))||(f.fromBufferAttribute(a,W).normalize(),f.y<(ct?-.996:-.89)||f.y>(H?.91:.64)))continue;d.fromBufferAttribute(n,Y).sub(p),u.fromBufferAttribute(n,nt).sub(p);const ot=Math.floor(m.crossVectors(d,u).length()*(H?139e3:ct?336e3:119e3)+c());F.set(f.z,0,-f.x).normalize();for(let dt=0;dt<ot;dt++){const ut=Math.sqrt(c()),lt=ut*c(),Mt=r.getX(W)*(1-ut)+r.getX(Y)*(ut-lt)+r.getX(nt)*lt,It=r.getY(W)*(1-ut)+r.getY(Y)*(ut-lt)+r.getY(nt)*lt;O.copy(p).addScaledVector(d,ut-lt).addScaledVector(u,lt).addScaledVector(f,-74e-5);const Rt=H?.006+.016*c()**1.6:ct?(.0067+.0105*c()**1.86)*(1-.53*b(.366,.377,et)):(.004+.01*c()**1.7)*(1-.46*b(.382,.408,et)),Ft=c()-.5,kt=(104e-6+c()**1.6*476e-6)*(ct?1.27:1),Ot=l.pos.length/3;for(const Jt of[0,.37,.724,1])for(const $t of Jt===1?[0]:[-1,1]){const he=kt*(1.03-.86*Jt)*$t+Rt*Ft*(.31*Jt*Jt+.216*Math.sin(Jt*4));m.copy(O).addScaledVector(F,he),l.add(m.x,m.y-68e-5*Jt,m.z,Mt+he*.82,It+.0016*Jt),l.normals.push(f.x,f.y,f.z),x.push(Ft+$t*2,Jt,H?-Rt-.04:-Rt),y.push(+!H)}l.quad(Ot,Ot+2,Ot+3,Ot+1),l.quad(Ot+2,Ot+4,Ot+5,Ot+3),l.faces.push(Ot+4,Ot+6,Ot+5)}}const G=n.count,I=bi([s,l.finish()]),k=new Float32Array(I.getAttribute("position").count*3);return k.set(x,G*3),I.setAttribute("vane",new We(k,3)),{full:I,hood:B=>B<G?B>=t:!!y[B-G]}}const sn=.59,Jn=Ai(-.004,-.256,0).multiply(ie(0,Math.PI-sn)),Ri=P(.0315,.397,.05).applyMatrix4(Jn),Sx=P(.035,.443,.127).applyMatrix4(Jn),tc=P(.035,.3931,.1481).applyMatrix4(Jn),_n=P(-.005,-.237,-.037),wx=P(.035,.403,.124).applyMatrix4(Jn);function Tx(){const s=new Me;for(let e=0;e<=9;e++){const i=e/9;for(let n=0;n<=12;n++){const a=n*Math.PI/6,r=.011*Math.sqrt(1-.986*i*i),o=s.add(r*Math.cos(a),r*.46*Math.sin(a)-.002*Math.sin(i*Math.PI),.027*i,0,0),l=.032+.017*Math.sin(a);n<=6?s.col.push(.098,.034,.031):s.col.push(l,l*.97,l*1.14),n&&e&&s.quad(o-14,o-13,o,o-1)}}const t=new Oe(s.finish(),new Ae({roughness:.58,vertexColors:!0,side:2}));return t.position.copy(P(.035,.399,.117).applyMatrix4(Jn)),t.visible=!1,t}const id=P(0,.048,-.022);function Ex(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=s.getAttribute("uv"),n=new Me,a=be(314),r=P(),o=P(),l=P(),c=P(),h=P();for(let d=0;d<24400;d++){const u=Math.floor(a()*t.count);r.fromBufferAttribute(t,u),o.fromBufferAttribute(e,u);const f=r.y+.256,p=(r.z-Ri.z)*Math.cos(sn)-(r.x-Ri.x)*Math.sin(sn),v=f>.367&&f<.425&&p>-.061;if(f<.072||f>.35&&p<-.04&&f<.494&&!v||o.y<-.7)continue;const g=f>.491&&Math.abs(r.x)>.037,m=17e-5+68e-5*a(),x=.0025+a()**2*(g?.01:v?.008:.007);l.copy(r).addScaledVector(o,-72e-5),c.set(o.z,0,-o.x).normalize().multiplyScalar(m),h.copy(l).addScaledVector(o,x*(.22+.42*a())),h.y+=x*(g?.65:-1),g&&(h.x+=Math.sign(r.x)*x*.65),h.z+=x*(g||v?.23:.51),v&&(h.x-=x*.23);const y=i.getX(u),M=i.getY(u),S=n.add(l.x-c.x,l.y,l.z-c.z,y-7e-4,M);n.add(l.x+c.x,l.y,l.z+c.z,y+7e-4,M),n.add(h.x,h.y,h.z,y,M+.0027),g?n.faces.push(S,S+1,S+2):n.faces.push(S,S+2,S+1);for(let T=0;T<3;T++)n.normals.push(o.x,o.y,o.z)}return n.finish()}function Ax(s){const t=s.meshes.owl.clone().applyMatrix4(Jn),e=Rc(Ex(t),Ri,.256),{full:i,firstHead:n}=Rc(t,Ri,.256),a=i.getIndex().count,r=Mx(i,n,Ri),o=r.full.getAttribute("position").count;return e.full.setAttribute("vane",new We(new Float32Array(e.full.getAttribute("position").count*3),3)),{full:bi([r.full,e.full]),hood:h=>h<o?r.hood(h):h-o>=e.firstHead,base:a}}const nd=new WeakMap;function Rx(s,t,e,i){const n=t+.256;if(i){const h=(s-Ri.x)*Math.cos(sn)+(e-Ri.z)*Math.sin(sn),d=(e-Ri.z)*Math.cos(sn)-(s-Ri.x)*Math.sin(sn),u=b(.466,.514,n)*b(.016,.046,Math.abs(h)),f=b(.386,.349,n)*b(-.104,-.093,d)*(.47+.53*b(.042,-.027,d));return f>0?[0,1-f,0,0,0,0,0,0,0,0,0,f]:[0,1-u,0,0,0,h<0?u:0,0,h>=0?u:0]}const a=b(.156,.093,n)*b(.074,.036,e),r=b(.19,.071,n)*b(.059,.13,e),o=(1-a)*(1-r)*Math.max(b(.056,.118,Math.abs(s)),b(.014,.126,e));if(n>.271){const[h,d,u,f]=Nu(n);return[h*(1-o),0,0,0,h*o,0,0,0,d,u,f]}const l=a*b(.052,.025,n)*b(-.039,-.084,e),c=[Math.max(0,1-a-r-o),0,s<0?a-l:0,r,o,0,s<0?0:a-l];return l&&(c[s<0?12:13]=l),c}class rl{constructor(t,e,i=!1){this.female=i;let n=nd.get(t);n||(n=Ax(t),nd.set(t,n));const{full:a,hood:r,base:o}=n,l=ki(t.maps.mantle,t.maps["mantle-n"],.56);i&&(this.random=be(9183),this.nextBlink=1.43,this.group.scale.set(1.104,1.061,1.079),l.color.setRGB(.968,.882,.825)),l.onBeforeCompile=c=>{c.uniforms.eyePoint={value:this.eye},c.uniforms.plumageWet=this.wet,c.uniforms.puff=this.throat,c.uniforms.pressure=this.pressure,c.uniforms.entrained=this.drag,c.uniforms.skull=this.skull,c.fragmentShader=`uniform float plumageWet;
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    // Avoid a hard line under the bill. Only the parted white feathers of
    // the illuminated throat catch light when the gular sac is distended.
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.79,.736,.651)*(.36+1.53*diffuseColor.g),gorget*.72);
    if (plume.z>0.) {
      float f=plume.y;
      float width=abs(plume.x);
      float fibre=83.*(f-width*.28)+plume.z*72.;
      float soft=1.-smoothstep(.67,3.,fwidth(fibre));
      float split=sin(fibre)+.53*sin(2.73*fibre+3.*width)+.45*sin(fibre*.39);
      float edge=1.-.27*pow(width,3.)-.22*smoothstep(.88,1.,f);
      if (edge+soft*.16*split<.673) discard;
      float sheen=(.82+.17*plume.z+.16*f)*(1.-.14*width*width);
      diffuseColor.rgb*=sheen+soft*(.088*split+.15*exp(-120.*width));
    }
    roughnessFactor-=.39*plumageWet;
    if(plume.z<0.) diffuseColor.rgb*=.928+.146*plume.y+.035*plume.x;
    if(plume.z<-.03){
      float silk=.47+.19*plume.y+.113*sin(-1907.*plume.z)+.056*plume.x;
      diffuseColor.rgb=mix(diffuseColor.rgb,silk*vec3(1.,.961,.883),smoothstep(.02,.82,gorget));
    }
    diffuseColor.rgb*=(1.-.32*plumageWet)*(1.-occlusion);
   `),c.vertexShader=`attribute vec3 vane;uniform vec4 pressure,entrained;uniform vec3 skull;varying vec3 plume; varying float anatomy,gorget,occlusion;uniform float puff;
`+c.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    plume=vane;
    anatomy=position.y+.256;
    float underBill=length(vec2(position.x-.006,(position.y-.06)*1.14));
    bool hood=skinIndex.x==1.||skinIndex.x==11.||skinIndex.x==5.||skinIndex.x==7.;
    float bib=dot(position.xz-vec2(-.00235,-.059),vec2(-.556,.831));
    gorget=hood ? puff*(1.-smoothstep(.359,.38,anatomy))*smoothstep(.057,.078,-bib) : puff*(1.-smoothstep(.023,.085,underBill))*smoothstep(.065,.118,-position.z)*(1.-smoothstep(.346,.373,anatomy));
    if(!hood) {
      transformed.z-=.015*gorget;
      transformed.x+=.157*position.x*gorget;
    } else transformed.y-=.004*gorget;
    // A cheek presses the tips against the near shoulder on the way
    // round. On the outside they lift away, revealing a darker layer.
    if(vane.z>0.) {
      float tip=vane.y*vane.y;
      float side=clamp(10.*position.x,-1.,1.);
      float close=side*sin(pressure.x);
      float wind=pressure.z;
      float lift=(.74+.52*vane.z)*tip;
      float movement=entrained.x*side+.56*entrained.y;
      float air=.23*sin(entrained.w*17.+31.*position.x+18.*position.z+vane.z*1.2);
      float near=hood ? -.28*close : close;
      float spread=.0041*(.21-near)+.006*movement+.0019*entrained.z;
      float flatten=wind*(.0019+.00076*pressure.w+.0007*air);
      transformed+=normal*lift*(spread*(1.-wind)-flatten);
      transformed.x+=lift*(.009*entrained.x-.0014*close);
      transformed.z+=lift*(hood?.002-.002*close:.0022*pressure.w);
      transformed.y+=lift*((hood?-.0051:-.0014)*(1.-wind)+.0017*movement);
    }
   `).replace("#include <skinning_vertex>",`
    #include <skinning_vertex>
    if(hood && vane.z>0.){
      // Slip aft along the airflow even if the bird looks off-axis.
      transformed.y+=.003*pressure.z*vane.y;
      transformed.z+=.009*pressure.z*vane.y*vane.y;
    }
    float chin=hood ? smoothstep(.035,.065,-bib)*(1.-smoothstep(.367,.381,anatomy)):0.;
    if(chin>0.) {
      // Short overlapping lobes under the beak break up the lower edge
      // of the disc. Their folds stay with the skin when the head turns.
      float u=dot(position.xz,vec2(.831,.556));
      float scallop=.53*sin(164.*u+1.9)+.28*sin(487.*u+2.3)+.19*sin(756.*u);
      transformed.y+=.00294*scallop*chin;
    }
    if(vane.z<-.03) {
      // Loose white tips spread out over the inflated throat. Roots
      // stay on the breast as the head turns and the bill rises.
      float f=vane.y;
      float feather=-vane.z-.04;
      float skew=.39*sin(feather*3163.);
      vec3 flow=vec3(position.x*8.+skew,-.57+.36*gorget,-.12-.57*gorget);
      flow.y-=.29*f;
      transformed+=flow*feather*f*(.196+.87*gorget);
    }else if (vane.z<0.) {
      float f=vane.y;
      float folded=1.-smoothstep(-1.19,-.26,pressure.y);
      float lean=max(folded,clamp(pressure.z+.34*puff,0.,1.));
      float skew=sin(-4934.*vane.z)*.55;
      vec3 outwards=normalize(objectNormal);
      // At the sides of the bill the facial disc frames the chin.
      // Sweep toward the cheeks and tuck under, then roll onto the
      // shoulder instead of leaving a straight row of downward tips.
      float facial=smoothstep(.006,.064,-bib);
      float across=dot(position.xz-vec2(-.005,.0),vec2(.831,.556));
      float spread=clamp((across+.032)*27.,-1.,1.);
      vec3 left=vec3(cos(pressure.x),0.,sin(pressure.x));
      vec3 fall=vec3(.41*entrained.x+skew*.47,-.92+.72*lean+facial*.4,.27+.81*lean);
      fall+=left*spread*facial*(.768+.17*skew+.34*f);
      fall.y+=skew*.273-.22*sin(2.6*f);
      vec3 comb=normalize(fall-.83*dot(fall,outwards)*outwards);
      float close=outwards.x*sin(pressure.x);
      float flex=(.34-.19*close-.18*pressure.z+.11*skew)*(1.-1.15*f)+.063*entrained.z;
      comb.x+=skew*.11*sin(4.6*f+skew*13.);
      vec3 curls=vec3(skew*.41+.38*entrained.x,-.925+.39*lean+.25*skew,.116+.97*lean);
      curls+=left*spread*(.18+.24*skew+.21*f);
      comb=mix(comb,curls,chin*(1.-.67*pressure.z));
      flex+=chin*(.19+.101*skew-.18*f);
      comb+=chin*vec3(.155*skew*sin(f*4.1+skew*8.),-.15*sin(f*4.7+skew*19.),.17*skew);
      transformed+=(-vane.z*f)*(1.-.76*folded)*(comb*(1.-.23*close)+outwards*flex);
    }
    float radius=length(transformed-skull);
    occlusion=hood ? .21*(1.-smoothstep(.332,.391,anatomy)) :
      .36*(1.-smoothstep(.086,.132,radius))*smoothstep(.244,.332,anatomy);
    occlusion*=1.-.7*gorget;
   `),c.fragmentShader=`varying vec3 plume;varying float anatomy,gorget,occlusion;uniform vec3 eyePoint;
`+c.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(anatomy>.121&&distance(cameraPosition,eyePoint)<.001)discard;
   `),c.uniforms.sunDir=e.sunDir,c.uniforms.rimLight=e.keyLight,c.fragmentShader=`uniform vec3 sunDir, rimLight;
`+c.fragmentShader,c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
    float fringe=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.2);
    float scattering=pow(max(.0,dot(normalize(-vViewPosition),mat3(viewMatrix)*sunDir)),3.);
    outgoingLight+=rimLight*diffuseColor.rgb*fringe*(.1+1.76*scattering);
    #include <opaque_fragment>
   `)},this.body=new xs(a,l,14,(c,h,d,u)=>Rx(c,h,d,r(u))),this.full=a,this.distant.setIndex(a.getIndex());for(const[c,h]of Object.entries(a.attributes))this.distant.setAttribute(c,h);this.distant.setDrawRange(0,o),this.wings=new mo(t,this.wet),this.eyes=new Iu(e,Jn),this.body.joints[1].add(this.eyes.group,this.jaw),this.group.add(this.body.mesh,this.wings.group)}female;group=new ke;gaze=0;tilt=0;eye=P();claws=P();bill=P();inside=P();catchPoint=P();jaw=Tx();body;wings;eyes;age=0;nextBlink=3.48;random=be(2258);roll=0;preen=0;wet={value:0};hinge=0;display=0;throat={value:0};initialized=!1;bearing=0;perch=new Fu;neck=new ku;azimuth=new Ga;elevation=new Ga;impact=1;listenFor=0;stroke=null;pressure={value:new Te};drag={value:new Te};skull={value:P()};full;distant=new li;aloft=!1;landingOffset=P();push;get takingOff(){return this.push?this.group.position:void 0}pitch=0;bank=0;get landing(){return this.aloft||this.impact>=.48?void 0:{time:this.impact,offset:this.landingOffset}}get gazeBearing(){return this.bearing+this.gaze}detail(t,e){const i=t.position.distanceTo(this.eye)*Math.tan(t.fov*Math.PI/360);this.body.mesh.geometry=i<(e?1.24:2.8)?this.full:this.distant}resetPose(){this.initialized=this.aloft=!1,this.age=0,this.nextBlink=this.female?1.43:3.48,this.random=be(this.female?9183:2258),this.display=this.throat.value=0,this.perch.reset(0,0),this.neck.reset(),this.azimuth.reset(),this.elevation.reset(),this.impact=1,this.push=void 0,this.listenFor=0,this.stroke=null,this.landingOffset.set(0,0,0),this.preen=this.pitch=this.roll=this.bank=0}update(t,e,i,n){const a=e.time;this.age+=n,t.flying?!this.aloft&&this.initialized&&i.looseWing===void 0&&t.spread<.86&&(this.push={from:this.group.position.clone(),feet:[2,6].map(Z=>_n.clone().applyMatrix4(this.body.joints[Z].matrix).applyMatrix4(this.group.matrix)),time:0},this.landingOffset.set(0,0,0)):this.push=void 0,this.push&&(this.push.time+=n)>=.146&&(this.push=void 0);const r=this.push,o=r?b(0,.032,r.time)*b(.126,.036,r.time):0;if(t.flying){const{phase:Z,beating:tt,bank:pt,spread:vt,flare:xt,alpha:Nt,dive:jt,tuck:gt}=t,Wt=Math.max(vt,(this.stroke?.spread??0)*Math.exp(-12*n));this.stroke={phase:Z,beating:tt,bank:pt,spread:Wt,flare:xt,alpha:Nt,dive:jt,tuck:gt}}else if(this.stroke&&this.stroke.spread>.035){const Z=this.stroke,tt=Math.exp(-13*n);Z.phase=(Z.phase+n*3.68*Math.exp(-13*(this.aloft?0:this.impact)))%1,Z.beating*=tt,Z.flare*=Math.exp(-7.1*n),Z.tuck*=tt,Z.bank*=tt,Z.dive*=tt,Z.alpha*=tt;const pt=tl*n;Z.spread=Math.min(Z.spread,Z.spread*Math.exp(-pt)+t.spread*pt)}else this.stroke=null;const l=this.stroke??t;this.wet.value=e.wet;const c=this.preen=ne(this.preen,i.preen??0,9,n),h=b(.04,.96,t.spread+.36*l.tuck),d=h*(1-.39*l.flare),u=i.listening?1:0;this.listenFor=u?this.listenFor+n:0;const f=i.gulp??0,p=i.gape??0;this.jaw.visible=p>.003,this.jaw.rotation.set(.16+.69*p,Math.PI-sn,0,"YXZ");const v=i.call,g=i.settle??0,m=i.bow??0,x=t.flying?0:i.display??+(v>.055),y=this.display=ne(this.display,x,x?13.3:t.flying?17:3.5,n);this.throat.value=ne(this.throat.value,.73*v+.27*y+.83*f,32,n);const M=y*(this.female?.45:1)*(1-g)*(1-m),S=i.offering??0,T=b(0,.127,S)*(1-b(.174,.288,S)),_=i.walk??b(.24,.52,S)*(1-b(.787,1,S)),w=i.sharing?b(.396,.492,S)*b(.831,.742,S):b(.423,.531,S)*(1-b(.696,.796,S)),A=_>0&&_<1&&!t.flying?[Jh(_,!1,i.outlying),Jh(_,!0,i.outlying)]:null,E=A?(A[0].lift+A[1].lift)*.008:0,D=i.outlying?.102:.389,N=i.walkBearing??(i.walk!==void 0?-.393:i.outlying?t.perch?.angle??0:i.sharing?-.213:-.108),z=this.female?a*.93+.721:a,R=Math.sin(z*2.18)+.28*Math.sin(z*4.5+.48),F=.0045*R*(1-d),O=l.beating*(1-l.tuck)*h,G=O*(.008*Math.sin(l.phase*Vt-.42)+.0013*Math.sin(l.phase*Vt*2-.81)),I=this.bearing,k=this.perch;if(t.flying){const Z=Yt(t.heading-this.bearing);!this.initialized||Math.abs(Z)<.035?this.bearing=t.heading:this.bearing=Yt(this.bearing+ne(0,Z,18,n)),this.aloft||k.reset(this.bearing,0)}else this.initialized?this.aloft&&k.reset(this.bearing,this.gaze):k.reset(t.heading,$(Yt(i.bearing-t.heading),-2.04,2.04)),k.update(i.bearing,h>.5?k.bearing:i.stance,n),t.heading=this.bearing=k.bearing;const B=-this.bearing;this.impact+=n,this.aloft&&!t.flying&&(this.impact=0,this.azimuth.reset(),this.landingOffset.copy(this.group.position).sub(P(t.x,t.y,t.z)).clampLength(0,.67));const W=b(0,.097,this.impact)*(1-b(.097,.351,this.impact))*(t.flying?0:1);this.aloft=t.flying,this.bank=t.flying?t.bank:ne(this.bank,0,16,n),this.pitch=t.flying?t.pitch:ne(this.pitch,0,16,n),this.group.rotation.set(this.pitch,B,-this.bank,"YXZ"),this.landingOffset.multiplyScalar(Math.exp(-17*n)),this.group.position.set(t.x-_*D*Math.cos(N),t.y+G+E,t.z-_*D*Math.sin(N)).add(this.landingOffset),r&&(this.group.position.lerp(r.from,b(.146,.008,r.time)),this.group.position.y-=.029*o),this.hinge=ne(this.hinge,-1.26*d-.865*o-.017*O*Math.cos(l.phase*Vt-.21)-Math.min(1.24,1.023*g+.87*m)-.89*T-(.33+.209*(i.small??0))*w-.067*W-.039*v-.604*M-.108*u*(1-d)-.078*c-F,20+15*o,n),this.initialized||(this.hinge=-1.26*d-Math.min(1.24,1.023*g+.87*m));const Y=b(.51,1,g)*(1-b(.04,.62,m)),nt=Ai(k.shift,-.043*T-k.dip-.122*g-.006*Y-.031*W,.045*T+.027*g-.106*Y).multiply(ie(this.hinge,0,.006*Math.sin(a*.75)*(1-d)-k.shift*1.2)).multiply(ei(1-.104*d+.126*g,1+.12*d+F,1-.306*d+F+v*.065+.12*g));this.body.set(0,nt);const H=b(.07,.61,l.spread+l.tuck*.4),et=nt.clone().multiply(we(id,ei(1-.245*H+c*(.069+.02*Math.sin(a*8.3)),1-.219*H,1-.652*H),id.clone().add(P(0,0,.072*H))));et.premultiply(Ai(0,-.012*O*Math.sin(l.phase*Vt+.12),.005*O*Math.cos(l.phase*Vt))),this.body.set(4,et);const rt=$(Yt(i.bearing-this.bearing),-2.31,2.31),ct=h>.5?24:u?30:23;if(this.initialized||(this.gaze=rt,this.tilt=i.pitch,this.initialized=!0),t.flying){const Z=this.gaze-Yt(this.bearing-I);this.gaze=this.azimuth.update($(Z,-2.31,2.31),rt,ct,7.6,n)}else this.gaze=k.gaze;this.tilt=this.elevation.update(this.tilt,$(i.pitch,-1.24,.85),ct,6.4,n);const ot=(.012+.111*u)*(1-d),dt=this.tilt+.097*f-1.36*T-.481*w+.011*Math.sin(a*1.4)+.036*v+.037*y,ut=this.neck.follow(this.gaze,dt,n),lt=this.listenFor%4.71,Mt=u?b(.085,.31,lt)-1.78*b(.77,1.02,lt)+.78*b(1.42,1.76,lt):.47*Math.sin(a*.94+.24)+.37*Math.sin(1.66*a+.13);this.roll=ne(this.roll,ot*Mt-.028*t.bank-.138*ut.turn,12,n);const It=P(0,-.132,-.021),Rt=pu(t,this.hinge*h,h),Ft=P(0,Rt.y-.076*g,Rt.z+.011*g),kt=ei(Rt.width,Rt.length-.723*g,Rt.depth),Ot=r?b(.087,.044,r.time):0;Ot&&this.group.updateMatrix();const Jt=(Z,tt)=>{if(t.flying)return Z;const pt=ie(0,this.bearing-tt.bearing);return tt.lift>0&&pt.multiply(we(_n,ie(tt.lift*5),_n.clone().add(P(0,tt.lift,0)))),pt.multiply(Z)},$t=i.prey,he=$t?.hold??0,Re=$t?.depth??0,ge=Re>.06,Ie=(Z,tt)=>{if(A){const Nt=A[tt<0?0:1],jt=D*(_-Nt.position),gt=N-this.bearing;Z.premultiply(Ai(Math.cos(gt)*jt,Nt.lift*.029-E,Math.sin(gt)*jt))}const pt=tt>0||ge?he:0,vt=h*(1-t.feet);if(pt){const Nt=Re*.82*pt*(1-h),jt=vt*pt;if(jt>0){const gt=ei(.92,ge?1.21:1.09,.935),Wt=we(It,ie(.32).multiply(gt),Ft);for(let Qt=0;Qt<16;Qt++)Z.elements[Qt]+=(Wt.elements[Qt]-Z.elements[Qt])*jt}Z.premultiply(Ai(-tt*(ge?.014+.0066*h:.009)*pt,Nt,-.026*pt*(1-h)))}if(r&&Ot){const jt=r.feet[tt<0?0:1].clone().applyMatrix4(this.group.matrix.clone().invert()).sub(_n.clone().applyMatrix4(Z)).multiplyScalar(Ot);Z.premultiply(Ai(jt.x,jt.y,jt.z))}const xt=-pt*(.24+.61*h);return this.body.set(tt<0?12:13,Z.clone().multiply(we(P(0,-.228,-.054),ie(xt)))),Z},q=Ie(Jt(we(It,ie(Rt.angle).multiply(kt),Ft.clone()),k.left),-1);this.body.set(2,q);const Ke=T*($t?.pick?1-$t.pick:1),Ce=Ie(Jt(we(It,ie(Rt.angle+.68*Ke).multiply(kt),Ft.add(P(0,Ke*.057,-.028*Ke))),k.right),1);this.body.set(6,Ce),this.catchPoint.set(.047,_n.y,_n.z-.016).applyMatrix4(Ce),ge&&this.catchPoint.lerp(P(-.047,_n.y,_n.z-.016).applyMatrix4(q),.5),this.catchPoint.y-=Re*(ge?.35-.044*h:.35);const fe=Ri.clone().applyMatrix4(nt),St=b(-.07,-1.14,dt)*(1-d)*(1-c)*(1-g)*(1-T),Ze=(.012*Math.sin(this.gaze)+.039*ut.turn)*(1-d*.61),Kt=.094*St+.006*ut.motion;fe.y+=-.022*d-.023*T+.00147*R*(1-d)-v*.006-.006*ut.motion+.024*St-.87*G,fe.x+=Ze+Kt*Math.sin(this.gaze),fe.x+=.017*u*Mt+.044*c,fe.y-=(i.small??0)*w*.027+c*(.047-.008*Math.cos(a*9.4)),fe.z-=.014*d-.036*T+.01*u+Kt*Math.cos(this.gaze),fe.z+=.012*(1-Math.cos(this.gaze))*(1-d);const U=ie(-this.pitch,0,this.bank,"ZXY").multiply(ie(dt-.058*d,-this.gaze,this.roll)).multiply(ie(0,sn));if($t?.pick){const Z=this.catchPoint.clone().add(P(ge?-.012:-.026,.38*$t.depth+.014*$t.tug,ge?-.043:-.015)),tt=tc.clone().sub(Ri).applyMatrix4(U);fe.lerp(Z.sub(tt),$t.pick)}if(i.touch){this.group.updateMatrix();const Z=i.touch.point.clone().applyMatrix4(this.group.matrix.clone().invert()),tt=tc.clone().sub(Ri).applyMatrix4(U);fe.lerp(Z.sub(tt),i.touch.weight)}const C=we(Ri,U,fe);this.body.set(1,C);const j=O*Math.max(0,-Math.sin(l.phase*Vt+.23));this.pressure.value.set(this.gaze,dt,d,j),this.drag.value.set(ut.turn,ut.nod,ut.motion,a),this.skull.value.copy(fe),this.neck.pose(this.body,8,Ri,nt,fe,d,y,j,St);const mt=d*(.79+.15*t.tuck+.06*O),ft=$(ut.turn*.73+.085*this.gaze,-.32,.32),yt=ie(-.35*mt-.31*y-.69*dt-.36*ut.nod,ft,-.069*this.gaze-.026*Mt*u).multiply(U).multiply(ei(.854,.86,.854));this.body.set(11,we(Ri,yt,fe.clone().add(P(-.008*ft,.002*mt+.004*ut.motion,.024*mt+.021*y))));for(const Z of[-1,1]){const tt=P(.034-.052*Z,.473,.072).applyMatrix4(Jn),pt=.179+.21*g+.255*y+.044*R+Z*(.19*ut.turn+.065*Mt*u)-.071*u+.19*ut.motion,vt=(1-d)*pt+d*(1.29+.092*O*Math.cos(l.phase*Vt-.37)),xt=ie(vt,Z*(.07-.22*d),-Z*(.046+.09*d+.164*y)+.2*ut.turn).multiply(ei(1,1-.28*d-.083*g-.112*y,1));this.body.set(Z<0?5:7,C.clone().multiply(we(tt,ie(0,-sn).multiply(xt).multiply(ie(0,sn)))))}const _t=!t.flying&&this.stroke?this.impact:void 0,at=_t===void 0?d:Math.max(d,b(.03,.65,t.spread)*(1-.39*l.flare)),ht=Ai(k.shift,-.026*at-.031*T-k.dip-.104*g,.036*T+.045*g-.106*Y).multiply(ie(-1.21*at-.78*T-.26*w-1.08*g-.61*m-.88*M)).multiply(ei(1-.36*at,1-.34*at,1-.37*at));this.body.set(3,ht),this.age>this.nextBlink+.18&&(this.nextBlink=this.age+2.93+this.random()*12);const bt=this.age-this.nextBlink,V=b(-.066,-.006,bt)*(1-b(.011,.107,bt));this.eyes.update(1-e.sunlight+.31*e.dusk+.15*u,Math.max(V,.43*ut.motion*(1-t.beating),i.eyelids??0,.69*c,b(0,.18,i.startle??0)),i.resting),this.wings.update(l,a,i.looseWing,nt,_t,ht),this.group.updateMatrix(),this.claws.copy(_n).applyMatrix4(Ce).applyMatrix4(this.group.matrix),this.bill.copy(tc).applyMatrix4(C).applyMatrix4(this.group.matrix),this.inside.copy(wx).applyMatrix4(C).applyMatrix4(this.group.matrix),this.catchPoint.applyMatrix4(this.group.matrix),this.eye.copy(Sx).applyMatrix4(C).applyMatrix4(this.group.matrix)}}let ec;function Cx(){if(ec)return ec;const s=be(71903),t=new Me;for(let e=0;e<3490;e++){const i=e>=1560,n=(i?132:158)*Math.sqrt(s()),a=s()*Vt,r=n*Math.sin(a),o=n*Math.cos(a)+16,l=a+(s()-.5)*(n>113?1.53:6.24),c=s()*Vt,h=3.76*(s()-.5),d=s(),u=s()**3,f=i?-1.5+d*4.1:-5.4+d*6.9,p=i?6.5+s()*32:13+s()*58,v=i?.055+.37*s()**1.7:.39+s()**2*1.62,g=(.23+s()*.6+u*2.5)*(s()<.5?-1:1),m=(i?5:8)+Math.round(6*u),x=.069+s()*.046,y=i&&s()<.06,M=new Xt().setHSL(x,y?.098:.21+s()*.23,(i?.28:.22)+s()*.23+.095*d+(y?.118:0)),S=s()*.54,T=s()*.97;let _=r-Math.cos(l)*p*.43,w=o-Math.sin(l)*p*.43;for(let A=0;A<=m;A++){const E=A/m,D=l+g*(E-.5)+.29*Math.sin(c+4.6*E),N=.68*Math.sin(c+h*E)+.29*Math.sin(6.1*E+c),z=Math.sin(D),R=Math.cos(D);A&&(_+=R*p/m,w+=z*p/m);const F=b(93,179,Math.hypot(_,w)),O=f+F*11+(.84+1.78*u)*Math.sin(c+5.51*E)+u*1.63*E*E,G=v*(.82+.21*Math.sin(c+6*E))*(1-.89*E**5);for(const I of[-1,0,1]){const k=I*G,B=k*Math.cos(N),W=k*Math.sin(N)+(I===0?.29*G:0),Y=t.add(_-z*B,O+W,w+R*B,S+E*.43,T+I*.0021),nt=(.49+.64*d)*(.87+.13*Math.sin(Math.PI*E))*(I===0?1.17:I===1?.95:.79);t.col.push(M.r*nt,M.g*nt,M.b*nt),A&&I>-1&&t.quad(Y-4,Y-3,Y,Y-1)}}}return ec=t.finish()}class Px{contacts=Array.from({length:8},()=>new Te);p=P();index=0;object;constructor(t){const e=new Ae({side:2,roughness:.94,vertexColors:!0});e.onBeforeCompile=i=>{i.uniforms.pressure={value:this.contacts},i.uniforms.bast={value:t.maps.cedar};const n=`centroid varying float lightGap; centroid varying vec2 layer;
`,a=r=>r.replace("varying","centroid varying");i.vertexShader="uniform vec4 pressure[8];"+n+i.vertexShader.replace("#include <color_pars_vertex>",a(le.color_pars_vertex)).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        layer=uv;
        float weight=0.;
        for(int i=0;i<8;i++){
          vec4 p=pressure[i];
          vec2 delta=(position.xz-p.xy)*p.z;
          float d=dot(delta,delta);
          weight=max(weight,(1.-smoothstep(.03,1.,d))*p.w);
        }
        lightGap=(1.-.781*weight)*( .64+.38*smoothstep(-2.5,3.1,position.y));
        transformed.y-=max(0.,position.y-1.04)*weight;`),i.fragmentShader=n+`uniform sampler2D bast;
`+i.fragmentShader.replace("#include <color_pars_fragment>",a(le.color_pars_fragment)).replace("#include <color_fragment>",`
        #include <color_fragment>
        diffuseColor.rgb*=.48+1.73*texture2D(bast,layer).rgb;`).replace("#include <opaque_fragment>",`outgoingLight*=lightGap;
#include <opaque_fragment>`)},this.object=se(Cx(),e,!1),this.object.scale.setScalar(.001)}clear(){this.index=0;for(const t of this.contacts)t.w=0}load(t,e,i,n){this.p.copy(e).applyMatrix4(t.matrix).multiplyScalar(1e3);const a=Math.abs(t.scale.x)*1e3,r=Math.max(0,this.p.y-n*a),o=1-b(0,37*a,r);this.contacts[this.index++].set(this.p.x,this.p.z,1/(i*a+.34*r),o)}}function Cc(){const s=new Wc(.008,4),t=s.getAttribute("position"),e=new We(new Float32Array(t.count*3),3);for(let n=0;n<t.count;n++){const a=t.getX(n)/.008,r=t.getY(n)/.008,o=t.getZ(n)/.008,l=Math.sin(11*a+5.8*o+1.64*r+Math.sin(6*r)),c=Math.sin(39*a+16*o-5*r)*Math.sin(14*r-24*o),h=.73+.31*r+.093*l,d=.11*c-.235*l*l;t.setXYZ(n,.008*(a*h+.27*r*r+.126*Math.sin(3*r+o)),.008*r*(1.75+d*(1-r)*.93),.0069*(o*(.91-.28*r)+.121*l+.07*c));const u=.71+.24*l+.11*c,f=b(-.37,-.95,r)*(.78+.185*c);e.setXYZ(n,u*it(.227,.275,f),u*it(.081,.19,f),u*it(.057,.164,f))}s.setAttribute("color",e),s.computeVertexNormals();const i=se(s,new Ae({vertexColors:!0,roughness:.73}));return i.visible=!1,i}const Lx=P(0,1,0),Dx=P();class Ix{catches;pieces=[Cc(),Cc()];pinned=P();bearing=0;remains;previous;lastTime=-1;event=-1;visibleStores=0;constructor(t,e){this.catches={mouse:new Fr(e,"mouse"),vole:new Fr(e,"vole"),rabbit:new Fr(e,"rabbit")},t.add(...this.pieces,...Object.values(this.catches).map(i=>i.mesh))}bite(t,e,i,n,a,r){if(n>=1)return;const o=this.pieces[t];o.visible=!0,o.position.copy(e).lerp(i,n),o.scale.setScalar(a),o.rotation.set(-.32+.44*n,-r,.13-.26*n)}handoff(t,e,i,n){const a=t.offering,r=t.brood,o=r.sharing;for(let l=0;l<=(o?1:0);l++){const c=i[l?1-r.recipient:r.recipient],h=a-(o?l?.148:-.026:0);if(!c.mesh.visible||a<=.128||h>=.699)continue;const d=b(.509,.566,h),u=e.bill.clone();o&&u.addScaledVector(P(Math.cos(t.bird.heading),-.13,Math.sin(t.bird.heading)),(l?1:-1)*.0042*(1-d)),u.lerp(c.beak,d),this.bite(l,u,c.inside,b(.56,.682,h),n==="rabbit"?1.04:.79,t.bird.heading)}}detail(t,e){for(const i of Object.values(this.catches))i.detail(t,e)}rest(t,e){const i=this.catches[t.kind],{point:n,heading:a,base:r,removed:o}=t;i.update({point:n,heading:a,airborne:0,velocity:Dx,eaten:0,bill:0,inside:n,tug:0,floor:r,removed:o},e)}update(t,e,i,n){const a=t.air.time,r=t.bird,o=t.offering,l=t.brood,c=t===this.previous?a-this.lastTime:-1;(c<0||t.air.skipping)&&(this.event=-1,this.remains=void 0),this.previous=t,this.lastTime=a;const h=n?.delivery,d=t.practice,u=d&&d.time>=un&&d.time<3.49?d:null,f=t.young.find(I=>I.hunting?.stage==="eat"&&I.hunting.caught),p=f?.hunting,v=t.carry??t.meal?.kind??u?.kind??p?.target.species??(t.feeding?l.servingPrey:null)??h?.kind,g=this.remains,m=g&&!v&&!l.serving&&!t.air.skipping&&ae(r).distanceToSquared(g.point)<100?g:void 0,x=l.serving>0&&!!l.servingPrey&&l.cache>l.cachedBefore;this.visibleStores=m?.cached??(x?l.cachedBefore:l.cache);const y=t.air.skipping?null:v??m?.kind;this.pieces.forEach(I=>I.visible=!1);for(const I of Object.values(this.catches))I.kind!==y&&(I.mesh.visible=!1);if(!v||t.air.skipping){m?this.rest(m,c):this.remains=void 0;return}this.remains=void 0;const M=e.catchPoint.clone(),S=e.inside.clone(),T=qa[v],_=P(r.vx-t.air.wind.x,r.vy,r.vz-t.air.wind.z);let w=r.heading,A=r.flying?b(.046,.165,r.airTime):0,E=r.flying?Be(M.x,M.z):r.y-jn,D=0,N=0,z=0,R=0,F=!1;const O=(I,k)=>{M.lerp(I,k),D=Math.max(D,k)},G=I=>{(c<0||Math.abs(I-this.event)>.02||a-I<.11)&&(this.pinned.copy(M),this.bearing=w,this.event=I),M.copy(this.pinned),w=this.bearing};if(t.meal){const I=fu(t.meal,a);t.meal.fromCache&&(M.copy(ae(ps(l.cache))),E=M.y-T*.43),z=I.pull,v==="rabbit"?(G(t.meal.start),R=I.eaten,M.addScaledVector(P(.138,0,.018).applyAxisAngle(Lx,-w),I.release),F=!0,I.portion>0&&this.bite(0,e.bill,S,I.swallow,1.14,w)):(N=I.eaten,O(e.bill,1-I.hold))}else if(!t.carry&&(u||p?.caught)){const I=u?u.child:t.young.indexOf(f),k=i[I],B=u?u.time-un:p.age*.82,W=u?Rn(u,un):p.caught;E=W.y,w=t.young[I].heading,A=0,M.copy(ae(W)).add(P(0,T*.51,0)),O(k.beak,b(.12,.326,B)),S.copy(k.inside),N=b(.375,.879,B)}else if(!t.carry&&(t.feeding||h)){const I=i[l.recipient];if(l.divided)G(a-o*ms),z=b(.092,.136,o)*b(.195,.144,o),this.handoff(t,e,i,v),R=b(.129,.36,o),F=!0;else if(h?.fromCache||O(e.bill,b(.122,.173,o)),h&&n){const k=n.mate,B=h.age;if(h.fromCache){M.copy(ae(ps(l.cache))),E=M.y-T*.43,A=0,w=2.2;const Y=h.drop;if(Y){const nt=$(.097+.34*Y.from.distanceTo(M),.16,.39),H=$((a-Y.at)/nt);M.lerp(Y.from,1-H),M.y+=4.905*nt*nt*H*(1-H),E=Math.min(E,M.y-T*.42),w=it(Y.heading,w,H),D=Y.held*(1-b(0,.76,H))}}const W=h.fromCache?b(1.48,1.84,B):t.feeding?b(2.34,2.64,B):1;if(O(k.bill,W),S.lerp(k.inside,W),w=it(w,2.2,W),A*=1-W,!l.hatched&&v!=="rabbit")N=b(2.83,4.18,B);else{const Y=b(3.061,3.325,B);M.lerp(h.spot,Y),D*=1-Y,E=it(E,h.spot.y-.46*T,Y),z=h.pull,R=l.hatched>1?.5*b(3.72,4.44,B)+.5*b(5.85,6.6,B):b(3.72,4.66,B),F=!0}}else if(I){const k=b(.514,.576,o);M.lerp(I.beak,k),S.lerp(I.inside,k),N=b(.581,.861,o)}else{const k=b(.52,.574,o),B=ps(l.cachedBefore);M.lerp(ae(B),k),E=it(E,B.y-T*.42,k),D*=1-k,R=b(.551,.737,o)*.32,F=!0}}if(R>0||z>0){const I=b(0,.24,R);M.y=it(M.y,E+T*(.47-.168*R),I)+T*.064*z}if(F&&R>.24){const I=!t.meal&&!h&&l.recipient<0?l.cachedBefore:void 0;this.remains={kind:v,point:M.clone(),heading:w,base:E,removed:R,cached:I}}this.catches[v].update({point:M,heading:w,bill:D,airborne:A,floor:E,velocity:_,eaten:N,inside:S,tug:z,removed:R},$(c,-1,1))}}const sd=new Map;function Fx(s){const t=sd.get(s);if(t)return t;const e=be(5151+s),i=256,n=128,a=new Uint8Array(i*n*4),r=new Uint8Array(i*n*16);for(let h=0;h<i*n;h++){const d=h%i/i,u=Math.floor(h/i)/n,f=Math.cos(d*Vt)*Math.cos((u-.5)*Math.PI),p=Math.sin(d*Vt)*Math.cos((u-.5)*Math.PI),v=Math.sin((u-.5)*Math.PI),g=Ne(f*3+s+4*v,p*3-1.7*v),m=b(.57,1.06,g*.78+.36*Ne(f*32+v*35,p*38+v*12)+e()*.22),x=e(),y=x>.999?.24*e():0,M=238+g*7+7*(x-.5)+Ne(f*36+v*29,p*32+v*11)*2,S=(m*.21+y+b(.15,.86,-f)*.048)*(.48+.52*e());a.set([M-S*126,M-4-S*187,M-12-S*202,255],4*h)}for(let h=0;h<r.length;h++){const d=e(),u=d<.012?69:0;r[h]=93+d*88-u}const o=new Qs(a,i,n);o.colorSpace=Ei;const l=new Qs(r,4*i,4*n,1028);for(const h of[o,l])h.wrapS=1e3,h.magFilter=1006,h.generateMipmaps=!0,h.minFilter=1008,h.needsUpdate=!0;const c=new Ae({map:o,bumpMap:l,bumpScale:45e-6,roughness:.79,vertexColors:!0,side:2});return sd.set(s,c),c}function Nx(s,t){const e=new ui({transparent:!0,depthWrite:!1,side:2,vertexShader:"varying vec2 coord;void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord;void main(){float r=dot(coord,coord);gl_FragColor=vec4(.012,.006,.002,.73*(1.-smoothstep(.02,1.,r)));}"}),i=se(new Pn(s,t),e,!1);return i.rotation.x=-Math.PI/2,i}const ol=23.2,Uu=28.8,En=160,Di=27,wn=s=>Vt*s/En;function Gs(s,t,e=0){const i=(ol-e)*Math.cos(t)*(1+.061*Math.sin(t));return P((Uu-e)*Math.sin(t),Math.cos(s)*i,Math.sin(s)*i)}function kx(s){const t=be(487+s),e=[],i=[0];for(;i.at(-1)<En;)i.push(Math.min(En,i.at(-1)+1+Math.floor(5*t())));const n=i.map(()=>.248+.127*(t()-.5));n[n.length-1]=n[0];let a=0;for(let r=0;r<En;r++){r>=i[a+1]&&a++;const o=wn(r),l=Math.cos(o),h=it(n[a],n[a+1],(r-i[a])/(i[a+1]-i[a]))+.058*Math.sin(o*3+s)+.029*l+.034*(t()-.5),d=1-b(3,13,Math.abs(r-43));e[r]=it(.243,h,b(.4,5,Math.abs(r-Di)))-.238*d}return e}function Ux(s,t){const e=s-Di,i=1-b(e>0?17:9,e>0?22:14,Math.abs(e)),n=t?.079+.038*Math.sin(e*1.1+.8):.071+.046*Math.cos(e*.83+.1);return i*(n+.012*(1-b(0,3,Math.abs(e)))+.041*b(7,12,e))}const kr=P(.79,0,.613).normalize();function zx(s,t,e,i){const n=s.getAttribute("position"),a=P(),r=i?P(32.6,0,41.18):P(30.46,0,42.54);let o=0;const l=1.16;for(let c=0;c<n.count;c++){a.fromBufferAttribute(n,c).applyQuaternion(e).add(t).sub(r);const h=a.dot(kr),d=a.x*kr.z-a.z*kr.x;h<-5.81||Math.abs(d)>=l||(o=Math.max(o,Math.sqrt(l*l-d*d)-h))}return o}function Bx(s){const t=be(3113+s),e=kx(s),i=(v,g)=>e[v%En]+(g?1:-1)*Ux(v,g),n=Fx(s),a=new Ae({color:16772566,roughness:.46,bumpMap:n.bumpMap,bumpScale:26e-6,vertexColors:!0,side:2}),r=new Ae({color:16774885,roughness:.91,side:2}),o=new Ae({color:5258028,roughness:.99,side:2});function l(v,g,m,x,y,M=!1){const S=wn(g),T=v.add(x.x-(y?.x??0),x.y-(y?.y??0),x.z-(y?.z??0),g/En,.5+m/Math.PI),_=P((Math.sin(m)-.061*Math.cos(m*2))*.806,Math.cos(S)*Math.cos(m),Math.sin(S)*Math.cos(m)).normalize(),w=Ne(x.x*.31+s,x.z*.28+x.y*.12),A=M?.45:.34+.68*b(-.98,.52,_.y)+.044*w;return v.col.push(A,A*(M?.91:1),A*(M?.74:.987)),M&&_.negate(),v.normals.push(_.x,_.y,_.z),{n:T,normal:_,stain:w}}const c=new Me;for(let v=0;v<=En;v++)for(let g=0;g<=64;g++){const m=(g/64-.5)*Math.PI,{n:x}=l(c,v,m,Gs(wn(v),m));v&&g&&c.quad(x-66,x-1,x,x-65)}const h=se(c.finish(),n);function d(v){const g=new Me,m=new Me,x=new Me,y=[];for(let w=0;w<=En;w++){const A=wn(w);for(let E=0;E<=36;E++){const D=it(i(w,v),(v?1:-1)*1.57078,E/36),N=Gs(A,D),{n:z,normal:R,stain:F}=l(g,w,D,N),O=w/En,G=.5+D/Math.PI,I=N.clone().addScaledVector(R,-.39),k=Ne(N.x*.77,N.z*.64+N.y*.42),B=Math.pow(.5+.5*Math.sin(35*A+3.27*F+D*2.57),4)*b(0,2,E)*(1-b(7,26,E));I.addScaledVector(R,-.19*B),m.add(I.x,I.y,I.z,O,G);const W=.235+.53*(1-E/36)**1.52+.13*F+.091*k-.098*B;if(m.col.push(W,W*(.83+.096*F),W*(.71+.081*k)),w&&E&&(g.quad(z-38,z-1,z,z-37,!v),m.quad(z-38,z-1,z,z-37,v)),!E){y.push(I);const Y=x.add(N.x,N.y,N.z,0,0);x.add(I.x,I.y,I.z,0,0),w&&x.quad(Y-2,Y,Y+1,Y-1)}}}const M=new ke;M.add(se(g.finish(),n),se(m.finish(),a),se(x.finish(),r));const S=new Me,T=[];for(let w=0;w<17;w++){const A=(w%2?-1:1)*Math.floor(w*1.43);let E=wn(Di+A),D=i(Di+A,v);const N=(t()-.5)*.077,z=3+Math.floor(5*t());for(let R=0;R<=z;R++){const F=(.001+.004*(1-R/z))*t();for(const O of[-1,1]){const G=Gs(E+O*F,D,-.042),I=S.add(G.x,G.y,G.z,0,0);O===1&&R&&S.quad(I-3,I-1,I,I-2)}D+=(v?1:-1)*(.007+.042*t()),E+=N+(t()-.5)*.069}T.push({at:w<3?0:.056*w,end:S.faces.length})}const _=se(S.finish(),o,!1);return M.add(_),{part:M,border:y,crack:_,marks:T}}const u=d(!1),f=d(!0),p=Hn.map(([v,g,m],x)=>{const y=new Me,M=Gs(wn(Di+(v+g)*.5),e[Di+v]),S=6,T=2*(S+1);for(let z=Di+v;z<=Di+g;z++)for(let R=0;R<=S;R++){const F=it(i(z,!1)-.0012,i(z,!0)+.0012,R/S);for(const O of[!1,!0]){const G=Gs(wn(z),F,O?.36:0),{n:I}=l(y,z,F,G,M,O);z>Di+v&&R&&y.quad(I-T-2,I-2,I,I-T,O),z>Di+v&&O&&(R===0||R===S)&&y.quad(I-T-1,I-T,I,I-1,R===S),(z===Di+v||z===Di+g)&&R&&O&&y.quad(I-3,I-2,I,I-1,z===Di+g)}}const _=se(y.finish(),n),w=x%2?-1:1,A=P(4+w*(25+t()*14),.99+t()*.75,29+t()*17),E=(.51+t()*1.4)*w,D=new ze().setFromUnitVectors(M.clone().normalize(),P(.31*E,.86,t()-.5).normalize()),N=go(cu(m)).base;return{shard:_,center:M,end:A,at:m,spin:E,flat:D,start:N,push:zx(_.geometry,A,D,s)}});return{base:u,cap:f,flakes:p,whole:h}}function ad(s,t,e,i){const n=new ze().setFromEuler(s),a=P(0,-1,0).applyQuaternion(n.clone().invert()),r=Uu*a.x,o=ol*Math.hypot(a.y,a.z);let l=Math.atan2(r,o);for(let h=0;h<3;h++){const d=r*Math.cos(l)-o*Math.sin(l)+.061*o*Math.cos(2*l),u=r*Math.sin(l)+o*Math.cos(l)+.122*o*Math.sin(2*l);l+=d/Math.max(1,u)}l=i?Math.max(.173,l):Math.min(.285,l);const c=r*Math.sin(l)+o*Math.cos(l)*(1+.061*Math.sin(l));return{position:P(t,c+.84,e),rotation:n}}function go(s,t=0,e=0){const i=s?.t??0,n=s?.open??0,a=s?.release??0,r=s?.effort??0,o=s?.tick??e,l=.024+.38*t+.052*o+.057*r+.028*(s?.quiver??0),c=.017+.071*t+.014*o-.041*r,h=s?.scramble??0,d=s?.settle??0,u=.072*h-.051*d,f=ad(new Li(l-.091*a,.11*a,c+.223*n+.24*a+u,"YXZ"),-5.2*n-5.3*a-2.3*h-1.6*d,7.1*t-2.4*a,!1),p=Math.max(0,i-ou),v=b(.035,.617,p),g=p<=.5?0:.22*Math.sin((p-.5)*14)*Math.exp(-4.8*(p-.5)),m=it(n,1.237,v)+.27*qt(p,.19,.493,.53,.796)+g,x=a*.352+.052*n,y=ad(new Li(l+.32*a,x,c-m,"YXZ"),ol*Math.sin(m)+6.95*(1-Math.cos(m))+2.44*n+21.4*a,7.1*t-2.7*n-15.1*a,!0),M=Gs(wn(Di),.243).applyQuaternion(f.rotation).add(f.position);return m<.18&&(y.position.y=it(f.position.y,y.position.y,b(0,.18,m))),{base:f,cap:y,tooth:M}}function Ox(s,t,e,i,n){const r=new Me;for(let g=0;g<=8;g++)for(const m of[0,1]){const x=r.add(g,m,0,g/8,m),y=g/8,M=.86-.27*Math.sin(Math.PI*y);r.col.push(M,M*.83,M*.67),g&&m&&r.quad(x-3,x-2,x,x-1)}const o=r.finish(),l=se(o,new Ae({vertexColors:!0,side:2,roughness:.35,transparent:!0,opacity:.67,depthWrite:!1}),!1);l.frustumCulled=!1;const c=o.getAttribute("position"),h=P(0,-Math.cos(e),-Math.sin(e)),d=P().crossVectors(h,P(1,0,0)),u=P(),f=P(),p=P();return{film:l,update:(g,m,x)=>{const y=b(i,i+.128,g.t);u.copy(s).applyQuaternion(m.rotation).add(m.position),f.copy(t).applyQuaternion(x.rotation).add(x.position);const M=u.clone().addScaledVector(h,3.1).add(P(.8,-.97,.64));f.lerp(M,y);for(let S=0;S<=8;S++){const T=S/8,_=4*T*(1-T),w=Math.min(1,u.distanceTo(f)/16),A=n*(1-(.53+.32*w)*_)*(1-.81*y*T);for(const E of[0,1])p.lerpVectors(u,f,T).addScaledVector(h,(2.2-1.8*w)*_).addScaledVector(d,A*(E-.5)+_*.28*Math.sin(5*T+e)),p.y-=.53*_,c.setXYZ(S*2+E,p.x,p.y,p.z)}c.needsUpdate=!0,o.computeVertexNormals()}}}class rd{constructor(t){this.i=t,this.root.scale.setScalar(.001);const{base:e,cap:i,flakes:n}=this.parts=Bx(t);this.threads=[[9,4.62,2.19],[22,5.986,.41],[36,6.26,.72],[44,7.47,1.29],[58,7.75,.38],[138,7.56,2.73]].map(([a,r,o])=>Ox(e.border[a],i.border[a],wn(a),r,o)),this.root.add(this.parts.whole,e.part,i.part,...n.map(a=>a.shard),...this.threads.map(a=>a.film))}i;root=new ke;parts;threads;pose(t,e,i=!1,n=0){const{base:a,cap:r,flakes:o}=this.parts,l=i?qt(t%6.35,1.8,1.87,1.9,2.21)+qt(t%6.35,2.27,2.38,2.45,2.88):0,c=go(e,n,l),h=e?.open??0,{whole:d}=this.parts;d.visible=!e&&!i,d.position.copy(c.base.position),d.quaternion.copy(c.base.rotation);for(const u of[a,r]){const f=u===a?c.base:c.cap;u.part.visible=!d.visible,u.part.position.copy(f.position),u.part.quaternion.copy(f.rotation);const p=e?.breach??0;let v=0;for(const g of u.marks)p>=g.at&&(v=g.end);u.crack.visible=!!e||i,u.crack.geometry.setDrawRange(0,v)}for(const u of this.threads)u.film.visible=!!e&&h>.006,u.film.visible&&u.update(e,c.base,c.cap);for(const[u,f]of o.entries()){const{shard:p,at:v,center:g,end:m,spin:x}=f;if(p.visible=!d.visible&&u>0,!p.visible)continue;const y=e?e.t-v:-1,M=Math.max(0,y),S=y<0?c.base:f.start;p.position.copy(g).applyQuaternion(S.rotation).add(S.position),p.quaternion.copy(S.rotation);const T=$(M/(.144+.024*(u%4))),_=p.position.y;p.position.lerp(m,1-(1-T)**1.38),p.position.y=it(_,m.y,T*T)+4.3*T*(1-T);const w=Math.max(0,M-(.144+.024*(u%4))),A=Math.sin(Math.min(Math.PI,w*36))*Math.exp(-w*16);if(p.position.y+=1.2*A,p.quaternion.slerp(f.flat,T),p.rotateX(Math.sin(T*Math.PI)*x+.35*A),p.rotateZ(x*T*(1-T)*1.43),e&&f.push&&e.settle>0){const E=Math.max(0,f.push-6.51*(1-e.settle)),D=E/f.push;p.position.addScaledVector(kr,E),p.position.y+=.43*Math.sin(D*Math.PI),p.rotateY(.18*D*x)}}return c}}const od=`
 uniform mat4 fromWorld,toCup,toCap;
 uniform vec3 closed;
 varying float shelter;

 vec3 press(vec3 p, mat4 frame, float cap, float strength) {
   vec3 q=(frame*vec4(p,1.)).xyz;
   float arc=abs(atan(q.z,q.y)-1.6886)*25.465;
   float low=(1.-smoothstep(3.,13.,arc))*smoothstep(8.,17.,q.z);
   float over=cap*(q.x-mix(6.89,.43,low));
   // Leave the pip free for the egg tooth and later, the folded wing.
   float gate=mix(-.74,1.97,closed.y)+low*2.69;
   float occupied=smoothstep(gate-2.4,gate+1.3,over)*strength;
   vec3 a=q;
   a.x=clamp(a.x,-27.5,27.5);
   float u=a.x/28.8;
   float rim=23.2*sqrt(max(.001,1.-u*u))*(1.+.061*u);
   float r=length(a.yz);
   // A loose limb can slip around the torn edge instead of being
   // pinned inside once its thickest point reaches the rim.
   float byRim=(1.-smoothstep(.9,9.5,over))*smoothstep(rim-4.,rim+.1,r);
   float roll=byRim*(1.-closed.z);
   a.yz*=mix(min(1.,max(.1,rim-.95)/max(r,.001)),1.,roll);
   a.x-=max(0.,over+1.43)*roll*cap;
   shelter*=1.-.45*strength*smoothstep(-7.,2.,over);
   return p+transpose(mat3(frame))*(a-q)*occupied;
 }
`,cd=`
 shelter=1.;
 if(closed.x>0.){
   mat4 toNest=fromWorld*modelMatrix;
   vec3 p=(toNest*vec4(transformed,1.)).xyz;
   vec3 soft=press(p,toCup,-1.,1.);
   soft=press(soft,toCap,1.,closed.z);
   // The bedding receives the weight of the cheek and belly.
   // Round off the last fraction of a millimetre so the lowest
   // triangles keep their thickness as the bill meets the straw.
   float gap=soft.y-.55;
   soft.y=.55+.5*(gap+sqrt(gap*gap+.29));
   shelter*=.59+.41*smoothstep(.85,9.3,soft.y);
   transformed+=inverse(mat3(toNest))*(soft-p);
 }
 #include <project_vertex>
`,Gx=P(1,1,1);class Hx{fromWorld={value:new Ht};toCup={value:new Ht};toCap={value:new Ht};closed={value:P()};wet={value:0};bind(t){const e=new Map;t.traverse(i=>{if(!(i instanceof Oe)||!(i.material instanceof Ae))return;const n=i.material,a=e.get(n);if(a){i.customDepthMaterial=a;return}const r={fromWorld:this.fromWorld,toCup:this.toCup,toCap:this.toCap,closed:this.closed},o=n.onBeforeCompile,l=n.customProgramCacheKey();n.customProgramCacheKey=()=>l+"-inShell",n.onBeforeCompile=(d,u)=>{o.call(n,d,u),Object.assign(d.uniforms,r),d.vertexShader=od+d.vertexShader.replace("#include <project_vertex>",cd),d.fragmentShader=`varying float shelter;
`+d.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=shelter;
#include <opaque_fragment>`)};const c=new Xc({depthPacking:3201,side:n.side}),h=i.geometry.hasAttribute("loosen");c.customProgramCacheKey=()=>h?"down-wet":"down-bare",c.onBeforeCompile=d=>{Object.assign(d.uniforms,r,{dampDown:this.wet}),d.vertexShader=od+d.vertexShader.replace("#include <project_vertex>",cd),h&&(d.vertexShader=`attribute vec3 loosen;uniform float dampDown;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed-=loosen*dampDown;`))},i.customDepthMaterial=c,e.set(n,c)})}update(t,e,i){if(this.wet.value=e,this.closed.value.x=i?1:0,!i)return;t.updateWorldMatrix(!0,!1),this.fromWorld.value.copy(t.matrixWorld).invert();const{base:n,cap:a}=go(i),r=(o,l)=>o.compose(l.position,l.rotation,Gx).invert();r(this.toCup.value,n),r(this.toCap.value,a),this.closed.value.y=1-b(1.84,3.44,i.t),this.closed.value.z=1-b(7.73,8.26,i.t)}}const ld=new Map;function Vx(s,t){const e=s==="head",i=s==="wing",n=(e?2:i?4:0)+t,a=ld.get(n);if(a)return a;const r=be(19+t*233+(e?922:0)),o=new Me,l=g=>{const m=e?1-.114*g.z*g.z+.064*g.y:1-.096*g.z;if(i){const y=1.02-.31*g.z,M=g.clone().multiply(P(3.88*y,6.1*y,10.35));return M.y+=.83*g.z+.83*Math.cos(g.z*3.2)-2.17*b(.12,.95,g.z),M.x+=(t?-.9:.9)*Math.sin(g.z*3.52),M}const x=g.clone().multiply(e?P(13.4*m,12.7,13.1):P(15.2*m,14.1*m,21.5));if(e){x.z+=.85*g.y,x.y-=1.53*Math.max(0,g.z);const y=Math.hypot((Math.abs(g.x)-.58)*1.04,(g.y-.087)*1.37);x.addScaledVector(g,.77*(1-b(.044,.43,y))*b(.42,.73,g.z))}else x.y+=2.57*g.z+.62*Math.sin(g.x*4);return x},c=g=>{const m=e?Math.hypot((Math.abs(g.x)-.58)*1.2,(g.y-.08)*1.22)+b(.69,.15,g.z):1,x=b(.189,.488,m),y=e?b(.12,.46,Math.abs(g.x)+Math.abs(g.y+.16)*.58+b(.9,.7,g.z)):1;return Math.min(x,y)};function h(g,m,x,y,M=0){const S=o.add(g.x,g.y,g.z,x,M);return o.normals.push(m.x,m.y,m.z),o.col.push(y,y,y),S}const d=(g,m)=>P(Math.sin(g)*Math.cos(m),Math.sin(m),Math.cos(g)*Math.cos(m));for(let g=0;g<=44;g++)for(let m=0;m<=64;m++){const x=d(m*Vt/64,(g/44-.5)*Math.PI),y=l(x),M=h(y,x,c(x),.94+.12*r());g&&m&&o.quad(M-66,M-65,M,M-1)}const u=o.pos.length,f=[];for(let g=0;g<(e?4500:i?804:4900);g++){const m=d(Vt*r(),Math.asin(2*r()-1)),x=l(m),y=c(m);if(y<.05||m.y<-.89||r()>y*.97)continue;const M=P(m.z,.07,-m.x).normalize(),S=P().crossVectors(m,M).normalize(),T=.52+.47*r(),_=r()>.89,w=(e?4.75:i?2.62:5.5)*(.31+.68*r()+.15*Ne(m.x*10,m.y*10))*y*(_?1.45:1),A=P(-m.x*.33,-.82,-.46-.67*m.y).addScaledVector(m,m.x*m.x*.33+.82*m.y+m.z*(.46+.67*m.y)).normalize(),E=Ne(4*m.x+3.7*m.z+t,4.1*m.y-2.4*m.x)-.5,D=.61*Math.sin(26*m.x+7*m.y+19*m.z+E*12)+E,N=b(.16,.75,T+E*.68),z=(r()-.5)*.68-.35*m.x,R=(.25+.51*r())*(e?.91:1.1);for(let F=0;F<(_?2:3);F++){const O=(r()-.5)*.64,G=(_?.057:.202)*(.46+.63*r()),I=x.clone().addScaledVector(M,O).addScaledVector(m,-.15);for(let k=0;k<=3;k++){const B=k/3,W=B*(1.15-.62*B),Y=I.clone().addScaledVector(m,w*W);Y.y-=B*B*w*(.65-.49*Math.max(0,m.y)),Y.z-=B*B*w*(.29+Math.max(0,m.z)*.34),Y.addScaledVector(M,(z*w+.18*O)*B*B),Y.addScaledVector(S,-B*.63*w*Math.max(0,m.y));const nt=m.clone().addScaledVector(A,(i?.193:.158)*w*B).addScaledVector(M,(.63*z*w*B*B+D*(1.29*B+.47*Math.sin(B*4.4))+.39*Math.sin(4*B+z*7)+.47*Ne(m.x*3+4*B,m.z*6)+O*(1-B))*(i?.1:.077)).normalize(),H=l(nt).addScaledVector(nt,-.139+(.15+.23*N)*B+w*(.023+.13*N)*Math.sin(B*2.69));H.addScaledVector(M,O*.46*(1-B));const et=Y.clone().addScaledVector(m,B*.43*w).addScaledVector(M,O*B*R*2.4),rt=m.clone().multiplyScalar(.88).addScaledVector(M,z*B*.78).normalize(),ct=G*(1.09-.95*B);for(const ot of[-1,1]){const dt=et.clone().addScaledVector(M,ct*ot),ut=h(dt,rt,y,T*(.67+.43*B),.5+.5*B),lt=H.clone().addScaledVector(M,ct*ot*(1.045-.62*B));f.push(dt.x-lt.x,dt.y-lt.y,dt.z-lt.z),ot===1&&k&&o.quad(ut-3,ut-1,ut,ut-2)}}}}const p=o.finish(),v=new Float32Array(o.pos.length);return v.set(f,u),p.setAttribute("loosen",new We(v,3)),i&&Wx(p),ld.set(n,p),p}function Wx(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=P(0,.63,.92),n=P(),a=P(),r=new ze;s.morphTargetsRelative=!0,s.morphAttributes.position=[],s.morphAttributes.normal=[];for(const o of[.51,-.31]){const l=new Float32Array(t.count*3),c=new Float32Array(t.count*3);for(let h=0;h<t.count;h++){a.fromBufferAttribute(t,h);const d=b(-.81,6.78,a.z)*o;d&&(r.setFromEuler(new Li(d,-.19*d,-.31*d)),a.sub(i),n.copy(a).applyQuaternion(r).sub(a).toArray(l,h*3),a.fromBufferAttribute(e,h),n.copy(a).applyQuaternion(r).sub(a).toArray(c,h*3))}s.morphAttributes.position.push(new We(l,3)),s.morphAttributes.normal.push(new We(c,3))}}function ic(s,t,e,i,n){const a=Vx(t,e),r=new Ae({vertexColors:!0,roughness:.94,side:2});return t==="wing"&&r.color.setRGB(.87,.799,.74),r.onBeforeCompile=o=>{Object.assign(o.uniforms,{moisture:i,ageDays:n,fuzz:{value:s.maps.down},face:{value:t==="head"?1:0}});const l=`varying vec3 p0; varying vec2 fur;uniform float moisture,ageDays;
`;o.vertexShader=l+`attribute vec3 loosen;
`+o.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    transformed-=loosen*moisture;
    p0=transformed;fur=uv;`),o.fragmentShader=l+`uniform sampler2D fuzz; uniform float face;
`+o.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 grain=texture2D(fuzz,(p0.xy+p0.z*vec2(.42,.3))*.024).rgb;
    float v=smoothstep(0.,11.,ageDays);
    vec3 flush=vec3(.61,.271,.198)*(.57+.61*grain.g);
    float frost=texture2D(fuzz,(p0.yz+p0.x*vec2(.3,.67))*.045).b;
    vec3 dampSkin=mix(vec3(.394,.163,.134),vec3(.733,.403,.301),.29+.42*grain.r+.23*frost);
    flush=mix(flush,dampSkin,moisture);
    vec3 keratin=mix(vec3(.91,.855,.76),vec3(.66,.619,.56),v)*(.52+.61*grain.r+.21*grain.b);
    // A greyer second down grows through the crown and scapulars.
    // The short, dark feathers at the base of the bill develop first.
    float grey=smoothstep(5.,17.,ageDays);
    float crown=smoothstep(5.,14.,p0.y+4.*grain.r)*face;
    float tips=smoothstep(8.,14.,abs(p0.x))*(1.-face);
    float fleck=texture2D(fuzz,vec2(abs(p0.x)-p0.z*.27,p0.y)*.071).g;
    float mantle=clamp((.06+.53*crown+.32*tips)*(.57+1.1*fleck),0.,.79);
    keratin*=mix(vec3(1.),vec3(.29,.26,.24),grey*mantle);
    float eye=face*smoothstep(7.,10.5,p0.z)*(1.-smoothstep(3.,6.6,length(vec2(abs(p0.x)-7.57,p0.y+.31))));
    keratin*=1.-grey*eye*.57;
    flush=mix(flush,vec3(.074,.047,.035)*(.74+grain.g),v*.86);
    float mask=fur.x*(.86+.15*grain.b+v*.15-moisture*.68);
    float wisps=step(.1,fur.y);
    vec3 pale=mix(keratin,keratin*vec3(.839,.775,.708)*(.69+.42*frost),moisture);
    diffuseColor.rgb*=mix(flush,pale,clamp(mask+wisps*(.43+.21*moisture),0.,1.));
    diffuseColor.rgb*=.86+.18*fur.y;
    float crease=.072*moisture*(1.-wisps)*sin((p0.y+p0.z*.17)*3.2+grain.r*3.6);
    diffuseColor.rgb*=1.+crease;
    diffuseColor.rgb*=1.-.11*moisture*(1.-fur.y);
    // The lid is continuous with the temple. Its two soft folds catch
    // light differently and meet at a fine, curved crease.
    vec2 lid=vec2((abs(p0.x)-7.59)*1.19, p0.y+.17);
    float zone=face*(1.-smoothstep(7.1,10.,ageDays))*smoothstep(6.3,8.3,p0.z)*(1.-wisps);
    float fold=lid.y+.08-.054*lid.x*lid.x+.126*sin(lid.x*1.37+.2)+.093*(grain.r-.5);
    float edge=1.-smoothstep(2.23,3.44,abs(lid.x));
    float ridge=exp(-6.*(abs(fold)-.28)*(abs(fold)-.28))*edge;
    float shut=(1.-smoothstep(.018,.164,abs(fold)))*edge;
    vec3 lidColor=mix(vec3(.45,.178,.151),vec3(.269,.135,.116),
        .64*exp(-.131*dot(lid,lid))+.21*grain.r);
    float area=zone*(1.-smoothstep(2.3,4.73,length(lid*vec2(1.,1.46))));
    diffuseColor.rgb=mix(diffuseColor.rgb,lidColor*(.78+.32*grain.g),area);
    diffuseColor.rgb*=1.+zone*(.206*ridge-.811*shut);
    `).replace("#include <normal_fragment_begin>",`
    #include <normal_fragment_begin>
    if(!gl_FrontFacing&&fur.y>.01)normal=-normal;`).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor-=moisture*(.568+.106*wisps+.086*frost);
    `).replace("#include <opaque_fragment>",`
     float glancing=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
     outgoingLight+=diffuseColor.rgb*(.076*fur.y+.217*moisture*glancing);
     vec3 sky=normalize(mat3(viewMatrix)*vec3(-.41,.84,.41)+normalize(vViewPosition));
     float glint=pow(max(dot(normal,sky),0.),39.);
     outgoingLight+=moisture*(.053+.19*wisps)*glint*(.43+frost)*vec3(1.,.966,.93);
     #include <opaque_fragment>
    `)},se(a,r)}function hd(s){const t=new Me,e=s?68:24,i=s?51:24,n=r=>2.51*Math.sin(r*2.72)-4.24*r**3,a=r=>.042+Math.pow(1-r,.57);for(let r=0;r<=i;r++){const o=r/i,l=(s?3.87:3.22)*a(o),c=$((6.01*Math.min(.74,o)-.15)/7.31),h=n(c)-.84*3.87*a(c),d=s?n(o):it(-.94*o-.46,h+.51+.42*(1-o)+.15*b(.72,1,o),b(.12,.39,o));for(let u=0;u<=e;u++){const f=Vt*u/e-Math.PI/2,p=Math.sin(f),v=Math.hypot((o-.394)/.1,(p-.247+.27*(o-.34))/.154),g=s?1-b(.52,1.14,v):0,m=s?Math.exp(-13*(v-1.18)**2):0,x=s?(1-b(.22,.58,o))*b(-.86,.08,p):0,y=l-.61*g+.13*m+.23*x,M=d+p*y*(s?.84:.35),S=t.add(y*Math.cos(f),M,(s?7.31:6.01)*o,o,u/e),_=(.031+.072*o**2+.081*(1-b(.05,.53,o))+.098*x+.049*m)*(1-.98*g)*(.89+.19*Ne(o*62,p*13)),w=s?0:b(.27,.69,p)*(1-b(.69,.89,o));t.col.push(it(_*(.936+.16*x+.15*o),.227,w),it(_,.061,w),it(_*(1.101-.26*o),.045,w)),r&&u&&t.quad(S-e-2,S-e-1,S,S-1)}}return se(t.finish(),new Ae({vertexColors:!0,side:2,roughness:.37}))}class dd{constructor(t,e,i){this.i=i;const n=new Ae({color:12945012,roughness:.54}),a=new Ae({color:14139801,roughness:.55});this.torso.add(ic(t,"body",i,this.wet,this.days)),this.skull.add(ic(t,"head",i,this.wet,this.days));const r=hd(!0);r.position.set(0,-4.2,10.5),this.gape.position.set(0,-4.4,10.35),this.tooth=se(ve([P(0,0,-.395),P(-.012,.07,-.16),P(-.029,.16,.17),P(-.064,.224,.52)],.584,.022,15,1,.074).scale(1.05,1.49,1),a),this.tooth.position.set(.06,-3.88,16.85),this.skull.add(r,this.gape,this.tooth);const o=ic(t,"wing",i,this.wet,this.days);for(const l of[-1,1]){const c=new ke,h=.645*l;c.rotation.y=h,c.position.set(l*7.37,.04,10.36);const d=xx(e,this.closed);this.eyes.push(d),c.add(d),this.skull.add(c);const u=l<0?o:o.clone();u.position.set(l*13.2,.9,0),this.stubs.push(u),this.torso.add(u);const f=new ke;f.position.set(l*8.21,-6.02,-5.7),f.add(se(ve([P(),P(l*3,-3.7,-1.2),P(l*5.3,-5.3,5.51)],2.63,1.56,10),n));for(let p=0;p<4;p++){const v=(p-1.51)*2.81,g=P(l*(6+v),-6,10.38-Math.abs(v)*.46),m=P(l*5.3,-5.3,5.51);f.add(se(ve([m,P(l*(5.4+v*.42),-6.6,8.15),g],.86,.53,7),n)),f.add(se(ve([g,g.clone().add(P(0,-.09,.95)),g.clone().add(P(0,-.71,1.43))],.51,.06,7),a))}this.torso.add(f),this.legs.push(f)}this.root.add(this.torso,this.skull),this.cradle.bind(this.root)}i;root=new ke;torso=new ke;cradle=new Hx;skull=new ke;legs=[];stubs=[];eyes=[];closed={value:1};gape=hd(!1);tooth;wet={value:0};days={value:0};beak=P();inside=P();emerge(t){const{t:e,roll:i,brace:n,thrust:a,strain:r,effort:o,breath:l,quiver:c,shoulder:h,rest:d,scramble:u,settle:f,peep:p,tryLift:v}=t,g=this.i===1,m=go(t),x=.46*u+.78*a,y=.29*h+.43*n+.72*r,M=b(5.89,8.57,e),S=b(7.64,9.44,e),T=qt(e,8.41,8.81,8.91,9.4),_=.085*Math.sin(4.63*e+.56)*u;this.torso.position.set(-6.51+1.18*o+2.2*M+4.27*S+7.37*b(8.36,9.27,e)+4.74*f,21.37+.39*l+1.64*y+1.43*a-2.89*S-4.11*f+1.04*T,-1.61+1.2*y+3.84*M+6.65*S+5.62*f+.41*l*d),this.torso.rotation.set(-.065+.24*y-.13*a+.32*T-.13*d,1.41-.13*y-.38*M-.27*S-.16*f+_,-.046-.18*r-.26*a-.16*i+.29*d+.17*u+.044*l*d,"YXZ"),this.torso.scale.set(.921+.079*S+.009*l,.924+.057*S+.022*l+.035*o,.783+.082*M+.135*f);const w=this.skull,A=b(2.04,3.6,e),E=b(5.87,7.85,e),D=b(7.84,8.55,e),N=b(8.49,9.18,e),z=qt(e,8.87,9.17,9.26,9.62),R=(g?1:-1)*.09,F=.034*l+.029*c;w.scale.set(.93,.911,.94),w.rotation.set(-.592+.34*A+.23*E-.092*a+.17*D+.21*N+.052*z-.28*v+F,-.151-.55*A+.57*E+.54*D+.36*N+R*N+.057*u,.071+.79*A+.25*n-.23*r-.92*E-.48*N+.09*f+.13*v+.14*qt(e,14.39,14.78,15.18,15.74)+_,"YXZ");const O=m.tooth.clone(),G=O.clone().sub(m.base.position).normalize();O.addScaledVector(G,-1.26+2.19*t.tick+1.07*h+.27*l);const I=this.tooth.position.clone().multiply(w.scale).applyQuaternion(w.quaternion);w.position.copy(O).sub(I);const k=P(10.12+1.51*y+1.07*a+3.81*E+4.82*D+5.3*f+1.26*u,26.37+1.51*y+1.35*a-1.38*E-4.94*D-7.57*N-.88*z+4.91*v+1.53*u+.31*l+.24*c,3.2+1.38*y+2.12*a+6.8*E+11.35*D+4.37*i+4.4*f+.42*d*l);w.position.lerp(k,A),this.torso.updateMatrix();for(const B of[0,1]){const W=B?1:-1,Y=B?qt(e,7.24,7.71,7.92,8.39)+.54*T:qt(e,8.11,8.67,8.73,9.32)+.82*qt(e,9.65,10.09,10.21,10.67),nt=this.legs[B];nt.position.set(W*(4.1+2.04*S),-5.6,-5.77-2.1*Y),nt.rotation.set(.43-.31*S-.33*Y+.081*c,W*(.038+.19*Y),W*(-.47+.28*S+.22*Y-.148*o));const H=this.stubs[B],et=b(4.23,4.89,e)*(1-b(8.14,9.66,e)),rt=et*(.74+.249*r+.092*n+.166*a),ct=B===0?rt:0,ot=B?.33+.42*Y-.24*u:.26+.32*et+.23*d-.92*n-1.34*r-1.24*a+.23*qt(e,6.37,6.78,7.19,7.48)+.31*qt(e,7.81,8.23,8.42,8.96)-.73*u;if(this.flexWing(B,ot+.047*c),H.position.set(W*(12.14+2.14*i+1.67*ct),.61+2.26*y+.67*Y-1.94*d,.57+8.42*ct+3.93*i),H.rotation.set(-.17+.52*ct+.18*Y-.21*d,W*(.08+.86*ct+.49*x-.47*d),W*(-.23-.28*ct+.13*u+.076*c),"YXZ"),H.scale.set(1,1,1),!B){const dt=b(3.74,4.44,e)*(1-b(8.41,10.18,e)),ut=b(4.11,4.77,e)+.46*r+.52*a,lt=P(1.67+1.2*y+2.68*E+4.72*i,22.04+1.37*y-1.11*ut-5.61*i+.42*c,11.34+7.13*ut+1.26*E+2.76*i-1.11*qt(e,4.84,5.16,5.51,5.88)),Mt=new ze().setFromEuler(new Li(.18+.16*n-.61*r+.28*M,-.35-.32*r-.45*a+.17*i,-.24-.42*M+.067*c,"YXZ"));H.position.lerp(lt.applyMatrix4(this.torso.matrix.clone().invert()),dt),H.quaternion.slerp(this.torso.quaternion.clone().invert().multiply(Mt),dt),H.scale.set(1-.23*dt,1-.31*dt,1+.044*dt)}}return .05*o+.097*u+.5*p+.123*t.tick}flexWing(t,e){const i=this.stubs[t].morphTargetInfluences;i[0]=$(e),i[1]=$(-e)}restOn(t){t.load(this.root,this.torso.position,26,14),t.load(this.root,this.skull.position,21,12)}pose(t,e,i=0,n,a=0){const r=this.i,o=e+r*2.15;this.days.value=t,this.wet.value=n?.997-.062*n.settle:0;const l=(.001+t*125e-6+b(0,7,t)*47e-5)*(1-r*.028);this.root.scale.setScalar(n?.t!==void 0?.001:l);let c;if(n)c=Math.max(this.emerge(n),a*.52),r&&(this.root.scale.x*=-1);else{const d=b(1.5,12.4,t),u=b(4,17,t),f=o%6.7,p=Math.sin(o*5.04+.4*Math.sin(o*2.1)),v=qt(f,.21,.58,.75,1.72)+.42*qt(f,4.03,4.27,4.58,5.21),g=qt(f,1.98,2.09,2.12,2.39),m=Math.max(v*.48,i,a*.52);this.torso.position.set(.57*p,13.58+1.2*d+.45*p+1.67*m,-5.15+1.2*m),this.torso.rotation.set(-.098-.25*d-.15*m,-.08+.08*v,(.06*p+.15*g)*(r?-1:1),"YXZ"),this.torso.scale.set(1+.015*p,1+.028*p+.14*d,1);const x=6.9+d*3.2,y=1-b(0,7,t);this.skull.scale.set(1-.077*y,1-.114*y,1-.059*y),this.skull.position.set((r?1:-1)*(1.81-1.5*d)+.83*Math.sin(o*3.53)*m,16.6+u*11.5+x*m+.49*p+3.8*d,12.78-4.83*d+m*2.37);const M=(r?1:-1)*(.143+.31*v)+.037*Math.sin(o*3.24)+.31*g;this.skull.rotation.set(.29-.15*d-.49*m-.46*i+.037*p,M,(r?1:-1)*(.22-.161*d)+.18*v+.05*Math.sin(o*4.52),"YXZ"),c=Math.max(i,.28*v+.13*g,.63*a);for(const S of[0,1]){const T=S?1:-1;this.legs[S].position.set(T*(8.21-2.88*y),-6.02,-5.7),this.legs[S].rotation.set(.07+.14*g,.13*T,-T*(.107*g+.28*y)),this.flexWing(S,.28+.22*d-.43*m-.52*g),this.stubs[S].scale.setScalar(1),this.stubs[S].position.set(T*13.2,.9,0),this.stubs[S].rotation.set(-.18,.06*T,T*(-.16-.25*m-.106*g),"YXZ")}}this.gape.rotation.x=(n?.012:.061)+.96*c,this.tooth.visible=t<6;const h=1-qt(o%(r?5.8:7.13),2.66,2.73,2.81,2.91);this.closed.value=1-h*b(8.2,12,t);for(const d of[0,1])this.eyes[d].visible=t>8.2;return this.skull.updateMatrix(),this.root.updateMatrix(),this.cradle.update(this.root,this.wet.value,n),this.beak.set(0,-4.3-c,17).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),this.inside.set(0,-4.6,7.4).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),$(c)}}const Hs=11.64;function Xx(s,t){const e=b(.72,2.69,t),i=b(2.34,3.03,t)*b(6.53,5.89,t),n=b(5.83,7.9,t),a=b(7.1,9.2,t),r=Dt(s.bird,s.courtship.wingmate);return{bearing:r+Yt(-2.92-r)*n-.54*i+.055*Math.sin(t*1.46)-.17*a,stance:r+Yt(-2.76-r)*n,pitch:.17-.63*i-.23*n-.26*a,bow:i*.22,walk:e,walkBearing:.309,settle:.28*a,eyelids:b(2.87,3.38,t)*b(6.19,5.51,t),resting:b(8.1,9.37,t),call:0,listening:!1}}function qx(s,t,e){const i=b(2.51,3.34,e)*b(6.16,5.48,e),n=b(2.33,3.21,e)*b(6.46,5.63,e),a=b(6.35,7.86,e),r=b(7.89,10.1,e),o=Dt(s.courtship.wingmate,s.bird),l=He(t.gazeBearing),c=(f,p,v)=>b(f,p,e)*b(v,p,e),h=c(3.18,3.57,3.84)+c(3.96,4.23,4.54)+c(4.85,5.21,5.61),d=t.eye.clone().add(P(-l.x*.065-.036+.01*Math.sin(3.1*e),.089-.014*h-.012*n,-l.z*.065-.014+.011*h)),u=Dt(s.courtship.wingmate,d);return{bearing:it(o+Yt(u-o)*n,2.72,a)-.13*r,stance:it(o,2.34,a),pitch:-.32-.68*n+.096*h+.22*a-.26*r,bow:n*.43,settle:n*.23+r*.53,touch:{point:d,weight:i},gape:h*.36,eyelids:n*h*.49,resting:b(8.72,10.49,e),call:0,listening:!1}}const Ni=ae(du),zu=s=>P(s?-.028:.026,0,s?.02:.047),Bu=s=>s?.name==="hatch"?s.time:s?.name==="siblings"?Kc(s.time,!0):-1;class Ou{group=new ke;chicks;eggs;bedding;constructor(t,e){this.eggs=[new rd(0),new rd(1)],this.chicks=[new dd(t,e,0),new dd(t,e,1)],this.bedding=new Px(t),this.group.add(this.bedding.object,...this.eggs.map(i=>i.root),...this.chicks.map(i=>i.root))}pose(t,e,i,n,a,r,o,l=0){this.bedding.clear();const c=Bu(o);for(const h of[0,1]){const d=this.eggs[h],u=this.chicks[h],f=c>=0&&(o?.name==="hatch"?h===0:h===1),p=o?.name==="siblings"&&o.time>=$c,v=f&&!p,g=h?-1:1,m=zu(h),x=b(0,16,t[h]),y=v?cu(c,!!h):void 0;if(d.root.visible=h>=e||v,d.root.visible){d.root.position.copy(m),d.root.rotation.y=h?.27:-.154,d.root.scale.x=.001*g;const{base:M,cap:S}=d.pose(i,y,v||h===e,h===0?r:0);d.root.updateMatrix(),this.bedding.load(d.root,M.position,35,24),this.bedding.load(d.root,S.position,31,25)}u.root.visible=h<e||v,u.root.visible&&(v?(u.root.position.copy(m),u.root.rotation.copy(d.root.rotation)):(u.root.position.set(g*(.028+x*.056),.0015,.033+g*.011+x*.017),u.root.rotation.set(0,g*(.38-.74*b(2,8,t[h]))+.24*Math.sin(i*.31+h),0)),u.pose(t[h],i,h===a?n:0,y,h===Math.max(0,e-1)?l:0),u.restOn(this.bedding))}}}class Yx{constructor(t,e){this.a=t,this.m=e,this.mate=new rl(t,e,!0),this.shadow.position.copy(Ni).add(P(-.068,.004,-.085)),this.portion=Cc(),this.group.add(this.mate.group,this.shadow,this.portion)}a;m;group=new ke;mate;brood;adult=new na;portion;delivery;drop;held=P();grip=0;heading=0;shadow=Nx(.38,.35);last=null;meal=-50;share=0;received=!1;update(t,e,i,n){const a=t.air.time,r=t.brood;this.delivery=void 0;const o=t.courtship;if(this.group.visible=!!o?.found||r.attended&&(!!n||Et(t.bird,ni)<88),!this.group.visible)return;if(t!==this.last&&(this.mate.resetPose(),this.last=t,this.received=!1,this.drop=void 0,this.meal=-50),this.brood&&(this.brood.group.visible=r.attended&&n?.name!=="loss"),o){const ut=o.wingmate,lt=Dt(ut,t.bird);if(this.portion.visible=this.shadow.visible=!1,this.mate.group.visible=!0,n?.name==="opening"&&n.time<0){this.mate.update(ut,t.air,qx(t,e,n.time+Hs),i);return}const Mt=t.voices.pulse("answer",a),It=b(.34,.72,a-o.heard)*(1-b(1.46,1.79,a-o.heard)),Rt=Math.max(It,qt((a-o.launched)%8.61,3.08,3.51,4.08,4.52)),Ft=ut.flying?ut.heading+$(Yt(lt-ut.heading),-1.6,1.6)*Rt:lt,kt=o.chapter==="duet"&&!t.feeding?b(1.23,1.67,a-o.heard):0,Ot=t.feeding?t.offering*ms:-1,Jt=qt(Ot,1.68,2.31,2.64,3.04),$t=r.servingPrey==="rabbit",he=$t?0:qt(Ot,2.91,3.39,3.64,4.14),Re=$t?qt(Ot,2.48,3.13,3.97,4.37):0,ge=$t?qt(Ot,3.32,3.68,3.93,4.28):0,Ie=!ut.flying&&t.home?.32*qt(a-o.heard,1.74,2.43,2.72,3.17)+Jt*.59+Re*.62+ge*.15:0,q=Ni.clone().add(P(.167,.134,-.172));t.feeding&&r.servingPrey&&(this.delivery={kind:r.servingPrey,age:Ot,spot:q,fromCache:!1,pull:ge});const Ke=e.bill.clone().lerp(q.clone().add(P(0,.079-.015*ge,0)),$t?b(2.56,3.28,Ot):0),Ce=lt+Yt(Dt(ut,Ke)-lt)*Math.max(Jt,Re);this.mate.update(ut,t.air,{bearing:t.feeding?Ce:it(Ft,.19,kt),stance:it(lt,1.04,kt),touch:t.feeding?{point:Ke,weight:Math.max(Jt,Re)}:void 0,gulp:he,settle:Re*.53,gape:.63*Jt+.47*ge+.51*he,pitch:ut.flying?ut.gamma*.75-.074-.14*Rt:t.home?-.26-.49*Ie+he*.72-Re*.55:-.12,call:Mt,display:t.voices.display("answer",a),bow:Ie,listening:!ut.flying&&a-o.heard<1.75,eyelids:Ie*.81+he*.64},i);return}const c=this.adult,h=this.mate,d=r.young.map(ut=>ut.age);t.air.skipping&&(this.meal=-50);const u=!t.air.skipping&&r.serving>0;u&&(!this.received||Math.abs(a-r.mealProgress*ms-this.meal)>.08)&&(this.meal=a-r.mealProgress*ms,this.share=(r.served+1)%Math.max(1,r.hatched),this.drop=void 0),t.feeding?(this.grip=b(.122,.173,t.offering),this.held.copy(e.catchPoint).lerp(e.bill,this.grip),this.heading=t.bird.heading):this.received&&r.servingPrey&&a-this.meal<2.35&&(this.drop={from:this.held.clone(),at:a,held:this.grip,heading:this.heading},this.meal=a-.72),this.received=u;const f=a-this.meal,p=f>5.51&&r.hatched===2?1:0,v=f-p*2.13,g=!r.servingPrey||!!this.drop,m=g?qt(f,.73,1.48,1.86,2.76):0,x=t.feeding?qt(f,1.21,2.34,2.67,3.52):0,y=r.hatched?qt(v,3.74,4.49,4.84,5.47):0,M=p?1-this.share:this.share,S=n?.name==="opening",T=n?.name==="loss",_=Bu(n),w=n?.name==="hatch"?qt(a,13.07,14.67,15.14,17.11):0,A=n?.name==="siblings"?b($c+.33,13.25,a):0,E=r.hatched===0?qt(S?a:a%21,8.08,9.61,10.17,11.55):0,D=t.encounters.alert?1:0,N=S?qt(a,4.9,7.47,12.44,15.63):_>=0?1-.79*A:Math.max(qt(a%17,1.65,3.59,8.75,10.75),qt(f,.39,2.25,7.32,9.03)),z=r.hatched?0:qt(S?a:a%21,9.43,10.21,11.17,14.97);if(this.portion.visible=!!r.hatched&&v>=3.794&&v<4.91,T){this.shadow.visible=!1,h.group.visible=a<12.58;const ut=uv(c,a,t.voices.pulse("answer",a));a<4.81&&(c.heading=.61,ut.bearing=2.03-.72*b(.2,.66,a)-.44*b(4.16,4.7,a),ut.pitch=-.31+.26*b(1.2,1.56,a)),h.update(c,t.air,{...ut,display:t.voices.display("answer",a)},i);return}this.brood||(this.brood=new Ou(this.a,this.m),this.brood.group.position.copy(Ni),this.group.add(this.brood.group)),this.brood.pose(d,r.hatched,a,y,M,z,n,t.voices.pulse("hatchling",a)),this.shadow.visible=!0,h.group.visible=!0;const R=Math.max(t.voices.pulse("answer",a),t.voices.pulse("alarm",a),.37*t.voices.pulse("chitter",a)),F=Math.max(d[0],d[1]),O=b(3,16,F),G=$(1-.59*N-.37*O-.31*D-.12*R+.22*t.air.rain),I=2.31;c.x=Ni.x-.088-.014*O+.065*m,c.z=Ni.z-.127-.039*O+.068*m-(n?.name==="siblings"?.052*(1-A):0),c.y=Ni.y+.251,c.heading=I,c.mode="perch",c.bank=c.pitch=c.beating=c.spread=0,c.spread=D*.35*(.91+.07*Math.sin(a*8));const k=qt(a%12,2.15,2.41,4.21,4.6),B=qt(a%12,6.53,6.91,8.41,9.06);let W=2.69-.91*k+.53*B,Y=-.16-.44*B+.046*Math.sin(a*1.4);S&&(W=2.38-.76*b(1.05,1.54,a)+.84*b(5.39,5.87,a)+.45*b(12.21,12.63,a),Y=-.19+.24*b(1.15,1.47,a)-.53*b(5.8,6.42,a)),_>=0&&(W=2.43-.26*b(8.12,8.8,_),Y=-.87+.28*qt(_,11.39,11.91,12.88,13.8)),A&&(W+=.63*A,Y+=.66*A),D&&(W=-2.7,Y=-.48);const nt=r.hatched?qt(v,3.35,3.72,3.92,4.34):0,H=r.servingPrey??"vole";if(f>=0&&f<7.8){const ut=Ni.clone().add(P(.054,.008+qa[H]*.41,.105));this.delivery={kind:H,spot:ut,pull:nt,age:f,fromCache:g,drop:this.drop}}const et=r.hatched||H==="rabbit"?qt(f,2.692,3.041,3.349,3.731):0,rt=Math.max(E,y,nt,w,m,et*.58),ct=E>0?Ni.clone().add(zu(0)).add(P(-.006,.0466,.001+z*.007)):Ni.clone().add(this.brood.chicks[M].beak).add(P(0,.003,0));nt>0&&ct.lerp(this.delivery?.spot??Ni.clone().add(P(.036,.025,-.032)),nt),w>0&&ct.copy(Ni).add(P(.0427,.0261+81e-5*Math.cos(a*14),.0796)),m>0&&ct.lerp(ae(ps(r.cache)),m),et>0&&this.delivery&&ct.lerp(this.delivery.spot.clone().add(P(0,H==="rabbit"?.126:.072,0)),et),x>0&&ct.lerp(e.bill,x);const ot=Math.max(rt,x,et),dt=Math.atan2(ct.x-c.x,c.z-ct.z);if(W+=Yt(dt-W)*ot,Y=it(Y,-1.19,rt),Y=it(Y,-.32,x),h.update(c,t.air,{bearing:W,stance:I,pitch:Y,call:R,display:t.voices.display("answer",a),listening:!1,settle:it(G,.75,rt),bow:.72*rt+.46*x,touch:{point:ct,weight:ot},gape:.54*Math.max(x,y,nt,m),gulp:r.hatched?0:qt(f,3.04,3.43,3.67,4.14),eyelids:.62*E+.45*nt+.94*w},i),this.portion.visible){this.portion.position.copy(h.bill);const ut=this.brood.chicks[M],lt=b(4.59,4.91,v);this.portion.position.lerp(Ni.clone().add(ut.beak),b(4.51,4.64,v)),this.portion.position.lerp(Ni.clone().add(ut.inside),lt),this.portion.rotation.set(.48+.69*lt,0,.28),this.portion.scale.setScalar(.49)}}}const Ye=new Vi,wr=new K,ud=new re,fd=new re,pd=new re;class $x{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){const t=this.indexAttribute,e=this.positionAttribute,i=this.weightAttribute,n=t?t.count/3:e.count/3,a=new Float32Array(n);for(let l=0;l<n;l++){let c=1,h=3*l,d=3*l+1,u=3*l+2;t&&(h=t.getX(h),d=t.getX(d),u=t.getX(u)),i&&(c=i.getX(h)+i.getX(d)+i.getX(u)),Ye.a.fromBufferAttribute(e,h),Ye.b.fromBufferAttribute(e,d),Ye.c.fromBufferAttribute(e,u),c*=Ye.getArea(),a[l]=c}const r=new Float32Array(n);let o=0;for(let l=0;l<n;l++)o+=a[l],r[l]=o;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,i,n){const a=this._sampleFaceIndex();return this._sampleFace(a,t,e,i,n)}_sampleFaceIndex(){const t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){const e=this.distribution;let i=0,n=e.length-1,a=-1;for(;i<=n;){const r=Math.ceil((i+n)/2);if(r===0||e[r-1]<=t&&e[r]>t){a=r;break}else t<e[r]?n=r-1:i=r+1}return a}_sampleFace(t,e,i,n,a){let r=this.randomFunction(),o=this.randomFunction();r+o>1&&(r=1-r,o=1-o);const l=this.indexAttribute;let c=t*3,h=t*3+1,d=t*3+2;return l&&(c=l.getX(c),h=l.getX(h),d=l.getX(d)),Ye.a.fromBufferAttribute(this.positionAttribute,c),Ye.b.fromBufferAttribute(this.positionAttribute,h),Ye.c.fromBufferAttribute(this.positionAttribute,d),e.set(0,0,0).addScaledVector(Ye.a,r).addScaledVector(Ye.b,o).addScaledVector(Ye.c,1-(r+o)),i!==void 0&&(this.normalAttribute!==void 0?(Ye.a.fromBufferAttribute(this.normalAttribute,c),Ye.b.fromBufferAttribute(this.normalAttribute,h),Ye.c.fromBufferAttribute(this.normalAttribute,d),i.set(0,0,0).addScaledVector(Ye.a,r).addScaledVector(Ye.b,o).addScaledVector(Ye.c,1-(r+o)).normalize()):Ye.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(Ye.a.fromBufferAttribute(this.colorAttribute,c),Ye.b.fromBufferAttribute(this.colorAttribute,h),Ye.c.fromBufferAttribute(this.colorAttribute,d),wr.set(0,0,0).addScaledVector(Ye.a,r).addScaledVector(Ye.b,o).addScaledVector(Ye.c,1-(r+o)),n.r=wr.x,n.g=wr.y,n.b=wr.z),a!==void 0&&this.uvAttribute!==void 0&&(ud.fromBufferAttribute(this.uvAttribute,c),fd.fromBufferAttribute(this.uvAttribute,h),pd.fromBufferAttribute(this.uvAttribute,d),a.set(0,0).addScaledVector(ud,r).addScaledVector(fd,o).addScaledVector(pd,1-(r+o))),this}}const Gu=12750391,Kx=3286815;function Hu(s,t){const e=new Me,i=new Me,n=be(t?120:349),a=new Xt(5519911),r=new Xt(3482651),o=new Xt(15785403),l=new Xt(10973506);function c(p,v,g,m,x,y,M){const S=Math.sqrt(Math.max(0,1-(v*2-1)**2)),T=t?.049:.073*(1.22-v*.56),_=t?.05:.081*(1.29-v*.66),w=Math.sin(g)*(T*S+m),A=Math.cos(g)*(_*S+m)+(t?.002:-.021+.016*v),E=t?-.052+.124*v:-.147+.337*v,D=p.add(w,A,E,x,y);return p.col.push(M.r,M.g,M.b),D}const h=(p,v)=>{const m=b(.18,-.14,Math.cos(v))*(t?.6+.31*b(.7,.28,p):1);return a.clone().lerp(o,m)};for(let p=0;p<=32;p++)for(let v=0;v<=36;v++){const g=p/32,m=Vt*v/36,x=c(e,g,m,0,0,0,h(g,m));p&&v&&e.quad(x-38,x-37,x,x-1,!0)}const d=t?17:23;for(let p=0;p<d;p++){const v=.018+p*(.906/d),g=Math.round((t?29:33)*Math.sqrt(1-(2*v-1)**2))+7;for(let m=0;m<g;m++){const x=(m+.51*(p%2)+n()*.24)*Vt/g,y=Vt/g*(.59+.34*n()),M=(t?.108:.089)*(.82+.43*n()),S=h(v,x),T=Math.cos(x),_=!t&&T<.14&&Math.abs(v-.58)<.131+.079*n(),w=t?Math.abs(T+.08)<.18&&v<.67||Math.abs(T+.46)<.11&&v>.22&&v<.46:_&&n()<.67||v<.34&&n()<.17,A=t?Math.abs(T-.37)<.18&&v<.48:T>.27&&T<.81&&n()<.41,E=S.lerp(l,(A?.5:.16)*n()).multiplyScalar(.66+n()*.57),D=Math.floor(n()*4);for(let N=0;N<=4;N++)for(let z=0;z<=4;z++){const R=N/4,F=(z-2)/2,O=y*Math.sqrt(Math.max(.091,1-R**5)),G=v+M*R*(1-.22*F*F),I=x+F*O+.08*R*Math.sin(x),B=(t?.00176:.00316)*(.17+.89*R-.25*F*F+.19*Math.sin(Math.PI*R)),W=E.clone();w&&W.lerp(r,b(.83,.14,Math.abs(F))*b(.04,.58,R)),A&&W.lerp(o,.66*b(.63,1,R)),W.multiplyScalar(.75+.46*R);const Y=c(i,Math.min(.996,G),I,B,(D+.045+.91*z/4)*.25,.509+R*.226,W);z&&N&&i.quad(Y-6,Y-5,Y,Y-1,!0)}}}const u=new ke,f=new Ae({vertexColors:!0,roughness:.85,map:s.maps.feathers,alphaTest:.3,side:2});return f.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`
      float fibres=.61+1.93*dot(vec3(.31,.52,.17),diffuseColor.rgb);
      diffuseColor.rgb=vColor.rgb*fibres;
    `)},u.add(se(e.finish(),new Ae({vertexColors:!0,roughness:.93})),se(i.finish(),f)),u}function ls(s,t,e,i,n,a){return new Ln(1,20,14).scale(i,n,a).translate(s,t,e)}function Zx(s){const t=Hu(s,!0),e=[],i=[],n=[],a=[],r=[],o=new Me,l=[P(0,-.013,-.036),P(0,-.011,-.054),P(0,-.012,-.066),P(0,-.018,-.076),P(0,-.025,-.079),P(0,-.034,-.076)];e.push(ve(l,.0154,45e-5,18,1,.011));const c=se(ls(0,-.008,-.014,.0107,.0053,.018),new Ae({color:3944748,roughness:.45}));c.position.set(0,-.015,-.037),t.add(c),i.push(ls(0,-.004,-.047,.0157,.0092,.0156));for(const d of[-1,1]){const u=P(.0314*d,.0021,-.0263);e.push(ls(.0126*d,-.0016,-.055,.0015,.0012,.0035));const f=P(.768*d,0,-.64),p=u.clone().addScaledVector(f,.0062);r.push(ls(u.x,u.y,u.z,.00995,.00941,.01));const v=u.clone().addScaledVector(f,-.0042);n.push(ls(v.x,v.y,v.z,.0128,.0129,.0125)),e.push(ls(p.x,p.y,p.z,.0056,.0056,.0056));const g=p.addScaledVector(f,.0047);a.push(ls(g.x,g.y+.002,g.z,86e-5,86e-5,86e-5));for(let m=0;m<=21;m++)for(let x=0;x<=8;x++){const y=m/21,M=x/8,S=.15+1.42*y,_=.041+.0148*Math.sin(y*Math.PI)-.019*M*M,w=o.add(d*_*Math.sin(S),.004+.0121*y+.0234*M,.009-_*1.134*Math.cos(S),y,M),A=new Xt(3679512).lerp(new Xt(11371605),b(0,.2,M)*b(.64,.23,M));o.col.push(A.r,A.g,A.b),m&&x&&o.quad(w-10,w-9,w,w-1,d<0)}}const h=(d,u,f)=>se(bi(d),new Ae({color:u,roughness:f}));return t.add(h(e,2104858,.35),h(i,Gu,.53),h(n,2563092,.86),h(r,7819296,.27),se(o.finish(),new Ae({vertexColors:!0,roughness:.88,side:2})),h(a,16772569,.16)),{head:t,mandible:c}}function md(s){const t=[],e=[],i=P(0,-.063,.011);t.push(ve([P(),P(0,-.035,.014),i],.0094,.0069,10));for(let a=0;a<4;a++){const r=a===3?-1:1,o=(a===3?-.004:(a-1)*.019)*s,l=P(o,-.076,.011-r*.026);t.push(ve([i,P(o*.55,-.068,.011-r*.014),l],.0054,.0037,8)),e.push(ve([l,P(o*1.08,-.081,l.z-r*.004),P(o*1.09,-.089,l.z-r*.003),P(o*1.076,-.095,l.z+.006*r)],.0038,21e-5,9))}const n=new ke;return n.add(se(bi(t),new Ae({color:Gu})),se(bi(e),new Ae({color:Kx}))),n.position.set(.028*s,-.059,.043),n}class jx{group=new ke;head;mandible;bank=0;pitch=0;feet=[md(-1),md(1)];wings;gaze=0;wet={value:0};constructor(t){const e=Zx(t);this.head=e.head,this.mandible=e.mandible,this.wings=new mo(t,this.wet,"hawk"),this.wings.group.scale.set(.992,1,.914),this.head.position.set(0,.007,-.15),this.group.add(Hu(t,!1),this.head,...this.feet,this.wings.group)}update(t,e,i){const n=gu(t),a=t.time,r=(a*3.31+.147*Math.sin(2.4*a))%1;this.wet.value=e.air.wet;const o=n.flare;this.group.position.copy(ae(n.p)),this.group.position.y+=.024*n.beat*Math.cos(r*Vt),this.bank=ne(this.bank,n.bank,13,i),this.pitch=ne(this.pitch,n.pitch+.14*o,18,i),this.group.rotation.set(this.pitch,-n.heading,-this.bank,"YXZ");const l=a-(t.cry??-100);this.mandible.rotation.x=-.358*b(0,.098,l)*b(.691,.51,l);const c=Pe(e.bird,n.p)<24?e.bird:ni,h=b(0,.38,a)*b(.86,.03,t.escape)*b(.69,.05,n.tuck);this.gaze=ne(this.gaze,$(Yt(Dt(n.p,c)-n.heading),-1.24,1.24)*h,10.9,i);const d=Math.atan2(c.y-n.p.y,Et(c,n.p));this.head.rotation.set($((d-n.pitch)*h,-.68,.31),-this.gaze,.78*this.bank,"ZXY");const u=Wi(t),f=b(0,.18,u)*b(1.12,.35,u);this.feet.forEach((p,v)=>{const g=Math.max(o,f);p.position.y=-.041-.026*g,p.rotation.x=-1.742+(2.29+.045*v)*g,p.rotation.z=(v?1:-1)*(.14+.43*o)}),this.wings.update({spread:1,phase:r,beating:n.beat,tuck:n.tuck*.44,flare:o,bank:this.bank,alpha:.036+.075*n.beat,dive:n.tuck},a)}}function Jx(s,t){const e=new Me,i=be(t?4561:3942),n=new Oe(s,new Oc),a=new $x(n).setRandomGenerator(i).build(),r=P(),o=P(),l=P(),c=P(),h=P(),d=new re,u=[];for(let v=0;v<(t?31600:39e3);v++){if(a.sample(r,o,void 0,d),r.y<(t?.07:.048)||r.z<(t?-.337:-.399))continue;const g=b(t?.23:.14,t?.34:.205,r.z),m=b(t?-.24:-.235,t?-.34:-.364,r.z),x=i(),y=b(.046,.134,r.y),M=(.007+(.018+.014*g)*x*x)*(1-m*.75)*(.52+.48*y);r.addScaledVector(o,-85e-5),c.set((i()-.5)*.36,-.55+.31*o.y+.28*g,.69+.24*g),c.addScaledVector(o,-o.dot(c)).normalize(),l.copy(r).addScaledVector(o,M*(.34+.32*g+.22*x)).addScaledVector(c,M*.87),h.crossVectors(o,c).normalize(),h.addScaledVector(o,(i()-.5)*.64).multiplyScalar((43e-5+i()*88e-5)*(1-m*.36));const S=d.x,T=d.y,_=e.add(r.x-h.x,r.y-h.y,r.z-h.z,S-22e-5,T);e.add(r.x+h.x,r.y+h.y,r.z+h.z,S+22e-5,T),e.add(l.x,l.y,l.z,S,T+34e-5),e.faces.push(_,_+1,_+2);for(let A=0;A<3;A++)e.normals.push(o.x,o.y,o.z);const w=i();u.push(.52,.61,.53+w*w*1.85)}n.material.dispose();const f=bi([s,e.finish()]),p=new Float32Array(f.getAttribute("position").count).fill(1);return p.set(u,p.length-u.length),f.setAttribute("ticking",new We(p,1)),f}function Qx(s){const t=be(8422),e=[];for(const n of[-1,1])for(let a=0;a<10;a++){const r=P(n*.022,.229+a*.002,-.407+t()*.013),o=r.clone().add(P(n*.038,.006+.002*(a-5),-.013+t()*.026)),l=o.clone().add(P(n*(.028+t()*.026),-.014+.003*(a-5),.016+t()*.016));e.push(ve([r,o,l],46e-5,9e-5,4))}s.joints[1].add(se(bi(e),new Ae({color:9866364,roughness:.63}),!1));const i=new Ae({color:5586995,roughness:.53});for(let n=0;n<4;n++){const a=n%2?1:-1,r=n<2,l=(r?[-.295,-.301,-.302,-.295,-.275]:[-.026,-.034,-.032,-.031,-.027]).map((c,h)=>{const d=a*(.052+.0097*h),u=r?.008:.016;return ve([P(d,u,c+.006),P(d,u+.001,c-.003),P(d+a*(h-2)*.0014,u-.007,c-.009)],.002,33e-5,5)});s.joints[4+n].add(se(bi(l),i))}}const Vu=we(P(.014,.455,-.298),ie(0,.87));function ty(s){const t=s.getAttribute("position"),e=P(),i=P();for(let n=0;n<t.count;n++){e.fromBufferAttribute(t,n);const a=Math.max(b(.31,.46,e.y)*b(-.132,-.346,e.z),b(-.355,-.431,e.z));e.lerp(i.copy(e).applyMatrix4(Vu),a),t.setXYZ(n,e.x,e.y,e.z)}return s.computeVertexNormals(),s}class gd{constructor(t,e){this.fox=e;const i=e?t.meshes.fox.clone().rotateY(-.924).translate(-.145,-.003,0).scale(.83,.82,.84):t.meshes.raccoon.clone().translate(0,.47,0).scale(.449,.402,.45);i.rotateY(Math.PI);const n=Jx(e?ty(i):i,e),a=e?"fox":"raccoon",r=ki(t.maps[a],t.maps[e?"fox-n":"raccoon-n"],.58,e?14206135:16777215);e||r.color.multiplyScalar(1.58),r.side=2,r.onBeforeCompile=l=>{l.uniforms.coatMap={value:t.maps.down},l.uniforms.redFox={value:e};const c=`varying float coatLevel; varying vec3 skin,grain;
`;l.vertexShader=`attribute float ticking;
`+c+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        skin=position;grain=normal;coatLevel=ticking;
      `),l.fragmentShader=c+`uniform sampler2D coatMap; uniform bool redFox;
`+l.fragmentShader.replace("#include <map_fragment>",`
        #include <map_fragment>
        vec3 p=skin*vec3(4.6,4.3,3.2);
        vec3 w=pow(abs(grain),vec3(4.));
        w/=max(.001,w.x+w.y+w.z);
        vec3 fur=w.x*texture2D(coatMap,p.yz).rgb+w.y*texture2D(coatMap,p.xz).rgb+w.z*texture2D(coatMap,p.xy).rgb;
        vec3 c=diffuseColor.rgb;
        if(!redFox) {
          float mask=smoothstep(-.36,-.259,skin.z)*smoothstep(.066,.137,skin.y);
          float back=1.-smoothstep(.013,.09,abs(skin.x));
          float flank=clamp((.054+fur.g*.128+fur.b*.042)*(1.25-.8*back),.034,.3);
          c=mix(c,c*.31+vec3(1.,.858,.683)*flank,mask);
          c*=1.-.38*back*mask*smoothstep(.19,.28,skin.y);
          c*=mix(vec3(.52,.43,.37),vec3(1.),smoothstep(.038,.119,skin.y));
          float band=sin(skin.z*118.+skin.y*26.+fur.g*1.38+fur.r*.91);
          float tail=smoothstep(.156,.206,skin.z);
          c=mix(c,vec3(1.,.884,.706)*mix(.026,.24,smoothstep(-.74,.69,band))*(1.-.82*smoothstep(.38,.412,skin.z)),tail);
        } else {
          // Warm the fox's mantle between texture islands, retaining the
          // pale underside, throat and contrasting tip of the brush.
          float mantle=smoothstep(.214,.39,skin.y)*smoothstep(-.395,-.241,skin.z)*(1.-smoothstep(.414,.54,skin.z));
          float ochre=.25+.22*fur.g+.13*fur.r;
          vec3 copper=vec3(ochre,ochre*.236,ochre*.074);
          c=mix(c,copper,mantle*(.49+.51*smoothstep(.06,.23,c.b)));
          float bib=smoothstep(-.33,-.29,skin.z)*(1.-smoothstep(-.29,-.22,skin.z))*smoothstep(.3,.394,skin.y)*(1.-smoothstep(.397,.486,skin.y));
          c=mix(c,vec3(.58,.48,.36),.58*bib);
        }
        diffuseColor.rgb=c*mix(1.,coatLevel,redFox?.44:.78)*(.46+fur.r*.96+.18*fur.b+.16*fur.g);
      `)},e||(this.climb=new ax),this.rig=new xs(n,r,e?8:12,(l,c,h)=>{const d=b(e?.21:.132,e?.322:.203,h),u=e?Math.max(b(.32,.465,c)*b(-.173,-.369,h),b(-.352,-.429,h)):b(.181,.252,c)*b(-.205,-.274,h),f=u*b(e?.563:.314,e?.633:.352,c),p=b(e?.346:.17,e?.161:.068,c)*(1-d),v=(h<(e?0:-.074)?0:2)+(l<0?0:1),g=e?0:p*b(.026,.099,c);return[1-u-p-d,u-f,f,d,...[0,1,2,3].map(m=>m===v?p-g:0),...e?[]:[0,1,2,3].map(m=>m===v?g:0)]}),e||Qx(this.rig);const o=new Ln(e?.0064:.0073,14,10);for(const l of[-1,1]){const c=new Oe(o,this.glint);e?c.position.copy(l===1?P(.161,.511,-.396):P(.125,.512,-.441)).applyMatrix4(Vu):c.position.set(l*.0405,.265,-.3798),this.rig.joints[1].add(c)}}fox;climb;rig;glint=new Ae({color:1052427,roughness:.13,emissive:16768918});update(t,e){const i=e.time,n=this.fox,a=e.escape,r=this.rig.mesh,o=n?Jr(e):_u(e);r.position.copy(ae(o));const l=n?4.72-o.x+30*b(0,5,a):o.y,c=n?.595:.271,h=l/c,d=b(.09,.91,a);let u=1;if(n){const A=Jr({...e,time:i+.04,escape:a?a+.04:0});u=b(.007,.23,Et(o,A)/.04);const E=Dt(o,{x:.24,z:1.57}),D=Yt(1.86-E)*b(0,.65,a);r.rotation.set(-.035,-E-D,0,"YXZ"),this.rig.mesh.position.y+=d*.028*(1+Math.cos(Vt*h))}else this.climb.pose(r,o.y);this.glint.emissiveIntensity=(t.vision?2.13:.055)*(.75+.25*Math.cos(2.6*i));const f=Math.cos(Vt*h)*u,p=(.005+.006*d)*u*Math.cos(Vt*h*2)+.0019*Math.sin(i*4.4),v=t.sinceCall,g=n?0:(1-b(7,21,Et(o,t.bird)))*b(.115,.49,v)*(1-b(1.46,2.72,v)),m=b(.067,.166,v)*(1-b(.24,.42,v)),x=Ai(f*(n?.005:.015),p+.013*g,.015*g).multiply(ie(.021*f+.084*g,n?0:-.091*f,(n?.038:.072)*f));this.rig.set(0,x);const y=t.young[e.child],M=Math.sin(1.25*i)+.22*Math.sin(6*i),S=n?-.14+.085*M+.51*b(.51,2,y.y-o.y):.17+.065*M+.051*f+.43*g+.67*d,T=n?(1-d)*$(-Yt(Dt(o,y)+r.rotation.y),-.68,.68)+.09*Math.sin(2.18*i):-.31+.115*Math.cos(i*.7)+.052*f-.52*g-.53*d,_=n?P(.014,.455,-.298):P(0,.234,-.249),w=x.clone().multiply(we(_,ie(S-.22*d,T,-.048*Math.cos(1.8*i))));this.rig.set(1,w),this.rig.set(2,w.clone().multiply(we(n?P(.009,.563,-.394):P(0,.322,-.295),ie(-.21*d-.24*m+.17*Math.max(0,Math.sin(i*3.78))**14)))),this.rig.set(3,x.clone().multiply(we(n?P(0,.39,.256):P(0,.176,.164),ie(n?-.12-.44*d:-.13+.064*Math.cos(i*1.6)-.17*g,(n?.21:.068)*Math.sin(2.37*i)+f*(n?.14:.237)))));for(let A=0;A<4;A++){if(this.climb){const{wrist:F,elbow:O}=this.climb.grip(r.position,A);this.rig.set(4+A,F),this.rig.set(8+A,O);continue}const E=h+A%2*.5+(A<2?0:.38),D=E-Math.floor(E),N=b(.51,1,D),z=Math.sin(Math.PI*N)*u,R=(D-N-.254)*c*u;this.rig.set(4+A,Ai(0,z*.079,R))}}}class nc{group=new ke;wings;constructor(t){const e=t.meshes.crow.clone().translate(0,-.27,-.042),i=e.getAttribute("position"),n=P();for(let r=0;r<i.count;r++){n.fromBufferAttribute(i,r);const o=b(-.117,-.198,n.y)*b(-.107,-.043,n.z),l=b(.049,.113,n.y)*b(-.003,.062,n.z);if(o>0&&(n.z-=o*.106,n.y+=o*.116),l>0){const c=P(0,.092,.084);n.lerp(n.clone().sub(c).applyAxisAngle(P(0,1),1.19).applyAxisAngle(P(1),-.46).add(c),l)}i.setXYZ(r,n.x*.79,n.y,n.z)}e.rotateX(.669).rotateY(Math.PI).scale(.86,.86,.86),e.computeVertexNormals();const a=new Oe(e,ki(t.maps.crow));a.castShadow=a.receiveShadow=!0,this.wings=new mo(t,void 0,"crow"),this.wings.group.scale.set(.713,.675,.514),this.group.add(a,this.wings.group)}update(t,e){const i="retreat"in t?t:null,n="time"in t?t:null,a=i?Kr(i,e):Sc(n,e),r=i?i.t:n.time,o=i?Kr(i,e,r+.026):Sc({...n,time:r+.026,escape:n.escape?n.escape+.026:0},e),l=i?.29*Math.sin((r-e*1.14)*1.62):(.52+.29*Math.sin(r*3.08+e))*(1-b(0,2,n.escape)),c=Math.atan2(o.y-a.y,Et(a,o)),h=(r*(4.53+e*.138)+e*.57)%1,d=it(.86,.04,b(-.4,.05,-c)*(1-b(0,1,n?.escape??0)));this.group.position.copy(ae(a)),this.group.position.y+=d*.019*Math.cos(Vt*h),this.group.rotation.set(c,-Dt(a,o),l,"YXZ"),this.wings.update({spread:1,phase:h,beating:d,tuck:0,flare:0,bank:l,alpha:0,dive:0},r)}}class ey{constructor(t,e,i){this.a=e,this.mood=i,t.add(this.group)}a;mood;raccoon;fox;crows=[];hawk;rival;bird=new na;group=new ke;update(t,e){const i=t.encounters.active,n=t.courtship?.attack;if(this.group.visible=!!(i||n),!(!i&&!n)){for(const a of this.group.children)a.visible=!1;if(n||i?.kind==="crows")this.crows.length||(this.crows=[new nc(this.a),new nc(this.a),new nc(this.a)],this.group.add(...this.crows.map(a=>a.group))),this.crows.forEach((a,r)=>{a.group.visible=!0,a.update(n??i,r)});else if(i)if(i.kind==="hawk")this.hawk||(this.hawk=new jx(this.a),this.group.add(this.hawk.group)),this.hawk.group.visible=!0,this.hawk.update(i,t,e);else if(i.kind==="rival"){this.rival||(this.rival=new rl(this.a,this.mood),this.group.add(this.rival.group));const a=this.bird;a.setDown($s,$s),a.heading=Dt(a,At);const r=i.escape;a.spread=b(0,.27,r),r&&(Object.assign(a,Ks(i)),a.mode="air",a.perch=null,a.heading=.64,a.feet=1-b(.16,.51,r),a.beating=a.spread*(1-b(2,4.2,r)),a.phase=r*3.58%1,a.pitch=.23,a.airTime=r),this.rival.group.visible=!0,this.rival.update(a,t.air,{bearing:a.heading+.18*Math.sin(i.time),pitch:.124,listening:!1,call:t.voices.pulse("rival",t.air.time),display:t.voices.display("rival",t.air.time)},e)}else{const r=i.kind==="fox"?this.fox??=new gd(this.a,!0):this.raccoon??=new gd(this.a,!1);r.rig.mesh.parent||this.group.add(r.rig.mesh),r.rig.mesh.visible=!0,r.update(t,i)}else return}}}const Ur=P(-.032,.397,-.05),Tr=P(0,.23,0),iy=P(-.035,.381,-.15),Wu=ie(0,Math.PI);function ny(){const s=new Me;for(let e=0;e<=10;e++){const i=e/10,n=.012*(1-.68*i*i);for(let a=0;a<=12;a++){const r=a*Math.PI/6,o=Math.sin(r)*(.0049-.002*i),l=s.add(Math.cos(r)*n,o-.008*i*(.76+.24*i),-.0194*i,0,0);a<6?s.col.push(.082,.021,.016):s.col.push(.024,.019,.015),e&&a&&s.quad(l-14,l-13,l,l-1)}}const t=se(s.finish(),new Ae({vertexColors:!0,roughness:.59,side:2}));return t.position.set(-.035,.394,-.131),t.visible=!1,t}function sy(s){const{full:t,firstHead:e}=Rc(s.meshes.juvenile.clone().applyMatrix4(Wu),Ur,0),i=new Ln(1,52,29),n=i.getAttribute("position");for(let N=0;N<n.count;N++){const z=n.getX(N),R=n.getY(N),F=n.getZ(N),O=b(.13,.52,R),G=.004*Math.cos(17*z+6*R)+.0024*Math.sin(31*z-9*R),I=.051+.04*O+.011*b(.33,.77,Math.abs(z))+G*O,k=1+.016*Math.sin(21*z+8*R)*Math.cos(11*F+6*z)+.008*Math.sin(39*z+41*R)*Math.cos(41*F-17*R);n.setXYZ(N,-.034+z*.099*k,.42+R*.111*k,-.047+F*(F<0?I:.094)*k),i.getAttribute("uv").setX(N,-2)}i.computeVertexNormals();const a=bi([t,i]),r=a.getAttribute("position"),o=a.getAttribute("normal"),l=a.getAttribute("uv"),c=a.getIndex(),h=new Me,d=be(32654),u=new Float32Array(c.count/3),f=P(),p=P(),v=P(),g=P(),m=P(),x=P(),y=P(),M=P(),S=P();let T=0;for(let N=0;N<c.count;N+=3)y.fromBufferAttribute(r,c.getX(N)),M.fromBufferAttribute(r,c.getX(N+1)).sub(y),S.fromBufferAttribute(r,c.getX(N+2)).sub(y),u[N/3]=T+=M.cross(S).length();const _=[],w=[];for(let N=0;N<17600;N++){const z=T*d();let R=0,F=u.length-1;for(;R<F;){const Mt=R+F>>1;u[Mt]<z?R=Mt+1:F=Mt}const O=c.getX(R*3),G=c.getX(R*3+1),I=c.getX(R*3+2),k=Math.sqrt(d()),B=k*d(),W=1-k,Y=(Mt,It)=>Mt.fromBufferAttribute(It,O).multiplyScalar(W).addScaledVector(M.fromBufferAttribute(It,G),k-B).addScaledVector(S.fromBufferAttribute(It,I),B);Y(f,r),Y(p,o).normalize();const nt=f.x+.035,H=f.y,et=f.z;if(H<.07||H>.544||p.y<-.81)continue;const rt=et<-.106&&Math.abs(nt)<.062&&H>.453&&H<.492;if(!rt&&et<-.09&&Math.abs(nt)<.061&&H>.373&&H<.472)continue;const ct=H>.463,ot=p.z+.2*p.y,dt=(.006+d()**1.45*.019)*(H<.17?.48:1),ut=l.getX(O)*W+l.getX(G)*(k-B)+l.getX(I)*B,lt=l.getY(O)*W+l.getY(G)*(k-B)+l.getY(I)*B;g.copy(f).addScaledVector(p,-.0022);for(let Mt=0;Mt<(rt?6:2);Mt++){const It=33e-5+d()*94e-5,Rt=Mt*1.35+d()*.57;v.set(ot,.12*d(),-p.x).normalize().applyAxisAngle(p,Rt).multiplyScalar(It);const Ft=dt*(.48+d()*.58);m.copy(f).addScaledVector(p,Ft*.51),m.y+=Ft*(ct?.22:-.82),m.z+=Ft*(.51+d()*.35),m.x+=Ft*(.77*d()-.385+.25*Math.sin(44*et+18*H)),rt&&(m.z=f.z-Ft*.52,m.x=f.x+Ft*(-nt*3+(d()-.5)*.7),m.y=f.y-Ft*(.36+.37*d())*b(.453,.47,H)),x.lerpVectors(g,m,.52).addScaledVector(p,Ft*.25),x.x+=Ft*.096*Math.sin(130*H+52*nt);const kt=h.add(g.x-v.x,g.y-v.y,g.z-v.z,ut-46e-5,lt);h.add(g.x+v.x,g.y+v.y,g.z+v.z,ut+46e-5,lt),v.multiplyScalar(.54),h.add(x.x-v.x,x.y-v.y,x.z-v.z,ut-25e-5,lt+54e-5),h.add(x.x+v.x,x.y+v.y,x.z+v.z,ut+25e-5,lt+54e-5),h.add(m.x,m.y,m.z,ut,lt+.0011),h.faces.push(kt,kt+2,kt+1,kt+1,kt+2,kt+3,kt+2,kt+4,kt+3);for(let Ot=0;Ot<5;Ot++)_.push(+(O>=e)),h.normals.push(p.x,p.y,p.z),Ot===4?w.push(m.x-g.x,m.y-g.y,m.z-g.z):Ot>1?w.push(x.x-g.x,x.y-g.y,x.z-g.z):w.push(0,0,0)}}const A=r.count,E=bi([a,h.finish()]),D=new Float32Array(E.getAttribute("position").count*3);return D.set(w,A*3),E.setAttribute("strand",new We(D,3)),{shape:E,head:N=>N<A?N>=e:!!_[N-A]}}const vd=new WeakMap;function ay(s,t,e,i,n){const a=ki(s.maps.mantle,s.maps["mantle-n"],.48);return a.onBeforeCompile=r=>{Object.assign(r.uniforms,{ageDays:e,downMap:{value:s.maps.down},rainOnDown:i,warmth:{value:n?0:1},edgeLight:t.keyLight,solarDir:t.sunDir});const o=`varying vec3 raw,coatNormal; varying float hood; uniform float ageDays,rainOnDown;
`;r.vertexShader=o+`attribute vec3 strand;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      hood=1.-step(-1.,uv.x);
      raw=position-strand;
      coatNormal=normal;
      transformed-=strand*(.72*smoothstep(31.,71.,ageDays)+.18*rainOnDown);
    `),r.fragmentShader=o+`uniform sampler2D downMap;uniform float warmth;uniform vec3 edgeLight,solarDir;
`+r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 c=diffuseColor.rgb;
      vec3 w=pow(abs(coatNormal),vec3(4.));
      w/=max(.001,w.x+w.y+w.z);
      vec3 p=raw*vec3(2.58,2.12,2.58)+.32*warmth;
      vec3 tuft=w.x*texture2D(downMap,p.zy).rgb+w.y*texture2D(downMap,p.xz).rgb+w.z*texture2D(downMap,p.xy).rgb;
      float l=mix(dot(c,vec3(.29,.54,.17)),.16,hood);
      vec2 face=vec2(abs(raw.x+.035),raw.y-.438);
      float front=1.-smoothstep(-.107,-.072,raw.z);
      float disc=front*(1.-smoothstep(.055,.086,length(vec2(face.x*.83,face.y))));
      float eyes=front*(1.-smoothstep(.014,.037,length(vec2(face.x-.032,face.y))));
      float beak=(1.-smoothstep(-.137,-.109,raw.z))*(1.-smoothstep(.012,.027,face.x))*(1.-smoothstep(.024,.036,abs(raw.y-.402)));
      float edge=disc*smoothstep(.031,.078,length(face));
      float wings=smoothstep(.057,.115,abs(raw.x))*(1.-smoothstep(.29,.364,raw.y));
      float cap=smoothstep(.47,.515,raw.y);
      float brown=smoothstep(30.,85.,ageDays+23.*wings+6.*cap+12.*(tuft.g-.5));
      float brow=smoothstep(.44,.469,raw.y)*front;
      l=mix(l,.177,brow*(1.-smoothstep(26.,40.,ageDays)));
      float detail=clamp(max(brown, .17*disc+.48*eyes+.49*edge*smoothstep(23.,27.,ageDays)),0.,1.);
      detail*=1.-.76*brow*(1.-smoothstep(27.,41.,ageDays));
      float bands=smoothstep(22.,36.,ageDays)*.105*sin(raw.y*287.+11.*raw.x+tuft.g*4.+cos(raw.z*81.));
      float base=mix(.37,.18,smoothstep(19.,39.,ageDays))+.36*sqrt(max(.0,l))+bands*(1.-disc);
      vec3 down=base*vec3(1.,.94,.843)*(.14+1.22*tuft.r+.17*tuft.g+.10*tuft.b);
      down*=mix(vec3(.945,.981,1.05),vec3(1.038,.972,.887),warmth);
      down*=1.-edge*.38*smoothstep(24.,28.,ageDays);
      vec3 body=mix(down,c,detail*(1.-hood));
      body*=1.-.54*eyes*(1.-smoothstep(34.,57.,ageDays));
      body*=1.-.43*edge*smoothstep(25.,36.,ageDays);
      body=mix(body,c,max(max(beak,eyes*.85),1.-smoothstep(.083,.13,raw.y)));
      diffuseColor.rgb=body*(1.-.27*rainOnDown);
    `).replace("#include <normal_fragment_maps>",`
      vec3 skinNormal=normal;
      #include <normal_fragment_maps>
      float coat=(1.-detail)*(1.-max(eyes,beak));
      float bumps=tuft.r+.22*tuft.g;
      vec3 fibres=dFdx(bumps)*normalize(dFdx(vViewPosition))+dFdy(bumps)*normalize(dFdy(vViewPosition));
      normal=normalize(mix(normal,skinNormal,clamp(.82*coat+hood,0.,1.))+.68*fibres*coat);
    `).replace("#include <opaque_fragment>",`
      float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
      float forward=pow(max(0.,dot(normalize(-vViewPosition),mat3(viewMatrix)*solarDir)),3.);
      outgoingLight+=edgeLight*diffuseColor.rgb*rim*(.066+.72*forward);
      #include <opaque_fragment>
    `)},a}class eo{constructor(t,e,i){this.i=i;let n=vd.get(t);n||(n=sy(t),vd.set(t,n));const a=n.shape.getAttribute("uv");this.rig=new xs(n.shape,ay(t,e,this.age,this.wet,i),11,(r,o,l,c)=>{if(a.getX(c)<-1)return[0,0,0,0,0,0,1];if(n.head(c)){const g=b(.468,.516,o);return[0,1-g,g]}const h=Math.abs(.887*r-.462*l),d=.462*r+.887*l,u=Math.max(b(.056,.118,h),b(.014,.126,d));if(o>.271){const[g,m,x,y]=Nu(o);return[g*(1-u),0,0,0,0,0,0,m,x,y,g*u]}const f=b(.198,.09,o)*b(.023,.096,l),p=b(.146,.071,o)*(1-f),v=1-p-f;return[v*(1-u),0,0,r<0?p:0,r<0?0:p,f,0,0,0,0,v*u]}),this.eyes=new Iu(e,Wu),this.rig.joints[1].add(this.eyes.group,this.lower),this.wings=new mo(t,this.wet),this.wings.group.visible=!1,this.mesh.add(this.wings.group)}i;eyes;lower=ny();rig;age={value:0};wet={value:0};wings;displayAge=0;azimuth=new Ga;elevation=new Ga;extension=0;gathering=0;gaze=0;roll=0;tilt=0;last=-1;stance=new Fu;neck=new ku;previous=null;beak=P();inside=P();get mesh(){return this.rig.mesh}pose(t){const e=this.i,i=t.young[e],n=t.brood.young[e];if(this.mesh.visible=i.visible&&(i.leaving!==null||Pe(i,t.bird)<97),!this.mesh.visible)return;const a=t.air.time,r=$(a-this.last,0,.12),o=this.previous!==i||a-this.last>.3;this.previous=i,this.last=a,this.wet.value=t.air.wet;const l=Pe(i,t.bird),c=$(Yt(Dt(i,t.bird)-i.heading),-1.58,1.58),h=(1-b(4,12,l))*(1-i.jump),d=(a+e*5.7)%(e?13.8:16.1),u=d<2.1?-.38:d<4.76?.44:d<6.1?.08:d<9.3?-.67:d<11.8?.46:.03,f=t.voices.pulse(e?"begHigh":"beg",a),p=h*(i.alert||t.carry||i.reaching||i.calling||i.approachingParent?1:d<4.76?.12:e?.87:.62),v=i.hunting?0:(it(u*(1-i.jump),c,p)+.025*Math.cos(a*1.6+e))*(1-i.cling)*(1-i.scamper)*(1-i.peck),g=e&&i.approachingParent&&!i.enRoute&&!i.calling?i.crouch:0,m=((d<2.1?.135:d<4.76?-.074:.008)*(e?1.17:.81)+.255*g)*(1-i.jump)-.06*f,x=i.hunting,y=t.practice?.child===e?t.practice.time-un:x?.stage==="eat"&&x.caught?x.age*.82:-1,M=t.brood.serving>0&&!t.brood.servingPrey&&t.brood.recipient===e?t.brood.mealProgress:-1,S=Math.max(qt(y,.342,.573,.703,.944),qt(M,.527,.669,.71,.888)),T=x?.stage==="watch"?Math.atan2(x.target.y-i.y-.23,Pe(x.target,i)):x?.stage==="down"?-.31:(d<2.1?-.22:.027)+.36*f+.32*i.reaching-.62*i.peck-.27*Number(i.alert);o&&(this.azimuth.reset(),this.elevation.reset(),this.extension=i.spread,this.gathering=0),this.gaze=o?v:this.azimuth.update(this.gaze,v,24,7.26,r),this.roll=o?m:ne(this.roll,m,7,r);const _=it(T+.73*S-.51*g,.42+.086*i.step,i.cling);this.tilt=o?_:this.elevation.update(this.tilt,_,21,5.97,r);const w=1-b(.008,.092,Math.abs((a+e*2.1)%(e?5.61:7.68)-3.82));this.eyes.update(1-t.air.sunlight+.21*t.air.dusk+.89*(1-b(21,47,n.age)),Math.max(w,.82*i.peck));const A=this.stance;o||i.jump>.08||i.enRoute||i.cling||i.scamper?A.reset(i.heading,0):A.update(i.heading+this.gaze,i.heading,r),this.displayAge=o?n.age:ne(this.displayAge,n.age,3.78,r),o&&this.neck.reset();const E=Math.max(qt(y,.055,.183,.308,.396),.72*qt(y,.427,.594,.697,.862),.78*qt(M,.319,.465,.631,.753));this.draw({...n,age:this.displayAge},i,a,f,r,E)}portrait(t){const e=new tn(this.i);e.heading=Math.PI+(this.i?.3:-.24),e.x=this.i?.165:-.165,e.crouch=.12*(1-b(24,39,t.age)),this.stance.reset(e.heading,0),this.roll=this.i?-.081:.04,this.tilt=-.03,this.gaze=Math.PI-e.heading,this.eyes.update(.26+.84*(1-b(21,47,t.age)),0),this.mesh.visible=!0,this.neck.reset(),this.extension=this.gathering=0,this.draw(t,e,0,0,0)}draw(t,e,i,n,a,r=0){const o=this.i,l=this.age.value=t.age,c=b(21,63,l),h=b(25,37,l),d=.03+.4*b(22,25,l)+.19*b(34,49,l)+.38*b(55,95,l),u=this.stance,f=e.jump,p=f*e.spread,v=.0052*Math.sin(i*(o?3.54:3.13)+o*2.47)*(1-f),g=.058*e.crouch+u.dip+.058*(1-h)*(1-f),m=-(1.06+.113*c)*p*(1-.41*e.flare)-.23*e.peck-.096*e.reaching-.112*e.crouch+.14*e.cling-.17*e.scamper,x=Ai(u.shift,v-g+.012*n,0).multiply(we(Tr,ie(m,-.48,-u.shift))).multiply(ei(1.18-.21*c-.14*p,.71+.29*c+.07*p,1.165-.18*c-.22*p+v));this.rig.set(0,x);const y=b(.1,.68,e.spread)*(.57+.43*c);if(y){const N=ie(0,.48).multiply(ei(1-.215*y,1-.19*y,1-.58*y)).multiply(ie(0,-.48)),z=Tr.clone().add(P(.026*y,0,.051*y));this.rig.set(10,x.clone().multiply(we(Tr,N,z)))}else this.rig.set(10,x);const M=this.neck.follow(this.gaze,this.tilt,a),S=Ur.clone().applyMatrix4(x);S.x+=(.008*Math.sin(this.gaze)+.022*M.turn+.003*Math.sin(i*1.43+o))*(1-f);const T=e.enRoute?(.006+.005*c)*e.beat*p*Math.cos(Vt*e.phase):0;S.y+=.011+.018*n+.019*e.reaching-.022*e.peck-.021*p-T,S.z-=.047*e.reaching+.011*p+.034*e.peck;const _=we(Ur,ie(this.tilt-e.pitch*.69,-this.gaze+Yt(u.bearing-e.heading),this.roll+e.bank*.68).multiply(ei(1.21-.19*c,1.065-.06*c,1.14-.12*c)),S);this.rig.set(1,_),this.neck.pose(this.rig,7,Ur,x,S,p,n,e.beat*p,e.peck,0);const w=Math.max(n,r,e.reaching*.75*(1-e.peck));this.lower.visible=w>.03,this.lower.rotation.x=-w*.62,this.lower.scale.y=.72+.28*w,this.rig.set(2,_.clone().multiply(we(P(-.034,.48,-.058),ie(1.09*p+.41*Number(e.alert)+.086*M.motion,.34*M.turn).multiply(ei(.66+.34*d,d*(1-.44*p),.71+.29*d)))));const A=1-.21*b(23,29,l)-.79*b(34,64,l);this.rig.set(6,_.clone().multiply(we(P(-.034,.421,-.047),ei(.64+.36*A,.53+.47*A,.62+.38*A))));const E=Su(t,o);for(let N=0;N<2;N++){const z=N?1:-1,R=N?u.right:u.left,F=(e.stride+.5*N)%1,O=b(.5,1,F),G=Math.sin(O*Math.PI),I=(F-O-.25)/E,k=1-e.scamper-e.cling,B=Math.max(0,z*e.step)*.019*k+R.lift+.036*G*e.scamper+e.cling*(.038-.237*I),W=e.step*.022*z*k+.223*e.scamper*I-e.cling*(.078-.062*G),Y=Ai(0,B+.111*p*(1-e.flare)+.008*(1-h),W+.09*p-.192*e.flare*p).multiply(ie(-.54*p+.87*e.flare+e.cling*(.78-.49*G),Yt(u.bearing-R.bearing)-.48)).multiply(ei(1,.46+.54*h,1));this.rig.set(3+N,Y)}this.rig.set(5,we(Tr,ie(-1.18*p-.28*e.crouch,-.48)).multiply(ei(.89,.82+.18*c,.75+.25*c))),this.mesh.scale.setScalar(E),this.mesh.position.set(e.x,e.y,e.z),this.mesh.rotation.set(e.pitch,-u.bearing,-e.bank,"YXZ"),this.mesh.updateMatrix(),this.beak.copy(iy).applyMatrix4(_).applyMatrix4(this.mesh.matrix),this.inside.set(-.035,.401,-.122).applyMatrix4(_).applyMatrix4(this.mesh.matrix);const D=.51+.49*b(35,64,l);this.wings.group.position.set(u.shift,.184+.049*c-g+v,0),this.wings.group.scale.set(D,D,.83+.17*D),e.spread<this.extension-1e-4?(this.extension=ne(this.extension,e.spread,15,a),this.gathering+=a):(this.extension=e.spread,this.gathering=0),this.wings.update({spread:this.extension,phase:e.phase,beating:e.beat,tuck:0,flare:e.flare,bank:e.bank,alpha:.09,dive:0},i,0,void 0,this.gathering||void 0)}}class ry{constructor(t,e){this.species=t;const i=t==="rabbit",n=t==="vole",a=i?e.meshes.rabbit.clone():e.meshes.rat.clone().translate(-.019,0,-.022);if(a.rotateY(Math.PI),n){const o=a.getAttribute("position");for(let l=0;l<o.count;l++){const c=o.getY(l),h=o.getZ(l),d=b(.032,.083,h)*b(.064,.023,c);o.setX(l,o.getX(l)*(1-.67*d-.13*b(.173,.215,c))),o.setY(l,c-.017*b(.174,.219,c)),o.setZ(l,h*(1-.52*d))}a.computeVertexNormals()}const r=Cu(e,t);this.rig=new xs(a,r,4,(o,l)=>{const c=b(i?.206:.133,i?.277:.178,l),h=c*b(i?.318:.189,i?.379:.22,l),d=b(i?.116:.047,i?.033:.016,l);return[1-d-c,d,c-h,h]}),this.group.add(this.rig.mesh)}species;rig;group=new ke;active=-1;pose(t,e){const i=this.species==="rabbit",n=t.mode==="startle"||t.mode==="still",a=$(t.speed*3),r=t.stride*Vt,o=Math.max(0,Math.sin(r))*(i?.052:.014)*a,l=(i?-.264:-1.06)+(n?.17:0)+Math.cos(r)*a*.067,c=i?P(0,.082,.031):P(0,.044,.031),h=i?P(0,.261,-.068):P(0,.168,-.022),d=we(c,ie(l).multiply(ei(1,1+.061*a*Math.cos(r),1))),u=d.clone().multiply(we(h,ie(-l*.86+(n?.09:-.28)+Math.sin(e*3.4)*.034,Math.sin(e*2)*.125))),f=u.clone().multiply(we(P(0,i?.306:.184,i?-.092:-.022),ie(-.63*a+.06*Math.sin(e*17))));this.rig.set(0,d),this.rig.set(1,Ai(0,0,Math.sin(r)*a*(i?.042:.012))),this.rig.set(2,u),this.rig.set(3,f);const p=i?.66:this.species==="vole"?.674:.557;this.group.scale.set(p*(i?1:1.13),p*(i?.89:1),p),this.group.position.set(t.x,t.y+o,t.z),this.group.rotation.set(0,-t.heading,0)}}class oy{constructor(t,e,i){this.scene=t,this.a=e,this.mood=i,this.visitors=new ey(t,e,i),this.stores=new ux(t,e),this.young=[new eo(e,i,0),new eo(e,i,1)],this.food=new Ix(t,e),t.add(...this.young.map(n=>n.mesh));for(const n of["vole","mouse","rabbit"])for(let a=0;a<7;a++){const r=new ry(n,e);this.pool.push(r),t.add(r.group)}}scene;a;mood;nursery;get mother(){return this.nursery?.mate}young;visitors;pool=[];food;stores;detail(t,e){this.stores.detail(t,e),this.food.detail(t,e)}prepare(t,e){if(this.young.forEach(i=>i.pose(t)),t.feeding&&!t.courtship&&!t.brood.attended&&t.brood.recipient<0){const i=t.offering,n=P().copy(ps(t.brood.cachedBefore));n.y+=t.brood.servingPrey==="rabbit"?.123:.073,e.touch={point:n,weight:b(.391,.504,i)*b(.734,.578,i)}}if(t.feeding&&t.brood.recipient>=0){const i=this.young[t.brood.recipient],n=t.offering,a=this.young[1-t.brood.recipient],r=t.brood.sharing&&a.mesh.visible,o=r?b(.363,.492,n)*b(.831,.722,n):b(.37,.506,n)*b(.715,.583,n);if(i.mesh.visible&&o>0){const l=i.beak.clone();if(r){const c=b(.544,.674,n);l.lerp(a.beak,c),l.y+=.037*Math.sin(Math.PI*c)}e.touch={point:l,weight:o}}}}update(t,e,i,n){(t.brood.attended||t.courtship?.found)&&!this.nursery&&(this.nursery=new Yx(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery?.update(t,e,i,n),this.visitors.update(t,i);const a=t.air.time,r=t.bird,o=this.mood.disturbance.value;for(const f of o)f.set(0,-50,0,0);o[0].set(r.x,r.y-.15,r.z,.43+.35*r.beating);const l=t.life.animals.filter(f=>f.mode!=="hidden"&&Et(f,r)<40).sort((f,p)=>Et(f,r)-Et(p,r));for(const f of this.pool)f.group.visible=!1,f.active=-1;let c=1;const h=t.hunter;h&&o[0].set(h.x,h.y,h.z,.85);const d=t.encounters.active;if(d?.kind==="fox"){const f=Jr(d),p=t.young[d.child];o[c++].set(f.x,f.y,f.z,.74),o[t.home?0:c++].set(p.x,p.y,p.z,.53)}if(t.practice){const f=Rn(t.practice),p=t.young[t.practice.child];o[c++].set(f.x,f.y,f.z,1.25),o[t.site===t.practice.site?0:c++].set(p.x,p.y,p.z,.84)}for(const f of l){const p=this.pool.find(v=>v.species===f.species&&v.active===-1);p&&(p.group.visible=!0,p.active=f.id,p.pose(f,a+f.id),c<o.length&&o[c++].set(f.x,f.y,f.z,Ve[f.species].length*1.38+.062))}const u=t.practice;if(u&&u.time<un){const f=this.pool.find(p=>p.species===u.kind&&p.active===-1);if(f){const p=Rn(u);f.group.visible=!0,f.pose({...p,mode:"running",speed:u.time>.7?Ve[u.kind].run:0,stride:a*6.3,heading:Dt(p,Rn(u,u.time+.02))},a)}}this.food.update(t,e,this.young,this.nursery),this.stores.update(t.brood,this.young[t.brood.recipient],Et(r,Sn)<22,this.food.visibleStores,i)}}function cy(s){const t=be(2881),e=[],i=[];for(let l=0;l<7900;l++){const c=t()*28,h=t()*22,d=t()*28;e.push(c,h,d,c,h,d),i.push(0,.086+t()*.255)}const n=new li;n.setAttribute("position",new Xe(e,3)),n.setAttribute("end",new Xe(i,1));const a={value:0},r=new ui({transparent:!0,depthWrite:!1,uniforms:{...s,amount:a},vertexShader:`
  uniform vec2 wind,drift;
  uniform float seconds,amount;
  attribute float end;
  varying float alpha;
  void main(){
   vec3 volume=vec3(28.,22.,28.);
   vec3 fall=vec3(wind.x*.82,-8.34,wind.y*.82);
   vec3 base=position+vec3(drift.x*.82,-8.34*seconds,drift.y*.82);
   vec3 v=mod(base-cameraPosition+volume*.5,volume)-volume*.5;
   float d=length(v);
   alpha=amount*(1.-smoothstep(6.,14.,d))*smoothstep(.7,3.,d)*(.049+end*.19);
   vec3 p=cameraPosition+v+end*fall*.12;
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }`,fragmentShader:`
   varying float alpha;
   uniform float night;
   void main(){gl_FragColor=vec4(mix(vec3(.56,.7,.76),vec3(.106,.158,.21),night),alpha);}
  `}),o=new Wf(n,r);return o.frustumCulled=!1,{object:o,amount:a}}function ly(s){const t=be(889),e=[];for(let r=0;r<940;r++)e.push(t()*22,t()*16,t()*22);const i=new li;i.setAttribute("position",new Xe(e,3));const n=new ui({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
    varying float alpha;
    uniform vec2 drift;
    uniform vec3 sunDir;
    uniform float seconds,sun,overcast;
    void main(){
     vec3 box=vec3(22.,16.,22.);
     float a=position.x*13.+position.z+seconds*.99;
     vec3 flow=vec3(drift.x*.33,.074*seconds,drift.y*.33);
     vec3 p=position+flow+vec3(sin(a),sin(a*1.67),cos(a*.24))*.27;
     vec3 v=mod(p-cameraPosition+box*.5,box)-box*.5;
     float d=length(v);
     float scattering=pow(max(0.,dot(normalize(v),sunDir)),5.);
     alpha=(1.-smoothstep(5.,10.,d))*smoothstep(.4,1.5,d)*(.14+.35*scattering)*sun*(1.-overcast);
     gl_Position=projectionMatrix*viewMatrix*vec4(v+cameraPosition,1.);
     gl_PointSize=clamp(7.4/max(d,.15),1.25,6.);
    }
   `,fragmentShader:`
    varying float alpha;
    void main(){
      float r=length(gl_PointCoord-.5);
      gl_FragColor=vec4(1.4,.88,.37,alpha*(1.-smoothstep(.15,.5,r)));
    }
   `}),a=new qf(i,n);return a.frustumCulled=!1,a}class hy{rain;dust;constructor(t,e){this.rain=cy(e),this.dust=ly(e),t.add(this.rain.object,this.dust)}update(t,e,i){this.rain.amount.value=t,this.rain.object.visible=t>.012,this.dust.visible=e<13&&t<.1&&i<.12}}const zs=520,hs=400;class dy{constructor(t,e,i){this.renderer=t,this.a=e;const n=P(-.55,.57,.6).normalize(),a={...i,night:{value:0},sun:{value:1},sunDir:{value:n},ambientLight:{value:new Xt(.24,.255,.29)},keyLight:{value:new Xt(.93,.79,.58)}};this.mood=a,this.birds=[new eo(e,a,0),new eo(e,a,1)];const r=new ea(16771265,2.16);r.position.copy(n);const o=new ea(16768689,3.24);o.position.set(.88,.62,-.73);const l=se(ve([P(-.55,-.057,-.036),P(-.161,-.05,0),P(.16,-.045,0),P(.46,-.029,-.03)],.061,.039,19),ki(e.maps.bark,e.maps["bark-n"]));this.perch=l,this.scene.add(...this.birds.map(c=>c.mesh),l,r,o,new ao(14806271,13350289,1.66)),this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0)}renderer;a;scene=new Ha;camera=new aa(-.416,.416,.32,-.32,.1,4);birds;perch;nursery;mood;target=new Ci(zs,hs,{samples:4,colorSpace:Ei});cache=new Map;draw(t){const e=t.hatched!==void 0;if(this.perch.visible=!e,e&&!this.nursery&&(this.nursery=new Ou(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery&&(this.nursery.group.visible=e),e){const h=this.nursery;h.group.scale.setScalar(4.19/(1+t.ages[0]*.057)),h.pose(t.ages,t.hatched,3.51,0,-1,0),this.camera.position.set(.37,1.9,2.13),this.camera.lookAt(0,.092,.085)}else this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0);this.birds.forEach(h=>h.mesh.visible=!e),e||this.birds.forEach((h,d)=>h.portrait({age:t.ages[d],strength:t.strength[d],full:1,feeds:0,behind:0}));const i=this.renderer,n=i.getRenderTarget(),a=i.getClearColor(new Xt),r=i.getClearAlpha(),o=new Uint8Array(zs*hs*4);try{i.setRenderTarget(this.target),i.setClearColor(0,0),i.clear(),i.render(this.scene,this.camera),i.readRenderTargetPixels(this.target,0,0,zs,hs,o)}finally{i.setRenderTarget(n),i.setClearColor(a,r)}const l=new ImageData(zs,hs),c=zs*4;for(let h=0;h<hs;h++)l.data.set(o.subarray(h*c,(h+1)*c),(hs-1-h)*c);return l}show(t,e){const i=[e.hatched??-1,...e.ages,...e.strength].map(a=>a.toFixed(3)).join("/");let n=this.cache.get(i);n||(n=this.draw(e),this.cache.size>=6&&this.cache.delete(this.cache.keys().next().value),this.cache.set(i,n)),t.width=zs,t.height=hs,t.getContext("2d")?.putImageData(n,0,0)}}class uy{constructor(t,e){this.renderer=t,this.a=e;const i=this.renderer,n=this.scene;i.shadowMap.enabled=!0,i.shadowMap.type=1,this.light=new Wv(n,e);const a=this.light.mood;this.terrain=new sx(n,e,a,i),this.forest=new vx(n,i,e,a),this.owl=new rl(e,a),this.owl.group.traverse(r=>r.layers.enable(1)),n.add(this.owl.group),this.fauna=new oy(n,e,a),this.weather=new hy(n,a),this.lens=new qv(i),this.lens.prepare(n,this.camera.lens),i.initTexture(e.maps.feathers)}renderer;a;scene=new Ha;camera=new Ov;owl;light;lens;terrain;forest;fauna;weather;quality="auto";scale=1;frame=0;mean=0;samples=0;adaptive=1;width=0;height=0;adapt=0;gallery;clearing;portrait(t,e){this.gallery??=new dy(this.renderer,this.a,this.light.mood),this.gallery.show(t,e)}resize(t,e,i=this.quality){this.width=Math.max(1,t),this.height=Math.max(1,e),this.quality!==i&&(this.adaptive=1),this.quality=i;const a=Math.min(devicePixelRatio,Math.sqrt((i==="high"?475e4:i==="low"?75e4:i==="balanced"?149e4:245e4)/(this.width*this.height)));this.scale=a*(i==="auto"?this.adaptive:1),this.camera.resize(this.width,this.height),this.lens.resize(Math.max(1,Math.round(this.width*this.scale)),Math.max(1,Math.round(this.height*this.scale)))}timing(t){if(this.quality!=="auto"||t<=0||t>.18||this.frame<40||(this.mean+=t,this.samples++,this.samples<90))return;const e=this.mean*1e3/this.samples;this.mean=this.samples=0;const i=this.adaptive;e>32&&(this.adaptive=$(this.adaptive-.16,.52,1)),e<18.8&&(this.adaptive=$(this.adaptive+.08,.52,1)),Math.abs(i-this.adaptive)>.001&&this.resize(this.width,this.height)}update(t,e,i){const n=t.bird,a=t.air,r=this.camera,o=i?.attention()??r.attention(t,e);this.fauna.prepare(t,o),this.owl.update(n,a,o,e),i||r.update(t,this.owl,e),this.adapt=ne(this.adapt,t.vision?1:0,t.vision?1.16:3.9,e);const l=t.ripple;this.light.mood.ripple.value.set(l.x,l.z,l.at),this.fauna.update(t,this.owl,e,i),i?.name==="loss"?(this.clearing||(this.clearing=new gv(this.a),this.scene.add(this.clearing.group)),this.clearing.group.visible=!0,this.clearing.update(i.time)):this.clearing&&(this.clearing.group.visible=!1),i&&i.frame(r,this.owl,this.fauna.mother),this.weather.update(a.rain,n.agl,a.night);const c=i?.name==="loss"&&i.time>5&&i.time<12.66?this.fauna.mother.group.position:this.owl.group.position;this.light.update(a,c,!n.flying&&!t.listening)}draw(t){const e=this.renderer,i=t.bird,n=this.camera,a=this.quality==="low"||this.adaptive<.76;this.owl.detail(n.lens,a),this.fauna.detail(n.lens,a),this.fauna.mother?.detail(n.lens,a),this.forest.update(i),this.terrain.update(i.x,i.z),(!a||this.frame%2===0)&&this.terrain.river.draw(e,this.scene,n.lens),e.shadowMap.autoUpdate=!a||this.frame%2===0,this.lens.draw(this.scene,n.lens,t.air,n.focus,n.aperture*(a?.63:1),this.adapt),this.frame++}}const zr=["fair","breeze","showers","mist"],cl={fair:"Clear",breeze:"Rising wind",showers:"Rain",mist:"Ground mist"};class fy{hour=19.36;day=1;time=0;weather="fair";wind={x:0,z:0};drift={x:0,z:0};windSpeed=0;windFrom=0;rain=0;fog=0;wet=0;groundWet=0;solar=0;sunBearing=.27;sunlight=0;dusk=0;night=0;rate=1;advancing=0;get skipping(){return this.advancing>0}get phase(){return this.hour<5.2||this.hour>=21.1?"Night":this.hour<6.7?"First light":this.hour<18.45?"Daylight":this.hour<19.83?"Golden hour":"Twilight"}constructor(){this.update(0,{x:0,z:0})}advance(t=!1,e=!1){if(e){this.advancing=(this.hour<5.2?5.52:29.52)-this.hour;return}if(t){this.advancing=(this.hour>=19.24?43.32:19.32)-this.hour;return}const i=[5.52,9.2,19.32,20.24,22,29.52].find(n=>n>this.hour+.08);this.advancing=i-this.hour}stop(){this.advancing=0}change(){this.weather=zr[(zr.indexOf(this.weather)+1)%zr.length]}update(t,e){this.time+=t;const i=this.time;if(this.advancing>0){const c=Math.min(this.advancing,Math.max(.22,this.advancing*1.55)*t);this.advancing-=c,this.hour+=c}else this.hour+=t*this.rate/270;this.hour>=24&&(this.hour-=24,this.day++);const n=(this.hour-5.56)*Math.PI/14.35;this.solar=Math.sin(n)*.82,this.sunBearing=.275+(n-Math.PI)*.84,this.sunlight=b(-.04,.095,this.solar),this.dusk=1-b(.03,.36,Math.abs(this.solar)),this.night=b(-.015,-.235,this.solar);const a=this.weather==="showers";this.rain=ne(this.rain,a?.82:0,1.1,t),this.fog=ne(this.fog,this.weather==="mist"?1:a?.38:0,.72,t),this.wet=$(this.wet+(this.rain>.08?t*this.rain*.024:-t*.009)),this.groundWet=ne(this.groundWet,this.rain,this.rain>.08?.097:.004+this.sunlight*.014,t);const r=.34*Math.sin(i*.57+e.z*.012)+.24*Math.sin(i*.186-e.x*.042)+.12*Math.cos(i*1.63),o=a?3.35:this.weather==="breeze"?4.35:this.weather==="mist"?.48:1.24;this.windSpeed=t===0?o:ne(this.windSpeed,o*$(1+r*.56,.5,1.55),2.5,t),this.windFrom=(293+18*Math.sin(i*.043)+5*Math.sin(.45*i+e.x*.05))*av;const l=He(this.windFrom+Math.PI);this.wind.x=l.x*this.windSpeed,this.wind.z=l.z*this.windSpeed,this.drift.x+=t*this.wind.x,this.drift.z+=t*this.wind.z}vertical(t){return this.windSpeed*(Math.sin(t.x*.18+this.time*.25)*.047+Math.cos(t.z*.21-this.time*.63)*.027)}get moonlight(){return it(.5,1,.5+.5*Math.cos((this.day-1)/29.5*Vt))}}const py=new Set(["pause","resume","guide","settings","map","notes","fullscreen","look","quiet","sound","instrument","view","night"]),my=new Set(["home","perch","wait","dusk","weather","watch"]),gy=3,vy=7,xy=.3,yy=2.6;function by(s,t,e){for(let i=2;i<=e+5;i+=1.5)if(Ui(s.x+t.x*i,s.z+t.z*i)<.35)return!1;for(const i of el){const n=i.x-s.x,a=i.z-s.z,r=n*t.x+a*t.z;if(!(r<1.4||r>e+6)&&Math.abs(n*t.z-a*t.x)<i.radius+1.7)return!1}return!0}class _y{constructor(t){this.world=t}world;stage=null;held=!1;reason=null;attempts=0;prey=null;distance=0;moved=()=>{};ended=t=>{};perch=null;spot={x:0,z:0};waiting=null;taught=new Set;missAt=0;since=0;loud=0;clock=0;get active(){return this.stage!==null}get calm(){return this.world.air.windSpeed<yy}get card(){return this.stage?this.stage==="retry"?this.reason:this.waiting?this.waiting:this.stage==="glide"||this.stage==="approach"?null:this.stage:null}begin(){const t=this.world,e=t.bird;if(this.stage)return!0;if(!e.perch)return t.say(e.flying?"Settle on a perch to begin the lesson":"Fly up to a perch to begin the lesson"),!1;if(t.carry)return t.say("Deliver or eat your catch before the lesson"),!1;if(!this.calm)return t.say("Too windy for the lesson · It works best in calm air"),!1;const i=this.choose(e.perch);if(!i)return t.say("This perch is too low for the lesson · The nest tree works well"),!1;this.perch=e.perch,this.spot=i;let n=1/0;for(const a of t.life.animals){if(a.species==="rabbit")continue;const r=Et(a,this.spot)+(a.mode==="hidden"?30:0);r<n&&(n=r,this.prey=a)}return this.attempts=0,this.taught.clear(),this.missAt=t.missAt,t.air.stop(),t.abort(),t.listen(!1),this.settle(),this.stage="listen",!0}choose(t){const e=Dt(t,jc(t)),i=this.world.air.wind;let n=null,a=1/0;for(let r=0;r<24;r++){const o=(r%2?1:-1)*Math.ceil(r/2)*.2618,l=t.angle+o;if(Math.abs(Yt(l-e))<.9)continue;const c=He(l),h=t.y+jn-Be(t.x+c.x*10,t.z+c.z*10);if(h<gy)continue;const d=i.x*c.x+i.z*c.z,u=$(1+d/vy,.5,1.3);for(const f of[0,1.5,-1.5]){const p=$(Math.max(8+.5*h,2*h),9,22),v=$(p*u,7,Math.max(p,2.8*h))+f,g=Math.abs(o)+Math.abs(f)*.1+Math.max(0,-d)*xy;g>=a||!by(t,c,v)||(a=g,n={x:t.x+c.x*v,z:t.z+c.z*v})}}return n}suits(t){return!!t&&!!this.choose(t)}settle(){const t=this.prey,e=this.spot,i=this.world.air.time;t.x=e.x,t.z=e.z,t.y=Be(e.x,e.z),t.den={x:e.x,z:e.z},t.mode="still",t.until=i+.9,t.speed=t.alarm=t.steps=0,t.nextNoise=i+.25,t.heardAt=i,t.sound={x:e.x,z:e.z},t.volume=.9}tend(){const t=this.prey,e=this.world.air.time,i=Et(t,this.spot);t.mode!=="forage"&&t.mode!=="still"?this.settle():i>4?this.settle():i>1.4&&(t.heading=Dt(t,this.spot)),t.alarm=t.steps=0,e-t.heardAt>2.4&&(t.nextNoise=Math.min(t.nextNoise,e))}fail(t){const e=t==="high"||t==="wide"||t==="adrift";this.reason=e&&this.loud>.5?"flapped":t,this.waiting=null,this.held=this.world.bird.flying,this.stage="retry"}hold(t){this.waiting=t,this.held=!0}learned(t){this.taught.has(t)||(this.taught.add(t),this.world.progress("step"))}release(){this.learned(this.waiting),this.waiting==="glide"&&(this.stage="approach"),this.waiting=null,this.held=!1,this.since=this.world.bird.airTime}launch(){const t=this.world,e=this.prey;e.heardAt=Math.max(e.heardAt,t.air.time-1),e.mode==="hidden"&&this.settle(),t.pursue(e),this.missAt=t.missAt,this.loud=this.clock=0,this.learned("launch"),this.stage="glide"}again(){const t=this.world;this.attempts++,t.perchAt(this.perch),this.settle(),this.missAt=t.missAt,this.held=!1,this.reason=null,t.listen(!0),t.attend(this.prey),this.stage="find",this.moved()}stop(t=!1){this.stage&&(this.stage=this.waiting=this.prey=this.reason=null,this.held=!1,this.ended(t))}update(){const t=this.world,e=t.bird,i=this.prey;if(!(!this.stage||!i))switch(e.flying||(this.distance=Et(e,i)),this.stage){case"listen":this.tend(),e.flying?this.fail("adrift"):t.listening&&(t.attend(i),this.learned("listen"),this.stage="find");break;case"find":this.tend(),e.flying?this.fail("adrift"):t.listening?t.selected!==i&&t.attend(i):this.stage="listen";break;case"glide":case"approach":{if(i.steps=0,t.input.beat&&(this.loud+=e.airTime-this.clock),this.clock=e.airTime,t.carry){this.stage="caught",t.caught>1&&t.progress(),this.since=t.air.time;break}const n=t.missAt>this.missAt;if(!e.flying)this.fail(n?t.miss:"landed");else if(n)this.fail(t.miss);else if(t.guide||e.airTime>16||Et(e,i)>60)this.fail("adrift");else if(this.waiting){const a=t.input;(this.waiting==="glide"?a.pitch<-.3||Math.abs(a.bank)>.3:a.feet)&&this.release()}else if(this.stage==="glide"){if(e.airTime<.38)break;this.taught.has("glide")?this.stage="approach":this.hold("glide")}else!this.taught.has("talons")&&Et(e,i)<$(8.5+(e.agl-3)*1.1,8.5,13.5)&&e.airTime>this.since+.15&&this.hold("talons");break}case"caught":(!t.carry||e.flying||t.air.time-this.since>24)&&this.stop(!0);break}}act(t){if(!this.stage)return!1;const e=this.world;return t==="skip"?(this.stop(),!0):t==="confirm"?(this.stage==="retry"?this.again():this.waiting?(this.waiting==="talons"&&(e.strikeTime=5),this.release()):this.stage==="caught"?this.stop(!0):this.stage==="listen"?e.listen(!0):this.stage==="find"&&this.launch(),!0):py.has(t)?!1:this.held?!0:this.stage==="caught"?!1:t==="hunt"?(this.stage==="listen"?e.listen(!0):this.stage==="find"?this.launch():e.pursue(this.prey),!0):my.has(t)}}const My={start:14.36,seconds:2.2,gain:1.1,notes:[[14,30,.45],[34,58,.68],[96,141,1],[151,179,.83]]},Sy={start:21.64,seconds:2.17,gain:-1,notes:[[20,32,.48],[34,85,.83],[109,149,1],[158,197,.75]]},wy={start:44.8,seconds:2.24,gain:-1.7,notes:[[15,27,.44],[27,67,.88],[94,138,1],[154,189,.89]]},Ty={start:65.33,seconds:1.85,gain:.7,notes:[[12,23,.38],[34,88,1],[107,149,.82]]},Ey={start:80.26,seconds:2.28,gain:1.2,notes:[[15,33,.66],[37,79,.95],[106,154,1],[156,202,.81]]},Ay={start:102.32,seconds:2.35,gain:-3.1,notes:[[16,34,.48],[38,81,.83],[111,156,1],[167,203,.9]]},Ry={start:123.16,seconds:2.38,gain:-2.5,notes:[[15,33,.61],[37,81,.94],[106,139,1],[163,198,.84]]},Cy={start:154.77,seconds:2.52,gain:-1.9,notes:[[9,25,.52],[31,80,.86],[113,155,1],[174,207,.78]]},Py={start:174.1,seconds:2.54,gain:-3.5,notes:[[14,29,.37],[38,90,.86],[123,166,1],[184,222,.88]]},Ly={start:204.12,seconds:2.77,gain:-.9,notes:[[9,26,.49],[33,49,.66],[49,77,.76],[112,156,1],[176,211,.88],[232,253,.4]]},Dy={start:227.06,seconds:2.71,gain:-2.2,notes:[[18,31,.46],[44,60,.6],[61,100,.78],[137,181,1],[201,235,.85]]},Iy={start:297.29,seconds:2.05,gain:-.1,notes:[[15,62,1],[82,120,.81],[137,160,.39]]},Fy={start:18.06,seconds:.74,gain:-1,notes:[[12,53,.79]]},Ny={start:54.32,seconds:1.04,gain:-6.2,notes:[[17,76,1]]},ky={start:118.04,seconds:.8,gain:-2.1,notes:[[10,58,.79]]},Uy={start:180.54,seconds:.8,gain:-3.7,notes:[[19,64,.89]]},zy={start:193.6,seconds:.82,gain:-3.8,notes:[[15,62,.94]]},By={start:279.4,seconds:.86,gain:-7.1,notes:[[17,61,1]]},Oy={cove:My,close:Sy,rise:wy,short:Ty,hollow:Ey,carry:Ay,ridge:Ry,drift:Cy,far:Py,extra:Ly,split:Dy,two:Iy,softCry:Fy,highCry:Ny,rasp:ky,sharp:Uy,lowCry:zy,rough:By},Xu={call:{clip:"call",offset:0,seconds:2.78,notes:[[10,31,.73],[47,66,.87],[69,85,.89],[84,122,.94],[149,201,1],[215,247,.96]]},reply:{clip:"reply",offset:0,seconds:2.78,notes:[[12,31,.75],[46,65,.91],[66,81,.92],[80,114,1],[144,161,.84],[160,193,.93],[206,240,.88]]}};let xd=0;for(const[s,t]of Object.entries(Oy))Xu[s]={clip:"voices",offset:xd/100,seconds:t.seconds,notes:t.notes},xd+=Math.round(100*t.seconds);const Gy={valley:["call","drift","ridge","split","carry","hollow","far"],fork:["hollow","close","call","short","drift"],air:["two","ridge","short","hollow","cove"],nest:["drift","call","cove","short","carry"],guard:["extra","split","carry","call","far"],vigil:["far","short","drift","two","hollow","call"],opening:["cove"],loss:["ridge"]},Hy={valley:["reply","rise","split","close","hollow"],fork:["rise","reply","cove","softCry","close"],air:["softCry","close","sharp","reply","short","rasp"],nest:["cove","reply","short","lowCry","rise"],guard:["highCry","sharp","rough"],vigil:[],opening:["split"],loss:["hollow"]},Vy=["carry","extra","ridge","far","drift"],Wy=["rough","highCry","sharp","lowCry","rasp"],Xy={chitter:[[[0,10,.51],[14,24,.76],[29,40,.62],[44,53,.34]],[[0,11,.63],[16,26,.89],[32,45,.46]],[[0,9,.43],[12,22,.76],[25,36,.97],[39,51,.68],[53,64,.45]]],pip:[[[0,13,.89],[19,28,.42]],[[0,18,.77]],[[0,10,.61],[27,38,.95],[42,52,.4]],[[0,9,.57],[13,30,.82]]],hatchling:[[[0,22,.93],[54,69,.55]],[[0,26,.82]],[[0,15,.94],[22,41,.64]],[[0,17,.73],[34,48,.95],[61,73,.45]]],beg:[[[0,65,1]],[[0,42,.9],[57,87,.57]],[[0,76,.79]],[[0,28,.6],[33,98,1]]],begHigh:[[[0,41,1],[58,101,.76]],[[0,27,.74],[39,72,.96],[79,99,.54]],[[0,56,.86]],[[0,34,.94],[47,85,.77]]]};function qy(s,t){if(!s)return 0;const e=(t-s.at)*s.rate;if(e<0||e>s.seconds+.06)return 0;let i=0;for(const[n,a,r]of s.notes){const o=(e*100-n)/(a-n);o>-.09&&o<1.07&&(i=Math.max(i,r*b(-.09,.34,o)*b(1.07,.59,o)))}return $(i)}function yd(s,t,e){if(s<3||t<s)return t%s;const i=Math.floor(t/s),n=o=>{const l=Array.from({length:s},(h,d)=>d);if(o===0)return l;const c=be(Math.imul(o,2654435761)^e);for(let h=s-1;h>0;h--){const d=Math.floor(c()*(h+1)),u=l[h];l[h]=l[d],l[d]=u}return l},a=n(i);let r=t%s;return r<2&&a[0]===n(i-1)[s-1]&&(r=1-r),a[r]}class Yy{sounding=new Map;repeats=new Map;ends(t){const e=this.sounding.get(t);return e?e.at+e.seconds/e.rate:-1/0}pulse(t,e){return qy(this.sounding.get(t),e)}display(t,e){const i=this.sounding.get(t);if(!i||i.seconds<1.1)return 0;const n=(e-i.at)*i.rate,a=i.notes[i.notes.length-1][1]/100;return b(.018,.3,n)*b(a+.37,a-.12,n)}clear(){this.sounding.clear(),this.repeats.clear()}say(t,e,i,n){if(t==="answer"&&e==="vigil")return;const a=this.repeats.get(t)??0;this.repeats.set(t,a+1);const r=n??a,o=t.charCodeAt(0)*3137+e.length*71,l=be(Math.imul(r+1,2654435761)+o),c=this.sounding.get(t);let h;if(t==="call"||t==="answer"||t==="rival"||t==="alarm"){const d=t==="call"?Gy[e]:t==="answer"?Hy[e]:t==="rival"?Vy:Wy,u=yd(d.length,r,o);let f=d[u];f===c?.name&&d.length>1&&(f=d[(u+1)%d.length]);const p=Xu[f],g=p.seconds<1.1?.99:t==="rival"?.843:t==="answer"?1.092:f==="call"?.987:.932,m=e==="vigil"?r?.72:.94:e==="fork"?.87:e==="air"?.9:1;h={...p,name:f,at:i,rate:g*(.979+.042*l()),level:m*(.965+.07*l())}}else{const d=Xy[t],u=yd(d.length,r,o),f=d[u];h={notes:f,name:t+u,offset:0,seconds:f[f.length-1][1]*.01,at:i,rate:.948+l()*.106,level:.85+.21*l()}}return this.sounding.set(t,h),h}}const ll=7.8,Er=39.62,Pa=46.8,bd=ho(),sc=Yr.map(s=>({...At,...s})),_d=[{x:31,y:At.y+6.2,z:-17},{x:26,y:At.y+4.3,z:15}];class Pc{phase="dawn";time=0;birds=[new na,new na];paths=[];steer=0;rise=0;outbound=0;flySince=0;heard=0;get airborne(){return this.phase==="flight"||this.phase==="credits"}get gathered(){return this.phase==="listening"||this.phase==="ready"}get quiet(){return this.phase==="listening"||this.airborne}get shade(){return this.airborne?b(Pa-3.37,Pa,this.time):0}get leading(){return this.airborne?b(16,29,this.time):0}get voice(){return this.phase==="listening"&&this.heard>0?this.heard-1:-1}firstLight(t){this.phase==="dawn"&&(t.air.stop(),t.air.hour=5.854,t.air.weather="fair",t.air.update(0,t.bird),t.messageTime=0,this.phase="call",this.time=0)}call(t){if(!(this.phase!=="call"||!t.home||t.carry)){t.listen(!1),this.phase="listening",this.time=0,this.heard=0,this.paths=_d.map((e,i)=>new Mu(e,sc[i],i?-1:1,!0)),t.messageTime=0;for(const e of t.young)Object.assign(e,_d[e.i]),e.visible=!1,e.calling=0,e.peck=e.reaching=e.scamper=e.cling=e.step=0,e.alert=!1}}launch(t){if(this.phase==="listening"){this.phase="call",this.time=0;for(const e of t.young)e.visible=!1}else if(this.phase==="ready")return this.phase="flight",this.time=0,this.flySince=0,this.birds.forEach((e,i)=>e.setDown(sc[i],sc[i])),t.abort(),t.listen(!1),!0;return!1}returnToFork(t,e,i,n){const a=t.young[e],r=this.paths[e],o=this.time-ll-e*2.32;if(o<0)return!1;const l=r.length/(e?8.38:9.74)+.31,c=l-o,h=.9,d=$((c>h?o:l-h/2-Math.max(0,c)**2/(2*h))/(l-h/2)),u=r.sample(d),f=b(-.235,.065,-c),p=b(-.03,.31,-c),v=b(.17,1.14,-c),g=b(.78,.22,c),m=1-p;return a.visible=!0,Object.assign(a,u.p),a.heading=u.heading+Yt(Dt(a,t.bird)-u.heading)*v,a.jump=1-f,a.bank=u.bank*(1-g),a.pitch=it(u.pitch,.3,g)*a.jump,a.flare=g*m,a.spread=(1-.13*f)*m,a.beat=(.08+.87*Math.max(b(.84,.16,o),g))*m,a.phase=(a.phase+i*(4.38+e*.17))%1,a.crouch=.712*b(-.07,.086,-c)*b(.417,.109,-c),a.calling=Math.max(0,a.calling-i),this.heard<=e&&(this.heard=e+1,t.beg(e,1)),c<=0&&c>-i&&n("twig",a,.71),c<-1.15}fly(t,e,i){const n=this.time,a=t.bird,r=t.air,o=t.input,l=b(.7,2.1,n)*b(26,18,n);this.steer=ne(this.steer,l*o.bank,2.48,e),this.rise=ne(this.rise,l*o.pitch,1.86,e);const c=_a(a,r,10.48+.39*Math.sin(n*.61));if(c.bank=$(c.bank+.3*this.steer,-.93,.93),c.path=$(c.path+.204*this.rise,-.32,.31),l>.24&&o.beat&&(c.beat=!0),n>=Er){this.flySince||(this.flySince=n,this.outbound=a.heading);const h=b(Er,Er+2.4,n),d=uo(a,r,this.outbound,23.4+.77*(n-Er),10.97);c.bank=it(c.bank,d.bank,h),c.path=it(c.path,d.path,h),h>.35&&(c.beat=d.beat)}a.step(e,bd,r,c)&&i("flap",a,.76),t.intent=a.heading;for(const h of t.young){const d=h.i,u=this.birds[d],f=d?1:-1,p=d?1.18:.68;if(n<p){h.heading+=Yt(.175+f*.45-h.heading)*(1-Math.exp(-e*6.9)),h.crouch=b(p-.42,p-.086,n)*.96;continue}u.flying||(u.phase=h.phase,u.launch(.175+f*.45),i("youngWing",h,.82));const v=b(d?20.5:15.1,d?28.6:22.4,n),g=f*(2.74+.39*Math.sin(.51*n+2.8*d)+.84*v),m=it(2.43+1.2*d,-5.8+1.1*d,v)+.52*Math.sin(.53*n+d),x=.54*Math.sin(.71*n+4.167*d)+.25+.65*v,y=Mc(u,a,r,g,m,x);u.step(e,bd,r,y)&&i("youngWing",u,.54),h.x=u.x,h.y=u.y-jn,h.z=u.z,h.heading=u.heading,h.pitch=u.pitch,h.bank=u.bank,h.jump=b(0,.19,u.airTime),h.spread=u.spread,h.beat=u.beating,h.flare=u.flare,h.phase=u.phase,h.crouch=.96*(1-b(0,.116,u.airTime))}n>=Pa-1e-8&&(this.phase="credits",t.note("At first light we flew together over the river"))}update(t,e,i){if(this.time+=e,this.phase==="listening"){const n=this.returnToFork(t,0,e,i),a=this.returnToFork(t,1,e,i);n&&a&&(this.phase="ready",this.time=0)}else this.phase==="flight"&&this.fly(t,e,i)}}const ac=1/120,$y=3.7,qu=19.3,io=5.2,ys=s=>s>=qu||s<io,rc=(s,t,e)=>{const i=(e-s+24)%24;return i>0&&i<=t},Lc=s=>({side:.7+Ve[s].length*1.1,above:.75+Ve[s].length*.6}),oc={ahead:9,side:3.2},Ky=.9;function Yu({elapsed:s,last:t}){return t===null?s>=23:s>=15.7&&s-t>=ll}class fn{air=new fy;bird=new na;brood=new Fv;young=[new tn(0),new tn(1)];encounters=new Bv;practice=null;hints=!0;dawnTime=-100;firstMeal=-100;aloneAt=-100;vigil=null;voices=new Yy;get pending(){return this.brood.clutch?.pending??null}journey=null;homecoming=null;endFlight(t=!1){if(this.homecoming?.phase==="credits"){this.perchAt(At),this.young=[new tn(0),new tn(1)];for(const i of this.young)i.update(this,0);this.homecoming=t?new Pc:null,this.homecoming?.firstLight(this)}}get courtship(){return this.brood.clutch?null:this.journey}static solo(){const t=new fn;t.journey=new mu,t.brood.empty=!0,t.brood.young.forEach(i=>i.age=0),t.young.forEach(i=>i.update(t,0)),t.lastPerch=Zo,t.visits.clear(),t.entries=[];const e=t.bird;return e.x=-108,e.y=22.7,e.z=36,t.air.hour=19.32,t.air.update(0,e),t.launch(Dt(e,Zo)),e.spread=1,e.feet=0,e.speed=10.9,e.gamma=-.138,e.beating=0,e.airTime=1.7,t.go(Zo),t.note("Alone above the west meadow"),t}nest(){this.air.stop(),this.air.hour=19.36,this.air.day+=32,this.air.update(0,this.bird),this.listen(!1),this.answerAt=1/0,this.brood.incubate(),this.brood.nextBeg=this.air.time+7.8,this.note("We stayed in the fork. Weeks later, two eggs lie in the hollow."),this.young.forEach(t=>t.update(this,0))}static fromEggs(){const t=new fn;return t.brood.incubate(),t.young.forEach(e=>e.update(t,0)),t}finishScene(t=!1){const e=this.brood.clutch;if(!e?.pending)return;const i=e.pending;if(e.pending=null,this.messageTime=0,i==="loss"){(!this.home||this.guide)&&(this.perchAt(At),this.bird.heading=At.angle,this.bird.spread=this.bird.airTime=0,this.bird.restTime=1,this.visits.add(At.name)),this.serveAt=1/0,e.aloneSince=this.nights,this.answerAt=1/0,this.voices.clear(),this.lastCall=this.callReadyAt=-100,this.call=0,this.vigil={attempts:0,elapsed:0,last:null,sawCaption:t},this.aloneAt=-100,this.young=[new tn(0),new tn(1)];for(const n of this.young)n.update(this,0);this.note("A hunter shot my mate on her evening flight. Both owlets now depend on me.")}else i==="opening"?this.progress():(i==="hatch"&&this.progress(),i==="siblings"&&this.emit("family"),this.dawnTime=this.air.time,this.brood.nextBeg=this.air.time+2.5)}tendNest(){const t=this.vigil;if(!t)return;t.last!==null&&this.note("I called into the valley. She did not answer."),this.vigil=null;const e=t.last===null?0:Math.max(0,ll-(t.elapsed-t.last));this.aloneAt=this.air.time+e,this.brood.nextBeg=this.aloneAt+12}listenForMate(t){const e=this.vigil;e&&(e.elapsed+=t,Yu(e)&&this.tendNest())}signalId=null;heardBeg=[-100,-100];lastBeg=1;fedAt=-100;get hunter(){return this.site<=0?null:this.young.find(t=>t.hunting&&this.brood.sites[t.i]===this.site)??null}get departing(){const t=this.site;return t<0?null:this.young.find(e=>e.leaving!==null&&e.leaving<12&&this.brood.sites[e.i]===t)??null}get handover(){return this.carry&&Number.isFinite(this.serveAt)?Math.max(0,this.serveAt-this.air.time):null}resumeHandover(t){this.serveAt=this.air.time+t}get teaching(){return this.home&&!this.carry&&!this.feeding&&!this.encounters.alert&&this.young.some(t=>t.approachingParent)}get canEncourage(){return this.young.some(t=>t.canAnswer(this))}get canGive(){const t=this.courtship;return!!(t?.found&&t.close&&this.carry&&this.home&&!this.feeding&&!this.air.skipping)}get canPractice(){const t=this.brood.waitingAt(this.site);return!!this.carry&&this.carry!=="rabbit"&&!this.practice&&!this.encounters.alert&&this.site>0&&t>=0&&this.brood.young[t].age>=Kn&&this.brood.young[t].full<=.91&&!this.young[t].enRoute}get site(){return this.bird.perch?ce.indexOf(this.bird.perch):-1}get signal(){const t=this.signalId;if(t===null)return null;if(t===-2&&this.courtship)return{child:-2,point:this.courtship.wingmate,perch:At,label:"A higher hoot"};if(t<0){const e=this.encounters.alert;return e?{child:-1,point:Qr(e),perch:At,label:fo[e.kind]}:null}return this.brood.young[t].age>=ue?null:{child:t,point:this.young[t],perch:ce[this.brood.sites[t]],label:t?"Younger calling":"Elder calling"}}get watchingMeal(){return this.feeding||(this.air.time-this.fedAt<9||this.air.time-this.firstMeal<13.6)&&this.site===this.brood.servingSite}life=new Av;input=ho();guide=null;listening=!1;selected=null;intent=.096;look=-.16;guided=!0;slow=!0;vision=!1;mark=null;miss=null;missAt=-100;focus=0;carry=null;meal=null;lastPerch=At;visits=new Set([At.name]);seen=new Set;entries=[];caught=0;nights=0;nightsFed=0;hunts=0;calls=0;flights=0;message="";messageTime=0;sound=()=>{};startle=0;call=0;recovery=0;ripple={x:0,z:0,at:-30};strikeTime=0;bestTime=0;answerAt=1/0;lastSelection=-100;lastCall=-100;callReadyAt=-100;get canCall(){const t=this.vigil;return this.homecoming?.quiet||this.homecoming?.phase==="ready"?!1:this.air.time>=this.callReadyAt&&(!t||t.last===null||t.elapsed-t.last>=4.2)}get awaitingReply(){return Number.isFinite(this.answerAt)}get sinceCall(){return this.air.time-this.lastCall}serveAt=1/0;rand=be(859);turnFromEdge=!1;nextWild=0;retryLanding=0;remainder=0;lastGuide=null;retryCount=0;pass={closest:1/0,rise:0,feet:!1};flushed=!1;spooked=!1;loudAt=-100;fixed=null;reflex=null;reflexAge=0;constructor(){this.bird.heading=1.435,this.note("First evening at the nest");for(const t of this.young)t.update(this,0)}get feeding(){return this.brood.serving>0&&!!this.brood.servingPrey&&this.site===this.brood.servingSite}get offering(){return this.feeding?this.brood.mealProgress:0}get home(){return this.bird.perch===At}get approaching(){return this.guide?.to.kind==="perch"?this.guide.to.point:null}get quarry(){return this.guide?.to.kind==="hunt"?this.guide.to.point:this.selected??this.mark}get tempo(){const t=this.encounters.active;if(t?.kind==="hawk"&&this.bird.flying&&this.slow&&(this.encounters.pursuing||Wi(t)<1.18)){const e=Pe(this.bird,Pi(t));return 1-.64*b(14,3.8,e)}return 1-.6*this.focus}spot(t){return t.mode!=="hidden"&&Et(this.bird,t)<9?t:t.sound}track(t){this.mark=t,this.pass.closest=1/0,this.flushed=this.spooked=!1}touchdown(){const t=this.bird;if(!t.flying||t.vy>-.25)return null;const e=Ko(t);let i=0;for(let r=0;r<4;r++)i=Math.max(0,(e.y-Be(e.x+t.vx*i,e.z+t.vz*i))/-t.vy);if(i>7)return null;const n=e.x+t.vx*i,a=e.z+t.vz*i;return{x:n,y:Be(n,a),z:a}}perchAt(t){this.abort(),this.track(null),this.bird.setDown(t,t),this.lastPerch=t,this.intent=t.angle,this.strikeTime=this.recovery=this.startle=this.messageTime=0,this.listening=!1,this.selected=null,this.signalId=null}attend(t){this.listening&&this.faceSound(t)}get available(){return this.life.heard(this.bird,this.air,this.bird.flying?this.bird.heading:this.intent)}get situation(){return this.vigil?"vigil":this.encounters.alert?"guard":this.courtship?.inFlight&&!this.courtship.settled?"air":this.home&&this.courtship?.found?"fork":this.home&&this.brood.attended?"nest":"valley"}utterance(t,e=this.air.time,i){switch(t){case"feeding":return this.brood.attended&&this.brood.hatched?this.voices.say("chitter","nest",e):void 0;case"call":case"answer":case"rival":case"alarm":case"beg":case"begHigh":case"pip":case"hatchling":return this.voices.say(t,i??this.situation,e,!i&&t==="call"?Math.max(0,(this.vigil?.attempts??this.calls)-1):void 0)}}emit(t,e=this.bird,i=1,n){this.sound({kind:t,x:e.x,y:e.y,z:e.z,volume:i,species:n,utterance:this.utterance(t)})}progress(t="progress"){!this.vigil&&this.air.time>=this.aloneAt&&this.emit(t)}note(t){const e=lo(this.bird.x,this.bird.z);this.entries.unshift({day:this.air.day,hour:this.air.hour,note:t,place:e}),this.entries.length=Math.min(56,this.entries.length)}say(t,e=$y){this.message=t,this.messageTime=e}rest(t=!1){if(this.tendNest(),this.bird.flying){this.say("Settle on a perch to wait");return}if(this.air.skipping){this.air.stop();return}if(this.homecoming){this.homecoming.phase==="dawn"&&this.air.advance(!1,!0);return}if(this.encounters.alert){this.hints&&this.say("Wait until the young are safe");return}if(this.feeding&&this.courtship)return;if(this.practice||this.carry&&Number.isFinite(this.serveAt)){this.say("The young are still feeding");return}if(this.courtship?.settled&&this.home){this.carry&&this.feed(),this.nest();return}const e=this.courtship?.firstNight;if(e&&!this.bird.perch&&!t){this.go(this.perchAhead());return}const i=ys(this.air.hour),n=!t&&(e||i&&!this.brood.mature&&this.brood.satisfied);this.listen(!1),this.fedAt=this.firstMeal=this.dawnTime=-100,this.messageTime=0,this.brood.attended&&(this.brood.serving=0),this.air.advance(t||!i&&this.air.phase==="First light",n)}callOut(){const t=this.air,e=t.time,i=this.vigil;if(!this.canCall)return!1;if(i&&(i.last=i.elapsed,i.attempts++),this.lastCall=e,this.callReadyAt=e+4.2,this.calls++,this.emit("call"),this.homecoming){if(this.home&&this.homecoming.phase==="call"&&!this.carry){this.young=[new tn(0),new tn(1)];for(const n of this.young)n.update(this,0)}this.homecoming.call(this),this.answerAt=1/0}else if(this.canEncourage){for(const n of this.young)n.invite(this);this.brood.nextBeg=e+10,this.answerAt=1/0}else this.courtship?(this.courtship.call(this),this.answerAt=this.courtship.firstNight?1/0:e+(this.home||this.courtship.inFlight?2.7:3.58)+this.rand()*.41):this.encounters.alert?.kind==="rival"||this.brood.clutch&&!this.brood.attended?this.answerAt=1/0:this.brood.attended?this.answerAt=e+2.65+this.rand()*.7:(!this.bird.flying||this.rand()<.63)&&(this.answerAt=e+4.7+this.rand()*2.5);return!0}listen(t=!this.listening){this.listening=t,t?this.pickSound():(this.selected=null,this.signalId=null)}audibleBirds(){const t=[];if(this.vigil)return t;this.encounters.alert&&t.push(-1),this.courtship?.chapter==="reply"&&!this.home&&t.push(-2);for(let e=0;e<2;e++)this.brood.young[e].age>=ue||this.brood.startled[e]||(this.carry&&this.brood.sites.some(Boolean)||this.brood.sites[e]&&this.air.time-this.heardBeg[e]<25)&&t.push(e);return t}faceFamily(t){this.signalId=t,this.selected=null,this.lastSelection=this.air.time,this.align(),t>=0&&this.air.time-this.heardBeg[t]>3&&!this.young[t].enRoute&&!this.encounters.alert&&(this.beg(t),this.brood.nextBeg=Math.max(this.brood.nextBeg,this.air.time+5))}beg(t,e){const i=this.young[t],n=this.brood.young[t];this.lastBeg=t,i.calling=1.16,this.emit(t?"begHigh":"beg",i,e??.34+.63*(1-n.full)),this.heardBeg[t]=this.air.time}align(){const t=this.signal,e=this.bird;t&&!e.flying&&(this.intent=Dt(e,t.point),this.look=Math.atan2(t.point.y+.13-e.y,Et(e,t.point)))}pickSound(){const t=this.audibleBirds();if(t[0]<0)return this.faceFamily(t[0]);if(this.carry&&t.length){const i=t.sort((n,a)=>this.brood.tonight[n]-this.brood.tonight[a]||this.brood.young[n].full-this.brood.young[a].full)[0];return this.faceFamily(i)}const e=this.available;if(!e.length&&t.length)return this.faceFamily(t[0]);this.faceSound(e[0]??null)}faceSound(t){this.signalId=null,this.selected=t,this.lastSelection=this.air.time;const e=this.bird;t&&!e.flying&&(this.intent=Dt(e,t.sound),this.look=Math.atan2(Be(t.sound.x,t.sound.z)-e.y,Et(e,t.sound)))}nextSound(t=1){if(!this.listening)this.listen(!0);else{const e=this.bird,i=this.available.sort((h,d)=>Dt(e,h.sound)-Dt(e,d.sound)),n=this.audibleBirds(),a=this.carry&&n.length?n:[...i,...n],r=this.selected??this.signalId,o=r===null?-1:a.indexOf(r),l=o<0?0:(o+t+a.length)%a.length,c=a[l];typeof c=="number"?this.faceFamily(c):this.faceSound(c??null)}}launch(t=this.intent,e){this.tendNest();const i=this.bird;i.flying||(this.serveAt=1/0,this.air.stop(),this.brood.serving=0,this.flights++,this.meal=null,this.homecoming?.launch(this)&&(t=.28,e=void 0),i.launch(t,e),this.emit("takeoff"),this.intent=t,this.listening=!1,this.selected=null,this.signalId=null,this.messageTime=0)}abort(){this.guide=null,this.encounters.pursuing=!1,this.courtship&&(this.courtship.assisted=!1),this.turnFromEdge=!1,this.retryLanding=0,this.retryCount=0}direct(t){const e=this.bird;this.abort(),this.guide=new Dr(t,e,this.air);const i=this.guide.point;e.flying||this.launch(this.crab(Dt(e,i)),t.kind==="hunt"?Math.atan2(i.y-e.y,Et(e,i)):void 0),this.listen(!1)}crab(t){const e=this.air.wind;return t-Math.asin($((e.x*Math.cos(t)+e.z*Math.sin(t))/6.41,-.71,.71))}pursue(t=this.selected??this.available[0]){const e=this.bird,i=t&&t.mode!=="hidden"&&this.air.time-t.heardAt<7.1?t:null;if(e.flying)this.abort(),this.listen(!1),this.strikeTime=1.48,i&&!this.mark&&this.track(i);else{const n=i?.sound;if(n){const a=Math.atan2(Be(n.x,n.z)-e.y,Et(e,n));this.launch(this.crab(Dt(e,n)),a)}else this.launch();this.track(i)}return!0}hunt(t=this.selected??this.available[0]){if(this.tendNest(),this.homecoming?.phase==="ready")return this.launch(),!0;const e=this.encounters.hawk;if(e&&(!this.listening||this.signal?.child===-1))return Wi(e)<3.5?!1:(this.listen(!1),this.track(null),this.abort(),Pe(this.bird,At)>72?(this.go(At),!0):(this.bird.flying||this.launch(Dt(this.bird,Pi(e,e.time+1.31))),this.encounters.pursuing=!0,!0));const i=this.signal;return i?(this.listen(!1),i.child<0&&(this.home||this.encounters.alert?.kind==="rival")?this.callOut():this.go(i.perch),!0):this.canPractice?(this.feed(),!0):this.courtship&&this.feeding?!1:this.courtship?.ready&&!this.listening&&!this.carry?(this.courtship.takeWing(this,!0)||this.go(At),!0):this.courtship?.chapter==="reply"&&!this.home&&!this.listening&&!this.carry?(this.go(At),!0):this.carry?this.courtship&&!this.bird.flying?(this.feed(),!0):(this.say("Carrying a "+Ve[this.carry].name.toLowerCase()+" · Return to the nest or feed here"),!1):this.guide?.to.kind==="hunt"?(this.abort(),this.strikeTime=1.4,!1):this.guided?!t||t.mode==="hidden"||this.air.time-t.heardAt>7.1?(this.listen(!0),this.say("Listening for movement in the grass",2.6),!1):Et(this.bird,t)<1.8&&!this.bird.flying?(this.say("Too close for a stoop"),!1):(this.hunts++,this.direct({kind:"hunt",point:t}),!0):this.pursue(t)}perchAhead(t=Na){const e=this.bird,i=e.flying?e.heading:this.intent;let n=null,a=1/0;for(const r of t){if(r===e.perch)continue;const o=Math.abs(Yt(Dt(e,r)-i)),l=Pe(e,r)*(.77+o*o*.66);l<a&&(a=l,n=r)}return n}go(t){if(this.tendNest(),t===this.bird.perch){this.carry&&(t===At||this.brood.waitingAt(this.site)>=0)?this.feed():this.say(t===At?"At the nest tree":t.name);return}if(t===this.approaching){this.abort(),this.say("Free flight",1.4);return}this.lastGuide=t,this.direct({kind:"perch",point:t})}offer(){const t=this.courtship;if(this.canGive&&t&&this.carry){this.listen(!1),this.brood.present(this.carry),this.note("She accepted a "+Ve[this.carry].name.toLowerCase()+" from my bill"),t.accept(this),this.carry=null,this.bird.load=0,this.serveAt=1/0,this.answerAt=this.air.time+4.34,this.callReadyAt=Math.max(this.callReadyAt,this.answerAt),this.emit("feeding",t.wingmate),this.messageTime=0;return}if(!this.canPractice){this.feed();return}const e=this.brood.waitingAt(this.site);this.practice={site:this.site,child:e,kind:this.carry,time:0},this.carry=null,this.bird.load=0,this.serveAt=1/0,this.air.stop(),this.listen(!1),this.messageTime=0}foraged(t,e){this.brood.forage(t,e.species),this.emit("flutter",e,.59,e.species),this.life.take(e,this.air.time);const i="The "+$e[t]+" owlet caught a "+Ve[e.species].name.toLowerCase()+" on its own";this.note(i),this.hints&&this.site===this.brood.sites[t]&&this.say(i,4.4)}practiceStep(t){const e=this.practice,i=e.time;if(e.time+=t,i<.7&&e.time>=.7&&this.emit("rustle",Rn(e),.85,e.kind),i<un&&e.time>=un){this.brood.catches[e.child]++,this.brood.catches[e.child]===1&&this.progress(),this.brood.feed(e.kind,e.site),this.brood.serving=0,this.emit("flutter",Rn(e),.7,e.kind);const n="The "+$e[e.child]+" owlet caught a "+Ve[e.kind].name.toLowerCase();this.note(n),this.say(n,4.8)}e.time>=sl&&(this.practice=null)}feed(){if(this.tendNest(),this.bird.flying){this.strikeTime=1.3;return}const t=this.site;if(this.practice||!this.carry&&(this.meal||this.brood.serving>0))return;if(this.encounters.alert&&this.home){this.hints&&this.say("The young are keeping under cover");return}const e=this.brood.waitingAt(t);if(this.carry&&t>0&&e>=0&&this.young[e].enRoute){this.serveAt=this.air.time,this.hints&&this.say("Waiting for the owlet to land");return}if(!this.brood.mature&&(this.home&&(this.carry||this.brood.cache)||e>=0&&this.carry)){const i=this.carry;this.serveAt=1/0;const n=this.brood.satisfied;if(!this.brood.feed(i,t)){this.say(e<0?"No young are feeding here":"This owlet is full");return}if(this.carry=null,this.bird.load=0,this.journey&&i&&(this.journey.full=$(this.journey.full+.54)),this.fedAt=this.air.time,this.brood.attended){i&&this.brood.served===1&&(this.firstMeal=this.air.time,this.progress()),this.emit("feeding",ni),this.note(i?"Delivered a "+Ve[i].name.toLowerCase()+" to my mate":"Shared food from the nest"),this.say(this.brood.hatched?"She is feeding the young":"Your mate has eaten");return}i&&this.brood.meals===1&&this.brood.recipient>=0&&(this.firstMeal=this.air.time),this.emit("feeding",t===0?ni:this.bird),!n&&this.brood.satisfied&&this.progress();const a=this.brood.recipient<0;i&&this.note((a?"Cached a ":"Delivered a ")+Ve[i].name.toLowerCase());const r=$e.filter((o,l)=>!this.brood.fed[l]);if(a)this.say("Stored in the nest");else if(!ys(this.air.hour))this.say("Feeding the young");else if(r.length)this.say("Feeding the young · "+(r.length>1?"Both need more tonight":"The "+r[0]+" needs more tonight"),4.6);else{const o=this.brood.loneDependent;this.say(o<0?"Both young fed tonight":"The "+$e[o]+" owlet is fed for tonight")}}else if(this.carry){if(t>=0&&this.brood.sites.some((i,n)=>i===t&&this.brood.startled[n])){this.say("The young need a moment to settle");return}this.note("Fed on a "+Ve[this.carry].name.toLowerCase()),this.meal={kind:this.carry,start:this.air.time},this.journey?.eat(this.carry),this.courtship?.meals===1&&this.progress(),this.carry=null,this.bird.load=0,this.bird.stamina=$(this.bird.stamina+.5),this.emit("feeding"),this.say("Resting after a meal")}else this.home&&this.brood.cache>0&&this.brood.mature?(this.brood.cache--,this.meal={kind:"vole",start:this.air.time,fromCache:!0},this.bird.stamina=$(this.bird.stamina+.27),this.emit("feeding"),this.say("Fed from the cache")):this.say(this.home?"The nest is empty of food":"No prey in your talons")}settle(t,e){const i=this.bird,n=-i.vy,a=this.guide?.to;this.bestTime=Math.max(this.bestTime,i.airTime),this.guide=null,this.strikeTime=0,this.turnFromEdge=!1,this.track(null),i.setDown(e,t),this.intent=i.heading,t?(this.retryCount=0,this.lastPerch=t,this.intent=t.angle,this.visits.has(t.name)||(this.visits.add(t.name),this.note("Perched at "+t.name.toLowerCase())),this.emit("bough"),this.say(t.name,1.8),this.carry&&!this.brood.mature&&(this.brood.attended&&this.home||this.brood.waitingAt(this.site)>=0)&&(this.serveAt=this.air.time+(this.canPractice?7:1.24))):(this.emit("grip",i,$(.44+n*.085,.45,1)),a?.kind==="hunt"&&!this.carry?this.say("The rustle has gone quiet"):a?.kind==="perch"&&this.retryCount<2&&(this.lastGuide=a.point,this.retryLanding=.89,this.retryCount++),n>5.6&&!this.carry&&(i.stamina=$(i.stamina-.092),this.startle=.31,this.say("Hard landing · Flare earlier")))}intercept(){const t=this.bird,e=Ko(t),i=Be(t.x,t.z),n=this.guide?.to,a=t.feet>.46&&t.airTime>.31;if(a&&!this.carry&&e.y-i<1.1)for(const r of this.life.animals){if(r.mode==="hidden"||Math.abs(r.x-e.x)>1.2||Math.abs(r.z-e.z)>1.2)continue;const o=Lc(r.species);if(Et(e,r)>o.side||e.y-r.y>o.above||e.y-r.y<-.067)continue;const l=rn(r.x,r.z);this.life.take(r,this.air.time),this.carry=r.species,t.load=Ve[r.species].mass,n?.kind!=="hunt"&&this.hunts++,this.caught++,this.caught===1&&this.progress(),this.seen.add(r.species),this.emit("flutter",e,.46,r.species),this.note("Caught a "+Ve[r.species].name.toLowerCase()),this.settle(null,l),this.say(Ve[r.species].name+" in talons");return}if((a||t.flare>.51)&&t.airTime>.35)for(const r of Na){if(n?.kind==="perch"&&n.point!==r||Et(e,r)>(r.kind==="post"?.374:.495))continue;const o=e.y-r.y;if(!(o<-.31||o>.25||t.speed>10.25)){this.settle(r,r);return}}if(t.y<i+.136||e.y<i+.009&&t.vy<.14&&t.airTime>.24){Ui(t.x,t.z)<-.02?(this.ripple={x:t.x,z:t.z,at:this.air.time},this.emit("splash",t),t.stamina=$(t.stamina-.089),this.air.wet=$(this.air.wet+.29),t.y=i+.236,t.gamma=.37,t.speed=Math.max(5.8,t.speed*.74),this.recovery=1.27):this.settle(null,rn(t.x,t.z));return}for(const r of Ua(t)){if(t.y>r.tip+.16||t.y<r.base-.2)continue;const o=Et(r,t),l=r.radius+.142;if(o>=l)continue;const c=(t.x-r.x)/(o||1),h=(t.z-r.z)/(o||1);t.x=r.x+c*(l+.024),t.z=r.z+h*(l+.024);const d=He(t.heading);if(d.x*c+d.z*h<.19){const u=d.x*h-d.z*c>0?1:-1;t.heading=Yt(Math.atan2(c,-h)+u*.91),t.bank*=.4,t.speed=Math.max(5.8,t.speed*.69),t.stamina=$(t.stamina-.042),this.recovery=.76,this.startle=.23,this.emit("scrape")}break}n?.kind==="hunt"&&this.guide&&(this.guide.age>14||this.guide.closest<3&&Et(t,this.guide.point)>this.guide.closest+1.12)&&(this.guide=null,this.say("Missed · Listen for another rustle"),this.recovery=.84)}follow(){const t=this.mark,e=this.bird;if(!t)return;if(!e.flying||this.carry){this.track(null);return}const i=(c,h)=>{this.miss=c,this.missAt=this.air.time,this.say(h,4.4)},n=Ve[t.species].name.toLowerCase();if(t.mode==="hidden"){this.spooked||i("cover","The "+n+(this.flushed?" reached cover":" slipped under cover")),this.track(null);return}const a=Et(e,t);if(!this.flushed&&(t.mode==="startle"||t.mode==="running")){this.flushed=!0;const c=this.air.time-this.loudAt<1.2;(a>5.5||c&&a>3)&&(this.spooked=!0,i("flushed",c?"Your wingbeats flushed the "+n+" · Glide in silence":"The "+n+" saw you coming"))}const r=Ko(e),o=this.pass,l=Et(r,t);if(l<o.closest)o.closest=l,o.rise=r.y-t.y,o.feet=e.feet>.46;else if(o.closest<4.2&&l>o.closest+2.6){const c=Lc(t.species);o.rise>14||(o.rise>3?i("high","Far above it · Glide down to the grass"):o.feet?o.rise>c.above&&o.closest<c.side*1.6?i("high","Too high · Skim just above the grass"):i("wide","Just wide · Line up earlier"):i("late","Passed over it · Talons out before you arrive")),o.closest=1/0}a>120&&this.track(null)}concentrate(t){const e=this.bird;let i=null;const n=this.mark;if(n&&this.guided&&!this.guide&&e.flying&&!this.input.beat&&Et(e,n)<5.4&&(this.strikeTime=.4),e.flying&&!this.guide&&!this.carry&&(this.input.feet||this.strikeTime>0)&&e.agl<12){const a=He(e.heading),r=$(oc.ahead+(e.agl-3)*1.1,oc.ahead,14);let o=1/0;for(const l of this.life.animals){if(l.mode==="hidden")continue;const c=l.x-e.x,h=l.z-e.z,d=c*a.x+h*a.z;if(d<-.5||d>r)continue;const u=Math.abs(c*a.z-h*a.x);if(u>oc.side)continue;const f=d+u*2-(l===this.mark?4:0);f<o&&(o=f,i=l)}}this.fixed=i,this.focus=ne(this.focus,i&&this.slow?1:0,i?12:6,t)}instinct(t,e){const i=this.fixed,n=this.bird;if(!i||!this.guided||!e.feet){this.reflex=null;return}this.reflex?.to.point!==i&&(this.reflex=new Dr({kind:"hunt",point:i},n,this.air),this.reflexAge=0),this.reflexAge+=t;const a=this.reflex.guide(t,n,this.air),r=Ky*b(0,.3,this.reflexAge);return{bank:it(e.bank*.935,a.bank,r),path:it(-.102+e.pitch*.515-(e.tuck?.9:0),a.path,r),beat:e.beat,flare:Math.max(e.brake?1:0,a.flare*r),tuck:e.tuck&&!e.brake?1-r:0,feet:!0,speed:a.speed}}dawn(){this.dawnTime=this.air.time;const t=this.brood.loneDependent,e=this.brood.firstLight(++this.nights);if(this.brood.attended){e[0]&&this.nightsFed++;const n=this.pending==="hatch"?"The first chick has hatched":this.pending==="siblings"?"The second chick has hatched":e[0]?"Both parents cared for the owlets":"My mate waited for a delivery";this.note(n),this.pending&&(this.air.stop(),this.air.hour=5.52);return}if(e.every(Boolean)){this.nightsFed++;const n=t<0?"Both young were fed":"The "+$e[t]+" owlet was fed";this.note(n+" through the night"),this.say("First light · "+n,4.6);return}const i=e.some(Boolean)?"The "+$e[e.indexOf(!1)]+" owlet":"Both young";this.note(i+" went hungry through the night"),this.say("First light · "+i+" went hungry",4.6)}step(t){const e=this.air,i=this.bird,n=e.hour,a=this.brood.young,r=a.map(g=>Ba(g.age)),o=!this.brood.mature;if(this.homecoming?.phase==="credits"){this.homecoming.update(this,t,()=>{});return}if(e.update(t,i),this.homecoming&&(this.homecoming.update(this,t,(g,m,x)=>this.emit(g,m,x)),this.homecoming.airborne)){this.life.step(t,e,i,()=>{});return}const l=(e.hour-n+24)%24;if(this.meal&&(i.flying||e.skipping||e.time-this.meal.start>=vv(this.meal.kind,this.meal.fromCache))&&(this.meal=null),this.listenForMate(t),this.brood.step(l,t,!this.vigil&&!this.encounters.alert&&!(this.carry&&this.home)),this.journey?.step(this,t,l,(g,m,x)=>this.emit(g,m,x)),!this.courtship&&!this.vigil&&e.time-this.aloneAt>5&&this.encounters.step(this,t,n,l,(g,m,x)=>this.emit(g,m,x)),rc(n,l,io)&&(this.courtship?.firstNight?(this.answerAt=1/0,this.callReadyAt=Math.min(this.callReadyAt,this.voices.ends("call")+.18),this.courtship.firstLight(this),this.progress()):o&&this.dawn()),this.brood.attended||a.forEach((g,m)=>{const x=Ba(g.age);m===0&&x>r[m]&&(fs[r[m]].day<an&&g.age>=an?this.emit("fledge"):g.age<ue&&this.progress());for(let y=r[m]+1;y<=x;y++){if(y===fs.length-1&&this.brood.clutch){this.note("The "+$e[m]+" owlet now hunts on its own");continue}this.note("The "+$e[m]+" owlet "+fs[y].event),y===fs.length-1&&this.say("The "+$e[m]+" owlet has dispersed",6)}}),o&&this.brood.mature&&this.brood.clutch?(this.homecoming=new Pc,this.answerAt=1/0,this.note("Both young can hunt for themselves. At first light I will return to the fork.")):o&&this.brood.mature&&(this.progress(),this.note("Both young have dispersed"+(this.nights?" · Fed on "+this.nightsFed+" of "+this.nights+" nights":""))),this.homecoming?.phase==="dawn"&&(rc(n,l,io)||e.phase==="First light")&&(this.homecoming.firstLight(this),this.callReadyAt=Math.min(this.callReadyAt,this.voices.ends("call")+.18)),!this.courtship&&rc(n,l,qu)){if(this.brood.dusk(),this.pending==="loss")this.answerAt=1/0,e.stop(),e.hour=19.9,this.listen(!1);else if(this.brood.attended)this.say("Dusk · Bring food to your mate",4.5);else if(!this.brood.satisfied){const g=$e.filter((m,x)=>!this.brood.fed[x]);this.say("Dusk · Feed "+(g.length===2?"both young":"the "+g[0]+" owlet")+" before first light",5)}}if(this.messageTime=Math.max(0,this.messageTime-t),this.startle=Math.max(0,this.startle-t),this.strikeTime=Math.max(0,this.strikeTime-t),this.recovery=Math.max(0,this.recovery-t),this.retryLanding>0&&(this.retryLanding-=t,this.retryLanding<=0&&!i.flying&&this.lastGuide)){const g=this.retryCount;this.go(this.lastGuide),this.retryCount=g}if(this.practice&&this.practiceStep(t),!this.homecoming?.gathered)for(const g of this.young){const m=g.phase,x=g.enRoute,y=g.leaving;g.update(this,t),y!==null&&y<0&&g.leaving!==null&&g.leaving>=0&&this.emit("twig",g,.72),g.visible&&!e.skipping&&(g.phase<m||x&&!g.enRoute)&&Et(g,i)<30&&(x&&!g.enRoute?this.emit("twig",g,.56):g.beat>.4&&this.emit("youngWing",g,.55*g.beat))}if(e.time>=this.serveAt&&this.carry&&i.perch&&!this.encounters.alert){const g=this.brood.waitingAt(this.site);(g<0||!this.young[g].enRoute)&&this.feed()}e.time>this.answerAt&&(this.answerAt=1/0,this.courtship?this.courtship.answer(this,(g,m,x)=>this.emit(g,m,x)):this.brood.attended?(this.emit("answer",ni,.78),this.calls===1&&this.note("My mate answered from the nest")):this.brood.clutch||(this.emit("answer",ce[4]),this.calls===1&&this.note("A higher call answered from the west"))),this.call=this.voices.pulse("call",e.time);const c=e.time-this.aloneAt;if(c>0&&c<3&&!e.skipping&&!this.brood.satisfied&&!this.encounters.alert&&(c>=.35&&c-t<.35&&this.beg(1),c>=2.51&&c-t<2.51&&this.beg(0)),!this.vigil&&e.time>this.brood.nextBeg&&!this.brood.mature&&!e.skipping&&!this.practice&&!this.encounters.alert)if(this.brood.attended)this.emit(this.brood.hatched?"hatchling":"pip",ni,this.brood.hatched?.88:.55),this.brood.nextBeg=e.time+6.4+this.rand()*10;else{const g=[1-this.lastBeg,this.lastBeg].find(m=>a[m].age<ue&&!this.brood.startled[m]&&a[m].full<.81&&this.brood.tonight[m]<1&&!this.young[m].enRoute);g!==void 0&&this.beg(g),this.brood.nextBeg=e.time+(g===void 0?3.4:(this.brood.sites[g]?5.6:9.1)+this.rand()*7+a[g].full*9)}if(this.life.step(t,e,i,g=>{(!this.vigil&&e.time-this.aloneAt>3.5||this.listening||i.flying)&&this.emit("rustle",g,g.volume,g.species)}),i.beating>.3&&(this.loudAt=e.time),this.follow(),this.concentrate(t),this.listening&&e.time>this.nextWild){this.nextWild=e.time+.15;const g=this.selected;this.signal?this.align():!g||g.mode==="hidden"||e.time-g.heardAt>6.4||this.life.audibility(i,g,e)<.016?this.pickSound():e.time-this.lastSelection>2.7&&Math.abs(Yt(Dt(i,g.sound)-this.intent))>.87&&this.pickSound(),this.selected&&Et(this.selected,i)<12.5&&this.seen.add(this.selected.species)}if(!i.flying){i.step(t,this.input,e);return}const h=Math.hypot(i.x,i.z),d=(i.x*i.vx+i.z*i.vz)/Math.max(1,h);h>wa-Math.max(10,.92*d)&&d>0&&!this.turnFromEdge?(this.guide=new Dr({kind:"return",point:{x:0,z:0,y:$(i.y,14,38)}},i,e),this.turnFromEdge=!0,this.say("Turning back from the edge of the territory",2.48)):this.turnFromEdge&&(h<wa-17||h<wa-6&&d<-5)&&this.abort();const u=this.guide;u&&(u.retries>4||u.age>74)&&(this.say("Approach broken off"),this.abort());const f=Math.abs(this.input.bank)+Math.abs(this.input.pitch)>.14||this.input.tuck||this.input.brake||this.input.beat;if(this.guide&&!this.turnFromEdge&&f&&this.guide.age>.21){const g=this.guide.to;this.abort(),g.kind==="hunt"&&(this.track(g.point),this.say("You have the stoop · Talons out to strike",2.6))}const p=this.guide?this.input:{...this.input,feet:this.input.feet||this.strikeTime>0},v=this.guide?this.guide.guide(t,i,e):this.encounters.guide(this,f)??this.courtship?.guide(this,f)??this.instinct(t,p);if(v&&this.approaching===At&&this.courtship?.wingmate.flying){const g=it(1.148,.672,b(20,36,Et(i,At)));v.bank=$(v.bank,-g,g)}if(this.recovery>0||i.y>78){const g=this.recovery>0,m={bank:v?.bank??this.input.bank*.68,path:g?.34:-.23,beat:g,feet:!1,flare:0,tuck:0,speed:8};i.step(t,p,e,m)&&this.emit("flap")}else i.step(t,p,e,v)&&this.emit("flap");this.intercept(),i.flying&&(this.intent=i.heading)}advance(t){if(!this.pending){for(this.remainder+=t;this.remainder>=ac-1e-10;)if(this.step(ac),this.remainder-=ac,this.pending){this.remainder=0;break}}}}const Md="nightfall.great-horned-owl.v1";function Dc(s=!1){return{fast:!0,encounters:!0,mornings:!0,volume:.66,muted:!1,music:!0,hints:!0,markers:!0,guided:!0,reduced:s,invert:!1,readout:!1,focus:!0,coach:!0,quality:"auto",view:"follow"}}function Sd(s,t){const e=s.bird,i=s.air;return JSON.stringify({format:"nightfall",version:1,prefs:t,site:(e.perch??s.lastPerch).name,ground:e.mode==="earth"?{x:e.x,z:e.z,heading:e.heading}:null,day:i.day,hour:i.hour,weather:i.weather,wet:i.wet,groundWet:i.groundWet,vision:s.vision,young:s.brood.young,tonight:s.brood.tonight,sites:s.brood.sites,landings:s.brood.landings,homecoming:s.homecoming?s.homecoming.phase==="credits"?"credits":s.homecoming.phase==="dawn"?"dawn":"call":void 0,catches:s.brood.catches,wildMeals:s.brood.wildMeals,startled:s.brood.startled,dawns:s.brood.dawns,clutch:s.brood.clutch??void 0,vigil:s.vigil??void 0,journey:s.journey?{chapter:s.journey.chapter,full:s.journey.full,meals:s.journey.meals,gifts:s.journey.gifts,followed:s.journey.followed,led:s.journey.led,shown:s.journey.shown,untilCrows:Math.max(0,s.journey.nextAttack-i.time)}:void 0,watch:s.encounters.last,incident:s.encounters.active,hawkSeen:s.encounters.hawkSeen,practice:s.practice,handover:s.handover,nights:s.nights,nightsFed:s.nightsFed,cache:s.brood.cache,served:s.brood.served,meals:s.brood.meals,stamina:e.stamina,high:e.high,travel:e.travel,bestTime:s.bestTime,caught:s.caught,hunts:s.hunts,calls:s.calls,flights:s.flights,carry:s.carry,visits:[...s.visits],seen:[...s.seen],entries:s.entries})}function Fe(){throw new Error("Choose an intact Noctua field record.")}function de(s,t=0,e=1e12){return(typeof s!="number"||!Number.isFinite(s)||s<t||s>e)&&Fe(),s}function ji(s,t){return(typeof s!="string"||!t.includes(s))&&Fe(),s}function wd(s,t=180){return(typeof s!="string"||s.length>t)&&Fe(),s}function On(s,t){return(!Array.isArray(s)||s.length!==2)&&Fe(),s.map(t)}function xi(s,t=1e12){const e=de(s,0,t);return Number.isInteger(e)||Fe(),e}function Bs(s,t){return typeof s=="boolean"?s:t}function Ic(s){s.length>128e3&&Fe();const t=JSON.parse(s);(!t||t.format!=="nightfall"||t.version!==1||typeof t.prefs!="object"||!t.prefs)&&Fe();const e=new fn,i=e.air,n=e.bird,a=t.prefs,r=Dc();for(const c of["fast","mornings","encounters","hints","markers","guided","muted","music","reduced","invert","readout","focus","coach"])r[c]=Bs(a[c],r[c]);r.quality=ji(a.quality,["auto","high","balanced","low"]),r.view=ji(a.view,["eyes","wide","follow"]),r.volume=de(a.volume,0,1),e.guided=r.guided,e.hints=r.hints,e.brood.fast=r.fast,e.encounters.enabled=r.encounters,e.vision=Bs(t.vision,!1);const o=Na.find(c=>c.name===t.site);if(o||Fe(),e.lastPerch=o,t.ground){const c=rn(de(t.ground.x,-300,300),de(t.ground.z,-300,300));(c.y<=0||Math.hypot(c.x,c.z)>250)&&Fe(),n.setDown(c,null),n.heading=de(t.ground.heading,-10,10),e.intent=n.heading}else n.setDown(o,o),e.intent=o===At?.096:o.angle,n.heading=o===At?1.435:o.angle;i.day=Math.floor(de(t.day,1)),i.hour=de(t.hour,0,24),i.wet=de(t.wet,0,1),i.groundWet=de(t.groundWet??0,0,1),i.weather=ji(t.weather,zr),i.update(0,n),n.stamina=de(t.stamina,0,1),n.high=de(t.high),n.travel=de(t.travel);for(const c of["caught","hunts","flights","bestTime"])e[c]=de(t[c]);if(e.calls=xi(t.calls),(!Array.isArray(t.young)||t.young.length!==2)&&Fe(),e.brood.young=t.young.map(c=>({age:de(c.age,0,ue),full:de(c.full,0,1),feeds:Math.floor(de(c.feeds)),behind:de(c.behind??0),strength:de(c.strength??1,0,1)})),t.tonight===void 0?e.brood.dusk():!Array.isArray(t.tonight)||t.tonight.length!==2?Fe():e.brood.tonight=t.tonight.map(c=>de(c,0,1)),e.nights=Math.floor(de(t.nights??0)),e.nightsFed=Math.floor(de(t.nightsFed??0,0,e.nights)),t.clutch!==void 0){const{hatched:c,aloneSince:h,pending:d}=t.clutch,u=e.brood.clutch={hatched:xi(c,2),aloneSince:h===null?null:xi(h,e.nights),pending:d===null?null:ji(d,Iv)};(u.hatched!==Math.min(2,e.nights)||u.aloneSince!==null&&(u.aloneSince<4||u.pending!==null)||u.pending==="opening"&&e.nights!==0||u.pending==="hatch"&&e.nights!==1||u.pending==="siblings"&&e.nights!==2||u.pending==="loss"&&e.brood.young[1].age<16||u.aloneSince===null&&e.brood.young.some(f=>f.age>=30))&&Fe()}if(t.vigil!==void 0){const c=e.brood.clutch;(!c||c.aloneSince!==e.nights||c.pending||t.incident||t.practice||!t.vigil)&&Fe();const h=de(t.vigil.elapsed,0),d=t.vigil.last===null?null:de(t.vigil.last,0,h),u=xi(t.vigil.attempts??+(d!==null),e.calls),f={elapsed:h,last:d,attempts:u,sawCaption:Bs(t.vigil.sawCaption,!1)};(d!==null!=u>0||Yu(f))&&Fe(),e.vigil=f}if(t.journey!==void 0){const c=e.journey=new mu,h=t.journey;c.chapter=ji(h.chapter,_v),c.full=de(h.full,0,1),c.meals=xi(h.meals),c.gifts=xi(h.gifts??0),c.gifts&&!c.ready&&Fe(),c.followed=de(h.followed,0,7.5),c.led=de(h.led,0,8.5),c.shown=Bs(h.shown,!1),c.nextAttack=de(h.untilCrows,0,150),c.nextCall=4,e.brood.empty=!e.brood.clutch,(e.brood.empty?e.nights||e.brood.young.some(d=>d.age>0)||t.incident||t.practice||t.handover||t.served||t.cache||t.sites?.some(Boolean):c.chapter!=="paired")&&Fe(),(c.chapter!=="solitary"&&!c.meals||c.chapter==="paired"&&c.led<8.5||c.chapter==="lead"&&c.followed<7.5)&&Fe()}if(t.sites!==void 0){const c=On(t.sites,h=>xi(h));c[0]&&c[0]===c[1]&&Fe(),c.forEach((h,d)=>{h&&(!wc.includes(h)||e.brood.young[d].age<za||e.brood.attended)&&Fe()}),e.brood.sites=c}if(t.landings!==void 0&&(e.brood.landings=On(t.landings,c=>xi(c,2))),t.catches!==void 0&&(e.brood.catches=On(t.catches,c=>xi(c))),t.wildMeals!==void 0&&(e.brood.wildMeals=On(t.wildMeals,c=>xi(c))),t.startled!==void 0&&(e.brood.startled=On(t.startled,c=>de(c,0,22))),t.dawns!==void 0){(!Array.isArray(t.dawns)||t.dawns.length>160)&&Fe();let c=0;e.brood.dawns=t.dawns.map(h=>{const d=xi(h.night,e.nights);return d<=c&&Fe(),c=d,{night:d,...h.hatched===void 0?{}:{hatched:xi(h.hatched,2)},ages:On(h.ages,u=>de(u,0,ue)),strength:On(h.strength,u=>de(u,0,1)),fed:On(h.fed,u=>typeof u=="boolean"?u:Fe())}})}if(e.encounters.last=xi(t.watch??0,e.nights+1),e.encounters.hawkSeen=Bs(t.hawkSeen,!1),t.incident!=null&&r.encounters){const c=t.incident;e.encounters.active={kind:ji(c.kind,kv),child:xi(c.child,1),time:de(c.time,0,90),guard:de(c.guard,0,14),escape:de(c.escape,0,6.5),safe:Bs(c.safe,!1)};const h=e.encounters.active;if(h.kind==="hawk"){e.encounters.hawkSeen=!0;const d=c.breakaway;if((h.guard>2||!Number.isInteger(h.guard)||!!d!=h.guard>0||h.guard===2!==h.safe||h.safe&&!h.escape)&&Fe(),d){const u=de(d.side,-1,1);Math.abs(u)!==1&&Fe(),h.breakaway={at:de(d.at,0,h.time),side:u,elevation:de(d.elevation,-1.31,2.38)}}}}if(t.practice!=null){const c=t.practice,h=xi(c.child,1),d=xi(c.site);(!d||d!==e.brood.sites[h]||e.brood.young[h].age<Kn)&&Fe(),e.practice={site:d,child:h,kind:ji(c.kind,["vole","mouse"]),time:de(c.time,0,sl)}}e.young=[new tn(0),new tn(1)];for(const c of e.young)c.update(e,0);for(const c of["cache","served","meals"])e.brood[c]=Math.floor(de(t[c]));(!Array.isArray(t.visits)||!Array.isArray(t.seen)||!Array.isArray(t.entries)||t.entries.length>56)&&Fe();const l=Object.keys(Ve);if(t.carry!==null&&(e.carry=ji(t.carry,l),n.load=Ve[e.carry].mass,t.handover!=null&&((!n.perch||e.site<0||e.practice)&&Fe(),e.resumeHandover(de(t.handover,0,7.01)))),e.visits=new Set(t.visits.map(c=>ji(c,Na.map(h=>h.name)))),e.seen=new Set(t.seen.map(c=>ji(c,l))),e.entries=t.entries.map(c=>({day:Math.round(de(c.day,1)),hour:de(c.hour,0,24),place:wd(c.place,52),note:wd(c.note)})),t.homecoming!==void 0){const c=ji(t.homecoming,["dawn","call","credits"]);(!e.brood.clutch||!e.brood.mature||e.brood.attended||e.pending||e.vigil||e.practice||t.incident)&&Fe();const h=e.homecoming=new Pc;h.phase=c,c==="credits"&&(h.time=Pa)}return{world:e,prefs:r}}class $u{constructor(t,e=!1,i=!1){this.initial=t,this.testBuild=e,this.firstFlight=i}initial;testBuild;firstFlight;get key(){return this.testBuild?Md+".test":Md}get preview(){return this.firstFlight||this.initial!==void 0}local=!0;unreadable=!1;load(t=!1){if(this.firstFlight)return this.local=!1,{world:fn.solo(),prefs:Dc(t)};if(this.initial!==void 0){this.local=!1;const i=Ic(this.initial);return i.prefs.reduced=t,i}let e;try{e=localStorage.getItem(this.key)}catch{this.local=!1}if(e)try{return Ic(e)}catch{this.unreadable=!0}return{world:fn.solo(),prefs:Dc(t)}}store(t,e,i=!1){if(this.preview||this.unreadable&&!i)return!1;try{return localStorage.setItem(this.key,Sd(t,e)),this.local=!0,this.unreadable=!1,!0}catch{return this.local=!1,!1}}download(t,e){const i=document.createElement("a"),n=URL.createObjectURL(new Blob([Sd(t,e)],{type:"application/json"}));i.href=n,i.download="Noctua-day-"+t.air.day+".json",i.click(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}}const Zy={step:[[0,57,.65,.042,0],[.18,62,.83,.05,.05]],progress:[[0,38,1.95,.03,.2,!0],[0,57,1.53,.046,0],[.32,62,1.63,.05,.05],[.72,64,1.41,.032,-.2],[1.03,69,1.29,.028,-.2]],bond:[[0,38,8.6,.042,-.19,!0],[.7,57,6.8,.052,.23],[1.73,62,6.2,.044,-.26],[2.31,52,6.5,.022,.3,!0],[3.62,64,5.5,.033,.21],[4.08,45,6.55,.026,-.34,!0],[5.92,59,5.72,.042,-.19],[7.91,54,5.42,.036,.18],[8.2,62,6.4,.024,-.15]],family:[[0,45,4.62,.021,-.21,!0],[.33,62,3.7,.028,-.2],[1.26,64,4.65,.02,.18],[2.49,57,4.13,.025,0]],fledge:[[0,38,5.6,.033,-.2,!0],[.58,57,4,.034,.2],[1.28,62,4.2,.037,-.21],[2.71,66,5.2,.029,.23],[3.64,69,4.6,.019,-.17]]};function Fc(s,t,e,i){const n=s.currentTime+.035;for(const[a,r,o,l,c,h]of Zy[e]){const d=s.createStereoPanner();d.pan.value=c,d.connect(t);const u=440*2**((r-69)/12),f=n+a,p=h?[.84,.43,.24,.121,.06,.043,.029]:[1,.34,.139,.071,.03,.017];for(const v of[-1,1])p.forEach((g,m)=>{const x=f+.003*(v+1)+m*66e-5,y=m+1,M=o/(1+m*(h?.034:.51)),S=s.createOscillator(),T=s.createGain(),_=u*y*(1+17e-5*m*m)*(1+v*(h?.0023:83e-5));if(S.frequency.setValueAtTime(_*(h?.993:1.004),x),S.frequency.exponentialRampToValueAtTime(_,x+(h?.49:.06)),h)for(let E=1;E<M-.4;E+=.172)S.frequency.linearRampToValueAtTime(_*(1+.0015*Math.sin(27*E+m*.18)),x+E);const w=g*l*i*.56,A=h?M*.28:.012+.007*m;T.gain.setValueAtTime(0,x),T.gain.linearRampToValueAtTime(w,x+A),h?T.gain.linearRampToValueAtTime(.77*w,x+M*.59):T.gain.exponentialRampToValueAtTime(.31*w,x+M*.24),T.gain.exponentialRampToValueAtTime(2e-6,x+M),S.connect(T),T.connect(d),S.start(x),S.stop(x+M+.003)})}}function jy(s){const t=s.homecoming;if(t?.airborne)return 1-b(42.4,48.4,t.time);const e=s.courtship;return!e?.inFlight||!e.wingmate.flying||s.carry||s.vigil||!s.bird.flying&&!s.home?0:b(43,14,Pe(s.bird,e.wingmate))}class Jy{performance;since=-1/0;together=-1/0;answering=-1/0;leading=-1/0;clip;loading=!1;async prepare(t,e){this.loading=!0;try{const i=await fetch(e),n=await t.decodeAudioData(await i.arrayBuffer());if(n.duration<96.5||n.numberOfChannels!==2)throw Error("Incomplete river score");this.clip=n}catch{this.clip=null}finally{this.loading=!1}}call(t){this.answering=Math.max(this.answering,t)}lead(t){this.leading=t}cut(t){this.performance?.source?.stop(t+.24),this.performance=void 0,this.since=this.together=this.answering=this.leading=-1/0}update(t,e,i,n,a){const r=t.currentTime,o=i.courtship,l=i.homecoming;(o?.found||l?.gathered||l?.airborne)&&n&&!this.loading&&this.clip===void 0&&this.prepare(t,a());const c=jy(i);if(c>0)this.since===-1/0&&(this.since=r),this.together=r;else if(r-this.together>4.5)return this.since!==-1/0&&this.cut(r),!o&&!l?.gathered&&!l?.airborne&&!this.loading&&(this.clip=void 0),0;if(!this.performance){if(!n||this.clip===void 0||!c)return 0;const p=t.createGain();if(p.gain.value=0,p.connect(e),this.performance={gain:p,next:r},this.clip){const v=t.createBufferSource();v.buffer=this.clip,v.loop=!0,v.loopStart=(this.clip.duration-96)*.5,v.loopEnd=v.loopStart+96,v.connect(p),v.start(r,v.loopStart+(r-this.since)%96),this.performance.source=v}}const h=this.performance;!h.source&&r>=h.next&&c&&(Fc(t,h.gain,"bond",1),h.next=r+10.87);const d=r<this.answering,u=.106*b(0,1.54,r-this.leading)*b(10.6,6.13,r-this.leading),f=(o?.chapter==="follow"?.67:.74)+u;return h.gain.gain.setTargetAtTime(c*f*(d?.57:i.listening?.36:1),r,d?.069:c?.37:.72),n?c*b(0,1.26,r-this.since):0}}const Qy=["step","progress","call","reply","voices","caw","redtail","crickets","shower","stream"],t2=()=>Fa("river-flight.mp3"),Si=(s,t,e,i=.15)=>s.setTargetAtTime(t,e,i);function e2(s,t){const e=Math.floor(t.sampleRate*.64),i=s.createBuffer(1,t.length-e,t.sampleRate),n=t.getChannelData(0),a=i.getChannelData(0);a.set(n.subarray(e));for(let r=0;r<e;r++){const o=r/e*Math.PI/2;a[a.length-e+r]=n[a.length+r]*Math.cos(o)+n[r]*Math.sin(o)}return i}class i2{ctx=null;bus;events;score;flight=new Jy;cadence;hush=-100;wet;sounds=new Map;beds=new Map;noise;random=be(4155);quiet=!1;ready=Promise.resolve();unlocked=!1;angle=0;ear=0;last=0;next=0;decay=0;get available(){return!this.unlocked||!!this.ctx}get active(){return this.ctx?.state==="running"}async load(){const t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain();e.gain.value=0,this.cut();const i=t.createDynamicsCompressor();i.threshold.value=-11,i.ratio.value=5,i.knee.value=16,i.attack.value=.005,i.release.value=.148,e.connect(i),i.connect(t.destination);const n=t.createBuffer(2,t.sampleRate*.76,t.sampleRate);for(let l=0;l<2;l++){const c=n.getChannelData(l);for(let h=0;h<c.length;h++){const d=h/t.sampleRate;c[h]=d<.042?0:(this.random()-.5)*Math.exp(-8.4*d)}}const a=this.wet=t.createConvolver();a.buffer=n;const r=t.createGain();r.gain.value=.22,a.connect(r),r.connect(e),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);const o=this.noise.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=this.random()*2-1;this.loop("air",this.noise,134,"lowpass"),this.loop("branches",this.noise,1190,"bandpass"),await Promise.all(Qy.map(async l=>{try{const h=await(await fetch(Fa(l+".mp3"))).arrayBuffer(),d=await t.decodeAudioData(h);if(this.sounds.set(l,d),l==="crickets"||l==="shower"||l==="stream"){const u=e2(t,d);this.loop(l,u,13500,"lowpass"),l!=="stream"&&this.loop(l+"R",u,11400,"lowpass",.963,1.86)}}catch{}}))}activate(){this.unlocked||(this.unlocked=!0,this.ready=this.load().catch(()=>{this.ctx=null})),this.ctx&&!this.active&&this.ctx.resume().catch(()=>{})}cut(){const t=this.ctx;t&&(this.events&&this.events.gain.setTargetAtTime(0,t.currentTime,.026),this.events=t.createGain(),this.events.connect(this.bus),this.score=t.createGain(),this.score.gain.value=0,this.score.connect(this.events),this.cadence=void 0,this.flight.cut(t.currentTime),this.hush=-100,this.last=-1)}pause(t){this.quiet=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.activate())}loop(t,e,i,n,a=1,r=0){const o=this.ctx,l=o.createBufferSource(),c=o.createStereoPanner(),h=o.createGain(),d=o.createBiquadFilter();l.buffer=e,l.loop=!0,l.playbackRate.value=a,d.frequency.value=i,d.type=n,d.Q.value=.53,h.gain.value=0,l.connect(d),d.connect(c),c.connect(h),h.connect(this.bus),l.start(0,r),this.beds.set(t,{pan:c,gain:h,filter:d,source:l})}layer(t,e,i=0,n){const a=this.beds.get(t);if(!a)return;const r=this.ctx.currentTime,o=r-this.hush;Si(a.gain.gain,e*(.067+.933*b(2.2,6.1,o)),r,o<.31?.043:.29),Si(a.pan.pan,i,r),n&&Si(a.filter.frequency,n,r,.23)}spatial(t,e){const i=this.ctx;if(!i.listener.positionX)return e;const n=i.createPanner();return n.panningModel="HRTF",n.rolloffFactor=0,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.events),n}update(t,e,i,n){if(this.quiet||!this.ctx)return;const a=this.ctx.currentTime;if(a-this.last<.027)return;this.last=a;const r=t.air,o=t.bird;this.angle=i,this.ear=t.listening?1:0;const l=this.ctx.listener;if(l.positionX){const S=Math.sin(i),T=-Math.cos(i),_=Math.cos(n),w=Math.sin(n);Si(l.positionX,o.x,a,.017),Si(l.positionY,o.y+.12,a,.017),Si(l.positionZ,o.z,a,.017),Si(l.forwardX,S*_,a,.017),Si(l.forwardY,w,a,.017),Si(l.forwardZ,T*_,a,.017),Si(l.upX,-S*w,a,.017),Si(l.upY,_,a,.017),Si(l.upZ,-T*w,a,.017)}const c=o.speed,h=b(4,19,c),d=b(0,7,r.windSpeed),u=Xi(o.x,o.z),f=1-b(1,37,Math.hypot(u,o.agl*.86)),p=Math.tanh((Zc(o.z)-o.x)*.51),v=t.homecoming,g=t.vigil?1:v?.phase==="listening"?1-b(7.8,13.4,v.time):1-b(2.65,7.1,t.air.time-t.aloneAt),m=Math.max(this.ear*.62,.48*g),x=(1-m)*(1-.51*r.rain),y=(.09+.82*Math.max(r.night,r.dusk))*x*(1-.87*g);Si(this.bus.gain,e.muted?0:e.volume*(v?.airborne?1-b(44,50.2,v.time):1),a,.046),Si(this.score.gain,e.music?1.18:0,a,.06);const M=1-.22*this.flight.update(this.ctx,this.score,t,e.music&&!e.muted,t2);if(this.layer("air",(.038+.132*d+.41*h)*(1-m)*M,Math.sin(r.windFrom-i)*.29,146+205*h+83*d),this.layer("branches",(.009+.023*d+.038*h)*(1-m)*M,-.13,470+750*d+1950*h),this.layer("crickets",.235*y,-.66),this.layer("cricketsR",.185*y,.72),this.layer("stream",.394*f*(1-m),.74*Math.cos(i)*p,1400+6900*f),this.layer("shower",r.rain*.46*(1-m*.78),-.69),this.layer("showerR",r.rain*.52*(1-m*.78),.64),g===0&&a-this.hush>13.2&&a>this.next&&r.night<.76&&r.rain<.35){const S=this.random()*1.7-.85,T=2350+this.random()*1750;for(let _=0;_<3+this.random()*2;_++)this.whistle(T+this.random()*166,T*(.814+this.random()*.39),.084,.0061*x,S,.18*_);this.next=a+4+this.random()*11}}emit(t,e){if(!this.ctx||this.quiet)return;const i=Pe(e.bird,t),n=Math.sin(Dt(e.bird,t)-this.angle),a=t.volume,r=this.random,o=t.utterance;switch(t.kind){case"step":case"progress":{const l=this.ctx,c=l.currentTime;if(this.cadence){if(t.kind==="step"&&c-this.cadence.at<.32)return;Si(this.cadence.gain.gain,0,c,.055)}const h=l.createGain();h.gain.value=a,h.connect(this.score),this.cadence={gain:h,at:c};const d=this.sounds.get(t.kind);if(d){const u=l.createBufferSource();u.buffer=d,u.connect(h),u.start()}else Fc(l,h,t.kind,1);break}case"bond":this.flight.lead(this.ctx.currentTime);break;case"family":case"fledge":Fc(this.ctx,this.score,t.kind,a);break;case"pip":case"hatchling":{if(!o)break;const l=t.kind==="pip",c=a*o.level*2.31*b(24,1,i);if(c<.001)break;const h=(l?1870:2470)*(.92+r()*.17),d=this.spatial(t,n);for(const[u,f,p]of o.notes){const v=u/(100*o.rate),g=(f-u)/(100*o.rate),m=h*(1+v*.17)*(.976+r()*.071),x=c*p;this.chirp(m,g,x*(l?.011:.018),d,v,l),this.air(m*.92,g*.94,x*(l?.033:.086),d,v+.009,4.4)}break}case"shell":for(let l=0,c=1+Math.floor(a*4+r()*1.81);l<c;l++){const h=l*l*(.007+.007*r()),d=a/(1+l*.38);this.air(2150+r()*3120,.029+r()*.047,d*.423,-.15,h,2.1),this.air(693+r()*420,.043+r()*.023,d*.133,-.18,h+.006,1.4)}break;case"report":{this.hush=this.ctx.currentTime;for(const[l,c,h]of[[0,1,.19],[.187,.24,-.42],[.493,.136,.6],[.803,.065,-.32]])this.air(119,.48+l,1.54*a*c,h,l,.83),this.air(581,.19+l,.91*c*a,h,l,.97),this.air(2649,.062+l,.68*a*c,h,l,1.1),this.whistle(84,37,.57+l,.199*a*c,h,l);break}case"call":case"answer":{const l=t.kind==="answer";o&&this.flight.call(this.ctx.currentTime+o.seconds/o.rate+(l?i/343:0));const c=a*(l?.324*(.22+.78*b(218,24,i)):e.vigil?.46:.687),h=l?this.spatial(t,n*.78):0;o&&this.sing(o,c,h,l?i/343:0);break}case"rustle":{const l=Ve[t.species].earshot*(1-.34*e.air.rain),c=b(1.18,.06,i/l)*a;if(!c)break;const h=Dt(e.bird,t)-this.angle,d=c*(.18+this.ear*.76)*(.71+.29*Math.cos(h)),u=this.spatial(t,n*.94);for(let f=0;f<4;f++){const p=i/343+f*.041+r()*.029;this.air(1110+r()*2980,.044+r()*.069,(.13+r()*.36)*d,u,p,1.7)}this.air(379,.18,d*.37,u,i/343+.01,1.2);break}case"beg":case"begHigh":{const l=t.kind==="begHigh",c=this.spatial(t,n),h=a*(.44+.56*b(124,1,i))*b(314,190,i)*(1-.31*e.air.rain)*(1+.36*this.ear),d=e.brood.young[l?1:0].age,u=(l?2650:2320)*(1-.11*b(27,91,d))*(.967+r()*.066);if(o)for(const[f,p,v]of o.notes)this.begging(u*(1-.116*f/100)*(.967+.071*r()),(p-f)/(100*o.rate),h*v*o.level,c,i/343+f/(100*o.rate));break}case"youngWing":case"twig":{const l=a*b(23,0,i);if(l<.003)break;const c=this.spatial(t,n);t.kind==="twig"?(this.air(340,.17,l*.43,c,i/343,2.2),this.air(2390,.095,l*.13,c,i/343+.052,1.4)):(this.air(341+r()*91,.194,l*.21,c,i/343,.71),this.air(1280+r()*430,.101,l*.039,c,i/343+.051,1.44));break}case"claws":{const l=this.spatial(t,n),c=a*b(68,0,i);for(let h=0;h<5;h++){const d=(h<3?h*.094:.62+(h-3)*.09)+r()*.041+i/343;this.air(417+r()*85,.163,c*.43,l,d,1.67),this.air(2260,.097,c*.21,l,d+.011,2.7)}break}case"alarm":{const l=this.spatial(t,n),c=a*(.42+.58*b(164,0,i)),h=i/343,d=.55+.47*r();this.air(2580+760*r(),d,c*.215,l,h,2.13),this.air(1610+160*r(),.66*d,c*.098,l,.17+h,3.7),o&&o.name!=="sharp"&&this.sing(o,c*.44,l,h);let u=.17+r()*.24;for(let f=0,p=1+Math.floor(r()*3);f<p;f++){const v=u+.078+.056*r();for(const g of[u,v])this.air(1510+r()*920,.044+r()*.028,c*(.52+.28*r()),l,g+h,2.47),this.air(617+r()*124,.065,c*.486,l,g+.014+h,3.4);u=v+.096+.243*r()}break}case"hawk":{const l=this.spatial(t,n),c=this.events,h=.938+.107*r(),d=(e.encounters.active?.guard||0)>0||i<19?2.19:.02,u=a*(.46+.54*b(106,3,i));this.ready.then(()=>{if(this.events!==c)return;const f=this.sounds.get("redtail");f?this.sample(f,d,.839,h,u,l,i/343):this.whistle(2540*h,1080*h,.65,.11*u,l,i/343)});break}case"rival":case"caw":{const l=this.spatial(t,n),c=t.kind==="rival",h=a*(c?.82:.59)*(.43+.57*b(174,3,i));if(c&&o)this.sing(o,h,l,i/343);else if(!c){const d=this.events;this.ready.then(()=>{if(this.events!==d)return;const u=.867+r()*.23,f=this.sounds.get("caw");if(f)this.sample(f,0,f.duration,u,h,l,i/343);else for(const p of[0,.42,.79])this.air(1287,.35,h*.48,l,p+i/343,6)})}break}case"flap":if(this.ctx.currentTime<this.decay)break;this.decay=this.ctx.currentTime+.14;for(const l of[-.58,.58])this.air(287+r()*48,.178,.108*a,l,.022*r(),.9);break;case"takeoff":this.air(420,.21,.185,0,.01,1.34),this.air(1277,.08,.046,-.16,0,1.1);break;case"splash":for(let l=0;l<7;l++)this.air(880+r()*2811,.37,.15*a,r()-.5,r()*.13,.79);break;case"feeding":case"flutter":o&&this.chitter(o,a*b(26,2,i),this.spatial(t,n));for(let l=0;l<6;l++)this.air(1290+r()*1320,.097,.071*a,n,r()*.51,1.16);break;case"scrape":case"grip":case"bough":this.air(147,.174,a*.56,0,0,1.45);for(let l=0;l<5;l++)this.air(530+r()*1800,.11,.11*a,r()*.47-.21,r()*.083,.88);t.kind==="bough"&&this.air(376,.47,.06,0,.05,5.4);break}}route(t,e,i){if(typeof e!="number"){t.connect(e),i&&e.connect(this.wet);return}const n=this.ctx.createStereoPanner();n.pan.value=$(e,-1,1),t.connect(n),n.connect(this.events),i&&n.connect(this.wet)}chitter(t,e,i){const n=this.sounds.get("reply");for(const[a,[r,o,l]]of t.notes.entries()){const c=r/(100*t.rate),h=(o-r)/(100*t.rate),d=e*t.level*l,u=.89+this.random()*.068;n?this.sample(n,[.497,.142,.681][a%3],h*u,u,.116*d,i,c):this.whistle(342*u,251,h,.013*d,i,c),this.air(842+this.random()*126,h,.029*d,i,c,2.6)}}sing(t,e,i,n){const a=this.events,r=this.ctx.currentTime+n;this.ready.then(()=>{if(!this.ctx||this.events!==a)return;const o=this.ctx.currentTime,l=Math.max(0,o-r);if(l>=t.seconds/t.rate)return;const c=e*t.level,h=t.clip&&this.sounds.get(t.clip);if(h){this.sample(h,t.offset+l*t.rate,t.seconds-l*t.rate,t.rate,c,i,Math.max(0,r-o));return}for(const[d,u,f]of t.notes){const p=r-o+d/(100*t.rate),v=(u-d)/(100*t.rate);if(p+v<.023)continue;const g=(t.seconds<1.1?446:334)*t.rate;this.whistle(g,g*.903,Math.min(v,v+p),c*f*.18,i,Math.max(0,p))}})}sample(t,e,i,n,a,r,o){if(!this.ctx||a<.001||i<.012)return;const l=this.ctx,c=l.createBufferSource(),h=l.createGain(),d=l.currentTime+o;c.buffer=t,c.playbackRate.value=n,h.gain.setValueAtTime(0,d),h.gain.linearRampToValueAtTime(a,d+Math.min(.009,i/n*.25)),h.gain.setValueAtTime(a,d+Math.max(i/n*.6,i/n-.019)),h.gain.linearRampToValueAtTime(0,d+i/n),c.connect(h),this.route(h,r,!0),c.start(d,e),c.stop(d+i/n)}chirp(t,e,i,n,a,r){const o=this.ctx,l=o.currentTime+a,c=new Float32Array(37),h=.061+.17*this.random(),d=.69+.27*this.random(),u=this.random()*6.28,f=.18+.24*this.random();for(let g=0;g<c.length;g++){const m=g/(c.length-1);c[g]=t*((.89+h*b(0,f,m))*(1-(1-d)*b(.45,1,m))+.017*Math.sin(19*m+u)+.009*Math.sin(52*m+.81*u))}const p=this.envelope(l,e,i,n,!0),v=r?[1,.031]:[1,.12];for(let g=0;g<2;g++){const m=o.createOscillator(),x=o.createGain();x.gain.value=v[g],m.frequency.setValueCurveAtTime(c.map(y=>y*(g?2.017:1)),l,e),m.connect(x).connect(p),m.start(l),m.stop(l+e)}}envelope(t,e,i,n,a=!1){const r=this.ctx.createGain();return r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(i,t+e*.19),r.gain.exponentialRampToValueAtTime(1e-5,t+e),this.route(r,n,a),r}air(t,e,i,n,a,r){if(i<1e-4)return;const o=this.ctx,l=o.currentTime+a,c=o.createBiquadFilter(),h=o.createBufferSource();c.type="bandpass",c.frequency.value=t,c.Q.value=r,h.buffer=this.noise,h.connect(c),c.connect(this.envelope(l,e,i,n)),h.start(l,this.random()*2.18,e)}begging(t,e,i,n,a){if(i<.001)return;const r=this.ctx,o=r.currentTime+a,l=r.createBufferSource(),c=r.createGain();l.buffer=this.noise;const h=new Float32Array(70);for(let d=0;d<h.length;d++){const u=d/(h.length-1);h[d]=i*.309*b(0,.25,u)*(1-b(.66,1,u))*(.76+.17*this.random()+.092*Math.sin(57*u))}c.gain.setValueCurveAtTime(h,o,e),this.route(c,n,!0);for(const[d,u,f]of[[1,7.4,1],[1.282,6.1,.83],[1.56,3.2,.29]]){const p=r.createBiquadFilter(),v=r.createGain();p.type="bandpass",p.Q.value=u,p.frequency.setValueAtTime(t*d*.835,o),p.frequency.linearRampToValueAtTime(t*d,o+e*.3),p.frequency.linearRampToValueAtTime(t*d*(1.02+this.random()*.055),o+e*.64),p.frequency.exponentialRampToValueAtTime(t*d*.78,o+e),v.gain.value=f,l.connect(p).connect(v).connect(c)}l.start(o,this.random()*2.17,e),this.whistle(t*.88,t*.96,e*.74,i*.017,n,a+.03)}whistle(t,e,i,n,a,r){if(n<1e-4)return;const o=this.ctx,l=o.currentTime+r,c=o.createOscillator();c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(t*1.052,l+i*.3),c.frequency.exponentialRampToValueAtTime(e,l+i),c.connect(this.envelope(l,i,n,a,!0)),c.start(l),c.stop(l+i)}}const Ar={KeyZ:"watch",KeyL:"listen",KeyF:"hunt",KeyH:"call",KeyN:"home",KeyR:"perch",KeyE:"use",KeyQ:"next",KeyI:"instrument",KeyV:"night",KeyC:"view",KeyG:"weather",KeyT:"wait",KeyU:"quiet",KeyM:"map",KeyJ:"notes",KeyP:"pause",Slash:"guide",Escape:"pause",KeyO:"sound",KeyB:"release",KeyK:"skip"},n2=new Set(["Space","ShiftLeft","ShiftRight","KeyW","KeyA","KeyS","KeyD","KeyX","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),Td={1:"hunt",2:"listen",3:"view",4:"perch",5:"home",8:"map",9:"pause",11:"lesson",12:"next",13:"night",14:"call",15:"release"},Ed={0:"accept",1:"back",4:"previous",5:"next"};function s2(s,t,e,i=navigator.userAgent){const n={swap:!1,triggers:!1};if(!/Linux/.test(i)||/Android/.test(i)||t!=="standard")return n;const a=Number(/Firefox\/(\d+)/.exec(i)?.[1]??0),r=/^([0-9a-f]{4})-([0-9a-f]{4})-/i.exec(s);if(!a||!r)return n;const o=r[1].toLowerCase()==="28de"&&r[2].toLowerCase()==="11ff",l=r[1].toLowerCase()==="045e";return{swap:o||l&&a<150,triggers:(o||l)&&a<151&&e>=6}}class a2{constructor(t,e){this.sim=t,document.addEventListener("keydown",r=>{if(r.altKey||r.metaKey||r.ctrlKey)return;const o=r.code;if(t.paused){if(r.target instanceof HTMLInputElement||r.target instanceof HTMLSelectElement)return;const l=Ar[o];["guide","notes","map","settings","pause"].includes(l)&&o!=="Escape"&&!r.repeat&&(r.preventDefault(),t.action(l));return}(o==="Space"||o==="Enter")&&r.target instanceof HTMLButtonElement&&r.target.matches(":focus-visible")||!n2.has(o)&&!Ar[o]&&o!=="Enter"||(r.preventDefault(),!(r.repeat||this.held.has(o))&&(this.wake(!1),this.held.add(o),o==="Space"?t.world.bird.flying?t.action("release"):t.action("takeoff"):o==="Enter"?t.action("confirm"):o==="KeyT"&&r.shiftKey?t.action("dusk"):Ar[o]&&t.action(o==="KeyQ"&&r.shiftKey?"previous":Ar[o])))}),document.addEventListener("keyup",r=>{this.held.delete(r.code)}),e.addEventListener("pointerdown",r=>{if(t.paused)return;if(this.wake(r.pointerType==="touch"),r.button===2){r.preventDefault(),t.action("listen");return}if(r.button!==0)return;e.setPointerCapture(r.pointerId);const o=t.world.bird.flying&&!r.altKey&&(!t.touch||r.clientX<innerWidth*.57);if(this.contacts.set(r.pointerId,{x:r.clientX,y:r.clientY,sx:r.clientX,sy:r.clientY,role:o?"steer":"aim",far:!1,time:performance.now()}),this.contacts.size===2){for(const l of this.contacts.values())l.role="pinch",l.far=!0;this.pinch=this.span(),this.stickX=this.stickY=0}t.camera.dragging=!o}),e.addEventListener("pointermove",r=>{const o=this.contacts.get(r.pointerId);if(!o){!t.paused&&r.pointerType==="mouse"&&performance.now()-this.lastMoved>420&&(this.lastMoved=performance.now(),t.action("look"));return}const l=r.clientX-o.x,c=r.clientY-o.y;if(o.x=r.clientX,o.y=r.clientY,Math.hypot(o.x-o.sx,o.y-o.sy)>5&&(o.far=!0),o.role==="pinch"&&this.contacts.size===2){const h=this.span();t.camera.magnify(Math.log(h/this.pinch)),this.pinch=h}if(o.far){if(o.role==="steer"){const h=Math.min(163,innerHeight*.18);this.stickX=$((o.x-o.sx)/h,-1,1),this.stickY=$((o.sy-o.y)/h,-1,1)}else if(o.role==="aim"){const h=t.camera.firstPerson?.87:1;t.camera.pan(t.world,l*h*4.3/innerWidth,c*3.52/innerHeight)}}});const i=r=>{const o=this.contacts.get(r.pointerId);o&&(this.contacts.delete(r.pointerId),o.role==="steer"&&(this.stickX=this.stickY=0),this.contacts.size||(t.camera.dragging=!1),!(r.type!=="pointerup"||o.far||t.paused||performance.now()-o.time>440)&&(t.world.listening&&(t.world.selected||t.world.signal)?t.action("hunt"):t.touch&&performance.now()-this.lastTap<330?t.action(t.world.bird.flying?"view":"takeoff"):t.touch&&!t.world.bird.flying&&t.action("look"),this.lastTap=performance.now()))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{t.paused||(r.preventDefault(),t.camera.magnify(-r.deltaY*(r.deltaMode===1?.043:.00164)))},{passive:!1});const n=document.getElementById("strip");n.addEventListener("pointerdown",r=>{const o=r.target.closest("button");if(!o)return;this.wake(r.pointerType==="touch");const l=o.dataset.action;["flap","feet","tuck","flare","takeoff"].includes(l)&&(r.preventDefault(),n.setPointerCapture(r.pointerId),this.pressing.set(r.pointerId,l==="takeoff"?"flap":l),l==="takeoff"&&t.action("takeoff"),l==="flap"&&t.action("release"))});const a=r=>{this.pressing.delete(r.pointerId)};n.addEventListener("lostpointercapture",a),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("click",r=>{const o=r.target.closest("button");if(!o)return;o.blur();const l=o.dataset.action;(!r.detail||!["flap","feet","tuck","flare","takeoff"].includes(l))&&t.action(l)}),document.getElementById("menu").addEventListener("click",()=>t.action("pause")),window.addEventListener("gamepadconnected",()=>{this.activePad=!0}),window.addEventListener("blur",()=>this.clear())}sim;held=new Set;pressing=new Map;contacts=new Map;pad=new Set;mute=new Set;layout={id:"",swap:!1,triggers:!1};rested=[!1,!1];heading=null;repeatAt=0;settle=!1;stickX=0;stickY=0;pinch=0;activePad=!1;lastMoved=0;lastTap=0;span(){const[t,e]=this.contacts.values();return Math.max(4,Math.hypot(t.x-e.x,t.y-e.y))}wake(t,e=!1){this.sim.touch=t,this.sim.gamepad=e,this.sim.engage()}clear(){this.stickX=this.stickY=0,this.contacts.clear(),this.pressing.clear(),this.held.clear(),this.mute=new Set(this.pad),this.settle=!0,this.sim.camera.dragging=!1,this.sim.world.input=ho()}trigger(t,e){return t<-.8&&(this.rested[e]=!0),t>(this.rested[e]?-.6:.5)}browse(t,e,i,n){const a=this.sim;for(const h of t)if(a.gamepad=!0,h===9?a.action("pause"):h===8?a.action("map"):Ed[h]&&a.navigate(Ed[h]),!a.paused&&a.world.homecoming?.phase!=="credits")return;const r=i(0),o=i(1),l=e(12)?"up":e(13)?"down":e(14)?"left":e(15)?"right":Math.max(Math.abs(r),Math.abs(o))<.5?null:Math.abs(o)>=Math.abs(r)?o<0?"up":"down":r<0?"left":"right";if(this.settle){this.settle=!!l,this.heading=null;return}const c=performance.now();l!==this.heading?(this.heading=l,this.repeatAt=c+400,l&&(a.gamepad=!0,a.navigate(l))):l&&c>=this.repeatAt&&(this.repeatAt=c+110,a.navigate(l)),i(3)&&a.scroll(i(3)*n*1100)}poll(t){const e=this.sim,i=e.world,n=e.camera,a=(...f)=>f.some(p=>this.held.has(p)),r=f=>Array.from(this.pressing.values()).includes(f);let o=Number(a("ArrowRight","KeyD"))-Number(a("ArrowLeft","KeyA"))+this.stickX,l=Number(a("ArrowUp","KeyW"))-Number(a("ArrowDown","KeyS"))+this.stickY,c=a("Space")||r("flap"),h=a("ShiftLeft","ShiftRight")||r("tuck"),d=a("KeyE")||r("feet"),u=a("KeyX")||r("flare");if(!this.activePad&&e.gamepad&&(this.activePad=!0),this.activePad&&navigator.getGamepads){const f=Array.from(navigator.getGamepads()).find(p=>p?.connected);if(f){const p=S=>Math.sign(f.axes[S]||0)*$((Math.abs(f.axes[S]||0)-.14)/.86);this.layout.id!==f.id&&(this.layout={id:f.id,...s2(f.id,f.mapping,f.axes.length)},this.rested=[!1,!1]);const{swap:v,triggers:g}=this.layout,m=S=>f.buttons[S]?.pressed??!1,x=S=>v&&(S===2||S===3)?m(5-S):g&&(S===6||S===7)?m(S)||this.trigger(f.axes[S-2]??0,S-6):m(S),y=[];for(let S=0;S<16;S++)x(S)?this.pad.has(S)||(this.pad.add(S),y.push(S)):(this.pad.delete(S),this.mute.delete(S));const M=S=>this.pad.has(S)&&!this.mute.has(S);if(e.paused||e.world.homecoming?.phase==="credits")this.browse(y,x,p,t);else{for(const S of y){this.wake(!1,!0);const T=e.lesson.held||e.lesson.stage==="retry";if(S===0?e.action(T?"confirm":i.bird.flying?"release":"takeoff"):!i.bird.flying&&!e.lesson.active&&S===7?e.action("use"):!i.bird.flying&&!e.lesson.active&&S===10?e.action("wait"):i.home&&!e.lesson.active&&S===6?e.action("watch"):Td[S]&&e.action(Td[S]),e.paused)break}o+=p(0),l-=p(1),c||=M(0),h||=M(6),d||=M(7),u||=M(10),(p(2)||p(3))&&n.pan(i,p(2)*t*2.56,p(3)*t*1.59)}}else this.activePad=!1,this.pad.clear(),this.mute.clear(),e.gamepad=!1}e.paused||(!i.bird.flying&&(l||o)&&(n.survey(i,o*t*1.48,-l*t*1.03),o=l=0),i.input.bank=$(o,-1,1),i.input.pitch=$(l,-1,1)*(e.prefs.invert?-1:1),e.touch&&i.bird.flying&&(h||=i.input.pitch<-.92&&!d,u||=i.input.pitch>.69&&d),i.input.beat=c,i.input.tuck=h,i.input.feet=d,i.input.brake=u)}}function r2(s){const t=s.courtship,e=()=>s.home?"She’s perched in the fork. Call to her again, or bring her a catch. She’ll turn toward the river when she’s ready to fly.":"Follow her higher voice to the nest tree. Once there, answer her call.";switch(t.chapter){case"solitary":return t.firstNight?s.bird.perch?"The rest of the night is yours. Explore, hunt again or rest here until dawn.":"Find a branch for the night. You can keep exploring or rest there until dawn.":s.carry?"Eat your catch once you settle.":"Listen for a rustle. Glide silently toward it and eat your catch. A lean owl tires sooner.";case"calling":return"A low hoot comes from the ridge. Call and listen for a higher voice.";case"reply":return e();case"duet":return s.home?"She’s looking toward the river. Fly with her, or launch by hand and match her turn.":e();case"follow":return t.trade?"Call to her while you’re flying close. See if she will follow you.":"Stay within a few wingspans. Match her direction and pace until you hear her call again.";case"lead":return"She’s waiting for you to lead. Keep a steady course as she draws alongside.";case"paired":return s.home?t.close?"Rest here together to begin nesting.":"Wait for her to settle in the fork.":"You’ve flown together. Bring her back to the nest tree and rest there together."}}function o2(s){const t=s.courtship;if(!t.found||t.close&&s.home)return"";const e=Pe(s.bird,t.wingmate);return e>12?Xa(Dt(s.bird,t.wingmate))+" · "+Math.round(e)+" m":""}function Ku(s){const t=s.courtship;if(s.feeding)return"Sharing a catch";if(s.canGive)return"Offer her your catch";if(t.found&&s.carry&&!s.home)return"Bring it to the fork";if(s.carry)return s.bird.flying?"Find a perch":"Eat your catch";if(t.low&&!t.inFlight)return"Hunt for yourself";if(t.attack&&!t.attack.retreat)return"Bank away or call";switch(t.chapter){case"solitary":return t.firstNight?s.air.skipping?"Resting":s.bird.perch?"Rest until dawn":"Find a night roost":"Hunt for yourself";case"calling":return s.canCall?"Call into the valley":"Listen for an answer";case"reply":return s.home?s.canCall?"Answer her":"Listen to her call":"Follow the higher call";case"duet":return s.home?"Fly with her":"Meet at the nest tree";case"follow":return s.bird.flying?t.trade?"Call her to your wing":"Stay on her course":"Join her in flight";case"lead":return s.bird.flying?"Take the lead":"Fly with her";case"paired":return s.home?t.close?"Rest together":"She’s coming in":"Return together"}}const Vs=8,Rr="Act I · Survival",Os="Act II · Courting",c2="Act III · Alone",Ad="Act IV · Under Your Wing";class Rd{learned=new Set;manual=!1;idle=0;free=0;done=!1;step="bank";get active(){return!this.done}finish(){this.done=!0}update(t,e,i=!0){if(this.done||(i&&this.manual&&t.bird.perch&&!t.caught&&!t.hunts&&t.progress(),(t.courtship?.chapter!=="solitary"||t.caught||t.hunts||t.bird.perch||t.visits.size)&&this.finish(),this.done))return;const n=t.bird,a=this.step;t.approaching||(this.manual=!0,this.idle+=e);const r=this.learned.size;this.free=t.input.beat?0:this.free+e,n.flying&&(Math.abs(t.input.bank)>.14&&this.learned.add("bank"),t.input.beat&&this.learned.add("flap"),Math.abs(t.input.pitch)>.14&&this.learned.add("pitch"),this.learned.has("flap")&&!t.approaching&&this.free>=.38&&this.learned.add("glide")),i&&this.learned.size>r&&t.progress("step"),t.approaching&&this.manual?this.step="approach":n.flying?this.manual&&(this.step==="perch"||n.agl<4.5||this.idle>=Vs)?this.step="perch":this.learned.has("flap")&&this.free<.38?this.step="glide":this.learned.has("flap")&&this.learned.has("bank")?this.step=this.learned.has("pitch")?"perch":"pitch":this.step=this.learned.has("bank")?"flap":"bank":this.step="perch",this.step!==a&&(this.idle=0)}}function l2(s,t){const e=s.world,i=e.courtship,n=s.touch?"touch":s.gamepad?"pad":"keys",a=(l,c,h)=>n==="touch"?h:n==="pad"?c:l,r=e.homecoming;if(r&&!e.air.skipping&&!e.listening){const l="Act V · Together";return r.quiet?null:e.home?r.phase==="dawn"?{id:"morning",act:l,goal:"Wait for first light",hint:a("T   Rest until dawn","L3   Rest until dawn","Tap Rest until dawn")}:e.carry?{id:"put-away",act:l,goal:"Finish your catch",hint:a("E   Eat","RT   Eat","Tap Eat")}:r.phase==="ready"?{id:"together",act:l,goal:"Over the river",hint:a("Space   Fly together","A   Fly together","Tap Fly together")}:{id:"final-call",act:l,goal:"Call from the fork",hint:a("H   Call","←   Call","Tap Call")}:{id:"return",act:l,goal:"Back to the empty fork",hint:a("N   Return to the nest tree","RB   Return to the nest tree","Tap Return to nest")}}if(e.vigil||e.air.time<e.aloneAt||!i&&e.brood.mature||e.pending||e.practice||e.air.skipping)return null;if(i?.chapter==="solitary"){if(s.lesson.active||e.listening||e.quarry||e.carry)return null;if(i.firstNight)return e.meal||e.approaching||i.low?null:e.bird.perch?{id:"rest",act:Rr,goal:"Rest until dawn",hint:a("Press T when you’re ready","Press L3 when you’re ready","Tap Rest until dawn when ready")}:{id:"roost",act:Rr,goal:"Find a night roost",hint:a("Press R to fly to a branch","Press LB to fly to a branch","Tap Perch to fly to a branch")};if(t.active&&s.prefs.coach){const l={bank:a("Tap A or D to bank","Move the left stick to bank","Drag with your left thumb to bank"),flap:a("Hold Space to flap","Hold A to flap","Hold Flap for a few wingbeats"),glide:a("Release Space to glide","Release A to glide","Lift your thumb to glide"),pitch:a(s.prefs.invert?"S to climb, W to dive":"W to climb, S to dive","Tilt the left stick to climb or dive","Drag up or down to climb or dive"),perch:a("Press R to find a perch","Press LB to find a perch","Tap Perch to find a branch"),approach:"Let your wings carry you to the branch"};return{id:"fly",act:Rr,goal:"Learn to fly",hint:l[t.step]}}return e.bird.perch&&!e.caught&&!e.hunts?{id:"hunt",act:Rr,goal:"Learn to hunt",hint:s.offering?"Listen for movement in the grass":a("Press L to listen for movement","Press X to listen for movement","Tap Listen to hear the grass")}:null}if(i){if(e.feeding||i.found&&e.carry||i.chapter==="lead"||i.chapter==="paired"&&!e.home||i.chapter==="follow"||i.chapter==="calling"&&(e.meal||!e.canCall&&!e.awaitingReply))return null;const l=e.canCall?a("Press H to call","Press ← to call","Tap Call"):"Listen for a higher voice";return i.chapter==="paired"?i.close?{id:"paired",act:Os,goal:"Rest together",hint:a("Press T to settle in","Press L3 to settle in","Tap Rest together")}:null:i.chapter==="duet"&&e.home?{id:"courting",act:Os,goal:"Fly together",hint:a("Press F to join her","Press B to join her","Tap Fly with her")}:i.found?e.home?{id:"courting",act:Os,goal:"Answer her",hint:l}:{id:"courting",act:Os,goal:"Follow her voice",hint:e.approaching?"Meet her at the nest tree":a("Press N to fly to the nest","Press RB to fly to the nest","Tap Follow her")}:{id:"courting",act:Os,goal:"Listen for an answer",hint:l}}if(e.brood.attended&&e.brood.hatched)return null;if(e.brood.attended)return{id:"nest",act:Os,goal:"Incubation",hint:"Bring food back to the nest"};const o=Math.max(...e.brood.young.map(l=>l.age));return o>=$n?e.teaching||e.listening||e.carry||e.feeding?null:e.canEncourage?{id:o>=an?"fork":"branch",act:Ad,goal:o>=an?"Their first flight":"A gap between branches",hint:a("Press H to call them over","Press ← to call them over","Tap Call them over")}:o<za?null:{id:o>=Ea?"forage":o>=Kn?"chase":"follow",act:Ad,goal:o>=Ea?"Their first hunt":o>=Kn?"Teach them to hunt":"Beyond the nest",hint:o>=Ea?"Stay on their branch and listen":o>=Kn?"Bring a mouse or vole to their tree":"Listen for their calls in the trees"}:e.brood.clutch?{id:"solo",act:c2,goal:"Raise the owlets",hint:e.carry?"Bring your catch back to the nest":e.brood.satisfied?"Keep watch over the nest":"Feed both owlets before dawn"}:null}class h2{root=document.getElementById("act");number=this.root.querySelector("span");title=this.root.querySelector("h2");goal=this.root.querySelector("em");hint=this.root.querySelector("small");seen=new Set;current;world;age=0;opacity=0;instruction="";flight=new Rd;update(t,e){const i=t.world;i!==this.world&&(this.world=i,this.seen.clear(),this.flight=new Rd,this.current=void 0,this.opacity=0,this.root.hidden=!0),this.flight.update(i,e,t.prefs.coach&&t.prefs.hints&&!t.lesson.active);const n=i.homecoming?.quiet||i.vigil||i.air.time<i.aloneAt||i.encounters.alert||!t.prefs.hints||t.lesson.active||!!i.pending,a=n?null:l2(t,this.flight);if(this.current&&this.current.id!==a?.id){if(this.opacity=n?0:Math.max(0,this.opacity-4*e),this.opacity>0){this.root.style.opacity=String(this.opacity);return}this.current=void 0}if(!a){this.root.hidden=!0;return}const r="fly-"+this.flight.step,o=a.id==="fly"&&!this.seen.has(r);if(!this.current){if(this.seen.has(a.id)&&!o){this.root.hidden=!0;return}const c=!this.seen.has(a.act)&&a.id!=="nest",[h,d]=a.act.split(" · ");this.number.textContent=c?h:a.act,this.title.textContent=c?d:a.goal,this.goal.hidden=!c,this.goal.textContent="",this.root.dataset.cue=a.id,this.seen.add(a.id),this.seen.add(a.act),this.instruction="",this.age=0,this.root.hidden=!1}this.current=a;const l=a.goal+a.hint;this.instruction!==l&&o&&this.age>Vs-.89?(this.hint.textContent="",this.instruction=""):this.instruction!==l&&(a.id==="fly"&&this.age<=Vs-2.25&&this.seen.add(r),this.goal.hidden?this.title.textContent=a.goal:this.goal.textContent=a.goal,this.hint.textContent=a.hint,this.instruction&&!t.prefs.reduced&&this.hint.animate([{opacity:.12},{opacity:1}],{duration:310}),this.instruction=l),this.age+=e,this.opacity=b(0,.61,this.age)*b(Vs,Vs-.89,this.age),this.root.style.opacity=this.opacity.toFixed(3),this.age>=Vs&&(this.root.hidden=!0,this.current=void 0)}}const d2={day:-2,label:"Eggs",shape:"M4 14C4 10 8 3 12 3S19 10 18 15C17 21 4 22 4 14ZM20 15C20 11 23 5 26 5S33 12 32 16C30 21 20 21 20 15ZM2 17Q17 24 34 17L29 22L9 23Z"},Zu=[{day:0,label:"Nest",shape:"M5 18Q3 15 7 12C4 10 6 4 11 4C16 4 18 8 16 12Q19 15 17 18H5M22 18C19 15 21 13 22 12C19 9 22 6 25 6Q31 6 30 12Q34 15 31 18ZM0 17L10 19L23 18L36 17L30 21L20 23L9 22Z"},{day:$n,label:"Branches",shape:"M9 20L14 13Q13 10 16 7L15 2L19 5Q23 4 25 5L28 2L27 8Q29 11 26 12Q26 18 22 19L22 21H20L19 19L17 21H15L16 18L9 21ZM1 21L12 21L7 17L8 16L15 21L36 20L27 22L15 23L5 23Z"},{day:an,label:"Flight",shape:"M17 12L14 9L15 7Q18 5 21 7L22 11L27 5L35 1L33 4L36 3L34 6L36 5L33 9L35 9L31 12L28 15L23 16L25 20L20 22L15 21L11 19L15 16L9 15L3 11L5 11L1 8L4 8L1 5L4 6L0 2L11 6Z"},{day:ue,label:"Independence",shape:"M0 5L7 6L14 10L16 10Q18 7 21 10L24 9L30 5L36 4L32 7L36 6L33 9L35 9L31 12L27 12L23 15L21 15L23 18L18 19L13 18L15 15L11 14L8 12L3 11L6 10L2 9L5 8Z"}],u2=[d2,...Zu];function ju(s,t){const e=t===void 0?Zu:u2,i=s.map((l,c)=>{const h=t!==void 0&&c>=t?-2+t:l,d=Math.max(0,e.filter(p=>p.day<=h).length-1),u=e[d+1]?.day??ue+1,f=$((h-e[d].day)/(u-e[d].day));return{stage:d,percent:100*(d+f)/(e.length-1)}}),n=Math.min(...i.map(l=>l.percent)),a=Math.max(...i.map(l=>l.percent)),r=Math.min(...i.map(l=>l.stage)),o=i.map(({stage:l},c)=>t!==void 0&&c>=t?c?"Second egg":"First egg":(c?"Younger":"Elder")+", "+Math.floor(s[c])+" days, "+e[l].label).join(". ");return`<div class="growth${t===void 0?"":" from-eggs"}" style="--along:${n.toFixed(2)}%;--ahead:${a.toFixed(2)}%" role="img" aria-label="Growth from ${t===void 0?"nest":"eggs"} to independence. ${o}.">
  ${e.map((l,c)=>`<div class="${c===r?"now":c<r?"past":""}"><svg viewBox="0 0 36 24" aria-hidden="true"><path fill="currentColor" d="${l.shape}"/></svg><b></b><span>${l.label}</span></div>`).join("")}</div>`}function Ju(s,t){const{ages:e,fed:i}=s;if(s.hatched!==void 0)return s.hatched===1?{title:"The first hatchling",line:"One egg remains. Your mate will keep them warm through the day."}:s.night===2?{title:"Two owlets",line:"She shelters both under her breast and divides the food you bring."}:i[0]?e[0]>=9&&(!t||t.ages[0]<9)?{title:"Eyes opening",line:"The elder lifts its head at the sound of your return."}:{title:"Growing under her wings",line:"Their down thickens. Watch their heads rise as she offers a morsel."}:{title:"A lean night",line:"Hunt for the family at dusk. The owlets grow more slowly on little food."};const n=t?.ages??nl;if(e.every(f=>f>=ue))return{title:"Both owls are independent",line:"They can now hunt and live on their own. The valley is still yours to fly."};const a=e.findIndex((f,p)=>f>=ue&&n[p]<ue);if(a>=0){const f=1-a;return{title:"Independence",line:"The "+$e[a]+" owlet has left the valley. "+(i[f]?"Keep bringing food to the "+$e[f]+".":"The "+$e[f]+" owlet still needs food.")}}const r=e.map((f,p)=>Ba(f)-Ba(n[p])),o=r[0]>0?0:r[1]>0||e[0]===ue?1:0,l=Zr(e[o]),c=r[o]>0,h=c?"The "+$e[o]+" owlet "+l.event+".":l.next,d=c?l.name:Math.floor(e[o])+" days old";if(!i.every(Boolean)){const f=i.some(Boolean)?"The "+$e[i.indexOf(!1)]+" owlet needs more food.":"Both owlets need more food.";return{title:c?d:"A lean night",line:f+" "+h}}const u=e[1-o]>=ue?"The "+$e[o]+" owlet was fed. ":"Both were fed. ";return{title:d,line:c?h+" "+l.next:u+h}}function Br(s){return s.air.skipping?"Stop waiting":s.homecoming?s.homecoming.phase==="dawn"?"Rest until dawn":"":s.courtship?.firstNight&&s.bird.perch?"Rest until dawn":s.courtship?s.home&&s.courtship.settled?"Rest together":"":!ys(s.air.hour)&&s.air.phase==="First light"?"Rest until dusk":ys(s.air.hour)&&s.brood.satisfied&&!s.brood.mature?"Rest until dawn":""}const cc=s=>document.getElementById(s);class f2{constructor(t){this.sim=t}sim;note=cc("season");warning=cc("alarm");echo=cc("echo");last="";prior="";point=new K;observe(){const t=this.sim,e=t.world,i=e.brood,n=e.air;if(t.lesson.active||e.bird.flying||n.skipping||e.listening||e.guide||e.encounters.active||e.homecoming||e.teaching||e.practice)return"";const a=i.dawns.at(-1),r=n.time-e.firstMeal,o=t.prefs.mornings&&a&&n.time-e.dawnTime<16&&!ys(n.hour);let l="",c="",h="",d=!1;if(e.courtship)return"";if(e.vigil)return!e.vigil.sawCaption&&e.vigil.elapsed<4.86?'<div class="observation"><p>Your mate was killed by a hunter.</p></div>':"";if(e.brood.clutch&&!e.brood.attended&&n.time-e.aloneAt>2.7&&n.time-e.aloneAt<16.7)l="Nest tree",c="Two voices remain",h="Both owlets depend on you for food each night. Listen for their calls.",d=!0;else if(i.attended&&!o&&(t.camera.watchingNest||t.prefs.hints&&r>3.42&&r<12.3&&e.watchingMeal))l="Nest watch",c=["Incubation","One egg remains","Under her wings"][i.hatched],h=i.hatched?"She divides your catch and shelters the young.":"Listen for a tap from inside the shell. Your mate keeps both eggs warm.",d=!!t.camera.watchingNest||r<12.3;else if(o){l="First light  ·  Night "+a.night+"  ·  "+(a.fed.every(Boolean)?a.hatched!==void 0?"Family fed":a.ages.some(f=>f>=ue)?"Well fed":"Both fed":"Short of food");const u=Ju(a,i.dawns.at(-2));c=u.title,h=u.line,d=!0}else if(t.prefs.hints&&r>3.42&&r<13.6&&e.watchingMeal)l="At the nest",c="A first meal",h="Feed both owlets each night until they can fly and hunt on their own.",d=!0;else if(t.camera.watchingNest&&!e.carry&&!e.feeding){const u=i.young.map(g=>g.age);l="Nest watch  ·  "+(i.mature?"Independent":u.map((g,m)=>(m?"Younger ":"Elder ")+Math.floor(g)+" d").join("  ·  "));const f=Math.max(...u.filter(g=>g<ue)),p=Zr(i.mature?ue:f),v=i.loneDependent;c=i.mature?"An empty nest":p.name,i.mature?h="Both young have left to hunt on their own.":v>=0&&!i.atNest?h="Listen for the "+$e[v]+" owlet at "+ce[i.sites[v]].name+".":i.atNest?v<0&&i.sites.some(Boolean)?h="One owlet is at the nest. Listen for the other in the trees.":h=p.next:h="The young are calling from other trees. Listen with a catch to find them.",d=!0}else e.canPractice&&t.prefs.hints?(l=ce[e.site].name,c="A hunting lesson",h="Release your catch for the fledgling to chase, or wait to feed it here."):e.carry&&i.sites.some((u,f)=>u&&!i.fed[f])&&t.prefs.hints&&i.waitingAt(e.site)<0&&(l="Beyond the nest",c="Listen for the young",h="Follow a begging call to deliver this catch.");return c?`<div class="observation"><div class="stamp">${l}</div><h2>${c}</h2><p>${h}</p></div>${d?ju(i.young.map(u=>u.age),i.clutch?.hatched):""}`:""}update(){const t=this.sim,e=t.world,i=this.observe();if(i!==this.last){const p=!!i&&!this.last;this.last=i,this.note.innerHTML=i,this.note.hidden=!i,p&&!t.prefs.reduced&&this.note.animate([{opacity:0},{opacity:1}],{duration:440})}const n=e.encounters.alert;if(this.warning.hidden=!n,!n)return;const a=Qr(n),r=Pe(e.bird,At)<8,o=Et(e.bird,a),l=n.kind==="hawk"?Math.max(1,Math.round(Pe(e.bird,a))):Math.round(o),c=r&&n.kind!=="rival"&&n.kind!=="hawk"?"Nest tree":(n.kind==="hawk"&&o<3?a.y>=e.bird.y?"Above":"Below":Xa(Dt(e.bird,a)))+"  ·  "+l+" m",h=n.kind==="hawk"?Wi(n)<3.5?"It veered away. Watch for another pass.":e.encounters.pursuing?"Meet it above the trees. Extend your talons as it turns.":vu(n)&&r?"Call now to turn it away.":Pe(e.bird,At)>72?"Return to the nest tree.":e.home?"Intercept it or call as it dives.":"Head it off before it reaches the fork.":n.kind==="rival"?"Answer the territorial call.":r?n.kind==="fox"?"Stand guard as the owlet climbs.":n.kind==="raccoon"?"Call or stay until the raccoon retreats.":"Call or stay until the crows scatter.":"Return to guard the young.",d=`<div class="stamp" aria-live="off"></div><h2>${fo[n.kind]}</h2>${t.prefs.hints?"<p>"+h+"</p>":""}${n.kind==="hawk"?"":"<i></i>"}`;this.prior!==d&&(this.prior=d,this.warning.innerHTML=d);const u=this.warning.firstElementChild,f="Alarm  ·  "+c;u.textContent!==f&&(u.textContent=f),this.warning.style.setProperty("--guard",String(n.guard/po[n.kind]))}get showing(){return!this.note.hidden}marker(){const t=this.sim,e=t.world,i=e.encounters.alert,n=e.signal,a=t.camera.lens,r=!e.listening&&!e.guide?e.young.find(p=>p.calling>0&&p.visible):null,o=e.courtship,l=o&&o.found&&!e.listening&&!e.guide&&(e.air.time-o.heard<6||o.inFlight&&Pe(e.bird,o.wingmate)>14)?o.wingmate:null,c=n?.point??(i?Qr(i):l??r),h=this.echo;if(h.hidden=!0,!t.prefs.markers||!c||Et(e.bird,c)<6||i&&i.kind!=="hawk"&&e.home)return;const d=this.point.set(c.x,c.y+.32,c.z).project(a),u=d.z>1||d.z<0||Math.abs(d.x)>.89||Math.abs(d.y)>.68;d.z>1&&(d.x=2*(d.x<0?1:-1),d.y=-d.y);const f=Math.max(1,Math.abs(d.x)/.89,Math.abs(d.y)/.68);Number.isFinite(f)&&(h.style.left=(50+50*d.x/f).toFixed(2)+"%",h.style.top=(50-50*d.y/f).toFixed(2)+"%",h.style.setProperty("--dir",Math.atan2(-d.y,d.x)+"rad"),h.classList.toggle("outside",u),h.classList.toggle("warning",!!i),h.hidden=!1)}}const Gn=s=>document.getElementById(s),je=["takeoff","Space","Fly","A"],ti=["listen","L","Listen","X"],Cd=["view","C","Owl’s view","Y"],Bi=["home","N","Return to nest","RB"],lc=["guide","Esc","Field guide","Menu"],p2=["hunt","F","Stoop","B"],Pd=["next","Q","Next sound","↑"],hc=["feet","E","Talons","RT"],Oi=["flap","Space","Flap","A"],Mn=["perch","R","Perch","LB"],Ji=["release","B","Free flight","→"];class m2{constructor(t){this.sim=t,this.season=new f2(t),this.brood.addEventListener("click",e=>{const i=e.target.closest("button");i&&t.action(i.dataset.family)})}sim;acts=new h2;get flyingLesson(){return this.acts.flight.active&&this.sim.prefs.coach&&this.sim.prefs.hints&&!this.sim.lesson.active&&!this.hidden}root=Gn("hud");strip=Gn("strip");result=Gn("outcome");marker=Gn("rustle");path=Gn("path");senses=Gn("senses");brood=Gn("brood");tonight="";label=Gn("bearing");last="";peek=0;changedAt=0;next=0;id=-1;previous="";point=new K;hidden=!1;season;show(t=4){this.peek=performance.now()+t*1e3}get sharedFlight(){const t=this.sim.world,e=t.courtship;if(!e?.assisted||e.low||t.guide||t.listening)return!1;if(e.chapter==="lead")return!0;const i=this.sim.prefs.reduced?2.9:10.58;return e.chapter==="paired"&&(t.air.time-e.paired<i||!this.sim.prefs.reduced&&t.air.time-e.joined<19.1)}list(){const t=this.sim,e=t.world,i=e.bird,n=t.camera.mode,a=["view","C",n==="eyes"?"Wide view":n==="wide"?"Close view":"Owl’s view","Y"],r=e.encounters.alert,o=["call","H",r?.kind==="rival"?"Answer":"Call","←"];if(e.vigil&&!e.listening&&!i.flying)return t.touch?[o,je]:[o];const l=["notes","J","Field notes"],c=["listen","L","Release","X"],h=Br(e),d=["wait","T",h,"L3"],u=e.homecoming;if(u&&!e.listening)return u.quiet?[]:e.home?u.phase==="dawn"?[d,a]:e.carry?[["use","E","Eat","RT"],a]:u.phase==="ready"?[["takeoff","Space","Fly together","A"]]:[o,a]:e.guide?[Ji,a]:[Bi,a];if(r?.kind==="hawk"&&(!e.listening||e.signal?.child===-1)){const g=["hunt","F","Intercept","B"];return e.encounters.pursuing?[hc,Ji,o,a]:Wi(r)<3.5?e.guide?[Ji,a]:[o,e.home?je:Bi,a]:e.listening?[g,c,o,a]:e.home?[g,o,je,a]:[g,o,e.guide?Ji:Bi,i.flying?Oi:a]}if(e.listening&&e.signal)return[["hunt","F",e.signal.child===-2?"Follow her":e.signal.child>=0?"Follow call":e.home||r?.kind==="rival"?"Answer":"Return to nest","B"],Pd,c,a];if(r&&!e.listening)return e.guide?[Ji,o,a]:r.kind==="rival"?[o,ti,a]:e.home?[o,["night","V",e.vision?"Natural vision":"Night vision","↓"],ti,a]:[Bi,o,ti,a];if(e.listening){if(!e.selected)return[["listen","L","Stop listening","X"],a,lc];const g=["hunt","F",i.flying?"Talons":"Launch","B"];return[e.guided?p2:g,Pd,["listen","L","Release","X"],a]}const f=e.courtship;if(this.flyingLesson&&t.touch&&f?.chapter==="solitary")return e.guide?[Oi,Ji,o,a]:i.flying?[Oi,Mn,o,a]:[je,Mn,ti,a];if(e.guide)return f?.attack?[Ji,o,a]:[Ji,a];if(f&&!e.air.skipping){const g=["hunt","F",f.inFlight?"Match flight":"Fly with her","B"],m=["call","H","Take the lead","←"];if(e.feeding)return[a];if(e.canGive)return[["use","E","Offer catch","RT"],["hunt","F","Eat","B"],je,a];if(e.carry)return f.found&&!e.home?[Bi,...i.flying?[Oi]:[["use","E","Eat","RT"],je],a]:i.flying?[Mn,Oi,a]:[["use","E","Eat","RT"],je,Mn,a];if(f.chapter==="reply")return e.home?[o,["listen","L","Hunt a gift","X"],je,a]:[["home","N","Follow her","RB"],ti,o,a];if(f.chapter==="duet")return e.home?[g,ti,o,a]:[Bi,ti,o,a];if(f.inFlight)return f.settled&&e.home?[d,g,ti,l]:f.chapter==="paired"?e.home?[o,a,l]:[Bi,f.assisted?Ji:g,Oi,a]:i.flying?f.trade?[m,f.assisted?Ji:g,Oi,a]:[f.assisted?Ji:g,Oi,o,a]:[g,je,ti,Bi];if(f.firstNight)return i.perch?[d,je,ti,o]:[Mn,i.flying?Oi:je,ti,a];if(f.chapter==="calling")return[o,ti,i.flying?Mn:je,a];if(!i.flying)return[ti,je,o,lc]}if(e.air.skipping)return[d,a];if(e.canEncourage||e.teaching)return[["call","H","Call them over","←"],...h?[d]:[Cd],ti,je];const p=e.brood.sites.some((g,m)=>g&&!e.brood.fed[m]),v=["listen","L","Find young","X"];if(e.carry&&e.canPractice)return[["use","E","Release prey","RT"],["hunt","F","Feed now","B"],a];if(e.practice&&!i.flying)return[a,l];if(e.carry&&p&&e.brood.waitingAt(e.site)<0)return[v,i.flying?Oi:je,Bi,a];if(i.flying)return e.carry?[Bi,Oi,Mn,a]:t.touch?[Oi,hc,ti,Mn,a]:[["flap","Space","Flap","A"],["tuck","Shift","Tuck","LT"],["flare","X","Flare","Left stick"],hc,Mn];if(e.carry){const g=e.brood.waitingAt(e.site)>=0;return[["use","E",e.home&&e.brood.attended?"Give to mate":g?"Feed young":e.home&&!e.brood.mature?"Cache":"Eat","RT"],...e.home?[]:[Bi],je,a]}return h&&!t.lesson.active?[d,je,ti,l]:t.camera.watchingNest?[["watch","Z","Look out","LT"],ti,l,je]:e.home?t.touch?[je,ti,["call","H","Call","←"],a]:[je,ti,n==="follow"?Cd:a,lc]:[je,ti,Bi,a]}night(){const t=this.sim,e=t.world,i=e.brood.young,n=ys(e.air.hour)&&!e.brood.mature,a=!e.bird.flying&&!t.lesson.active&&!e.listening&&!e.air.skipping&&!e.encounters.alert&&(t.prefs.hints||t.touch);if(e.vigil||e.homecoming){this.brood.hidden=!0;return}const r=e.courtship;if(r){const x=this.sharedFlight&&e.air.time-r.joined>1.67;if(this.brood.hidden=x||t.lesson.active||e.listening,this.brood.hidden)return;const y=o2(e),S="<p>"+(t.prefs.hints?Ku(e):"")+'</p><ul><li style="--fed:'+r.full.toFixed(2)+'">'+r.condition+(y?"<em>"+y+"</em>":"")+"</li></ul>"+(a&&!t.gamepad?'<button type="button" data-family="notes">'+(t.touch?"":"<kbd>J</kbd>")+"Field notes</button>":"");S!==this.tonight&&(this.tonight=S,this.brood.innerHTML=S);return}if(this.brood.hidden=!n&&!a&&!e.journey?.low,this.brood.hidden)return;const o=e.brood.tonight,l=(io-e.air.hour+24)%24,c=e.brood.loneDependent,h=e.brood.attended,d=h?e.brood.satisfied?"Family fed":"Bring food to your mate":e.brood.satisfied?c<0?"Both young fed":"Fed for tonight":c<0?"Feed the young":"Feed the "+$e[c]+" owlet",u=l<1?"first light soon":Math.ceil(l)+" h to first light",f=h?'<li style="--fed:'+o[0]+'">'+["Two eggs","One egg · one owlet","Two owlets"][e.brood.hatched]+"<span>Mate "+jr(o[0])+"</span></li>":i.map((x,y)=>il(x.age)==="Independent"?"":`<li style="--fed:${o[y].toFixed(2)}">${y?"Younger":"Elder"}${e.brood.sites[y]&&!e.bird.flying&&!e.listening&&!e.encounters.alert?"<em>"+ce[e.brood.sites[y]].name+"</em>":""}<span>${jr(o[y])}</span></li>`).join(""),p=a&&e.home&&!t.camera.watchingNest&&e.brood.atNest,v=t.gamepad?p?"LT":"":p?"Z":"J",g=a&&(!t.gamepad||p)?`<button type="button" data-family="${p?"watch":"notes"}">${t.touch?"":"<kbd>"+v+"</kbd>"}${p?h?"Watch the nest":c<0?"Watch them grow":"Nest watch":"Field notes"}</button>`:"",m=(e.journey?.low?"<p>Hungry · Eat away from the nest</p>":"")+(n?`<p>${d} · ${u}</p><ul>${f}</ul>`:"")+g;m!==this.tonight&&(this.tonight=m,this.brood.innerHTML=m)}update(t=0){const e=this.sim,i=e.camera,n=e.world,a=n.bird,r=n.air,o=performance.now(),l=this.hidden&&!e.lesson.active||e.paused||!!n.homecoming?.quiet;if(this.root.hidden=l,l)return;this.acts.update(e,t);const c=n.vigil&&!a.flying&&!n.listening?n.vigil:null,h=[!!c,n.homecoming?.phase,this.flyingLesson,n.courtship?.chapter,n.courtship?.firstNight,n.courtship?.assisted,n.courtship?.trade,n.courtship?.settled,n.canGive,n.feeding,!!n.courtship?.attack,n.brood.attended,n.canEncourage||n.teaching,a.mode,n.home,n.listening,!!n.selected,n.signal?.child,n.canPractice,!!n.practice,n.brood.waitingAt(n.site)>=0,n.brood.sites.some((y,M)=>y&&!n.brood.fed[M]),n.encounters.alert?.kind,n.encounters.pursuing,n.encounters.hawk&&Wi(n.encounters.hawk)<3.5,n.vision,Br(n),i.watchingNest,e.lesson.active,n.guide?.to.kind,n.carry,i.mode,e.touch,e.gamepad,e.prefs.guided].join("/");if(this.last!==h){this.last=h,this.changedAt=o;const y=this.list();this.strip.innerHTML=y.map(([M,S,T,_])=>{const w=e.gamepad?_:S;return`<button type="button" data-action="${M}">${e.touch||!w?"":"<kbd>"+w+"</kbd>"}<span>${T}</span></button>`}).join("")}const d=o<this.peek,u=c?e.touch||e.prefs.hints&&c.elapsed>(c.sawCaption?1.6:3.6)&&(c.last===null||c.elapsed-c.last>5.35):e.touch||e.prefs.hints&&(n.listening||!!n.homecoming||!!n.courtship&&(n.courtship.trade||!a.flying||n.courtship.chapter==="paired"&&!this.sharedFlight)||!!n.encounters.alert||!!Br(n)&&!a.flying||i.watchingNest||this.season.showing||d||o-this.changedAt<(a.flying?4600:9300)||!!n.carry);this.root.classList.toggle("vigil",!!c),this.root.classList.toggle("touch",e.touch),this.root.classList.toggle("peek",d||e.touch);const f=this.sharedFlight;this.root.classList.toggle("show-controls",!!u&&(!f||e.touch||d)),this.root.classList.toggle("in-flight",a.flying),this.strip.inert=!u||!!(f&&!e.touch&&!d),this.season.marker(),this.result.classList.toggle("on",n.messageTime>0&&!e.lesson.card&&!this.season.showing&&!n.encounters.alert),this.previous!==n.message&&(this.previous=n.message,this.result.textContent=n.message);const p=!n.listening&&a.flying&&!n.guide,v=n.listening?n.selected:p?n.mark:null;if(this.marker.hidden=this.path.hidden=!0,v&&(e.prefs.markers||e.lesson.active)){const y=p?n.spot(v):v.sound,M=y.x,S=y.z,T=p?n.touchdown():null,_=Lc(v.species).side,w=!!T&&Et(T,y)<_*1.5;if(T){const N=this.point.set(T.x,T.y+.05,T.z).project(i.lens);N.z<1&&N.z>0&&Math.abs(N.x)<.98&&Math.abs(N.y)<.98&&(this.path.hidden=!1,this.path.style.left=((N.x+1)*50).toFixed(2)+"%",this.path.style.top=((1-N.y)*50).toFixed(2)+"%",this.path.classList.toggle("on",w))}const A=this.point.set(M,v.y+.167,S).distanceTo(i.lens.position),E=_*innerHeight/(2*A*Math.tan(i.lens.fov*Math.PI/360)),D=this.point.project(i.lens);D.z<1&&D.z>0&&Math.abs(D.x)<.97&&Math.abs(D.y)<.95&&(this.marker.hidden=!1,this.marker.classList.toggle("aim",p),this.marker.classList.toggle("on",w),this.marker.style.setProperty("--reach",Math.min(90,Math.max(11,E)).toFixed(1)+"px"),this.marker.style.left=((D.x+1)*50).toFixed(2)+"%",this.marker.style.top=((1-D.y)*50).toFixed(2)+"%",this.id!==v.heardAt&&(this.id=v.heardAt,this.marker.getAnimations({subtree:!0}).forEach(N=>{N.cancel(),N.play()})))}if(o<this.next)return;this.next=o+86,this.night(),this.season.update(),this.senses.hidden=!!c||!e.prefs.readout||!!n.encounters.alert;const g=cl[r.weather],m=[["Airspeed",a.speed.toFixed(1)+" m/s"],["Above ground",Math.max(0,a.agl-.237).toFixed(1)+" m"],["Bearing",String(au(a.flying?a.heading:n.intent)).padStart(3,"0")+"°"],["Wind",Xa(r.windFrom)+"  "+r.windSpeed.toFixed(1)+" m/s"],["Reserves",Math.round(100*a.stamina)+"%"]];e.prefs.readout&&(this.senses.innerHTML=`<div>${lo(a.x,a.z)} <span>${Sa(r.hour)} &nbsp; ${g}</span></div>
   <dl>${m.map(([y,M])=>`<div><dt>${y}</dt><dd>${M}</dd></div>`).join("")}</dl>`);let x="";if(n.listening&&n.signal&&(e.prefs.hints||e.touch||e.prefs.markers))x=n.signal.child===-1?"":n.signal.label+"   /   "+Math.round(Et(a,n.signal.point))+" m";else if(n.listening&&(e.prefs.hints||e.touch))x=v&&e.prefs.markers?"Rustle   /   "+Math.round(Et(a,v.sound))+" m":"Listening";else if(p&&n.mark&&e.prefs.hints&&e.prefs.markers)x="Rustle   /   "+Math.round(Et(a,n.mark))+" m";else if(n.guide&&e.prefs.hints){const y=n.guide.to;x=(y.kind==="hunt"?"Stoop":y.kind==="perch"?y.point.name:"Turning")+"   /   "+Math.round(Et(a,y.point))+" m"}else r.skipping?x=r.phase+"   /   "+Sa(r.hour):a.stall>.63&&e.prefs.hints&&(x="Losing lift");this.label.textContent=x,this.label.hidden=!x}}const Or=wa*2+24,La=s=>s/Or+.5;let dc;function g2(){const s=document.createElement("canvas"),t=s.width=s.height=568,e=s.getContext("2d"),i=e.createImageData(t,t),n=new Float32Array(t*t);for(let a=0;a<t*t;a++){const r=(a%t/t-.5)*Or,o=(Math.floor(a/t)/t-.5)*Or,l=n[a]=Ui(r,o),c=a%t?n[a-1]:l,h=a>=t?n[a-t]:l,d=Math.floor(l*.71)!==Math.floor(c*.71)||Math.floor(l*.71)!==Math.floor(h*.71),u=$((l-c+l-h)*1.28,-.52,.52),f=$(1.3-Math.hypot(r,o)/330,.53,1),p=Zn(r,o),v=Ne(r*.8,o*.8)*6+Ne(r*.08,o*.08)*4,g=(1+u-(d?.125:0))*f,m=l<0?[70,100,106]:[174-66*p+l*1.56,162-42*p+l*1.37,125-32*p+l*1.14];for(let x=0;x<3;x++)i.data[a*4+x]=m[x]*g+v;i.data[a*4+3]=255}e.putImageData(i,0,0),e.fillStyle="rgba(20,45,30,.33)";for(const a of ia)e.beginPath(),e.arc(t*La(a.x),t*La(a.z),a.height*.185,0,Math.PI*2),e.fill();e.strokeStyle="rgba(32,40,32,.25)",e.lineWidth=.7;for(let a=-200;a<=200;a+=50){const r=La(a)*t;e.beginPath(),e.moveTo(r,0),e.lineTo(r,t),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}return e.strokeStyle="rgba(255,239,197,.73)",e.setLineDash([5,5]),e.beginPath(),e.arc(t/2,t/2,t*wa/Or,0,Math.PI*2),e.stroke(),s}function Ld(s){return`left:${100*La(s.x)}%;top:${100*La(s.z)}%`}function v2(s,t){const e=document.createElement("div");e.className="territory";const i=s.bird,n=ce.map((f,p)=>s.brood.sites.flatMap((v,g)=>p===v&&p!==0&&s.brood.young[g].age<ue?[g?"Younger":"Elder"]:[]).join("")),a=s.encounters.alert,r=ce.map((f,p)=>`<button type="button" title="${f.name}" aria-label="${f.name}${n[p]?" · "+n[p]+" owlet":""}" data-place="${p}" class="landmark ${f===At?"nest":""}" style="${Ld(f)}"><i></i>${n[p]?"<span>"+n[p]+"</span>":""}</button>`).join("");e.innerHTML=`<div class="plate">
 <canvas width="568" height="568" aria-label="Topographic map of the river and woodland"></canvas>
 <div class="north">N</div>
 <div class="scale">50 m</div>
 ${r}
 <i class="bird-map" style="${Ld(i)};--face:${i.flying?i.heading:s.intent}rad"></i>
 </div>
 ${a?'<p class="map-alert">'+fo[a.kind]+"</p>":""}
 <div class="coordinates">
 <div><label for="place">Approach</label>
 <select id="place">${ce.map((f,p)=>`<option value="${p}">${f.name}${n[p]?" · "+n[p]:""}</option>`).join("")}</select>
 <small></small></div>
 <button type="button" class="primary" id="depart">Fly here</button></div>`,dc||(dc=g2()),e.querySelector("canvas").getContext("2d").drawImage(dc,0,0);const o=e.querySelector("select"),l=e.querySelector("#depart"),c=f=>{const p=ce[f];o.value=String(f),e.querySelectorAll("[data-place]").forEach((v,g)=>v.setAttribute("aria-pressed",String(f===g))),e.querySelector("small").textContent=p===i.perch?"Current perch":Math.round(Et(i,p))+" m "+Xa(Dt(i,p))+" · "+(p===At?"Nest":p.kind==="post"?"Fence post":"Standing snag"),l.disabled=p===i.perch,l.textContent=p===s.approaching?"Cancel approach":"Fly here"};o.addEventListener("change",()=>c(Number(o.value))),l.addEventListener("click",()=>t(Number(o.value))),e.querySelectorAll("[data-place]").forEach((f,p)=>f.addEventListener("click",()=>c(p)));const h=ce.indexOf(s.approaching??At),d=s.home?s.perchAhead(ce):At,u=s.signal?.perch;return c(s.approaching&&h>=0?h:a&&!s.home?0:ce.indexOf(u??d)),e}const x2=ae(du),wi=(s,t,e)=>x2.clone().add(P(s,t,e));class y2{constructor(t,e,i=!1){this.name=t;const n=this.world,a=n.brood;a.clutch.pending=null,a.clutch.hatched=t==="opening"?0:t==="hatch"?1:2;const r=t==="loss"?e??[18,16]:t==="siblings"?[2,0]:[0,0];if(a.young.forEach((o,l)=>o.age=r[l]),n.air.hour=t==="loss"?19.74:t==="opening"?19.38:5.94,n.air.update(0,n.bird),n.bird.heading=-1.53,n.bird.restTime=1,t==="opening"&&i){this.eggs=n,this.time=-Hs;const o=this.world=fn.solo();o.perchAt(At),o.courtship.chapter="paired",o.bird.spread=0,o.bird.restTime=1.1,o.bird.heading=-1.24,o.air.hour=5.95,o.air.update(0,o.bird)}if(t==="loss"){const o=Tn(12.645);n.ripple={x:o.x,z:o.z,at:12.645};for(const l of n.young){const c=Tc(a.young[l.i],l.i);l.visible=!0,l.x=c.x,l.y=c.y,l.z=c.z+.051,l.heading=l.i?2.69:3.23}}}name;time=0;world=fn.fromEggs();sound=0;eggs=null;get settling(){return this.eggs!==null}get length(){return hv[this.name]}get end(){return this.time>=this.length}get shade(){return 1-b(0,.72,this.time)*b(0,.78,this.length-this.time)}get title(){return this.name==="opening"?b(.37,1.31,this.time)*b(4.16,3.34,this.time):0}advance(t,e){if(this.time+=t,this.eggs){if(this.time<0){const r=this.world,o=this.time+Hs;r.air.hour=5.95+.113*b(0,Hs,o),r.air.update(t,r.bird),r.bird.restTime+=t;for(const[l,c,h]of[[1.19,"twig",.32],[2.07,"rustle",.35],[3.57,"rustle",.17],[4.23,"rustle",.19],[5.21,"rustle",.16],[7.46,"twig",.24]])o>=l&&o-t<l&&e.emit({...r.bird,kind:c,volume:h,species:"vole"},r);return}this.world=this.eggs,this.eggs=null,t=this.time}const i=this.world,n=this.time,a=dv[this.name];for(;this.sound<a.length&&a[this.sound][0]<=n;){const[r,o,l]=a[this.sound++],c=i.utterance(o,r,this.name==="loss"?"loss":this.name==="opening"?"opening":"nest"),h=o==="call"?i.bird:o==="answer"||o==="pip"||o==="hatchling"||o==="feeding"?ni:{x:1,y:i.bird.y,z:-2};e.emit({...h,kind:o,volume:l,utterance:c,species:"vole"},i)}if(i.air.update(t,i.bird),i.air.hour=this.name==="loss"?19.74+.16*b(5,18,n):this.name==="opening"?19.38:5.94,i.bird.restTime+=t,this.name==="loss")for(const r of i.young)r.crouch=.24}attention(){if(this.settling)return Xx(this.world,this.time+Hs);const t=this.time;if(this.name==="loss"){const e=b(4.8,6.2,t);return{bearing:-1.92+e*2.43+.22*b(17,17.3,t)-1.96*b(20.52,21.21,t),stance:-1.29+e*1.66,pitch:.1-.16*b(6.7,9.11,t)-.37*b(20.55,21.17,t),call:this.world.voices.pulse("call",t),display:this.world.voices.display("call",t),listening:!0}}return{bearing:-1.64-.78*b(1.06,1.43,t)-.46*b(13.2,13.7,t)-.83*b(14.56,14.87,t),stance:-1.74,display:this.world.voices.display("call",t),pitch:-.22+.19*b(.5,1.53,t)-.33*b(14.58,15,t),call:this.world.voices.pulse("call",t),listening:t>14.57}}frame(t,e,i){const n=t.lens,a=this.time,r=n.aspect,o=b(1.13,.49,r);function l(c,h,d,u=c.distanceTo(h),f=4.3){const p=Math.tan(d*Math.PI/360);n.position.copy(c),n.up.set(0,1,0),n.lookAt(h),n.near=u<.55?.006:.03,n.fov=Math.min(95,360/Math.PI*Math.atan(p*Math.max(1,1.21/r))),t.aperture=f,t.focus=u,n.updateProjectionMatrix(),n.updateMatrixWorld()}if(this.settling){const c=a+Hs,h=b(-.83,5.18,c),d=b(1.04,4.08,c)*b(9.44,5.13,c),u=wi(.456-.13*h,.236+d*.073+.034*b(5.42,6.27,c),-.184),f=u.clone().add(P(-.52+.86*h,.16+.06*h,2.52-.73*h-.55*d));l(f,u,25.5-3.4*d,f.distanceTo(u),2.63+d*1.65)}else if(this.name==="opening")if(a<4.25){const c=b(-1.4,6.1,a),h=wi(-1.26+1.57*c,.73-.26*c,4.53-2.38*c);l(h,wi(.387,.267,.025),21.8,void 0,2.61)}else if(a<8.33){const c=(a-4.25)/4.08,h=wi(.65-.27*c,.425+.095*c,1.34-.16*c),d=wi(.012,.224-.027*c,.06);l(h,d,21.8,it(h.distanceTo(i.eye),h.distanceTo(d),.34),4.4)}else if(a<13.04){const c=(a-8.33)/4.71;l(wi(.182-.121*c,.183+.061*c,.391-.095*c),wi(.005,.043,.024),18.3,void 0,7.3)}else{const c=(a-13.04)/4.56,h=P(.34+.42*c,e.group.position.y+.174,1.41-.24*c);l(h,e.group.position.clone().add(P(0,.138,.016)),15.4,h.distanceTo(e.eye),6.7)}else if(this.name==="hatch"||this.name==="siblings"){const c=this.name==="siblings",h=Kc(a,c),d=c?$c:rv;if(a<d){const u=b(0,d,a),f=b(5.24,9.18,h),p=b(7.74,9.34,h),v=c?-1:1,g=wi(v*((c?.032:.031)+.008*f),.029-.01*p,(c?.025:.051)+.028*p),m=v*(.114-.63*u)+(c?-.12:0),x=(c?.194:.239)+.019*u,y=g.clone().add(P(Math.sin(m)*x,(c?.103:.116)+.034*f-(c?.071:.106)*p,Math.cos(m)*x));l(y,g,c?20.6:it(13.23,15.44,f),y.distanceTo(g)-.016+.008*f-.005*p,39)}else{const u=(a-d)/(this.length-d);if(c){const f=b(.02,1,u),p=wi(.254+.13*u,.211+.154*f,.509+.59*u),v=wi(.003,.041+.082*f,.051);l(p,v,17.9+u*4.48,void 0,6.8)}else{const f=wi(-.302+.124*u,.141+.14*u,.384+.259*u),p=wi(.024,.044+.036*u,.073);l(f,p,20.13+u*3.31,void 0,7.3)}}}else if(a<3.61)l(wi(1.74-.16*a,.68,2.02),wi(.326,.273,-.048),22.8,void 0,2.7);else if(a<6.67){const c=b(4.71,6.22,a),h=ae(Tn(a)),d=wi(1.53+.75*c,.59+.48*c,1.18-.91*c).lerp(h.clone().add(P(3.11,1.6,2.65)),c*.85);l(d,h.clone().add(P(.067,.04,-.074)),20.1+14*c,d.distanceTo(h),3.65)}else if(a<9.3){const c=ae(Tn(a)),h=(a-6.67)/2.63;l(c.clone().add(P(3.86-.19*h,-.88-.53*h,1.39-3.2*h)),c.clone().add(P(.061,0,-.097)),18.3,void 0,3.91)}else if(a<11.04){const c=ae(Tn(a)),h=$((a-9.3)/1.74),d=ae(Ta).add(P(-1.22-.15*h,.92,1.26)),u=ae(Ta).add(P(4.38,4.87,-1.29));l(d,u,40+o*5,it(d.distanceTo(ae(Ta).add(P(0,1.6,0))),d.distanceTo(c),b(10.09,10.66,a)),2.2)}else if(a<12.58){const c=ae(Tn(a)),h=$((a-11.04)/1.54),d=P(16.9,5.61,-51.87),u=c.clone().add(P(.029,.08+.071*h,-.02));l(d,u,12.8,void 0,3.34)}else if(a<16.48){const c=$((a-12.58)/3.9),h=uu(a),d=h.clone().add(P(-.233+.18*c,.29-.074*c,.85-.16*c));d.y-=h.y*.51,l(d,h.clone().add(P(.008,-.012,0)),18.2,void 0,9.4)}else{const c=(a-16.48)/4.97,h=P(1.04-.79*c,e.group.position.y+.211,-1.47+.36*c);l(h,e.group.position.clone().add(P(-.014,.158,0)),14.9,h.distanceTo(e.eye),4.72)}}}class b2{name="river";world=fn.solo();time=0;step=0;landed=1/0;constructor(t){const e=this.world;e.perchAt(At),e.air.hour=5.854,e.air.day=2,e.air.update(0,e.bird),e.caught=1;const i=e.journey;i.meals=1,i.chapter="reply",i.full=.83,e.sound=n=>{n.kind!=="progress"&&t(n,e)}}get length(){return Math.min(68,this.landed+3.7)}get end(){return this.time>=this.length}get shade(){return 1-b(0,.82,this.time)*b(0,1.25,this.length-this.time)}advance(t){const e=this.world,i=e.journey;this.time+=t,this.step===0&&this.time>=1.01?(e.callOut(),this.step++):this.step===1&&i.ready&&this.time>=6.8?(e.hunt(),this.step++):this.step===2&&i.trade&&this.time>=17.12?(e.callOut(),this.step++):this.step===3&&i.chapter==="paired"&&this.time>=37.16?(e.go(At),this.step++):this.step===4&&e.home&&i.settled&&(this.landed=this.time,this.step++),e.advance(t)}}const Nc={river:"Wing to wing",opening:"The nest",hatch:"First light",siblings:"Two owlets",loss:"The last call"};class _2{constructor(t,e,i){this.sound=t,this.complete=e,this.muted=i;const n=this.box;n.id="screening",n.setAttribute("aria-label","Opening film"),n.hidden=!0,n.innerHTML=`<div class="iris"></div>
      <div class="titles"><h1>Noctua</h1><button class="begin-story"><svg width="14" height="15" viewBox="0 0 15 15" aria-hidden="true"><path fill="currentColor" d="M3 1L14 7.5L3 14Z"/></svg>Begin</button></div>
      <p class="scene-caption" role="status"></p>
      <button class="skip-story"></button>`,document.querySelector("#field").append(n),this.play=n.querySelector(".begin-story"),this.skip=n.querySelector(".skip-story"),this.words=n.querySelector(".scene-caption"),this.title=n.querySelector(".titles"),this.fade=n.querySelector(".iris"),this.skip.onclick=()=>{this.sound.activate(),this.end()},this.play.onclick=()=>this.begin(),n.addEventListener("pointerdown",()=>this.sound.activate()),window.addEventListener("keydown",a=>{!this.running||a.metaKey||a.ctrlKey||a.altKey||a.key==="Tab"||a.key==="Enter"&&a.target===this.skip||(a.preventDefault(),a.stopImmediatePropagation(),!a.repeat&&(this.held&&(a.key==="Enter"||a.code==="Space")?this.begin():(a.key==="Escape"||a.code==="Space"||a.key==="Enter")&&(this.sound.activate(),this.end())))},!0)}sound;complete;muted;box=document.createElement("section");title;play;skip;words;fade;running=null;held=!1;replay=!1;paired=!1;begin(){this.held=!1,this.play.hidden=!0,this.sound.activate(),this.box.classList.remove("awaiting"),this.skip.textContent="Skip",this.box.focus({preventScroll:!0})}start(t,e,i){this.sound.cut(),this.replay=e;const n=this.paired=!!i.journey,a=i.brood,r=t==="loss"?e?a.dawns.find(o=>o.night===a.clutch?.aloneSince)?.ages:a.young.map(o=>o.age):void 0;this.running=t==="river"?new b2((o,l)=>this.sound.emit(o,l)):new y2(t,r,n),this.box.setAttribute("aria-label",Nc[t]),this.box.tabIndex=-1,this.held=t==="opening"&&!e&&!n,this.box.classList.toggle("awaiting",this.held),this.play.hidden=!this.held,this.skip.textContent=this.held?"Skip opening":"Skip",this.words.textContent="",this.title.hidden=t!=="opening"||n,this.box.hidden=!1,this.paint()}end(){if(!this.running)return;const t=this.running.name==="loss"&&this.running.time>=19.83;this.sound.cut(),this.box.hidden=!0,this.running=null,this.held=!1,this.complete(this.replay,t)}paint(){const t=this.running,e=t.time;this.fade.style.opacity=String(this.held?0:t.name==="opening"?Math.max(b(t.length-.78,t.length,e),this.paired?b(.72,0,Math.abs(e)):0):t.shade),this.title.style.opacity=String(this.held?1:b(3.85,2.18,e));const i=t.name==="loss"&&(this.muted()||!this.sound.active)&&e>10.92&&e<12.72?"[A gunshot]":this.paired&&t.name==="opening"&&e>.27&&e<3.84?"Several weeks later":t.name==="loss"&&e>17.66?"Your mate was killed by a hunter.":t.name==="siblings"&&e<2.7?"The next morning":"";this.words.textContent!==i&&(this.words.textContent=i)}}const Qu={guide:"Field guide",map:"Territory",notes:"Field notes",settings:"Settings"},M2=Object.entries(Qu).map(([s,t])=>`<button type="button" data-panel="${s}">${t}</button>`).join(""),S2=[["Space","Launch or beat your wings. Release to glide."],["A / D","Bank left or right. On a perch, turn to choose a launch direction."],["W / S","Pitch up or down. Climbing costs airspeed."],["Shift","Fold the wings into a dive."],["X","Flare to trade speed for lift before landing."],["E","Extend talons in flight. While settled, eat, feed an owlet or release a small catch for a hunting lesson."],["L · Q","Listen for prey, alarm calls and begging. Cycle through sounds with Q."],["F","Fly with a companion, follow a begging call, feed a fledgling directly or stoop toward a rustle. With hunting guidance off, fly the stoop yourself."],["R · N","Approach a perch ahead, including unmarked dead branches, or return to the nest."],["B","Break off an approach. Steering also takes over."],["C · V","Change view or adapt your vision to darkness."],["H · Z","Call and listen for an answer, or turn to watch the young at the nest."],["T · G","T waits on a perch. After your first meal, or after feeding both owlets, T rests until dawn. G changes the weather."],["Shift T","Rest until dusk. Press T again to stop waiting."],["M · J","Open the map or field notes."],["I · U","Toggle flight readings or hide all overlays."],["O · Esc","Mute or open this guide."],["Enter · K","Continue or end the hunting lesson."]],Dd=[["Left stick","Bank and pitch. Press it in to flare before landing, or to wait while perched."],["Right stick","Look around. Press it in to begin or end the hunting lesson."],["A · B","Launch or flap with A. Follow a sound or feed a fledgling directly with B."],["X · Y","Listen or change your view."],["LT · RT","Tuck your wings or extend your talons. At home LT watches the nest. On a perch RT feeds the young or releases prey."],["LB · RB","Approach a perch or return home."],["D-pad","Up cycles sounds, down adapts vision, left calls, right breaks off an approach."],["View · Menu","Open the map, or pause and open this guide."],["In this guide","Move with the D-pad or left stick. A selects, B goes back, LB and RB change page."]],Id=[["Drag","Look around while perched. Pinch or scroll to zoom."],["Fly","Hold Fly or Flap to climb and release to glide."],["Steer","Drag on the left to steer in flight. Drag on the right to look."],["Listen","Tap Listen and cycle through calls and rustles. Tap the scene to follow a call or stoop."],["Dive","Drag all the way down on the left to tuck."],["Catch","Hold Talons as you reach the ring to catch prey. Steer upward with Talons held to flare."],["Nest","Return to feed the young. Tap Watch them grow for a closer look, or Field notes to compare mornings."]];function ya(s,t,e){return`<details ${e?"open":""}><summary>${s}</summary><dl class="keys">${t.map(([i,n])=>`<div><dt>${i}</dt><dd>${n}</dd></div>`).join("")}</dl></details>`}function w2(s){const t=s.records.firstFlight,e=s.records.preview&&!t?'<button class="text-btn" data-manage="scenes">Back to playable scenes</button>':s.records.testBuild?`<a class="text-btn" href="${t?"./":"./flight/"}">${t?"Resume test season":"Replay first flight"}</a> · <a class="text-btn" href="./scenes/">Try playable scenes</a>`:"",i=s.records.testBuild&&document.getElementById("changes"),n=i?`<details><summary>What’s new</summary><ul class="changes" role="list">${i.innerHTML}</ul></details>`:"";return`${e}${n}<p class="lead">Hunt at dusk, find a mate and raise two owlets until they can hunt on their own.</p>
 <button type="button" class="text-btn" data-invoke="lesson">${s.lesson.active?"End the hunting lesson":"Practice a hunt"}</button>
 <p>Bank gently with ${s.touch?"a sideways drag on the left":s.gamepad?"the left stick":"A or D"}. Hold ${s.touch?"Flap":s.gamepad?"A":"Space"} to beat your wings and release to glide. ${s.touch?"Tap Perch":s.gamepad?"Press LB":"Press R"} to find a branch for your first hunt.</p>
 <p>Wingbeats flush prey from ten metres away, so finish every approach in a glide. Once you launch toward a rustle, a ring as wide as your reach marks the animal and a small dot shows where your glide will touch down. Steer the dot onto the ring and hold your talons out as you arrive. Time slows while your feet are out near prey.</p>
 <p>Wind carries you sideways, and a steep bank costs lift. A silent drop from a branch reaches about three times its height. Farther than that, flap first and glide the last stretch.</p>
 ${s.touch?ya("Touch",Id,!0):""}
 ${s.gamepad?ya("Gamepad",Dd,!0):""}
 ${ya("Keyboard",S2,!s.touch&&!s.gamepad)}
 <details><summary>Mouse</summary>
 <p>Drag to orbit the perched owl. Use the owl’s view or wide view to aim a launch. In flight, drag to steer or hold Alt and drag to look. Scroll to zoom. Right-click to listen. Click while listening to stoop toward the sound.</p>
 </details>
 ${s.touch?"":ya("Touch",Id,!1)}
 ${s.gamepad?"":ya("Gamepad",Dd,!1)}
 <details><summary>Finding a mate</summary>
 <p>Start with a hunt. Eat on the ground or on a perch. Spend your first night exploring, or find a branch and rest until dawn. Long flights and long rests cost energy. You can turn away from mobbing crows or call to scatter them.</p>
 <p>At first light, listen for a low hoot. Call into the valley. Listen for the higher voice. Follow it to the fork of the nest tree and call there again. Wait for her answer.</p>
 <p>Choose Fly with her (F, gamepad B) to match her course, or launch and steer by hand. Stay close and match her pace. When she calls again, answer in flight and take the lead. A steady course lets her come alongside. Choose Match flight to rejoin after a separation. Once you’re a pair, return to the nest tree and rest together.</p></details>
 <details><summary>Raising the young</summary>
 <p>Your mate warms the clutch. Bring her a catch each night and rest until dawn. The eggs hatch on successive mornings. Watch her divide your catch between the chicks. Later, you’ll feed the young directly.</p>
 <p>Fill both circles before first light. Each catch goes to the hungrier owlet first. A small catch may only fill part of a circle. Surplus food stays in the nest. Young owls need more food as their wings develop.</p>
 <p>When the young step out onto the branches, call from the nest tree. Give the younger one time. Once they reach the upper fork, call them down to your branch.</p>
 <p>Watch the nest to see the next milestone. Once both young have eaten their share, rest until dawn from any perch. Compare mornings in Field notes. A lean night slows growth, and steady feeding restores condition.</p>
 <p>The owlets climb out onto branches, exercise their wings and try short flights. After they leave the tree, carry a catch and listen. Follow a begging call to the right perch. Release a vole or mouse there for an older fledgling to chase. Wait a few seconds to feed it directly. Practice helps it hunt independently. Later, stay quietly on its branch to watch it hunt wild prey.</p>
 <p>The valley clock takes four and a half minutes per hour. With faster growth, a full night of care stands in for about six days of development. Switch it off in Settings for one day at a time.</p></details>
 <details><summary>Calls and nest alarms</summary>
 <p>A harsh call, claws on bark, caws or an unfamiliar hoot can interrupt a rest. Fly home and stand guard. Calling from the tree can drive off an intruder sooner. A rival owl can hear you from farther away. If an owlet falls, stay close while it climbs back up.</p>
 <p>At first light, watch for a red-tailed hawk. Intercept it with F and press E on the close pass, or call from the nest during its dive. Follow its turn and be ready for a second pass. Steering takes over from the assisted approach. N returns to the nest.</p>
 <p>Ignoring an alarm can cost cached food or leave an owlet shaken and slow to feed. Wildlife encounters can be turned off in Settings. Listening quiets the surroundings and brings sounds ahead into focus. Adapted vision brightens the shadows and reveals eyeshine.</p></details>`}function T2(s){if(il(s.age)==="Independent")return"Dispersed";const t=Math.floor(s.behind);return[Cv(s),s.strength>.75?"":Pv(s),t?t+(t===1?" day":" days")+" behind":"On schedule"].filter(Boolean).join(" · ")}function E2(s){if(s.brood.attended)return s.brood.satisfied?"Family fed":"Your mate is waiting";const t=s.brood.tonight,e=s.brood.loneDependent;return e>=0?(e?"Younger ":"Elder ")+jr(t[e]):t.every(i=>i>=1)?"Both fed":t.map((i,n)=>(n?"Younger ":"Elder ")+jr(i)).join(" · ")}function A2(s,t){const e=s.world.brood,i=e.dawns,n={hatched:e.attended?e.hatched:void 0,ages:e.young.map(d=>d.age),strength:e.young.map(d=>d.strength)},a=[{hatched:e.clutch?0:void 0,ages:e.clutch?[0,0]:nl,strength:[1,1]},...i,n],r=[e.clutch?"The clutch":"First evening",...i.map(d=>"Dawn "+d.night),"Today"],o=i.at(-1),l=o&&n.hatched===o.hatched&&n.ages.every((d,u)=>Math.abs(d-o.ages[u])<.035)?i.length:a.length-1,c=i.length?[e.mature?0:Math.max(0,l-1),l]:[l],h=document.createElement("div");h.className="album";for(const[d,u]of c.entries()){const f=document.createElement("figure");f.className="plate-study",f.innerHTML=`<canvas></canvas>
      <figcaption>${i.length?`<select aria-label="${d?"Right":"Left"} portrait">${r.map((x,y)=>`<option value="${y}">${x}</option>`).join("")}</select>`:"<b>Today</b>"}
      <span></span></figcaption>`;const p=f.querySelector("span"),v=f.querySelector("select"),g=f.querySelector("canvas"),m=x=>{const y=a[x],M=y.ages.map((S,T)=>(T?"Younger":"Elder")+" · "+(T>=(y.hatched??2)?"Egg":Math.floor(S)+" d"));p.textContent=M.join("   /   "),g.setAttribute("aria-label",r[x]+". "+M.join(". ")),s.portrait(g,y)};v&&(v.value=String(u),v.addEventListener("change",()=>m(Number(v.value)))),m(u),h.append(f)}t.append(h)}function R2(s,t){const e=s.bird,i=s.brood,n=s.courtship;if(n)return`<p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  <h3>${Ku(s)}</h3><p>${r2(s)}</p>
  <dl class="entries"><div><dt>Condition</dt><dd>${n.condition}</dd></div>
  <div><dt>Prey caught</dt><dd>${s.caught}</dd></div>
  <div><dt>Meals</dt><dd>${n.meals}</dd></div>
  <div><dt>Distance flown</dt><dd>${Math.round(e.travel)} m</dd></div>
  ${n.gifts?"<div><dt>Gifts accepted</dt><dd>"+n.gifts+"</dd></div>":""}
  ${n.found?"<div><dt>Companion</dt><dd>"+(n.chapter==="paired"?"Your mate":"A female owl")+"</dd></div>":""}</dl>
  ${n.chapter==="paired"?'<h3>Replay</h3><div class="file-actions"><button type="button" data-film="river">'+Nc.river+"</button></div>":""}
  <h3>Recent observations</h3><ol class="history"></ol>`;const a=i.dawns.at(-1),r=a?Ju(a,i.dawns.at(-2)):null,o=i.young.map(u=>u.age),l=i.loneDependent,c=i.attended?"Hunt for your mate each night. She keeps the eggs warm and feeds each new chick.":i.mature?"Both owls now hunt on their own. The valley is still yours to fly.":(l<0?"Feed both owlets each night until they can hunt on their own. ":"Keep feeding the "+$e[l]+" owlet each night. ")+Zr(Math.max(...o.filter(u=>u<ue))).next,h=s.journey?["river"]:[];i.clutch&&(h.push("opening"),i.hatched>0&&h.push("hatch"),i.hatched>1&&h.push("siblings"),i.attended||h.push("loss"));const d=Br(s);return`<div class="family-heading"><p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  ${s.home?'<button type="button" class="text-btn" data-invoke="watch">'+(t?"Look out over the valley":"Watch the nest")+"</button>":""}</div>
  <div id="portraits"></div>
  ${ju(o,i.clutch?.hatched)}
  <p class="forecast">${r&&a&&(!i.mature||a.ages.every(u=>u>=ue))?"<b>Dawn "+a.night+" · "+r.title+"</b> "+r.line:c}</p>
 <dl class="entries brood-record">${i.young.map((u,f)=>f>=i.hatched?`<div><dt>${f?"Second":"First"} egg<small>Nest tree</small></dt><dd>${f?"Incubating":"Pipping"}<small>Under your mate</small></dd></div>`:`<div><dt>${f?"Younger":"Elder"} · ${il(u.age)}<small>${u.age>=ue?"Independent":ce[i.sites[f]].name+" · "+Math.floor(u.age)+" days"}</small></dt><dd>${i.startled[f]?"Settling after an alarm":T2(u)}<small>${Zr(u.age).name}${i.catches[f]?" · "+i.catches[f]+" practice "+(i.catches[f]===1?"catch":"catches"):""}${i.wildMeals[f]?" · "+i.wildMeals[f]+" unaided":""}</small></dd></div>`).join("")}
 ${ys(s.air.hour)&&!i.mature?`<div><dt>Tonight</dt><dd>${E2(s)}</dd></div>`:""}
 ${s.nights?`<div><dt>Nights fully fed</dt><dd>${s.nightsFed} of ${s.nights}</dd></div>`:""}
 <div><dt>Food cached</dt><dd>${i.cache} ${i.cache===1?"portion":"portions"}</dd></div>
 <div><dt>Prey delivered</dt><dd>${i.served}</dd></div></dl>
 ${!e.flying&&!s.encounters.alert?'<button type="button" class="text-btn" data-invoke="'+(d?"wait":"dusk")+'">'+(d||"Rest until dusk")+"</button>":""}
 <h3>Flight record</h3>
 <dl class="entries">
 <div><dt>Distance flown</dt><dd>${e.travel<1e3?Math.round(e.travel)+" m":(e.travel/1e3).toFixed(2)+" km"}</dd></div>
 <div><dt>Longest flight</dt><dd>${Math.round(Math.max(s.bestTime,e.airTime))} s</dd></div>
 <div><dt>Highest above ground</dt><dd>${e.high.toFixed(1)} m</dd></div>
 <div><dt>Prey caught</dt><dd>${s.caught}</dd></div></dl>
 ${h.length?'<h3>Replay</h3><div class="file-actions">'+h.map(u=>'<button type="button" data-film="'+u+'">'+Nc[u]+"</button>").join("")+"</div>":""}
 <h3>Recent observations</h3><ol class="history"></ol>`}const C2=[["guided","Guide hunting approaches"],["focus","Slow time during a strike"],["markers","Show the source of rustles and calls"],["hints","Show control hints"],["readout","Show flight readings"],["reduced","Reduce camera motion"],["invert","Invert pitch controls"]];function P2(s){const t=s.prefs,e={auto:"Automatic",high:"High detail",balanced:"Balanced",low:"Performance"},i=(a,r)=>Object.entries(a).map(([o,l])=>`<option value="${o}" ${r===o?"selected":""}>${l}</option>`).join(""),n=(a,r)=>`<label class="option">${r}<input type="checkbox" name="${a}" ${t[a]?"checked":""}></label>`;return`<h3>Sound</h3>
 <label class="option">Volume<input aria-label="Volume" type="range" min="0" max="100" value="${Math.round(t.volume*100)}" name="volume"></label>
 ${n("music","Music in courtship and at milestones")}
 ${n("muted","Mute")}
 <h3>Simulation</h3>
 <label class="option">Camera<select name="view">${i(Object.fromEntries(Ir.map(a=>[a,wu[a]])),t.view)}</select></label>
 <label class="option">Rendering<select name="quality">${i(e,t.quality)}</select></label>
 ${C2.map(([a,r])=>n(a,r)).join("")}
 <p class="help">With guidance on, the owl flies a stoop for you and finishes a strike you fly by hand. With it off, the line and the talons are yours. Perch and nest approaches remain available.</p>
 ${document.fullscreenEnabled?'<button class="text-btn" data-invoke="fullscreen">'+(document.fullscreenElement?"Leave fullscreen":"Enter fullscreen")+"</button>":""}
 <h3>Raising the young</h3>
 ${n("fast","Faster growth")}
 <p class="help">With a full ration, one night represents about six days of growth. Turn this off to raise the young one day at a time.</p>
 ${n("mornings","Show first-light notes")}
 ${n("encounters","Wildlife encounters")}
 <h3>Field record</h3>
 <p class="help">${s.records.preview?"This preview resets on reload. Export your field record to keep playing it in the full game.":s.records.unreadable?"An unreadable local record has been preserved. Load a backup or start a new brood to replace it.":s.records.local&&s.records.testBuild?"This test season saves separately from your main game.":s.records.local?"Saved in this browser. In-flight sessions resume at your last perch. Export a copy to take it elsewhere.":"Browser storage is unavailable. Export a copy before closing."}</p>
 <div class="file-actions"><button data-manage="export">Export</button><button data-manage="load">Load copy</button><button data-manage="new">New brood</button></div>
 <p id="error" role="status"></p>`}class L2{constructor(t){this.s=t;const e=this.dialog;e.innerHTML=`<div class="spread">
    <div class="mast"><span id="site"></span><button class="resume" data-invoke="resume">Resume <svg width="20" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M1 8h19m-7-6 7 6-7 6" stroke="currentColor" stroke-width="1.4"/></svg></button></div>
    <nav>${M2}</nav>
    <section class="page" tabindex="-1"></section>
    <div class="quick"><button data-invoke="call">Call</button><button data-invoke="wait">Wait</button><button data-invoke="weather">Weather</button><button data-invoke="night">Vision</button></div>
    <div class="pad-help" aria-hidden="true"><span><kbd>A</kbd>Select</span><span><kbd>B</kbd>Back</span><span><kbd>LB</kbd><kbd>RB</kbd>Page</span><span><kbd>Right stick</kbd>Scroll</span></div>
   </div>`,this.content=e.querySelector(".page");const i=()=>delete e.dataset.input;e.addEventListener("pointerdown",i),e.addEventListener("keydown",i),e.addEventListener("cancel",n=>{n.preventDefault(),this.s.action("resume")}),e.addEventListener("click",n=>{const a=n.target;if(a===e){this.s.action("resume");return}const r=a.closest("button")?.dataset;if(r)if(r.panel)this.show(r.panel);else if(r.film)t.replay(r.film);else if(r.invoke){const o=r.invoke;o==="resume"||o==="fullscreen"||t.action("resume"),t.action(o)}else r.manage==="export"?t.records.download(t.world,t.prefs):r.manage==="scenes"&&t.records.preview?location.reload():r.manage==="load"?this.file.click():r.manage==="new"?this.confirm({world:fn.solo(),prefs:t.prefs},!0):r.manage==="confirm"&&this.pending&&(t.restore(this.pending),this.pending=null,t.action("resume"))}),this.file.addEventListener("change",async()=>{const n=this.file.files?.[0];if(this.file.value="",!!n)try{if(n.size>128e3)throw Error();const a=Ic(await n.text());e.open&&this.confirm(a,!1)}catch{const a=document.getElementById("error");a&&(a.textContent="Could not open this copy. Your current record is unchanged.")}}),e.addEventListener("input",n=>{const a=n.target;if(!(a instanceof HTMLInputElement||a instanceof HTMLSelectElement))return;const r=t.prefs;if(a.name==="volume")r.volume=Number(a.value)/100;else if(a.name==="quality")r.quality=a.value;else if(a.name==="view")r.view=a.value;else if(a instanceof HTMLInputElement&&a.type==="checkbox"&&a.name in r)Object.assign(r,{[a.name]:a.checked});else return;t.changed()}),document.addEventListener("fullscreenchange",()=>{this.dialog.open&&this.current==="settings"&&this.show("settings")})}s;dialog=document.querySelector("#pause");file=document.querySelector("#load");content;pending=null;current="guide";confirm(t,e){this.pending=t;const i=t.world;this.content.innerHTML=`<h2>${e?"Begin a new brood?":"Restore field record?"}</h2>
   <p>${e?"Start alone over the west meadow on the first evening.":"Day "+i.air.day+" · "+Sa(i.air.hour)+" · "+i.brood.served+" deliveries."} This will replace your current field record.</p><div class="file-actions"><button data-panel="settings">Cancel</button><button data-manage="export">Export current</button><button data-manage="confirm">${e?"Begin":"Restore"}</button></div>`,this.content.querySelector("button")?.focus()}show(t){const e=this.s,i=e.world,n=i.air;this.current=t,this.pending=null;const a=this.dialog,r=this.content,o=!a.open;if(a.dataset.page=t,a.querySelector("#site").textContent=lo(i.bird.x,i.bird.z)+" · "+Sa(n.hour)+" · "+cl[n.weather]+" · "+Xa(n.windFrom)+" "+n.windSpeed.toFixed(1)+" m/s",a.querySelectorAll("nav button").forEach(l=>l.setAttribute("aria-current",l.dataset.panel===t?"page":"false")),a.querySelector("[data-invoke=wait]").disabled=i.bird.flying,a.querySelector("[data-invoke=night]").textContent=i.vision?"Natural vision":"Night vision",r.innerHTML=t==="notes"?R2(i,e.camera.watchingNest):t==="guide"?w2(e):t==="settings"?P2(e):"",t==="map"&&r.append(v2(i,l=>{e.action("resume"),e.world.go(ce[l])})),t==="notes"){i.courtship||A2(e,r.querySelector("#portraits"));for(const l of i.entries){const c=document.createElement("li"),h=document.createElement("small");h.textContent="Day "+l.day+" · "+Sa(l.hour)+" · "+l.place,c.append(h,document.createTextNode(l.note)),r.querySelector(".history").append(c)}}r.scrollTop=0,o&&(e.gamepad?a.dataset.input="pad":delete a.dataset.input,a.showModal(),a.querySelector(".resume").focus())}close(){this.dialog.close(),this.pending=null}items(){return Array.from(this.dialog.querySelectorAll("button, select, input, summary")).filter(t=>!t.matches(":disabled, .landmark")&&t.getClientRects().length>0)}regain(){if(!this.dialog.open)return;const t=document.activeElement;(!t||t===document.body||!this.dialog.contains(t))&&this.dialog.querySelector("nav [aria-current=page]")?.focus()}navigate(t){const e=this.dialog;if(!e.open)return;if(e.dataset.input="pad",t==="back"){this.pending?(this.show("settings"),this.regain()):this.s.action("resume");return}if(t==="previous"||t==="next"){const a=Object.keys(Qu),r=a.indexOf(this.current);this.show(a[(r+(t==="next"?1:a.length-1))%a.length]),e.querySelector("nav [aria-current=page]").focus();return}const i=this.items(),n=document.activeElement;t==="up"||t==="down"?this.step(i,t==="down"?1:-1):!n||!i.includes(n)?this.regain():t==="accept"?(n instanceof HTMLSelectElement?this.adjust(n,i,1):n instanceof HTMLInputElement&&n.type==="range"||n.click(),this.regain()):this.adjust(n,i,t==="right"?1:-1)}adjust(t,e,i){const n=()=>{t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))};if(t instanceof HTMLSelectElement){const a=t.options.length;t.selectedIndex=(t.selectedIndex+i+a)%a,n()}else if(t instanceof HTMLInputElement&&t.type==="range"){const a=Number(t.min||0),r=Number(t.max||100);t.value=String($(Number(t.value)+i*(r-a)/20,a,r)),n()}else{const a=t.parentElement?.closest("nav, .quick, .file-actions, .coordinates");if(!a)return;const r=e.filter(l=>a.contains(l)),o=r[r.indexOf(t)+i];if(!o)return;a.matches("nav")&&this.show(o.dataset.panel),o.focus()}}step(t,e){const i=this.content,n=i.getBoundingClientRect(),a=f=>i.contains(f),r=f=>{const p=f.getBoundingClientRect();return p.bottom>n.top+1&&p.top<n.bottom-1},o=f=>f.closest("nav, .quick, .file-actions"),l=document.activeElement;let c=l?t.indexOf(l):-1;c>=0&&a(t[c])&&!r(t[c])&&(c=-1);let h;if(c>=0){const f=o(t[c]);let p=c+e;for(;f&&t[p]&&o(t[p])===f;)p+=e;h=t[p]}else{const f=p=>!!(i.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING);h=(e>0?t:[...t].reverse()).find(p=>{if(!a(p))return f(p)===e>0;const v=p.getBoundingClientRect();return e>0?v.bottom>n.top+1:v.top<n.bottom-1})}const d=h&&o(h);d&&(h=d.matches("nav")?d.querySelector("[aria-current=page]"):t.find(f=>o(f)===d));const u=e>0?i.scrollHeight-i.clientHeight-i.scrollTop:i.scrollTop;if((c<0||a(t[c]))&&u>2){const f=h&&a(h)?h.getBoundingClientRect():null;if((f?e>0?f.bottom-n.bottom:n.top-f.top:1/0)>n.height*.55){this.scroll(e*Math.min(u,n.height*.55));return}}h&&(h.focus({preventScroll:!0}),h.scrollIntoView({block:"nearest"}))}drift=0;scroll(t){if(!this.dialog.open)return;this.dialog.dataset.input="pad";const e=this.content;this.drift+=t;const i=Math.trunc(this.drift);this.drift-=i,e.scrollTop+=i;const n=document.activeElement;if(n&&n!==e&&e.contains(n)){const a=n.getBoundingClientRect(),r=e.getBoundingClientRect();(a.bottom<=r.top+1||a.top>=r.bottom-1)&&e.focus({preventScroll:!0})}}}async function D2(s){const t=[...s.querySelectorAll("button[data-record]")];let e=0,i=!1;const n=r=>{const o=t.indexOf(document.activeElement);t[(o+r+t.length)%t.length].focus()};s.addEventListener("cancel",r=>r.preventDefault()),s.addEventListener("keydown",r=>{const o=r.key==="ArrowUp"||r.key==="ArrowLeft"?-1:r.key==="ArrowDown"||r.key==="ArrowRight"?1:0;o&&(r.preventDefault(),n(o))}),s.showModal();const a=await new Promise(r=>{let o=!1,l=!1;const c=()=>{let h;try{h=Array.from(navigator.getGamepads()).find(d=>d?.connected)}catch{return}if(h){const[d,u]=h.axes,f=h.buttons[12]?.pressed||h.buttons[14]?.pressed||d<-.6||u<-.6?-1:h.buttons[13]?.pressed||h.buttons[15]?.pressed||d>.6||u>.6?1:0;if(f&&!o&&n(f),o=!!f,h.buttons[0]?.pressed)l=!0;else if(l){i=!0;const p=t.find(v=>v===document.activeElement);r((p??t[0]).dataset.record);return}}else l=o=!1;e=requestAnimationFrame(c)};for(const h of t)h.addEventListener("click",()=>r(h.dataset.record));e=requestAnimationFrame(c)});return cancelAnimationFrame(e),s.close(),s.remove(),{selected:a,gamepad:i}}const tf="noctua.test.changes.seen";function Fd(s){try{const t=Number(window[s].getItem(tf));return Number.isSafeInteger(t)&&t>0?t:0}catch{return 0}}function ef(){return Math.max(Fd("localStorage"),Fd("sessionStorage"))}function I2(s){if(!(ef()>=s))for(const t of["localStorage","sessionStorage"])try{window[t].setItem(tf,String(s));return}catch{}}function F2(s){const t=s.querySelector("#changes"),e=[...t.querySelectorAll("[data-release]")],i=Number(e[0]?.dataset.release),n=ef();if(!(!i||n>=i)){for(const[a,r]of e.entries())r.hidden=n?Number(r.dataset.release)<=n:a>=4;return new Promise(a=>{let r=0,o=!1,l=!1;const c=()=>{let h;try{h=Array.from(navigator.getGamepads()).find(d=>d?.connected)}catch{return}if(h){const d=h.axes[3]??0;if(Math.abs(d)>.24&&(t.scrollTop+=9*d),h.buttons[0]?.pressed||h.buttons[1]?.pressed)o=!0;else if(o){l=!0,s.close();return}}else o=!1;r=requestAnimationFrame(c)};s.addEventListener("close",()=>{cancelAnimationFrame(r),I2(i);for(const h of e)h.hidden=!1;a(l)},{once:!0}),s.showModal(),r=requestAnimationFrame(c)})}}class N2{root=document.createElement("section");word;credits;exit;choices;shown=!1;constructor(t){const e=this.root;e.id="ending",e.hidden=!0,e.setAttribute("aria-label","End credits"),e.innerHTML=`<h1>Noctua</h1>
    <div class="makers">
      <p><span>Owl recordings</span>Craig Smith &amp; CHallSmith</p>
      <p><span>Sounds of the valley</span>National Park Service · TRP · TheKingOfGeeks360</p>
      <p><span>Wildlife &amp; landscape</span>Grab3D · Mint · Poly Haven</p>
    </div>
    <nav aria-label="After the flight" hidden>
      <button type="button">Free flight</button>
      <button type="button">Replay the finale</button>
    </nav>`,this.word=e.querySelector("h1"),this.credits=e.querySelector(".makers"),this.exit=e.querySelector("nav"),this.choices=Array.from(this.exit.querySelectorAll("button")),this.choices.forEach((i,n)=>i.addEventListener("click",()=>t(n===1))),document.getElementById("field").appendChild(e)}navigate(t){if(!this.shown)return;const e=this.choices.findIndex(i=>i===document.activeElement);t==="accept"?this.choices[Math.max(0,e)].click():t!=="back"&&this.choices[e===0?1:0].focus()}update(t){const e=this.root;e.hidden=!t||!t.shade;const i=t?t.time-Pa:-100,n=i>6.54;!e.hidden&&t&&(e.style.opacity=String(t.shade),this.word.style.opacity=String(b(.46,2.3,i)),this.credits.style.opacity=String(b(3.34,5.7,i)),this.exit.style.opacity=String(b(6.54,7.37,i))),n!==this.shown&&(this.exit.hidden=!n,this.shown=n,n&&this.choices[0].focus({preventScroll:!0}))}}const Qi=s=>"<kbd>"+s+"</kbd>";function k2(s){const t=s.prefs.invert;if(s.touch)return{flap:"Flap",aim:"Put it on the ring by dragging on the left side of the screen: "+(t?"up":"down")+" brings it nearer, "+(t?"down":"up")+" carries it farther.",talons:"Talons",nearer:"Drag "+(t?"up":"down"),farther:"drag "+(t?"down":"up"),turn:"short drags left and right",others:"lift your other thumb"};if(s.gamepad)return{flap:Qi("A"),aim:"Put it on the ring with the left stick: "+(t?"push forward":"pull back")+" to bring it nearer, "+(t?"pull back":"push forward")+" to carry it farther.",talons:Qi("RT"),nearer:(t?"Push":"Pull")+" the stick "+(t?"forward":"back"),farther:t?"pull it back":"push it forward",turn:"small movements of the stick",others:"centre the stick"};const e=Qi(t?"W":"S"),i=Qi(t?"S":"W");return{flap:Qi("Space"),aim:"Put it on the ring: "+Qi("A")+" and "+Qi("D")+" turn, "+e+" brings it nearer, "+i+" carries it farther.",talons:Qi("E"),nearer:"Hold "+e,farther:"tap "+i,turn:"short taps of "+Qi("A")+" and "+Qi("D"),others:"let go of the other keys"}}class U2{constructor(t){this.sim=t,this.root.addEventListener("click",e=>{const i=e.target.closest("button");i&&(i.blur(),t.engage(),t.action(i.dataset.act))})}sim;root=document.getElementById("coach");shade=document.getElementById("focus");veil=document.getElementById("veil");last="";dim=-1;cut(){this.veil.animate([{opacity:1},{opacity:1,offset:.2},{opacity:0}],{duration:520,easing:"ease-out"})}copy(t){const e=this.sim,i=e.world,n=e.lesson,a=e.gamepad,r=k2(e),o=n.prey?Ve[n.prey.species].name.toLowerCase():"vole",l=a?"A":"Enter",c=["skip",a?"R3":"K","End lesson",!0],h=[["confirm",l,"Try again"],c],d="First hunt · Try again";switch(t){case"offer":return{step:"",title:"First hunt",text:"Practice from this branch. Time pauses at each step.",acts:[a?["lesson","R3","Begin"]:["confirm","Enter","Begin"],["skip",a?"":"K","Not now",!0]]};case"listen":return{step:"First hunt · 1 of 4",title:"Listen",text:"You hunt by ear. Stay on the branch and listen for movement in the grass.",acts:[["listen",a?"X":"L","Listen"],c]};case"find":return{step:"First hunt · 2 of 4",title:"Find the rustle",text:"A "+o+" is feeding "+Math.round(n.distance)+" m out. The ring marks its last sound. Launch toward it.",acts:[["hunt",a?"B":"F","Launch"],c]};case"glide":return{step:"First hunt · 3 of 4",title:"Glide in silence",text:"Wingbeats are loud, so stay off "+r.flap+". The small dot shows where your glide will touch down. "+r.aim,acts:[["confirm",l,"Continue"],c]};case"talons":return{step:"First hunt · 4 of 4",title:"Talons",text:i.guided?"Hold "+r.talons+" and "+r.others+". With its feet out, the owl reaches for the ring itself"+(i.slow?", and time slows while it closes.":"."):"Hold "+r.talons+" and keep the dot on the ring. Your feet swing forward to reach"+(i.slow?", and time slows while they are out.":"."),acts:[["confirm",e.touch?"":a?"RT":"E","Talons out"],c]};case"caught":return i.courtship?{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.courtship.chapter==="solitary"?" in your talons. Eat here or take it to a branch. You can roost there until dawn.":" in your talons. Eat while you’re settled."),acts:[["use",a?"RT":"E","Eat"],["confirm","","Close",!0]]}:{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.brood.attended?" in your talons. Bring it to your mate at the nest.":" in your talons. Carry it home to feed the young. You can practice again from the field guide."),acts:[["home",a?"RB":"N","Return to nest"],["confirm","","Close",!0]]};case"flushed":return{step:d,title:"It heard you",text:"Wingbeats carry across the meadow. Once you launch, stay off "+r.flap+" and glide.",acts:h};case"late":return{step:d,title:"Talons came late",text:"You passed over it with your feet tucked. Hold "+r.talons+" before you arrive.",acts:h};case"high":return{step:d,title:"Too high",text:"Your feet passed above it. "+r.nearer+" until the dot sits on the ring before you arrive.",acts:h};case"wide":return{step:d,title:"Just wide",text:"You passed beside it. Line the dot up early with "+r.turn+".",acts:h};case"cover":return{step:d,title:"It slipped away",text:"It reached cover before you did. Launch soon after you hear it.",acts:h};case"flapped":return{step:d,title:"Too much wing",text:"Flapping carried you up and past it. Once you launch, stay off "+r.flap+" and let the glide bring you down.",acts:h};case"landed":return{step:d,title:"Down early",text:"You touched down before reaching it. Watch the dot: if it falls short of the ring, "+r.farther+" to stretch the glide.",acts:h};default:return{step:d,title:"Off the branch",text:"The practice starts from the perch, with a rustle to follow.",acts:h}}}update(){const t=this.sim,e=t.lesson,i=t.world,n=t.paused?null:e.card??(t.offering?"offer":null),a=t.paused?0:Math.max(i.focus*.85,e.held?.7:0);Math.abs(a-this.dim)>.004&&(this.dim=a,this.shade.style.opacity=a.toFixed(3));const r=n?[n,e.held,t.touch,t.gamepad,t.prefs.invert,i.guided,i.slow,e.prey?.species,n==="find"?Math.round(e.distance):0].join("/"):"";if(r===this.last||(this.last=r,this.root.hidden=!n,!n))return;const o=this.copy(n);this.root.classList.toggle("held",e.held),this.root.classList.toggle("offer",n==="offer"),this.root.innerHTML=`<p class="step">${o.step}${e.held?"<b>Time held</b>":""}</p><h2>${o.title}</h2><p class="text">${o.text}</p><div class="acts">${o.acts.map(([l,c,h,d])=>`<button type="button" data-act="${l}"${d?' class="quiet"':""}>${t.touch||!c?"":Qi(c)}<span>${h}</span></button>`).join("")}</div>`,this.root.getAnimations().forEach(l=>l.cancel()),t.prefs.reduced||this.root.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:320,easing:"ease-out"})}}const hn=document.getElementById("world"),Js=document.getElementById("opening"),Cr=Js.querySelector("#progress div"),uc=()=>new Promise(s=>requestAnimationFrame(()=>s()));function hl(s){const t=document.getElementById("problem");document.getElementById("progress").hidden=!0,Js.hidden=!1,Js.classList.remove("ready"),t.hidden=!1,t.textContent=s;const e=document.createElement("button");e.textContent="Try again",e.onclick=()=>location.reload(),t.append(e)}class z2{constructor(t,e,i=new $u){this.habitat=t,this.audio=e,this.records=i;const n=this.records.load(matchMedia("(prefers-reduced-motion: reduce)").matches);this.world=n.world,this.prefs=n.prefs,this.records.preview&&!this.records.firstFlight&&this.audio.activate(),this.lesson=this.teach(),this.attach(),this.hud=new m2(this),this.coach=new U2(this),this.controls=new a2(this,hn),this.guide=new L2(this),this.ending=new N2(a=>{this.world.homecoming?.phase==="credits"&&(this.world.endFlight(a),this.audio.cut(),this.controls.clear(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.hud.show(3),this.save(),this.render(0),hn.focus({preventScroll:!0}))}),this.cinema=new _2(this.audio,(a,r)=>{a||(this.world.finishScene(r),this.started=!0,this.save()),this.controls.clear(),this.camera.resetSession(),this.camera.mode=this.filmView,this.habitat.owl.resetPose(),this.last=0,this.hud.show(3),this.render(0),a?this.open("notes"):hn.focus({preventScroll:!0})},()=>this.prefs.muted||!this.prefs.volume),this.fit(),window.addEventListener("resize",()=>{cancelAnimationFrame(this.resizing),this.resizing=requestAnimationFrame(()=>{this.fit(),this.paused&&this.render(0)})}),document.addEventListener("visibilitychange",()=>{this.last=0,document.hidden?(this.cinema.running?this.audio.pause(!0):this.started&&!this.paused&&this.open("guide"),this.save()):this.cinema.running&&this.audio.pause(!1)}),window.addEventListener("pagehide",()=>this.save()),hn.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.save(),this.paused=!0,this.audio.pause(!0),hl("The graphics device disconnected. Reload to continue from your last perch.")}),hn.addEventListener("webglcontextrestored",()=>location.reload()),this.world.pending&&this.startFilm(this.world.pending),this.cinema.running?this.project(0):this.render(0)}habitat;audio;records;world;prefs;lesson;coach;cinema;ending;suited=new Map;controls;guide;hud;last=0;written=0;resizing=0;warned=!1;started=!1;fps=0;elapsed=0;frames=0;paused=!1;touch=matchMedia("(pointer: coarse)").matches;gamepad=!1;portrait(t,e){this.habitat.portrait(t,e)}get camera(){return this.habitat.camera}filmView="follow";replay(t){this.resume(),this.startFilm(t,!0)}startFilm(t,e=!1){if(this.prefs.reduced&&!e){this.world.finishScene(),this.save();return}e||this.save(),this.controls.clear(),this.filmView=this.camera.mode,this.camera.mode="follow",this.camera.resetSession(),this.habitat.owl.resetPose(),this.cinema.start(t,e,this.world),this.last=0}project(t){const e=this.cinema.running;if(document.hidden)return;const i=this.cinema.held?0:Math.min(.1,t);this.cinema.held||e.advance(i,this.audio),this.habitat.update(e.world,i,e.name==="river"?void 0:e),this.habitat.draw(e.world),this.audio.update(e.world,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.cinema.paint(),e.end&&this.cinema.end()}teach(){const t=new _y(this.world);return t.moved=()=>{this.camera.resetSession(),this.habitat.owl.resetPose(),this.coach.cut()},t.ended=()=>{this.prefs.coach=!1,this.save()},t}get offering(){const t=this.world,e=t.bird.perch;if(t.homecoming||!this.prefs.coach||this.hud?.hidden||this.lesson.active||t.caught>0||!e||t.listening||t.carry||t.guide||t.air.skipping||this.camera.watchingNest||t.encounters.alert||!this.lesson.calm)return!1;let i=this.suited.get(e);return i===void 0&&this.suited.set(e,i=this.lesson.suits(e)),i}attach(){const t=this.world;t.brood.fast=this.prefs.fast,t.hints=this.prefs.hints,t.encounters.enabled=this.prefs.encounters,t.guided=this.prefs.guided,t.slow=this.prefs.focus,t.sound=e=>this.audio.emit(e,t),this.camera.reduced=this.prefs.reduced,this.camera.set(this.prefs.view,t)}fit(){this.habitat.resize(hn.clientWidth,hn.clientHeight,this.prefs.quality)}save(t=!1){!this.started&&!t||(this.records.store(this.world,this.prefs,t),this.written=performance.now())}open(t){this.paused=!0,this.controls.clear(),this.audio.pause(!0),this.hud.update(),this.coach.update(),this.save(),this.guide.show(t)}resume(){this.paused&&(this.guide.close(),this.paused=!1,this.last=0,this.controls.clear(),this.audio.pause(!1),this.hud.show(2.8),hn.focus({preventScroll:!0}))}navigate(t){this.paused?this.guide.navigate(t):this.world.homecoming?.phase==="credits"&&this.ending.navigate(t)}scroll(t){this.paused&&this.guide.scroll(t)}engage(){this.started=!0,this.paused||this.audio.activate(),this.hud.show(2.7)}changed(){const t=this.prefs;this.camera.reduced=t.reduced,this.camera.mode!==t.view&&this.camera.set(t.view,this.world),this.world.brood.fast=t.fast,this.world.hints=t.hints,this.world.encounters.enabled=t.encounters,this.world.guided=t.guided,this.world.slow=t.focus,!t.guided&&this.world.guide?.to.kind==="hunt"&&this.world.abort(),t.quality!==this.habitat.quality&&this.fit(),this.save()}restore(t){this.audio.cut(),this.world=t.world,this.prefs=t.prefs,this.lesson=this.teach(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.fit(),this.save(!0)}action(t){if(this.cinema?.running){(t==="confirm"||t==="takeoff"||t==="pause"||t==="skip")&&(this.audio.activate(),this.cinema.held&&t!=="pause"&&t!=="skip"?this.cinema.begin():this.cinema.end());return}if(t==="look"){this.hud.show(2.7);return}this.engage();const e=this.world,i=e.bird;if(!(e.homecoming?.quiet&&!this.paused&&!["pause","guide","settings","mute","fullscreen","view"].includes(t))){if(t==="confirm"){if(this.paused||this.lesson.act(t))return;e.courtship&&e.carry&&!i.flying?t="use":e.courtship?.ready&&!e.listening?t="hunt":this.offering?t="lesson":t=e.listening?"hunt":"takeoff"}if(t==="skip"||t==="lesson"){if(this.paused)return;this.lesson.active?this.lesson.stop():t==="lesson"?this.lesson.begin():this.hud.flyingLesson?this.hud.acts.flight.finish():this.offering&&(this.prefs.coach=!1,this.save());return}if(t==="pause"||t==="resume"){this.paused?this.resume():t==="pause"&&this.open("guide");return}if(t==="guide"||t==="settings"||t==="map"||t==="notes"){this.paused&&t===this.guide.current?this.resume():this.open(t);return}if(t==="fullscreen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>e.say("Fullscreen is unavailable in this window"));return}if(!(this.paused||this.lesson.act(t)))switch(t){case"takeoff":case"flap":i.flying||e.courtship?.takeWing(e,!1)||(e.abort(),e.launch());break;case"release":(e.guide||e.courtship?.assisted||e.encounters.pursuing)&&(e.abort(),e.say("Free flight",1.4));break;case"perch":{let n=e.perchAhead();if(this.hud.flyingLesson&&!e.approaching&&!this.lesson.suits(n)){const a=Na.filter(r=>this.lesson.suits(r));a.length&&(n=e.perchAhead(a))}e.go(n);break}case"home":e.go(At);break;case"feet":case"use":i.flying?e.strikeTime=.45:e.offer();break;case"hunt":e.hunt();break;case"listen":e.listen();break;case"next":case"previous":e.nextSound(t==="next"?1:-1);break;case"watch":e.home?(e.tendNest(),this.camera.watchNest(e),this.prefs.view=this.camera.mode):e.say("Return to the nest tree to watch the young");break;case"call":e.callOut();break;case"night":e.vision=!e.vision,e.say(e.vision?"Adapting to low light":"Natural vision",1.65);break;case"weather":e.air.change(),e.say(cl[e.air.weather],2.1);break;case"wait":case"dusk":e.rest(t==="dusk");break;case"view":this.camera.cycle(e),this.prefs.view=this.camera.mode,e.say(wu[this.camera.mode],1.5);break;case"instrument":this.prefs.readout=!this.prefs.readout;break;case"quiet":this.hud.hidden=!this.hud.hidden;break;case"sound":this.prefs.muted=!this.prefs.muted,e.say(this.prefs.muted?"Sound off":"Sound on",1.6);break}}}render(t){const e=this.world;this.ending.update(e.homecoming),e.homecoming?.phase!=="credits"&&(this.habitat.update(e,t),this.habitat.draw(e)),this.audio.update(e,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.hud.update(t),this.coach.update()}start(){this.hud.show(.5),this.tick(performance.now())}tick=t=>{const e=this.last===0?0:Math.max(0,(t-this.last)*.001);if(this.last=t,this.controls.poll(Math.min(e,.1)),!this.paused&&!this.cinema.running&&this.world.pending&&this.startFilm(this.world.pending),this.cinema.running)this.project(e);else if(!this.paused){this.lesson.update();const i=this.lesson.held?0:Math.min(e,.12)*this.world.tempo;this.habitat.timing(e);const n=this.world.homecoming?.phase;this.world.advance(i),n!==this.world.homecoming?.phase&&this.world.homecoming&&this.save(),this.render(i),this.elapsed+=e,this.frames++,this.elapsed>=1&&(this.fps=this.frames/this.elapsed,this.elapsed=0,this.frames=0),this.started&&t-this.written>7400&&this.save(),!this.warned&&this.started&&!this.audio.available&&(this.world.say("Audio unavailable · Visual rustles enabled"),this.prefs.markers=!0,this.warned=!0)}requestAnimationFrame(this.tick)};inspect(){const t=this.world,e=t.bird,i=this.camera.lens;return{scene:this.cinema.running?.name??null,sceneTime:this.cinema.running?.time??null,vigil:!!t.vigil,ending:t.homecoming?.phase??null,endingTime:t.homecoming?.time??null,chapter:t.courtship?.chapter??(t.brood.attended?"brooding":t.brood.mature?"independence":"raising"),fullness:t.journey?.full??null,selfMeals:t.journey?.meals??null,assisted:t.courtship?.assisted??!1,followed:t.courtship?.followed??null,led:t.courtship?.led??null,wingmate:t.courtship?.found?[t.courtship.wingmate.x,t.courtship.wingmate.y,t.courtship.wingmate.z]:null,eggs:t.brood.empty?0:2-t.brood.hatched,mate:t.brood.attended||t.courtship?.chapter==="paired",mode:e.mode,position:[e.x,e.y,e.z],heading:e.heading,airspeed:e.speed,agl:e.agl,stamina:e.stamina,phase:t.air.phase,hour:t.air.hour,weather:t.air.weather,perch:e.perch?.name??null,carry:t.carry,caught:t.caught,delivered:t.brood.served,age:t.brood.young.map(n=>n.age),meals:t.brood.tonight.slice(),young:t.young.map(n=>({position:[n.x,n.y,n.z],spread:n.spread,site:t.brood.sites[n.i]})),nights:t.nights,gifts:t.journey?.gifts??0,hawk:t.encounters.active?.kind==="hawk"?{guard:t.encounters.active.guard,pursuing:t.encounters.pursuing,safe:t.encounters.active.safe,elapsed:t.encounters.active.time}:null,encounter:t.courtship?.attack?"crows":t.encounters.alert?.kind??null,voice:t.signal?.label??null,practice:t.practice?.time??null,landings:t.brood.landings.slice(),teaching:t.teaching,wildMeals:t.brood.wildMeals.slice(),skipping:t.air.skipping,watching:this.camera.watchingNest,approach:t.guide?.to.kind??null,view:this.camera.mode,fov:i.fov,eyes:[i.position.x,i.position.y,i.position.z],hearing:t.listening,signal:t.selected?.id??null,adapted:t.vision,paused:this.paused,audio:this.audio.active,muted:this.prefs.muted,call:t.calls,storage:this.records.local,readout:this.prefs.readout,lesson:this.lesson.stage,card:this.lesson.card,held:this.lesson.held,offer:this.offering,tempo:t.tempo,mark:t.mark?.id??null,talons:t.input.feet,tucked:t.input.tuck,scale:this.habitat.scale,fps:Math.round(this.fps)}}}async function B2(){const s=hn.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!s){hl("Noctua needs WebGL 2. Enable graphics acceleration in your browser or try a different device.");return}const t=new ev({canvas:hn,context:s,antialias:!1,powerPreference:"high-performance"}),e=document.documentElement.hasAttribute("data-test-build"),i=new i2,n=document.querySelector("#moments"),a=e&&document.querySelector("#updates");a&&!n&&a.addEventListener("submit",()=>i.activate(),{once:!0});const r=a?F2(a):void 0;Cr.style.transform="scaleX(.08)";const o=await sv(p=>{Cr.style.transform="scaleX("+(.08+.59*p)+")"});await uc();const l=new uy(t,o);Cr.style.transform="scaleX(.84)",await uc();const c=await r,h=n?await D2(n):null,d=e&&!n&&document.documentElement.hasAttribute("data-first-flight"),u=new z2(l,i,new $u(h?.selected,e,d));(h?.gamepad??c)&&(u.gamepad=!0,u.touch=!1),Cr.style.transform="scaleX(1)",await uc(),u.start();const f=Object.freeze({inspect:()=>u.inspect()});Object.defineProperty(window,"noctua",{value:f}),Object.defineProperty(window,"nightfall",{value:f}),Js.classList.add("ready"),window.setTimeout(()=>{Js.classList.contains("ready")&&(Js.hidden=!0)},800)}B2().catch(s=>{console.error(s),hl("The valley could not load. For offline play, open the complete Noctua.html file.")});
