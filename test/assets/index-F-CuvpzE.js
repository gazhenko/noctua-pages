const _l="attached",af="detached";const wi="srgb",Or="srgb-linear",Gr="linear",Ne="srgb";const Sl="300 es";function rf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function of(){const s=Pa("canvas");return s.style.display="block",s}const wl={};function Tl(...s){const t="THREE."+s.shift();console.log(t,...s)}function Pd(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=Pd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function we(...s){s=Pd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Rr(...s){const t=s.join(" ");t in wl||(wl[t]=!0,Zt(...s))}function cf(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const lf={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],go=Math.PI/180,lc=180/Math.PI;function ia(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[s&255]+mi[s>>8&255]+mi[s>>16&255]+mi[s>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function be(s,t,e){return Math.max(t,Math.min(e,s))}function hf(s,t){return(s%t+t)%t}function vo(s,t,e){return(1-e)*s+e*t}function df(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(s,t){if(t.constructor===Float32Array)return s;const e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ff(s,t){if(t.constructor===Float32Array)return s;const e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const ol=class ol{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ol.prototype.isVector2=!0;let re=ol;class ze{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let c=i[n+0],l=i[n+1],d=i[n+2],h=i[n+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(h!==v||c!==u||l!==f||d!==p){let g=c*u+l*f+d*p+h*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const y=Math.acos(g),x=Math.sin(y);m=Math.sin(m*y)/x,o=Math.sin(o*y)/x,c=c*m+u*o,l=l*m+f*o,d=d*m+p*o,h=h*m+v*o}else{c=c*m+u*o,l=l*m+f*o,d=d*m+p*o,h=h*m+v*o;const y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],h=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return t[e]=o*p+d*h+c*f-l*u,t[e+1]=c*p+d*u+l*h-o*f,t[e+2]=l*p+d*f+o*u-c*h,t[e+3]=d*p-o*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),h=o(a/2),u=c(i/2),f=c(n/2),p=c(a/2);switch(r){case"XYZ":this._x=u*d*h+l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h-u*f*p;break;case"YXZ":this._x=u*d*h+l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h+u*f*p;break;case"ZXY":this._x=u*d*h-l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h-u*f*p;break;case"ZYX":this._x=u*d*h-l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h+u*f*p;break;case"YZX":this._x=u*d*h+l*f*p,this._y=l*f*h+u*d*p,this._z=l*d*p-u*f*h,this._w=l*d*h-u*f*p;break;case"XZY":this._x=u*d*h-l*f*p,this._y=l*f*h-u*d*p,this._z=l*d*p+u*f*h,this._w=l*d*h+u*f*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(r-n)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(a-l)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(r-n)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+r*o+n*l-a*c,this._y=n*d+r*c+a*o-i*l,this._z=a*d+r*l+i*c-n*o,this._w=r*d-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cl=class cl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*n-o*i),d=2*(o*e-a*n),h=2*(a*i-r*e);return this.x=e+c*l+r*h-o*d,this.y=i+c*d+o*l-a*h,this.z=n+c*h+a*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-a*o,this.y=a*r-i*c,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(be(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cl.prototype.isVector3=!0;let Z=cl;const yo=new Z,El=new ze,ll=class ll{constructor(t,e,i,n,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l)}set(t,e,i,n,a,r,o,c,l){const d=this.elements;return d[0]=t,d[1]=n,d[2]=o,d[3]=e,d[4]=a,d[5]=c,d[6]=i,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],y=n[1],x=n[4],_=n[7],S=n[2],T=n[5],M=n[8];return a[0]=r*v+o*y+c*S,a[3]=r*g+o*x+c*T,a[6]=r*m+o*_+c*M,a[1]=l*v+d*y+h*S,a[4]=l*g+d*x+h*T,a[7]=l*m+d*_+h*M,a[2]=u*v+f*y+p*S,a[5]=u*g+f*x+p*T,a[8]=u*m+f*_+p*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*o*l-i*a*d+i*o*c+n*a*l-n*r*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=d*r-o*l,u=o*c-d*a,f=l*a-r*c,p=e*h+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(n*l-d*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(d*e-n*c)*v,t[5]=(n*a-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-n*l,n*c,-n*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xo.makeScale(t,e)),this}rotate(t){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xo.makeRotation(-t)),this}translate(t,e){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ll.prototype.isMatrix3=!0;let ne=ll;const xo=new ne,Al=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pf(){const s={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ne&&(n.r=wn(n.r),n.g=wn(n.g),n.b=wn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ne&&(n.r=Vs(n.r),n.g=Vs(n.g),n.b=Vs(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?Gr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Or]:{primaries:t,whitePoint:i,transfer:Gr,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Al,fromXYZ:Rl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),s}const xe=pf();function wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ys;class mf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ys===void 0&&(ys=Pa("canvas")),ys.width=t.width,ys.height=t.height;const n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ys}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=wn(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wn(e[i]/255)*255):e[i]=wn(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gf=0;class Dc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(bo(n[r].image)):a.push(bo(n[r]))}else a=bo(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function bo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let vf=0;const Mo=new Z;class hi extends vs{constructor(t=hi.DEFAULT_IMAGE,e=hi.DEFAULT_MAPPING,i=1001,n=1001,a=1006,r=1008,o=1023,c=1009,l=hi.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=ia(),this.name="",this.source=new Dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=300;hi.DEFAULT_ANISOTROPY=1;const hl=class hl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(f+1)/2,S=(m+1)/2,T=(d+u)/4,M=(h+v)/4,w=(p+g)/4;return x>_&&x>S?x<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(x),n=T/i,a=M/i):_>S?_<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),i=T/n,a=w/n):S<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),i=M/a,n=w/a),this.set(i,n,a,e),this}let y=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(be(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hl.prototype.isVector4=!0;let Ee=hl;class yf extends vs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new hi({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Dc(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends yf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ld extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xf extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const eo=class eo{constructor(t,e,i,n,a,r,o,c,l,d,h,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l,d,h,u,f,p,v,g)}set(t,e,i,n,a,r,o,c,l,d,h,u,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eo().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/xs.setFromMatrixColumn(t,0).length(),a=1/xs.setFromMatrixColumn(t,1).length(),r=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const u=r*d,f=r*h,p=o*d,v=o*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+p*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,p=l*d,v=l*h;e[0]=u+v*o,e[4]=p*o-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,p=l*d,v=l*h;e[0]=u-v*o,e[4]=-r*h,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*d,e[9]=v-u*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,p=o*d,v=o*h;e[0]=c*d,e[4]=p*l-f,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*d,e[4]=v-u*h,e[8]=p*h+f,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-l*d,e[6]=f*h+p,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+v,e[5]=r*d,e[9]=f*h-p,e[2]=p*h-f,e[6]=o*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Mf)}lookAt(t,e,i){const n=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),In.crossVectors(i,Li),In.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),In.crossVectors(i,Li)),In.normalize(),Ya.crossVectors(Li,In),n[0]=In.x,n[4]=Ya.x,n[8]=Li.x,n[1]=In.y,n[5]=Ya.y,n[9]=Li.y,n[2]=In.z,n[6]=Ya.z,n[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],y=i[3],x=i[7],_=i[11],S=i[15],T=n[0],M=n[4],w=n[8],R=n[12],E=n[1],F=n[5],N=n[9],G=n[13],I=n[2],U=n[6],D=n[10],B=n[14],P=n[3],k=n[7],z=n[11],W=n[15];return a[0]=r*T+o*E+c*I+l*P,a[4]=r*M+o*F+c*U+l*k,a[8]=r*w+o*N+c*D+l*z,a[12]=r*R+o*G+c*B+l*W,a[1]=d*T+h*E+u*I+f*P,a[5]=d*M+h*F+u*U+f*k,a[9]=d*w+h*N+u*D+f*z,a[13]=d*R+h*G+u*B+f*W,a[2]=p*T+v*E+g*I+m*P,a[6]=p*M+v*F+g*U+m*k,a[10]=p*w+v*N+g*D+m*z,a[14]=p*R+v*G+g*B+m*W,a[3]=y*T+x*E+_*I+S*P,a[7]=y*M+x*F+_*U+S*k,a[11]=y*w+x*N+_*D+S*z,a[15]=y*R+x*G+_*B+S*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],y=c*f-l*u,x=o*f-l*h,_=o*u-c*h,S=r*f-l*d,T=r*u-c*d,M=r*h-o*d;return e*(v*y-g*x+m*_)-i*(p*y-g*S+m*T)+n*(p*x-v*S+m*M)-a*(p*_-v*T+g*M)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],d=t[10];return e*(r*d-o*l)-i*(a*d-o*c)+n*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=e*o-i*r,x=e*c-n*r,_=e*l-a*r,S=i*c-n*o,T=i*l-a*o,M=n*l-a*c,w=d*v-h*p,R=d*g-u*p,E=d*m-f*p,F=h*g-u*v,N=h*m-f*v,G=u*m-f*g,I=y*G-x*N+_*F+S*E-T*R+M*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return t[0]=(o*G-c*N+l*F)*U,t[1]=(n*N-i*G-a*F)*U,t[2]=(v*M-g*T+m*S)*U,t[3]=(u*T-h*M-f*S)*U,t[4]=(c*E-r*G-l*R)*U,t[5]=(e*G-n*E+a*R)*U,t[6]=(g*_-p*M-m*x)*U,t[7]=(d*M-u*_+f*x)*U,t[8]=(r*N-o*E+l*w)*U,t[9]=(i*E-e*N-a*w)*U,t[10]=(p*T-v*_+m*y)*U,t[11]=(h*_-d*T-f*y)*U,t[12]=(o*R-r*F-c*w)*U,t[13]=(e*F-i*R+n*w)*U,t[14]=(v*x-p*S-g*y)*U,t[15]=(d*S-h*x+u*y)*U,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,d=a*o;return this.set(l*r+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*r,0,l*c-n*o,d*c+n*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,d=r+r,h=o+o,u=a*l,f=a*d,p=a*h,v=r*d,g=r*h,m=o*h,y=c*l,x=c*d,_=c*h,S=i.x,T=i.y,M=i.z;return n[0]=(1-(v+m))*S,n[1]=(f+_)*S,n[2]=(p-x)*S,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(u+m))*T,n[6]=(g+y)*T,n[7]=0,n[8]=(p+x)*M,n[9]=(g-y)*M,n[10]=(1-(u+v))*M,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=xs.set(n[0],n[1],n[2]).length();const o=xs.set(n[4],n[5],n[6]).length(),c=xs.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Wi.copy(this);const l=1/r,d=1/o,h=1/c;return Wi.elements[0]*=l,Wi.elements[1]*=l,Wi.elements[2]*=l,Wi.elements[4]*=d,Wi.elements[5]*=d,Wi.elements[6]*=d,Wi.elements[8]*=h,Wi.elements[9]*=h,Wi.elements[10]*=h,e.setFromRotationMatrix(Wi),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,d=2*a/(e-t),h=2*a/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let p,v;if(c)p=a/(r-a),v=r*a/(r-a);else if(o===2e3)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===2001)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,d=2/(e-t),h=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,v;if(c)p=1/(r-a),v=r/(r-a);else if(o===2e3)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===2001)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};eo.prototype.isMatrix4=!0;let Vt=eo;const xs=new Z,Wi=new Vt,bf=new Z(0,0,0),Mf=new Z(1,1,1),In=new Z,Ya=new Z,Li=new Z,Cl=new Vt,Pl=new ze;class Ci{constructor(t=0,e=0,i=0,n=Ci.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],c=n[1],l=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-be(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ci.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const Ll=new Z,bs=new ze,dn=new Vt,$a=new Z,ra=new Z,Sf=new Z,wf=new ze,Dl=new Z(1,0,0),Il=new Z(0,1,0),Fl=new Z(0,0,1),Nl={type:"added"},Tf={type:"removed"},Ms={type:"childadded",child:null},_o={type:"childremoved",child:null};class ei extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ei.DEFAULT_UP.clone();const t=new Z,e=new Ci,i=new ze,n=new Z(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ne}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=ei.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Dl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Ll.copy(t).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$a.copy(t):$a.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(ra,$a,this.up):dn.lookAt($a,ra,this.up),this.quaternion.setFromRotationMatrix(dn),n&&(dn.extractRotation(n.matrixWorld),bs.setFromRotationMatrix(dn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(we("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*n,a[13]+=i-a[1]*e-a[5]*i-a[9]*n,a[14]+=n-a[2]*e-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(t.shapes,h)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ei.DEFAULT_UP=new Z(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Le extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ef={type:"move"};class So{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ef)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function wo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=xe.workingColorSpace){if(t=hf(t,1),e=be(e,0,1),i=be(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=wo(r,a,t+1/3),this.g=wo(r,a,t),this.b=wo(r,a,t-1/3)}return xe.colorSpaceToWorking(this,n),this}setStyle(t,e=wi){function i(a){a!==void 0&&parseFloat(a)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){const i=Dd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return xe.workingToColorSpace(gi.copy(this),t),Math.round(be(gi.r*255,0,255))*65536+Math.round(be(gi.g*255,0,255))*256+Math.round(be(gi.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(gi.copy(this),e);const i=gi.r,n=gi.g,a=gi.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const d=(o+r)/2;if(o===r)c=0,l=0;else{const h=r-o;switch(l=d<=.5?h/(r+o):h/(2-r-o),r){case i:c=(n-a)/h+(n<a?6:0);break;case n:c=(a-i)/h+2;break;case a:c=(i-n)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=wi){xe.workingToColorSpace(gi.copy(this),t);const e=gi.r,i=gi.g,n=gi.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Ka);const i=vo(Fn.h,Ka.h,e),n=vo(Fn.s,Ka.s,e),a=vo(Fn.l,Ka.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gi=new Xt;Xt.NAMES=Dd;class Fc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new Fc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oa extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Xi=new Z,un=new Z,To=new Z,fn=new Z,_s=new Z,Ss=new Z,kl=new Z,Eo=new Z,Ao=new Z,Ro=new Z,Co=new Ee,Po=new Ee,Lo=new Ee;class Oi{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Xi.subVectors(t,e),n.cross(Xi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Xi.subVectors(n,e),un.subVectors(i,e),To.subVectors(t,e);const r=Xi.dot(Xi),o=Xi.dot(un),c=Xi.dot(To),l=un.dot(un),d=un.dot(To),h=r*l-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,p=(r*d-o*c)*u;return a.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,n,a,r,o,c){return this.getBarycoord(t,e,i,n,fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,fn.x),c.addScaledVector(r,fn.y),c.addScaledVector(o,fn.z),c)}static getInterpolatedAttribute(t,e,i,n,a,r){return Co.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Co.fromBufferAttribute(t,e),Po.fromBufferAttribute(t,i),Lo.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Co,a.x),r.addScaledVector(Po,a.y),r.addScaledVector(Lo,a.z),r}static isFrontFacing(t,e,i,n){return Xi.subVectors(i,e),un.subVectors(t,e),Xi.cross(un).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Xi.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Oi.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;_s.subVectors(n,i),Ss.subVectors(a,i),Eo.subVectors(t,i);const c=_s.dot(Eo),l=Ss.dot(Eo);if(c<=0&&l<=0)return e.copy(i);Ao.subVectors(t,n);const d=_s.dot(Ao),h=Ss.dot(Ao);if(d>=0&&h<=d)return e.copy(n);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return r=c/(c-d),e.copy(i).addScaledVector(_s,r);Ro.subVectors(t,a);const f=_s.dot(Ro),p=Ss.dot(Ro);if(p>=0&&f<=p)return e.copy(a);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Ss,o);const g=d*p-f*h;if(g<=0&&h-d>=0&&f-p>=0)return kl.subVectors(a,n),o=(h-d)/(h-d+(f-p)),e.copy(n).addScaledVector(kl,o);const m=1/(g+v+u);return r=v*m,o=u*m,e.copy(i).addScaledVector(_s,r).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class jn{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,qi):qi.fromBufferAttribute(a,r),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Za.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Za.copy(i.boundingBox)),Za.applyMatrix4(t.matrixWorld),this.union(Za)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),ja.subVectors(this.max,oa),ws.subVectors(t.a,oa),Ts.subVectors(t.b,oa),Es.subVectors(t.c,oa),Nn.subVectors(Ts,ws),kn.subVectors(Es,Ts),is.subVectors(ws,Es);let e=[0,-Nn.z,Nn.y,0,-kn.z,kn.y,0,-is.z,is.y,Nn.z,0,-Nn.x,kn.z,0,-kn.x,is.z,0,-is.x,-Nn.y,Nn.x,0,-kn.y,kn.x,0,-is.y,is.x,0];return!Do(e,ws,Ts,Es,ja)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,ws,Ts,Es,ja))?!1:(Ja.crossVectors(Nn,kn),e=[Ja.x,Ja.y,Ja.z],Do(e,ws,Ts,Es,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const pn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],qi=new Z,Za=new jn,ws=new Z,Ts=new Z,Es=new Z,Nn=new Z,kn=new Z,is=new Z,oa=new Z,ja=new Z,Ja=new Z,ns=new Z;function Do(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){ns.fromArray(s,a);const o=n.x*Math.abs(ns.x)+n.y*Math.abs(ns.y)+n.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),d=i.dot(ns);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Qe=new Z,Qa=new re;let Af=0;class We extends vs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):ff(t,this.array)}}class Id extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Fd extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Xe extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Rf=new jn,ca=new Z,Io=new Z;class Rn{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Rf.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);const e=ca.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ca,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(Io)),this.expandByPoint(ca.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Cf=0;const Ni=new Vt,Fo=new ei,As=new Z,Di=new jn,la=new jn,oi=new Z;class ci extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rf(t)?Fd:Id)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ne().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Xe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Di.setFromBufferAttribute(a),this.morphTargetsRelative?(oi.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(oi),oi.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(oi)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];la.setFromBufferAttribute(o),this.morphTargetsRelative?(oi.addVectors(Di.min,la.min),Di.expandByPoint(oi),oi.addVectors(Di.max,la.max),Di.expandByPoint(oi)):(Di.expandByPoint(la.min),Di.expandByPoint(la.max))}Di.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)oi.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(oi));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)oi.fromBufferAttribute(o,l),c&&(As.fromBufferAttribute(t,l),oi.add(As)),n=Math.max(n,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new Z,c[R]=new Z;const d=new Z,h=new Z,u=new Z,f=new re,p=new re,v=new re,g=new Z,m=new Z;function y(R,E,F){l[R]=l[E]=l[F]=1,d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,F),f.fromBufferAttribute(a,R),p.fromBufferAttribute(a,E),v.fromBufferAttribute(a,F),h.sub(d),u.sub(d),p.sub(f),v.sub(f);const N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(N),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(N),o[R].add(g),o[E].add(g),o[F].add(g),c[R].add(m),c[E].add(m),c[F].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,E=x.length;R<E;++R){const F=x[R],N=F.start,G=F.count;for(let I=N,U=N+G;I<U;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const _=new Z,S=new Z,T=new Z,M=new Z;function w(R){T.fromBufferAttribute(n,R),M.copy(T);const E=o[R];_.copy(E),_.sub(T.multiplyScalar(T.dot(E))).normalize(),S.crossVectors(M,E);const N=S.dot(c[R])<0?-1:1;r.setXYZW(R,_.x,_.y,_.z,N)}for(let R=0,E=i.count;R<E;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new Z,a=new Z,r=new Z,o=new Z,c=new Z,l=new Z,d=new Z,h=new Z;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),d.subVectors(r,a),h.subVectors(n,a),d.cross(h),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,a),h.subVectors(n,a),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let m=0;m<d;m++)u[p++]=l[f++]}return new We(u,d,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ci,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(n[c]=d,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const l in n){const d=n[l];this.setAttribute(l,d.clone(e))}const a=t.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const No=new Z,Pf=new Z,Lf=new ne;class Hn{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=No.subVectors(i,e).cross(Pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(No),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Lf.getNormalMatrix(t),n=this.coplanarPoint(No).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Df=0;class Jn extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const mn=new Z,ko=new Z,tr=new Z,er=new Z;class Ga{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ko.copy(t).add(e).multiplyScalar(.5),tr.copy(e).sub(t).normalize(),er.copy(this.origin).sub(ko);const a=t.distanceTo(e)*.5,r=-this.direction.dot(tr),o=er.dot(this.direction),c=-er.dot(tr),l=er.lengthSq(),d=Math.abs(1-r*r);let h,u,f,p;if(d>0)if(h=r*c-o,u=r*o-c,p=a*d,h>=0)if(u>=-p)if(u<=p){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*o)+u*(r*h+u+2*c)+l}else u=a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-r*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(h=Math.max(0,-(r*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+u*(u+2*c)+l);else u=r>0?-a:a,h=Math.max(0,-(r*u+o)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(ko).addScaledVector(tr,u),f}intersectSphere(t,e){if(t.radius<0)return null;mn.subVectors(t.center,this.origin);const i=mn.dot(this.direction),n=mn.dot(mn)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),d>=0?(a=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(a=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,i,n,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=t.x-r.x,u=t.y-r.y,f=t.z-r.z,p=e.x-r.x,v=e.y-r.y,g=e.z-r.z,m=i.x-r.x,y=i.y-r.y,x=i.z-r.z,_=Math.abs(c),S=Math.abs(l),T=Math.abs(d);let M,w,R,E,F,N,G,I,U,D,B,P;if(_>=S&&_>=T?(R=c,N=h,U=p,P=m,c>=0?(M=l,w=d,E=u,F=f,G=v,I=g,D=y,B=x):(M=d,w=l,E=f,F=u,G=g,I=v,D=x,B=y)):S>=T?(R=l,N=u,U=v,P=y,l>=0?(M=d,w=c,E=f,F=h,G=g,I=p,D=x,B=m):(M=c,w=d,E=h,F=f,G=p,I=g,D=m,B=x)):(R=d,N=f,U=g,P=x,d>=0?(M=c,w=l,E=h,F=u,G=p,I=v,D=m,B=y):(M=l,w=c,E=u,F=h,G=v,I=p,D=y,B=m)),R===0)return null;const k=M/R,z=w/R,W=1/R,X=E-k*N,nt=F-z*N,H=G-k*U,K=I-z*U,lt=D-k*P,ot=B-z*P,at=lt*K-ot*H,dt=X*ot-nt*lt,ft=H*nt-K*X;if(n){if(at<0||dt<0||ft<0)return null}else if((at<0||dt<0||ft<0)&&(at>0||dt>0||ft>0))return null;const rt=at+dt+ft;if(rt===0)return null;const yt=W*(at*N+dt*U+ft*P);return(rt>0?yt<0:yt>0)?null:this.at(yt/rt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nc extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ul=new Vt,ss=new Ga,ir=new Rn,zl=new Z,nr=new Z,sr=new Z,ar=new Z,Uo=new Z,rr=new Z,Bl=new Z,or=new Z;class Oe extends ei{constructor(t=new ci,e=new Nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){rr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],h=a[c];d!==0&&(Uo.fromBufferAttribute(h,t),r?rr.addScaledVector(Uo,d):rr.addScaledVector(Uo.sub(e),d))}e.add(rr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere),ir.applyMatrix4(a),ss.copy(t.ray).recast(t.near),!(ir.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ir,zl)===null||ss.origin.distanceToSquared(zl)>(t.far-t.near)**2))&&(Ul.copy(a).invert(),ss.copy(t.ray).applyMatrix4(Ul),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=x;_<S;_+=3){const T=o.getX(_),M=o.getX(_+1),w=o.getX(_+2);n=cr(this,m,t,i,l,d,h,T,M,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);n=cr(this,r,t,i,l,d,h,y,x,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,S=x;_<S;_+=3){const T=_,M=_+1,w=_+2;n=cr(this,m,t,i,l,d,h,T,M,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const y=g,x=g+1,_=g+2;n=cr(this,r,t,i,l,d,h,y,x,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function If(s,t,e,i,n,a,r,o){let c;if(t.side===1?c=i.intersectTriangle(r,a,n,!0,o):c=i.intersectTriangle(n,a,r,t.side===0,o),c===null)return null;or.copy(o),or.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(or);return l<e.near||l>e.far?null:{distance:l,point:or.clone(),object:s}}function cr(s,t,e,i,n,a,r,o,c,l){s.getVertexPosition(o,nr),s.getVertexPosition(c,sr),s.getVertexPosition(l,ar);const d=If(s,t,e,i,nr,sr,ar,Bl);if(d){const h=new Z;Oi.getBarycoord(Bl,nr,sr,ar,h),n&&(d.uv=Oi.getInterpolatedAttribute(n,o,c,l,h,new re)),a&&(d.uv1=Oi.getInterpolatedAttribute(a,o,c,l,h,new re)),r&&(d.normal=Oi.getInterpolatedAttribute(r,o,c,l,h,new Z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new Z,materialIndex:0};Oi.getNormal(nr,sr,ar,u.normal),d.face=u,d.barycoord=h}return d}const ha=new Ee,Ol=new Ee,Gl=new Ee,Ff=new Ee,Hl=new Vt,lr=new Z,zo=new Rn,Vl=new Vt,Bo=new Ga;class Nf extends Oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_l,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,lr),this.boundingBox.expandByPoint(lr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,lr),this.boundingSphere.expandByPoint(lr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),t.ray.intersectsSphere(zo)!==!1&&(Vl.copy(n).invert(),Bo.copy(t.ray).applyMatrix4(Vl),!(this.boundingBox!==null&&Bo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Bo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ee,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===_l?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===af?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;Ol.fromBufferAttribute(n.attributes.skinIndex,t),Gl.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(ha.copy(e),e.set(0,0,0,0)):(ha.set(e.x,e.y,e.z,1),e.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=Gl.getComponent(a);if(r!==0){const o=Ol.getComponent(a);Hl.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Ff.copy(ha).applyMatrix4(Hl),r)}}return e.isVector4&&(e.w=ha.w),e.applyMatrix4(this.bindMatrixInverse)}}class Nd extends ei{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zs extends hi{constructor(t=null,e=1,i=1,n,a,r,o,c,l=1003,d=1003,h,u){super(null,r,o,c,l,d,n,a,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Wl=new Vt,kf=new Vt;class kc{constructor(t=[],e=[]){this.uuid=ia(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Vt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:kf;Wl.multiplyMatrices(o,e[a]),Wl.toArray(i,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new kc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Zs(e,t,t,1023,1015);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const a=t.bones[i];let r=e[a];r===void 0&&(Zt("Skeleton: No bone found with UUID:",a),r=new Nd),this.bones.push(r),this.boneInverses.push(new Vt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,a=e.length;n<a;n++){const r=e[n];t.bones.push(r.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class Hr extends We{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Rs=new Vt,Xl=new Vt,hr=[],ql=new jn,Uf=new Vt,da=new Oe,ua=new Rn;class Ws extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Uf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),ql.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rs),ua.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),t.ray.intersectsSphere(ua)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Rs),Xl.multiplyMatrices(i,Rs),da.matrixWorld=Xl,da.raycast(t,hr);for(let r=0,o=hr.length;r<o;r++){const c=hr[r];c.instanceId=a,c.object=this,e.push(c)}hr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zs(new Float32Array(n*this.count),n,this.count,1028,1015));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=n*t;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Rn,zf=new re(.5,.5),dr=new Z;class La{constructor(t=new Hn,e=new Hn,i=new Hn,n=new Hn,a=new Hn,r=new Hn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const n=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],d=a[4],h=a[5],u=a[6],f=a[7],p=a[8],v=a[9],g=a[10],m=a[11],y=a[12],x=a[13],_=a[14],S=a[15];if(n[0].setComponents(l-r,f-d,m-p,S-y).normalize(),n[1].setComponents(l+r,f+d,m+p,S+y).normalize(),n[2].setComponents(l+o,f+h,m+v,S+x).normalize(),n[3].setComponents(l-o,f-h,m-v,S-x).normalize(),i)n[4].setComponents(c,u,g,_).normalize(),n[5].setComponents(l-c,f-u,m-g,S-_).normalize();else if(n[4].setComponents(l-c,f-u,m-g,S-_).normalize(),e===2e3)n[5].setComponents(l+c,f+u,m+g,S+_).normalize();else if(e===2001)n[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);const e=zf.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(dr.x=n.normal.x>0?t.max.x:t.min.x,dr.y=n.normal.y>0?t.max.y:t.min.y,dr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yl=new Vt;class Uc{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const a=e[n];Yl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new La),i[n].setFromProjectionMatrix(Yl,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new La),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Uc().copy(this)}}class Bf extends Jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vr=new Z,Wr=new Z,$l=new Vt,fa=new Ga,ur=new Rn,Oo=new Z,Kl=new Z;class Of extends ei{constructor(t=new ci,e=new Bf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)Vr.fromBufferAttribute(e,n-1),Wr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Vr.distanceTo(Wr);t.setAttribute("lineDistance",new Xe(i,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ur.copy(i.boundingSphere),ur.applyMatrix4(n),ur.radius+=a,t.ray.intersectsSphere(ur)===!1)return;$l.copy(n).invert(),fa.copy(t.ray).applyMatrix4($l);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=l){const m=d.getX(v),y=d.getX(v+1),x=fr(this,t,fa,c,m,y,v);x&&e.push(x)}if(this.isLineLoop){const v=d.getX(p-1),g=d.getX(f),m=fr(this,t,fa,c,v,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=l){const m=fr(this,t,fa,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=fr(this,t,fa,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function fr(s,t,e,i,n,a,r){const o=s.geometry.attributes.position;if(Vr.fromBufferAttribute(o,n),Wr.fromBufferAttribute(o,a),e.distanceSqToSegment(Vr,Wr,Oo,Kl)>i)return;Oo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Oo);if(!(l<t.near||l>t.far))return{distance:l,point:Kl.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Zl=new Z,jl=new Z;class Gf extends Of{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Zl.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Zl.distanceTo(jl);t.setAttribute("lineDistance",new Xe(i,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hf extends Jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jl=new Vt,hc=new Ga,pr=new Rn,mr=new Z;class Vf extends ei{constructor(t=new ci,e=new Hf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(n),pr.radius+=a,t.ray.intersectsSphere(pr)===!1)return;Jl.copy(n).invert(),hc.copy(t.ray).applyMatrix4(Jl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=u,v=f;p<v;p++){const g=l.getX(p);mr.fromBufferAttribute(h,g),Ql(mr,g,c,n,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let p=u,v=f;p<v;p++)mr.fromBufferAttribute(h,p),Ql(mr,p,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ql(s,t,e,i,n,a,r){const o=hc.distanceSqToPoint(s);if(o<e){const c=new Z;hc.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class kd extends hi{constructor(t=[],e=301,i,n,a,r,o,c,l,d){super(t,e,i,n,a,r,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fs extends hi{constructor(t,e,i=1014,n,a,r,o=1003,c=1003,l,d=1026,h=1){if(d!==1026&&d!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,n,a,r,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ud extends fs{constructor(t,e=1014,i=301,n,a,r=1003,o=1003,c,l=1026){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,n,a,r,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class zd extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ps extends ci{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,r,a,0),p("z","y","x",1,-1,i,e,-t,r,a,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,a,4),p("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(h,2));function p(v,g,m,y,x,_,S,T,M,w,R){const E=_/M,F=S/w,N=_/2,G=S/2,I=T/2,U=M+1,D=w+1;let B=0,P=0;const k=new Z;for(let z=0;z<D;z++){const W=z*F-G;for(let X=0;X<U;X++){const nt=X*E-N;k[v]=nt*y,k[g]=W*x,k[m]=I,l.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[m]=T>0?1:-1,d.push(k.x,k.y,k.z),h.push(X/M),h.push(1-z/w),B+=1}}for(let z=0;z<w;z++)for(let W=0;W<M;W++){const X=u+W+U*z,nt=u+W+U*(z+1),H=u+(W+1)+U*(z+1),K=u+(W+1)+U*z;c.push(X,nt,K),c.push(nt,H,K),P+=6}o.addGroup(f,P,R),f+=P,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class zc extends ci{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),l(i),d(),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(a.slice(),3)),this.setAttribute("uv",new Xe(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new Z,_=new Z,S=new Z;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],_),f(e[T+2],S),c(x,_,S,y)}function c(y,x,_,S){const T=S+1,M=[];for(let w=0;w<=T;w++){M[w]=[];const R=y.clone().lerp(_,w/T),E=x.clone().lerp(_,w/T),F=T-w;for(let N=0;N<=F;N++)N===0&&w===T?M[w][N]=R:M[w][N]=R.clone().lerp(E,N/F)}for(let w=0;w<T;w++)for(let R=0;R<2*(T-w)-1;R++){const E=Math.floor(R/2);R%2===0?(u(M[w][E+1]),u(M[w+1][E]),u(M[w][E])):(u(M[w][E+1]),u(M[w+1][E+1]),u(M[w+1][E]))}}function l(y){const x=new Z;for(let _=0;_<a.length;_+=3)x.x=a[_+0],x.y=a[_+1],x.z=a[_+2],x.normalize().multiplyScalar(y),a[_+0]=x.x,a[_+1]=x.y,a[_+2]=x.z}function d(){const y=new Z;for(let x=0;x<a.length;x+=3){y.x=a[x+0],y.y=a[x+1],y.z=a[x+2];const _=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;r.push(_,1-S)}p(),h()}function h(){for(let y=0;y<r.length;y+=6){const x=r[y+0],_=r[y+2],S=r[y+4],T=Math.max(x,_,S),M=Math.min(x,_,S);T>.9&&M<.1&&(x<.2&&(r[y+0]+=1),_<.2&&(r[y+2]+=1),S<.2&&(r[y+4]+=1))}}function u(y){a.push(y.x,y.y,y.z)}function f(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function p(){const y=new Z,x=new Z,_=new Z,S=new Z,T=new re,M=new re,w=new re;for(let R=0,E=0;R<a.length;R+=9,E+=6){y.set(a[R+0],a[R+1],a[R+2]),x.set(a[R+3],a[R+4],a[R+5]),_.set(a[R+6],a[R+7],a[R+8]),T.set(r[E+0],r[E+1]),M.set(r[E+2],r[E+3]),w.set(r[E+4],r[E+5]),S.copy(y).add(x).add(_).divideScalar(3);const F=g(S);v(T,E+0,y,F),v(M,E+2,x,F),v(w,E+4,_,F)}}function v(y,x,_,S){S<0&&y.x===1&&(r[x]=y.x-1),_.x===0&&_.z===0&&(r[x]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.vertices,t.indices,t.radius,t.detail)}}class Bc extends zc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bc(t.radius,t.detail)}}class Cn extends ci{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,h=t/o,u=e/c,f=[],p=[],v=[],g=[];for(let m=0;m<d;m++){const y=m*u-r;for(let x=0;x<l;x++){const _=x*h-a;p.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){const x=y+l*m,_=y+l*(m+1),S=y+1+l*(m+1),T=y+1+l*m;f.push(x,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pn extends ci{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const d=[],h=new Z,u=new Z,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const y=[],x=m/i,_=r+x*o,S=t*Math.cos(_),T=Math.sqrt(t*t-S*S);let M=0;m===0&&r===0?M=.5/e:m===i&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){const R=w/e,E=n+R*a;h.x=-T*Math.cos(E),h.y=S,h.z=T*Math.sin(E),p.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(R+M,1-x),y.push(l++)}d.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){const x=d[m][y+1],_=d[m][y],S=d[m+1][y],T=d[m+1][y+1];(m!==0||r>0)&&f.push(x,_,T),(m!==i-1||c<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function js(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(th(n))n.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(th(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();t[e][i]=a}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Si(s){const t={};for(let e=0;e<s.length;e++){const i=js(s[e]);for(const n in i)t[n]=i[n]}return t}function th(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Wf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Od={clone:js,merge:Si};var Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(n.value);break;case"v2":this.uniforms[i].value=new re().fromArray(n.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Yf extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Pe extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mn extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Oc extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $f extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hs={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(eh(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!eh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function eh(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Kf{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&n.onStart!==void 0&&n.onStart(d,r,o),a=!0},this.itemEnd=function(d){r++,n.onProgress!==void 0&&n.onProgress(d,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Zf=new Kf;class io{constructor(t){this.manager=t!==void 0?t:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}io.DEFAULT_MATERIAL_NAME="__DEFAULT";const Cs=new WeakMap;class jf extends io{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=hs.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let h=Cs.get(r);h===void 0&&(h=[],Cs.set(r,h)),h.push({onLoad:e,onError:n})}return r}const o=Pa("img");function c(){d(),e&&e(this);const h=Cs.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Cs.delete(this),a.manager.itemEnd(t)}function l(h){d(),n&&n(h),hs.remove(`image:${t}`);const u=Cs.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(h)}Cs.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hs.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Jf extends io{constructor(t){super(t)}load(t,e,i,n){const a=new hi,r=new jf(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class Gd extends ei{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class no extends Gd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Go=new Vt,ih=new Z,nh=new Z;class Qf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Go,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,c=n?n.x/a.x:0,l=n?n.y/a.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const gr=new Z,vr=new ze,sn=new Z;let Hd=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gr,vr,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,vr,sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(gr,vr,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gr,vr,sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Un=new Z,sh=new re,ah=new re;class Bi extends Hd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Un.x,Un.y).multiplyScalar(-t/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-t/Un.z)}getViewSize(t,e){return this.getViewBounds(t,sh,ah),e.subVectors(ah,sh)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(go*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*n/c,e-=r.offsetY*i/l,n*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class na extends Hd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class t0 extends Qf{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Js extends Gd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new t0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class e0 extends ci{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ho=new WeakMap;class i0 extends io{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=hs.get(`image-bitmap:${t}`);if(r!==void 0){if(a.manager.itemStart(t),r.then){r.then(l=>{Ho.has(r)===!0?(n&&n(Ho.get(r)),a.manager.itemError(t),a.manager.itemEnd(t)):(e&&e(l),a.manager.itemEnd(t))});return}setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return hs.add(`image-bitmap:${t}`,l),e&&e(l),a.manager.itemEnd(t),l}).catch(function(l){n&&n(l),Ho.set(c,l),hs.remove(`image-bitmap:${t}`),a.manager.itemError(t),a.manager.itemEnd(t)});hs.add(`image-bitmap:${t}`,c),a.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ps=-90,Ls=1;class dc extends ei{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Bi(Ps,Ls,t,e);n.layers=this.layers,this.add(n);const a=new Bi(Ps,Ls,t,e);a.layers=this.layers,this.add(a);const r=new Bi(Ps,Ls,t,e);r.layers=this.layers,this.add(r);const o=new Bi(Ps,Ls,t,e);o.layers=this.layers,this.add(o);const c=new Bi(Ps,Ls,t,e);c.layers=this.layers,this.add(c);const l=new Bi(Ps,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class n0 extends Bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Gc{constructor(t){this.value=t}clone(){return new Gc(this.value.clone===void 0?this.value:this.value.clone())}}const rh=new Vt;class s0{constructor(t,e,i=0,n=1/0){this.ray=new Ga(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):we("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rh),this}intersectObject(t,e=!0,i=[]){return uc(t,this,i,e),i.sort(oh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)uc(t[n],this,i,e);return i.sort(oh),i}}function oh(s,t){return s.distance-t.distance}function uc(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)uc(a[r],t,e,!0)}}function ch(s,t,e,i){const n=a0(i);switch(e){case 1021:return s*t;case 1028:return s*t/n.components*n.byteLength;case 1029:return s*t/n.components*n.byteLength;case 1030:return s*t*2/n.components*n.byteLength;case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case 1023:return s*t*4/n.components*n.byteLength;case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a0(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vd(){let s=null,t=!1,e=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function r0(s){const t=new WeakMap;function e(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,d);else{h.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<h.length;f++){const p=h[u],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,p=h.length;f<p;f++){const v=h[f];s.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:r}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,np=`PhysicalMaterial material;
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
#endif`,sp=`uniform sampler2D dfgLUT;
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
}`,ap=`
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform float backgroundBlurriness;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,_m=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Um=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:o0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:d0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:v0,beginnormal_vertex:y0,bsdfs:x0,iridescence_fragment:b0,bumpmap_pars_fragment:M0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:E0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:P0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:I0,emissivemap_fragment:F0,emissivemap_pars_fragment:N0,colorspace_fragment:k0,colorspace_pars_fragment:U0,envmap_fragment:z0,envmap_common_pars_fragment:B0,envmap_pars_fragment:O0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:J0,envmap_vertex:H0,fog_vertex:V0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:$0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Z0,lights_pars_begin:j0,lights_toon_fragment:Q0,lights_toon_pars_fragment:tp,lights_phong_fragment:ep,lights_phong_pars_fragment:ip,lights_physical_fragment:np,lights_physical_pars_fragment:sp,lights_fragment_begin:ap,lights_fragment_maps:rp,lights_fragment_end:op,lightprobes_pars_fragment:cp,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:up,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:yp,morphinstance_vertex:xp,morphcolor_vertex:bp,morphnormal_vertex:Mp,morphtarget_pars_vertex:_p,morphtarget_vertex:Sp,normal_fragment_begin:wp,normal_fragment_maps:Tp,normal_pars_fragment:Ep,normal_pars_vertex:Ap,normal_vertex:Rp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Ip,opaque_fragment:Fp,packing:Np,premultiplied_alpha_fragment:kp,project_vertex:Up,dithering_fragment:zp,dithering_pars_fragment:Bp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:$p,skinnormal_vertex:Kp,specularmap_fragment:Zp,specularmap_pars_fragment:jp,tonemapping_fragment:Jp,tonemapping_pars_fragment:Qp,transmission_fragment:tm,transmission_pars_fragment:em,uv_pars_fragment:im,uv_pars_vertex:nm,uv_vertex:sm,worldpos_vertex:am,background_vert:rm,background_frag:om,backgroundCube_vert:cm,backgroundCube_frag:lm,cube_vert:hm,cube_frag:dm,depth_vert:um,depth_frag:fm,distance_vert:pm,distance_frag:mm,equirect_vert:gm,equirect_frag:vm,linedashed_vert:ym,linedashed_frag:xm,meshbasic_vert:bm,meshbasic_frag:Mm,meshlambert_vert:_m,meshlambert_frag:Sm,meshmatcap_vert:wm,meshmatcap_frag:Tm,meshnormal_vert:Em,meshnormal_frag:Am,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Im,points_vert:Fm,points_frag:Nm,shadow_vert:km,shadow_frag:Um,sprite_vert:zm,sprite_frag:Bm},Rt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},on={basic:{uniforms:Si([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Si([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Si([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Si([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Si([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Si([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Si([Rt.points,Rt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Si([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Si([Rt.common,Rt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Si([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Si([Rt.sprite,Rt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Si([Rt.common,Rt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Si([Rt.lights,Rt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};on.physical={uniforms:Si([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const yr={r:0,b:0,g:0},Om=new Vt,Wd=new ne;Wd.set(-1,0,0,0,1,0,0,0,1);function Gm(s,t,e,i,n,a){const r=new Xt(0);let o=n===!0?0:1,c,l,d=null,h=0,u=null;function f(y){let x=y.isScene===!0?y.background:null;if(x&&x.isTexture){const _=y.backgroundBlurriness>0;x=t.get(x,_)}return x}function p(y){let x=!1;const _=f(y);_===null?g(r,o):_&&_.isColor&&(g(_,1),x=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,x){const _=f(x);_&&_.isCubeTexture?(l===void 0&&(l=new Oe(new ps(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:js(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wd),l.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ne,(d!==_||h!==_.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=_,h=_.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Oe(new Cn(2,2),new ui({name:"BackgroundMaterial",uniforms:js(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=xe.getTransfer(_.colorSpace)!==Ne,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||h!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,h=_.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,x){y.getRGB(yr,Bd(s)),e.buffers.color.setClear(yr.r,yr.g,yr.b,x,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,x=1){r.set(y),o=x,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(r,o)},render:p,addToRenderList:v,dispose:m}}function Hm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(F,N,G,I,U){let D=!1;const B=h(F,I,G,N);a!==B&&(a=B,l(a.object)),D=f(F,I,G,U),D&&p(F,I,G,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,_(F,N,G,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function l(F){return s.bindVertexArray(F)}function d(F){return s.deleteVertexArray(F)}function h(F,N,G,I){const U=I.wireframe===!0;let D=i[N.id];D===void 0&&(D={},i[N.id]=D);const B=F.isInstancedMesh===!0?F.id:0;let P=D[B];P===void 0&&(P={},D[B]=P);let k=P[G.id];k===void 0&&(k={},P[G.id]=k);let z=k[U];return z===void 0&&(z=u(c()),k[U]=z),z}function u(F){const N=[],G=[],I=[];for(let U=0;U<e;U++)N[U]=0,G[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:I,object:F,attributes:{},index:null}}function f(F,N,G,I){const U=a.attributes,D=N.attributes;let B=0;const P=G.getAttributes();for(const k in P)if(P[k].location>=0){const W=U[k];let X=D[k];if(X===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(X=F.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;B++}return a.attributesNum!==B||a.index!==I}function p(F,N,G,I){const U={},D=N.attributes;let B=0;const P=G.getAttributes();for(const k in P)if(P[k].location>=0){let W=D[k];W===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(W=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(W=F.instanceColor));const X={};X.attribute=W,W&&W.data&&(X.data=W.data),U[k]=X,B++}a.attributes=U,a.attributesNum=B,a.index=I}function v(){const F=a.newAttributes;for(let N=0,G=F.length;N<G;N++)F[N]=0}function g(F){m(F,0)}function m(F,N){const G=a.newAttributes,I=a.enabledAttributes,U=a.attributeDivisors;G[F]=1,I[F]===0&&(s.enableVertexAttribArray(F),I[F]=1),U[F]!==N&&(s.vertexAttribDivisor(F,N),U[F]=N)}function y(){const F=a.newAttributes,N=a.enabledAttributes;for(let G=0,I=N.length;G<I;G++)N[G]!==F[G]&&(s.disableVertexAttribArray(G),N[G]=0)}function x(F,N,G,I,U,D,B){B===!0?s.vertexAttribIPointer(F,N,G,U,D):s.vertexAttribPointer(F,N,G,I,U,D)}function _(F,N,G,I){v();const U=I.attributes,D=G.getAttributes(),B=N.defaultAttributeValues;for(const P in D){const k=D[P];if(k.location>=0){let z=U[P];if(z===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&(z=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&(z=F.instanceColor)),z!==void 0){const W=z.normalized,X=z.itemSize,nt=t.get(z);if(nt===void 0)continue;const H=nt.buffer,K=nt.type,lt=nt.bytesPerElement,ot=K===s.INT||K===s.UNSIGNED_INT||z.gpuType===1013;if(z.isInterleavedBufferAttribute){const at=z.data,dt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ft=z.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt,at.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt);s.bindBuffer(s.ARRAY_BUFFER,H);for(let rt=0;rt<k.locationSize;rt++)x(k.location+rt,X/k.locationSize,K,W,dt*lt,(ft+X/k.locationSize*rt)*lt,ot)}else{if(z.isInstancedBufferAttribute){for(let at=0;at<k.locationSize;at++)m(k.location+at,z.meshPerAttribute);F.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let at=0;at<k.locationSize;at++)g(k.location+at);s.bindBuffer(s.ARRAY_BUFFER,H);for(let at=0;at<k.locationSize;at++)x(k.location+at,X/k.locationSize,K,W,X*lt,X/k.locationSize*at*lt,ot)}}else if(B!==void 0){const W=B[P];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(k.location,W);break;case 3:s.vertexAttrib3fv(k.location,W);break;case 4:s.vertexAttrib4fv(k.location,W);break;default:s.vertexAttrib1fv(k.location,W)}}}}y()}function S(){R();for(const F in i){const N=i[F];for(const G in N){const I=N[G];for(const U in I){const D=I[U];for(const B in D)d(D[B].object),delete D[B];delete I[U]}}delete i[F]}}function T(F){if(i[F.id]===void 0)return;const N=i[F.id];for(const G in N){const I=N[G];for(const U in I){const D=I[U];for(const B in D)d(D[B].object),delete D[B];delete I[U]}}delete i[F.id]}function M(F){for(const N in i){const G=i[N];for(const I in G){const U=G[I];if(U[F.id]===void 0)continue;const D=U[F.id];for(const B in D)d(D[B].object),delete D[B];delete U[F.id]}}}function w(F){for(const N in i){const G=i[N],I=F.isInstancedMesh===!0?F.id:0,U=G[I];if(U!==void 0){for(const D in U){const B=U[D];for(const P in B)d(B[P].object),delete B[P];delete U[D]}delete G[I],Object.keys(G).length===0&&delete i[N]}}}function R(){E(),r=!0,a!==n&&(a=n,l(a.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Vm(s,t,e){let i;function n(c){i=c}function a(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function r(c,l,d){d!==0&&(s.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];e.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Wm(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(M){return!(M!==1023&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const w=M===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==1009&&M!==1015&&!w&&i.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(Zt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,maxSamples:S,samples:T}}function Xm(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new Hn,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!n||p===null||p.length===0||a&&!g)a?d(null):l();else{const y=a?0:i,x=y*4;let _=m.clippingState||null;c.value=_,_=d(p,u,x,f);for(let S=0;S!==x;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,_=f;x!==v;++x,_+=4)r.copy(h[x]).applyMatrix4(y,o),r.normal.toArray(g,_),g[_+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class Hc extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new kd(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ps(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=e;const r=new Oe(n,a),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new dc(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const lh=256,qm=3,Ym=20,Xd=256,qd=16,$m=3,Km=new Z,Zm=new Xt;class Xr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dc(1,10,null),this._boxMesh=new Oe(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=Km}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Zm));const g=new dc(i,n,d);return g.position.copy(o),g.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lh,df(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?lh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=hh(t,!1,!1),i=Math.log2(t)-qm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jm(),this._integrationMaterial=Jm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/qd);for(let r=0;r<=i;r++){const o=Xr.lodToRoughness(r,i);if(r>i-$m)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qm());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(a,0,i)}}function hh(s,t,e){return new Hc(s,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:Or,depthBuffer:e})}function Ha(s,t,e){return new ui({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function jm(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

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
	`)}function Jm(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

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
	`)}function Qm(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ym}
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
	`)}function dh(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uh(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===303||f===304)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Hc(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===303||f===304,v=f===301||f===302;if(p||v){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Xr(s)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const y=u.image;return p&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new Xr(s)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,f){return f===303?u.mapping=301:f===304&&(u.mapping=302),u}function c(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function eg(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Rr("WebGLRenderer: "+i+" extension not supported."),n}}}function ig(s,t,e,i){const n={},a=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],r.unregister(p);const v=a.get(p);v&&(t.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function d(p){const v=p.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function h(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=v!==null?v.array.length:g.array.length/3-1,x=g.count>=65535?Fd:Id,_=new x(Math.ceil(y/3)*6,1),S=_.array;if(v!==null){const M=v.array;m=v.version;for(let w=0,R=0;w<y;w+=3){const E=M[w+0],F=M[w+1],N=M[w+2];S[R++]=E,S[R++]=F,S[R++]=F,S[R++]=N,S[R++]=N,S[R++]=E}}else{m=g.version;for(let M=0,w=0;M<y;M+=3){const R=M+0,E=M+1,F=M+2;S[w++]=R,S[w++]=E,S[w++]=E,S[w++]=F,S[w++]=F,S[w++]=R}}_.version=m;const T=a.get(p);T&&t.remove(T),a.set(p,_)}function u(p){const v=a.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&h(p)}else h(p);return a.get(p)}function f(){for(const p in n){const v=n[p].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function ng(s,t,e){let i;function n(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function c(h,u){s.drawElements(i,u,a,h*r),e.update(u,i,1)}function l(h,u,f){f!==0&&(s.drawElementsInstanced(i,u,a,h*r,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function sg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:we("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ag(s,t,e){const i=new WeakMap,n=new Ee;function a(r,o,c){const l=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let E=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var f=E;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;p===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let S=o.attributes.position.count*_,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const M=new Float32Array(S*T*4*h),w=new Ld(M,S,T,h);w.type=1015,w.needsUpdate=!0;const R=_*4;for(let F=0;F<h;F++){const N=m[F],G=y[F],I=x[F],U=S*T*4*F;for(let D=0;D<N.count;D++){const B=D*R;p===!0&&(n.fromBufferAttribute(N,D),M[U+B+0]=n.x,M[U+B+1]=n.y,M[U+B+2]=n.z,M[U+B+3]=0),v===!0&&(n.fromBufferAttribute(G,D),M[U+B+4]=n.x,M[U+B+5]=n.y,M[U+B+6]=n.z,M[U+B+7]=0),g===!0&&(n.fromBufferAttribute(I,D),M[U+B+8]=n.x,M[U+B+9]=n.y,M[U+B+10]=n.z,M[U+B+11]=I.itemSize===4?n.w:1)}}u={count:h,texture:w,size:new re(S,T)},i.set(o,u),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function rg(s,t,e,i,n){let a=new WeakMap;function r(l){const d=n.render.frame,h=l.geometry,u=t.get(l,h);if(a.get(u)!==d&&(t.update(u),a.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return u}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const og={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function cg(s,t,e,i,n,a){const r=new Ai(t,e,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new ci;d.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Xe([0,2,0,0,2,0],2));const h=new Yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(d,h),f=new na(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,y=null,x=[],_=!1;this.setSize=function(S,T){r.setSize(S,T),o!==null&&o.setSize(S,T),c!==null&&c.setSize(S,T);for(let M=0;M<x.length;M++){const w=x[M];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){x=S,_=x.length>0&&x[0].isRenderPass===!0;const T=r.width,M=r.height;x.length>0&&o===null&&(o=new Ai(T,M,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new Ai(T,M,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const w=n===!0&&x.some(R=>R.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&l===null&&(l=new fs(T,M),a===!0&&(l.format=1027,l.type=1020)),r.dispose(),r.depthTexture=w?l:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let R=0;R<x.length;R++){const E=x[R];E.setSize&&E.setSize(T,M),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,T){if(g||S.toneMapping===0&&x.length===0)return!1;if(y=T,T!==null){const M=T.width,w=T.height;(r.width!==M||r.height!==w)&&this.setSize(M,w)}return _===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(S,T){S.toneMapping=m,g=!0;let M=r,w=o;for(let R=0;R<x.length;R++){const E=x[R];E.enabled!==!1&&(E.render(S,w,M,T),E.needsSwap!==!1&&(M=w,w=w===o?c:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},xe.getTransfer(p)===Ne&&(h.defines.SRGB_TRANSFER="");const R=og[v];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,S.setRenderTarget(y),S.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const Yd=new hi,$d=new fs(1,1),Kd=new Ud(1),Zd=new Ld,jd=new xf,Jd=new kd,fh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),vh=new Float32Array(4);function sa(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=fh[n];if(a===void 0&&(a=new Float32Array(n),fh[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function ni(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function si(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function so(s,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function lg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function hg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2fv(this.addr,t),si(e,t)}}function dg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;s.uniform3fv(this.addr,t),si(e,t)}}function ug(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4fv(this.addr,t),si(e,t)}}function fg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;vh.set(i),s.uniformMatrix2fv(this.addr,!1,vh),si(e,i)}}function pg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;gh.set(i),s.uniformMatrix3fv(this.addr,!1,gh),si(e,i)}}function mg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ni(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ni(e,i))return;mh.set(i),s.uniformMatrix4fv(this.addr,!1,mh),si(e,i)}}function gg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2iv(this.addr,t),si(e,t)}}function yg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3iv(this.addr,t),si(e,t)}}function xg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4iv(this.addr,t),si(e,t)}}function bg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2uiv(this.addr,t),si(e,t)}}function _g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3uiv(this.addr,t),si(e,t)}}function Sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4uiv(this.addr,t),si(e,t)}}function ao(s){return s.version===0&&(s.compareFunction=519,s.needsUpdate=!0),s}function wg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=ao($d):a=Yd,e.setTexture2D(t||a,n)}function Tg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||jd,n)}function Eg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ao(Kd):a=Jd,e.setTextureCube(t||a,n)}function Ag(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zd,n)}function Rg(s){switch(s){case 5126:return lg;case 35664:return hg;case 35665:return dg;case 35666:return ug;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return xg;case 5125:return bg;case 36294:return Mg;case 36295:return _g;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Cg(s,t){s.uniform1fv(this.addr,t)}function Pg(s,t){const e=sa(t,this.size,2);s.uniform2fv(this.addr,e)}function Lg(s,t){const e=sa(t,this.size,3);s.uniform3fv(this.addr,e)}function Dg(s,t){const e=sa(t,this.size,4);s.uniform4fv(this.addr,e)}function Ig(s,t){const e=sa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Fg(s,t){const e=sa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ng(s,t){const e=sa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function kg(s,t){s.uniform1iv(this.addr,t)}function Ug(s,t){s.uniform2iv(this.addr,t)}function zg(s,t){s.uniform3iv(this.addr,t)}function Bg(s,t){s.uniform4iv(this.addr,t)}function Og(s,t){s.uniform1uiv(this.addr,t)}function Gg(s,t){s.uniform2uiv(this.addr,t)}function Hg(s,t){s.uniform3uiv(this.addr,t)}function Vg(s,t){s.uniform4uiv(this.addr,t)}function Wg(s,t,e){const i=this.cache,n=t.length,a=so(e,n);ni(i,a)||(s.uniform1iv(this.addr,a),si(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=ao($d):r=Yd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,a[o])}function Xg(s,t,e){const i=this.cache,n=t.length,a=so(e,n);ni(i,a)||(s.uniform1iv(this.addr,a),si(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||jd,a[r])}function qg(s,t,e){const i=this.cache,n=t.length,a=so(e,n);ni(i,a)||(s.uniform1iv(this.addr,a),si(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ao(Kd):r=Jd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,a[o])}function Yg(s,t,e){const i=this.cache,n=t.length,a=so(e,n);ni(i,a)||(s.uniform1iv(this.addr,a),si(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Zd,a[r])}function $g(s){switch(s){case 5126:return Cg;case 35664:return Pg;case 35665:return Lg;case 35666:return Dg;case 35674:return Ig;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return kg;case 35667:case 35671:return Ug;case 35668:case 35672:return zg;case 35669:case 35673:return Bg;case 5125:return Og;case 36294:return Gg;case 36295:return Hg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}class Kg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rg(e.type)}}class Zg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$g(e.type)}}class jg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function yh(s,t){s.seq.push(t),s.map[t.id]=t}function Jg(s,t,e){const i=s.name,n=i.length;for(Vo.lastIndex=0;;){const a=Vo.exec(i),r=Vo.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===n){yh(e,l===void 0?new Kg(o,s,t):new Zg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new jg(o),yh(e,h)),e=h}}}class Cr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);Jg(o,c,this)}const n=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function xh(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Qg=37297;let t1=0;function e1(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const bh=new ne;function i1(s){xe._getMatrix(bh,xe.workingColorSpace,s);const t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case Gr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Mh(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+e1(s.getShaderSource(t),o)}else return a}function n1(s,t){const e=i1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const s1={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function a1(s,t){const e=s1[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new Z;function r1(){xe.getLuminanceCoefficients(xr);const s=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function c1(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function l1(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ya(s){return s!==""}function _h(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(s){return s.replace(h1,d1)}function d1(s,t){const e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fc(e)}const u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(s){return s.replace(u1,f1)}function f1(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Th(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const p1={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function m1(s){return p1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const g1={302:"ENVMAP_MODE_REFRACTION"};function v1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const y1={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function x1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":y1[s.combine]||"ENVMAP_BLENDING_NONE"}function b1(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=m1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=v1(e),h=x1(e),u=o1(e),f=c1(a),p=n.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),g.length>0&&(g+=`
`)):(v=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),g=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?le.tonemapping_pars_fragment:"",e.toneMapping!==0?a1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),r1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),r=fc(r),r=_h(r,e),r=Sh(r,e),o=fc(o),o=_h(o,e),o=Sh(o,e),r=wh(r),o=wh(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+v+r,x=m+g+o,_=xh(n,n.VERTEX_SHADER,y),S=xh(n,n.FRAGMENT_SHADER,x);n.attachShader(p,_),n.attachShader(p,S),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(E){if(s.debug.checkShaderErrors){const F=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(_)||"",G=n.getShaderInfoLog(S)||"",I=F.trim(),U=N.trim(),D=G.trim();let B=!0,P=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,S);else{const k=Mh(n,_,"vertex"),z=Mh(n,S,"fragment");we("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+k+`
`+z)}else I!==""?Zt("WebGLProgram: Program Info Log:",I):(U===""||D==="")&&(P=!1);P&&(E.diagnostics={runnable:B,programLog:I,vertexShader:{log:U,prefix:v},fragmentShader:{log:D,prefix:g}})}n.deleteShader(_),n.deleteShader(S),M=new Cr(n,p),w=l1(n,p)}let M;this.getUniforms=function(){return M===void 0&&T(this),M};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,Qg)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}let M1=0;class _1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new S1(t),e.set(t,i)),i}}class S1{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}}function w1(s){return s===1030||s===37490||s===36285}function T1(s,t,e,i,n,a){const r=new Ic,o=new _1,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,w,R,E,F,N){const G=E.fog,I=F.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?E.environment:null,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,B=t.get(M.envMap||U,D),P=u[M.type];let k=i.precision;M.precision!==null&&(k=i.getMaxPrecision(M.precision),k!==M.precision&&Zt("WebGLProgram.getParameters:",M.precision,"not supported, using",k,"instead."));const z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=z!==void 0?z.length:0;let X=0;I.morphAttributes.position!==void 0&&(X=1),I.morphAttributes.normal!==void 0&&(X=2),I.morphAttributes.color!==void 0&&(X=3);let nt,H,K,lt;if(P){const Ct=on[P];nt=Ct.vertexShader,H=Ct.fragmentShader}else{nt=M.vertexShader,H=M.fragmentShader;const Ct=o.getVertexShaderStage(M),Fe=o.getFragmentShaderStage(M);o.update(M,Ct,Fe),K=Ct.id,lt=Fe.id}const ot=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),dt=F.isInstancedMesh===!0,ft=F.isBatchedMesh===!0,rt=!!M.map,yt=!!M.matcap,Pt=!!B,At=Pt&&B.isPMREMTexture===!0,Ft=!!M.aoMap,Bt=!!M.lightMap,Ot=!!M.bumpMap&&M.wireframe===!1,jt=!!M.normalMap,qt=!!M.displacementMap,he=!!M.emissiveMap,Se=!!M.metalnessMap,me=!!M.roughnessMap,Ie=M.anisotropy>0,Y=M.clearcoat>0,Ke=M.diffuseRoughness>0,Ae=M.dispersion>0,fe=M.retroreflectivity>0,St=M.iridescence>0,Ze=M.sheen>0,Kt=M.transmission>0,ie=Ie&&!!M.anisotropyMap,O=Y&&!!M.clearcoatMap,C=Y&&!!M.clearcoatNormalMap,J=Y&&!!M.clearcoatRoughnessMap,mt=Ke&&!!M.diffuseRoughnessMap,ut=St&&!!M.iridescenceMap,bt=St&&!!M.iridescenceThicknessMap,_t=Ze&&!!M.sheenColorMap,ct=Ze&&!!M.sheenRoughnessMap,ht=!!M.specularMap,Mt=!!M.specularColorMap,V=!!M.specularIntensityMap,j=Kt&&!!M.transmissionMap,et=Kt&&!!M.thicknessMap,pt=!!M.gradientMap,vt=!!M.alphaMap,xt=M.alphaTest>0,Nt=!!M.alphaHash,Jt=!!M.extensions;let gt=0;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(gt=s.toneMapping);const Wt=At?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,te={shaderID:P,shaderType:M.type,shaderName:M.name,vertexShader:nt,fragmentShader:H,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:lt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:k,batching:ft,batchingColor:ft&&F._colorsTexture!==null,instancing:dt,instancingColor:dt&&F.instanceColor!==null,instancingMorph:dt&&F.morphTexture!==null,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:rt,matcap:yt,envMap:Pt,envMapMode:Pt&&B.mapping,envMapPMREM:At,envMapMaxLod:At?Wt.length-1:null,envMapSize:At?Wt[0].width:null,aoMap:Ft,lightMap:Bt,bumpMap:Ot,normalMap:jt,displacementMap:qt,emissiveMap:he,normalMapObjectSpace:jt&&M.normalMapType===1,normalMapTangentSpace:jt&&M.normalMapType===0,packedNormalMap:jt&&M.normalMapType===0&&w1(M.normalMap.format),metalnessMap:Se,roughnessMap:me,anisotropy:Ie,anisotropyMap:ie,clearcoat:Y,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:J,diffuseRoughness:Ke,diffuseRoughnessMap:mt,dispersion:Ae,retroreflection:fe,iridescence:St,iridescenceMap:ut,iridescenceThicknessMap:bt,sheen:Ze,sheenColorMap:_t,sheenRoughnessMap:ct,specularMap:ht,specularColorMap:Mt,specularIntensityMap:V,transmission:Kt,transmissionMap:j,thicknessMap:et,gradientMap:pt,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:vt,alphaTest:xt,alphaHash:Nt,combine:M.combine,mapUv:rt&&f(M.map.channel),aoMapUv:Ft&&f(M.aoMap.channel),lightMapUv:Bt&&f(M.lightMap.channel),bumpMapUv:Ot&&f(M.bumpMap.channel),normalMapUv:jt&&f(M.normalMap.channel),displacementMapUv:qt&&f(M.displacementMap.channel),emissiveMapUv:he&&f(M.emissiveMap.channel),metalnessMapUv:Se&&f(M.metalnessMap.channel),roughnessMapUv:me&&f(M.roughnessMap.channel),anisotropyMapUv:ie&&f(M.anisotropyMap.channel),clearcoatMapUv:O&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(M.sheenRoughnessMap.channel),specularMapUv:ht&&f(M.specularMap.channel),specularColorMapUv:Mt&&f(M.specularColorMap.channel),specularIntensityMapUv:V&&f(M.specularIntensityMap.channel),transmissionMapUv:j&&f(M.transmissionMap.channel),thicknessMapUv:et&&f(M.thicknessMap.channel),alphaMapUv:vt&&f(M.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(jt||Ie),vertexNormals:!!I.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!I.attributes.uv&&(rt||vt),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||I.attributes.normal===void 0&&jt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:X,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:rt&&M.map.isVideoTexture===!0&&xe.getTransfer(M.map.colorSpace)===Ne,decodeVideoTextureEmissive:he&&M.emissiveMap.isVideoTexture===!0&&xe.getTransfer(M.emissiveMap.colorSpace)===Ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Jt&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&M.extensions.multiDraw===!0||ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function v(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)w.push(R),w.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(g(w,M),m(w,M),w.push(s.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function g(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function m(M,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){const w=u[M.type];let R;if(w){const E=on[w];R=Od.clone(E.uniforms)}else R=M.uniforms;return R}function x(M,w){let R=d.get(w);return R!==void 0?++R.usedTimes:(R=new b1(s,w,M,n),l.push(R),d.set(w,R)),R}function _(M){if(--M.usedTimes===0){const w=l.indexOf(M);l[w]=l[l.length-1],l.pop(),d.delete(M.cacheKey),M.destroy()}}function S(M){o.remove(M)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:x,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:T}}function E1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function A1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Eh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ah(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=r(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function c(u,f,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);const x=o(u,f,p,v,g,m);p.transmission>0?i.push(x):p.transparent===!0?n.push(x):e.push(x)}function l(u,f,p,v,g,m){const y=o(u,f,p,v,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function d(u,f){e.length>1&&e.sort(u||A1),i.length>1&&i.sort(f||Eh),n.length>1&&n.sort(f||Eh)}function h(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:h,sort:d}}function R1(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Ah,s.set(i,[r])):n>=a.length?(r=new Ah,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function C1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Xt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[t.id]=e,e}}}function P1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let L1=0;function D1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function I1(s){const t=new C1,e=P1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Z);const n=new Z,a=new Vt,r=new Vt;function o(l){let d=0,h=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,y=0,x=0,_=0,S=0,T=0,M=0,w=0,R=0,E=0;l.sort(D1);for(let N=0,G=l.length;N<G;N++){const I=l[N],U=I.color,D=I.intensity,B=I.distance;let P=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===1030?P=I.shadow.map.texture:P=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=U.r*D,h+=U.g*D,u+=U.b*D;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],D);E++}else if(I.isSunLight){const k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,W=e.get(I);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=P;const X=z.getViewportCount();for(let nt=0;nt<X;nt++)i.sunShadowMatrix[v+nt]=z.getMatrix(nt),i.sunShadowCascade[v+nt]=z._cascadeData[nt];v+=X,p++}i.sun[f]=k,f++}else if(I.isDirectionalLight){const k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const z=I.shadow,W=e.get(I);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=P,i.directionalShadowMatrix[g]=I.shadow.matrix,S++}i.directional[g]=k,g++}else if(I.isSpotLight){const k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(U).multiplyScalar(D),k.distance=B,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[y]=k;const z=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,z.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[y]=z.matrix,I.castShadow){const W=e.get(I);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,i.spotShadow[y]=W,i.spotShadowMap[y]=P,M++}y++}else if(I.isRectAreaLight){const k=t.get(I);k.color.copy(U).multiplyScalar(D),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[x]=k,x++}else if(I.isPointLight){const k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const z=I.shadow,W=e.get(I);W.shadowIntensity=z.intensity,W.shadowBias=z.bias,W.shadowNormalBias=z.normalBias,W.shadowRadius=z.radius,W.shadowMapSize=z.mapSize,W.shadowCameraNear=z.camera.near,W.shadowCameraFar=z.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=I.shadow.matrix,T++}i.point[m]=k,m++}else if(I.isHemisphereLight){const k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(D),k.groundColor.copy(I.groundColor).multiplyScalar(D),i.hemi[_]=k,_++}}x>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const F=i.hash;(F.sunLength!==f||F.directionalLength!==g||F.pointLength!==m||F.spotLength!==y||F.rectAreaLength!==x||F.hemiLength!==_||F.numSunShadows!==p||F.numDirectionalShadows!==S||F.numPointShadows!==T||F.numSpotShadows!==M||F.numSpotMaps!==w||F.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=x,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=E,F.sunLength=f,F.directionalLength=g,F.pointLength=m,F.spotLength=y,F.rectAreaLength=x,F.hemiLength=_,F.numSunShadows=p,F.numDirectionalShadows=S,F.numPointShadows=T,F.numSpotShadows=M,F.numSpotMaps=w,F.numLightProbes=E,i.version=L1++)}function c(l,d){let h=0,u=0,f=0,p=0,v=0,g=0;const m=d.matrixWorldInverse;for(let y=0,x=l.length;y<x;y++){const _=l[y];if(_.isSunLight){const S=i.sun[h];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),h++}else if(_.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(_.isSpotLight){const S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),v++}else if(_.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Rh(s){const t=new I1(s),e=[],i=[],n=[];function a(h){d.camera=h,e.length=0,i.length=0,n.length=0}function r(h){h.isLightProbeGrid?n.push(h):e.push(h)}function o(h){i.push(h)}function c(){t.setup(e),n.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function F1(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Rh(s),t.set(n,[o])):a>=r.length?(o=new Rh(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`,U1=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],z1=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Ch=new Vt,pa=new Z,Wo=new Z;function B1(s,t,e){let i=new La;const n=new re,a=new re,r=new Ee,o=new Oc,c=new $f,l={},d=e.maxTextureSize,h={0:1,1:0,2:2},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:N1,fragmentShader:k1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new ci;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Oe(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(T,M,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const R=s.getRenderTarget(),E=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),N=s.state;N.setBlending(0),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const G=m!==this.type;G&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=T.length;I<U;I++){const D=T[I],B=D.shadow;if(B===void 0){Zt("WebGLShadowMap:",D,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const P=B.getFrameExtents();n.multiply(P),a.copy(B.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(a.x=Math.floor(d/P.x),n.x=a.x*P.x,B.mapSize.x=a.x),n.y>d&&(a.y=Math.floor(d/P.y),n.y=a.y*P.y,B.mapSize.y=a.y));const k=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===3){if(D.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ai(n.x,n.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),B.map.texture.name=D.name+".shadowMap",B.map.depthTexture=new fs(n.x,n.y,1015),B.map.depthTexture.name=D.name+".shadowMapDepth",B.map.depthTexture.format=1026,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=1003,B.map.depthTexture.magFilter=1003}else D.isPointLight?(B.map=new Hc(n.x),B.map.depthTexture=new Ud(n.x,1014)):(B.map=new Ai(n.x,n.y),B.map.depthTexture=new fs(n.x,n.y,1014)),B.map.depthTexture.name=D.name+".shadowMap",B.map.depthTexture.format=1026,this.type===1?(B.map.depthTexture.compareFunction=k?518:515,B.map.depthTexture.minFilter=1006,B.map.depthTexture.magFilter=1006):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=1003,B.map.depthTexture.magFilter=1003);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);const z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();D.isPointLight!==!0&&B.updateMatrices(D,w);const W=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let X=0;X<z;X++){const nt=B.getCamera(X);if(D.isPointLight){const H=B.camera,K=B.matrix,lt=D.distance||H.far;lt!==H.far&&(H.far=lt,H.updateProjectionMatrix()),pa.setFromMatrixPosition(D.matrixWorld),H.position.copy(pa),Wo.copy(H.position),Wo.add(U1[X]),H.up.copy(z1[X]),H.lookAt(Wo),H.updateMatrixWorld(),K.makeTranslation(-pa.x,-pa.y,-pa.z),Ch.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ch,H.coordinateSystem,H.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,X),s.clear();else{X===0&&(s.setRenderTarget(B.map),s.clear());const H=B.getViewport(X);r.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),N.viewport(r)}i=B.getFrustum(X),_(M,w,nt,D,W,this.type)}B.isPointLightShadow!==!0&&this.type===3&&y(B,w),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(R,E,F)};function y(T,M){const w=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ai(n.x,n.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(M,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(M,null,w,f,v,null)}function x(T,M,w,R){let E=null;const F=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)E=F;else if(E=w.isPointLight===!0?c:o,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const N=E.uuid,G=M.uuid;let I=l[N];I===void 0&&(I={},l[N]=I);let U=I[G];U===void 0&&(U=E.clone(),I[G]=U,M.addEventListener("dispose",S)),E=U}if(E.visible=M.visible,E.wireframe=M.wireframe,R===3?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:h[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=s.properties.get(E);N.light=w}return E}function _(T,M,w,R,E,F){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===3)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const I=t.update(T),U=T.material;if(Array.isArray(U)){const D=I.groups;for(let B=0,P=D.length;B<P;B++){const k=D[B],z=U[k.materialIndex];if(z&&z.visible){const W=x(T,z,R,F);T.onBeforeShadow(s,T,M,w,I,W,k),s.renderBufferDirect(w,null,I,W,T,k),T.onAfterShadow(s,T,M,w,I,W,k)}}}else if(U.visible){const D=x(T,U,R,F);T.onBeforeShadow(s,T,M,w,I,D,null),s.renderBufferDirect(w,null,I,D,T,null),T.onAfterShadow(s,T,M,w,I,D,null)}}const G=T.children;for(let I=0,U=G.length;I<U;I++)_(G[I],M,w,R,E,F)}function S(T){T.target.removeEventListener("dispose",S);for(const w in l){const R=l[w],E=T.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function O1(s,t){function e(){let V=!1;const j=new Ee;let et=null;const pt=new Ee(0,0,0,0);return{setMask:function(vt){et!==vt&&!V&&(s.colorMask(vt,vt,vt,vt),et=vt)},setLocked:function(vt){V=vt},setClear:function(vt,xt,Nt,Jt,gt){gt===!0&&(vt*=Jt,xt*=Jt,Nt*=Jt),j.set(vt,xt,Nt,Jt),pt.equals(j)===!1&&(s.clearColor(vt,xt,Nt,Jt),pt.copy(j))},reset:function(){V=!1,et=null,pt.set(-1,0,0,0)}}}function i(){let V=!1,j=!1,et=null,pt=null,vt=null;return{setReversed:function(xt){if(j!==xt){const Nt=t.get("EXT_clip_control");xt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),j=xt;const Jt=vt;vt=null,this.setClear(Jt)}},getReversed:function(){return j},setTest:function(xt){xt?at(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(xt){et!==xt&&!V&&(s.depthMask(xt),et=xt)},setFunc:function(xt){if(j&&(xt=lf[xt]),pt!==xt){switch(xt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=xt}},setLocked:function(xt){V=xt},setClear:function(xt){vt!==xt&&(vt=xt,j&&(xt=1-xt),s.clearDepth(xt))},reset:function(){V=!1,et=null,pt=null,vt=null,j=!1}}}function n(){let V=!1,j=null,et=null,pt=null,vt=null,xt=null,Nt=null,Jt=null,gt=null;return{setTest:function(Wt){V||(Wt?at(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Wt){j!==Wt&&!V&&(s.stencilMask(Wt),j=Wt)},setFunc:function(Wt,te,Ct){(et!==Wt||pt!==te||vt!==Ct)&&(s.stencilFunc(Wt,te,Ct),et=Wt,pt=te,vt=Ct)},setOp:function(Wt,te,Ct){(xt!==Wt||Nt!==te||Jt!==Ct)&&(s.stencilOp(Wt,te,Ct),xt=Wt,Nt=te,Jt=Ct)},setLocked:function(Wt){V=Wt},setClear:function(Wt){gt!==Wt&&(s.clearStencil(Wt),gt=Wt)},reset:function(){V=!1,j=null,et=null,pt=null,vt=null,xt=null,Nt=null,Jt=null,gt=null}}}const a=new e,r=new i,o=new n;let c={};const l=new WeakMap;let d={},h={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,x=null,_=null,S=null,T=null,M=null,w=new Xt(0,0,0),R=0,E=!1,F=null,N=null,G=null,I=null,U=null;const D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,P=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=P>=1):k.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=P>=2);let z=null,W={};const X=s.getParameter(s.SCISSOR_BOX),nt=s.getParameter(s.VIEWPORT),H=new Ee().fromArray(X),K=new Ee().fromArray(nt);function lt(V,j,et,pt){const vt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(V,xt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<et;Nt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(j+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return xt}const ot={};ot[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),at(s.DEPTH_TEST),r.setFunc(3),Ot(!1),jt(1),at(s.CULL_FACE),Ft(0);function at(V){d[V]!==!0&&(s.enable(V),d[V]=!0)}function dt(V){d[V]!==!1&&(s.disable(V),d[V]=!1)}function ft(V,j){return u[V]!==j?(s.bindFramebuffer(V,j),u[V]=j,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=j),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=j),!0):!1}function rt(V,j){let et=p,pt=!1;if(V){et=f.get(j),et===void 0&&(et=[],f.set(j,et));const vt=V.textures;if(et.length!==vt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Nt=vt.length;xt<Nt;xt++)et[xt]=s.COLOR_ATTACHMENT0+xt;et.length=vt.length,pt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,pt=!0);pt&&s.drawBuffers(et)}function yt(V){return v!==V?(s.useProgram(V),v=V,!0):!1}const Pt={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};Pt[103]=s.MIN,Pt[104]=s.MAX;const At={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function Ft(V,j,et,pt,vt,xt,Nt,Jt,gt,Wt){if(V===0){g===!0&&(dt(s.BLEND),g=!1);return}if(g===!1&&(at(s.BLEND),g=!0),V!==5){if(V!==m||Wt!==E){if((y!==100||S!==100)&&(s.blendEquation(s.FUNC_ADD),y=100,S=100),Wt)switch(V){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:we("WebGLState: Invalid blending: ",V);break}else switch(V){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case 3:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",V);break}x=null,_=null,T=null,M=null,w.set(0,0,0),R=0,m=V,E=Wt}return}vt=vt||j,xt=xt||et,Nt=Nt||pt,(j!==y||vt!==S)&&(s.blendEquationSeparate(Pt[j],Pt[vt]),y=j,S=vt),(et!==x||pt!==_||xt!==T||Nt!==M)&&(s.blendFuncSeparate(At[et],At[pt],At[xt],At[Nt]),x=et,_=pt,T=xt,M=Nt),(Jt.equals(w)===!1||gt!==R)&&(s.blendColor(Jt.r,Jt.g,Jt.b,gt),w.copy(Jt),R=gt),m=V,E=!1}function Bt(V,j){V.side===2?dt(s.CULL_FACE):at(s.CULL_FACE);let et=V.side===1;j&&(et=!et),Ot(et),V.blending===1&&V.transparent===!1?Ft(0):Ft(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),a.setMask(V.colorWrite);const pt=V.stencilWrite;o.setTest(pt),pt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),he(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(V){F!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),F=V)}function jt(V){V!==0?(at(s.CULL_FACE),V!==N&&(V===1?s.cullFace(s.BACK):V===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),N=V}function qt(V){V!==G&&(B&&s.lineWidth(V),G=V)}function he(V,j,et){V?(at(s.POLYGON_OFFSET_FILL),(I!==j||U!==et)&&(I=j,U=et,r.getReversed()&&(j=-j,et=-et),s.polygonOffset(j,et))):dt(s.POLYGON_OFFSET_FILL)}function Se(V){V?at(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function me(V){V===void 0&&(V=s.TEXTURE0+D-1),z!==V&&(s.activeTexture(V),z=V)}function Ie(V,j,et){et===void 0&&(z===null?et=s.TEXTURE0+D-1:et=z);let pt=W[et];pt===void 0&&(pt={type:void 0,texture:void 0},W[et]=pt),(pt.type!==V||pt.texture!==j)&&(z!==et&&(s.activeTexture(et),z=et),s.bindTexture(V,j||ot[V]),pt.type=V,pt.texture=j)}function Y(){const V=W[z];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ke(){try{s.compressedTexImage2D(...arguments)}catch(V){we("WebGLState:",V)}}function Ae(){try{s.compressedTexImage3D(...arguments)}catch(V){we("WebGLState:",V)}}function fe(){try{s.texSubImage2D(...arguments)}catch(V){we("WebGLState:",V)}}function St(){try{s.texSubImage3D(...arguments)}catch(V){we("WebGLState:",V)}}function Ze(){try{s.compressedTexSubImage2D(...arguments)}catch(V){we("WebGLState:",V)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(V){we("WebGLState:",V)}}function ie(){try{s.texStorage2D(...arguments)}catch(V){we("WebGLState:",V)}}function O(){try{s.texStorage3D(...arguments)}catch(V){we("WebGLState:",V)}}function C(){try{s.texImage2D(...arguments)}catch(V){we("WebGLState:",V)}}function J(){try{s.texImage3D(...arguments)}catch(V){we("WebGLState:",V)}}function mt(V){return h[V]!==void 0?h[V]:s.getParameter(V)}function ut(V,j){h[V]!==j&&(s.pixelStorei(V,j),h[V]=j)}function bt(V){H.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),H.copy(V))}function _t(V){K.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),K.copy(V))}function ct(V,j){let et=l.get(j);et===void 0&&(et=new WeakMap,l.set(j,et));let pt=et.get(V);pt===void 0&&(pt=s.getUniformBlockIndex(j,V.name),s.uniformBlockBinding(j,pt,pt),et.set(V,pt))}function ht(V,j,et){const vt=l.get(j).get(V);c[vt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,vt,et),c[vt]=et)}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},h={},z=null,W={},u={},c={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,x=null,_=null,S=null,T=null,M=null,w=new Xt(0,0,0),R=0,E=!1,F=null,N=null,G=null,I=null,U=null,H.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:at,disable:dt,bindFramebuffer:ft,drawBuffers:rt,useProgram:yt,setBlending:Ft,setMaterial:Bt,setFlipSided:Ot,setCullFace:jt,setLineWidth:qt,setPolygonOffset:he,setScissorTest:Se,activeTexture:me,bindTexture:Ie,unbindTexture:Y,compressedTexImage2D:Ke,compressedTexImage3D:Ae,texImage2D:C,texImage3D:J,pixelStorei:ut,getParameter:mt,updateUBOMapping:ct,uniformBlockBinding:ht,texStorage2D:ie,texStorage3D:O,texSubImage2D:fe,texSubImage3D:St,compressedTexSubImage2D:Ze,compressedTexSubImage3D:Kt,scissor:bt,viewport:_t,reset:Mt}}function G1(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,d=new WeakMap,h=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(O=>p.delete(O));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(O,C){return g?new OffscreenCanvas(O,C):Pa("canvas")}function y(O,C,J){let mt=1;const ut=ie(O);if((ut.width>J||ut.height>J)&&(mt=J/Math.max(ut.width,ut.height)),mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const bt=Math.floor(mt*ut.width),_t=Math.floor(mt*ut.height);u===void 0&&(u=m(bt,_t));const ct=C?m(bt,_t):u;return ct.width=bt,ct.height=_t,ct.getContext("2d").drawImage(O,0,0,bt,_t),Zt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+bt+"x"+_t+")."),ct}else return"data"in O&&Zt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),O;return O}function x(O){return O.generateMipmaps}function _(O){s.generateMipmap(O)}function S(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(O,C,J,mt,ut,bt=!1){if(O!==null){if(s[O]!==void 0)return s[O];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let _t;mt&&(_t=t.get("EXT_texture_norm16"),_t||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=C;if(C===s.RED&&(J===s.FLOAT&&(ct=s.R32F),J===s.HALF_FLOAT&&(ct=s.R16F),J===s.UNSIGNED_BYTE&&(ct=s.R8),J===s.UNSIGNED_SHORT&&_t&&(ct=_t.R16_EXT),J===s.SHORT&&_t&&(ct=_t.R16_SNORM_EXT)),C===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.R8UI),J===s.UNSIGNED_SHORT&&(ct=s.R16UI),J===s.UNSIGNED_INT&&(ct=s.R32UI),J===s.BYTE&&(ct=s.R8I),J===s.SHORT&&(ct=s.R16I),J===s.INT&&(ct=s.R32I)),C===s.RG&&(J===s.FLOAT&&(ct=s.RG32F),J===s.HALF_FLOAT&&(ct=s.RG16F),J===s.UNSIGNED_BYTE&&(ct=s.RG8),J===s.UNSIGNED_SHORT&&_t&&(ct=_t.RG16_EXT),J===s.SHORT&&_t&&(ct=_t.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.RG8UI),J===s.UNSIGNED_SHORT&&(ct=s.RG16UI),J===s.UNSIGNED_INT&&(ct=s.RG32UI),J===s.BYTE&&(ct=s.RG8I),J===s.SHORT&&(ct=s.RG16I),J===s.INT&&(ct=s.RG32I)),C===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),J===s.UNSIGNED_INT&&(ct=s.RGB32UI),J===s.BYTE&&(ct=s.RGB8I),J===s.SHORT&&(ct=s.RGB16I),J===s.INT&&(ct=s.RGB32I)),C===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),J===s.UNSIGNED_INT&&(ct=s.RGBA32UI),J===s.BYTE&&(ct=s.RGBA8I),J===s.SHORT&&(ct=s.RGBA16I),J===s.INT&&(ct=s.RGBA32I)),C===s.RGB&&(J===s.UNSIGNED_SHORT&&_t&&(ct=_t.RGB16_EXT),J===s.SHORT&&_t&&(ct=_t.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(ct=s.R11F_G11F_B10F)),C===s.RGBA){const ht=bt?Gr:xe.getTransfer(ut);J===s.FLOAT&&(ct=s.RGBA32F),J===s.HALF_FLOAT&&(ct=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ct=ht===Ne?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&_t&&(ct=_t.RGBA16_EXT),J===s.SHORT&&_t&&(ct=_t.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function M(O,C){let J;return O?C===null||C===1014||C===1020?J=s.DEPTH24_STENCIL8:C===1015?J=s.DEPTH32F_STENCIL8:C===1012&&(J=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===1014||C===1020?J=s.DEPTH_COMPONENT24:C===1015?J=s.DEPTH_COMPONENT32F:C===1012&&(J=s.DEPTH_COMPONENT16),J}function w(O,C){return x(O)===!0||O.isFramebufferTexture&&O.minFilter!==1003&&O.minFilter!==1006?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function R(O){const C=new WeakRef(O);i.get(O).__ref=C,p.add(C),v.register(O,C,C)}function E(O){const C=i.get(O).__ref;C!==void 0&&(p.delete(C),v.unregister(C))}function F(O){G(O.target)}function N(O){I(O.target)}function G(O){O.removeEventListener("dispose",F),E(O),D(O),O.isVideoTexture&&d.delete(O),O.isHTMLTexture&&h.delete(O)}function I(O){O.removeEventListener("dispose",N),E(O),P(O)}function U(){for(const O of p){const C=O.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):G(C))}p.clear(),h.clear()}function D(O){const C=i.get(O);if(C.__webglInit===void 0)return;const J=O.source,mt=f.get(J);if(mt){const ut=mt[C.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&B(O),Object.keys(mt).length===0&&f.delete(J)}i.remove(O)}function B(O){const C=i.get(O);s.deleteTexture(C.__webglTexture);const J=O.source,mt=f.get(J);delete mt[C.__cacheKey],r.memory.textures--}function P(O){const C=i.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();const J=O.depthTexture;if(J&&J.renderTarget===O&&G(J),O.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(C.__webglFramebuffer[ut]))for(let bt=0;bt<C.__webglFramebuffer[ut].length;bt++)s.deleteFramebuffer(C.__webglFramebuffer[ut][bt]);else s.deleteFramebuffer(C.__webglFramebuffer[ut]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ut])}else{if(Array.isArray(C.__webglFramebuffer))for(let ut=0;ut<C.__webglFramebuffer.length;ut++)s.deleteFramebuffer(C.__webglFramebuffer[ut]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ut=0;ut<C.__webglColorRenderbuffer.length;ut++)C.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ut]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const mt=O.textures;for(let ut=0,bt=mt.length;ut<bt;ut++){const _t=i.get(mt[ut]);_t.__webglTexture&&(s.deleteTexture(_t.__webglTexture),r.memory.textures--),i.remove(mt[ut])}i.remove(O)}let k=0;function z(){k=0}function W(){return k}function X(O){k=O}function nt(){const O=k;return O>=n.maxTextures&&Zt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,O}function H(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function K(O,C){const J=i.get(O);if(O.isVideoTexture&&Ze(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&J.__version!==O.version){const mt=O.image;if(mt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(J,O,C);return}}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+C)}function lt(O,C){const J=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){Bt(J,O,C);return}else O.isExternalTexture&&(J.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+C)}function ot(O,C){const J=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&J.__version!==O.version){Bt(J,O,C);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+C)}function at(O,C){const J=i.get(O);if(O.version>0&&J.__version!==O.version){Ot(J,O,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+C)}const dt={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},ft={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},rt={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function yt(O,C){if(C.type===1015&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===1006||C.magFilter===1007||C.magFilter===1005||C.magFilter===1008||C.minFilter===1006||C.minFilter===1007||C.minFilter===1005||C.minFilter===1008)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,dt[C.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,dt[C.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,dt[C.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,ft[C.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,ft[C.minFilter]),C.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,rt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===1003||C.minFilter!==1005&&C.minFilter!==1008||C.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Pt(O,C){let J=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",F),R(C));const mt=C.source;let ut=f.get(mt);ut===void 0&&(ut={},f.set(mt,ut));const bt=H(C);if(bt!==O.__cacheKey){ut[bt]===void 0&&(ut[bt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,J=!0),ut[bt].usedTimes++;const _t=ut[O.__cacheKey];_t!==void 0&&(ut[O.__cacheKey].usedTimes--,_t.usedTimes===0&&B(C)),O.__cacheKey=bt,O.__webglTexture=ut[bt].texture}return J}function At(O,C,J){return Math.floor(Math.floor(O/J)/C)}function Ft(O,C,J,mt){const bt=O.updateRanges;if(bt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,J,mt,C.data);else{bt.sort((V,j)=>V.start-j.start);let _t=0;for(let V=1;V<bt.length;V++){const j=bt[_t],et=bt[V],pt=j.start+j.count,vt=At(et.start,C.width,4),xt=At(j.start,C.width,4);et.start<=pt+1&&vt===xt&&At(et.start+et.count-1,C.width,4)===vt?j.count=Math.max(j.count,et.start+et.count-j.start):(++_t,bt[_t]=et)}bt.length=_t+1;const ct=e.getParameter(s.UNPACK_ROW_LENGTH),ht=e.getParameter(s.UNPACK_SKIP_PIXELS),Mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let V=0,j=bt.length;V<j;V++){const et=bt[V],pt=Math.floor(et.start/4),vt=Math.ceil(et.count/4),xt=pt%C.width,Nt=Math.floor(pt/C.width),Jt=vt,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,xt,Nt,Jt,gt,J,mt,C.data)}O.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ct),e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function Bt(O,C,J){let mt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(mt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(mt=s.TEXTURE_3D);const ut=Pt(O,C),bt=C.source;e.bindTexture(mt,O.__webglTexture,s.TEXTURE0+J);const _t=i.get(bt);if(bt.version!==_t.__version||ut===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const gt=xe.getPrimaries(xe.workingColorSpace),Wt=C.colorSpace===""?null:xe.getPrimaries(C.colorSpace),te=C.colorSpace===""||gt===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let ht=y(C.image,!1,n.maxTextureSize);ht=Kt(C,ht);const Mt=a.convert(C.format,C.colorSpace),V=a.convert(C.type);let j=T(C.internalFormat,Mt,V,C.normalized,C.colorSpace,C.isVideoTexture);yt(mt,C);let et;const pt=C.mipmaps,vt=C.isVideoTexture!==!0,xt=_t.__version===void 0||ut===!0,Nt=bt.dataReady,Jt=w(C,ht);if(C.isDepthTexture)j=M(C.format===1027,C.type),xt&&(vt?e.texStorage2D(s.TEXTURE_2D,1,j,ht.width,ht.height):e.texImage2D(s.TEXTURE_2D,0,j,ht.width,ht.height,0,Mt,V,null));else if(C.isDataTexture)if(pt.length>0){vt&&xt&&e.texStorage2D(s.TEXTURE_2D,Jt,j,pt[0].width,pt[0].height);for(let gt=0,Wt=pt.length;gt<Wt;gt++)et=pt[gt],vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,et.width,et.height,Mt,V,et.data):e.texImage2D(s.TEXTURE_2D,gt,j,et.width,et.height,0,Mt,V,et.data);C.generateMipmaps=!1}else vt?(xt&&e.texStorage2D(s.TEXTURE_2D,Jt,j,ht.width,ht.height),Nt&&Ft(C,ht,Mt,V)):e.texImage2D(s.TEXTURE_2D,0,j,ht.width,ht.height,0,Mt,V,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){vt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,j,pt[0].width,pt[0].height,ht.depth);for(let gt=0,Wt=pt.length;gt<Wt;gt++)if(et=pt[gt],C.format!==1023)if(Mt!==null)if(vt){if(Nt)if(C.layerUpdates.size>0){const te=ch(et.width,et.height,C.format,C.type);for(const Ct of C.layerUpdates){const Fe=et.data.subarray(Ct*te/et.data.BYTES_PER_ELEMENT,(Ct+1)*te/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,Ct,et.width,et.height,1,Mt,Fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,ht.depth,Mt,et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,j,et.width,et.height,ht.depth,0,et.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,ht.depth,Mt,V,et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,j,et.width,et.height,ht.depth,0,Mt,V,et.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{vt&&xt&&e.texStorage2D(s.TEXTURE_2D,Jt,j,pt[0].width,pt[0].height);for(let gt=0,Wt=pt.length;gt<Wt;gt++)et=pt[gt],C.format!==1023?Mt!==null?vt?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,et.width,et.height,Mt,et.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,j,et.width,et.height,0,et.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,et.width,et.height,Mt,V,et.data):e.texImage2D(s.TEXTURE_2D,gt,j,et.width,et.height,0,Mt,V,et.data)}else if(C.isDataArrayTexture)if(vt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,j,ht.width,ht.height,ht.depth),Nt)if(C.layerUpdates.size>0){const gt=ch(ht.width,ht.height,C.format,C.type);for(const Wt of C.layerUpdates){const te=ht.data.subarray(Wt*gt/ht.data.BYTES_PER_ELEMENT,(Wt+1)*gt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Wt,ht.width,ht.height,1,Mt,V,te)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Mt,V,ht.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,ht.width,ht.height,ht.depth,0,Mt,V,ht.data);else if(C.isData3DTexture)vt?(xt&&e.texStorage3D(s.TEXTURE_3D,Jt,j,ht.width,ht.height,ht.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Mt,V,ht.data)):e.texImage3D(s.TEXTURE_3D,0,j,ht.width,ht.height,ht.depth,0,Mt,V,ht.data);else if(C.isFramebufferTexture){if(xt)if(vt)e.texStorage2D(s.TEXTURE_2D,Jt,j,ht.width,ht.height);else{let gt=ht.width,Wt=ht.height;for(let te=0;te<Jt;te++)e.texImage2D(s.TEXTURE_2D,te,j,gt,Wt,0,Mt,V,null),gt>>=1,Wt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in s){const gt=s.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),ht.parentNode!==gt){gt.appendChild(ht),h.add(C),gt.onpaint=Wt=>{const te=Wt.changedElements;for(const Ct of h)te.includes(Ct.image)&&(Ct.needsUpdate=!0)},gt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ht);else{const te=s.RGBA,Ct=s.RGBA,Fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,te,Ct,Fe,ht)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(vt&&xt){const gt=ie(pt[0]);e.texStorage2D(s.TEXTURE_2D,Jt,j,gt.width,gt.height)}for(let gt=0,Wt=pt.length;gt<Wt;gt++)et=pt[gt],vt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,Mt,V,et):e.texImage2D(s.TEXTURE_2D,gt,j,Mt,V,et);C.generateMipmaps=!1}else if(vt){if(xt){const gt=ie(ht);e.texStorage2D(s.TEXTURE_2D,Jt,j,gt.width,gt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,V,ht)}else e.texImage2D(s.TEXTURE_2D,0,j,Mt,V,ht);x(C)&&C.mipmapsAutoUpdate===!0&&_(mt),_t.__version=bt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Ot(O,C,J){if(C.image.length!==6)return;const mt=Pt(O,C),ut=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+J);const bt=i.get(ut);if(ut.version!==bt.__version||mt===!0){e.activeTexture(s.TEXTURE0+J);const _t=xe.getPrimaries(xe.workingColorSpace),ct=C.colorSpace===""?null:xe.getPrimaries(C.colorSpace),ht=C.colorSpace===""||_t===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Mt=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,j=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!V?j[Ct]=y(C.image[Ct],!0,n.maxCubemapSize):j[Ct]=V?C.image[Ct].image:C.image[Ct],j[Ct]=Kt(C,j[Ct]);const et=j[0],pt=a.convert(C.format,C.colorSpace),vt=a.convert(C.type);let xt=T(C.internalFormat,pt,vt,C.normalized,C.colorSpace);const Nt=C.isVideoTexture!==!0,Jt=bt.__version===void 0||mt===!0,gt=ut.dataReady;let Wt=w(C,et);yt(s.TEXTURE_CUBE_MAP,C);let te;if(C.isDepthTexture){if(xt=M(C.format===1027,C.type),Jt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,et.width,et.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,et.width,et.height,0,pt,vt,null)}else if(Mt){Nt&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,xt,et.width,et.height);for(let Ct=0;Ct<6;Ct++){te=j[Ct].mipmaps;for(let Fe=0;Fe<te.length;Fe++){const ai=te[Fe];C.format!==1023?pt!==null?Nt?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,0,0,ai.width,ai.height,pt,ai.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,xt,ai.width,ai.height,0,ai.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,0,0,ai.width,ai.height,pt,vt,ai.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe,xt,ai.width,ai.height,0,pt,vt,ai.data)}}}else{if(te=C.mipmaps,Nt&&Jt){te.length>0&&Wt++;const Ct=ie(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Wt,xt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(V){Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,j[Ct].width,j[Ct].height,pt,vt,j[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,j[Ct].width,j[Ct].height,0,pt,vt,j[Ct].data);for(let Fe=0;Fe<te.length;Fe++){const Ln=te[Fe].image[Ct].image;Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,0,0,Ln.width,Ln.height,pt,vt,Ln.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,xt,Ln.width,Ln.height,0,pt,vt,Ln.data)}}else{Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,pt,vt,j[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,xt,pt,vt,j[Ct]);for(let Fe=0;Fe<te.length;Fe++){const ai=te[Fe];Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,0,0,pt,vt,ai.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Fe+1,xt,pt,vt,ai.image[Ct])}}}x(C)&&C.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),bt.__version=ut.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function jt(O,C,J,mt,ut,bt){const _t=a.convert(J.format,J.colorSpace),ct=a.convert(J.type),ht=T(J.internalFormat,_t,ct,J.normalized,J.colorSpace),Mt=i.get(C),V=i.get(J);if(V.__renderTarget=C,!Mt.__hasExternalTextures){const j=Math.max(1,C.width>>bt),et=Math.max(1,C.height>>bt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,bt,ht,j,et,C.depth,0,_t,ct,null):e.texImage2D(ut,bt,ht,j,et,0,_t,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,O),St(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,ut,V.__webglTexture,0,fe(C)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,mt,ut,V.__webglTexture,bt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(O,C,J){if(s.bindRenderbuffer(s.RENDERBUFFER,O),C.depthBuffer){const mt=C.depthTexture,ut=mt&&mt.isDepthTexture?mt.type:null,bt=M(C.stencilBuffer,ut),_t=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;St(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(C),bt,C.width,C.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(C),bt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,bt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,O)}else{const mt=C.textures;for(let ut=0;ut<mt.length;ut++){const bt=mt[ut],_t=a.convert(bt.format,bt.colorSpace),ct=a.convert(bt.type),ht=T(bt.internalFormat,_t,ct,bt.normalized,bt.colorSpace);St(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,fe(C),ht,C.width,C.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,fe(C),ht,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ht,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function he(O,C,J){const mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ut=i.get(C.depthTexture);ut.__renderTarget=C;const bt=mt?C.depthTexture.image[0]:C.depthTexture.image;(!ut.__webglTexture||bt.width!==C.width||bt.height!==C.height)&&(bt.width=C.width,bt.height=C.height,C.depthTexture.needsUpdate=!0),mt?at(C.depthTexture,0):K(C.depthTexture,0);const _t=ut.__webglTexture,ct=fe(C),ht=mt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Mt=C.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===1026)St(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,ht,_t,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,ht,_t,0);else if(C.depthTexture.format===1027)St(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,ht,_t,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,ht,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(O){const C=i.get(O),J=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const mt=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),mt){const ut=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,mt.removeEventListener("dispose",ut)};mt.addEventListener("dispose",ut),C.__depthDisposeCallback=ut}C.__boundDepthTexture=mt}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(J)for(let mt=0;mt<6;mt++)he(C.__webglFramebuffer[mt],O,mt);else O.texture.mipmaps.length>0?he(C.__webglFramebuffer[0],O,0):he(C.__webglFramebuffer,O,0);else if(J){C.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[mt]),C.__webglDepthbuffer[mt]===void 0)C.__webglDepthbuffer[mt]=s.createRenderbuffer(),qt(C.__webglDepthbuffer[mt],O,!1);else{const ut=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=C.__webglDepthbuffer[mt];s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,bt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),qt(C.__webglDepthbuffer,O,!1);else{const ut=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,bt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,bt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function me(O,C,J){const mt=i.get(O);C!==void 0&&jt(mt.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Se(O)}function Ie(O){const C=O.texture,J=i.get(O),mt=i.get(C);O.addEventListener("dispose",N),R(O);const ut=O.textures,bt=O.isWebGLCubeRenderTarget===!0,_t=ut.length>1;if(_t||(mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture()),mt.__version=C.version,r.memory.textures++),bt){J.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(C.mipmaps.length>0){J.__webglFramebuffer[ct]=[];for(let ht=0;ht<C.mipmaps.length;ht++)J.__webglFramebuffer[ct][ht]=s.createFramebuffer()}else J.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(C.mipmaps.length>0){J.__webglFramebuffer=[];for(let ct=0;ct<C.mipmaps.length;ct++)J.__webglFramebuffer[ct]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(_t)for(let ct=0,ht=ut.length;ct<ht;ct++){const Mt=i.get(ut[ct]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),r.memory.textures++)}if(O.samples>0&&St(O)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ct=0;ct<ut.length;ct++){const ht=ut[ct];J.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ct]);const Mt=a.convert(ht.format,ht.colorSpace),V=a.convert(ht.type),j=T(ht.internalFormat,Mt,V,ht.normalized,ht.colorSpace,O.isXRRenderTarget===!0),et=fe(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,j,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,J.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(J.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(bt){e.bindTexture(s.TEXTURE_CUBE_MAP,mt.__webglTexture),yt(s.TEXTURE_CUBE_MAP,C);for(let ct=0;ct<6;ct++)if(C.mipmaps.length>0)for(let ht=0;ht<C.mipmaps.length;ht++)jt(J.__webglFramebuffer[ct][ht],O,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ht);else jt(J.__webglFramebuffer[ct],O,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);x(C)?_(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let ct=0,ht=ut.length;ct<ht;ct++){const Mt=ut[ct],V=i.get(Mt);let j=s.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(j=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,V.__webglTexture),yt(j,Mt),jt(J.__webglFramebuffer,O,Mt,s.COLOR_ATTACHMENT0+ct,j,0),x(Mt)&&_(j)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ct=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,mt.__webglTexture),yt(ct,C),C.mipmaps.length>0)for(let ht=0;ht<C.mipmaps.length;ht++)jt(J.__webglFramebuffer[ht],O,C,s.COLOR_ATTACHMENT0,ct,ht);else jt(J.__webglFramebuffer,O,C,s.COLOR_ATTACHMENT0,ct,0);x(C)?_(ct):C.mipmaps.length>0&&s.texParameteri(ct,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&Se(O)}function Y(O){const C=O.textures;for(let J=0,mt=C.length;J<mt;J++){const ut=C[J];if(x(ut)&&ut.mipmapsAutoUpdate===!0){const bt=S(O),_t=i.get(ut).__webglTexture;e.bindTexture(bt,_t),_(bt),e.unbindTexture()}}}const Ke=[];function Ae(O){if(O.samples>0){if(St(O)===!1){const C=O.textures,J=O.width,mt=O.height;let ut=s.COLOR_BUFFER_BIT;const bt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=i.get(O),ct=C.length>1;if(ct)for(let Mt=0;Mt<C.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Mt=0;Mt<C.length;Mt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);const V=i.get(C[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,V,0)}s.blitFramebuffer(0,0,J,mt,0,0,J,mt,ut,s.NEAREST),c===!0&&(Ke.length=0,Ke.push(s.COLOR_ATTACHMENT0+Mt),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Ke.push(bt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let Mt=0;Mt<C.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[Mt]);const V=i.get(C[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,V,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){const C=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function fe(O){return Math.min(n.maxSamples,O.samples)}function St(O){const C=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ze(O){const C=r.render.frame;d.get(O)!==C&&(d.set(O,C),O.update())}function Kt(O,C){const J=O.colorSpace,mt=O.format,ut=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||J!==Or&&J!==""&&(xe.getTransfer(J)===Ne?(mt!==1023||ut!==1009)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",J)),C}function ie(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=nt,this.resetTextureUnits=z,this.getTextureUnits=W,this.setTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=lt,this.setTexture3D=ot,this.setTextureCube=at,this.rebindTextures=me,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=St,this.dispose=U}function H1(s,t){function e(i,n=""){let a;const r=xe.getTransfer(n);if(i===1009)return s.UNSIGNED_BYTE;if(i===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===1012)return s.UNSIGNED_SHORT;if(i===1013)return s.INT;if(i===1014)return s.UNSIGNED_INT;if(i===1015)return s.FLOAT;if(i===1016)return s.HALF_FLOAT;if(i===1021)return s.ALPHA;if(i===1022)return s.RGB;if(i===1023)return s.RGBA;if(i===1026)return s.DEPTH_COMPONENT;if(i===1027)return s.DEPTH_STENCIL;if(i===1028)return s.RED;if(i===1029)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===1031)return s.RG_INTEGER;if(i===1033)return s.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(r===Ne)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===36196||i===37492)return r===Ne?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===37808)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return r===Ne?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===36492)return r===Ne?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W1=`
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

}`;class X1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new zd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ui({vertexShader:V1,fragmentShader:W1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q1 extends vs{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new X1,m={},y=e.getContextAttributes();let x=null,_=null;const S=[],T=[],M=new re;let w=null,R=null;const E=new Bi;E.viewport=new Ee;const F=new Bi;F.viewport=new Ee;const N=[E,F],G=new n0;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=S[H];return K===void 0&&(K=new So,S[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=S[H];return K===void 0&&(K=new So,S[H]=K),K.getGripSpace()},this.getHand=function(H){let K=S[H];return K===void 0&&(K=new So,S[H]=K),K.getHandSpace()};function D(H){const K=T.indexOf(H.inputSource);if(K===-1)return;const lt=S[K];lt!==void 0&&(lt.update(H.inputSource,H.frame,l||r),lt.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",P);for(let H=0;H<S.length;H++){const K=T[H];K!==null&&(T[H]=null,S[H].disconnect(K))}I=null,U=null,g.reset();for(const H in m)delete m[H];if(t.setRenderTarget(x),f=null,u=null,h=null,n=null,_=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),R!==null){const H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(H){if(n=H,n!==null){if(x=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",B),n.addEventListener("inputsourceschange",P),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,ot=null,at=null;y.depth&&(at=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?1027:1026,ot=y.stencil?1020:1014);const dt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Ai(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new fs(u.textureWidth,u.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,lt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ai(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await n.requestReferenceSpace(o),nt.setContext(n),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(H){for(let K=0;K<H.removed.length;K++){const lt=H.removed[K],ot=T.indexOf(lt);ot>=0&&(T[ot]=null,S[ot].disconnect(lt))}for(let K=0;K<H.added.length;K++){const lt=H.added[K];let ot=T.indexOf(lt);if(ot===-1){for(let dt=0;dt<S.length;dt++)if(dt>=T.length){T.push(lt),ot=dt;break}else if(T[dt]===null){T[dt]=lt,ot=dt;break}if(ot===-1)break}const at=S[ot];at&&at.connect(lt)}}function k(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(n===null)return;let K=H.near,lt=H.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),G.near=F.near=E.near=K,G.far=F.far=E.far=lt,(I!==G.near||U!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,U=G.far),G.layers.mask=H.layers.mask|6,E.layers.mask=G.layers.mask&-5,F.layers.mask=G.layers.mask&-3;const ot=H.parent,at=G.cameras;k(G,ot);for(let dt=0;dt<at.length;dt++)k(at[dt],ot);G.projectionMatrix.copy(E.projectionMatrix),G.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),z(H,G,ot)};function z(H,K,lt){lt===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(lt.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=lc*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(H){return m[H]};let W=null;function X(H,K){if(d=K.getViewerPose(l||r),p=K,d!==null){const lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let ot=!1;lt.length!==G.cameras.length&&(G.cameras.length=0,ot=!0);for(let rt=0;rt<lt.length;rt++){const yt=lt[rt];let Pt=null;if(f!==null)Pt=f.getViewport(yt);else{const Ft=h.getViewSubImage(u,yt);Pt=Ft.viewport,rt===0&&(t.setRenderTargetTextures(_,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(_))}let At=N[rt];At===void 0&&(At=new Bi,At.layers.enable(rt),At.viewport=new Ee,N[rt]=At),At.matrix.fromArray(yt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(yt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),rt===0&&(G.matrix.copy(At.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ot===!0&&G.cameras.push(At)}const at=n.enabledFeatures;if(at&&at.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const rt=h.getDepthInformation(lt[0]);rt&&rt.isValid&&rt.texture&&g.init(rt,n.renderState)}if(at&&at.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let rt=0;rt<lt.length;rt++){const yt=lt[rt].camera;if(yt){let Pt=m[yt];Pt||(Pt=new zd,m[yt]=Pt);const At=h.getCameraImage(yt);Pt.sourceTexture=At}}}}for(let lt=0;lt<S.length;lt++){const ot=T[lt],at=S[lt];ot!==null&&at!==void 0&&at.update(ot,K,l||r)}W&&W(H,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),p=null}const nt=new Vd;nt.setAnimationLoop(X),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}}const Y1=new Vt,Qd=new ne;Qd.set(-1,0,0,0,1,0,0,0,1);function $1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Bd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,y,x,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),h(g,m)):m.isMeshPhongMaterial?(a(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function K1(s,t,e,i){let n={},a={};function r(y,x){const _=x.program;i.uniformBlockBinding(y,_,n[y.id])}function o(y,x){let _=n[y.id];_===void 0&&(p(y),_=c(y),n[y.id]=_,y.addEventListener("dispose",g));const S=x.program;i.updateUBOMapping(y,S);const T=t.render.frame;a[y.id]!==T&&(l(y),a[y.id]=T)}function c(y){const x=s.createBuffer(),_=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,_,S),s.bindBuffer(s.UNIFORM_BUFFER,null),x}function l(y){const x=n[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,M=_.length;T<M;T++){const w=_[T];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)d(w[R],T,R,S);else d(w,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,_,S){if(u(y,x,_,S)===!0){const T=y.__offset,M=y.value;if(Array.isArray(M)){let w=0;for(let R=0;R<M.length;R++){const E=M[R],F=v(E,!0);h(E,y.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(M,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,y.__data)}}function h(y,x,_){typeof y=="number"||typeof y=="boolean"?x[_]=y:y.isMatrix3?(x[_]=y.elements[0],x[_+1]=y.elements[1],x[_+2]=y.elements[2],x[_+3]=0,x[_+4]=y.elements[3],x[_+5]=y.elements[4],x[_+6]=y.elements[5],x[_+7]=0,x[_+8]=y.elements[6],x[_+9]=y.elements[7],x[_+10]=y.elements[8],x[_+11]=0):ArrayBuffer.isView(y)?x.set(y.subarray(0,x.length-_),_):y.toArray(x,_)}function u(y,x,_,S){const T=y.value,M=x+"_"+_;if(Array.isArray(T)){S[M]===void 0&&(S[M]=[]);const w=S[M];let R=!1;for(let E=0;E<T.length;E++)f(T[E],w,E)===!0&&(R=!0);return R}return f(T,S,M)}function f(y,x,_){if(x[_]===void 0)return typeof y=="number"||typeof y=="boolean"?x[_]=y:ArrayBuffer.isView(y)?x[_]=y.slice():x[_]=y.clone(),!0;{const S=x[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return x[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){const x=y.uniforms;let _=0;const S=16;for(let M=0,w=x.length;M<w;M++){const R=Array.isArray(x[M])?x[M]:[x[M]];for(let E=0,F=R.length;E<F;E++){const N=R[E],G=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(x[M])||Array.isArray(N.value);let U=_;for(let B=0,P=G.length;B<P;B++){const k=G[B],z=v(k,I),W=_%S,X=W%z.boundary,nt=W+X;_+=X,nt!==0&&S-nt<z.storage&&(_+=S-nt),B===0&&(U=_),_+=z.storage}const D=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new D((_-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}const T=_%S;return T>0&&(_+=S-T),y.__size=_,y.__cache={},this}function v(y,x){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){const x=y.target;x.removeEventListener("dispose",g),s.deleteBuffer(n[x.id]),delete n[x.id],delete a[x.id]}function m(){for(const y in n)s.deleteBuffer(n[y]);n={},a={}}return{bind:r,update:o,dispose:m}}const Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let an=null;function j1(){return an===null&&(an=new Zs(Z1,16,16,1030,1016),an.name="DFG_LUT",an.minFilter=1006,an.magFilter=1006,an.wrapS=1001,an.wrapT=1001,an.generateMipmaps=!1,an.needsUpdate=!0),an}class J1{constructor(t={}){const{canvas:e=of(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=1009}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=f,g=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),y=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const M=[],w=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let F=!1,N=null,G=null,I=null,U=null;this._outputColorSpace=wi;let D=0,B=0,P=null,k=-1,z=null;const W=new Ee,X=new Ee;let nt=null;const H=new Xt(0);let K=0,lt=e.width,ot=e.height,at=1,dt=null,ft=null;const rt=new Ee(0,0,lt,ot),yt=new Ee(0,0,lt,ot);let Pt=!1;const At=new La,Ft=new Uc;let Bt=!1,Ot=!1;const jt=new Vt,qt=new Z,he=new Ee,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Ie(){return P===null?at:1}let Y=i;function Ke(L,q){return e.getContext(L,q)}let Ae,fe,St,Ze,Kt,ie,O,C,J,mt,ut,bt,_t,ct,ht,Mt,V,j,et,pt,vt,xt,Nt;try{const L={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r187"),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),Y===null){const q="webgl2";if(Y=Ke(q,L),Y===null)throw Ke(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(L){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),we("WebGLRenderer: "+L.message),L}function Jt(){Ae=new eg(Y),Ae.init(),vt=new H1(Y,Ae),fe=new Wm(Y,Ae,t,vt),St=new O1(Y,Ae),fe.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),G=Y.createFramebuffer(),I=Y.createFramebuffer(),U=Y.createFramebuffer(),Ze=new sg(Y),Kt=new E1,ie=new G1(Y,Ae,St,Kt,fe,vt,Ze),O=new tg(E),C=new r0(Y),xt=new Hm(Y,C),J=new ig(Y,C,Ze,xt),mt=new rg(Y,J,C,xt,Ze),j=new ag(Y,fe,ie),ht=new Xm(Kt),ut=new T1(E,O,Ae,fe,xt,ht),bt=new $1(E,Kt),_t=new R1,ct=new F1(Ae),V=new Gm(E,O,St,mt,p,c),Mt=new B1(E,mt,fe),Nt=new K1(Y,Ze,fe,St),et=new Vm(Y,Ae,Ze),pt=new ng(Y,Ae,Ze),Ze.programs=ut.programs,E.capabilities=fe,E.extensions=Ae,E.properties=Kt,E.renderLists=_t,E.shadowMap=Mt,E.state=St,E.info=Ze}v!==1009&&(R=new cg(v,e.width,e.height,o,n,a));const gt=new q1(E,Y);this.xr=gt,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(L){L!==void 0&&(at=L,this.setSize(lt,ot,!1))},this.getSize=function(L){return L.set(lt,ot)},this.setSize=function(L,q,st=!0){if(gt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=L,ot=q,e.width=Math.floor(L*at),e.height=Math.floor(q*at),st===!0&&(e.style.width=L+"px",e.style.height=q+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(lt*at,ot*at).floor()},this.setDrawingBufferSize=function(L,q,st){lt=L,ot=q,at=st,e.width=Math.floor(L*st),e.height=Math.floor(q*st),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(v===1009){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(W)},this.getViewport=function(L){return L.copy(rt)},this.setViewport=function(L,q,st,Q){L.isVector4?rt.set(L.x,L.y,L.z,L.w):rt.set(L,q,st,Q),St.viewport(W.copy(rt).multiplyScalar(Ie()).round())},this.getScissor=function(L){return L.copy(yt)},this.setScissor=function(L,q,st,Q){L.isVector4?yt.set(L.x,L.y,L.z,L.w):yt.set(L,q,st,Q),St.scissor(X.copy(yt).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(L){St.setScissorTest(Pt=L)},this.setOpaqueSort=function(L){dt=L},this.setTransparentSort=function(L){ft=L},this.getClearColor=function(L){return L.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,st=!0){let Q=0;if(L){let tt=!1;if(P!==null){const Tt=P.texture.format;tt=g.has(Tt)}if(tt){const Tt=P.texture.type,kt=m.has(Tt),wt=V.getClearColor(),Lt=V.getClearAlpha(),Ht=wt.r,oe=wt.g,ge=wt.b;kt?(y[0]=Ht,y[1]=oe,y[2]=ge,y[3]=Lt,Y.clearBufferuiv(Y.COLOR,0,y)):(x[0]=Ht,x[1]=oe,x[2]=ge,x[3]=Lt,Y.clearBufferiv(Y.COLOR,0,x))}else Q|=Y.COLOR_BUFFER_BIT}q&&(Q|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&Y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),N=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),V.dispose(),_t.dispose(),ct.dispose(),ie.dispose(),Kt.dispose(),O.dispose(),mt.dispose(),J.dispose(),xt.dispose(),Nt.dispose(),ut.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ul),gt.removeEventListener("sessionend",fl),Qn.stop()};function Wt(L){L.preventDefault(),Tl("WebGLRenderer: Context Lost."),F=!0}function te(){Tl("WebGLRenderer: Context Restored."),F=!1;const L=Ze.autoReset,q=Mt.enabled,st=Mt.autoUpdate,Q=Mt.needsUpdate,tt=Mt.type;Jt(),Ze.autoReset=L,Mt.enabled=q,Mt.autoUpdate=st,Mt.needsUpdate=Q,Mt.type=tt}function Ct(L){we("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Fe(L){const q=L.target;q.removeEventListener("dispose",Fe),ai(q)}function ai(L){Ln(L),Kt.remove(L)}function Ln(L){const q=Kt.get(L).programs;q!==void 0&&(q.forEach(function(st){ut.releaseProgram(st)}),L.isShaderMaterial&&ut.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,st,Q,tt,Tt){q===null&&(q=Se);const kt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,wt=ef(L,q,st,Q,tt);St.setMaterial(Q,kt);let Lt=st.index,Ht=1;if(Q.wireframe===!0){if(Lt=J.getWireframeAttribute(st),Lt===void 0)return;Ht=2}const oe=st.drawRange,ge=st.attributes.position;let Ut=oe.start*Ht,ve=(oe.start+oe.count)*Ht;Tt!==null&&(Ut=Math.max(Ut,Tt.start*Ht),ve=Math.min(ve,(Tt.start+Tt.count)*Ht)),Lt!==null?(Ut=Math.max(Ut,0),ve=Math.min(ve,Lt.count)):ge!=null&&(Ut=Math.max(Ut,0),ve=Math.min(ve,ge.count));const Je=ve-Ut;if(Je<0||Je===1/0)return;xt.setup(tt,Q,wt,st,Lt);let Ge,Ue=et;if(Lt!==null&&(Ge=C.get(Lt),Ue=pt,Ue.setIndex(Ge)),tt.isMesh)Q.wireframe===!0?(St.setLineWidth(Q.wireframeLinewidth*Ie()),Ue.setMode(Y.LINES)):Ue.setMode(Y.TRIANGLES);else if(tt.isLine){let fi=Q.linewidth;fi===void 0&&(fi=1),St.setLineWidth(fi*Ie()),tt.isLineSegments?Ue.setMode(Y.LINES):tt.isLineLoop?Ue.setMode(Y.LINE_LOOP):Ue.setMode(Y.LINE_STRIP)}else tt.isPoints?Ue.setMode(Y.POINTS):tt.isSprite&&Ue.setMode(Y.TRIANGLES);if(tt.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Ue.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const fi=tt._multiDrawStarts,zt=tt._multiDrawCounts,bi=tt._multiDrawCount,Re=Lt?C.get(Lt).bytesPerElement:1,ts=Kt.get(Q).currentProgram.getUniforms();for(let pi=0;pi<bi;pi++)ts.setValue(Y,"_gl_DrawID",pi),Ue.render(fi[pi]/Re,zt[pi])}else if(tt.isInstancedMesh)Ue.renderInstances(Ut,Je,tt.count);else if(st.isInstancedBufferGeometry){const fi=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,zt=Math.min(st.instanceCount,fi);Ue.renderInstances(Ut,Je,zt)}else Ue.render(Ut,Je)};function dl(L,q,st,Q){N!==null&&L.isNodeMaterial&&N.setObject(Q,L),Bt===!0&&ht.setState(L,st,!1),L.transparent===!0&&L.side===2&&L.forceSinglePass===!1?(L.side=1,L.needsUpdate=!0,aa(L,q,Q),L.side=0,L.needsUpdate=!0,aa(L,q,Q),L.side=2):aa(L,q,Q)}this.compile=function(L,q,st=null){st===null&&(st=L),N!==null&&N.renderStart(L,q,st),T=ct.get(st),T.init(q),w.push(T),st.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),L!==st&&L.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Ot=this.localClippingEnabled,Bt=ht.init(this.clippingPlanes,Ot),Bt===!0&&ht.setGlobalState(this.clippingPlanes,q),N!==null&&Mt.render(T.state.shadowsArray,st,q);const Q=new Set;return L.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Tt=tt.material;if(Tt)if(Array.isArray(Tt))for(let kt=0;kt<Tt.length;kt++){const wt=Tt[kt];dl(wt,st,q,tt),Q.add(wt)}else dl(Tt,st,q,tt),Q.add(Tt)}),T=w.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(L,q,st=null){const Q=this.compile(L,q,st);return new Promise(tt=>{function Tt(){if(Q.forEach(function(kt){const Lt=Kt.get(kt).currentProgram;(Lt===void 0||Lt.isReady())&&Q.delete(kt)}),Q.size===0){tt(L);return}setTimeout(Tt,10)}Ae.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let po=null;function Qu(L){po&&po(L)}function ul(){Qn.stop()}function fl(){Qn.start()}const Qn=new Vd;Qn.setAnimationLoop(Qu),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(L){po=L,gt.setAnimationLoop(L),L===null?Qn.stop():Qn.start()},gt.addEventListener("sessionstart",ul),gt.addEventListener("sessionend",fl),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(L,q);const st=gt.enabled===!0&&gt.isPresenting===!0,Q=R!==null&&(P===null||st)&&R.begin(E,P);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),L.isScene===!0&&L.onBeforeRender(E,L,q,P),T=ct.get(L,w.length),T.init(q),T.state.textureUnits=ie.getTextureUnits(),w.push(T),jt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ft.setFromArrayCamera(q):At.setFromProjectionMatrix(jt,2e3,q.reversedDepth),Ot=this.localClippingEnabled,Bt=ht.init(this.clippingPlanes,Ot),S=_t.get(L,M.length),S.init(),M.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){const kt=E.xr.getDepthSensingMesh();kt!==null&&mo(kt,q,-1/0,E.sortObjects)}mo(L,q,0,E.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),E.sortObjects===!0&&S.sort(dt,ft),me=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,me&&V.addToRenderList(S,L),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&ht.beginShadows();const tt=T.state.shadowsArray;if(Mt.render(tt,L,q),Bt===!0&&ht.endShadows(),(Q&&R.hasRenderPass())===!1){const kt=S.opaque,wt=S.transmissive;if(T.setupLights(),q.isArrayCamera){const Lt=q.cameras;if(wt.length>0)for(let Ht=0,oe=Lt.length;Ht<oe;Ht++){const ge=Lt[Ht];ml(kt,wt,L,ge)}me&&V.render(L);for(let Ht=0,oe=Lt.length;Ht<oe;Ht++){const ge=Lt[Ht];pl(S,L,ge,ge.viewport)}}else wt.length>0&&ml(kt,wt,L,q),me&&V.render(L),pl(S,L,q)}P!==null&&B===0&&(ie.updateMultisampleRenderTarget(P),ie.updateRenderTargetMipmap(P)),Q&&R.end(E),L.isScene===!0&&L.onAfterRender(E,L,q),xt.resetDefaultState(),k=-1,z=null,w.pop(),w.length>0?(T=w[w.length-1],ie.setTextureUnits(T.state.textureUnits),Bt===!0&&ht.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?S=M[M.length-1]:S=null,N!==null&&N.renderEnd()};function mo(L,q,st,Q){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)st=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){const kt=q.isArrayCamera?Ft:At;if(!L.frustumCulled||L.intersectsFrustum(kt)){Q&&he.setFromMatrixPosition(L.matrixWorld).applyMatrix4(jt);const wt=mt.update(L),Lt=L.material;Lt.visible&&S.push(L,wt,Lt,st,he.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){const kt=q.isArrayCamera?Ft:At;if(!L.frustumCulled||L.intersectsFrustum(kt)){const wt=mt.update(L),Lt=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),he.copy(L.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),he.copy(wt.boundingSphere.center)),he.applyMatrix4(L.matrixWorld).applyMatrix4(jt)),Array.isArray(Lt)){const Ht=wt.groups;for(let oe=0,ge=Ht.length;oe<ge;oe++){const Ut=Ht[oe],ve=Lt[Ut.materialIndex];ve&&ve.visible&&S.push(L,wt,ve,st,he.z,Ut,q)}}else Lt.visible&&S.push(L,wt,Lt,st,he.z,null,q)}}}const Tt=L.children;for(let kt=0,wt=Tt.length;kt<wt;kt++)mo(Tt[kt],q,st,Q)}function pl(L,q,st,Q){const{opaque:tt,transmissive:Tt,transparent:kt}=L;T.setupLightsView(st),Bt===!0&&ht.setGlobalState(E.clippingPlanes,st),Q&&St.viewport(W.copy(Q)),tt.length>0&&Xa(tt,q,st),Tt.length>0&&Xa(Tt,q,st),kt.length>0&&Xa(kt,q,st),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function ml(L,q,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){const Ut=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new Ai(1,1,{generateMipmaps:!0,type:Ut?1016:1009,minFilter:1008,samples:Math.max(4,fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}const Tt=T.state.transmissionRenderTarget[Q.id],kt=Q.viewport||W;Tt.setSize(kt.z*E.transmissionResolutionScale,kt.w*E.transmissionResolutionScale);const wt=E.getRenderTarget(),Lt=E.getActiveCubeFace(),Ht=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(H),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),me&&V.render(st);const oe=E.toneMapping;E.toneMapping=0;const ge=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),Bt===!0&&ht.setGlobalState(E.clippingPlanes,Q),Xa(L,st,Q),ie.updateMultisampleRenderTarget(Tt),ie.updateRenderTargetMipmap(Tt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let ve=0,Je=q.length;ve<Je;ve++){const Ge=q[ve],{object:Ue,geometry:fi,material:zt,group:bi}=Ge;if(zt.side===2&&Ue.layers.test(Q.layers)){const Re=zt.side;zt.side=1,zt.needsUpdate=!0,gl(Ue,st,Q,fi,zt,bi),zt.side=Re,zt.needsUpdate=!0,Ut=!0}}Ut===!0&&(ie.updateMultisampleRenderTarget(Tt),ie.updateRenderTargetMipmap(Tt))}E.setRenderTarget(wt,Lt,Ht),E.setClearColor(H,K),ge!==void 0&&(Q.viewport=ge),E.toneMapping=oe}function Xa(L,q,st){const Q=q.isScene===!0?q.overrideMaterial:null;for(let tt=0,Tt=L.length;tt<Tt;tt++){const kt=L[tt],{object:wt,geometry:Lt,group:Ht}=kt;let oe=kt.material;oe.allowOverride===!0&&Q!==null&&(oe=Q),wt.layers.test(st.layers)&&gl(wt,q,st,Lt,oe,Ht)}}function gl(L,q,st,Q,tt,Tt){N!==null&&tt.isNodeMaterial&&N.setObject(L,tt),L.onBeforeRender(E,q,st,Q,tt,Tt),L.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),tt.onBeforeRender(E,q,st,Q,L,Tt),tt.transparent===!0&&tt.side===2&&tt.forceSinglePass===!1?(tt.side=1,tt.needsUpdate=!0,E.renderBufferDirect(st,q,Q,tt,L,Tt),tt.side=0,tt.needsUpdate=!0,E.renderBufferDirect(st,q,Q,tt,L,Tt),tt.side=2):E.renderBufferDirect(st,q,Q,tt,L,Tt),L.onAfterRender(E,q,st,Q,tt,Tt)}function vl(L){let q=0;for(const st of L)st.texture!==null&&q++;return q}function aa(L,q,st){q.isScene!==!0&&(q=Se);const Q=Kt.get(L),tt=T.state.lights,Tt=T.state.shadowsArray,kt=tt.state.version,wt=ut.getParameters(L,tt.state,Tt,q,st,T.state.lightProbeGridArray),Lt=ut.getProgramCacheKey(wt);let Ht=Q.programs;Q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;const oe=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Q.envMap=O.get(L.envMap||Q.environment,oe),Q.envMapRotation=Q.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,Ht===void 0&&(L.addEventListener("dispose",Fe),Ht=new Map,Q.programs=Ht,Q.programVariants=new Map);let ge=Ht.get(Lt);if(ge!==void 0){if(Q.currentProgram===ge&&Q.lightsStateVersion===kt)return xl(L,wt),ge}else wt.uniforms=ut.getUniforms(L),N!==null&&L.isNodeMaterial&&N.build(L,st,wt),L.onBeforeCompile(wt,E),ge=ut.acquireProgram(wt,Lt),Ht.set(Lt,ge),Q.uniforms=wt.uniforms;const Ut=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ut.clippingPlanes=ht.uniform),xl(L,wt),Q.needsLights=sf(L),Q.lightsStateVersion=kt,Q.needsLights&&(Ut.ambientLightColor.value=tt.state.ambient,Ut.lightProbe.value=tt.state.probe,Ut.sunLights.value=tt.state.sun,Ut.sunLightShadows.value=tt.state.sunShadow,Ut.directionalLights.value=tt.state.directional,Ut.directionalLightShadows.value=tt.state.directionalShadow,Ut.spotLights.value=tt.state.spot,Ut.spotLightShadows.value=tt.state.spotShadow,Ut.rectAreaLights.value=tt.state.rectArea,Ut.ltc_1.value=tt.state.rectAreaLTC1,Ut.ltc_2.value=tt.state.rectAreaLTC2,Ut.pointLights.value=tt.state.point,Ut.pointLightShadows.value=tt.state.pointShadow,Ut.hemisphereLights.value=tt.state.hemi,Ut.sunShadowMatrix.value=tt.state.sunShadowMatrix,Ut.sunShadowCascade.value=tt.state.sunShadowCascade,Ut.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ut.spotLightMatrix.value=tt.state.spotLightMatrix,Ut.spotLightMap.value=tt.state.spotLightMap,Ut.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=vl(T.state.lightProbeGridArray),Q.currentProgram=ge,Q.uniformsList=null,ge}function tf(L,q,st,Q,tt){const Tt=Kt.get(L),kt=Tt.currentProgram.id+","+Q+","+tt;let wt=Tt.programVariants.get(kt);return wt===void 0?(wt=aa(L,q,st),Tt.programVariants.set(kt,wt)):(Tt.currentProgram=wt,Tt.uniformsList=null,Tt.outputColorSpace=Q,Tt.toneMapping=tt),wt}function yl(L){if(L.uniformsList===null){const q=L.currentProgram.getUniforms();L.uniformsList=Cr.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function xl(L,q){const st=Kt.get(L);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function ef(L,q,st,Q,tt){q.isScene!==!0&&(q=Se),ie.resetTextureUnits();const Tt=q.fog,kt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,wt=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xe.workingColorSpace,Lt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ht=O.get(Q.envMap||kt,Lt),oe=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ge=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ut=!!st.morphAttributes.position,ve=!!st.morphAttributes.normal,Je=!!st.morphAttributes.color;let Ge=0;Q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ge=E.toneMapping);const Ue=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,fi=Ue!==void 0?Ue.length:0,zt=Kt.get(Q),bi=T.state.lights;if(Bt===!0&&(Ot===!0||L!==z)){const qe=L===z&&Q.id===k;ht.setState(Q,L,qe)}let Re=!1,ts=!1;Q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==bi.state.version||tt.isBatchedMesh&&zt.batching===!1||!tt.isBatchedMesh&&zt.batching===!0||tt.isBatchedMesh&&zt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&zt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&zt.instancing===!1||!tt.isInstancedMesh&&zt.instancing===!0||tt.isSkinnedMesh&&zt.skinning===!1||!tt.isSkinnedMesh&&zt.skinning===!0||tt.isInstancedMesh&&zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&zt.instancingMorph===!1&&tt.morphTexture!==null||zt.envMap!==Ht||Q.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ht.numPlanes||zt.numIntersection!==ht.numIntersection)||zt.vertexAlphas!==oe||zt.vertexTangents!==ge||zt.morphTargets!==Ut||zt.morphNormals!==ve||zt.morphColors!==Je||zt.morphTargetsCount!==fi||zt.numLightProbeGrids!==vl(T.state.lightProbeGridArray)?Re=!0:(zt.outputColorSpace!==wt||zt.toneMapping!==Ge)&&(ts=!0):(Re=!0,zt.__version=Q.version);let pi=zt.currentProgram;(Re===!0||ts===!0)&&(pi=ts===!0?tf(Q,q,tt,wt,Ge):aa(Q,q,tt),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,pi,zt));let qa=!1,Dn=!1,es=!1;const _e=pi.getUniforms(),li=zt.uniforms;if(St.useProgram(pi.program)&&(qa=!0,Dn=!0,es=!0),Q.id!==k&&(k=Q.id,Dn=!0),qa||z!==L){St.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),_e.setValue(Y,"projectionMatrix",L.projectionMatrix),_e.setValue(Y,"viewMatrix",L.matrixWorldInverse);const ri=_e.map.cameraPosition;ri!==void 0&&ri.setValue(Y,qt.setFromMatrixPosition(L.matrixWorld)),fe.logarithmicDepthBuffer&&_e.setValue(Y,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&_e.setValue(Y,"isOrthographic",L.isOrthographicCamera===!0),z!==L&&(z=L,Dn=!0,es=!0)}if(zt.needsLights&&(bi.state.sunShadowMap.length>0&&_e.setValue(Y,"sunShadowMap",bi.state.sunShadowMap,ie),bi.state.directionalShadowMap.length>0&&_e.setValue(Y,"directionalShadowMap",bi.state.directionalShadowMap,ie),bi.state.spotShadowMap.length>0&&_e.setValue(Y,"spotShadowMap",bi.state.spotShadowMap,ie),bi.state.pointShadowMap.length>0&&_e.setValue(Y,"pointShadowMap",bi.state.pointShadowMap,ie)),tt.isSkinnedMesh){_e.setOptional(Y,tt,"bindMatrix"),_e.setOptional(Y,tt,"bindMatrixInverse");const qe=tt.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),_e.setValue(Y,"boneTexture",qe.boneTexture,ie))}tt.isBatchedMesh&&(_e.setOptional(Y,tt,"batchingTexture"),_e.setValue(Y,"batchingTexture",tt._matricesTexture,ie),_e.setOptional(Y,tt,"batchingIdTexture"),_e.setValue(Y,"batchingIdTexture",tt._indirectTexture,ie),_e.setOptional(Y,tt,"batchingColorTexture"),tt._colorsTexture!==null&&_e.setValue(Y,"batchingColorTexture",tt._colorsTexture,ie));const Vi=st.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&j.update(tt,st,pi),(Dn||zt.receiveShadow!==tt.receiveShadow)&&(zt.receiveShadow=tt.receiveShadow,_e.setValue(Y,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(li.envMapIntensity.value=q.environmentIntensity),li.dfgLUT!==void 0&&(li.dfgLUT.value=j1()),Dn){if(_e.setValue(Y,"toneMappingExposure",E.toneMappingExposure),zt.needsLights&&nf(li,es),Tt&&Q.fog===!0&&bt.refreshFogUniforms(li,Tt),bt.refreshMaterialUniforms(li,Q,at,ot,T.state.transmissionRenderTarget[L.id]),zt.needsLights&&zt.numLightProbeGrids>0){const qe=_;let ri=0;for(const hn of T.state.lightProbeGridArray)hn.texture!==null&&(qe.textures[ri]=hn.texture,qe.min[ri]=hn.boundingBox.min,qe.max[ri]=hn.boundingBox.max,qe.resolution[ri]=hn.resolution,ri++);for(const hn in qe)qe[hn].length=ri;li.probesSH.value=qe.textures,li.probesMin.value=qe.min,li.probesMax.value=qe.max,li.probesResolution.value=qe.resolution}Cr.upload(Y,yl(zt),li,ie)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Cr.upload(Y,yl(zt),li,ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&_e.setValue(Y,"center",tt.center),_e.setValue(Y,"modelViewMatrix",tt.modelViewMatrix),_e.setValue(Y,"normalMatrix",tt.normalMatrix),_e.setValue(Y,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){const qe=Q.uniformsGroups;for(let ri=0,hn=qe.length;ri<hn;ri++){const Ml=qe[ri];Nt.update(Ml,pi),Nt.bind(Ml,pi)}}return pi}function nf(L,q){L.ambientLightColor.needsUpdate=q,L.lightProbe.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function sf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(L,q,st){const Q=Kt.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Kt.get(L.texture).__webglTexture=q,Kt.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){const st=Kt.get(L);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,st=0){P=L,D=q,B=st;let Q=null,tt=!1,Tt=!1;if(L){const wt=Kt.get(L);if(wt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(Y.FRAMEBUFFER,wt.__webglFramebuffer),W.copy(L.viewport),X.copy(L.scissor),nt=L.scissorTest,St.viewport(W),St.scissor(X),St.setScissorTest(nt),k=-1;return}else if(wt.__webglFramebuffer===void 0)ie.setupRenderTarget(L);else if(wt.__hasExternalTextures)ie.rebindTextures(L,Kt.get(L.texture).__webglTexture,Kt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const oe=L.depthTexture;if(wt.__boundDepthTexture!==oe){if(oe!==null&&Kt.has(oe)&&(L.width!==oe.image.width||L.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(L)}}const Lt=L.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);const Ht=Kt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ht[q])?Q=Ht[q][st]:Q=Ht[q],tt=!0):L.samples>0&&ie.useMultisampledRTT(L)===!1?Q=Kt.get(L).__webglMultisampledFramebuffer:Array.isArray(Ht)?Q=Ht[st]:Q=Ht,W.copy(L.viewport),X.copy(L.scissor),nt=L.scissorTest}else W.copy(rt).multiplyScalar(at).floor(),X.copy(yt).multiplyScalar(at).floor(),nt=Pt;if(st!==0&&(Q=G),St.bindFramebuffer(Y.FRAMEBUFFER,Q)&&St.drawBuffers(L,Q),St.viewport(W),St.scissor(X),St.setScissorTest(nt),tt){const wt=Kt.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,wt.__webglTexture,st)}else if(Tt){const wt=q;for(let Lt=0;Lt<L.textures.length;Lt++){const Ht=Kt.get(L.textures[Lt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Lt,Ht.__webglTexture,st,wt)}}else if(L!==null&&st!==0){const wt=Kt.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,wt.__webglTexture,st)}k=-1};function bl(L){const q=Kt.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=fe.textureFormatReadable(L.format),q.__typeReadable=fe.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,st,Q,tt,Tt,kt,wt=0){if(!(L&&L.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&kt!==void 0&&(Lt=Lt[kt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){St.bindFramebuffer(Y.FRAMEBUFFER,Lt);try{const Ht=L.textures[wt],oe=Ht.format,ge=Ht.type;L.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+wt);const Ut=bl(Ht);if(Ut.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-Q&&st>=0&&st<=L.height-tt&&Y.readPixels(q,st,Q,tt,vt.convert(oe),vt.convert(ge),Tt)}finally{const Ht=P!==null?Kt.get(P).__webglFramebuffer:null;St.bindFramebuffer(Y.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,q,st,Q,tt,Tt,kt,wt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Kt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&kt!==void 0&&(Lt=Lt[kt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(q>=0&&q<=L.width-Q&&st>=0&&st<=L.height-tt){St.bindFramebuffer(Y.FRAMEBUFFER,Lt);const Ht=L.textures[wt],oe=Ht.format,ge=Ht.type;L.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+wt);const Ut=bl(Ht);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ve=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ve),Y.bufferData(Y.PIXEL_PACK_BUFFER,Tt.byteLength,Y.STREAM_READ),Y.readPixels(q,st,Q,tt,vt.convert(oe),vt.convert(ge),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Je=P!==null?Kt.get(P).__webglFramebuffer:null;St.bindFramebuffer(Y.FRAMEBUFFER,Je);const Ge=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await cf(Y,Ge,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,ve),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Tt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(ve),Y.deleteSync(Ge),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,st=0){const Q=Math.pow(2,-st),tt=Math.floor(L.image.width*Q),Tt=Math.floor(L.image.height*Q),kt=q!==null?q.x:0,wt=q!==null?q.y:0;ie.setTexture2D(L,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,st,0,0,kt,wt,tt,Tt),St.unbindTexture()},this.copyTextureToTexture=function(L,q,st=null,Q=null,tt=0,Tt=0){let kt,wt,Lt,Ht,oe,ge,Ut,ve,Je;const Ge=L.isCompressedTexture?L.mipmaps[Tt]:L.image;if(st!==null)kt=st.max.x-st.min.x,wt=st.max.y-st.min.y,Lt=st.isBox3?st.max.z-st.min.z:1,Ht=st.min.x,oe=st.min.y,ge=st.isBox3?st.min.z:0;else{const _e=Math.pow(2,-tt);kt=Math.floor(Ge.width*_e),wt=Math.floor(Ge.height*_e),L.isDataArrayTexture?Lt=Ge.depth:L.isData3DTexture?Lt=Math.floor(Ge.depth*_e):Lt=1,Ht=0,oe=0,ge=0}Q!==null?(Ut=Q.x,ve=Q.y,Je=Q.z):(Ut=0,ve=0,Je=0);const Ue=vt.convert(q.format),fi=vt.convert(q.type);let zt;q.isData3DTexture?(ie.setTexture3D(q,0),zt=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ie.setTexture2DArray(q,0),zt=Y.TEXTURE_2D_ARRAY):(ie.setTexture2D(q,0),zt=Y.TEXTURE_2D),St.activeTexture(Y.TEXTURE0),St.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),St.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),St.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);const bi=St.getParameter(Y.UNPACK_ROW_LENGTH),Re=St.getParameter(Y.UNPACK_IMAGE_HEIGHT),ts=St.getParameter(Y.UNPACK_SKIP_PIXELS),pi=St.getParameter(Y.UNPACK_SKIP_ROWS),qa=St.getParameter(Y.UNPACK_SKIP_IMAGES);St.pixelStorei(Y.UNPACK_ROW_LENGTH,Ge.width),St.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ge.height),St.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ht),St.pixelStorei(Y.UNPACK_SKIP_ROWS,oe),St.pixelStorei(Y.UNPACK_SKIP_IMAGES,ge);const Dn=L.isDataArrayTexture||L.isData3DTexture,es=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){const _e=Kt.get(L),li=Kt.get(q),Vi=Kt.get(_e.__renderTarget),qe=Kt.get(li.__renderTarget);St.bindFramebuffer(Y.READ_FRAMEBUFFER,Vi.__webglFramebuffer),St.bindFramebuffer(Y.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let ri=0;ri<Lt;ri++)Dn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.get(L).__webglTexture,tt,ge+ri),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.get(q).__webglTexture,Tt,Je+ri)),Y.blitFramebuffer(Ht,oe,Ht+kt,oe+wt,Ut,ve,Ut+kt,ve+wt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);St.bindFramebuffer(Y.READ_FRAMEBUFFER,null),St.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(tt!==0||L.isRenderTargetTexture||Kt.has(L)){const _e=Kt.get(L),li=Kt.get(q);St.bindFramebuffer(Y.READ_FRAMEBUFFER,I),St.bindFramebuffer(Y.DRAW_FRAMEBUFFER,U);for(let Vi=0;Vi<Lt;Vi++)Dn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,_e.__webglTexture,tt,ge+Vi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,_e.__webglTexture,tt),es?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,li.__webglTexture,Tt,Je+Vi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,li.__webglTexture,Tt),tt!==0?Y.blitFramebuffer(Ht,oe,Ht+kt,oe+wt,Ut,ve,Ut+kt,ve+wt,Y.COLOR_BUFFER_BIT,Y.NEAREST):es?Y.copyTexSubImage3D(zt,Tt,Ut,ve,Je+Vi,Ht,oe,kt,wt):Y.copyTexSubImage2D(zt,Tt,Ut,ve,Ht,oe,kt,wt);St.bindFramebuffer(Y.READ_FRAMEBUFFER,null),St.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else es?L.isDataTexture||L.isData3DTexture?Y.texSubImage3D(zt,Tt,Ut,ve,Je,kt,wt,Lt,Ue,fi,Ge.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(zt,Tt,Ut,ve,Je,kt,wt,Lt,Ue,Ge.data):Y.texSubImage3D(zt,Tt,Ut,ve,Je,kt,wt,Lt,Ue,fi,Ge):L.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Tt,Ut,ve,kt,wt,Ue,fi,Ge.data):L.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Tt,Ut,ve,Ge.width,Ge.height,Ue,Ge.data):Y.texSubImage2D(Y.TEXTURE_2D,Tt,Ut,ve,kt,wt,Ue,fi,Ge);St.pixelStorei(Y.UNPACK_ROW_LENGTH,bi),St.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Re),St.pixelStorei(Y.UNPACK_SKIP_PIXELS,ts),St.pixelStorei(Y.UNPACK_SKIP_ROWS,pi),St.pixelStorei(Y.UNPACK_SKIP_IMAGES,qa),Tt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&Y.generateMipmap(zt),St.unbindTexture()},this.initRenderTarget=function(L){Kt.get(L).__webglFramebuffer===void 0&&ie.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ie.setTextureCube(L,0):L.isData3DTexture?ie.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ie.setTexture2DArray(L,0):ie.setTexture2D(L,0),St.unbindTexture()},this.resetState=function(){D=0,B=0,P=null,St.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const Ph=["spruce","aspen"],Lh=["spruce","aspen","stump","raccoon-n","fox-n","raccoon","fox","crow","rat","rabbit","mantle","mantle-n","branch","branch-n","bark","bark-n","stone","stone-n","sky","fir","sedge","prairie","moss","soil","cedar","feathers","down","willow","weed","fern"],Dh=["spruce","aspen","bole","stump","raccoon","fox","crow","rat","rabbit","juvenile","owl","stone","branch","willow","weed","fern"],Da=s=>window.fieldFiles?.[s]??"./field/"+s;async function Q1(s){return tv(await(await fetch(Da(s+".bin"))).arrayBuffer())}function tv(s){const t=new DataView(s),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=t.getFloat32(8,!0),a=new Float32Array(e*3),r=new Float32Array(e*3),o=new Float32Array(e*2);for(let h=0;h<e;h++){const u=12+h*14;for(let f=0;f<3;f++)a[h*3+f]=t.getInt16(u+f*2,!0)*n/32767,r[h*3+f]=t.getInt8(u+6+f)/127;for(let f=0;f<2;f++)o[h*2+f]=t.getUint16(u+10+f*2,!0)/65535}const c=12+14*e,l=e>65535?new Uint32Array(s.slice(c),0,i):new Uint16Array(s,c,i),d=new ci;return d.setAttribute("position",new We(a,3)),d.setAttribute("normal",new We(r,3)),d.setAttribute("uv",new We(o,2)),d.setIndex(new We(l,1)),d}async function ev(s){const t={},e={},i={},n=new Jf,a=typeof createImageBitmap=="function"?new i0:null;let r=0;const o=()=>s(++r/(Lh.length+Dh.length+Ph.length));return await Promise.all([...Ph.map(async c=>{const l=await fetch(Da(c+"-tips.bin"));t[c]=new Float32Array(await l.arrayBuffer()),o()}),...Lh.map(async c=>{const l=Da(c+".webp"),d=c.startsWith("raccoon")||c.startsWith("fox"),h=a&&!d?await a.loadAsync(l).catch(()=>null):null,u=h?new hi(h):await n.loadAsync(l);h&&(u.needsUpdate=!0),u.flipY=!1,u.wrapS=1e3,c!=="sky"&&(u.wrapT=1e3),!c.endsWith("-n")&&c!=="sky"&&c!=="down"&&(u.colorSpace=wi),u.anisotropy=c==="mantle"?8:4,e[c]=u,o()}),...Dh.map(async c=>{i[c]=await Q1(c),o()})]),{maps:e,meshes:i,tips:t}}const Gt=Math.PI*2,iv=Math.PI/180,$=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),it=(s,t,e)=>s+(t-s)*e,pc=s=>s*s*(3-2*s),b=(s,t,e)=>pc($((e-s)/(t-s))),ae=(s,t,e,i)=>it(s,t,1-Math.exp(-e*i)),$t=s=>s-Gt*Math.floor((s+Math.PI)/Gt),tu=s=>Math.round(360+s*180/Math.PI)%360,Va=s=>["N","NE","E","SE","S","SW","W","NW"][Math.round(tu(s)/45)%8],He=s=>({x:Math.sin(s),z:-Math.cos(s)}),Dt=(s,t)=>Math.atan2(t.x-s.x,s.z-t.z),Et=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z),De=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z);function ye(s){let t=s;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function ke(s,t){const e=Math.floor(s),i=Math.floor(t),n=(r,o)=>{let c=Math.imul(r,1588635695)^Math.imul(o,1117695901);return c=Math.imul(c^c>>>15,2246822519),((c^c>>>13)>>>0)/2147483648-1},a=pc(s-e);return it(it(n(e,i),n(e+1,i),a),it(n(e,i+1),n(e+1,i+1),a),pc(t-i))}const Ma=s=>{const t=Math.floor((s+24)%24*60+1e-4);return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},nv=13.34,Vc=8.64,sv=17.76,eu=13.65,iu=7.48,Yt=(s,t,e,i,n)=>b(t,e,s)*(1-b(i,n,s));function Wc(s,t=!1){return t?4.78+s-.49*b(.1,1.72,s)+.53*b(2.23,3.86,s):s}function Xo(s){let t=0,e=eu;for(let i=0;i<22;i++){const n=(t+e)/2;Wc(n,!0)<s?t=n:e=n}return(t+e)/2}const Gn=[[-1,1,-1],[-3,-1,.79],[1,3,1.83],[3,6,2.13],[-6,-3,3.29],[6,10,3.48],[10,14,4.33],[14,18,4.52],[18,22,4.67],[-10,-6,5.88],[-14,-10,7.45]],Ih=[[Gn[1][2],.33],[Gn[2][2],.41],[Gn[3][2],.39],[Gn[4][2],.49],[Gn[7][2],.71],[Gn[9][2],.57],[6.21,.38],[Gn[10][2],.88]];function nu(s,t=!1){const e=Yt(s,.45,.73,.82,1.18)+.61*Yt(s,1.54,1.81,1.85,2.01)+.82*Yt(s,1.97,2.11,2.16,2.59),i=Yt(s,2.93,3.32,3.46,4.03),n=Yt(s,4.16,4.56,4.69,5.35),a=Yt(s,5.47,5.94,6.01,6.16)+.77*Yt(s,6.08,6.29,6.37,6.94),r=Yt(s,7.02,7.61,7.83,8.36),o=.12*e+.36*i+.51*n+.73*a+r,c=b(7.44,8.91,s),l=Yt(s,8.33,8.79,8.88,9.61)+.63*Yt(s,9.83,10.14,10.24,10.76),d=b(8.48,9.37,s),h=b(9.92,10.96,s),u=Yt(s,11.17,11.49,11.61,11.91)+.47*Yt(s,11.88,12.06,12.12,12.52)+.76*Yt(s,14.55,14.84,14.93,15.34),f=Yt(s,11.07,11.54,11.71,12.39)+.44*Yt(s,14.44,14.91,15.02,15.87),p=Math.sin((t?4.73:4.18)*s+.37*Math.sin(2.32*s))+.22*Math.cos(9.1*s+.34),v=(Math.sin(33*s+.6)+.41*Math.sin(52*s))*(o+.71*l+.22*f),g=.13*b(.55,.81,s)+.14*b(1.76,2.16,s)+.18*b(3.12,3.36,s)+.19*b(4.35,4.58,s)+.21*b(5.76,6.21,s)+.15*b(7.14,7.53,s),m=.032*b(3.12,3.51,s)+.059*b(4.26,4.73,s)+.15*b(5.61,6.44,s)+.188*b(7.06,7.52,s),y=.051*i+.109*n+.179*a+.297*r,x=m+y+.008*v*b(2.86,3.38,s),_=b(iu,8.48,s);return{t:s,tick:e,breach:g,shoulder:i,brace:n,strain:a,thrust:r,effort:o,roll:c,scramble:l,rest:d,settle:h,peep:u,tryLift:f,breath:p,quiver:v,open:x,release:_}}const _a=216;function Xc(s){return 45+Math.sin(s*.035+.42)*18+Math.sin(s*.088-.73)*4+Math.sin(s*.016)*12}function Hi(s,t){const e=Xc(t),i=6.4+2.9*Math.cos(t*.06)+30*Math.exp(-((t+102)**2)/1440)+8*Math.exp(-((t-85)**2)/1511);return Math.abs(s-e)-i+ke(s*.1,t*.1)*1.65+ke(s*.34,t*.34)*.31}function Fi(s,t){const e=Math.sqrt(s*s+t*t),i=Hi(s,t),n=ke(s*.024+7,t*.024+9),a=2.7+1.9*ke(s*.012+12,t*.012-2)+.86*n+.21*ke(s*.056,t*.056)+.04*ke(s*.19,t*.19),r=Math.max(.57,a)+b(58,231,e)*(6+6*ke(s*.009,t*.009+34)),o=3.4*Math.exp(-(s*s/790+(t-5)**2/340)),c=1-.71*Math.exp(-(((s+.162*t)/97)**2)),l=b(203,451,e)*(55+37*ke(s*.005,t*.005)+17*n+6*ke(s*.055,t*.055))*c;return it(Math.max(-2.4,i*.16),r+o,b(.4,26,i))+l}const Be=(s,t)=>Math.max(0,Fi(s,t)),nn=(s,t,e=0)=>({x:s,y:Be(s,t)+e,z:t}),xi=(s,t,e,i,n,a="post")=>({...nn(s,t,e),name:i,angle:n,kind:a}),It=xi(0,0,5.8,"Nest tree",0,"nest"),ce=[It,xi(-14,-30,1.77,"North fence",.42),xi(13,-46,2.9,"River snag",.72,"snag"),xi(-56,-16,3.55,"Old pine",1.42,"snag"),xi(-53,14,1.72,"South fence",1.55),xi(-12,42,2.95,"Grove edge",2.63,"snag"),xi(25,29,1.82,"Marsh post",-2.47),xi(76,-15,4.2,"East bank",-1.07,"snag"),xi(102,-93,3.8,"Oxbow",-1,"snag"),xi(-41,-90,4.3,"Aspen rise",.41,"snag"),xi(-93,-67,1.9,"West gate",1.12),xi(-105,84,3.59,"Upper meadow",2.71,"snag"),xi(73,104,2.93,"Sand bar",-.73,"snag"),xi(-31,134,2.59,"South saddle",2.33,"snag"),xi(125,27,1.91,"High pass",-.8),xi(-4,-152,3.7,"North ridge",.24,"snag")],$n={x:-.815,z:.088,y:It.y+.17},xn={x:-.61,z:.289,y:$n.y-.041},av=[xn,{x:xn.x+.049,y:xn.y+.005,z:xn.z-.074},{x:xn.x+.026,y:xn.y+.023,z:xn.z-.031}],su={x:-1.37,y:It.y+.543,z:.467},qc=[[{x:-.681,y:It.y+.215,z:-.234},{x:-1.19,y:It.y+1.59,z:-1.93}],[{x:-.957,y:It.y+.174,z:.456},{x:-.59,y:It.y+1.16,z:-1.37}]],au=[{x:-.272,y:It.y+.126,z:-.598},{x:-.343,y:It.y+.083,z:.628}];function ru(s){const t=c=>s?{...c,y:c.y-s}:c,e=t(It),i=t($n),n=av.map(t),a=au.map(t),r=qc.map(c=>c.map(t)),o={...e,...r[0][0],name:s?"Lower hollow":"Upper fork"};return{drop:s,perch:e,mate:o,cup:i,floor:{...i,y:i.y-.057},grips:a,ledges:r,foothold:t(su),family:a.map(c=>({...e,...c})),food:c=>n[Math.min(c,n.length-1)]}}const Qs=ru(0),En=ru(2.62),Yc=s=>({x:s.x-Math.cos(s.angle)*1.33,z:s.z-Math.sin(s.angle)*1.33});function ro(s,t){return Et({x:s,z:t},It)<16?"Nest tree":Math.abs(Hi(s,t))<8?"Reed beds":Hi(s,t)<0?t<-52?"Oxbow":"River bend":t<-112?"North ridge":t>84?"Upper meadow":s>50?"East bank":s<-64?"Pine hollow":"West meadow"}function Kn(s,t){const e=ke(15+s*.018,t*.018)+.34*ke(s*.05,t*.05-55),i=b(14,93,Math.hypot(s,t));return $(b(-.15,.57,e)*i+.78*b(137,200,Math.hypot(s,t))+.22*b(19,1,Math.abs(Hi(s,t)))*i)}function $c(s,t){return(.19+.24*b(-.6,.8,ke(s*.14,t*.14))+.11*ke(s*.46,t*.46))*(1-.54*Kn(s,t))}function rv(){const s=ye(9411),t=[],e=(i,n,a,r=!0)=>{t.push({...nn(i,n,-.23),height:a,radius:a*.0125,seed:Math.floor(s()*1e8),live:r})};for(let i=0;i<4900;i++){const n=(s()-.5)*492,a=(s()-.5)*492;Hi(n,a)<.7||s()>.012+Kn(n,a)*.57||Math.abs(n)<15&&a<12&&a>-73||Math.hypot(n,a)<16||ce.some(r=>Et({x:n,z:a},r)<7)||t.some(r=>Et(r,{x:n,z:a})<3.05)||e(n,a,4.5+s()*11+Kn(n,a)*5.4,s()>.05)}for(const[i,n,a]of[[-5,5,14],[6,9,17],[9,12,14],[-9,-8,12],[-16,-13,16],[-12,-10,9],[16,-13,8],[18,-15,14],[22,-19,9],[-21,-4,11],[25,-4,12],[-5,12,19],[3,14,10]])e(i,n,a);return t}const ta=rv();function ov(){const s=[],t=new Map;for(const e of ta){if(e.live||e.height<7||Math.hypot(e.x,e.z)>180)continue;const i=Math.atan2(-e.z,-e.x),n=ta.filter(l=>l!==e&&Et(l,e)<12);let a=-1,r=i;for(let l=0;l<12;l++){const d=i+l*Math.PI/6,h=Math.cos(d),u=Math.sin(d),f={x:e.x+h*2.4,z:e.z+u*2.4},v=n.reduce((g,m)=>Math.min(g,Et(m,f)-m.radius),5)+.44*Math.cos(i-d);v>a&&(a=v,r=d)}const o=ro(e.x,e.z),c=(t.get(o)??0)+1;t.set(o,c),s.push({x:e.x+1.33*Math.cos(r),z:e.z+1.33*Math.sin(r),y:e.y+e.height*(.532+e.seed%9*.005),angle:Math.atan2(Math.sin(r),Math.cos(r)),name:o+" · dead limb "+c,kind:"branch"})}return s}const ou=ov(),Ia=[...ce,...ou],cv={opening:17.6,hatch:sv,siblings:eu,loss:21.45},lv={opening:[[1.17,"call",.81],[4.13,"answer",.77],[6.54,"twig",.4],[8.43,"pip",.81],[9.35,"shell",.37],[11.74,"pip",1],[14.57,"rustle",1.1]],hatch:[[.63,"pip",.69],...Ih.map(([s,t])=>[s,"shell",t]),[8.19,"twig",.19],[9.26,"rustle",.23],[11.42,"hatchling",.58],[14.79,"hatchling",.52]],siblings:[[.31,"pip",.42],...Ih.slice(-3).map(([s,t])=>[Xo(s),"shell",t*.91]),[Xo(8.37),"twig",.21],[Xo(11.42),"hatchling",.59],[9.16,"hatchling",.72],[12.13,"feeding",.38]],loss:[[.41,"call",.69],[2.78,"answer",.78],[5.02,"takeoff",.9],[5.29,"flap",.9],[5.63,"flap",.79],[5.95,"flap",.62],[6.27,"flap",.48],[8.32,"flap",.35],[8.65,"flap",.29],[10.92,"report",1],[12.65,"splash",.23]]},cu=5.14,Kc=10.92;function _n(s,t=0){const e=qc[0][0],i=Math.max(0,s-cu),n=Math.max(0,s-Kc),a=8.83*i-1.92*(1-Math.exp(-i*2.52))-.83*n*n,r=.604-.118*b(1.6,4.22,i),o=He(.59),c=4.73*b(1.17,6.98,i),l=1.06*Math.sin(i*.86),d=3.13*i-.265*Math.sin(i*1.77)+.754,h=(1-b(1.35,1.96,i)+b(2.58,3.06,i)-b(3.53,4.1,i))*(1-b(0,.23,n)),u=.287*(1-Math.exp(-i*8))-.69*Math.sin(Math.min(Math.PI,i*1.84))+.4*b(1,3.45,i)+.095*l,f=4.21*n*n;return{x:e.x+o.x*a-c,y:e.y-t*b(3.42,.21,i)+.25+u-.033*h*Math.cos(Gt*d)*b(0,.22,i)-f,z:e.z+o.z*a-.61*c,heading:r,phase:d,beat:h}}function hv(s,t,e=0,i=0){const n=_n(t,i),a=t-cu,r=t-Kc,o=b(-.15,.22,a),c=b(0,.69,r),l=b(-.72,-.21,a)*(1-b(-.21,.11,a));return s.mode=a>=0?"air":"perch",s.x=n.x,s.z=n.z,s.y=n.y-.022*l,s.heading=n.heading,s.pitch=-.347*Math.sin(Math.PI*$(a/1.75))-1.24*c+.13*o,s.bank=o*.17*Math.sin(a*1.53)-1.98*b(.1,1.16,r),s.spread=o*(1-.405*c),s.feet=1-b(.04,.56,a),s.beating=n.beat*(1-b(0,.2,r)),s.phase=n.phase%1,{bearing:n.heading-.23*(1-o),stance:n.heading,pitch:it(-.24,-.12,o)-.94*c,call:e,listening:!1,settle:.42*l,bow:.32*l,eyelids:b(.11,.38,r),looseWing:c}}const Sa=(()=>{const s=_n(Kc),t=s.x-10,e=s.z+5.3;return{x:t,y:Be(t,e),z:e}})();({...$n,y:$n.y-.057});function dv(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new ci;c.morphTargetsRelative=o;let l=0;for(let d=0;d<s.length;++d){const h=s[d];let u=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,d),l+=p}}if(e){let d=0;const h=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+d);d+=s[u].attributes.position.count}c.setIndex(h)}for(const d in a){const h=Fh(a[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let v=0;v<r[d].length;++v)f.push(r[d][v][u]);const p=Fh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(p)}}}return c}function Fh(s){let t,e,i,n=-1,a=0;for(let l=0;l<s.length;++l){const d=s[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=d.count*e}const r=new t(a),o=new We(r,e,i);let c=0;for(let l=0;l<s.length;++l){const d=s[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let p=0;p<e;p++){const v=d.getComponent(u,p);o.setComponent(u+h,p,v)}}else r.set(d.array,c);c+=d.count*e}return n!==void 0&&(o.gpuType=n),o}const A=(s=0,t=0,e=0)=>new Z(s,t,e),ee=s=>A(s.x,s.y,s.z);function di(s){const t=dv(s);if(!t)throw Error("Incompatible vertex layouts");for(const e of s)e.dispose();return t}function Qt(s,t,e=!0){const i=new Oe(s,t);return i.castShadow=e,i.receiveShadow=!0,i}function Ii(s,t,e=.6,i=16777215){const n=new Pe({map:s,color:i,roughness:.88});return t&&(n.normalMap=t,n.normalScale.setScalar(e)),n}class Me{pos=[];uv=[];faces=[];col=[];normals=[];add(t,e,i,n,a){return this.pos.push(t,e,i),this.uv.push(n,a),this.pos.length/3-1}quad(t,e,i,n,a=!1){a?this.faces.push(t,i,e,t,n,i):this.faces.push(t,e,i,t,i,n)}finish(){const t=new ci;return t.setAttribute("position",new Xe(this.pos,3)),this.uv.length&&t.setAttribute("uv",new Xe(this.uv,2)),this.col.length&&t.setAttribute("color",new Xe(this.col,3)),t.setIndex(this.faces),this.normals.length?t.setAttribute("normal",new Xe(this.normals,3)):t.computeVertexNormals(),t.computeBoundingSphere(),t}}function pe(s,t,e,i=7,n=1,a=.065){const r=new Me;let o=A(0,0,1),c=0;for(let l=0;l<s.length;l++){const d=s[l];l&&(c+=d.distanceTo(s[l-1]));const h=s[Math.min(l+1,s.length-1)].clone().sub(s[Math.max(0,l-1)]).normalize();Math.abs(o.dot(h))>.995&&(o=A(1,0,0));const u=h.clone().cross(o).normalize();o=u.clone().cross(h).normalize();const f=it(t,e,l/(s.length-1));for(let p=0;p<=i;p++){const v=Gt*p/i,g=f*(1+a*(Math.sin(v*3+l*.4)+.5*Math.cos(v*5+l*2))),m=d.clone().addScaledVector(o,g*Math.cos(v)).addScaledVector(u,g*Math.sin(v)),y=r.add(m.x,m.y,m.z,p/i*n,c/(Gt*t)*n);l&&p&&r.quad(y-i-2,y-i-1,y,y-1)}}return r.finish()}function qr(s,t,e,i=!1){const n=new Ws(s,t,e.length);return e.forEach((a,r)=>n.setMatrixAt(r,a)),n.castShadow=i,n.receiveShadow=!0,n.computeBoundingSphere(),n}const Fa=(s,t=0,e=1,i=e,n=e)=>new Vt().makeRotationY(t).scale(A(e,i,n)).setPosition(s.x,s.y,s.z);function rs(s,t,e=0){const i=new Me;for(const[n,[a,r,o,c=0]]of s.entries())for(let l=0;l<=48;l++){const d=l/48,h=Gt*d,u=e*(.58*Math.sin(h*12+a*16)+.21*Math.sin(h*7-a*28)+.21*Math.sin(h*21+a*33)),f=e*Math.sin(5*h+a*31)*.58,p=i.add((r+u)*Math.sin(h),a+f,c+(o+u)*Math.cos(h),d,a);n&&l&&i.quad(p-50,p-49,p,p-1)}return Qt(i.finish(),t,!1)}function Ds(s,t=!1){const e=new Pe({color:s,roughness:.891,side:2});return e.onBeforeCompile=i=>{i.vertexShader=`varying vec3 fabric;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fabric=position;`),i.fragmentShader=`varying vec3 fabric;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=fabric.xy+fabric.z*vec2(.6,.25);
    float weave=.032*sin(720.*p.x)*sin(620.*p.y)+.035*sin(850.*p.y);
    float fibre=fract(sin(dot(floor(p*490.),vec2(19.73,39.871)))*8344.044);
    diffuseColor.rgb*=.77+.25*fibre+weave+.065*sin(128.*p.y+2.1*sin(36.*p.x));
    `)},t&&(e.roughness=.74),e}function Yi(s,t,e,i,n){const a=Qt(new Pn(1,34,24).scale(e,i,n),s,!1);return a.position.copy(t),a}function uv(){const s=new Le,t=new Le,e=Ds(4604720),i=Ds(2498325),n=Ds(14505753,!0),a=Ds(3484707),r=Ds(2631195),o=Ds(10052419);for(const u of[-1,1]){const f=rs([[.106,.093,.073],[.26,.078,.082],[.41,.076,.087],[.53,.097,.093,-.033],[.63,.092,.094,-.029],[.79,.112,.118],[1,.113,.133]],e,.008);f.position.x=u*.118,f.rotation.z=u*.043,f.position.z=u*.067,s.add(f,Yi(a,A(u*.132,.079,u*.067-.054),.094,.077,.155));const p=rs([[0,.061,.069],[.06,.077,.077],[.17,.072,.083],[.28,.083,.086],[.34,.072,.077],[.44,.085,.092],[.56,.091,.106],[.608,.072,.087],[.631,.031,.041]],e,.009);p.rotation.set(-.251,.2*u,.087*u),p.position.set(.279*u,.854,-.025),s.add(p,Yi(a,A(u*.279,.79,-.038),.056,.124,.073));const v=Yi(i,A(.143*u,1.073,.134),.088,.069,.024);v.rotation.y=.47*u,s.add(v)}s.add(rs([[.88,.208,.132],[.956,.22,.13],[1.09,.21,.145],[1.25,.224,.142],[1.37,.238,.148],[1.435,.23,.122],[1.488,.16,.116],[1.499,.117,.097]],n,.0058)),s.add(rs([[1.41,.2,.137,.019],[1.446,.181,.145,.021],[1.503,.145,.134,.016],[1.565,.141,.112,.016],[1.567,.084,.092]],r,.0059)),s.add(rs([[1.465,.213,.139],[1.493,.169,.144],[1.511,.15,.124]],e,.006));for(const u of[-1,1]){const f=[A(.09*u,.96,.135),A(.112*u,1.16,.132),A(.153*u,1.298,.116),A(.144*u,1.428,.097),A(.136*u,1.488,.04)];s.add(Qt(pe(f,.021,.027,10),i,!1)),s.add(Yi(e,A(.207*u,1.39,-.008),.092,.105,.132))}t.position.set(-.014,1.527,-.036),t.add(Yi(o,A(0,.102,0),.092,.133,.107),Yi(r,A(0,.123,.035),.093,.117,.087),Yi(i,A(0,.039,-.058),.088,.074,.068));for(const u of[-1,1])t.add(Yi(o,A(.091*u,.093,.012),.016,.034,.019));const c=rs([[.145,.104,.119],[.168,.106,.126],[.209,.104,.122],[.235,.079,.105],[.253,.037,.058],[.254,.001,.002]],n,.0011),l=Yi(i,A(0,.154,-.125),.102,.008,.088),d=Yi(n,A(0,.159,-.124),.101,.0066,.087),h=rs([[.134,.103,.121],[.145,.108,.123],[.16,.106,.121]],i);t.add(c,l,d,h,Yi(n,A(0,.255,0),.009,.005,.009));for(const u of[-1,1])t.add(Qt(pe([A(.086*u,.153,.068),A(.08*u,.208,.069),A(.064*u,.235,.059),A(.019*u,.252,.022),A(0,.253,0)],.0016,.0014,6),a,!1));return s.add(t),{body:s,head:t}}function fv(s){const t=new Le,e=new Me,i=a=>A(.243*(a-.5),.0039+.021*(a-.56)**2,.009*Math.sin(Math.PI*a));for(let a=0;a<=122;a++)for(let r=0;r<=8;r++){const o=a/122,c=r/4-1,l=.002+.998*Math.sqrt(1-b(.79,1,o)),d=b(.08,.33,o),h=c*(c>0?.018:.027)*l*d,u=Math.pow(.5+.5*Math.sin(71*o+Math.cos(o*53)),31)*.007,f=i(o),p=Math.abs(c)**4*u,v=e.add(f.x+Math.abs(h)*.77,f.y-c*c*.002+h*.07,f.z+h-Math.sign(c)*p,.25*(1.013+.974*r/8),.25*(.008+o*.984));a&&r&&e.quad(v-10,v-9,v,v-1)}t.add(Qt(e.finish(),new Pe({map:s.maps.feathers,color:14140068,roughness:.51,side:2}),!1));const n=Qt(pe(Array.from({length:14},(a,r)=>i(r/13).add(A(0,1e-4,0))),.00166,25e-5,10),new Pe({color:11899746}),!1);return t.add(n),t}const Nh=_n(12.645);function lu(s){const t=$((s-12.58)/3.9);return A(Nh.x+.052*Math.sin(2.5*t),.0015+.0013*Math.cos(7.8*s)+.37*(1-b(12.79,13.86,s))**1.37,Nh.z+t*.452)}class pv{person=uv();feather;group=new Le;constructor(t){this.feather=fv(t),this.group.add(this.person.body,this.feather),this.person.body.position.copy(ee(Sa))}update(t){const{body:e,head:i}=this.person;if(e.visible=t>=9.3&&t<11.04,this.feather.visible=t>=12.58&&t<16.48,e.visible){const n=Dt(Sa,_n(t));e.rotation.y=-1.44-.31*(n-1.44),i.rotation.set(.39+.047*Math.sin(t*2.14),-n-e.rotation.y,.088,"YXZ"),e.scale.y=1+.0026*Math.sin(t*2.6)}if(this.feather.visible){const n=1-b(12.81,13.86,t);this.feather.position.copy(lu(t)),this.feather.rotation.set(-.018+.074*Math.sin(4.37*t)+.65*n,it(.15,.37,b(13.48,16.74,t))+.03*Math.cos(4.31*t)+n*.53,.011*Math.sin(5.2*t)+.41*n*Math.cos(8.51*t),"YXZ")}}}const mv=(s,t=!1)=>(s==="rabbit"?6.42:2.92)+(t?2.07:0);function vi(s,t,e,i,n){return b(t,e,s)*b(n,i,s)}function hu({kind:s,start:t,fromCache:e},i){const n=i-t-(e?1.06:0);if(s==="rabbit"){const c=n>=4.25?2:n>=1.91?1:0,l=(n-[0,1.91,4.25][c])*[1.07,.91,1.01][c],d=vi(l,0,.44,.71,1.02),h=vi(l,.48,.73,.76,.96),u=vi(l,1.122,1.28,1.334,1.61);return{dip:d,pull:h,gulp:u,contact:vi(l,.27,.455,.657,.858),lift:vi(l,.79,1.13,1.35,1.79),gape:vi(l,.255,.467,.48,.614)+.53*vi(l,1,1.12,1.19,1.37),hold:(1-.36*(c+b(.68,1.19,l))/3)*(1-b(5.79,6.34,n)),portion:vi(l,.55,.64,1.2,1.31),swallow:b(1.034,1.264,l),release:b(5.4,6.08,n),eaten:(c+b(.68,1.19,l))/3,take:c}}const a=n*(s==="mouse"?1.08:1),r=vi(a,.92,1.14,1.178,1.39),o=vi(a,1.51,1.726,1.83,2.18);return{dip:vi(a,0,.474,.563,.979),pull:0,contact:vi(a,.29,.448,.59,.754),lift:vi(a,.717,1.061,1.882,2.595),gulp:.84*r+o,gape:vi(a,.334,.458,.561,.657)+.76*vi(a,.869,1.018,1.11,1.272)+.62*vi(a,1.411,1.621,1.76,1.94),hold:1-b(.519,.685,a),portion:0,swallow:0,release:0,eaten:.49*b(.915,1.293,a)+.125*b(1.234,1.572,a)+.385*b(1.53,1.958,a),take:0}}const Wa={mouse:.032,vole:.043,rabbit:.082},oo=()=>({bank:0,pitch:0,beat:!1,tuck:!1,feet:!1,brake:!1}),An=.237,gv=1.37,Zc=8.6,br=9.81,vv=.318,yv=1.21;class ea{x=It.x;y=It.y+An;z=It.z;perch=It;mode="perch";heading=0;bank=0;gamma=0;pitch=0;speed=0;vx=0;vy=0;vz=0;stamina=1;phase=.38;beating=0;flare=0;feet=1;spread=0;tuck=0;airTime=0;restTime=0;stall=0;dive=0;load=0;travel=0;high=0;lift=0;drag=0;alpha=0;launchBeat=0;get flying(){return this.mode==="air"}get agl(){return Math.max(0,this.y-Be(this.x,this.z))}get groundSpeed(){return Math.hypot(this.vx,this.vz)}setDown(t,e){this.x=t.x,this.z=t.z,this.y=t.y+An,this.mode=e?"perch":"earth",this.perch=e,this.restTime=0,this.speed=this.vx=this.vy=this.vz=this.alpha=this.stall=this.drag=this.lift=0,this.bank=this.pitch=this.gamma=this.dive=0,this.feet=1,this.tuck=0,this.beating=0,this.flare=0}launch(t=this.heading,e){if(this.flying)return;this.heading=t;const i=!!this.perch&&e!==void 0&&e<-.3;this.speed=i?5.86:this.perch?6.58:5.32,this.gamma=i?$(e*.53,-.44,-.12):this.perch?.105:.53,this.vy=this.speed*Math.sin(this.gamma),this.phase=.69,this.stamina=Math.max(.075,this.stamina-.022),this.beating=i?0:1,this.launchBeat=i?0:this.perch?.54:1.36,this.airTime=0,this.mode="air",this.perch=null}step(t,e,i,n){if(!this.flying)return this.restTime+=t,this.spread=ae(this.spread,0,Zc,t),this.stamina=$(this.stamina+t*.048),!1;this.airTime+=t,this.launchBeat=Math.max(0,this.launchBeat-t);const a=this.launchBeat>0,r=n?.flare??(e.brake?1:0),o=n?.tuck??(e.tuck&&!e.brake?1:0),c=(n?.beat??e.beat)||a,l=e.pitch,d=this.speed,h=gv+this.load+i.wet*.11,u=1-b(.24,1.6,this.agl),f=$(.59+.45*b(.045,.33,this.stamina)-.12*i.wet);this.tuck=ae(this.tuck,o,6.9,t),this.feet=ae(this.feet,(n?.feet??e.feet)||r>.58?1:0,14,t),this.flare=ae(this.flare,r,10,t),this.spread=ae(this.spread,1-this.tuck*.45,12,t);const p=c&&this.tuck<.45?f:0;this.beating=ae(this.beating,p,11,t);const v=this.phase;this.phase=(this.phase+t*(3.42+this.beating*.69+.43*this.flare))%1;const g=this.beating>.19&&v>.8&&this.phase<.2,m=(n?1.148:.935)-.32*this.flare,y=$(n?.bank??e.bank*m,-m,m);this.bank=ae(this.bank,y,this.tuck>.5?3.4:4.5,t);const x=Math.sin(this.bank),_=Math.cos(this.bank),S=.5+.5*Math.cos(this.phase*Gt),T=vv*(1-.53*this.tuck+.09*this.flare),M=.5*yv*d*d*T,w=n?.path??-.102+l*.515+.31*this.beating-.9*this.tuck+.28*this.flare,R=a?Math.max(w,this.airTime<.17?.24:.035):w,E=$(R-this.gamma,-.95,.87),F=h*(br*Math.cos(this.gamma)+d*E*2.38)/Math.max(.51,_),N=h*this.beating*(4.12+S*2.85+2.8*this.flare),G=$((F-N)/Math.max(.25,M),-.32,1.63+.36*this.flare),I=$((F-N-M*1.7)/(h*br));this.stall=ae(this.stall,I,6,t),this.alpha=ae(this.alpha,G*.184-.048,11,t),this.lift=M*G+N;const U=(.071+.016*this.tuck)*(1-.31*u),D=.048-.017*this.tuck+.014*i.wet+.017*this.feet;this.drag=M*(D+U*G**2+this.flare*(.46+.33*this.feet));const B=n?$(1-(d-n.speed)*.33,.12,1):1-.48*b(10,17,d),k=(h*this.beating*(3.48+S*2.16+1.96*$((7-d)/3))*(1-.85*this.flare)*B-this.drag)/h-br*Math.sin(this.gamma),z=(this.lift*_/h-br*Math.cos(this.gamma))/Math.max(d,3.2),W=this.lift*x/(h*Math.max(d,3.9)*Math.max(.46,Math.cos(this.gamma)));this.gamma=$(this.gamma+z*t,-1.29,.89),this.heading=$t(this.heading+W*t),this.speed=$(this.speed+k*t,2.3,26);const X=this.speed*Math.cos(this.gamma),nt=He(this.heading);return this.vx=nt.x*X+i.wind.x,this.vz=nt.z*X+i.wind.z,this.vy=this.speed*Math.sin(this.gamma)+i.vertical(this),this.pitch=ae(this.pitch,this.gamma+this.alpha*.56+.58*this.flare,10,t),this.dive=ae(this.dive,b(-.38,-1.07,this.gamma),9,t),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t,this.travel+=t*Math.hypot(this.vx,this.vy,this.vz),this.high=Math.max(this.high,this.agl),this.stamina=$(this.stamina+t*it(.006,-.018-this.load*.02,this.beating)),g}}function du(s,t,e){const i=s.feet,n=e*(1-.39*s.flare),a=i*e,r=n*(1-i),o=-.132*(1+.12*n),c=-.021*(1-.306*n);return{y:o*Math.cos(t)-c*Math.sin(t)+.041*r-.023*a,z:o*Math.sin(t)+c*Math.cos(t)-.055*a,angle:-1.19*r+.68*a,length:1-.58*r,width:1-.32*r,depth:1-.64*r}}function qo(s){const t=b(.04,.96,s.spread+.36*s.tuck),e=du(s,-1.26*t*(1-.39*s.flare),t),i=e.y-.105*e.length*Math.cos(e.angle)+.016*e.depth*Math.sin(e.angle),n=e.z-.105*e.length*Math.sin(e.angle)-.016*e.depth*Math.cos(e.angle),a=Math.sin(s.bank)*i,r=i*Math.cos(s.bank),o=n*Math.cos(s.pitch)+r*Math.sin(s.pitch);return{x:s.x+a*Math.cos(s.heading)-o*Math.sin(s.heading),y:s.y+r*Math.cos(s.pitch)-n*Math.sin(s.pitch),z:s.z+o*Math.cos(s.heading)+a*Math.sin(s.heading)}}const jc=[...ta.map(s=>({x:s.x,z:s.z,base:s.y,tip:s.y+s.height,radius:s.radius})),...ce.filter(s=>s.kind!=="post").map(s=>{const t=Yc(s);return{...t,base:Be(t.x,t.z),tip:s.y+(s===It?4.67:1.72),radius:s===It?.39:.225}})],mc=new Map,gc=(s,t)=>s+t*1e3;for(const s of jc){const t=gc(Math.floor(s.x/12),Math.floor(s.z/12)),e=mc.get(t)??[];e.push(s),mc.set(t,e)}const kh=new Map;function Na(s){const t=Math.floor(s.x/12),e=Math.floor(s.z/12),i=gc(t,e);let n=kh.get(i);if(!n){n=[];for(let a=-1;a<=1;a++)for(let r=-1;r<=1;r++){const o=mc.get(gc(t+a,e+r));o&&n.push(...o)}kh.set(i,n)}return n}class Pr{constructor(t,e,i){this.to=t;const n=t.kind==="hunt"?t.point.sound:t.point;this.target={x:n.x,y:t.kind==="hunt"?Be(n.x,n.z):t.point.y,z:n.z};const a=t.point,r=Et(a,e),o=Math.abs($t(Dt(e,a)-e.heading)),c=e.flying?Math.max(5,e.speed*.94+o*e.speed*.53):3.7,l=a.y+An-e.y,d=l>0?l*(1.83+i.windSpeed*.14):Math.abs(l)*1.23;t.kind==="perch"&&(r<Math.max(c,d)||o>1.43&&e.flying&&r<23)&&this.circle(e,i)}to;age=0;closest=1/0;retries=0;waypoint=null;committed=!1;target;last=1/0;climb=!1;behind=0;get point(){return this.waypoint??this.target}circle(t,e){const i=this.to.point,a=(t.flying&&t.speed>9?t.heading:e.windFrom+Math.PI)+(this.retries%2===0?.37:-.46),r=He(a),o=$(19+Math.max(0,t.y-i.y)*1.19+t.speed*.46,21,65),c=i.x+r.x*o,l=i.z+r.z*o;this.waypoint={x:c,z:l,y:Math.max(i.y+4,Be(c,l)+8)},this.last=1/0,this.committed=!1,this.behind=0}guide(t,e,i){this.age+=t;const n=this.to,a=n.point,r=n.kind==="hunt",o=n.kind==="perch",c=Et(e,a);if(r){const qt=n.point,he=qt.mode!=="hidden"&&c<8.7;if(he||i.time-qt.heardAt<.6){const Se=He(qt.heading),me=$(c/Math.max(4,e.groundSpeed),.025,.78),Ie=he?qt.speed*me*.88:0;this.target.x=(he?qt.x:qt.sound.x)+Se.x*Ie,this.target.z=(he?qt.z:qt.sound.z)+Se.z*Ie,this.target.y=Be(this.target.x,this.target.z)}}if(this.waypoint){const qt=Et(e,this.waypoint);qt<6.7||qt>this.last+.018&&this.last<14?(this.waypoint=null,this.closest=1/0,this.last=1/0,this.behind=0):this.last=Math.min(this.last,qt)}const l=this.point,d=Et(e,l),h=Dt(e,l),u=He(h),f=e.vx*u.x+e.vz*u.z,p=!this.waypoint&&n.kind!=="return",v=p&&d<12,g=i.wind.x*Math.cos(h)+i.wind.z*Math.sin(h),m=u.x*i.wind.x+u.z*i.wind.z,y=Math.asin($(g/Math.max(e.speed*Math.cos(e.gamma),4),-.87,.87));let x=h-y;if(p){this.closest=Math.min(this.closest,d),this.behind=f<-.13?this.behind+t:0;const qt=this.behind>1.9+3.6*b(17,34,this.closest);o&&(d>this.closest+1.38&&this.closest<7||qt)&&this.age>1.4&&(this.retries++,this.circle(e,i))}const _=p&&d<(r?5.5:6.4);_&&(this.committed=!0);let S=13,T=0;for(const qt of Na(e)){if(e.y>qt.tip+.45||qt.base>e.y+3)continue;const he=qt.x-e.x,Se=qt.z-e.z,me=u.x*he+u.z*Se;if(me<=0||me>=S||me>d-.76)continue;const Ie=he*u.z-Se*u.x,Y=qt.radius+.98;if(Math.abs(Ie)>Y)continue;T=(Ie>=0?1:-1)*Math.atan2(Y-Math.abs(Ie)+.43,Math.max(1,me-1.4)),S=me}x+=T;const M=$t(x-e.heading),w=$(M*(d<5?5.26:3.38),-2.1,2.1),R=Math.atan2(w*Math.max(e.speed,4)*Math.max(.51,Math.cos(e.gamma)),9.81)+.18*M,E=Math.abs(M),F=b(.35,1.58,E),N=l.y+An,G=e.agl,I=Math.min(d,Math.max(3,Math.min(11,e.speed*1.15))),D=Be(e.x+u.x*I,e.z+u.z*I)+Math.min(5.2,Math.max(0,d-I)*.31),B=p?N+b(11,56,d)*6.4:N+2,P=Math.max(D,B),z=(v?N:Math.max(N,P))-e.y,W=$(Math.max(2,f,e.speed*.44+m*.57),1.7,23),X=Math.max(.16,d/W),nt=z/X,H=$((nt-e.vy)*.38/Math.max(X,.32),-3.9,3.9),K=i.vertical(e),lt=nt+H-K;let ot=Math.asin($(lt/Math.max(3,e.speed),-.89,.69));if(!v){const qt=$((D-e.y)/Math.max(I,3),-.94,.63);ot=Math.max(ot,qt)}F>.01&&!_&&(ot=it(ot,$((Math.max(N+2,D)-e.y)*.15,-.18,.5),F));const at=z>1.1&&ot>.18,dt=Math.hypot(Math.max(0,2.54-m),g),ft=o?$(dt,5.2,8.87):5.92,rt=$(9.35+Math.max(0,-m)*.63,8.5,13.3),yt=p?it(ft,rt,b(.7,r?8:14,d)):rt+1,Pt=$((e.speed-yt)*.116),At=o?b(7.2,1.25,d):b(4.8,.25,d),Ft=p&&d<(r?4.35:4.04),Bt=o?.54-.34*b(5.2,7.1,dt)*b(4.4,1.85,f):.38,Ot=$(Pt*(1-.64*F)+At*Bt,0,.89);this.climb?this.climb=e.speed<yt+.27||ot>.04:this.climb=e.speed<yt-1.3&&ot>-.31||ot>.161;const jt=(this.climb||at||e.stall>.18||G<1.4&&!_||F>.48&&e.speed<9.8)&&!(r&&ot<-.09&&e.speed>5.28);return{bank:R,path:$(ot,-1.05,.75),beat:jt,flare:p?Ot:Pt*.6,tuck:ot<-.72&&d>9?.46:0,feet:Ft,speed:yt}}}class xv{constructor(t){this.from=t,this.to=t===Qs?En:Qs}from;time=0;to;length=4.46;radius=3.73;get progress(){return $((this.time-.43)/(this.length-.43))}get rising(){return this.from===En}step(t,e){this.time+=e;const i=this.progress;if(!i)return;const n=this.from.mate,a=this.to.mate;if(t.flying||t.launch(0),i>=1){t.setDown(a,a),t.heading=0;return}const r=this.length-.43,o=Gt*i,c=o-.34*Math.sin(o)+.39*i*(1-i),l=(Gt*(1-.34*Math.cos(o))+.39*(1-2*i))/r,d=this.radius*l,h=a.y-n.y,u=Math.sin(Math.PI*i),f=b(0,.065,i),p=b(.801,.952,i);t.x=n.x+this.radius*(1-Math.cos(c)),t.z=n.z-this.radius*Math.sin(c),t.y=n.y+An+h*b(0,1,i)-.41*u,t.vx=d*Math.sin(c),t.vz=-d*Math.cos(c),t.vy=(h*6*i*(1-i)-.41*Math.PI*Math.cos(Math.PI*i))/r,t.heading=c,t.speed=Math.hypot(d,t.vy),t.gamma=Math.atan2(t.vy,d),t.pitch=t.gamma*.78+.34*p,t.bank=Math.atan2(l*d,9.81)*b(0,.22,i)*(1-b(.74,.96,i)),t.phase=(t.phase+e*(this.rising?4.28:3.76)*(1-.24*p))%1,t.airTime+=e,t.feet=Math.max(1-b(.02,.19,i),b(.817,.966,i)),t.beating=this.rising?1-.36*p:Math.max(b(.29,.09,i),b(.51,.73,i)*(1-.42*p));const v=b(.878,.995,i);t.spread=f*(1-.09*p-.785*v),t.flare=p}}const bv=["solitary","calling","reply","duet","follow","lead","paired"],Lr=Qs.mate,Yo=ce[3],Uh=7.5,zh=8.5,Bh={x:47,z:-69},Mr=oo();function co(s,t,e,i,n,a=0){const r=t.wind.x*Math.cos(e)+t.wind.z*Math.sin(e),o=Math.asin($(r/Math.max(6.7,s.speed),-.61,.61)),c=$t(e-o-s.heading),l=Math.atan(Math.max(6,s.speed)/9.81*(a+1.91*c)),d=$((i-s.y)*.109,-.37,.268),h=s.speed<n+(s.beating>.39?.76:-.63)+.83*d||s.agl<2.26;return{bank:$(l,-.993,.993),path:d,speed:n,beat:h,flare:$((s.speed-n-1.42)*.08,0,.28),feet:!1,tuck:0}}function xa(s,t,e){const i=Et(s,Bh),n=Math.PI/2-Math.atan((i-32)/20),a=Dt(s,Bh)-it(Math.asin(Math.min(1,32/Math.max(32,i))),n,b(65,35,i)),r=13.4+1.87*Math.sin(s.z*.056)+1.24*Math.sin(s.x*.061);return co(s,t,a,r,e,b(62,33,i)*s.groundSpeed/32)}function vc(s,t,e,i,n,a){const r=t.groundSpeed>3?Math.atan2(t.vx,-t.vz):t.heading,o=He(r),c=He(r+Math.PI/2),l=t.x-s.x,d=t.z-s.z,h=l*o.x+d*o.z-n,u=l*c.x+d*c.z+i,f=Math.tan(t.bank)*9.81/Math.max(7,t.speed),p=Math.hypot(l,d),v=f*t.speed*Math.cos(r-t.heading)/Math.max(t.groundSpeed,3),g=(t.vx-s.vx)*c.x+(t.vz-s.vz)*c.z-v*(h+n),m=$(g*.31,-2,2)*b(8,3,p),y=r+Math.atan2(u+m+.21*f*h,Math.max(4.7,h+.4)),x=Dt(s,{x:t.x+t.vx*1.04,z:t.z+t.vz*1.04}),_=b(22,6.4,p),S=x+$t(y-x)*_,T=it(13.52,$(t.speed-f*i+.96*h,7.33,14.03),_),M=Math.max(Be(s.x,s.z)+2.69,t.y+a+t.vy*.86+(1-_)*2.6+b(2.4,.98,p)*1.4);return co(s,e,S,M,T,f*_)}function Yr(s,t,e=s.t){const i=e-2.72-1.14*t,a=(t===1?-1:1)*(i*7.78+1.18),r=He(s.h),o=He(s.h+Math.PI/2),c=Math.max(0,e-4),l=2.16-1.17*i+.61*Math.sin(2*i)-c*c,d=s.retreat>0?b(0,2.78,s.retreat):0,h=s.start.x+s.vx*e+r.x*l+o.x*a,u=s.start.z+s.vz*e+r.z*l+o.z*a;return{x:h,z:u,y:Math.max(Be(h,u)+1.21,s.start.y+s.vy*Math.min(e,4.5)+.58-(s.vy<-.4?.112:0)*Math.min(22,e*e)+Math.min(14,i*i*1.33)+d*9)}}class uu{chapter="solitary";full=.32;meals=0;gifts=0;choice=Qs;visit=null;inspect(t){return!this.settled||!t.home||t.carry||t.feeding||t.air.skipping?!1:(t.listen(!1),this.visit=new xv(this.choice),this.assisted=!1,t.messageTime=0,!0)}heard=-100;followed=0;led=0;launched=-100;paired=-100;joined=-100;shown=!1;wingmate=new ea;assisted=!1;attack=null;nextAttack=1.4;nextCall=1/0;nextVisitor=79;homeward=null;lastPass=0;loop=!1;lastReply=-100;landed=-100;followAt=1/0;constructor(){this.wingmate.setDown(Lr,Lr),this.wingmate.heading=1.62}get firstNight(){return this.chapter==="solitary"&&this.meals>0}get found(){return this.chapter!=="solitary"&&this.chapter!=="calling"}get ready(){return this.chapter==="duet"||this.inFlight}get inFlight(){return this.chapter==="follow"||this.chapter==="lead"||this.chapter==="paired"}get trade(){return this.chapter==="follow"&&this.followed>=Uh}get close(){return this.wingmate.perch===Lr||this.wingmate.perch===En.mate}get settled(){return this.chapter==="paired"&&this.close&&!this.visit}get low(){return this.full<.23}get condition(){return this.full<.11?"Weak":this.full<.39?"Hungry":this.full<.66?"Resting":"Fed"}accept(t){this.gifts++,this.chapter==="reply"&&(this.chapter="duet"),this.heard=t.air.time+3.46}eat(t){this.meals++,this.full=$(this.full+{mouse:.53,vole:.71,rabbit:.94}[t])}firstLight(t){this.firstNight&&(this.chapter="calling",this.nextCall=t.air.time+4.2,t.note("First light after my first hunt"))}answer(t,e){const i=t.air.time;if(this.chapter==="solitary"){this.firstNight||e("rival",ce[9],.56);return}this.heard=i,e("answer",this.wingmate,1.21),this.found?this.chapter==="reply"&&t.home&&(this.chapter="duet",e("progress",t.bird,.55),t.note("We called to each other from the same tree"),t.say("She turns toward the river",3.28)):(this.chapter="reply",e("progress",t.bird,.55),t.note("A higher voice answered from the fork of the nest tree"),t.say(t.home?"A female in the fork above":"A higher voice answers from the nest tree",4.15))}call(t){if(this.chapter==="calling"&&(this.nextCall=t.air.time+27),this.attack&&(this.attack.retreat=.001),this.trade&&t.bird.flying&&this.wingmate.flying&&De(t.bird,this.wingmate)<17){this.chapter="lead",this.joined=t.air.time,t.note("She came alongside when I called");return}}takeWing(t,e){if(this.visit||t.feeding||!this.ready||!t.home&&this.chapter==="duet"||t.carry)return!1;t.abort(),t.listen(!1),this.chapter==="duet"&&(this.chapter="follow");const i=this.wingmate;return this.followAt=e&&t.home&&!i.flying?t.air.time+.354:1/0,!t.bird.flying&&this.followAt===1/0&&t.launch(t.home?.49:Dt(t.bird,i)),i.flying||(this.chapter==="lead"&&(this.joined=t.air.time),i.launch(.056),i.phase=.34,this.launched=t.air.time,this.homeward=null),this.assisted=e,!0}guide(t,e){if(!this.assisted||!this.wingmate.flying)return;const i=t.bird;if(t.guide||e&&i.airTime>.32){this.assisted=!1;return}return this.chapter==="follow"?vc(i,this.wingmate,t.air,2.65,2.96,.27):xa(i,t.air,10.51)}land(t,e,i){const n=this.wingmate,a=this.choice.mate;this.homeward??=new Pr({kind:"perch",point:a},n,t.air);const r=this.homeward.guide(e,n,t.air);if(t.bird.flying&&t.approaching===It){const o=Et(n,a)-Et(t.bird,It),c=$(t.bird.speed+(o-4.25)*.67,5.91,10.1);r.speed=Math.min(r.speed,c),n.speed>c-.16&&(r.beat=!1),r.flare=Math.max(r.flare,$(.16+(n.speed-c)*.19,0,.62))}n.step(e,Mr,t.air,r)&&i("youngWing",n,.72),Et(n,a)<.62&&Math.abs(n.y-a.y-An)<.45&&n.speed<10.81&&(n.setDown(a,a),this.homeward=null,this.landed=t.air.time,this.assisted=!1,i("bough",n,.44),this.chapter==="paired"&&t.note("We settled together in the fork"))}fly(t,e,i){const n=this.wingmate,a=t.bird,r=t.air.time;if(this.visit){const y=this.visit,x=n.phase;y.step(n,e),y.progress>=1?(this.choice=y.to,this.visit=null,this.landed=r,i("bough",n,.47),t.note(this.choice===En?"She found a second nest beneath the old branch":"She came back to the open fork")):n.flying&&n.phase<x&&n.beating>.49&&i("youngWing",n,.61);return}if(this.followAt!==1/0){if(this.assisted&&t.home&&r<this.followAt){n.step(e,Mr,t.air,xa(n,t.air,10.72))&&i("youngWing",n,.91);return}this.followAt=1/0,this.assisted&&t.home&&t.launch(.49)}if(!n.flying){n.step(e,Mr,t.air),t.home&&this.settled&&r-this.landed>1.2&&r-this.landed<1.2+e&&i("answer",n,.62);return}if(a.flying||(this.assisted=!1),t.home||t.approaching===It&&(Et(a,It)<21||Et(n,It)<23)){this.land(t,e,i);return}this.homeward=null;const c=De(n,a),l=Math.abs($t(n.heading-a.heading));(c>28||!a.flying)&&(this.loop=!0),c<11&&a.flying&&(this.loop=!1);const d=r-this.launched,h=this.chapter!=="follow",u=b(0,2.87,r-this.joined),f=t.approaching===It,p=f?1.09+2.86*b(63,22,Et(a,It)):it(-2.92,.26,u)+.78*Math.sin(d*.57),v=f?1.24+2.07*b(.26,.77,Math.abs(a.bank))+1.3*b(3.26,1.75,c):it(-.3,.34,u)+.47*Math.sin(d*.88),g=a.flying?h||this.loop||f?vc(n,a,t.air,-2.59-.38*Math.sin(r*.84),p,v):xa(n,t.air,d<1.76?10.72:10.07+.62*Math.sin(.43*d)):xa(n,t.air,9.8);if(n.step(e,Mr,t.air,g)&&i("youngWing",n,.68),a.flying&&!t.guide&&c>1.37&&c<12&&l<.67&&Math.abs(n.speed-a.speed)<4.71&&d>.86){if(this.chapter==="follow"&&!this.trade)this.followed=Math.min(Uh,this.followed+e),this.trade&&(t.note("I held her course across the river bend"),this.heard=r,i("answer",n,.71));else if(this.chapter==="lead"&&c<8.5){const y=this.led;this.led=Math.min(zh,this.led+e),y<4.59&&this.led>=4.59&&i("bond",a,1),this.led>=zh&&(this.chapter="paired",this.paired=r,t.note("We flew wing to wing above the valley"))}}c>19&&r-this.lastReply>11&&r-this.heard>8&&(this.lastReply=this.heard=r,i("answer",n,.84))}visitors(t,e,i){const n=t.air,a=t.bird,r=n.time;if(!t.encounters.enabled||this.ready||n.skipping){this.attack=null;return}!this.attack&&r>=this.nextAttack&&a.flying&&a.agl>3&&!t.carry&&!t.listening&&t.guide?.to.kind!=="hunt"&&n.night<.54&&(this.attack={t:0,h:a.heading,start:{x:a.x,y:a.y,z:a.z},vx:a.vx,vy:$(a.vy,-1.95,1.5),vz:a.vz,retreat:0},this.lastPass=0,this.nextAttack=r+132,t.note("Crows mobbed me over the meadow"),t.say("Crows overhead",2.26));const o=this.attack;if(o){if(o.t+=e,o.retreat&&(o.retreat+=e),o.t>7.8||o.retreat>3.1){this.attack=null;return}this.lastPass<3&&o.t>.54+this.lastPass*1.14&&(i("caw",Yr(o,this.lastPass),.62),this.lastPass++);for(let c=0;c<3;c++){const l=2.72+c*1.14;o.t>=l&&o.t<l+e&&De(Yr(o,c),a)<5.9&&(i("flutter",a,.51),a.stamina=$(a.stamina-.061),t.startle=.37)}}r>this.nextVisitor&&a.flying&&!t.guide&&!this.attack&&(i("rival",ce[9],.58),this.nextVisitor=r+107)}step(t,e,i,n){const a=t.bird,r=t.air.time,o=this.low;this.full=$(this.full-i*.021-e*(a.flying?39e-5+.00127*a.beating:19e-5)),!o&&this.low&&t.say("Hunger is wearing you down",3),this.low&&(a.stamina=Math.min(a.stamina,.24+this.full*3.31)),!t.brood.clutch&&(this.visitors(t,e,n),this.chapter==="calling"&&r>this.nextCall&&!t.air.skipping&&!t.listening&&!t.guide&&(this.nextCall=r+27,n("rival",ce[9],.55),this.shown||(t.note("A low hoot carries from the ridge"),t.say("A distant owl is calling",3.2),this.shown=!0)),this.found&&this.fly(t,e,n))}}const Mv=jc.filter(s=>s.tip>14&&(s.x===18&&s.z===-15||s.x===3&&s.z===14)),_v=15.84,Sv=9.48;function Ri(s,t=s.time){const e=s.escape?Math.max(0,t-s.time+s.escape):0,i=e?1.21*(1-Math.exp(-e/1.21)):0,n=t-e+i,a=Gt*(n-Sv)/_v,r=a+.284*Math.sin(a),o=1-Math.cos(r),c=.46*Math.sin(.45*a),l=24.86*Math.sin(r),d=4.45*b(2,.6,o)*b(-3,-21,l),h=1.49+c+24.86*o-d,u=.366+.067*Math.sin(a*.55),f=Math.cos(u),p=Math.sin(u),v=e-i,g=u-r+Math.PI,m=s.breakaway,y=m?t-m.at:0,x=m?b(0,.762,y)*b(4.71,1.16,y):0,_=m?x*m.side*3.21*(m.side<0?b(1,12,Et({x:h,z:l},It)):1):0,S=m?x*m.elevation:0,T=1.57*Math.sin(a*.82)*o,M=h*f-l*p-_*Math.cos(g)+Math.sin(g)*v*10.87,w=h*p+l*f-_*Math.sin(g)-Math.cos(g)*v*10.87;let R=It.y+1.048+9.53*o+T+S+v*4.67;for(const E of Mv){const F=(E.x-M)**2+(E.z-w)**2,N=E.tip+1.07-.044*F;R+=.62*Math.log1p(Math.exp((N-R)/.62))}return{x:M,y:R,z:w}}function fu(s){const t=s.time,e=Ri(s),i=Ri(s,t-.073),n=Ri(s,t+.073),a=Dt(i,n),r=Math.atan2(n.y-i.y,Et(i,n)),o=De(i,n)/.146,c=$t(Dt(e,n)-Dt(i,e))/.073,l=$(Math.atan2(c*o,9.81),-1.153,1.153),d=Et(e,It),h=t-(s.breakaway?.at??-99),u=Math.max(b(5.8,1.5,d),b(0,.18,h)*b(.81,.26,h)),f=b(-.12,-.356,r)*b(8,21,d),p=b(-.08,.28,r),v=Math.max(u*.69,p*b(-.51,.44,Math.sin(t*2.1)+.32));return{p:e,heading:a,pitch:r,bank:l,speed:o,flare:u,tuck:f,beat:v}}const Gi=s=>s.time-(s.breakaway?.at??-100),pu=s=>Et(Ri(s),It)<18&&Gi(s)>7;function wv(s,t){const e=s.bird,i=Ri(t),n=De(e,i),a=$(n/16,.1,1.94),r=Ri(t,t.time+a),o=Dt(e,r),c=t.guard?1:-1,l=o+c*Math.atan2(1.23,Math.max(2.7,n)),d=$(r.y+.65,It.y+1.6,It.y+19.7),h=co(e,s.air,l,d,it(9.51,14.61,b(4.3,19.8,n)));h.bank=$(h.bank*1.18,-1.116,1.116),h.path=$((d-e.y)*.134,-.485,.44);const u=b(6.3,2.8,n);return h.feet=u>.45,h.flare=Math.max(h.flare,u*.77),h}function Tv(s,t){if(Gi(t)<8.53)return!1;const e=Ri(t),i=s.bird,n=De(i,e),a=s.sinceCall>.08&&s.sinceCall<2.95&&De(i,s.roost)<4.1&&n<13.8,r=$t(Dt(i,e)-i.heading),o=!!s.strikeTime||s.input.feet,c=i.flying&&(!s.guide||o)&&n<(o?9.13:6.9)&&Math.abs(r)<1.33&&i.speed>4.3;if(!a&&!c)return!1;const{heading:l}=fu(t),d=He(l+Math.PI/2),h=Ri(t,t.time+.035),u=e.x-i.x,f=e.z-i.z,p=e.y-i.y,v=(h.x-e.x)/.035-i.vx,g=(h.z-e.z)/.035-i.vz,m=(h.y-e.y)/.035-i.vy,y=$(-(u*v+p*m+f*g)/Math.max(.01,v*v+m*m+g*g),0,.42),x=d.x*(u+y*v)+d.z*(f+y*g);return t.breakaway={at:t.time,side:x>0?1:-1,elevation:c&&p+m*y<-.34?-1.31:2.38},!0}const Ve={vole:{name:"Meadow vole",mass:.048,length:.137,earshot:29,run:1.72},mouse:{name:"Deer mouse",mass:.023,length:.094,earshot:23,run:2.06},rabbit:{name:"Young cottontail",mass:.284,length:.281,earshot:44,run:3.95}};function $o(s,t){return Fi(s,t)>.14&&Math.hypot(s,t)<208&&ce.every(e=>Et({x:s,z:t},e)>2.9)}class Ev{animals=[];rand=ye(682991);tick=0;constructor(){this.add("vole",1.94,-19.8,.2),this.add("mouse",-11.2,-11.1,1.4),this.add("rabbit",16.2,-23.8,3.4),this.add("vole",10.7,-6.3,5.2),this.add("vole",-3.4,17,2.6),this.add("mouse",-7.8,-34.5,4.2);for(const t of ce.slice(1))for(let e=0;e<4;e++){const i=this.rand()*Gt,n=8+this.rand()*15,a=t.x+Math.sin(i)*n,r=t.z+Math.cos(i)*n;$o(a,r)&&this.add(this.choose(a,r),a,r,.5+this.rand()*7)}for(let t=0;t<185;t++){const e=this.rand()*392-196,i=this.rand()*392-196;!$o(e,i)||Math.hypot(e,i)<31||this.animals.some(n=>Et(n,{x:e,z:i})<5)||this.add(this.choose(e,i),e,i,.4+this.rand()*7)}}choose(t,e){const i=this.rand();return i<.18?"rabbit":i<.43+.34*Kn(t,e)?"mouse":"vole"}add(t,e,i,n){const a=Gt*this.rand(),r=2.85+this.rand()*3.3;let o={x:e+Math.sin(a)*r,z:i+Math.cos(a)*r};$o(o.x,o.z)||(o={x:e,z:i});const c={...nn(e,i),id:this.animals.length,species:t,den:o,mode:"forage",heading:this.rand()*Gt,speed:0,until:.5+this.rand(),stride:this.rand(),nextNoise:n,heardAt:-100,sound:{x:e,z:i},volume:0,alarm:0,steps:0};this.animals.push(c)}take(t,e){t.mode="hidden",t.until=e+54+this.rand()*68,t.heardAt=-100,t.alarm=0,t.x=t.den.x,t.z=t.den.z,t.y=Be(t.x,t.z)}scatter(t,e,i){t.mode="startle",t.until=i+(t.species==="rabbit"?.19:.27)+this.rand()*.21,t.heading=Dt(e,t)+.84*(this.rand()-.5),t.speed=0}step(t,e,i,n){const a=e.time;this.tick++;for(const r of this.animals){const o=r.x-i.x,c=r.z-i.z,l=o*o+c*c<3364;if(!l&&this.tick%18!==r.id%18)continue;const d=l?t:t*18,h=Ve[r.species],u=r.species==="rabbit",f=Math.hypot(o,c);if(r.mode==="hidden"){a>r.until&&f>3.3&&(r.mode="forage",r.until=a+.65+this.rand(),r.nextNoise=a+.23);continue}if(l&&f<16&&r.mode!=="running"&&r.mode!=="startle"){const g=Math.hypot(f,i.y-r.y),m=i.beating*(1-.44*e.rain),y=(u?1.29:1)*(.88+.28*e.sunlight),x=(i.flying?2.64+m*8.6+.053*i.speed:i.perch?2.25:5.1)*y,_=b(x,x*.25,g);r.alarm=$(r.alarm+d*(_*(3.1+m*3.4)-(1-_)*.84)),r.alarm>.56&&this.scatter(r,i,a)}if(a>=r.until)if(r.mode==="startle")r.mode="running",r.until=a+1.07+this.rand()*1.48,r.nextNoise=a;else if(r.mode==="running"){r.mode="hidden",r.until=a+5.4+this.rand()*8.4,r.alarm=0,r.speed=0,r.heardAt=-100;continue}else r.mode==="forage"?(r.mode="still",r.until=a+.36+this.rand()*(2.7+e.rain*2),r.steps>8&&this.rand()<.19+.06*e.rain+.11*(1-e.night-e.dusk)&&(r.mode="hidden",r.until=a+3+this.rand()*12,r.steps=0,r.heardAt=-100)):(r.mode="forage",r.until=a+.32+this.rand()*1.12,r.heading=Et(r,r.den)>7.2?Dt(r,r.den):r.heading+(this.rand()-.5)*3.87,r.steps++);const p=r.mode==="running",v=p?h.run:r.mode==="forage"?u?.47:.252:0;if(r.speed+=(v-r.speed)*(1-Math.exp(-d*(p?13:7))),r.speed>.007){const g=He(r.heading),m=r.speed*d,y=r.x+g.x*m,x=r.z+g.z*m,_=Fi(y,x);_<.12||y*y+x*x>44521?(r.heading=$t(r.heading+2.07),r.speed*=.31):(r.x=y,r.z=x,r.y=_,r.stride=(r.stride+m/(u?.61:.19))%1)}r.mode!=="hidden"&&a>r.nextNoise&&(r.speed>.04||r.mode==="still")&&(r.nextNoise=a+(p?.25+.21*this.rand():1.46+this.rand()*3.85),l&&(r.heardAt=a,r.sound={x:r.x,z:r.z},r.volume=$((p?1.36:r.mode==="still"?.48:.96)*(.83+.44*$c(r.x,r.z)),.31,1.3),this.audibility(i,r,e)>.018&&n({x:r.x,y:r.y,z:r.z,volume:r.volume,species:r.species})))}}audibility(t,e,i){if(e.mode==="hidden")return 0;const n=Ve[e.species].earshot*(1-.37*i.rain)*(1-.034*i.windSpeed),a=Math.hypot(Et(t,e),t.y-e.y);return b(n*1.24,n*.15,a)*e.volume*(1-.41*t.beating)}heard(t,e,i){const n=[];for(const a of this.animals){const r=e.time-a.heardAt;if(r>6.6)continue;const o=this.audibility(t,a,e);if(o<.016)continue;const c=Math.abs($t(Dt(t,a.sound)-i)),l=o*(.21+.79*b(2.7,.15,c))*(1-.52*r/6.6);n.push({p:a,score:l})}return n.sort((a,r)=>r.score-a.score).map(a=>a.p)}}const us=4.42,qn=34,mu=41,gu=49,en=61,ka=68,Yn=80,wa=96,ue=126,Av=.67,ma=.91,vu=.05,$e=["elder","younger"],ds=[{day:0,name:"Pale down",event:"is covered in pale down",next:"Small tufts will show above the eyes."},{day:23,name:"Ear tufts",event:"has two small tufts above the eyes",next:"Look for a dark rim around the face."},{day:26,name:"Facial disc",event:"has a darker outline around the face",next:"Soon the young will stand at the nest rim."},{day:30,name:"Nest rim",event:"can stand at the rim of the nest",next:"The next step is out onto a branch."},{day:qn,name:"Branching",event:"can climb onto the nearest branch",next:"Watch for the first wing exercises."},{day:mu,name:"Wingbeats",event:"is ready to exercise its wings",next:"Short hops will become practice pounces."},{day:gu,name:"Practice pounces",event:"can pounce on a loose stick",next:"The first flight will only cross the fork."},{day:en,name:"First flight",event:"can fly between branches",next:"Watch the upper fork of the nest tree."},{day:ka,name:"Following",event:"can follow you to other trees",next:"Listen for begging calls when you have a catch."},{day:Yn,name:"Learning to hunt",event:"is ready to chase live prey",next:"Practice helps the young find their own food."},{day:wa,name:"Hunting alone",event:"is ready to hunt without help",next:"Stay on its branch and watch for a dive into the grass."},{day:113,name:"Longer flights",event:"can travel farther from home",next:"Soon the young will leave the valley."},{day:ue,name:"Independence",event:"has left the valley",next:"This owl now hunts on its own."}];function Ua(s){let t=ds.length-1;for(;t&&s<ds[t].day;)t--;return t}const $r=s=>ds[Ua(s)],Jc=s=>s<qn?"Nestling":s<en?"Brancher":s<ue?"Fledgling":"Independent",Rv=s=>s.full>Av?"Fed":s.full>.27?"Resting":s.full>vu?"Hungry":"Starving",Kr=s=>s>=1?"fed":s>0?"partly fed":"not yet fed",Cv=s=>s.strength>.75?"Strong":s.strength>.4?"Thin":"Weak",Pv=s=>$((s.full-vu)/.3)*(.4+.6*s.strength),Oh=s=>it(.092,.143,b(27,62,s.age)),Lv=(s,t)=>$((s.age-Yn)/(ue-Yn)*(1+Math.min(4,t)*.08)),Ko=(s,t=0)=>24*.029*(1-Lv(s,t)),Dv=["opening","hatch","siblings","loss"],Qc=[22,20];class Iv{nest=Qs;empty=!1;clutch=null;get attended(){return this.clutch?.aloneSince===null}get hatched(){return this.empty?0:this.clutch?.hatched??2}incubate(){this.empty=!1,this.clutch={hatched:0,aloneSince:null,pending:"opening"},this.young.forEach(t=>{t.age=0,t.full=.46})}young=Qc.map((t,e)=>({age:t,full:e?.37:.29,feeds:0,behind:0,strength:1}));tonight=[0,0];sites=[0,0];landings=[0,0];catches=[0,0];wildMeals=[0,0];startled=[0,0];dawns=[];fast=!0;cache=0;served=0;meals=0;recipient=-1;serving=0;servingPrey=null;cachedBefore=0;servingSite=0;shared=!1;nextBeg=8.2;get hunger(){return 1-Math.min(...this.young.map(t=>t.full))}get mealProgress(){return this.serving>0?1-this.serving/us:0}get sharing(){return this.shared&&this.recipient>=0&&!!this.servingPrey}get divided(){return this.recipient>=0&&!!this.servingPrey&&(this.shared||this.servingPrey==="rabbit"||this.young[this.recipient].age<30)}get passingTo(){return this.sharing&&this.mealProgress>.609?1-this.recipient:this.recipient}get mature(){return this.empty||this.young.every(t=>t.age>=ue)}get loneDependent(){const t=this.young[0].age<ue,e=this.young[1].age<ue;return t===e?-1:t?0:1}get atNest(){return!this.empty&&this.young.some((t,e)=>!this.sites[e]&&t.age<ue)}get fed(){return this.tonight.map(t=>t>=1)}get satisfied(){return this.tonight.every(t=>t>=1)}firstLight(t){const e=this.fed;if(this.clutch&&this.attended){const i=this.clutch;if(i.hatched<2)i.hatched===1&&(this.young[0].age=this.fast?2:1),i.hatched++,i.pending=i.hatched===1?"hatch":"siblings";else for(const n of this.young){const a=this.fast?e[0]?8:6:1;n.age+=a,n.strength=$(n.strength+(e[0]?.12:-.065)),this.fast&&(n.behind+=8-a)}}else this.fast&&this.young.forEach((i,n)=>{if(i.age>=ue)return;const a=5*this.tonight[n]*(.4+.6*i.strength);i.age=Math.min(ue,i.age+a),i.behind+=5-a,i.age===ue&&this.leave(n)});return this.dawns.push({night:t,fed:e,ages:this.young.map(i=>i.age),strength:this.young.map(i=>i.strength),...this.attended?{hatched:this.hatched}:{}}),this.dawns.length>160&&this.dawns.splice(1,1),e}leave(t){this.young[t].full=1,this.tonight[t]=1,this.startled[t]=0}step(t,e,i=!0){if(this.serving=Math.max(0,this.serving-e),!this.empty){for(let n=0;n<2;n++)this.startled[n]=Math.max(0,this.startled[n]-e);for(let n=t;n>0;n-=.25)this.grow(Math.min(.25,n),i)}}grow(t,e){if(this.attended){for(let i=0;i<this.hatched;i++){const n=this.young[i];n.full=$(n.full-t*.023)}return}if(this.young.forEach((i,n)=>{if(i.age>=ue)return this.leave(n);i.full=$(i.full-t/24*Ko(i,this.catches[n]));const a=Pv(i);i.age=Math.min(ue,i.age+t/24*a),i.behind+=t/24*(1-a),i.strength=$(i.strength+t*(i.full<.1?-.022:i.full>.5?.012:0)),i.age===ue?this.leave(n):i.full>ma&&(this.tonight[n]=1)}),e&&this.cache>0&&!this.serving){const i=this.waitingAt(0);i>=0&&this.young[i].full<.32&&this.feed(null)}}dusk(){if(this.attended){this.tonight=[0,0],this.clutch&&this.young[1].age>=16&&(this.clutch.pending="loss");return}this.tonight=this.young.map((t,e)=>t.age>=ue||t.full>ma||!Ko(t,this.catches[e])?1:0)}waitingAt(t){if(this.empty||this.attended)return-1;let e=-1;for(let i=0;i<2;i++){const n=this.young[i];this.sites[i]!==t||n.age>=ue||this.startled[i]||(e<0||n.full<this.young[e].full)&&(e=i)}return e}eat(t,e){const i=this.young[t],n=Math.min(1-i.full,e/Oh(i));i.full=$(i.full+n),i.feeds++;const a=Ko(i,this.catches[t]);return this.tonight[t]=i.full>ma||!a?1:Math.min(1,this.tonight[t]+n/a),e-n*Oh(i)}forage(t,e){this.wildMeals[t]++,this.eat(t,Ve[e].mass)}present(t){this.servingSite=0,this.cachedBefore=this.cache,this.recipient=-1,this.servingPrey=t,this.serving=us,this.shared=this.hatched===2}feed(t,e=0){if(!t&&(!this.cache||e!==0))return!1;if(this.attended){if(e!==0)return!1;this.present(t),t?this.served++:this.cache--,this.satisfied&&t&&this.cache++,t==="rabbit"&&this.cache++,this.hatched&&this.meals++;for(let c=0;c<this.hatched;c++)this.young[c].full=1,this.young[c].feeds++;return this.tonight=[1,1],!0}const i=this.waitingAt(e),n=i<0||this.young[i].full>ma;if(n&&(e!==0||!t))return!1;const a=t?Ve[t].mass:.042;if(this.cachedBefore=this.cache,t?this.served++:this.cache--,this.recipient=n?-1:i,this.servingPrey=t,this.servingSite=e,this.serving=us,this.shared=!1,n)return this.cache+=Math.max(1,Math.round(a/.053)),!0;let r=this.eat(i,a);this.meals++;const o=1-i;return r>.009&&this.sites[o]===e&&this.young[o].age<ue&&!this.startled[o]&&this.young[o].full<=ma&&(r=this.eat(o,r),this.shared=!0),e===0&&(this.cache+=Math.max(0,Math.round(r/.052))),!0}}const Fv=["raccoon","crows","fox","rival"],Nv=[...Fv,"hawk"],lo={hawk:"Red-tailed hawk",raccoon:"Claws on the nest tree",crows:"Crows over the nest",fox:"An owlet on the ground",rival:"An unfamiliar hoot"},Vn=nn(-1.24,.713),Gs=nn(.98,2.38),Xs=ce[1],ho={hawk:2,raccoon:11,crows:9,fox:14,rival:12},za={hawk:60.6,raccoon:67,crows:49,fox:76,rival:63};function Gh(s){return s.escape>0||s.guard>=ho[s.kind]}const kv=s=>$(Math.max(s.guard/ho.fox,s.time/za.fox));function yu(s){const t=$((s.time-s.escape)/za.raccoon),e=.21+.27*b(0,.16,t)+.52*t,n=(e-.006*Math.sin(e*Gt*16))*(1-b(0,6.4,s.escape)),a=1-n;return{x:-1.241-.113*a,y:it(Vn.y+.42,It.y-(s.drop??0)-.08,n)+.018*Math.sin(63*n),z:.351+.284*a}}function Zr(s){const t=$((s.time-s.escape)/za.fox),e=b(0,.076,t)*.57+t*.43,i=b(0,5,s.escape),n=it(4.72,.95,e)+i*15;return nn(n,1.48+.38*Math.sin(e*5.63)+4.3*i)}function yc(s,t=0){const e=s.time*(1.47+t*.088)+t*Gt/3,i=3.51+t*.51+1.03*Math.sin(e*.58+t),n=b(0,5.8,s.escape);return{x:.39+Math.sin(e)*i+(t-1.3)*n*18,z:-.48+Math.cos(e)*i-n*26,y:It.y+2.44+.83*Math.sin(e+.3)-.99*Math.cos(e*2)+n*11}}function qs(s){if(s.kind==="hawk")return Ri(s);if(s.kind==="raccoon")return yu(s);if(s.kind==="fox")return Zr(s);if(s.kind==="crows")return yc(s);const t=b(0,6,s.escape);return{x:Xs.x+t*27,z:Xs.z-t*36,y:Xs.y+.24+t*12}}function jr(s){return s.kind==="fox"?Gs:s.kind==="crows"?s.drop?En.cup:$n:qs(s)}function Uv(s,t,e){if(t.attended)return s===3&&e!==s?{kind:"raccoon",child:0,hour:20.17}:null;const i=t.clutch?.aloneSince??0;if(s-=i,e=Math.max(0,e-i),i&&s===2||s<2||s-e<2||t.mature||!t.served)return null;const n=ye(62347+s*7927),a=t.young.findIndex((d,h)=>d.age<ue&&!t.sites[h]),r=[1,0].find(d=>t.young[d].age>=qn&&t.young[d].age<en&&!t.sites[d])??-1,o=r>=0?.68:a>=0?.36:.19;if(s!==2&&!(r>=0&&(s===4||s===6))&&s-e<(a>=0?4:6)&&n()>=o)return null;const c=a<0?"rival":s===2?"raccoon":r>=0&&s!==6&&(s===4||n()<.44)?"fox":s===6||n()<.57?"crows":n()<.67?"raccoon":"rival",l=c==="crows"?5.01:19.68+n()*1.83;return{kind:c,child:c==="fox"?r:Math.max(0,a),hour:l}}class zv{active=null;enabled=!0;hawkSeen=!1;pursuing=!1;warned=!1;contact=!1;last=0;nextNoise=0;checked=-1;due=null;get alert(){return this.active&&!this.active.escape?this.active:null}get hawk(){const t=this.alert;return t?.kind==="hawk"?t:null}guide(t,e){const i=this.hawk;if(!(!this.pursuing||!i)){if(e&&t.bird.airTime>.22){this.pursuing=!1;return}return wv(t,i)}}begin(t,e,i){this.hawkSeen||=e==="hawk",this.pursuing=this.contact=this.warned=!1,this.last=t.nights+1,this.nextNoise=0,this.active={kind:e,child:i,time:0,guard:0,escape:0,safe:!1},t.brood.nest.drop&&(this.active.drop=t.brood.nest.drop),t.air.stop(),t.note(lo[e])}end(t,e){const i=this.active;i.safe=e,i.escape=.001;const n=t.brood,a=n.young[i.child];let r="";if(e)r={hawk:"The red-tail climbed away over the river",raccoon:"The raccoon backed down the trunk",crows:"The crows broke away",fox:"The "+$e[i.child]+" owlet climbed back to safety",rival:"The other owl turned away"}[i.kind];else if(i.kind==="raccoon"&&n.cache){const o=Math.min(2,n.cache);n.cache-=o,r="The raccoon took "+(o===1?"one cached portion":"two cached portions")}else a.strength=$(a.strength-(i.kind==="fox"?.17:.1)),n.startled[i.child]=22,r="The "+$e[i.child]+" owlet is shaken and needs time to settle";t.note(r),t.hints&&t.say(r,4.6)}step(t,e,i,n,a){if(!this.enabled){this.pursuing=!1,this.active=null;return}const r=t.air,o=t.nights+1,c=t.brood.clutch?.aloneSince;if(!this.active&&!this.hawkSeen&&c!=null&&t.nights===c+2&&!t.brood.sites.some(Boolean)&&!t.practice&&!t.brood.mature&&r.hour>=5.46&&r.hour<6.7&&this.begin(t,"hawk",t.brood.young[1].strength<t.brood.young[0].strength?1:0),!this.active&&this.last!==o&&t.brood.served&&!t.brood.mature){this.checked!==o&&(this.checked=o,this.due=Uv(o,t.brood,this.last));const p=this.due;if(p){const v=(p.hour-i+24)%24;v>0&&v<=n&&!t.practice&&(p.kind==="rival"||!t.brood.sites[p.child])&&this.begin(t,p.kind,p.child)}}const l=this.active;if(!l)return;if(l.time+=e,l.escape){l.escape+=e,l.escape>6.5&&(this.active=null);return}if(r.stop(),l.kind==="hawk"){const p=Ri(l),v=pu(l);if((!this.warned||v&&!this.contact)&&(this.warned=!0,l.cry=l.time,a("hawk",p,v?.94:.88),v||a("alarm",t.brood.nest.cup,.92)),this.contact=v,Tv(t,l)){const g=t.bird.flying;l.guard++,g&&(t.strikeTime=.44,a("youngWing",p,1.4),a("flutter",p,.8)),l.time-(l.cry??-100)>1.06&&(l.cry=l.time,a("hawk",p,.75)),this.pursuing&&g&&t.go(It),this.pursuing=!1,Gh(l)?this.end(t,!0):t.note(g?"I turned the red-tail away above the meadow":"My warning call turned the red-tail from the fork")}else l.time>=za.hawk||t.brood.mature?(this.pursuing&&t.bird.flying&&t.go(It),this.pursuing=!1,this.end(t,t.brood.mature)):Gi(l)>6&&l.time>=this.nextNoise&&De(t.bird,p)<11&&(this.nextNoise=l.time+.31,a("youngWing",p,.74));return}const d=De(t.bird,t.roost)<8,h=t.brood.attended||d||l.kind==="rival"&&De(t.bird,Xs)<14,u=t.sinceCall>=.09&&t.sinceCall<1.894&&(h||l.kind==="rival"),f=l.kind==="fox"?1:u?9:1;if(l.guard=$(l.guard+e*(h||u?f:l.kind==="fox"?0:-.45),0,ho[l.kind]),l.time>=this.nextNoise){const p=qs(l);a({raccoon:"claws",crows:"caw",fox:"alarm",rival:"rival"}[l.kind],l.kind==="fox"?Gs:p,1),(l.kind==="raccoon"||l.kind==="crows")&&a("alarm",t.brood.nest.cup,.96),this.nextNoise=l.time+(l.kind==="rival"?6.2:l.kind==="crows"?1.42:3.7)+Math.sin(4.92*l.time)*.32}Gh(l)||t.brood.mature?this.end(t,!0):l.time>=za[l.kind]&&this.end(t,!1)}}class xu{points=[];lengths=[0];length=0;constructor(t,e,i,n=!1){const a=Et(t,e),r=He(Dt(t,e)),o=Math.ceil(a/.14),c=i*Math.min(5.6,a*.078),l=Array.from({length:o+1},(f,p)=>Math.sin(Math.PI*p/o)*c),d=n?Math.min(.84,.045*a):Math.min(17,3+a*.11),h=f=>{const p=f/o;return{x:it(t.x,e.x,p)-r.z*l[f],z:it(t.z,e.z,p)+r.x*l[f],y:it(t.y,e.y,p)+d*Math.sin(p*Math.PI)}},u=new Set;for(let f=0;f<=o;f+=31)for(const p of Na(h(f)))u.add(p);for(const f of u){const p=f.x-t.x,v=f.z-t.z,g=p*r.x+v*r.z,m=v*r.x-p*r.z,y=Math.min(g,a-g),x=f.radius+it(.287,1.42,b(.7,9,y)),_=Math.max(1,Math.floor((g-x)*o/a)),S=Math.min(o-1,Math.ceil((g+x)*o/a));if(_>S||Math.abs(m)>Math.abs(c)+x+2)continue;const T=3.4+2.5*x,M=$(g,.74,a-.74),w=N=>b(1,0,Math.abs(N-M)/T)*(1-$(1-N/Math.min(M,T))**2)*(1-$(1-(a-N)/Math.min(a-M,T))**2);let R=0,E=0;for(let N=_;N<=S;N++){const G=a*N/o;if(Math.abs(G-g)>x||h(N).y>f.tip+.48)continue;const I=Math.sqrt(Math.max(0,x**2-(G-g)**2)),U=w(G);R=Math.max(R,(m+I-l[N])/U),E=Math.max(E,(l[N]-m+I)/U)}if(!E||!R)continue;const F=E<R?-E:R;for(let N=Math.max(1,Math.floor((M-T)*o/a));N<Math.min(o,(M+T)*o/a);N++)l[N]+=F*w(a*N/o)}for(let f=0;f<=o;f++){const p=h(f);p.y=Math.max(p.y,Be(p.x,p.z)+Math.min(1.36,f*a/o*(n?.38:1),(o-f)*a/o*(n?.22:1))),this.points.push(p),f&&(this.length+=De(this.points[f-1],p),this.lengths.push(this.length))}}at(t){if(t<=0)return this.points[0];let e=0,i=this.points.length-1;if(t>=this.length)return this.points[i];for(;i-e>1;){const o=i+e>>1;this.lengths[o]<t?e=o:i=o}const n=this.points[e],a=this.points[i],r=(t-this.lengths[e])/(this.lengths[i]-this.lengths[e]);return{x:it(n.x,a.x,r),y:it(n.y,a.y,r),z:it(n.z,a.z,r)}}sample(t){const e=this.length*t,i=this.at(e),n=this.at(e-.63),a=this.at(e+.63),r=$t(Dt(i,this.at(e+2.84))-Dt(this.at(e-1.16),i));return{p:i,heading:Dt(n,a),pitch:Math.atan2(a.y-n.y,Et(n,a)),bank:$(r*1.7,-.69,.69)}}}const xc=[2,5,3,7,9,11,8,13,15];function Wn(s){return{x:s.x-.52*Math.cos(s.angle),y:s.y-.035,z:s.z-.52*Math.sin(s.angle)}}const bu=(s,t)=>(.515-t*.021+.227*b(18,39,s.age)+.194*b(39,66,s.age)+.044*b(65,103,s.age))*(.93+.07*s.strength);function bc(s,t,e=$n){const i=t?-1:1,n=bu(s,t);return{x:e.x+i*(.058+n*.095),y:e.y-.078,z:e.z-i*(.04+n*.048)}}const cn=2.56,tl=5.76;function Tn(s,t=s.time){const e=ce[s.site],i=s.child?1:-1,n=He(e.angle+i*.15),a=$((t-.7)/(cn-.7)),r=.37+Ve[s.kind].run*1.2*(a*.7+.3*a*a),o=i*(.15+.18*Math.sin(a*4.5)),c=nn(e.x+n.x*r-n.z*o,e.z+n.z*r+n.x*o);if(t<.7){const l=$(t/.7);c.x=it(e.x,c.x,l),c.z=it(e.z,c.z,l),c.y=it(e.y+.065,c.y,l*l)}return c}function Is(s,t,e,i,n=!1){const a=De(s,t),r=e!=="hop",o=n||Et(s,t)>5?new xu(s,t,i,n):null,c=r?.35:.074,l=o?(n?.55:1.16)+o.length/7.41:r?.58+a*.321:.32+a*.66;return{from:{x:s.x,y:s.y,z:s.z},to:t,time:0,length:l,high:c,bend:i*a*.078,mode:e,route:o}}class ji{constructor(t){this.i=t,this.nextPractice=t*4.8}i;x=0;y=0;z=0;heading=2.2;bank=0;pitch=0;spread=0;beat=0;flare=0;phase=0;jump=0;step=0;cling=0;scamper=0;stride=0;crouch=0;reaching=0;peck=0;calling=0;alert=!1;visible=!0;journey=null;station="cup";lastSite=-1;since=0;lastOut=-1e3;fallen=!1;departure=!1;summoned=-100;takingStep=0;alighted=-100;replied=!1;get approachingParent(){return this.summoned>-100||this.station==="near"}canAnswer(t){const e=this.i,i=t.brood.young[e];return t.home&&!t.brood.sites[e]&&!t.brood.attended&&!t.brood.empty&&!t.air.skipping&&!t.vigil&&!t.encounters.alert&&!t.carry&&!t.feeding&&i.age>=qn&&i.age<ka&&!t.brood.startled[e]&&t.air.time>this.alighted+8}invite(t){return!this.canAnswer(t)||this.approachingParent?!1:(this.summoned=t.air.time,this.replied=!1,!0)}nextHunt=0;hunting=null;lastPractice=-1e3;nextPractice=0;exercised=!1;place(t){this.x=t.x,this.y=t.y,this.z=t.z}roost(t,e){const i=t.brood.nest,n=bc(t.brood.young[this.i],this.i,i.cup);return e==="near"?i.grips[this.i]:e==="cup"?n:e==="feeding"?{x:-.701,y:n.y+.009,z:this.i?.197:.031}:e==="waiting"?{x:-.918,y:n.y+.012,z:this.i?.217:-.099}:e==="shelter"?i.foothold:e==="rim"?{...n,z:n.z+(this.i?.155:.14),y:n.y+.066}:i.ledges[this.i][e==="fork"?1:0]}turn(t,e,i=9){this.heading=$t(this.heading+$t(t-this.heading)*(1-Math.exp(-e*i)))}travel(t){const e=this.journey;if(e.time+=t,e.mode==="bound")return this.bound(e,t);if(e.time<0){this.turn(Dt(e.from,e.to),t,5),this.crouch=.81*b(-.47,-.09,e.time),this.spread=.14*b(-.23,0,e.time);return}const i=$(e.time/e.length),n=e.mode!=="hop",a=Math.sin(i*Math.PI),r=Dt(e.from,e.to),o=e.length>2?it(i,b(0,1,i),.22)*b(-.12,.35,e.time):b(.08,.94,i),c=e.route?Math.min(.18,.57/e.length):.25,l=b(0,c,i)*(1-b(1-c,1,i)),d=e.route?.sample(o);if(d?(this.place(d.p),this.turn(d.heading,t,14)):(this.x=it(e.from.x,e.to.x,o)+Math.cos(r)*a*e.bend,this.z=it(e.from.z,e.to.z,o)+Math.sin(r)*a*e.bend,this.y=it(e.from.y,e.to.y,o)+Math.sin(Math.PI*o)*e.high,this.turn(r+.22*Math.cos(Math.PI*i)*Math.sign(e.bend),t,12)),this.crouch=(e.mode==="depart"?.81:b(0,.32*c,i))*(1-b(.32*c,.9*c,i))+.74*b(1-.76*c,1-.24*c,i)*(1-b(1-.24*c,1,i)),this.jump=l,this.step=n?0:Math.sin(2*Math.PI*i)*a,n){this.flare=b(1-1.48*c,1-.36*c,i)*(1-b(1-.17*c,1,i)),this.pitch=$(d?.pitch??Math.atan2(e.to.y-e.from.y+Math.PI*e.high*Math.cos(Math.PI*o),Et(e.to,e.from)),-.58,.58)*l,this.bank=(d?.bank??-.22*Math.sign(e.bend))*l,this.spread=it(e.mode==="depart"?.14:0,1,b(0,Math.min(.2,.26/e.length),i))*(1-b(1-Math.min(.24,.35/e.length),1,i));const h=d?b(.24,-.18,this.pitch)*b(-.81,.33,Math.sin(2.12*e.time+2.79*this.i)):0;this.beat=this.spread*(1-.98*l*h),this.y+=.014*this.beat*Math.cos(Gt*this.phase)}else this.spread=a*.26,this.beat=a*.24;i>=1&&(this.journey=null,e.mode==="depart"&&(this.visible=!1),this.since=0)}bound(t,e){const i=t.time,n=$(i/t.length),a=Math.sin(Math.PI*n),r=b(-.127,.068,i)*b(t.length+.226,t.length-.043,i),o=b(-.36,-.109,i)*b(.036,-.076,i),c=b(t.length-.04,t.length+.053,i)*b(t.length+.285,t.length+.056,i);this.turn(Dt(t.from,t.to),e,12),this.crouch=.94*o+.75*c,this.jump=.63*a,this.step=.59*a*Math.cos(Math.PI*n),this.spread=r*(.54+this.i*.125+.152*a),this.beat=.54*this.spread,this.flare=r*b(.44,.97,n)*.61,this.pitch=a*(.21-.36*n),this.bank=(this.i?-1:1)*(.063*a+.093*Math.sin(15*(i-t.length))*c),this.x=it(t.from.x,t.to.x,n),this.z=it(t.from.z,t.to.z,n),this.y=it(t.from.y,t.to.y,n)+4.905*t.length*t.length*n*(1-n),i>t.length+.295&&(this.since=0,this.journey=null)}answer(t,e){const i=t.air.time,n=this.i,a=t.brood.young[n];if(this.summoned<0)return!1;if(!this.canAnswer(t))return this.summoned=-100,!1;const r=i-this.summoned,o=t.brood.landings[n]>0,c=n?o?3.56:4.28:1.89,l=c+(n?.92:.41),d=t.brood.nest.grips[n];if(this.turn(Dt(this,d),e,5.76),n&&!o&&(this.crouch=.59*b(2.38,2.81,r)*b(3.32,2.88,r),this.spread=.28*this.crouch,this.step=.54*Math.sin(8.2*r)*this.crouch),!this.replied&&r>=c&&(this.replied=!0,t.beg(n,.69)),r<l)return!0;const h=this.station==="fork"&&a.age>=en;return this.takingStep=h?2:1,this.journey=Is(this,d,h?"fly":"bound",n?-1:1),h?(this.journey.time=-.29,this.journey.length=.97+n*.17,this.journey.high=.129):(this.journey.time=-.371,this.journey.length=$(De(this,d)/2.03,.272,.374)),this.station="near",!0}follow(t,e){const i=this.i,n=t.bird,a=t.brood.young[i],r=t.air.time;if(a.age<ka||t.practice||t.encounters.alert||t.feeding||t.air.skipping||t.approaching===(e?ce[e]:t.roost)||t.signal?.child===i||n.perch===ce[e]&&e!==0)return;const o=t.brood.sites[1-i],c=xc.slice(0,a.age<85?3:a.age<113?5:xc.length);let l=e;if(!e&&this.since>2.5+i*2.4)l=c[(i+t.nights)%3],l===o&&(l=c[(i+t.nights+1)%3]);else if(e&&r-this.lastOut>48&&!t.carry&&n.perch&&n.restTime>6+i*3){const d=ce.indexOf(n.perch);c.includes(d)&&o!==d&&(l=d)}l!==e&&(this.lastSite=t.brood.sites[i]=l,this.lastOut=r,this.journey=Is(this,Wn(ce[l]),"fly",i?1:-1),t.note("The "+$e[i]+" owlet flew to "+ce[l].name.toLowerCase()),t.brood.nextBeg=Math.min(t.brood.nextBeg,r+this.journey.length+.3))}findFood(t,e){const i=t.bird,n=t.air.time;if(!e||t.site!==e||t.brood.young[this.i].age<wa||i.restTime<14||n<this.nextHunt||t.carry||this.alert||t.feeding||t.listening||t.air.skipping||t.practice||t.brood.fed[this.i])return;this.nextHunt=n+4.5;let a=20,r=null;for(const o of t.life.animals){if(o.species==="rabbit"||o.mode!=="forage"&&o.mode!=="still"||o===t.quarry||n-o.heardAt>4.5)continue;const c=Et(this,o),l=c+(o.mode==="still"?0:1.5);c>3.6&&l<a&&(a=l,r=o)}r&&(this.hunting={target:r,heading:Dt(this,r),stage:"watch",age:0},this.nextHunt=n+39)}solo(t,e,i){const n=this.hunting,a=n.target;if(n.age+=i,n.stage==="watch"){if(this.turn(Dt(this,a),i),this.crouch=.75*b(0,1.14,n.age),a.mode==="hidden"||t.listening||t.carry||this.alert||t.air.skipping){this.hunting=null;return}if(n.age>1.14){const r=He(a.heading),o=a.speed*.7;this.journey=Is(this,nn(a.x+o*r.x,a.z+o*r.z),"fly",this.i?1:-1,!0),n.stage="down",n.age=0}return}if(n.stage==="eat"){this.crouch=.6,this.peck=b(0,.28,n.age)*(1-b(.78,1.1,n.age)),this.turn(Dt(this,ce[e]),i,5),n.age>1.22&&(this.journey=Is(this,Wn(ce[e]),"fly",this.i?-1:1,!0),n.stage="up",n.age=0);return}if(this.travel(i),this.journey){n.stage==="down"&&(this.beat*=.14);return}if(n.stage==="up"){this.hunting=null;return}a!==t.quarry&&a.mode!=="hidden"&&De(a,this)<.32&&(n.caught={x:a.x,y:a.y,z:a.z},t.foraged(this.i,a)),n.stage="eat",n.age=0}chase(t,e){const i=ce[t.site],n=Tn(t,cn),a=Wn(i),r=t.time,o=$((r-1.48)/(cn-1.48)),c=$((r-3.5)/(tl-3.5)),l=b(0,1,o),d=b(0,1,c),h=l-d;this.x=it(a.x,n.x,h),this.z=it(a.z,n.z,h),this.y=it(a.y,n.y,h)+.22*Math.sin(l*Math.PI)+.56*Math.sin(d*Math.PI),this.turn(r<3.1?Dt(a,n):Dt(n,a),e),this.crouch=b(.71,1.46,r)*(1-b(1.48,1.73,r))+b(2.44,2.61,r)*(1-b(2.95,3.54,r)),this.spread=b(0,.19,o)*(1-b(2.55,2.99,r))+b(0,.18,c)*(1-b(.82,1,c)),this.beat=c>0?this.spread:.23*this.spread,this.pitch=-.7*Math.sin(Math.PI*o)+.42*Math.sin(Math.PI*c),this.jump=Math.sin(Math.PI*o)+Math.sin(Math.PI*c),this.flare=b(.55,.91,o)*(1-b(2.52,2.87,r))+b(.65,.9,c)*(1-b(.9,1,c)),this.peck=b(2.58,2.85,r)*(1-b(3.04,3.4,r))}get enRoute(){return!!this.journey||!!this.hunting}get leaving(){return this.journey?.mode==="depart"?this.journey.time:null}update(t,e){const i=this.i,n=t.brood,a=n.young[i],r=n.sites[i],o=t.air,c=o.time,l=i?-1:1,d=t.encounters.active;if(this.since+=e,this.calling=Math.max(0,this.calling-e),this.phase=(this.phase+e*(4.39+.18*i+.44*(1-this.beat)))%1,this.spread=this.beat=this.jump=this.flare=this.pitch=this.bank=this.step=this.crouch=this.peck=this.reaching=0,this.cling=this.scamper=this.stride=0,this.alert=!!t.encounters.alert&&(!r||d?.child===i)||n.startled[i]>0,this.lastSite!==r&&(this.lastSite=r,this.nextPractice=c+i*4.8,this.visible=a.age<ue,this.station=a.age>=en?"fork":a.age>=qn?"branch":"cup",this.place(r?Wn(ce[r]):this.roost(t,this.station)),this.heading=r?ce[r].angle+1.15:2.57-l*.25,this.since=0),n.attended||n.empty){this.visible=!1,this.place(bc(a,i,t.brood.nest.cup));return}if(!this.visible||(a.age>=ue&&!this.departure&&(this.hunting=null,this.departure=!0,this.journey=Is(this,{x:this.x+l*92,y:this.y+40,z:this.z-182},"depart",l),this.journey.time=-.79-i*.42),this.departure&&o.skipping&&this.journey&&this.journey.time<0))return;if(d?.kind==="fox"&&d.child===i&&!r&&!this.departure){const m=kv(d),y=b(0,.56,d.time),x=$((d.time-.44)/1.21),_=b(.09,.364,m),S=b(.36,.96,m),T=S-.0046*Math.sin(S*Gt*25),M=b(.34,.41,m)*(1-b(.866,.966,m)),w=this.roost(t,"branch"),R=t.brood.nest.foothold;this.journey=null,this.summoned=-100,this.takingStep=0,this.fallen=!0,this.station="shelter",this.x=it(it(w.x,-.523,y),it(Gs.x,Vn.x,_),x),this.z=it(it(w.z,.517,y),it(Gs.z,Vn.z,_),x),this.y=it(w.y+.19*Math.sin(y*Math.PI),Be(this.x,this.z),x**1.83);const E=.36-.39*T,F=.636-.181*T;this.x=it(it(this.x,R.x,T),-1.46+.13*T+F*Math.sin(E),M),this.z=it(it(this.z,R.z,T),.11*(1-T)+F*Math.cos(E),M),this.cling=M,this.scamper=x*b(0,.1,_)*(1-b(.91,1,_));const N=_*Et(Gs,Vn)/.223;this.y=it(this.y,R.y,T)+.024*Math.abs(Math.sin(Gt*N))*this.scamper,this.turn(x<1?2.42:m>.9?2.28:M>0?-E:Dt(Gs,Vn),e),this.stride=M?(this.y-Vn.y)/.237:N,this.step=Math.sin(Gt*this.stride)*Math.max(M,this.scamper),this.spread=.53*Math.sin(y*Math.PI)+Math.sin(x*Math.PI)*.84+M*(.64+.22*Math.sin(Gt*S*7))+.19*this.scamper,this.beat=this.spread,this.crouch=.53*(1-T)*x+.21*M*(1+Math.sin(this.stride*Gt*2));return}if(this.fallen&&(this.fallen=!1,this.since=0),t.practice?.child===i){this.chase(t.practice,e);return}if(!this.journey&&!this.departure&&!this.hunting&&this.findFood(t,r),this.hunting){this.solo(t,r,e);return}if(this.journey){this.travel(e),!this.journey&&this.takingStep&&(t.home&&t.brood.landings[i]<this.takingStep&&(t.brood.landings[i]=this.takingStep,t.note("The "+$e[i]+" owlet "+(this.takingStep===2?"flew down from the fork":"hopped across the gap")+" to my call")),this.summoned=-100,this.alighted=c,this.takingStep=0);return}if(this.answer(t,e)||(this.follow(t,r),this.journey))return;const h=De(this,t.bird)<10,u=t.carry&&(t.bird.perch===(r?ce[r]:t.roost)||t.approaching===(r?ce[r]:t.roost)&&h)||n.serving>0&&n.servingSite===r,f=n.serving>0&&n.servingSite===r&&(n.recipient===i||n.shared),p=(c+11.7*i)%26;if(!r){const m=n.serving>0&&n.servingSite===r?n.sharing?i:n.recipient:n.waitingAt(r),y=u&&m>=0?m===i?"feeding":"waiting":this.station==="near"&&c-this.alighted<4.6&&!this.alert?"near":a.age>=en&&p<17.5?"fork":a.age>=qn?"branch":a.age>=30&&p<16?"rim":"cup";if(y!==this.station&&this.since>(u?.03:this.station==="shelter"?2.6:.74)){const x=this.station==="fork"||y==="fork",_=x?this.station==="branch"?"fork":"branch":y,S=this.roost(t,_);if(De(this,S)>.042){const T=x||this.station==="shelter",M=this.station==="near"&&_==="branch";this.journey=Is(this,S,M?"bound":T?"fly":"hop",l),M&&(this.journey.time=-.36,this.journey.length=.337)}if(this.station=_,this.journey)return}}this.place(r?Wn(ce[r]):this.roost(t,this.station));const v=2.58-.29*l,g=f&&!n.servingPrey;if(this.turn(g?Dt(this,xn):u||this.station==="near"?Dt(this,t.bird):r?ce[r].angle+1.08:v,e,u?6:3.8),!r&&this.station==="branch"&&!this.alert&&a.age>=mu&&this.since>.25){this.exercised||(this.exercised=!0,this.nextPractice=c+i*4.8),c>=this.nextPractice&&(this.lastPractice=c,this.nextPractice=c+8.4+3.7*i+2.43*Math.sin(c*.41));const m=c-this.lastPractice,y=b(0,.46,m)*(1-b(1.55,2.17,m));if(this.beat=y*.91,this.spread=y*.91,this.crouch=.22*y*(1+Math.sin(Gt*this.phase)),a.age>=gu){const x=$((m-2.38)/.49);this.jump=Math.sin(Math.PI*x),this.y+=.097*this.jump,this.x+=l*.019*this.jump,this.peck=b(2.78,2.94,m)*(1-b(3.22,3.57,m)),this.crouch=b(2.06,2.34,m)*(1-b(2.36,2.56,m))+this.peck*.64,this.spread+=this.jump*.49}}if(g){const m=n.mealProgress;this.peck=b(.24,.49,m)*(1-b(.69,.94,m)),this.crouch=this.peck*.91}else if(f){const m=n.mealProgress-(n.sharing?n.recipient===i?-.026:.148:n.recipient!==i?.124:0);this.reaching=b(.26,.49,m)*(1-b(.71,.9,m)),this.peck=b(.56,.68,m)*(1-b(.75,.87,m))}if(t.vigil||t.air.time-t.aloneAt<3.4){const m=t.vigil?-1:t.air.time-t.aloneAt,y=i?.35:2.51;this.crouch+=.36*(1-b(y-.27,y+.42,m))}this.alert&&(this.crouch=.42),!u&&!this.alert&&a.age<30&&(this.crouch+=.15)}}const Mu={follow:"Close follow",eyes:"Owl’s view",wide:"Wide follow"},Dr=["follow","eyes","wide"],Hh=(s,t,e,i)=>$t(s+ae(0,$t(t-s),e,i));class Bv{lens=new Bi(35,1,.022,1480);mode="follow";reduced=!1;focus=1.32;aperture=3.2;zoom=1;yaw=0;pitch=0;dragging=!1;hold=0;first=!0;pivot=A();offset=A();aim=A();yawTrail=.08;roll=0;airborne=!1;zero=A();observed="follow";tracking=!1;nestShot=!1;restLook=0;roosting=0;lookingHome=!1;surveying=!1;orbitingHome=!1;get manualView(){return this.surveying||this.orbitingHome}lastGaze=0;lastTilt=0;orbitX=0;orbitY=0;lastSound=-1;pairArc=0;pairRoom=0;pairLift=0;watchingBelow=!1;get firstPerson(){return this.mode==="eyes"}get isPortrait(){return!this.firstPerson&&this.mode==="follow"&&!this.tracking}resize(t,e){this.lens.aspect=t/e,this.lens.updateProjectionMatrix()}resetSession(){this.first=!0,this.airborne=!1,this.surveying=this.lookingHome=this.orbitingHome=!1,this.watchingBelow=!1,this.lastSound=-1,this.roosting=0,this.roll=0,this.resetDrag()}cycle(t){this.set(Dr[(Dr.indexOf(this.mode)+1)%Dr.length],t)}set(t,e){!this.first&&!e.bird.flying&&!e.listening&&this.isPortrait&&t!=="follow"&&this.startSurvey(e),this.mode=t,e.home&&t==="wide"&&!e.listening&&(this.surveying=!0),this.lookingHome=!1,this.resetDrag(),!e.bird.flying&&!e.listening&&!this.surveying&&(e.look=e.bird.perch?-.19:-.03)}watchNest(t){if(!t.home)return;t.listen(!1);const e=!this.lookingHome;this.surveying=!1,this.set("follow",t),this.lookingHome=e,this.surveying=!e}get watchingNest(){return this.lookingHome}resetDrag(){this.orbitingHome=!1,this.pitch=this.yaw=this.hold=this.orbitX=this.orbitY=0,this.zoom=1}startSurvey(t){this.surveying||((this.isPortrait||this.firstPerson)&&!this.first&&(t.intent=$t(this.lastGaze),t.look=this.lastTilt),this.surveying=!0,this.lookingHome=!1)}survey(t,e,i){if(t.bird.flying||t.listening){this.pan(t,e,i);return}this.startSurvey(t),t.intent=$t(t.intent+e),t.look=$(t.look-i,-1.26,.9),this.mode==="wide"&&(this.orbitY=$(this.orbitY-i,-1.3,.82))}pan(t,e,i){const n=t.bird;!n.flying&&this.firstPerson?(t.listening||this.startSurvey(t),t.intent=$t(t.intent+e),t.look=$(t.look-i,-1.45,1.24)):n.flying?(this.yaw=$t(this.yaw+e),this.pitch=$(this.pitch-i,-1.21,1.09)):(this.mode==="wide"&&!t.listening&&this.startSurvey(t),t.home&&!t.listening&&(this.orbitingHome=!0,this.lookingHome=!1),this.orbitX=$t(this.orbitX+e),this.orbitY=$(this.orbitY-i,-1.3,.82),(this.mode==="wide"||t.listening)&&(t.intent=$t(t.intent+e))),this.hold=3.4}magnify(t){this.zoom=$(this.zoom*Math.exp(t),.62,3.35)}attention(t,e){const i=t.bird,n=t.air.time;this.hold=Math.max(0,this.hold-e);const a=t.quarry,r=t.signal;let o=t.intent,c=t.look,l=0;const d=t.listening&&a,h=t.home;(!h||t.listening)&&(this.lookingHome=!1),i.flying&&(this.surveying=!1),h||(this.orbitingHome=!1);const u=h&&!this.lookingHome&&!t.carry&&!t.brood.attended&&!t.courtship?.found&&!t.watchingMeal&&!t.encounters.alert&&n-t.dawnTime>15&&(t.flights===0||i.restTime>=5.6);this.tracking=i.flying||t.listening||this.mode==="wide",this.nestShot=h&&!this.manualView&&(!u||t.teaching||t.canEncourage||!!t.vigil||n-t.aloneAt<16.7||!!t.encounters.active);const f=t.feeding||!this.surveying&&(t.watchingMeal||t.carry&&(h||t.brood.waitingAt(t.site)>=0)||this.lookingHome||this.nestShot);if(this.first&&(this.restLook=i.perch?.angle??i.heading),i.flying!==this.airborne&&(this.airborne=i.flying,this.resetDrag(),i.flying?this.yawTrail=i.heading:this.restLook=i.perch?.angle??i.heading),!this.dragging&&this.hold===0&&i.flying&&(this.yaw=Hh(this.yaw,0,4.6,e),this.pitch=ae(this.pitch,0,4.6,e)),i.flying){o=i.heading+$(this.yaw,-2.09,2.09)+i.bank*.29,c=i.gamma*.66+this.pitch-.065;const R=t.guide?.point;if(R&&!this.dragging&&!this.hold){const E=Et(i,R);E>.8&&(o=i.heading+$($t(Dt(i,R)-i.heading),-1.3,1.3),c=$(Math.atan2(R.y-i.y,E),-1.19,.66))}}else if(t.homecoming?.gathered&&h&&!this.surveying&&!t.listening){const R=t.homecoming,E=R.voice>=0?t.young[R.voice]:R.phase==="ready"?t.young[1]:null,F=b(1.55,2.83,R.time);o=E?Dt(i,E):it(2.56,.54,F),c=E?$(Math.atan2(E.y+.17-i.y,Et(i,E)),-.44,.62):it(-.16,.11,F)}else if(t.vigil&&h&&!this.surveying&&!t.listening){const R=t.vigil,E=R.elapsed-(R.last??0),F=R.last===null?2.24:1.74,N=b(F,F+.38,E)*(1-b(5.43,5.82,E)),G=b(9.16,9.47,E)*(1-b(12.42,12.78,E)),I=Dt(i,Lr);o=I+$t(.54-I)*N+.78*G+.035*Math.sin(1.59*R.elapsed),c=it(.16,-.072,N)-.11*G+.019*Math.sin(R.elapsed*2.04)}else if(t.courtship?.found&&h&&!t.listening&&!this.surveying){const R=t.courtship.wingmate;if(o=Dt(i,R),c=$(Math.atan2(R.y-i.y,Et(i,R)),-.75,.51),t.feeding){const E=.382*b(.24,.52,t.offering)*b(1,.787,t.offering);o=Dt({x:i.x-E,z:i.z-E*.042},R),c=.04}else if(t.courtship.chapter==="duet"&&t.courtship.close){const E=b(2.32,2.79,n-t.courtship.heard);o+=$t(.32-o)*E,c=it(c,-.17,E)}}else if(r||t.encounters.alert&&h&&!t.listening&&!this.surveying){const R=r?.point??qs(t.encounters.alert);o=Dt(i,R),c=$(Math.atan2(R.y-i.y,Et(R,i)),-1.19,.69)}else if(t.teaching&&!this.surveying&&!t.listening){const R=t.young.find(E=>E.calling>0)??t.young.find(E=>E.approachingParent&&E.enRoute)??t.young[1];o=Dt(i,R),c=$(Math.atan2(R.y-i.y+.1,Et(i,R)),-.46,.68)}else if((t.hunter||t.departing)&&!t.listening&&!this.surveying){const R=t.hunter??t.departing;o=Dt(i,R),c=Math.atan2(R.y+.18-i.y,Et(i,R))}else if(t.practice&&t.site===t.practice.site&&!this.surveying){const R=Tn(t.practice);o=Dt(i,R),c=Math.atan2(R.y-i.y,Et(R,i))}else if(!t.listening&&f){const R=t.brood.passingTo,E=t.feeding&&R>=0?t.young[R]:h?t.brood.nest.cup:Wn(i.perch),F=t.offering,N=h?.38*b(.24,.52,F)*(1-b(.787,1,F)):0;o=Dt({x:i.x-N,z:i.z+N*.11},E),c=(h?-.149:.015)-.05*Math.sin(4.6*t.brood.serving)}else if(d&&!this.firstPerson){const R=a.sound;o=Dt(i,R),c=Math.atan2(a.y-i.y,Et(i,R)),this.lastSound!==a.id&&(this.orbitX=0,this.orbitY=0),o+=this.orbitX,c+=this.orbitY}else if(this.isPortrait&&!this.surveying){const R=(i.restTime+1)%23.7,E=R<6.1?1.12:R<9.76?.59:R<10.78?.33:R<12.14?.08:R<17.72?.89:1.22,F=u?1.437:this.restLook;if(o=F+E+.009*Math.sin(n*.65),c=(R>9.76&&R<12.14?-.44:-.06)+.008*Math.sin(n*.91),!t.carry&&!this.dragging&&this.hold===0){const N=i.restTime%(48.31-22*t.air.wet);l=b(16.1,16.57,N)*(1-b(18.94,19.46,N))*(1-t.call),o+=l*(F+1.94-o+.122*Math.sin(n*8.3)),c+=l*(-1.04+.13*Math.cos(n*9.4))}}let p;!t.listening&&(f||!this.surveying&&t.practice)?p=o-.133:this.isPortrait&&!this.surveying&&(p=u?1.435:this.restLook),t.vigil&&h&&!this.surveying&&!t.listening&&(p=-1.18);const v=t.meal&&!i.flying?hu(t.meal,n):null,g=v?.dip??0,m=t.courtship?.firstNight&&t.air.skipping&&i.perch&&!t.carry&&!t.listening&&!t.call&&!this.surveying?b(.08,.72,t.air.night):0;this.roosting=ae(this.roosting,m,m>this.roosting?3.9:7.2,e);const y=this.roosting*(i.flying||t.listening||t.carry||t.call||v||this.surveying?0:1);y>0&&(o+=y*$t(i.heading+.48-o),c=it(c,-.45,y),l*=1-y);const x=t.offering,_=t.carry??t.meal?.kind??(t.feeding?t.brood.servingPrey:null),S=v?.contact??b(.067,.115,x)*b(.201,.142,x),T=t.brood.sharing?b(.432,.503,x)*b(.583,.533,x)+b(.641,.685,x)*b(.777,.721,x):b(.464,.516,x)*b(.661,.574,x),M=v&&t.meal?.fromCache?t.brood.nest.food(t.brood.cache):void 0,w=_&&!M?{depth:Wa[_],hold:v?.hold??1-b(.134,.186,x),pick:S,tug:v?.pull??0}:void 0;return v&&(p=o=M?Dt(i,M):i.heading,c=-.12-.953*g+.69*v.lift+.11*v.pull,l=0),this.lastSound=t.selected?.id??-1,{bearing:o,touch:M?{point:ee(M),weight:S}:void 0,walk:M&&t.meal?b(0,1.06,n-t.meal.start)*b(4.982,3.83,n-t.meal.start):void 0,bow:g+.106*y,settle:g*.36+.235*y,eyelids:g*.56+.34*(v?.gulp??0),resting:b(.06,.87,y),gulp:v?.gulp,gape:v?.gape??Math.max(S,T)*.46,prey:w,stance:p,pitch:c,call:t.call,display:t.voices.display("call",n),listening:t.listening||!!t.vigil,walkBearing:t.courtship&&t.feeding?.042:void 0,offering:t.offering,sharing:t.feeding&&t.brood.sharing,small:t.feeding&&t.brood.recipient>=0?1-b(23,43,t.brood.young[t.brood.passingTo].age):0,outlying:!h,preen:l,startle:t.startle}}framePair(t,e,i,n,a,r,o){let c=0;const l=i.x-n.x,d=i.z-n.z,h=l*l+d*d;if(h>.01)for(const _ of Na(t)){const S=_.x-t.x-n.x,T=_.z-t.z-n.z,M=$((S*l+T*d)/h),w=_.tip+.85-t.y-it(n.y,i.y,M);if(M===0||w<=0)continue;const R=Math.hypot(S-M*l,T-M*d)-_.radius,E=b(0,.43,M)*b(3.5,.64,R);c=Math.max(c,E*Math.min(4.2,w/Math.max(M,.33)))}this.pairLift=ae(this.pairLift,c,c>this.pairLift?6:2.4,r),i.y+=this.pairLift;const u=n.clone().sub(i),f=u.length();u.normalize();const p=A(-u.z,0,u.x).normalize(),v=p.clone().cross(u),g=Math.tan(a*Math.PI/360),m=(o?1.28:.95)+.14*b(.51,.37,this.lens.aspect),y=_=>{const S=(Math.abs(_.dot(p))+m)/(g*this.lens.aspect),T=(Math.abs(_.dot(v))+.88)/g;return Math.max(S,T)-_.dot(u)},x=$(Math.max(y(n.clone().negate()),y(e.clone().sub(n)),o?y(o.clone().sub(n)):0)-f,0,o?14:5);this.pairRoom=ae(this.pairRoom,x,x>this.pairRoom?9.5:1.7,r),i.addScaledVector(u,-this.pairRoom)}update(t,e,i){this.lastGaze=e.gazeBearing,this.lastTilt=e.tilt;const n=t.bird,a=this.lens,r=t.air.time;let o=this.first||this.observed!==this.mode;(o||!n.flying||!t.courtship?.wingmate.flying&&!t.homecoming?.airborne&&t.encounters.active?.kind!=="hawk")&&(this.pairArc=this.pairRoom=this.pairLift=0);const c=ee(n),l=e.landing;l?c.add(l.offset):e.takingOff&&c.copy(e.takingOff);const d=l?i*b(0,.16,l.time+.5*i):i,h=A(),u=A();let f=1,p=0,v=-1,g=0,m=35;const y=this.mode==="wide",x=$(1.34-a.aspect,0,1),_=this.reduced?0:1,S=t.encounters.active,T=S&&t.home&&(!t.listening||t.signal?.child===-1)&&!this.manualView&&!y&&S.escape<2&&(!this.reduced||this.lookingHome||t.listening),M=!!T&&(S.kind==="fox"||S.kind==="raccoon");this.watchingBelow!==M&&t.home&&!this.manualView&&!t.listening&&!this.reduced&&!y&&(o=!0),this.watchingBelow=M;const w=t.practice?.site===t.site?t.practice:null,R=t.hunter,E=!y&&!this.reduced&&!t.listening&&!this.manualView?t.departing:null,F=t.home&&t.courtship&&(t.courtship.visit||t.courtship.choice.drop)&&!t.listening&&!this.manualView&&!y?t.courtship:null,N=!!(R||w||F)&&!y&&!this.reduced&&!t.listening&&!this.manualView;if(a.near=this.firstPerson?.044:.022,this.firstPerson){a.position.copy(e.eye);const G=e.gazeBearing,I=e.tilt;a.rotation.set(I,-G,_*(-n.bank*.1-e.tilt*.005),"YXZ"),m=(t.listening?55:74)+x*11,v=t.selected?Et(n,t.selected):11,f=t.listening?.5:0}else{if(n.flying){this.yawTrail=Hh(this.yawTrail,n.heading,this.reduced?5.5:8.7,i);const U=this.yawTrail+this.yaw,D=He(U),B=(y?3.85:2.14)+Math.min(1.08,n.speed*.049)+x*1.11,P=t.guide?.to.kind==="hunt",k=$(n.gamma*(P?.83:.63)+this.pitch-.294-(P?.112:0),-1.26,1.05),z=B*Math.cos(k);h.set(-D.x*z,-B*Math.sin(k),-D.z*z);const W=y?.88:.46;u.set(D.x*W,.105+W*Math.sin(k)*.61,D.z*W),m=(y?62:49)+x*7+_*b(7,19,n.speed)*7,g=-n.bank*(this.reduced?.028:.178),f=P?.59:.34;const X=t.courtship,nt=t.homecoming;if(nt?.airborne){const H=nt.time,K=b(35.6,48.5,H),lt=_*b(5.2,14.14,H)*b(25.13,15.7,H),ot=b(5.46,.56,H),at=U+.956*Math.PI*lt-ot*1.235,dt=He(at),ft=t.young.map(qt=>ee(qt).add(A(0,.21,0)).sub(c)),rt=ft[0].clone().add(ft[1]).multiplyScalar(.32),yt=rt.clone().add(A(D.x*.32,.023,D.z*.32)),Pt=b(0,.52,H);yt.lerp(A(-.165,.084,-.07),1-Pt);const At=(y?9.6:6.2)+x*2.75+K*42+(2.9+x*4.7)*b(4.16,1.28,H),Ft=1.02+2.44*Math.sin(Math.PI*lt)-1.59*lt-K*13.9,Bt=rt.clone().add(A(-dt.x*At,Ft-this.pitch*At,-dt.z*At)),Ot=(y?48:38)+x*42+K*6,jt=1-(1-$(H/.92))**2;this.framePair(c,ft[0],Bt,yt,Ot,i,ft[1]),p=1,h.set(2+.34*x,.73,.99+x*.67),u.set(-.165,.084,-.07),h.lerp(Bt,jt),u.copy(yt),m=it(36.78+x*42.6,Ot,jt),g*=(1-.87*jt)*(1-K),f=.46,v=h.distanceTo(u)}if(S?.kind==="hawk"&&!this.dragging&&!this.hold&&!t.listening&&!y&&(t.encounters.pursuing||Gi(S)<1.82)){const H=t.encounters.pursuing?0:Gi(S),K=ee(Ri(S)).sub(c),lt=K.length(),ot=b(20,9.4,lt)*b(1.82,.82,H),at=b(1.32,.36,H)*b(0,.55,n.airTime)*b(5,15,lt),dt=U+$($t(Math.atan2(K.x,-K.z)-U),-1.42,1.42)*at,ft=He(dt),rt=$(K.y/Math.max(.01,lt),-.52,.52),yt=B+x*1.36;if(h.lerp(A(-ft.x*yt,yt*(.18-rt),-ft.z*yt),at),u.lerp(A(ft.x*.58,rt*.58+.12,ft.z*.58),at),m+=at*(5+16*x),ot>0){const Pt=He(dt+_*ot*.87),At=K.clone().multiplyScalar(.41),Ft=4.94+x*2.73,Bt=At.clone().add(A(-Pt.x*Ft,.59+ot*.33,-Pt.z*Ft)),Ot=45+x*40;this.framePair(c,K,Bt,At,Ot,i),h.lerp(Bt,ot),u.lerp(At,ot),m=it(m,Ot,ot),v=h.distanceTo(u),p=ot,g*=1-.88*ot}}if(X?.attack&&!y&&!P&&!this.dragging&&!this.hold){const H=X.attack,K=b(.08,1.2,H.t)*(1-b(3.93,5.61,H.t))*(1-b(0,1.47,H.retreat));h.lerp(A(-D.x*3.27,.44,-D.z*3.27),K),u.y+=K*.51,m+=K*6.4}if(X?.wingmate.flying&&!t.listening&&!y&&!P){const H=X.wingmate,K=ee(H).sub(c),lt=K.length(),ot=b(14,8.5,lt)*b(.22,1.34,n.airTime)*(1-b(.27,.86,Math.abs(this.yaw)))*(1-b(.62,1.25,Math.abs(n.gamma))),at=r-X.joined,ft=X.assisted&&!this.dragging&&!this.hold&&!this.reduced?b(.8,9.47,at)*(1-b(12.49,19.38,at)):0,rt=t.approaching===It?.46:1.27,yt=this.pairArc+=$(ft-this.pairArc,-rt*i,1.27*i),Pt=yt*Math.PI*.96,At=He(U+Pt),Ft=K.clone().multiplyScalar(.47),Bt=.77*b(.51,.37,a.aspect),Ot=5.26+.96*b(2.2,5,lt)+1.96*x+Bt,jt=.78+1.85*Math.sin(Pt)-1.29*yt-this.pitch*Ot,qt=Ft.clone().add(A(-At.x*Ot,jt,-At.z*Ot)),he=Ft.clone().add(A(D.x*.24,.047,D.z*.24)),Se=32+x*44+b(3.52,7,lt)*16;p=ot,this.framePair(c,K,qt,he,Se,i),h.lerp(qt,ot),u.lerp(he,ot),m=it(m,Se,ot),g*=1-.81*ot,v=it(B,h.distanceTo(u),ot),f=1.25}}else if(T&&S?.kind==="hawk"){const U=ee(Ri(S,S.time+.165)).sub(c),D=b(6,25,U.length());h.set(it(5.14+x*2.48,.45,D),it(-.41,.47,D),it(1.47,.37,D)),u.copy(U).multiplyScalar(it(.52+x*.26,1,D)),v=h.distanceTo(u),u.sub(h).setLength(2.67).add(h),m=it(58,12.4,D)+x*(30-19*D),f=.95}else if(T&&S&&S.kind==="rival"){const U=qs(S);u.copy(ee(U)).sub(c),h.set(.36,.52,.23),v=h.distanceTo(u),f=.65,m=12+x*6}else if(T&&S){const U=S.kind==="fox"?t.young[S.child]:jr(S),D=S.kind==="crows",B=S.kind==="fox",P=B?U.y-Be(U.x,U.z):0,k=b(.19,1.49,P),z=(D?.34:B?.07+k*1.16-.66*b(4.45,5.97,P):1.207)+this.orbitX,W=D?7.85:B?it(4.54,2.08,k):1.973;u.copy(ee(U)).sub(c),D&&(u.y+=1.55,u.z-=.4),B?(u.lerp(ee(qs(S)).sub(c),.48*(1-k)*(1-b(0,.92,S.escape))),u.y+=.29):D||(u.z+=.136,u.y+=.056),h.copy(u).add(A(Math.sin(z)*W,(D?-1.14:B?1.03-.59*k:.747)-this.orbitY*W,Math.cos(z)*W)),m=(D?43:B?39-9*k:29)+x*(B?46:26),v=h.distanceTo(u),f=D?.71:1.41}else if(E){const U=(E.i?-1:1)*Math.atan2(92,182),D=Math.cos(n.perch.angle-U),B=U-Math.sign(D)*.68+this.orbitX,P=.42+1.28*b(.56,.08,Math.abs(D));h.set(-Math.sin(B)*1.97,P-this.orbitY*1.8,Math.cos(B)*1.97),u.copy(ee(E)).sub(c),u.y+=.23,v=u.distanceTo(h),u.sub(h).setLength(2.65).add(h),m=43-29*b(3,32,v)+x*17,f=.6}else if(R?.hunting&&N){const U=Wn(n.perch),D=R.hunting.stage==="watch"?R.hunting.target:R,B=R.hunting.heading+this.orbitX,P=Et(U,D),k=He(B),z=b(0,.92,R.hunting.age),W=R.hunting.stage==="watch"?z:b(0,1.2,P);u.copy(ee(R)).sub(c),u.y+=.21,h.copy(u).add(A(-k.z*2.4-k.x*1.58,1.16-this.orbitY*2.7,k.x*2.4-k.z*1.58)),m=29+W*9+x*25,v=h.distanceTo(u),f=1.32}else if(w&&N){const U=t.young[w.child],D=Tn(w),B=(n.perch?.angle??0)+this.orbitX+.33,P=b(0,1.3,w.time)*(1-b(4.6,5.73,w.time));u.copy(ee(U)).lerp(ee(D),.174*(1-b(1.5,2.38,w.time))).sub(c),u.y+=.19;const k=b(1.42,2.46,w.time)*(1-b(3.68,4.87,w.time)),z=3.53-k*1.61;h.set(Math.cos(B)*z,1.3+k*.31-this.orbitY*z,Math.sin(B)*z),h.addScaledVector(u,.84*P),v=h.distanceTo(u),m=44-12*k+x*23,f=1.07}else if(t.listening||y){const U=t.signal,D=U?{sound:U.point,y:U.point.y}:t.listening?t.selected:null,B=D?Dt(n,D.sound)+this.orbitX:t.intent,P=He(B),k=D?1.44:y?2.75:1.67,z=D?.41:.54,W=D?Math.atan2(D.y-n.y-z,Et(n,D.sound)+k):-.27,X=$(W+this.orbitY,-1.35,.85),nt=D?.34*(1-x*.72):0;if(h.set(-P.x*k-P.z*nt,z-Math.sin(X)*k,-P.z*k+P.x*nt),D){const H=Et(n,D.sound);u.set(P.x*H,D.y-n.y+.14+Math.tan(this.orbitY)*H,P.z*H),v=h.distanceTo(u),u.sub(h).setLength(2.35).add(h)}else u.set(P.x*.97,.1+Math.tan(X),P.z*.97);m=U?22:D?30:y?59:43,f=D?1.28:.85}else if(t.home&&!this.manualView&&!this.lookingHome&&!t.carry&&(t.vigil||r-t.aloneAt<10.5)){const U=r-t.aloneAt,D=t.vigil?0:_*b(.52,4.17,U)*(1-b(7.23,10.5,U)),B=this.orbitX-.193+.34*D,P=2.1-.98*D,k=.24+.092*D-this.orbitY*P;u.set(it(-.34,-.818,D),it(.123,-.034,D),it(-.11,.071,D)),h.copy(u).add(A(Math.sin(B)*P,k,Math.cos(B)*P)),m=it(26+x*35,25+x*22,D),v=h.distanceTo(u),f=2.89+1.2*D}else if(F){const U=F.visit,D=U?.rising??!1,B=U?.progress??1,P=U?(D?b(0,.19,B):b(.06,.61,U.time))*b(1,.78,B):0,k=U?D?1-b(.52,.986,B):b(.25,.74,B):1,z=ee(t.brood.nest.cup).sub(c);z.y-=(U?.to.drop||F.choice.drop)-.275,z.x+=.085,z.z-=.173,u.set(-.34,.123,-.11).lerp(z,k);const W=ee(F.wingmate).sub(c);u.lerp(W,P*(this.reduced?.48:1));const X=it(-.193,.17,k)+P*.366,nt=it(2.1,2.19,k)+P*(2.86+x*1.52+(this.reduced?5:0));h.copy(u).add(A(Math.sin(X)*nt,.24+.11*k+P*.86,Math.cos(X)*nt)),m=26+k*4+x*35+P*(16+x*7),v=h.distanceTo(u),f=2.83-1.9*P}else if(t.home&&t.courtship?.found&&!this.manualView){const U=this.orbitX-.193+.372*_*b(-.24,1.65,r-t.courtship.heard)*(1-b(3.62,6.9,r-t.courtship.heard)),D=(this.lookingHome?1.71:2.1)-(t.feeding?.29*Math.sin(Math.PI*t.offering):0);u.set(-.34,.123,-.11),h.copy(u).add(A(Math.sin(U)*D,.24-this.orbitY*D,Math.cos(U)*D)),m=26+x*35,v=h.distanceTo(u),f=2.89}else if(t.homecoming&&t.homecoming.phase!=="dawn"&&t.home&&!this.manualView&&!t.listening){const U=t.homecoming,D=U.phase==="ready"?1:U.phase==="listening"?b(11.83,15.2,U.time):0,B=U.phase==="listening"?_*b(1.66,6.48,U.time)*(1-D):0,P=this.reduced?1:D;h.set(1.12+.88*P-1.5*B+x*.34,.49+.24*P+.175*B,1.51-.52*P+.88*B+x*.67),u.set(-.294+.129*(P+B),.084,-.07),m=29+7.78*(P+B)+x*(35+7.6*(P+B)),v=h.distanceTo(u),f=2.28-1.32*(P+B)}else if(t.teaching&&!this.manualView&&!t.listening){const U=b(59,61,Math.max(...t.brood.young.map(D=>D.age)));h.set(1.11+.58*x,.75+.11*U,1.82+.49*x),u.set(-.48-.16*U,.057+.47*U,-.038-.45*U),m=33+11*U+x*(33+6*U),v=h.distanceTo(u),f=1.46}else if(t.home&&t.brood.attended&&!this.manualView){const U=t.feeding||!!t.carry,D=!U&&(this.lookingHome||t.watchingMeal),B=1-b(1,17,t.brood.young[0].age),P=D?1:0,k=this.orbitX+(U?.09:D?.29:.21),z=U?1.74:D?1.21-.59*B:2.1,W=(D?.32+.036*B:.44)-this.orbitY*z;u.set(D?-.816:-.47,D?-.018-.056*B:.083,D?.119:.037),h.copy(u).add(A(Math.sin(k)*z,W,Math.cos(k)*z)),m=D?22+x*19:27+x*37,f=2.4+P*2.35,v=h.distanceTo(u)}else if(t.site>0&&t.brood.sites.some((U,D)=>U===t.site&&t.young[D].visible&&t.young[D].leaving===null)&&n.perch&&!this.surveying){const U=n.perch,D=U.angle-this.orbitX,B=ee(Wn(U)).sub(c);u.copy(B).multiplyScalar(.53),u.y=.02,h.copy(u).add(A(-Math.sin(D)*1.58,.257-this.orbitY*1.6,Math.cos(D)*1.58)),m=32+x*35,v=h.distanceTo(u),f=2.45}else{const U=t.home&&!this.nestShot,D=this.nestShot,B=t.brood.young,P=Math.max(...B.map((Pt,At)=>t.brood.sites[At]||Pt.age>=ue?0:Pt.age)),k=D&&!t.feeding&&!t.carry?b(54,61,P):0,z=D&&(t.feeding||!!t.carry),W=D&&!z&&t.brood.atNest&&(this.lookingHome||t.watchingMeal),X=b(28,33.2,P),nt=W?1-k:0,H=X*nt*b(.84,1.51,a.aspect),K=X*nt*b(.86,.48,a.aspect),lt=D?(z?-.318:.08)-.13*nt-.19*H-.27*K:U?.245:this.restLook-1.17,ot=D?1.71+k*.475+.23*H+.49*K:U?1.317:1.49,at=lt+this.orbitX+_*.018*Math.sin(r*.286),dt=(D?.27-k*.095+nt*.043:U?-.012:.11)-this.orbitY,ft=D?it(z?-.473-.056*x:-.378-k*.153,-.816-x*.013,nt)+.241*H-.035*K:U?(this.manualView?.018:.284)*(1-x*1.23):.081*(1-x);h.set(Math.sin(at)*ot*Math.cos(dt),Math.sin(dt)*ot,Math.cos(at)*ot*Math.cos(dt)),u.set(ft*Math.cos(this.orbitX),D?it(.016+k*.43,-.044+.209*X,nt):.026+Math.min(.12,(this.zoom-1)*.078),-ft*Math.sin(this.orbitX)),t.home||(h.applyAxisAngle(A(0,1,0),-2*this.restLook+Math.PI),u.applyAxisAngle(A(0,1,0),-this.restLook)),U&&(u.x/=Math.max(1,this.zoom),u.z/=Math.max(1,this.zoom));const rt=n.mode==="earth";rt&&(h.y+=.325,u.y-=.022,u.x-=.056*x,h.multiplyScalar(1+.155*x));const yt=D||rt?0:b(1.07,2.93,this.zoom);if(yt){const Pt=e.eye.clone().sub(c);u.x=it(u.x,Pt.x,.75*yt),u.z=it(u.z,Pt.z,.75*yt),u.y=it(u.y,Pt.y-.012,.72*yt)}f=D?2.38-k*1.4:3.19+9.33*yt,m=(D?35+10*k:34.7)+x*(D?32:9),W?(m=it(m,17.9+10.8*X+x*(21+8*X),nt)+6.4*H+4*K,f=2.29-k*1.32):z&&(m=30+40*x),v=D?h.distanceTo(u):h.distanceTo(e.eye.clone().sub(c))}const G=o?1:1-Math.exp(-d*(n.flying?12.7:E?9:t.listening?6.3:this.dragging?18:4.31));if(!o&&N){const U=this.offset.sub(this.aim),D=h.sub(u),B=Math.atan2(U.x,U.z),P=$t(Math.atan2(D.x,D.z)-B),k=B+$(P*G,-i*3.9,i*3.9),z=ae(Math.hypot(U.x,U.z),Math.hypot(D.x,D.z),9,i);this.aim.lerp(u,1-Math.exp(-i*22)),this.offset.set(z*Math.sin(k),ae(U.y,D.y,10,i),z*Math.cos(k)).add(this.aim)}else if(!o&&(!n.flying||this.offset.dot(h)<0)&&this.offset.lengthSq()>.01){const U=Math.hypot(h.x,h.z),D=Math.atan2(this.offset.x,this.offset.z),B=Math.atan2(h.x,h.z),P=n.flying?24:this.dragging?7.5:this.reduced||t.teaching?2.5:4.3,k=D+$($t(B-D)*G,-P*d,P*d),z=ae(Math.hypot(this.offset.x,this.offset.z),U,8,d);this.offset.set(z*Math.sin(k),ae(this.offset.y,h.y,8,d),z*Math.cos(k))}else this.offset.lerp(h,G);!N&&this.offset.lengthSq()<.397&&this.offset.setLength(.63),(o||!N)&&this.aim.lerp(u,G),this.roll=o?g:ae(this.roll,g,9,i),this.pivot.copy(c).add(this.aim),a.position.copy(c).add(this.offset);const I=this.clip(N?this.pivot:c,a.position,!n.flying,p);if(!n.flying&&I<1&&(m+=Math.min(23,(1-I)*m*.85),v>0&&!t.listening&&(v=a.position.distanceTo(N?this.pivot:e.eye))),S?.kind==="hawk"&&!y&&!this.dragging&&!this.hold&&(n.flying?(t.encounters.pursuing||Gi(S)<1.82)&&n.airTime>.33:T)){const U=this.pivot.clone().sub(a.position),D=(n.flying?c.clone():ee(Ri(S))).sub(a.position),B=U.clone().normalize(),P=A(-B.z,0,B.x).normalize(),k=P.clone().cross(B),z=Math.tan(Math.min(m/this.zoom,a.fov)*Math.PI/360),W=Math.min(1.8,a.aspect),X=Math.max(.01,D.dot(B)),nt=Math.max(Math.abs(D.dot(P))/W,Math.abs(D.dot(k)))/(z*X),H=n.flying?.56:.72;if(nt>H){const K=D.setLength(U.length());this.pivot.copy(a.position).add(U.lerp(K,1-H/nt))}}a.up.set(0,1,0),a.lookAt(this.pivot),a.rotateZ(this.roll),v<0&&(v=Math.max(.14,a.position.distanceTo(c)))}a.fov=o?m/this.zoom:ae(a.fov,m/this.zoom,11.4,d),a.fov=$(a.fov,11,94),this.focus=o?v:ae(this.focus,v,9,i),this.aperture=o?f:ae(this.aperture,f,7.6,i),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.first=!1,this.observed=this.mode}clip(t,e,i,n){const a=this.zero.copy(e).sub(t),r=a.x**2+a.z**2;let o=1;if(r>.001)for(const c of Na(t)){const l=c.x-t.x,d=c.z-t.z,h=$((l*a.x+d*a.z)/r);if(t.y+a.y*h>c.tip+.13)continue;const f=c.radius+.14,p=(a.x*h-l)**2+(a.z*h-d)**2;if(i){const g=Math.hypot(l,d),m=(g-f)/Math.sqrt(r);if(m<=0||m>=1)continue;const y=b(f,Math.min(f+.74,g),Math.sqrt(p));o=Math.min(o,it(m,1,y));continue}if(p>f*f)continue;const v=h-Math.sqrt((f*f-p)/r);v>.15&&(o=Math.min(o,v))}return o=it(o,1,n),e.copy(t).addScaledVector(a,o),e.y=Math.max(e.y,Be(e.x,e.z)+.28),o}}const Ov=`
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
`,Gv=`
varying vec3 vDir;
void main() {
 vDir=position;
 vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=p.xyww;
}
`,Hv=Ov+`
varying vec3 vDir;
void main(){gl_FragColor=vec4(firmament(normalize(vDir)),1.);}
`;class Vv{sun=new Js;ambient=new no;bounce=new Js;key=new Z;target=new Z;mood={ripple:{value:new Z(0,0,-30)},disturbance:{value:Array.from({length:8},()=>new Ee(0,-40,0,0))},clouds:{value:null},hazeColor:{value:new Xt},sunDir:{value:new Z},moonDir:{value:new Z},sun:{value:1},dusk:{value:1},night:{value:0},overcast:{value:0},moon:{value:0},seconds:{value:0},keyLight:{value:new Xt},ambientLight:{value:new Xt},haze:{value:.004},drift:{value:new re},wind:{value:new re},wet:{value:0}};fog=new Fc("#9d9e99",.005);constructor(t,e){this.mood.clouds.value=e.maps.sky;const i=new Oe(new Pn(1300,48,24),new ui({uniforms:this.mood,vertexShader:Gv,fragmentShader:Hv,depthWrite:!1,side:1}));i.frustumCulled=!1,i.renderOrder=800;for(const r of[i,this.sun,this.ambient,this.bounce])r.layers.enable(1);const n=this.sun;n.castShadow=!0;const a=n.shadow;a.mapSize.set(2048,2048),a.camera.near=.1,a.camera.far=146,a.radius=2.3,a.bias=-18e-5,a.normalBias=.013,t.fog=this.fog,t.add(i,n,n.target,this.ambient,this.bounce)}update(t,e,i){const n=this.mood,a=t.sunBearing,r=t.solar,o=n.sunDir.value.set(Math.sin(a)*Math.cos(r),Math.sin(r),-Math.cos(a)*Math.cos(r)),c=n.moonDir.value.set(-.224,.243+t.night*.187,-.94).normalize(),l=t.rain+.42*t.fog,d=t.sunlight,h=t.night,u=t.dusk;n.dusk.value=u,n.moon.value=t.moonlight,n.night.value=h,n.sun.value=d,n.overcast.value=$(l),n.seconds.value=t.time,n.wind.value.set(t.wind.x,t.wind.z),n.drift.value.set(t.drift.x,t.drift.z),n.wet.value=t.groundWet;const f=n.hazeColor.value.setRGB(.497,.637,.731);f.lerp(zn.setRGB(it(.054,.269,d),it(.061,.231,d),it(.096,.211,d)),u),f.lerp(zn.setRGB(.25,.334,.413),$(l)),f.lerp(zn.setRGB(.035,.065,.099),h),this.fog.color.copy(f),this.fog.density=n.haze.value=.0039+t.fog*.018+t.rain*.003+h*.0011,this.key.copy(o).lerp(c,b(.16,.68,h)).normalize(),this.key.y=Math.max(.15,this.key.y),this.key.normalize();const p=this.sun.shadow,v=i?6.8:24;Object.assign(p.camera,{left:-v,right:v,bottom:-v,top:v}),p.camera.updateProjectionMatrix(),p.normalBias=i?.0022:.012,this.sun.position.copy(e).addScaledVector(this.key,65),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.color.setRGB(1,.904,.79).lerp(zn.setRGB(1,.555,.271),u),this.sun.color.lerp(zn.setRGB(.476,.684,1),h),this.sun.intensity=(d*it(3.48,5.15,u)+h*.57*t.moonlight)*(1-l*.78),this.ambient.color.setRGB(.645,.792,1).lerp(zn.setRGB(.34,.565,.85),h),this.ambient.groundColor.setRGB(.373,.291,.204).lerp(zn.setRGB(.077,.11,.161),h),this.ambient.intensity=it(it(1.18,1.85,d),.49,h)*(1-l*.18),this.bounce.position.set(-3,1.7,4),this.bounce.intensity=(.53+.32*d)*(1-h*.82),this.bounce.color.setRGB(.83,.84,1).lerp(zn.setRGB(1,.82,.68),u*d),n.keyLight.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI),n.ambientLight.value.copy(this.ambient.color).multiplyScalar(this.ambient.intensity/Math.PI)}}const zn=new Xt,_u=`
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
`;function Su(s){return s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float")?1016:1009}const Wv=`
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
`;class Xv{constructor(t){this.gl=t;const e=t.extensions.has("EXT_color_buffer_float")?Math.min(2,t.capabilities.maxSamples):0;this.rt=new Ai(8,8,{type:Su(t),depthTexture:new fs(8,8,1014),samples:e}),this.material=new ui({uniforms:{frame:{value:this.rt.texture},depthTex:{value:this.rt.depthTexture},resolution:{value:new re(8,8)},focus:{value:1},aperture:{value:0},night:{value:0},adapt:{value:0},nearPlane:{value:0},farPlane:{value:0},grain:{value:0},exposure:{value:1}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Wv,depthTest:!1,depthWrite:!1}),this.scene.add(new Oe(new Cn(2,2),this.material))}gl;rt;scene=new Oa;screen=new na(-1,1,1,-1,0,1);material;prepare(t,e){const i=this.gl.getRenderTarget();this.gl.setRenderTarget(this.rt),this.gl.compile(t,e),this.gl.setRenderTarget(i)}resize(t,e){this.rt.setSize(t,e),this.material.uniforms.resolution.value.set(t,e),this.gl.setSize(t,e,!1)}draw(t,e,i,n,a,r=0){const o=this.material.uniforms;o.focus.value=n,o.aperture.value=a,o.nearPlane.value=e.near,o.farPlane.value=e.far,o.night.value=i.night,o.adapt.value=r,o.exposure.value=1.07+.64*i.night+.28*i.rain+r*(.24+i.night*1.96),o.grain.value=$(Math.floor(i.time*17)%127,0,127),this.gl.setRenderTarget(this.rt),this.gl.render(t,e),this.gl.setRenderTarget(null),this.gl.render(this.scene,this.screen)}dispose(){this.material.dispose(),this.rt.dispose()}}const Mi=1024,Fs=512;class qv{shade=new Uint8Array(Mi*Mi*4);constructor(){const t=Fs/Mi;for(let e=0;e<Mi;e++){const i=(e+.5)*t-Fs/2;for(let n=Mi/2-110;n<Mi/2+269;n++){const a=(n+.5)*t-Fs/2,r=$(-Hi(a,i)*.16+.012,0,2);this.shade[(e*Mi+n)*4+3]=Math.round(r*127.5)}}for(const e of ta)this.paint(e.x,e.z,e.height*.18,e.height,1);for(const e of ce)e.kind!=="post"&&this.paint(e.x-1.35,e.z,1.1,3,.64)}paint(t,e,i,n,a){const r=(t/Fs+.5)*Mi,o=(e/Fs+.5)*Mi,c=Math.max(1.4,i*1.44*Mi/Fs);for(let l=Math.max(0,Math.floor(o-c));l<Math.min(Mi,o+c);l++)for(let d=Math.max(0,Math.floor(r-c));d<Math.min(Mi,r+c);d++){const h=((l-o)**2+(d-r)**2)/(c*c);if(h>1)continue;const u=4*(l*Mi+d),f=(1-h)*a*255;n>=3.5&&(this.shade[u]=Math.max(this.shade[u],f),this.shade[u+2]=Math.max(this.shade[u+2],Math.min(255,n*10*(1-h*.78)))),this.shade[u+1]=Math.max(this.shade[u+1],f*(n>3.5?.71:1))}}texture(){const t=new Zs(this.shade,Mi,Mi);return t.magFilter=1006,t.minFilter=1008,t.generateMipmaps=!0,t.needsUpdate=!0,t}}const Yv=`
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
`;function $v(s,t,e){const i=new Oa,n=new na(-1.14,1.14,1.84,-.08,.1,8),a=new Js(16772554,1.42);a.position.set(2,4,3),i.add(new no(14938111,10454098,2.65),a,new Oe(t,e)),n.position.set(-.15,0,3);const r=new Ai(384,320,{samples:4,generateMipmaps:!0,minFilter:1008}),o=s.getRenderTarget();return s.setClearColor(0,0),s.setRenderTarget(r),s.render(i,n),s.setRenderTarget(o),r}class Kv{rows=[];x=-1024;z=-1024;shade=new qv;constructor(t,e,i,n){const a=ye(7058),r={willow:[],stone:[],fern:[],weed:[]},o=(c,l,d,h)=>{const u=Fi(l,d);if(u<(c==="stone"?-.18:.025)||ce.some(g=>Et(g,{x:l,z:d})<2.32))return;const f=c==="stone",p=f?u-h*.33:u-.054,v=h*(f?.49+a()*.74:.78+a()*.5);r[c].push({x:l,z:d,matrix:Fa({x:l,y:p,z:d},a()*Gt,h,v,h*(.77+a()*.55))}),(f||c==="willow")&&this.shade.paint(l,d,h*(f?.99:.78),h*(f?.69:1.61),.89)};for(let c=0;c<17400;c++){const l=a()*431-213,d=a()*431-213,h=Hi(l,d);if(h<-.25)continue;const u=b(9,1,h),f=Kn(l,d),p=ke(l*.079+26,d*.079);if((p>.07||u>.6)&&a()<.072+f*.21+u*.69){const v=.45+a()**2*1.33;for(let g=0;g<2+a()*3;g++)o("willow",l+a()*4-2,d+a()*4-2,v*(.59+.51*a()))}else if(a()<.23+f*.4+u*.24){const v=a()>.29+f*.57?"weed":"fern";for(let g=0;g<3;g++)o(v,l+a()*2,d+a()*2,.67+a()*.97)}if(a()<u*.57+b(.48,.84,p)*.28){const v=.36+a()**3*1.46;for(let g=0;g<4;g++)o("stone",l+a()*2.4,d+a()*2.4,v*(.14+a()**2))}}for(let c=0;c<77;c++){const l=a()*Gt,d=2+a()*20;o(c%4===2?"fern":"weed",Math.sin(l)*d,Math.cos(l)*d,.64+a()*.8)}for(const c of["willow","fern","weed","stone"]){const l=r[c],d=c==="stone"?Ii(e.maps.stone,e.maps["stone-n"],.74,11316895):new Mn({side:2,map:e.maps[c],color:c==="willow"?11712913:10855552,alphaTest:.34});c!=="stone"&&(d.onBeforeCompile=v=>{v.uniforms.disturbance=n.disturbance,v.uniforms.seconds=n.seconds,v.uniforms.wind=n.wind,v.vertexShader=`uniform vec4 disturbance[8];uniform vec2 wind;uniform float seconds;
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
      `)});const h={stone:180,willow:180,fern:120,weed:160}[c],u=new Ws(e.meshes[c],d,h),f={stone:37,willow:35,fern:18,weed:16}[c];u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const p={kind:c,items:l,object:u,radius:f};if(c==="willow"){const v=$v(i,e.meshes.willow,d),g=new Ws(new Cn(2.28,1.92).translate(0,.88,0),new Mn({map:v.texture,side:2,alphaTest:.23,color:14013893}),l.length*3);g.frustumCulled=!1,g.layers.enable(1),t.add(g),p.far=g}this.rows.push(p)}}update(t,e){if(Math.abs(t-this.x)+Math.abs(e-this.z)<3)return;this.x=t,this.z=e;const i=new Vt,n=new Vt,a=new Vt;for(const r of this.rows){let o=0,c=0;const l=r.radius,d=r.object,h=r.far,u=[],f=m=>(m.x-t)**2+(m.z-e)**2;for(const m of r.items)f(m)<l*l&&u.push(m);const p=d.instanceMatrix.count;u.length>p&&u.sort((m,y)=>f(m)-f(y));const v=u.length>p?Math.sqrt(f(u[p])):l,g=h?r.items:u;for(const m of g){const y=(m.x-t)**2+(m.z-e)**2;let x=0;if(y<v*v&&o<p&&(x=$((v-Math.sqrt(y))*.27),a.copy(m.matrix),h||a.multiply(i.makeScale(1,x,1)),d.setMatrixAt(o++,a)),h&&x<1&&y<36100)for(let _=0;_<3;_++)a.copy(m.matrix).multiply(n.makeRotationY(_*1.046)),a.multiply(i.makeScale(1,(1-x)*(1-.1*_),1)),h.setMatrixAt(c++,a)}d.count=o,d.instanceMatrix.needsUpdate=!0,h&&(h.count=c,h.instanceMatrix.needsUpdate=!0)}}}function Zv(s,t){let e=Xc(s),i=e+t*53;for(let n=0;n<11;n++){const a=(e+i)*.5;Hi(a,s)>0?i=a:e=a}return(e+i)*.5}function jv(s,t,e,i){const n=ye(24865),a=[],r=[];for(const p of[-1,1])for(let v=-231;v<231;v+=.65+n()*.41){const g=Zv(v,p),m=ke(g*.088,v*.081+9),y=ke(g*.21,v*.073);if(m>.04&&n()<.29+.42*m){const S=.17+.73*n()**2;for(let T=0;T<4+n()*5;T++){const M=g+(n()*2-.81)*2.6*p,w=v+(n()-.5)*4,R=Fi(M,w),E=S*(.17+n()**2*1.2);R<-.51*E||(a.push(Fa({x:M,y:R-.11*E,z:w},Gt*n(),E,E*(.25+n()*.48),E*(.77+n()*.87))),i.paint(M,w,E*1.23,1,.71))}}if(y<-.34||m>.61||n()<.21)continue;const x=.71+n()*2.62,_=.58+.64*n()+.34*y;for(let S=0;S<6+n()*9;S++){const T=g+(n()-.56)*x*p,M=v+(n()-.5)*2.46,w=Fi(T,M);if(w<-.42||w>.34)continue;const R=_*(.55+n()*.58);r.push(Fa({x:T,y:w-.038,z:M},n()*Gt,.63+n()*.48,R,.67+n()*.53))}}const o=new Pn(1,14,10),c=o.getAttribute("position");for(let p=0;p<c.count;p++){const v=c.getX(p),g=c.getZ(p),m=c.getY(p),y=1+.18*ke(v*3+m,g*2);c.setXYZ(p,(v+.21*m)*y,(m-.13*g)*y,g*y)}o.computeVertexNormals();const l=Ii(t.maps.moss,void 0,0,12369859);l.roughness=.65,l.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float grain = dot(diffuseColor.rgb, vec3(.25, .6, .15));
      diffuseColor.rgb = mix(vec3(.97, 1., 1.05) * grain, diffuseColor.rgb, .36);
    `)};const d=qr(o,l,a);d.layers.enable(1);const h=new Me;for(let p=0;p<17;p++){const v=p*2.4+n()*.34,g=Math.cos(v),m=Math.sin(v),y=.19*n(),x=.009+n()*.016,_=.45+n()*.73,S=n()*.39+.047,T=h.add(g*y-x*m,0,m*y+x*g,0,0);h.add(g*y+x*m,0,m*y-x*g,1,0),h.add(g*(y+S*.21)+x*m*.62,_*.68,m*(y+S*.21)-x*g*.62,.86,.64),h.add(g*(y+S*.21)-x*m*.62,_*.68,m*(y+S*.21)+x*g*.62,.14,.64),h.add(g*(y+S),_,m*(y+S),.5,1),h.quad(T,T+1,T+2,T+3),h.faces.push(T+3,T+2,T+4);const M=n(),w=.165+.175*M,R=.252+.116*M,E=.069+.067*M;for(const F of[.19,.24,.68,.74,1.38])h.col.push(w*F,R*F,E*F)}const u=new Mn({vertexColors:!0,side:2,color:12301723});u.onBeforeCompile=p=>{p.uniforms.wind=e.wind,p.uniforms.seconds=e.seconds,p.vertexShader=`uniform vec2 wind;uniform float seconds;
`+p.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 base=instanceMatrix[3].xz;
    float bend=sin(dot(base,vec2(.59,.22))+seconds*2.)*.056+.079;
    vec2 delta=bend*wind*position.y*position.y;
    transformed.xz+=delta.x*instanceMatrix[0].xz+delta.y*instanceMatrix[2].xz;
   `)};const f=qr(h.finish(),u,r);f.layers.enable(1),s.add(d,f)}class Jv{mirror=new Bi;target;projection=new Vt;dir=A();origin=A();mesh;constructor(t,e,i,n){this.target=new Ai(864,512,{type:Su(e)}),this.mirror.layers.set(1),this.mesh=new Oe(new Cn(920,1e3),new ui({uniforms:{...t,shore:{value:i},bed:{value:n},bank:{value:this.target.texture},reflection:{value:this.projection}},vertexShader:`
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
   `})),this.mesh.rotation.x=-Math.PI/2}draw(t,e,i){const n=this.mirror;i.getWorldPosition(this.origin),i.getWorldDirection(this.dir),this.origin.y*=-1,this.dir.y*=-1,n.position.copy(this.origin),n.up.set(0,1,0).applyQuaternion(i.quaternion),n.up.y*=-1,n.lookAt(this.origin.add(this.dir)),n.aspect=i.aspect,n.fov=i.fov*1.07,n.near=.04,n.far=i.far,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.projection.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);const a=t.getRenderTarget(),r=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.target),t.render(e,n),t.setRenderTarget(a),t.shadowMap.autoUpdate=r}}const Qv=`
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
`,ty=_u+Yv+`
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
`;function Vh(s=1){const t=new Me,e=[],i=[];for(let r=-362;r<=362;r+=s)i.push(Math.sign(r)*(Math.abs(r)*.82+.044*Math.max(0,Math.abs(r)-230)**2));const n=i.length;for(let r=0;r<n;r++)for(let o=0;o<n;o++){const c=i[o],l=i[r],d=t.add(c,Fi(c,l)-.012,l,c,l);e.push(Hi(c,l),Kn(c,l),$c(c,l)),o&&r&&t.quad(d-n-1,d-n,d,d-1,!0)}const a=t.finish();return a.setAttribute("habitat",new Xe(e,3)),a}const ey=`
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
`,iy=_u+`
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
`;class Wh{constructor(t,e,i,n){this.reed=n;const a=new e0,r=new Me,o=ye(86);if(n)for(let d=0;d<2;d++){const h=d*.53*Math.PI,u=Math.cos(h)*1.05,f=Math.sin(h)*1.05;r.add(-u,0,-f,0,0),r.add(u,0,f,1,0),r.add(u-.21,1,f,1,1),r.add(-u-.21,1,-f,0,1),r.quad(d*4,d*4+1,d*4+2,d*4+3)}else for(let d=0;d<6;d++){const h=o()*Gt,u=Math.cos(h),f=Math.sin(h),p=.69+o()*.56,v=.012+.011*o(),g=.04+o()*.22,m=.1+.23*o(),y=r.add(u*g-f*v,0,f*g+u*v,0,0);r.add(u*g+f*v,0,f*g-u*v,1,0),r.add(u*(g+m*.34)+f*v*.62,p*.64,f*(g+m*.34)-u*v*.62,1,.61),r.add(u*(g+m*.34)-f*v*.62,p*.64,f*(g+m*.34)+u*v*.62,0,.61),r.add(u*(g+m),p,f*(g+m),.5,1),r.quad(y,y+1,y+2,y+3),r.faces.push(y+3,y+2,y+4)}const c=r.finish();a.setAttribute("position",c.attributes.position),a.setAttribute("uv",c.attributes.uv),a.setIndex(c.index);const l=n?71e3:41500;this.places=new Hr(new Float32Array(l*4),4).setUsage(35048),this.blades=new Hr(new Float32Array(l*2),2).setUsage(35048),a.setAttribute("place",this.places),a.setAttribute("blade",this.blades),this.object=new Oe(a,new ui({side:2,uniforms:{...t,canopy:{value:i},sedge:{value:e.maps.sedge}},defines:n?{REEDS:1}:{},vertexShader:ey,fragmentShader:iy})),this.object.frustumCulled=!1}reed;object;places;blades;lastX=-1024;lastZ=-1024;cache=new Map;update(t,e){const i=this.reed?10:3.6,n=Math.floor(t/i),a=Math.floor(e/i);if(this.lastX===n&&this.lastZ===a)return;this.lastX=n,this.lastZ=a;const r=new Set;let o=0;for(let c=-5;c<=5;c++)for(let l=-5;l<=5;l++){if(c*c+l*l>32)continue;const d=n+c,h=a+l,u=d+","+h;r.add(u);let f=this.cache.get(u);if(!f){const p=ye((Math.imul(d,7347352)^Math.imul(h,72559))+(this.reed?55:777)),v=[];for(let g=0;g<(this.reed?655:395);g++){const m=(d+p())*i,y=(h+p())*i,x=Fi(m,y);if(x<.03||Kn(m,y)*.44>p())continue;const _=p()*Gt,S=this.reed&&Hi(m,y)<2.1,T=$c(m,y)*(.62+p()*.71)*(S?2.58:this.reed?1.34:.99);v.push(m,x-.036,y,T,Math.cos(_),Math.sin(_))}f=new Float32Array(v),this.cache.set(u,f)}for(let p=0;p<f.length;p+=6)this.places.setXYZW(o,f[p],f[p+1],f[p+2],f[p+3]),this.blades.setXY(o,f[p+4],f[p+5]),o++}for(const c of this.cache.keys())r.has(c)||this.cache.delete(c);this.places.needsUpdate=this.blades.needsUpdate=!0,this.object.geometry.instanceCount=o}}class ny{river;brush;clumps;blades;constructor(t,e,i,n){this.brush=new Kv(t,e,n,i),jv(t,e,i,this.brush.shade);const a=this.brush.shade.texture(),r=new Oe(Vh(),new ui({lights:!0,uniforms:{...Od.clone(Rt.lights),...i,canopy:{value:a},prairie:{value:e.maps.prairie},soil:{value:e.maps.soil},moss:{value:e.maps.moss}},vertexShader:Qv,fragmentShader:ty}));r.receiveShadow=!0;const o=new Oe(Vh(4),r.material);o.layers.set(1),t.add(r,o),this.river=new Jv(i,n,a,e.maps.soil),t.add(this.river.mesh),this.clumps=new Wh(i,e,a,!0),this.blades=new Wh(i,e,a,!1),t.add(this.clumps.object,this.blades.object),this.update(It.x,It.z)}update(t,e){this.brush.update(t,e),this.clumps.update(t,e),this.blades.update(t,e)}}class ms{mesh;joints;constructor(t,e,i,n){if(!t.hasAttribute("skinIndex")){const r=t.getAttribute("position"),o=new Uint16Array(r.count*4),c=new Float32Array(r.count*4);for(let l=0;l<r.count;l++){const d=n(r.getX(l),r.getY(l),r.getZ(l),l);let h=0,u=0;for(let f=0;f<d.length;f++)if(d[f]>1e-5){if(h>=4)throw Error("Too many joint influences");o[4*l+h]=f,c[4*l+h]=d[f],u+=d[f],h++}if(!u)throw Error("Unbound vertex");for(let f=0;f<h;f++)c[4*l+f]/=u}t.setAttribute("skinIndex",new We(o,4)),t.setAttribute("skinWeight",new We(c,4))}const a=this.mesh=new Nf(t,e);this.joints=Array.from({length:i},()=>new Nd);for(const r of this.joints)r.matrixAutoUpdate=!1,a.add(r);a.bind(new kc(this.joints,this.joints.map(()=>new Vt)),new Vt),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0}set(t,e){const i=this.joints[t];i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0}}const Ti=(s=0,t=0,e=0)=>new Vt().makeTranslation(s,t,e),se=(s=0,t=0,e=0,i="YXZ")=>new Vt().makeRotationFromEuler(new Ci(s,t,e,i));function Te(s,t,e=s){return Ti(e.x,e.y,e.z).multiply(t).multiply(Ti(-s.x,-s.y,-s.z))}const ti=(s,t,e)=>new Vt().makeScale(s,t,e);function wu(s){const t=s.kind==="nest",e=t?.43:.24,i=t?4.62:1.72,n=Yc(s),a=Be(n.x,n.z)-s.y-.37,r=[A(-1.49,a),A(-1.46,a+.49,.11),A(-1.36,-1.65,.04),A(-1.33,-.095,0),A(-1.52,1.12,-.12),A(-1.44,i-.32,-.19),A(-1.34,i,-.17)];return{trunk:r,w:e,height:i,bottom:a,geometry:pe(r,e*1.44,e*.31,24,2.3)}}const Mc=.24,ls=A(Math.sin(Mc),0,Math.cos(Mc)),Xh=A(ls.z,0,-ls.x),qh=.271;class sy{tree=new Oe(wu(It).geometry,new Nc({side:2}));ray=new s0;constructor(){this.tree.position.copy(It),this.tree.rotation.y=-It.angle,this.tree.updateMatrixWorld(),this.ray.ray.direction.copy(ls).negate()}surface(t,e=0){const i=$((t-Vn.y-.42)/(It.y-Vn.y-.5)),n=A(-1.354+.113*i,t,.635-.284*i).addScaledVector(Xh,e);return this.ray.ray.origin.copy(n).addScaledVector(ls,.81),this.ray.intersectObject(this.tree,!1)[0]?.point??n}pose(t,e){t.position.copy(this.surface(e)).addScaledVector(ls,.01),t.rotation.set(Math.PI/2,Mc,0,"YXZ")}grip(t,e){const i=e<2,n=e%2?1:-1,a=A(n*(i?.071:.069),i?.006:.011,i?-.278:-.003),r=t.y/qh+e%2*.5+(i?0:.31),o=r-Math.floor(r),c=b(.61,1,o),l=Math.sin(Math.PI*c),d=(o-c-.305)*qh,h=t.y-a.z-d,u=n*((i?.128:.105)+l*.021),f=this.surface(h,u).addScaledVector(ls,a.y+l*(i?.064:.047)),p=f.clone().sub(t),v=A(p.dot(Xh),p.dot(ls),-p.y),g=Te(a,se(.32*l,-.12*n*l,-.22*n),v),m=Ti(n*(.023+.019*l),.39*(v.y-a.y)+.009*l,d*.49);return{toe:a,wrist:g,elbow:m,lift:l,point:f}}}function ay(s,t){const e=t==="rabbit",i=e?13240:t==="mouse"?3530:4180,n=ye(e?803:342),a=s.getAttribute("position"),r=s.getAttribute("normal"),o=s.getAttribute("uv"),c=new Me,l=[],d=A(),h=A(),u=A(),f=A(),p=A();for(let v=0;v<i;v++){const g=Math.floor(a.count*n());d.fromBufferAttribute(a,g),h.fromBufferAttribute(r,g).normalize();const{y:m,z:y}=d,x=e&&y>.106,_=e&&m>.328;if(e?!x&&m<.052||m>.241&&m<.332&&y<-.113:m<.058||m>.159&&y<-.019)continue;const S=_?b(.329,.361,m):0,T=(.0027+Math.pow(n(),1.41)*.0069)*(e?x?1.4:1-.47*S:.59);if(u.set((n()-.5)*.48,_?1:x?.12:-.94,_?.039:.49+n()*.39),u.addScaledVector(h,-u.dot(h)).normalize(),p.crossVectors(u,h),p.lengthSq()<.6)continue;p.multiplyScalar((e?51e-5:28e-5)*(.27+.75*n())),d.addScaledVector(h,-T*.082),f.copy(d).addScaledVector(h,T*(.3+.38*n())).addScaledVector(u,T*.81);const M=o.getX(g),w=o.getY(g),R=c.add(d.x-p.x,d.y-p.y,d.z-p.z,M,w);c.add(d.x+p.x,d.y+p.y,d.z+p.z,M,w),c.add(f.x,f.y,f.z,M,w),c.faces.push(R,R+1,R+2);for(let E=0;E<3;E++)c.normals.push(h.x,h.y,h.z);l.push(g)}return{geometry:di([s,c.finish()]),anchors:l,points:a.count,base:s.index.count}}class ry{end=A();velocity=A();start=A();aim=A();axis=A();pivot=A();last=A();direction=A();travel=A();rotation=new ze;ready=!1;moving=!1;reset(){this.ready=!1}advance(t,e,i,n,a,r,o){const c=e.length(),l=this.axis.copy(e).divideScalar(c),d=this.velocity;(!this.ready||n<0||n>.16||this.start.distanceToSquared(t)>1.69)&&(this.ready=!0,this.moving=!1,this.start.copy(t),this.aim.copy(l),d.set(0,0,0),this.end.copy(t).add(e),n=0);const h=Math.max(1,Math.ceil(n*240-1e-7)),u=n/h,f=Math.exp(-a*1.11*u),p=Math.cos(r),v=Math.sin(r),g=this.travel.subVectors(t,this.start),m=this.end.sub(this.start);n>0&&(g.divideScalar(n),this.moving?d.sub(g):d.set(0,0,0),this.moving=!0);const y=this.pivot,x=this.direction;for(let _=1;_<=h;_++){const S=_/h,T=this.start,M=T.y+(t.y-T.y)*S;y.lerpVectors(this.aim,l,S).normalize(),this.last.copy(m),u>0&&(x.copy(y).multiplyScalar(c).sub(m),d.multiplyScalar(f).addScaledVector(i,u).addScaledVector(x,a*a*u),m.addScaledVector(d,u)),x.copy(m),x.lengthSq()<1e-15?x.copy(y):x.normalize();const w=x.dot(y);w<p&&(x.addScaledVector(y,-w),x.lengthSq()<1e-13?x.copy(y):x.setLength(v).addScaledVector(y,p));const R=(o-M)/c,E=x.y<R;if(E){const F=Math.min(R,1),N=Math.sqrt(1-F*F);x.y=0,x.lengthSq()<1e-13&&x.set(1,0,0),x.setLength(N),x.y=F}if(m.copy(x).multiplyScalar(c),u>0&&(d.subVectors(m,this.last).divideScalar(u),E)){const F=Math.exp(-38*u);d.x*=F,d.z*=F,d.y=Math.max(0,d.y)}}return n>0&&d.add(g),this.end.add(t),this.start.copy(t),this.aim.copy(l),this.rotation.setFromUnitVectors(l,x)}}function Tu(s,t){s.uniforms.restPlane=t,s.vertexShader=`uniform float restPlane;
`+s.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
    float gap=transformed.y-restPlane;
    float contact=clamp(0.5-gap/.012,0.,1.);
    transformed.y=mix(transformed.y,restPlane,contact)+.006*contact*(1.-contact);`)}function Eu(s,t,e){const i=Ii(t==="rabbit"?s.maps.rabbit:s.maps.rat,void 0,0,t==="rabbit"?12696753:t==="vole"?10001821:12631733),n=t==="vole"?.78:t==="mouse"?.57:.165;return i.onBeforeCompile=a=>{e&&Tu(a,e),a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    float coatValue = dot(diffuseColor.rgb,vec3(.233,.699,.068));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(coatValue),${n});`)},i.customProgramCacheKey=()=>t+(e?"-held":""),i}const ga=1,Ys=2,zi=3,Ta=5,$s=7,Hs=9,_c=14,Jr=9,Ea=11,Aa=13,Ji=[[4,44,42],[7,28,57],[10,13,71],[17,7,81],[31,4,92],[43,4,97],[53,4,94],[64,4,87],[72,3,77],[78,3,59],[79,3,49],[75,2,35],[69,1,21],[60,1,3],[56,0,-11]].map(([s,t,e])=>A(s*.001,t*.001,e*.001)),Xn=[0];for(let s=1;s<Ji.length;s++)Xn.push(Xn[s-1]+Ji[s].distanceTo(Ji[s-1]));function oy(s,t,e){const i=A(),n=A();let a=1/0,r=0,o=0;for(let p=1;p<Ji.length;p++){i.subVectors(Ji[p],Ji[p-1]);const v=$(n.subVectors(s,Ji[p-1]).dot(i)/i.lengthSq()),g=n.addScaledVector(i,-v).lengthSq();g<a&&(a=g,o=p,r=v)}const c=it(Xn[o-1],Xn[o],r);i.subVectors(Ji[o],Ji[o-1]).normalize(),n.subVectors(s,Ji[o-1]).addScaledVector(i,-r*(Xn[o]-Xn[o-1]));const l=A(i.z,0,-i.x).normalize(),d=n.dot(l),h=A().crossVectors(i,l),u=n.dot(h),f=b(0,.019,c);return t.lerp(A(t.dot(l),-t.dot(i),t.dot(h)),f).normalize(),s.lerp(A(.004+d,.044-c*(e?.26:1),.042+u),f),c}function cy(s){const t=s.getAttribute("position"),e=s.getIndex(),i=Int32Array.from({length:t.count},(l,d)=>d),n=l=>{for(;i[l]!==l;)i[l]=i[i[l]],l=i[l];return l},a=(l,d)=>{i[n(l)]=n(d)},r=l=>t.getY(l)<.068,o=new Map;for(let l=0;l<t.count;l++){if(!r(l))continue;const d=t.getX(l)+","+t.getY(l)+","+t.getZ(l),h=o.get(d);h!==void 0?a(l,h):o.set(d,l)}for(let l=0;l<e.count;l+=3){const d=e.getX(l),h=e.getX(l+1),u=e.getX(l+2);r(d)&&r(h)&&r(u)&&(a(d,h),a(h,u))}const c=new Set;for(let l=0;l<t.count;l++)r(l)&&t.getZ(l)<-.121&&c.add(n(l));return Uint8Array.from(i,(l,d)=>Number(c.has(n(d))))}function ly(s,t){const e=t==="rabbit",i=e?.628:t==="vole"?.615:.487,n=e?s.meshes.rabbit.clone():s.meshes.rat.clone().translate(-.019,0,-.022);n.rotateY(Math.PI);const a=e?cy(n):null,{geometry:r,anchors:o,points:c,base:l}=ay(n,t),d=e?A(0,.19,-.054):A(0,.121,.002),h=se(e?.64:.11),u=A(i*(e?.91:t==="vole"?1.12:1),i,i*(e?.862:1)),f=new ne().getNormalMatrix(ti(u.x,u.y,u.z).multiply(h)),p=P=>P.sub(d).applyMatrix4(h).multiply(u),v=(P,k,z)=>p(A(P,k,z)),g=e?v(0,.247,-.095):v(0,.164,-.013),m=e?v(0,.124,.025):v(0,.077,.008),y=p(Ji[0].clone()),x=Xn.at(-1)/5*i*(t==="vole"?.26:1),_=e?.095:.083*i,S=[],T=(P,k,z,W,X,nt,H)=>{S[P]={parent:k,root:z,end:W,spring:X,limit:nt,radius:H,swing:new ry}},M=Wa[t]/2;T(0,-1,A(),A(0,-M*.89,-M*.62),e?22:27,.62,M*.14),T(ga,0,m,e?v(0,.05,.085):v(0,.035,.021),e?25:26,e?.57:.76,M*(e?.95:1.016)),T(Ys,0,g,e?v(0,.286,-.171):v(0,.208,-.054),e?23:28,e?.87:1.13,M*.48);for(let P=0;P<2;P++){const k=P?1:-1;T(zi+P,Ys,e?v(k*.026,.33,-.092):v(k*.016,.186,-.006),e?v(k*.066,.445,-.078):v(k*.021,.216,.004),e?21+P*2:45,e?.64:1.14,.0028),T(Ta+P,0,e?v(k*.026,.124,-.094):v(k*.024,.137,-.019),e?v(k*.029,.014,-.136):v(k*.024,.134,-.049),e?18+P:24,e?.67:1.26,e?.007:.0026),T($s+P,ga,e?v(k*.057,.108,-.013):v(k*.028,.035,.003),e?v(k*.055,.022,.042):v(k*.032,.008,-.028),e?21+P:23+P,e?.54:1.24,e?.016:.0052),e&&(T(Jr+P,$s+P,v(k*.055,.022,.042),v(k*.056,.008,-.091),20+P*2,.53,.0056),T(Ea+P,Ta+P,v(k*.026,.04,-.101),v(k*.026,.012,-.14),27+P,.485,.0044),T(Aa+P,zi+P,v(k*.053,.392,-.081),v(k*.066,.445,-.078),28+P*2,.416,.0017))}if(!e)for(let P=0;P<5;P++){const k=y.clone().add(A(0,-x*P,0));T(Hs+P,P?Hs+P-1:ga,k,k.clone().add(A(0,-x,0)),t==="vole"?43:27-P*1.3,.94,.0018)}const w=r.getAttribute("position"),R=r.getAttribute("normal"),E=[];for(let P=0;P<w.count;P++){const k=A().fromBufferAttribute(w,P),z=A().fromBufferAttribute(R,P);if(P>=c){p(k),z.applyNormalMatrix(f),R.setXYZ(P,z.x,z.y,z.z),w.setXYZ(P,k.x,k.y,k.z),E.push(E[o[Math.floor((P-c)/3)]]);continue}const{x:W,y:X,z:nt}=k,H=W>0?1:0,K=[],lt=!e&&X<.056&&(nt>.044+.47*(X-.044)||W>.05)?oy(k,z,t==="vole"):0,ot=b(0,.018,lt);if(ot){const at=$(lt/Xn.at(-1)*5-.49,0,4),dt=Math.floor(at);K[ga]=1-ot,K[Hs+dt]=(1-at+dt)*ot,dt<4&&(K[Hs+dt+1]=(at-dt)*ot)}else{const at=a?it(a[P],b(.06,.039,Math.abs(W)-.09*X)*b(-.051,-.081,nt),b(.045,.068,X)):0,dt=e?b(.16,.086,X)*at:b(.149,.135,X)*b(.115,.127,X)*b(-.023,-.037,nt),ft=(1-dt)*(e?b(.116,.034,X)*b(.11,.051,nt)*b(.004,.038,Math.abs(W)):b(.045,.013,X)),rt=(1-dt-ft)*(e?Math.max(b(.112,.076,X),b(.182,.081,X+.5*(-nt-.03))):b(.107,.047,X)),yt=e?b(.222,.276,X):b(.149,.181,X),Pt=yt*(e?b(.312,.365,X):b(.19,.218,X)*b(-.016,0,nt)),At=e?dt*b(.041,.018,X)*b(-.088,-.122,nt):0,Ft=e?ft*b(.076,.016,X)*b(.053,-.019,nt):0;K[Ta+H]=dt-At,K[$s+H]=ft-Ft,e&&(K[Ea+H]=At,K[Jr+H]=Ft),K[Ys]=yt-Pt;const Bt=e?Pt*b(.373,.423,X):0;if(e&&Pt>0&&X<.373){const Ot=it(b(-.012,.012,W),H,b(.353,.373,X));K[zi]=Pt*(1-Ot),K[zi+1]=Pt*Ot}else K[zi+H]=Pt-Bt;e&&(K[Aa+H]=Bt),K[ga]=rt,K[0]=Math.max(0,1-dt-ft-rt-yt)}p(k),z.applyNormalMatrix(f),R.setXYZ(P,z.x,z.y,z.z),w.setXYZ(P,k.x,k.y,k.z),E.push(K)}const F=new Gc(-1),N=Eu(s,t,F),G=new ms(r,N,_c+1,(P,k,z,W)=>E[W]),I=new Oc({depthPacking:3201});I.onBeforeCompile=P=>Tu(P,F),I.customProgramCacheKey=()=>"held-depth",G.mesh.customDepthMaterial=I;const U=r.getAttribute("skinIndex"),D=r.getAttribute("skinWeight");if(!e)for(let P=0;P<D.count;P++){if(D.getW(P)>1e-6)throw Error("No free mouth influence");U.setW(P,_c)}!e&&D instanceof We&&D.setUsage(35048),!e&&w instanceof We&&w.setUsage(35048);const B=e?-.143:y.y-5*x;return{rig:G,base:l,plane:F,weights:D,original:D.array.slice(),points:w,bind:w.array.slice(),links:S,up:_,end:B,tailRoot:y}}class Ir{constructor(t,e){this.kind=e,this.model=ly(t,e),this.mesh=this.model.rig.mesh,this.pose=this.model.links.map(()=>new Vt),this.mesh.visible=!1}kind;model;mesh;pressure=0;pose;force=A();orientation=new ze;axis=A();root=A();end=A();rest=A();lastRoot=A();correction=new ze;previous=0;detail(t,e){if(!this.mesh.visible)return;const n=t.position.distanceTo(this.mesh.position)*Math.tan(t.fov*Math.PI/360)<(this.kind==="rabbit"?1.68:.86)*(e?.43:1);this.mesh.geometry.setDrawRange(0,n?1/0:this.model.base)}reset(){for(const t of this.model.links)t.swing.reset();this.pressure=0}swallow(t,e,i){if(this.kind==="rabbit")return;const{bind:n,points:a,weights:r,original:o,rig:c,tailRoot:l}=this.model;if(t>0&&c.set(_c,new Vt().makeScale(.012,.012,.012).setPosition(i)),t===this.previous)return;this.previous=t;const d=b(.01,.24,t);for(let h=0;h<a.count;h++){const u=n[3*h],f=n[3*h+1],p=n[3*h+2],v=t===0?0:t===1?1:b(e-.021,e+.006,f),g=d*b(e-.065,e+.004,f),m=b(l.y*.73,l.y-.008,f);a.setXYZ(h,it(u,l.x*m,.61*g),f,it(p,l.z*m,.49*g));const y=1-v;r.setXYZW(h,y*o[h*4],y*o[h*4+1],y*o[h*4+2],v)}r.needsUpdate=a.needsUpdate=!0}update(t,e){const{point:i,heading:n,bill:a,airborne:r,velocity:o,floor:c,eaten:l,inside:d,tug:h}=t,{links:u,rig:f,up:p,end:v,tailRoot:g}=this.model,m=this.kind==="rabbit",y=t.removed??0;if((!this.mesh.visible||this.lastRoot.distanceToSquared(i)>1.69||e<0||e>.16)&&(this.reset(),this.pressure=r,e=0),this.mesh.visible=m||l<1,!this.mesh.visible)return;this.lastRoot.copy(i),this.mesh.position.copy(i),this.model.plane.value=c-i.y-.0023,this.pressure=it(this.pressure,r,1-Math.exp(-e*14));const x=this.pressure,_=Wa[this.kind]/2,S=.5*1.208*.86*Math.PI*_*_/Ve[this.kind].mass;this.force.copy(o).multiplyScalar(-Math.min(1.52,S*o.length())*x),this.force.y-=9.81;const T=it(-1.573+(m?-.119:.155)*x,.139+.412*b(.08,.53,l),a),M=-n+it(1.04-(m?1.03:.91)*x,.13,a),w=it(m?-1.43:-1.24,m?-.047:-.24,Math.max(x,a));this.orientation.setFromEuler(new Ci(T,M,0,"YXZ")).multiply(new ze().setFromAxisAngle(this.axis.set(0,1,0),w));const R=g.y*.76,E=m?.037:l<.605?it(p+.006,R,l/.605):it(R,v-.023,(l-.605)/.395),F=m?0:b(R*.79,g.y-.012,E),N=this.rest.set(g.x*F*a,it(_*(m?-.19:.19)*x,E,a),it(_*(m?.574:.63)*x,g.z*F,a)),G=m?0:b(0,.8,l),I=(1-x)*(1-a),U=1-y*(m?.36:.46),D=i.y+(c-i.y)/U;for(let P=0;P<u.length;P++){const k=u[P],{parent:z,root:W,end:X,spring:nt,limit:H,swing:K}=k,lt=P?W:N,ot=this.pose[P];P?(this.root.copy(W).applyMatrix4(this.pose[z]),this.correction.setFromRotationMatrix(this.pose[z])):(this.root.set(0,0,0),this.correction.copy(this.orientation));let at=0;m&&P===Ys&&(this.root.y-=.023*x),P===Ys&&(at=it(-.07-(m?.09:.39)*x,.63,a)+.22*h),(P===zi||P===zi+1)&&(at=m?1.91+.12*(P-zi)+.434*x:0),P>=Ta&&P<$s&&(at=m?-.16+.49*x+.12*(P-Ta):-.43),P>=$s&&P<Hs&&(at=m?.022+.102*x+.053*(P-$s):-.48),m&&P>=Jr&&P<Ea&&(at=-.134-.689*x+.104*(P-Jr)),m&&P>=Ea&&P<Aa&&(at=-.196-.319*x+.12*(P-Ea)),m&&P>=Aa&&(at=.124*x+.06*(P-Aa)),at&&this.correction.multiply(new ze().setFromAxisAngle(this.axis.set(1,0,0),at)),m&&(P===zi||P===zi+1)&&this.correction.multiply(new ze().setFromAxisAngle(this.axis.set(0,0,1),(P===zi?1:-1)*.416*x)),this.axis.subVectors(X,W).applyQuaternion(this.correction),this.end.copy(this.root).add(i);const dt=m||P<Hs?G:b(W.y+.034,W.y-.003,E),ft=Math.max(P===Ys?a:P===0?Math.max(G,a*.83):dt,I*(P===0?.87:P<zi?.56:.22)),rt=K.advance(this.end,this.axis,this.force,e,nt+ft*52,H*(1-.87*ft),D+k.radius);this.correction.premultiply(rt),ot.makeRotationFromQuaternion(this.correction),this.end.copy(lt).applyMatrix4(ot),ot.setPosition(this.root.sub(this.end))}const B=y?ti(1+.042*y,U,1):null;for(let P=0;P<u.length;P++)f.set(P,B?this.pose[P].premultiply(B):this.pose[P]);this.swallow(l,E,this.end.copy(d).sub(i))}}function hy(s,t){const e=new Le,i=ye(54951);e.position.copy(t);const n=new Me,a=new Me;for(let r=0;r<2140;r++){const o=i()*Gt,c=r%13===0,l=Math.sqrt(i())*.372,d=(.36+i()*.7)*(i()<.5?1:-1),h=-.088+i()*.017+.091*Math.pow(l/.375,2.74),u=.051+i()*.168,f=(c?.0059:.00181)*(.36+.75*i()),p=(i()-.47)*.058,v=o+i()*.94-.47,g=c?[.63,.392,.19]:[1.28,1.006,.624],m=(.23+i()*.84)*(.69+Math.min(.34,l));for(let y=0;y<=6;y++){const x=y/6,_=x-.5,S=o+_*d,T=l*Math.sin(S)+Math.cos(v)*u*_,M=l*Math.cos(S)-Math.sin(v)*u*_,w=f*(1-.92*x*x)*(.89+.28*Math.sin(y*.69+o*8)),R=h+p*_+Math.sin(x*Math.PI*1.5)*.007;for(const E of[-1,1]){const F=n.add(T+w*E*Math.sin(S),R+w*(.32+.47*Math.sin(x*5+o))*E,M+w*E*Math.cos(S),.64*x+o*.053,.42+l+E*(c?.0082:.0029));n.col.push(...g.map(N=>N*m*(.83+.17*E))),E>0&&y&&n.quad(F-3,F-2,F,F-1)}}}e.add(Qt(n.finish(),new Pe({map:s.maps.cedar,roughness:.97,vertexColors:!0,side:2})));for(let r=0;r<39;r++){const o=i()*Gt,c=.125+.22*i(),l=-.064+.095*(c/.36)**2.75,d=o+i()-.5,h=.041+i()*.086,u=r%4,f=.44+i()*.86;for(let p=0;p<=9;p++){const v=p/9,g=h*.119*(.15+.85*Math.sin(v*Math.PI)**.51);for(const m of[-1,1]){const y=c*Math.sin(o)+Math.cos(d)*h*(v-.5),x=c*Math.cos(o)-Math.sin(d)*h*(v-.5),_=a.add(y+m*g*Math.sin(d),l+.011*Math.sin(v*Math.PI)+.01*g*m,x+m*g*Math.cos(d),(u+.5+.48*m)/4,it(.52,.747,v));a.col.push(f,f*.96,f*.89),m>0&&p&&a.quad(_-3,_-2,_,_-1)}}}return e.add(Qt(a.finish(),new Pe({map:s.maps.feathers,alphaTest:.44,vertexColors:!0,side:2,roughness:.93}))),e}class dy{pieces=[];still=A();point=A();constructor(t,e){for(let i=0;i<3;i++){const n=new Ir(e,"vole");this.pieces.push(n),t.add(n.mesh)}}detail(t,e){for(const i of this.pieces)i.detail(t,e)}update(t,e,i,n,a){const r=t.mealProgress,o=t.serving>0&&!t.servingPrey&&e,c=Math.min(t.cache,this.pieces.length-1);for(const[l,d]of this.pieces.entries()){const h=l===c&&o;if(!i||!h&&l>=n){d.mesh.visible=!1;continue}const u=t.nest.food(l),f=this.point.copy(ee(u)),p=h?b(.385,.537,r):0;h&&f.lerp(h.beak,p);const v=.46-.24*l+(l===1?Math.PI:0);d.update({point:f,heading:v,bill:p,inside:h?h.inside:f,airborne:0,velocity:this.still,eaten:h?b(.523,.782,r):0,tug:0,removed:.17*(1-p),floor:u.y-.017},a)}}}function ba(s,t,e,i,n){const a=e.clone().sub(t).normalize(),r=A(a.z,0,-a.x).normalize().applyAxisAngle(a,n).multiplyScalar(i),o=s.add(t.x-r.x,t.y-r.y,t.z-r.z,0,1);s.add(t.x+r.x,t.y+r.y,t.z+r.z,1,1),s.add(e.x+r.x,e.y+r.y,e.z+r.z,1,0),s.add(e.x-r.x,e.y-r.y,e.z-r.z,0,0),s.quad(o,o+1,o+2,o+3)}function uy(){const s=ye(635),t=new Me,e=(i,n,a,r,o,c=!1)=>{for(let l=0;l<=r;l++){const d=l/r,h=i(d),u=a*(c?1-.9*d:.07+Math.sqrt(Math.sin(Math.PI*d))*(1.2-.5*d)),f=o*(.48+.62*d);for(const p of[-1,0,1]){const v=h.clone().addScaledVector(n,p*u);p||(v.y+=u*.25);const g=t.add(v.x,v.y,v.z,p*.5+.5,d),m=f*(p?1:1.32);t.col.push(m*(.112+.084*d),m*.26,m*.047),l&&p>-1&&t.quad(g-4,g-3,g,g-1)}}};for(const[i,n]of[[A(-.986,.14,.46),8],[A(-.857,.133,.477),5],[A(-.92,.039,-.412),5],[A(-.95,.914,.274),9],[A(-1.14,.707,-.459),6]])for(let a=0;a<n;a++){const r=a*2.39+s()*.86,o=A(Math.sin(r),0,Math.cos(r)),c=A(o.z,0,-o.x),l=.076+s()*.126,d=.5+s()*.96,h=.64+s()*.8,u=p=>i.clone().addScaledVector(o,l*p*(.56+.32*p)).add(A(0,l*(p*d-p*p*h*.87),0)),f=.7+s()*.6;e(u,c,.0018,13,f,!0);for(let p=0;p<19;p++){const v=.18+p*.042,g=u(v),m=p%2?-1:1,y=l*(.12+.056*Math.sin(v*5))*(1.14-v*.624),x=u(v+.098).addScaledVector(c,m*y);x.y+=y*(s()*.63-.21),e(_=>g.clone().lerp(x,_).add(A(0,.13*y*Math.sin(Math.PI*_),0)),o,.29*y,4,f)}}return Qt(t.finish(),new Mn({side:2,vertexColors:!0}))}function fy(s,t){const e=ye(s),i=[],n=new Me,a=(e()-.5)*.047,r=.66+e()*.78;i.push(pe([A(0,-.02,0),A(0,.09,0),A(a*.22,.42),A(a,.98,0)],.014,.0018,9));for(let o=0;o<128;o++){const c=o*2.4+e()*.57,l=.085+.905*o/128;if(t&&l>.49&&l<.65)continue;const d=Math.cos(c),h=Math.sin(c),u=!t&&l>.054+e()*.33,f=Math.pow(1-l,.65)*r*(u?.125+.116*e():.027+.125*e()),p=A(l*a,l,0),v=p.clone().add(A(d*f,f*(l*.62-.54+e()*.25),h*f)),g=p.clone().lerp(v,.59);if(g.y-=f*.12,i.push(pe([p,g,v],.0014+f*.011,35e-5,4,1,.12)),!u)continue;const m=v.clone().add(A(d*.021,.009,h*.021)),y=4+Math.floor(e()*5);for(let x=0;x<y;x++){const _=x%2===0?1:-1,S=.14+x/y*.8,T=p.clone().lerp(m,S);T.y-=Math.sin(S*Math.PI)*f*.12;const M=(.04+e()*.044)*(.078+Math.pow(1-l,.53))*(1-S*.36),w=c+_*(.47+.32*e()),R=e()*.8-.54+l*.22,E=T.clone().add(A(Math.cos(w)*M,M*R,Math.sin(w)*M));ba(n,T,E,M*.5,_*(.3+e()*.92)),x<3&&ba(n,T,E,M*.44,-_*(.5+e()*.51))}ba(n,g,m,.032*(1.1-l),.3),ba(n,g,m,.04*(1.1-l),-1.03)}return{trunk:di(i),leaves:t?null:n.finish()}}function py(s,t,e){const i=ye(e),n=t==="aspen",a=s.tips[t],r=new Me,o=A(),c=A(),l=A();for(let u=0;u<a.length;u+=4){const f=a[u],p=a[u+1],v=a[u+2],g=a[u+3],m=Math.atan2(v-(n?.196*p:0),f),y=i()<g*.53?3:n&&i()<.38?1:2;for(let x=0;x<y;x++){const _=m+i()*2.4-1.2,S=(n?.058:.064)*(.6+.68*i())*(.91+.34*g),T=n?i()*1.78-.91:.05+i()*.76-.32*(1-p);o.set(Math.cos(_),T,Math.sin(_)).normalize(),c.set(f,p,v).addScaledVector(o,-.46*S),l.copy(c).addScaledVector(o,S),ba(r,c,l,S*(n?.29:.496),x*1.46+i()-.57)}}const d=s.meshes[t].clone();if(n)return{trunk:di([d,s.meshes.bole.clone()]),leaves:r.finish()};const h=pe([A(0,-.02),A(0,.04),A(.001,.118,.001),A(0,.26)],.011,.0039,8);return{trunk:di([d,h]),leaves:r.finish()}}function my(s){return s.live?s.height<11.6&&(s.seed%13===3||Hi(s.x,s.z)<15&&s.seed%4!==1)?7:s.height<15.1&&s.seed%9<4?6:s.seed%5:5}function gy(s,t,e,i,n=!1){const a=new Oa,r=new Js(16776172,1.8);r.position.set(-3,5,2),a.add(new no(14018558,9273182,2.4),r,Qt(t.trunk,e)),t.leaves&&a.add(Qt(t.leaves,i));const o=n?.53:.32,c=new na(-o,o,.53,-.53,.05,6);c.position.set(0,.5,2);const l=new Ai(n?640:384,640,{generateMipmaps:!0,minFilter:1008,samples:4}),d=s.getRenderTarget();return s.setRenderTarget(l),s.setClearColor(0,0),s.render(a,c),s.setRenderTarget(d),l}function Zo(s,t,e){const i=s.onBeforeCompile.bind(s);s.customProgramCacheKey=()=>"canopy-"+e,s.onBeforeCompile=(n,a)=>{i(n,a);const r=n;r.uniforms.wind=t.wind,r.uniforms.seconds=t.seconds,r.uniforms.traveler={value:t.disturbance.value[0]};const o=`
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
  `,c=`varying float hue,transition;varying vec3 branchPosition;uniform vec4 traveler;
`,l="#include <morphtarget_vertex>";r.vertexShader=c+`uniform vec2 wind;uniform float seconds;
`+r.vertexShader.replace(l,o+l),r.fragmentShader=c+r.fragmentShader.replace("#include <alphatest_fragment>",`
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
  `)}}class vy{stands=[];x=1e3;z=0;constructor(t,e,i,n){const a=Ii(i.maps.bark,i.maps["bark-n"],.42,12367791),r=new Mn({map:i.maps.bark,color:11644328}),o=new Mn({map:i.maps.fir,alphaTest:.24,color:8426617,side:2}),c=new Mn({map:i.maps.spruce,side:2,color:12371897,alphaTest:.22}),l=new Mn({map:i.maps.aspen,side:2,color:12170898,alphaTest:.45});Zo(r,n,"stem");for(const p of[o,c,l])Zo(p,n,"tips");const d=ye(617),h=ta.slice();for(let p=0;p<7200;p++){const v=d()*Gt,g=192+d()*318,m=Math.sin(v)*g,y=Math.cos(v)*g;Math.max(Math.abs(m),Math.abs(y))<228||h.push({x:m,z:y,y:Fi(m,y)-.58,height:5+d()*18,seed:p*23,radius:.13,live:!0})}const u=Array.from({length:8},()=>[]);for(const p of h)u[my(p)].push(p);for(let p=0;p<8;p++){const v=u[p],g=p===7?l:p===6?c:o,m=p<6?fy(651+p*211,p===5):py(i,p===7?"aspen":"spruce",p*213),y=gy(e,m,a,g,p===7),x=new Mn({map:y.texture,side:2,alphaTest:.38,color:12960696});x.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <beginnormal_vertex>",`
       vec3 offset=cameraPosition-instanceMatrix[3].xyz;
       vec3 objectNormal=normalize(vec3(offset.x,length(offset.xz)*.61,offset.z));
      `).replace("#include <begin_vertex>",`
        vec3 transformed=vec3(position.x*objectNormal.z,position.y,-position.x*objectNormal.x);
      `)},Zo(x,n,"far");const _=new Ws(new Cn(p===7?1.15:.72,1.06).translate(0,.5,0),x,v.length),S=new Ws(m.trunk,r,175),T=m.leaves?new Ws(m.leaves,g,175):null;for(const M of[S,_,T])M&&(M.frustumCulled=!1,M!==_&&(M.receiveShadow=M.castShadow=!0),t.add(M),M.layers.enable(1));this.stands.push({near:S,needles:T,far:_,trees:v,map:y})}const f=[];for(let p=0;p<97;p++){const v=d()*Gt,g=12+d()*161,m=Math.sin(v)*g,y=Math.cos(v)*g;Fi(m,y)<.17||f.push(Fa({x:m,y:Be(m,y)-.055,z:y},d()*Gt,.45+d()*.88))}t.add(qr(i.meshes.stump,Ii(i.maps.stump),f)),this.update(It),this.perches(t,i,a)}update(t){if(Math.abs(t.x-this.x)+Math.abs(t.z-this.z)<3.5)return;this.x=t.x,this.z=t.z;const e=new Vt,i=A();for(const n of this.stands){let a=0,r=0;for(const o of n.trees){const c=(t.x-o.x)**2+(t.z-o.z)**2,l=c<47**2&&a<n.near.instanceMatrix.count,d=o.height*(.63+o.seed%82*.0099);i.set(d,o.height,d),l&&(e.makeRotationY(o.seed).scale(i).setPosition(o.x,o.y,o.z),n.near.setMatrixAt(a,e),n.needles?.setMatrixAt(a,e),a++),(!l||c>25**2)&&(e.identity().scale(i).setPosition(o.x,o.y,o.z),n.far.setMatrixAt(r++,e))}for(const o of[n.near,n.needles,n.far])o&&(o.count=o===n.far?r:a,o.instanceMatrix.needsUpdate=!0)}}perches(t,e,i){const n=Ii(e.maps.branch,e.maps["branch-n"],.94),a=ye(36),r=[],o=Ii(e.maps.cedar),c=[];for(const l of ce){const d=new Le;d.position.set(l.x,l.y,l.z),d.rotation.y=-l.angle;const h=Be(l.x,l.z)-l.y-.25;if(l.kind==="post"){const f=Qt(new ps(.243,-h,.243),o);f.position.y=h/2,d.add(f);const p=a()-.5;for(const v of[-2,-1,1,2]){const g=v*3.25,m=l.x+g*Math.cos(l.angle),y=l.z+g*Math.sin(l.angle),x=1.1+a()*.47;c.push(Fa({x:m,y:Be(m,y)+x*.44,z:y},p*.29,.115,x,.12))}}else{const u=Qt(e.meshes.branch,n);u.scale.set(1.08,.74,1.26),u.position.set(-.28,-.117,.022),d.add(u);const f=l.kind==="nest",{w:p,height:v,bottom:g,trunk:m,geometry:y}=wu(l);d.add(Qt(y,i));for(let x=0;x<9;x++){const _=x*2.4,S=A(-1.43+Math.sin(_)*1.28,g,Math.cos(_)*1.3);d.add(Qt(pe([m[1],S],p*.51,p*.12,7),i))}for(let x=0;x<14;x++){const _=x*2.41+1.41,S=a()*v*.91,T=(.8+a()*.86)*(f?1.44:1),M=Math.sin(_)*T,w=Math.cos(_)*T;if(M>0&&S<2)continue;const R=A(-1.45,S,-.1),E=R.clone().add(A(M,T*(.14+a()*.77),w)),F=R.clone().lerp(E,.6);F.y-=.17,d.add(Qt(pe([R,F,E],.056+a()*.037,.013,7),i));for(let N=0;N<6;N++){const G=F.clone().lerp(E,N/6),I=G.clone().add(A(a()-.52,a()*.6,a()-.49));d.add(Qt(pe([G,I],.013,.0019,4),i))}}if(f){const x=[],_=ee($n).sub(ee(l));for(const D of[-1,1]){const B=[A(-1.39,-.33,D*.05),A(-.995,-.16,D*.24),A(-.755,-.044,D*.29),A(-.49,-.065,D*.26)];x.push(pe(B,.072,.023,8))}x.push(pe([A(-.781,-.115,-.126),A(-.529,-.092,-.137),A(-.368,-.071,-.101),A(-.24,-.059,-.068),A(-.068,-.054,-.023),A(.166,-.089,.033)],.104,.043,11));const S=ee(su).sub(ee(l));S.y-=.035,x.push(pe([A(-1.45,.204,.043),A(-1.565,.414,.344),S.clone().add(A(-.114,.006,.018)),S,S.clone().add(A(.132,-.008,-.052)),S.clone().add(A(.227,.041,-.104))],.064,.014,9));for(const D of au){const B=Math.sign(D.z),P=ee(D).sub(ee(l));P.y-=.032;const k=A(.124,0,.055*B),z=P.clone().sub(k),W=P.clone().add(k);x.push(pe([A(-.87,-.124,0),A(-.55,-.059,B*.318),z,P,W,W.clone().add(A(.137,.041,.077*B))],.059,.016,9),pe([z,z.clone().add(A(-.026,.053,B*.118)),z.clone().add(A(-.052,.101,B*.167))],.009,.0019,5))}for(const[D,B]of qc.entries())for(const[P,k]of B.entries()){const z=ee(k).sub(ee(l));z.y-=.036;const W=A(-1.42,z.y-(P?.69:.41),-.1),X=D?A(P?.138:.101,.001,P?-.049:-.023):A(.083,.001,-.133),nt=z.clone().sub(X),H=z.clone().add(X),K=H.clone().addScaledVector(X,.55);K.y+=P?.025:-.019;const lt=W.clone().lerp(nt,.66);if(lt.y-=P?.102:.035,x.push(pe([W,lt,nt,z,H,K],P?.078:.069,.014,10)),!P){const ot=z.clone().add(A(-.042,.038,.024)),at=ot.clone().add(A(.101,-.002,-.025));x.push(pe([ot,at,at.clone().add(A(.037,.012,-.016))],.0048,.0024,5)),x.push(pe([at,at.clone().add(A(.019,.023,.019))],.0034,.0017,5))}if(P){const ot=lt.clone().add(A(-.17,.38,-.31));x.push(pe([lt,ot,ot.clone().add(A(.058,.21,-.16))],.021,.006,6))}}for(let D=0;D<435;D++){const B=a()*Gt,P=A(Math.sin(B),0,Math.cos(B)),k=A(Math.cos(B),0,-Math.sin(B)),z=.113+a()*.223,W=.119+a()*.179,X=_.clone().addScaledVector(P,z);X.y-=.149+a()*.106-(z-.15)*.36;const nt=a()*.06-.026,H=X.clone().addScaledVector(k,-W).addScaledVector(P,a()*.09-.034),K=X.clone().addScaledVector(k,W).addScaledVector(P,a()*.037);H.y+=nt+.084*(z-.15),K.y-=nt-.019;const lt=.0026+a()**2*.01;x.push(pe([H,X,K],lt,lt*.44,5))}for(let D=0;D<325;D++){const B=D*2.39,P=.146+a()*.269,k=a()*.36+.16,z=_.y+(P-.226)*.53-.067-a()*.082,W=K=>A(_.x+Math.sin(B+K)*P,z+a()*.027,_.z+Math.cos(B+K)*P*.91),X=W(-k),nt=W(0),H=W(k);nt.y-=.018,x.push(pe([X,nt,H],.0029+a()**2*.01,.0012,6))}const T=new Le;T.position.y=-En.drop;const M=Qt(di(x),i);T.add(u.clone(),M.clone()),T.add(Qt(pe([A(-1.5,-.26,.34),A(-1.09,-.06,.47),A(-.916,.065,.49),A(-.734,.127,.455),A(-.59,.113,.394)],.159,.049,11),i)),T.add(Qt(pe([A(-1.37,.21,-.13),A(-1.15,.69,-.47),A(-1.04,.77,-.61),A(-.57,.89,-.83)],.172,.043,11),i));const w=[A(-1.43,.72,-.16),A(-1.143,.817,.038),A(-.952,.912,.267),A(-.79,.968,.352),A(-.676,.96,.413)],R=[pe(w,.177,.087,14,1,.109)],E=ye(388);for(let D=0;D<18;D++){const B=D*2.399,P=A(-.717,.95+Math.sin(B)*.062,.398+Math.cos(B)*.058),k=P.clone().add(A(.043,.005,.024)),z=k.clone().add(A(.098*E(),E()*.029-.018,.025+E()*.051));R.push(pe([P,k,z],.029,.0021+E()*.009,6))}T.add(Qt(di(R),i),uy()),d.add(new Le().add(M));const F=new Pn(1,38,17),N=F.getAttribute("position");for(let D=0;D<N.count;D++){const B=N.getX(D),P=N.getZ(D),k=a()*.108+.935;N.setXYZ(D,B*k,N.getY(D)*k+.29*(B*B+P*P),P*k)}F.computeVertexNormals();const G=Qt(F,Ii(e.maps.soil,void 0,.5,7828850));G.scale.set(.292,.044,.249),G.position.copy(ee($n).sub(ee(l))),G.position.y-=.117;const I=hy(e,_),U=I.clone();U.rotation.y=.475,T.add(G.clone(),U),d.add(G,I,T)}}d.updateMatrixWorld();for(const u of[...d.children])u instanceof Oe&&u.material===i&&(r.push(u.geometry.applyMatrix4(u.matrixWorld)),d.remove(u));t.add(d)}for(const l of ou){const d=(p,v,g=0)=>A(l.x+p*Math.cos(l.angle)-g*Math.sin(l.angle),l.y+v,l.z+p*Math.sin(l.angle)+g*Math.cos(l.angle)),h=d(-.83,-.18,.035),u=d(.71,.067,.02);r.push(pe([d(-1.51,-.31),h,d(-.23,-.098),d(.19,-.079),u,d(.95,.126,-.075)],.155,.024,14));const f=d(-.31,.169,.27);r.push(pe([h,f,d(-.092,.275,.48)],.06,.009,8));for(let p=0;p<5;p++){const v=u.clone().lerp(h,a()*.2);r.push(pe([v,d(.74+a()*.39,.17+a()*.42,a()-.5)],.012,.002,5))}}t.add(Qt(di(r),i),qr(new ps,o,c,!0))}}function Au(){const s=new Me,t=40;for(let e=0;e<=11;e++)for(let i=0;i<=t;i++){const n=i*2*Math.PI/t,a=Math.max(.001,e/11),r=a*Math.cos(n),o=a*Math.sin(n),c=.0057*(1-a*a)+29e-5,l=s.add(.0136*r,.01295*o,c,r,o);e&&i&&s.quad(l-t-2,l-1,l,l-t-1)}return s.finish()}const Ru=`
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
`,Cu=`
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
`;function yy(s,t){const e=new ui({uniforms:{...s,blink:t,resting:{value:0},radius:{value:.696},hatch:{value:1}},vertexShader:Ru,fragmentShader:Cu}),i=new Oe(Au(),e);return i.scale.set(209,198,227),i.position.z=.416,i}class Pu{group=new Le;blink={value:0};resting={value:0};radius={value:.48};constructor(t,e){const i=Au(),n=new ui({uniforms:{...t,blink:this.blink,resting:this.resting,radius:this.radius,hatch:{value:0}},vertexShader:Ru,fragmentShader:Cu});for(const a of[-1,1]){const r=new Oe(i,n);a<0?r.position.set(.00364,.4435,.11355):r.position.set(.0673,.44225,.11208),r.rotation.y=a*.272,r.applyMatrix4(e),this.group.add(r)}}update(t,e,i=0){this.radius.value=$(.435+.313*t,.43,.78),this.blink.value=$(e),this.resting.value=$(i)}}function Yh(s,t,e=!1){const i=e?2:6,n=$(s)*(i+1),a=2*Math.floor((n-Number(t))/2)+Number(t),r=b(.04,.96,n-a),o=$((a-1)/i),c=$((a+1)/i);return{position:o+(c-o)*r,lift:c>o?Math.sin(r*Math.PI):0}}function $h(s,t){const e=$t(s);return Math.abs(e)>Math.PI-.32&&e*t<0&&Math.abs(t)>.3?e-Math.sign(e)*Math.PI*2:e}class Ba{velocity=0;reset(){this.velocity=0}update(t,e,i,n,a){const r=Math.ceil(a*120);for(let o=0;o<r;o++){const c=a/r,l=Math.exp(-i*c),d=t-e,h=this.velocity+i*d,u=e+(d+h*c)*l;this.velocity=$((this.velocity-h*i*c)*l,-n,n),t+=$(u-t,-n*c,n*c)}return t}}class Lu{bearing=0;gaze=0;shift=0;dip=0;left={bearing:0,lift:0};right={bearing:0,lift:0};pivot=null;sight=new Ba;reset(t,e){this.bearing=this.left.bearing=this.right.bearing=$t(t),this.gaze=e,this.sight.reset(),this.left.lift=this.right.lift=this.shift=this.dip=0,this.pivot=null}update(t,e,i){const n=Math.ceil(i*120);for(let a=0;a<n;a++)this.advance(t,e,i/n)}advance(t,e,i){const n=this.bearing;if(!this.pivot){const o=$h((e??t)-this.bearing,this.gaze),c=e!==void 0;if(Math.abs(o)>(c?.045:1.34)){const l=Math.sign(o)*Math.min(.82,Math.abs(o)-(c?0:.53));this.pivot={from:this.bearing,arc:l,elapsed:0,duration:.26+.17*Math.abs(l)-.11*b(1.45,2.4,Math.abs(o))}}}if(this.pivot){const o=this.pivot;o.elapsed+=i;const c=$(o.elapsed/o.duration),l=Math.sign(o.arc),d=l>0?this.right:this.left,h=l>0?this.left:this.right,u=b(.08,.47,c),f=b(.53,.92,c),p=b(0,.6,Math.abs(o.arc)),v=.008+.016*p;d.bearing=$t(o.from+o.arc*u),h.bearing=$t(o.from+o.arc*f),d.lift=v*4*u*(1-u),h.lift=v*4*f*(1-f),this.bearing=$t(o.from+o.arc*b(.03,.97,c));const g=b(0,.18,c)-2*b(.33,.67,c)+b(.82,1,c);this.shift=-l*g*(.005+.009*p),this.dip=(.003+.003*p)*Math.sin(2*Math.PI*c)**2,c===1&&(this.pivot=null)}const a=this.gaze-$t(this.bearing-n),r=$($h(t-this.bearing,a),-2.04,2.04);this.gaze=$(this.sight.update(a,r,32,8.15,i),-2.04,2.04)}}const Fr=[[.409,.162],[.457,.158],[.505,.145],[.552,.133],[.592,.11],[.632,.075],[.658,.033],[.677,-.016],[.653,-.073],[.605,-.132]],el=s=>[.309+s*.119/9,-.092-.048*s/9],xy=Fr.map(([s,t],e)=>{const[i,n]=el(e),a=Math.hypot(s-i,t-n);return{x:(s-i)/a,z:(t-n)/a}});function Kh(s,t=!1,e=!1,i=!1){const n=[],a=[],r=new Me,o=ye(s<0?7892:201),c=(d,h)=>{const u=$((h+.167)/.33);return .027-.026*u+.037*Math.sin(u*Math.PI)-.012*b(.45,.67,d)};function l(d,h,u,f,p,v=0,g=0,m=-1){const y=Math.floor(o()*4),x=h[0]-d[0],_=h[1]-d[1],S=Math.hypot(x,_),T=f<2?17:8,M=f<2?6:4,w=(.83+.46*o())*(f===3?1.49:f===2?1.23:1.11),R=(o()-.5)*.004+g;for(let E=0;E<=T;E++){const F=Math.sin(.5*Math.PI*E/T),N=Math.sin(F*Math.PI),G=Math.sqrt(Math.max(9e-4,1-$((F-(f<2?.852:.753))/(f<2?.148:.247))**2))*it(.38,1,b(0,.34,F)),I=v*N;for(let U=0;U<=M;U++){const D=2*U/M-1,B=D*u*G*(D>0&&f===0?.72:1),P=d[0]+x*F+(B+I)*_/S,k=d[1]+_*F-(B+I)*x/S,z=t?.029-.036*b(.095,.37,k):c(P,k),W=f===3?-.017*(1-b(0,.31,F))+.003*N:0,nt=(m===-2?-.064*(1-b(0,.94,F)):0)+z+p+R*F+u*(.135*(1-D*D)+D*.085)*G+.0028*N+W,H=r.add(s*P,nt,k,(y+.014+.972*U/M)*.25,(f+.006+.986*F)*.25);n.push(m),a.push(b(.075,1,F));const K=it(f===3?.86:.46,1.15,b(.04,.88,F))*(1-.185*D*D);if(i){const lt=b(.842,.899,F)*b(.98,.937,F),ot=b(.962,1,F),at=t?new Xt(12081457).lerp(new Xt(3743512),lt).lerp(new Xt(15517338),ot):new Xt(f>=2?6505260:5390901).lerp(new Xt(12228973),ot*(f>=2?.82:.27));at.multiplyScalar(w*K*.974),r.col.push(at.r,at.g,at.b)}else r.col.push(...[1.03,.97,.94].map(lt=>lt*w*K));E&&U&&r.quad(H-M-2,H-M-1,H,H-1,s>0)}}}if(t)for(let d=0;d<12;d++){const h=(d-5.5)/5.5;l([h*.037,.092],[h*.107,.362-h*h*.043],.023,1,.012*(1-h*h),h*.009,0,d)}else{for(let d=0;d<21;d++){const h=d/20,u=.039+h*.453,f=Math.min(-.115,-.124-.042*b(.12,.361,u))+.034*b(.386,.5,u);l([u,f],[u+.032,.092+.04*(1-h)],.036,1,-.008,.008)}for(let d=0;d<14;d++){const h=d/13,u=.056+.266*h,f=-.076+.018*Math.sin(h*Math.PI)-.043*h*h;l([u,f],[u+.012+.047*h,.167+.021*Math.sin(h*Math.PI)],.028,1,.001,-.004,-.001)}for(let d=0;d<10;d++){const h=d/9;l(el(d),i?[Fr[d][0]+.014*Math.sin(h*Math.PI),Fr[d][1]-.034*h*h]:Fr[d],(i&&d>=6?.026:.034)+.004*Math.sin(h*3.14),0,.001+.004*h,.005+.012*h,-.008*h,d)}for(let d=0;d<3;d++){const h=21+d*3;for(let u=0;u<=h;u++){const f=u/h,p=.042+.36*f,v=-.104-.071*b(.1,.385,p),g=.024*Math.sin(Math.PI*f),m=[.222,.157,.11][d],y=b(.58,1,f),x=v+g+o()*.011,_=p+y*(.16-d*.035)+.013,S=x+m*(1-y*.64+o()*.048);l([p,x],[_,S],.023+.008*y,d===0?2:3,.008+d*.0045,.004)}}for(let d=0;d<9;d++){const h=.022+d*.013;l([h,-.089-d*.004],[h+.055,.069+.032*o()],.018+o()*.007,3,.026-.001*d,-.024,-.002*d)}if(e)for(let d=0;d<14;d++){const h=Math.sin(d*Math.PI/13),u=-.119+d*.012,f=.114+.039*h+.018*o();l([.037+h*.012,u],[f,u+.065+o()*.027],.0137,3,-.009-.004*o(),-.009,0,-2)}for(let d=0;d<4;d++)l([.305+.015*d,-.14],[.419+d*.017,-.096-.013*d],.021,2,.021,-.009,.001*d,10)}return{g:r.finish(),slot:n,bendWeight:a}}class uo{group=new Le;pair=[];tail;constructor(t,e={value:0},i="owl"){const n=i==="crow",a=i==="hawk",r=new Pe({map:t.maps.feathers,roughness:.89,alphaTest:.4,side:2,vertexColors:!0});r.onBeforeCompile=c=>{c.uniforms.plumageWet=e,c.uniforms.corvid={value:n},c.fragmentShader=`uniform bool corvid; uniform float plumageWet;
`+c.fragmentShader.replace("#include <color_fragment>",`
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
    `)},a&&(r.onBeforeCompile=c=>{c.uniforms.plumageWet=e;const l=`varying vec3 featherPoint;
`;c.vertexShader=l+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
featherPoint=position;`),c.fragmentShader=`uniform float plumageWet;
`+l+c.fragmentShader.replace("#include <color_fragment>",`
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
        `)});for(const c of[-1,1]){const l=Kh(c,!1,!n,a),d=new ms(l.g,r,15,(h,u,f,p)=>{if(l.slot[p]===-2){const y=l.bendWeight[p],x=[y];return x[14]=1-y,x}const v=b(.129,.256,Math.abs(h)),g=b(.307,.43,Math.abs(h)),m=[1-v,v-g,g];if(l.slot[p]>=0){const y=g*l.bendWeight[p];m[2]-=y,m[3+l.slot[p]]=y}return m});this.group.add(d.mesh),this.pair.push(d)}const o=Kh(1,!0,!1,a);this.tail=new ms(o.g,r,12,(c,l,d,h)=>{const u=[];return u[o.slot[h]]=1,u}),this.group.add(this.tail.mesh)}update(t,e,i=0,n,a,r){const o=b(.045,.96,t.spread);if(this.group.visible=o>.01,!this.group.visible)return;const c=t.phase*Gt,l=Math.cos(c),d=.5-.5*l,h=t.beating*(1-t.tuck)*b(0,.74,t.spread),u=1-o,f=a!==void 0,p=b(f?.045:.078,.77,t.spread+.52*t.tuck),v=f?b(0,.09,a)*4*u*o:0,g=f?0:b(.04,.37,t.spread)*(1-b(.38,.89,t.spread))*t.beating*(1-t.tuck),m=t.flare,y=h*Math.cos(c-.57),x=h*d;for(const[N,G]of this.pair.entries()){const I=N?1:-1,U=v*(.86+I*(.039+.088*t.bank)),D=A(.339*I,.056,-.121),B=A(.192*I,.053,-.058),P=A(.059*I,.049,-.077),k=.023*Math.sin(e*4.2+I*.61)+.008*Math.sin(e*11.7),z=I*t.bank*(.077+.021*l),W=-h*(.76*Math.sin(c+.12)+.064*Math.sin(c*2+.3)),X=.105+U*(.246+.023*I)+k+m*.29-z+W+.866*g+i*(.32+I*.39),nt=.91*u+.476*U+.18*x-.11*m-.062*g+i*(.27-I*.12),H=.202*U+.154*h*l+.295*m,K=se(H,-I*nt,I*X),lt=P.clone(),ot=f?b(0,.147,a):0;if(p<1||ot>0){const Ft=A(I*.052,.04,-.005),Bt=se(0,.12*I,-1.43*I);n&&(Ft.applyMatrix4(n),Bt.premultiply(new Vt().extractRotation(n))),lt.lerp(Ft,1-p*(1-ot));const Ot=new ze().setFromRotationMatrix(Bt);Ot.slerp(new ze().setFromRotationMatrix(K),p),K.makeRotationFromQuaternion(Ot)}const at=ti(1-.632*u,1-.576*u,1-.644*u+.206*g),dt=new ze().setFromRotationMatrix(K).slerp(new ze().setFromRotationMatrix(se(.51*m,0,I*.12*X)),p*(1-ot));G.set(14,Te(P,new Vt().makeRotationFromQuaternion(dt).multiply(at),lt));const ft=Te(P,K.multiply(at),lt);G.set(0,ft);const rt=-.081+.39*U+.38*g+.41*x+.159*h*Math.cos(c+.46),yt=ft.clone().multiply(Te(B,se(-.1*x,I*(.065+.827*U+.54*x-.17*u),I*rt)));G.set(1,yt);const Pt=.009-.62*U-.42*g+.362*h*Math.cos(c-.37)-.639*x-.116*m+i*(.26+I*.08),At=yt.clone().multiply(Te(D,se(.106*m-.407*x,-I*(.062+1.22*U+.557*x+u*.51),I*Pt)));G.set(2,At);for(let Ft=0;Ft<10;Ft++){const Bt=Ft/9,Ot=xy[Ft],[jt,qt]=el(Ft),he=A(jt*I,.043,qt),Se=A(-Ot.z,0,Ot.x*I),me=A(Ot.x*I,0,Ot.z),Ie=(.069+.112*Bt)*h*Math.cos(c-.53-.31*Bt)+k*Bt*.49+.069*U*Bt-.025*m+.016*Math.sin(31*e+Ft*.47)*Bt*x,Y=(.012*m-.071*U+.005*x+.002*h)*(Ft-4.5),Ke=new Vt().makeRotationAxis(Se,Ie).multiply(se(0,I*Y)).multiply(new Vt().makeRotationAxis(me,I*(.23+.31*Bt)*(x+.33*U)));G.set(3+Ft,At.clone().multiply(Te(he,Ke)))}G.set(13,At.clone().multiply(Te(D,se(0,.102*m*I,I*(.22*m+.097*x)))))}const _=.51+.93*m+.245*Math.abs(t.bank)+.11*h-.22*t.tuck,S=.65*t.alpha-.129*t.dive+.29*m+.061*y,T=se(S,-t.bank*.164,-t.bank*.115),M=f?Math.min(t.spread,Math.exp(-Zc*a)):t.spread,w=n?b(1.17,.16,Math.atan2(-n.elements[6],n.elements[5])):0,R=Math.max(w,1-b(.03,.65,M+.51*t.tuck)),E=A(0,0,.098);if(R>0){const N=A(0,-.078,.012);n&&N.applyMatrix4(n),E.lerp(N,R);const G=se(1.28);n&&G.premultiply(new Vt().extractRotation(n));const I=new ze().setFromRotationMatrix(T);T.makeRotationFromQuaternion(I.slerp(new ze().setFromRotationMatrix(G),R))}if(r){const N=b(.036,.81,M+.51*t.tuck),G=A(0,-.121,.117).applyMatrix4(r);E.lerp(G,N);const I=A(0,-.247,.182).applyMatrix4(r),U=new ze().setFromRotationMatrix(se(Math.atan2(G.y-I.y,I.z-G.z))),D=new ze().setFromRotationMatrix(T);T.makeRotationFromQuaternion(D.slerp(U,4*N*(1-N)))}const F=Te(A(0,r?.028:0,.098),T.multiply(ti(1-.55*R,1-.38*R,1-.55*R)),E);for(let N=0;N<12;N++){const G=(N-5.5)/5.5,I=.27-.043*G*G,U=Math.atan2(G*(.107*_-.037),I)-Math.atan2(G*.07,I);this.tail.set(N,F.clone().multiply(Te(A(.037*G,.026,.092),se(.049*G*G*m+.021*G*t.bank,U,.012*G))))}}}function Sc(s,t,e){const i=s.getAttribute("position"),n=s.getAttribute("uv"),a=s.getAttribute("normal"),r=s.getIndex(),o=new Me,c=new Int32Array(i.count),l=A();function d(u){c.fill(-1);const f=u?.053:.085;for(let p=0;p<i.count;p++){const v=i.getX(p),g=i.getY(p),m=i.getZ(p),y=g+e,x=(u?.383-y:y-.329)/f;if(x>1.02)continue;l.fromBufferAttribute(a,p);let _=1;if(x>0){_=Math.sqrt(Math.max(1e-4,1-x*x));const S=(u?1:-1)*x/(_*f);l.y=l.y*_-S*((v-t.x)*l.x+(m-t.z)*l.z),l.normalize()}c[p]=o.add(t.x+(v-t.x)*_,g,t.z+(m-t.z)*_,n.getX(p),n.getY(p)),o.normals.push(l.x,l.y,l.z)}for(let p=0;p<r.count;p+=3){const v=c[r.getX(p)],g=c[r.getX(p+1)],m=c[r.getX(p+2)];v>=0&&g>=0&&m>=0&&o.faces.push(v,g,m)}}d(!1);const h=o.pos.length/3;return d(!0),s.dispose(),{full:o.finish(),firstHead:h}}const Qi=[.271,.312,.351,.396];function Du(s){const t=b(Qi[0],Qi[1],s),e=b(Qi[1],Qi[2],s),i=b(Qi[2],Qi[3],s);return[1-t,t-e,e-i,i]}class Iu{turn=0;nod=0;delayedTurn=0;delayedNod=0;speed=0;ready=!1;reset(){this.ready=!1}follow(t,e,i){this.ready||(this.turn=this.delayedTurn=t,this.nod=this.delayedNod=e,this.speed=0,this.ready=!0);const n=1-Math.exp(-27*i),a=1-Math.exp(-12*i);return this.turn=it(this.turn,t,n),this.nod=it(this.nod,e,n),this.delayedTurn=it(this.delayedTurn,this.turn,a),this.delayedNod=it(this.delayedNod,this.nod,a),this.speed=it(this.speed,$(Math.hypot(t-this.turn,e-this.nod)*6),n),{turn:$(t-this.turn,-.31,.31),nod:$(e-this.nod,-.25,.25),motion:this.speed}}pose(t,e,i,n,a,r,o,c,l=0,d=.256){const u=A(i.x,Qi[0]-d,i.z+.032).clone().applyMatrix4(n),f=i.clone().applyMatrix4(n),p=f.clone().sub(u).normalize(),v=a.clone().sub(u).normalize(),g=new ze().setFromUnitVectors(p,v),m=a.clone().sub(f),y=new ze,x=A();n.decompose(A(),y,x);const _=$(this.delayedTurn,-1.95,1.95),S=$(this.delayedNod,-1.13,.73);for(let T=0;T<3;T++){const M=Qi[T+1],w=(M-Qi[0])/(Qi[3]-Qi[0]),R=4*w*(1-w),E=A(i.x,M-d,i.z+.032*(1-w)**2),F=E.clone().applyMatrix4(n).addScaledVector(m,w*(1-.67*l));F.x+=R*(.006*Math.sin(_)+.007*(this.turn-this.delayedTurn)),F.y+=R*(.003*c+.005*r),F.z-=R*(.007*r+.006*o);const N=[.29,.72,.9][T]*(1-.84*l),G=new ze().slerp(g,N).multiply(y),I=$(this.turn-this.delayedTurn,-.41,.41)*.12,U=S*w*.18*(1-r)*(1-l),D=new Vt().makeRotationFromQuaternion(G).multiply(se(U,-_*[.052,.15,.295][T],-I*w)),B=1+.035*R*this.speed+.034*R*c-.041*w*(1-r);D.multiply(ti(it(x.x,1-.049*r,w)*B,x.y,it(x.z,1-.07*r,Math.min(1,w*1.56))*(1+.022*R*c-.19*l*w))),t.set(e+T,Te(E,D,F))}}}function by(s,t,e,i){const n=[];let a=s[s.length-1],r=t*a.s+e*a.t-i;for(const o of s){const c=t*o.s+e*o.t-i;if(c<0!=r<0){const l=r/(r-c);n.push({s:it(a.s,o.s,l),t:it(a.t,o.t,l),a:it(a.a,o.a,l),b:it(a.b,o.b,l)})}c<0&&n.push(o),r=c,a=o}return n}const My=[[0,-1,0],[0,1,1],[1,0,1],[-1,0,1],[1,-1.16,.49],[-1,-1.16,.49],[1,1.14,1.81],[-1,1.14,1.81],[1,4.4,4.76],[-1,4.4,4.76]],Zh=(s,t,e)=>(e+32)*4096+(t+32)*64+(s+32),gn=s=>Math.floor(s/.023);function _y(s,t,e,i){const n=s.getAttribute("position"),a=s.getAttribute("normal"),r=s.getAttribute("uv"),o=s.getIndex(),c=new Me,l=ye(94218),d=A(),h=A(),u=A(),f=A(),p=A(),v=A(),g=A(),m=A(),y=[],x=[],_=A(0,0,1).applyAxisAngle(A(0,1,0),-.59),S=new Map,T=[],M=(z,W)=>{const X=S.get(z);X?X.push(W):S.set(z,[W])};for(let z=0;z<o.count;z+=3){const W=o.getX(z),X=W>=t,nt=n.getY(W)+.256;if(X?nt<.317||nt>.492:nt<.165||nt>.395)continue;d.fromBufferAttribute(n,W),h.fromBufferAttribute(n,o.getX(z+1)).sub(d),u.fromBufferAttribute(n,o.getX(z+2)).sub(d);const H=m.crossVectors(h,u).length();if(H<25e-8||Math.abs(m.normalize().dot(f.fromBufferAttribute(a,W)))<.72||(m.copy(d).addScaledVector(h,1/3).addScaledVector(u,1/3),M(Zh(gn(m.x),gn(m.y),gn(m.z)),z),X?nt<.36||nt>.478:nt<.22||nt>.354))continue;const K=Math.floor(H*(X?8050:3260)+l());for(let lt=0;lt<K;lt++)T.push(z)}function w(z,W,X){return m.fromBufferAttribute(n,z).sub(p),{s:m.dot(g)/E,t:m.dot(v)/R,a:W,b:X}}let R=0,E=0,F=0,N=0,G=0;function I(z,W){const X=o.getX(z),nt=o.getX(z+1),H=o.getX(z+2);if(X>=t!==W||m.fromBufferAttribute(a,X).dot(f)<.58)return;const K=m.fromBufferAttribute(n,X).sub(p);if(Math.abs(K.dot(f))>.019||Math.abs(K.dot(g))>E+.012||Math.abs(K.dot(v)-.5*R)>.5*R+.012)return;let lt=[w(X,1,0),w(nt,0,1),w(H,0,0)];for(const[dt,ft,rt]of My)if(lt=by(lt,dt,ft,rt),lt.length<3)return;const ot=c.pos.length/3,at=(dt,ft)=>m.fromBufferAttribute(dt,X).multiplyScalar(ft.a).addScaledVector(d.fromBufferAttribute(dt,nt),ft.b).addScaledVector(h.fromBufferAttribute(dt,H),1-ft.a-ft.b);for(const dt of lt){const{s:ft,t:rt}=dt;at(a,dt).normalize(),m.addScaledVector(g,ft*.085).addScaledVector(v,.083*(rt-.5)).normalize(),c.normals.push(m.x,m.y,m.z),at(n,dt);const yt=F*(1-(1-rt)**1.4)-.0011*(1-rt)**2-51e-5*ft*ft*rt;m.addScaledVector(f,yt).addScaledVector(g,N*rt*rt).addScaledVector(v,.0012*rt*rt);const Pt=r.getX(X)*dt.a+r.getX(nt)*dt.b+r.getX(H)*(1-dt.a-dt.b),At=r.getY(X)*dt.a+r.getY(nt)*dt.b+r.getY(H)*(1-dt.a-dt.b),Ft=c.add(m.x,m.y,m.z,Pt,At);Ft>=ot+2&&c.faces.push(ot,Ft-1,Ft),y.push(ft,rt,G),x.push(Number(W))}}for(const z of T){const W=o.getX(z),X=o.getX(z+1),nt=o.getX(z+2),H=W>=t,K=Math.sqrt(l()),lt=K*l();p.fromBufferAttribute(n,W).multiplyScalar(1-K).addScaledVector(h.fromBufferAttribute(n,X),K-lt).addScaledVector(u.fromBufferAttribute(n,nt),lt),f.fromBufferAttribute(a,W).multiplyScalar(1-K).addScaledVector(h.fromBufferAttribute(a,X),K-lt).addScaledVector(u.fromBufferAttribute(a,nt),lt).normalize();const ot=m.copy(p).sub(e).dot(_),at=p.y+.256;if(Math.abs(f.y)>.77||H&&(ot<-.035||ot<.001&&at>.398))continue;const dt=(H?.28:.42)+l()*.14;if(v.set(H?_.x*dt:0,-1,H?_.z*dt:dt),v.addScaledVector(f,-f.dot(v)).normalize(),v.lengthSq()<.8)continue;v.applyAxisAngle(f,(l()-.5)*.32+.086*Math.cos(66*p.x+28*p.z)),g.crossVectors(v,f).normalize(),R=(.014+.014*l())*(H?.86:1.19)*(1-.38*b(.417,.48,at)),E=R*(.15+.109*l()),F=R*(.058+.065*l()),N=R*(l()-.5)*.108,G=.03+.96*l();const ft=R*.55+.012,rt=p.clone().addScaledVector(v,.5*R);for(let yt=gn(rt.x-ft);yt<=gn(rt.x+ft);yt++)for(let Pt=gn(rt.y-ft);Pt<=gn(rt.y+ft);Pt++)for(let At=gn(rt.z-ft);At<=gn(rt.z+ft);At++){const Ft=S.get(Zh(yt,Pt,At));if(Ft)for(const Bt of Ft)I(Bt,H)}}const U=A(),D=A();for(let z=0;z<o.count;z+=3){const W=o.getX(z),X=o.getX(z+1),nt=o.getX(z+2),H=W<t,K=n.getY(W)+.256;if(H?K<.294||K>.356:K<.353||K>.408)continue;p.fromBufferAttribute(n,W);const lt=m.copy(p).sub(e).dot(_),ot=!H&&lt<-.038&&K<.376;if((H?Math.hypot(p.x-.006,K-.325)>.063||p.z>-.096:!ot&&(K<.36||lt<-.073))||(f.fromBufferAttribute(a,W).normalize(),f.y<(ot?-.996:-.89)||f.y>(H?.91:.64)))continue;h.fromBufferAttribute(n,X).sub(p),u.fromBufferAttribute(n,nt).sub(p);const at=Math.floor(m.crossVectors(h,u).length()*(H?139e3:ot?336e3:119e3)+l());U.set(f.z,0,-f.x).normalize();for(let dt=0;dt<at;dt++){const ft=Math.sqrt(l()),rt=ft*l(),yt=r.getX(W)*(1-ft)+r.getX(X)*(ft-rt)+r.getX(nt)*rt,Pt=r.getY(W)*(1-ft)+r.getY(X)*(ft-rt)+r.getY(nt)*rt;D.copy(p).addScaledVector(h,ft-rt).addScaledVector(u,rt).addScaledVector(f,-74e-5);const At=H?.006+.016*l()**1.6:ot?(.0067+.0105*l()**1.86)*(1-.53*b(.366,.377,K)):(.004+.01*l()**1.7)*(1-.46*b(.382,.408,K)),Ft=l()-.5,Bt=(104e-6+l()**1.6*476e-6)*(ot?1.27:1),Ot=c.pos.length/3;for(const jt of[0,.37,.724,1])for(const qt of jt===1?[0]:[-1,1]){const he=Bt*(1.03-.86*jt)*qt+At*Ft*(.31*jt*jt+.216*Math.sin(jt*4));m.copy(D).addScaledVector(U,he),c.add(m.x,m.y-68e-5*jt,m.z,yt+he*.82,Pt+.0016*jt),c.normals.push(f.x,f.y,f.z),y.push(Ft+qt*2,jt,H?-At-.04:-At),x.push(+!H)}c.quad(Ot,Ot+2,Ot+3,Ot+1),c.quad(Ot+2,Ot+4,Ot+5,Ot+3),c.faces.push(Ot+4,Ot+6,Ot+5)}}const B=n.count,P=di([s,c.finish()]),k=new Float32Array(P.getAttribute("position").count*3);return k.set(y,B*3),P.setAttribute("vane",new We(k,3)),{full:P,hood:z=>z<B?z>=t:!!x[z-B]}}const tn=.59,Zn=Ti(-.004,-.256,0).multiply(se(0,Math.PI-tn)),Ei=A(.0315,.397,.05).applyMatrix4(Zn),Sy=A(.035,.443,.127).applyMatrix4(Zn),jo=A(.035,.3931,.1481).applyMatrix4(Zn),vn=A(-.005,-.237,-.037),wy=A(.035,.403,.124).applyMatrix4(Zn);function Ty(){const s=new Me;for(let e=0;e<=9;e++){const i=e/9;for(let n=0;n<=12;n++){const a=n*Math.PI/6,r=.011*Math.sqrt(1-.986*i*i),o=s.add(r*Math.cos(a),r*.46*Math.sin(a)-.002*Math.sin(i*Math.PI),.027*i,0,0),c=.032+.017*Math.sin(a);n<=6?s.col.push(.098,.034,.031):s.col.push(c,c*.97,c*1.14),n&&e&&s.quad(o-14,o-13,o,o-1)}}const t=new Oe(s.finish(),new Pe({roughness:.58,vertexColors:!0,side:2}));return t.position.copy(A(.035,.399,.117).applyMatrix4(Zn)),t.visible=!1,t}const jh=A(0,.048,-.022);function Ey(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=s.getAttribute("uv"),n=new Me,a=ye(314),r=A(),o=A(),c=A(),l=A(),d=A();for(let h=0;h<24400;h++){const u=Math.floor(a()*t.count);r.fromBufferAttribute(t,u),o.fromBufferAttribute(e,u);const f=r.y+.256,p=(r.z-Ei.z)*Math.cos(tn)-(r.x-Ei.x)*Math.sin(tn),v=f>.367&&f<.425&&p>-.061;if(f<.072||f>.35&&p<-.04&&f<.494&&!v||o.y<-.7)continue;const g=f>.491&&Math.abs(r.x)>.037,m=17e-5+68e-5*a(),y=.0025+a()**2*(g?.01:v?.008:.007);c.copy(r).addScaledVector(o,-72e-5),l.set(o.z,0,-o.x).normalize().multiplyScalar(m),d.copy(c).addScaledVector(o,y*(.22+.42*a())),d.y+=y*(g?.65:-1),g&&(d.x+=Math.sign(r.x)*y*.65),d.z+=y*(g||v?.23:.51),v&&(d.x-=y*.23);const x=i.getX(u),_=i.getY(u),S=n.add(c.x-l.x,c.y,c.z-l.z,x-7e-4,_);n.add(c.x+l.x,c.y,c.z+l.z,x+7e-4,_),n.add(d.x,d.y,d.z,x,_+.0027),g?n.faces.push(S,S+1,S+2):n.faces.push(S,S+2,S+1);for(let T=0;T<3;T++)n.normals.push(o.x,o.y,o.z)}return n.finish()}function Ay(s){const t=s.meshes.owl.clone().applyMatrix4(Zn),e=Sc(Ey(t),Ei,.256),{full:i,firstHead:n}=Sc(t,Ei,.256),a=i.getIndex().count,r=_y(i,n,Ei),o=r.full.getAttribute("position").count;return e.full.setAttribute("vane",new We(new Float32Array(e.full.getAttribute("position").count*3),3)),{full:di([r.full,e.full]),hood:d=>d<o?r.hood(d):d-o>=e.firstHead,base:a}}const Jh=new WeakMap;function Ry(s,t,e,i){const n=t+.256;if(i){const d=(s-Ei.x)*Math.cos(tn)+(e-Ei.z)*Math.sin(tn),h=(e-Ei.z)*Math.cos(tn)-(s-Ei.x)*Math.sin(tn),u=b(.466,.514,n)*b(.016,.046,Math.abs(d)),f=b(.386,.349,n)*b(-.104,-.093,h)*(.47+.53*b(.042,-.027,h));return f>0?[0,1-f,0,0,0,0,0,0,0,0,0,f]:[0,1-u,0,0,0,d<0?u:0,0,d>=0?u:0]}const a=b(.156,.093,n)*b(.074,.036,e),r=b(.19,.071,n)*b(.059,.13,e),o=(1-a)*(1-r)*Math.max(b(.056,.118,Math.abs(s)),b(.014,.126,e));if(n>.271){const[d,h,u,f]=Du(n);return[d*(1-o),0,0,0,d*o,0,0,0,h,u,f]}const c=a*b(.052,.025,n)*b(-.039,-.084,e),l=[Math.max(0,1-a-r-o),0,s<0?a-c:0,r,o,0,s<0?0:a-c];return c&&(l[s<0?12:13]=c),l}class il{constructor(t,e,i=!1){this.female=i;let n=Jh.get(t);n||(n=Ay(t),Jh.set(t,n));const{full:a,hood:r,base:o}=n,c=Ii(t.maps.mantle,t.maps["mantle-n"],.56);i&&(this.random=ye(9183),this.nextBlink=1.43,this.group.scale.set(1.104,1.061,1.079),c.color.setRGB(.968,.882,.825)),c.onBeforeCompile=l=>{l.uniforms.eyePoint={value:this.eye},l.uniforms.plumageWet=this.wet,l.uniforms.puff=this.throat,l.uniforms.pressure=this.pressure,l.uniforms.entrained=this.drag,l.uniforms.skull=this.skull,l.fragmentShader=`uniform float plumageWet;
`+l.fragmentShader.replace("#include <roughnessmap_fragment>",`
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
   `),l.vertexShader=`attribute vec3 vane;uniform vec4 pressure,entrained;uniform vec3 skull;varying vec3 plume; varying float anatomy,gorget,occlusion;uniform float puff;
`+l.vertexShader.replace("#include <begin_vertex>",`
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
   `),l.fragmentShader=`varying vec3 plume;varying float anatomy,gorget,occlusion;uniform vec3 eyePoint;
`+l.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(anatomy>.121&&distance(cameraPosition,eyePoint)<.001)discard;
   `),l.uniforms.sunDir=e.sunDir,l.uniforms.rimLight=e.keyLight,l.fragmentShader=`uniform vec3 sunDir, rimLight;
`+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
    float fringe=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.2);
    float scattering=pow(max(.0,dot(normalize(-vViewPosition),mat3(viewMatrix)*sunDir)),3.);
    outgoingLight+=rimLight*diffuseColor.rgb*fringe*(.1+1.76*scattering);
    #include <opaque_fragment>
   `)},this.body=new ms(a,c,14,(l,d,h,u)=>Ry(l,d,h,r(u))),this.full=a,this.distant.setIndex(a.getIndex());for(const[l,d]of Object.entries(a.attributes))this.distant.setAttribute(l,d);this.distant.setDrawRange(0,o),this.wings=new uo(t,this.wet),this.eyes=new Pu(e,Zn),this.body.joints[1].add(this.eyes.group,this.jaw),this.group.add(this.body.mesh,this.wings.group)}female;group=new Le;gaze=0;tilt=0;eye=A();claws=A();bill=A();inside=A();catchPoint=A();jaw=Ty();body;wings;eyes;age=0;nextBlink=3.48;random=ye(2258);roll=0;preen=0;wet={value:0};hinge=0;display=0;throat={value:0};initialized=!1;bearing=0;perch=new Lu;neck=new Iu;azimuth=new Ba;elevation=new Ba;impact=1;listenFor=0;stroke=null;pressure={value:new Ee};drag={value:new Ee};skull={value:A()};full;distant=new ci;aloft=!1;landingOffset=A();push;get takingOff(){return this.push?this.group.position:void 0}pitch=0;bank=0;get landing(){return this.aloft||this.impact>=.48?void 0:{time:this.impact,offset:this.landingOffset}}get gazeBearing(){return this.bearing+this.gaze}detail(t,e){const i=t.position.distanceTo(this.eye)*Math.tan(t.fov*Math.PI/360);this.body.mesh.geometry=i<(e?1.24:2.8)?this.full:this.distant}resetPose(){this.initialized=this.aloft=!1,this.age=0,this.nextBlink=this.female?1.43:3.48,this.random=ye(this.female?9183:2258),this.display=this.throat.value=0,this.perch.reset(0,0),this.neck.reset(),this.azimuth.reset(),this.elevation.reset(),this.impact=1,this.push=void 0,this.listenFor=0,this.stroke=null,this.landingOffset.set(0,0,0),this.preen=this.pitch=this.roll=this.bank=0}update(t,e,i,n){const a=e.time;this.age+=n,t.flying?!this.aloft&&this.initialized&&i.looseWing===void 0&&t.spread<.86&&(this.push={from:this.group.position.clone(),feet:[2,6].map(j=>vn.clone().applyMatrix4(this.body.joints[j].matrix).applyMatrix4(this.group.matrix)),time:0},this.landingOffset.set(0,0,0)):this.push=void 0,this.push&&(this.push.time+=n)>=.146&&(this.push=void 0);const r=this.push,o=r?b(0,.032,r.time)*b(.126,.036,r.time):0;if(t.flying){const{phase:j,beating:et,bank:pt,spread:vt,flare:xt,alpha:Nt,dive:Jt,tuck:gt}=t,Wt=Math.max(vt,(this.stroke?.spread??0)*Math.exp(-12*n));this.stroke={phase:j,beating:et,bank:pt,spread:Wt,flare:xt,alpha:Nt,dive:Jt,tuck:gt}}else if(this.stroke&&this.stroke.spread>.035){const j=this.stroke,et=Math.exp(-13*n);j.phase=(j.phase+n*3.68*Math.exp(-13*(this.aloft?0:this.impact)))%1,j.beating*=et,j.flare*=Math.exp(-7.1*n),j.tuck*=et,j.bank*=et,j.dive*=et,j.alpha*=et;const pt=Zc*n;j.spread=Math.min(j.spread,j.spread*Math.exp(-pt)+t.spread*pt)}else this.stroke=null;const c=this.stroke??t;this.wet.value=e.wet;const l=this.preen=ae(this.preen,i.preen??0,9,n),d=b(.04,.96,t.spread+.36*c.tuck),h=d*(1-.39*c.flare),u=i.listening?1:0;this.listenFor=u?this.listenFor+n:0;const f=i.gulp??0,p=i.gape??0;this.jaw.visible=p>.003,this.jaw.rotation.set(.16+.69*p,Math.PI-tn,0,"YXZ");const v=i.call,g=i.settle??0,m=i.bow??0,y=t.flying?0:i.display??+(v>.055),x=this.display=ae(this.display,y,y?13.3:t.flying?17:3.5,n);this.throat.value=ae(this.throat.value,.73*v+.27*x+.83*f,32,n);const _=x*(this.female?.45:1)*(1-g)*(1-m),S=i.offering??0,T=b(0,.127,S)*(1-b(.174,.288,S)),M=i.walk??b(.24,.52,S)*(1-b(.787,1,S)),w=i.sharing?b(.396,.492,S)*b(.831,.742,S):b(.423,.531,S)*(1-b(.696,.796,S)),R=M>0&&M<1&&!t.flying?[Yh(M,!1,i.outlying),Yh(M,!0,i.outlying)]:null,E=R?(R[0].lift+R[1].lift)*.008:0,F=i.outlying?.102:.389,N=i.walkBearing??(i.walk!==void 0?-.393:i.outlying?t.perch?.angle??0:i.sharing?-.213:-.108),G=this.female?a*.93+.721:a,I=Math.sin(G*2.18)+.28*Math.sin(G*4.5+.48),U=.0045*I*(1-h),D=c.beating*(1-c.tuck)*d,B=D*(.008*Math.sin(c.phase*Gt-.42)+.0013*Math.sin(c.phase*Gt*2-.81)),P=this.bearing,k=this.perch;if(t.flying){const j=$t(t.heading-this.bearing);!this.initialized||Math.abs(j)<.035?this.bearing=t.heading:this.bearing=$t(this.bearing+ae(0,j,18,n)),this.aloft||k.reset(this.bearing,0)}else this.initialized?this.aloft&&k.reset(this.bearing,this.gaze):k.reset(t.heading,$($t(i.bearing-t.heading),-2.04,2.04)),k.update(i.bearing,d>.5?k.bearing:i.stance,n),t.heading=this.bearing=k.bearing;const z=-this.bearing;this.impact+=n,this.aloft&&!t.flying&&(this.impact=0,this.azimuth.reset(),this.landingOffset.copy(this.group.position).sub(A(t.x,t.y,t.z)).clampLength(0,.67));const W=b(0,.097,this.impact)*(1-b(.097,.351,this.impact))*(t.flying?0:1);this.aloft=t.flying,this.bank=t.flying?t.bank:ae(this.bank,0,16,n),this.pitch=t.flying?t.pitch:ae(this.pitch,0,16,n),this.group.rotation.set(this.pitch,z,-this.bank,"YXZ"),this.landingOffset.multiplyScalar(Math.exp(-17*n)),this.group.position.set(t.x-M*F*Math.cos(N),t.y+B+E,t.z-M*F*Math.sin(N)).add(this.landingOffset),r&&(this.group.position.lerp(r.from,b(.146,.008,r.time)),this.group.position.y-=.029*o),this.hinge=ae(this.hinge,-1.26*h-.865*o-.017*D*Math.cos(c.phase*Gt-.21)-Math.min(1.24,1.023*g+.87*m)-.89*T-(.33+.209*(i.small??0))*w-.067*W-.039*v-.604*_-.108*u*(1-h)-.078*l-U,20+15*o,n),this.initialized||(this.hinge=-1.26*h-Math.min(1.24,1.023*g+.87*m));const X=b(.51,1,g)*(1-b(.04,.62,m)),nt=Ti(k.shift,-.043*T-k.dip-.122*g-.006*X-.031*W,.045*T+.027*g-.106*X).multiply(se(this.hinge,0,.006*Math.sin(a*.75)*(1-h)-k.shift*1.2)).multiply(ti(1-.104*h+.126*g,1+.12*h+U,1-.306*h+U+v*.065+.12*g));this.body.set(0,nt);const H=b(.07,.61,c.spread+c.tuck*.4),K=nt.clone().multiply(Te(jh,ti(1-.245*H+l*(.069+.02*Math.sin(a*8.3)),1-.219*H,1-.652*H),jh.clone().add(A(0,0,.072*H))));K.premultiply(Ti(0,-.012*D*Math.sin(c.phase*Gt+.12),.005*D*Math.cos(c.phase*Gt))),this.body.set(4,K);const lt=$($t(i.bearing-this.bearing),-2.31,2.31),ot=d>.5?24:u?30:23;if(this.initialized||(this.gaze=lt,this.tilt=i.pitch,this.initialized=!0),t.flying){const j=this.gaze-$t(this.bearing-P);this.gaze=this.azimuth.update($(j,-2.31,2.31),lt,ot,7.6,n)}else this.gaze=k.gaze;this.tilt=this.elevation.update(this.tilt,$(i.pitch,-1.24,.85),ot,6.4,n);const at=(.012+.111*u)*(1-h),dt=this.tilt+.097*f-1.36*T-.481*w+.011*Math.sin(a*1.4)+.036*v+.037*x,ft=this.neck.follow(this.gaze,dt,n),rt=this.listenFor%4.71,yt=u?b(.085,.31,rt)-1.78*b(.77,1.02,rt)+.78*b(1.42,1.76,rt):.47*Math.sin(a*.94+.24)+.37*Math.sin(1.66*a+.13);this.roll=ae(this.roll,at*yt-.028*t.bank-.138*ft.turn,12,n);const Pt=A(0,-.132,-.021),At=du(t,this.hinge*d,d),Ft=A(0,At.y-.076*g,At.z+.011*g),Bt=ti(At.width,At.length-.723*g,At.depth),Ot=r?b(.087,.044,r.time):0;Ot&&this.group.updateMatrix();const jt=(j,et)=>{if(t.flying)return j;const pt=se(0,this.bearing-et.bearing);return et.lift>0&&pt.multiply(Te(vn,se(et.lift*5),vn.clone().add(A(0,et.lift,0)))),pt.multiply(j)},qt=i.prey,he=qt?.hold??0,Se=qt?.depth??0,me=Se>.06,Ie=(j,et)=>{if(R){const Nt=R[et<0?0:1],Jt=F*(M-Nt.position),gt=N-this.bearing;j.premultiply(Ti(Math.cos(gt)*Jt,Nt.lift*.029-E,Math.sin(gt)*Jt))}const pt=et>0||me?he:0,vt=d*(1-t.feet);if(pt){const Nt=Se*.82*pt*(1-d),Jt=vt*pt;if(Jt>0){const gt=ti(.92,me?1.21:1.09,.935),Wt=Te(Pt,se(.32).multiply(gt),Ft);for(let te=0;te<16;te++)j.elements[te]+=(Wt.elements[te]-j.elements[te])*Jt}j.premultiply(Ti(-et*(me?.014+.0066*d:.009)*pt,Nt,-.026*pt*(1-d)))}if(r&&Ot){const Jt=r.feet[et<0?0:1].clone().applyMatrix4(this.group.matrix.clone().invert()).sub(vn.clone().applyMatrix4(j)).multiplyScalar(Ot);j.premultiply(Ti(Jt.x,Jt.y,Jt.z))}const xt=-pt*(.24+.61*d);return this.body.set(et<0?12:13,j.clone().multiply(Te(A(0,-.228,-.054),se(xt)))),j},Y=Ie(jt(Te(Pt,se(At.angle).multiply(Bt),Ft.clone()),k.left),-1);this.body.set(2,Y);const Ke=T*(qt?.pick?1-qt.pick:1),Ae=Ie(jt(Te(Pt,se(At.angle+.68*Ke).multiply(Bt),Ft.add(A(0,Ke*.057,-.028*Ke))),k.right),1);this.body.set(6,Ae),this.catchPoint.set(.047,vn.y,vn.z-.016).applyMatrix4(Ae),me&&this.catchPoint.lerp(A(-.047,vn.y,vn.z-.016).applyMatrix4(Y),.5),this.catchPoint.y-=Se*(me?.35-.044*d:.35);const fe=Ei.clone().applyMatrix4(nt),St=b(-.07,-1.14,dt)*(1-h)*(1-l)*(1-g)*(1-T),Ze=(.012*Math.sin(this.gaze)+.039*ft.turn)*(1-h*.61),Kt=.094*St+.006*ft.motion;fe.y+=-.022*h-.023*T+.00147*I*(1-h)-v*.006-.006*ft.motion+.024*St-.87*B,fe.x+=Ze+Kt*Math.sin(this.gaze),fe.x+=.017*u*yt+.044*l,fe.y-=(i.small??0)*w*.027+l*(.047-.008*Math.cos(a*9.4)),fe.z-=.014*h-.036*T+.01*u+Kt*Math.cos(this.gaze),fe.z+=.012*(1-Math.cos(this.gaze))*(1-h);const O=se(-this.pitch,0,this.bank,"ZXY").multiply(se(dt-.058*h,-this.gaze,this.roll)).multiply(se(0,tn));if(qt?.pick){const j=this.catchPoint.clone().add(A(me?-.012:-.026,.38*qt.depth+.014*qt.tug,me?-.043:-.015)),et=jo.clone().sub(Ei).applyMatrix4(O);fe.lerp(j.sub(et),qt.pick)}if(i.touch){this.group.updateMatrix();const j=i.touch.point.clone().applyMatrix4(this.group.matrix.clone().invert()),et=jo.clone().sub(Ei).applyMatrix4(O);fe.lerp(j.sub(et),i.touch.weight)}const C=Te(Ei,O,fe);this.body.set(1,C);const J=D*Math.max(0,-Math.sin(c.phase*Gt+.23));this.pressure.value.set(this.gaze,dt,h,J),this.drag.value.set(ft.turn,ft.nod,ft.motion,a),this.skull.value.copy(fe),this.neck.pose(this.body,8,Ei,nt,fe,h,x,J,St);const mt=h*(.79+.15*t.tuck+.06*D),ut=$(ft.turn*.73+.085*this.gaze,-.32,.32),bt=se(-.35*mt-.31*x-.69*dt-.36*ft.nod,ut,-.069*this.gaze-.026*yt*u).multiply(O).multiply(ti(.854,.86,.854));this.body.set(11,Te(Ei,bt,fe.clone().add(A(-.008*ut,.002*mt+.004*ft.motion,.024*mt+.021*x))));for(const j of[-1,1]){const et=A(.034-.052*j,.473,.072).applyMatrix4(Zn),pt=.179+.21*g+.255*x+.044*I+j*(.19*ft.turn+.065*yt*u)-.071*u+.19*ft.motion,vt=(1-h)*pt+h*(1.29+.092*D*Math.cos(c.phase*Gt-.37)),xt=se(vt,j*(.07-.22*h),-j*(.046+.09*h+.164*x)+.2*ft.turn).multiply(ti(1,1-.28*h-.083*g-.112*x,1));this.body.set(j<0?5:7,C.clone().multiply(Te(et,se(0,-tn).multiply(xt).multiply(se(0,tn)))))}const _t=!t.flying&&this.stroke?this.impact:void 0,ct=_t===void 0?h:Math.max(h,b(.03,.65,t.spread)*(1-.39*c.flare)),ht=Ti(k.shift,-.026*ct-.031*T-k.dip-.104*g,.036*T+.045*g-.106*X).multiply(se(-1.21*ct-.78*T-.26*w-1.08*g-.61*m-.88*_)).multiply(ti(1-.36*ct,1-.34*ct,1-.37*ct));this.body.set(3,ht),this.age>this.nextBlink+.18&&(this.nextBlink=this.age+2.93+this.random()*12);const Mt=this.age-this.nextBlink,V=b(-.066,-.006,Mt)*(1-b(.011,.107,Mt));this.eyes.update(1-e.sunlight+.31*e.dusk+.15*u,Math.max(V,.43*ft.motion*(1-t.beating),i.eyelids??0,.69*l,b(0,.18,i.startle??0)),i.resting),this.wings.update(c,a,i.looseWing,nt,_t,ht),this.group.updateMatrix(),this.claws.copy(vn).applyMatrix4(Ae).applyMatrix4(this.group.matrix),this.bill.copy(jo).applyMatrix4(C).applyMatrix4(this.group.matrix),this.inside.copy(wy).applyMatrix4(C).applyMatrix4(this.group.matrix),this.catchPoint.applyMatrix4(this.group.matrix),this.eye.copy(Sy).applyMatrix4(C).applyMatrix4(this.group.matrix)}}let Jo;function Cy(){if(Jo)return Jo;const s=ye(71903),t=new Me;for(let e=0;e<3490;e++){const i=e>=1560,n=(i?132:158)*Math.sqrt(s()),a=s()*Gt,r=n*Math.sin(a),o=n*Math.cos(a)+16,c=a+(s()-.5)*(n>113?1.53:6.24),l=s()*Gt,d=3.76*(s()-.5),h=s(),u=s()**3,f=i?-1.5+h*4.1:-5.4+h*6.9,p=i?6.5+s()*32:13+s()*58,v=i?.055+.37*s()**1.7:.39+s()**2*1.62,g=(.23+s()*.6+u*2.5)*(s()<.5?-1:1),m=(i?5:8)+Math.round(6*u),y=.069+s()*.046,x=i&&s()<.06,_=new Xt().setHSL(y,x?.098:.21+s()*.23,(i?.28:.22)+s()*.23+.095*h+(x?.118:0)),S=s()*.54,T=s()*.97;let M=r-Math.cos(c)*p*.43,w=o-Math.sin(c)*p*.43;for(let R=0;R<=m;R++){const E=R/m,F=c+g*(E-.5)+.29*Math.sin(l+4.6*E),N=.68*Math.sin(l+d*E)+.29*Math.sin(6.1*E+l),G=Math.sin(F),I=Math.cos(F);R&&(M+=I*p/m,w+=G*p/m);const U=b(93,179,Math.hypot(M,w)),D=f+U*11+(.84+1.78*u)*Math.sin(l+5.51*E)+u*1.63*E*E,B=v*(.82+.21*Math.sin(l+6*E))*(1-.89*E**5);for(const P of[-1,0,1]){const k=P*B,z=k*Math.cos(N),W=k*Math.sin(N)+(P===0?.29*B:0),X=t.add(M-G*z,D+W,w+I*z,S+E*.43,T+P*.0021),nt=(.49+.64*h)*(.87+.13*Math.sin(Math.PI*E))*(P===0?1.17:P===1?.95:.79);t.col.push(_.r*nt,_.g*nt,_.b*nt),R&&P>-1&&t.quad(X-4,X-3,X,X-1)}}}return Jo=t.finish()}class Py{contacts=Array.from({length:8},()=>new Ee);p=A();index=0;object;constructor(t){const e=new Pe({side:2,roughness:.94,vertexColors:!0});e.onBeforeCompile=i=>{i.uniforms.pressure={value:this.contacts},i.uniforms.bast={value:t.maps.cedar};const n=`centroid varying float lightGap; centroid varying vec2 layer;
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
#include <opaque_fragment>`)},this.object=Qt(Cy(),e,!1),this.object.scale.setScalar(.001)}clear(){this.index=0;for(const t of this.contacts)t.w=0}load(t,e,i,n){this.p.copy(e).applyMatrix4(t.matrix).multiplyScalar(1e3);const a=Math.abs(t.scale.x)*1e3,r=Math.max(0,this.p.y-n*a),o=1-b(0,37*a,r);this.contacts[this.index++].set(this.p.x,this.p.z,1/(i*a+.34*r),o)}}function wc(){const s=new Bc(.008,4),t=s.getAttribute("position"),e=new We(new Float32Array(t.count*3),3);for(let n=0;n<t.count;n++){const a=t.getX(n)/.008,r=t.getY(n)/.008,o=t.getZ(n)/.008,c=Math.sin(11*a+5.8*o+1.64*r+Math.sin(6*r)),l=Math.sin(39*a+16*o-5*r)*Math.sin(14*r-24*o),d=.73+.31*r+.093*c,h=.11*l-.235*c*c;t.setXYZ(n,.008*(a*d+.27*r*r+.126*Math.sin(3*r+o)),.008*r*(1.75+h*(1-r)*.93),.0069*(o*(.91-.28*r)+.121*c+.07*l));const u=.71+.24*c+.11*l,f=b(-.37,-.95,r)*(.78+.185*l);e.setXYZ(n,u*it(.227,.275,f),u*it(.081,.19,f),u*it(.057,.164,f))}s.setAttribute("color",e),s.computeVertexNormals();const i=Qt(s,new Pe({vertexColors:!0,roughness:.73}));return i.visible=!1,i}const Ly=A(0,1,0),Dy=A();class Iy{catches;pieces=[wc(),wc()];pinned=A();bearing=0;remains;previous;lastTime=-1;event=-1;visibleStores=0;constructor(t,e){this.catches={mouse:new Ir(e,"mouse"),vole:new Ir(e,"vole"),rabbit:new Ir(e,"rabbit")},t.add(...this.pieces,...Object.values(this.catches).map(i=>i.mesh))}bite(t,e,i,n,a,r){if(n>=1)return;const o=this.pieces[t];o.visible=!0,o.position.copy(e).lerp(i,n),o.scale.setScalar(a),o.rotation.set(-.32+.44*n,-r,.13-.26*n)}handoff(t,e,i,n){const a=t.offering,r=t.brood,o=r.sharing;for(let c=0;c<=(o?1:0);c++){const l=i[c?1-r.recipient:r.recipient],d=a-(o?c?.148:-.026:0);if(!l.mesh.visible||a<=.128||d>=.699)continue;const h=b(.509,.566,d),u=e.bill.clone();o&&u.addScaledVector(A(Math.cos(t.bird.heading),-.13,Math.sin(t.bird.heading)),(c?1:-1)*.0042*(1-h)),u.lerp(l.beak,h),this.bite(c,u,l.inside,b(.56,.682,d),n==="rabbit"?1.04:.79,t.bird.heading)}}detail(t,e){for(const i of Object.values(this.catches))i.detail(t,e)}rest(t,e){const i=this.catches[t.kind],{point:n,heading:a,base:r,removed:o}=t;i.update({point:n,heading:a,airborne:0,velocity:Dy,eaten:0,bill:0,inside:n,tug:0,floor:r,removed:o},e)}update(t,e,i,n){const a=t.air.time,r=t.bird,o=t.offering,c=t.brood,l=t===this.previous?a-this.lastTime:-1;(l<0||t.air.skipping)&&(this.event=-1,this.remains=void 0),this.previous=t,this.lastTime=a;const d=n?.delivery,h=t.practice,u=h&&h.time>=cn&&h.time<3.49?h:null,f=t.young.find(P=>P.hunting?.stage==="eat"&&P.hunting.caught),p=f?.hunting,v=t.carry??t.meal?.kind??u?.kind??p?.target.species??(t.feeding?c.servingPrey:null)??d?.kind,g=this.remains,m=g&&!v&&!c.serving&&!t.air.skipping&&ee(r).distanceToSquared(g.point)<100?g:void 0,y=c.serving>0&&!!c.servingPrey&&c.cache>c.cachedBefore;this.visibleStores=m?.cached??(y?c.cachedBefore:c.cache);const x=t.air.skipping?null:v??m?.kind;this.pieces.forEach(P=>P.visible=!1);for(const P of Object.values(this.catches))P.kind!==x&&(P.mesh.visible=!1);if(!v||t.air.skipping){m?this.rest(m,l):this.remains=void 0;return}this.remains=void 0;const _=e.catchPoint.clone(),S=e.inside.clone(),T=Wa[v],M=A(r.vx-t.air.wind.x,r.vy,r.vz-t.air.wind.z);let w=r.heading,R=r.flying?b(.046,.165,r.airTime):0,E=r.flying?Be(_.x,_.z):r.y-An,F=0,N=0,G=0,I=0,U=!1;const D=(P,k)=>{_.lerp(P,k),F=Math.max(F,k)},B=P=>{(l<0||Math.abs(P-this.event)>.02||a-P<.11)&&(this.pinned.copy(_),this.bearing=w,this.event=P),_.copy(this.pinned),w=this.bearing};if(t.meal){const P=hu(t.meal,a);t.meal.fromCache&&(_.copy(ee(c.nest.food(c.cache))),E=_.y-T*.43),G=P.pull,v==="rabbit"?(B(t.meal.start),I=P.eaten,_.addScaledVector(A(.138,0,.018).applyAxisAngle(Ly,-w),P.release),U=!0,P.portion>0&&this.bite(0,e.bill,S,P.swallow,1.14,w)):(N=P.eaten,D(e.bill,1-P.hold))}else if(!t.carry&&(u||p?.caught)){const P=u?u.child:t.young.indexOf(f),k=i[P],z=u?u.time-cn:p.age*.82,W=u?Tn(u,cn):p.caught;E=W.y,w=t.young[P].heading,R=0,_.copy(ee(W)).add(A(0,T*.51,0)),D(k.beak,b(.12,.326,z)),S.copy(k.inside),N=b(.375,.879,z)}else if(!t.carry&&(t.feeding||d)){const P=i[c.recipient];if(c.divided)B(a-o*us),G=b(.092,.136,o)*b(.195,.144,o),this.handoff(t,e,i,v),I=b(.129,.36,o),U=!0;else if(d?.fromCache||D(e.bill,b(.122,.173,o)),d&&n){const k=n.mate,z=d.age;if(d.fromCache){_.copy(ee(c.nest.food(c.cache))),E=_.y-T*.43,R=0,w=2.2;const X=d.drop;if(X){const nt=$(.097+.34*X.from.distanceTo(_),.16,.39),H=$((a-X.at)/nt);_.lerp(X.from,1-H),_.y+=4.905*nt*nt*H*(1-H),E=Math.min(E,_.y-T*.42),w=it(X.heading,w,H),F=X.held*(1-b(0,.76,H))}}const W=d.fromCache?b(1.48,1.84,z):t.feeding?b(2.34,2.64,z):1;if(D(k.bill,W),S.lerp(k.inside,W),w=it(w,2.2,W),R*=1-W,!c.hatched&&v!=="rabbit")N=b(2.83,4.18,z);else{const X=b(3.061,3.325,z);_.lerp(d.spot,X),F*=1-X,E=it(E,d.spot.y-.46*T,X),G=d.pull,I=c.hatched>1?.5*b(3.72,4.44,z)+.5*b(5.85,6.6,z):b(3.72,4.66,z),U=!0}}else if(P){const k=b(.514,.576,o);_.lerp(P.beak,k),S.lerp(P.inside,k),N=b(.581,.861,o)}else{const k=b(.52,.574,o),z=c.nest.food(c.cachedBefore);_.lerp(ee(z),k),E=it(E,z.y-T*.42,k),F*=1-k,I=b(.551,.737,o)*.32,U=!0}}if(I>0||G>0){const P=b(0,.24,I);_.y=it(_.y,E+T*(.47-.168*I),P)+T*.064*G}if(U&&I>.24){const P=!t.meal&&!d&&c.recipient<0?c.cachedBefore:void 0;this.remains={kind:v,point:_.clone(),heading:w,base:E,removed:I,cached:P}}this.catches[v].update({point:_,heading:w,bill:F,airborne:R,floor:E,velocity:M,eaten:N,inside:S,tug:G,removed:I},$(l,-1,1))}}const Qh=new Map;function Fy(s){const t=Qh.get(s);if(t)return t;const e=ye(5151+s),i=256,n=128,a=new Uint8Array(i*n*4),r=new Uint8Array(i*n*16);for(let d=0;d<i*n;d++){const h=d%i/i,u=Math.floor(d/i)/n,f=Math.cos(h*Gt)*Math.cos((u-.5)*Math.PI),p=Math.sin(h*Gt)*Math.cos((u-.5)*Math.PI),v=Math.sin((u-.5)*Math.PI),g=ke(f*3+s+4*v,p*3-1.7*v),m=b(.57,1.06,g*.78+.36*ke(f*32+v*35,p*38+v*12)+e()*.22),y=e(),x=y>.999?.24*e():0,_=238+g*7+7*(y-.5)+ke(f*36+v*29,p*32+v*11)*2,S=(m*.21+x+b(.15,.86,-f)*.048)*(.48+.52*e());a.set([_-S*126,_-4-S*187,_-12-S*202,255],4*d)}for(let d=0;d<r.length;d++){const h=e(),u=h<.012?69:0;r[d]=93+h*88-u}const o=new Zs(a,i,n);o.colorSpace=wi;const c=new Zs(r,4*i,4*n,1028);for(const d of[o,c])d.wrapS=1e3,d.magFilter=1006,d.generateMipmaps=!0,d.minFilter=1008,d.needsUpdate=!0;const l=new Pe({map:o,bumpMap:c,bumpScale:45e-6,roughness:.79,vertexColors:!0,side:2});return Qh.set(s,l),l}function Ny(s,t){const e=new ui({transparent:!0,depthWrite:!1,side:2,vertexShader:"varying vec2 coord;void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord;void main(){float r=dot(coord,coord);gl_FragColor=vec4(.012,.006,.002,.73*(1.-smoothstep(.02,1.,r)));}"}),i=Qt(new Cn(s,t),e,!1);return i.rotation.x=-Math.PI/2,i}const nl=23.2,Fu=28.8,Sn=160,Pi=27,bn=s=>Gt*s/Sn;function zs(s,t,e=0){const i=(nl-e)*Math.cos(t)*(1+.061*Math.sin(t));return A((Fu-e)*Math.sin(t),Math.cos(s)*i,Math.sin(s)*i)}function ky(s){const t=ye(487+s),e=[],i=[0];for(;i.at(-1)<Sn;)i.push(Math.min(Sn,i.at(-1)+1+Math.floor(5*t())));const n=i.map(()=>.248+.127*(t()-.5));n[n.length-1]=n[0];let a=0;for(let r=0;r<Sn;r++){r>=i[a+1]&&a++;const o=bn(r),c=Math.cos(o),d=it(n[a],n[a+1],(r-i[a])/(i[a+1]-i[a]))+.058*Math.sin(o*3+s)+.029*c+.034*(t()-.5),h=1-b(3,13,Math.abs(r-43));e[r]=it(.243,d,b(.4,5,Math.abs(r-Pi)))-.238*h}return e}function Uy(s,t){const e=s-Pi,i=1-b(e>0?17:9,e>0?22:14,Math.abs(e)),n=t?.079+.038*Math.sin(e*1.1+.8):.071+.046*Math.cos(e*.83+.1);return i*(n+.012*(1-b(0,3,Math.abs(e)))+.041*b(7,12,e))}const Nr=A(.79,0,.613).normalize();function zy(s,t,e,i){const n=s.getAttribute("position"),a=A(),r=i?A(32.6,0,41.18):A(30.46,0,42.54);let o=0;const c=1.16;for(let l=0;l<n.count;l++){a.fromBufferAttribute(n,l).applyQuaternion(e).add(t).sub(r);const d=a.dot(Nr),h=a.x*Nr.z-a.z*Nr.x;d<-5.81||Math.abs(h)>=c||(o=Math.max(o,Math.sqrt(c*c-h*h)-d))}return o}function By(s){const t=ye(3113+s),e=ky(s),i=(v,g)=>e[v%Sn]+(g?1:-1)*Uy(v,g),n=Fy(s),a=new Pe({color:16772566,roughness:.46,bumpMap:n.bumpMap,bumpScale:26e-6,vertexColors:!0,side:2}),r=new Pe({color:16774885,roughness:.91,side:2}),o=new Pe({color:5258028,roughness:.99,side:2});function c(v,g,m,y,x,_=!1){const S=bn(g),T=v.add(y.x-(x?.x??0),y.y-(x?.y??0),y.z-(x?.z??0),g/Sn,.5+m/Math.PI),M=A((Math.sin(m)-.061*Math.cos(m*2))*.806,Math.cos(S)*Math.cos(m),Math.sin(S)*Math.cos(m)).normalize(),w=ke(y.x*.31+s,y.z*.28+y.y*.12),R=_?.45:.34+.68*b(-.98,.52,M.y)+.044*w;return v.col.push(R,R*(_?.91:1),R*(_?.74:.987)),_&&M.negate(),v.normals.push(M.x,M.y,M.z),{n:T,normal:M,stain:w}}const l=new Me;for(let v=0;v<=Sn;v++)for(let g=0;g<=64;g++){const m=(g/64-.5)*Math.PI,{n:y}=c(l,v,m,zs(bn(v),m));v&&g&&l.quad(y-66,y-1,y,y-65)}const d=Qt(l.finish(),n);function h(v){const g=new Me,m=new Me,y=new Me,x=[];for(let w=0;w<=Sn;w++){const R=bn(w);for(let E=0;E<=36;E++){const F=it(i(w,v),(v?1:-1)*1.57078,E/36),N=zs(R,F),{n:G,normal:I,stain:U}=c(g,w,F,N),D=w/Sn,B=.5+F/Math.PI,P=N.clone().addScaledVector(I,-.39),k=ke(N.x*.77,N.z*.64+N.y*.42),z=Math.pow(.5+.5*Math.sin(35*R+3.27*U+F*2.57),4)*b(0,2,E)*(1-b(7,26,E));P.addScaledVector(I,-.19*z),m.add(P.x,P.y,P.z,D,B);const W=.235+.53*(1-E/36)**1.52+.13*U+.091*k-.098*z;if(m.col.push(W,W*(.83+.096*U),W*(.71+.081*k)),w&&E&&(g.quad(G-38,G-1,G,G-37,!v),m.quad(G-38,G-1,G,G-37,v)),!E){x.push(P);const X=y.add(N.x,N.y,N.z,0,0);y.add(P.x,P.y,P.z,0,0),w&&y.quad(X-2,X,X+1,X-1)}}}const _=new Le;_.add(Qt(g.finish(),n),Qt(m.finish(),a),Qt(y.finish(),r));const S=new Me,T=[];for(let w=0;w<17;w++){const R=(w%2?-1:1)*Math.floor(w*1.43);let E=bn(Pi+R),F=i(Pi+R,v);const N=(t()-.5)*.077,G=3+Math.floor(5*t());for(let I=0;I<=G;I++){const U=(.001+.004*(1-I/G))*t();for(const D of[-1,1]){const B=zs(E+D*U,F,-.042),P=S.add(B.x,B.y,B.z,0,0);D===1&&I&&S.quad(P-3,P-1,P,P-2)}F+=(v?1:-1)*(.007+.042*t()),E+=N+(t()-.5)*.069}T.push({at:w<3?0:.056*w,end:S.faces.length})}const M=Qt(S.finish(),o,!1);return _.add(M),{part:_,border:x,crack:M,marks:T}}const u=h(!1),f=h(!0),p=Gn.map(([v,g,m],y)=>{const x=new Me,_=zs(bn(Pi+(v+g)*.5),e[Pi+v]),S=6,T=2*(S+1);for(let G=Pi+v;G<=Pi+g;G++)for(let I=0;I<=S;I++){const U=it(i(G,!1)-.0012,i(G,!0)+.0012,I/S);for(const D of[!1,!0]){const B=zs(bn(G),U,D?.36:0),{n:P}=c(x,G,U,B,_,D);G>Pi+v&&I&&x.quad(P-T-2,P-2,P,P-T,D),G>Pi+v&&D&&(I===0||I===S)&&x.quad(P-T-1,P-T,P,P-1,I===S),(G===Pi+v||G===Pi+g)&&I&&D&&x.quad(P-3,P-2,P,P-1,G===Pi+g)}}const M=Qt(x.finish(),n),w=y%2?-1:1,R=A(4+w*(25+t()*14),.99+t()*.75,29+t()*17),E=(.51+t()*1.4)*w,F=new ze().setFromUnitVectors(_.clone().normalize(),A(.31*E,.86,t()-.5).normalize()),N=fo(nu(m)).base;return{shard:M,center:_,end:R,at:m,spin:E,flat:F,start:N,push:zy(M.geometry,R,F,s)}});return{base:u,cap:f,flakes:p,whole:d}}function td(s,t,e,i){const n=new ze().setFromEuler(s),a=A(0,-1,0).applyQuaternion(n.clone().invert()),r=Fu*a.x,o=nl*Math.hypot(a.y,a.z);let c=Math.atan2(r,o);for(let d=0;d<3;d++){const h=r*Math.cos(c)-o*Math.sin(c)+.061*o*Math.cos(2*c),u=r*Math.sin(c)+o*Math.cos(c)+.122*o*Math.sin(2*c);c+=h/Math.max(1,u)}c=i?Math.max(.173,c):Math.min(.285,c);const l=r*Math.sin(c)+o*Math.cos(c)*(1+.061*Math.sin(c));return{position:A(t,l+.84,e),rotation:n}}function fo(s,t=0,e=0){const i=s?.t??0,n=s?.open??0,a=s?.release??0,r=s?.effort??0,o=s?.tick??e,c=.024+.38*t+.052*o+.057*r+.028*(s?.quiver??0),l=.017+.071*t+.014*o-.041*r,d=s?.scramble??0,h=s?.settle??0,u=.072*d-.051*h,f=td(new Ci(c-.091*a,.11*a,l+.223*n+.24*a+u,"YXZ"),-5.2*n-5.3*a-2.3*d-1.6*h,7.1*t-2.4*a,!1),p=Math.max(0,i-iu),v=b(.035,.617,p),g=p<=.5?0:.22*Math.sin((p-.5)*14)*Math.exp(-4.8*(p-.5)),m=it(n,1.237,v)+.27*Yt(p,.19,.493,.53,.796)+g,y=a*.352+.052*n,x=td(new Ci(c+.32*a,y,l-m,"YXZ"),nl*Math.sin(m)+6.95*(1-Math.cos(m))+2.44*n+21.4*a,7.1*t-2.7*n-15.1*a,!0),_=zs(bn(Pi),.243).applyQuaternion(f.rotation).add(f.position);return m<.18&&(x.position.y=it(f.position.y,x.position.y,b(0,.18,m))),{base:f,cap:x,tooth:_}}function Oy(s,t,e,i,n){const r=new Me;for(let g=0;g<=8;g++)for(const m of[0,1]){const y=r.add(g,m,0,g/8,m),x=g/8,_=.86-.27*Math.sin(Math.PI*x);r.col.push(_,_*.83,_*.67),g&&m&&r.quad(y-3,y-2,y,y-1)}const o=r.finish(),c=Qt(o,new Pe({vertexColors:!0,side:2,roughness:.35,transparent:!0,opacity:.67,depthWrite:!1}),!1);c.frustumCulled=!1;const l=o.getAttribute("position"),d=A(0,-Math.cos(e),-Math.sin(e)),h=A().crossVectors(d,A(1,0,0)),u=A(),f=A(),p=A();return{film:c,update:(g,m,y)=>{const x=b(i,i+.128,g.t);u.copy(s).applyQuaternion(m.rotation).add(m.position),f.copy(t).applyQuaternion(y.rotation).add(y.position);const _=u.clone().addScaledVector(d,3.1).add(A(.8,-.97,.64));f.lerp(_,x);for(let S=0;S<=8;S++){const T=S/8,M=4*T*(1-T),w=Math.min(1,u.distanceTo(f)/16),R=n*(1-(.53+.32*w)*M)*(1-.81*x*T);for(const E of[0,1])p.lerpVectors(u,f,T).addScaledVector(d,(2.2-1.8*w)*M).addScaledVector(h,R*(E-.5)+M*.28*Math.sin(5*T+e)),p.y-=.53*M,l.setXYZ(S*2+E,p.x,p.y,p.z)}l.needsUpdate=!0,o.computeVertexNormals()}}}class ed{constructor(t){this.i=t,this.root.scale.setScalar(.001);const{base:e,cap:i,flakes:n}=this.parts=By(t);this.threads=[[9,4.62,2.19],[22,5.986,.41],[36,6.26,.72],[44,7.47,1.29],[58,7.75,.38],[138,7.56,2.73]].map(([a,r,o])=>Oy(e.border[a],i.border[a],bn(a),r,o)),this.root.add(this.parts.whole,e.part,i.part,...n.map(a=>a.shard),...this.threads.map(a=>a.film))}i;root=new Le;parts;threads;pose(t,e,i=!1,n=0){const{base:a,cap:r,flakes:o}=this.parts,c=i?Yt(t%6.35,1.8,1.87,1.9,2.21)+Yt(t%6.35,2.27,2.38,2.45,2.88):0,l=fo(e,n,c),d=e?.open??0,{whole:h}=this.parts;h.visible=!e&&!i,h.position.copy(l.base.position),h.quaternion.copy(l.base.rotation);for(const u of[a,r]){const f=u===a?l.base:l.cap;u.part.visible=!h.visible,u.part.position.copy(f.position),u.part.quaternion.copy(f.rotation);const p=e?.breach??0;let v=0;for(const g of u.marks)p>=g.at&&(v=g.end);u.crack.visible=!!e||i,u.crack.geometry.setDrawRange(0,v)}for(const u of this.threads)u.film.visible=!!e&&d>.006,u.film.visible&&u.update(e,l.base,l.cap);for(const[u,f]of o.entries()){const{shard:p,at:v,center:g,end:m,spin:y}=f;if(p.visible=!h.visible&&u>0,!p.visible)continue;const x=e?e.t-v:-1,_=Math.max(0,x),S=x<0?l.base:f.start;p.position.copy(g).applyQuaternion(S.rotation).add(S.position),p.quaternion.copy(S.rotation);const T=$(_/(.144+.024*(u%4))),M=p.position.y;p.position.lerp(m,1-(1-T)**1.38),p.position.y=it(M,m.y,T*T)+4.3*T*(1-T);const w=Math.max(0,_-(.144+.024*(u%4))),R=Math.sin(Math.min(Math.PI,w*36))*Math.exp(-w*16);if(p.position.y+=1.2*R,p.quaternion.slerp(f.flat,T),p.rotateX(Math.sin(T*Math.PI)*y+.35*R),p.rotateZ(y*T*(1-T)*1.43),e&&f.push&&e.settle>0){const E=Math.max(0,f.push-6.51*(1-e.settle)),F=E/f.push;p.position.addScaledVector(Nr,E),p.position.y+=.43*Math.sin(F*Math.PI),p.rotateY(.18*F*y)}}return l}}const id=`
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
`,nd=`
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
`,Gy=A(1,1,1);class Hy{fromWorld={value:new Vt};toCup={value:new Vt};toCap={value:new Vt};closed={value:A()};wet={value:0};bind(t){const e=new Map;t.traverse(i=>{if(!(i instanceof Oe)||!(i.material instanceof Pe))return;const n=i.material,a=e.get(n);if(a){i.customDepthMaterial=a;return}const r={fromWorld:this.fromWorld,toCup:this.toCup,toCap:this.toCap,closed:this.closed},o=n.onBeforeCompile,c=n.customProgramCacheKey();n.customProgramCacheKey=()=>c+"-inShell",n.onBeforeCompile=(h,u)=>{o.call(n,h,u),Object.assign(h.uniforms,r),h.vertexShader=id+h.vertexShader.replace("#include <project_vertex>",nd),h.fragmentShader=`varying float shelter;
`+h.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=shelter;
#include <opaque_fragment>`)};const l=new Oc({depthPacking:3201,side:n.side}),d=i.geometry.hasAttribute("loosen");l.customProgramCacheKey=()=>d?"down-wet":"down-bare",l.onBeforeCompile=h=>{Object.assign(h.uniforms,r,{dampDown:this.wet}),h.vertexShader=id+h.vertexShader.replace("#include <project_vertex>",nd),d&&(h.vertexShader=`attribute vec3 loosen;uniform float dampDown;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed-=loosen*dampDown;`))},i.customDepthMaterial=l,e.set(n,l)})}update(t,e,i){if(this.wet.value=e,this.closed.value.x=i?1:0,!i)return;t.updateWorldMatrix(!0,!1),this.fromWorld.value.copy(t.matrixWorld).invert();const{base:n,cap:a}=fo(i),r=(o,c)=>o.compose(c.position,c.rotation,Gy).invert();r(this.toCup.value,n),r(this.toCap.value,a),this.closed.value.y=1-b(1.84,3.44,i.t),this.closed.value.z=1-b(7.73,8.26,i.t)}}const sd=new Map;function Vy(s,t){const e=s==="head",i=s==="wing",n=(e?2:i?4:0)+t,a=sd.get(n);if(a)return a;const r=ye(19+t*233+(e?922:0)),o=new Me,c=g=>{const m=e?1-.114*g.z*g.z+.064*g.y:1-.096*g.z;if(i){const x=1.02-.31*g.z,_=g.clone().multiply(A(3.88*x,6.1*x,10.35));return _.y+=.83*g.z+.83*Math.cos(g.z*3.2)-2.17*b(.12,.95,g.z),_.x+=(t?-.9:.9)*Math.sin(g.z*3.52),_}const y=g.clone().multiply(e?A(13.4*m,12.7,13.1):A(15.2*m,14.1*m,21.5));if(e){y.z+=.85*g.y,y.y-=1.53*Math.max(0,g.z);const x=Math.hypot((Math.abs(g.x)-.58)*1.04,(g.y-.087)*1.37);y.addScaledVector(g,.77*(1-b(.044,.43,x))*b(.42,.73,g.z))}else y.y+=2.57*g.z+.62*Math.sin(g.x*4);return y},l=g=>{const m=e?Math.hypot((Math.abs(g.x)-.58)*1.2,(g.y-.08)*1.22)+b(.69,.15,g.z):1,y=b(.189,.488,m),x=e?b(.12,.46,Math.abs(g.x)+Math.abs(g.y+.16)*.58+b(.9,.7,g.z)):1;return Math.min(y,x)};function d(g,m,y,x,_=0){const S=o.add(g.x,g.y,g.z,y,_);return o.normals.push(m.x,m.y,m.z),o.col.push(x,x,x),S}const h=(g,m)=>A(Math.sin(g)*Math.cos(m),Math.sin(m),Math.cos(g)*Math.cos(m));for(let g=0;g<=44;g++)for(let m=0;m<=64;m++){const y=h(m*Gt/64,(g/44-.5)*Math.PI),x=c(y),_=d(x,y,l(y),.94+.12*r());g&&m&&o.quad(_-66,_-65,_,_-1)}const u=o.pos.length,f=[];for(let g=0;g<(e?4500:i?804:4900);g++){const m=h(Gt*r(),Math.asin(2*r()-1)),y=c(m),x=l(m);if(x<.05||m.y<-.89||r()>x*.97)continue;const _=A(m.z,.07,-m.x).normalize(),S=A().crossVectors(m,_).normalize(),T=.52+.47*r(),M=r()>.89,w=(e?4.75:i?2.62:5.5)*(.31+.68*r()+.15*ke(m.x*10,m.y*10))*x*(M?1.45:1),R=A(-m.x*.33,-.82,-.46-.67*m.y).addScaledVector(m,m.x*m.x*.33+.82*m.y+m.z*(.46+.67*m.y)).normalize(),E=ke(4*m.x+3.7*m.z+t,4.1*m.y-2.4*m.x)-.5,F=.61*Math.sin(26*m.x+7*m.y+19*m.z+E*12)+E,N=b(.16,.75,T+E*.68),G=(r()-.5)*.68-.35*m.x,I=(.25+.51*r())*(e?.91:1.1);for(let U=0;U<(M?2:3);U++){const D=(r()-.5)*.64,B=(M?.057:.202)*(.46+.63*r()),P=y.clone().addScaledVector(_,D).addScaledVector(m,-.15);for(let k=0;k<=3;k++){const z=k/3,W=z*(1.15-.62*z),X=P.clone().addScaledVector(m,w*W);X.y-=z*z*w*(.65-.49*Math.max(0,m.y)),X.z-=z*z*w*(.29+Math.max(0,m.z)*.34),X.addScaledVector(_,(G*w+.18*D)*z*z),X.addScaledVector(S,-z*.63*w*Math.max(0,m.y));const nt=m.clone().addScaledVector(R,(i?.193:.158)*w*z).addScaledVector(_,(.63*G*w*z*z+F*(1.29*z+.47*Math.sin(z*4.4))+.39*Math.sin(4*z+G*7)+.47*ke(m.x*3+4*z,m.z*6)+D*(1-z))*(i?.1:.077)).normalize(),H=c(nt).addScaledVector(nt,-.139+(.15+.23*N)*z+w*(.023+.13*N)*Math.sin(z*2.69));H.addScaledVector(_,D*.46*(1-z));const K=X.clone().addScaledVector(m,z*.43*w).addScaledVector(_,D*z*I*2.4),lt=m.clone().multiplyScalar(.88).addScaledVector(_,G*z*.78).normalize(),ot=B*(1.09-.95*z);for(const at of[-1,1]){const dt=K.clone().addScaledVector(_,ot*at),ft=d(dt,lt,x,T*(.67+.43*z),.5+.5*z),rt=H.clone().addScaledVector(_,ot*at*(1.045-.62*z));f.push(dt.x-rt.x,dt.y-rt.y,dt.z-rt.z),at===1&&k&&o.quad(ft-3,ft-1,ft,ft-2)}}}}const p=o.finish(),v=new Float32Array(o.pos.length);return v.set(f,u),p.setAttribute("loosen",new We(v,3)),i&&Wy(p),sd.set(n,p),p}function Wy(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=A(0,.63,.92),n=A(),a=A(),r=new ze;s.morphTargetsRelative=!0,s.morphAttributes.position=[],s.morphAttributes.normal=[];for(const o of[.51,-.31]){const c=new Float32Array(t.count*3),l=new Float32Array(t.count*3);for(let d=0;d<t.count;d++){a.fromBufferAttribute(t,d);const h=b(-.81,6.78,a.z)*o;h&&(r.setFromEuler(new Ci(h,-.19*h,-.31*h)),a.sub(i),n.copy(a).applyQuaternion(r).sub(a).toArray(c,d*3),a.fromBufferAttribute(e,d),n.copy(a).applyQuaternion(r).sub(a).toArray(l,d*3))}s.morphAttributes.position.push(new We(c,3)),s.morphAttributes.normal.push(new We(l,3))}}function Qo(s,t,e,i,n){const a=Vy(t,e),r=new Pe({vertexColors:!0,roughness:.94,side:2});return t==="wing"&&r.color.setRGB(.87,.799,.74),r.onBeforeCompile=o=>{Object.assign(o.uniforms,{moisture:i,ageDays:n,fuzz:{value:s.maps.down},face:{value:t==="head"?1:0}});const c=`varying vec3 p0; varying vec2 fur;uniform float moisture,ageDays;
`;o.vertexShader=c+`attribute vec3 loosen;
`+o.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    transformed-=loosen*moisture;
    p0=transformed;fur=uv;`),o.fragmentShader=c+`uniform sampler2D fuzz; uniform float face;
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
    `)},Qt(a,r)}function ad(s){const t=new Me,e=s?68:24,i=s?51:24,n=r=>2.51*Math.sin(r*2.72)-4.24*r**3,a=r=>.042+Math.pow(1-r,.57);for(let r=0;r<=i;r++){const o=r/i,c=(s?3.87:3.22)*a(o),l=$((6.01*Math.min(.74,o)-.15)/7.31),d=n(l)-.84*3.87*a(l),h=s?n(o):it(-.94*o-.46,d+.51+.42*(1-o)+.15*b(.72,1,o),b(.12,.39,o));for(let u=0;u<=e;u++){const f=Gt*u/e-Math.PI/2,p=Math.sin(f),v=Math.hypot((o-.394)/.1,(p-.247+.27*(o-.34))/.154),g=s?1-b(.52,1.14,v):0,m=s?Math.exp(-13*(v-1.18)**2):0,y=s?(1-b(.22,.58,o))*b(-.86,.08,p):0,x=c-.61*g+.13*m+.23*y,_=h+p*x*(s?.84:.35),S=t.add(x*Math.cos(f),_,(s?7.31:6.01)*o,o,u/e),M=(.031+.072*o**2+.081*(1-b(.05,.53,o))+.098*y+.049*m)*(1-.98*g)*(.89+.19*ke(o*62,p*13)),w=s?0:b(.27,.69,p)*(1-b(.69,.89,o));t.col.push(it(M*(.936+.16*y+.15*o),.227,w),it(M,.061,w),it(M*(1.101-.26*o),.045,w)),r&&u&&t.quad(S-e-2,S-e-1,S,S-1)}}return Qt(t.finish(),new Pe({vertexColors:!0,side:2,roughness:.37}))}class rd{constructor(t,e,i){this.i=i;const n=new Pe({color:12945012,roughness:.54}),a=new Pe({color:14139801,roughness:.55});this.torso.add(Qo(t,"body",i,this.wet,this.days)),this.skull.add(Qo(t,"head",i,this.wet,this.days));const r=ad(!0);r.position.set(0,-4.2,10.5),this.gape.position.set(0,-4.4,10.35),this.tooth=Qt(pe([A(0,0,-.395),A(-.012,.07,-.16),A(-.029,.16,.17),A(-.064,.224,.52)],.584,.022,15,1,.074).scale(1.05,1.49,1),a),this.tooth.position.set(.06,-3.88,16.85),this.skull.add(r,this.gape,this.tooth);const o=Qo(t,"wing",i,this.wet,this.days);for(const c of[-1,1]){const l=new Le,d=.645*c;l.rotation.y=d,l.position.set(c*7.37,.04,10.36);const h=yy(e,this.closed);this.eyes.push(h),l.add(h),this.skull.add(l);const u=c<0?o:o.clone();u.position.set(c*13.2,.9,0),this.stubs.push(u),this.torso.add(u);const f=new Le;f.position.set(c*8.21,-6.02,-5.7),f.add(Qt(pe([A(),A(c*3,-3.7,-1.2),A(c*5.3,-5.3,5.51)],2.63,1.56,10),n));for(let p=0;p<4;p++){const v=(p-1.51)*2.81,g=A(c*(6+v),-6,10.38-Math.abs(v)*.46),m=A(c*5.3,-5.3,5.51);f.add(Qt(pe([m,A(c*(5.4+v*.42),-6.6,8.15),g],.86,.53,7),n)),f.add(Qt(pe([g,g.clone().add(A(0,-.09,.95)),g.clone().add(A(0,-.71,1.43))],.51,.06,7),a))}this.torso.add(f),this.legs.push(f)}this.root.add(this.torso,this.skull),this.cradle.bind(this.root)}i;root=new Le;torso=new Le;cradle=new Hy;skull=new Le;legs=[];stubs=[];eyes=[];closed={value:1};gape=ad(!1);tooth;wet={value:0};days={value:0};beak=A();inside=A();emerge(t){const{t:e,roll:i,brace:n,thrust:a,strain:r,effort:o,breath:c,quiver:l,shoulder:d,rest:h,scramble:u,settle:f,peep:p,tryLift:v}=t,g=this.i===1,m=fo(t),y=.46*u+.78*a,x=.29*d+.43*n+.72*r,_=b(5.89,8.57,e),S=b(7.64,9.44,e),T=Yt(e,8.41,8.81,8.91,9.4),M=.085*Math.sin(4.63*e+.56)*u;this.torso.position.set(-6.51+1.18*o+2.2*_+4.27*S+7.37*b(8.36,9.27,e)+4.74*f,21.37+.39*c+1.64*x+1.43*a-2.89*S-4.11*f+1.04*T,-1.61+1.2*x+3.84*_+6.65*S+5.62*f+.41*c*h),this.torso.rotation.set(-.065+.24*x-.13*a+.32*T-.13*h,1.41-.13*x-.38*_-.27*S-.16*f+M,-.046-.18*r-.26*a-.16*i+.29*h+.17*u+.044*c*h,"YXZ"),this.torso.scale.set(.921+.079*S+.009*c,.924+.057*S+.022*c+.035*o,.783+.082*_+.135*f);const w=this.skull,R=b(2.04,3.6,e),E=b(5.87,7.85,e),F=b(7.84,8.55,e),N=b(8.49,9.18,e),G=Yt(e,8.87,9.17,9.26,9.62),I=(g?1:-1)*.09,U=.034*c+.029*l;w.scale.set(.93,.911,.94),w.rotation.set(-.592+.34*R+.23*E-.092*a+.17*F+.21*N+.052*G-.28*v+U,-.151-.55*R+.57*E+.54*F+.36*N+I*N+.057*u,.071+.79*R+.25*n-.23*r-.92*E-.48*N+.09*f+.13*v+.14*Yt(e,14.39,14.78,15.18,15.74)+M,"YXZ");const D=m.tooth.clone(),B=D.clone().sub(m.base.position).normalize();D.addScaledVector(B,-1.26+2.19*t.tick+1.07*d+.27*c);const P=this.tooth.position.clone().multiply(w.scale).applyQuaternion(w.quaternion);w.position.copy(D).sub(P);const k=A(10.12+1.51*x+1.07*a+3.81*E+4.82*F+5.3*f+1.26*u,26.37+1.51*x+1.35*a-1.38*E-4.94*F-7.57*N-.88*G+4.91*v+1.53*u+.31*c+.24*l,3.2+1.38*x+2.12*a+6.8*E+11.35*F+4.37*i+4.4*f+.42*h*c);w.position.lerp(k,R),this.torso.updateMatrix();for(const z of[0,1]){const W=z?1:-1,X=z?Yt(e,7.24,7.71,7.92,8.39)+.54*T:Yt(e,8.11,8.67,8.73,9.32)+.82*Yt(e,9.65,10.09,10.21,10.67),nt=this.legs[z];nt.position.set(W*(4.1+2.04*S),-5.6,-5.77-2.1*X),nt.rotation.set(.43-.31*S-.33*X+.081*l,W*(.038+.19*X),W*(-.47+.28*S+.22*X-.148*o));const H=this.stubs[z],K=b(4.23,4.89,e)*(1-b(8.14,9.66,e)),lt=K*(.74+.249*r+.092*n+.166*a),ot=z===0?lt:0,at=z?.33+.42*X-.24*u:.26+.32*K+.23*h-.92*n-1.34*r-1.24*a+.23*Yt(e,6.37,6.78,7.19,7.48)+.31*Yt(e,7.81,8.23,8.42,8.96)-.73*u;if(this.flexWing(z,at+.047*l),H.position.set(W*(12.14+2.14*i+1.67*ot),.61+2.26*x+.67*X-1.94*h,.57+8.42*ot+3.93*i),H.rotation.set(-.17+.52*ot+.18*X-.21*h,W*(.08+.86*ot+.49*y-.47*h),W*(-.23-.28*ot+.13*u+.076*l),"YXZ"),H.scale.set(1,1,1),!z){const dt=b(3.74,4.44,e)*(1-b(8.41,10.18,e)),ft=b(4.11,4.77,e)+.46*r+.52*a,rt=A(1.67+1.2*x+2.68*E+4.72*i,22.04+1.37*x-1.11*ft-5.61*i+.42*l,11.34+7.13*ft+1.26*E+2.76*i-1.11*Yt(e,4.84,5.16,5.51,5.88)),yt=new ze().setFromEuler(new Ci(.18+.16*n-.61*r+.28*_,-.35-.32*r-.45*a+.17*i,-.24-.42*_+.067*l,"YXZ"));H.position.lerp(rt.applyMatrix4(this.torso.matrix.clone().invert()),dt),H.quaternion.slerp(this.torso.quaternion.clone().invert().multiply(yt),dt),H.scale.set(1-.23*dt,1-.31*dt,1+.044*dt)}}return .05*o+.097*u+.5*p+.123*t.tick}flexWing(t,e){const i=this.stubs[t].morphTargetInfluences;i[0]=$(e),i[1]=$(-e)}restOn(t){t.load(this.root,this.torso.position,26,14),t.load(this.root,this.skull.position,21,12)}pose(t,e,i=0,n,a=0){const r=this.i,o=e+r*2.15;this.days.value=t,this.wet.value=n?.997-.062*n.settle:0;const c=(.001+t*125e-6+b(0,7,t)*47e-5)*(1-r*.028);this.root.scale.setScalar(n?.t!==void 0?.001:c);let l;if(n)l=Math.max(this.emerge(n),a*.52),r&&(this.root.scale.x*=-1);else{const h=b(1.5,12.4,t),u=b(4,17,t),f=o%6.7,p=Math.sin(o*5.04+.4*Math.sin(o*2.1)),v=Yt(f,.21,.58,.75,1.72)+.42*Yt(f,4.03,4.27,4.58,5.21),g=Yt(f,1.98,2.09,2.12,2.39),m=Math.max(v*.48,i,a*.52);this.torso.position.set(.57*p,13.58+1.2*h+.45*p+1.67*m,-5.15+1.2*m),this.torso.rotation.set(-.098-.25*h-.15*m,-.08+.08*v,(.06*p+.15*g)*(r?-1:1),"YXZ"),this.torso.scale.set(1+.015*p,1+.028*p+.14*h,1);const y=6.9+h*3.2,x=1-b(0,7,t);this.skull.scale.set(1-.077*x,1-.114*x,1-.059*x),this.skull.position.set((r?1:-1)*(1.81-1.5*h)+.83*Math.sin(o*3.53)*m,16.6+u*11.5+y*m+.49*p+3.8*h,12.78-4.83*h+m*2.37);const _=(r?1:-1)*(.143+.31*v)+.037*Math.sin(o*3.24)+.31*g;this.skull.rotation.set(.29-.15*h-.49*m-.46*i+.037*p,_,(r?1:-1)*(.22-.161*h)+.18*v+.05*Math.sin(o*4.52),"YXZ"),l=Math.max(i,.28*v+.13*g,.63*a);for(const S of[0,1]){const T=S?1:-1;this.legs[S].position.set(T*(8.21-2.88*x),-6.02,-5.7),this.legs[S].rotation.set(.07+.14*g,.13*T,-T*(.107*g+.28*x)),this.flexWing(S,.28+.22*h-.43*m-.52*g),this.stubs[S].scale.setScalar(1),this.stubs[S].position.set(T*13.2,.9,0),this.stubs[S].rotation.set(-.18,.06*T,T*(-.16-.25*m-.106*g),"YXZ")}}this.gape.rotation.x=(n?.012:.061)+.96*l,this.tooth.visible=t<6;const d=1-Yt(o%(r?5.8:7.13),2.66,2.73,2.81,2.91);this.closed.value=1-d*b(8.2,12,t);for(const h of[0,1])this.eyes[h].visible=t>8.2;return this.skull.updateMatrix(),this.root.updateMatrix(),this.cradle.update(this.root,this.wet.value,n),this.beak.set(0,-4.3-l,17).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),this.inside.set(0,-4.6,7.4).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),$(l)}}const Bs=11.64;function Xy(s,t){const e=b(.72,2.69,t),i=b(2.34,3.03,t)*b(6.53,5.89,t),n=b(5.83,7.9,t),a=b(7.1,9.2,t),r=Dt(s.bird,s.courtship.wingmate);return{bearing:r+$t(-2.92-r)*n-.54*i+.055*Math.sin(t*1.46)-.17*a,stance:r+$t(-2.76-r)*n,pitch:.17-.63*i-.23*n-.26*a,bow:i*.22,walk:e,walkBearing:.309,settle:.28*a,eyelids:b(2.87,3.38,t)*b(6.19,5.51,t),resting:b(8.1,9.37,t),call:0,listening:!1}}function qy(s,t,e){const i=b(2.51,3.34,e)*b(6.16,5.48,e),n=b(2.33,3.21,e)*b(6.46,5.63,e),a=b(6.35,7.86,e),r=b(7.89,10.1,e),o=Dt(s.courtship.wingmate,s.bird),c=He(t.gazeBearing),l=(f,p,v)=>b(f,p,e)*b(v,p,e),d=l(3.18,3.57,3.84)+l(3.96,4.23,4.54)+l(4.85,5.21,5.61),h=t.eye.clone().add(A(-c.x*.065-.036+.01*Math.sin(3.1*e),.089-.014*d-.012*n,-c.z*.065-.014+.011*d)),u=Dt(s.courtship.wingmate,h);return{bearing:it(o+$t(u-o)*n,2.72,a)-.13*r,stance:it(o,2.34,a),pitch:-.32-.68*n+.096*d+.22*a-.26*r,bow:n*.43,settle:n*.23+r*.53,touch:{point:h,weight:i},gape:d*.36,eyelids:n*d*.49,resting:b(8.72,10.49,e),call:0,listening:!1}}const Nu=s=>A(s?-.028:.026,0,s?.02:.047),ku=s=>s?.name==="hatch"?s.time:s?.name==="siblings"?Wc(s.time,!0):-1;class Uu{group=new Le;chicks;eggs;bedding;constructor(t,e){this.eggs=[new ed(0),new ed(1)],this.chicks=[new rd(t,e,0),new rd(t,e,1)],this.bedding=new Py(t),this.group.add(this.bedding.object,...this.eggs.map(i=>i.root),...this.chicks.map(i=>i.root))}pose(t,e,i,n,a,r,o,c=0){this.bedding.clear();const l=ku(o);for(const d of[0,1]){const h=this.eggs[d],u=this.chicks[d],f=l>=0&&(o?.name==="hatch"?d===0:d===1),p=o?.name==="siblings"&&o.time>=Vc,v=f&&!p,g=d?-1:1,m=Nu(d),y=b(0,16,t[d]),x=v?nu(l,!!d):void 0;if(h.root.visible=d>=e||v,h.root.visible){h.root.position.copy(m),h.root.rotation.y=d?.27:-.154,h.root.scale.x=.001*g;const{base:_,cap:S}=h.pose(i,x,v||d===e,d===0?r:0);h.root.updateMatrix(),this.bedding.load(h.root,_.position,35,24),this.bedding.load(h.root,S.position,31,25)}u.root.visible=d<e||v,u.root.visible&&(v?(u.root.position.copy(m),u.root.rotation.copy(h.root.rotation)):(u.root.position.set(g*(.028+y*.056),.0015,.033+g*.011+y*.017),u.root.rotation.set(0,g*(.38-.74*b(2,8,t[d]))+.24*Math.sin(i*.31+d),0)),u.pose(t[d],i,d===a?n:0,x,d===Math.max(0,e-1)?c:0),u.restOn(this.bedding))}}}class Yy{constructor(t,e){this.a=t,this.m=e,this.mate=new il(t,e,!0),this.portion=wc(),this.group.add(this.mate.group,this.shadow,this.portion)}a;m;group=new Le;mate;brood;adult=new ea;portion;delivery;drop;held=A();grip=0;heading=0;shadow=Ny(.38,.35);last=null;meal=-50;share=0;received=!1;update(t,e,i,n){const a=t.air.time,r=t.brood;this.delivery=void 0;const o=t.courtship;if(this.group.visible=!!o?.found||r.attended&&(!!n||Et(t.bird,r.nest.cup)<88),!this.group.visible)return;const c=ee(r.nest.floor);if(this.shadow.position.copy(c).add(A(-.068,.004,-.085)),t!==this.last&&(this.mate.resetPose(),this.last=t,this.received=!1,this.drop=void 0,this.meal=-50),this.brood&&(this.brood.group.visible=r.attended&&n?.name!=="loss"),o){const rt=o.wingmate,yt=Dt(rt,t.bird);if(this.portion.visible=this.shadow.visible=!1,this.mate.group.visible=!0,n?.name==="opening"&&n.time<0){this.mate.update(rt,t.air,qy(t,e,n.time+Bs),i);return}const Pt=t.voices.pulse("answer",a),At=b(.34,.72,a-o.heard)*(1-b(1.46,1.79,a-o.heard)),Ft=Math.max(At,Yt((a-o.launched)%8.61,3.08,3.51,4.08,4.52)),Bt=o.visit?rt.flying?rt.heading+rt.bank*.47:.18:rt.flying?rt.heading+$($t(yt-rt.heading),-1.6,1.6)*Ft:yt,Ot=o.chapter==="duet"&&!t.feeding?b(1.23,1.67,a-o.heard):0,jt=t.feeding?t.offering*us:-1,qt=Yt(jt,1.68,2.31,2.64,3.04),he=r.servingPrey==="rabbit",Se=he?0:Yt(jt,2.91,3.39,3.64,4.14),me=he?Yt(jt,2.48,3.13,3.97,4.37):0,Ie=he?Yt(jt,3.32,3.68,3.93,4.28):0,Y=!rt.flying&&t.home?.32*Yt(a-o.heard,1.74,2.43,2.72,3.17)+qt*.59+me*.62+Ie*.15:0,Ke=c.clone().add(A(.167,.134,-.172));t.feeding&&r.servingPrey&&(this.delivery={kind:r.servingPrey,age:jt,spot:Ke,fromCache:!1,pull:Ie});const Ae=e.bill.clone().lerp(Ke.clone().add(A(0,.079-.015*Ie,0)),he?b(2.56,3.28,jt):0),fe=yt+$t(Dt(rt,Ae)-yt)*Math.max(qt,me);this.mate.update(rt,t.air,{bearing:t.feeding?fe:it(Bt,.19,Ot),stance:o.visit?rt.heading:it(yt,1.04,Ot),touch:t.feeding?{point:Ae,weight:Math.max(qt,me)}:void 0,gulp:Se,settle:me*.53,gape:.63*qt+.47*Ie+.51*Se,pitch:rt.flying?rt.gamma*.75-.074-.14*Ft:t.home?-.26-.49*Y+Se*.72-me*.55:-.12,call:Pt,display:t.voices.display("answer",a),bow:Y,listening:!rt.flying&&a-o.heard<1.75,eyelids:Y*.81+Se*.64},i);return}const d=this.adult,h=this.mate,u=r.young.map(rt=>rt.age);t.air.skipping&&(this.meal=-50);const f=!t.air.skipping&&r.serving>0;f&&(!this.received||Math.abs(a-r.mealProgress*us-this.meal)>.08)&&(this.meal=a-r.mealProgress*us,this.share=(r.served+1)%Math.max(1,r.hatched),this.drop=void 0),t.feeding?(this.grip=b(.122,.173,t.offering),this.held.copy(e.catchPoint).lerp(e.bill,this.grip),this.heading=t.bird.heading):this.received&&r.servingPrey&&a-this.meal<2.35&&(this.drop={from:this.held.clone(),at:a,held:this.grip,heading:this.heading},this.meal=a-.72),this.received=f;const p=a-this.meal,v=p>5.51&&r.hatched===2?1:0,g=p-v*2.13,m=!r.servingPrey||!!this.drop,y=m?Yt(p,.73,1.48,1.86,2.76):0,x=t.feeding?Yt(p,1.21,2.34,2.67,3.52):0,_=r.hatched?Yt(g,3.74,4.49,4.84,5.47):0,S=v?1-this.share:this.share,T=n?.name==="opening",M=n?.name==="loss",w=ku(n),R=n?.name==="hatch"?Yt(a,13.07,14.67,15.14,17.11):0,E=n?.name==="siblings"?b(Vc+.33,13.25,a):0,F=r.hatched===0?Yt(T?a:a%21,8.08,9.61,10.17,11.55):0,N=t.encounters.alert?1:0,G=T?Yt(a,4.9,7.47,12.44,15.63):w>=0?1-.79*E:Math.max(Yt(a%17,1.65,3.59,8.75,10.75),Yt(p,.39,2.25,7.32,9.03)),I=r.hatched?0:Yt(T?a:a%21,9.43,10.21,11.17,14.97);if(this.portion.visible=!!r.hatched&&g>=3.794&&g<4.91,M){this.shadow.visible=!1,h.group.visible=a<12.58;const rt=hv(d,a,t.voices.pulse("answer",a),r.nest.drop);a<4.81&&(d.heading=.61,rt.bearing=2.03-.72*b(.2,.66,a)-.44*b(4.16,4.7,a),rt.pitch=-.31+.26*b(1.2,1.56,a)),h.update(d,t.air,{...rt,display:t.voices.display("answer",a)},i);return}this.brood||(this.brood=new Uu(this.a,this.m),this.group.add(this.brood.group)),this.brood.group.position.copy(c),this.brood.pose(u,r.hatched,a,_,S,I,n,t.voices.pulse("hatchling",a)),this.shadow.visible=!0,h.group.visible=!0;const U=Math.max(t.voices.pulse("answer",a),t.voices.pulse("alarm",a),.37*t.voices.pulse("chitter",a)),D=Math.max(u[0],u[1]),B=b(3,16,D),P=$(1-.59*G-.37*B-.31*N-.12*U+.22*t.air.rain),k=2.31;d.x=c.x-.088-.014*B+.065*y,d.z=c.z-.127-.039*B+.068*y-(n?.name==="siblings"?.052*(1-E):0),d.y=c.y+.251,d.heading=k,d.mode="perch",d.bank=d.pitch=d.beating=d.spread=0,d.spread=N*.35*(.91+.07*Math.sin(a*8));const z=Yt(a%12,2.15,2.41,4.21,4.6),W=Yt(a%12,6.53,6.91,8.41,9.06);let X=2.69-.91*z+.53*W,nt=-.16-.44*W+.046*Math.sin(a*1.4);T&&(X=2.38-.76*b(1.05,1.54,a)+.84*b(5.39,5.87,a)+.45*b(12.21,12.63,a),nt=-.19+.24*b(1.15,1.47,a)-.53*b(5.8,6.42,a)),w>=0&&(X=2.43-.26*b(8.12,8.8,w),nt=-.87+.28*Yt(w,11.39,11.91,12.88,13.8)),E&&(X+=.63*E,nt+=.66*E),N&&(X=-2.7,nt=-.48);const H=r.hatched?Yt(g,3.35,3.72,3.92,4.34):0,K=r.servingPrey??"vole";if(p>=0&&p<7.8){const rt=c.clone().add(A(.054,.008+Wa[K]*.41,.105));this.delivery={kind:K,spot:rt,pull:H,age:p,fromCache:m,drop:this.drop}}const lt=r.hatched||K==="rabbit"?Yt(p,2.692,3.041,3.349,3.731):0,ot=Math.max(F,_,H,R,y,lt*.58),at=F>0?c.clone().add(Nu(0)).add(A(-.006,.0466,.001+I*.007)):c.clone().add(this.brood.chicks[S].beak).add(A(0,.003,0));H>0&&at.lerp(this.delivery?.spot??c.clone().add(A(.036,.025,-.032)),H),R>0&&at.copy(c).add(A(.0427,.0261+81e-5*Math.cos(a*14),.0796)),y>0&&at.lerp(ee(r.nest.food(r.cache)),y),lt>0&&this.delivery&&at.lerp(this.delivery.spot.clone().add(A(0,K==="rabbit"?.126:.072,0)),lt),x>0&&at.lerp(e.bill,x);const dt=Math.max(ot,x,lt),ft=Math.atan2(at.x-d.x,d.z-at.z);if(X+=$t(ft-X)*dt,nt=it(nt,-1.19,ot),nt=it(nt,-.32,x),h.update(d,t.air,{bearing:X,stance:k,pitch:nt,call:U,display:t.voices.display("answer",a),listening:!1,settle:it(P,.75,ot),bow:.72*ot+.46*x,touch:{point:at,weight:dt},gape:.54*Math.max(x,_,H,y),gulp:r.hatched?0:Yt(p,3.04,3.43,3.67,4.14),eyelids:.62*F+.45*H+.94*R},i),this.portion.visible){this.portion.position.copy(h.bill);const rt=this.brood.chicks[S],yt=b(4.59,4.91,g);this.portion.position.lerp(c.clone().add(rt.beak),b(4.51,4.64,g)),this.portion.position.lerp(c.clone().add(rt.inside),yt),this.portion.rotation.set(.48+.69*yt,0,.28),this.portion.scale.setScalar(.49)}}}const Ye=new Oi,_r=new Z,od=new re,cd=new re,ld=new re;class $y{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){const t=this.indexAttribute,e=this.positionAttribute,i=this.weightAttribute,n=t?t.count/3:e.count/3,a=new Float32Array(n);for(let c=0;c<n;c++){let l=1,d=3*c,h=3*c+1,u=3*c+2;t&&(d=t.getX(d),h=t.getX(h),u=t.getX(u)),i&&(l=i.getX(d)+i.getX(h)+i.getX(u)),Ye.a.fromBufferAttribute(e,d),Ye.b.fromBufferAttribute(e,h),Ye.c.fromBufferAttribute(e,u),l*=Ye.getArea(),a[c]=l}const r=new Float32Array(n);let o=0;for(let c=0;c<n;c++)o+=a[c],r[c]=o;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,i,n){const a=this._sampleFaceIndex();return this._sampleFace(a,t,e,i,n)}_sampleFaceIndex(){const t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){const e=this.distribution;let i=0,n=e.length-1,a=-1;for(;i<=n;){const r=Math.ceil((i+n)/2);if(r===0||e[r-1]<=t&&e[r]>t){a=r;break}else t<e[r]?n=r-1:i=r+1}return a}_sampleFace(t,e,i,n,a){let r=this.randomFunction(),o=this.randomFunction();r+o>1&&(r=1-r,o=1-o);const c=this.indexAttribute;let l=t*3,d=t*3+1,h=t*3+2;return c&&(l=c.getX(l),d=c.getX(d),h=c.getX(h)),Ye.a.fromBufferAttribute(this.positionAttribute,l),Ye.b.fromBufferAttribute(this.positionAttribute,d),Ye.c.fromBufferAttribute(this.positionAttribute,h),e.set(0,0,0).addScaledVector(Ye.a,r).addScaledVector(Ye.b,o).addScaledVector(Ye.c,1-(r+o)),i!==void 0&&(this.normalAttribute!==void 0?(Ye.a.fromBufferAttribute(this.normalAttribute,l),Ye.b.fromBufferAttribute(this.normalAttribute,d),Ye.c.fromBufferAttribute(this.normalAttribute,h),i.set(0,0,0).addScaledVector(Ye.a,r).addScaledVector(Ye.b,o).addScaledVector(Ye.c,1-(r+o)).normalize()):Ye.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(Ye.a.fromBufferAttribute(this.colorAttribute,l),Ye.b.fromBufferAttribute(this.colorAttribute,d),Ye.c.fromBufferAttribute(this.colorAttribute,h),_r.set(0,0,0).addScaledVector(Ye.a,r).addScaledVector(Ye.b,o).addScaledVector(Ye.c,1-(r+o)),n.r=_r.x,n.g=_r.y,n.b=_r.z),a!==void 0&&this.uvAttribute!==void 0&&(od.fromBufferAttribute(this.uvAttribute,l),cd.fromBufferAttribute(this.uvAttribute,d),ld.fromBufferAttribute(this.uvAttribute,h),a.set(0,0).addScaledVector(od,r).addScaledVector(cd,o).addScaledVector(ld,1-(r+o))),this}}const zu=12750391,Ky=3286815;function Bu(s,t){const e=new Me,i=new Me,n=ye(t?120:349),a=new Xt(5519911),r=new Xt(3482651),o=new Xt(15785403),c=new Xt(10973506);function l(p,v,g,m,y,x,_){const S=Math.sqrt(Math.max(0,1-(v*2-1)**2)),T=t?.049:.073*(1.22-v*.56),M=t?.05:.081*(1.29-v*.66),w=Math.sin(g)*(T*S+m),R=Math.cos(g)*(M*S+m)+(t?.002:-.021+.016*v),E=t?-.052+.124*v:-.147+.337*v,F=p.add(w,R,E,y,x);return p.col.push(_.r,_.g,_.b),F}const d=(p,v)=>{const m=b(.18,-.14,Math.cos(v))*(t?.6+.31*b(.7,.28,p):1);return a.clone().lerp(o,m)};for(let p=0;p<=32;p++)for(let v=0;v<=36;v++){const g=p/32,m=Gt*v/36,y=l(e,g,m,0,0,0,d(g,m));p&&v&&e.quad(y-38,y-37,y,y-1,!0)}const h=t?17:23;for(let p=0;p<h;p++){const v=.018+p*(.906/h),g=Math.round((t?29:33)*Math.sqrt(1-(2*v-1)**2))+7;for(let m=0;m<g;m++){const y=(m+.51*(p%2)+n()*.24)*Gt/g,x=Gt/g*(.59+.34*n()),_=(t?.108:.089)*(.82+.43*n()),S=d(v,y),T=Math.cos(y),M=!t&&T<.14&&Math.abs(v-.58)<.131+.079*n(),w=t?Math.abs(T+.08)<.18&&v<.67||Math.abs(T+.46)<.11&&v>.22&&v<.46:M&&n()<.67||v<.34&&n()<.17,R=t?Math.abs(T-.37)<.18&&v<.48:T>.27&&T<.81&&n()<.41,E=S.lerp(c,(R?.5:.16)*n()).multiplyScalar(.66+n()*.57),F=Math.floor(n()*4);for(let N=0;N<=4;N++)for(let G=0;G<=4;G++){const I=N/4,U=(G-2)/2,D=x*Math.sqrt(Math.max(.091,1-I**5)),B=v+_*I*(1-.22*U*U),P=y+U*D+.08*I*Math.sin(y),z=(t?.00176:.00316)*(.17+.89*I-.25*U*U+.19*Math.sin(Math.PI*I)),W=E.clone();w&&W.lerp(r,b(.83,.14,Math.abs(U))*b(.04,.58,I)),R&&W.lerp(o,.66*b(.63,1,I)),W.multiplyScalar(.75+.46*I);const X=l(i,Math.min(.996,B),P,z,(F+.045+.91*G/4)*.25,.509+I*.226,W);G&&N&&i.quad(X-6,X-5,X,X-1,!0)}}}const u=new Le,f=new Pe({vertexColors:!0,roughness:.85,map:s.maps.feathers,alphaTest:.3,side:2});return f.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`
      float fibres=.61+1.93*dot(vec3(.31,.52,.17),diffuseColor.rgb);
      diffuseColor.rgb=vColor.rgb*fibres;
    `)},u.add(Qt(e.finish(),new Pe({vertexColors:!0,roughness:.93})),Qt(i.finish(),f)),u}function os(s,t,e,i,n,a){return new Pn(1,20,14).scale(i,n,a).translate(s,t,e)}function Zy(s){const t=Bu(s,!0),e=[],i=[],n=[],a=[],r=[],o=new Me,c=[A(0,-.013,-.036),A(0,-.011,-.054),A(0,-.012,-.066),A(0,-.018,-.076),A(0,-.025,-.079),A(0,-.034,-.076)];e.push(pe(c,.0154,45e-5,18,1,.011));const l=Qt(os(0,-.008,-.014,.0107,.0053,.018),new Pe({color:3944748,roughness:.45}));l.position.set(0,-.015,-.037),t.add(l),i.push(os(0,-.004,-.047,.0157,.0092,.0156));for(const h of[-1,1]){const u=A(.0314*h,.0021,-.0263);e.push(os(.0126*h,-.0016,-.055,.0015,.0012,.0035));const f=A(.768*h,0,-.64),p=u.clone().addScaledVector(f,.0062);r.push(os(u.x,u.y,u.z,.00995,.00941,.01));const v=u.clone().addScaledVector(f,-.0042);n.push(os(v.x,v.y,v.z,.0128,.0129,.0125)),e.push(os(p.x,p.y,p.z,.0056,.0056,.0056));const g=p.addScaledVector(f,.0047);a.push(os(g.x,g.y+.002,g.z,86e-5,86e-5,86e-5));for(let m=0;m<=21;m++)for(let y=0;y<=8;y++){const x=m/21,_=y/8,S=.15+1.42*x,M=.041+.0148*Math.sin(x*Math.PI)-.019*_*_,w=o.add(h*M*Math.sin(S),.004+.0121*x+.0234*_,.009-M*1.134*Math.cos(S),x,_),R=new Xt(3679512).lerp(new Xt(11371605),b(0,.2,_)*b(.64,.23,_));o.col.push(R.r,R.g,R.b),m&&y&&o.quad(w-10,w-9,w,w-1,h<0)}}const d=(h,u,f)=>Qt(di(h),new Pe({color:u,roughness:f}));return t.add(d(e,2104858,.35),d(i,zu,.53),d(n,2563092,.86),d(r,7819296,.27),Qt(o.finish(),new Pe({vertexColors:!0,roughness:.88,side:2})),d(a,16772569,.16)),{head:t,mandible:l}}function hd(s){const t=[],e=[],i=A(0,-.063,.011);t.push(pe([A(),A(0,-.035,.014),i],.0094,.0069,10));for(let a=0;a<4;a++){const r=a===3?-1:1,o=(a===3?-.004:(a-1)*.019)*s,c=A(o,-.076,.011-r*.026);t.push(pe([i,A(o*.55,-.068,.011-r*.014),c],.0054,.0037,8)),e.push(pe([c,A(o*1.08,-.081,c.z-r*.004),A(o*1.09,-.089,c.z-r*.003),A(o*1.076,-.095,c.z+.006*r)],.0038,21e-5,9))}const n=new Le;return n.add(Qt(di(t),new Pe({color:zu})),Qt(di(e),new Pe({color:Ky}))),n.position.set(.028*s,-.059,.043),n}class jy{group=new Le;head;mandible;bank=0;pitch=0;feet=[hd(-1),hd(1)];wings;gaze=0;wet={value:0};constructor(t){const e=Zy(t);this.head=e.head,this.mandible=e.mandible,this.wings=new uo(t,this.wet,"hawk"),this.wings.group.scale.set(.992,1,.914),this.head.position.set(0,.007,-.15),this.group.add(Bu(t,!1),this.head,...this.feet,this.wings.group)}update(t,e,i){const n=fu(t),a=t.time,r=(a*3.31+.147*Math.sin(2.4*a))%1;this.wet.value=e.air.wet;const o=n.flare;this.group.position.copy(ee(n.p)),this.group.position.y+=.024*n.beat*Math.cos(r*Gt),this.bank=ae(this.bank,n.bank,13,i),this.pitch=ae(this.pitch,n.pitch+.14*o,18,i),this.group.rotation.set(this.pitch,-n.heading,-this.bank,"YXZ");const c=a-(t.cry??-100);this.mandible.rotation.x=-.358*b(0,.098,c)*b(.691,.51,c);const l=De(e.bird,n.p)<24?e.bird:e.brood.nest.cup,d=b(0,.38,a)*b(.86,.03,t.escape)*b(.69,.05,n.tuck);this.gaze=ae(this.gaze,$($t(Dt(n.p,l)-n.heading),-1.24,1.24)*d,10.9,i);const h=Math.atan2(l.y-n.p.y,Et(l,n.p));this.head.rotation.set($((h-n.pitch)*d,-.68,.31),-this.gaze,.78*this.bank,"ZXY");const u=Gi(t),f=b(0,.18,u)*b(1.12,.35,u);this.feet.forEach((p,v)=>{const g=Math.max(o,f);p.position.y=-.041-.026*g,p.rotation.x=-1.742+(2.29+.045*v)*g,p.rotation.z=(v?1:-1)*(.14+.43*o)}),this.wings.update({spread:1,phase:r,beating:n.beat,tuck:n.tuck*.44,flare:o,bank:this.bank,alpha:.036+.075*n.beat,dive:n.tuck},a)}}function Jy(s,t){const e=new Me,i=ye(t?4561:3942),n=new Oe(s,new Nc),a=new $y(n).setRandomGenerator(i).build(),r=A(),o=A(),c=A(),l=A(),d=A(),h=new re,u=[];for(let v=0;v<(t?31600:39e3);v++){if(a.sample(r,o,void 0,h),r.y<(t?.07:.048)||r.z<(t?-.337:-.399))continue;const g=b(t?.23:.14,t?.34:.205,r.z),m=b(t?-.24:-.235,t?-.34:-.364,r.z),y=i(),x=b(.046,.134,r.y),_=(.007+(.018+.014*g)*y*y)*(1-m*.75)*(.52+.48*x);r.addScaledVector(o,-85e-5),l.set((i()-.5)*.36,-.55+.31*o.y+.28*g,.69+.24*g),l.addScaledVector(o,-o.dot(l)).normalize(),c.copy(r).addScaledVector(o,_*(.34+.32*g+.22*y)).addScaledVector(l,_*.87),d.crossVectors(o,l).normalize(),d.addScaledVector(o,(i()-.5)*.64).multiplyScalar((43e-5+i()*88e-5)*(1-m*.36));const S=h.x,T=h.y,M=e.add(r.x-d.x,r.y-d.y,r.z-d.z,S-22e-5,T);e.add(r.x+d.x,r.y+d.y,r.z+d.z,S+22e-5,T),e.add(c.x,c.y,c.z,S,T+34e-5),e.faces.push(M,M+1,M+2);for(let R=0;R<3;R++)e.normals.push(o.x,o.y,o.z);const w=i();u.push(.52,.61,.53+w*w*1.85)}n.material.dispose();const f=di([s,e.finish()]),p=new Float32Array(f.getAttribute("position").count).fill(1);return p.set(u,p.length-u.length),f.setAttribute("ticking",new We(p,1)),f}function Qy(s){const t=ye(8422),e=[];for(const n of[-1,1])for(let a=0;a<10;a++){const r=A(n*.022,.229+a*.002,-.407+t()*.013),o=r.clone().add(A(n*.038,.006+.002*(a-5),-.013+t()*.026)),c=o.clone().add(A(n*(.028+t()*.026),-.014+.003*(a-5),.016+t()*.016));e.push(pe([r,o,c],46e-5,9e-5,4))}s.joints[1].add(Qt(di(e),new Pe({color:9866364,roughness:.63}),!1));const i=new Pe({color:5586995,roughness:.53});for(let n=0;n<4;n++){const a=n%2?1:-1,r=n<2,c=(r?[-.295,-.301,-.302,-.295,-.275]:[-.026,-.034,-.032,-.031,-.027]).map((l,d)=>{const h=a*(.052+.0097*d),u=r?.008:.016;return pe([A(h,u,l+.006),A(h,u+.001,l-.003),A(h+a*(d-2)*.0014,u-.007,l-.009)],.002,33e-5,5)});s.joints[4+n].add(Qt(di(c),i))}}const Ou=Te(A(.014,.455,-.298),se(0,.87));function tx(s){const t=s.getAttribute("position"),e=A(),i=A();for(let n=0;n<t.count;n++){e.fromBufferAttribute(t,n);const a=Math.max(b(.31,.46,e.y)*b(-.132,-.346,e.z),b(-.355,-.431,e.z));e.lerp(i.copy(e).applyMatrix4(Ou),a),t.setXYZ(n,e.x,e.y,e.z)}return s.computeVertexNormals(),s}class dd{constructor(t,e){this.fox=e;const i=e?t.meshes.fox.clone().rotateY(-.924).translate(-.145,-.003,0).scale(.83,.82,.84):t.meshes.raccoon.clone().translate(0,.47,0).scale(.449,.402,.45);i.rotateY(Math.PI);const n=Jy(e?tx(i):i,e),a=e?"fox":"raccoon",r=Ii(t.maps[a],t.maps[e?"fox-n":"raccoon-n"],.58,e?14206135:16777215);e||r.color.multiplyScalar(1.58),r.side=2,r.onBeforeCompile=c=>{c.uniforms.coatMap={value:t.maps.down},c.uniforms.redFox={value:e};const l=`varying float coatLevel; varying vec3 skin,grain;
`;c.vertexShader=`attribute float ticking;
`+l+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        skin=position;grain=normal;coatLevel=ticking;
      `),c.fragmentShader=l+`uniform sampler2D coatMap; uniform bool redFox;
`+c.fragmentShader.replace("#include <map_fragment>",`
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
      `)},e||(this.climb=new sy),this.rig=new ms(n,r,e?8:12,(c,l,d)=>{const h=b(e?.21:.132,e?.322:.203,d),u=e?Math.max(b(.32,.465,l)*b(-.173,-.369,d),b(-.352,-.429,d)):b(.181,.252,l)*b(-.205,-.274,d),f=u*b(e?.563:.314,e?.633:.352,l),p=b(e?.346:.17,e?.161:.068,l)*(1-h),v=(d<(e?0:-.074)?0:2)+(c<0?0:1),g=e?0:p*b(.026,.099,l);return[1-u-p-h,u-f,f,h,...[0,1,2,3].map(m=>m===v?p-g:0),...e?[]:[0,1,2,3].map(m=>m===v?g:0)]}),e||Qy(this.rig);const o=new Pn(e?.0064:.0073,14,10);for(const c of[-1,1]){const l=new Oe(o,this.glint);e?l.position.copy(c===1?A(.161,.511,-.396):A(.125,.512,-.441)).applyMatrix4(Ou):l.position.set(c*.0405,.265,-.3798),this.rig.joints[1].add(l)}}fox;climb;rig;glint=new Pe({color:1052427,roughness:.13,emissive:16768918});update(t,e){const i=e.time,n=this.fox,a=e.escape,r=this.rig.mesh,o=n?Zr(e):yu(e);r.position.copy(ee(o));const c=n?4.72-o.x+30*b(0,5,a):o.y,l=n?.595:.271,d=c/l,h=b(.09,.91,a);let u=1;if(n){const R=Zr({...e,time:i+.04,escape:a?a+.04:0});u=b(.007,.23,Et(o,R)/.04);const E=Dt(o,{x:.24,z:1.57}),F=$t(1.86-E)*b(0,.65,a);r.rotation.set(-.035,-E-F,0,"YXZ"),this.rig.mesh.position.y+=h*.028*(1+Math.cos(Gt*d))}else this.climb.pose(r,o.y);this.glint.emissiveIntensity=(t.vision?2.13:.055)*(.75+.25*Math.cos(2.6*i));const f=Math.cos(Gt*d)*u,p=(.005+.006*h)*u*Math.cos(Gt*d*2)+.0019*Math.sin(i*4.4),v=t.sinceCall,g=n?0:(1-b(7,21,Et(o,t.bird)))*b(.115,.49,v)*(1-b(1.46,2.72,v)),m=b(.067,.166,v)*(1-b(.24,.42,v)),y=Ti(f*(n?.005:.015),p+.013*g,.015*g).multiply(se(.021*f+.084*g,n?0:-.091*f,(n?.038:.072)*f));this.rig.set(0,y);const x=t.young[e.child],_=Math.sin(1.25*i)+.22*Math.sin(6*i),S=n?-.14+.085*_+.51*b(.51,2,x.y-o.y):.17+.065*_+.051*f+.43*g+.67*h,T=n?(1-h)*$(-$t(Dt(o,x)+r.rotation.y),-.68,.68)+.09*Math.sin(2.18*i):-.31+.115*Math.cos(i*.7)+.052*f-.52*g-.53*h,M=n?A(.014,.455,-.298):A(0,.234,-.249),w=y.clone().multiply(Te(M,se(S-.22*h,T,-.048*Math.cos(1.8*i))));this.rig.set(1,w),this.rig.set(2,w.clone().multiply(Te(n?A(.009,.563,-.394):A(0,.322,-.295),se(-.21*h-.24*m+.17*Math.max(0,Math.sin(i*3.78))**14)))),this.rig.set(3,y.clone().multiply(Te(n?A(0,.39,.256):A(0,.176,.164),se(n?-.12-.44*h:-.13+.064*Math.cos(i*1.6)-.17*g,(n?.21:.068)*Math.sin(2.37*i)+f*(n?.14:.237)))));for(let R=0;R<4;R++){if(this.climb){const{wrist:U,elbow:D}=this.climb.grip(r.position,R);this.rig.set(4+R,U),this.rig.set(8+R,D);continue}const E=d+R%2*.5+(R<2?0:.38),F=E-Math.floor(E),N=b(.51,1,F),G=Math.sin(Math.PI*N)*u,I=(F-N-.254)*l*u;this.rig.set(4+R,Ti(0,G*.079,I))}}}class tc{group=new Le;wings;constructor(t){const e=t.meshes.crow.clone().translate(0,-.27,-.042),i=e.getAttribute("position"),n=A();for(let r=0;r<i.count;r++){n.fromBufferAttribute(i,r);const o=b(-.117,-.198,n.y)*b(-.107,-.043,n.z),c=b(.049,.113,n.y)*b(-.003,.062,n.z);if(o>0&&(n.z-=o*.106,n.y+=o*.116),c>0){const l=A(0,.092,.084);n.lerp(n.clone().sub(l).applyAxisAngle(A(0,1),1.19).applyAxisAngle(A(1),-.46).add(l),c)}i.setXYZ(r,n.x*.79,n.y,n.z)}e.rotateX(.669).rotateY(Math.PI).scale(.86,.86,.86),e.computeVertexNormals();const a=new Oe(e,Ii(t.maps.crow));a.castShadow=a.receiveShadow=!0,this.wings=new uo(t,void 0,"crow"),this.wings.group.scale.set(.713,.675,.514),this.group.add(a,this.wings.group)}update(t,e){const i="retreat"in t?t:null,n="time"in t?t:null,a=i?Yr(i,e):yc(n,e),r=i?i.t:n.time,o=i?Yr(i,e,r+.026):yc({...n,time:r+.026,escape:n.escape?n.escape+.026:0},e),c=i?.29*Math.sin((r-e*1.14)*1.62):(.52+.29*Math.sin(r*3.08+e))*(1-b(0,2,n.escape)),l=Math.atan2(o.y-a.y,Et(a,o)),d=(r*(4.53+e*.138)+e*.57)%1,h=it(.86,.04,b(-.4,.05,-l)*(1-b(0,1,n?.escape??0)));this.group.position.copy(ee(a)),this.group.position.y+=h*.019*Math.cos(Gt*d),this.group.rotation.set(l,-Dt(a,o),c,"YXZ"),this.wings.update({spread:1,phase:d,beating:h,tuck:0,flare:0,bank:c,alpha:0,dive:0},r)}}class ex{constructor(t,e,i){this.a=e,this.mood=i,t.add(this.group)}a;mood;raccoon;fox;crows=[];hawk;rival;bird=new ea;group=new Le;update(t,e){const i=t.encounters.active,n=t.courtship?.attack;if(this.group.visible=!!(i||n),!(!i&&!n)){for(const a of this.group.children)a.visible=!1;if(n||i?.kind==="crows")this.crows.length||(this.crows=[new tc(this.a),new tc(this.a),new tc(this.a)],this.group.add(...this.crows.map(a=>a.group))),this.crows.forEach((a,r)=>{a.group.visible=!0,a.update(n??i,r)});else if(i)if(i.kind==="hawk")this.hawk||(this.hawk=new jy(this.a),this.group.add(this.hawk.group)),this.hawk.group.visible=!0,this.hawk.update(i,t,e);else if(i.kind==="rival"){this.rival||(this.rival=new il(this.a,this.mood),this.group.add(this.rival.group));const a=this.bird;a.setDown(Xs,Xs),a.heading=Dt(a,It);const r=i.escape;a.spread=b(0,.27,r),r&&(Object.assign(a,qs(i)),a.mode="air",a.perch=null,a.heading=.64,a.feet=1-b(.16,.51,r),a.beating=a.spread*(1-b(2,4.2,r)),a.phase=r*3.58%1,a.pitch=.23,a.airTime=r),this.rival.group.visible=!0,this.rival.update(a,t.air,{bearing:a.heading+.18*Math.sin(i.time),pitch:.124,listening:!1,call:t.voices.pulse("rival",t.air.time),display:t.voices.display("rival",t.air.time)},e)}else{const r=i.kind==="fox"?this.fox??=new dd(this.a,!0):this.raccoon??=new dd(this.a,!1);r.rig.mesh.parent||this.group.add(r.rig.mesh),r.rig.mesh.visible=!0,r.update(t,i)}else return}}}const kr=A(-.032,.397,-.05),Sr=A(0,.23,0),ix=A(-.035,.381,-.15),Gu=se(0,Math.PI);function nx(){const s=new Me;for(let e=0;e<=10;e++){const i=e/10,n=.012*(1-.68*i*i);for(let a=0;a<=12;a++){const r=a*Math.PI/6,o=Math.sin(r)*(.0049-.002*i),c=s.add(Math.cos(r)*n,o-.008*i*(.76+.24*i),-.0194*i,0,0);a<6?s.col.push(.082,.021,.016):s.col.push(.024,.019,.015),e&&a&&s.quad(c-14,c-13,c,c-1)}}const t=Qt(s.finish(),new Pe({vertexColors:!0,roughness:.59,side:2}));return t.position.set(-.035,.394,-.131),t.visible=!1,t}function sx(s){const{full:t,firstHead:e}=Sc(s.meshes.juvenile.clone().applyMatrix4(Gu),kr,0),i=new Pn(1,52,29),n=i.getAttribute("position");for(let N=0;N<n.count;N++){const G=n.getX(N),I=n.getY(N),U=n.getZ(N),D=b(.13,.52,I),B=.004*Math.cos(17*G+6*I)+.0024*Math.sin(31*G-9*I),P=.051+.04*D+.011*b(.33,.77,Math.abs(G))+B*D,k=1+.016*Math.sin(21*G+8*I)*Math.cos(11*U+6*G)+.008*Math.sin(39*G+41*I)*Math.cos(41*U-17*I);n.setXYZ(N,-.034+G*.099*k,.42+I*.111*k,-.047+U*(U<0?P:.094)*k),i.getAttribute("uv").setX(N,-2)}i.computeVertexNormals();const a=di([t,i]),r=a.getAttribute("position"),o=a.getAttribute("normal"),c=a.getAttribute("uv"),l=a.getIndex(),d=new Me,h=ye(32654),u=new Float32Array(l.count/3),f=A(),p=A(),v=A(),g=A(),m=A(),y=A(),x=A(),_=A(),S=A();let T=0;for(let N=0;N<l.count;N+=3)x.fromBufferAttribute(r,l.getX(N)),_.fromBufferAttribute(r,l.getX(N+1)).sub(x),S.fromBufferAttribute(r,l.getX(N+2)).sub(x),u[N/3]=T+=_.cross(S).length();const M=[],w=[];for(let N=0;N<17600;N++){const G=T*h();let I=0,U=u.length-1;for(;I<U;){const yt=I+U>>1;u[yt]<G?I=yt+1:U=yt}const D=l.getX(I*3),B=l.getX(I*3+1),P=l.getX(I*3+2),k=Math.sqrt(h()),z=k*h(),W=1-k,X=(yt,Pt)=>yt.fromBufferAttribute(Pt,D).multiplyScalar(W).addScaledVector(_.fromBufferAttribute(Pt,B),k-z).addScaledVector(S.fromBufferAttribute(Pt,P),z);X(f,r),X(p,o).normalize();const nt=f.x+.035,H=f.y,K=f.z;if(H<.07||H>.544||p.y<-.81)continue;const lt=K<-.106&&Math.abs(nt)<.062&&H>.453&&H<.492;if(!lt&&K<-.09&&Math.abs(nt)<.061&&H>.373&&H<.472)continue;const ot=H>.463,at=p.z+.2*p.y,dt=(.006+h()**1.45*.019)*(H<.17?.48:1),ft=c.getX(D)*W+c.getX(B)*(k-z)+c.getX(P)*z,rt=c.getY(D)*W+c.getY(B)*(k-z)+c.getY(P)*z;g.copy(f).addScaledVector(p,-.0022);for(let yt=0;yt<(lt?6:2);yt++){const Pt=33e-5+h()*94e-5,At=yt*1.35+h()*.57;v.set(at,.12*h(),-p.x).normalize().applyAxisAngle(p,At).multiplyScalar(Pt);const Ft=dt*(.48+h()*.58);m.copy(f).addScaledVector(p,Ft*.51),m.y+=Ft*(ot?.22:-.82),m.z+=Ft*(.51+h()*.35),m.x+=Ft*(.77*h()-.385+.25*Math.sin(44*K+18*H)),lt&&(m.z=f.z-Ft*.52,m.x=f.x+Ft*(-nt*3+(h()-.5)*.7),m.y=f.y-Ft*(.36+.37*h())*b(.453,.47,H)),y.lerpVectors(g,m,.52).addScaledVector(p,Ft*.25),y.x+=Ft*.096*Math.sin(130*H+52*nt);const Bt=d.add(g.x-v.x,g.y-v.y,g.z-v.z,ft-46e-5,rt);d.add(g.x+v.x,g.y+v.y,g.z+v.z,ft+46e-5,rt),v.multiplyScalar(.54),d.add(y.x-v.x,y.y-v.y,y.z-v.z,ft-25e-5,rt+54e-5),d.add(y.x+v.x,y.y+v.y,y.z+v.z,ft+25e-5,rt+54e-5),d.add(m.x,m.y,m.z,ft,rt+.0011),d.faces.push(Bt,Bt+2,Bt+1,Bt+1,Bt+2,Bt+3,Bt+2,Bt+4,Bt+3);for(let Ot=0;Ot<5;Ot++)M.push(+(D>=e)),d.normals.push(p.x,p.y,p.z),Ot===4?w.push(m.x-g.x,m.y-g.y,m.z-g.z):Ot>1?w.push(y.x-g.x,y.y-g.y,y.z-g.z):w.push(0,0,0)}}const R=r.count,E=di([a,d.finish()]),F=new Float32Array(E.getAttribute("position").count*3);return F.set(w,R*3),E.setAttribute("strand",new We(F,3)),{shape:E,head:N=>N<R?N>=e:!!M[N-R]}}const ud=new WeakMap;function ax(s,t,e,i,n){const a=Ii(s.maps.mantle,s.maps["mantle-n"],.48);return a.onBeforeCompile=r=>{Object.assign(r.uniforms,{ageDays:e,downMap:{value:s.maps.down},rainOnDown:i,warmth:{value:n?0:1},edgeLight:t.keyLight,solarDir:t.sunDir});const o=`varying vec3 raw,coatNormal; varying float hood; uniform float ageDays,rainOnDown;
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
    `)},a}class Qr{constructor(t,e,i){this.i=i;let n=ud.get(t);n||(n=sx(t),ud.set(t,n));const a=n.shape.getAttribute("uv");this.rig=new ms(n.shape,ax(t,e,this.age,this.wet,i),11,(r,o,c,l)=>{if(a.getX(l)<-1)return[0,0,0,0,0,0,1];if(n.head(l)){const g=b(.468,.516,o);return[0,1-g,g]}const d=Math.abs(.887*r-.462*c),h=.462*r+.887*c,u=Math.max(b(.056,.118,d),b(.014,.126,h));if(o>.271){const[g,m,y,x]=Du(o);return[g*(1-u),0,0,0,0,0,0,m,y,x,g*u]}const f=b(.198,.09,o)*b(.023,.096,c),p=b(.146,.071,o)*(1-f),v=1-p-f;return[v*(1-u),0,0,r<0?p:0,r<0?0:p,f,0,0,0,0,v*u]}),this.eyes=new Pu(e,Gu),this.rig.joints[1].add(this.eyes.group,this.lower),this.wings=new uo(t,this.wet),this.wings.group.visible=!1,this.mesh.add(this.wings.group)}i;eyes;lower=nx();rig;age={value:0};wet={value:0};wings;displayAge=0;azimuth=new Ba;elevation=new Ba;extension=0;gathering=0;gaze=0;roll=0;tilt=0;last=-1;stance=new Lu;neck=new Iu;previous=null;beak=A();inside=A();get mesh(){return this.rig.mesh}pose(t){const e=this.i,i=t.young[e],n=t.brood.young[e];if(this.mesh.visible=i.visible&&(i.leaving!==null||De(i,t.bird)<97),!this.mesh.visible)return;const a=t.air.time,r=$(a-this.last,0,.12),o=this.previous!==i||a-this.last>.3;this.previous=i,this.last=a,this.wet.value=t.air.wet;const c=De(i,t.bird),l=$($t(Dt(i,t.bird)-i.heading),-1.58,1.58),d=(1-b(4,12,c))*(1-i.jump),h=(a+e*5.7)%(e?13.8:16.1),u=h<2.1?-.38:h<4.76?.44:h<6.1?.08:h<9.3?-.67:h<11.8?.46:.03,f=t.voices.pulse(e?"begHigh":"beg",a),p=d*(i.alert||t.carry||i.reaching||i.calling||i.approachingParent?1:h<4.76?.12:e?.87:.62),v=i.hunting?0:(it(u*(1-i.jump),l,p)+.025*Math.cos(a*1.6+e))*(1-i.cling)*(1-i.scamper)*(1-i.peck),g=e&&i.approachingParent&&!i.enRoute&&!i.calling?i.crouch:0,m=((h<2.1?.135:h<4.76?-.074:.008)*(e?1.17:.81)+.255*g)*(1-i.jump)-.06*f,y=i.hunting,x=t.practice?.child===e?t.practice.time-cn:y?.stage==="eat"&&y.caught?y.age*.82:-1,_=t.brood.serving>0&&!t.brood.servingPrey&&t.brood.recipient===e?t.brood.mealProgress:-1,S=Math.max(Yt(x,.342,.573,.703,.944),Yt(_,.527,.669,.71,.888)),T=y?.stage==="watch"?Math.atan2(y.target.y-i.y-.23,De(y.target,i)):y?.stage==="down"?-.31:(h<2.1?-.22:.027)+.36*f+.32*i.reaching-.62*i.peck-.27*Number(i.alert);o&&(this.azimuth.reset(),this.elevation.reset(),this.extension=i.spread,this.gathering=0),this.gaze=o?v:this.azimuth.update(this.gaze,v,24,7.26,r),this.roll=o?m:ae(this.roll,m,7,r);const M=it(T+.73*S-.51*g,.42+.086*i.step,i.cling);this.tilt=o?M:this.elevation.update(this.tilt,M,21,5.97,r);const w=1-b(.008,.092,Math.abs((a+e*2.1)%(e?5.61:7.68)-3.82));this.eyes.update(1-t.air.sunlight+.21*t.air.dusk+.89*(1-b(21,47,n.age)),Math.max(w,.82*i.peck));const R=this.stance;o||i.jump>.08||i.enRoute||i.cling||i.scamper?R.reset(i.heading,0):R.update(i.heading+this.gaze,i.heading,r),this.displayAge=o?n.age:ae(this.displayAge,n.age,3.78,r),o&&this.neck.reset();const E=Math.max(Yt(x,.055,.183,.308,.396),.72*Yt(x,.427,.594,.697,.862),.78*Yt(_,.319,.465,.631,.753));this.draw({...n,age:this.displayAge},i,a,f,r,E)}portrait(t){const e=new ji(this.i);e.heading=Math.PI+(this.i?.3:-.24),e.x=this.i?.165:-.165,e.crouch=.12*(1-b(24,39,t.age)),this.stance.reset(e.heading,0),this.roll=this.i?-.081:.04,this.tilt=-.03,this.gaze=Math.PI-e.heading,this.eyes.update(.26+.84*(1-b(21,47,t.age)),0),this.mesh.visible=!0,this.neck.reset(),this.extension=this.gathering=0,this.draw(t,e,0,0,0)}draw(t,e,i,n,a,r=0){const o=this.i,c=this.age.value=t.age,l=b(21,63,c),d=b(25,37,c),h=.03+.4*b(22,25,c)+.19*b(34,49,c)+.38*b(55,95,c),u=this.stance,f=e.jump,p=f*e.spread,v=.0052*Math.sin(i*(o?3.54:3.13)+o*2.47)*(1-f),g=.058*e.crouch+u.dip+.058*(1-d)*(1-f),m=-(1.06+.113*l)*p*(1-.41*e.flare)-.23*e.peck-.096*e.reaching-.112*e.crouch+.14*e.cling-.17*e.scamper,y=Ti(u.shift,v-g+.012*n,0).multiply(Te(Sr,se(m,-.48,-u.shift))).multiply(ti(1.18-.21*l-.14*p,.71+.29*l+.07*p,1.165-.18*l-.22*p+v));this.rig.set(0,y);const x=b(.1,.68,e.spread)*(.57+.43*l);if(x){const N=se(0,.48).multiply(ti(1-.215*x,1-.19*x,1-.58*x)).multiply(se(0,-.48)),G=Sr.clone().add(A(.026*x,0,.051*x));this.rig.set(10,y.clone().multiply(Te(Sr,N,G)))}else this.rig.set(10,y);const _=this.neck.follow(this.gaze,this.tilt,a),S=kr.clone().applyMatrix4(y);S.x+=(.008*Math.sin(this.gaze)+.022*_.turn+.003*Math.sin(i*1.43+o))*(1-f);const T=e.enRoute?(.006+.005*l)*e.beat*p*Math.cos(Gt*e.phase):0;S.y+=.011+.018*n+.019*e.reaching-.022*e.peck-.021*p-T,S.z-=.047*e.reaching+.011*p+.034*e.peck;const M=Te(kr,se(this.tilt-e.pitch*.69,-this.gaze+$t(u.bearing-e.heading),this.roll+e.bank*.68).multiply(ti(1.21-.19*l,1.065-.06*l,1.14-.12*l)),S);this.rig.set(1,M),this.neck.pose(this.rig,7,kr,y,S,p,n,e.beat*p,e.peck,0);const w=Math.max(n,r,e.reaching*.75*(1-e.peck));this.lower.visible=w>.03,this.lower.rotation.x=-w*.62,this.lower.scale.y=.72+.28*w,this.rig.set(2,M.clone().multiply(Te(A(-.034,.48,-.058),se(1.09*p+.41*Number(e.alert)+.086*_.motion,.34*_.turn).multiply(ti(.66+.34*h,h*(1-.44*p),.71+.29*h)))));const R=1-.21*b(23,29,c)-.79*b(34,64,c);this.rig.set(6,M.clone().multiply(Te(A(-.034,.421,-.047),ti(.64+.36*R,.53+.47*R,.62+.38*R))));const E=bu(t,o);for(let N=0;N<2;N++){const G=N?1:-1,I=N?u.right:u.left,U=(e.stride+.5*N)%1,D=b(.5,1,U),B=Math.sin(D*Math.PI),P=(U-D-.25)/E,k=1-e.scamper-e.cling,z=Math.max(0,G*e.step)*.019*k+I.lift+.036*B*e.scamper+e.cling*(.038-.237*P),W=e.step*.022*G*k+.223*e.scamper*P-e.cling*(.078-.062*B),X=Ti(0,z+.111*p*(1-e.flare)+.008*(1-d),W+.09*p-.192*e.flare*p).multiply(se(-.54*p+.87*e.flare+e.cling*(.78-.49*B),$t(u.bearing-I.bearing)-.48)).multiply(ti(1,.46+.54*d,1));this.rig.set(3+N,X)}this.rig.set(5,Te(Sr,se(-1.18*p-.28*e.crouch,-.48)).multiply(ti(.89,.82+.18*l,.75+.25*l))),this.mesh.scale.setScalar(E),this.mesh.position.set(e.x,e.y,e.z),this.mesh.rotation.set(e.pitch,-u.bearing,-e.bank,"YXZ"),this.mesh.updateMatrix(),this.beak.copy(ix).applyMatrix4(M).applyMatrix4(this.mesh.matrix),this.inside.set(-.035,.401,-.122).applyMatrix4(M).applyMatrix4(this.mesh.matrix);const F=.51+.49*b(35,64,c);this.wings.group.position.set(u.shift,.184+.049*l-g+v,0),this.wings.group.scale.set(F,F,.83+.17*F),e.spread<this.extension-1e-4?(this.extension=ae(this.extension,e.spread,15,a),this.gathering+=a):(this.extension=e.spread,this.gathering=0),this.wings.update({spread:this.extension,phase:e.phase,beating:e.beat,tuck:0,flare:e.flare,bank:e.bank,alpha:.09,dive:0},i,0,void 0,this.gathering||void 0)}}class rx{constructor(t,e){this.species=t;const i=t==="rabbit",n=t==="vole",a=i?e.meshes.rabbit.clone():e.meshes.rat.clone().translate(-.019,0,-.022);if(a.rotateY(Math.PI),n){const o=a.getAttribute("position");for(let c=0;c<o.count;c++){const l=o.getY(c),d=o.getZ(c),h=b(.032,.083,d)*b(.064,.023,l);o.setX(c,o.getX(c)*(1-.67*h-.13*b(.173,.215,l))),o.setY(c,l-.017*b(.174,.219,l)),o.setZ(c,d*(1-.52*h))}a.computeVertexNormals()}const r=Eu(e,t);this.rig=new ms(a,r,4,(o,c)=>{const l=b(i?.206:.133,i?.277:.178,c),d=l*b(i?.318:.189,i?.379:.22,c),h=b(i?.116:.047,i?.033:.016,c);return[1-h-l,h,l-d,d]}),this.group.add(this.rig.mesh)}species;rig;group=new Le;active=-1;pose(t,e){const i=this.species==="rabbit",n=t.mode==="startle"||t.mode==="still",a=$(t.speed*3),r=t.stride*Gt,o=Math.max(0,Math.sin(r))*(i?.052:.014)*a,c=(i?-.264:-1.06)+(n?.17:0)+Math.cos(r)*a*.067,l=i?A(0,.082,.031):A(0,.044,.031),d=i?A(0,.261,-.068):A(0,.168,-.022),h=Te(l,se(c).multiply(ti(1,1+.061*a*Math.cos(r),1))),u=h.clone().multiply(Te(d,se(-c*.86+(n?.09:-.28)+Math.sin(e*3.4)*.034,Math.sin(e*2)*.125))),f=u.clone().multiply(Te(A(0,i?.306:.184,i?-.092:-.022),se(-.63*a+.06*Math.sin(e*17))));this.rig.set(0,h),this.rig.set(1,Ti(0,0,Math.sin(r)*a*(i?.042:.012))),this.rig.set(2,u),this.rig.set(3,f);const p=i?.66:this.species==="vole"?.674:.557;this.group.scale.set(p*(i?1:1.13),p*(i?.89:1),p),this.group.position.set(t.x,t.y+o,t.z),this.group.rotation.set(0,-t.heading,0)}}class ox{constructor(t,e,i){this.scene=t,this.a=e,this.mood=i,this.visitors=new ex(t,e,i),this.stores=new dy(t,e),this.young=[new Qr(e,i,0),new Qr(e,i,1)],this.food=new Iy(t,e),t.add(...this.young.map(n=>n.mesh));for(const n of["vole","mouse","rabbit"])for(let a=0;a<7;a++){const r=new rx(n,e);this.pool.push(r),t.add(r.group)}}scene;a;mood;nursery;get mother(){return this.nursery?.mate}young;visitors;pool=[];food;stores;detail(t,e){this.stores.detail(t,e),this.food.detail(t,e)}prepare(t,e){if(this.young.forEach(i=>i.pose(t)),t.feeding&&!t.courtship&&!t.brood.attended&&t.brood.recipient<0){const i=t.offering,n=A().copy(t.brood.nest.food(t.brood.cachedBefore));n.y+=t.brood.servingPrey==="rabbit"?.123:.073,e.touch={point:n,weight:b(.391,.504,i)*b(.734,.578,i)}}if(t.feeding&&t.brood.recipient>=0){const i=this.young[t.brood.recipient],n=t.offering,a=this.young[1-t.brood.recipient],r=t.brood.sharing&&a.mesh.visible,o=r?b(.363,.492,n)*b(.831,.722,n):b(.37,.506,n)*b(.715,.583,n);if(i.mesh.visible&&o>0){const c=i.beak.clone();if(r){const l=b(.544,.674,n);c.lerp(a.beak,l),c.y+=.037*Math.sin(Math.PI*l)}e.touch={point:c,weight:o}}}}update(t,e,i,n){(t.brood.attended||t.courtship?.found)&&!this.nursery&&(this.nursery=new Yy(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery?.update(t,e,i,n),this.visitors.update(t,i);const a=t.air.time,r=t.bird,o=this.mood.disturbance.value;for(const f of o)f.set(0,-50,0,0);o[0].set(r.x,r.y-.15,r.z,.43+.35*r.beating);const c=t.life.animals.filter(f=>f.mode!=="hidden"&&Et(f,r)<40).sort((f,p)=>Et(f,r)-Et(p,r));for(const f of this.pool)f.group.visible=!1,f.active=-1;let l=1;const d=t.hunter;d&&o[0].set(d.x,d.y,d.z,.85);const h=t.encounters.active;if(h?.kind==="fox"){const f=Zr(h),p=t.young[h.child];o[l++].set(f.x,f.y,f.z,.74),o[t.home?0:l++].set(p.x,p.y,p.z,.53)}if(t.practice){const f=Tn(t.practice),p=t.young[t.practice.child];o[l++].set(f.x,f.y,f.z,1.25),o[t.site===t.practice.site?0:l++].set(p.x,p.y,p.z,.84)}for(const f of c){const p=this.pool.find(v=>v.species===f.species&&v.active===-1);p&&(p.group.visible=!0,p.active=f.id,p.pose(f,a+f.id),l<o.length&&o[l++].set(f.x,f.y,f.z,Ve[f.species].length*1.38+.062))}const u=t.practice;if(u&&u.time<cn){const f=this.pool.find(p=>p.species===u.kind&&p.active===-1);if(f){const p=Tn(u);f.group.visible=!0,f.pose({...p,mode:"running",speed:u.time>.7?Ve[u.kind].run:0,stride:a*6.3,heading:Dt(p,Tn(u,u.time+.02))},a)}}this.food.update(t,e,this.young,this.nursery),this.stores.update(t.brood,this.young[t.brood.recipient],Et(r,xn)<22,this.food.visibleStores,i)}}function cx(s){const t=ye(2881),e=[],i=[];for(let c=0;c<7900;c++){const l=t()*28,d=t()*22,h=t()*28;e.push(l,d,h,l,d,h),i.push(0,.086+t()*.255)}const n=new ci;n.setAttribute("position",new Xe(e,3)),n.setAttribute("end",new Xe(i,1));const a={value:0},r=new ui({transparent:!0,depthWrite:!1,uniforms:{...s,amount:a},vertexShader:`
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
  `}),o=new Gf(n,r);return o.frustumCulled=!1,{object:o,amount:a}}function lx(s){const t=ye(889),e=[];for(let r=0;r<940;r++)e.push(t()*22,t()*16,t()*22);const i=new ci;i.setAttribute("position",new Xe(e,3));const n=new ui({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   `}),a=new Vf(i,n);return a.frustumCulled=!1,a}class hx{rain;dust;constructor(t,e){this.rain=cx(e),this.dust=lx(e),t.add(this.rain.object,this.dust)}update(t,e,i){this.rain.amount.value=t,this.rain.object.visible=t>.012,this.dust.visible=e<13&&t<.1&&i<.12}}const Ns=520,cs=400;class dx{constructor(t,e,i){this.renderer=t,this.a=e;const n=A(-.55,.57,.6).normalize(),a={...i,night:{value:0},sun:{value:1},sunDir:{value:n},ambientLight:{value:new Xt(.24,.255,.29)},keyLight:{value:new Xt(.93,.79,.58)}};this.mood=a,this.birds=[new Qr(e,a,0),new Qr(e,a,1)];const r=new Js(16771265,2.16);r.position.copy(n);const o=new Js(16768689,3.24);o.position.set(.88,.62,-.73);const c=Qt(pe([A(-.55,-.057,-.036),A(-.161,-.05,0),A(.16,-.045,0),A(.46,-.029,-.03)],.061,.039,19),Ii(e.maps.bark,e.maps["bark-n"]));this.perch=c,this.scene.add(...this.birds.map(l=>l.mesh),c,r,o,new no(14806271,13350289,1.66)),this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0)}renderer;a;scene=new Oa;camera=new na(-.416,.416,.32,-.32,.1,4);birds;perch;nursery;mood;target=new Ai(Ns,cs,{samples:4,colorSpace:wi});cache=new Map;draw(t){const e=t.hatched!==void 0;if(this.perch.visible=!e,e&&!this.nursery&&(this.nursery=new Uu(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery&&(this.nursery.group.visible=e),e){const d=this.nursery;d.group.scale.setScalar(4.19/(1+t.ages[0]*.057)),d.pose(t.ages,t.hatched,3.51,0,-1,0),this.camera.position.set(.37,1.9,2.13),this.camera.lookAt(0,.092,.085)}else this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0);this.birds.forEach(d=>d.mesh.visible=!e),e||this.birds.forEach((d,h)=>d.portrait({age:t.ages[h],strength:t.strength[h],full:1,feeds:0,behind:0}));const i=this.renderer,n=i.getRenderTarget(),a=i.getClearColor(new Xt),r=i.getClearAlpha(),o=new Uint8Array(Ns*cs*4);try{i.setRenderTarget(this.target),i.setClearColor(0,0),i.clear(),i.render(this.scene,this.camera),i.readRenderTargetPixels(this.target,0,0,Ns,cs,o)}finally{i.setRenderTarget(n),i.setClearColor(a,r)}const c=new ImageData(Ns,cs),l=Ns*4;for(let d=0;d<cs;d++)c.data.set(o.subarray(d*l,(d+1)*l),(cs-1-d)*l);return c}show(t,e){const i=[e.hatched??-1,...e.ages,...e.strength].map(a=>a.toFixed(3)).join("/");let n=this.cache.get(i);n||(n=this.draw(e),this.cache.size>=6&&this.cache.delete(this.cache.keys().next().value),this.cache.set(i,n)),t.width=Ns,t.height=cs,t.getContext("2d")?.putImageData(n,0,0)}}class ux{constructor(t,e){this.renderer=t,this.a=e;const i=this.renderer,n=this.scene;i.shadowMap.enabled=!0,i.shadowMap.type=1,this.light=new Vv(n,e);const a=this.light.mood;this.terrain=new ny(n,e,a,i),this.forest=new vy(n,i,e,a),this.owl=new il(e,a),this.owl.group.traverse(r=>r.layers.enable(1)),n.add(this.owl.group),this.fauna=new ox(n,e,a),this.weather=new hx(n,a),this.lens=new Xv(i),this.lens.prepare(n,this.camera.lens),i.initTexture(e.maps.feathers)}renderer;a;scene=new Oa;camera=new Bv;owl;light;lens;terrain;forest;fauna;weather;quality="auto";scale=1;frame=0;mean=0;samples=0;adaptive=1;width=0;height=0;adapt=0;gallery;clearing;portrait(t,e){this.gallery??=new dx(this.renderer,this.a,this.light.mood),this.gallery.show(t,e)}resize(t,e,i=this.quality){this.width=Math.max(1,t),this.height=Math.max(1,e),this.quality!==i&&(this.adaptive=1),this.quality=i;const a=Math.min(devicePixelRatio,Math.sqrt((i==="high"?475e4:i==="low"?75e4:i==="balanced"?149e4:245e4)/(this.width*this.height)));this.scale=a*(i==="auto"?this.adaptive:1),this.camera.resize(this.width,this.height),this.lens.resize(Math.max(1,Math.round(this.width*this.scale)),Math.max(1,Math.round(this.height*this.scale)))}timing(t){if(this.quality!=="auto"||t<=0||t>.18||this.frame<40||(this.mean+=t,this.samples++,this.samples<90))return;const e=this.mean*1e3/this.samples;this.mean=this.samples=0;const i=this.adaptive;e>32&&(this.adaptive=$(this.adaptive-.16,.52,1)),e<18.8&&(this.adaptive=$(this.adaptive+.08,.52,1)),Math.abs(i-this.adaptive)>.001&&this.resize(this.width,this.height)}update(t,e,i){const n=t.bird,a=t.air,r=this.camera,o=i?.attention()??r.attention(t,e);this.fauna.prepare(t,o),this.owl.update(n,a,o,e),i||r.update(t,this.owl,e),this.adapt=ae(this.adapt,t.vision?1:0,t.vision?1.16:3.9,e);const c=t.ripple;this.light.mood.ripple.value.set(c.x,c.z,c.at),this.fauna.update(t,this.owl,e,i),i?.name==="loss"?(this.clearing||(this.clearing=new pv(this.a),this.scene.add(this.clearing.group)),this.clearing.group.visible=!0,this.clearing.update(i.time)):this.clearing&&(this.clearing.group.visible=!1),i&&i.frame(r,this.owl,this.fauna.mother),this.weather.update(a.rain,n.agl,a.night);const l=i?.name==="loss"&&i.time>5&&i.time<12.66?this.fauna.mother.group.position:this.owl.group.position;this.light.update(a,l,!n.flying&&!t.listening)}draw(t){const e=this.renderer,i=t.bird,n=this.camera,a=this.quality==="low"||this.adaptive<.76;this.owl.detail(n.lens,a),this.fauna.detail(n.lens,a),this.fauna.mother?.detail(n.lens,a),this.forest.update(i),this.terrain.update(i.x,i.z),(!a||this.frame%2===0)&&this.terrain.river.draw(e,this.scene,n.lens),e.shadowMap.autoUpdate=!a||this.frame%2===0,this.lens.draw(this.scene,n.lens,t.air,n.focus,n.aperture*(a?.63:1),this.adapt),this.frame++}}const Ur=["fair","breeze","showers","mist"],sl={fair:"Clear",breeze:"Rising wind",showers:"Rain",mist:"Ground mist"};class fx{hour=19.36;day=1;time=0;weather="fair";wind={x:0,z:0};drift={x:0,z:0};windSpeed=0;windFrom=0;rain=0;fog=0;wet=0;groundWet=0;solar=0;sunBearing=.27;sunlight=0;dusk=0;night=0;rate=1;advancing=0;get skipping(){return this.advancing>0}get phase(){return this.hour<5.2||this.hour>=21.1?"Night":this.hour<6.7?"First light":this.hour<18.45?"Daylight":this.hour<19.83?"Golden hour":"Twilight"}constructor(){this.update(0,{x:0,z:0})}advance(t=!1,e=!1){if(e){this.advancing=(this.hour<5.2?5.52:29.52)-this.hour;return}if(t){this.advancing=(this.hour>=19.24?43.32:19.32)-this.hour;return}const i=[5.52,9.2,19.32,20.24,22,29.52].find(n=>n>this.hour+.08);this.advancing=i-this.hour}stop(){this.advancing=0}change(){this.weather=Ur[(Ur.indexOf(this.weather)+1)%Ur.length]}update(t,e){this.time+=t;const i=this.time;if(this.advancing>0){const l=Math.min(this.advancing,Math.max(.22,this.advancing*1.55)*t);this.advancing-=l,this.hour+=l}else this.hour+=t*this.rate/270;this.hour>=24&&(this.hour-=24,this.day++);const n=(this.hour-5.56)*Math.PI/14.35;this.solar=Math.sin(n)*.82,this.sunBearing=.275+(n-Math.PI)*.84,this.sunlight=b(-.04,.095,this.solar),this.dusk=1-b(.03,.36,Math.abs(this.solar)),this.night=b(-.015,-.235,this.solar);const a=this.weather==="showers";this.rain=ae(this.rain,a?.82:0,1.1,t),this.fog=ae(this.fog,this.weather==="mist"?1:a?.38:0,.72,t),this.wet=$(this.wet+(this.rain>.08?t*this.rain*.024:-t*.009)),this.groundWet=ae(this.groundWet,this.rain,this.rain>.08?.097:.004+this.sunlight*.014,t);const r=.34*Math.sin(i*.57+e.z*.012)+.24*Math.sin(i*.186-e.x*.042)+.12*Math.cos(i*1.63),o=a?3.35:this.weather==="breeze"?4.35:this.weather==="mist"?.48:1.24;this.windSpeed=t===0?o:ae(this.windSpeed,o*$(1+r*.56,.5,1.55),2.5,t),this.windFrom=(293+18*Math.sin(i*.043)+5*Math.sin(.45*i+e.x*.05))*iv;const c=He(this.windFrom+Math.PI);this.wind.x=c.x*this.windSpeed,this.wind.z=c.z*this.windSpeed,this.drift.x+=t*this.wind.x,this.drift.z+=t*this.wind.z}vertical(t){return this.windSpeed*(Math.sin(t.x*.18+this.time*.25)*.047+Math.cos(t.z*.21-this.time*.63)*.027)}get moonlight(){return it(.5,1,.5+.5*Math.cos((this.day-1)/29.5*Gt))}}const px=new Set(["pause","resume","guide","settings","map","notes","fullscreen","look","quiet","sound","instrument","view","night"]),mx=new Set(["home","perch","wait","dusk","weather","watch"]),gx=3,vx=7,yx=.3,xx=2.6;function bx(s,t,e){for(let i=2;i<=e+5;i+=1.5)if(Fi(s.x+t.x*i,s.z+t.z*i)<.35)return!1;for(const i of jc){const n=i.x-s.x,a=i.z-s.z,r=n*t.x+a*t.z;if(!(r<1.4||r>e+6)&&Math.abs(n*t.z-a*t.x)<i.radius+1.7)return!1}return!0}class Mx{constructor(t){this.world=t}world;stage=null;held=!1;reason=null;attempts=0;prey=null;distance=0;moved=()=>{};ended=t=>{};perch=null;spot={x:0,z:0};waiting=null;taught=new Set;missAt=0;since=0;loud=0;clock=0;get active(){return this.stage!==null}get calm(){return this.world.air.windSpeed<xx}get card(){return this.stage?this.stage==="retry"?this.reason:this.waiting?this.waiting:this.stage==="glide"||this.stage==="approach"?null:this.stage:null}begin(){const t=this.world,e=t.bird;if(this.stage)return!0;if(!e.perch)return t.say(e.flying?"Settle on a perch to begin the lesson":"Fly up to a perch to begin the lesson"),!1;if(t.carry)return t.say("Deliver or eat your catch before the lesson"),!1;if(!this.calm)return t.say("Too windy for the lesson · It works best in calm air"),!1;const i=this.choose(e.perch);if(!i)return t.say("This perch is too low for the lesson · The nest tree works well"),!1;this.perch=e.perch,this.spot=i;let n=1/0;for(const a of t.life.animals){if(a.species==="rabbit")continue;const r=Et(a,this.spot)+(a.mode==="hidden"?30:0);r<n&&(n=r,this.prey=a)}return this.attempts=0,this.taught.clear(),this.missAt=t.missAt,t.air.stop(),t.abort(),t.listen(!1),this.settle(),this.stage="listen",!0}choose(t){const e=Dt(t,Yc(t)),i=this.world.air.wind;let n=null,a=1/0;for(let r=0;r<24;r++){const o=(r%2?1:-1)*Math.ceil(r/2)*.2618,c=t.angle+o;if(Math.abs($t(c-e))<.9)continue;const l=He(c),d=t.y+An-Be(t.x+l.x*10,t.z+l.z*10);if(d<gx)continue;const h=i.x*l.x+i.z*l.z,u=$(1+h/vx,.5,1.3);for(const f of[0,1.5,-1.5]){const p=$(Math.max(8+.5*d,2*d),9,22),v=$(p*u,7,Math.max(p,2.8*d))+f,g=Math.abs(o)+Math.abs(f)*.1+Math.max(0,-h)*yx;g>=a||!bx(t,l,v)||(a=g,n={x:t.x+l.x*v,z:t.z+l.z*v})}}return n}suits(t){return!!t&&!!this.choose(t)}settle(){const t=this.prey,e=this.spot,i=this.world.air.time;t.x=e.x,t.z=e.z,t.y=Be(e.x,e.z),t.den={x:e.x,z:e.z},t.mode="still",t.until=i+.9,t.speed=t.alarm=t.steps=0,t.nextNoise=i+.25,t.heardAt=i,t.sound={x:e.x,z:e.z},t.volume=.9}tend(){const t=this.prey,e=this.world.air.time,i=Et(t,this.spot);t.mode!=="forage"&&t.mode!=="still"?this.settle():i>4?this.settle():i>1.4&&(t.heading=Dt(t,this.spot)),t.alarm=t.steps=0,e-t.heardAt>2.4&&(t.nextNoise=Math.min(t.nextNoise,e))}fail(t){const e=t==="high"||t==="wide"||t==="adrift";this.reason=e&&this.loud>.5?"flapped":t,this.waiting=null,this.held=this.world.bird.flying,this.stage="retry"}hold(t){this.waiting=t,this.held=!0}learned(t){this.taught.has(t)||(this.taught.add(t),this.world.progress("step"))}release(){this.learned(this.waiting),this.waiting==="glide"&&(this.stage="approach"),this.waiting=null,this.held=!1,this.since=this.world.bird.airTime}launch(){const t=this.world,e=this.prey;e.heardAt=Math.max(e.heardAt,t.air.time-1),e.mode==="hidden"&&this.settle(),t.pursue(e),this.missAt=t.missAt,this.loud=this.clock=0,this.learned("launch"),this.stage="glide"}again(){const t=this.world;this.attempts++,t.perchAt(this.perch),this.settle(),this.missAt=t.missAt,this.held=!1,this.reason=null,t.listen(!0),t.attend(this.prey),this.stage="find",this.moved()}stop(t=!1){this.stage&&(this.stage=this.waiting=this.prey=this.reason=null,this.held=!1,this.ended(t))}update(){const t=this.world,e=t.bird,i=this.prey;if(!(!this.stage||!i))switch(e.flying||(this.distance=Et(e,i)),this.stage){case"listen":this.tend(),e.flying?this.fail("adrift"):t.listening&&(t.attend(i),this.learned("listen"),this.stage="find");break;case"find":this.tend(),e.flying?this.fail("adrift"):t.listening?t.selected!==i&&t.attend(i):this.stage="listen";break;case"glide":case"approach":{if(i.steps=0,t.input.beat&&(this.loud+=e.airTime-this.clock),this.clock=e.airTime,t.carry){this.stage="caught",t.caught>1&&t.progress(),this.since=t.air.time;break}const n=t.missAt>this.missAt;if(!e.flying)this.fail(n?t.miss:"landed");else if(n)this.fail(t.miss);else if(t.guide||e.airTime>16||Et(e,i)>60)this.fail("adrift");else if(this.waiting){const a=t.input;(this.waiting==="glide"?a.pitch<-.3||Math.abs(a.bank)>.3:a.feet)&&this.release()}else if(this.stage==="glide"){if(e.airTime<.38)break;this.taught.has("glide")?this.stage="approach":this.hold("glide")}else!this.taught.has("talons")&&Et(e,i)<$(8.5+(e.agl-3)*1.1,8.5,13.5)&&e.airTime>this.since+.15&&this.hold("talons");break}case"caught":(!t.carry||e.flying||t.air.time-this.since>24)&&this.stop(!0);break}}act(t){if(!this.stage)return!1;const e=this.world;return t==="skip"?(this.stop(),!0):t==="confirm"?(this.stage==="retry"?this.again():this.waiting?(this.waiting==="talons"&&(e.strikeTime=5),this.release()):this.stage==="caught"?this.stop(!0):this.stage==="listen"?e.listen(!0):this.stage==="find"&&this.launch(),!0):px.has(t)?!1:this.held?!0:this.stage==="caught"?!1:t==="hunt"?(this.stage==="listen"?e.listen(!0):this.stage==="find"?this.launch():e.pursue(this.prey),!0):mx.has(t)}}const _x={start:14.36,seconds:2.2,gain:1.1,notes:[[14,30,.45],[34,58,.68],[96,141,1],[151,179,.83]]},Sx={start:21.64,seconds:2.17,gain:-1,notes:[[20,32,.48],[34,85,.83],[109,149,1],[158,197,.75]]},wx={start:44.8,seconds:2.24,gain:-1.7,notes:[[15,27,.44],[27,67,.88],[94,138,1],[154,189,.89]]},Tx={start:65.33,seconds:1.85,gain:.7,notes:[[12,23,.38],[34,88,1],[107,149,.82]]},Ex={start:80.26,seconds:2.28,gain:1.2,notes:[[15,33,.66],[37,79,.95],[106,154,1],[156,202,.81]]},Ax={start:102.32,seconds:2.35,gain:-3.1,notes:[[16,34,.48],[38,81,.83],[111,156,1],[167,203,.9]]},Rx={start:123.16,seconds:2.38,gain:-2.5,notes:[[15,33,.61],[37,81,.94],[106,139,1],[163,198,.84]]},Cx={start:154.77,seconds:2.52,gain:-1.9,notes:[[9,25,.52],[31,80,.86],[113,155,1],[174,207,.78]]},Px={start:174.1,seconds:2.54,gain:-3.5,notes:[[14,29,.37],[38,90,.86],[123,166,1],[184,222,.88]]},Lx={start:204.12,seconds:2.77,gain:-.9,notes:[[9,26,.49],[33,49,.66],[49,77,.76],[112,156,1],[176,211,.88],[232,253,.4]]},Dx={start:227.06,seconds:2.71,gain:-2.2,notes:[[18,31,.46],[44,60,.6],[61,100,.78],[137,181,1],[201,235,.85]]},Ix={start:297.29,seconds:2.05,gain:-.1,notes:[[15,62,1],[82,120,.81],[137,160,.39]]},Fx={start:18.06,seconds:.74,gain:-1,notes:[[12,53,.79]]},Nx={start:54.32,seconds:1.04,gain:-6.2,notes:[[17,76,1]]},kx={start:118.04,seconds:.8,gain:-2.1,notes:[[10,58,.79]]},Ux={start:180.54,seconds:.8,gain:-3.7,notes:[[19,64,.89]]},zx={start:193.6,seconds:.82,gain:-3.8,notes:[[15,62,.94]]},Bx={start:279.4,seconds:.86,gain:-7.1,notes:[[17,61,1]]},Ox={cove:_x,close:Sx,rise:wx,short:Tx,hollow:Ex,carry:Ax,ridge:Rx,drift:Cx,far:Px,extra:Lx,split:Dx,two:Ix,softCry:Fx,highCry:Nx,rasp:kx,sharp:Ux,lowCry:zx,rough:Bx},Hu={call:{clip:"call",offset:0,seconds:2.78,notes:[[10,31,.73],[47,66,.87],[69,85,.89],[84,122,.94],[149,201,1],[215,247,.96]]},reply:{clip:"reply",offset:0,seconds:2.78,notes:[[12,31,.75],[46,65,.91],[66,81,.92],[80,114,1],[144,161,.84],[160,193,.93],[206,240,.88]]}};let fd=0;for(const[s,t]of Object.entries(Ox))Hu[s]={clip:"voices",offset:fd/100,seconds:t.seconds,notes:t.notes},fd+=Math.round(100*t.seconds);const Gx={valley:["call","drift","ridge","split","carry","hollow","far"],fork:["hollow","close","call","short","drift"],air:["two","ridge","short","hollow","cove"],nest:["drift","call","cove","short","carry"],guard:["extra","split","carry","call","far"],vigil:["far","short","drift","two","hollow","call"],opening:["cove"],loss:["ridge"]},Hx={valley:["reply","rise","split","close","hollow"],fork:["rise","reply","cove","softCry","close"],air:["softCry","close","sharp","reply","short","rasp"],nest:["cove","reply","short","lowCry","rise"],guard:["highCry","sharp","rough"],vigil:[],opening:["split"],loss:["hollow"]},Vx=["carry","extra","ridge","far","drift"],Wx=["rough","highCry","sharp","lowCry","rasp"],Xx={chitter:[[[0,10,.51],[14,24,.76],[29,40,.62],[44,53,.34]],[[0,11,.63],[16,26,.89],[32,45,.46]],[[0,9,.43],[12,22,.76],[25,36,.97],[39,51,.68],[53,64,.45]]],pip:[[[0,13,.89],[19,28,.42]],[[0,18,.77]],[[0,10,.61],[27,38,.95],[42,52,.4]],[[0,9,.57],[13,30,.82]]],hatchling:[[[0,22,.93],[54,69,.55]],[[0,26,.82]],[[0,15,.94],[22,41,.64]],[[0,17,.73],[34,48,.95],[61,73,.45]]],beg:[[[0,65,1]],[[0,42,.9],[57,87,.57]],[[0,76,.79]],[[0,28,.6],[33,98,1]]],begHigh:[[[0,41,1],[58,101,.76]],[[0,27,.74],[39,72,.96],[79,99,.54]],[[0,56,.86]],[[0,34,.94],[47,85,.77]]]};function qx(s,t){if(!s)return 0;const e=(t-s.at)*s.rate;if(e<0||e>s.seconds+.06)return 0;let i=0;for(const[n,a,r]of s.notes){const o=(e*100-n)/(a-n);o>-.09&&o<1.07&&(i=Math.max(i,r*b(-.09,.34,o)*b(1.07,.59,o)))}return $(i)}function pd(s,t,e){if(s<3||t<s)return t%s;const i=Math.floor(t/s),n=o=>{const c=Array.from({length:s},(d,h)=>h);if(o===0)return c;const l=ye(Math.imul(o,2654435761)^e);for(let d=s-1;d>0;d--){const h=Math.floor(l()*(d+1)),u=c[d];c[d]=c[h],c[h]=u}return c},a=n(i);let r=t%s;return r<2&&a[0]===n(i-1)[s-1]&&(r=1-r),a[r]}class Yx{sounding=new Map;repeats=new Map;ends(t){const e=this.sounding.get(t);return e?e.at+e.seconds/e.rate:-1/0}pulse(t,e){return qx(this.sounding.get(t),e)}display(t,e){const i=this.sounding.get(t);if(!i||i.seconds<1.1)return 0;const n=(e-i.at)*i.rate,a=i.notes[i.notes.length-1][1]/100;return b(.018,.3,n)*b(a+.37,a-.12,n)}clear(){this.sounding.clear(),this.repeats.clear()}say(t,e,i,n){if(t==="answer"&&e==="vigil")return;const a=this.repeats.get(t)??0;this.repeats.set(t,a+1);const r=n??a,o=t.charCodeAt(0)*3137+e.length*71,c=ye(Math.imul(r+1,2654435761)+o),l=this.sounding.get(t);let d;if(t==="call"||t==="answer"||t==="rival"||t==="alarm"){const h=t==="call"?Gx[e]:t==="answer"?Hx[e]:t==="rival"?Vx:Wx,u=pd(h.length,r,o);let f=h[u];f===l?.name&&h.length>1&&(f=h[(u+1)%h.length]);const p=Hu[f],g=p.seconds<1.1?.99:t==="rival"?.843:t==="answer"?1.092:f==="call"?.987:.932,m=e==="vigil"?r?.72:.94:e==="fork"?.87:e==="air"?.9:1;d={...p,name:f,at:i,rate:g*(.979+.042*c()),level:m*(.965+.07*c())}}else{const h=Xx[t],u=pd(h.length,r,o),f=h[u];d={notes:f,name:t+u,offset:0,seconds:f[f.length-1][1]*.01,at:i,rate:.948+c()*.106,level:.85+.21*c()}}return this.sounding.set(t,d),d}}const al=7.8,wr=39.62,Ra=46.8,md=oo(),gd=[{x:31,y:It.y+6.2,z:-17},{x:26,y:It.y+4.3,z:15}];class Tc{phase="dawn";time=0;birds=[new ea,new ea];paths=[];steer=0;rise=0;outbound=0;flySince=0;heard=0;get airborne(){return this.phase==="flight"||this.phase==="credits"}get gathered(){return this.phase==="listening"||this.phase==="ready"}get quiet(){return this.phase==="listening"||this.airborne}get shade(){return this.airborne?b(Ra-3.37,Ra,this.time):0}get leading(){return this.airborne?b(16,29,this.time):0}get voice(){return this.phase==="listening"&&this.heard>0?this.heard-1:-1}firstLight(t){this.phase==="dawn"&&(t.air.stop(),t.air.hour=5.854,t.air.weather="fair",t.air.update(0,t.bird),t.messageTime=0,this.phase="call",this.time=0)}call(t){if(!(this.phase!=="call"||!t.home||t.carry)){t.listen(!1),this.phase="listening",this.time=0,this.heard=0,this.paths=gd.map((e,i)=>new xu(e,t.brood.nest.family[i],i?-1:1,!0)),t.messageTime=0;for(const e of t.young)Object.assign(e,gd[e.i]),e.visible=!1,e.calling=0,e.peck=e.reaching=e.scamper=e.cling=e.step=0,e.alert=!1}}launch(t){if(this.phase==="listening"){this.phase="call",this.time=0;for(const e of t.young)e.visible=!1}else if(this.phase==="ready")return this.phase="flight",this.time=0,this.flySince=0,this.birds.forEach((e,i)=>e.setDown(t.brood.nest.family[i],t.brood.nest.family[i])),t.abort(),t.listen(!1),!0;return!1}returnToFork(t,e,i,n){const a=t.young[e],r=this.paths[e],o=this.time-al-e*2.32;if(o<0)return!1;const c=r.length/(e?8.38:9.74)+.31,l=c-o,d=.9,h=$((l>d?o:c-d/2-Math.max(0,l)**2/(2*d))/(c-d/2)),u=r.sample(h),f=b(-.235,.065,-l),p=b(-.03,.31,-l),v=b(.17,1.14,-l),g=b(.78,.22,l),m=1-p;return a.visible=!0,Object.assign(a,u.p),a.heading=u.heading+$t(Dt(a,t.bird)-u.heading)*v,a.jump=1-f,a.bank=u.bank*(1-g),a.pitch=it(u.pitch,.3,g)*a.jump,a.flare=g*m,a.spread=(1-.13*f)*m,a.beat=(.08+.87*Math.max(b(.84,.16,o),g))*m,a.phase=(a.phase+i*(4.38+e*.17))%1,a.crouch=.712*b(-.07,.086,-l)*b(.417,.109,-l),a.calling=Math.max(0,a.calling-i),this.heard<=e&&(this.heard=e+1,t.beg(e,1)),l<=0&&l>-i&&n("twig",a,.71),l<-1.15}fly(t,e,i){const n=this.time,a=t.bird,r=t.air,o=t.input,c=b(.7,2.1,n)*b(26,18,n);this.steer=ae(this.steer,c*o.bank,2.48,e),this.rise=ae(this.rise,c*o.pitch,1.86,e);const l=xa(a,r,10.48+.39*Math.sin(n*.61));if(l.bank=$(l.bank+.3*this.steer,-.93,.93),l.path=$(l.path+.204*this.rise,-.32,.31),c>.24&&o.beat&&(l.beat=!0),n>=wr){this.flySince||(this.flySince=n,this.outbound=a.heading);const d=b(wr,wr+2.4,n),h=co(a,r,this.outbound,23.4+.77*(n-wr),10.97);l.bank=it(l.bank,h.bank,d),l.path=it(l.path,h.path,d),d>.35&&(l.beat=h.beat)}a.step(e,md,r,l)&&i("flap",a,.76),t.intent=a.heading;for(const d of t.young){const h=d.i,u=this.birds[h],f=h?1:-1,p=h?1.18:.68;if(n<p){d.heading+=$t(.175+f*.45-d.heading)*(1-Math.exp(-e*6.9)),d.crouch=b(p-.42,p-.086,n)*.96;continue}u.flying||(u.phase=d.phase,u.launch(.175+f*.45),i("youngWing",d,.82));const v=b(h?20.5:15.1,h?28.6:22.4,n),g=f*(2.74+.39*Math.sin(.51*n+2.8*h)+.84*v),m=it(2.43+1.2*h,-5.8+1.1*h,v)+.52*Math.sin(.53*n+h),y=.54*Math.sin(.71*n+4.167*h)+.25+.65*v,x=vc(u,a,r,g,m,y);u.step(e,md,r,x)&&i("youngWing",u,.54),d.x=u.x,d.y=u.y-An,d.z=u.z,d.heading=u.heading,d.pitch=u.pitch,d.bank=u.bank,d.jump=b(0,.19,u.airTime),d.spread=u.spread,d.beat=u.beating,d.flare=u.flare,d.phase=u.phase,d.crouch=.96*(1-b(0,.116,u.airTime))}n>=Ra-1e-8&&(this.phase="credits",t.note("At first light we flew together over the river"))}update(t,e,i){if(this.time+=e,this.phase==="listening"){const n=this.returnToFork(t,0,e,i),a=this.returnToFork(t,1,e,i);n&&a&&(this.phase="ready",this.time=0)}else this.phase==="flight"&&this.fly(t,e,i)}}const ec=1/120,$x=3.7,Vu=19.3,to=5.2,gs=s=>s>=Vu||s<to,ic=(s,t,e)=>{const i=(e-s+24)%24;return i>0&&i<=t},Ec=s=>({side:.7+Ve[s].length*1.1,above:.75+Ve[s].length*.6}),nc={ahead:9,side:3.2},Kx=.9;function Wu({elapsed:s,last:t}){return t===null?s>=23:s>=15.7&&s-t>=al}class ln{air=new fx;bird=new ea;brood=new Iv;young=[new ji(0),new ji(1)];encounters=new zv;practice=null;hints=!0;dawnTime=-100;firstMeal=-100;aloneAt=-100;vigil=null;voices=new Yx;get pending(){return this.brood.clutch?.pending??null}journey=null;homecoming=null;endFlight(t=!1){if(this.homecoming?.phase==="credits"){this.perchAt(It),this.young=[new ji(0),new ji(1)];for(const i of this.young)i.update(this,0);this.homecoming=t?new Tc:null,this.homecoming?.firstLight(this)}}get courtship(){return this.brood.clutch?null:this.journey}static solo(){const t=new ln;t.journey=new uu,t.brood.empty=!0,t.brood.young.forEach(i=>i.age=0),t.young.forEach(i=>i.update(t,0)),t.lastPerch=Yo,t.visits.clear(),t.entries=[];const e=t.bird;return e.x=-108,e.y=22.7,e.z=36,t.air.hour=19.32,t.air.update(0,e),t.launch(Dt(e,Yo)),e.spread=1,e.feet=0,e.speed=10.9,e.gamma=-.138,e.beating=0,e.airTime=1.7,t.go(Yo),t.note("Alone above the west meadow"),t}nest(){this.brood.nest=this.courtship.choice,this.perchAt(It),this.air.stop(),this.air.hour=19.36,this.air.day+=32,this.air.update(0,this.bird),this.listen(!1),this.answerAt=1/0,this.brood.incubate(),this.brood.nextBeg=this.air.time+7.8,this.note(this.brood.nest.drop?"We settled in the lower hollow. Weeks later, two eggs lie under the shelter of the bough.":"We stayed in the fork. Weeks later, two eggs lie in the hollow."),this.young.forEach(t=>t.update(this,0))}static fromEggs(){const t=new ln;return t.brood.incubate(),t.young.forEach(e=>e.update(t,0)),t}finishScene(t=!1){const e=this.brood.clutch;if(!e?.pending)return;const i=e.pending;if(e.pending=null,this.messageTime=0,i==="loss"){(!this.home||this.guide)&&(this.perchAt(It),this.bird.heading=It.angle,this.bird.spread=this.bird.airTime=0,this.bird.restTime=1,this.visits.add(It.name)),this.serveAt=1/0,e.aloneSince=this.nights,this.answerAt=1/0,this.voices.clear(),this.lastCall=this.callReadyAt=-100,this.call=0,this.vigil={attempts:0,elapsed:0,last:null,sawCaption:t},this.aloneAt=-100,this.young=[new ji(0),new ji(1)];for(const n of this.young)n.update(this,0);this.note("A hunter shot my mate on her evening flight. Both owlets now depend on me.")}else i==="opening"?this.progress():(i==="hatch"&&this.progress(),i==="siblings"&&this.emit("family"),this.dawnTime=this.air.time,this.brood.nextBeg=this.air.time+2.5)}tendNest(){const t=this.vigil;if(!t)return;t.last!==null&&this.note("I called into the valley. She did not answer."),this.vigil=null;const e=t.last===null?0:Math.max(0,al-(t.elapsed-t.last));this.aloneAt=this.air.time+e,this.brood.nextBeg=this.aloneAt+12}listenForMate(t){const e=this.vigil;e&&(e.elapsed+=t,Wu(e)&&this.tendNest())}signalId=null;heardBeg=[-100,-100];lastBeg=1;fedAt=-100;get hunter(){return this.site<=0?null:this.young.find(t=>t.hunting&&this.brood.sites[t.i]===this.site)??null}get departing(){const t=this.site;return t<0?null:this.young.find(e=>e.leaving!==null&&e.leaving<12&&this.brood.sites[e.i]===t)??null}get handover(){return this.carry&&Number.isFinite(this.serveAt)?Math.max(0,this.serveAt-this.air.time):null}resumeHandover(t){this.serveAt=this.air.time+t}get teaching(){return this.home&&!this.carry&&!this.feeding&&!this.encounters.alert&&this.young.some(t=>t.approachingParent)}get canEncourage(){return this.young.some(t=>t.canAnswer(this))}get canGive(){const t=this.courtship;return!!(t?.found&&t.close&&!t.visit&&!t.choice.drop&&this.carry&&this.home&&!this.feeding&&!this.air.skipping)}get canPractice(){const t=this.brood.waitingAt(this.site);return!!this.carry&&this.carry!=="rabbit"&&!this.practice&&!this.encounters.alert&&this.site>0&&t>=0&&this.brood.young[t].age>=Yn&&this.brood.young[t].full<=.91&&!this.young[t].enRoute}get site(){return this.home?0:this.bird.perch?ce.indexOf(this.bird.perch):-1}get signal(){const t=this.signalId;if(t===null)return null;if(t===-2&&this.courtship)return{child:-2,point:this.courtship.wingmate,perch:It,label:"A higher hoot"};if(t<0){const e=this.encounters.alert;return e?{child:-1,point:jr(e),perch:this.roost,label:lo[e.kind]}:null}return this.brood.young[t].age>=ue?null:{child:t,point:this.young[t],perch:this.brood.sites[t]?ce[this.brood.sites[t]]:this.roost,label:t?"Younger calling":"Elder calling"}}get watchingMeal(){return this.feeding||(this.air.time-this.fedAt<9||this.air.time-this.firstMeal<13.6)&&this.site===this.brood.servingSite}life=new Ev;input=oo();guide=null;listening=!1;selected=null;intent=.096;look=-.16;guided=!0;slow=!0;vision=!1;mark=null;miss=null;missAt=-100;focus=0;carry=null;meal=null;lastPerch=It;visits=new Set([It.name]);seen=new Set;entries=[];caught=0;nights=0;nightsFed=0;hunts=0;calls=0;flights=0;message="";messageTime=0;sound=()=>{};startle=0;call=0;recovery=0;ripple={x:0,z:0,at:-30};strikeTime=0;bestTime=0;answerAt=1/0;lastSelection=-100;lastCall=-100;callReadyAt=-100;get canCall(){const t=this.vigil;return this.homecoming?.quiet||this.homecoming?.phase==="ready"?!1:this.air.time>=this.callReadyAt&&(!t||t.last===null||t.elapsed-t.last>=4.2)}get awaitingReply(){return Number.isFinite(this.answerAt)}get sinceCall(){return this.air.time-this.lastCall}serveAt=1/0;rand=ye(859);turnFromEdge=!1;nextWild=0;retryLanding=0;remainder=0;lastGuide=null;retryCount=0;pass={closest:1/0,rise:0,feet:!1};flushed=!1;spooked=!1;loudAt=-100;fixed=null;reflex=null;reflexAge=0;constructor(){this.bird.heading=1.435,this.note("First evening at the nest");for(const t of this.young)t.update(this,0)}get feeding(){return this.brood.serving>0&&!!this.brood.servingPrey&&this.site===this.brood.servingSite}get offering(){return this.feeding?this.brood.mealProgress:0}get roost(){return this.brood.nest.perch}get home(){return this.bird.perch===this.roost}get approaching(){return this.guide?.to.kind==="perch"?this.guide.to.point:null}get quarry(){return this.guide?.to.kind==="hunt"?this.guide.to.point:this.selected??this.mark}get tempo(){const t=this.encounters.active;if(t?.kind==="hawk"&&this.bird.flying&&this.slow&&(this.encounters.pursuing||Gi(t)<1.18)){const e=De(this.bird,Ri(t));return 1-.64*b(14,3.8,e)}return 1-.6*this.focus}spot(t){return t.mode!=="hidden"&&Et(this.bird,t)<9?t:t.sound}track(t){this.mark=t,this.pass.closest=1/0,this.flushed=this.spooked=!1}touchdown(){const t=this.bird;if(!t.flying||t.vy>-.25)return null;const e=qo(t);let i=0;for(let r=0;r<4;r++)i=Math.max(0,(e.y-Be(e.x+t.vx*i,e.z+t.vz*i))/-t.vy);if(i>7)return null;const n=e.x+t.vx*i,a=e.z+t.vz*i;return{x:n,y:Be(n,a),z:a}}perchAt(t){t===It&&(t=this.roost),this.abort(),this.track(null),this.bird.setDown(t,t),this.lastPerch=t,this.intent=t.angle,this.strikeTime=this.recovery=this.startle=this.messageTime=0,this.listening=!1,this.selected=null,this.signalId=null}attend(t){this.listening&&this.faceSound(t)}get available(){return this.life.heard(this.bird,this.air,this.bird.flying?this.bird.heading:this.intent)}get situation(){return this.vigil?"vigil":this.encounters.alert?"guard":this.courtship?.inFlight&&!this.courtship.settled?"air":this.home&&this.courtship?.found?"fork":this.home&&this.brood.attended?"nest":"valley"}utterance(t,e=this.air.time,i){switch(t){case"feeding":return this.brood.attended&&this.brood.hatched?this.voices.say("chitter","nest",e):void 0;case"call":case"answer":case"rival":case"alarm":case"beg":case"begHigh":case"pip":case"hatchling":return this.voices.say(t,i??this.situation,e,!i&&t==="call"?Math.max(0,(this.vigil?.attempts??this.calls)-1):void 0)}}emit(t,e=this.bird,i=1,n){this.sound({kind:t,x:e.x,y:e.y,z:e.z,volume:i,species:n,utterance:this.utterance(t)})}progress(t="progress"){!this.vigil&&this.air.time>=this.aloneAt&&this.emit(t)}note(t){const e=ro(this.bird.x,this.bird.z);this.entries.unshift({day:this.air.day,hour:this.air.hour,note:t,place:e}),this.entries.length=Math.min(56,this.entries.length)}say(t,e=$x){this.message=t,this.messageTime=e}rest(t=!1){if(this.tendNest(),this.bird.flying){this.say("Settle on a perch to wait");return}if(this.air.skipping){this.air.stop();return}if(this.homecoming){this.homecoming.phase==="dawn"&&this.air.advance(!1,!0);return}if(this.encounters.alert){this.hints&&this.say("Wait until the young are safe");return}if(this.courtship&&(this.feeding||this.courtship.visit))return;if(this.practice||this.carry&&Number.isFinite(this.serveAt)){this.say("The young are still feeding");return}if(this.courtship?.settled&&this.home){this.carry&&this.feed(),this.nest();return}const e=this.courtship?.firstNight;if(e&&!this.bird.perch&&!t){this.go(this.perchAhead());return}const i=gs(this.air.hour),n=!t&&(e||i&&!this.brood.mature&&this.brood.satisfied);this.listen(!1),this.fedAt=this.firstMeal=this.dawnTime=-100,this.messageTime=0,this.brood.attended&&(this.brood.serving=0),this.air.advance(t||!i&&this.air.phase==="First light",n)}callOut(){const t=this.air,e=t.time,i=this.vigil;if(!this.canCall)return!1;if(i&&(i.last=i.elapsed,i.attempts++),this.lastCall=e,this.callReadyAt=e+4.2,this.calls++,this.emit("call"),this.homecoming){if(this.home&&this.homecoming.phase==="call"&&!this.carry){this.young=[new ji(0),new ji(1)];for(const n of this.young)n.update(this,0)}this.homecoming.call(this),this.answerAt=1/0}else if(this.canEncourage){for(const n of this.young)n.invite(this);this.brood.nextBeg=e+10,this.answerAt=1/0}else this.courtship?(this.courtship.call(this),this.answerAt=this.courtship.firstNight?1/0:e+(this.home||this.courtship.inFlight?2.7:3.58)+this.rand()*.41):this.encounters.alert?.kind==="rival"||this.brood.clutch&&!this.brood.attended?this.answerAt=1/0:this.brood.attended?this.answerAt=e+2.65+this.rand()*.7:(!this.bird.flying||this.rand()<.63)&&(this.answerAt=e+4.7+this.rand()*2.5);return!0}listen(t=!this.listening){this.listening=t,t?this.pickSound():(this.selected=null,this.signalId=null)}audibleBirds(){const t=[];if(this.vigil)return t;this.encounters.alert&&t.push(-1),this.courtship?.chapter==="reply"&&!this.home&&t.push(-2);for(let e=0;e<2;e++)this.brood.young[e].age>=ue||this.brood.startled[e]||(this.carry&&this.brood.sites.some(Boolean)||this.brood.sites[e]&&this.air.time-this.heardBeg[e]<25)&&t.push(e);return t}faceFamily(t){this.signalId=t,this.selected=null,this.lastSelection=this.air.time,this.align(),t>=0&&this.air.time-this.heardBeg[t]>3&&!this.young[t].enRoute&&!this.encounters.alert&&(this.beg(t),this.brood.nextBeg=Math.max(this.brood.nextBeg,this.air.time+5))}beg(t,e){const i=this.young[t],n=this.brood.young[t];this.lastBeg=t,i.calling=1.16,this.emit(t?"begHigh":"beg",i,e??.34+.63*(1-n.full)),this.heardBeg[t]=this.air.time}align(){const t=this.signal,e=this.bird;t&&!e.flying&&(this.intent=Dt(e,t.point),this.look=Math.atan2(t.point.y+.13-e.y,Et(e,t.point)))}pickSound(){const t=this.audibleBirds();if(t[0]<0)return this.faceFamily(t[0]);if(this.carry&&t.length){const i=t.sort((n,a)=>this.brood.tonight[n]-this.brood.tonight[a]||this.brood.young[n].full-this.brood.young[a].full)[0];return this.faceFamily(i)}const e=this.available;if(!e.length&&t.length)return this.faceFamily(t[0]);this.faceSound(e[0]??null)}faceSound(t){this.signalId=null,this.selected=t,this.lastSelection=this.air.time;const e=this.bird;t&&!e.flying&&(this.intent=Dt(e,t.sound),this.look=Math.atan2(Be(t.sound.x,t.sound.z)-e.y,Et(e,t.sound)))}nextSound(t=1){if(!this.listening)this.listen(!0);else{const e=this.bird,i=this.available.sort((d,h)=>Dt(e,d.sound)-Dt(e,h.sound)),n=this.audibleBirds(),a=this.carry&&n.length?n:[...i,...n],r=this.selected??this.signalId,o=r===null?-1:a.indexOf(r),c=o<0?0:(o+t+a.length)%a.length,l=a[c];typeof l=="number"?this.faceFamily(l):this.faceSound(l??null)}}launch(t=this.intent,e){this.tendNest();const i=this.bird;i.flying||(this.serveAt=1/0,this.air.stop(),this.brood.serving=0,this.flights++,this.meal=null,this.homecoming?.launch(this)&&(t=.28,e=void 0),i.launch(t,e),this.emit("takeoff"),this.intent=t,this.listening=!1,this.selected=null,this.signalId=null,this.messageTime=0)}abort(){this.guide=null,this.encounters.pursuing=!1,this.courtship&&(this.courtship.assisted=!1),this.turnFromEdge=!1,this.retryLanding=0,this.retryCount=0}direct(t){const e=this.bird;this.abort(),this.guide=new Pr(t,e,this.air);const i=this.guide.point;e.flying||this.launch(this.crab(Dt(e,i)),t.kind==="hunt"?Math.atan2(i.y-e.y,Et(e,i)):void 0),this.listen(!1)}crab(t){const e=this.air.wind;return t-Math.asin($((e.x*Math.cos(t)+e.z*Math.sin(t))/6.41,-.71,.71))}pursue(t=this.selected??this.available[0]){const e=this.bird,i=t&&t.mode!=="hidden"&&this.air.time-t.heardAt<7.1?t:null;if(e.flying)this.abort(),this.listen(!1),this.strikeTime=1.48,i&&!this.mark&&this.track(i);else{const n=i?.sound;if(n){const a=Math.atan2(Be(n.x,n.z)-e.y,Et(e,n));this.launch(this.crab(Dt(e,n)),a)}else this.launch();this.track(i)}return!0}hunt(t=this.selected??this.available[0]){if(this.tendNest(),this.homecoming?.phase==="ready")return this.launch(),!0;const e=this.encounters.hawk;if(e&&(!this.listening||this.signal?.child===-1))return Gi(e)<3.5?!1:(this.listen(!1),this.track(null),this.abort(),De(this.bird,this.roost)>72?(this.go(It),!0):(this.bird.flying||this.launch(Dt(this.bird,Ri(e,e.time+1.31))),this.encounters.pursuing=!0,!0));const i=this.signal;return i?(this.listen(!1),i.child<0&&(this.home||this.encounters.alert?.kind==="rival")?this.callOut():this.go(i.perch),!0):this.canPractice?(this.feed(),!0):this.courtship&&(this.feeding||this.courtship.visit)?!1:this.courtship?.ready&&!this.listening&&!this.carry?(this.courtship.takeWing(this,!0)||this.go(It),!0):this.courtship?.chapter==="reply"&&!this.home&&!this.listening&&!this.carry?(this.go(It),!0):this.carry?this.courtship&&!this.bird.flying?(this.feed(),!0):(this.say("Carrying a "+Ve[this.carry].name.toLowerCase()+" · Return to the nest or feed here"),!1):this.guide?.to.kind==="hunt"?(this.abort(),this.strikeTime=1.4,!1):this.guided?!t||t.mode==="hidden"||this.air.time-t.heardAt>7.1?(this.listen(!0),this.say("Listening for movement in the grass",2.6),!1):Et(this.bird,t)<1.8&&!this.bird.flying?(this.say("Too close for a stoop"),!1):(this.hunts++,this.direct({kind:"hunt",point:t}),!0):this.pursue(t)}perchAhead(t=Ia){const e=this.bird,i=e.flying?e.heading:this.intent;let n=null,a=1/0;for(const r of t){const o=r===It?this.roost:r;if(o===e.perch)continue;const c=Math.abs($t(Dt(e,o)-i)),l=De(e,o)*(.77+c*c*.66);l<a&&(a=l,n=o)}return n}go(t){if(t===It&&(t=this.roost),this.tendNest(),t===this.bird.perch){this.carry&&(t===this.roost||this.brood.waitingAt(this.site)>=0)?this.feed():this.say(t===this.roost?"At the nest tree":t.name);return}if(t===this.approaching){this.abort(),this.say("Free flight",1.4);return}this.lastGuide=t,this.direct({kind:"perch",point:t})}offer(){const t=this.courtship;if(this.canGive&&t&&this.carry){this.listen(!1),this.brood.present(this.carry),this.note("She accepted a "+Ve[this.carry].name.toLowerCase()+" from my bill"),t.accept(this),this.carry=null,this.bird.load=0,this.serveAt=1/0,this.answerAt=this.air.time+4.34,this.callReadyAt=Math.max(this.callReadyAt,this.answerAt),this.emit("feeding",t.wingmate),this.messageTime=0;return}if(!this.canPractice){this.feed();return}const e=this.brood.waitingAt(this.site);this.practice={site:this.site,child:e,kind:this.carry,time:0},this.carry=null,this.bird.load=0,this.serveAt=1/0,this.air.stop(),this.listen(!1),this.messageTime=0}foraged(t,e){this.brood.forage(t,e.species),this.emit("flutter",e,.59,e.species),this.life.take(e,this.air.time);const i="The "+$e[t]+" owlet caught a "+Ve[e.species].name.toLowerCase()+" on its own";this.note(i),this.hints&&this.site===this.brood.sites[t]&&this.say(i,4.4)}practiceStep(t){const e=this.practice,i=e.time;if(e.time+=t,i<.7&&e.time>=.7&&this.emit("rustle",Tn(e),.85,e.kind),i<cn&&e.time>=cn){this.brood.catches[e.child]++,this.brood.catches[e.child]===1&&this.progress(),this.brood.feed(e.kind,e.site),this.brood.serving=0,this.emit("flutter",Tn(e),.7,e.kind);const n="The "+$e[e.child]+" owlet caught a "+Ve[e.kind].name.toLowerCase();this.note(n),this.say(n,4.8)}e.time>=tl&&(this.practice=null)}feed(){if(this.tendNest(),this.bird.flying){this.strikeTime=1.3;return}const t=this.site;if(this.practice||!this.carry&&(this.meal||this.brood.serving>0))return;if(this.encounters.alert&&this.home){this.hints&&this.say("The young are keeping under cover");return}const e=this.brood.waitingAt(t);if(this.carry&&t>0&&e>=0&&this.young[e].enRoute){this.serveAt=this.air.time,this.hints&&this.say("Waiting for the owlet to land");return}if(!this.brood.mature&&(this.home&&(this.carry||this.brood.cache)||e>=0&&this.carry)){const i=this.carry;this.serveAt=1/0;const n=this.brood.satisfied;if(!this.brood.feed(i,t)){this.say(e<0?"No young are feeding here":"This owlet is full");return}if(this.carry=null,this.bird.load=0,this.journey&&i&&(this.journey.full=$(this.journey.full+.54)),this.fedAt=this.air.time,this.brood.attended){i&&this.brood.served===1&&(this.firstMeal=this.air.time,this.progress()),this.emit("feeding",this.brood.nest.cup),this.note(i?"Delivered a "+Ve[i].name.toLowerCase()+" to my mate":"Shared food from the nest"),this.say(this.brood.hatched?"She is feeding the young":"Your mate has eaten");return}i&&this.brood.meals===1&&this.brood.recipient>=0&&(this.firstMeal=this.air.time),this.emit("feeding",t===0?this.brood.nest.cup:this.bird),!n&&this.brood.satisfied&&this.progress();const a=this.brood.recipient<0;i&&this.note((a?"Cached a ":"Delivered a ")+Ve[i].name.toLowerCase());const r=$e.filter((o,c)=>!this.brood.fed[c]);if(a)this.say("Stored in the nest");else if(!gs(this.air.hour))this.say("Feeding the young");else if(r.length)this.say("Feeding the young · "+(r.length>1?"Both need more tonight":"The "+r[0]+" needs more tonight"),4.6);else{const o=this.brood.loneDependent;this.say(o<0?"Both young fed tonight":"The "+$e[o]+" owlet is fed for tonight")}}else if(this.carry){if(t>=0&&this.brood.sites.some((i,n)=>i===t&&this.brood.startled[n])){this.say("The young need a moment to settle");return}this.note("Fed on a "+Ve[this.carry].name.toLowerCase()),this.meal={kind:this.carry,start:this.air.time},this.journey?.eat(this.carry),this.courtship?.meals===1&&this.progress(),this.carry=null,this.bird.load=0,this.bird.stamina=$(this.bird.stamina+.5),this.emit("feeding"),this.say("Resting after a meal")}else this.home&&this.brood.cache>0&&this.brood.mature?(this.brood.cache--,this.meal={kind:"vole",start:this.air.time,fromCache:!0},this.bird.stamina=$(this.bird.stamina+.27),this.emit("feeding"),this.say("Fed from the cache")):this.say(this.home?"The nest is empty of food":"No prey in your talons")}settle(t,e){const i=this.bird,n=-i.vy,a=this.guide?.to;this.bestTime=Math.max(this.bestTime,i.airTime),this.guide=null,this.strikeTime=0,this.turnFromEdge=!1,this.track(null),i.setDown(e,t),this.intent=i.heading,t?(this.retryCount=0,this.lastPerch=t,this.intent=t.angle,this.visits.has(t.name)||(this.visits.add(t.name),this.note("Perched at "+t.name.toLowerCase())),this.emit("bough"),this.say(t.name,1.8),this.carry&&!this.brood.mature&&(this.brood.attended&&this.home||this.brood.waitingAt(this.site)>=0)&&(this.serveAt=this.air.time+(this.canPractice?7:1.24))):(this.emit("grip",i,$(.44+n*.085,.45,1)),a?.kind==="hunt"&&!this.carry?this.say("The rustle has gone quiet"):a?.kind==="perch"&&this.retryCount<2&&(this.lastGuide=a.point,this.retryLanding=.89,this.retryCount++),n>5.6&&!this.carry&&(i.stamina=$(i.stamina-.092),this.startle=.31,this.say("Hard landing · Flare earlier")))}intercept(){const t=this.bird,e=qo(t),i=Be(t.x,t.z),n=this.guide?.to,a=t.feet>.46&&t.airTime>.31;if(a&&!this.carry&&e.y-i<1.1)for(const r of this.life.animals){if(r.mode==="hidden"||Math.abs(r.x-e.x)>1.2||Math.abs(r.z-e.z)>1.2)continue;const o=Ec(r.species);if(Et(e,r)>o.side||e.y-r.y>o.above||e.y-r.y<-.067)continue;const c=nn(r.x,r.z);this.life.take(r,this.air.time),this.carry=r.species,t.load=Ve[r.species].mass,n?.kind!=="hunt"&&this.hunts++,this.caught++,this.caught===1&&this.progress(),this.seen.add(r.species),this.emit("flutter",e,.46,r.species),this.note("Caught a "+Ve[r.species].name.toLowerCase()),this.settle(null,c),this.say(Ve[r.species].name+" in talons");return}if((a||t.flare>.51)&&t.airTime>.35)for(const r of Ia){const o=r===It?this.roost:r;if(n?.kind==="perch"&&n.point!==o||Et(e,o)>(o.kind==="post"?.374:.495))continue;const c=e.y-o.y;if(!(c<-.31||c>.25||t.speed>10.25)){this.settle(o,o);return}}if(t.y<i+.136||e.y<i+.009&&t.vy<.14&&t.airTime>.24){Fi(t.x,t.z)<-.02?(this.ripple={x:t.x,z:t.z,at:this.air.time},this.emit("splash",t),t.stamina=$(t.stamina-.089),this.air.wet=$(this.air.wet+.29),t.y=i+.236,t.gamma=.37,t.speed=Math.max(5.8,t.speed*.74),this.recovery=1.27):this.settle(null,nn(t.x,t.z));return}for(const r of Na(t)){if(t.y>r.tip+.16||t.y<r.base-.2)continue;const o=Et(r,t),c=r.radius+.142;if(o>=c)continue;const l=(t.x-r.x)/(o||1),d=(t.z-r.z)/(o||1);t.x=r.x+l*(c+.024),t.z=r.z+d*(c+.024);const h=He(t.heading);if(h.x*l+h.z*d<.19){const u=h.x*d-h.z*l>0?1:-1;t.heading=$t(Math.atan2(l,-d)+u*.91),t.bank*=.4,t.speed=Math.max(5.8,t.speed*.69),t.stamina=$(t.stamina-.042),this.recovery=.76,this.startle=.23,this.emit("scrape")}break}n?.kind==="hunt"&&this.guide&&(this.guide.age>14||this.guide.closest<3&&Et(t,this.guide.point)>this.guide.closest+1.12)&&(this.guide=null,this.say("Missed · Listen for another rustle"),this.recovery=.84)}follow(){const t=this.mark,e=this.bird;if(!t)return;if(!e.flying||this.carry){this.track(null);return}const i=(l,d)=>{this.miss=l,this.missAt=this.air.time,this.say(d,4.4)},n=Ve[t.species].name.toLowerCase();if(t.mode==="hidden"){this.spooked||i("cover","The "+n+(this.flushed?" reached cover":" slipped under cover")),this.track(null);return}const a=Et(e,t);if(!this.flushed&&(t.mode==="startle"||t.mode==="running")){this.flushed=!0;const l=this.air.time-this.loudAt<1.2;(a>5.5||l&&a>3)&&(this.spooked=!0,i("flushed",l?"Your wingbeats flushed the "+n+" · Glide in silence":"The "+n+" saw you coming"))}const r=qo(e),o=this.pass,c=Et(r,t);if(c<o.closest)o.closest=c,o.rise=r.y-t.y,o.feet=e.feet>.46;else if(o.closest<4.2&&c>o.closest+2.6){const l=Ec(t.species);o.rise>14||(o.rise>3?i("high","Far above it · Glide down to the grass"):o.feet?o.rise>l.above&&o.closest<l.side*1.6?i("high","Too high · Skim just above the grass"):i("wide","Just wide · Line up earlier"):i("late","Passed over it · Talons out before you arrive")),o.closest=1/0}a>120&&this.track(null)}concentrate(t){const e=this.bird;let i=null;const n=this.mark;if(n&&this.guided&&!this.guide&&e.flying&&!this.input.beat&&Et(e,n)<5.4&&(this.strikeTime=.4),e.flying&&!this.guide&&!this.carry&&(this.input.feet||this.strikeTime>0)&&e.agl<12){const a=He(e.heading),r=$(nc.ahead+(e.agl-3)*1.1,nc.ahead,14);let o=1/0;for(const c of this.life.animals){if(c.mode==="hidden")continue;const l=c.x-e.x,d=c.z-e.z,h=l*a.x+d*a.z;if(h<-.5||h>r)continue;const u=Math.abs(l*a.z-d*a.x);if(u>nc.side)continue;const f=h+u*2-(c===this.mark?4:0);f<o&&(o=f,i=c)}}this.fixed=i,this.focus=ae(this.focus,i&&this.slow?1:0,i?12:6,t)}instinct(t,e){const i=this.fixed,n=this.bird;if(!i||!this.guided||!e.feet){this.reflex=null;return}this.reflex?.to.point!==i&&(this.reflex=new Pr({kind:"hunt",point:i},n,this.air),this.reflexAge=0),this.reflexAge+=t;const a=this.reflex.guide(t,n,this.air),r=Kx*b(0,.3,this.reflexAge);return{bank:it(e.bank*.935,a.bank,r),path:it(-.102+e.pitch*.515-(e.tuck?.9:0),a.path,r),beat:e.beat,flare:Math.max(e.brake?1:0,a.flare*r),tuck:e.tuck&&!e.brake?1-r:0,feet:!0,speed:a.speed}}dawn(){this.dawnTime=this.air.time;const t=this.brood.loneDependent,e=this.brood.firstLight(++this.nights);if(this.brood.attended){e[0]&&this.nightsFed++;const n=this.pending==="hatch"?"The first chick has hatched":this.pending==="siblings"?"The second chick has hatched":e[0]?"Both parents cared for the owlets":"My mate waited for a delivery";this.note(n),this.pending&&(this.air.stop(),this.air.hour=5.52);return}if(e.every(Boolean)){this.nightsFed++;const n=t<0?"Both young were fed":"The "+$e[t]+" owlet was fed";this.note(n+" through the night"),this.say("First light · "+n,4.6);return}const i=e.some(Boolean)?"The "+$e[e.indexOf(!1)]+" owlet":"Both young";this.note(i+" went hungry through the night"),this.say("First light · "+i+" went hungry",4.6)}step(t){const e=this.air,i=this.bird,n=e.hour,a=this.brood.young,r=a.map(g=>Ua(g.age)),o=!this.brood.mature;if(this.homecoming?.phase==="credits"){this.homecoming.update(this,t,()=>{});return}if(e.update(t,i),this.homecoming&&(this.homecoming.update(this,t,(g,m,y)=>this.emit(g,m,y)),this.homecoming.airborne)){this.life.step(t,e,i,()=>{});return}const c=(e.hour-n+24)%24;if(this.meal&&(i.flying||e.skipping||e.time-this.meal.start>=mv(this.meal.kind,this.meal.fromCache))&&(this.meal=null),this.listenForMate(t),this.brood.step(c,t,!this.vigil&&!this.encounters.alert&&!(this.carry&&this.home)),this.journey?.step(this,t,c,(g,m,y)=>this.emit(g,m,y)),!this.courtship&&!this.vigil&&e.time-this.aloneAt>5&&this.encounters.step(this,t,n,c,(g,m,y)=>this.emit(g,m,y)),ic(n,c,to)&&(this.courtship?.firstNight?(this.answerAt=1/0,this.callReadyAt=Math.min(this.callReadyAt,this.voices.ends("call")+.18),this.courtship.firstLight(this),this.progress()):o&&this.dawn()),this.brood.attended||a.forEach((g,m)=>{const y=Ua(g.age);m===0&&y>r[m]&&(ds[r[m]].day<en&&g.age>=en?this.emit("fledge"):g.age<ue&&this.progress());for(let x=r[m]+1;x<=y;x++){if(x===ds.length-1&&this.brood.clutch){this.note("The "+$e[m]+" owlet now hunts on its own");continue}this.note("The "+$e[m]+" owlet "+ds[x].event),x===ds.length-1&&this.say("The "+$e[m]+" owlet has dispersed",6)}}),o&&this.brood.mature&&this.brood.clutch?(this.homecoming=new Tc,this.answerAt=1/0,this.note("Both young can hunt for themselves. At first light I will return to the fork.")):o&&this.brood.mature&&(this.progress(),this.note("Both young have dispersed"+(this.nights?" · Fed on "+this.nightsFed+" of "+this.nights+" nights":""))),this.homecoming?.phase==="dawn"&&(ic(n,c,to)||e.phase==="First light")&&(this.homecoming.firstLight(this),this.callReadyAt=Math.min(this.callReadyAt,this.voices.ends("call")+.18)),!this.courtship&&ic(n,c,Vu)){if(this.brood.dusk(),this.pending==="loss")this.answerAt=1/0,e.stop(),e.hour=19.9,this.listen(!1);else if(this.brood.attended)this.say("Dusk · Bring food to your mate",4.5);else if(!this.brood.satisfied){const g=$e.filter((m,y)=>!this.brood.fed[y]);this.say("Dusk · Feed "+(g.length===2?"both young":"the "+g[0]+" owlet")+" before first light",5)}}if(this.messageTime=Math.max(0,this.messageTime-t),this.startle=Math.max(0,this.startle-t),this.strikeTime=Math.max(0,this.strikeTime-t),this.recovery=Math.max(0,this.recovery-t),this.retryLanding>0&&(this.retryLanding-=t,this.retryLanding<=0&&!i.flying&&this.lastGuide)){const g=this.retryCount;this.go(this.lastGuide),this.retryCount=g}if(this.practice&&this.practiceStep(t),!this.homecoming?.gathered)for(const g of this.young){const m=g.phase,y=g.enRoute,x=g.leaving;g.update(this,t),x!==null&&x<0&&g.leaving!==null&&g.leaving>=0&&this.emit("twig",g,.72),g.visible&&!e.skipping&&(g.phase<m||y&&!g.enRoute)&&Et(g,i)<30&&(y&&!g.enRoute?this.emit("twig",g,.56):g.beat>.4&&this.emit("youngWing",g,.55*g.beat))}if(e.time>=this.serveAt&&this.carry&&i.perch&&!this.encounters.alert){const g=this.brood.waitingAt(this.site);(g<0||!this.young[g].enRoute)&&this.feed()}e.time>this.answerAt&&(this.answerAt=1/0,this.courtship?this.courtship.answer(this,(g,m,y)=>this.emit(g,m,y)):this.brood.attended?(this.emit("answer",this.brood.nest.cup,.78),this.calls===1&&this.note("My mate answered from the nest")):this.brood.clutch||(this.emit("answer",ce[4]),this.calls===1&&this.note("A higher call answered from the west"))),this.call=this.voices.pulse("call",e.time);const l=e.time-this.aloneAt;if(l>0&&l<3&&!e.skipping&&!this.brood.satisfied&&!this.encounters.alert&&(l>=.35&&l-t<.35&&this.beg(1),l>=2.51&&l-t<2.51&&this.beg(0)),!this.vigil&&e.time>this.brood.nextBeg&&!this.brood.mature&&!e.skipping&&!this.practice&&!this.encounters.alert)if(this.brood.attended)this.emit(this.brood.hatched?"hatchling":"pip",this.brood.nest.cup,this.brood.hatched?.88:.55),this.brood.nextBeg=e.time+6.4+this.rand()*10;else{const g=[1-this.lastBeg,this.lastBeg].find(m=>a[m].age<ue&&!this.brood.startled[m]&&a[m].full<.81&&this.brood.tonight[m]<1&&!this.young[m].enRoute);g!==void 0&&this.beg(g),this.brood.nextBeg=e.time+(g===void 0?3.4:(this.brood.sites[g]?5.6:9.1)+this.rand()*7+a[g].full*9)}if(this.life.step(t,e,i,g=>{(!this.vigil&&e.time-this.aloneAt>3.5||this.listening||i.flying)&&this.emit("rustle",g,g.volume,g.species)}),i.beating>.3&&(this.loudAt=e.time),this.follow(),this.concentrate(t),this.listening&&e.time>this.nextWild){this.nextWild=e.time+.15;const g=this.selected;this.signal?this.align():!g||g.mode==="hidden"||e.time-g.heardAt>6.4||this.life.audibility(i,g,e)<.016?this.pickSound():e.time-this.lastSelection>2.7&&Math.abs($t(Dt(i,g.sound)-this.intent))>.87&&this.pickSound(),this.selected&&Et(this.selected,i)<12.5&&this.seen.add(this.selected.species)}if(!i.flying){i.step(t,this.input,e);return}const d=Math.hypot(i.x,i.z),h=(i.x*i.vx+i.z*i.vz)/Math.max(1,d);d>_a-Math.max(10,.92*h)&&h>0&&!this.turnFromEdge?(this.guide=new Pr({kind:"return",point:{x:0,z:0,y:$(i.y,14,38)}},i,e),this.turnFromEdge=!0,this.say("Turning back from the edge of the territory",2.48)):this.turnFromEdge&&(d<_a-17||d<_a-6&&h<-5)&&this.abort();const u=this.guide;u&&(u.retries>4||u.age>74)&&(this.say("Approach broken off"),this.abort());const f=Math.abs(this.input.bank)+Math.abs(this.input.pitch)>.14||this.input.tuck||this.input.brake||this.input.beat;if(this.guide&&!this.turnFromEdge&&f&&this.guide.age>.21){const g=this.guide.to;this.abort(),g.kind==="hunt"&&(this.track(g.point),this.say("You have the stoop · Talons out to strike",2.6))}const p=this.guide?this.input:{...this.input,feet:this.input.feet||this.strikeTime>0},v=this.guide?this.guide.guide(t,i,e):this.encounters.guide(this,f)??this.courtship?.guide(this,f)??this.instinct(t,p);if(v&&this.approaching===It&&this.courtship?.wingmate.flying){const g=it(1.148,.672,b(20,36,Et(i,It)));v.bank=$(v.bank,-g,g)}if(this.recovery>0||i.y>78){const g=this.recovery>0,m={bank:v?.bank??this.input.bank*.68,path:g?.34:-.23,beat:g,feet:!1,flare:0,tuck:0,speed:8};i.step(t,p,e,m)&&this.emit("flap")}else i.step(t,p,e,v)&&this.emit("flap");this.intercept(),i.flying&&(this.intent=i.heading)}advance(t){if(!this.pending){for(this.remainder+=t;this.remainder>=ec-1e-10;)if(this.step(ec),this.remainder-=ec,this.pending){this.remainder=0;break}}}}const vd="nightfall.great-horned-owl.v1";function Ac(s=!1){return{fast:!0,encounters:!0,mornings:!0,volume:.66,muted:!1,music:!0,hints:!0,markers:!0,guided:!0,reduced:s,invert:!1,readout:!1,focus:!0,coach:!0,quality:"auto",view:"follow"}}function yd(s,t){const e=s.bird,i=s.air;return JSON.stringify({format:"nightfall",version:1,prefs:t,site:(e.perch??s.lastPerch).name,ground:e.mode==="earth"?{x:e.x,z:e.z,heading:e.heading}:null,day:i.day,hour:i.hour,weather:i.weather,wet:i.wet,groundWet:i.groundWet,vision:s.vision,young:s.brood.young,tonight:s.brood.tonight,sites:s.brood.sites,landings:s.brood.landings,homecoming:s.homecoming?s.homecoming.phase==="credits"?"credits":s.homecoming.phase==="dawn"?"dawn":"call":void 0,catches:s.brood.catches,wildMeals:s.brood.wildMeals,startled:s.brood.startled,dawns:s.brood.dawns,clutch:s.brood.clutch??void 0,hollow:(s.courtship?.choice??s.brood.nest)===En||void 0,vigil:s.vigil??void 0,journey:s.journey?{chapter:s.journey.chapter,full:s.journey.full,meals:s.journey.meals,gifts:s.journey.gifts,followed:s.journey.followed,led:s.journey.led,shown:s.journey.shown,untilCrows:Math.max(0,s.journey.nextAttack-i.time)}:void 0,watch:s.encounters.last,incident:s.encounters.active,hawkSeen:s.encounters.hawkSeen,practice:s.practice,handover:s.handover,nights:s.nights,nightsFed:s.nightsFed,cache:s.brood.cache,served:s.brood.served,meals:s.brood.meals,stamina:e.stamina,high:e.high,travel:e.travel,bestTime:s.bestTime,caught:s.caught,hunts:s.hunts,calls:s.calls,flights:s.flights,carry:s.carry,visits:[...s.visits],seen:[...s.seen],entries:s.entries})}function Ce(){throw new Error("Choose an intact Noctua field record.")}function de(s,t=0,e=1e12){return(typeof s!="number"||!Number.isFinite(s)||s<t||s>e)&&Ce(),s}function $i(s,t){return(typeof s!="string"||!t.includes(s))&&Ce(),s}function xd(s,t=180){return(typeof s!="string"||s.length>t)&&Ce(),s}function Bn(s,t){return(!Array.isArray(s)||s.length!==2)&&Ce(),s.map(t)}function yi(s,t=1e12){const e=de(s,0,t);return Number.isInteger(e)||Ce(),e}function ks(s,t){return typeof s=="boolean"?s:t}function Rc(s){s.length>128e3&&Ce();const t=JSON.parse(s);(!t||t.format!=="nightfall"||t.version!==1||typeof t.prefs!="object"||!t.prefs)&&Ce();const e=new ln,i=e.air,n=e.bird,a=t.prefs,r=Ac();for(const h of["fast","mornings","encounters","hints","markers","guided","muted","music","reduced","invert","readout","focus","coach"])r[h]=ks(a[h],r[h]);r.quality=$i(a.quality,["auto","high","balanced","low"]),r.view=$i(a.view,["eyes","wide","follow"]),r.volume=de(a.volume,0,1),e.guided=r.guided,e.hints=r.hints,e.brood.fast=r.fast,e.encounters.enabled=r.encounters,e.vision=ks(t.vision,!1),t.hollow!==void 0&&typeof t.hollow!="boolean"&&Ce();const o=t.hollow===!0;o&&t.clutch&&(e.brood.nest=En);const c=Ia.find(h=>h.name===t.site);c||Ce();const l=c===It?e.roost:c;if(e.lastPerch=l,t.ground){const h=nn(de(t.ground.x,-300,300),de(t.ground.z,-300,300));(h.y<=0||Math.hypot(h.x,h.z)>250)&&Ce(),n.setDown(h,null),n.heading=de(t.ground.heading,-10,10),e.intent=n.heading}else n.setDown(l,l),e.intent=l===e.roost?.096:l.angle,n.heading=l===e.roost?1.435:l.angle;i.day=Math.floor(de(t.day,1)),i.hour=de(t.hour,0,24),i.wet=de(t.wet,0,1),i.groundWet=de(t.groundWet??0,0,1),i.weather=$i(t.weather,Ur),i.update(0,n),n.stamina=de(t.stamina,0,1),n.high=de(t.high),n.travel=de(t.travel);for(const h of["caught","hunts","flights","bestTime"])e[h]=de(t[h]);if(e.calls=yi(t.calls),(!Array.isArray(t.young)||t.young.length!==2)&&Ce(),e.brood.young=t.young.map(h=>({age:de(h.age,0,ue),full:de(h.full,0,1),feeds:Math.floor(de(h.feeds)),behind:de(h.behind??0),strength:de(h.strength??1,0,1)})),t.tonight===void 0?e.brood.dusk():!Array.isArray(t.tonight)||t.tonight.length!==2?Ce():e.brood.tonight=t.tonight.map(h=>de(h,0,1)),e.nights=Math.floor(de(t.nights??0)),e.nightsFed=Math.floor(de(t.nightsFed??0,0,e.nights)),t.clutch!==void 0){const{hatched:h,aloneSince:u,pending:f}=t.clutch,p=e.brood.clutch={hatched:yi(h,2),aloneSince:u===null?null:yi(u,e.nights),pending:f===null?null:$i(f,Dv)};(p.hatched!==Math.min(2,e.nights)||p.aloneSince!==null&&(p.aloneSince<4||p.pending!==null)||p.pending==="opening"&&e.nights!==0||p.pending==="hatch"&&e.nights!==1||p.pending==="siblings"&&e.nights!==2||p.pending==="loss"&&e.brood.young[1].age<16||p.aloneSince===null&&e.brood.young.some(v=>v.age>=30))&&Ce()}if(t.vigil!==void 0){const h=e.brood.clutch;(!h||h.aloneSince!==e.nights||h.pending||t.incident||t.practice||!t.vigil)&&Ce();const u=de(t.vigil.elapsed,0),f=t.vigil.last===null?null:de(t.vigil.last,0,u),p=yi(t.vigil.attempts??+(f!==null),e.calls),v={elapsed:u,last:f,attempts:p,sawCaption:ks(t.vigil.sawCaption,!1)};(f!==null!=p>0||Wu(v))&&Ce(),e.vigil=v}if(t.journey!==void 0){const h=e.journey=new uu,u=t.journey;h.chapter=$i(u.chapter,bv),o&&(h.chapter!=="paired"&&Ce(),h.choice=En,t.clutch||h.wingmate.setDown(h.choice.mate,h.choice.mate)),h.full=de(u.full,0,1),h.meals=yi(u.meals),h.gifts=yi(u.gifts??0),h.gifts&&!h.ready&&Ce(),h.followed=de(u.followed,0,7.5),h.led=de(u.led,0,8.5),h.shown=ks(u.shown,!1),h.nextAttack=de(u.untilCrows,0,150),h.nextCall=4,e.brood.empty=!e.brood.clutch,(e.brood.empty?e.nights||e.brood.young.some(f=>f.age>0)||t.incident||t.practice||t.handover||t.served||t.cache||t.sites?.some(Boolean):h.chapter!=="paired")&&Ce(),(h.chapter!=="solitary"&&!h.meals||h.chapter==="paired"&&h.led<8.5||h.chapter==="lead"&&h.followed<7.5)&&Ce()}if(o&&!e.journey&&!t.clutch&&Ce(),t.sites!==void 0){const h=Bn(t.sites,u=>yi(u));h[0]&&h[0]===h[1]&&Ce(),h.forEach((u,f)=>{u&&(!xc.includes(u)||e.brood.young[f].age<ka||e.brood.attended)&&Ce()}),e.brood.sites=h}if(t.landings!==void 0&&(e.brood.landings=Bn(t.landings,h=>yi(h,2))),t.catches!==void 0&&(e.brood.catches=Bn(t.catches,h=>yi(h))),t.wildMeals!==void 0&&(e.brood.wildMeals=Bn(t.wildMeals,h=>yi(h))),t.startled!==void 0&&(e.brood.startled=Bn(t.startled,h=>de(h,0,22))),t.dawns!==void 0){(!Array.isArray(t.dawns)||t.dawns.length>160)&&Ce();let h=0;e.brood.dawns=t.dawns.map(u=>{const f=yi(u.night,e.nights);return f<=h&&Ce(),h=f,{night:f,...u.hatched===void 0?{}:{hatched:yi(u.hatched,2)},ages:Bn(u.ages,p=>de(p,0,ue)),strength:Bn(u.strength,p=>de(p,0,1)),fed:Bn(u.fed,p=>typeof p=="boolean"?p:Ce())}})}if(e.encounters.last=yi(t.watch??0,e.nights+1),e.encounters.hawkSeen=ks(t.hawkSeen,!1),t.incident!=null&&r.encounters){const h=t.incident;e.encounters.active={kind:$i(h.kind,Nv),child:yi(h.child,1),time:de(h.time,0,90),guard:de(h.guard,0,14),escape:de(h.escape,0,6.5),safe:ks(h.safe,!1)};const u=e.encounters.active;if(e.brood.nest.drop&&(u.drop=e.brood.nest.drop),u.kind==="hawk"){e.encounters.hawkSeen=!0;const f=h.breakaway;if((u.guard>2||!Number.isInteger(u.guard)||!!f!=u.guard>0||u.guard===2!==u.safe||u.safe&&!u.escape)&&Ce(),f){const p=de(f.side,-1,1);Math.abs(p)!==1&&Ce(),u.breakaway={at:de(f.at,0,u.time),side:p,elevation:de(f.elevation,-1.31,2.38)}}}}if(t.practice!=null){const h=t.practice,u=yi(h.child,1),f=yi(h.site);(!f||f!==e.brood.sites[u]||e.brood.young[u].age<Yn)&&Ce(),e.practice={site:f,child:u,kind:$i(h.kind,["vole","mouse"]),time:de(h.time,0,tl)}}e.young=[new ji(0),new ji(1)];for(const h of e.young)h.update(e,0);for(const h of["cache","served","meals"])e.brood[h]=Math.floor(de(t[h]));(!Array.isArray(t.visits)||!Array.isArray(t.seen)||!Array.isArray(t.entries)||t.entries.length>56)&&Ce();const d=Object.keys(Ve);if(t.carry!==null&&(e.carry=$i(t.carry,d),n.load=Ve[e.carry].mass,t.handover!=null&&((!n.perch||e.site<0||e.practice)&&Ce(),e.resumeHandover(de(t.handover,0,7.01)))),e.visits=new Set(t.visits.map(h=>$i(h,Ia.map(u=>u.name)))),e.seen=new Set(t.seen.map(h=>$i(h,d))),e.entries=t.entries.map(h=>({day:Math.round(de(h.day,1)),hour:de(h.hour,0,24),place:xd(h.place,52),note:xd(h.note)})),t.homecoming!==void 0){const h=$i(t.homecoming,["dawn","call","credits"]);(!e.brood.clutch||!e.brood.mature||e.brood.attended||e.pending||e.vigil||e.practice||t.incident)&&Ce();const u=e.homecoming=new Tc;u.phase=h,h==="credits"&&(u.time=Ra)}return{world:e,prefs:r}}class Xu{constructor(t,e=!1,i=!1){this.initial=t,this.testBuild=e,this.firstFlight=i}initial;testBuild;firstFlight;get key(){return this.testBuild?vd+".test":vd}get preview(){return this.firstFlight||this.initial!==void 0}local=!0;unreadable=!1;load(t=!1){if(this.firstFlight)return this.local=!1,{world:ln.solo(),prefs:Ac(t)};if(this.initial!==void 0){this.local=!1;const i=Rc(this.initial);return i.prefs.reduced=t,i}let e;try{e=localStorage.getItem(this.key)}catch{this.local=!1}if(e)try{return Rc(e)}catch{this.unreadable=!0}return{world:ln.solo(),prefs:Ac(t)}}store(t,e,i=!1){if(this.preview||this.unreadable&&!i)return!1;try{return localStorage.setItem(this.key,yd(t,e)),this.local=!0,this.unreadable=!1,!0}catch{return this.local=!1,!1}}download(t,e){const i=document.createElement("a"),n=URL.createObjectURL(new Blob([yd(t,e)],{type:"application/json"}));i.href=n,i.download="Noctua-day-"+t.air.day+".json",i.click(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}}const Zx={step:[[0,57,.65,.042,0],[.18,62,.83,.05,.05]],progress:[[0,38,1.95,.03,.2,!0],[0,57,1.53,.046,0],[.32,62,1.63,.05,.05],[.72,64,1.41,.032,-.2],[1.03,69,1.29,.028,-.2]],bond:[[0,38,8.6,.042,-.19,!0],[.7,57,6.8,.052,.23],[1.73,62,6.2,.044,-.26],[2.31,52,6.5,.022,.3,!0],[3.62,64,5.5,.033,.21],[4.08,45,6.55,.026,-.34,!0],[5.92,59,5.72,.042,-.19],[7.91,54,5.42,.036,.18],[8.2,62,6.4,.024,-.15]],family:[[0,45,4.62,.021,-.21,!0],[.33,62,3.7,.028,-.2],[1.26,64,4.65,.02,.18],[2.49,57,4.13,.025,0]],fledge:[[0,38,5.6,.033,-.2,!0],[.58,57,4,.034,.2],[1.28,62,4.2,.037,-.21],[2.71,66,5.2,.029,.23],[3.64,69,4.6,.019,-.17]]};function Cc(s,t,e,i){const n=s.currentTime+.035;for(const[a,r,o,c,l,d]of Zx[e]){const h=s.createStereoPanner();h.pan.value=l,h.connect(t);const u=440*2**((r-69)/12),f=n+a,p=d?[.84,.43,.24,.121,.06,.043,.029]:[1,.34,.139,.071,.03,.017];for(const v of[-1,1])p.forEach((g,m)=>{const y=f+.003*(v+1)+m*66e-5,x=m+1,_=o/(1+m*(d?.034:.51)),S=s.createOscillator(),T=s.createGain(),M=u*x*(1+17e-5*m*m)*(1+v*(d?.0023:83e-5));if(S.frequency.setValueAtTime(M*(d?.993:1.004),y),S.frequency.exponentialRampToValueAtTime(M,y+(d?.49:.06)),d)for(let E=1;E<_-.4;E+=.172)S.frequency.linearRampToValueAtTime(M*(1+.0015*Math.sin(27*E+m*.18)),y+E);const w=g*c*i*.56,R=d?_*.28:.012+.007*m;T.gain.setValueAtTime(0,y),T.gain.linearRampToValueAtTime(w,y+R),d?T.gain.linearRampToValueAtTime(.77*w,y+_*.59):T.gain.exponentialRampToValueAtTime(.31*w,y+_*.24),T.gain.exponentialRampToValueAtTime(2e-6,y+_),S.connect(T),T.connect(h),S.start(y),S.stop(y+_+.003)})}}function jx(s){const t=s.homecoming;if(t?.airborne)return 1-b(42.4,48.4,t.time);const e=s.courtship;return!e?.inFlight||e.visit||!e.wingmate.flying||s.carry||s.vigil||!s.bird.flying&&!s.home?0:b(43,14,De(s.bird,e.wingmate))}class Jx{performance;since=-1/0;together=-1/0;answering=-1/0;leading=-1/0;clip;loading=!1;async prepare(t,e){this.loading=!0;try{const i=await fetch(e),n=await t.decodeAudioData(await i.arrayBuffer());if(n.duration<96.5||n.numberOfChannels!==2)throw Error("Incomplete river score");this.clip=n}catch{this.clip=null}finally{this.loading=!1}}call(t){this.answering=Math.max(this.answering,t)}lead(t){this.leading=t}cut(t){this.performance?.source?.stop(t+.24),this.performance=void 0,this.since=this.together=this.answering=this.leading=-1/0}update(t,e,i,n,a){const r=t.currentTime,o=i.courtship,c=i.homecoming;(o?.found||c?.gathered||c?.airborne)&&n&&!this.loading&&this.clip===void 0&&this.prepare(t,a());const l=jx(i);if(l>0)this.since===-1/0&&(this.since=r),this.together=r;else if(r-this.together>4.5)return this.since!==-1/0&&this.cut(r),!o&&!c?.gathered&&!c?.airborne&&!this.loading&&(this.clip=void 0),0;if(!this.performance){if(!n||this.clip===void 0||!l)return 0;const p=t.createGain();if(p.gain.value=0,p.connect(e),this.performance={gain:p,next:r},this.clip){const v=t.createBufferSource();v.buffer=this.clip,v.loop=!0,v.loopStart=(this.clip.duration-96)*.5,v.loopEnd=v.loopStart+96,v.connect(p),v.start(r,v.loopStart+(r-this.since)%96),this.performance.source=v}}const d=this.performance;!d.source&&r>=d.next&&l&&(Cc(t,d.gain,"bond",1),d.next=r+10.87);const h=r<this.answering,u=.106*b(0,1.54,r-this.leading)*b(10.6,6.13,r-this.leading),f=(o?.chapter==="follow"?.67:.74)+u;return d.gain.gain.setTargetAtTime(l*f*(h?.57:i.listening?.36:1),r,h?.069:l?.37:.72),n?l*b(0,1.26,r-this.since):0}}const Qx=["step","progress","call","reply","voices","caw","redtail","crickets","shower","stream"],t2=()=>Da("river-flight.mp3"),_i=(s,t,e,i=.15)=>s.setTargetAtTime(t,e,i);function e2(s,t){const e=Math.floor(t.sampleRate*.64),i=s.createBuffer(1,t.length-e,t.sampleRate),n=t.getChannelData(0),a=i.getChannelData(0);a.set(n.subarray(e));for(let r=0;r<e;r++){const o=r/e*Math.PI/2;a[a.length-e+r]=n[a.length+r]*Math.cos(o)+n[r]*Math.sin(o)}return i}class i2{ctx=null;bus;events;score;flight=new Jx;cadence;hush=-100;wet;sounds=new Map;beds=new Map;noise;random=ye(4155);quiet=!1;ready=Promise.resolve();unlocked=!1;angle=0;ear=0;last=0;next=0;decay=0;get available(){return!this.unlocked||!!this.ctx}get active(){return this.ctx?.state==="running"}async load(){const t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain();e.gain.value=0,this.cut();const i=t.createDynamicsCompressor();i.threshold.value=-11,i.ratio.value=5,i.knee.value=16,i.attack.value=.005,i.release.value=.148,e.connect(i),i.connect(t.destination);const n=t.createBuffer(2,t.sampleRate*.76,t.sampleRate);for(let c=0;c<2;c++){const l=n.getChannelData(c);for(let d=0;d<l.length;d++){const h=d/t.sampleRate;l[d]=h<.042?0:(this.random()-.5)*Math.exp(-8.4*h)}}const a=this.wet=t.createConvolver();a.buffer=n;const r=t.createGain();r.gain.value=.22,a.connect(r),r.connect(e),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);const o=this.noise.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=this.random()*2-1;this.loop("air",this.noise,134,"lowpass"),this.loop("branches",this.noise,1190,"bandpass"),await Promise.all(Qx.map(async c=>{try{const d=await(await fetch(Da(c+".mp3"))).arrayBuffer(),h=await t.decodeAudioData(d);if(this.sounds.set(c,h),c==="crickets"||c==="shower"||c==="stream"){const u=e2(t,h);this.loop(c,u,13500,"lowpass"),c!=="stream"&&this.loop(c+"R",u,11400,"lowpass",.963,1.86)}}catch{}}))}activate(){this.unlocked||(this.unlocked=!0,this.ready=this.load().catch(()=>{this.ctx=null})),this.ctx&&!this.active&&this.ctx.resume().catch(()=>{})}cut(){const t=this.ctx;t&&(this.events&&this.events.gain.setTargetAtTime(0,t.currentTime,.026),this.events=t.createGain(),this.events.connect(this.bus),this.score=t.createGain(),this.score.gain.value=0,this.score.connect(this.events),this.cadence=void 0,this.flight.cut(t.currentTime),this.hush=-100,this.last=-1)}pause(t){this.quiet=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.activate())}loop(t,e,i,n,a=1,r=0){const o=this.ctx,c=o.createBufferSource(),l=o.createStereoPanner(),d=o.createGain(),h=o.createBiquadFilter();c.buffer=e,c.loop=!0,c.playbackRate.value=a,h.frequency.value=i,h.type=n,h.Q.value=.53,d.gain.value=0,c.connect(h),h.connect(l),l.connect(d),d.connect(this.bus),c.start(0,r),this.beds.set(t,{pan:l,gain:d,filter:h,source:c})}layer(t,e,i=0,n){const a=this.beds.get(t);if(!a)return;const r=this.ctx.currentTime,o=r-this.hush;_i(a.gain.gain,e*(.067+.933*b(2.2,6.1,o)),r,o<.31?.043:.29),_i(a.pan.pan,i,r),n&&_i(a.filter.frequency,n,r,.23)}spatial(t,e){const i=this.ctx;if(!i.listener.positionX)return e;const n=i.createPanner();return n.panningModel="HRTF",n.rolloffFactor=0,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.events),n}update(t,e,i,n){if(this.quiet||!this.ctx)return;const a=this.ctx.currentTime;if(a-this.last<.027)return;this.last=a;const r=t.air,o=t.bird;this.angle=i,this.ear=t.listening?1:0;const c=this.ctx.listener;if(c.positionX){const S=Math.sin(i),T=-Math.cos(i),M=Math.cos(n),w=Math.sin(n);_i(c.positionX,o.x,a,.017),_i(c.positionY,o.y+.12,a,.017),_i(c.positionZ,o.z,a,.017),_i(c.forwardX,S*M,a,.017),_i(c.forwardY,w,a,.017),_i(c.forwardZ,T*M,a,.017),_i(c.upX,-S*w,a,.017),_i(c.upY,M,a,.017),_i(c.upZ,-T*w,a,.017)}const l=o.speed,d=b(4,19,l),h=b(0,7,r.windSpeed),u=Hi(o.x,o.z),f=1-b(1,37,Math.hypot(u,o.agl*.86)),p=Math.tanh((Xc(o.z)-o.x)*.51),v=t.homecoming,g=t.vigil?1:v?.phase==="listening"?1-b(7.8,13.4,v.time):1-b(2.65,7.1,t.air.time-t.aloneAt),m=Math.max(this.ear*.62,.48*g),y=(1-m)*(1-.51*r.rain),x=(.09+.82*Math.max(r.night,r.dusk))*y*(1-.87*g);_i(this.bus.gain,e.muted?0:e.volume*(v?.airborne?1-b(44,50.2,v.time):1),a,.046),_i(this.score.gain,e.music?1.18:0,a,.06);const _=1-.22*this.flight.update(this.ctx,this.score,t,e.music&&!e.muted,t2);if(this.layer("air",(.038+.132*h+.41*d)*(1-m)*_,Math.sin(r.windFrom-i)*.29,146+205*d+83*h),this.layer("branches",(.009+.023*h+.038*d)*(1-m)*_,-.13,470+750*h+1950*d),this.layer("crickets",.235*x,-.66),this.layer("cricketsR",.185*x,.72),this.layer("stream",.394*f*(1-m),.74*Math.cos(i)*p,1400+6900*f),this.layer("shower",r.rain*.46*(1-m*.78),-.69),this.layer("showerR",r.rain*.52*(1-m*.78),.64),g===0&&a-this.hush>13.2&&a>this.next&&r.night<.76&&r.rain<.35){const S=this.random()*1.7-.85,T=2350+this.random()*1750;for(let M=0;M<3+this.random()*2;M++)this.whistle(T+this.random()*166,T*(.814+this.random()*.39),.084,.0061*y,S,.18*M);this.next=a+4+this.random()*11}}emit(t,e){if(!this.ctx||this.quiet)return;const i=De(e.bird,t),n=Math.sin(Dt(e.bird,t)-this.angle),a=t.volume,r=this.random,o=t.utterance;switch(t.kind){case"step":case"progress":{const c=this.ctx,l=c.currentTime;if(this.cadence){if(t.kind==="step"&&l-this.cadence.at<.32)return;_i(this.cadence.gain.gain,0,l,.055)}const d=c.createGain();d.gain.value=a,d.connect(this.score),this.cadence={gain:d,at:l};const h=this.sounds.get(t.kind);if(h){const u=c.createBufferSource();u.buffer=h,u.connect(d),u.start()}else Cc(c,d,t.kind,1);break}case"bond":this.flight.lead(this.ctx.currentTime);break;case"family":case"fledge":Cc(this.ctx,this.score,t.kind,a);break;case"pip":case"hatchling":{if(!o)break;const c=t.kind==="pip",l=a*o.level*2.31*b(24,1,i);if(l<.001)break;const d=(c?1870:2470)*(.92+r()*.17),h=this.spatial(t,n);for(const[u,f,p]of o.notes){const v=u/(100*o.rate),g=(f-u)/(100*o.rate),m=d*(1+v*.17)*(.976+r()*.071),y=l*p;this.chirp(m,g,y*(c?.011:.018),h,v,c),this.air(m*.92,g*.94,y*(c?.033:.086),h,v+.009,4.4)}break}case"shell":for(let c=0,l=1+Math.floor(a*4+r()*1.81);c<l;c++){const d=c*c*(.007+.007*r()),h=a/(1+c*.38);this.air(2150+r()*3120,.029+r()*.047,h*.423,-.15,d,2.1),this.air(693+r()*420,.043+r()*.023,h*.133,-.18,d+.006,1.4)}break;case"report":{this.hush=this.ctx.currentTime;for(const[c,l,d]of[[0,1,.19],[.187,.24,-.42],[.493,.136,.6],[.803,.065,-.32]])this.air(119,.48+c,1.54*a*l,d,c,.83),this.air(581,.19+c,.91*l*a,d,c,.97),this.air(2649,.062+c,.68*a*l,d,c,1.1),this.whistle(84,37,.57+c,.199*a*l,d,c);break}case"call":case"answer":{const c=t.kind==="answer";o&&this.flight.call(this.ctx.currentTime+o.seconds/o.rate+(c?i/343:0));const l=a*(c?.324*(.22+.78*b(218,24,i)):e.vigil?.46:.687),d=c?this.spatial(t,n*.78):0;o&&this.sing(o,l,d,c?i/343:0);break}case"rustle":{const c=Ve[t.species].earshot*(1-.34*e.air.rain),l=b(1.18,.06,i/c)*a;if(!l)break;const d=Dt(e.bird,t)-this.angle,h=l*(.18+this.ear*.76)*(.71+.29*Math.cos(d)),u=this.spatial(t,n*.94);for(let f=0;f<4;f++){const p=i/343+f*.041+r()*.029;this.air(1110+r()*2980,.044+r()*.069,(.13+r()*.36)*h,u,p,1.7)}this.air(379,.18,h*.37,u,i/343+.01,1.2);break}case"beg":case"begHigh":{const c=t.kind==="begHigh",l=this.spatial(t,n),d=a*(.44+.56*b(124,1,i))*b(314,190,i)*(1-.31*e.air.rain)*(1+.36*this.ear),h=e.brood.young[c?1:0].age,u=(c?2650:2320)*(1-.11*b(27,91,h))*(.967+r()*.066);if(o)for(const[f,p,v]of o.notes)this.begging(u*(1-.116*f/100)*(.967+.071*r()),(p-f)/(100*o.rate),d*v*o.level,l,i/343+f/(100*o.rate));break}case"youngWing":case"twig":{const c=a*b(23,0,i);if(c<.003)break;const l=this.spatial(t,n);t.kind==="twig"?(this.air(340,.17,c*.43,l,i/343,2.2),this.air(2390,.095,c*.13,l,i/343+.052,1.4)):(this.air(341+r()*91,.194,c*.21,l,i/343,.71),this.air(1280+r()*430,.101,c*.039,l,i/343+.051,1.44));break}case"claws":{const c=this.spatial(t,n),l=a*b(68,0,i);for(let d=0;d<5;d++){const h=(d<3?d*.094:.62+(d-3)*.09)+r()*.041+i/343;this.air(417+r()*85,.163,l*.43,c,h,1.67),this.air(2260,.097,l*.21,c,h+.011,2.7)}break}case"alarm":{const c=this.spatial(t,n),l=a*(.42+.58*b(164,0,i)),d=i/343,h=.55+.47*r();this.air(2580+760*r(),h,l*.215,c,d,2.13),this.air(1610+160*r(),.66*h,l*.098,c,.17+d,3.7),o&&o.name!=="sharp"&&this.sing(o,l*.44,c,d);let u=.17+r()*.24;for(let f=0,p=1+Math.floor(r()*3);f<p;f++){const v=u+.078+.056*r();for(const g of[u,v])this.air(1510+r()*920,.044+r()*.028,l*(.52+.28*r()),c,g+d,2.47),this.air(617+r()*124,.065,l*.486,c,g+.014+d,3.4);u=v+.096+.243*r()}break}case"hawk":{const c=this.spatial(t,n),l=this.events,d=.938+.107*r(),h=(e.encounters.active?.guard||0)>0||i<19?2.19:.02,u=a*(.46+.54*b(106,3,i));this.ready.then(()=>{if(this.events!==l)return;const f=this.sounds.get("redtail");f?this.sample(f,h,.839,d,u,c,i/343):this.whistle(2540*d,1080*d,.65,.11*u,c,i/343)});break}case"rival":case"caw":{const c=this.spatial(t,n),l=t.kind==="rival",d=a*(l?.82:.59)*(.43+.57*b(174,3,i));if(l&&o)this.sing(o,d,c,i/343);else if(!l){const h=this.events;this.ready.then(()=>{if(this.events!==h)return;const u=.867+r()*.23,f=this.sounds.get("caw");if(f)this.sample(f,0,f.duration,u,d,c,i/343);else for(const p of[0,.42,.79])this.air(1287,.35,d*.48,c,p+i/343,6)})}break}case"flap":if(this.ctx.currentTime<this.decay)break;this.decay=this.ctx.currentTime+.14;for(const c of[-.58,.58])this.air(287+r()*48,.178,.108*a,c,.022*r(),.9);break;case"takeoff":this.air(420,.21,.185,0,.01,1.34),this.air(1277,.08,.046,-.16,0,1.1);break;case"splash":for(let c=0;c<7;c++)this.air(880+r()*2811,.37,.15*a,r()-.5,r()*.13,.79);break;case"feeding":case"flutter":o&&this.chitter(o,a*b(26,2,i),this.spatial(t,n));for(let c=0;c<6;c++)this.air(1290+r()*1320,.097,.071*a,n,r()*.51,1.16);break;case"scrape":case"grip":case"bough":this.air(147,.174,a*.56,0,0,1.45);for(let c=0;c<5;c++)this.air(530+r()*1800,.11,.11*a,r()*.47-.21,r()*.083,.88);t.kind==="bough"&&this.air(376,.47,.06,0,.05,5.4);break}}route(t,e,i){if(typeof e!="number"){t.connect(e),i&&e.connect(this.wet);return}const n=this.ctx.createStereoPanner();n.pan.value=$(e,-1,1),t.connect(n),n.connect(this.events),i&&n.connect(this.wet)}chitter(t,e,i){const n=this.sounds.get("reply");for(const[a,[r,o,c]]of t.notes.entries()){const l=r/(100*t.rate),d=(o-r)/(100*t.rate),h=e*t.level*c,u=.89+this.random()*.068;n?this.sample(n,[.497,.142,.681][a%3],d*u,u,.116*h,i,l):this.whistle(342*u,251,d,.013*h,i,l),this.air(842+this.random()*126,d,.029*h,i,l,2.6)}}sing(t,e,i,n){const a=this.events,r=this.ctx.currentTime+n;this.ready.then(()=>{if(!this.ctx||this.events!==a)return;const o=this.ctx.currentTime,c=Math.max(0,o-r);if(c>=t.seconds/t.rate)return;const l=e*t.level,d=t.clip&&this.sounds.get(t.clip);if(d){this.sample(d,t.offset+c*t.rate,t.seconds-c*t.rate,t.rate,l,i,Math.max(0,r-o));return}for(const[h,u,f]of t.notes){const p=r-o+h/(100*t.rate),v=(u-h)/(100*t.rate);if(p+v<.023)continue;const g=(t.seconds<1.1?446:334)*t.rate;this.whistle(g,g*.903,Math.min(v,v+p),l*f*.18,i,Math.max(0,p))}})}sample(t,e,i,n,a,r,o){if(!this.ctx||a<.001||i<.012)return;const c=this.ctx,l=c.createBufferSource(),d=c.createGain(),h=c.currentTime+o;l.buffer=t,l.playbackRate.value=n,d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(a,h+Math.min(.009,i/n*.25)),d.gain.setValueAtTime(a,h+Math.max(i/n*.6,i/n-.019)),d.gain.linearRampToValueAtTime(0,h+i/n),l.connect(d),this.route(d,r,!0),l.start(h,e),l.stop(h+i/n)}chirp(t,e,i,n,a,r){const o=this.ctx,c=o.currentTime+a,l=new Float32Array(37),d=.061+.17*this.random(),h=.69+.27*this.random(),u=this.random()*6.28,f=.18+.24*this.random();for(let g=0;g<l.length;g++){const m=g/(l.length-1);l[g]=t*((.89+d*b(0,f,m))*(1-(1-h)*b(.45,1,m))+.017*Math.sin(19*m+u)+.009*Math.sin(52*m+.81*u))}const p=this.envelope(c,e,i,n,!0),v=r?[1,.031]:[1,.12];for(let g=0;g<2;g++){const m=o.createOscillator(),y=o.createGain();y.gain.value=v[g],m.frequency.setValueCurveAtTime(l.map(x=>x*(g?2.017:1)),c,e),m.connect(y).connect(p),m.start(c),m.stop(c+e)}}envelope(t,e,i,n,a=!1){const r=this.ctx.createGain();return r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(i,t+e*.19),r.gain.exponentialRampToValueAtTime(1e-5,t+e),this.route(r,n,a),r}air(t,e,i,n,a,r){if(i<1e-4)return;const o=this.ctx,c=o.currentTime+a,l=o.createBiquadFilter(),d=o.createBufferSource();l.type="bandpass",l.frequency.value=t,l.Q.value=r,d.buffer=this.noise,d.connect(l),l.connect(this.envelope(c,e,i,n)),d.start(c,this.random()*2.18,e)}begging(t,e,i,n,a){if(i<.001)return;const r=this.ctx,o=r.currentTime+a,c=r.createBufferSource(),l=r.createGain();c.buffer=this.noise;const d=new Float32Array(70);for(let h=0;h<d.length;h++){const u=h/(d.length-1);d[h]=i*.309*b(0,.25,u)*(1-b(.66,1,u))*(.76+.17*this.random()+.092*Math.sin(57*u))}l.gain.setValueCurveAtTime(d,o,e),this.route(l,n,!0);for(const[h,u,f]of[[1,7.4,1],[1.282,6.1,.83],[1.56,3.2,.29]]){const p=r.createBiquadFilter(),v=r.createGain();p.type="bandpass",p.Q.value=u,p.frequency.setValueAtTime(t*h*.835,o),p.frequency.linearRampToValueAtTime(t*h,o+e*.3),p.frequency.linearRampToValueAtTime(t*h*(1.02+this.random()*.055),o+e*.64),p.frequency.exponentialRampToValueAtTime(t*h*.78,o+e),v.gain.value=f,c.connect(p).connect(v).connect(l)}c.start(o,this.random()*2.17,e),this.whistle(t*.88,t*.96,e*.74,i*.017,n,a+.03)}whistle(t,e,i,n,a,r){if(n<1e-4)return;const o=this.ctx,c=o.currentTime+r,l=o.createOscillator();l.frequency.setValueAtTime(t,c),l.frequency.linearRampToValueAtTime(t*1.052,c+i*.3),l.frequency.exponentialRampToValueAtTime(e,c+i),l.connect(this.envelope(c,i,n,a,!0)),l.start(c),l.stop(c+i)}}const Tr={KeyZ:"watch",KeyL:"listen",KeyF:"hunt",KeyH:"call",KeyN:"home",KeyR:"perch",KeyE:"use",KeyQ:"next",KeyI:"instrument",KeyV:"night",KeyC:"view",KeyG:"weather",KeyT:"wait",KeyU:"quiet",KeyM:"map",KeyJ:"notes",KeyP:"pause",Slash:"guide",Escape:"pause",KeyO:"sound",KeyB:"release",KeyK:"skip"},n2=new Set(["Space","ShiftLeft","ShiftRight","KeyW","KeyA","KeyS","KeyD","KeyX","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),bd={1:"hunt",2:"listen",3:"view",4:"perch",5:"home",8:"map",9:"pause",11:"lesson",12:"next",13:"night",14:"call",15:"release"},Md={0:"accept",1:"back",4:"previous",5:"next"};function s2(s,t,e,i=navigator.userAgent){const n={swap:!1,triggers:!1};if(!/Linux/.test(i)||/Android/.test(i)||t!=="standard")return n;const a=Number(/Firefox\/(\d+)/.exec(i)?.[1]??0),r=/^([0-9a-f]{4})-([0-9a-f]{4})-/i.exec(s);if(!a||!r)return n;const o=r[1].toLowerCase()==="28de"&&r[2].toLowerCase()==="11ff",c=r[1].toLowerCase()==="045e";return{swap:o||c&&a<150,triggers:(o||c)&&a<151&&e>=6}}class a2{constructor(t,e){this.sim=t,document.addEventListener("keydown",r=>{if(r.altKey||r.metaKey||r.ctrlKey)return;const o=r.code;if(t.paused){if(r.target instanceof HTMLInputElement||r.target instanceof HTMLSelectElement)return;const c=Tr[o];["guide","notes","map","settings","pause"].includes(c)&&o!=="Escape"&&!r.repeat&&(r.preventDefault(),t.action(c));return}(o==="Space"||o==="Enter")&&r.target instanceof HTMLButtonElement&&r.target.matches(":focus-visible")||!n2.has(o)&&!Tr[o]&&o!=="Enter"||(r.preventDefault(),!(r.repeat||this.held.has(o))&&(this.wake(!1),this.held.add(o),o==="Space"?t.world.bird.flying?t.action("release"):t.action("takeoff"):o==="Enter"?t.action("confirm"):o==="KeyT"&&r.shiftKey?t.action("dusk"):Tr[o]&&t.action(o==="KeyQ"&&r.shiftKey?"previous":Tr[o])))}),document.addEventListener("keyup",r=>{this.held.delete(r.code)}),e.addEventListener("pointerdown",r=>{if(t.paused)return;if(this.wake(r.pointerType==="touch"),r.button===2){r.preventDefault(),t.action("listen");return}if(r.button!==0)return;e.setPointerCapture(r.pointerId);const o=t.world.bird.flying&&!r.altKey&&(!t.touch||r.clientX<innerWidth*.57);if(this.contacts.set(r.pointerId,{x:r.clientX,y:r.clientY,sx:r.clientX,sy:r.clientY,role:o?"steer":"aim",far:!1,time:performance.now()}),this.contacts.size===2){for(const c of this.contacts.values())c.role="pinch",c.far=!0;this.pinch=this.span(),this.stickX=this.stickY=0}t.camera.dragging=!o}),e.addEventListener("pointermove",r=>{const o=this.contacts.get(r.pointerId);if(!o){!t.paused&&r.pointerType==="mouse"&&performance.now()-this.lastMoved>420&&(this.lastMoved=performance.now(),t.action("look"));return}const c=r.clientX-o.x,l=r.clientY-o.y;if(o.x=r.clientX,o.y=r.clientY,Math.hypot(o.x-o.sx,o.y-o.sy)>5&&(o.far=!0),o.role==="pinch"&&this.contacts.size===2){const d=this.span();t.camera.magnify(Math.log(d/this.pinch)),this.pinch=d}if(o.far){if(o.role==="steer"){const d=Math.min(163,innerHeight*.18);this.stickX=$((o.x-o.sx)/d,-1,1),this.stickY=$((o.sy-o.y)/d,-1,1)}else if(o.role==="aim"){const d=t.camera.firstPerson?.87:1;t.camera.pan(t.world,c*d*4.3/innerWidth,l*3.52/innerHeight)}}});const i=r=>{const o=this.contacts.get(r.pointerId);o&&(this.contacts.delete(r.pointerId),o.role==="steer"&&(this.stickX=this.stickY=0),this.contacts.size||(t.camera.dragging=!1),!(r.type!=="pointerup"||o.far||t.paused||performance.now()-o.time>440)&&(t.world.listening&&(t.world.selected||t.world.signal)?t.action("hunt"):t.touch&&performance.now()-this.lastTap<330?t.action(t.world.bird.flying?"view":"takeoff"):t.touch&&!t.world.bird.flying&&t.action("look"),this.lastTap=performance.now()))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{t.paused||(r.preventDefault(),t.camera.magnify(-r.deltaY*(r.deltaMode===1?.043:.00164)))},{passive:!1});const n=document.getElementById("strip");n.addEventListener("pointerdown",r=>{const o=r.target.closest("button");if(!o)return;this.wake(r.pointerType==="touch");const c=o.dataset.action;["flap","feet","tuck","flare","takeoff"].includes(c)&&(r.preventDefault(),n.setPointerCapture(r.pointerId),this.pressing.set(r.pointerId,c==="takeoff"?"flap":c),c==="takeoff"&&t.action("takeoff"),c==="flap"&&t.action("release"))});const a=r=>{this.pressing.delete(r.pointerId)};n.addEventListener("lostpointercapture",a),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("click",r=>{const o=r.target.closest("button");if(!o)return;o.blur();const c=o.dataset.action;(!r.detail||!["flap","feet","tuck","flare","takeoff"].includes(c))&&t.action(c)}),document.getElementById("menu").addEventListener("click",()=>t.action("pause")),window.addEventListener("gamepadconnected",()=>{this.activePad=!0}),window.addEventListener("blur",()=>this.clear())}sim;held=new Set;pressing=new Map;contacts=new Map;pad=new Set;mute=new Set;layout={id:"",swap:!1,triggers:!1};rested=[!1,!1];heading=null;repeatAt=0;settle=!1;stickX=0;stickY=0;pinch=0;activePad=!1;lastMoved=0;lastTap=0;span(){const[t,e]=this.contacts.values();return Math.max(4,Math.hypot(t.x-e.x,t.y-e.y))}wake(t,e=!1){this.sim.touch=t,this.sim.gamepad=e,this.sim.engage()}clear(){this.stickX=this.stickY=0,this.contacts.clear(),this.pressing.clear(),this.held.clear(),this.mute=new Set(this.pad),this.settle=!0,this.sim.camera.dragging=!1,this.sim.world.input=oo()}trigger(t,e){return t<-.8&&(this.rested[e]=!0),t>(this.rested[e]?-.6:.5)}browse(t,e,i,n){const a=this.sim;for(const d of t)if(a.gamepad=!0,d===9?a.action("pause"):d===8?a.action("map"):Md[d]&&a.navigate(Md[d]),!a.paused&&a.world.homecoming?.phase!=="credits")return;const r=i(0),o=i(1),c=e(12)?"up":e(13)?"down":e(14)?"left":e(15)?"right":Math.max(Math.abs(r),Math.abs(o))<.5?null:Math.abs(o)>=Math.abs(r)?o<0?"up":"down":r<0?"left":"right";if(this.settle){this.settle=!!c,this.heading=null;return}const l=performance.now();c!==this.heading?(this.heading=c,this.repeatAt=l+400,c&&(a.gamepad=!0,a.navigate(c))):c&&l>=this.repeatAt&&(this.repeatAt=l+110,a.navigate(c)),i(3)&&a.scroll(i(3)*n*1100)}poll(t){const e=this.sim,i=e.world,n=e.camera,a=(...f)=>f.some(p=>this.held.has(p)),r=f=>Array.from(this.pressing.values()).includes(f);let o=Number(a("ArrowRight","KeyD"))-Number(a("ArrowLeft","KeyA"))+this.stickX,c=Number(a("ArrowUp","KeyW"))-Number(a("ArrowDown","KeyS"))+this.stickY,l=a("Space")||r("flap"),d=a("ShiftLeft","ShiftRight")||r("tuck"),h=a("KeyE")||r("feet"),u=a("KeyX")||r("flare");if(!this.activePad&&e.gamepad&&(this.activePad=!0),this.activePad&&navigator.getGamepads){const f=Array.from(navigator.getGamepads()).find(p=>p?.connected);if(f){const p=S=>Math.sign(f.axes[S]||0)*$((Math.abs(f.axes[S]||0)-.14)/.86);this.layout.id!==f.id&&(this.layout={id:f.id,...s2(f.id,f.mapping,f.axes.length)},this.rested=[!1,!1]);const{swap:v,triggers:g}=this.layout,m=S=>f.buttons[S]?.pressed??!1,y=S=>v&&(S===2||S===3)?m(5-S):g&&(S===6||S===7)?m(S)||this.trigger(f.axes[S-2]??0,S-6):m(S),x=[];for(let S=0;S<16;S++)y(S)?this.pad.has(S)||(this.pad.add(S),x.push(S)):(this.pad.delete(S),this.mute.delete(S));const _=S=>this.pad.has(S)&&!this.mute.has(S);if(e.paused||e.world.homecoming?.phase==="credits")this.browse(x,y,p,t);else{for(const S of x){this.wake(!1,!0);const T=e.lesson.held||e.lesson.stage==="retry";if(S===0?e.action(T?"confirm":i.bird.flying?"release":"takeoff"):!i.bird.flying&&!e.lesson.active&&S===7?e.action("use"):!i.bird.flying&&!e.lesson.active&&S===10?e.action("wait"):i.home&&!e.lesson.active&&S===6?e.action("watch"):bd[S]&&e.action(bd[S]),e.paused)break}o+=p(0),c-=p(1),l||=_(0),d||=_(6),h||=_(7),u||=_(10),(p(2)||p(3))&&n.pan(i,p(2)*t*2.56,p(3)*t*1.59)}}else this.activePad=!1,this.pad.clear(),this.mute.clear(),e.gamepad=!1}e.paused||(!i.bird.flying&&(c||o)&&(n.survey(i,o*t*1.48,-c*t*1.03),o=c=0),i.input.bank=$(o,-1,1),i.input.pitch=$(c,-1,1)*(e.prefs.invert?-1:1),e.touch&&i.bird.flying&&(d||=i.input.pitch<-.92&&!h,u||=i.input.pitch>.69&&h),i.input.beat=l,i.input.tuck=d,i.input.feet=h,i.input.brake=u)}}function r2(s){const t=s.courtship,e=()=>s.home?"She’s perched in the fork. Call to her again, or bring her a catch. She’ll turn toward the river when she’s ready to fly.":"Follow her higher voice to the nest tree. Once there, answer her call.";switch(t.chapter){case"solitary":return t.firstNight?s.bird.perch?"The rest of the night is yours. Explore, hunt again or rest here until dawn.":"Find a branch for the night. You can keep exploring or rest there until dawn.":s.carry?"Eat your catch once you settle.":"Listen for a rustle. Glide silently toward it and eat your catch. A lean owl tires sooner.";case"calling":return"A low hoot comes from the ridge. Call and listen for a higher voice.";case"reply":return e();case"duet":return s.home?"She’s looking toward the river. Fly with her, or launch by hand and match her turn.":e();case"follow":return t.trade?"Call to her while you’re flying close. See if she will follow you.":"Stay within a few wingspans. Match her direction and pace until you hear her call again.";case"lead":return"She’s waiting for you to lead. Keep a steady course as she draws alongside.";case"paired":return s.home?t.close?"The upper fork gives you a clear approach. The lower hollow keeps the rain off the young. Inspect either place with her, then rest to nest there.":"Wait for her to settle in the fork.":"You’ve flown together. Bring her back to the nest tree and rest there together."}}function o2(s){const t=s.courtship;if(!t.found||t.close&&s.home)return"";const e=De(s.bird,t.wingmate);return e>12?Va(Dt(s.bird,t.wingmate))+" · "+Math.round(e)+" m":""}function qu(s){const t=s.courtship;if(s.feeding)return"Sharing a catch";if(t.visit)return"Inspecting the tree";if(s.canGive)return"Offer her your catch";if(t.found&&s.carry&&!s.home)return"Bring it to the fork";if(s.carry)return s.bird.flying?"Find a perch":"Eat your catch";if(t.low&&!t.inFlight)return"Hunt for yourself";if(t.attack&&!t.attack.retreat)return"Bank away or call";switch(t.chapter){case"solitary":return t.firstNight?s.air.skipping?"Resting":s.bird.perch?"Rest until dawn":"Find a night roost":"Hunt for yourself";case"calling":return s.canCall?"Call into the valley":"Listen for an answer";case"reply":return s.home?s.canCall?"Answer her":"Listen to her call":"Follow the higher call";case"duet":return s.home?"Fly with her":"Meet at the nest tree";case"follow":return s.bird.flying?t.trade?"Call her to your wing":"Stay on her course":"Join her in flight";case"lead":return s.bird.flying?"Take the lead":"Fly with her";case"paired":return s.home?t.close?t.choice.mate.name:"She’s coming in":"Return together"}}const Os=8,Er="Act I · Survival",Us="Act II · Courting",c2="Act III · Alone",_d="Act IV · Under Your Wing";class Sd{learned=new Set;manual=!1;idle=0;free=0;done=!1;step="bank";get active(){return!this.done}finish(){this.done=!0}update(t,e,i=!0){if(this.done||(i&&this.manual&&t.bird.perch&&!t.caught&&!t.hunts&&t.progress(),(t.courtship?.chapter!=="solitary"||t.caught||t.hunts||t.bird.perch||t.visits.size)&&this.finish(),this.done))return;const n=t.bird,a=this.step;t.approaching||(this.manual=!0,this.idle+=e);const r=this.learned.size;this.free=t.input.beat?0:this.free+e,n.flying&&(Math.abs(t.input.bank)>.14&&this.learned.add("bank"),t.input.beat&&this.learned.add("flap"),Math.abs(t.input.pitch)>.14&&this.learned.add("pitch"),this.learned.has("flap")&&!t.approaching&&this.free>=.38&&this.learned.add("glide")),i&&this.learned.size>r&&t.progress("step"),t.approaching&&this.manual?this.step="approach":n.flying?this.manual&&(this.step==="perch"||n.agl<4.5||this.idle>=Os)?this.step="perch":this.learned.has("flap")&&this.free<.38?this.step="glide":this.learned.has("flap")&&this.learned.has("bank")?this.step=this.learned.has("pitch")?"perch":"pitch":this.step=this.learned.has("bank")?"flap":"bank":this.step="perch",this.step!==a&&(this.idle=0)}}function l2(s,t){const e=s.world,i=e.courtship,n=s.touch?"touch":s.gamepad?"pad":"keys",a=(c,l,d)=>n==="touch"?d:n==="pad"?l:c,r=e.homecoming;if(r&&!e.air.skipping&&!e.listening){const c="Act V · Together";return r.quiet?null:e.home?r.phase==="dawn"?{id:"morning",act:c,goal:"Wait for first light",hint:a("T   Rest until dawn","L3   Rest until dawn","Tap Rest until dawn")}:e.carry?{id:"put-away",act:c,goal:"Finish your catch",hint:a("E   Eat","RT   Eat","Tap Eat")}:r.phase==="ready"?{id:"together",act:c,goal:"Over the river",hint:a("Space   Fly together","A   Fly together","Tap Fly together")}:{id:"final-call",act:c,goal:"Call from the fork",hint:a("H   Call","←   Call","Tap Call")}:{id:"return",act:c,goal:"Back to the empty fork",hint:a("N   Return to the nest tree","RB   Return to the nest tree","Tap Return to nest")}}if(e.vigil||e.air.time<e.aloneAt||!i&&e.brood.mature||e.pending||e.practice||e.air.skipping)return null;if(i?.chapter==="solitary"){if(s.lesson.active||e.listening||e.quarry||e.carry)return null;if(i.firstNight)return e.meal||e.approaching||i.low?null:e.bird.perch?{id:"rest",act:Er,goal:"Rest until dawn",hint:a("Press T when you’re ready","Press L3 when you’re ready","Tap Rest until dawn when ready")}:{id:"roost",act:Er,goal:"Find a night roost",hint:a("Press R to fly to a branch","Press LB to fly to a branch","Tap Perch to fly to a branch")};if(t.active&&s.prefs.coach){const c={bank:a("Tap A or D to bank","Move the left stick to bank","Drag with your left thumb to bank"),flap:a("Hold Space to flap","Hold A to flap","Hold Flap for a few wingbeats"),glide:a("Release Space to glide","Release A to glide","Lift your thumb to glide"),pitch:a(s.prefs.invert?"S to climb, W to dive":"W to climb, S to dive","Tilt the left stick to climb or dive","Drag up or down to climb or dive"),perch:a("Press R to find a perch","Press LB to find a perch","Tap Perch to find a branch"),approach:"Let your wings carry you to the branch"};return{id:"fly",act:Er,goal:"Learn to fly",hint:c[t.step]}}return e.bird.perch&&!e.caught&&!e.hunts?{id:"hunt",act:Er,goal:"Learn to hunt",hint:s.offering?"Listen for movement in the grass":a("Press L to listen for movement","Press X to listen for movement","Tap Listen to hear the grass")}:null}if(i){if(e.feeding||i.found&&e.carry||i.chapter==="lead"||i.chapter==="paired"&&!e.home||i.chapter==="follow"||i.chapter==="calling"&&(e.meal||!e.canCall&&!e.awaitingReply))return null;const c=e.canCall?a("Press H to call","Press ← to call","Tap Call"):"Listen for a higher voice";return i.chapter==="paired"?i.settled?{id:"paired"+i.choice.drop,act:Us,goal:i.choice.drop?"Lower hollow · Sheltered":"Upper fork · Open sky",hint:a("Z   Inspect the other nest   ·   T   Settle here","LT   Inspect the other nest   ·   L3   Settle here","Inspect the other nest or tap Rest together")}:null:i.chapter==="duet"&&e.home?{id:"courting",act:Us,goal:"Fly together",hint:a("Press F to join her","Press B to join her","Tap Fly with her")}:i.found?e.home?{id:"courting",act:Us,goal:"Answer her",hint:c}:{id:"courting",act:Us,goal:"Follow her voice",hint:e.approaching?"Meet her at the nest tree":a("Press N to fly to the nest","Press RB to fly to the nest","Tap Follow her")}:{id:"courting",act:Us,goal:"Listen for an answer",hint:c}}if(e.brood.attended&&e.brood.hatched)return null;if(e.brood.attended)return{id:"nest",act:Us,goal:"Incubation",hint:"Bring food back to the nest"};const o=Math.max(...e.brood.young.map(c=>c.age));return o>=qn?e.teaching||e.listening||e.carry||e.feeding?null:e.canEncourage?{id:o>=en?"fork":"branch",act:_d,goal:o>=en?"Their first flight":"A gap between branches",hint:a("Press H to call them over","Press ← to call them over","Tap Call them over")}:o<ka?null:{id:o>=wa?"forage":o>=Yn?"chase":"follow",act:_d,goal:o>=wa?"Their first hunt":o>=Yn?"Teach them to hunt":"Beyond the nest",hint:o>=wa?"Stay on their branch and listen":o>=Yn?"Bring a mouse or vole to their tree":"Listen for their calls in the trees"}:e.brood.clutch?{id:"solo",act:c2,goal:"Raise the owlets",hint:e.carry?"Bring your catch back to the nest":e.brood.satisfied?"Keep watch over the nest":"Feed both owlets before dawn"}:null}class h2{root=document.getElementById("act");number=this.root.querySelector("span");title=this.root.querySelector("h2");goal=this.root.querySelector("em");hint=this.root.querySelector("small");seen=new Set;current;world;age=0;opacity=0;instruction="";flight=new Sd;update(t,e){const i=t.world;i!==this.world&&(this.world=i,this.seen.clear(),this.flight=new Sd,this.current=void 0,this.opacity=0,this.root.hidden=!0),this.flight.update(i,e,t.prefs.coach&&t.prefs.hints&&!t.lesson.active);const n=i.homecoming?.quiet||i.vigil||i.air.time<i.aloneAt||i.encounters.alert||!t.prefs.hints||t.lesson.active||!!i.pending,a=n?null:l2(t,this.flight);if(this.current&&this.current.id!==a?.id){if(this.opacity=n?0:Math.max(0,this.opacity-4*e),this.opacity>0){this.root.style.opacity=String(this.opacity);return}this.current=void 0}if(!a){this.root.hidden=!0;return}const r="fly-"+this.flight.step,o=a.id==="fly"&&!this.seen.has(r);if(!this.current){if(this.seen.has(a.id)&&!o){this.root.hidden=!0;return}const l=!this.seen.has(a.act)&&a.id!=="nest",[d,h]=a.act.split(" · ");this.number.textContent=l?d:a.act,this.title.textContent=l?h:a.goal,this.goal.hidden=!l,this.goal.textContent="",this.root.dataset.cue=a.id,this.seen.add(a.id),this.seen.add(a.act),this.instruction="",this.age=0,this.root.hidden=!1}this.current=a;const c=a.goal+a.hint;this.instruction!==c&&o&&this.age>Os-.89?(this.hint.textContent="",this.instruction=""):this.instruction!==c&&(a.id==="fly"&&this.age<=Os-2.25&&this.seen.add(r),this.goal.hidden?this.title.textContent=a.goal:this.goal.textContent=a.goal,this.hint.textContent=a.hint,this.instruction&&!t.prefs.reduced&&this.hint.animate([{opacity:.12},{opacity:1}],{duration:310}),this.instruction=c),this.age+=e,this.opacity=b(0,.61,this.age)*b(Os,Os-.89,this.age),this.root.style.opacity=this.opacity.toFixed(3),this.age>=Os&&(this.root.hidden=!0,this.current=void 0)}}const d2={day:-2,label:"Eggs",shape:"M4 14C4 10 8 3 12 3S19 10 18 15C17 21 4 22 4 14ZM20 15C20 11 23 5 26 5S33 12 32 16C30 21 20 21 20 15ZM2 17Q17 24 34 17L29 22L9 23Z"},Yu=[{day:0,label:"Nest",shape:"M5 18Q3 15 7 12C4 10 6 4 11 4C16 4 18 8 16 12Q19 15 17 18H5M22 18C19 15 21 13 22 12C19 9 22 6 25 6Q31 6 30 12Q34 15 31 18ZM0 17L10 19L23 18L36 17L30 21L20 23L9 22Z"},{day:qn,label:"Branches",shape:"M9 20L14 13Q13 10 16 7L15 2L19 5Q23 4 25 5L28 2L27 8Q29 11 26 12Q26 18 22 19L22 21H20L19 19L17 21H15L16 18L9 21ZM1 21L12 21L7 17L8 16L15 21L36 20L27 22L15 23L5 23Z"},{day:en,label:"Flight",shape:"M17 12L14 9L15 7Q18 5 21 7L22 11L27 5L35 1L33 4L36 3L34 6L36 5L33 9L35 9L31 12L28 15L23 16L25 20L20 22L15 21L11 19L15 16L9 15L3 11L5 11L1 8L4 8L1 5L4 6L0 2L11 6Z"},{day:ue,label:"Independence",shape:"M0 5L7 6L14 10L16 10Q18 7 21 10L24 9L30 5L36 4L32 7L36 6L33 9L35 9L31 12L27 12L23 15L21 15L23 18L18 19L13 18L15 15L11 14L8 12L3 11L6 10L2 9L5 8Z"}],u2=[d2,...Yu];function $u(s,t){const e=t===void 0?Yu:u2,i=s.map((c,l)=>{const d=t!==void 0&&l>=t?-2+t:c,h=Math.max(0,e.filter(p=>p.day<=d).length-1),u=e[h+1]?.day??ue+1,f=$((d-e[h].day)/(u-e[h].day));return{stage:h,percent:100*(h+f)/(e.length-1)}}),n=Math.min(...i.map(c=>c.percent)),a=Math.max(...i.map(c=>c.percent)),r=Math.min(...i.map(c=>c.stage)),o=i.map(({stage:c},l)=>t!==void 0&&l>=t?l?"Second egg":"First egg":(l?"Younger":"Elder")+", "+Math.floor(s[l])+" days, "+e[c].label).join(". ");return`<div class="growth${t===void 0?"":" from-eggs"}" style="--along:${n.toFixed(2)}%;--ahead:${a.toFixed(2)}%" role="img" aria-label="Growth from ${t===void 0?"nest":"eggs"} to independence. ${o}.">
  ${e.map((c,l)=>`<div class="${l===r?"now":l<r?"past":""}"><svg viewBox="0 0 36 24" aria-hidden="true"><path fill="currentColor" d="${c.shape}"/></svg><b></b><span>${c.label}</span></div>`).join("")}</div>`}function Ku(s,t){const{ages:e,fed:i}=s;if(s.hatched!==void 0)return s.hatched===1?{title:"The first hatchling",line:"One egg remains. Your mate will keep them warm through the day."}:s.night===2?{title:"Two owlets",line:"She shelters both under her breast and divides the food you bring."}:i[0]?e[0]>=9&&(!t||t.ages[0]<9)?{title:"Eyes opening",line:"The elder lifts its head at the sound of your return."}:{title:"Growing under her wings",line:"Their down thickens. Watch their heads rise as she offers a morsel."}:{title:"A lean night",line:"Hunt for the family at dusk. The owlets grow more slowly on little food."};const n=t?.ages??Qc;if(e.every(f=>f>=ue))return{title:"Both owls are independent",line:"They can now hunt and live on their own. The valley is still yours to fly."};const a=e.findIndex((f,p)=>f>=ue&&n[p]<ue);if(a>=0){const f=1-a;return{title:"Independence",line:"The "+$e[a]+" owlet has left the valley. "+(i[f]?"Keep bringing food to the "+$e[f]+".":"The "+$e[f]+" owlet still needs food.")}}const r=e.map((f,p)=>Ua(f)-Ua(n[p])),o=r[0]>0?0:r[1]>0||e[0]===ue?1:0,c=$r(e[o]),l=r[o]>0,d=l?"The "+$e[o]+" owlet "+c.event+".":c.next,h=l?c.name:Math.floor(e[o])+" days old";if(!i.every(Boolean)){const f=i.some(Boolean)?"The "+$e[i.indexOf(!1)]+" owlet needs more food.":"Both owlets need more food.";return{title:l?h:"A lean night",line:f+" "+d}}const u=e[1-o]>=ue?"The "+$e[o]+" owlet was fed. ":"Both were fed. ";return{title:h,line:l?d+" "+c.next:u+d}}function zr(s){return s.air.skipping?"Stop waiting":s.homecoming?s.homecoming.phase==="dawn"?"Rest until dawn":"":s.courtship?.firstNight&&s.bird.perch?"Rest until dawn":s.courtship?s.home&&s.courtship.settled?"Rest together":"":!gs(s.air.hour)&&s.air.phase==="First light"?"Rest until dusk":gs(s.air.hour)&&s.brood.satisfied&&!s.brood.mature?"Rest until dawn":""}const sc=s=>document.getElementById(s);class f2{constructor(t){this.sim=t}sim;note=sc("season");warning=sc("alarm");echo=sc("echo");last="";prior="";point=new Z;observe(){const t=this.sim,e=t.world,i=e.brood,n=e.air;if(t.lesson.active||e.bird.flying||n.skipping||e.listening||e.guide||e.encounters.active||e.homecoming||e.teaching||e.practice)return"";const a=i.dawns.at(-1),r=n.time-e.firstMeal,o=t.prefs.mornings&&a&&n.time-e.dawnTime<16&&!gs(n.hour);let c="",l="",d="",h=!1;if(e.courtship)return"";if(e.vigil)return!e.vigil.sawCaption&&e.vigil.elapsed<4.86?'<div class="observation"><p>Your mate was killed by a hunter.</p></div>':"";if(e.brood.clutch&&!e.brood.attended&&n.time-e.aloneAt>2.7&&n.time-e.aloneAt<16.7)c="Nest tree",l="Two voices remain",d="Both owlets depend on you for food each night. Listen for their calls.",h=!0;else if(i.attended&&!o&&(t.camera.watchingNest||t.prefs.hints&&r>3.42&&r<12.3&&e.watchingMeal))c="Nest watch",l=["Incubation","One egg remains","Under her wings"][i.hatched],d=i.hatched?"She divides your catch and shelters the young.":"Listen for a tap from inside the shell. Your mate keeps both eggs warm.",h=!!t.camera.watchingNest||r<12.3;else if(o){c="First light  ·  Night "+a.night+"  ·  "+(a.fed.every(Boolean)?a.hatched!==void 0?"Family fed":a.ages.some(f=>f>=ue)?"Well fed":"Both fed":"Short of food");const u=Ku(a,i.dawns.at(-2));l=u.title,d=u.line,h=!0}else if(t.prefs.hints&&r>3.42&&r<13.6&&e.watchingMeal)c="At the nest",l="A first meal",d="Feed both owlets each night until they can fly and hunt on their own.",h=!0;else if(t.camera.watchingNest&&!e.carry&&!e.feeding){const u=i.young.map(g=>g.age);c="Nest watch  ·  "+(i.mature?"Independent":u.map((g,m)=>(m?"Younger ":"Elder ")+Math.floor(g)+" d").join("  ·  "));const f=Math.max(...u.filter(g=>g<ue)),p=$r(i.mature?ue:f),v=i.loneDependent;l=i.mature?"An empty nest":p.name,i.mature?d="Both young have left to hunt on their own.":v>=0&&!i.atNest?d="Listen for the "+$e[v]+" owlet at "+ce[i.sites[v]].name+".":i.atNest?v<0&&i.sites.some(Boolean)?d="One owlet is at the nest. Listen for the other in the trees.":d=p.next:d="The young are calling from other trees. Listen with a catch to find them.",h=!0}else e.canPractice&&t.prefs.hints?(c=ce[e.site].name,l="A hunting lesson",d="Release your catch for the fledgling to chase, or wait to feed it here."):e.carry&&i.sites.some((u,f)=>u&&!i.fed[f])&&t.prefs.hints&&i.waitingAt(e.site)<0&&(c="Beyond the nest",l="Listen for the young",d="Follow a begging call to deliver this catch.");return l?`<div class="observation"><div class="stamp">${c}</div><h2>${l}</h2><p>${d}</p></div>${h?$u(i.young.map(u=>u.age),i.clutch?.hatched):""}`:""}update(){const t=this.sim,e=t.world,i=this.observe();if(i!==this.last){const p=!!i&&!this.last;this.last=i,this.note.innerHTML=i,this.note.hidden=!i,p&&!t.prefs.reduced&&this.note.animate([{opacity:0},{opacity:1}],{duration:440})}const n=e.encounters.alert;if(this.warning.hidden=!n,!n)return;const a=jr(n),r=De(e.bird,e.roost)<8,o=Et(e.bird,a),c=n.kind==="hawk"?Math.max(1,Math.round(De(e.bird,a))):Math.round(o),l=r&&n.kind!=="rival"&&n.kind!=="hawk"?"Nest tree":(n.kind==="hawk"&&o<3?a.y>=e.bird.y?"Above":"Below":Va(Dt(e.bird,a)))+"  ·  "+c+" m",d=n.kind==="hawk"?Gi(n)<3.5?"It veered away. Watch for another pass.":e.encounters.pursuing?"Meet it above the trees. Extend your talons as it turns.":pu(n)&&r?"Call now to turn it away.":De(e.bird,e.roost)>72?"Return to the nest tree.":e.home?"Intercept it or call as it dives.":"Head it off before it reaches the fork.":n.kind==="rival"?"Answer the territorial call.":r?n.kind==="fox"?"Stand guard as the owlet climbs.":n.kind==="raccoon"?"Call or stay until the raccoon retreats.":"Call or stay until the crows scatter.":"Return to guard the young.",h=`<div class="stamp" aria-live="off"></div><h2>${lo[n.kind]}</h2>${t.prefs.hints?"<p>"+d+"</p>":""}${n.kind==="hawk"?"":"<i></i>"}`;this.prior!==h&&(this.prior=h,this.warning.innerHTML=h);const u=this.warning.firstElementChild,f="Alarm  ·  "+l;u.textContent!==f&&(u.textContent=f),this.warning.style.setProperty("--guard",String(n.guard/ho[n.kind]))}get showing(){return!this.note.hidden}marker(){const t=this.sim,e=t.world,i=e.encounters.alert,n=e.signal,a=t.camera.lens,r=!e.listening&&!e.guide?e.young.find(p=>p.calling>0&&p.visible):null,o=e.courtship,c=o&&o.found&&!e.listening&&!e.guide&&(e.air.time-o.heard<6||o.inFlight&&De(e.bird,o.wingmate)>14)?o.wingmate:null,l=n?.point??(i?jr(i):c??r),d=this.echo;if(d.hidden=!0,!t.prefs.markers||!l||Et(e.bird,l)<6||i&&i.kind!=="hawk"&&e.home)return;const h=this.point.set(l.x,l.y+.32,l.z).project(a),u=h.z>1||h.z<0||Math.abs(h.x)>.89||Math.abs(h.y)>.68;h.z>1&&(h.x=2*(h.x<0?1:-1),h.y=-h.y);const f=Math.max(1,Math.abs(h.x)/.89,Math.abs(h.y)/.68);Number.isFinite(f)&&(d.style.left=(50+50*h.x/f).toFixed(2)+"%",d.style.top=(50-50*h.y/f).toFixed(2)+"%",d.style.setProperty("--dir",Math.atan2(-h.y,h.x)+"rad"),d.classList.toggle("outside",u),d.classList.toggle("warning",!!i),d.hidden=!1)}}const On=s=>document.getElementById(s),je=["takeoff","Space","Fly","A"],ii=["listen","L","Listen","X"],wd=["view","C","Owl’s view","Y"],ki=["home","N","Return to nest","RB"],ac=["guide","Esc","Field guide","Menu"],p2=["hunt","F","Stoop","B"],Td=["next","Q","Next sound","↑"],rc=["feet","E","Talons","RT"],Ui=["flap","Space","Flap","A"],yn=["perch","R","Perch","LB"],Ki=["release","B","Free flight","→"];class m2{constructor(t){this.sim=t,this.season=new f2(t),this.brood.addEventListener("click",e=>{const i=e.target.closest("button");i&&t.action(i.dataset.family)})}sim;acts=new h2;get flyingLesson(){return this.acts.flight.active&&this.sim.prefs.coach&&this.sim.prefs.hints&&!this.sim.lesson.active&&!this.hidden}root=On("hud");strip=On("strip");result=On("outcome");marker=On("rustle");path=On("path");senses=On("senses");brood=On("brood");tonight="";label=On("bearing");last="";peek=0;changedAt=0;next=0;id=-1;previous="";point=new Z;hidden=!1;season;show(t=4){this.peek=performance.now()+t*1e3}get sharedFlight(){const t=this.sim.world,e=t.courtship;if(!e?.assisted||e.low||t.guide||t.listening)return!1;if(e.chapter==="lead")return!0;const i=this.sim.prefs.reduced?2.9:10.58;return e.chapter==="paired"&&(t.air.time-e.paired<i||!this.sim.prefs.reduced&&t.air.time-e.joined<19.1)}list(){const t=this.sim,e=t.world,i=e.bird,n=t.camera.mode,a=["view","C",n==="eyes"?"Wide view":n==="wide"?"Close view":"Owl’s view","Y"],r=e.encounters.alert,o=["call","H",r?.kind==="rival"?"Answer":"Call","←"];if(e.vigil&&!e.listening&&!i.flying)return t.touch?[o,je]:[o];const c=["notes","J","Field notes"],l=["listen","L","Release","X"],d=zr(e),h=["wait","T",d,"L3"],u=e.homecoming;if(u&&!e.listening)return u.quiet?[]:e.home?u.phase==="dawn"?[h,a]:e.carry?[["use","E","Eat","RT"],a]:u.phase==="ready"?[["takeoff","Space","Fly together","A"]]:[o,a]:e.guide?[Ki,a]:[ki,a];if(r?.kind==="hawk"&&(!e.listening||e.signal?.child===-1)){const g=["hunt","F","Intercept","B"];return e.encounters.pursuing?[rc,Ki,o,a]:Gi(r)<3.5?e.guide?[Ki,a]:[o,e.home?je:ki,a]:e.listening?[g,l,o,a]:e.home?[g,o,je,a]:[g,o,e.guide?Ki:ki,i.flying?Ui:a]}if(e.listening&&e.signal)return[["hunt","F",e.signal.child===-2?"Follow her":e.signal.child>=0?"Follow call":e.home||r?.kind==="rival"?"Answer":"Return to nest","B"],Td,l,a];if(r&&!e.listening)return e.guide?[Ki,o,a]:r.kind==="rival"?[o,ii,a]:e.home?[o,["night","V",e.vision?"Natural vision":"Night vision","↓"],ii,a]:[ki,o,ii,a];if(e.listening){if(!e.selected)return[["listen","L","Stop listening","X"],a,ac];const g=["hunt","F",i.flying?"Talons":"Launch","B"];return[e.guided?p2:g,Td,["listen","L","Release","X"],a]}const f=e.courtship;if(this.flyingLesson&&t.touch&&f?.chapter==="solitary")return e.guide?[Ui,Ki,o,a]:i.flying?[Ui,yn,o,a]:[je,yn,ii,a];if(e.guide)return f?.attack?[Ki,o,a]:[Ki,a];if(f&&!e.air.skipping){const g=["hunt","F",f.inFlight?"Match flight":"Fly with her","B"],m=["call","H","Take the lead","←"];if(e.feeding)return[a];if(e.canGive)return[["use","E","Offer catch","RT"],["hunt","F","Eat","B"],je,a];if(e.carry)return f.found&&!e.home?[ki,...i.flying?[Ui]:[["use","E","Eat","RT"],je],a]:i.flying?[yn,Ui,a]:[["use","E","Eat","RT"],je,yn,a];if(f.chapter==="reply")return e.home?[o,["listen","L","Hunt a gift","X"],je,a]:[["home","N","Follow her","RB"],ii,o,a];if(f.chapter==="duet")return e.home?[g,ii,o,a]:[ki,ii,o,a];if(f.inFlight)return f.visit&&e.home?[a]:f.settled&&e.home?[h,["watch","Z",f.choice.drop?"Upper fork":"Lower hollow","LT"],g,c]:f.chapter==="paired"?e.home?[o,a,c]:[ki,f.assisted?Ki:g,Ui,a]:i.flying?f.trade?[m,f.assisted?Ki:g,Ui,a]:[f.assisted?Ki:g,Ui,o,a]:[g,je,ii,ki];if(f.firstNight)return i.perch?[h,je,ii,o]:[yn,i.flying?Ui:je,ii,a];if(f.chapter==="calling")return[o,ii,i.flying?yn:je,a];if(!i.flying)return[ii,je,o,ac]}if(e.air.skipping)return[h,a];if(e.canEncourage||e.teaching)return[["call","H","Call them over","←"],...d?[h]:[wd],ii,je];const p=e.brood.sites.some((g,m)=>g&&!e.brood.fed[m]),v=["listen","L","Find young","X"];if(e.carry&&e.canPractice)return[["use","E","Release prey","RT"],["hunt","F","Feed now","B"],a];if(e.practice&&!i.flying)return[a,c];if(e.carry&&p&&e.brood.waitingAt(e.site)<0)return[v,i.flying?Ui:je,ki,a];if(i.flying)return e.carry?[ki,Ui,yn,a]:t.touch?[Ui,rc,ii,yn,a]:[["flap","Space","Flap","A"],["tuck","Shift","Tuck","LT"],["flare","X","Flare","Left stick"],rc,yn];if(e.carry){const g=e.brood.waitingAt(e.site)>=0;return[["use","E",e.home&&e.brood.attended?"Give to mate":g?"Feed young":e.home&&!e.brood.mature?"Cache":"Eat","RT"],...e.home?[]:[ki],je,a]}return d&&!t.lesson.active?[h,je,ii,c]:t.camera.watchingNest?[["watch","Z","Look out","LT"],ii,c,je]:e.home?t.touch?[je,ii,["call","H","Call","←"],a]:[je,ii,n==="follow"?wd:a,ac]:[je,ii,ki,a]}night(){const t=this.sim,e=t.world,i=e.brood.young,n=gs(e.air.hour)&&!e.brood.mature,a=!e.bird.flying&&!t.lesson.active&&!e.listening&&!e.air.skipping&&!e.encounters.alert&&(t.prefs.hints||t.touch);if(e.vigil||e.homecoming){this.brood.hidden=!0;return}const r=e.courtship;if(r){const y=this.sharedFlight&&e.air.time-r.joined>1.67;if(this.brood.hidden=y||t.lesson.active||e.listening,this.brood.hidden)return;const x=o2(e),S="<p>"+(t.prefs.hints?qu(e):"")+'</p><ul><li style="--fed:'+r.full.toFixed(2)+'">'+r.condition+(x?"<em>"+x+"</em>":"")+"</li></ul>"+(a&&!t.gamepad?'<button type="button" data-family="notes">'+(t.touch?"":"<kbd>J</kbd>")+"Field notes</button>":"");S!==this.tonight&&(this.tonight=S,this.brood.innerHTML=S);return}if(this.brood.hidden=!n&&!a&&!e.journey?.low,this.brood.hidden)return;const o=e.brood.tonight,c=(to-e.air.hour+24)%24,l=e.brood.loneDependent,d=e.brood.attended,h=d?e.brood.satisfied?"Family fed":"Bring food to your mate":e.brood.satisfied?l<0?"Both young fed":"Fed for tonight":l<0?"Feed the young":"Feed the "+$e[l]+" owlet",u=c<1?"first light soon":Math.ceil(c)+" h to first light",f=d?'<li style="--fed:'+o[0]+'">'+["Two eggs","One egg · one owlet","Two owlets"][e.brood.hatched]+"<span>Mate "+Kr(o[0])+"</span></li>":i.map((y,x)=>Jc(y.age)==="Independent"?"":`<li style="--fed:${o[x].toFixed(2)}">${x?"Younger":"Elder"}${e.brood.sites[x]&&!e.bird.flying&&!e.listening&&!e.encounters.alert?"<em>"+ce[e.brood.sites[x]].name+"</em>":""}<span>${Kr(o[x])}</span></li>`).join(""),p=a&&e.home&&!t.camera.watchingNest&&e.brood.atNest,v=t.gamepad?p?"LT":"":p?"Z":"J",g=a&&(!t.gamepad||p)?`<button type="button" data-family="${p?"watch":"notes"}">${t.touch?"":"<kbd>"+v+"</kbd>"}${p?d?"Watch the nest":l<0?"Watch them grow":"Nest watch":"Field notes"}</button>`:"",m=(e.journey?.low?"<p>Hungry · Eat away from the nest</p>":"")+(n?`<p>${h} · ${u}</p><ul>${f}</ul>`:"")+g;m!==this.tonight&&(this.tonight=m,this.brood.innerHTML=m)}update(t=0){const e=this.sim,i=e.camera,n=e.world,a=n.bird,r=n.air,o=performance.now(),c=this.hidden&&!e.lesson.active||e.paused||!!n.homecoming?.quiet;if(this.root.hidden=c,c)return;this.acts.update(e,t);const l=n.vigil&&!a.flying&&!n.listening?n.vigil:null,d=[!!l,n.homecoming?.phase,this.flyingLesson,n.courtship?.chapter,n.courtship?.firstNight,n.courtship?.assisted,n.courtship?.trade,n.courtship?.settled,!!n.courtship?.visit,n.courtship?.choice.drop,n.canGive,n.feeding,!!n.courtship?.attack,n.brood.attended,n.canEncourage||n.teaching,a.mode,n.home,n.listening,!!n.selected,n.signal?.child,n.canPractice,!!n.practice,n.brood.waitingAt(n.site)>=0,n.brood.sites.some((x,_)=>x&&!n.brood.fed[_]),n.encounters.alert?.kind,n.encounters.pursuing,n.encounters.hawk&&Gi(n.encounters.hawk)<3.5,n.vision,zr(n),i.watchingNest,e.lesson.active,n.guide?.to.kind,n.carry,i.mode,e.touch,e.gamepad,e.prefs.guided].join("/");if(this.last!==d){this.last=d,this.changedAt=o;const x=this.list();this.strip.innerHTML=x.map(([_,S,T,M])=>{const w=e.gamepad?M:S;return`<button type="button" data-action="${_}">${e.touch||!w?"":"<kbd>"+w+"</kbd>"}<span>${T}</span></button>`}).join("")}const h=o<this.peek,u=l?e.touch||e.prefs.hints&&l.elapsed>(l.sawCaption?1.6:3.6)&&(l.last===null||l.elapsed-l.last>5.35):e.touch||e.prefs.hints&&(n.listening||!!n.homecoming||!!n.courtship&&(n.courtship.trade||!a.flying||n.courtship.chapter==="paired"&&!this.sharedFlight)||!!n.encounters.alert||!!zr(n)&&!a.flying||i.watchingNest||this.season.showing||h||o-this.changedAt<(a.flying?4600:9300)||!!n.carry);this.root.classList.toggle("vigil",!!l),this.root.classList.toggle("touch",e.touch),this.root.classList.toggle("peek",h||e.touch);const f=this.sharedFlight;this.root.classList.toggle("show-controls",!!u&&(!f||e.touch||h)),this.root.classList.toggle("in-flight",a.flying),this.strip.inert=!u||!!(f&&!e.touch&&!h),this.season.marker(),this.result.classList.toggle("on",n.messageTime>0&&!e.lesson.card&&!this.season.showing&&!n.encounters.alert),this.previous!==n.message&&(this.previous=n.message,this.result.textContent=n.message);const p=!n.listening&&a.flying&&!n.guide,v=n.listening?n.selected:p?n.mark:null;if(this.marker.hidden=this.path.hidden=!0,v&&(e.prefs.markers||e.lesson.active)){const x=p?n.spot(v):v.sound,_=x.x,S=x.z,T=p?n.touchdown():null,M=Ec(v.species).side,w=!!T&&Et(T,x)<M*1.5;if(T){const N=this.point.set(T.x,T.y+.05,T.z).project(i.lens);N.z<1&&N.z>0&&Math.abs(N.x)<.98&&Math.abs(N.y)<.98&&(this.path.hidden=!1,this.path.style.left=((N.x+1)*50).toFixed(2)+"%",this.path.style.top=((1-N.y)*50).toFixed(2)+"%",this.path.classList.toggle("on",w))}const R=this.point.set(_,v.y+.167,S).distanceTo(i.lens.position),E=M*innerHeight/(2*R*Math.tan(i.lens.fov*Math.PI/360)),F=this.point.project(i.lens);F.z<1&&F.z>0&&Math.abs(F.x)<.97&&Math.abs(F.y)<.95&&(this.marker.hidden=!1,this.marker.classList.toggle("aim",p),this.marker.classList.toggle("on",w),this.marker.style.setProperty("--reach",Math.min(90,Math.max(11,E)).toFixed(1)+"px"),this.marker.style.left=((F.x+1)*50).toFixed(2)+"%",this.marker.style.top=((1-F.y)*50).toFixed(2)+"%",this.id!==v.heardAt&&(this.id=v.heardAt,this.marker.getAnimations({subtree:!0}).forEach(N=>{N.cancel(),N.play()})))}if(o<this.next)return;this.next=o+86,this.night(),this.season.update(),this.senses.hidden=!!l||!e.prefs.readout||!!n.encounters.alert;const g=sl[r.weather],m=[["Airspeed",a.speed.toFixed(1)+" m/s"],["Above ground",Math.max(0,a.agl-.237).toFixed(1)+" m"],["Bearing",String(tu(a.flying?a.heading:n.intent)).padStart(3,"0")+"°"],["Wind",Va(r.windFrom)+"  "+r.windSpeed.toFixed(1)+" m/s"],["Reserves",Math.round(100*a.stamina)+"%"]];e.prefs.readout&&(this.senses.innerHTML=`<div>${ro(a.x,a.z)} <span>${Ma(r.hour)} &nbsp; ${g}</span></div>
   <dl>${m.map(([x,_])=>`<div><dt>${x}</dt><dd>${_}</dd></div>`).join("")}</dl>`);let y="";if(n.listening&&n.signal&&(e.prefs.hints||e.touch||e.prefs.markers))y=n.signal.child===-1?"":n.signal.label+"   /   "+Math.round(Et(a,n.signal.point))+" m";else if(n.listening&&(e.prefs.hints||e.touch))y=v&&e.prefs.markers?"Rustle   /   "+Math.round(Et(a,v.sound))+" m":"Listening";else if(p&&n.mark&&e.prefs.hints&&e.prefs.markers)y="Rustle   /   "+Math.round(Et(a,n.mark))+" m";else if(n.guide&&e.prefs.hints){const x=n.guide.to;y=(x.kind==="hunt"?"Stoop":x.kind==="perch"?x.point.name:"Turning")+"   /   "+Math.round(Et(a,x.point))+" m"}else r.skipping?y=r.phase+"   /   "+Ma(r.hour):a.stall>.63&&e.prefs.hints&&(y="Losing lift");this.label.textContent=y,this.label.hidden=!y}}const Br=_a*2+24,Ca=s=>s/Br+.5;let oc;function g2(){const s=document.createElement("canvas"),t=s.width=s.height=568,e=s.getContext("2d"),i=e.createImageData(t,t),n=new Float32Array(t*t);for(let a=0;a<t*t;a++){const r=(a%t/t-.5)*Br,o=(Math.floor(a/t)/t-.5)*Br,c=n[a]=Fi(r,o),l=a%t?n[a-1]:c,d=a>=t?n[a-t]:c,h=Math.floor(c*.71)!==Math.floor(l*.71)||Math.floor(c*.71)!==Math.floor(d*.71),u=$((c-l+c-d)*1.28,-.52,.52),f=$(1.3-Math.hypot(r,o)/330,.53,1),p=Kn(r,o),v=ke(r*.8,o*.8)*6+ke(r*.08,o*.08)*4,g=(1+u-(h?.125:0))*f,m=c<0?[70,100,106]:[174-66*p+c*1.56,162-42*p+c*1.37,125-32*p+c*1.14];for(let y=0;y<3;y++)i.data[a*4+y]=m[y]*g+v;i.data[a*4+3]=255}e.putImageData(i,0,0),e.fillStyle="rgba(20,45,30,.33)";for(const a of ta)e.beginPath(),e.arc(t*Ca(a.x),t*Ca(a.z),a.height*.185,0,Math.PI*2),e.fill();e.strokeStyle="rgba(32,40,32,.25)",e.lineWidth=.7;for(let a=-200;a<=200;a+=50){const r=Ca(a)*t;e.beginPath(),e.moveTo(r,0),e.lineTo(r,t),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}return e.strokeStyle="rgba(255,239,197,.73)",e.setLineDash([5,5]),e.beginPath(),e.arc(t/2,t/2,t*_a/Br,0,Math.PI*2),e.stroke(),s}function Ed(s){return`left:${100*Ca(s.x)}%;top:${100*Ca(s.z)}%`}function v2(s,t){const e=document.createElement("div");e.className="territory";const i=s.bird,n=ce.map((f,p)=>s.brood.sites.flatMap((v,g)=>p===v&&p!==0&&s.brood.young[g].age<ue?[g?"Younger":"Elder"]:[]).join("")),a=s.encounters.alert,r=ce.map((f,p)=>`<button type="button" title="${f.name}" aria-label="${f.name}${n[p]?" · "+n[p]+" owlet":""}" data-place="${p}" class="landmark ${f===It?"nest":""}" style="${Ed(f)}"><i></i>${n[p]?"<span>"+n[p]+"</span>":""}</button>`).join("");e.innerHTML=`<div class="plate">
 <canvas width="568" height="568" aria-label="Topographic map of the river and woodland"></canvas>
 <div class="north">N</div>
 <div class="scale">50 m</div>
 ${r}
 <i class="bird-map" style="${Ed(i)};--face:${i.flying?i.heading:s.intent}rad"></i>
 </div>
 ${a?'<p class="map-alert">'+lo[a.kind]+"</p>":""}
 <div class="coordinates">
 <div><label for="place">Approach</label>
 <select id="place">${ce.map((f,p)=>`<option value="${p}">${f.name}${n[p]?" · "+n[p]:""}</option>`).join("")}</select>
 <small></small></div>
 <button type="button" class="primary" id="depart">Fly here</button></div>`,oc||(oc=g2()),e.querySelector("canvas").getContext("2d").drawImage(oc,0,0);const o=e.querySelector("select"),c=e.querySelector("#depart"),l=f=>{const p=ce[f];o.value=String(f),e.querySelectorAll("[data-place]").forEach((v,g)=>v.setAttribute("aria-pressed",String(f===g))),e.querySelector("small").textContent=p===i.perch?"Current perch":Math.round(Et(i,p))+" m "+Va(Dt(i,p))+" · "+(p===It?"Nest":p.kind==="post"?"Fence post":"Standing snag"),c.disabled=p===i.perch,c.textContent=p===s.approaching?"Cancel approach":"Fly here"};o.addEventListener("change",()=>l(Number(o.value))),c.addEventListener("click",()=>t(Number(o.value))),e.querySelectorAll("[data-place]").forEach((f,p)=>f.addEventListener("click",()=>l(p)));const d=ce.indexOf(s.approaching??It),h=s.home?s.perchAhead(ce):It,u=s.signal?.perch;return l(s.approaching&&d>=0?d:a&&!s.home?0:ce.indexOf(u??h)),e}class y2{constructor(t,e,i=!1,n=Qs){this.name=t;const a=this.world,r=a.brood;r.nest=n,a.perchAt(It),r.clutch.pending=null,r.clutch.hatched=t==="opening"?0:t==="hatch"?1:2;const o=t==="loss"?e??[18,16]:t==="siblings"?[2,0]:[0,0];if(r.young.forEach((c,l)=>c.age=o[l]),a.air.hour=t==="loss"?19.74:t==="opening"?19.38:5.94,a.air.update(0,a.bird),a.bird.heading=-1.53,a.bird.restTime=1,t==="opening"&&i){this.eggs=a,this.time=-Bs;const c=this.world=ln.solo();c.brood.nest=n,c.perchAt(It),c.courtship.choice=n,c.courtship.wingmate.setDown(n.mate,n.mate),c.courtship.chapter="paired",c.bird.spread=0,c.bird.restTime=1.1,c.bird.heading=-1.24,c.air.hour=5.95,c.air.update(0,c.bird)}if(t==="loss"){const c=_n(12.645);a.ripple={x:c.x,z:c.z,at:12.645};for(const l of a.young){const d=bc(r.young[l.i],l.i,n.cup);l.visible=!0,l.x=d.x,l.y=d.y,l.z=d.z+.051,l.heading=l.i?2.69:3.23}}}name;time=0;world=ln.fromEggs();sound=0;eggs=null;get settling(){return this.eggs!==null}get length(){return cv[this.name]}get end(){return this.time>=this.length}get shade(){return 1-b(0,.72,this.time)*b(0,.78,this.length-this.time)}get title(){return this.name==="opening"?b(.37,1.31,this.time)*b(4.16,3.34,this.time):0}advance(t,e){if(this.time+=t,this.eggs){if(this.time<0){const r=this.world,o=this.time+Bs;r.air.hour=5.95+.113*b(0,Bs,o),r.air.update(t,r.bird),r.bird.restTime+=t;for(const[c,l,d]of[[1.19,"twig",.32],[2.07,"rustle",.35],[3.57,"rustle",.17],[4.23,"rustle",.19],[5.21,"rustle",.16],[7.46,"twig",.24]])o>=c&&o-t<c&&e.emit({...r.bird,kind:l,volume:d,species:"vole"},r);return}this.world=this.eggs,this.eggs=null,t=this.time}const i=this.world,n=this.time,a=lv[this.name];for(;this.sound<a.length&&a[this.sound][0]<=n;){const[r,o,c]=a[this.sound++],l=i.utterance(o,r,this.name==="loss"?"loss":this.name==="opening"?"opening":"nest"),d=o==="call"?i.bird:o==="answer"||o==="pip"||o==="hatchling"||o==="feeding"?i.brood.nest.cup:{x:1,y:i.bird.y,z:-2};e.emit({...d,kind:o,volume:c,utterance:l,species:"vole"},i)}if(i.air.update(t,i.bird),i.air.hour=this.name==="loss"?19.74+.16*b(5,18,n):this.name==="opening"?19.38:5.94,i.bird.restTime+=t,this.name==="loss")for(const r of i.young)r.crouch=.24}attention(){if(this.settling)return Xy(this.world,this.time+Bs);const t=this.time;if(this.name==="loss"){const e=b(4.8,6.2,t);return{bearing:-1.92+e*2.43+.22*b(17,17.3,t)-1.96*b(20.52,21.21,t),stance:-1.29+e*1.66,pitch:.1-.16*b(6.7,9.11,t)-.37*b(20.55,21.17,t),call:this.world.voices.pulse("call",t),display:this.world.voices.display("call",t),listening:!0}}return{bearing:-1.64-.78*b(1.06,1.43,t)-.46*b(13.2,13.7,t)-.83*b(14.56,14.87,t),stance:-1.74,display:this.world.voices.display("call",t),pitch:-.22+.19*b(.5,1.53,t)-.33*b(14.58,15,t),call:this.world.voices.pulse("call",t),listening:t>14.57}}frame(t,e,i){const n=this.world.brood.nest,a=(h,u,f)=>ee(n.floor).add(A(h,u,f)),r=t.lens,o=this.time,c=r.aspect,l=b(1.13,.49,c);function d(h,u,f,p=h.distanceTo(u),v=4.3){const g=Math.tan(f*Math.PI/360);r.position.copy(h),r.up.set(0,1,0),r.lookAt(u),r.near=p<.55?.006:.03,r.fov=Math.min(95,360/Math.PI*Math.atan(g*Math.max(1,1.21/c))),t.aperture=v,t.focus=p,r.updateProjectionMatrix(),r.updateMatrixWorld()}if(this.settling){const h=o+Bs,u=b(-.83,5.18,h),f=b(1.04,4.08,h)*b(9.44,5.13,h),p=a(.456-.13*u,.236+f*.073+.034*b(5.42,6.27,h),-.184),v=p.clone().add(A(-.52+.86*u,.16+.06*u,2.52-.73*u-.55*f));d(v,p,25.5-3.4*f,v.distanceTo(p),2.63+f*1.65)}else if(this.name==="opening")if(o<4.25){const h=b(-1.4,6.1,o),u=a(-1.26+1.57*h,.73-.26*h,4.53-2.38*h);d(u,a(.387,.267,.025),21.8,void 0,2.61)}else if(o<8.33){const h=(o-4.25)/4.08,u=a(.65-.27*h,.425+.095*h,1.34-.16*h),f=a(.012,.224-.027*h,.06);d(u,f,21.8,it(u.distanceTo(i.eye),u.distanceTo(f),.34),4.4)}else if(o<13.04){const h=(o-8.33)/4.71;d(a(.182-.121*h,.183+.061*h,.391-.095*h),a(.005,.043,.024),18.3,void 0,7.3)}else{const h=(o-13.04)/4.56,u=A(.34+.42*h,e.group.position.y+.174,1.41-.24*h);d(u,e.group.position.clone().add(A(0,.138,.016)),15.4,u.distanceTo(e.eye),6.7)}else if(this.name==="hatch"||this.name==="siblings"){const h=this.name==="siblings",u=Wc(o,h),f=h?Vc:nv;if(o<f){const p=b(0,f,o),v=b(5.24,9.18,u),g=b(7.74,9.34,u),m=h?-1:1,y=a(m*((h?.032:.031)+.008*v),.029-.01*g,(h?.025:.051)+.028*g),x=m*(.114-.63*p)+(h?-.12:0),_=(h?.194:.239)+.019*p,S=y.clone().add(A(Math.sin(x)*_,(h?.103:.116)+.034*v-(h?.071:.106)*g,Math.cos(x)*_));d(S,y,h?20.6:it(13.23,15.44,v),S.distanceTo(y)-.016+.008*v-.005*g,39)}else{const p=(o-f)/(this.length-f);if(h){const v=b(.02,1,p),g=a(.254+.13*p,.211+.154*v,.509+.59*p),m=a(.003,.041+.082*v,.051);d(g,m,17.9+p*4.48,void 0,6.8)}else{const v=a(-.302+.124*p,.141+.14*p,.384+.259*p),g=a(.024,.044+.036*p,.073);d(v,g,20.13+p*3.31,void 0,7.3)}}}else if(o<3.61)d(a(1.74-.16*o,.68,2.02),a(.326,.273,-.048),22.8,void 0,2.7);else if(o<6.67){const h=b(4.71,6.22,o),u=ee(_n(o,n.drop)),f=a(1.53+.75*h,.59+.48*h,1.18-.91*h).lerp(u.clone().add(A(3.11,1.6,2.65)),h*.85);d(f,u.clone().add(A(.067,.04,-.074)),20.1+14*h,f.distanceTo(u),3.65)}else if(o<9.3){const h=ee(_n(o,n.drop)),u=(o-6.67)/2.63;d(h.clone().add(A(3.86-.19*u,-.88-.53*u,1.39-3.2*u)),h.clone().add(A(.061,0,-.097)),18.3,void 0,3.91)}else if(o<11.04){const h=ee(_n(o,n.drop)),u=$((o-9.3)/1.74),f=ee(Sa).add(A(-1.22-.15*u,.92,1.26)),p=ee(Sa).add(A(4.38,4.87,-1.29));d(f,p,40+l*5,it(f.distanceTo(ee(Sa).add(A(0,1.6,0))),f.distanceTo(h),b(10.09,10.66,o)),2.2)}else if(o<12.58){const h=ee(_n(o,n.drop)),u=$((o-11.04)/1.54),f=A(16.9,5.61,-51.87),p=h.clone().add(A(.029,.08+.071*u,-.02));d(f,p,12.8,void 0,3.34)}else if(o<16.48){const h=$((o-12.58)/3.9),u=lu(o),f=u.clone().add(A(-.233+.18*h,.29-.074*h,.85-.16*h));f.y-=u.y*.51,d(f,u.clone().add(A(.008,-.012,0)),18.2,void 0,9.4)}else{const h=(o-16.48)/4.97,u=A(1.04-.79*h,e.group.position.y+.211,-1.47+.36*h);d(u,e.group.position.clone().add(A(-.014,.158,0)),14.9,u.distanceTo(e.eye),4.72)}}}class x2{name="river";world=ln.solo();time=0;step=0;landed=1/0;constructor(t){const e=this.world;e.perchAt(It),e.air.hour=5.854,e.air.day=2,e.air.update(0,e.bird),e.caught=1;const i=e.journey;i.meals=1,i.chapter="reply",i.full=.83,e.sound=n=>{n.kind!=="progress"&&t(n,e)}}get length(){return Math.min(68,this.landed+3.7)}get end(){return this.time>=this.length}get shade(){return 1-b(0,.82,this.time)*b(0,1.25,this.length-this.time)}advance(t){const e=this.world,i=e.journey;this.time+=t,this.step===0&&this.time>=1.01?(e.callOut(),this.step++):this.step===1&&i.ready&&this.time>=6.8?(e.hunt(),this.step++):this.step===2&&i.trade&&this.time>=17.12?(e.callOut(),this.step++):this.step===3&&i.chapter==="paired"&&this.time>=37.16?(e.go(It),this.step++):this.step===4&&e.home&&i.settled&&(this.landed=this.time,this.step++),e.advance(t)}}const Pc={river:"Wing to wing",opening:"The nest",hatch:"First light",siblings:"Two owlets",loss:"The last call"};class b2{constructor(t,e,i){this.sound=t,this.complete=e,this.muted=i;const n=this.box;n.id="screening",n.setAttribute("aria-label","Opening film"),n.hidden=!0,n.innerHTML=`<div class="iris"></div>
      <div class="titles"><h1>Noctua</h1><button class="begin-story"><svg width="14" height="15" viewBox="0 0 15 15" aria-hidden="true"><path fill="currentColor" d="M3 1L14 7.5L3 14Z"/></svg>Begin</button></div>
      <p class="scene-caption" role="status"></p>
      <button class="skip-story"></button>`,document.querySelector("#field").append(n),this.play=n.querySelector(".begin-story"),this.skip=n.querySelector(".skip-story"),this.words=n.querySelector(".scene-caption"),this.title=n.querySelector(".titles"),this.fade=n.querySelector(".iris"),this.skip.onclick=()=>{this.sound.activate(),this.end()},this.play.onclick=()=>this.begin(),n.addEventListener("pointerdown",()=>this.sound.activate()),window.addEventListener("keydown",a=>{!this.running||a.metaKey||a.ctrlKey||a.altKey||a.key==="Tab"||a.key==="Enter"&&a.target===this.skip||(a.preventDefault(),a.stopImmediatePropagation(),!a.repeat&&(this.held&&(a.key==="Enter"||a.code==="Space")?this.begin():(a.key==="Escape"||a.code==="Space"||a.key==="Enter")&&(this.sound.activate(),this.end())))},!0)}sound;complete;muted;box=document.createElement("section");title;play;skip;words;fade;running=null;held=!1;replay=!1;paired=!1;begin(){this.held=!1,this.play.hidden=!0,this.sound.activate(),this.box.classList.remove("awaiting"),this.skip.textContent="Skip",this.box.focus({preventScroll:!0})}start(t,e,i){this.sound.cut(),this.replay=e;const n=this.paired=!!i.journey,a=i.brood,r=t==="loss"?e?a.dawns.find(o=>o.night===a.clutch?.aloneSince)?.ages:a.young.map(o=>o.age):void 0;this.running=t==="river"?new x2((o,c)=>this.sound.emit(o,c)):new y2(t,r,n,a.nest),this.box.setAttribute("aria-label",Pc[t]),this.box.tabIndex=-1,this.held=t==="opening"&&!e&&!n,this.box.classList.toggle("awaiting",this.held),this.play.hidden=!this.held,this.skip.textContent=this.held?"Skip opening":"Skip",this.words.textContent="",this.title.hidden=t!=="opening"||n,this.box.hidden=!1,this.paint()}end(){if(!this.running)return;const t=this.running.name==="loss"&&this.running.time>=19.83;this.sound.cut(),this.box.hidden=!0,this.running=null,this.held=!1,this.complete(this.replay,t)}paint(){const t=this.running,e=t.time;this.fade.style.opacity=String(this.held?0:t.name==="opening"?Math.max(b(t.length-.78,t.length,e),this.paired?b(.72,0,Math.abs(e)):0):t.shade),this.title.style.opacity=String(this.held?1:b(3.85,2.18,e));const i=t.name==="loss"&&(this.muted()||!this.sound.active)&&e>10.92&&e<12.72?"[A gunshot]":this.paired&&t.name==="opening"&&e>.27&&e<3.84?"Several weeks later":t.name==="loss"&&e>17.66?"Your mate was killed by a hunter.":t.name==="siblings"&&e<2.7?"The next morning":"";this.words.textContent!==i&&(this.words.textContent=i)}}const Zu={guide:"Field guide",map:"Territory",notes:"Field notes",settings:"Settings"},M2=Object.entries(Zu).map(([s,t])=>`<button type="button" data-panel="${s}">${t}</button>`).join(""),_2=[["Space","Launch or beat your wings. Release to glide."],["A / D","Bank left or right. On a perch, turn to choose a launch direction."],["W / S","Pitch up or down. Climbing costs airspeed."],["Shift","Fold the wings into a dive."],["X","Flare to trade speed for lift before landing."],["E","Extend talons in flight. While settled, eat, feed an owlet or release a small catch for a hunting lesson."],["L · Q","Listen for prey, alarm calls and begging. Cycle through sounds with Q."],["F","Fly with a companion, follow a begging call, feed a fledgling directly or stoop toward a rustle. With hunting guidance off, fly the stoop yourself."],["R · N","Approach a perch ahead, including unmarked dead branches, or return to the nest."],["B","Break off an approach. Steering also takes over."],["C · V","Change view or adapt your vision to darkness."],["H · Z","Call and listen for an answer, or turn to watch the young at the nest."],["T · G","T waits on a perch. After your first meal, or after feeding both owlets, T rests until dawn. G changes the weather."],["Shift T","Rest until dusk. Press T again to stop waiting."],["M · J","Open the map or field notes."],["I · U","Toggle flight readings or hide all overlays."],["O · Esc","Mute or open this guide."],["Enter · K","Continue or end the hunting lesson."]],Ad=[["Left stick","Bank and pitch. Press it in to flare before landing, or to wait while perched."],["Right stick","Look around. Press it in to begin or end the hunting lesson."],["A · B","Launch or flap with A. Follow a sound or feed a fledgling directly with B."],["X · Y","Listen or change your view."],["LT · RT","Tuck your wings or extend your talons. At home LT watches the nest. On a perch RT feeds the young or releases prey."],["LB · RB","Approach a perch or return home."],["D-pad","Up cycles sounds, down adapts vision, left calls, right breaks off an approach."],["View · Menu","Open the map, or pause and open this guide."],["In this guide","Move with the D-pad or left stick. A selects, B goes back, LB and RB change page."]],Rd=[["Drag","Look around while perched. Pinch or scroll to zoom."],["Fly","Hold Fly or Flap to climb and release to glide."],["Steer","Drag on the left to steer in flight. Drag on the right to look."],["Listen","Tap Listen and cycle through calls and rustles. Tap the scene to follow a call or stoop."],["Dive","Drag all the way down on the left to tuck."],["Catch","Hold Talons as you reach the ring to catch prey. Steer upward with Talons held to flare."],["Nest","Return to feed the young. Tap Watch them grow for a closer look, or Field notes to compare mornings."]];function va(s,t,e){return`<details ${e?"open":""}><summary>${s}</summary><dl class="keys">${t.map(([i,n])=>`<div><dt>${i}</dt><dd>${n}</dd></div>`).join("")}</dl></details>`}function S2(s){const t=s.records.firstFlight,e=s.records.preview&&!t?'<button class="text-btn" data-manage="scenes">Back to playable scenes</button>':s.records.testBuild?`<a class="text-btn" href="${t?"./":"./flight/"}">${t?"Resume test season":"Replay first flight"}</a> · <a class="text-btn" href="./scenes/">Try playable scenes</a>`:"",i=s.records.testBuild&&document.getElementById("changes"),n=i?`<details><summary>What’s new</summary><ul class="changes" role="list">${i.innerHTML}</ul></details>`:"";return`${e}${n}<p class="lead">Hunt at dusk, find a mate and raise two owlets until they can hunt on their own.</p>
 <button type="button" class="text-btn" data-invoke="lesson">${s.lesson.active?"End the hunting lesson":"Practice a hunt"}</button>
 <p>Bank gently with ${s.touch?"a sideways drag on the left":s.gamepad?"the left stick":"A or D"}. Hold ${s.touch?"Flap":s.gamepad?"A":"Space"} to beat your wings and release to glide. ${s.touch?"Tap Perch":s.gamepad?"Press LB":"Press R"} to find a branch for your first hunt.</p>
 <p>Wingbeats flush prey from ten metres away, so finish every approach in a glide. Once you launch toward a rustle, a ring as wide as your reach marks the animal and a small dot shows where your glide will touch down. Steer the dot onto the ring and hold your talons out as you arrive. Time slows while your feet are out near prey.</p>
 <p>Wind carries you sideways, and a steep bank costs lift. A silent drop from a branch reaches about three times its height. Farther than that, flap first and glide the last stretch.</p>
 ${s.touch?va("Touch",Rd,!0):""}
 ${s.gamepad?va("Gamepad",Ad,!0):""}
 ${va("Keyboard",_2,!s.touch&&!s.gamepad)}
 <details><summary>Mouse</summary>
 <p>Drag to orbit the perched owl. Use the owl’s view or wide view to aim a launch. In flight, drag to steer or hold Alt and drag to look. Scroll to zoom. Right-click to listen. Click while listening to stoop toward the sound.</p>
 </details>
 ${s.touch?"":va("Touch",Rd,!1)}
 ${s.gamepad?"":va("Gamepad",Ad,!1)}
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
 <p>Ignoring an alarm can cost cached food or leave an owlet shaken and slow to feed. Wildlife encounters can be turned off in Settings. Listening quiets the surroundings and brings sounds ahead into focus. Adapted vision brightens the shadows and reveals eyeshine.</p></details>`}function w2(s){if(Jc(s.age)==="Independent")return"Dispersed";const t=Math.floor(s.behind);return[Rv(s),s.strength>.75?"":Cv(s),t?t+(t===1?" day":" days")+" behind":"On schedule"].filter(Boolean).join(" · ")}function T2(s){if(s.brood.attended)return s.brood.satisfied?"Family fed":"Your mate is waiting";const t=s.brood.tonight,e=s.brood.loneDependent;return e>=0?(e?"Younger ":"Elder ")+Kr(t[e]):t.every(i=>i>=1)?"Both fed":t.map((i,n)=>(n?"Younger ":"Elder ")+Kr(i)).join(" · ")}function E2(s,t){const e=s.world.brood,i=e.dawns,n={hatched:e.attended?e.hatched:void 0,ages:e.young.map(h=>h.age),strength:e.young.map(h=>h.strength)},a=[{hatched:e.clutch?0:void 0,ages:e.clutch?[0,0]:Qc,strength:[1,1]},...i,n],r=[e.clutch?"The clutch":"First evening",...i.map(h=>"Dawn "+h.night),"Today"],o=i.at(-1),c=o&&n.hatched===o.hatched&&n.ages.every((h,u)=>Math.abs(h-o.ages[u])<.035)?i.length:a.length-1,l=i.length?[e.mature?0:Math.max(0,c-1),c]:[c],d=document.createElement("div");d.className="album";for(const[h,u]of l.entries()){const f=document.createElement("figure");f.className="plate-study",f.innerHTML=`<canvas></canvas>
      <figcaption>${i.length?`<select aria-label="${h?"Right":"Left"} portrait">${r.map((y,x)=>`<option value="${x}">${y}</option>`).join("")}</select>`:"<b>Today</b>"}
      <span></span></figcaption>`;const p=f.querySelector("span"),v=f.querySelector("select"),g=f.querySelector("canvas"),m=y=>{const x=a[y],_=x.ages.map((S,T)=>(T?"Younger":"Elder")+" · "+(T>=(x.hatched??2)?"Egg":Math.floor(S)+" d"));p.textContent=_.join("   /   "),g.setAttribute("aria-label",r[y]+". "+_.join(". ")),s.portrait(g,x)};v&&(v.value=String(u),v.addEventListener("change",()=>m(Number(v.value)))),m(u),d.append(f)}t.append(d)}function A2(s,t){const e=s.bird,i=s.brood,n=s.courtship;if(n)return`<p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  <h3>${qu(s)}</h3><p>${r2(s)}</p>
  <dl class="entries"><div><dt>Condition</dt><dd>${n.condition}</dd></div>
  <div><dt>Prey caught</dt><dd>${s.caught}</dd></div>
  <div><dt>Meals</dt><dd>${n.meals}</dd></div>
  <div><dt>Distance flown</dt><dd>${Math.round(e.travel)} m</dd></div>
  ${n.gifts?"<div><dt>Gifts accepted</dt><dd>"+n.gifts+"</dd></div>":""}
  ${n.found?"<div><dt>Companion</dt><dd>"+(n.chapter==="paired"?"Your mate":"A female owl")+"</dd></div>":""}</dl>
  ${n.chapter==="paired"?'<h3>Replay</h3><div class="file-actions"><button type="button" data-film="river">'+Pc.river+"</button></div>":""}
  <h3>Recent observations</h3><ol class="history"></ol>`;const a=i.dawns.at(-1),r=a?Ku(a,i.dawns.at(-2)):null,o=i.young.map(u=>u.age),c=i.loneDependent,l=i.attended?"Hunt for your mate each night. She keeps the eggs warm and feeds each new chick.":i.mature?"Both owls now hunt on their own. The valley is still yours to fly.":(c<0?"Feed both owlets each night until they can hunt on their own. ":"Keep feeding the "+$e[c]+" owlet each night. ")+$r(Math.max(...o.filter(u=>u<ue))).next,d=s.journey?["river"]:[];i.clutch&&(d.push("opening"),i.hatched>0&&d.push("hatch"),i.hatched>1&&d.push("siblings"),i.attended||d.push("loss"));const h=zr(s);return`<div class="family-heading"><p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  ${s.home?'<button type="button" class="text-btn" data-invoke="watch">'+(t?"Look out over the valley":"Watch the nest")+"</button>":""}</div>
  <div id="portraits"></div>
  ${$u(o,i.clutch?.hatched)}
  <p class="forecast">${r&&a&&(!i.mature||a.ages.every(u=>u>=ue))?"<b>Dawn "+a.night+" · "+r.title+"</b> "+r.line:l}</p>
 <dl class="entries brood-record">${i.young.map((u,f)=>f>=i.hatched?`<div><dt>${f?"Second":"First"} egg<small>${i.nest.mate.name}</small></dt><dd>${f?"Incubating":"Pipping"}<small>Under your mate</small></dd></div>`:`<div><dt>${f?"Younger":"Elder"} · ${Jc(u.age)}<small>${u.age>=ue?"Independent":(i.sites[f]?ce[i.sites[f]].name:i.nest.mate.name)+" · "+Math.floor(u.age)+" days"}</small></dt><dd>${i.startled[f]?"Settling after an alarm":w2(u)}<small>${$r(u.age).name}${i.catches[f]?" · "+i.catches[f]+" practice "+(i.catches[f]===1?"catch":"catches"):""}${i.wildMeals[f]?" · "+i.wildMeals[f]+" unaided":""}</small></dd></div>`).join("")}
 ${gs(s.air.hour)&&!i.mature?`<div><dt>Tonight</dt><dd>${T2(s)}</dd></div>`:""}
 ${s.nights?`<div><dt>Nights fully fed</dt><dd>${s.nightsFed} of ${s.nights}</dd></div>`:""}
 <div><dt>Food cached</dt><dd>${i.cache} ${i.cache===1?"portion":"portions"}</dd></div>
 <div><dt>Prey delivered</dt><dd>${i.served}</dd></div></dl>
 ${!e.flying&&!s.encounters.alert?'<button type="button" class="text-btn" data-invoke="'+(h?"wait":"dusk")+'">'+(h||"Rest until dusk")+"</button>":""}
 <h3>Flight record</h3>
 <dl class="entries">
 <div><dt>Distance flown</dt><dd>${e.travel<1e3?Math.round(e.travel)+" m":(e.travel/1e3).toFixed(2)+" km"}</dd></div>
 <div><dt>Longest flight</dt><dd>${Math.round(Math.max(s.bestTime,e.airTime))} s</dd></div>
 <div><dt>Highest above ground</dt><dd>${e.high.toFixed(1)} m</dd></div>
 <div><dt>Prey caught</dt><dd>${s.caught}</dd></div></dl>
 ${d.length?'<h3>Replay</h3><div class="file-actions">'+d.map(u=>'<button type="button" data-film="'+u+'">'+Pc[u]+"</button>").join("")+"</div>":""}
 <h3>Recent observations</h3><ol class="history"></ol>`}const R2=[["guided","Guide hunting approaches"],["focus","Slow time during a strike"],["markers","Show the source of rustles and calls"],["hints","Show control hints"],["readout","Show flight readings"],["reduced","Reduce camera motion"],["invert","Invert pitch controls"]];function C2(s){const t=s.prefs,e={auto:"Automatic",high:"High detail",balanced:"Balanced",low:"Performance"},i=(a,r)=>Object.entries(a).map(([o,c])=>`<option value="${o}" ${r===o?"selected":""}>${c}</option>`).join(""),n=(a,r)=>`<label class="option">${r}<input type="checkbox" name="${a}" ${t[a]?"checked":""}></label>`;return`<h3>Sound</h3>
 <label class="option">Volume<input aria-label="Volume" type="range" min="0" max="100" value="${Math.round(t.volume*100)}" name="volume"></label>
 ${n("music","Music in courtship and at milestones")}
 ${n("muted","Mute")}
 <h3>Simulation</h3>
 <label class="option">Camera<select name="view">${i(Object.fromEntries(Dr.map(a=>[a,Mu[a]])),t.view)}</select></label>
 <label class="option">Rendering<select name="quality">${i(e,t.quality)}</select></label>
 ${R2.map(([a,r])=>n(a,r)).join("")}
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
 <p id="error" role="status"></p>`}class P2{constructor(t){this.s=t;const e=this.dialog;e.innerHTML=`<div class="spread">
    <div class="mast"><span id="site"></span><button class="resume" data-invoke="resume">Resume <svg width="20" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M1 8h19m-7-6 7 6-7 6" stroke="currentColor" stroke-width="1.4"/></svg></button></div>
    <nav>${M2}</nav>
    <section class="page" tabindex="-1"></section>
    <div class="quick"><button data-invoke="call">Call</button><button data-invoke="wait">Wait</button><button data-invoke="weather">Weather</button><button data-invoke="night">Vision</button></div>
    <div class="pad-help" aria-hidden="true"><span><kbd>A</kbd>Select</span><span><kbd>B</kbd>Back</span><span><kbd>LB</kbd><kbd>RB</kbd>Page</span><span><kbd>Right stick</kbd>Scroll</span></div>
   </div>`,this.content=e.querySelector(".page");const i=()=>delete e.dataset.input;e.addEventListener("pointerdown",i),e.addEventListener("keydown",i),e.addEventListener("cancel",n=>{n.preventDefault(),this.s.action("resume")}),e.addEventListener("click",n=>{const a=n.target;if(a===e){this.s.action("resume");return}const r=a.closest("button")?.dataset;if(r)if(r.panel)this.show(r.panel);else if(r.film)t.replay(r.film);else if(r.invoke){const o=r.invoke;o==="resume"||o==="fullscreen"||t.action("resume"),t.action(o)}else r.manage==="export"?t.records.download(t.world,t.prefs):r.manage==="scenes"&&t.records.preview?location.reload():r.manage==="load"?this.file.click():r.manage==="new"?this.confirm({world:ln.solo(),prefs:t.prefs},!0):r.manage==="confirm"&&this.pending&&(t.restore(this.pending),this.pending=null,t.action("resume"))}),this.file.addEventListener("change",async()=>{const n=this.file.files?.[0];if(this.file.value="",!!n)try{if(n.size>128e3)throw Error();const a=Rc(await n.text());e.open&&this.confirm(a,!1)}catch{const a=document.getElementById("error");a&&(a.textContent="Could not open this copy. Your current record is unchanged.")}}),e.addEventListener("input",n=>{const a=n.target;if(!(a instanceof HTMLInputElement||a instanceof HTMLSelectElement))return;const r=t.prefs;if(a.name==="volume")r.volume=Number(a.value)/100;else if(a.name==="quality")r.quality=a.value;else if(a.name==="view")r.view=a.value;else if(a instanceof HTMLInputElement&&a.type==="checkbox"&&a.name in r)Object.assign(r,{[a.name]:a.checked});else return;t.changed()}),document.addEventListener("fullscreenchange",()=>{this.dialog.open&&this.current==="settings"&&this.show("settings")})}s;dialog=document.querySelector("#pause");file=document.querySelector("#load");content;pending=null;current="guide";confirm(t,e){this.pending=t;const i=t.world;this.content.innerHTML=`<h2>${e?"Begin a new brood?":"Restore field record?"}</h2>
   <p>${e?"Start alone over the west meadow on the first evening.":"Day "+i.air.day+" · "+Ma(i.air.hour)+" · "+i.brood.served+" deliveries."} This will replace your current field record.</p><div class="file-actions"><button data-panel="settings">Cancel</button><button data-manage="export">Export current</button><button data-manage="confirm">${e?"Begin":"Restore"}</button></div>`,this.content.querySelector("button")?.focus()}show(t){const e=this.s,i=e.world,n=i.air;this.current=t,this.pending=null;const a=this.dialog,r=this.content,o=!a.open;if(a.dataset.page=t,a.querySelector("#site").textContent=ro(i.bird.x,i.bird.z)+" · "+Ma(n.hour)+" · "+sl[n.weather]+" · "+Va(n.windFrom)+" "+n.windSpeed.toFixed(1)+" m/s",a.querySelectorAll("nav button").forEach(c=>c.setAttribute("aria-current",c.dataset.panel===t?"page":"false")),a.querySelector("[data-invoke=wait]").disabled=i.bird.flying,a.querySelector("[data-invoke=night]").textContent=i.vision?"Natural vision":"Night vision",r.innerHTML=t==="notes"?A2(i,e.camera.watchingNest):t==="guide"?S2(e):t==="settings"?C2(e):"",t==="map"&&r.append(v2(i,c=>{e.action("resume"),e.world.go(ce[c])})),t==="notes"){i.courtship||E2(e,r.querySelector("#portraits"));for(const c of i.entries){const l=document.createElement("li"),d=document.createElement("small");d.textContent="Day "+c.day+" · "+Ma(c.hour)+" · "+c.place,l.append(d,document.createTextNode(c.note)),r.querySelector(".history").append(l)}}r.scrollTop=0,o&&(e.gamepad?a.dataset.input="pad":delete a.dataset.input,a.showModal(),a.querySelector(".resume").focus())}close(){this.dialog.close(),this.pending=null}items(){return Array.from(this.dialog.querySelectorAll("button, select, input, summary")).filter(t=>!t.matches(":disabled, .landmark")&&t.getClientRects().length>0)}regain(){if(!this.dialog.open)return;const t=document.activeElement;(!t||t===document.body||!this.dialog.contains(t))&&this.dialog.querySelector("nav [aria-current=page]")?.focus()}navigate(t){const e=this.dialog;if(!e.open)return;if(e.dataset.input="pad",t==="back"){this.pending?(this.show("settings"),this.regain()):this.s.action("resume");return}if(t==="previous"||t==="next"){const a=Object.keys(Zu),r=a.indexOf(this.current);this.show(a[(r+(t==="next"?1:a.length-1))%a.length]),e.querySelector("nav [aria-current=page]").focus();return}const i=this.items(),n=document.activeElement;t==="up"||t==="down"?this.step(i,t==="down"?1:-1):!n||!i.includes(n)?this.regain():t==="accept"?(n instanceof HTMLSelectElement?this.adjust(n,i,1):n instanceof HTMLInputElement&&n.type==="range"||n.click(),this.regain()):this.adjust(n,i,t==="right"?1:-1)}adjust(t,e,i){const n=()=>{t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))};if(t instanceof HTMLSelectElement){const a=t.options.length;t.selectedIndex=(t.selectedIndex+i+a)%a,n()}else if(t instanceof HTMLInputElement&&t.type==="range"){const a=Number(t.min||0),r=Number(t.max||100);t.value=String($(Number(t.value)+i*(r-a)/20,a,r)),n()}else{const a=t.parentElement?.closest("nav, .quick, .file-actions, .coordinates");if(!a)return;const r=e.filter(c=>a.contains(c)),o=r[r.indexOf(t)+i];if(!o)return;a.matches("nav")&&this.show(o.dataset.panel),o.focus()}}step(t,e){const i=this.content,n=i.getBoundingClientRect(),a=f=>i.contains(f),r=f=>{const p=f.getBoundingClientRect();return p.bottom>n.top+1&&p.top<n.bottom-1},o=f=>f.closest("nav, .quick, .file-actions"),c=document.activeElement;let l=c?t.indexOf(c):-1;l>=0&&a(t[l])&&!r(t[l])&&(l=-1);let d;if(l>=0){const f=o(t[l]);let p=l+e;for(;f&&t[p]&&o(t[p])===f;)p+=e;d=t[p]}else{const f=p=>!!(i.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING);d=(e>0?t:[...t].reverse()).find(p=>{if(!a(p))return f(p)===e>0;const v=p.getBoundingClientRect();return e>0?v.bottom>n.top+1:v.top<n.bottom-1})}const h=d&&o(d);h&&(d=h.matches("nav")?h.querySelector("[aria-current=page]"):t.find(f=>o(f)===h));const u=e>0?i.scrollHeight-i.clientHeight-i.scrollTop:i.scrollTop;if((l<0||a(t[l]))&&u>2){const f=d&&a(d)?d.getBoundingClientRect():null;if((f?e>0?f.bottom-n.bottom:n.top-f.top:1/0)>n.height*.55){this.scroll(e*Math.min(u,n.height*.55));return}}d&&(d.focus({preventScroll:!0}),d.scrollIntoView({block:"nearest"}))}drift=0;scroll(t){if(!this.dialog.open)return;this.dialog.dataset.input="pad";const e=this.content;this.drift+=t;const i=Math.trunc(this.drift);this.drift-=i,e.scrollTop+=i;const n=document.activeElement;if(n&&n!==e&&e.contains(n)){const a=n.getBoundingClientRect(),r=e.getBoundingClientRect();(a.bottom<=r.top+1||a.top>=r.bottom-1)&&e.focus({preventScroll:!0})}}}async function L2(s){const t=[...s.querySelectorAll("button[data-record]")];let e=0,i=!1;const n=r=>{const o=t.indexOf(document.activeElement);t[(o+r+t.length)%t.length].focus()};s.addEventListener("cancel",r=>r.preventDefault()),s.addEventListener("keydown",r=>{const o=r.key==="ArrowUp"||r.key==="ArrowLeft"?-1:r.key==="ArrowDown"||r.key==="ArrowRight"?1:0;o&&(r.preventDefault(),n(o))}),s.showModal();const a=await new Promise(r=>{let o=!1,c=!1;const l=()=>{let d;try{d=Array.from(navigator.getGamepads()).find(h=>h?.connected)}catch{return}if(d){const[h,u]=d.axes,f=d.buttons[12]?.pressed||d.buttons[14]?.pressed||h<-.6||u<-.6?-1:d.buttons[13]?.pressed||d.buttons[15]?.pressed||h>.6||u>.6?1:0;if(f&&!o&&n(f),o=!!f,d.buttons[0]?.pressed)c=!0;else if(c){i=!0;const p=t.find(v=>v===document.activeElement);r((p??t[0]).dataset.record);return}}else c=o=!1;e=requestAnimationFrame(l)};for(const d of t)d.addEventListener("click",()=>r(d.dataset.record));e=requestAnimationFrame(l)});return cancelAnimationFrame(e),s.close(),s.remove(),{selected:a,gamepad:i}}const ju="noctua.test.changes.seen";function Cd(s){try{const t=Number(window[s].getItem(ju));return Number.isSafeInteger(t)&&t>0?t:0}catch{return 0}}function Ju(){return Math.max(Cd("localStorage"),Cd("sessionStorage"))}function D2(s){if(!(Ju()>=s))for(const t of["localStorage","sessionStorage"])try{window[t].setItem(ju,String(s));return}catch{}}function I2(s){const t=s.querySelector("#changes"),e=[...t.querySelectorAll("[data-release]")],i=Number(e[0]?.dataset.release),n=Ju();if(!(!i||n>=i)){for(const[a,r]of e.entries())r.hidden=n?Number(r.dataset.release)<=n:a>=4;return new Promise(a=>{let r=0,o=!1,c=!1;const l=()=>{let d;try{d=Array.from(navigator.getGamepads()).find(h=>h?.connected)}catch{return}if(d){const h=d.axes[3]??0;if(Math.abs(h)>.24&&(t.scrollTop+=9*h),d.buttons[0]?.pressed||d.buttons[1]?.pressed)o=!0;else if(o){c=!0,s.close();return}}else o=!1;r=requestAnimationFrame(l)};s.addEventListener("close",()=>{cancelAnimationFrame(r),D2(i);for(const d of e)d.hidden=!1;a(c)},{once:!0}),s.showModal(),r=requestAnimationFrame(l)})}}class F2{root=document.createElement("section");word;credits;exit;choices;shown=!1;constructor(t){const e=this.root;e.id="ending",e.hidden=!0,e.setAttribute("aria-label","End credits"),e.innerHTML=`<h1>Noctua</h1>
    <div class="makers">
      <p><span>Owl recordings</span>Craig Smith &amp; CHallSmith</p>
      <p><span>Sounds of the valley</span>National Park Service · TRP · TheKingOfGeeks360</p>
      <p><span>Wildlife &amp; landscape</span>Grab3D · Mint · Poly Haven</p>
    </div>
    <nav aria-label="After the flight" hidden>
      <button type="button">Free flight</button>
      <button type="button">Replay the finale</button>
    </nav>`,this.word=e.querySelector("h1"),this.credits=e.querySelector(".makers"),this.exit=e.querySelector("nav"),this.choices=Array.from(this.exit.querySelectorAll("button")),this.choices.forEach((i,n)=>i.addEventListener("click",()=>t(n===1))),document.getElementById("field").appendChild(e)}navigate(t){if(!this.shown)return;const e=this.choices.findIndex(i=>i===document.activeElement);t==="accept"?this.choices[Math.max(0,e)].click():t!=="back"&&this.choices[e===0?1:0].focus()}update(t){const e=this.root;e.hidden=!t||!t.shade;const i=t?t.time-Ra:-100,n=i>6.54;!e.hidden&&t&&(e.style.opacity=String(t.shade),this.word.style.opacity=String(b(.46,2.3,i)),this.credits.style.opacity=String(b(3.34,5.7,i)),this.exit.style.opacity=String(b(6.54,7.37,i))),n!==this.shown&&(this.exit.hidden=!n,this.shown=n,n&&this.choices[0].focus({preventScroll:!0}))}}const Zi=s=>"<kbd>"+s+"</kbd>";function N2(s){const t=s.prefs.invert;if(s.touch)return{flap:"Flap",aim:"Put it on the ring by dragging on the left side of the screen: "+(t?"up":"down")+" brings it nearer, "+(t?"down":"up")+" carries it farther.",talons:"Talons",nearer:"Drag "+(t?"up":"down"),farther:"drag "+(t?"down":"up"),turn:"short drags left and right",others:"lift your other thumb"};if(s.gamepad)return{flap:Zi("A"),aim:"Put it on the ring with the left stick: "+(t?"push forward":"pull back")+" to bring it nearer, "+(t?"pull back":"push forward")+" to carry it farther.",talons:Zi("RT"),nearer:(t?"Push":"Pull")+" the stick "+(t?"forward":"back"),farther:t?"pull it back":"push it forward",turn:"small movements of the stick",others:"centre the stick"};const e=Zi(t?"W":"S"),i=Zi(t?"S":"W");return{flap:Zi("Space"),aim:"Put it on the ring: "+Zi("A")+" and "+Zi("D")+" turn, "+e+" brings it nearer, "+i+" carries it farther.",talons:Zi("E"),nearer:"Hold "+e,farther:"tap "+i,turn:"short taps of "+Zi("A")+" and "+Zi("D"),others:"let go of the other keys"}}class k2{constructor(t){this.sim=t,this.root.addEventListener("click",e=>{const i=e.target.closest("button");i&&(i.blur(),t.engage(),t.action(i.dataset.act))})}sim;root=document.getElementById("coach");shade=document.getElementById("focus");veil=document.getElementById("veil");last="";dim=-1;cut(){this.veil.animate([{opacity:1},{opacity:1,offset:.2},{opacity:0}],{duration:520,easing:"ease-out"})}copy(t){const e=this.sim,i=e.world,n=e.lesson,a=e.gamepad,r=N2(e),o=n.prey?Ve[n.prey.species].name.toLowerCase():"vole",c=a?"A":"Enter",l=["skip",a?"R3":"K","End lesson",!0],d=[["confirm",c,"Try again"],l],h="First hunt · Try again";switch(t){case"offer":return{step:"",title:"First hunt",text:"Practice from this branch. Time pauses at each step.",acts:[a?["lesson","R3","Begin"]:["confirm","Enter","Begin"],["skip",a?"":"K","Not now",!0]]};case"listen":return{step:"First hunt · 1 of 4",title:"Listen",text:"You hunt by ear. Stay on the branch and listen for movement in the grass.",acts:[["listen",a?"X":"L","Listen"],l]};case"find":return{step:"First hunt · 2 of 4",title:"Find the rustle",text:"A "+o+" is feeding "+Math.round(n.distance)+" m out. The ring marks its last sound. Launch toward it.",acts:[["hunt",a?"B":"F","Launch"],l]};case"glide":return{step:"First hunt · 3 of 4",title:"Glide in silence",text:"Wingbeats are loud, so stay off "+r.flap+". The small dot shows where your glide will touch down. "+r.aim,acts:[["confirm",c,"Continue"],l]};case"talons":return{step:"First hunt · 4 of 4",title:"Talons",text:i.guided?"Hold "+r.talons+" and "+r.others+". With its feet out, the owl reaches for the ring itself"+(i.slow?", and time slows while it closes.":"."):"Hold "+r.talons+" and keep the dot on the ring. Your feet swing forward to reach"+(i.slow?", and time slows while they are out.":"."),acts:[["confirm",e.touch?"":a?"RT":"E","Talons out"],l]};case"caught":return i.courtship?{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.courtship.chapter==="solitary"?" in your talons. Eat here or take it to a branch. You can roost there until dawn.":" in your talons. Eat while you’re settled."),acts:[["use",a?"RT":"E","Eat"],["confirm","","Close",!0]]}:{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.brood.attended?" in your talons. Bring it to your mate at the nest.":" in your talons. Carry it home to feed the young. You can practice again from the field guide."),acts:[["home",a?"RB":"N","Return to nest"],["confirm","","Close",!0]]};case"flushed":return{step:h,title:"It heard you",text:"Wingbeats carry across the meadow. Once you launch, stay off "+r.flap+" and glide.",acts:d};case"late":return{step:h,title:"Talons came late",text:"You passed over it with your feet tucked. Hold "+r.talons+" before you arrive.",acts:d};case"high":return{step:h,title:"Too high",text:"Your feet passed above it. "+r.nearer+" until the dot sits on the ring before you arrive.",acts:d};case"wide":return{step:h,title:"Just wide",text:"You passed beside it. Line the dot up early with "+r.turn+".",acts:d};case"cover":return{step:h,title:"It slipped away",text:"It reached cover before you did. Launch soon after you hear it.",acts:d};case"flapped":return{step:h,title:"Too much wing",text:"Flapping carried you up and past it. Once you launch, stay off "+r.flap+" and let the glide bring you down.",acts:d};case"landed":return{step:h,title:"Down early",text:"You touched down before reaching it. Watch the dot: if it falls short of the ring, "+r.farther+" to stretch the glide.",acts:d};default:return{step:h,title:"Off the branch",text:"The practice starts from the perch, with a rustle to follow.",acts:d}}}update(){const t=this.sim,e=t.lesson,i=t.world,n=t.paused?null:e.card??(t.offering?"offer":null),a=t.paused?0:Math.max(i.focus*.85,e.held?.7:0);Math.abs(a-this.dim)>.004&&(this.dim=a,this.shade.style.opacity=a.toFixed(3));const r=n?[n,e.held,t.touch,t.gamepad,t.prefs.invert,i.guided,i.slow,e.prey?.species,n==="find"?Math.round(e.distance):0].join("/"):"";if(r===this.last||(this.last=r,this.root.hidden=!n,!n))return;const o=this.copy(n);this.root.classList.toggle("held",e.held),this.root.classList.toggle("offer",n==="offer"),this.root.innerHTML=`<p class="step">${o.step}${e.held?"<b>Time held</b>":""}</p><h2>${o.title}</h2><p class="text">${o.text}</p><div class="acts">${o.acts.map(([c,l,d,h])=>`<button type="button" data-act="${c}"${h?' class="quiet"':""}>${t.touch||!l?"":Zi(l)}<span>${d}</span></button>`).join("")}</div>`,this.root.getAnimations().forEach(c=>c.cancel()),t.prefs.reduced||this.root.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:320,easing:"ease-out"})}}const rn=document.getElementById("world"),Ks=document.getElementById("opening"),Ar=Ks.querySelector("#progress div"),cc=()=>new Promise(s=>requestAnimationFrame(()=>s()));function rl(s){const t=document.getElementById("problem");document.getElementById("progress").hidden=!0,Ks.hidden=!1,Ks.classList.remove("ready"),t.hidden=!1,t.textContent=s;const e=document.createElement("button");e.textContent="Try again",e.onclick=()=>location.reload(),t.append(e)}class U2{constructor(t,e,i=new Xu){this.habitat=t,this.audio=e,this.records=i;const n=this.records.load(matchMedia("(prefers-reduced-motion: reduce)").matches);this.world=n.world,this.prefs=n.prefs,this.records.preview&&!this.records.firstFlight&&this.audio.activate(),this.lesson=this.teach(),this.attach(),this.hud=new m2(this),this.coach=new k2(this),this.controls=new a2(this,rn),this.guide=new P2(this),this.ending=new F2(a=>{this.world.homecoming?.phase==="credits"&&(this.world.endFlight(a),this.audio.cut(),this.controls.clear(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.hud.show(3),this.save(),this.render(0),rn.focus({preventScroll:!0}))}),this.cinema=new b2(this.audio,(a,r)=>{a||(this.world.finishScene(r),this.started=!0,this.save()),this.controls.clear(),this.camera.resetSession(),this.camera.mode=this.filmView,this.habitat.owl.resetPose(),this.last=0,this.hud.show(3),this.render(0),a?this.open("notes"):rn.focus({preventScroll:!0})},()=>this.prefs.muted||!this.prefs.volume),this.fit(),window.addEventListener("resize",()=>{cancelAnimationFrame(this.resizing),this.resizing=requestAnimationFrame(()=>{this.fit(),this.paused&&this.render(0)})}),document.addEventListener("visibilitychange",()=>{this.last=0,document.hidden?(this.cinema.running?this.audio.pause(!0):this.started&&!this.paused&&this.open("guide"),this.save()):this.cinema.running&&this.audio.pause(!1)}),window.addEventListener("pagehide",()=>this.save()),rn.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.save(),this.paused=!0,this.audio.pause(!0),rl("The graphics device disconnected. Reload to continue from your last perch.")}),rn.addEventListener("webglcontextrestored",()=>location.reload()),this.world.pending&&this.startFilm(this.world.pending),this.cinema.running?this.project(0):this.render(0)}habitat;audio;records;world;prefs;lesson;coach;cinema;ending;suited=new Map;controls;guide;hud;last=0;written=0;resizing=0;warned=!1;started=!1;fps=0;elapsed=0;frames=0;paused=!1;touch=matchMedia("(pointer: coarse)").matches;gamepad=!1;portrait(t,e){this.habitat.portrait(t,e)}get camera(){return this.habitat.camera}filmView="follow";replay(t){this.resume(),this.startFilm(t,!0)}startFilm(t,e=!1){if(this.prefs.reduced&&!e){this.world.finishScene(),this.save();return}e||this.save(),this.controls.clear(),this.filmView=this.camera.mode,this.camera.mode="follow",this.camera.resetSession(),this.habitat.owl.resetPose(),this.cinema.start(t,e,this.world),this.last=0}project(t){const e=this.cinema.running;if(document.hidden)return;const i=this.cinema.held?0:Math.min(.1,t);this.cinema.held||e.advance(i,this.audio),this.habitat.update(e.world,i,e.name==="river"?void 0:e),this.habitat.draw(e.world),this.audio.update(e.world,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.cinema.paint(),e.end&&this.cinema.end()}teach(){const t=new Mx(this.world);return t.moved=()=>{this.camera.resetSession(),this.habitat.owl.resetPose(),this.coach.cut()},t.ended=()=>{this.prefs.coach=!1,this.save()},t}get offering(){const t=this.world,e=t.bird.perch;if(t.homecoming||!this.prefs.coach||this.hud?.hidden||this.lesson.active||t.caught>0||!e||t.listening||t.carry||t.guide||t.air.skipping||this.camera.watchingNest||t.encounters.alert||!this.lesson.calm)return!1;let i=this.suited.get(e);return i===void 0&&this.suited.set(e,i=this.lesson.suits(e)),i}attach(){const t=this.world;t.brood.fast=this.prefs.fast,t.hints=this.prefs.hints,t.encounters.enabled=this.prefs.encounters,t.guided=this.prefs.guided,t.slow=this.prefs.focus,t.sound=e=>this.audio.emit(e,t),this.camera.reduced=this.prefs.reduced,this.camera.set(this.prefs.view,t)}fit(){this.habitat.resize(rn.clientWidth,rn.clientHeight,this.prefs.quality)}save(t=!1){!this.started&&!t||(this.records.store(this.world,this.prefs,t),this.written=performance.now())}open(t){this.paused=!0,this.controls.clear(),this.audio.pause(!0),this.hud.update(),this.coach.update(),this.save(),this.guide.show(t)}resume(){this.paused&&(this.guide.close(),this.paused=!1,this.last=0,this.controls.clear(),this.audio.pause(!1),this.hud.show(2.8),rn.focus({preventScroll:!0}))}navigate(t){this.paused?this.guide.navigate(t):this.world.homecoming?.phase==="credits"&&this.ending.navigate(t)}scroll(t){this.paused&&this.guide.scroll(t)}engage(){this.started=!0,this.paused||this.audio.activate(),this.hud.show(2.7)}changed(){const t=this.prefs;this.camera.reduced=t.reduced,this.camera.mode!==t.view&&this.camera.set(t.view,this.world),this.world.brood.fast=t.fast,this.world.hints=t.hints,this.world.encounters.enabled=t.encounters,this.world.guided=t.guided,this.world.slow=t.focus,!t.guided&&this.world.guide?.to.kind==="hunt"&&this.world.abort(),t.quality!==this.habitat.quality&&this.fit(),this.save()}restore(t){this.audio.cut(),this.world=t.world,this.prefs=t.prefs,this.lesson=this.teach(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.fit(),this.save(!0)}action(t){if(this.cinema?.running){(t==="confirm"||t==="takeoff"||t==="pause"||t==="skip")&&(this.audio.activate(),this.cinema.held&&t!=="pause"&&t!=="skip"?this.cinema.begin():this.cinema.end());return}if(t==="look"){this.hud.show(2.7);return}this.engage();const e=this.world,i=e.bird;if(!(e.homecoming?.quiet&&!this.paused&&!["pause","guide","settings","mute","fullscreen","view"].includes(t))){if(t==="confirm"){if(this.paused||this.lesson.act(t))return;e.courtship&&e.carry&&!i.flying?t="use":e.courtship?.ready&&!e.listening?t="hunt":this.offering?t="lesson":t=e.listening?"hunt":"takeoff"}if(t==="skip"||t==="lesson"){if(this.paused)return;this.lesson.active?this.lesson.stop():t==="lesson"?this.lesson.begin():this.hud.flyingLesson?this.hud.acts.flight.finish():this.offering&&(this.prefs.coach=!1,this.save());return}if(t==="pause"||t==="resume"){this.paused?this.resume():t==="pause"&&this.open("guide");return}if(t==="guide"||t==="settings"||t==="map"||t==="notes"){this.paused&&t===this.guide.current?this.resume():this.open(t);return}if(t==="fullscreen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>e.say("Fullscreen is unavailable in this window"));return}if(!(this.paused||this.lesson.act(t)))switch(t){case"takeoff":case"flap":i.flying||e.courtship?.takeWing(e,!1)||(e.abort(),e.launch());break;case"release":(e.guide||e.courtship?.assisted||e.encounters.pursuing)&&(e.abort(),e.say("Free flight",1.4));break;case"perch":{let n=e.perchAhead();if(this.hud.flyingLesson&&!e.approaching&&!this.lesson.suits(n)){const a=Ia.filter(r=>this.lesson.suits(r));a.length&&(n=e.perchAhead(a))}e.go(n);break}case"home":e.go(It);break;case"feet":case"use":i.flying?e.strikeTime=.45:e.offer();break;case"hunt":e.hunt();break;case"listen":e.listen();break;case"next":case"previous":e.nextSound(t==="next"?1:-1);break;case"watch":e.home?(e.tendNest(),e.courtship?.inspect(e)?(this.camera.mode="follow",this.camera.resetSession()):e.courtship?.visit||this.camera.watchNest(e),this.prefs.view=this.camera.mode):e.say("Return to the nest tree to watch the young");break;case"call":e.callOut();break;case"night":e.vision=!e.vision,e.say(e.vision?"Adapting to low light":"Natural vision",1.65);break;case"weather":e.air.change(),e.say(sl[e.air.weather],2.1);break;case"wait":case"dusk":e.rest(t==="dusk");break;case"view":this.camera.cycle(e),this.prefs.view=this.camera.mode,e.say(Mu[this.camera.mode],1.5);break;case"instrument":this.prefs.readout=!this.prefs.readout;break;case"quiet":this.hud.hidden=!this.hud.hidden;break;case"sound":this.prefs.muted=!this.prefs.muted,e.say(this.prefs.muted?"Sound off":"Sound on",1.6);break}}}render(t){const e=this.world;this.ending.update(e.homecoming),e.homecoming?.phase!=="credits"&&(this.habitat.update(e,t),this.habitat.draw(e)),this.audio.update(e,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.hud.update(t),this.coach.update()}start(){this.hud.show(.5),this.tick(performance.now())}tick=t=>{const e=this.last===0?0:Math.max(0,(t-this.last)*.001);if(this.last=t,this.controls.poll(Math.min(e,.1)),!this.paused&&!this.cinema.running&&this.world.pending&&this.startFilm(this.world.pending),this.cinema.running)this.project(e);else if(!this.paused){this.lesson.update();const i=this.lesson.held?0:Math.min(e,.12)*this.world.tempo;this.habitat.timing(e);const n=this.world.homecoming?.phase;this.world.advance(i),n!==this.world.homecoming?.phase&&this.world.homecoming&&this.save(),this.render(i),this.elapsed+=e,this.frames++,this.elapsed>=1&&(this.fps=this.frames/this.elapsed,this.elapsed=0,this.frames=0),this.started&&t-this.written>7400&&this.save(),!this.warned&&this.started&&!this.audio.available&&(this.world.say("Audio unavailable · Visual rustles enabled"),this.prefs.markers=!0,this.warned=!0)}requestAnimationFrame(this.tick)};inspect(){const t=this.world,e=t.bird,i=this.camera.lens;return{scene:this.cinema.running?.name??null,sceneTime:this.cinema.running?.time??null,vigil:!!t.vigil,ending:t.homecoming?.phase??null,endingTime:t.homecoming?.time??null,chapter:t.courtship?.chapter??(t.brood.attended?"brooding":t.brood.mature?"independence":"raising"),fullness:t.journey?.full??null,selfMeals:t.journey?.meals??null,assisted:t.courtship?.assisted??!1,followed:t.courtship?.followed??null,led:t.courtship?.led??null,wingmate:t.courtship?.found?[t.courtship.wingmate.x,t.courtship.wingmate.y,t.courtship.wingmate.z]:null,eggs:t.brood.empty?0:2-t.brood.hatched,mate:t.brood.attended||t.courtship?.chapter==="paired",mode:e.mode,position:[e.x,e.y,e.z],heading:e.heading,airspeed:e.speed,agl:e.agl,stamina:e.stamina,phase:t.air.phase,hour:t.air.hour,weather:t.air.weather,perch:e.perch?.name??null,carry:t.carry,caught:t.caught,delivered:t.brood.served,age:t.brood.young.map(n=>n.age),meals:t.brood.tonight.slice(),young:t.young.map(n=>({position:[n.x,n.y,n.z],spread:n.spread,site:t.brood.sites[n.i]})),nights:t.nights,gifts:t.journey?.gifts??0,nesting:(t.courtship?.choice??t.brood.nest).mate.name,inspecting:!!t.courtship?.visit,hawk:t.encounters.active?.kind==="hawk"?{guard:t.encounters.active.guard,pursuing:t.encounters.pursuing,safe:t.encounters.active.safe,elapsed:t.encounters.active.time}:null,encounter:t.courtship?.attack?"crows":t.encounters.alert?.kind??null,voice:t.signal?.label??null,practice:t.practice?.time??null,landings:t.brood.landings.slice(),teaching:t.teaching,wildMeals:t.brood.wildMeals.slice(),skipping:t.air.skipping,watching:this.camera.watchingNest,approach:t.guide?.to.kind??null,view:this.camera.mode,fov:i.fov,eyes:[i.position.x,i.position.y,i.position.z],hearing:t.listening,signal:t.selected?.id??null,adapted:t.vision,paused:this.paused,audio:this.audio.active,muted:this.prefs.muted,call:t.calls,storage:this.records.local,readout:this.prefs.readout,lesson:this.lesson.stage,card:this.lesson.card,held:this.lesson.held,offer:this.offering,tempo:t.tempo,mark:t.mark?.id??null,talons:t.input.feet,tucked:t.input.tuck,scale:this.habitat.scale,fps:Math.round(this.fps)}}}async function z2(){const s=rn.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!s){rl("Noctua needs WebGL 2. Enable graphics acceleration in your browser or try a different device.");return}const t=new J1({canvas:rn,context:s,antialias:!1,powerPreference:"high-performance"}),e=document.documentElement.hasAttribute("data-test-build"),i=new i2,n=document.querySelector("#moments"),a=e&&document.querySelector("#updates");a&&!n&&a.addEventListener("submit",()=>i.activate(),{once:!0});const r=a?I2(a):void 0;Ar.style.transform="scaleX(.08)";const o=await ev(p=>{Ar.style.transform="scaleX("+(.08+.59*p)+")"});await cc();const c=new ux(t,o);Ar.style.transform="scaleX(.84)",await cc();const l=await r,d=n?await L2(n):null,h=e&&!n&&document.documentElement.hasAttribute("data-first-flight"),u=new U2(c,i,new Xu(d?.selected,e,h));(d?.gamepad??l)&&(u.gamepad=!0,u.touch=!1),Ar.style.transform="scaleX(1)",await cc(),u.start();const f=Object.freeze({inspect:()=>u.inspect()});Object.defineProperty(window,"noctua",{value:f}),Object.defineProperty(window,"nightfall",{value:f}),Ks.classList.add("ready"),window.setTimeout(()=>{Ks.classList.contains("ready")&&(Ks.hidden=!0)},800)}z2().catch(s=>{console.error(s),rl("The valley could not load. For offline play, open the complete Noctua.html file.")});
