const Zl="attached",wu="detached";const Mi="srgb",vr="srgb-linear",xr="linear",Te="srgb";const jl="300 es";function Tu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Eu(){const s=pa("canvas");return s.style.display="block",s}const Jl={};function Ql(...s){const t="THREE."+s.shift();console.log(t,...s)}function Qh(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=Qh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function _e(...s){s=Qh(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function lr(...s){const t=s.join(" ");t in Jl||(Jl[t]=!0,Wt(...s))}function Au(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const Ru={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class rs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yr=Math.PI/180,Oo=180/Math.PI;function Gs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[s&255]+ui[s>>8&255]+ui[s>>16&255]+ui[s>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Cu(s,t){return(s%t+t)%t}function $r(s,t,e){return(1-e)*s+e*t}function Pu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function al(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(s,t){if(t.constructor===Float32Array)return s;const e=al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Du(s,t){if(t.constructor===Float32Array)return s;const e=al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Nl=class Nl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nl.prototype.isVector2=!0;let ee=Nl;class Ne{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(d!==v||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,c=c*m+u*o,l=l*m+f*o,h=h*m+p*o,d=d*m+v*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+p*o,d=d*m+v*o;const x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return t[e]=o*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-o*f,t[e+2]=l*p+h*f+o*u-c*d,t[e+3]=h*p-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(a/2),u=c(i/2),f=c(n/2),p=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-l)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-n)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*o+n*l-a*c,this._y=n*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-n*o,this._w=r*h-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ul=class Ul{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*n-o*i),h=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+c*l+r*d-o*h,this.y=i+c*h+o*l-a*d,this.z=n+c*d+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-a*o,this.y=a*r-i*c,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ul.prototype.isVector3=!0;let Y=Ul;const Kr=new Y,tc=new Ne,kl=class kl{constructor(t,e,i,n,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l)}set(t,e,i,n,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],x=n[1],_=n[4],b=n[7],M=n[2],T=n[5],y=n[8];return a[0]=r*v+o*x+c*M,a[3]=r*g+o*_+c*T,a[6]=r*m+o*b+c*y,a[1]=l*v+h*x+d*M,a[4]=l*g+h*_+d*T,a[7]=l*m+h*b+d*y,a[2]=u*v+f*x+p*M,a[5]=u*g+f*_+p*T,a[8]=u*m+f*b+p*y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-i*a*h+i*o*c+n*a*l-n*r*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*r-o*l,u=o*c-h*a,f=l*a-r*c,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(n*l-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*c)*v,t[5]=(n*a-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-n*l,n*c,-n*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zr.makeScale(t,e)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zr.makeRotation(-t)),this}translate(t,e){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kl.prototype.isMatrix3=!0;let te=kl;const Zr=new te,ec=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iu(){const s={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Te&&(n.r=mn(n.r),n.g=mn(n.g),n.b=mn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Te&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[vr]:{primaries:t,whitePoint:i,transfer:xr,toXYZ:ec,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:ec,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),s}const pe=Iu();function mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let os;class Fu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{os===void 0&&(os=pa("canvas")),os.width=t.width,os.height=t.height;const n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=os}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pa("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=mn(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mn(e[i]/255)*255):e[i]=mn(e[i]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nu=0;class rl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(jr(n[r].image)):a.push(jr(n[r]))}else a=jr(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function jr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let Uu=0;const Jr=new Y;class gi extends rs{constructor(t=gi.DEFAULT_IMAGE,e=gi.DEFAULT_MAPPING,i=1001,n=1001,a=1006,r=1008,o=1023,c=1009,l=gi.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Gs(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jr).x}get height(){return this.source.getSize(Jr).y}get depth(){return this.source.getSize(Jr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=300;gi.DEFAULT_ANISOTROPY=1;const zl=class zl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,b=(f+1)/2,M=(m+1)/2,T=(h+u)/4,y=(d+v)/4,w=(p+g)/4;return _>b&&_>M?_<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(_),n=T/i,a=y/i):b>M?b<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(b),i=T/n,a=w/n):M<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(M),i=y/a,n=w/a),this.set(i,n,a,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zl.prototype.isVector4=!0;let Me=zl;class ku extends rs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new gi({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new rl(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends ku{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class td extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zu extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Fr=class Fr{constructor(t,e,i,n,a,r,o,c,l,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l,h,d,u,f,p,v,g)}set(t,e,i,n,a,r,o,c,l,h,d,u,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/ls.setFromMatrixColumn(t,0).length(),a=1/ls.setFromMatrixColumn(t,1).length(),r=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u-v*o,e[4]=-r*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,Ou)}lookAt(t,e,i){const n=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),bn.crossVectors(i,Li),bn.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),bn.crossVectors(i,Li)),bn.normalize(),Ra.crossVectors(Li,bn),n[0]=bn.x,n[4]=Ra.x,n[8]=Li.x,n[1]=bn.y,n[5]=Ra.y,n[9]=Li.y,n[2]=bn.z,n[6]=Ra.z,n[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],_=i[7],b=i[11],M=i[15],T=n[0],y=n[4],w=n[8],L=n[12],E=n[1],C=n[5],D=n[9],U=n[13],R=n[2],I=n[6],B=n[10],z=n[14],O=n[3],G=n[7],k=n[11],q=n[15];return a[0]=r*T+o*E+c*R+l*O,a[4]=r*y+o*C+c*I+l*G,a[8]=r*w+o*D+c*B+l*k,a[12]=r*L+o*U+c*z+l*q,a[1]=h*T+d*E+u*R+f*O,a[5]=h*y+d*C+u*I+f*G,a[9]=h*w+d*D+u*B+f*k,a[13]=h*L+d*U+u*z+f*q,a[2]=p*T+v*E+g*R+m*O,a[6]=p*y+v*C+g*I+m*G,a[10]=p*w+v*D+g*B+m*k,a[14]=p*L+v*U+g*z+m*q,a[3]=x*T+_*E+b*R+M*O,a[7]=x*y+_*C+b*I+M*G,a[11]=x*w+_*D+b*B+M*k,a[15]=x*L+_*U+b*z+M*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=c*f-l*u,_=o*f-l*d,b=o*u-c*d,M=r*f-l*h,T=r*u-c*h,y=r*d-o*h;return e*(v*x-g*_+m*b)-i*(p*x-g*M+m*T)+n*(p*_-v*M+m*y)-a*(p*b-v*T+g*y)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-o*l)-i*(a*h-o*c)+n*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-i*r,_=e*c-n*r,b=e*l-a*r,M=i*c-n*o,T=i*l-a*o,y=n*l-a*c,w=h*v-d*p,L=h*g-u*p,E=h*m-f*p,C=d*g-u*v,D=d*m-f*v,U=u*m-f*g,R=x*U-_*D+b*C+M*E-T*L+y*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/R;return t[0]=(o*U-c*D+l*C)*I,t[1]=(n*D-i*U-a*C)*I,t[2]=(v*y-g*T+m*M)*I,t[3]=(u*T-d*y-f*M)*I,t[4]=(c*E-r*U-l*L)*I,t[5]=(e*U-n*E+a*L)*I,t[6]=(g*b-p*y-m*_)*I,t[7]=(h*y-u*b+f*_)*I,t[8]=(r*D-o*E+l*w)*I,t[9]=(i*E-e*D-a*w)*I,t[10]=(p*T-v*b+m*x)*I,t[11]=(d*b-h*T-f*x)*I,t[12]=(o*L-r*C-c*w)*I,t[13]=(e*C-i*L+n*w)*I,t[14]=(v*_-p*M-g*x)*I,t[15]=(h*M-d*_+u*x)*I,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*r,0,l*c-n*o,h*c+n*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,d=o+o,u=a*l,f=a*h,p=a*d,v=r*h,g=r*d,m=o*d,x=c*l,_=c*h,b=c*d,M=i.x,T=i.y,y=i.z;return n[0]=(1-(v+m))*M,n[1]=(f+b)*M,n[2]=(p-_)*M,n[3]=0,n[4]=(f-b)*T,n[5]=(1-(u+m))*T,n[6]=(g+x)*T,n[7]=0,n[8]=(p+_)*y,n[9]=(g-x)*y,n[10]=(1-(u+v))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=ls.set(n[0],n[1],n[2]).length();const o=ls.set(n[4],n[5],n[6]).length(),c=ls.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Gi.copy(this);const l=1/r,h=1/o,d=1/c;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,e.setFromRotationMatrix(Gi),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,h=2*a/(e-t),d=2*a/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let p,v;if(c)p=a/(r-a),v=r*a/(r-a);else if(o===2e3)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===2001)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,v;if(c)p=1/(r-a),v=r/(r-a);else if(o===2e3)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===2001)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Fr.prototype.isMatrix4=!0;let kt=Fr;const ls=new Y,Gi=new kt,Bu=new Y(0,0,0),Ou=new Y(1,1,1),bn=new Y,Ra=new Y,Li=new Y,nc=new kt,sc=new Ne;class Ti{constructor(t=0,e=0,i=0,n=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sc.setFromEuler(this),this.setFromQuaternion(sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class ol{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gu=0;const ac=new Y,cs=new Ne,sn=new kt,Ca=new Y,Xs=new Y,Hu=new Y,Vu=new Ne,rc=new Y(1,0,0),oc=new Y(0,1,0),lc=new Y(0,0,1),cc={type:"added"},Wu={type:"removed"},hs={type:"childadded",child:null},Qr={type:"childremoved",child:null};class je extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new Y,e=new Ti,i=new Ne,n=new Y(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new kt},normalMatrix:{value:new te}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(rc,t)}rotateY(t){return this.rotateOnAxis(oc,t)}rotateZ(t){return this.rotateOnAxis(lc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rc,t)}translateY(t){return this.translateOnAxis(oc,t)}translateZ(t){return this.translateOnAxis(lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ca.copy(t):Ca.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Xs,Ca,this.up):sn.lookAt(Ca,Xs,this.up),this.quaternion.setFromRotationMatrix(sn),n&&(sn.extractRotation(n.matrixWorld),cs.setFromRotationMatrix(sn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cc),hs.child=t,this.dispatchEvent(hs),hs.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cc),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*n,a[13]+=i-a[1]*e-a[5]*i-a[9]*n,a[14]+=n-a[2]*e-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}je.DEFAULT_UP=new Y(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ue extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xu={type:"move"};class to{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xu)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function eo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Kt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=Cu(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=eo(r,a,t+1/3),this.g=eo(r,a,t),this.b=eo(r,a,t-1/3)}return pe.colorSpaceToWorking(this,n),this}setStyle(t,e=Mi){function i(a){a!==void 0&&parseFloat(a)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mi){const i=ed[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return pe.workingToColorSpace(fi.copy(this),t),Math.round(ge(fi.r*255,0,255))*65536+Math.round(ge(fi.g*255,0,255))*256+Math.round(ge(fi.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(fi.copy(this),e);const i=fi.r,n=fi.g,a=fi.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case i:c=(n-a)/d+(n<a?6:0);break;case n:c=(a-i)/d+2;break;case a:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=Mi){pe.workingToColorSpace(fi.copy(this),t);const e=fi.r,i=fi.g,n=fi.b;return t!==Mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Pa);const i=$r(Sn.h,Pa.h,e),n=$r(Sn.s,Pa.s,e),a=$r(Sn.l,Pa.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fi=new Kt;Kt.NAMES=ed;class ll{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new ll(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ma extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Hi=new Y,an=new Y,io=new Y,rn=new Y,ds=new Y,us=new Y,hc=new Y,no=new Y,so=new Y,ao=new Y,ro=new Me,oo=new Me,lo=new Me;class ki{constructor(t=new Y,e=new Y,i=new Y){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Hi.subVectors(t,e),n.cross(Hi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Hi.subVectors(n,e),an.subVectors(i,e),io.subVectors(t,e);const r=Hi.dot(Hi),o=Hi.dot(an),c=Hi.dot(io),l=an.dot(an),h=an.dot(io),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,p=(r*h-o*c)*u;return a.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,i,n,a,r,o,c){return this.getBarycoord(t,e,i,n,rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,rn.x),c.addScaledVector(r,rn.y),c.addScaledVector(o,rn.z),c)}static getInterpolatedAttribute(t,e,i,n,a,r){return ro.setScalar(0),oo.setScalar(0),lo.setScalar(0),ro.fromBufferAttribute(t,e),oo.fromBufferAttribute(t,i),lo.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(ro,a.x),r.addScaledVector(oo,a.y),r.addScaledVector(lo,a.z),r}static isFrontFacing(t,e,i,n){return Hi.subVectors(i,e),an.subVectors(t,e),Hi.cross(an).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Hi.cross(an).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ki.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return ki.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;ds.subVectors(n,i),us.subVectors(a,i),no.subVectors(t,i);const c=ds.dot(no),l=us.dot(no);if(c<=0&&l<=0)return e.copy(i);so.subVectors(t,n);const h=ds.dot(so),d=us.dot(so);if(h>=0&&d<=h)return e.copy(n);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(i).addScaledVector(ds,r);ao.subVectors(t,a);const f=ds.dot(ao),p=us.dot(ao);if(p>=0&&f<=p)return e.copy(a);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(us,o);const g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return hc.subVectors(a,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(hc,o);const m=1/(g+v+u);return r=v*m,o=u*m,e.copy(i).addScaledVector(ds,r).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bn{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Vi):Vi.fromBufferAttribute(a,r),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Da.subVectors(this.max,qs),fs.subVectors(t.a,qs),ps.subVectors(t.b,qs),ms.subVectors(t.c,qs),wn.subVectors(ps,fs),Tn.subVectors(ms,ps),Xn.subVectors(fs,ms);let e=[0,-wn.z,wn.y,0,-Tn.z,Tn.y,0,-Xn.z,Xn.y,wn.z,0,-wn.x,Tn.z,0,-Tn.x,Xn.z,0,-Xn.x,-wn.y,wn.x,0,-Tn.y,Tn.x,0,-Xn.y,Xn.x,0];return!co(e,fs,ps,ms,Da)||(e=[1,0,0,0,1,0,0,0,1],!co(e,fs,ps,ms,Da))?!1:(Ia.crossVectors(wn,Tn),e=[Ia.x,Ia.y,Ia.z],co(e,fs,ps,ms,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const on=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Vi=new Y,La=new Bn,fs=new Y,ps=new Y,ms=new Y,wn=new Y,Tn=new Y,Xn=new Y,qs=new Y,Da=new Y,Ia=new Y,qn=new Y;function co(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){qn.fromArray(s,a);const o=n.x*Math.abs(qn.x)+n.y*Math.abs(qn.y)+n.z*Math.abs(qn.z),c=t.dot(qn),l=e.dot(qn),h=i.dot(qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ze=new Y,Fa=new ee;let qu=0;class Xe extends rs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?al(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Du(t,this.array)}}class id extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class nd extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ke extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Yu=new Bn,Ys=new Y,ho=new Y;class xn{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Yu.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ys,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(ho)),this.expandByPoint(Ys.copy(t.center).sub(ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let $u=0;const Ni=new kt,uo=new je,gs=new Y,Di=new Bn,$s=new Bn,ni=new Y;class ai extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tu(t)?nd:id)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new te().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Di.setFromBufferAttribute(a),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(Di.min,$s.min),Di.expandByPoint(ni),ni.addVectors(Di.max,$s.max),Di.expandByPoint(ni)):(Di.expandByPoint($s.min),Di.expandByPoint($s.max))}Di.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)ni.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(ni));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ni.fromBufferAttribute(o,l),c&&(gs.fromBufferAttribute(t,l),ni.add(gs)),n=Math.max(n,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new Y,c[L]=new Y;const h=new Y,d=new Y,u=new Y,f=new ee,p=new ee,v=new ee,g=new Y,m=new Y;function x(L,E,C){l[L]=l[E]=l[C]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,C),f.fromBufferAttribute(a,L),p.fromBufferAttribute(a,E),v.fromBufferAttribute(a,C),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(D),o[L].add(g),o[E].add(g),o[C].add(g),c[L].add(m),c[E].add(m),c[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,E=_.length;L<E;++L){const C=_[L],D=C.start,U=C.count;for(let R=D,I=D+U;R<I;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const b=new Y,M=new Y,T=new Y,y=new Y;function w(L){T.fromBufferAttribute(n,L),y.copy(T);const E=o[L];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(y,E);const D=M.dot(c[L])<0?-1:1;r.setXYZW(L,b.x,b.y,b.z,D)}for(let L=0,E=i.count;L<E;++L)l[L]&&w(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new Y,a=new Y,r=new Y,o=new Y,c=new Y,l=new Y,h=new Y,d=new Y;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new Xe(u,h,d)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ai,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],d=a[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fo=new Y,Ku=new Y,Zu=new te;class Ln{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=fo.subVectors(i,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(fo),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Zu.getNormalMatrix(t),n=this.coplanarPoint(fo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ju=0;class On extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ln().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ln=new Y,po=new Y,Na=new Y,Ua=new Y;class ba{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){po.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(po);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Na),o=Ua.dot(this.direction),c=-Ua.dot(Na),l=Ua.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*c-o,u=r*o-c,p=a*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(po).addScaledVector(Na,u),f}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);const i=ln.dot(this.direction),n=ln.dot(ln)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,n,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,f=t.z-r.z,p=e.x-r.x,v=e.y-r.y,g=e.z-r.z,m=i.x-r.x,x=i.y-r.y,_=i.z-r.z,b=Math.abs(c),M=Math.abs(l),T=Math.abs(h);let y,w,L,E,C,D,U,R,I,B,z,O;if(b>=M&&b>=T?(L=c,D=d,I=p,O=m,c>=0?(y=l,w=h,E=u,C=f,U=v,R=g,B=x,z=_):(y=h,w=l,E=f,C=u,U=g,R=v,B=_,z=x)):M>=T?(L=l,D=u,I=v,O=x,l>=0?(y=h,w=c,E=f,C=d,U=g,R=p,B=_,z=m):(y=c,w=h,E=d,C=f,U=p,R=g,B=m,z=_)):(L=h,D=f,I=g,O=_,h>=0?(y=c,w=l,E=d,C=u,U=p,R=v,B=m,z=x):(y=l,w=c,E=u,C=d,U=v,R=p,B=x,z=m)),L===0)return null;const G=y/L,k=w/L,q=1/L,tt=E-G*D,at=C-k*D,X=U-G*I,nt=R-k*I,ut=B-G*O,lt=z-k*O,ct=ut*nt-lt*X,dt=tt*lt-at*ut,wt=X*at-nt*tt;if(n){if(ct<0||dt<0||wt<0)return null}else if((ct<0||dt<0||wt<0)&&(ct>0||dt>0||wt>0))return null;const ht=ct+dt+wt;if(ht===0)return null;const Rt=q*(ct*D+dt*I+wt*O);return(ht>0?Rt<0:Rt>0)?null:this.at(Rt/ht,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cl extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const dc=new kt,Yn=new ba,ka=new xn,uc=new Y,za=new Y,Ba=new Y,Oa=new Y,mo=new Y,Ga=new Y,fc=new Y,Ha=new Y;class Ie extends je{constructor(t=new ai,e=new cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Ga.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(mo.fromBufferAttribute(d,t),r?Ga.addScaledVector(mo,h):Ga.addScaledVector(mo.sub(e),h))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(a),Yn.copy(t.ray).recast(t.near),!(ka.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(ka,uc)===null||Yn.origin.distanceToSquared(uc)>(t.far-t.near)**2))&&(dc.copy(a).invert(),Yn.copy(t.ray).applyMatrix4(dc),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,M=_;b<M;b+=3){const T=o.getX(b),y=o.getX(b+1),w=o.getX(b+2);n=Va(this,m,t,i,l,h,d,T,y,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),_=o.getX(g+1),b=o.getX(g+2);n=Va(this,r,t,i,l,h,d,x,_,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,M=_;b<M;b+=3){const T=b,y=b+1,w=b+2;n=Va(this,m,t,i,l,h,d,T,y,w),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=g,_=g+1,b=g+2;n=Va(this,r,t,i,l,h,d,x,_,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Ju(s,t,e,i,n,a,r,o){let c;if(t.side===1?c=i.intersectTriangle(r,a,n,!0,o):c=i.intersectTriangle(n,a,r,t.side===0,o),c===null)return null;Ha.copy(o),Ha.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ha);return l<e.near||l>e.far?null:{distance:l,point:Ha.clone(),object:s}}function Va(s,t,e,i,n,a,r,o,c,l){s.getVertexPosition(o,za),s.getVertexPosition(c,Ba),s.getVertexPosition(l,Oa);const h=Ju(s,t,e,i,za,Ba,Oa,fc);if(h){const d=new Y;ki.getBarycoord(fc,za,Ba,Oa,d),n&&(h.uv=ki.getInterpolatedAttribute(n,o,c,l,d,new ee)),a&&(h.uv1=ki.getInterpolatedAttribute(a,o,c,l,d,new ee)),r&&(h.normal=ki.getInterpolatedAttribute(r,o,c,l,d,new Y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new Y,materialIndex:0};ki.getNormal(za,Ba,Oa,u.normal),h.face=u,h.barycoord=d}return h}const Ks=new Me,pc=new Me,mc=new Me,Qu=new Me,gc=new kt,Wa=new Y,go=new xn,vc=new kt,vo=new ba;class tf extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Wa),this.boundingSphere.expandByPoint(Wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),t.ray.intersectsSphere(go)!==!1&&(vc.copy(n).invert(),vo.copy(t.ray).applyMatrix4(vc),!(this.boundingBox!==null&&vo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Me,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Wt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;pc.fromBufferAttribute(n.attributes.skinIndex,t),mc.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Ks.copy(e),e.set(0,0,0,0)):(Ks.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ks.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=mc.getComponent(a);if(r!==0){const o=pc.getComponent(a);gc.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Qu.copy(Ks).applyMatrix4(gc),r)}}return e.isVector4&&(e.w=Ks.w),e.applyMatrix4(this.bindMatrixInverse)}}class sd extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ns extends gi{constructor(t=null,e=1,i=1,n,a,r,o,c,l=1003,h=1003,d,u){super(null,r,o,c,l,h,n,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xc=new kt,ef=new kt;class hl{constructor(t=[],e=[]){this.uuid=Gs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Wt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new kt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:ef;xc.multiplyMatrices(o,e[a]),xc.toArray(i,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new hl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Ns(e,t,t,1023,1015);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const a=t.bones[i];let r=e[a];r===void 0&&(Wt("Skeleton: No bone found with UUID:",a),r=new sd),this.bones.push(r),this.boneInverses.push(new kt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,a=e.length;n<a;n++){const r=e[n];t.bones.push(r.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class yr extends Xe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const vs=new kt,yc=new kt,Xa=[],_c=new Bn,nf=new kt,Zs=new Ie,js=new xn;class Cs extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,nf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),_c.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(_c)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),js.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(i),t.ray.intersectsSphere(js)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,vs),yc.multiplyMatrices(i,vs),Zs.matrixWorld=yc,Zs.raycast(t,Xa);for(let r=0,o=Xa.length;r<o;r++){const c=Xa[r];c.instanceId=a,c.object=this,e.push(c)}Xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(n*this.count),n,this.count,1028,1015));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=n*t;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $n=new xn,sf=new ee(.5,.5),qa=new Y;class ma{constructor(t=new Ln,e=new Ln,i=new Ln,n=new Ln,a=new Ln,r=new Ln){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const n=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],f=a[7],p=a[8],v=a[9],g=a[10],m=a[11],x=a[12],_=a[13],b=a[14],M=a[15];if(n[0].setComponents(l-r,f-h,m-p,M-x).normalize(),n[1].setComponents(l+r,f+h,m+p,M+x).normalize(),n[2].setComponents(l+o,f+d,m+v,M+_).normalize(),n[3].setComponents(l-o,f-d,m-v,M-_).normalize(),i)n[4].setComponents(c,u,g,b).normalize(),n[5].setComponents(l-c,f-u,m-g,M-b).normalize();else if(n[4].setComponents(l-c,f-u,m-g,M-b).normalize(),e===2e3)n[5].setComponents(l+c,f+u,m+g,M+b).normalize();else if(e===2001)n[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){$n.center.set(0,0,0);const e=sf.distanceTo(t.center);return $n.radius=.7071067811865476+e,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(qa.x=n.normal.x>0?t.max.x:t.min.x,qa.y=n.normal.y>0?t.max.y:t.min.y,qa.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mc=new kt;class dl{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const a=e[n];Mc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new ma),i[n].setFromProjectionMatrix(Mc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ma),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new dl().copy(this)}}class af extends On{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _r=new Y,Mr=new Y,bc=new kt,Js=new ba,Ya=new xn,xo=new Y,Sc=new Y;class rf extends je{constructor(t=new ai,e=new af){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)_r.fromBufferAttribute(e,n-1),Mr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=_r.distanceTo(Mr);t.setAttribute("lineDistance",new ke(i,1))}else Wt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(n),Ya.radius+=a,t.ray.intersectsSphere(Ya)===!1)return;bc.copy(n).invert(),Js.copy(t.ray).applyMatrix4(bc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=l){const m=h.getX(v),x=h.getX(v+1),_=$a(this,t,Js,c,m,x,v);_&&e.push(_)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(f),m=$a(this,t,Js,c,v,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=l){const m=$a(this,t,Js,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=$a(this,t,Js,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function $a(s,t,e,i,n,a,r){const o=s.geometry.attributes.position;if(_r.fromBufferAttribute(o,n),Mr.fromBufferAttribute(o,a),e.distanceSqToSegment(_r,Mr,xo,Sc)>i)return;xo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(xo);if(!(l<t.near||l>t.far))return{distance:l,point:Sc.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const wc=new Y,Tc=new Y;class of extends rf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+wc.distanceTo(Tc);t.setAttribute("lineDistance",new ke(i,1))}else Wt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lf extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ec=new kt,Go=new ba,Ka=new xn,Za=new Y;class cf extends je{constructor(t=new ai,e=new lf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(n),Ka.radius+=a,t.ray.intersectsSphere(Ka)===!1)return;Ec.copy(n).invert(),Go.copy(t.ray).applyMatrix4(Ec);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=u,v=f;p<v;p++){const g=l.getX(p);Za.fromBufferAttribute(d,g),Ac(Za,g,c,n,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,v=f;p<v;p++)Za.fromBufferAttribute(d,p),Ac(Za,p,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Ac(s,t,e,i,n,a,r){const o=Go.distanceSqToPoint(s);if(o<e){const c=new Y;Go.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ad extends gi{constructor(t=[],e=301,i,n,a,r,o,c,l,h){super(t,e,i,n,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class es extends gi{constructor(t,e,i=1014,n,a,r,o=1003,c=1003,l,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,n,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class rd extends es{constructor(t,e=1014,i=301,n,a,r=1003,o=1003,c,l=1026){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,a,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class od extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class is extends ai{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,r,a,0),p("z","y","x",1,-1,i,e,-t,r,a,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,a,4),p("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function p(v,g,m,x,_,b,M,T,y,w,L){const E=b/y,C=M/w,D=b/2,U=M/2,R=T/2,I=y+1,B=w+1;let z=0,O=0;const G=new Y;for(let k=0;k<B;k++){const q=k*C-U;for(let tt=0;tt<I;tt++){const at=tt*E-D;G[v]=at*x,G[g]=q*_,G[m]=R,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=T>0?1:-1,h.push(G.x,G.y,G.z),d.push(tt/y),d.push(1-k/w),z+=1}}for(let k=0;k<w;k++)for(let q=0;q<y;q++){const tt=u+q+I*k,at=u+q+I*(k+1),X=u+(q+1)+I*(k+1),nt=u+(q+1)+I*k;c.push(tt,at,nt),c.push(at,X,nt),O+=6}o.addGroup(f,O,L),f+=O,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ul extends ai{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),l(i),h(),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(a.slice(),3)),this.setAttribute("uv",new ke(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const _=new Y,b=new Y,M=new Y;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],b),f(e[T+2],M),c(_,b,M,x)}function c(x,_,b,M){const T=M+1,y=[];for(let w=0;w<=T;w++){y[w]=[];const L=x.clone().lerp(b,w/T),E=_.clone().lerp(b,w/T),C=T-w;for(let D=0;D<=C;D++)D===0&&w===T?y[w][D]=L:y[w][D]=L.clone().lerp(E,D/C)}for(let w=0;w<T;w++)for(let L=0;L<2*(T-w)-1;L++){const E=Math.floor(L/2);L%2===0?(u(y[w][E+1]),u(y[w+1][E]),u(y[w][E])):(u(y[w][E+1]),u(y[w+1][E+1]),u(y[w+1][E]))}}function l(x){const _=new Y;for(let b=0;b<a.length;b+=3)_.x=a[b+0],_.y=a[b+1],_.z=a[b+2],_.normalize().multiplyScalar(x),a[b+0]=_.x,a[b+1]=_.y,a[b+2]=_.z}function h(){const x=new Y;for(let _=0;_<a.length;_+=3){x.x=a[_+0],x.y=a[_+1],x.z=a[_+2];const b=g(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;r.push(b,1-M)}p(),d()}function d(){for(let x=0;x<r.length;x+=6){const _=r[x+0],b=r[x+2],M=r[x+4],T=Math.max(_,b,M),y=Math.min(_,b,M);T>.9&&y<.1&&(_<.2&&(r[x+0]+=1),b<.2&&(r[x+2]+=1),M<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,_){const b=x*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){const x=new Y,_=new Y,b=new Y,M=new Y,T=new ee,y=new ee,w=new ee;for(let L=0,E=0;L<a.length;L+=9,E+=6){x.set(a[L+0],a[L+1],a[L+2]),_.set(a[L+3],a[L+4],a[L+5]),b.set(a[L+6],a[L+7],a[L+8]),T.set(r[E+0],r[E+1]),y.set(r[E+2],r[E+3]),w.set(r[E+4],r[E+5]),M.copy(x).add(_).add(b).divideScalar(3);const C=g(M);v(T,E+0,x,C),v(y,E+2,_,C),v(w,E+4,b,C)}}function v(x,_,b,M){M<0&&x.x===1&&(r[_]=x.x-1),b.x===0&&b.z===0&&(r[_]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.vertices,t.indices,t.radius,t.detail)}}class fl extends ul{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fl(t.radius,t.detail)}}class yn extends ai{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=t/o,u=e/c,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const x=m*u-r;for(let _=0;_<l;_++){const b=_*d-a;p.push(b,-x,0),v.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){const _=x+l*m,b=x+l*(m+1),M=x+1+l*(m+1),T=x+1+l*m;f.push(_,b,T),f.push(b,M,T)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gn extends ai{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new Y,u=new Y,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const x=[],_=m/i,b=r+_*o,M=t*Math.cos(b),T=Math.sqrt(t*t-M*M);let y=0;m===0&&r===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){const L=w/e,E=n+L*a;d.x=-T*Math.cos(E),d.y=M,d.z=T*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(L+y,1-_),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const _=h[m][x+1],b=h[m][x],M=h[m+1][x],T=h[m+1][x+1];(m!==0||r>0)&&f.push(_,b,T),(m!==i-1||c<Math.PI)&&f.push(b,M,T)}this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Us(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(Rc(n))n.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Rc(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();t[e][i]=a}else t[e][i]=n.slice();else t[e][i]=n}}return t}function _i(s){const t={};for(let e=0;e<s.length;e++){const i=Us(s[e]);for(const n in i)t[n]=i[n]}return t}function Rc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function hf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ld(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const cd={clone:Us,merge:_i};var df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(n.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(n.value);break;case"m3":this.uniforms[i].value=new te().fromArray(n.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class ff extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dn extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hd extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pf extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const yo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Cc(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Cc(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Cc(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class mf{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const gf=new mf;class pl{constructor(t){this.manager=t!==void 0?t:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const xs=new WeakMap;class vf extends pl{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=yo.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let d=xs.get(r);d===void 0&&(d=[],xs.set(r,d)),d.push({onLoad:e,onError:n})}return r}const o=pa("img");function c(){h(),e&&e(this);const d=xs.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}xs.delete(this),a.manager.itemEnd(t)}function l(d){h(),n&&n(d),yo.remove(`image:${t}`);const u=xs.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}xs.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yo.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class xf extends pl{constructor(t){super(t)}load(t,e,i,n){const a=new gi,r=new vf(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class dd extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Nr extends dd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const _o=new kt,Pc=new Y,Lc=new Y;class yf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Lc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){_o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_o,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,c=n?n.x/a.x:0,l=n?n.y/a.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ja=new Y,Ja=new Ne,ji=new Y;let ud=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ja,Ja,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ja,Ja,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Ja,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const En=new Y,Dc=new ee,Ic=new ee;class Ui extends ud{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Dc,Ic),e.subVectors(Ic,Dc)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*n/c,e-=r.offsetY*i/l,n*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Hs extends ud{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _f extends yf{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ks extends dd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new _f}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Mf extends ai{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const ys=-90,_s=1;class Ho extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ui(ys,_s,t,e);n.layers=this.layers,this.add(n);const a=new Ui(ys,_s,t,e);a.layers=this.layers,this.add(a);const r=new Ui(ys,_s,t,e);r.layers=this.layers,this.add(r);const o=new Ui(ys,_s,t,e);o.layers=this.layers,this.add(o);const c=new Ui(ys,_s,t,e);c.layers=this.layers,this.add(c);const l=new Ui(ys,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class bf extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Fc=new kt;class Sf{constructor(t,e,i=0,n=1/0){this.ray=new ba(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new ol,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fc),this}intersectObject(t,e=!0,i=[]){return Vo(t,this,i,e),i.sort(Nc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)Vo(t[n],this,i,e);return i.sort(Nc),i}}function Nc(s,t){return s.distance-t.distance}function Vo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)Vo(a[r],t,e,!0)}}function Uc(s,t,e,i){const n=wf(i);switch(e){case 1021:return s*t;case 1028:return s*t/n.components*n.byteLength;case 1029:return s*t/n.components*n.byteLength;case 1030:return s*t*2/n.components*n.byteLength;case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case 1023:return s*t*4/n.components*n.byteLength;case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wf(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fd(){let s=null,t=!1,e=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Tf(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:r}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,S0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ap=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hp=`float getShadowMask() {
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
}`,dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform float backgroundBlurriness;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`#include <common>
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
}`,Dp=`#if DEPTH_PACKING == 3200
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
}`,Ip=`#define DISTANCE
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
}`,Fp=`#define DISTANCE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,$p=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,im=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Ef,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:Lf,aomap_fragment:Df,aomap_pars_fragment:If,batching_pars_vertex:Ff,batching_vertex:Nf,begin_vertex:Uf,beginnormal_vertex:kf,bsdfs:zf,iridescence_fragment:Bf,bumpmap_pars_fragment:Of,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:Yf,color_vertex:$f,common:Kf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:jf,displacementmap_vertex:Jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:t0,colorspace_fragment:e0,colorspace_pars_fragment:i0,envmap_fragment:n0,envmap_common_pars_fragment:s0,envmap_pars_fragment:a0,envmap_pars_vertex:r0,envmap_physical_pars_fragment:v0,envmap_vertex:o0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:d0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:f0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:x0,lights_toon_pars_fragment:y0,lights_phong_fragment:_0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:T0,lights_fragment_end:E0,lightprobes_pars_fragment:A0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:I0,map_particle_fragment:F0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:k0,morphinstance_vertex:z0,morphcolor_vertex:B0,morphnormal_vertex:O0,morphtarget_pars_vertex:G0,morphtarget_vertex:H0,normal_fragment_begin:V0,normal_fragment_maps:W0,normal_pars_fragment:X0,normal_pars_vertex:q0,normal_vertex:Y0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:J0,opaque_fragment:Q0,packing:tp,premultiplied_alpha_fragment:ep,project_vertex:ip,dithering_fragment:np,dithering_pars_fragment:sp,roughnessmap_fragment:ap,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:op,shadowmap_pars_vertex:lp,shadowmap_vertex:cp,shadowmask_pars_fragment:hp,skinbase_vertex:dp,skinning_pars_vertex:up,skinning_vertex:fp,skinnormal_vertex:pp,specularmap_fragment:mp,specularmap_pars_fragment:gp,tonemapping_fragment:vp,tonemapping_pars_fragment:xp,transmission_fragment:yp,transmission_pars_fragment:_p,uv_pars_fragment:Mp,uv_pars_vertex:bp,uv_vertex:Sp,worldpos_vertex:wp,background_vert:Tp,background_frag:Ep,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:Cp,cube_frag:Pp,depth_vert:Lp,depth_frag:Dp,distance_vert:Ip,distance_frag:Fp,equirect_vert:Np,equirect_frag:Up,linedashed_vert:kp,linedashed_frag:zp,meshbasic_vert:Bp,meshbasic_frag:Op,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:Xp,meshnormal_frag:qp,meshphong_vert:Yp,meshphong_frag:$p,meshphysical_vert:Kp,meshphysical_frag:Zp,meshtoon_vert:jp,meshtoon_frag:Jp,points_vert:Qp,points_frag:tm,shadow_vert:em,shadow_frag:im,sprite_vert:nm,sprite_frag:sm},Tt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},en={basic:{uniforms:_i([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:_i([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:_i([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:_i([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:_i([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:_i([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:_i([Tt.points,Tt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:_i([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:_i([Tt.common,Tt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:_i([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:_i([Tt.sprite,Tt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:_i([Tt.common,Tt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:_i([Tt.lights,Tt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};en.physical={uniforms:_i([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const Qa={r:0,b:0,g:0},am=new kt,pd=new te;pd.set(-1,0,0,0,1,0,0,0,1);function rm(s,t,e,i,n,a){const r=new Kt(0);let o=n===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){const b=x.backgroundBlurriness>0;_=t.get(_,b)}return _}function p(x){let _=!1;const b=f(x);b===null?g(r,o):b&&b.isColor&&(g(b,1),_=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,_){const b=f(_);b&&b.isCubeTexture?(l===void 0&&(l=new Ie(new is(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Us(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(_.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pd),l.material.toneMapped=pe.getTransfer(b.colorSpace)!==Te,(h!==b||d!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ie(new yn(2,2),new ci({name:"BackgroundMaterial",uniforms:Us(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=pe.getTransfer(b.colorSpace)!==Te,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,_){x.getRGB(Qa,ld(s)),e.buffers.color.setClear(Qa.r,Qa.g,Qa.b,_,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,_=1){r.set(x),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(r,o)},render:p,addToRenderList:v,dispose:m}}function om(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(C,D,U,R,I){let B=!1;const z=d(C,R,U,D);a!==z&&(a=z,l(a.object)),B=f(C,R,U,I),B&&p(C,R,U,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,b(C,D,U,R),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return s.createVertexArray()}function l(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function d(C,D,U,R){const I=R.wireframe===!0;let B=i[D.id];B===void 0&&(B={},i[D.id]=B);const z=C.isInstancedMesh===!0?C.id:0;let O=B[z];O===void 0&&(O={},B[z]=O);let G=O[U.id];G===void 0&&(G={},O[U.id]=G);let k=G[I];return k===void 0&&(k=u(c()),G[I]=k),k}function u(C){const D=[],U=[],R=[];for(let I=0;I<e;I++)D[I]=0,U[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:R,object:C,attributes:{},index:null}}function f(C,D,U,R){const I=a.attributes,B=D.attributes;let z=0;const O=U.getAttributes();for(const G in O)if(O[G].location>=0){const q=I[G];let tt=B[G];if(tt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),q===void 0||q.attribute!==tt||tt&&q.data!==tt.data)return!0;z++}return a.attributesNum!==z||a.index!==R}function p(C,D,U,R){const I={},B=D.attributes;let z=0;const O=U.getAttributes();for(const G in O)if(O[G].location>=0){let q=B[G];q===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));const tt={};tt.attribute=q,q&&q.data&&(tt.data=q.data),I[G]=tt,z++}a.attributes=I,a.attributesNum=z,a.index=R}function v(){const C=a.newAttributes;for(let D=0,U=C.length;D<U;D++)C[D]=0}function g(C){m(C,0)}function m(C,D){const U=a.newAttributes,R=a.enabledAttributes,I=a.attributeDivisors;U[C]=1,R[C]===0&&(s.enableVertexAttribArray(C),R[C]=1),I[C]!==D&&(s.vertexAttribDivisor(C,D),I[C]=D)}function x(){const C=a.newAttributes,D=a.enabledAttributes;for(let U=0,R=D.length;U<R;U++)D[U]!==C[U]&&(s.disableVertexAttribArray(U),D[U]=0)}function _(C,D,U,R,I,B,z){z===!0?s.vertexAttribIPointer(C,D,U,I,B):s.vertexAttribPointer(C,D,U,R,I,B)}function b(C,D,U,R){v();const I=R.attributes,B=U.getAttributes(),z=D.defaultAttributeValues;for(const O in B){const G=B[O];if(G.location>=0){let k=I[O];if(k===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),k!==void 0){const q=k.normalized,tt=k.itemSize,at=t.get(k);if(at===void 0)continue;const X=at.buffer,nt=at.type,ut=at.bytesPerElement,lt=nt===s.INT||nt===s.UNSIGNED_INT||k.gpuType===1013;if(k.isInterleavedBufferAttribute){const ct=k.data,dt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,wt=k.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht,ct.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ht=0;ht<G.locationSize;ht++)_(G.location+ht,tt/G.locationSize,nt,q,dt*ut,(wt+tt/G.locationSize*ht)*ut,lt)}else{if(k.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct,k.meshPerAttribute);C.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ct=0;ct<G.locationSize;ct++)g(G.location+ct);s.bindBuffer(s.ARRAY_BUFFER,X);for(let ct=0;ct<G.locationSize;ct++)_(G.location+ct,tt/G.locationSize,nt,q,tt*ut,tt/G.locationSize*ct*ut,lt)}}else if(z!==void 0){const q=z[O];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(G.location,q);break;case 3:s.vertexAttrib3fv(G.location,q);break;case 4:s.vertexAttrib4fv(G.location,q);break;default:s.vertexAttrib1fv(G.location,q)}}}}x()}function M(){L();for(const C in i){const D=i[C];for(const U in D){const R=D[U];for(const I in R){const B=R[I];for(const z in B)h(B[z].object),delete B[z];delete R[I]}}delete i[C]}}function T(C){if(i[C.id]===void 0)return;const D=i[C.id];for(const U in D){const R=D[U];for(const I in R){const B=R[I];for(const z in B)h(B[z].object),delete B[z];delete R[I]}}delete i[C.id]}function y(C){for(const D in i){const U=i[D];for(const R in U){const I=U[R];if(I[C.id]===void 0)continue;const B=I[C.id];for(const z in B)h(B[z].object),delete B[z];delete I[C.id]}}}function w(C){for(const D in i){const U=i[D],R=C.isInstancedMesh===!0?C.id:0,I=U[R];if(I!==void 0){for(const B in I){const z=I[B];for(const O in z)h(z[O].object),delete z[O];delete I[B]}delete U[R],Object.keys(U).length===0&&delete i[D]}}}function L(){E(),r=!0,a!==n&&(a=n,l(a.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function lm(s,t,e){let i;function n(c){i=c}function a(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function r(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function cm(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(y){return!(y!==1023&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const w=y===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==1009&&y!==1015&&!w&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,maxSamples:M,samples:T}}function hm(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new Ln,o=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!n||p===null||p.length===0||a&&!g)a?h(null):l();else{const x=a?0:i,_=x*4;let b=m.clippingState||null;c.value=b,b=h(p,u,_,f);for(let M=0;M!==_;++M)b[M]=e[M];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=f;_!==v;++_,b+=4)r.copy(d[_]).applyMatrix4(x,o),r.normal.toArray(g,b),g[b+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class ml extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ad(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new is(5,5,5),a=new ci({name:"CubemapFromEquirect",uniforms:Us(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=e;const r=new Ie(n,a),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Ho(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const kc=256,dm=3,um=20,md=256,gd=16,fm=3,pm=new Y,mm=new Kt;class br{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ho(1,10,null),this._boxMesh=new Ie(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=pm}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(mm));const g=new Ho(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kc,Pu(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?kc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=zc(t,!1,!1),i=Math.log2(t)-dm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gm(),this._integrationMaterial=vm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/gd);for(let r=0;r<=i;r++){const o=br.lodToRoughness(r,i);if(r>i-fm)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(md*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xm());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(a,0,i)}}function zc(s,t,e){return new ml(s,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:vr,depthBuffer:e})}function Sa(s,t,e){return new ci({name:s,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gm(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${md}u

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
	`)}function vm(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gd}},`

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
	`)}function xm(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${um}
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
	`)}function Bc(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oc(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ym(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===303||f===304)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new ml(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===303||f===304,v=f===301||f===302;if(p||v){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new br(s)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new br(s)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===303?u.mapping=301:f===304&&(u.mapping=302),u}function c(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function _m(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&lr("WebGLRenderer: "+i+" extension not supported."),n}}}function Mm(s,t,e,i){const n={},a=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],r.unregister(p);const v=a.get(p);v&&(t.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,_=g.count>=65535?nd:id,b=new _(Math.ceil(x/3)*6,1),M=b.array;if(v!==null){const y=v.array;m=v.version;for(let w=0,L=0;w<x;w+=3){const E=y[w+0],C=y[w+1],D=y[w+2];M[L++]=E,M[L++]=C,M[L++]=C,M[L++]=D,M[L++]=D,M[L++]=E}}else{m=g.version;for(let y=0,w=0;y<x;y+=3){const L=y+0,E=y+1,C=y+2;M[w++]=L,M[w++]=E,M[w++]=E,M[w++]=C,M[w++]=C,M[w++]=L}}b.version=m;const T=a.get(p);T&&t.remove(T),a.set(p,b)}function u(p){const v=a.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in n){const v=n[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function bm(s,t,e){let i;function n(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,u){s.drawElements(i,u,a,d*r),e.update(u,i,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,a,d*r,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Sm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:_e("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function wm(s,t,e){const i=new WeakMap,n=new Me;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let E=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var f=E;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let b=0;p===!0&&(b=1),v===!0&&(b=2),g===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const y=new Float32Array(M*T*4*d),w=new td(y,M,T,d);w.type=1015,w.needsUpdate=!0;const L=b*4;for(let C=0;C<d;C++){const D=m[C],U=x[C],R=_[C],I=M*T*4*C;for(let B=0;B<D.count;B++){const z=B*L;p===!0&&(n.fromBufferAttribute(D,B),y[I+z+0]=n.x,y[I+z+1]=n.y,y[I+z+2]=n.z,y[I+z+3]=0),v===!0&&(n.fromBufferAttribute(U,B),y[I+z+4]=n.x,y[I+z+5]=n.y,y[I+z+6]=n.z,y[I+z+7]=0),g===!0&&(n.fromBufferAttribute(R,B),y[I+z+8]=n.x,y[I+z+9]=n.y,y[I+z+10]=n.z,y[I+z+11]=R.itemSize===4?n.w:1)}}u={count:d,texture:w,size:new ee(M,T)},i.set(o,u),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Tm(s,t,e,i,n){let a=new WeakMap;function r(l){const h=n.render.frame,d=l.geometry,u=t.get(l,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Em={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Am(s,t,e,i,n,a){const r=new wi(t,e,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new ai;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));const d=new ff({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,d),f=new Hs(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,x=null,_=[],b=!1;this.setSize=function(M,T){r.setSize(M,T),o!==null&&o.setSize(M,T),c!==null&&c.setSize(M,T);for(let y=0;y<_.length;y++){const w=_[y];w.setSize&&w.setSize(M,T)}},this.setEffects=function(M){_=M,b=_.length>0&&_[0].isRenderPass===!0;const T=r.width,y=r.height;_.length>0&&o===null&&(o=new wi(T,y,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new wi(T,y,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const w=n===!0&&_.some(L=>L.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&l===null&&(l=new es(T,y),a===!0&&(l.format=1027,l.type=1020)),r.dispose(),r.depthTexture=w?l:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let L=0;L<_.length;L++){const E=_[L];E.setSize&&E.setSize(T,y),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(M,T){if(g||M.toneMapping===0&&_.length===0)return!1;if(x=T,T!==null){const y=T.width,w=T.height;(r.width!==y||r.height!==w)&&this.setSize(y,w)}return b===!1&&M.setRenderTarget(r),m=M.toneMapping,M.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(M,T){M.toneMapping=m,g=!0;let y=r,w=o;for(let L=0;L<_.length;L++){const E=_[L];E.enabled!==!1&&(E.render(M,w,y,T),E.needsSwap!==!1&&(y=w,w=w===o?c:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,d.defines={},pe.getTransfer(p)===Te&&(d.defines.SRGB_TRANSFER="");const L=Em[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(x),M.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const vd=new gi,xd=new es(1,1),yd=new rd(1),_d=new td,Md=new zu,bd=new ad,Gc=[],Hc=[],Vc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function Vs(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=Gc[n];if(a===void 0&&(a=new Float32Array(n),Gc[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ti(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ur(s,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),ti(e,t)}}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),ti(e,t)}}function Lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),ti(e,t)}}function Dm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Xc.set(i),s.uniformMatrix2fv(this.addr,!1,Xc),ti(e,i)}}function Im(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Wc.set(i),s.uniformMatrix3fv(this.addr,!1,Wc),ti(e,i)}}function Fm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Vc.set(i),s.uniformMatrix4fv(this.addr,!1,Vc),ti(e,i)}}function Nm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),ti(e,t)}}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),ti(e,t)}}function zm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),ti(e,t)}}function Bm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),ti(e,t)}}function Gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),ti(e,t)}}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),ti(e,t)}}function kr(s){return s.version===0&&(s.compareFunction=519,s.needsUpdate=!0),s}function Vm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=kr(xd):a=vd,e.setTexture2D(t||a,n)}function Wm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Md,n)}function Xm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=kr(yd):a=bd,e.setTextureCube(t||a,n)}function qm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_d,n)}function Ym(s){switch(s){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Im;case 35676:return Fm;case 5124:case 35670:return Nm;case 35667:case 35671:return Um;case 35668:case 35672:return km;case 35669:case 35673:return zm;case 5125:return Bm;case 36294:return Om;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function $m(s,t){s.uniform1fv(this.addr,t)}function Km(s,t){const e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function Zm(s,t){const e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function jm(s,t){const e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function Jm(s,t){const e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qm(s,t){const e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function tg(s,t){const e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function eg(s,t){s.uniform1iv(this.addr,t)}function ig(s,t){s.uniform2iv(this.addr,t)}function ng(s,t){s.uniform3iv(this.addr,t)}function sg(s,t){s.uniform4iv(this.addr,t)}function ag(s,t){s.uniform1uiv(this.addr,t)}function rg(s,t){s.uniform2uiv(this.addr,t)}function og(s,t){s.uniform3uiv(this.addr,t)}function lg(s,t){s.uniform4uiv(this.addr,t)}function cg(s,t,e){const i=this.cache,n=t.length,a=Ur(e,n);Qe(i,a)||(s.uniform1iv(this.addr,a),ti(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=kr(xd):r=vd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,a[o])}function hg(s,t,e){const i=this.cache,n=t.length,a=Ur(e,n);Qe(i,a)||(s.uniform1iv(this.addr,a),ti(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Md,a[r])}function dg(s,t,e){const i=this.cache,n=t.length,a=Ur(e,n);Qe(i,a)||(s.uniform1iv(this.addr,a),ti(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=kr(yd):r=bd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,a[o])}function ug(s,t,e){const i=this.cache,n=t.length,a=Ur(e,n);Qe(i,a)||(s.uniform1iv(this.addr,a),ti(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||_d,a[r])}function fg(s){switch(s){case 5126:return $m;case 35664:return Km;case 35665:return Zm;case 35666:return jm;case 35674:return Jm;case 35675:return Qm;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ig;case 35668:case 35672:return ng;case 35669:case 35673:return sg;case 5125:return ag;case 36294:return rg;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return ug}}class pg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}}class mg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fg(e.type)}}class gg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Mo=/(\w+)(\])?(\[|\.)?/g;function qc(s,t){s.seq.push(t),s.map[t.id]=t}function vg(s,t,e){const i=s.name,n=i.length;for(Mo.lastIndex=0;;){const a=Mo.exec(i),r=Mo.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===n){qc(e,l===void 0?new pg(o,s,t):new mg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new gg(o),qc(e,d)),e=d}}}class cr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);vg(o,c,this)}const n=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Yc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const xg=37297;let yg=0;function _g(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const $c=new te;function Mg(s){pe._getMatrix($c,pe.workingColorSpace,s);const t=`mat3( ${$c.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case xr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Kc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+_g(s.getShaderSource(t),o)}else return a}function bg(s,t){const e=Mg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Sg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function wg(s,t){const e=Sg[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new Y;function Tg(){pe.getLuminanceCoefficients(tr);const s=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Ag(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Rg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function aa(s){return s!==""}function Zc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(s){return s.replace(Cg,Pg)}function Pg(s,t){const e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wo(e)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jc(s){return s.replace(Lg,Dg)}function Dg(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Qc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Ig={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Fg(s){return Ig[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ng={302:"ENVMAP_MODE_REFRACTION"};function Ug(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ng[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kg={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function zg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kg[s.combine]||"ENVMAP_BLENDING_NONE"}function Bg(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Fg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ug(e),d=zg(e),u=Eg(e),f=Ag(a),p=n.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(aa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(aa).join(`
`),g.length>0&&(g+=`
`)):(v=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),g=[Qc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?ae.tonemapping_pars_fragment:"",e.toneMapping!==0?wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),r=Wo(r),r=Zc(r,e),r=jc(r,e),o=Wo(o),o=Zc(o,e),o=jc(o,e),r=Jc(r),o=Jc(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+v+r,_=m+g+o,b=Yc(n,n.VERTEX_SHADER,x),M=Yc(n,n.FRAGMENT_SHADER,_);n.attachShader(p,b),n.attachShader(p,M),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(E){if(s.debug.checkShaderErrors){const C=n.getProgramInfoLog(p)||"",D=n.getShaderInfoLog(b)||"",U=n.getShaderInfoLog(M)||"",R=C.trim(),I=D.trim(),B=U.trim();let z=!0,O=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,b,M);else{const G=Kc(n,b,"vertex"),k=Kc(n,M,"fragment");_e("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+G+`
`+k)}else R!==""?Wt("WebGLProgram: Program Info Log:",R):(I===""||B==="")&&(O=!1);O&&(E.diagnostics={runnable:z,programLog:R,vertexShader:{log:I,prefix:v},fragmentShader:{log:B,prefix:g}})}n.deleteShader(b),n.deleteShader(M),y=new cr(n,p),w=Rg(n,p)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,xg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=M,this}let Og=0;class Gg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Hg(t),e.set(t,i)),i}}class Hg{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}}function Vg(s){return s===1030||s===37490||s===36285}function Wg(s,t,e,i,n,a){const r=new ol,o=new Gg,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,w,L,E,C,D){const U=E.fog,R=C.geometry,I=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||I,B),O=u[y.type];let G=i.precision;y.precision!==null&&(G=i.getMaxPrecision(y.precision),G!==y.precision&&Wt("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));const k=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,q=k!==void 0?k.length:0;let tt=0;R.morphAttributes.position!==void 0&&(tt=1),R.morphAttributes.normal!==void 0&&(tt=2),R.morphAttributes.color!==void 0&&(tt=3);let at,X,nt,ut;if(O){const Et=en[O];at=Et.vertexShader,X=Et.fragmentShader}else{at=y.vertexShader,X=y.fragmentShader;const Et=o.getVertexShaderStage(y),we=o.getFragmentShaderStage(y);o.update(y,Et,we),nt=Et.id,ut=we.id}const lt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),dt=C.isInstancedMesh===!0,wt=C.isBatchedMesh===!0,ht=!!y.map,Rt=!!y.matcap,Dt=!!z,Pt=Dt&&z.isPMREMTexture===!0,zt=!!y.aoMap,qt=!!y.lightMap,Zt=!!y.bumpMap&&y.wireframe===!1,se=!!y.normalMap,Xt=!!y.displacementMap,ve=!!y.emissiveMap,ze=!!y.metalnessMap,Pe=!!y.roughnessMap,Be=y.anisotropy>0,W=y.clearcoat>0,Je=y.diffuseRoughness>0,Ae=y.dispersion>0,de=y.retroreflectivity>0,Mt=y.iridescence>0,qe=y.sheen>0,Ht=y.transmission>0,jt=Be&&!!y.anisotropyMap,N=W&&!!y.clearcoatMap,A=W&&!!y.clearcoatNormalMap,$=W&&!!y.clearcoatRoughnessMap,pt=Je&&!!y.diffuseRoughnessMap,ot=Mt&&!!y.iridescenceMap,xt=Mt&&!!y.iridescenceThicknessMap,_t=qe&&!!y.sheenColorMap,it=qe&&!!y.sheenRoughnessMap,st=!!y.specularMap,yt=!!y.specularColorMap,H=!!y.specularIntensityMap,Z=Ht&&!!y.transmissionMap,Q=Ht&&!!y.thicknessMap,ft=!!y.gradientMap,gt=!!y.alphaMap,vt=y.alphaTest>0,Nt=!!y.alphaHash,Yt=!!y.extensions;let mt=0;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(mt=s.toneMapping);const Bt=Pt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,re={shaderID:O,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:X,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:wt,batchingColor:wt&&C._colorsTexture!==null,instancing:dt,instancingColor:dt&&C.instanceColor!==null,instancingMorph:dt&&C.morphTexture!==null,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ht,matcap:Rt,envMap:Dt,envMapMode:Dt&&z.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Bt.length-1:null,envMapSize:Pt?Bt[0].width:null,aoMap:zt,lightMap:qt,bumpMap:Zt,normalMap:se,displacementMap:Xt,emissiveMap:ve,normalMapObjectSpace:se&&y.normalMapType===1,normalMapTangentSpace:se&&y.normalMapType===0,packedNormalMap:se&&y.normalMapType===0&&Vg(y.normalMap.format),metalnessMap:ze,roughnessMap:Pe,anisotropy:Be,anisotropyMap:jt,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:$,diffuseRoughness:Je,diffuseRoughnessMap:pt,dispersion:Ae,retroreflection:de,iridescence:Mt,iridescenceMap:ot,iridescenceThicknessMap:xt,sheen:qe,sheenColorMap:_t,sheenRoughnessMap:it,specularMap:st,specularColorMap:yt,specularIntensityMap:H,transmission:Ht,transmissionMap:Z,thicknessMap:Q,gradientMap:ft,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:gt,alphaTest:vt,alphaHash:Nt,combine:y.combine,mapUv:ht&&f(y.map.channel),aoMapUv:zt&&f(y.aoMap.channel),lightMapUv:qt&&f(y.lightMap.channel),bumpMapUv:Zt&&f(y.bumpMap.channel),normalMapUv:se&&f(y.normalMap.channel),displacementMapUv:Xt&&f(y.displacementMap.channel),emissiveMapUv:ve&&f(y.emissiveMap.channel),metalnessMapUv:ze&&f(y.metalnessMap.channel),roughnessMapUv:Pe&&f(y.roughnessMap.channel),anisotropyMapUv:jt&&f(y.anisotropyMap.channel),clearcoatMapUv:N&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(y.sheenRoughnessMap.channel),specularMapUv:st&&f(y.specularMap.channel),specularColorMapUv:yt&&f(y.specularColorMap.channel),specularIntensityMapUv:H&&f(y.specularIntensityMap.channel),transmissionMapUv:Z&&f(y.transmissionMap.channel),thicknessMapUv:Q&&f(y.thicknessMap.channel),alphaMapUv:gt&&f(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(se||Be),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!R.attributes.uv&&(ht||gt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:tt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(Et=>Et.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:ht&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===Te,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&pe.getTransfer(y.emissiveMap.colorSpace)===Te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Yt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&y.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function v(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)w.push(L),w.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(g(w,y),m(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function g(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function m(y,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),y.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),y.push(r.mask)}function x(y){const w=u[y.type];let L;if(w){const E=en[w];L=cd.clone(E.uniforms)}else L=y.uniforms;return L}function _(y,w){let L=h.get(w);return L!==void 0?++L.usedTimes:(L=new Bg(s,w,y,n),l.push(L),h.set(w,L)),L}function b(y){if(--y.usedTimes===0){const w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:b,releaseShaderCache:M,programs:l,dispose:T}}function Xg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function qg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function th(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function eh(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=r(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function c(u,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);const _=o(u,f,p,v,g,m);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function l(u,f,p,v,g,m){const x=o(u,f,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||qg),i.length>1&&i.sort(f||th),n.length>1&&n.sort(f||th)}function d(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:d,sort:h}}function Yg(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new eh,s.set(i,[r])):n>=a.length?(r=new eh,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function $g(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Kt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return s[t.id]=e,e}}}function Kg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Zg=0;function jg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Jg(s){const t=new $g,e=Kg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Y);const n=new Y,a=new kt,r=new kt;function o(l){let h=0,d=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,_=0,b=0,M=0,T=0,y=0,w=0,L=0,E=0;l.sort(jg);for(let D=0,U=l.length;D<U;D++){const R=l[D],I=R.color,B=R.intensity,z=R.distance;let O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===1030?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=I.r*B,d+=I.g*B,u+=I.b*B;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],B);E++}else if(R.isSunLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=O;const tt=k.getViewportCount();for(let at=0;at<tt;at++)i.sunShadowMatrix[v+at]=k.getMatrix(at),i.sunShadowCascade[v+at]=k._cascadeData[at];v+=tt,p++}i.sun[f]=G,f++}else if(R.isDirectionalLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=R.shadow.matrix,M++}i.directional[g]=G,g++}else if(R.isSpotLight){const G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(I).multiplyScalar(B),G.distance=z,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[x]=G;const k=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,k.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[x]=k.matrix,R.castShadow){const q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=O,y++}x++}else if(R.isRectAreaLight){const G=t.get(R);G.color.copy(I).multiplyScalar(B),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[_]=G,_++}else if(R.isPointLight){const G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const k=R.shadow,q=e.get(R);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=R.shadow.matrix,T++}i.point[m]=G,m++}else if(R.isHemisphereLight){const G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(B),G.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[b]=G,b++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==_||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==M||C.numPointShadows!==T||C.numSpotShadows!==y||C.numSpotMaps!==w||C.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=_,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+w-L,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=E,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=x,C.rectAreaLength=_,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=M,C.numPointShadows=T,C.numSpotShadows=y,C.numSpotMaps=w,C.numLightProbes=E,i.version=Zg++)}function c(l,h){let d=0,u=0,f=0,p=0,v=0,g=0;const m=h.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){const b=l[x];if(b.isSunLight){const M=i.sun[d];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),d++}else if(b.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),r.identity(),a.copy(b.matrixWorld),a.premultiply(m),r.extractRotation(a),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(b.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function ih(s){const t=new Jg(s),e=[],i=[],n=[];function a(d){h.camera=d,e.length=0,i.length=0,n.length=0}function r(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function Qg(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new ih(s),t.set(n,[o])):a>=r.length?(o=new ih(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const t1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e1=`uniform sampler2D shadow_pass;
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
}`,i1=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],n1=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],nh=new kt,Qs=new Y,bo=new Y;function s1(s,t,e){let i=new ma;const n=new ee,a=new ee,r=new Me,o=new hd,c=new pf,l={},h=e.maxTextureSize,d={0:1,1:0,2:2},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:t1,fragmentShader:e1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new ai;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ie(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(T,y,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const L=s.getRenderTarget(),E=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(0),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=m!==this.type;U&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(I=>I.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,I=T.length;R<I;R++){const B=T[R],z=B.shadow;if(z===void 0){Wt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);const O=z.getFrameExtents();n.multiply(O),a.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/O.x),n.x=a.x*O.x,z.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/O.y),n.y=a.y*O.y,z.mapSize.y=a.y));const G=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===3){if(B.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new wi(n.x,n.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new es(n.x,n.y,1015),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=1026,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=1003,z.map.depthTexture.magFilter=1003}else B.isPointLight?(z.map=new ml(n.x),z.map.depthTexture=new rd(n.x,1014)):(z.map=new wi(n.x,n.y),z.map.depthTexture=new es(n.x,n.y,1014)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=1026,this.type===1?(z.map.depthTexture.compareFunction=G?518:515,z.map.depthTexture.minFilter=1006,z.map.depthTexture.magFilter=1006):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=1003,z.map.depthTexture.magFilter=1003);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);const k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,w);const q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let tt=0;tt<k;tt++){const at=z.getCamera(tt);if(B.isPointLight){const X=z.camera,nt=z.matrix,ut=B.distance||X.far;ut!==X.far&&(X.far=ut,X.updateProjectionMatrix()),Qs.setFromMatrixPosition(B.matrixWorld),X.position.copy(Qs),bo.copy(X.position),bo.add(i1[tt]),X.up.copy(n1[tt]),X.lookAt(bo),X.updateMatrixWorld(),nt.makeTranslation(-Qs.x,-Qs.y,-Qs.z),nh.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nh,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,tt),s.clear();else{tt===0&&(s.setRenderTarget(z.map),s.clear());const X=z.getViewport(tt);r.set(a.x*X.x,a.y*X.y,a.x*X.z,a.y*X.w),D.viewport(r)}i=z.getFrustum(tt),b(y,w,at,B,q,this.type)}z.isPointLightShadow!==!0&&this.type===3&&x(z,w),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(L,E,C)};function x(T,y){const w=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new wi(n.x,n.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(y,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(y,null,w,f,v,null)}function _(T,y,w,L){let E=null;const C=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)E=C;else if(E=w.isPointLight===!0?c:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const D=E.uuid,U=y.uuid;let R=l[D];R===void 0&&(R={},l[D]=R);let I=R[U];I===void 0&&(I=E.clone(),R[U]=I,y.addEventListener("dispose",M)),E=I}if(E.visible=y.visible,E.wireframe=y.wireframe,L===3?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:d[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const D=s.properties.get(E);D.light=w}return E}function b(T,y,w,L,E,C){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===3)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const R=t.update(T),I=T.material;if(Array.isArray(I)){const B=R.groups;for(let z=0,O=B.length;z<O;z++){const G=B[z],k=I[G.materialIndex];if(k&&k.visible){const q=_(T,k,L,C);T.onBeforeShadow(s,T,y,w,R,q,G),s.renderBufferDirect(w,null,R,q,T,G),T.onAfterShadow(s,T,y,w,R,q,G)}}}else if(I.visible){const B=_(T,I,L,C);T.onBeforeShadow(s,T,y,w,R,B,null),s.renderBufferDirect(w,null,R,B,T,null),T.onAfterShadow(s,T,y,w,R,B,null)}}const U=T.children;for(let R=0,I=U.length;R<I;R++)b(U[R],y,w,L,E,C)}function M(T){T.target.removeEventListener("dispose",M);for(const w in l){const L=l[w],E=T.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function a1(s,t){function e(){let H=!1;const Z=new Me;let Q=null;const ft=new Me(0,0,0,0);return{setMask:function(gt){Q!==gt&&!H&&(s.colorMask(gt,gt,gt,gt),Q=gt)},setLocked:function(gt){H=gt},setClear:function(gt,vt,Nt,Yt,mt){mt===!0&&(gt*=Yt,vt*=Yt,Nt*=Yt),Z.set(gt,vt,Nt,Yt),ft.equals(Z)===!1&&(s.clearColor(gt,vt,Nt,Yt),ft.copy(Z))},reset:function(){H=!1,Q=null,ft.set(-1,0,0,0)}}}function i(){let H=!1,Z=!1,Q=null,ft=null,gt=null;return{setReversed:function(vt){if(Z!==vt){const Nt=t.get("EXT_clip_control");vt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Z=vt;const Yt=gt;gt=null,this.setClear(Yt)}},getReversed:function(){return Z},setTest:function(vt){vt?ct(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(vt){Q!==vt&&!H&&(s.depthMask(vt),Q=vt)},setFunc:function(vt){if(Z&&(vt=Ru[vt]),ft!==vt){switch(vt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=vt}},setLocked:function(vt){H=vt},setClear:function(vt){gt!==vt&&(gt=vt,Z&&(vt=1-vt),s.clearDepth(vt))},reset:function(){H=!1,Q=null,ft=null,gt=null,Z=!1}}}function n(){let H=!1,Z=null,Q=null,ft=null,gt=null,vt=null,Nt=null,Yt=null,mt=null;return{setTest:function(Bt){H||(Bt?ct(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Bt){Z!==Bt&&!H&&(s.stencilMask(Bt),Z=Bt)},setFunc:function(Bt,re,Et){(Q!==Bt||ft!==re||gt!==Et)&&(s.stencilFunc(Bt,re,Et),Q=Bt,ft=re,gt=Et)},setOp:function(Bt,re,Et){(vt!==Bt||Nt!==re||Yt!==Et)&&(s.stencilOp(Bt,re,Et),vt=Bt,Nt=re,Yt=Et)},setLocked:function(Bt){H=Bt},setClear:function(Bt){mt!==Bt&&(s.clearStencil(Bt),mt=Bt)},reset:function(){H=!1,Z=null,Q=null,ft=null,gt=null,vt=null,Nt=null,Yt=null,mt=null}}}const a=new e,r=new i,o=new n;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,b=null,M=null,T=null,y=null,w=new Kt(0,0,0),L=0,E=!1,C=null,D=null,U=null,R=null,I=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,O=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=O>=2);let k=null,q={};const tt=s.getParameter(s.SCISSOR_BOX),at=s.getParameter(s.VIEWPORT),X=new Me().fromArray(tt),nt=new Me().fromArray(at);function ut(H,Z,Q,ft){const gt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(H,vt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<Q;Nt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(Z+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return vt}const lt={};lt[s.TEXTURE_2D]=ut(s.TEXTURE_2D,s.TEXTURE_2D,1),lt[s.TEXTURE_CUBE_MAP]=ut(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[s.TEXTURE_2D_ARRAY]=ut(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),lt[s.TEXTURE_3D]=ut(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),r.setFunc(3),Zt(!1),se(1),ct(s.CULL_FACE),zt(0);function ct(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function dt(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function wt(H,Z){return u[H]!==Z?(s.bindFramebuffer(H,Z),u[H]=Z,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Z),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function ht(H,Z){let Q=p,ft=!1;if(H){Q=f.get(Z),Q===void 0&&(Q=[],f.set(Z,Q));const gt=H.textures;if(Q.length!==gt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Nt=gt.length;vt<Nt;vt++)Q[vt]=s.COLOR_ATTACHMENT0+vt;Q.length=gt.length,ft=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,ft=!0);ft&&s.drawBuffers(Q)}function Rt(H){return v!==H?(s.useProgram(H),v=H,!0):!1}const Dt={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};Dt[103]=s.MIN,Dt[104]=s.MAX;const Pt={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function zt(H,Z,Q,ft,gt,vt,Nt,Yt,mt,Bt){if(H===0){g===!0&&(dt(s.BLEND),g=!1);return}if(g===!1&&(ct(s.BLEND),g=!0),H!==5){if(H!==m||Bt!==E){if((x!==100||M!==100)&&(s.blendEquation(s.FUNC_ADD),x=100,M=100),Bt)switch(H){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:_e("WebGLState: Invalid blending: ",H);break}else switch(H){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case 3:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",H);break}_=null,b=null,T=null,y=null,w.set(0,0,0),L=0,m=H,E=Bt}return}gt=gt||Z,vt=vt||Q,Nt=Nt||ft,(Z!==x||gt!==M)&&(s.blendEquationSeparate(Dt[Z],Dt[gt]),x=Z,M=gt),(Q!==_||ft!==b||vt!==T||Nt!==y)&&(s.blendFuncSeparate(Pt[Q],Pt[ft],Pt[vt],Pt[Nt]),_=Q,b=ft,T=vt,y=Nt),(Yt.equals(w)===!1||mt!==L)&&(s.blendColor(Yt.r,Yt.g,Yt.b,mt),w.copy(Yt),L=mt),m=H,E=!1}function qt(H,Z){H.side===2?dt(s.CULL_FACE):ct(s.CULL_FACE);let Q=H.side===1;Z&&(Q=!Q),Zt(Q),H.blending===1&&H.transparent===!1?zt(0):zt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),a.setMask(H.colorWrite);const ft=H.stencilWrite;o.setTest(ft),ft&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(H){C!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),C=H)}function se(H){H!==0?(ct(s.CULL_FACE),H!==D&&(H===1?s.cullFace(s.BACK):H===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),D=H}function Xt(H){H!==U&&(z&&s.lineWidth(H),U=H)}function ve(H,Z,Q){H?(ct(s.POLYGON_OFFSET_FILL),(R!==Z||I!==Q)&&(R=Z,I=Q,r.getReversed()&&(Z=-Z,Q=-Q),s.polygonOffset(Z,Q))):dt(s.POLYGON_OFFSET_FILL)}function ze(H){H?ct(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function Pe(H){H===void 0&&(H=s.TEXTURE0+B-1),k!==H&&(s.activeTexture(H),k=H)}function Be(H,Z,Q){Q===void 0&&(k===null?Q=s.TEXTURE0+B-1:Q=k);let ft=q[Q];ft===void 0&&(ft={type:void 0,texture:void 0},q[Q]=ft),(ft.type!==H||ft.texture!==Z)&&(k!==Q&&(s.activeTexture(Q),k=Q),s.bindTexture(H,Z||lt[H]),ft.type=H,ft.texture=Z)}function W(){const H=q[k];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Je(){try{s.compressedTexImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function Ae(){try{s.compressedTexImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function de(){try{s.texSubImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function Mt(){try{s.texSubImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function qe(){try{s.compressedTexSubImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function jt(){try{s.texStorage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function N(){try{s.texStorage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function A(){try{s.texImage2D(...arguments)}catch(H){_e("WebGLState:",H)}}function $(){try{s.texImage3D(...arguments)}catch(H){_e("WebGLState:",H)}}function pt(H){return d[H]!==void 0?d[H]:s.getParameter(H)}function ot(H,Z){d[H]!==Z&&(s.pixelStorei(H,Z),d[H]=Z)}function xt(H){X.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function _t(H){nt.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),nt.copy(H))}function it(H,Z){let Q=l.get(Z);Q===void 0&&(Q=new WeakMap,l.set(Z,Q));let ft=Q.get(H);ft===void 0&&(ft=s.getUniformBlockIndex(Z,H.name),s.uniformBlockBinding(Z,ft,ft),Q.set(H,ft))}function st(H,Z,Q){const gt=l.get(Z).get(H);c[gt]!==Q&&(s.bindBufferBase(s.UNIFORM_BUFFER,gt,Q),c[gt]=Q)}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,q={},u={},c={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,b=null,M=null,T=null,y=null,w=new Kt(0,0,0),L=0,E=!1,C=null,D=null,U=null,R=null,I=null,X.set(0,0,s.canvas.width,s.canvas.height),nt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:dt,bindFramebuffer:wt,drawBuffers:ht,useProgram:Rt,setBlending:zt,setMaterial:qt,setFlipSided:Zt,setCullFace:se,setLineWidth:Xt,setPolygonOffset:ve,setScissorTest:ze,activeTexture:Pe,bindTexture:Be,unbindTexture:W,compressedTexImage2D:Je,compressedTexImage3D:Ae,texImage2D:A,texImage3D:$,pixelStorei:ot,getParameter:pt,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:jt,texStorage3D:N,texSubImage2D:de,texSubImage3D:Mt,compressedTexSubImage2D:qe,compressedTexSubImage3D:Ht,scissor:xt,viewport:_t,reset:yt}}function r1(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(N=>p.delete(N));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,A){return g?new OffscreenCanvas(N,A):pa("canvas")}function x(N,A,$){let pt=1;const ot=jt(N);if((ot.width>$||ot.height>$)&&(pt=$/Math.max(ot.width,ot.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const xt=Math.floor(pt*ot.width),_t=Math.floor(pt*ot.height);u===void 0&&(u=m(xt,_t));const it=A?m(xt,_t):u;return it.width=xt,it.height=_t,it.getContext("2d").drawImage(N,0,0,xt,_t),Wt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+xt+"x"+_t+")."),it}else return"data"in N&&Wt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function _(N){return N.generateMipmaps}function b(N){s.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,A,$,pt,ot,xt=!1){if(N!==null){if(s[N]!==void 0)return s[N];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t;pt&&(_t=t.get("EXT_texture_norm16"),_t||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=A;if(A===s.RED&&($===s.FLOAT&&(it=s.R32F),$===s.HALF_FLOAT&&(it=s.R16F),$===s.UNSIGNED_BYTE&&(it=s.R8),$===s.UNSIGNED_SHORT&&_t&&(it=_t.R16_EXT),$===s.SHORT&&_t&&(it=_t.R16_SNORM_EXT)),A===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.R8UI),$===s.UNSIGNED_SHORT&&(it=s.R16UI),$===s.UNSIGNED_INT&&(it=s.R32UI),$===s.BYTE&&(it=s.R8I),$===s.SHORT&&(it=s.R16I),$===s.INT&&(it=s.R32I)),A===s.RG&&($===s.FLOAT&&(it=s.RG32F),$===s.HALF_FLOAT&&(it=s.RG16F),$===s.UNSIGNED_BYTE&&(it=s.RG8),$===s.UNSIGNED_SHORT&&_t&&(it=_t.RG16_EXT),$===s.SHORT&&_t&&(it=_t.RG16_SNORM_EXT)),A===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RG8UI),$===s.UNSIGNED_SHORT&&(it=s.RG16UI),$===s.UNSIGNED_INT&&(it=s.RG32UI),$===s.BYTE&&(it=s.RG8I),$===s.SHORT&&(it=s.RG16I),$===s.INT&&(it=s.RG32I)),A===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RGB8UI),$===s.UNSIGNED_SHORT&&(it=s.RGB16UI),$===s.UNSIGNED_INT&&(it=s.RGB32UI),$===s.BYTE&&(it=s.RGB8I),$===s.SHORT&&(it=s.RGB16I),$===s.INT&&(it=s.RGB32I)),A===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),$===s.UNSIGNED_INT&&(it=s.RGBA32UI),$===s.BYTE&&(it=s.RGBA8I),$===s.SHORT&&(it=s.RGBA16I),$===s.INT&&(it=s.RGBA32I)),A===s.RGB&&($===s.UNSIGNED_SHORT&&_t&&(it=_t.RGB16_EXT),$===s.SHORT&&_t&&(it=_t.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),A===s.RGBA){const st=xt?xr:pe.getTransfer(ot);$===s.FLOAT&&(it=s.RGBA32F),$===s.HALF_FLOAT&&(it=s.RGBA16F),$===s.UNSIGNED_BYTE&&(it=st===Te?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&_t&&(it=_t.RGBA16_EXT),$===s.SHORT&&_t&&(it=_t.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(N,A){let $;return N?A===null||A===1014||A===1020?$=s.DEPTH24_STENCIL8:A===1015?$=s.DEPTH32F_STENCIL8:A===1012&&($=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===1014||A===1020?$=s.DEPTH_COMPONENT24:A===1015?$=s.DEPTH_COMPONENT32F:A===1012&&($=s.DEPTH_COMPONENT16),$}function w(N,A){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==1003&&N.minFilter!==1006?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function L(N){const A=new WeakRef(N);i.get(N).__ref=A,p.add(A),v.register(N,A,A)}function E(N){const A=i.get(N).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function C(N){U(N.target)}function D(N){R(N.target)}function U(N){N.removeEventListener("dispose",C),E(N),B(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function R(N){N.removeEventListener("dispose",D),E(N),O(N)}function I(){for(const N of p){const A=N.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):U(A))}p.clear(),d.clear()}function B(N){const A=i.get(N);if(A.__webglInit===void 0)return;const $=N.source,pt=f.get($);if(pt){const ot=pt[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&z(N),Object.keys(pt).length===0&&f.delete($)}i.remove(N)}function z(N){const A=i.get(N);s.deleteTexture(A.__webglTexture);const $=N.source,pt=f.get($);delete pt[A.__cacheKey],r.memory.textures--}function O(N){const A=i.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();const $=N.depthTexture;if($&&$.renderTarget===N&&U($),N.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(A.__webglFramebuffer[ot]))for(let xt=0;xt<A.__webglFramebuffer[ot].length;xt++)s.deleteFramebuffer(A.__webglFramebuffer[ot][xt]);else s.deleteFramebuffer(A.__webglFramebuffer[ot]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ot])}else{if(Array.isArray(A.__webglFramebuffer))for(let ot=0;ot<A.__webglFramebuffer.length;ot++)s.deleteFramebuffer(A.__webglFramebuffer[ot]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ot=0;ot<A.__webglColorRenderbuffer.length;ot++)A.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ot]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const pt=N.textures;for(let ot=0,xt=pt.length;ot<xt;ot++){const _t=i.get(pt[ot]);_t.__webglTexture&&(s.deleteTexture(_t.__webglTexture),r.memory.textures--),i.remove(pt[ot])}i.remove(N)}let G=0;function k(){G=0}function q(){return G}function tt(N){G=N}function at(){const N=G;return N>=n.maxTextures&&Wt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,N}function X(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function nt(N,A){const $=i.get(N);if(N.isVideoTexture&&qe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){const pt=N.image;if(pt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{qt($,N,A);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+A)}function ut(N,A){const $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){qt($,N,A);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+A)}function lt(N,A){const $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){qt($,N,A);return}e.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+A)}function ct(N,A){const $=i.get(N);if(N.version>0&&$.__version!==N.version){Zt($,N,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+A)}const dt={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},wt={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},ht={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Rt(N,A){if(A.type===1015&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===1006||A.magFilter===1007||A.magFilter===1005||A.magFilter===1008||A.minFilter===1006||A.minFilter===1007||A.minFilter===1005||A.minFilter===1008)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,dt[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,dt[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,dt[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,wt[A.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,wt[A.minFilter]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===1003||A.minFilter!==1005&&A.minFilter!==1008||A.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Dt(N,A){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",C),L(A));const pt=A.source;let ot=f.get(pt);ot===void 0&&(ot={},f.set(pt,ot));const xt=X(A);if(xt!==N.__cacheKey){ot[xt]===void 0&&(ot[xt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,$=!0),ot[xt].usedTimes++;const _t=ot[N.__cacheKey];_t!==void 0&&(ot[N.__cacheKey].usedTimes--,_t.usedTimes===0&&z(A)),N.__cacheKey=xt,N.__webglTexture=ot[xt].texture}return $}function Pt(N,A,$){return Math.floor(Math.floor(N/$)/A)}function zt(N,A,$,pt){const xt=N.updateRanges;if(xt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,$,pt,A.data);else{xt.sort((H,Z)=>H.start-Z.start);let _t=0;for(let H=1;H<xt.length;H++){const Z=xt[_t],Q=xt[H],ft=Z.start+Z.count,gt=Pt(Q.start,A.width,4),vt=Pt(Z.start,A.width,4);Q.start<=ft+1&&gt===vt&&Pt(Q.start+Q.count-1,A.width,4)===gt?Z.count=Math.max(Z.count,Q.start+Q.count-Z.start):(++_t,xt[_t]=Q)}xt.length=_t+1;const it=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let H=0,Z=xt.length;H<Z;H++){const Q=xt[H],ft=Math.floor(Q.start/4),gt=Math.ceil(Q.count/4),vt=ft%A.width,Nt=Math.floor(ft/A.width),Yt=gt,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,vt,Nt,Yt,mt,$,pt,A.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function qt(N,A,$){let pt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pt=s.TEXTURE_3D);const ot=Dt(N,A),xt=A.source;e.bindTexture(pt,N.__webglTexture,s.TEXTURE0+$);const _t=i.get(xt);if(xt.version!==_t.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const mt=pe.getPrimaries(pe.workingColorSpace),Bt=A.colorSpace===""?null:pe.getPrimaries(A.colorSpace),re=A.colorSpace===""||mt===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let st=x(A.image,!1,n.maxTextureSize);st=Ht(A,st);const yt=a.convert(A.format,A.colorSpace),H=a.convert(A.type);let Z=T(A.internalFormat,yt,H,A.normalized,A.colorSpace,A.isVideoTexture);Rt(pt,A);let Q;const ft=A.mipmaps,gt=A.isVideoTexture!==!0,vt=_t.__version===void 0||ot===!0,Nt=xt.dataReady,Yt=w(A,st);if(A.isDepthTexture)Z=y(A.format===1027,A.type),vt&&(gt?e.texStorage2D(s.TEXTURE_2D,1,Z,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Z,st.width,st.height,0,yt,H,null));else if(A.isDataTexture)if(ft.length>0){gt&&vt&&e.texStorage2D(s.TEXTURE_2D,Yt,Z,ft[0].width,ft[0].height);for(let mt=0,Bt=ft.length;mt<Bt;mt++)Q=ft[mt],gt?Nt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,Q.width,Q.height,yt,H,Q.data):e.texImage2D(s.TEXTURE_2D,mt,Z,Q.width,Q.height,0,yt,H,Q.data);A.generateMipmaps=!1}else gt?(vt&&e.texStorage2D(s.TEXTURE_2D,Yt,Z,st.width,st.height),Nt&&zt(A,st,yt,H)):e.texImage2D(s.TEXTURE_2D,0,Z,st.width,st.height,0,yt,H,st.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){gt&&vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,Z,ft[0].width,ft[0].height,st.depth);for(let mt=0,Bt=ft.length;mt<Bt;mt++)if(Q=ft[mt],A.format!==1023)if(yt!==null)if(gt){if(Nt)if(A.layerUpdates.size>0){const re=Uc(Q.width,Q.height,A.format,A.type);for(const Et of A.layerUpdates){const we=Q.data.subarray(Et*re/Q.data.BYTES_PER_ELEMENT,(Et+1)*re/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,Et,Q.width,Q.height,1,yt,we)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,Q.width,Q.height,st.depth,yt,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,Z,Q.width,Q.height,st.depth,0,Q.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,Q.width,Q.height,st.depth,yt,H,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,Z,Q.width,Q.height,st.depth,0,yt,H,Q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{gt&&vt&&e.texStorage2D(s.TEXTURE_2D,Yt,Z,ft[0].width,ft[0].height);for(let mt=0,Bt=ft.length;mt<Bt;mt++)Q=ft[mt],A.format!==1023?yt!==null?gt?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,Q.width,Q.height,yt,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,Z,Q.width,Q.height,0,Q.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Nt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,Q.width,Q.height,yt,H,Q.data):e.texImage2D(s.TEXTURE_2D,mt,Z,Q.width,Q.height,0,yt,H,Q.data)}else if(A.isDataArrayTexture)if(gt){if(vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Yt,Z,st.width,st.height,st.depth),Nt)if(A.layerUpdates.size>0){const mt=Uc(st.width,st.height,A.format,A.type);for(const Bt of A.layerUpdates){const re=st.data.subarray(Bt*mt/st.data.BYTES_PER_ELEMENT,(Bt+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,st.width,st.height,1,yt,H,re)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,H,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,st.width,st.height,st.depth,0,yt,H,st.data);else if(A.isData3DTexture)gt?(vt&&e.texStorage3D(s.TEXTURE_3D,Yt,Z,st.width,st.height,st.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,H,st.data)):e.texImage3D(s.TEXTURE_3D,0,Z,st.width,st.height,st.depth,0,yt,H,st.data);else if(A.isFramebufferTexture){if(vt)if(gt)e.texStorage2D(s.TEXTURE_2D,Yt,Z,st.width,st.height);else{let mt=st.width,Bt=st.height;for(let re=0;re<Yt;re++)e.texImage2D(s.TEXTURE_2D,re,Z,mt,Bt,0,yt,H,null),mt>>=1,Bt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in s){const mt=s.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),st.parentNode!==mt){mt.appendChild(st),d.add(A),mt.onpaint=Bt=>{const re=Bt.changedElements;for(const Et of d)re.includes(Et.image)&&(Et.needsUpdate=!0)},mt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,st);else{const re=s.RGBA,Et=s.RGBA,we=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,re,Et,we,st)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(gt&&vt){const mt=jt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Yt,Z,mt.width,mt.height)}for(let mt=0,Bt=ft.length;mt<Bt;mt++)Q=ft[mt],gt?Nt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,yt,H,Q):e.texImage2D(s.TEXTURE_2D,mt,Z,yt,H,Q);A.generateMipmaps=!1}else if(gt){if(vt){const mt=jt(st);e.texStorage2D(s.TEXTURE_2D,Yt,Z,mt.width,mt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,H,st)}else e.texImage2D(s.TEXTURE_2D,0,Z,yt,H,st);_(A)&&A.mipmapsAutoUpdate===!0&&b(pt),_t.__version=xt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Zt(N,A,$){if(A.image.length!==6)return;const pt=Dt(N,A),ot=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+$);const xt=i.get(ot);if(ot.version!==xt.__version||pt===!0){e.activeTexture(s.TEXTURE0+$);const _t=pe.getPrimaries(pe.workingColorSpace),it=A.colorSpace===""?null:pe.getPrimaries(A.colorSpace),st=A.colorSpace===""||_t===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const yt=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,Z=[];for(let Et=0;Et<6;Et++)!yt&&!H?Z[Et]=x(A.image[Et],!0,n.maxCubemapSize):Z[Et]=H?A.image[Et].image:A.image[Et],Z[Et]=Ht(A,Z[Et]);const Q=Z[0],ft=a.convert(A.format,A.colorSpace),gt=a.convert(A.type);let vt=T(A.internalFormat,ft,gt,A.normalized,A.colorSpace);const Nt=A.isVideoTexture!==!0,Yt=xt.__version===void 0||pt===!0,mt=ot.dataReady;let Bt=w(A,Q);Rt(s.TEXTURE_CUBE_MAP,A);let re;if(A.isDepthTexture){if(vt=y(A.format===1027,A.type),Yt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,vt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,vt,Q.width,Q.height,0,ft,gt,null)}else if(yt){Nt&&Yt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,vt,Q.width,Q.height);for(let Et=0;Et<6;Et++){re=Z[Et].mipmaps;for(let we=0;we<re.length;we++){const ei=re[we];A.format!==1023?ft!==null?Nt?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,ei.width,ei.height,ft,ei.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,vt,ei.width,ei.height,0,ei.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,0,0,ei.width,ei.height,ft,gt,ei.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we,vt,ei.width,ei.height,0,ft,gt,ei.data)}}}else{if(re=A.mipmaps,Nt&&Yt){re.length>0&&Bt++;const Et=jt(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,vt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(H){Nt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Z[Et].width,Z[Et].height,ft,gt,Z[Et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,vt,Z[Et].width,Z[Et].height,0,ft,gt,Z[Et].data);for(let we=0;we<re.length;we++){const _n=re[we].image[Et].image;Nt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,_n.width,_n.height,ft,gt,_n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,vt,_n.width,_n.height,0,ft,gt,_n.data)}}else{Nt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ft,gt,Z[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,vt,ft,gt,Z[Et]);for(let we=0;we<re.length;we++){const ei=re[we];Nt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,0,0,ft,gt,ei.image[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,we+1,vt,ft,gt,ei.image[Et])}}}_(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),xt.__version=ot.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function se(N,A,$,pt,ot,xt){const _t=a.convert($.format,$.colorSpace),it=a.convert($.type),st=T($.internalFormat,_t,it,$.normalized,$.colorSpace),yt=i.get(A),H=i.get($);if(H.__renderTarget=A,!yt.__hasExternalTextures){const Z=Math.max(1,A.width>>xt),Q=Math.max(1,A.height>>xt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,xt,st,Z,Q,A.depth,0,_t,it,null):e.texImage2D(ot,xt,st,Z,Q,0,_t,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),Mt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ot,H.__webglTexture,0,de(A)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ot,H.__webglTexture,xt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(N,A,$){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const pt=A.depthTexture,ot=pt&&pt.isDepthTexture?pt.type:null,xt=y(A.stencilBuffer,ot),_t=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Mt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(A),xt,A.width,A.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(A),xt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,xt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,N)}else{const pt=A.textures;for(let ot=0;ot<pt.length;ot++){const xt=pt[ot],_t=a.convert(xt.format,xt.colorSpace),it=a.convert(xt.type),st=T(xt.internalFormat,_t,it,xt.normalized,xt.colorSpace);Mt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(A),st,A.width,A.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(A),st,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,st,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(N,A,$){const pt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ot=i.get(A.depthTexture);ot.__renderTarget=A;const xt=pt?A.depthTexture.image[0]:A.depthTexture.image;(!ot.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),pt?ct(A.depthTexture,0):nt(A.depthTexture,0);const _t=ot.__webglTexture,it=de(A),st=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,yt=A.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===1026)Mt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,st,_t,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,yt,st,_t,0);else if(A.depthTexture.format===1027)Mt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,st,_t,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,yt,st,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(N){const A=i.get(N),$=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const pt=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pt){const ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pt.removeEventListener("dispose",ot)};pt.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=pt}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if($)for(let pt=0;pt<6;pt++)ve(A.__webglFramebuffer[pt],N,pt);else N.texture.mipmaps.length>0?ve(A.__webglFramebuffer[0],N,0):ve(A.__webglFramebuffer,N,0);else if($){A.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[pt]),A.__webglDepthbuffer[pt]===void 0)A.__webglDepthbuffer[pt]=s.createRenderbuffer(),Xt(A.__webglDepthbuffer[pt],N,!1);else{const ot=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,xt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Xt(A.__webglDepthbuffer,N,!1);else{const ot=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,xt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(N,A,$){const pt=i.get(N);A!==void 0&&se(pt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&ze(N)}function Be(N){const A=N.texture,$=i.get(N),pt=i.get(A);N.addEventListener("dispose",D),L(N);const ot=N.textures,xt=N.isWebGLCubeRenderTarget===!0,_t=ot.length>1;if(_t||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=A.version,r.memory.textures++),xt){$.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps.length>0){$.__webglFramebuffer[it]=[];for(let st=0;st<A.mipmaps.length;st++)$.__webglFramebuffer[it][st]=s.createFramebuffer()}else $.__webglFramebuffer[it]=s.createFramebuffer()}else{if(A.mipmaps.length>0){$.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)$.__webglFramebuffer[it]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(_t)for(let it=0,st=ot.length;it<st;it++){const yt=i.get(ot[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),r.memory.textures++)}if(N.samples>0&&Mt(N)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){const st=ot[it];$.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[it]);const yt=a.convert(st.format,st.colorSpace),H=a.convert(st.type),Z=T(st.internalFormat,yt,H,st.normalized,st.colorSpace,N.isXRRenderTarget===!0),Q=de(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,Z,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,$.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(xt){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)se($.__webglFramebuffer[it][st],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else se($.__webglFramebuffer[it],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);_(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let it=0,st=ot.length;it<st;it++){const yt=ot[it],H=i.get(yt);let Z=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Z=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,H.__webglTexture),Rt(Z,yt),se($.__webglFramebuffer,N,yt,s.COLOR_ATTACHMENT0+it,Z,0),_(yt)&&b(Z)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,pt.__webglTexture),Rt(it,A),A.mipmaps.length>0)for(let st=0;st<A.mipmaps.length;st++)se($.__webglFramebuffer[st],N,A,s.COLOR_ATTACHMENT0,it,st);else se($.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,it,0);_(A)?b(it):A.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&ze(N)}function W(N){const A=N.textures;for(let $=0,pt=A.length;$<pt;$++){const ot=A[$];if(_(ot)&&ot.mipmapsAutoUpdate===!0){const xt=M(N),_t=i.get(ot).__webglTexture;e.bindTexture(xt,_t),b(xt),e.unbindTexture()}}}const Je=[];function Ae(N){if(N.samples>0){if(Mt(N)===!1){const A=N.textures,$=N.width,pt=N.height;let ot=s.COLOR_BUFFER_BIT;const xt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=i.get(N),it=A.length>1;if(it)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);const H=i.get(A[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,$,pt,0,0,$,pt,ot,s.NEAREST),c===!0&&(Je.length=0,Je.push(s.COLOR_ATTACHMENT0+yt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Je.push(xt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Je))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);const H=i.get(A[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,H,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function de(N){return Math.min(n.maxSamples,N.samples)}function Mt(N){const A=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(N){const A=r.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function Ht(N,A){const $=N.colorSpace,pt=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==vr&&$!==""&&(pe.getTransfer($)===Te?(pt!==1023||ot!==1009)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",$)),A}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=tt,this.setTexture2D=nt,this.setTexture2DArray=ut,this.setTexture3D=lt,this.setTextureCube=ct,this.rebindTextures=Pe,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Mt,this.dispose=I}function o1(s,t){function e(i,n=""){let a;const r=pe.getTransfer(n);if(i===1009)return s.UNSIGNED_BYTE;if(i===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===1012)return s.UNSIGNED_SHORT;if(i===1013)return s.INT;if(i===1014)return s.UNSIGNED_INT;if(i===1015)return s.FLOAT;if(i===1016)return s.HALF_FLOAT;if(i===1021)return s.ALPHA;if(i===1022)return s.RGB;if(i===1023)return s.RGBA;if(i===1026)return s.DEPTH_COMPONENT;if(i===1027)return s.DEPTH_STENCIL;if(i===1028)return s.RED;if(i===1029)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===1031)return s.RG_INTEGER;if(i===1033)return s.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(r===Te)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===36196||i===37492)return r===Te?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===37808)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return r===Te?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===36492)return r===Te?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`;class h1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new od(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ci({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d1 extends rs{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new h1,m={},x=e.getContextAttributes();let _=null,b=null;const M=[],T=[],y=new ee;let w=null,L=null;const E=new Ui;E.viewport=new Me;const C=new Ui;C.viewport=new Me;const D=[E,C],U=new bf;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let nt=M[X];return nt===void 0&&(nt=new to,M[X]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(X){let nt=M[X];return nt===void 0&&(nt=new to,M[X]=nt),nt.getGripSpace()},this.getHand=function(X){let nt=M[X];return nt===void 0&&(nt=new to,M[X]=nt),nt.getHandSpace()};function B(X){const nt=T.indexOf(X.inputSource);if(nt===-1)return;const ut=M[nt];ut!==void 0&&(ut.update(X.inputSource,X.frame,l||r),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",O);for(let X=0;X<M.length;X++){const nt=T[X];nt!==null&&(T[X]=null,M[X].disconnect(nt))}R=null,I=null,g.reset();for(const X in m)delete m[X];if(t.setRenderTarget(_),f=null,u=null,d=null,n=null,b=null,at.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),L!==null){const X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,i.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",z),n.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,lt=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=x.stencil?1027:1026,lt=x.stencil?1020:1014);const dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new wi(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new es(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ut={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,ut),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new wi(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await n.requestReferenceSpace(o),at.setContext(n),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(X){for(let nt=0;nt<X.removed.length;nt++){const ut=X.removed[nt],lt=T.indexOf(ut);lt>=0&&(T[lt]=null,M[lt].disconnect(ut))}for(let nt=0;nt<X.added.length;nt++){const ut=X.added[nt];let lt=T.indexOf(ut);if(lt===-1){for(let dt=0;dt<M.length;dt++)if(dt>=T.length){T.push(ut),lt=dt;break}else if(T[dt]===null){T[dt]=ut,lt=dt;break}if(lt===-1)break}const ct=M[lt];ct&&ct.connect(ut)}}function G(X,nt){nt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(nt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let nt=X.near,ut=X.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),U.near=C.near=E.near=nt,U.far=C.far=E.far=ut,(R!==U.near||I!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,I=U.far),U.layers.mask=X.layers.mask|6,E.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;const lt=X.parent,ct=U.cameras;G(U,lt);for(let dt=0;dt<ct.length;dt++)G(ct[dt],lt);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),k(X,U,lt)};function k(X,nt,ut){ut===null?X.matrix.copy(nt.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(nt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(nt.projectionMatrix),X.projectionMatrixInverse.copy(nt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Oo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(X){return m[X]};let q=null;function tt(X,nt){if(h=nt.getViewerPose(l||r),p=nt,h!==null){const ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let lt=!1;ut.length!==U.cameras.length&&(U.cameras.length=0,lt=!0);for(let ht=0;ht<ut.length;ht++){const Rt=ut[ht];let Dt=null;if(f!==null)Dt=f.getViewport(Rt);else{const zt=d.getViewSubImage(u,Rt);Dt=zt.viewport,ht===0&&(t.setRenderTargetTextures(b,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(b))}let Pt=D[ht];Pt===void 0&&(Pt=new Ui,Pt.layers.enable(ht),Pt.viewport=new Me,D[ht]=Pt),Pt.matrix.fromArray(Rt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Rt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ht===0&&(U.matrix.copy(Pt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),lt===!0&&U.cameras.push(Pt)}const ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const ht=d.getDepthInformation(ut[0]);ht&&ht.isValid&&ht.texture&&g.init(ht,n.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let ht=0;ht<ut.length;ht++){const Rt=ut[ht].camera;if(Rt){let Dt=m[Rt];Dt||(Dt=new od,m[Rt]=Dt);const Pt=d.getCameraImage(Rt);Dt.sourceTexture=Pt}}}}for(let ut=0;ut<M.length;ut++){const lt=T[ut],ct=M[ut];lt!==null&&ct!==void 0&&ct.update(lt,nt,l||r)}q&&q(X,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}const at=new fd;at.setAnimationLoop(tt),this.setAnimationLoop=function(X){q=X},this.dispose=function(){}}}const u1=new kt,Sd=new te;Sd.set(-1,0,0,0,1,0,0,0,1);function f1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ld(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,_,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),d(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),_=x.envMap,b=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function p1(s,t,e,i){let n={},a={};function r(x,_){const b=_.program;i.uniformBlockBinding(x,b,n[x.id])}function o(x,_){let b=n[x.id];b===void 0&&(p(x),b=c(x),n[x.id]=b,x.addEventListener("dispose",g));const M=_.program;i.updateUBOMapping(x,M);const T=t.render.frame;a[x.id]!==T&&(l(x),a[x.id]=T)}function c(x){const _=s.createBuffer(),b=x.__size,M=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,M),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(x){const _=n[x.id],b=x.uniforms,M=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,y=b.length;T<y;T++){const w=b[T];if(Array.isArray(w))for(let L=0,E=w.length;L<E;L++)h(w[L],T,L,M);else h(w,T,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,_,b,M){if(u(x,_,b,M)===!0){const T=x.__offset,y=x.value;if(Array.isArray(y)){let w=0;for(let L=0;L<y.length;L++){const E=y[L],C=v(E,!0);d(E,x.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function d(x,_,b){typeof x=="number"||typeof x=="boolean"?_[b]=x:x.isMatrix3?(_[b]=x.elements[0],_[b+1]=x.elements[1],_[b+2]=x.elements[2],_[b+3]=0,_[b+4]=x.elements[3],_[b+5]=x.elements[4],_[b+6]=x.elements[5],_[b+7]=0,_[b+8]=x.elements[6],_[b+9]=x.elements[7],_[b+10]=x.elements[8],_[b+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-b),b):x.toArray(_,b)}function u(x,_,b,M){const T=x.value,y=_+"_"+b;if(Array.isArray(T)){M[y]===void 0&&(M[y]=[]);const w=M[y];let L=!1;for(let E=0;E<T.length;E++)f(T[E],w,E)===!0&&(L=!0);return L}return f(T,M,y)}function f(x,_,b){if(_[b]===void 0)return typeof x=="number"||typeof x=="boolean"?_[b]=x:ArrayBuffer.isView(x)?_[b]=x.slice():_[b]=x.clone(),!0;{const M=_[b];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return _[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function p(x){const _=x.uniforms;let b=0;const M=16;for(let y=0,w=_.length;y<w;y++){const L=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,C=L.length;E<C;E++){const D=L[E],U=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(_[y])||Array.isArray(D.value);let I=b;for(let z=0,O=U.length;z<O;z++){const G=U[z],k=v(G,R),q=b%M,tt=q%k.boundary,at=q+tt;b+=tt,at!==0&&M-at<k.storage&&(b+=M-at),z===0&&(I=b),b+=k.storage}const B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((b-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}const T=b%M;return T>0&&(b+=M-T),x.__size=b,x.__cache={},this}function v(x,_){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(x){const _=x.target;_.removeEventListener("dispose",g),s.deleteBuffer(n[_.id]),delete n[_.id],delete a[_.id]}function m(){for(const x in n)s.deleteBuffer(n[x]);n={},a={}}return{bind:r,update:o,dispose:m}}const m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ji=null;function g1(){return Ji===null&&(Ji=new Ns(m1,16,16,1030,1016),Ji.name="DFG_LUT",Ji.minFilter=1006,Ji.magFilter=1006,Ji.wrapS=1001,Ji.wrapT=1001,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}class v1{constructor(t={}){const{canvas:e=Eu(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=1009}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=f,g=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let M=null,T=null;const y=[],w=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,D=null,U=null,R=null,I=null;this._outputColorSpace=Mi;let B=0,z=0,O=null,G=-1,k=null;const q=new Me,tt=new Me;let at=null;const X=new Kt(0);let nt=0,ut=e.width,lt=e.height,ct=1,dt=null,wt=null;const ht=new Me(0,0,ut,lt),Rt=new Me(0,0,ut,lt);let Dt=!1;const Pt=new ma,zt=new dl;let qt=!1,Zt=!1;const se=new kt,Xt=new Y,ve=new Me,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Be(){return O===null?ct:1}let W=i;function Je(P,V){return e.getContext(P,V)}let Ae,de,Mt,qe,Ht,jt,N,A,$,pt,ot,xt,_t,it,st,yt,H,Z,Q,ft,gt,vt,Nt;try{const P={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r187"),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Et,!1),W===null){const V="webgl2";if(W=Je(V,P),W===null)throw Je(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(P){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),_e("WebGLRenderer: "+P.message),P}function Yt(){Ae=new _m(W),Ae.init(),gt=new o1(W,Ae),de=new cm(W,Ae,t,gt),Mt=new a1(W,Ae),de.reversedDepthBuffer&&u&&Mt.buffers.depth.setReversed(!0),U=W.createFramebuffer(),R=W.createFramebuffer(),I=W.createFramebuffer(),qe=new Sm(W),Ht=new Xg,jt=new r1(W,Ae,Mt,Ht,de,gt,qe),N=new ym(E),A=new Tf(W),vt=new om(W,A),$=new Mm(W,A,qe,vt),pt=new Tm(W,$,A,vt,qe),Z=new wm(W,de,jt),st=new hm(Ht),ot=new Wg(E,N,Ae,de,vt,st),xt=new f1(E,Ht),_t=new Yg,it=new Qg(Ae),H=new rm(E,N,Mt,pt,p,c),yt=new s1(E,pt,de),Nt=new p1(W,qe,de,Mt),Q=new lm(W,Ae,qe),ft=new bm(W,Ae,qe),qe.programs=ot.programs,E.capabilities=de,E.extensions=Ae,E.properties=Ht,E.renderLists=_t,E.shadowMap=yt,E.state=Mt,E.info=qe}v!==1009&&(L=new Am(v,e.width,e.height,o,n,a));const mt=new d1(E,W);this.xr=mt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const P=Ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(P){P!==void 0&&(ct=P,this.setSize(ut,lt,!1))},this.getSize=function(P){return P.set(ut,lt)},this.setSize=function(P,V,et=!0){if(mt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=P,lt=V,e.width=Math.floor(P*ct),e.height=Math.floor(V*ct),et===!0&&(e.style.width=P+"px",e.style.height=V+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(ut*ct,lt*ct).floor()},this.setDrawingBufferSize=function(P,V,et){ut=P,lt=V,ct=et,e.width=Math.floor(P*et),e.height=Math.floor(V*et),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(v===1009){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(ht)},this.setViewport=function(P,V,et,K){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,V,et,K),Mt.viewport(q.copy(ht).multiplyScalar(Be()).round())},this.getScissor=function(P){return P.copy(Rt)},this.setScissor=function(P,V,et,K){P.isVector4?Rt.set(P.x,P.y,P.z,P.w):Rt.set(P,V,et,K),Mt.scissor(tt.copy(Rt).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){Mt.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){dt=P},this.setTransparentSort=function(P){wt=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,et=!0){let K=0;if(P){let J=!1;if(O!==null){const St=O.texture.format;J=g.has(St)}if(J){const St=O.texture.type,Lt=m.has(St),bt=H.getClearColor(),Ct=H.getClearAlpha(),Ut=bt.r,ie=bt.g,ue=bt.b;Lt?(x[0]=Ut,x[1]=ie,x[2]=ue,x[3]=Ct,W.clearBufferuiv(W.COLOR,0,x)):(_[0]=Ut,_[1]=ie,_[2]=ue,_[3]=Ct,W.clearBufferiv(W.COLOR,0,_))}else K|=W.COLOR_BUFFER_BIT}V&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),D=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),H.dispose(),_t.dispose(),it.dispose(),jt.dispose(),Ht.dispose(),N.dispose(),pt.dispose(),$.dispose(),vt.dispose(),Nt.dispose(),ot.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Ol),mt.removeEventListener("sessionend",Gl),Hn.stop()};function Bt(P){P.preventDefault(),Ql("WebGLRenderer: Context Lost."),C=!0}function re(){Ql("WebGLRenderer: Context Restored."),C=!1;const P=qe.autoReset,V=yt.enabled,et=yt.autoUpdate,K=yt.needsUpdate,J=yt.type;Yt(),qe.autoReset=P,yt.enabled=V,yt.autoUpdate=et,yt.needsUpdate=K,yt.type=J}function Et(P){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function we(P){const V=P.target;V.removeEventListener("dispose",we),ei(V)}function ei(P){_n(P),Ht.remove(P)}function _n(P){const V=Ht.get(P).programs;V!==void 0&&(V.forEach(function(et){ot.releaseProgram(et)}),P.isShaderMaterial&&ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,et,K,J,St){V===null&&(V=ze);const Lt=J.isMesh&&J.matrixWorld.determinantAffine()<0,bt=Mu(P,V,et,K,J);Mt.setMaterial(K,Lt);let Ct=et.index,Ut=1;if(K.wireframe===!0){if(Ct=$.getWireframeAttribute(et),Ct===void 0)return;Ut=2}const ie=et.drawRange,ue=et.attributes.position;let It=ie.start*Ut,fe=(ie.start+ie.count)*Ut;St!==null&&(It=Math.max(It,St.start*Ut),fe=Math.min(fe,(St.start+St.count)*Ut)),Ct!==null?(It=Math.max(It,0),fe=Math.min(fe,Ct.count)):ue!=null&&(It=Math.max(It,0),fe=Math.min(fe,ue.count));const Ke=fe-It;if(Ke<0||Ke===1/0)return;vt.setup(J,K,bt,et,Ct);let Fe,Le=Q;if(Ct!==null&&(Fe=A.get(Ct),Le=ft,Le.setIndex(Fe)),J.isMesh)K.wireframe===!0?(Mt.setLineWidth(K.wireframeLinewidth*Be()),Le.setMode(W.LINES)):Le.setMode(W.TRIANGLES);else if(J.isLine){let hi=K.linewidth;hi===void 0&&(hi=1),Mt.setLineWidth(hi*Be()),J.isLineSegments?Le.setMode(W.LINES):J.isLineLoop?Le.setMode(W.LINE_LOOP):Le.setMode(W.LINE_STRIP)}else J.isPoints?Le.setMode(W.POINTS):J.isSprite&&Le.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Le.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const hi=J._multiDrawStarts,Ft=J._multiDrawCounts,vi=J._multiDrawCount,Se=Ct?A.get(Ct).bytesPerElement:1,Vn=Ht.get(K).currentProgram.getUniforms();for(let di=0;di<vi;di++)Vn.setValue(W,"_gl_DrawID",di),Le.render(hi[di]/Se,Ft[di])}else if(J.isInstancedMesh)Le.renderInstances(It,Ke,J.count);else if(et.isInstancedBufferGeometry){const hi=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ft=Math.min(et.instanceCount,hi);Le.renderInstances(It,Ke,Ft)}else Le.render(It,Ke)};function Bl(P,V,et,K){D!==null&&P.isNodeMaterial&&D.setObject(K,P),qt===!0&&st.setState(P,et,!1),P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,Ws(P,V,K),P.side=0,P.needsUpdate=!0,Ws(P,V,K),P.side=2):Ws(P,V,K)}this.compile=function(P,V,et=null){et===null&&(et=P),D!==null&&D.renderStart(P,V,et),T=it.get(et),T.init(V),w.push(T),et.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),P!==et&&P.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),D!==null&&D.updateLights(T.state.lightsArray),Zt=this.localClippingEnabled,qt=st.init(this.clippingPlanes,Zt),qt===!0&&st.setGlobalState(this.clippingPlanes,V),D!==null&&yt.render(T.state.shadowsArray,et,V);const K=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const St=J.material;if(St)if(Array.isArray(St))for(let Lt=0;Lt<St.length;Lt++){const bt=St[Lt];Bl(bt,et,V,J),K.add(bt)}else Bl(St,et,V,J),K.add(St)}),T=w.pop(),D!==null&&D.renderEnd(),K},this.compileAsync=function(P,V,et=null){const K=this.compile(P,V,et);return new Promise(J=>{function St(){if(K.forEach(function(Lt){const Ct=Ht.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&K.delete(Lt)}),K.size===0){J(P);return}setTimeout(St,10)}Ae.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Xr=null;function yu(P){Xr&&Xr(P)}function Ol(){Hn.stop()}function Gl(){Hn.start()}const Hn=new fd;Hn.setAnimationLoop(yu),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(P){Xr=P,mt.setAnimationLoop(P),P===null?Hn.stop():Hn.start()},mt.addEventListener("sessionstart",Ol),mt.addEventListener("sessionend",Gl),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(P,V);const et=mt.enabled===!0&&mt.isPresenting===!0,K=L!==null&&(O===null||et)&&L.begin(E,O);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,V,O),T=it.get(P,w.length),T.init(V),T.state.textureUnits=jt.getTextureUnits(),w.push(T),se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?zt.setFromArrayCamera(V):Pt.setFromProjectionMatrix(se,2e3,V.reversedDepth),Zt=this.localClippingEnabled,qt=st.init(this.clippingPlanes,Zt),M=_t.get(P,y.length),M.init(),y.push(M),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){const Lt=E.xr.getDepthSensingMesh();Lt!==null&&qr(Lt,V,-1/0,E.sortObjects)}qr(P,V,0,E.sortObjects),M.finish(),D!==null&&D.updateLights(T.state.lightsArray),E.sortObjects===!0&&M.sort(dt,wt),Pe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Pe&&H.addToRenderList(M,P),this.info.autoReset===!0&&this.info.reset(),qt===!0&&st.beginShadows();const J=T.state.shadowsArray;if(yt.render(J,P,V),qt===!0&&st.endShadows(),(K&&L.hasRenderPass())===!1){const Lt=M.opaque,bt=M.transmissive;if(T.setupLights(),V.isArrayCamera){const Ct=V.cameras;if(bt.length>0)for(let Ut=0,ie=Ct.length;Ut<ie;Ut++){const ue=Ct[Ut];Vl(Lt,bt,P,ue)}Pe&&H.render(P);for(let Ut=0,ie=Ct.length;Ut<ie;Ut++){const ue=Ct[Ut];Hl(M,P,ue,ue.viewport)}}else bt.length>0&&Vl(Lt,bt,P,V),Pe&&H.render(P),Hl(M,P,V)}O!==null&&z===0&&(jt.updateMultisampleRenderTarget(O),jt.updateRenderTargetMipmap(O)),K&&L.end(E),P.isScene===!0&&P.onAfterRender(E,P,V),vt.resetDefaultState(),G=-1,k=null,w.pop(),w.length>0?(T=w[w.length-1],jt.setTextureUnits(T.state.textureUnits),qt===!0&&st.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,D!==null&&D.renderEnd()};function qr(P,V,et,K){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)et=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){const Lt=V.isArrayCamera?zt:Pt;if(!P.frustumCulled||P.intersectsFrustum(Lt)){K&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(se);const bt=pt.update(P),Ct=P.material;Ct.visible&&M.push(P,bt,Ct,et,ve.z,null,V)}}else if(P.isMesh||P.isLine||P.isPoints){const Lt=V.isArrayCamera?zt:Pt;if(!P.frustumCulled||P.intersectsFrustum(Lt)){const bt=pt.update(P),Ct=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),ve.copy(bt.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(se)),Array.isArray(Ct)){const Ut=bt.groups;for(let ie=0,ue=Ut.length;ie<ue;ie++){const It=Ut[ie],fe=Ct[It.materialIndex];fe&&fe.visible&&M.push(P,bt,fe,et,ve.z,It,V)}}else Ct.visible&&M.push(P,bt,Ct,et,ve.z,null,V)}}}const St=P.children;for(let Lt=0,bt=St.length;Lt<bt;Lt++)qr(St[Lt],V,et,K)}function Hl(P,V,et,K){const{opaque:J,transmissive:St,transparent:Lt}=P;T.setupLightsView(et),qt===!0&&st.setGlobalState(E.clippingPlanes,et),K&&Mt.viewport(q.copy(K)),J.length>0&&Ea(J,V,et),St.length>0&&Ea(St,V,et),Lt.length>0&&Ea(Lt,V,et),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Vl(P,V,et,K){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){const It=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new wi(1,1,{generateMipmaps:!0,type:It?1016:1009,minFilter:1008,samples:Math.max(4,de.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}const St=T.state.transmissionRenderTarget[K.id],Lt=K.viewport||q;St.setSize(Lt.z*E.transmissionResolutionScale,Lt.w*E.transmissionResolutionScale);const bt=E.getRenderTarget(),Ct=E.getActiveCubeFace(),Ut=E.getActiveMipmapLevel();E.setRenderTarget(St),E.getClearColor(X),nt=E.getClearAlpha(),nt<1&&E.setClearColor(16777215,.5),E.clear(),Pe&&H.render(et);const ie=E.toneMapping;E.toneMapping=0;const ue=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),qt===!0&&st.setGlobalState(E.clippingPlanes,K),Ea(P,et,K),jt.updateMultisampleRenderTarget(St),jt.updateRenderTargetMipmap(St),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let fe=0,Ke=V.length;fe<Ke;fe++){const Fe=V[fe],{object:Le,geometry:hi,material:Ft,group:vi}=Fe;if(Ft.side===2&&Le.layers.test(K.layers)){const Se=Ft.side;Ft.side=1,Ft.needsUpdate=!0,Wl(Le,et,K,hi,Ft,vi),Ft.side=Se,Ft.needsUpdate=!0,It=!0}}It===!0&&(jt.updateMultisampleRenderTarget(St),jt.updateRenderTargetMipmap(St))}E.setRenderTarget(bt,Ct,Ut),E.setClearColor(X,nt),ue!==void 0&&(K.viewport=ue),E.toneMapping=ie}function Ea(P,V,et){const K=V.isScene===!0?V.overrideMaterial:null;for(let J=0,St=P.length;J<St;J++){const Lt=P[J],{object:bt,geometry:Ct,group:Ut}=Lt;let ie=Lt.material;ie.allowOverride===!0&&K!==null&&(ie=K),bt.layers.test(et.layers)&&Wl(bt,V,et,Ct,ie,Ut)}}function Wl(P,V,et,K,J,St){D!==null&&J.isNodeMaterial&&D.setObject(P,J),P.onBeforeRender(E,V,et,K,J,St),P.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(E,V,et,K,P,St),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,E.renderBufferDirect(et,V,K,J,P,St),J.side=0,J.needsUpdate=!0,E.renderBufferDirect(et,V,K,J,P,St),J.side=2):E.renderBufferDirect(et,V,K,J,P,St),P.onAfterRender(E,V,et,K,J,St)}function Xl(P){let V=0;for(const et of P)et.texture!==null&&V++;return V}function Ws(P,V,et){V.isScene!==!0&&(V=ze);const K=Ht.get(P),J=T.state.lights,St=T.state.shadowsArray,Lt=J.state.version,bt=ot.getParameters(P,J.state,St,V,et,T.state.lightProbeGridArray),Ct=ot.getProgramCacheKey(bt);let Ut=K.programs;K.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;const ie=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;K.envMap=N.get(P.envMap||K.environment,ie),K.envMapRotation=K.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Ut===void 0&&(P.addEventListener("dispose",we),Ut=new Map,K.programs=Ut,K.programVariants=new Map);let ue=Ut.get(Ct);if(ue!==void 0){if(K.currentProgram===ue&&K.lightsStateVersion===Lt)return Yl(P,bt),ue}else bt.uniforms=ot.getUniforms(P),D!==null&&P.isNodeMaterial&&D.build(P,et,bt),P.onBeforeCompile(bt,E),ue=ot.acquireProgram(bt,Ct),Ut.set(Ct,ue),K.uniforms=bt.uniforms;const It=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(It.clippingPlanes=st.uniform),Yl(P,bt),K.needsLights=Su(P),K.lightsStateVersion=Lt,K.needsLights&&(It.ambientLightColor.value=J.state.ambient,It.lightProbe.value=J.state.probe,It.sunLights.value=J.state.sun,It.sunLightShadows.value=J.state.sunShadow,It.directionalLights.value=J.state.directional,It.directionalLightShadows.value=J.state.directionalShadow,It.spotLights.value=J.state.spot,It.spotLightShadows.value=J.state.spotShadow,It.rectAreaLights.value=J.state.rectArea,It.ltc_1.value=J.state.rectAreaLTC1,It.ltc_2.value=J.state.rectAreaLTC2,It.pointLights.value=J.state.point,It.pointLightShadows.value=J.state.pointShadow,It.hemisphereLights.value=J.state.hemi,It.sunShadowMatrix.value=J.state.sunShadowMatrix,It.sunShadowCascade.value=J.state.sunShadowCascade,It.directionalShadowMatrix.value=J.state.directionalShadowMatrix,It.spotLightMatrix.value=J.state.spotLightMatrix,It.spotLightMap.value=J.state.spotLightMap,It.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=Xl(T.state.lightProbeGridArray),K.currentProgram=ue,K.uniformsList=null,ue}function _u(P,V,et,K,J){const St=Ht.get(P),Lt=St.currentProgram.id+","+K+","+J;let bt=St.programVariants.get(Lt);return bt===void 0?(bt=Ws(P,V,et),St.programVariants.set(Lt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=K,St.toneMapping=J),bt}function ql(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=cr.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Yl(P,V){const et=Ht.get(P);et.outputColorSpace=V.outputColorSpace,et.batching=V.batching,et.batchingColor=V.batchingColor,et.instancing=V.instancing,et.instancingColor=V.instancingColor,et.instancingMorph=V.instancingMorph,et.skinning=V.skinning,et.morphTargets=V.morphTargets,et.morphNormals=V.morphNormals,et.morphColors=V.morphColors,et.morphTargetsCount=V.morphTargetsCount,et.numClippingPlanes=V.numClippingPlanes,et.numIntersection=V.numClipIntersection,et.vertexAlphas=V.vertexAlphas,et.vertexTangents=V.vertexTangents,et.toneMapping=V.toneMapping}function Mu(P,V,et,K,J){V.isScene!==!0&&(V=ze),jt.resetTextureUnits();const St=V.fog,Lt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,bt=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:pe.workingColorSpace,Ct=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ut=N.get(K.envMap||Lt,Ct),ie=K.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,ue=!!et.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),It=!!et.morphAttributes.position,fe=!!et.morphAttributes.normal,Ke=!!et.morphAttributes.color;let Fe=0;K.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Fe=E.toneMapping);const Le=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,hi=Le!==void 0?Le.length:0,Ft=Ht.get(K),vi=T.state.lights;if(qt===!0&&(Zt===!0||P!==k)){const Ve=P===k&&K.id===G;st.setState(K,P,Ve)}let Se=!1,Vn=!1;K.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==vi.state.version||J.isBatchedMesh&&Ft.batching===!1||!J.isBatchedMesh&&Ft.batching===!0||J.isBatchedMesh&&Ft.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ft.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ft.instancing===!1||!J.isInstancedMesh&&Ft.instancing===!0||J.isSkinnedMesh&&Ft.skinning===!1||!J.isSkinnedMesh&&Ft.skinning===!0||J.isInstancedMesh&&Ft.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ft.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ft.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ft.instancingMorph===!1&&J.morphTexture!==null||Ft.envMap!==Ut||K.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==st.numPlanes||Ft.numIntersection!==st.numIntersection)||Ft.vertexAlphas!==ie||Ft.vertexTangents!==ue||Ft.morphTargets!==It||Ft.morphNormals!==fe||Ft.morphColors!==Ke||Ft.morphTargetsCount!==hi||Ft.numLightProbeGrids!==Xl(T.state.lightProbeGridArray)?Se=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==Fe)&&(Vn=!0):(Se=!0,Ft.__version=K.version);let di=Ft.currentProgram;(Se===!0||Vn===!0)&&(di=Vn===!0?_u(K,V,J,bt,Fe):Ws(K,V,J),D&&K.isNodeMaterial&&D.onUpdateProgram(K,di,Ft));let Aa=!1,Mn=!1,Wn=!1;const xe=di.getUniforms(),ri=Ft.uniforms;if(Mt.useProgram(di.program)&&(Aa=!0,Mn=!0,Wn=!0),K.id!==G&&(G=K.id,Mn=!0),Aa||k!==P){Mt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),xe.setValue(W,"projectionMatrix",P.projectionMatrix),xe.setValue(W,"viewMatrix",P.matrixWorldInverse);const ii=xe.map.cameraPosition;ii!==void 0&&ii.setValue(W,Xt.setFromMatrixPosition(P.matrixWorld)),de.logarithmicDepthBuffer&&xe.setValue(W,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&xe.setValue(W,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,Mn=!0,Wn=!0)}if(Ft.needsLights&&(vi.state.sunShadowMap.length>0&&xe.setValue(W,"sunShadowMap",vi.state.sunShadowMap,jt),vi.state.directionalShadowMap.length>0&&xe.setValue(W,"directionalShadowMap",vi.state.directionalShadowMap,jt),vi.state.spotShadowMap.length>0&&xe.setValue(W,"spotShadowMap",vi.state.spotShadowMap,jt),vi.state.pointShadowMap.length>0&&xe.setValue(W,"pointShadowMap",vi.state.pointShadowMap,jt)),J.isSkinnedMesh){xe.setOptional(W,J,"bindMatrix"),xe.setOptional(W,J,"bindMatrixInverse");const Ve=J.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),xe.setValue(W,"boneTexture",Ve.boneTexture,jt))}J.isBatchedMesh&&(xe.setOptional(W,J,"batchingTexture"),xe.setValue(W,"batchingTexture",J._matricesTexture,jt),xe.setOptional(W,J,"batchingIdTexture"),xe.setValue(W,"batchingIdTexture",J._indirectTexture,jt),xe.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&xe.setValue(W,"batchingColorTexture",J._colorsTexture,jt));const Oi=et.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&Z.update(J,et,di),(Mn||Ft.receiveShadow!==J.receiveShadow)&&(Ft.receiveShadow=J.receiveShadow,xe.setValue(W,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(ri.envMapIntensity.value=V.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=g1()),Mn){if(xe.setValue(W,"toneMappingExposure",E.toneMappingExposure),Ft.needsLights&&bu(ri,Wn),St&&K.fog===!0&&xt.refreshFogUniforms(ri,St),xt.refreshMaterialUniforms(ri,K,ct,lt,T.state.transmissionRenderTarget[P.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){const Ve=b;let ii=0;for(const nn of T.state.lightProbeGridArray)nn.texture!==null&&(Ve.textures[ii]=nn.texture,Ve.min[ii]=nn.boundingBox.min,Ve.max[ii]=nn.boundingBox.max,Ve.resolution[ii]=nn.resolution,ii++);for(const nn in Ve)Ve[nn].length=ii;ri.probesSH.value=Ve.textures,ri.probesMin.value=Ve.min,ri.probesMax.value=Ve.max,ri.probesResolution.value=Ve.resolution}cr.upload(W,ql(Ft),ri,jt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(cr.upload(W,ql(Ft),ri,jt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&xe.setValue(W,"center",J.center),xe.setValue(W,"modelViewMatrix",J.modelViewMatrix),xe.setValue(W,"normalMatrix",J.normalMatrix),xe.setValue(W,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){const Ve=K.uniformsGroups;for(let ii=0,nn=Ve.length;ii<nn;ii++){const Kl=Ve[ii];Nt.update(Kl,di),Nt.bind(Kl,di)}}return di}function bu(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Su(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,V,et){const K=Ht.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ht.get(P.texture).__webglTexture=V,Ht.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:et,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){const et=Ht.get(P);et.__webglFramebuffer=V,et.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,et=0){O=P,B=V,z=et;let K=null,J=!1,St=!1;if(P){const bt=Ht.get(P);if(bt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(W.FRAMEBUFFER,bt.__webglFramebuffer),q.copy(P.viewport),tt.copy(P.scissor),at=P.scissorTest,Mt.viewport(q),Mt.scissor(tt),Mt.setScissorTest(at),G=-1;return}else if(bt.__webglFramebuffer===void 0)jt.setupRenderTarget(P);else if(bt.__hasExternalTextures)jt.rebindTextures(P,Ht.get(P.texture).__webglTexture,Ht.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ie=P.depthTexture;if(bt.__boundDepthTexture!==ie){if(ie!==null&&Ht.has(ie)&&(P.width!==ie.image.width||P.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(P)}}const Ct=P.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(St=!0);const Ut=Ht.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ut[V])?K=Ut[V][et]:K=Ut[V],J=!0):P.samples>0&&jt.useMultisampledRTT(P)===!1?K=Ht.get(P).__webglMultisampledFramebuffer:Array.isArray(Ut)?K=Ut[et]:K=Ut,q.copy(P.viewport),tt.copy(P.scissor),at=P.scissorTest}else q.copy(ht).multiplyScalar(ct).floor(),tt.copy(Rt).multiplyScalar(ct).floor(),at=Dt;if(et!==0&&(K=U),Mt.bindFramebuffer(W.FRAMEBUFFER,K)&&Mt.drawBuffers(P,K),Mt.viewport(q),Mt.scissor(tt),Mt.setScissorTest(at),J){const bt=Ht.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,et)}else if(St){const bt=V;for(let Ct=0;Ct<P.textures.length;Ct++){const Ut=Ht.get(P.textures[Ct]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ct,Ut.__webglTexture,et,bt)}}else if(P!==null&&et!==0){const bt=Ht.get(P.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bt.__webglTexture,et)}G=-1};function $l(P){const V=Ht.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=de.textureFormatReadable(P.format),V.__typeReadable=de.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,et,K,J,St,Lt,bt=0){if(!(P&&P.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){Mt.bindFramebuffer(W.FRAMEBUFFER,Ct);try{const Ut=P.textures[bt],ie=Ut.format,ue=Ut.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+bt);const It=$l(Ut);if(It.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-K&&et>=0&&et<=P.height-J&&W.readPixels(V,et,K,J,gt.convert(ie),gt.convert(ue),St)}finally{const Ut=O!==null?Ht.get(O).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(P,V,et,K,J,St,Lt,bt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Ht.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(V>=0&&V<=P.width-K&&et>=0&&et<=P.height-J){Mt.bindFramebuffer(W.FRAMEBUFFER,Ct);const Ut=P.textures[bt],ie=Ut.format,ue=Ut.type;P.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+bt);const It=$l(Ut);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,fe),W.bufferData(W.PIXEL_PACK_BUFFER,St.byteLength,W.STREAM_READ),W.readPixels(V,et,K,J,gt.convert(ie),gt.convert(ue),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Ke=O!==null?Ht.get(O).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,Ke);const Fe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Au(W,Fe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,fe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,St),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(fe),W.deleteSync(Fe),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,et=0){const K=Math.pow(2,-et),J=Math.floor(P.image.width*K),St=Math.floor(P.image.height*K),Lt=V!==null?V.x:0,bt=V!==null?V.y:0;jt.setTexture2D(P,0),W.copyTexSubImage2D(W.TEXTURE_2D,et,0,0,Lt,bt,J,St),Mt.unbindTexture()},this.copyTextureToTexture=function(P,V,et=null,K=null,J=0,St=0){let Lt,bt,Ct,Ut,ie,ue,It,fe,Ke;const Fe=P.isCompressedTexture?P.mipmaps[St]:P.image;if(et!==null)Lt=et.max.x-et.min.x,bt=et.max.y-et.min.y,Ct=et.isBox3?et.max.z-et.min.z:1,Ut=et.min.x,ie=et.min.y,ue=et.isBox3?et.min.z:0;else{const xe=Math.pow(2,-J);Lt=Math.floor(Fe.width*xe),bt=Math.floor(Fe.height*xe),P.isDataArrayTexture?Ct=Fe.depth:P.isData3DTexture?Ct=Math.floor(Fe.depth*xe):Ct=1,Ut=0,ie=0,ue=0}K!==null?(It=K.x,fe=K.y,Ke=K.z):(It=0,fe=0,Ke=0);const Le=gt.convert(V.format),hi=gt.convert(V.type);let Ft;V.isData3DTexture?(jt.setTexture3D(V,0),Ft=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(jt.setTexture2DArray(V,0),Ft=W.TEXTURE_2D_ARRAY):(jt.setTexture2D(V,0),Ft=W.TEXTURE_2D),Mt.activeTexture(W.TEXTURE0),Mt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),Mt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Mt.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);const vi=Mt.getParameter(W.UNPACK_ROW_LENGTH),Se=Mt.getParameter(W.UNPACK_IMAGE_HEIGHT),Vn=Mt.getParameter(W.UNPACK_SKIP_PIXELS),di=Mt.getParameter(W.UNPACK_SKIP_ROWS),Aa=Mt.getParameter(W.UNPACK_SKIP_IMAGES);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,Fe.width),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Fe.height),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Ut),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,ie),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,ue);const Mn=P.isDataArrayTexture||P.isData3DTexture,Wn=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const xe=Ht.get(P),ri=Ht.get(V),Oi=Ht.get(xe.__renderTarget),Ve=Ht.get(ri.__renderTarget);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,Oi.__webglFramebuffer),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ii=0;ii<Ct;ii++)Mn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ht.get(P).__webglTexture,J,ue+ii),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ht.get(V).__webglTexture,St,Ke+ii)),W.blitFramebuffer(Ut,ie,Ut+Lt,ie+bt,It,fe,It+Lt,fe+bt,W.DEPTH_BUFFER_BIT,W.NEAREST);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Ht.has(P)){const xe=Ht.get(P),ri=Ht.get(V);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,R),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,I);for(let Oi=0;Oi<Ct;Oi++)Mn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xe.__webglTexture,J,ue+Oi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xe.__webglTexture,J),Wn?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ri.__webglTexture,St,Ke+Oi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ri.__webglTexture,St),J!==0?W.blitFramebuffer(Ut,ie,Ut+Lt,ie+bt,It,fe,It+Lt,fe+bt,W.COLOR_BUFFER_BIT,W.NEAREST):Wn?W.copyTexSubImage3D(Ft,St,It,fe,Ke+Oi,Ut,ie,Lt,bt):W.copyTexSubImage2D(Ft,St,It,fe,Ut,ie,Lt,bt);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Wn?P.isDataTexture||P.isData3DTexture?W.texSubImage3D(Ft,St,It,fe,Ke,Lt,bt,Ct,Le,hi,Fe.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Ft,St,It,fe,Ke,Lt,bt,Ct,Le,Fe.data):W.texSubImage3D(Ft,St,It,fe,Ke,Lt,bt,Ct,Le,hi,Fe):P.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,St,It,fe,Lt,bt,Le,hi,Fe.data):P.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,St,It,fe,Fe.width,Fe.height,Le,Fe.data):W.texSubImage2D(W.TEXTURE_2D,St,It,fe,Lt,bt,Le,hi,Fe);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,vi),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Se),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Vn),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,di),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Aa),St===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Ft),Mt.unbindTexture()},this.initRenderTarget=function(P){Ht.get(P).__webglFramebuffer===void 0&&jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?jt.setTextureCube(P,0):P.isData3DTexture?jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?jt.setTexture2DArray(P,0):jt.setTexture2D(P,0),Mt.unbindTexture()},this.resetState=function(){B=0,z=0,O=null,Mt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const sh=["spruce","aspen"],ah=["spruce","aspen","stump","raccoon-n","fox-n","raccoon","fox","crow","rat","rabbit","mantle","mantle-n","branch","branch-n","bark","bark-n","stone","stone-n","sky","fir","sedge","prairie","moss","soil","cedar","feathers","down","willow","weed","fern"],rh=["spruce","aspen","bole","stump","raccoon","fox","crow","rat","rabbit","juvenile","owl","stone","branch","willow","weed","fern"],Sr=s=>window.fieldFiles?.[s]??"./field/"+s;async function x1(s){return y1(await(await fetch(Sr(s+".bin"))).arrayBuffer())}function y1(s){const t=new DataView(s),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=t.getFloat32(8,!0),a=new Float32Array(e*3),r=new Float32Array(e*3),o=new Float32Array(e*2);for(let d=0;d<e;d++){const u=12+d*14;for(let f=0;f<3;f++)a[d*3+f]=t.getInt16(u+f*2,!0)*n/32767,r[d*3+f]=t.getInt8(u+6+f)/127;for(let f=0;f<2;f++)o[d*2+f]=t.getUint16(u+10+f*2,!0)/65535}const c=12+14*e,l=e>65535?new Uint32Array(s.slice(c),0,i):new Uint16Array(s,c,i),h=new ai;return h.setAttribute("position",new Xe(a,3)),h.setAttribute("normal",new Xe(r,3)),h.setAttribute("uv",new Xe(o,2)),h.setIndex(new Xe(l,1)),h}async function _1(s){const t={},e={},i={},n=new xf;let a=0;const r=()=>s(++a/(ah.length+rh.length+sh.length));return await Promise.all([...sh.map(async o=>{const c=await fetch(Sr(o+"-tips.bin"));t[o]=new Float32Array(await c.arrayBuffer()),r()}),...ah.map(async o=>{const c=await n.loadAsync(Sr(o+".webp"));c.flipY=!1,c.wrapS=1e3,o!=="sky"&&(c.wrapT=1e3),!o.endsWith("-n")&&o!=="sky"&&o!=="down"&&(c.colorSpace=Mi),c.anisotropy=o==="mantle"?8:4,e[o]=c,r()}),...rh.map(async o=>{i[o]=await x1(o),r()})]),{maps:e,meshes:i,tips:t}}const Vt=Math.PI*2,M1=Math.PI/180,j=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),rt=(s,t,e)=>s+(t-s)*e,Xo=s=>s*s*(3-2*s),S=(s,t,e)=>Xo(j((e-s)/(t-s))),oe=(s,t,e,i)=>rt(s,t,1-Math.exp(-e*i)),Qt=s=>s-Vt*Math.floor((s+Math.PI)/Vt),wd=s=>Math.round(360+s*180/Math.PI)%360,wa=s=>["N","NE","E","SE","S","SW","W","NW"][Math.round(wd(s)/45)%8],$e=s=>({x:Math.sin(s),z:-Math.cos(s)}),Gt=(s,t)=>Math.atan2(t.x-s.x,s.z-t.z),At=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z),si=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z);function be(s){let t=s;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Ce(s,t){const e=Math.floor(s),i=Math.floor(t),n=(r,o)=>{let c=Math.imul(r,1588635695)^Math.imul(o,1117695901);return c=Math.imul(c^c>>>15,2246822519),((c^c>>>13)>>>0)/2147483648-1},a=Xo(s-e);return rt(rt(n(e,i),n(e+1,i),a),rt(n(e,i+1),n(e+1,i+1),a),Xo(t-i))}const la=s=>{const t=Math.floor((s+24)%24*60+1e-4);return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},b1=13.34,gl=8.64,S1=17.76,Td=13.65,Ed=7.48,Jt=(s,t,e,i,n)=>S(t,e,s)*(1-S(i,n,s));function vl(s,t=!1){return t?4.78+s-.49*S(.1,1.72,s)+.53*S(2.23,3.86,s):s}function So(s){let t=0,e=Td;for(let i=0;i<22;i++){const n=(t+e)/2;vl(n,!0)<s?t=n:e=n}return(t+e)/2}const Pn=[[-1,1,-1],[-3,-1,.79],[1,3,1.83],[3,6,2.13],[-6,-3,3.29],[6,10,3.48],[10,14,4.33],[14,18,4.52],[18,22,4.67],[-10,-6,5.88],[-14,-10,7.45]],oh=[[Pn[1][2],.33],[Pn[2][2],.41],[Pn[3][2],.39],[Pn[4][2],.49],[Pn[7][2],.71],[Pn[9][2],.57],[6.21,.38],[Pn[10][2],.88]];function Ad(s,t=!1){const e=Jt(s,.45,.73,.82,1.18)+.61*Jt(s,1.54,1.81,1.85,2.01)+.82*Jt(s,1.97,2.11,2.16,2.59),i=Jt(s,2.93,3.32,3.46,4.03),n=Jt(s,4.16,4.56,4.69,5.35),a=Jt(s,5.47,5.94,6.01,6.16)+.77*Jt(s,6.08,6.29,6.37,6.94),r=Jt(s,7.02,7.61,7.83,8.36),o=.12*e+.36*i+.51*n+.73*a+r,c=S(7.44,8.91,s),l=Jt(s,8.33,8.79,8.88,9.61)+.63*Jt(s,9.83,10.14,10.24,10.76),h=S(8.48,9.37,s),d=S(9.92,10.96,s),u=Jt(s,11.17,11.49,11.61,11.91)+.47*Jt(s,11.88,12.06,12.12,12.52)+.76*Jt(s,14.55,14.84,14.93,15.34),f=Jt(s,11.07,11.54,11.71,12.39)+.44*Jt(s,14.44,14.91,15.02,15.87),p=Math.sin((t?4.73:4.18)*s+.37*Math.sin(2.32*s))+.22*Math.cos(9.1*s+.34),v=(Math.sin(33*s+.6)+.41*Math.sin(52*s))*(o+.71*l+.22*f),g=.13*S(.55,.81,s)+.14*S(1.76,2.16,s)+.18*S(3.12,3.36,s)+.19*S(4.35,4.58,s)+.21*S(5.76,6.21,s)+.15*S(7.14,7.53,s),m=.032*S(3.12,3.51,s)+.059*S(4.26,4.73,s)+.15*S(5.61,6.44,s)+.188*S(7.06,7.52,s),x=.051*i+.109*n+.179*a+.297*r,_=m+x+.008*v*S(2.86,3.38,s),b=S(Ed,8.48,s);return{t:s,tick:e,breach:g,shoulder:i,brace:n,strain:a,thrust:r,effort:o,roll:c,scramble:l,rest:h,settle:d,peep:u,tryLift:f,breath:p,quiver:v,open:_,release:b}}const ca=216;function xl(s){return 45+Math.sin(s*.035+.42)*18+Math.sin(s*.088-.73)*4+Math.sin(s*.016)*12}function zi(s,t){const e=xl(t),i=6.4+2.9*Math.cos(t*.06)+30*Math.exp(-((t+102)**2)/1440)+8*Math.exp(-((t-85)**2)/1511);return Math.abs(s-e)-i+Ce(s*.1,t*.1)*1.65+Ce(s*.34,t*.34)*.31}function Fi(s,t){const e=Math.sqrt(s*s+t*t),i=zi(s,t),n=Ce(s*.024+7,t*.024+9),a=2.7+1.9*Ce(s*.012+12,t*.012-2)+.86*n+.21*Ce(s*.056,t*.056)+.04*Ce(s*.19,t*.19),r=Math.max(.57,a)+S(58,231,e)*(6+6*Ce(s*.009,t*.009+34)),o=3.4*Math.exp(-(s*s/790+(t-5)**2/340)),c=1-.71*Math.exp(-(((s+.162*t)/97)**2)),l=S(203,451,e)*(55+37*Ce(s*.005,t*.005)+17*n+6*Ce(s*.055,t*.055))*c;return rt(Math.max(-2.4,i*.16),r+o,S(.4,26,i))+l}const De=(s,t)=>Math.max(0,Fi(s,t)),Zi=(s,t,e=0)=>({x:s,y:De(s,t)+e,z:t}),mi=(s,t,e,i,n,a="post")=>({...Zi(s,t,e),name:i,angle:n,kind:a}),Ot=mi(0,0,5.8,"Nest tree",0,"nest"),ne=[Ot,mi(-14,-30,1.77,"North fence",.42),mi(13,-46,2.9,"River snag",.72,"snag"),mi(-56,-16,3.55,"Old pine",1.42,"snag"),mi(-53,14,1.72,"South fence",1.55),mi(-12,42,2.95,"Grove edge",2.63,"snag"),mi(25,29,1.82,"Marsh post",-2.47),mi(76,-15,4.2,"East bank",-1.07,"snag"),mi(102,-93,3.8,"Oxbow",-1,"snag"),mi(-41,-90,4.3,"Aspen rise",.41,"snag"),mi(-93,-67,1.9,"West gate",1.12),mi(-105,84,3.59,"Upper meadow",2.71,"snag"),mi(73,104,2.93,"Sand bar",-.73,"snag"),mi(-31,134,2.59,"South saddle",2.33,"snag"),mi(125,27,1.91,"High pass",-.8),mi(-4,-152,3.7,"North ridge",.24,"snag")],li={x:-.815,z:.088,y:Ot.y+.17},Ps={x:-.61,z:.289,y:li.y-.041},qo={x:-1.37,y:Ot.y+.543,z:.467},zr=[[{x:-.681,y:Ot.y+.215,z:-.234},{x:-1.19,y:Ot.y+1.59,z:-1.93}],[{x:-.957,y:Ot.y+.174,z:.456},{x:-.59,y:Ot.y+1.16,z:-1.37}]],yl=s=>({x:s.x-Math.cos(s.angle)*1.33,z:s.z-Math.sin(s.angle)*1.33});function Br(s,t){return At({x:s,z:t},Ot)<16?"Nest tree":Math.abs(zi(s,t))<8?"Reed beds":zi(s,t)<0?t<-52?"Oxbow":"River bend":t<-112?"North ridge":t>84?"Upper meadow":s>50?"East bank":s<-64?"Pine hollow":"West meadow"}function Un(s,t){const e=Ce(15+s*.018,t*.018)+.34*Ce(s*.05,t*.05-55),i=S(14,93,Math.hypot(s,t));return j(S(-.15,.57,e)*i+.78*S(137,200,Math.hypot(s,t))+.22*S(19,1,Math.abs(zi(s,t)))*i)}function _l(s,t){return(.19+.24*S(-.6,.8,Ce(s*.14,t*.14))+.11*Ce(s*.46,t*.46))*(1-.54*Un(s,t))}function w1(){const s=be(9411),t=[],e=(i,n,a,r=!0)=>{t.push({...Zi(i,n,-.23),height:a,radius:a*.0125,seed:Math.floor(s()*1e8),live:r})};for(let i=0;i<4900;i++){const n=(s()-.5)*492,a=(s()-.5)*492;zi(n,a)<.7||s()>.012+Un(n,a)*.57||Math.abs(n)<15&&a<12&&a>-73||Math.hypot(n,a)<16||ne.some(r=>At({x:n,z:a},r)<7)||t.some(r=>At(r,{x:n,z:a})<3.05)||e(n,a,4.5+s()*11+Un(n,a)*5.4,s()>.05)}for(const[i,n,a]of[[-5,5,14],[6,9,17],[9,12,14],[-9,-8,12],[-16,-13,16],[-12,-10,9],[16,-13,8],[18,-15,14],[22,-19,9],[-21,-4,11],[25,-4,12],[-5,12,19],[3,14,10]])e(i,n,a);return t}const zs=w1();function T1(){const s=[],t=new Map;for(const e of zs){if(e.live||e.height<7||Math.hypot(e.x,e.z)>180)continue;const i=Math.atan2(-e.z,-e.x),n=zs.filter(l=>l!==e&&At(l,e)<12);let a=-1,r=i;for(let l=0;l<12;l++){const h=i+l*Math.PI/6,d=Math.cos(h),u=Math.sin(h),f={x:e.x+d*2.4,z:e.z+u*2.4},v=n.reduce((g,m)=>Math.min(g,At(m,f)-m.radius),5)+.44*Math.cos(i-h);v>a&&(a=v,r=h)}const o=Br(e.x,e.z),c=(t.get(o)??0)+1;t.set(o,c),s.push({x:e.x+1.33*Math.cos(r),z:e.z+1.33*Math.sin(r),y:e.y+e.height*(.532+e.seed%9*.005),angle:Math.atan2(Math.sin(r),Math.cos(r)),name:o+" · dead limb "+c,kind:"branch"})}return s}const Rd=T1(),wr=[...ne,...Rd],E1={opening:17.6,hatch:S1,siblings:Td,loss:21.45},A1={opening:[[1.17,"call",.81],[4.13,"answer",.77],[6.54,"twig",.4],[8.43,"pip",.81],[9.35,"shell",.37],[11.74,"pip",1],[14.57,"rustle",1.1]],hatch:[[.63,"pip",.69],...oh.map(([s,t])=>[s,"shell",t]),[8.19,"twig",.19],[9.26,"rustle",.23],[11.42,"hatchling",.58],[14.79,"hatchling",.52]],siblings:[[.31,"pip",.42],...oh.slice(-3).map(([s,t])=>[So(s),"shell",t*.91]),[So(8.37),"twig",.21],[So(11.42),"hatchling",.59],[9.16,"hatchling",.72],[12.13,"feeding",.38]],loss:[[.41,"call",.69],[2.78,"answer",.78],[5.02,"takeoff",.9],[5.29,"flap",.9],[5.63,"flap",.79],[5.95,"flap",.62],[6.27,"flap",.48],[8.32,"flap",.35],[8.65,"flap",.29],[10.92,"report",1],[12.65,"splash",.23]]},Cd=5.14,Ml=10.92;function fn(s){const t=zr[0][0],e=Math.max(0,s-Cd),i=Math.max(0,s-Ml),n=8.83*e-1.92*(1-Math.exp(-e*2.52))-.83*i*i,a=.604-.118*S(1.6,4.22,e),r=$e(.59),o=4.73*S(1.17,6.98,e),c=1.06*Math.sin(e*.86),l=3.13*e-.265*Math.sin(e*1.77)+.754,h=(1-S(1.35,1.96,e)+S(2.58,3.06,e)-S(3.53,4.1,e))*(1-S(0,.23,i)),d=.287*(1-Math.exp(-e*8))-.69*Math.sin(Math.min(Math.PI,e*1.84))+.4*S(1,3.45,e)+.095*c,u=4.21*i*i;return{x:t.x+r.x*n-o,y:t.y+.25+d-.033*h*Math.cos(Vt*l)*S(0,.22,e)-u,z:t.z+r.z*n-.61*o,heading:a,phase:l,beat:h}}function R1(s,t,e=0){const i=fn(t),n=t-Cd,a=t-Ml,r=S(-.15,.22,n),o=S(0,.69,a),c=S(-.72,-.21,n)*(1-S(-.21,.11,n));return s.mode=n>=0?"air":"perch",s.x=i.x,s.z=i.z,s.y=i.y-.022*c,s.heading=i.heading,s.pitch=-.347*Math.sin(Math.PI*j(n/1.75))-1.24*o+.13*r,s.bank=r*.17*Math.sin(n*1.53)-1.98*S(.1,1.16,a),s.spread=r*(1-.405*o),s.feet=1-S(.04,.56,n),s.beating=i.beat*(1-S(0,.2,a)),s.phase=i.phase%1,{bearing:i.heading-.23*(1-r),stance:i.heading,pitch:rt(-.24,-.12,r)-.94*o,call:e,listening:!1,settle:.42*c,bow:.32*c,eyelids:S(.11,.38,a),looseWing:o}}const ha=(()=>{const s=fn(Ml),t=s.x-10,e=s.z+5.3;return{x:t,y:De(t,e),z:e}})(),Pd={...li,y:li.y-.057};function C1(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new ai;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in a){const d=lh(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][u]);const p=lh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function lh(s){let t,e,i,n=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new Xe(r,e,i);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else r.set(h.array,c);c+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const F=(s=0,t=0,e=0)=>new Y(s,t,e),me=s=>F(s.x,s.y,s.z);function Bi(s){const t=C1(s);if(!t)throw Error("Incompatible vertex layouts");for(const e of s)e.dispose();return t}function le(s,t,e=!0){const i=new Ie(s,t);return i.castShadow=e,i.receiveShadow=!0,i}function Si(s,t,e=.6,i=16777215){const n=new He({map:s,color:i,roughness:.88});return t&&(n.normalMap=t,n.normalScale.setScalar(e)),n}class Ee{pos=[];uv=[];faces=[];col=[];normals=[];add(t,e,i,n,a){return this.pos.push(t,e,i),this.uv.push(n,a),this.pos.length/3-1}quad(t,e,i,n,a=!1){a?this.faces.push(t,i,e,t,n,i):this.faces.push(t,e,i,t,i,n)}finish(){const t=new ai;return t.setAttribute("position",new ke(this.pos,3)),this.uv.length&&t.setAttribute("uv",new ke(this.uv,2)),this.col.length&&t.setAttribute("color",new ke(this.col,3)),t.setIndex(this.faces),this.normals.length?t.setAttribute("normal",new ke(this.normals,3)):t.computeVertexNormals(),t.computeBoundingSphere(),t}}function Re(s,t,e,i=7,n=1,a=.065){const r=new Ee;let o=F(0,0,1),c=0;for(let l=0;l<s.length;l++){const h=s[l];l&&(c+=h.distanceTo(s[l-1]));const d=s[Math.min(l+1,s.length-1)].clone().sub(s[Math.max(0,l-1)]).normalize();Math.abs(o.dot(d))>.995&&(o=F(1,0,0));const u=d.clone().cross(o).normalize();o=u.clone().cross(d).normalize();const f=rt(t,e,l/(s.length-1));for(let p=0;p<=i;p++){const v=Vt*p/i,g=f*(1+a*(Math.sin(v*3+l*.4)+.5*Math.cos(v*5+l*2))),m=h.clone().addScaledVector(o,g*Math.cos(v)).addScaledVector(u,g*Math.sin(v)),x=r.add(m.x,m.y,m.z,p/i*n,c/(Vt*t)*n);l&&p&&r.quad(x-i-2,x-i-1,x,x-1)}}return r.finish()}function Tr(s,t,e,i=!1){const n=new Cs(s,t,e.length);return e.forEach((a,r)=>n.setMatrixAt(r,a)),n.castShadow=i,n.receiveShadow=!0,n.computeBoundingSphere(),n}const ga=(s,t=0,e=1,i=e,n=e)=>new kt().makeRotationY(t).scale(F(e,i,n)).setPosition(s.x,s.y,s.z);function Kn(s,t,e=0){const i=new Ee;for(const[n,[a,r,o,c=0]]of s.entries())for(let l=0;l<=48;l++){const h=l/48,d=Vt*h,u=e*(.58*Math.sin(d*12+a*16)+.21*Math.sin(d*7-a*28)+.21*Math.sin(d*21+a*33)),f=e*Math.sin(5*d+a*31)*.58,p=i.add((r+u)*Math.sin(d),a+f,c+(o+u)*Math.cos(d),h,a);n&&l&&i.quad(p-50,p-49,p,p-1)}return le(i.finish(),t,!1)}function Ms(s,t=!1){const e=new He({color:s,roughness:.891,side:2});return e.onBeforeCompile=i=>{i.vertexShader=`varying vec3 fabric;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fabric=position;`),i.fragmentShader=`varying vec3 fabric;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=fabric.xy+fabric.z*vec2(.6,.25);
    float weave=.032*sin(720.*p.x)*sin(620.*p.y)+.035*sin(850.*p.y);
    float fibre=fract(sin(dot(floor(p*490.),vec2(19.73,39.871)))*8344.044);
    diffuseColor.rgb*=.77+.25*fibre+weave+.065*sin(128.*p.y+2.1*sin(36.*p.x));
    `)},t&&(e.roughness=.74),e}function Wi(s,t,e,i,n){const a=le(new Gn(1,34,24).scale(e,i,n),s,!1);return a.position.copy(t),a}function P1(){const s=new Ue,t=new Ue,e=Ms(4604720),i=Ms(2498325),n=Ms(14505753,!0),a=Ms(3484707),r=Ms(2631195),o=Ms(10052419);for(const u of[-1,1]){const f=Kn([[.106,.093,.073],[.26,.078,.082],[.41,.076,.087],[.53,.097,.093,-.033],[.63,.092,.094,-.029],[.79,.112,.118],[1,.113,.133]],e,.008);f.position.x=u*.118,f.rotation.z=u*.043,f.position.z=u*.067,s.add(f,Wi(a,F(u*.132,.079,u*.067-.054),.094,.077,.155));const p=Kn([[0,.061,.069],[.06,.077,.077],[.17,.072,.083],[.28,.083,.086],[.34,.072,.077],[.44,.085,.092],[.56,.091,.106],[.608,.072,.087],[.631,.031,.041]],e,.009);p.rotation.set(-.251,.2*u,.087*u),p.position.set(.279*u,.854,-.025),s.add(p,Wi(a,F(u*.279,.79,-.038),.056,.124,.073));const v=Wi(i,F(.143*u,1.073,.134),.088,.069,.024);v.rotation.y=.47*u,s.add(v)}s.add(Kn([[.88,.208,.132],[.956,.22,.13],[1.09,.21,.145],[1.25,.224,.142],[1.37,.238,.148],[1.435,.23,.122],[1.488,.16,.116],[1.499,.117,.097]],n,.0058)),s.add(Kn([[1.41,.2,.137,.019],[1.446,.181,.145,.021],[1.503,.145,.134,.016],[1.565,.141,.112,.016],[1.567,.084,.092]],r,.0059)),s.add(Kn([[1.465,.213,.139],[1.493,.169,.144],[1.511,.15,.124]],e,.006));for(const u of[-1,1]){const f=[F(.09*u,.96,.135),F(.112*u,1.16,.132),F(.153*u,1.298,.116),F(.144*u,1.428,.097),F(.136*u,1.488,.04)];s.add(le(Re(f,.021,.027,10),i,!1)),s.add(Wi(e,F(.207*u,1.39,-.008),.092,.105,.132))}t.position.set(-.014,1.527,-.036),t.add(Wi(o,F(0,.102,0),.092,.133,.107),Wi(r,F(0,.123,.035),.093,.117,.087),Wi(i,F(0,.039,-.058),.088,.074,.068));for(const u of[-1,1])t.add(Wi(o,F(.091*u,.093,.012),.016,.034,.019));const c=Kn([[.145,.104,.119],[.168,.106,.126],[.209,.104,.122],[.235,.079,.105],[.253,.037,.058],[.254,.001,.002]],n,.0011),l=Wi(i,F(0,.154,-.125),.102,.008,.088),h=Wi(n,F(0,.159,-.124),.101,.0066,.087),d=Kn([[.134,.103,.121],[.145,.108,.123],[.16,.106,.121]],i);t.add(c,l,h,d,Wi(n,F(0,.255,0),.009,.005,.009));for(const u of[-1,1])t.add(le(Re([F(.086*u,.153,.068),F(.08*u,.208,.069),F(.064*u,.235,.059),F(.019*u,.252,.022),F(0,.253,0)],.0016,.0014,6),a,!1));return s.add(t),{body:s,head:t}}function L1(s){const t=new Ue,e=new Ee,i=a=>F(.243*(a-.5),.0039+.021*(a-.56)**2,.009*Math.sin(Math.PI*a));for(let a=0;a<=122;a++)for(let r=0;r<=8;r++){const o=a/122,c=r/4-1,l=.002+.998*Math.sqrt(1-S(.79,1,o)),h=S(.08,.33,o),d=c*(c>0?.018:.027)*l*h,u=Math.pow(.5+.5*Math.sin(71*o+Math.cos(o*53)),31)*.007,f=i(o),p=Math.abs(c)**4*u,v=e.add(f.x+Math.abs(d)*.77,f.y-c*c*.002+d*.07,f.z+d-Math.sign(c)*p,.25*(1.013+.974*r/8),.25*(.008+o*.984));a&&r&&e.quad(v-10,v-9,v,v-1)}t.add(le(e.finish(),new He({map:s.maps.feathers,color:14140068,roughness:.51,side:2}),!1));const n=le(Re(Array.from({length:14},(a,r)=>i(r/13).add(F(0,1e-4,0))),.00166,25e-5,10),new He({color:11899746}),!1);return t.add(n),t}const ch=fn(12.645);function Ld(s){const t=j((s-12.58)/3.9);return F(ch.x+.052*Math.sin(2.5*t),.0015+.0013*Math.cos(7.8*s)+.37*(1-S(12.79,13.86,s))**1.37,ch.z+t*.452)}class D1{person=P1();feather;group=new Ue;constructor(t){this.feather=L1(t),this.group.add(this.person.body,this.feather),this.person.body.position.copy(me(ha))}update(t){const{body:e,head:i}=this.person;if(e.visible=t>=9.3&&t<11.04,this.feather.visible=t>=12.58&&t<16.48,e.visible){const n=Gt(ha,fn(t));e.rotation.y=-1.44-.31*(n-1.44),i.rotation.set(.39+.047*Math.sin(t*2.14),-n-e.rotation.y,.088,"YXZ"),e.scale.y=1+.0026*Math.sin(t*2.6)}if(this.feather.visible){const n=1-S(12.81,13.86,t);this.feather.position.copy(Ld(t)),this.feather.rotation.set(-.018+.074*Math.sin(4.37*t)+.65*n,rt(.15,.37,S(13.48,16.74,t))+.03*Math.cos(4.31*t)+n*.53,.011*Math.sin(5.2*t)+.41*n*Math.cos(8.51*t),"YXZ")}}}const I1=s=>s==="rabbit"?6.42:2.92;function pi(s,t,e,i,n){return S(t,e,s)*S(n,i,s)}function Dd({kind:s,start:t},e){const i=e-t;if(s==="rabbit"){const o=i>=4.25?2:i>=1.91?1:0,c=(i-[0,1.91,4.25][o])*[1.07,.91,1.01][o],l=pi(c,0,.44,.71,1.02),h=pi(c,.48,.73,.76,.96),d=pi(c,1.122,1.28,1.334,1.61);return{dip:l,pull:h,gulp:d,contact:pi(c,.27,.455,.657,.858),lift:pi(c,.79,1.13,1.35,1.79),gape:pi(c,.255,.467,.48,.614)+.53*pi(c,1,1.12,1.19,1.37),hold:1-S(5.64,6.29,i),portion:pi(c,.635,.777,1.05,1.27),eaten:(o+S(.68,1.19,c))/3,take:o}}const n=i*(s==="mouse"?1.08:1),a=pi(n,.92,1.14,1.178,1.39),r=pi(n,1.51,1.726,1.83,2.18);return{dip:pi(n,0,.474,.563,.979),pull:0,contact:pi(n,.29,.448,.59,.754),lift:pi(n,.717,1.061,1.882,2.595),gulp:.84*a+r,gape:pi(n,.334,.458,.561,.657)+.76*pi(n,.869,1.018,1.11,1.272)+.62*pi(n,1.411,1.621,1.76,1.94),hold:1-S(.519,.685,n),portion:0,eaten:.49*S(.915,1.293,n)+.125*S(1.234,1.572,n)+.385*S(1.53,1.958,n),take:0}}const Ta={mouse:.032,vole:.043,rabbit:.082},bl=()=>({bank:0,pitch:0,beat:!1,tuck:!1,feet:!1,brake:!1}),ns=.237,F1=1.37,Sl=8.6,er=9.81,N1=.318,U1=1.21;class Or{x=Ot.x;y=Ot.y+ns;z=Ot.z;perch=Ot;mode="perch";heading=0;bank=0;gamma=0;pitch=0;speed=0;vx=0;vy=0;vz=0;stamina=1;phase=.38;beating=0;flare=0;feet=1;spread=0;tuck=0;airTime=0;restTime=0;stall=0;dive=0;load=0;travel=0;high=0;lift=0;drag=0;alpha=0;launchBeat=0;get flying(){return this.mode==="air"}get agl(){return Math.max(0,this.y-De(this.x,this.z))}get groundSpeed(){return Math.hypot(this.vx,this.vz)}setDown(t,e){this.x=t.x,this.z=t.z,this.y=t.y+ns,this.mode=e?"perch":"earth",this.perch=e,this.restTime=0,this.speed=this.vx=this.vy=this.vz=this.alpha=this.stall=this.drag=this.lift=0,this.bank=this.pitch=this.gamma=this.dive=0,this.feet=1,this.tuck=0,this.beating=0,this.flare=0}launch(t=this.heading,e){if(this.flying)return;this.heading=t;const i=!!this.perch&&e!==void 0&&e<-.3;this.speed=i?5.86:this.perch?6.58:5.32,this.gamma=i?j(e*.53,-.44,-.12):this.perch?.105:.53,this.vy=this.speed*Math.sin(this.gamma),this.phase=.69,this.stamina=Math.max(.075,this.stamina-.022),this.beating=i?0:1,this.launchBeat=i?0:this.perch?.54:1.36,this.airTime=0,this.mode="air",this.perch=null}step(t,e,i,n){if(!this.flying)return this.restTime+=t,this.spread=oe(this.spread,0,Sl,t),this.stamina=j(this.stamina+t*.048),!1;this.airTime+=t,this.launchBeat=Math.max(0,this.launchBeat-t);const a=this.launchBeat>0,r=n?.flare??(e.brake?1:0),o=n?.tuck??(e.tuck&&!e.brake?1:0),c=(n?.beat??e.beat)||a,l=e.pitch,h=this.speed,d=F1+this.load+i.wet*.11,u=1-S(.24,1.6,this.agl),f=j(.59+.45*S(.045,.33,this.stamina)-.12*i.wet);this.tuck=oe(this.tuck,o,6.9,t),this.feet=oe(this.feet,(n?.feet??e.feet)||r>.58?1:0,14,t),this.flare=oe(this.flare,r,10,t),this.spread=oe(this.spread,1-this.tuck*.45,12,t);const p=c&&this.tuck<.45?f:0;this.beating=oe(this.beating,p,11,t);const v=this.phase;this.phase=(this.phase+t*(3.42+this.beating*.69+.43*this.flare))%1;const g=this.beating>.19&&v>.8&&this.phase<.2,m=(n?1.148:.935)-.32*this.flare,x=j(n?.bank??e.bank*m,-m,m);this.bank=oe(this.bank,x,this.tuck>.5?3.4:4.5,t);const _=Math.sin(this.bank),b=Math.cos(this.bank),M=.5+.5*Math.cos(this.phase*Vt),T=N1*(1-.53*this.tuck+.09*this.flare),y=.5*U1*h*h*T,w=n?.path??-.102+l*.515+.31*this.beating-.9*this.tuck+.28*this.flare,L=a?Math.max(w,this.airTime<.17?.24:.035):w,E=j(L-this.gamma,-.95,.87),C=d*(er*Math.cos(this.gamma)+h*E*2.38)/Math.max(.51,b),D=d*this.beating*(4.12+M*2.85+2.8*this.flare),U=j((C-D)/Math.max(.25,y),-.32,1.63+.36*this.flare),R=j((C-D-y*1.7)/(d*er));this.stall=oe(this.stall,R,6,t),this.alpha=oe(this.alpha,U*.184-.048,11,t),this.lift=y*U+D;const I=(.071+.016*this.tuck)*(1-.31*u),B=.048-.017*this.tuck+.014*i.wet+.017*this.feet;this.drag=y*(B+I*U**2+this.flare*(.46+.33*this.feet));const z=n?j(1-(h-n.speed)*.33,.12,1):1-.48*S(10,17,h),G=(d*this.beating*(3.48+M*2.16+1.96*j((7-h)/3))*(1-.85*this.flare)*z-this.drag)/d-er*Math.sin(this.gamma),k=(this.lift*b/d-er*Math.cos(this.gamma))/Math.max(h,3.2),q=this.lift*_/(d*Math.max(h,3.9)*Math.max(.46,Math.cos(this.gamma)));this.gamma=j(this.gamma+k*t,-1.29,.89),this.heading=Qt(this.heading+q*t),this.speed=j(this.speed+G*t,2.3,26);const tt=this.speed*Math.cos(this.gamma),at=$e(this.heading);return this.vx=at.x*tt+i.wind.x,this.vz=at.z*tt+i.wind.z,this.vy=this.speed*Math.sin(this.gamma)+i.vertical(this),this.pitch=oe(this.pitch,this.gamma+this.alpha*.56+.58*this.flare,10,t),this.dive=oe(this.dive,S(-.38,-1.07,this.gamma),9,t),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t,this.travel+=t*Math.hypot(this.vx,this.vy,this.vz),this.high=Math.max(this.high,this.agl),this.stamina=j(this.stamina+t*rt(.006,-.018-this.load*.02,this.beating)),g}}function Id(s,t,e){const i=s.feet,n=e*(1-.39*s.flare),a=i*e,r=n*(1-i),o=-.132*(1+.12*n),c=-.021*(1-.306*n);return{y:o*Math.cos(t)-c*Math.sin(t)+.041*r-.023*a,z:o*Math.sin(t)+c*Math.cos(t)-.055*a,angle:-1.19*r+.68*a,length:1-.58*r,width:1-.32*r,depth:1-.64*r}}function wo(s){const t=S(.04,.96,s.spread+.36*s.tuck),e=Id(s,-1.26*t*(1-.39*s.flare),t),i=e.y-.105*e.length*Math.cos(e.angle)+.016*e.depth*Math.sin(e.angle),n=e.z-.105*e.length*Math.sin(e.angle)-.016*e.depth*Math.cos(e.angle),a=Math.sin(s.bank)*i,r=i*Math.cos(s.bank),o=n*Math.cos(s.pitch)+r*Math.sin(s.pitch);return{x:s.x+a*Math.cos(s.heading)-o*Math.sin(s.heading),y:s.y+r*Math.cos(s.pitch)-n*Math.sin(s.pitch),z:s.z+o*Math.cos(s.heading)+a*Math.sin(s.heading)}}const Fd=[...zs.map(s=>({x:s.x,z:s.z,base:s.y,tip:s.y+s.height,radius:s.radius})),...ne.filter(s=>s.kind!=="post").map(s=>{const t=yl(s);return{...t,base:De(t.x,t.z),tip:s.y+(s===Ot?4.67:1.72),radius:s===Ot?.39:.225}})],Yo=new Map,$o=(s,t)=>s+t*1e3;for(const s of Fd){const t=$o(Math.floor(s.x/12),Math.floor(s.z/12)),e=Yo.get(t)??[];e.push(s),Yo.set(t,e)}const hh=new Map;function va(s){const t=Math.floor(s.x/12),e=Math.floor(s.z/12),i=$o(t,e);let n=hh.get(i);if(!n){n=[];for(let a=-1;a<=1;a++)for(let r=-1;r<=1;r++){const o=Yo.get($o(t+a,e+r));o&&n.push(...o)}hh.set(i,n)}return n}class hr{constructor(t,e,i){this.to=t;const n=t.kind==="hunt"?t.point.sound:t.point;this.target={x:n.x,y:t.kind==="hunt"?De(n.x,n.z):t.point.y,z:n.z};const a=t.point,r=At(a,e),o=Math.abs(Qt(Gt(e,a)-e.heading)),c=e.flying?Math.max(5,e.speed*.94+o*e.speed*.53):3.7,l=a.y+ns-e.y,h=l>0?l*(1.83+i.windSpeed*.14):Math.abs(l)*1.23;t.kind==="perch"&&(r<Math.max(c,h)||o>1.43&&e.flying&&r<23)&&this.circle(e,i)}to;age=0;closest=1/0;retries=0;waypoint=null;committed=!1;target;last=1/0;climb=!1;behind=0;get point(){return this.waypoint??this.target}circle(t,e){const i=this.to.point,a=(t.flying&&t.speed>9?t.heading:e.windFrom+Math.PI)+(this.retries%2===0?.37:-.46),r=$e(a),o=j(19+Math.max(0,t.y-i.y)*1.19+t.speed*.46,21,65),c=i.x+r.x*o,l=i.z+r.z*o;this.waypoint={x:c,z:l,y:Math.max(i.y+4,De(c,l)+8)},this.last=1/0,this.committed=!1,this.behind=0}guide(t,e,i){this.age+=t;const n=this.to,a=n.point,r=n.kind==="hunt",o=n.kind==="perch",c=At(e,a);if(r){const Xt=n.point,ve=Xt.mode!=="hidden"&&c<8.7;if(ve||i.time-Xt.heardAt<.6){const ze=$e(Xt.heading),Pe=j(c/Math.max(4,e.groundSpeed),.025,.78),Be=ve?Xt.speed*Pe*.88:0;this.target.x=(ve?Xt.x:Xt.sound.x)+ze.x*Be,this.target.z=(ve?Xt.z:Xt.sound.z)+ze.z*Be,this.target.y=De(this.target.x,this.target.z)}}if(this.waypoint){const Xt=At(e,this.waypoint);Xt<6.7||Xt>this.last+.018&&this.last<14?(this.waypoint=null,this.closest=1/0,this.last=1/0,this.behind=0):this.last=Math.min(this.last,Xt)}const l=this.point,h=At(e,l),d=Gt(e,l),u=$e(d),f=e.vx*u.x+e.vz*u.z,p=!this.waypoint&&n.kind!=="return",v=p&&h<12,g=i.wind.x*Math.cos(d)+i.wind.z*Math.sin(d),m=u.x*i.wind.x+u.z*i.wind.z,x=Math.asin(j(g/Math.max(e.speed*Math.cos(e.gamma),4),-.87,.87));let _=d-x;if(p){this.closest=Math.min(this.closest,h),this.behind=f<-.13?this.behind+t:0;const Xt=this.behind>1.9+3.6*S(17,34,this.closest);o&&(h>this.closest+1.38&&this.closest<7||Xt)&&this.age>1.4&&(this.retries++,this.circle(e,i))}const b=p&&h<(r?5.5:6.4);b&&(this.committed=!0);let M=13,T=0;for(const Xt of va(e)){if(e.y>Xt.tip+.45||Xt.base>e.y+3)continue;const ve=Xt.x-e.x,ze=Xt.z-e.z,Pe=u.x*ve+u.z*ze;if(Pe<=0||Pe>=M||Pe>h-.76)continue;const Be=ve*u.z-ze*u.x,W=Xt.radius+.98;if(Math.abs(Be)>W)continue;T=(Be>=0?1:-1)*Math.atan2(W-Math.abs(Be)+.43,Math.max(1,Pe-1.4)),M=Pe}_+=T;const y=Qt(_-e.heading),w=j(y*(h<5?5.26:3.38),-2.1,2.1),L=Math.atan2(w*Math.max(e.speed,4)*Math.max(.51,Math.cos(e.gamma)),9.81)+.18*y,E=Math.abs(y),C=S(.35,1.58,E),D=l.y+ns,U=e.agl,R=Math.min(h,Math.max(3,Math.min(11,e.speed*1.15))),B=De(e.x+u.x*R,e.z+u.z*R)+Math.min(5.2,Math.max(0,h-R)*.31),z=p?D+S(11,56,h)*6.4:D+2,O=Math.max(B,z),k=(v?D:Math.max(D,O))-e.y,q=j(Math.max(2,f,e.speed*.44+m*.57),1.7,23),tt=Math.max(.16,h/q),at=k/tt,X=j((at-e.vy)*.38/Math.max(tt,.32),-3.9,3.9),nt=i.vertical(e),ut=at+X-nt;let lt=Math.asin(j(ut/Math.max(3,e.speed),-.89,.69));if(!v){const Xt=j((B-e.y)/Math.max(R,3),-.94,.63);lt=Math.max(lt,Xt)}C>.01&&!b&&(lt=rt(lt,j((Math.max(D+2,B)-e.y)*.15,-.18,.5),C));const ct=k>1.1&&lt>.18,dt=Math.hypot(Math.max(0,2.54-m),g),wt=o?j(dt,5.2,8.87):5.92,ht=j(9.35+Math.max(0,-m)*.63,8.5,13.3),Rt=p?rt(wt,ht,S(.7,r?8:14,h)):ht+1,Dt=j((e.speed-Rt)*.116),Pt=o?S(7.2,1.25,h):S(4.8,.25,h),zt=p&&h<(r?4.35:4.04),qt=o?.54-.34*S(5.2,7.1,dt)*S(4.4,1.85,f):.38,Zt=j(Dt*(1-.64*C)+Pt*qt,0,.89);this.climb?this.climb=e.speed<Rt+.27||lt>.04:this.climb=e.speed<Rt-1.3&&lt>-.31||lt>.161;const se=(this.climb||ct||e.stall>.18||U<1.4&&!b||C>.48&&e.speed<9.8)&&!(r&&lt<-.09&&e.speed>5.28);return{bank:L,path:j(lt,-1.05,.75),beat:se,flare:p?Zt:Dt*.6,tuck:lt<-.72&&h>9?.46:0,feet:zt,speed:Rt}}}const k1=["solitary","calling","reply","duet","follow","lead","paired"],tn={...Ot,...zr[0][0],name:"Upper fork"},To=ne[3],dh=7.5,uh=8.5,fh={x:47,z:-69},ir=bl();function Nd(s,t,e,i,n,a=0){const r=t.wind.x*Math.cos(e)+t.wind.z*Math.sin(e),o=Math.asin(j(r/Math.max(6.7,s.speed),-.61,.61)),c=Qt(e-o-s.heading),l=Math.atan(Math.max(6,s.speed)/9.81*(a+1.91*c)),h=j((i-s.y)*.109,-.37,.268),d=s.speed<n+(s.beating>.39?.76:-.63)+.83*h||s.agl<2.26;return{bank:j(l,-.993,.993),path:h,speed:n,beat:d,flare:j((s.speed-n-1.42)*.08,0,.28),feet:!1,tuck:0}}function nr(s,t,e){const i=At(s,fh),n=Math.PI/2-Math.atan((i-32)/20),a=Gt(s,fh)-rt(Math.asin(Math.min(1,32/Math.max(32,i))),n,S(65,35,i)),r=13.4+1.87*Math.sin(s.z*.056)+1.24*Math.sin(s.x*.061);return Nd(s,t,a,r,e,S(62,33,i)*s.groundSpeed/32)}function ph(s,t,e,i,n,a){const r=t.groundSpeed>3?Math.atan2(t.vx,-t.vz):t.heading,o=$e(r),c=$e(r+Math.PI/2),l=t.x-s.x,h=t.z-s.z,d=l*o.x+h*o.z-n,u=l*c.x+h*c.z+i,f=Math.tan(t.bank)*9.81/Math.max(7,t.speed),p=Math.hypot(l,h),v=f*t.speed*Math.cos(r-t.heading)/Math.max(t.groundSpeed,3),g=(t.vx-s.vx)*c.x+(t.vz-s.vz)*c.z-v*(d+n),m=j(g*.31,-2,2)*S(8,3,p),x=r+Math.atan2(u+m+.21*f*d,Math.max(4.7,d+.4)),_=Gt(s,{x:t.x+t.vx*1.04,z:t.z+t.vz*1.04}),b=S(22,6.4,p),M=_+Qt(x-_)*b,T=rt(13.52,j(t.speed-f*i+.96*d,7.33,14.03),b),y=Math.max(De(s.x,s.z)+2.69,t.y+a+t.vy*.86+(1-b)*2.6+S(2.4,.98,p)*1.4);return Nd(s,e,M,y,T,f*b)}function Er(s,t,e=s.t){const i=e-2.72-1.14*t,a=(t===1?-1:1)*(i*7.78+1.18),r=$e(s.h),o=$e(s.h+Math.PI/2),c=Math.max(0,e-4),l=2.16-1.17*i+.61*Math.sin(2*i)-c*c,h=s.retreat>0?S(0,2.78,s.retreat):0,d=s.start.x+s.vx*e+r.x*l+o.x*a,u=s.start.z+s.vz*e+r.z*l+o.z*a;return{x:d,z:u,y:Math.max(De(d,u)+1.21,s.start.y+s.vy*Math.min(e,4.5)+.58-(s.vy<-.4?.112:0)*Math.min(22,e*e)+Math.min(14,i*i*1.33)+h*9)}}class Ud{chapter="solitary";full=.32;meals=0;heard=-100;followed=0;led=0;launched=-100;paired=-100;joined=-100;shown=!1;wingmate=new Or;assisted=!1;attack=null;nextAttack=1.4;nextCall=1/0;nextVisitor=79;homeward=null;lastPass=0;loop=!1;lastReply=-100;landed=-100;followAt=1/0;constructor(){this.wingmate.setDown(tn,tn),this.wingmate.heading=1.62}get found(){return this.chapter!=="solitary"&&this.chapter!=="calling"}get ready(){return this.chapter==="duet"||this.inFlight}get inFlight(){return this.chapter==="follow"||this.chapter==="lead"||this.chapter==="paired"}get trade(){return this.chapter==="follow"&&this.followed>=dh}get close(){return this.wingmate.perch===tn}get settled(){return this.chapter==="paired"&&this.close}get low(){return this.full<.23}get condition(){return this.full<.11?"Weak":this.full<.39?"Hungry":this.full<.66?"Resting":"Fed"}eat(t,e){this.meals++,this.full=j(this.full+{mouse:.53,vole:.71,rabbit:.94}[e]),this.chapter==="solitary"&&(this.chapter="calling",this.nextCall=t.air.time+4.2)}answer(t,e){const i=t.air.time;if(this.chapter==="solitary"){e("rival",ne[9],.56);return}this.heard=i,e("answer",this.wingmate,1.21),this.found?this.chapter==="reply"&&t.home&&(this.chapter="duet",t.note("We called to each other from the same tree"),t.say("She turns toward the river",3.28)):(this.chapter="reply",t.note("A higher voice answered from the fork of the nest tree"),t.say(t.home?"A female in the fork above":"A higher voice answers from the nest tree",4.15))}call(t){if(this.chapter==="calling"&&(this.nextCall=t.air.time+27),this.attack&&(this.attack.retreat=.001),this.trade&&t.bird.flying&&this.wingmate.flying&&si(t.bird,this.wingmate)<17){this.chapter="lead",this.joined=t.air.time,t.note("She came alongside when I called");return}}takeWing(t,e){if(!this.ready||!t.home&&this.chapter==="duet"||t.carry)return!1;t.abort(),t.listen(!1),this.chapter==="duet"&&(this.chapter="follow");const i=this.wingmate;return this.followAt=e&&t.home&&!i.flying?t.air.time+.354:1/0,!t.bird.flying&&this.followAt===1/0&&t.launch(t.home?.49:Gt(t.bird,i)),i.flying||(this.chapter==="lead"&&(this.joined=t.air.time),i.launch(.056),i.phase=.34,this.launched=t.air.time,this.homeward=null),this.assisted=e,!0}guide(t,e){if(!this.assisted||!this.wingmate.flying)return;const i=t.bird;if(t.guide||e&&i.airTime>.32){this.assisted=!1;return}return this.chapter==="follow"?ph(i,this.wingmate,t.air,2.65,2.96,.27):nr(i,t.air,10.51)}land(t,e,i){const n=this.wingmate;this.homeward??=new hr({kind:"perch",point:tn},n,t.air);const a=this.homeward.guide(e,n,t.air);if(t.bird.flying&&t.approaching===Ot){const r=At(n,tn)-At(t.bird,Ot),o=j(t.bird.speed+(r-4.25)*.67,5.91,10.1);a.speed=Math.min(a.speed,o),n.speed>o-.16&&(a.beat=!1),a.flare=Math.max(a.flare,j(.16+(n.speed-o)*.19,0,.62))}n.step(e,ir,t.air,a)&&i("youngWing",n,.72),At(n,tn)<.62&&Math.abs(n.y-tn.y-ns)<.45&&n.speed<10.81&&(n.setDown(tn,tn),this.homeward=null,this.landed=t.air.time,this.assisted=!1,i("bough",n,.44),this.chapter==="paired"&&t.note("We settled together in the fork"))}fly(t,e,i){const n=this.wingmate,a=t.bird,r=t.air.time;if(this.followAt!==1/0){if(this.assisted&&t.home&&r<this.followAt){n.step(e,ir,t.air,nr(n,t.air,10.72))&&i("youngWing",n,.91);return}this.followAt=1/0,this.assisted&&t.home&&t.launch(.49)}if(!n.flying){n.step(e,ir,t.air),t.home&&this.settled&&r-this.landed>1.2&&r-this.landed<1.2+e&&i("answer",n,.62);return}if(a.flying||(this.assisted=!1),t.home||t.approaching===Ot&&(At(a,Ot)<21||At(n,Ot)<23)){this.land(t,e,i);return}this.homeward=null;const c=si(n,a),l=Math.abs(Qt(n.heading-a.heading));(c>28||!a.flying)&&(this.loop=!0),c<11&&a.flying&&(this.loop=!1);const h=r-this.launched,d=this.chapter!=="follow",u=S(0,2.87,r-this.joined),f=t.approaching===Ot,p=f?1.09+2.86*S(63,22,At(a,Ot)):rt(-2.92,.26,u)+.78*Math.sin(h*.57),v=f?1.24+2.07*S(.26,.77,Math.abs(a.bank))+1.3*S(3.26,1.75,c):rt(-.3,.34,u)+.47*Math.sin(h*.88),g=a.flying?d||this.loop||f?ph(n,a,t.air,-2.59-.38*Math.sin(r*.84),p,v):nr(n,t.air,h<1.76?10.72:10.07+.62*Math.sin(.43*h)):nr(n,t.air,9.8);if(n.step(e,ir,t.air,g)&&i("youngWing",n,.68),a.flying&&!t.guide&&c>1.37&&c<12&&l<.67&&Math.abs(n.speed-a.speed)<4.71&&h>.86){if(this.chapter==="follow"&&!this.trade)this.followed=Math.min(dh,this.followed+e),this.trade&&(t.note("I held her course across the river bend"),this.heard=r,i("answer",n,.71));else if(this.chapter==="lead"&&c<8.5){const x=this.led;this.led=Math.min(uh,this.led+e),x<4.59&&this.led>=4.59&&i("bond",a,1),this.led>=uh&&(this.chapter="paired",this.paired=r,t.note("We flew wing to wing above the valley"))}}c>19&&r-this.lastReply>11&&r-this.heard>8&&(this.lastReply=this.heard=r,i("answer",n,.84))}visitors(t,e,i){const n=t.air,a=t.bird,r=n.time;if(!t.encounters.enabled||this.ready||n.skipping){this.attack=null;return}!this.attack&&r>=this.nextAttack&&a.flying&&a.agl>3&&!t.carry&&!t.listening&&t.guide?.to.kind!=="hunt"&&n.night<.54&&(this.attack={t:0,h:a.heading,start:{x:a.x,y:a.y,z:a.z},vx:a.vx,vy:j(a.vy,-1.95,1.5),vz:a.vz,retreat:0},this.lastPass=0,this.nextAttack=r+132,t.note("Crows mobbed me over the meadow"),t.say("Crows overhead",2.26));const o=this.attack;if(o){if(o.t+=e,o.retreat&&(o.retreat+=e),o.t>7.8||o.retreat>3.1){this.attack=null;return}this.lastPass<3&&o.t>.54+this.lastPass*1.14&&(i("caw",Er(o,this.lastPass),.62),this.lastPass++);for(let c=0;c<3;c++){const l=2.72+c*1.14;o.t>=l&&o.t<l+e&&si(Er(o,c),a)<5.9&&(i("flutter",a,.51),a.stamina=j(a.stamina-.061),t.startle=.37)}}r>this.nextVisitor&&a.flying&&!t.guide&&!this.attack&&(i("rival",ne[9],.58),this.nextVisitor=r+107)}step(t,e,i,n){const a=t.bird,r=t.air.time,o=this.low;this.full=j(this.full-i*.021-e*(a.flying?39e-5+.00127*a.beating:19e-5)),!o&&this.low&&t.say("Hunger is wearing you down",3),this.low&&(a.stamina=Math.min(a.stamina,.24+this.full*3.31)),!t.brood.clutch&&(this.visitors(t,e,n),this.chapter==="calling"&&r>this.nextCall&&!t.listening&&!t.guide&&(this.nextCall=r+27,n("rival",ne[9],.55),this.shown||(t.note("A low hoot carries from the ridge"),t.say("A distant owl is calling",3.2),this.shown=!0)),this.found&&this.fly(t,e,n))}}const Ge={vole:{name:"Meadow vole",mass:.048,length:.137,earshot:29,run:1.72},mouse:{name:"Deer mouse",mass:.023,length:.094,earshot:23,run:2.06},rabbit:{name:"Young cottontail",mass:.284,length:.281,earshot:44,run:3.95}};function Eo(s,t){return Fi(s,t)>.14&&Math.hypot(s,t)<208&&ne.every(e=>At({x:s,z:t},e)>2.9)}class z1{animals=[];rand=be(682991);tick=0;constructor(){this.add("vole",1.94,-19.8,.2),this.add("mouse",-11.2,-11.1,1.4),this.add("rabbit",16.2,-23.8,3.4),this.add("vole",10.7,-6.3,5.2),this.add("vole",-3.4,17,2.6),this.add("mouse",-7.8,-34.5,4.2);for(const t of ne.slice(1))for(let e=0;e<4;e++){const i=this.rand()*Vt,n=8+this.rand()*15,a=t.x+Math.sin(i)*n,r=t.z+Math.cos(i)*n;Eo(a,r)&&this.add(this.choose(a,r),a,r,.5+this.rand()*7)}for(let t=0;t<185;t++){const e=this.rand()*392-196,i=this.rand()*392-196;!Eo(e,i)||Math.hypot(e,i)<31||this.animals.some(n=>At(n,{x:e,z:i})<5)||this.add(this.choose(e,i),e,i,.4+this.rand()*7)}}choose(t,e){const i=this.rand();return i<.18?"rabbit":i<.43+.34*Un(t,e)?"mouse":"vole"}add(t,e,i,n){const a=Vt*this.rand(),r=2.85+this.rand()*3.3;let o={x:e+Math.sin(a)*r,z:i+Math.cos(a)*r};Eo(o.x,o.z)||(o={x:e,z:i});const c={...Zi(e,i),id:this.animals.length,species:t,den:o,mode:"forage",heading:this.rand()*Vt,speed:0,until:.5+this.rand(),stride:this.rand(),nextNoise:n,heardAt:-100,sound:{x:e,z:i},volume:0,alarm:0,steps:0};this.animals.push(c)}take(t,e){t.mode="hidden",t.until=e+54+this.rand()*68,t.heardAt=-100,t.alarm=0,t.x=t.den.x,t.z=t.den.z,t.y=De(t.x,t.z)}scatter(t,e,i){t.mode="startle",t.until=i+(t.species==="rabbit"?.19:.27)+this.rand()*.21,t.heading=Gt(e,t)+.84*(this.rand()-.5),t.speed=0}step(t,e,i,n){const a=e.time;this.tick++;for(const r of this.animals){const o=r.x-i.x,c=r.z-i.z,l=o*o+c*c<3364;if(!l&&this.tick%18!==r.id%18)continue;const h=l?t:t*18,d=Ge[r.species],u=r.species==="rabbit",f=Math.hypot(o,c);if(r.mode==="hidden"){a>r.until&&f>3.3&&(r.mode="forage",r.until=a+.65+this.rand(),r.nextNoise=a+.23);continue}if(l&&f<16&&r.mode!=="running"&&r.mode!=="startle"){const g=Math.hypot(f,i.y-r.y),m=i.beating*(1-.44*e.rain),x=(u?1.29:1)*(.88+.28*e.sunlight),_=(i.flying?2.64+m*8.6+.053*i.speed:i.perch?2.25:5.1)*x,b=S(_,_*.25,g);r.alarm=j(r.alarm+h*(b*(3.1+m*3.4)-(1-b)*.84)),r.alarm>.56&&this.scatter(r,i,a)}if(a>=r.until)if(r.mode==="startle")r.mode="running",r.until=a+1.07+this.rand()*1.48,r.nextNoise=a;else if(r.mode==="running"){r.mode="hidden",r.until=a+5.4+this.rand()*8.4,r.alarm=0,r.speed=0,r.heardAt=-100;continue}else r.mode==="forage"?(r.mode="still",r.until=a+.36+this.rand()*(2.7+e.rain*2),r.steps>8&&this.rand()<.19+.06*e.rain+.11*(1-e.night-e.dusk)&&(r.mode="hidden",r.until=a+3+this.rand()*12,r.steps=0,r.heardAt=-100)):(r.mode="forage",r.until=a+.32+this.rand()*1.12,r.heading=At(r,r.den)>7.2?Gt(r,r.den):r.heading+(this.rand()-.5)*3.87,r.steps++);const p=r.mode==="running",v=p?d.run:r.mode==="forage"?u?.47:.252:0;if(r.speed+=(v-r.speed)*(1-Math.exp(-h*(p?13:7))),r.speed>.007){const g=$e(r.heading),m=r.speed*h,x=r.x+g.x*m,_=r.z+g.z*m,b=Fi(x,_);b<.12||x*x+_*_>44521?(r.heading=Qt(r.heading+2.07),r.speed*=.31):(r.x=x,r.z=_,r.y=b,r.stride=(r.stride+m/(u?.61:.19))%1)}r.mode!=="hidden"&&a>r.nextNoise&&(r.speed>.04||r.mode==="still")&&(r.nextNoise=a+(p?.25+.21*this.rand():1.46+this.rand()*3.85),l&&(r.heardAt=a,r.sound={x:r.x,z:r.z},r.volume=j((p?1.36:r.mode==="still"?.48:.96)*(.83+.44*_l(r.x,r.z)),.31,1.3),this.audibility(i,r,e)>.018&&n({x:r.x,y:r.y,z:r.z,volume:r.volume,species:r.species})))}}audibility(t,e,i){if(e.mode==="hidden")return 0;const n=Ge[e.species].earshot*(1-.37*i.rain)*(1-.034*i.windSpeed),a=Math.hypot(At(t,e),t.y-e.y);return S(n*1.24,n*.15,a)*e.volume*(1-.41*t.beating)}heard(t,e,i){const n=[];for(const a of this.animals){const r=e.time-a.heardAt;if(r>6.6)continue;const o=this.audibility(t,a,e);if(o<.016)continue;const c=Math.abs(Qt(Gt(t,a.sound)-i)),l=o*(.21+.79*S(2.7,.15,c))*(1-.52*r/6.6);n.push({p:a,score:l})}return n.sort((a,r)=>r.score-a.score).map(a=>a.p)}}const da=4.42,Bs=34,kd=41,zd=49,Os=61,wl=68,xa=80,Bd=96,ce=126,B1=.67,ta=.91,Od=.05,Ye=["elder","younger"],Ls=[{day:0,name:"Pale down",event:"is covered in pale down",next:"Small tufts will show above the eyes."},{day:23,name:"Ear tufts",event:"has two small tufts above the eyes",next:"Look for a dark rim around the face."},{day:26,name:"Facial disc",event:"has a darker outline around the face",next:"Soon the young will stand at the nest rim."},{day:30,name:"Nest rim",event:"can stand at the rim of the nest",next:"The next step is out onto a branch."},{day:Bs,name:"Branching",event:"can climb onto the nearest branch",next:"Watch for the first wing exercises."},{day:kd,name:"Wingbeats",event:"is ready to exercise its wings",next:"Short hops will become practice pounces."},{day:zd,name:"Practice pounces",event:"can pounce on a loose stick",next:"The first flight will only cross the fork."},{day:Os,name:"First flight",event:"can fly between branches",next:"Watch the upper fork of the nest tree."},{day:wl,name:"Following",event:"can follow you to other trees",next:"Listen for begging calls when you have a catch."},{day:xa,name:"Learning to hunt",event:"is ready to chase live prey",next:"Practice helps the young find their own food."},{day:Bd,name:"Hunting alone",event:"is ready to hunt without help",next:"Stay on its branch and watch for a dive into the grass."},{day:113,name:"Longer flights",event:"can travel farther from home",next:"Soon the young will leave the valley."},{day:ce,name:"Independence",event:"has left the valley",next:"This owl now hunts on its own."}];function ya(s){let t=Ls.length-1;for(;t&&s<Ls[t].day;)t--;return t}const Ar=s=>Ls[ya(s)],Tl=s=>s<Bs?"Nestling":s<Os?"Brancher":s<ce?"Fledgling":"Independent",O1=s=>s.full>B1?"Fed":s.full>.27?"Resting":s.full>Od?"Hungry":"Starving",Rr=s=>s>=1?"fed":s>0?"partly fed":"not yet fed",G1=s=>s.strength>.75?"Strong":s.strength>.4?"Thin":"Weak",H1=s=>j((s.full-Od)/.3)*(.4+.6*s.strength),mh=s=>rt(.092,.143,S(27,62,s.age)),V1=(s,t)=>j((s.age-xa)/(ce-xa)*(1+Math.min(4,t)*.08)),Ao=(s,t=0)=>24*.029*(1-V1(s,t)),W1=["opening","hatch","siblings","loss"],El=[22,20];class X1{empty=!1;clutch=null;get attended(){return this.clutch?.aloneSince===null}get hatched(){return this.empty?0:this.clutch?.hatched??2}incubate(){this.empty=!1,this.clutch={hatched:0,aloneSince:null,pending:"opening"},this.young.forEach(t=>{t.age=0,t.full=.46})}young=El.map((t,e)=>({age:t,full:e?.37:.29,feeds:0,behind:0,strength:1}));tonight=[0,0];sites=[0,0];catches=[0,0];wildMeals=[0,0];startled=[0,0];dawns=[];fast=!0;cache=0;served=0;meals=0;recipient=-1;serving=0;servingPrey=null;cachedBefore=0;servingSite=0;shared=!1;nextBeg=8.2;get hunger(){return 1-Math.min(...this.young.map(t=>t.full))}get mealProgress(){return this.serving>0?1-this.serving/da:0}get mature(){return this.empty||this.young.every(t=>t.age>=ce)}get loneDependent(){const t=this.young[0].age<ce,e=this.young[1].age<ce;return t===e?-1:t?0:1}get atNest(){return!this.empty&&this.young.some((t,e)=>!this.sites[e]&&t.age<ce)}get fed(){return this.tonight.map(t=>t>=1)}get satisfied(){return this.tonight.every(t=>t>=1)}firstLight(t){const e=this.fed;if(this.clutch&&this.attended){const i=this.clutch;if(i.hatched<2)i.hatched===1&&(this.young[0].age=this.fast?2:1),i.hatched++,i.pending=i.hatched===1?"hatch":"siblings";else for(const n of this.young){const a=this.fast?e[0]?8:6:1;n.age+=a,n.strength=j(n.strength+(e[0]?.12:-.065)),this.fast&&(n.behind+=8-a)}}else this.fast&&this.young.forEach((i,n)=>{if(i.age>=ce)return;const a=5*this.tonight[n]*(.4+.6*i.strength);i.age=Math.min(ce,i.age+a),i.behind+=5-a,i.age===ce&&this.leave(n)});return this.dawns.push({night:t,fed:e,ages:this.young.map(i=>i.age),strength:this.young.map(i=>i.strength),...this.attended?{hatched:this.hatched}:{}}),this.dawns.length>160&&this.dawns.splice(1,1),e}leave(t){this.young[t].full=1,this.tonight[t]=1,this.startled[t]=0}step(t,e,i=!0){if(!this.empty){this.serving=Math.max(0,this.serving-e);for(let n=0;n<2;n++)this.startled[n]=Math.max(0,this.startled[n]-e);for(let n=t;n>0;n-=.25)this.grow(Math.min(.25,n),i)}}grow(t,e){if(this.attended){for(let i=0;i<this.hatched;i++){const n=this.young[i];n.full=j(n.full-t*.023)}return}if(this.young.forEach((i,n)=>{if(i.age>=ce)return this.leave(n);i.full=j(i.full-t/24*Ao(i,this.catches[n]));const a=H1(i);i.age=Math.min(ce,i.age+t/24*a),i.behind+=t/24*(1-a),i.strength=j(i.strength+t*(i.full<.1?-.022:i.full>.5?.012:0)),i.age===ce?this.leave(n):i.full>ta&&(this.tonight[n]=1)}),e&&this.cache>0&&!this.serving){const i=this.waitingAt(0);i>=0&&this.young[i].full<.32&&this.feed(null)}}dusk(){if(this.attended){this.tonight=[0,0],this.clutch&&this.young[1].age>=16&&(this.clutch.pending="loss");return}this.tonight=this.young.map((t,e)=>t.age>=ce||t.full>ta||!Ao(t,this.catches[e])?1:0)}waitingAt(t){if(this.empty||this.attended)return-1;let e=-1;for(let i=0;i<2;i++){const n=this.young[i];this.sites[i]!==t||n.age>=ce||this.startled[i]||(e<0||n.full<this.young[e].full)&&(e=i)}return e}eat(t,e){const i=this.young[t],n=Math.min(1-i.full,e/mh(i));i.full=j(i.full+n),i.feeds++;const a=Ao(i,this.catches[t]);return this.tonight[t]=i.full>ta||!a?1:Math.min(1,this.tonight[t]+n/a),e-n*mh(i)}forage(t,e){this.wildMeals[t]++,this.eat(t,Ge[e].mass)}feed(t,e=0){if(!t&&(!this.cache||e!==0))return!1;if(this.attended){if(e!==0)return!1;this.servingSite=0,this.cachedBefore=this.cache,this.recipient=-1,this.servingPrey=t,this.serving=da,this.shared=this.hatched===2,t?this.served++:this.cache--,this.satisfied&&t&&this.cache++,t==="rabbit"&&this.cache++,this.hatched&&this.meals++;for(let c=0;c<this.hatched;c++)this.young[c].full=1,this.young[c].feeds++;return this.tonight=[1,1],!0}const i=this.waitingAt(e),n=i<0||this.young[i].full>ta;if(n&&(e!==0||!t))return!1;const a=t?Ge[t].mass:.042;if(this.cachedBefore=this.cache,t?this.served++:this.cache--,this.recipient=n?-1:i,this.servingPrey=t,this.servingSite=e,this.serving=da,this.shared=!1,n)return this.cache+=Math.max(1,Math.round(a/.053)),!0;let r=this.eat(i,a);this.meals++;const o=1-i;return r>.009&&this.sites[o]===e&&this.young[o].age<ce&&!this.startled[o]&&this.young[o].full<=ta&&(r=this.eat(o,r),this.shared=!0),e===0&&(this.cache+=Math.max(0,Math.round(r/.052))),!0}}const q1=["raccoon","crows","fox","rival"],Gr={raccoon:"Claws on the nest tree",crows:"Crows over the nest",fox:"An owlet on the ground",rival:"An unfamiliar hoot"},In=Zi(-1.24,.713),As=Zi(.98,2.38),Ds=ne[1],Hr={raccoon:11,crows:9,fox:14,rival:12},Vr={raccoon:67,crows:49,fox:76,rival:63};function Y1(s){return s.escape>0||s.guard>=Hr[s.kind]}const $1=s=>j(Math.max(s.guard/Hr.fox,s.time/Vr.fox));function Gd(s){const t=j((s.time-s.escape)/Vr.raccoon),e=.21+.27*S(0,.16,t)+.52*t,n=(e-.006*Math.sin(e*Vt*16))*(1-S(0,6.4,s.escape)),a=1-n;return{x:-1.241-.113*a,y:rt(In.y+.42,Ot.y-.08,n)+.018*Math.sin(63*n),z:.351+.284*a}}function Cr(s){const t=j((s.time-s.escape)/Vr.fox),e=S(0,.076,t)*.57+t*.43,i=S(0,5,s.escape),n=rt(4.72,.95,e)+i*15;return Zi(n,1.48+.38*Math.sin(e*5.63)+4.3*i)}function Ko(s,t=0){const e=s.time*(1.47+t*.088)+t*Vt/3,i=3.51+t*.51+1.03*Math.sin(e*.58+t),n=S(0,5.8,s.escape);return{x:.39+Math.sin(e)*i+(t-1.3)*n*18,z:-.48+Math.cos(e)*i-n*26,y:Ot.y+2.44+.83*Math.sin(e+.3)-.99*Math.cos(e*2)+n*11}}function Is(s){if(s.kind==="raccoon")return Gd(s);if(s.kind==="fox")return Cr(s);if(s.kind==="crows")return Ko(s);const t=S(0,6,s.escape);return{x:Ds.x+t*27,z:Ds.z-t*36,y:Ds.y+.24+t*12}}function Pr(s){return s.kind==="fox"?As:s.kind==="crows"?li:Is(s)}function K1(s,t,e){if(t.attended)return s===3&&e!==s?{kind:"raccoon",child:0,hour:20.17}:null;const i=t.clutch?.aloneSince??0;if(s-=i,e=Math.max(0,e-i),s<2||s-e<2||t.mature||!t.served)return null;const n=be(62347+s*7927),a=t.young.findIndex((h,d)=>h.age<ce&&!t.sites[d]),r=[1,0].find(h=>t.young[h].age>=Bs&&t.young[h].age<Os&&!t.sites[h])??-1,o=r>=0?.68:a>=0?.36:.19;if(s!==2&&!(r>=0&&(s===4||s===6))&&s-e<(a>=0?4:6)&&n()>=o)return null;const c=a<0?"rival":s===2?"raccoon":r>=0&&s!==6&&(s===4||n()<.44)?"fox":s===6||n()<.57?"crows":n()<.67?"raccoon":"rival",l=c==="crows"?5.01:19.68+n()*1.83;return{kind:c,child:c==="fox"?r:Math.max(0,a),hour:l}}class Z1{active=null;enabled=!0;last=0;nextNoise=0;checked=-1;due=null;get alert(){return this.active&&!this.active.escape?this.active:null}begin(t,e,i){this.last=t.nights+1,this.nextNoise=0,this.active={kind:e,child:i,time:0,guard:0,escape:0,safe:!1},t.air.stop(),t.note(Gr[e])}end(t,e){const i=this.active;i.safe=e,i.escape=.001;const n=t.brood,a=n.young[i.child];let r="";if(e)r={raccoon:"The raccoon backed down the trunk",crows:"The crows broke away",fox:"The "+Ye[i.child]+" owlet climbed back to safety",rival:"The other owl turned away"}[i.kind];else if(i.kind==="raccoon"&&n.cache){const o=Math.min(2,n.cache);n.cache-=o,r="The raccoon took "+(o===1?"one cached portion":"two cached portions")}else a.strength=j(a.strength-(i.kind==="fox"?.17:.1)),n.startled[i.child]=22,r="The "+Ye[i.child]+" owlet is shaken and needs time to settle";t.note(r),t.hints&&t.say(r,4.6)}step(t,e,i,n,a){if(!this.enabled){this.active=null;return}const r=t.air,o=t.nights+1;if(!this.active&&this.last!==o&&t.brood.served&&!t.brood.mature){this.checked!==o&&(this.checked=o,this.due=K1(o,t.brood,this.last));const f=this.due;if(f){const p=(f.hour-i+24)%24;p>0&&p<=n&&!t.practice&&(f.kind==="rival"||!t.brood.sites[f.child])&&this.begin(t,f.kind,f.child)}}const c=this.active;if(!c)return;if(c.time+=e,c.escape){c.escape+=e,c.escape>6.5&&(this.active=null);return}r.stop();const l=si(t.bird,Ot)<8,h=t.brood.attended||l||c.kind==="rival"&&si(t.bird,Ds)<14,d=t.sinceCall>=.09&&t.sinceCall<1.894&&(h||c.kind==="rival"),u=c.kind==="fox"?1:d?9:1;if(c.guard=j(c.guard+e*(h||d?u:c.kind==="fox"?0:-.45),0,Hr[c.kind]),c.time>=this.nextNoise){const f=Is(c);a({raccoon:"claws",crows:"caw",fox:"alarm",rival:"rival"}[c.kind],c.kind==="fox"?As:f,1),(c.kind==="raccoon"||c.kind==="crows")&&a("alarm",li,.96),this.nextNoise=c.time+(c.kind==="rival"?6.2:c.kind==="crows"?1.42:3.7)+Math.sin(4.92*c.time)*.32}Y1(c)||t.brood.mature?this.end(t,!0):c.time>=Vr[c.kind]&&this.end(t,!1)}}class j1{points=[];lengths=[0];length=0;constructor(t,e,i,n=!1){const a=At(t,e),r=$e(Gt(t,e)),o=Math.ceil(a/.14),c=i*Math.min(5.6,a*.078),l=Array.from({length:o+1},(f,p)=>Math.sin(Math.PI*p/o)*c),h=n?Math.min(.84,.045*a):Math.min(17,3+a*.11),d=f=>{const p=f/o;return{x:rt(t.x,e.x,p)-r.z*l[f],z:rt(t.z,e.z,p)+r.x*l[f],y:rt(t.y,e.y,p)+h*Math.sin(p*Math.PI)}},u=new Set;for(let f=0;f<=o;f+=31)for(const p of va(d(f)))u.add(p);for(const f of u){const p=f.x-t.x,v=f.z-t.z,g=p*r.x+v*r.z,m=v*r.x-p*r.z,x=Math.min(g,a-g),_=f.radius+rt(.287,1.42,S(.7,9,x)),b=Math.max(1,Math.floor((g-_)*o/a)),M=Math.min(o-1,Math.ceil((g+_)*o/a));if(b>M||Math.abs(m)>Math.abs(c)+_+2)continue;const T=3.4+2.5*_,y=j(g,.74,a-.74),w=D=>S(1,0,Math.abs(D-y)/T)*(1-j(1-D/Math.min(y,T))**2)*(1-j(1-(a-D)/Math.min(a-y,T))**2);let L=0,E=0;for(let D=b;D<=M;D++){const U=a*D/o;if(Math.abs(U-g)>_||d(D).y>f.tip+.48)continue;const R=Math.sqrt(Math.max(0,_**2-(U-g)**2)),I=w(U);L=Math.max(L,(m+R-l[D])/I),E=Math.max(E,(l[D]-m+R)/I)}if(!E||!L)continue;const C=E<L?-E:L;for(let D=Math.max(1,Math.floor((y-T)*o/a));D<Math.min(o,(y+T)*o/a);D++)l[D]+=C*w(a*D/o)}for(let f=0;f<=o;f++){const p=d(f);p.y=Math.max(p.y,De(p.x,p.z)+Math.min(1.36,f*a/o*(n?.38:1),(o-f)*a/o*(n?.22:1))),this.points.push(p),f&&(this.length+=si(this.points[f-1],p),this.lengths.push(this.length))}}at(t){if(t<=0)return this.points[0];let e=0,i=this.points.length-1;if(t>=this.length)return this.points[i];for(;i-e>1;){const o=i+e>>1;this.lengths[o]<t?e=o:i=o}const n=this.points[e],a=this.points[i],r=(t-this.lengths[e])/(this.lengths[i]-this.lengths[e]);return{x:rt(n.x,a.x,r),y:rt(n.y,a.y,r),z:rt(n.z,a.z,r)}}sample(t){const e=this.length*t,i=this.at(e),n=this.at(e-.63),a=this.at(e+.63),r=Qt(Gt(i,this.at(e+2.84))-Gt(this.at(e-1.16),i));return{p:i,heading:Gt(n,a),pitch:Math.atan2(a.y-n.y,At(n,a)),bank:j(r*1.7,-.69,.69)}}}const Zo=[2,5,3,7,9,11,8,13,15];function Fn(s){return{x:s.x-.52*Math.cos(s.angle),y:s.y-.035,z:s.z-.52*Math.sin(s.angle)}}const Hd=(s,t)=>(.515-t*.021+.227*S(18,39,s.age)+.194*S(39,66,s.age)+.044*S(65,103,s.age))*(.93+.07*s.strength);function jo(s,t){const e=t?-1:1,i=Hd(s,t);return{x:li.x+e*(.058+i*.095),y:li.y-.078,z:li.z-e*(.04+i*.048)}}const gn=2.56,Al=5.76;function vn(s,t=s.time){const e=ne[s.site],i=s.child?1:-1,n=$e(e.angle+i*.15),a=j((t-.7)/(gn-.7)),r=.37+Ge[s.kind].run*1.2*(a*.7+.3*a*a),o=i*(.15+.18*Math.sin(a*4.5)),c=Zi(e.x+n.x*r-n.z*o,e.z+n.z*r+n.x*o);if(t<.7){const l=j(t/.7);c.x=rt(e.x,c.x,l),c.z=rt(e.z,c.z,l),c.y=rt(e.y+.065,c.y,l*l)}return c}function ea(s,t,e,i,n=!1){const a=si(s,t),r=e!=="hop",o=n||At(s,t)>5?new j1(s,t,i,n):null,c=r?.35:.074,l=o?(n?.55:1.16)+o.length/7.41:r?.58+a*.321:.32+a*.66;return{from:{x:s.x,y:s.y,z:s.z},to:t,time:0,length:l,high:c,bend:i*a*.078,mode:e,route:o}}class ts{constructor(t){this.i=t,this.nextPractice=t*4.8}i;x=0;y=0;z=0;heading=2.2;bank=0;pitch=0;spread=0;beat=0;flare=0;phase=0;jump=0;step=0;cling=0;scamper=0;stride=0;crouch=0;reaching=0;peck=0;calling=0;alert=!1;visible=!0;journey=null;station="cup";lastSite=-1;since=0;lastOut=-1e3;fallen=!1;departure=!1;nextHunt=0;hunting=null;lastPractice=-1e3;nextPractice=0;exercised=!1;place(t){this.x=t.x,this.y=t.y,this.z=t.z}roost(t,e){const i=jo(t.brood.young[this.i],this.i);return e==="cup"?i:e==="feeding"?{x:-.701,y:i.y+.009,z:this.i?.197:.031}:e==="waiting"?{x:-.918,y:i.y+.012,z:this.i?.217:-.099}:e==="shelter"?qo:e==="rim"?{...i,z:i.z+(this.i?.155:.14),y:i.y+.066}:zr[this.i][e==="fork"?1:0]}turn(t,e,i=9){this.heading=Qt(this.heading+Qt(t-this.heading)*(1-Math.exp(-e*i)))}travel(t){const e=this.journey;if(e.time+=t,e.time<0){this.turn(Gt(e.from,e.to),t,5),this.crouch=.81*S(-.47,-.09,e.time),this.spread=.14*S(-.23,0,e.time);return}const i=j(e.time/e.length),n=e.mode!=="hop",a=Math.sin(i*Math.PI),r=Gt(e.from,e.to),o=e.length>2?rt(i,S(0,1,i),.22)*S(-.12,.35,e.time):S(.08,.94,i),c=e.route?Math.min(.18,.57/e.length):.25,l=S(0,c,i)*(1-S(1-c,1,i)),h=e.route?.sample(o);if(h?(this.place(h.p),this.turn(h.heading,t,14)):(this.x=rt(e.from.x,e.to.x,o)+Math.cos(r)*a*e.bend,this.z=rt(e.from.z,e.to.z,o)+Math.sin(r)*a*e.bend,this.y=rt(e.from.y,e.to.y,o)+Math.sin(Math.PI*o)*e.high,this.turn(r+.22*Math.cos(Math.PI*i)*Math.sign(e.bend),t,12)),this.crouch=(e.mode==="depart"?.81:S(0,.32*c,i))*(1-S(.32*c,.9*c,i))+.74*S(1-.76*c,1-.24*c,i)*(1-S(1-.24*c,1,i)),this.jump=l,this.step=n?0:Math.sin(2*Math.PI*i)*a,n){this.flare=S(1-1.48*c,1-.36*c,i)*(1-S(1-.17*c,1,i)),this.pitch=j(h?.pitch??Math.atan2(e.to.y-e.from.y+Math.PI*e.high*Math.cos(Math.PI*o),At(e.to,e.from)),-.58,.58)*l,this.bank=(h?.bank??-.22*Math.sign(e.bend))*l,this.spread=rt(e.mode==="depart"?.14:0,1,S(0,Math.min(.2,.26/e.length),i))*(1-S(1-Math.min(.24,.35/e.length),1,i));const d=h?S(.24,-.18,this.pitch)*S(-.81,.33,Math.sin(2.12*e.time+2.79*this.i)):0;this.beat=this.spread*(1-.98*l*d),this.y+=.014*this.beat*Math.cos(Vt*this.phase)}else this.spread=a*.26,this.beat=a*.24;i>=1&&(this.journey=null,e.mode==="depart"&&(this.visible=!1),this.since=0)}follow(t,e){const i=this.i,n=t.bird,a=t.brood.young[i],r=t.air.time;if(a.age<wl||t.practice||t.encounters.alert||t.feeding||t.air.skipping||t.approaching===ne[e]||t.signal?.child===i||n.perch===ne[e]&&e!==0)return;const o=t.brood.sites[1-i],c=Zo.slice(0,a.age<85?3:a.age<113?5:Zo.length);let l=e;if(!e&&this.since>2.5+i*2.4)l=c[(i+t.nights)%3],l===o&&(l=c[(i+t.nights+1)%3]);else if(e&&r-this.lastOut>48&&!t.carry&&n.perch&&n.restTime>6+i*3){const h=ne.indexOf(n.perch);c.includes(h)&&o!==h&&(l=h)}l!==e&&(this.lastSite=t.brood.sites[i]=l,this.lastOut=r,this.journey=ea(this,Fn(ne[l]),"fly",i?1:-1),t.note("The "+Ye[i]+" owlet flew to "+ne[l].name.toLowerCase()),t.brood.nextBeg=Math.min(t.brood.nextBeg,r+this.journey.length+.3))}findFood(t,e){const i=t.bird,n=t.air.time;if(!e||t.site!==e||t.brood.young[this.i].age<Bd||i.restTime<14||n<this.nextHunt||t.carry||this.alert||t.feeding||t.listening||t.air.skipping||t.practice||t.brood.fed[this.i])return;this.nextHunt=n+4.5;let a=20,r=null;for(const o of t.life.animals){if(o.species==="rabbit"||o.mode!=="forage"&&o.mode!=="still"||o===t.quarry||n-o.heardAt>4.5)continue;const c=At(this,o),l=c+(o.mode==="still"?0:1.5);c>3.6&&l<a&&(a=l,r=o)}r&&(this.hunting={target:r,heading:Gt(this,r),stage:"watch",age:0},this.nextHunt=n+39)}solo(t,e,i){const n=this.hunting,a=n.target;if(n.age+=i,n.stage==="watch"){if(this.turn(Gt(this,a),i),this.crouch=.75*S(0,1.14,n.age),a.mode==="hidden"||t.listening||t.carry||this.alert||t.air.skipping){this.hunting=null;return}if(n.age>1.14){const r=$e(a.heading),o=a.speed*.7;this.journey=ea(this,Zi(a.x+o*r.x,a.z+o*r.z),"fly",this.i?1:-1,!0),n.stage="down",n.age=0}return}if(n.stage==="eat"){this.crouch=.6,this.peck=S(0,.28,n.age)*(1-S(.78,1.1,n.age)),this.turn(Gt(this,ne[e]),i,5),n.age>1.22&&(this.journey=ea(this,Fn(ne[e]),"fly",this.i?-1:1,!0),n.stage="up",n.age=0);return}if(this.travel(i),this.journey){n.stage==="down"&&(this.beat*=.14);return}if(n.stage==="up"){this.hunting=null;return}a!==t.quarry&&a.mode!=="hidden"&&si(a,this)<.32&&t.foraged(this.i,a),n.stage="eat",n.age=0}chase(t,e){const i=ne[t.site],n=vn(t,gn),a=Fn(i),r=t.time,o=j((r-1.48)/(gn-1.48)),c=j((r-3.5)/(Al-3.5)),l=S(0,1,o),h=S(0,1,c),d=l-h;this.x=rt(a.x,n.x,d),this.z=rt(a.z,n.z,d),this.y=rt(a.y,n.y,d)+.22*Math.sin(l*Math.PI)+.56*Math.sin(h*Math.PI),this.turn(r<3.1?Gt(a,n):Gt(n,a),e),this.crouch=S(.71,1.46,r)*(1-S(1.48,1.73,r))+S(2.44,2.61,r)*(1-S(2.95,3.54,r)),this.spread=S(0,.19,o)*(1-S(2.55,2.99,r))+S(0,.18,c)*(1-S(.82,1,c)),this.beat=c>0?this.spread:.23*this.spread,this.pitch=-.7*Math.sin(Math.PI*o)+.42*Math.sin(Math.PI*c),this.jump=Math.sin(Math.PI*o)+Math.sin(Math.PI*c),this.flare=S(.55,.91,o)*(1-S(2.52,2.87,r))+S(.65,.9,c)*(1-S(.9,1,c)),this.peck=S(2.58,2.85,r)*(1-S(3.04,3.4,r))}get enRoute(){return!!this.journey||!!this.hunting}get leaving(){return this.journey?.mode==="depart"?this.journey.time:null}update(t,e){const i=this.i,n=t.brood,a=n.young[i],r=n.sites[i],o=t.air,c=o.time,l=i?-1:1,h=t.encounters.active;if(this.since+=e,this.calling=Math.max(0,this.calling-e),this.phase=(this.phase+e*(4.39+.18*i+.44*(1-this.beat)))%1,this.spread=this.beat=this.jump=this.flare=this.pitch=this.bank=this.step=this.crouch=this.peck=this.reaching=0,this.cling=this.scamper=this.stride=0,this.alert=!!t.encounters.alert&&(!r||h?.child===i)||n.startled[i]>0,this.lastSite!==r&&(this.lastSite=r,this.nextPractice=c+i*4.8,this.visible=a.age<ce,this.station=a.age>=Os?"fork":a.age>=Bs?"branch":"cup",this.place(r?Fn(ne[r]):this.roost(t,this.station)),this.heading=r?ne[r].angle+1.15:2.57-l*.25,this.since=0),n.attended||n.empty){this.visible=!1,this.place(jo(a,i));return}if(!this.visible||(a.age>=ce&&!this.departure&&(this.hunting=null,this.departure=!0,this.journey=ea(this,{x:this.x+l*92,y:this.y+40,z:this.z-182},"depart",l),this.journey.time=-.79-i*.42),this.departure&&o.skipping&&this.journey&&this.journey.time<0))return;if(h?.kind==="fox"&&h.child===i&&!r&&!this.departure){const m=$1(h),x=S(0,.56,h.time),_=j((h.time-.44)/1.21),b=S(.09,.364,m),M=S(.36,.96,m),T=M-.0046*Math.sin(M*Vt*25),y=S(.34,.41,m)*(1-S(.866,.966,m)),w=this.roost(t,"branch"),L=qo;this.journey=null,this.fallen=!0,this.station="shelter",this.x=rt(rt(w.x,-.523,x),rt(As.x,In.x,b),_),this.z=rt(rt(w.z,.517,x),rt(As.z,In.z,b),_),this.y=rt(w.y+.19*Math.sin(x*Math.PI),De(this.x,this.z),_**1.83);const E=.36-.39*T,C=.636-.181*T;this.x=rt(rt(this.x,L.x,T),-1.46+.13*T+C*Math.sin(E),y),this.z=rt(rt(this.z,L.z,T),.11*(1-T)+C*Math.cos(E),y),this.cling=y,this.scamper=_*S(0,.1,b)*(1-S(.91,1,b));const D=b*At(As,In)/.223;this.y=rt(this.y,L.y,T)+.024*Math.abs(Math.sin(Vt*D))*this.scamper,this.turn(_<1?2.42:m>.9?2.28:y>0?-E:Gt(As,In),e),this.stride=y?(this.y-In.y)/.237:D,this.step=Math.sin(Vt*this.stride)*Math.max(y,this.scamper),this.spread=.53*Math.sin(x*Math.PI)+Math.sin(_*Math.PI)*.84+y*(.64+.22*Math.sin(Vt*M*7))+.19*this.scamper,this.beat=this.spread,this.crouch=.53*(1-T)*_+.21*y*(1+Math.sin(this.stride*Vt*2));return}if(this.fallen&&(this.fallen=!1,this.since=0),t.practice?.child===i){this.chase(t.practice,e);return}if(!this.journey&&!this.departure&&!this.hunting&&this.findFood(t,r),this.hunting){this.solo(t,r,e);return}if(this.journey){this.travel(e);return}if(this.follow(t,r),this.journey)return;const d=si(this,t.bird)<10,u=t.carry&&(t.bird.perch===ne[r]||t.approaching===ne[r]&&d)||n.serving>0&&n.servingSite===r,f=n.serving>0&&n.servingSite===r&&(n.recipient===i||n.shared),p=(c+11.7*i)%26;if(!r){const m=n.serving>0&&n.servingSite===r?n.recipient:n.waitingAt(r),x=u&&m>=0?m===i?"feeding":"waiting":a.age>=Os&&p<17.5?"fork":a.age>=Bs?"branch":a.age>=30&&p<16?"rim":"cup";if(x!==this.station&&this.since>(u?.03:this.station==="shelter"?2.6:.74)){const _=this.station==="fork"||x==="fork",b=_?this.station==="branch"?"fork":"branch":x,M=this.roost(t,b);if(si(this,M)>.042){const T=_||this.station==="shelter";this.journey=ea(this,M,T?"fly":"hop",l)}if(this.station=b,this.journey)return}}this.place(r?Fn(ne[r]):this.roost(t,this.station));const v=2.58-.29*l,g=f&&!n.servingPrey;if(this.turn(g?Gt(this,Ps):u?Gt(this,t.bird):r?ne[r].angle+1.08:v,e,u?6:3.8),!r&&this.station==="branch"&&!this.alert&&a.age>=kd&&this.since>.25){this.exercised||(this.exercised=!0,this.nextPractice=c+i*4.8),c>=this.nextPractice&&(this.lastPractice=c,this.nextPractice=c+8.4+3.7*i+2.43*Math.sin(c*.41));const m=c-this.lastPractice,x=S(0,.46,m)*(1-S(1.55,2.17,m));if(this.beat=x*.91,this.spread=x*.91,this.crouch=.22*x*(1+Math.sin(Vt*this.phase)),a.age>=zd){const _=j((m-2.38)/.49);this.jump=Math.sin(Math.PI*_),this.y+=.097*this.jump,this.x+=l*.019*this.jump,this.peck=S(2.78,2.94,m)*(1-S(3.22,3.57,m)),this.crouch=S(2.06,2.34,m)*(1-S(2.36,2.56,m))+this.peck*.64,this.spread+=this.jump*.49}}if(g){const m=n.mealProgress;this.peck=S(.24,.49,m)*(1-S(.69,.94,m)),this.crouch=this.peck*.91}else if(f){const m=n.mealProgress-(n.recipient!==i?.124:0);this.reaching=S(.26,.49,m)*(1-S(.71,.9,m)),this.peck=S(.56,.68,m)*(1-S(.75,.87,m))}if(t.vigil||t.air.time-t.aloneAt<3.4){const m=t.vigil?-1:t.air.time-t.aloneAt,x=i?.35:2.51;this.crouch+=.36*(1-S(x-.27,x+.42,m))}this.alert&&(this.crouch=.42),!u&&!this.alert&&a.age<30&&(this.crouch+=.15)}}const Vd={follow:"Close follow",eyes:"Owl’s view",wide:"Wide follow"},dr=["follow","eyes","wide"],gh=(s,t,e,i)=>Qt(s+oe(0,Qt(t-s),e,i));class J1{lens=new Ui(35,1,.022,1480);mode="follow";reduced=!1;focus=1.32;aperture=3.2;zoom=1;yaw=0;pitch=0;dragging=!1;hold=0;first=!0;pivot=F();offset=F();aim=F();yawTrail=.08;roll=0;airborne=!1;zero=F();observed="follow";tracking=!1;nestShot=!1;restLook=0;lookingHome=!1;surveying=!1;lastGaze=0;lastTilt=0;orbitX=0;orbitY=0;lastSound=-1;pairArc=0;pairRoom=0;pairLift=0;watchingBelow=!1;get firstPerson(){return this.mode==="eyes"}get isPortrait(){return!this.firstPerson&&this.mode==="follow"&&!this.tracking}resize(t,e){this.lens.aspect=t/e,this.lens.updateProjectionMatrix()}resetSession(){this.first=!0,this.airborne=!1,this.surveying=this.lookingHome=!1,this.watchingBelow=!1,this.lastSound=-1,this.roll=0,this.resetDrag()}cycle(t){this.set(dr[(dr.indexOf(this.mode)+1)%dr.length],t)}set(t,e){!this.first&&!e.bird.flying&&!e.listening&&this.isPortrait&&t!=="follow"&&this.startSurvey(e),this.mode=t,this.lookingHome=!1,this.resetDrag(),!e.bird.flying&&!e.listening&&!this.surveying&&(e.look=e.bird.perch?-.19:-.03)}watchNest(t){if(!t.home)return;t.listen(!1);const e=!this.lookingHome;this.surveying=!1,this.set("follow",t),this.lookingHome=e}get watchingNest(){return this.lookingHome}resetDrag(){this.pitch=this.yaw=this.hold=this.orbitX=this.orbitY=0,this.zoom=1}startSurvey(t){this.surveying||(this.isPortrait&&!this.first&&(t.intent=Qt(this.lastGaze),t.look=this.lastTilt),this.surveying=!0,this.lookingHome=!1)}survey(t,e,i){if(t.bird.flying||t.listening){this.pan(t,e,i);return}this.startSurvey(t),t.intent=Qt(t.intent+e),t.look=j(t.look-i,-1.26,.9),this.mode==="wide"&&(this.orbitY=j(this.orbitY-i,-1.3,.82))}pan(t,e,i){const n=t.bird;!n.flying&&this.firstPerson?(t.listening||this.startSurvey(t),t.intent=Qt(t.intent+e),t.look=j(t.look-i,-1.45,1.24)):n.flying?(this.yaw=Qt(this.yaw+e),this.pitch=j(this.pitch-i,-1.21,1.09)):(this.mode==="wide"&&!t.listening&&this.startSurvey(t),this.orbitX=Qt(this.orbitX+e),this.orbitY=j(this.orbitY-i,-1.3,.82),(this.mode==="wide"||t.listening)&&(t.intent=Qt(t.intent+e))),this.hold=3.4}magnify(t){this.zoom=j(this.zoom*Math.exp(t),.62,3.35)}attention(t,e){const i=t.bird,n=t.air.time;this.hold=Math.max(0,this.hold-e);const a=t.quarry,r=t.signal;let o=t.intent,c=t.look,l=0;const h=t.listening&&a,d=t.home;(!d||t.listening)&&(this.lookingHome=!1),(i.flying||t.listening)&&(this.surveying=!1);const u=d&&!this.lookingHome&&!t.carry&&!t.brood.attended&&!t.courtship?.found&&!t.watchingMeal&&!t.encounters.alert&&n-t.dawnTime>15&&(t.flights===0||i.restTime>=5.6);if(this.tracking=i.flying||t.listening||this.mode==="wide",this.nestShot=d&&(!u||!!t.vigil||n-t.aloneAt<16.7||!!t.encounters.active),this.first&&(this.restLook=i.perch?.angle??i.heading),i.flying!==this.airborne&&(this.airborne=i.flying,this.resetDrag(),i.flying?this.yawTrail=i.heading:this.restLook=i.perch?.angle??i.heading),!this.dragging&&this.hold===0&&i.flying&&(this.yaw=gh(this.yaw,0,4.6,e),this.pitch=oe(this.pitch,0,4.6,e)),i.flying){o=i.heading+j(this.yaw,-2.09,2.09)+i.bank*.29,c=i.gamma*.66+this.pitch-.065;const M=t.guide?.point;if(M&&!this.dragging&&!this.hold){const T=At(i,M);T>.8&&(o=i.heading+j(Qt(Gt(i,M)-i.heading),-1.3,1.3),c=j(Math.atan2(M.y-i.y,T),-1.19,.66))}}else if(t.vigil&&d&&!this.surveying&&!t.listening){const M=t.vigil,T=M.elapsed-(M.last??0),y=M.last===null?2.24:1.74,w=S(y,y+.38,T)*(1-S(5.43,5.82,T)),L=S(9.16,9.47,T)*(1-S(12.42,12.78,T)),E=Gt(i,tn);o=E+Qt(.54-E)*w+.78*L+.035*Math.sin(1.59*M.elapsed),c=rt(.16,-.072,w)-.11*L+.019*Math.sin(M.elapsed*2.04)}else if(t.courtship?.found&&d&&!t.listening&&!this.surveying){const M=t.courtship.wingmate;if(o=Gt(i,M),c=j(Math.atan2(M.y-i.y,At(i,M)),-.75,.51),t.courtship.chapter==="duet"&&t.courtship.close){const T=S(2.32,2.79,n-t.courtship.heard);o+=Qt(.32-o)*T,c=rt(c,-.17,T)}}else if(r||t.encounters.alert&&d&&!t.listening&&!this.surveying){const M=r?.point??Is(t.encounters.alert);o=Gt(i,M),c=j(Math.atan2(M.y-i.y,At(M,i)),-1.19,.69)}else if((t.hunter||t.departing)&&!t.listening&&!this.surveying){const M=t.hunter??t.departing;o=Gt(i,M),c=Math.atan2(M.y+.18-i.y,At(i,M))}else if(t.practice&&t.site===t.practice.site){const M=vn(t.practice);o=Gt(i,M),c=Math.atan2(M.y-i.y,At(M,i))}else if(!t.listening&&(t.watchingMeal||t.carry&&(d||t.brood.waitingAt(t.site)>=0)||this.lookingHome||this.nestShot)){const M=t.brood.recipient,T=t.feeding&&M>=0?t.young[M]:d?li:Fn(i.perch),y=t.offering,w=d?.38*S(.24,.52,y)*(1-S(.787,1,y)):0;o=Gt({x:i.x-w,z:i.z+w*.11},T),c=(d?-.149:.015)-.05*Math.sin(4.6*t.brood.serving)}else if(h&&!this.firstPerson){const M=a.sound;o=Gt(i,M),c=Math.atan2(a.y-i.y,At(i,M)),this.lastSound!==a.id&&(this.orbitX=0,this.orbitY=0),o+=this.orbitX,c+=this.orbitY}else if(this.isPortrait&&!this.surveying){const M=(i.restTime+1)%23.7,T=M<6.1?1.12:M<9.76?.59:M<10.78?.33:M<12.14?.08:M<17.72?.89:1.22,y=u?1.437:this.restLook;if(o=y+T+.009*Math.sin(n*.65),c=(M>9.76&&M<12.14?-.44:-.06)+.008*Math.sin(n*.91),!t.carry&&!this.dragging&&this.hold===0){const w=i.restTime%(48.31-22*t.air.wet);l=S(16.1,16.57,w)*(1-S(18.94,19.46,w))*(1-t.call),o+=l*(y+1.94-o+.122*Math.sin(n*8.3)),c+=l*(-1.04+.13*Math.cos(n*9.4))}}let f;!t.listening&&(t.watchingMeal||t.carry&&t.brood.waitingAt(t.site)>=0||this.lookingHome||this.nestShot||t.practice)?f=o-.133:this.isPortrait&&!this.surveying&&(f=u?1.435:this.restLook),t.vigil&&d&&!this.surveying&&!t.listening&&(f=-1.18);const p=t.meal&&!i.flying?Dd(t.meal,n):null,v=p?.dip??0,g=t.offering,m=t.carry??t.meal?.kind??(t.feeding?t.brood.servingPrey:null),x=p?.contact??S(.067,.115,g)*S(.201,.142,g),_=S(.464,.516,g)*S(.661,.574,g),b=m?{depth:Ta[m],hold:p?.hold??1-S(.134,.186,g),pick:x,tug:p?.pull??0}:void 0;return p&&(f=o=i.heading,c=-.12-.953*v+.69*p.lift+.11*p.pull,l=0),this.lastSound=t.selected?.id??-1,{bearing:o,bow:v,settle:v*.36,eyelids:v*.56+.34*(p?.gulp??0),gulp:p?.gulp,gape:p?.gape??Math.max(x,_)*.46,prey:b,stance:f,pitch:c,call:t.call,display:t.voices.display("call",n),listening:t.listening||!!t.vigil,offering:t.offering,small:t.feeding&&t.brood.recipient>=0?1-S(23,43,t.brood.young[t.brood.recipient].age):0,outlying:!d,preen:l,startle:t.startle}}framePair(t,e,i,n,a,r){let o=0;const c=i.x-n.x,l=i.z-n.z,h=c*c+l*l;if(h>.01)for(const _ of va(t)){const b=_.x-t.x-n.x,M=_.z-t.z-n.z,T=j((b*c+M*l)/h),y=_.tip+.85-t.y-rt(n.y,i.y,T);if(T===0||y<=0)continue;const w=Math.hypot(b-T*c,M-T*l)-_.radius,L=S(0,.43,T)*S(3.5,.64,w);o=Math.max(o,L*Math.min(4.2,y/Math.max(T,.33)))}this.pairLift=oe(this.pairLift,o,o>this.pairLift?6:2.4,r),i.y+=this.pairLift;const d=n.clone().sub(i),u=d.length();d.normalize();const f=F(-d.z,0,d.x).normalize(),p=f.clone().cross(d),v=Math.tan(a*Math.PI/360),g=.95+.14*S(.51,.37,this.lens.aspect),m=_=>{const b=(Math.abs(_.dot(f))+g)/(v*this.lens.aspect),M=(Math.abs(_.dot(p))+.88)/v;return Math.max(b,M)-_.dot(d)},x=j(Math.max(m(n.clone().negate()),m(e.clone().sub(n)))-u,0,5);this.pairRoom=oe(this.pairRoom,x,x>this.pairRoom?9.5:1.7,r),i.addScaledVector(d,-this.pairRoom)}update(t,e,i){this.lastGaze=e.gazeBearing,this.lastTilt=e.tilt;const n=t.bird,a=this.lens,r=t.air.time;let o=this.first||this.observed!==this.mode;(o||!n.flying||!t.courtship?.wingmate.flying)&&(this.pairArc=this.pairRoom=this.pairLift=0);const c=me(n),l=e.landing;l?c.add(l.offset):e.takingOff&&c.copy(e.takingOff);const h=l?i*S(0,.16,l.time+.5*i):i,d=F(),u=F();let f=1,p=0,v=-1,g=0,m=35;const x=this.mode==="wide",_=j(1.34-a.aspect,0,1),b=this.reduced?0:1,M=t.encounters.active,T=M&&t.home&&(!t.listening||t.signal?.child===-1)&&!this.surveying&&!x&&M.escape<2&&(!this.reduced||this.lookingHome||t.listening),y=!!T&&(M.kind==="fox"||M.kind==="raccoon");this.watchingBelow!==y&&t.home&&!this.surveying&&!t.listening&&!this.reduced&&!x&&(o=!0),this.watchingBelow=y;const w=t.practice?.site===t.site?t.practice:null,L=t.hunter,E=!x&&!this.reduced&&!t.listening&&!this.surveying?t.departing:null,C=!!(L||w)&&!x&&!this.reduced&&!t.listening&&!this.surveying;if(a.near=this.firstPerson?.044:.022,this.firstPerson){a.position.copy(e.eye);const D=e.gazeBearing,U=e.tilt;a.rotation.set(U,-D,b*(-n.bank*.1-e.tilt*.005),"YXZ"),m=(t.listening?55:74)+_*11,v=t.selected?At(n,t.selected):11,f=t.listening?.5:0}else{if(n.flying){this.yawTrail=gh(this.yawTrail,n.heading,this.reduced?5.5:8.7,i);const R=this.yawTrail+this.yaw,I=$e(R),B=(x?3.85:2.14)+Math.min(1.08,n.speed*.049)+_*1.11,z=t.guide?.to.kind==="hunt",O=j(n.gamma*(z?.83:.63)+this.pitch-.294-(z?.112:0),-1.26,1.05),G=B*Math.cos(O);d.set(-I.x*G,-B*Math.sin(O),-I.z*G);const k=x?.88:.46;u.set(I.x*k,.105+k*Math.sin(O)*.61,I.z*k),m=(x?62:49)+_*7+b*S(7,19,n.speed)*7,g=-n.bank*(this.reduced?.028:.178),f=z?.59:.34;const q=t.courtship;if(q?.attack&&!x&&!z&&!this.dragging&&!this.hold){const tt=q.attack,at=S(.08,1.2,tt.t)*(1-S(3.93,5.61,tt.t))*(1-S(0,1.47,tt.retreat));d.lerp(F(-I.x*3.27,.44,-I.z*3.27),at),u.y+=at*.51,m+=at*6.4}if(q?.wingmate.flying&&!t.listening&&!x&&!z){const tt=q.wingmate,at=me(tt).sub(c),X=at.length(),nt=S(14,8.5,X)*S(.22,1.34,n.airTime)*(1-S(.27,.86,Math.abs(this.yaw)))*(1-S(.62,1.25,Math.abs(n.gamma))),ut=r-q.joined,ct=q.assisted&&!this.dragging&&!this.hold&&!this.reduced?S(.8,9.47,ut)*(1-S(12.49,19.38,ut)):0,dt=t.approaching===Ot?.46:1.27,wt=this.pairArc+=j(ct-this.pairArc,-dt*i,1.27*i),ht=wt*Math.PI*.96,Rt=$e(R+ht),Dt=at.clone().multiplyScalar(.47),Pt=.77*S(.51,.37,a.aspect),zt=5.26+.96*S(2.2,5,X)+1.96*_+Pt,qt=.78+1.85*Math.sin(ht)-1.29*wt-this.pitch*zt,Zt=Dt.clone().add(F(-Rt.x*zt,qt,-Rt.z*zt)),se=Dt.clone().add(F(I.x*.24,.047,I.z*.24)),Xt=32+_*44+S(3.52,7,X)*16;p=nt,this.framePair(c,at,Zt,se,Xt,i),d.lerp(Zt,nt),u.lerp(se,nt),m=rt(m,Xt,nt),g*=1-.81*nt,v=rt(B,d.distanceTo(u),nt),f=1.25}}else if(T&&M&&M.kind==="rival"){const R=Is(M);u.copy(me(R)).sub(c),d.set(.36,.52,.23),v=d.distanceTo(u),f=.65,m=12+_*6}else if(T&&M){const R=M.kind==="fox"?t.young[M.child]:Pr(M),I=M.kind==="crows",B=M.kind==="fox",z=B?R.y-De(R.x,R.z):0,O=S(.19,1.49,z),G=(I?.34:B?.07+O*1.16-.66*S(4.45,5.97,z):1.207)+this.orbitX,k=I?7.85:B?rt(4.54,2.08,O):1.973;u.copy(me(R)).sub(c),I&&(u.y+=1.55,u.z-=.4),B?(u.lerp(me(Is(M)).sub(c),.48*(1-O)*(1-S(0,.92,M.escape))),u.y+=.29):I||(u.z+=.136,u.y+=.056),d.copy(u).add(F(Math.sin(G)*k,(I?-1.14:B?1.03-.59*O:.747)-this.orbitY*k,Math.cos(G)*k)),m=(I?43:B?39-9*O:29)+_*(B?46:26),v=d.distanceTo(u),f=I?.71:1.41}else if(E){const R=(E.i?-1:1)*Math.atan2(92,182),I=Math.cos(n.perch.angle-R),B=R-Math.sign(I)*.68+this.orbitX,z=.42+1.28*S(.56,.08,Math.abs(I));d.set(-Math.sin(B)*1.97,z-this.orbitY*1.8,Math.cos(B)*1.97),u.copy(me(E)).sub(c),u.y+=.23,v=u.distanceTo(d),u.sub(d).setLength(2.65).add(d),m=43-29*S(3,32,v)+_*17,f=.6}else if(L?.hunting&&C){const R=Fn(n.perch),I=L.hunting.stage==="watch"?L.hunting.target:L,B=L.hunting.heading+this.orbitX,z=At(R,I),O=$e(B),G=S(0,.92,L.hunting.age),k=L.hunting.stage==="watch"?G:S(0,1.2,z);u.copy(me(L)).sub(c),u.y+=.21,d.copy(u).add(F(-O.z*2.4-O.x*1.58,1.16-this.orbitY*2.7,O.x*2.4-O.z*1.58)),m=29+k*9+_*25,v=d.distanceTo(u),f=1.32}else if(w&&C){const R=t.young[w.child],I=vn(w),B=(n.perch?.angle??0)+this.orbitX+.33,z=S(0,1.3,w.time)*(1-S(4.6,5.73,w.time));u.copy(me(R)).lerp(me(I),.174*(1-S(1.5,2.38,w.time))).sub(c),u.y+=.19;const O=S(1.42,2.46,w.time)*(1-S(3.68,4.87,w.time)),G=3.53-O*1.61;d.set(Math.cos(B)*G,1.3+O*.31-this.orbitY*G,Math.sin(B)*G),d.addScaledVector(u,.84*z),v=d.distanceTo(u),m=44-12*O+_*23,f=1.07}else if(t.listening||x){const R=t.signal,I=R?{sound:R.point,y:R.point.y}:t.listening?t.selected:null,B=I?Gt(n,I.sound)+this.orbitX:t.intent,z=$e(B),O=I?1.44:x?2.75:1.67,G=I?.41:.54,k=I?Math.atan2(I.y-n.y-G,At(n,I.sound)+O):-.27,q=j(k+this.orbitY,-1.35,.85),tt=I?.34*(1-_*.72):0;if(d.set(-z.x*O-z.z*tt,G-Math.sin(q)*O,-z.z*O+z.x*tt),I){const at=At(n,I.sound);u.set(z.x*at,I.y-n.y+.14+Math.tan(this.orbitY)*at,z.z*at),v=d.distanceTo(u),u.sub(d).setLength(2.35).add(d)}else u.set(z.x*.97,.1+Math.tan(q),z.z*.97);m=R?22:I?30:x?59:43,f=I?1.28:.85}else if(t.home&&!this.surveying&&!this.lookingHome&&!t.carry&&(t.vigil||r-t.aloneAt<10.5)){const R=r-t.aloneAt,I=t.vigil?0:b*S(.52,4.17,R)*(1-S(7.23,10.5,R)),B=this.orbitX-.193+.34*I,z=2.1-.98*I,O=.24+.092*I-this.orbitY*z;u.set(rt(-.34,-.818,I),rt(.123,-.034,I),rt(-.11,.071,I)),d.copy(u).add(F(Math.sin(B)*z,O,Math.cos(B)*z)),m=rt(26+_*35,25+_*22,I),v=d.distanceTo(u),f=2.89+1.2*I}else if(t.home&&t.courtship?.found&&!this.surveying){const R=this.orbitX-.193+.372*b*S(-.24,1.65,r-t.courtship.heard)*(1-S(3.62,6.9,r-t.courtship.heard)),I=this.lookingHome?1.71:2.1;u.set(-.34,.123,-.11),d.copy(u).add(F(Math.sin(R)*I,.24-this.orbitY*I,Math.cos(R)*I)),m=26+_*35,v=d.distanceTo(u),f=2.89}else if(t.home&&t.brood.attended&&!this.surveying){const R=t.feeding||!!t.carry,I=!R&&(this.lookingHome||t.watchingMeal||r-t.dawnTime<14),B=1-S(1,17,t.brood.young[0].age),z=I?1:0,O=this.orbitX+(R?.09:I?.29:.21),G=R?1.74:I?1.21-.59*B:2.1,k=(I?.32+.036*B:.44)-this.orbitY*G;u.set(I?-.816:-.47,I?-.018-.056*B:.083,I?.119:.037),d.copy(u).add(F(Math.sin(O)*G,k,Math.cos(O)*G)),m=I?22+_*19:27+_*37,f=2.4+z*2.35,v=d.distanceTo(u)}else if(t.site>0&&t.brood.sites.some((R,I)=>R===t.site&&t.young[I].visible&&t.young[I].leaving===null)&&n.perch&&!this.surveying){const R=n.perch,I=R.angle-this.orbitX,B=me(Fn(R)).sub(c);u.copy(B).multiplyScalar(.53),u.y=.02,d.copy(u).add(F(-Math.sin(I)*1.58,.257-this.orbitY*1.6,Math.cos(I)*1.58)),m=32+_*35,v=d.distanceTo(u),f=2.45}else{const R=t.home&&!this.nestShot,I=this.nestShot,B=t.brood.young,z=Math.max(...B.map((Rt,Dt)=>t.brood.sites[Dt]||Rt.age>=ce?0:Rt.age)),O=I&&!t.feeding&&!t.carry?S(54,61,z):0,G=I&&(t.feeding||!!t.carry),k=I&&!G&&t.brood.atNest&&(this.lookingHome||t.watchingMeal||r-t.dawnTime<14),q=S(28,33.2,z),tt=k?1-O:0,at=q*tt*S(.84,1.51,a.aspect),X=q*tt*S(.86,.48,a.aspect),nt=I?(G?-.318:.08)-.13*tt-.19*at-.27*X:R?.245:this.restLook-1.17,ut=I?1.71+O*.475+.23*at+.49*X:R?1.317:1.49,lt=nt+this.orbitX+b*.018*Math.sin(r*.286),ct=(I?.27-O*.095+tt*.043:R?-.012:.11)-this.orbitY,dt=I?rt(G?-.473-.056*_:-.378-O*.153,-.816-_*.013,tt)+.241*at-.035*X:R?.284*(1-_*1.23):.081*(1-_);d.set(Math.sin(lt)*ut*Math.cos(ct),Math.sin(ct)*ut,Math.cos(lt)*ut*Math.cos(ct)),u.set(dt*Math.cos(this.orbitX),I?rt(.016+O*.43,-.044+.209*q,tt):.026+Math.min(.12,(this.zoom-1)*.078),-dt*Math.sin(this.orbitX)),t.home||(d.applyAxisAngle(F(0,1,0),-2*this.restLook+Math.PI),u.applyAxisAngle(F(0,1,0),-this.restLook)),R&&(u.x/=Math.max(1,this.zoom),u.z/=Math.max(1,this.zoom));const wt=n.mode==="earth";wt&&(d.y+=.325,u.y-=.022,u.x-=.056*_,d.multiplyScalar(1+.155*_));const ht=I||wt?0:S(1.07,2.93,this.zoom);if(ht){const Rt=e.eye.clone().sub(c);u.x=rt(u.x,Rt.x,.75*ht),u.z=rt(u.z,Rt.z,.75*ht),u.y=rt(u.y,Rt.y-.012,.72*ht)}f=I?2.38-O*1.4:3.19+9.33*ht,m=(I?35+10*O:34.7)+_*(I?32:9),k?(m=rt(m,17.9+10.8*q+_*(21+8*q),tt)+6.4*at+4*X,f=2.29-O*1.32):G&&(m=30+40*_),v=I?d.distanceTo(u):d.distanceTo(e.eye.clone().sub(c))}const D=o?1:1-Math.exp(-h*(n.flying?12.7:E?9:t.listening?6.3:this.dragging?18:4.31));if(!o&&C){const R=this.offset.sub(this.aim),I=d.sub(u),B=Math.atan2(R.x,R.z),z=Qt(Math.atan2(I.x,I.z)-B),O=B+j(z*D,-i*3.9,i*3.9),G=oe(Math.hypot(R.x,R.z),Math.hypot(I.x,I.z),9,i);this.aim.lerp(u,1-Math.exp(-i*22)),this.offset.set(G*Math.sin(O),oe(R.y,I.y,10,i),G*Math.cos(O)).add(this.aim)}else if(!o&&(!n.flying||this.offset.dot(d)<0)&&this.offset.lengthSq()>.01){const R=Math.hypot(d.x,d.z),I=Math.atan2(this.offset.x,this.offset.z),B=Math.atan2(d.x,d.z),z=n.flying?24:this.dragging?7.5:this.reduced?2.5:4.3,O=I+j(Qt(B-I)*D,-z*h,z*h),G=oe(Math.hypot(this.offset.x,this.offset.z),R,8,h);this.offset.set(G*Math.sin(O),oe(this.offset.y,d.y,8,h),G*Math.cos(O))}else this.offset.lerp(d,D);!C&&this.offset.lengthSq()<.397&&this.offset.setLength(.63),(o||!C)&&this.aim.lerp(u,D),this.roll=o?g:oe(this.roll,g,9,i),this.pivot.copy(c).add(this.aim),a.position.copy(c).add(this.offset);const U=this.clip(C?this.pivot:c,a.position,!n.flying,p);!n.flying&&U<1&&(m+=Math.min(23,(1-U)*m*.85),v>0&&!t.listening&&(v=a.position.distanceTo(C?this.pivot:e.eye))),a.up.set(0,1,0),a.lookAt(this.pivot),a.rotateZ(this.roll),v<0&&(v=Math.max(.14,a.position.distanceTo(c)))}a.fov=o?m/this.zoom:oe(a.fov,m/this.zoom,11.4,h),a.fov=j(a.fov,11,94),this.focus=o?v:oe(this.focus,v,9,i),this.aperture=o?f:oe(this.aperture,f,7.6,i),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.first=!1,this.observed=this.mode}clip(t,e,i,n){const a=this.zero.copy(e).sub(t),r=a.x**2+a.z**2;let o=1;if(r>.001)for(const c of va(t)){const l=c.x-t.x,h=c.z-t.z,d=j((l*a.x+h*a.z)/r);if(t.y+a.y*d>c.tip+.13)continue;const f=c.radius+.14,p=(a.x*d-l)**2+(a.z*d-h)**2;if(i){const g=Math.hypot(l,h),m=(g-f)/Math.sqrt(r);if(m<=0||m>=1)continue;const x=S(f,Math.min(f+.74,g),Math.sqrt(p));o=Math.min(o,rt(m,1,x));continue}if(p>f*f)continue;const v=d-Math.sqrt((f*f-p)/r);v>.15&&(o=Math.min(o,v))}return o=rt(o,1,n),e.copy(t).addScaledVector(a,o),e.y=Math.max(e.y,De(e.x,e.z)+.28),o}}const Q1=`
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
`,tv=`
varying vec3 vDir;
void main() {
 vDir=position;
 vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=p.xyww;
}
`,ev=Q1+`
varying vec3 vDir;
void main(){gl_FragColor=vec4(firmament(normalize(vDir)),1.);}
`;class iv{sun=new ks;ambient=new Nr;bounce=new ks;key=new Y;target=new Y;mood={ripple:{value:new Y(0,0,-30)},disturbance:{value:Array.from({length:8},()=>new Me(0,-40,0,0))},clouds:{value:null},hazeColor:{value:new Kt},sunDir:{value:new Y},moonDir:{value:new Y},sun:{value:1},dusk:{value:1},night:{value:0},overcast:{value:0},moon:{value:0},seconds:{value:0},keyLight:{value:new Kt},ambientLight:{value:new Kt},haze:{value:.004},drift:{value:new ee},wind:{value:new ee},wet:{value:0}};fog=new ll("#9d9e99",.005);constructor(t,e){this.mood.clouds.value=e.maps.sky;const i=new Ie(new Gn(1300,48,24),new ci({uniforms:this.mood,vertexShader:tv,fragmentShader:ev,depthWrite:!1,side:1}));i.frustumCulled=!1,i.renderOrder=800;for(const r of[i,this.sun,this.ambient,this.bounce])r.layers.enable(1);const n=this.sun;n.castShadow=!0;const a=n.shadow;a.mapSize.set(2048,2048),a.camera.near=.1,a.camera.far=146,a.radius=2.3,a.bias=-18e-5,a.normalBias=.013,t.fog=this.fog,t.add(i,n,n.target,this.ambient,this.bounce)}update(t,e,i){const n=this.mood,a=t.sunBearing,r=t.solar,o=n.sunDir.value.set(Math.sin(a)*Math.cos(r),Math.sin(r),-Math.cos(a)*Math.cos(r)),c=n.moonDir.value.set(-.224,.243+t.night*.187,-.94).normalize(),l=t.rain+.42*t.fog,h=t.sunlight,d=t.night,u=t.dusk;n.dusk.value=u,n.moon.value=t.moonlight,n.night.value=d,n.sun.value=h,n.overcast.value=j(l),n.seconds.value=t.time,n.wind.value.set(t.wind.x,t.wind.z),n.drift.value.set(t.drift.x,t.drift.z),n.wet.value=t.groundWet;const f=n.hazeColor.value.setRGB(.497,.637,.731);f.lerp(An.setRGB(rt(.054,.269,h),rt(.061,.231,h),rt(.096,.211,h)),u),f.lerp(An.setRGB(.25,.334,.413),j(l)),f.lerp(An.setRGB(.035,.065,.099),d),this.fog.color.copy(f),this.fog.density=n.haze.value=.0039+t.fog*.018+t.rain*.003+d*.0011,this.key.copy(o).lerp(c,S(.16,.68,d)).normalize(),this.key.y=Math.max(.15,this.key.y),this.key.normalize();const p=this.sun.shadow,v=i?6.8:24;Object.assign(p.camera,{left:-v,right:v,bottom:-v,top:v}),p.camera.updateProjectionMatrix(),p.normalBias=i?.0022:.012,this.sun.position.copy(e).addScaledVector(this.key,65),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.color.setRGB(1,.904,.79).lerp(An.setRGB(1,.555,.271),u),this.sun.color.lerp(An.setRGB(.476,.684,1),d),this.sun.intensity=(h*rt(3.48,5.15,u)+d*.57*t.moonlight)*(1-l*.78),this.ambient.color.setRGB(.645,.792,1).lerp(An.setRGB(.34,.565,.85),d),this.ambient.groundColor.setRGB(.373,.291,.204).lerp(An.setRGB(.077,.11,.161),d),this.ambient.intensity=rt(rt(1.18,1.85,h),.49,d)*(1-l*.18),this.bounce.position.set(-3,1.7,4),this.bounce.intensity=(.53+.32*h)*(1-d*.82),this.bounce.color.setRGB(.83,.84,1).lerp(An.setRGB(1,.82,.68),u*h),n.keyLight.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI),n.ambientLight.value.copy(this.ambient.color).multiplyScalar(this.ambient.intensity/Math.PI)}}const An=new Kt,Wd=`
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
`;function Xd(s){return s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float")?1016:1009}const nv=`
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
`;class sv{constructor(t){this.gl=t;const e=t.extensions.has("EXT_color_buffer_float")?Math.min(2,t.capabilities.maxSamples):0;this.rt=new wi(8,8,{type:Xd(t),depthTexture:new es(8,8,1014),samples:e}),this.material=new ci({uniforms:{frame:{value:this.rt.texture},depthTex:{value:this.rt.depthTexture},resolution:{value:new ee(8,8)},focus:{value:1},aperture:{value:0},night:{value:0},adapt:{value:0},nearPlane:{value:0},farPlane:{value:0},grain:{value:0},exposure:{value:1}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:nv,depthTest:!1,depthWrite:!1}),this.scene.add(new Ie(new yn(2,2),this.material))}gl;rt;scene=new Ma;screen=new Hs(-1,1,1,-1,0,1);material;resize(t,e){this.rt.setSize(t,e),this.material.uniforms.resolution.value.set(t,e),this.gl.setSize(t,e,!1)}draw(t,e,i,n,a,r=0){const o=this.material.uniforms;o.focus.value=n,o.aperture.value=a,o.nearPlane.value=e.near,o.farPlane.value=e.far,o.night.value=i.night,o.adapt.value=r,o.exposure.value=1.07+.64*i.night+.28*i.rain+r*(.24+i.night*1.96),o.grain.value=j(Math.floor(i.time*17)%127,0,127),this.gl.setRenderTarget(this.rt),this.gl.render(t,e),this.gl.setRenderTarget(null),this.gl.render(this.scene,this.screen)}dispose(){this.material.dispose(),this.rt.dispose()}}const xi=1024,bs=512;class av{shade=new Uint8Array(xi*xi*4);constructor(){const t=bs/xi;for(let e=0;e<xi;e++){const i=(e+.5)*t-bs/2;for(let n=xi/2-110;n<xi/2+269;n++){const a=(n+.5)*t-bs/2,r=j(-zi(a,i)*.16+.012,0,2);this.shade[(e*xi+n)*4+3]=Math.round(r*127.5)}}for(const e of zs)this.paint(e.x,e.z,e.height*.18,e.height,1);for(const e of ne)e.kind!=="post"&&this.paint(e.x-1.35,e.z,1.1,3,.64)}paint(t,e,i,n,a){const r=(t/bs+.5)*xi,o=(e/bs+.5)*xi,c=Math.max(1.4,i*1.44*xi/bs);for(let l=Math.max(0,Math.floor(o-c));l<Math.min(xi,o+c);l++)for(let h=Math.max(0,Math.floor(r-c));h<Math.min(xi,r+c);h++){const d=((l-o)**2+(h-r)**2)/(c*c);if(d>1)continue;const u=4*(l*xi+h),f=(1-d)*a*255;n>=3.5&&(this.shade[u]=Math.max(this.shade[u],f),this.shade[u+2]=Math.max(this.shade[u+2],Math.min(255,n*10*(1-d*.78)))),this.shade[u+1]=Math.max(this.shade[u+1],f*(n>3.5?.71:1))}}texture(){const t=new Ns(this.shade,xi,xi);return t.magFilter=1006,t.minFilter=1008,t.generateMipmaps=!0,t.needsUpdate=!0,t}}const rv=`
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
`;function ov(s,t,e){const i=new Ma,n=new Hs(-1.14,1.14,1.84,-.08,.1,8),a=new ks(16772554,1.42);a.position.set(2,4,3),i.add(new Nr(14938111,10454098,2.65),a,new Ie(t,e)),n.position.set(-.15,0,3);const r=new wi(384,320,{samples:4,generateMipmaps:!0,minFilter:1008}),o=s.getRenderTarget();return s.setClearColor(0,0),s.setRenderTarget(r),s.render(i,n),s.setRenderTarget(o),r}class lv{rows=[];x=-1024;z=-1024;shade=new av;constructor(t,e,i,n){const a=be(7058),r={willow:[],stone:[],fern:[],weed:[]},o=(c,l,h,d)=>{const u=Fi(l,h);if(u<(c==="stone"?-.18:.025)||ne.some(g=>At(g,{x:l,z:h})<2.32))return;const f=c==="stone",p=f?u-d*.33:u-.054,v=d*(f?.49+a()*.74:.78+a()*.5);r[c].push({x:l,z:h,matrix:ga({x:l,y:p,z:h},a()*Vt,d,v,d*(.77+a()*.55))}),(f||c==="willow")&&this.shade.paint(l,h,d*(f?.99:.78),d*(f?.69:1.61),.89)};for(let c=0;c<17400;c++){const l=a()*431-213,h=a()*431-213,d=zi(l,h);if(d<-.25)continue;const u=S(9,1,d),f=Un(l,h),p=Ce(l*.079+26,h*.079);if((p>.07||u>.6)&&a()<.072+f*.21+u*.69){const v=.45+a()**2*1.33;for(let g=0;g<2+a()*3;g++)o("willow",l+a()*4-2,h+a()*4-2,v*(.59+.51*a()))}else if(a()<.23+f*.4+u*.24){const v=a()>.29+f*.57?"weed":"fern";for(let g=0;g<3;g++)o(v,l+a()*2,h+a()*2,.67+a()*.97)}if(a()<u*.57+S(.48,.84,p)*.28){const v=.36+a()**3*1.46;for(let g=0;g<4;g++)o("stone",l+a()*2.4,h+a()*2.4,v*(.14+a()**2))}}for(let c=0;c<77;c++){const l=a()*Vt,h=2+a()*20;o(c%4===2?"fern":"weed",Math.sin(l)*h,Math.cos(l)*h,.64+a()*.8)}for(const c of["willow","fern","weed","stone"]){const l=r[c],h=c==="stone"?Si(e.maps.stone,e.maps["stone-n"],.74,11316895):new Dn({side:2,map:e.maps[c],color:c==="willow"?11712913:10855552,alphaTest:.34});c!=="stone"&&(h.onBeforeCompile=v=>{v.uniforms.disturbance=n.disturbance,v.uniforms.seconds=n.seconds,v.uniforms.wind=n.wind,v.vertexShader=`uniform vec4 disturbance[8];uniform vec2 wind;uniform float seconds;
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
      `)});const d={stone:180,willow:180,fern:120,weed:160}[c],u=new Cs(e.meshes[c],h,d),f={stone:37,willow:35,fern:18,weed:16}[c];u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const p={kind:c,items:l,object:u,radius:f};if(c==="willow"){const v=ov(i,e.meshes.willow,h),g=new Cs(new yn(2.28,1.92).translate(0,.88,0),new Dn({map:v.texture,side:2,alphaTest:.23,color:14013893}),l.length*3);g.frustumCulled=!1,g.layers.enable(1),t.add(g),p.far=g}this.rows.push(p)}}update(t,e){if(Math.abs(t-this.x)+Math.abs(e-this.z)<3)return;this.x=t,this.z=e;const i=new kt,n=new kt,a=new kt;for(const r of this.rows){let o=0,c=0;const l=r.radius,h=r.object,d=r.far,u=[],f=m=>(m.x-t)**2+(m.z-e)**2;for(const m of r.items)f(m)<l*l&&u.push(m);const p=h.instanceMatrix.count;u.length>p&&u.sort((m,x)=>f(m)-f(x));const v=u.length>p?Math.sqrt(f(u[p])):l,g=d?r.items:u;for(const m of g){const x=(m.x-t)**2+(m.z-e)**2;let _=0;if(x<v*v&&o<p&&(_=j((v-Math.sqrt(x))*.27),a.copy(m.matrix),d||a.multiply(i.makeScale(1,_,1)),h.setMatrixAt(o++,a)),d&&_<1&&x<36100)for(let b=0;b<3;b++)a.copy(m.matrix).multiply(n.makeRotationY(b*1.046)),a.multiply(i.makeScale(1,(1-_)*(1-.1*b),1)),d.setMatrixAt(c++,a)}h.count=o,h.instanceMatrix.needsUpdate=!0,d&&(d.count=c,d.instanceMatrix.needsUpdate=!0)}}}function cv(s,t){let e=xl(s),i=e+t*53;for(let n=0;n<11;n++){const a=(e+i)*.5;zi(a,s)>0?i=a:e=a}return(e+i)*.5}function hv(s,t,e,i){const n=be(24865),a=[],r=[];for(const p of[-1,1])for(let v=-231;v<231;v+=.65+n()*.41){const g=cv(v,p),m=Ce(g*.088,v*.081+9),x=Ce(g*.21,v*.073);if(m>.04&&n()<.29+.42*m){const M=.17+.73*n()**2;for(let T=0;T<4+n()*5;T++){const y=g+(n()*2-.81)*2.6*p,w=v+(n()-.5)*4,L=Fi(y,w),E=M*(.17+n()**2*1.2);L<-.51*E||(a.push(ga({x:y,y:L-.11*E,z:w},Vt*n(),E,E*(.25+n()*.48),E*(.77+n()*.87))),i.paint(y,w,E*1.23,1,.71))}}if(x<-.34||m>.61||n()<.21)continue;const _=.71+n()*2.62,b=.58+.64*n()+.34*x;for(let M=0;M<6+n()*9;M++){const T=g+(n()-.56)*_*p,y=v+(n()-.5)*2.46,w=Fi(T,y);if(w<-.42||w>.34)continue;const L=b*(.55+n()*.58);r.push(ga({x:T,y:w-.038,z:y},n()*Vt,.63+n()*.48,L,.67+n()*.53))}}const o=new Gn(1,14,10),c=o.getAttribute("position");for(let p=0;p<c.count;p++){const v=c.getX(p),g=c.getZ(p),m=c.getY(p),x=1+.18*Ce(v*3+m,g*2);c.setXYZ(p,(v+.21*m)*x,(m-.13*g)*x,g*x)}o.computeVertexNormals();const l=Si(t.maps.moss,void 0,0,12369859);l.roughness=.65,l.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float grain = dot(diffuseColor.rgb, vec3(.25, .6, .15));
      diffuseColor.rgb = mix(vec3(.97, 1., 1.05) * grain, diffuseColor.rgb, .36);
    `)};const h=Tr(o,l,a);h.layers.enable(1);const d=new Ee;for(let p=0;p<17;p++){const v=p*2.4+n()*.34,g=Math.cos(v),m=Math.sin(v),x=.19*n(),_=.009+n()*.016,b=.45+n()*.73,M=n()*.39+.047,T=d.add(g*x-_*m,0,m*x+_*g,0,0);d.add(g*x+_*m,0,m*x-_*g,1,0),d.add(g*(x+M*.21)+_*m*.62,b*.68,m*(x+M*.21)-_*g*.62,.86,.64),d.add(g*(x+M*.21)-_*m*.62,b*.68,m*(x+M*.21)+_*g*.62,.14,.64),d.add(g*(x+M),b,m*(x+M),.5,1),d.quad(T,T+1,T+2,T+3),d.faces.push(T+3,T+2,T+4);const y=n(),w=.165+.175*y,L=.252+.116*y,E=.069+.067*y;for(const C of[.19,.24,.68,.74,1.38])d.col.push(w*C,L*C,E*C)}const u=new Dn({vertexColors:!0,side:2,color:12301723});u.onBeforeCompile=p=>{p.uniforms.wind=e.wind,p.uniforms.seconds=e.seconds,p.vertexShader=`uniform vec2 wind;uniform float seconds;
`+p.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 base=instanceMatrix[3].xz;
    float bend=sin(dot(base,vec2(.59,.22))+seconds*2.)*.056+.079;
    vec2 delta=bend*wind*position.y*position.y;
    transformed.xz+=delta.x*instanceMatrix[0].xz+delta.y*instanceMatrix[2].xz;
   `)};const f=Tr(d.finish(),u,r);f.layers.enable(1),s.add(h,f)}class dv{mirror=new Ui;target;projection=new kt;dir=F();origin=F();mesh;constructor(t,e,i,n){this.target=new wi(864,512,{type:Xd(e)}),this.mirror.layers.set(1),this.mesh=new Ie(new yn(920,1e3),new ci({uniforms:{...t,shore:{value:i},bed:{value:n},bank:{value:this.target.texture},reflection:{value:this.projection}},vertexShader:`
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
   `})),this.mesh.rotation.x=-Math.PI/2}draw(t,e,i){const n=this.mirror;i.getWorldPosition(this.origin),i.getWorldDirection(this.dir),this.origin.y*=-1,this.dir.y*=-1,n.position.copy(this.origin),n.up.set(0,1,0).applyQuaternion(i.quaternion),n.up.y*=-1,n.lookAt(this.origin.add(this.dir)),n.aspect=i.aspect,n.fov=i.fov*1.07,n.near=.04,n.far=i.far,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.projection.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);const a=t.getRenderTarget(),r=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.target),t.render(e,n),t.setRenderTarget(a),t.shadowMap.autoUpdate=r}}const uv=`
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
`,fv=Wd+rv+`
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
`;function vh(s=1){const t=new Ee,e=[],i=[];for(let r=-362;r<=362;r+=s)i.push(Math.sign(r)*(Math.abs(r)*.82+.044*Math.max(0,Math.abs(r)-230)**2));const n=i.length;for(let r=0;r<n;r++)for(let o=0;o<n;o++){const c=i[o],l=i[r],h=t.add(c,Fi(c,l)-.012,l,c,l);e.push(zi(c,l),Un(c,l),_l(c,l)),o&&r&&t.quad(h-n-1,h-n,h,h-1,!0)}const a=t.finish();return a.setAttribute("habitat",new ke(e,3)),a}const pv=`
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
`,mv=Wd+`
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
`;class xh{constructor(t,e,i,n){this.reed=n;const a=new Mf,r=new Ee,o=be(86);if(n)for(let h=0;h<2;h++){const d=h*.53*Math.PI,u=Math.cos(d)*1.05,f=Math.sin(d)*1.05;r.add(-u,0,-f,0,0),r.add(u,0,f,1,0),r.add(u-.21,1,f,1,1),r.add(-u-.21,1,-f,0,1),r.quad(h*4,h*4+1,h*4+2,h*4+3)}else for(let h=0;h<6;h++){const d=o()*Vt,u=Math.cos(d),f=Math.sin(d),p=.69+o()*.56,v=.012+.011*o(),g=.04+o()*.22,m=.1+.23*o(),x=r.add(u*g-f*v,0,f*g+u*v,0,0);r.add(u*g+f*v,0,f*g-u*v,1,0),r.add(u*(g+m*.34)+f*v*.62,p*.64,f*(g+m*.34)-u*v*.62,1,.61),r.add(u*(g+m*.34)-f*v*.62,p*.64,f*(g+m*.34)+u*v*.62,0,.61),r.add(u*(g+m),p,f*(g+m),.5,1),r.quad(x,x+1,x+2,x+3),r.faces.push(x+3,x+2,x+4)}const c=r.finish();a.setAttribute("position",c.attributes.position),a.setAttribute("uv",c.attributes.uv),a.setIndex(c.index);const l=n?71e3:41500;this.places=new yr(new Float32Array(l*4),4).setUsage(35048),this.blades=new yr(new Float32Array(l*2),2).setUsage(35048),a.setAttribute("place",this.places),a.setAttribute("blade",this.blades),this.object=new Ie(a,new ci({side:2,uniforms:{...t,canopy:{value:i},sedge:{value:e.maps.sedge}},defines:n?{REEDS:1}:{},vertexShader:pv,fragmentShader:mv})),this.object.frustumCulled=!1}reed;object;places;blades;lastX=-1024;lastZ=-1024;cache=new Map;update(t,e){const i=this.reed?10:3.6,n=Math.floor(t/i),a=Math.floor(e/i);if(this.lastX===n&&this.lastZ===a)return;this.lastX=n,this.lastZ=a;const r=new Set;let o=0;for(let c=-5;c<=5;c++)for(let l=-5;l<=5;l++){if(c*c+l*l>32)continue;const h=n+c,d=a+l,u=h+","+d;r.add(u);let f=this.cache.get(u);if(!f){const p=be((Math.imul(h,7347352)^Math.imul(d,72559))+(this.reed?55:777)),v=[];for(let g=0;g<(this.reed?655:395);g++){const m=(h+p())*i,x=(d+p())*i,_=Fi(m,x);if(_<.03||Un(m,x)*.44>p())continue;const b=p()*Vt,M=this.reed&&zi(m,x)<2.1,T=_l(m,x)*(.62+p()*.71)*(M?2.58:this.reed?1.34:.99);v.push(m,_-.036,x,T,Math.cos(b),Math.sin(b))}f=new Float32Array(v),this.cache.set(u,f)}for(let p=0;p<f.length;p+=6)this.places.setXYZW(o,f[p],f[p+1],f[p+2],f[p+3]),this.blades.setXY(o,f[p+4],f[p+5]),o++}for(const c of this.cache.keys())r.has(c)||this.cache.delete(c);this.places.needsUpdate=this.blades.needsUpdate=!0,this.object.geometry.instanceCount=o}}class gv{river;brush;clumps;blades;constructor(t,e,i,n){this.brush=new lv(t,e,n,i),hv(t,e,i,this.brush.shade);const a=this.brush.shade.texture(),r=new Ie(vh(),new ci({lights:!0,uniforms:{...cd.clone(Tt.lights),...i,canopy:{value:a},prairie:{value:e.maps.prairie},soil:{value:e.maps.soil},moss:{value:e.maps.moss}},vertexShader:uv,fragmentShader:fv}));r.receiveShadow=!0;const o=new Ie(vh(4),r.material);o.layers.set(1),t.add(r,o),this.river=new dv(i,n,a,e.maps.soil),t.add(this.river.mesh),this.clumps=new xh(i,e,a,!0),this.blades=new xh(i,e,a,!1),t.add(this.clumps.object,this.blades.object),this.update(Ot.x,Ot.z)}update(t,e){this.brush.update(t,e),this.clumps.update(t,e),this.blades.update(t,e)}}class ss{mesh;joints;constructor(t,e,i,n){if(!t.hasAttribute("skinIndex")){const r=t.getAttribute("position"),o=new Uint16Array(r.count*4),c=new Float32Array(r.count*4);for(let l=0;l<r.count;l++){const h=n(r.getX(l),r.getY(l),r.getZ(l),l);let d=0,u=0;for(let f=0;f<h.length;f++)if(h[f]>1e-5){if(d>=4)throw Error("Too many joint influences");o[4*l+d]=f,c[4*l+d]=h[f],u+=h[f],d++}if(!u)throw Error("Unbound vertex");for(let f=0;f<d;f++)c[4*l+f]/=u}t.setAttribute("skinIndex",new Xe(o,4)),t.setAttribute("skinWeight",new Xe(c,4))}const a=this.mesh=new tf(t,e);this.joints=Array.from({length:i},()=>new sd);for(const r of this.joints)r.matrixAutoUpdate=!1,a.add(r);a.bind(new hl(this.joints,this.joints.map(()=>new kt)),new kt),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0}set(t,e){const i=this.joints[t];i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0}}const Ii=(s=0,t=0,e=0)=>new kt().makeTranslation(s,t,e),$t=(s=0,t=0,e=0,i="YXZ")=>new kt().makeRotationFromEuler(new Ti(s,t,e,i));function ye(s,t,e=s){return Ii(e.x,e.y,e.z).multiply(t).multiply(Ii(-s.x,-s.y,-s.z))}const oi=(s,t,e)=>new kt().makeScale(s,t,e);function qd(s){const t=s.kind==="nest",e=t?.43:.24,i=t?4.62:1.72,n=yl(s),a=De(n.x,n.z)-s.y-.37,r=[F(-1.49,a),F(-1.46,a+.49,.11),F(-1.36,-1.65,.04),F(-1.33,-.095,0),F(-1.52,1.12,-.12),F(-1.44,i-.32,-.19),F(-1.34,i,-.17)];return{trunk:r,w:e,height:i,bottom:a,geometry:Re(r,e*1.44,e*.31,24,2.3)}}const Jo=.24,Qn=F(Math.sin(Jo),0,Math.cos(Jo)),yh=F(Qn.z,0,-Qn.x),_h=.271;class vv{tree=new Ie(qd(Ot).geometry,new cl({side:2}));ray=new Sf;constructor(){this.tree.position.copy(Ot),this.tree.rotation.y=-Ot.angle,this.tree.updateMatrixWorld(),this.ray.ray.direction.copy(Qn).negate()}surface(t,e=0){const i=j((t-In.y-.42)/(Ot.y-In.y-.5)),n=F(-1.354+.113*i,t,.635-.284*i).addScaledVector(yh,e);return this.ray.ray.origin.copy(n).addScaledVector(Qn,.81),this.ray.intersectObject(this.tree,!1)[0]?.point??n}pose(t,e){t.position.copy(this.surface(e)).addScaledVector(Qn,.01),t.rotation.set(Math.PI/2,Jo,0,"YXZ")}grip(t,e){const i=e<2,n=e%2?1:-1,a=F(n*(i?.071:.069),i?.006:.011,i?-.278:-.003),r=t.y/_h+e%2*.5+(i?0:.31),o=r-Math.floor(r),c=S(.61,1,o),l=Math.sin(Math.PI*c),h=(o-c-.305)*_h,d=t.y-a.z-h,u=n*((i?.128:.105)+l*.021),f=this.surface(d,u).addScaledVector(Qn,a.y+l*(i?.064:.047)),p=f.clone().sub(t),v=F(p.dot(yh),p.dot(Qn),-p.y),g=ye(a,$t(.32*l,-.12*n*l,-.22*n),v),m=Ii(n*(.023+.019*l),.39*(v.y-a.y)+.009*l,h*.49);return{toe:a,wrist:g,elbow:m,lift:l,point:f}}}function xv(s,t){const e=new Ue,i=be(54951);e.position.copy(t);const n=new Ee,a=new Ee;for(let r=0;r<2140;r++){const o=i()*Vt,c=r%13===0,l=Math.sqrt(i())*.372,h=(.36+i()*.7)*(i()<.5?1:-1),d=-.088+i()*.017+.091*Math.pow(l/.375,2.74),u=.051+i()*.168,f=(c?.0059:.00181)*(.36+.75*i()),p=(i()-.47)*.058,v=o+i()*.94-.47,g=c?[.63,.392,.19]:[1.28,1.006,.624],m=(.23+i()*.84)*(.69+Math.min(.34,l));for(let x=0;x<=6;x++){const _=x/6,b=_-.5,M=o+b*h,T=l*Math.sin(M)+Math.cos(v)*u*b,y=l*Math.cos(M)-Math.sin(v)*u*b,w=f*(1-.92*_*_)*(.89+.28*Math.sin(x*.69+o*8)),L=d+p*b+Math.sin(_*Math.PI*1.5)*.007;for(const E of[-1,1]){const C=n.add(T+w*E*Math.sin(M),L+w*(.32+.47*Math.sin(_*5+o))*E,y+w*E*Math.cos(M),.64*_+o*.053,.42+l+E*(c?.0082:.0029));n.col.push(...g.map(D=>D*m*(.83+.17*E))),E>0&&x&&n.quad(C-3,C-2,C,C-1)}}}e.add(le(n.finish(),new He({map:s.maps.cedar,roughness:.97,vertexColors:!0,side:2})));for(let r=0;r<39;r++){const o=i()*Vt,c=.125+.22*i(),l=-.064+.095*(c/.36)**2.75,h=o+i()-.5,d=.041+i()*.086,u=r%4,f=.44+i()*.86;for(let p=0;p<=9;p++){const v=p/9,g=d*.119*(.15+.85*Math.sin(v*Math.PI)**.51);for(const m of[-1,1]){const x=c*Math.sin(o)+Math.cos(h)*d*(v-.5),_=c*Math.cos(o)-Math.sin(h)*d*(v-.5),b=a.add(x+m*g*Math.sin(h),l+.011*Math.sin(v*Math.PI)+.01*g*m,_+m*g*Math.cos(h),(u+.5+.48*m)/4,rt(.52,.747,v));a.col.push(f,f*.96,f*.89),m>0&&p&&a.quad(b-3,b-2,b,b-1)}}}return e.add(le(a.finish(),new He({map:s.maps.feathers,alphaTest:.44,vertexColors:!0,side:2,roughness:.93}))),e}class yv{pieces=[];spots=[me(Ps),me(Ps).add(F(.049,.004,-.074)),me(Ps).add(F(.028,.018,-.035))];constructor(t,e){const i=Si(e.maps.rat,void 0,0,7636376);for(let n=0;n<this.spots.length;n++){const a=e.meshes.rat.clone(),r=a.getAttribute("position");for(let c=0;c<r.count;c++){const l=r.getX(c)-.019,h=r.getY(c)-.101,d=r.getZ(c)-.021,u=S(-.022,-.082,d)*S(-.045,-.094,h),f=.017*Math.sin(h*18+n*.7);r.setXYZ(c,h*.52+u*.024,l*.43-.004,-d*.54+f-.057*u)}a.computeVertexNormals();const o=le(a,i);o.rotation.set(.08*n,.41+.21*n+(n===1?Math.PI:0),-.06+n*.035),this.pieces.push(o),t.add(o)}}update(t,e,i){const n=t.mealProgress,a=t.serving>0&&!t.servingPrey;this.pieces.forEach((r,o)=>{const c=a&&e&&o===Math.min(t.cache,this.pieces.length-1),l=t.serving>0&&t.servingPrey&&o>=t.cachedBefore;if(r.visible=i&&(o<t.cache||!!c),!r.visible)return;let h=1-o*.072;r.position.copy(this.spots[o]),c?(r.position.lerp(e,S(.39,.54,n)),h*=1-S(.49,.74,n)):l&&(h*=S(.56,.74,n)),r.scale.setScalar(Math.max(h,1e-4))})}}function ra(s,t,e,i,n){const a=e.clone().sub(t).normalize(),r=F(a.z,0,-a.x).normalize().applyAxisAngle(a,n).multiplyScalar(i),o=s.add(t.x-r.x,t.y-r.y,t.z-r.z,0,1);s.add(t.x+r.x,t.y+r.y,t.z+r.z,1,1),s.add(e.x+r.x,e.y+r.y,e.z+r.z,1,0),s.add(e.x-r.x,e.y-r.y,e.z-r.z,0,0),s.quad(o,o+1,o+2,o+3)}function _v(s,t){const e=be(s),i=[],n=new Ee,a=(e()-.5)*.047,r=.66+e()*.78;i.push(Re([F(0,-.02,0),F(0,.09,0),F(a*.22,.42),F(a,.98,0)],.014,.0018,9));for(let o=0;o<128;o++){const c=o*2.4+e()*.57,l=.085+.905*o/128;if(t&&l>.49&&l<.65)continue;const h=Math.cos(c),d=Math.sin(c),u=!t&&l>.054+e()*.33,f=Math.pow(1-l,.65)*r*(u?.125+.116*e():.027+.125*e()),p=F(l*a,l,0),v=p.clone().add(F(h*f,f*(l*.62-.54+e()*.25),d*f)),g=p.clone().lerp(v,.59);if(g.y-=f*.12,i.push(Re([p,g,v],.0014+f*.011,35e-5,4,1,.12)),!u)continue;const m=v.clone().add(F(h*.021,.009,d*.021)),x=4+Math.floor(e()*5);for(let _=0;_<x;_++){const b=_%2===0?1:-1,M=.14+_/x*.8,T=p.clone().lerp(m,M);T.y-=Math.sin(M*Math.PI)*f*.12;const y=(.04+e()*.044)*(.078+Math.pow(1-l,.53))*(1-M*.36),w=c+b*(.47+.32*e()),L=e()*.8-.54+l*.22,E=T.clone().add(F(Math.cos(w)*y,y*L,Math.sin(w)*y));ra(n,T,E,y*.5,b*(.3+e()*.92)),_<3&&ra(n,T,E,y*.44,-b*(.5+e()*.51))}ra(n,g,m,.032*(1.1-l),.3),ra(n,g,m,.04*(1.1-l),-1.03)}return{trunk:Bi(i),leaves:t?null:n.finish()}}function Mv(s,t,e){const i=be(e),n=t==="aspen",a=s.tips[t],r=new Ee,o=F(),c=F(),l=F();for(let u=0;u<a.length;u+=4){const f=a[u],p=a[u+1],v=a[u+2],g=a[u+3],m=Math.atan2(v-(n?.196*p:0),f),x=i()<g*.53?3:n&&i()<.38?1:2;for(let _=0;_<x;_++){const b=m+i()*2.4-1.2,M=(n?.058:.064)*(.6+.68*i())*(.91+.34*g),T=n?i()*1.78-.91:.05+i()*.76-.32*(1-p);o.set(Math.cos(b),T,Math.sin(b)).normalize(),c.set(f,p,v).addScaledVector(o,-.46*M),l.copy(c).addScaledVector(o,M),ra(r,c,l,M*(n?.29:.496),_*1.46+i()-.57)}}const h=s.meshes[t].clone();if(n)return{trunk:Bi([h,s.meshes.bole.clone()]),leaves:r.finish()};const d=Re([F(0,-.02),F(0,.04),F(.001,.118,.001),F(0,.26)],.011,.0039,8);return{trunk:Bi([h,d]),leaves:r.finish()}}function bv(s){return s.live?s.height<11.6&&(s.seed%13===3||zi(s.x,s.z)<15&&s.seed%4!==1)?7:s.height<15.1&&s.seed%9<4?6:s.seed%5:5}function Sv(s,t,e,i,n=!1){const a=new Ma,r=new ks(16776172,1.8);r.position.set(-3,5,2),a.add(new Nr(14018558,9273182,2.4),r,le(t.trunk,e)),t.leaves&&a.add(le(t.leaves,i));const o=n?.53:.32,c=new Hs(-o,o,.53,-.53,.05,6);c.position.set(0,.5,2);const l=new wi(n?640:384,640,{generateMipmaps:!0,minFilter:1008,samples:4}),h=s.getRenderTarget();return s.setRenderTarget(l),s.setClearColor(0,0),s.render(a,c),s.setRenderTarget(h),l}function Ro(s,t,e){const i=s.onBeforeCompile.bind(s);s.customProgramCacheKey=()=>"canopy-"+e,s.onBeforeCompile=(n,a)=>{i(n,a);const r=n;r.uniforms.wind=t.wind,r.uniforms.seconds=t.seconds,r.uniforms.traveler={value:t.disturbance.value[0]};const o=`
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
  `)}}class wv{stands=[];x=1e3;z=0;constructor(t,e,i,n){const a=Si(i.maps.bark,i.maps["bark-n"],.42,12367791),r=new Dn({map:i.maps.bark,color:11644328}),o=new Dn({map:i.maps.fir,alphaTest:.24,color:8426617,side:2}),c=new Dn({map:i.maps.spruce,side:2,color:12371897,alphaTest:.22}),l=new Dn({map:i.maps.aspen,side:2,color:12170898,alphaTest:.45});Ro(r,n,"stem");for(const p of[o,c,l])Ro(p,n,"tips");const h=be(617),d=zs.slice();for(let p=0;p<7200;p++){const v=h()*Vt,g=192+h()*318,m=Math.sin(v)*g,x=Math.cos(v)*g;Math.max(Math.abs(m),Math.abs(x))<228||d.push({x:m,z:x,y:Fi(m,x)-.58,height:5+h()*18,seed:p*23,radius:.13,live:!0})}const u=Array.from({length:8},()=>[]);for(const p of d)u[bv(p)].push(p);for(let p=0;p<8;p++){const v=u[p],g=p===7?l:p===6?c:o,m=p<6?_v(651+p*211,p===5):Mv(i,p===7?"aspen":"spruce",p*213),x=Sv(e,m,a,g,p===7),_=new Dn({map:x.texture,side:2,alphaTest:.38,color:12960696});_.onBeforeCompile=y=>{y.vertexShader=y.vertexShader.replace("#include <beginnormal_vertex>",`
       vec3 offset=cameraPosition-instanceMatrix[3].xyz;
       vec3 objectNormal=normalize(vec3(offset.x,length(offset.xz)*.61,offset.z));
      `).replace("#include <begin_vertex>",`
        vec3 transformed=vec3(position.x*objectNormal.z,position.y,-position.x*objectNormal.x);
      `)},Ro(_,n,"far");const b=new Cs(new yn(p===7?1.15:.72,1.06).translate(0,.5,0),_,v.length),M=new Cs(m.trunk,r,175),T=m.leaves?new Cs(m.leaves,g,175):null;for(const y of[M,b,T])y&&(y.frustumCulled=!1,y!==b&&(y.receiveShadow=y.castShadow=!0),t.add(y),y.layers.enable(1));this.stands.push({near:M,needles:T,far:b,trees:v,map:x})}const f=[];for(let p=0;p<97;p++){const v=h()*Vt,g=12+h()*161,m=Math.sin(v)*g,x=Math.cos(v)*g;Fi(m,x)<.17||f.push(ga({x:m,y:De(m,x)-.055,z:x},h()*Vt,.45+h()*.88))}t.add(Tr(i.meshes.stump,Si(i.maps.stump),f)),this.update(Ot),this.perches(t,i,a)}update(t){if(Math.abs(t.x-this.x)+Math.abs(t.z-this.z)<3.5)return;this.x=t.x,this.z=t.z;const e=new kt,i=F();for(const n of this.stands){let a=0,r=0;for(const o of n.trees){const c=(t.x-o.x)**2+(t.z-o.z)**2,l=c<47**2&&a<n.near.instanceMatrix.count,h=o.height*(.63+o.seed%82*.0099);i.set(h,o.height,h),l&&(e.makeRotationY(o.seed).scale(i).setPosition(o.x,o.y,o.z),n.near.setMatrixAt(a,e),n.needles?.setMatrixAt(a,e),a++),(!l||c>25**2)&&(e.identity().scale(i).setPosition(o.x,o.y,o.z),n.far.setMatrixAt(r++,e))}for(const o of[n.near,n.needles,n.far])o&&(o.count=o===n.far?r:a,o.instanceMatrix.needsUpdate=!0)}}perches(t,e,i){const n=Si(e.maps.branch,e.maps["branch-n"],.94),a=be(36),r=[],o=Si(e.maps.cedar),c=[];for(const l of ne){const h=new Ue;h.position.set(l.x,l.y,l.z),h.rotation.y=-l.angle;const d=De(l.x,l.z)-l.y-.25;if(l.kind==="post"){const f=le(new is(.243,-d,.243),o);f.position.y=d/2,h.add(f);const p=a()-.5;for(const v of[-2,-1,1,2]){const g=v*3.25,m=l.x+g*Math.cos(l.angle),x=l.z+g*Math.sin(l.angle),_=1.1+a()*.47;c.push(ga({x:m,y:De(m,x)+_*.44,z:x},p*.29,.115,_,.12))}}else{const u=le(e.meshes.branch,n);u.scale.set(1.08,.74,1.26),u.position.set(-.28,-.117,.022),h.add(u);const f=l.kind==="nest",{w:p,height:v,bottom:g,trunk:m,geometry:x}=qd(l);h.add(le(x,i));for(let _=0;_<9;_++){const b=_*2.4,M=F(-1.43+Math.sin(b)*1.28,g,Math.cos(b)*1.3);h.add(le(Re([m[1],M],p*.51,p*.12,7),i))}for(let _=0;_<14;_++){const b=_*2.41+1.41,M=a()*v*.91,T=(.8+a()*.86)*(f?1.44:1),y=Math.sin(b)*T,w=Math.cos(b)*T;if(y>0&&M<2)continue;const L=F(-1.45,M,-.1),E=L.clone().add(F(y,T*(.14+a()*.77),w)),C=L.clone().lerp(E,.6);C.y-=.17,h.add(le(Re([L,C,E],.056+a()*.037,.013,7),i));for(let D=0;D<6;D++){const U=C.clone().lerp(E,D/6),R=U.clone().add(F(a()-.52,a()*.6,a()-.49));h.add(le(Re([U,R],.013,.0019,4),i))}}if(f){const _=[],b=me(li).sub(me(l));for(const L of[-1,1]){const E=[F(-1.39,-.33,L*.05),F(-.995,-.16,L*.24),F(-.755,-.044,L*.29),F(-.49,-.065,L*.26)];_.push(Re(E,.072,.023,8))}const M=me(qo).sub(me(l));M.y-=.035,_.push(Re([F(-1.45,.204,.043),F(-1.565,.414,.344),M.clone().add(F(-.114,.006,.018)),M,M.clone().add(F(.132,-.008,-.052)),M.clone().add(F(.227,.041,-.104))],.064,.014,9));for(const[L,E]of zr.entries())for(const[C,D]of E.entries()){const U=me(D).sub(me(l));U.y-=.036;const R=F(-1.42,U.y-(C?.69:.41),-.1),I=L?F(C?.138:.101,.001,C?-.049:-.023):F(.083,.001,-.133),B=U.clone().sub(I),z=U.clone().add(I),O=z.clone().addScaledVector(I,.55);O.y+=C?.025:-.019;const G=R.clone().lerp(B,.66);if(G.y-=C?.102:.035,_.push(Re([R,G,B,U,z,O],C?.078:.069,.014,10)),!C){const k=U.clone().add(F(-.042,.038,.024)),q=k.clone().add(F(.101,-.002,-.025));_.push(Re([k,q,q.clone().add(F(.037,.012,-.016))],.0048,.0024,5)),_.push(Re([q,q.clone().add(F(.019,.023,.019))],.0034,.0017,5))}if(C){const k=G.clone().add(F(-.17,.38,-.31));_.push(Re([G,k,k.clone().add(F(.058,.21,-.16))],.021,.006,6))}}for(let L=0;L<435;L++){const E=a()*Vt,C=F(Math.sin(E),0,Math.cos(E)),D=F(Math.cos(E),0,-Math.sin(E)),U=.113+a()*.223,R=.119+a()*.179,I=b.clone().addScaledVector(C,U);I.y-=.149+a()*.106-(U-.15)*.36;const B=a()*.06-.026,z=I.clone().addScaledVector(D,-R).addScaledVector(C,a()*.09-.034),O=I.clone().addScaledVector(D,R).addScaledVector(C,a()*.037);z.y+=B+.084*(U-.15),O.y-=B-.019;const G=.0026+a()**2*.01;_.push(Re([z,I,O],G,G*.44,5))}for(let L=0;L<325;L++){const E=L*2.39,C=.146+a()*.269,D=a()*.36+.16,U=b.y+(C-.226)*.53-.067-a()*.082,R=O=>F(b.x+Math.sin(E+O)*C,U+a()*.027,b.z+Math.cos(E+O)*C*.91),I=R(-D),B=R(0),z=R(D);B.y-=.018,_.push(Re([I,B,z],.0029+a()**2*.01,.0012,6))}h.add(le(Bi(_),i));const T=new Gn(1,38,17),y=T.getAttribute("position");for(let L=0;L<y.count;L++){const E=y.getX(L),C=y.getZ(L),D=a()*.108+.935;y.setXYZ(L,E*D,y.getY(L)*D+.29*(E*E+C*C),C*D)}T.computeVertexNormals();const w=le(T,Si(e.maps.soil,void 0,.5,7828850));w.scale.set(.292,.044,.249),w.position.copy(me(li).sub(me(l))),w.position.y-=.117,h.add(w,xv(e,b))}}h.updateMatrixWorld();for(const u of[...h.children])u instanceof Ie&&u.material===i&&(r.push(u.geometry.applyMatrix4(u.matrixWorld)),h.remove(u));t.add(h)}for(const l of Rd){const h=(p,v,g=0)=>F(l.x+p*Math.cos(l.angle)-g*Math.sin(l.angle),l.y+v,l.z+p*Math.sin(l.angle)+g*Math.cos(l.angle)),d=h(-.83,-.18,.035),u=h(.71,.067,.02);r.push(Re([h(-1.51,-.31),d,h(-.23,-.098),h(.19,-.079),u,h(.95,.126,-.075)],.155,.024,14));const f=h(-.31,.169,.27);r.push(Re([d,f,h(-.092,.275,.48)],.06,.009,8));for(let p=0;p<5;p++){const v=u.clone().lerp(d,a()*.2);r.push(Re([v,h(.74+a()*.39,.17+a()*.42,a()-.5)],.012,.002,5))}}t.add(le(Bi(r),i),Tr(new is,o,c,!0))}}function Yd(){const s=new Ee,t=40;for(let e=0;e<=11;e++)for(let i=0;i<=t;i++){const n=i*2*Math.PI/t,a=Math.max(.001,e/11),r=a*Math.cos(n),o=a*Math.sin(n),c=.0057*(1-a*a)+29e-5,l=s.add(.0136*r,.01295*o,c,r,o);e&&i&&s.quad(l-t-2,l-1,l,l-t-1)}return s.finish()}const $d=`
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
`,Kd=`
uniform float radius,blink,night,sun,hatch;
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
 float creaseDepth=abs(disc.y+.104)+.337*disc.x*disc.x;
 float lid=smoothstep(.975-blink*1.04-.03,.975-blink*1.04+.04,creaseDepth);
 body*=1.-.41*smoothstep(.24,.88,disc.y+.08*disc.x*disc.x+blink*.7);
 float curve=disc.y+.08-.216*disc.x*disc.x;
 float lash=hash(floor((disc.x+.136*disc.y)*73.));
 float crease=(1.-smoothstep(.0,.082,abs(curve)))*smoothstep(.78,.96,blink);
 vec3 skin=mix(vec3(.104,.072,.044),vec3(.195,.139,.083),.5+.5*disc.y);
 skin=mix(skin,vec3(.123,.063,.048),hatch)*(.56+.54*lash)*lamp;
 skin*=1.-.67*crease-.49*rim;
 skin*=.84+.16*cos(8.*curve);
 gl_FragColor=vec4(mix(body,skin,lid),1.);
}
`;function Tv(s,t){const e=new ci({uniforms:{...s,blink:t,radius:{value:.696},hatch:{value:1}},vertexShader:$d,fragmentShader:Kd}),i=new Ie(Yd(),e);return i.scale.set(209,198,227),i.position.z=.416,i}class Zd{group=new Ue;blink={value:0};radius={value:.48};constructor(t,e){const i=Yd(),n=new ci({uniforms:{...t,blink:this.blink,radius:this.radius,hatch:{value:0}},vertexShader:$d,fragmentShader:Kd});for(const a of[-1,1]){const r=new Ie(i,n);a<0?r.position.set(.00364,.4435,.11355):r.position.set(.0673,.44225,.11208),r.rotation.y=a*.272,r.applyMatrix4(e),this.group.add(r)}}update(t,e){this.radius.value=j(.435+.313*t,.43,.78),this.blink.value=e}}function Mh(s,t){const e=Qt(s);return Math.abs(e)>Math.PI-.32&&e*t<0&&Math.abs(t)>.3?e-Math.sign(e)*Math.PI*2:e}class _a{velocity=0;reset(){this.velocity=0}update(t,e,i,n,a){const r=Math.ceil(a*120);for(let o=0;o<r;o++){const c=a/r,l=Math.exp(-i*c),h=t-e,d=this.velocity+i*h,u=e+(h+d*c)*l;this.velocity=j((this.velocity-d*i*c)*l,-n,n),t+=j(u-t,-n*c,n*c)}return t}}class jd{bearing=0;gaze=0;shift=0;dip=0;left={bearing:0,lift:0};right={bearing:0,lift:0};pivot=null;sight=new _a;reset(t,e){this.bearing=this.left.bearing=this.right.bearing=Qt(t),this.gaze=e,this.sight.reset(),this.left.lift=this.right.lift=this.shift=this.dip=0,this.pivot=null}update(t,e,i){const n=Math.ceil(i*120);for(let a=0;a<n;a++)this.advance(t,e,i/n)}advance(t,e,i){const n=this.bearing;if(!this.pivot){const o=Mh((e??t)-this.bearing,this.gaze),c=e!==void 0;if(Math.abs(o)>(c?.045:1.34)){const l=Math.sign(o)*Math.min(.82,Math.abs(o)-(c?0:.53));this.pivot={from:this.bearing,arc:l,elapsed:0,duration:.26+.17*Math.abs(l)-.11*S(1.45,2.4,Math.abs(o))}}}if(this.pivot){const o=this.pivot;o.elapsed+=i;const c=j(o.elapsed/o.duration),l=Math.sign(o.arc),h=l>0?this.right:this.left,d=l>0?this.left:this.right,u=S(.08,.47,c),f=S(.53,.92,c),p=S(0,.6,Math.abs(o.arc)),v=.008+.016*p;h.bearing=Qt(o.from+o.arc*u),d.bearing=Qt(o.from+o.arc*f),h.lift=v*4*u*(1-u),d.lift=v*4*f*(1-f),this.bearing=Qt(o.from+o.arc*S(.03,.97,c));const g=S(0,.18,c)-2*S(.33,.67,c)+S(.82,1,c);this.shift=-l*g*(.005+.009*p),this.dip=(.003+.003*p)*Math.sin(2*Math.PI*c)**2,c===1&&(this.pivot=null)}const a=this.gaze-Qt(this.bearing-n),r=j(Mh(t-this.bearing,a),-2.04,2.04);this.gaze=j(this.sight.update(a,r,32,8.15,i),-2.04,2.04)}}const Jd=[[.409,.162],[.457,.158],[.505,.145],[.552,.133],[.592,.11],[.632,.075],[.658,.033],[.677,-.016],[.653,-.073],[.605,-.132]],Rl=s=>[.309+s*.119/9,-.092-.048*s/9],Ev=Jd.map(([s,t],e)=>{const[i,n]=Rl(e),a=Math.hypot(s-i,t-n);return{x:(s-i)/a,z:(t-n)/a}});function bh(s,t=!1,e=!1){const i=[],n=[],a=new Ee,r=be(s<0?7892:201),o=(l,h)=>{const d=j((h+.167)/.33);return .027-.026*d+.037*Math.sin(d*Math.PI)-.012*S(.45,.67,l)};function c(l,h,d,u,f,p=0,v=0,g=-1){const m=Math.floor(r()*4),x=h[0]-l[0],_=h[1]-l[1],b=Math.hypot(x,_),M=u<2?17:8,T=u<2?6:4,y=(.83+.46*r())*(u===3?1.49:u===2?1.23:1.11),w=(r()-.5)*.004+v;for(let L=0;L<=M;L++){const E=Math.sin(.5*Math.PI*L/M),C=Math.sin(E*Math.PI),D=Math.sqrt(Math.max(9e-4,1-j((E-(u<2?.852:.753))/(u<2?.148:.247))**2))*rt(.38,1,S(0,.34,E)),U=p*C;for(let R=0;R<=T;R++){const I=2*R/T-1,B=I*d*D*(I>0&&u===0?.72:1),z=l[0]+x*E+(B+U)*_/b,O=l[1]+_*E-(B+U)*x/b,G=t?.029-.036*S(.095,.37,O):o(z,O),k=u===3?-.017*(1-S(0,.31,E))+.003*C:0,tt=(g===-2?-.064*(1-S(0,.94,E)):0)+G+f+w*E+d*(.135*(1-I*I)+I*.085)*D+.0028*C+k,at=a.add(s*z,tt,O,(m+.014+.972*R/T)*.25,(u+.006+.986*E)*.25);i.push(g),n.push(S(.075,1,E));const X=rt(u===3?.86:.46,1.15,S(.04,.88,E))*(1-.185*I*I);a.col.push(...[1.03,.97,.94].map(nt=>nt*y*X)),L&&R&&a.quad(at-T-2,at-T-1,at,at-1,s>0)}}}if(t)for(let l=0;l<12;l++){const h=(l-5.5)/5.5;c([h*.037,.092],[h*.107,.362-h*h*.043],.023,1,.012*(1-h*h),h*.009,0,l)}else{for(let l=0;l<21;l++){const h=l/20,d=.039+h*.453,u=Math.min(-.115,-.124-.042*S(.12,.361,d))+.034*S(.386,.5,d);c([d,u],[d+.032,.092+.04*(1-h)],.036,1,-.008,.008)}for(let l=0;l<14;l++){const h=l/13,d=.056+.266*h,u=-.076+.018*Math.sin(h*Math.PI)-.043*h*h;c([d,u],[d+.012+.047*h,.167+.021*Math.sin(h*Math.PI)],.028,1,.001,-.004,-.001)}for(let l=0;l<10;l++){const h=l/9;c(Rl(l),Jd[l],.034+.004*Math.sin(h*3.14),0,.001+.004*h,.005+.012*h,-.008*h,l)}for(let l=0;l<3;l++){const h=21+l*3;for(let d=0;d<=h;d++){const u=d/h,f=.042+.36*u,p=-.104-.071*S(.1,.385,f),v=.024*Math.sin(Math.PI*u),g=[.222,.157,.11][l],m=S(.58,1,u),x=p+v+r()*.011,_=f+m*(.16-l*.035)+.013,b=x+g*(1-m*.64+r()*.048);c([f,x],[_,b],.023+.008*m,l===0?2:3,.008+l*.0045,.004)}}for(let l=0;l<9;l++){const h=.022+l*.013;c([h,-.089-l*.004],[h+.055,.069+.032*r()],.018+r()*.007,3,.026-.001*l,-.024,-.002*l)}if(e)for(let l=0;l<14;l++){const h=Math.sin(l*Math.PI/13),d=-.119+l*.012,u=.114+.039*h+.018*r();c([.037+h*.012,d],[u,d+.065+r()*.027],.0137,3,-.009-.004*r(),-.009,0,-2)}for(let l=0;l<4;l++)c([.305+.015*l,-.14],[.419+l*.017,-.096-.013*l],.021,2,.021,-.009,.001*l,10)}return{g:a.finish(),slot:i,bendWeight:n}}class Cl{group=new Ue;pair=[];tail;constructor(t,e={value:0},i=!1){const n=new He({map:t.maps.feathers,roughness:.89,alphaTest:.4,side:2,vertexColors:!0});n.onBeforeCompile=r=>{r.uniforms.plumageWet=e,r.uniforms.corvid={value:i},r.fragmentShader=`uniform bool corvid; uniform float plumageWet;
`+r.fragmentShader.replace("#include <color_fragment>",`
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
    `)};for(const r of[-1,1]){const o=bh(r,!1,!i),c=new ss(o.g,n,15,(l,h,d,u)=>{if(o.slot[u]===-2){const g=o.bendWeight[u],m=[g];return m[14]=1-g,m}const f=S(.129,.256,Math.abs(l)),p=S(.307,.43,Math.abs(l)),v=[1-f,f-p,p];if(o.slot[u]>=0){const g=p*o.bendWeight[u];v[2]-=g,v[3+o.slot[u]]=g}return v});this.group.add(c.mesh),this.pair.push(c)}const a=bh(1,!0);this.tail=new ss(a.g,n,12,(r,o,c,l)=>{const h=[];return h[a.slot[l]]=1,h}),this.group.add(this.tail.mesh)}update(t,e,i=0,n,a,r){const o=S(.045,.96,t.spread);if(this.group.visible=o>.01,!this.group.visible)return;const c=t.phase*Vt,l=Math.cos(c),h=.5-.5*l,d=t.beating*(1-t.tuck)*S(0,.74,t.spread),u=1-o,f=a!==void 0,p=S(f?.045:.078,.77,t.spread+.52*t.tuck),v=f?S(0,.09,a)*4*u*o:0,g=f?0:S(.04,.37,t.spread)*(1-S(.38,.89,t.spread))*t.beating*(1-t.tuck),m=t.flare,x=d*Math.cos(c-.57),_=d*h;for(const[D,U]of this.pair.entries()){const R=D?1:-1,I=v*(.86+R*(.039+.088*t.bank)),B=F(.339*R,.056,-.121),z=F(.192*R,.053,-.058),O=F(.059*R,.049,-.077),G=.023*Math.sin(e*4.2+R*.61)+.008*Math.sin(e*11.7),k=R*t.bank*(.077+.021*l),q=-d*(.76*Math.sin(c+.12)+.064*Math.sin(c*2+.3)),tt=.105+I*(.246+.023*R)+G+m*.29-k+q+.866*g+i*(.32+R*.39),at=.91*u+.476*I+.18*_-.11*m-.062*g+i*(.27-R*.12),X=.202*I+.154*d*l+.295*m,nt=$t(X,-R*at,R*tt),ut=O.clone(),lt=f?S(0,.147,a):0;if(p<1||lt>0){const zt=F(R*.052,.04,-.005),qt=$t(0,.12*R,-1.43*R);n&&(zt.applyMatrix4(n),qt.premultiply(new kt().extractRotation(n))),ut.lerp(zt,1-p*(1-lt));const Zt=new Ne().setFromRotationMatrix(qt);Zt.slerp(new Ne().setFromRotationMatrix(nt),p),nt.makeRotationFromQuaternion(Zt)}const ct=oi(1-.632*u,1-.576*u,1-.644*u+.206*g),dt=new Ne().setFromRotationMatrix(nt).slerp(new Ne().setFromRotationMatrix($t(.51*m,0,R*.12*tt)),p*(1-lt));U.set(14,ye(O,new kt().makeRotationFromQuaternion(dt).multiply(ct),ut));const wt=ye(O,nt.multiply(ct),ut);U.set(0,wt);const ht=-.081+.39*I+.38*g+.41*_+.159*d*Math.cos(c+.46),Rt=wt.clone().multiply(ye(z,$t(-.1*_,R*(.065+.827*I+.54*_-.17*u),R*ht)));U.set(1,Rt);const Dt=.009-.62*I-.42*g+.362*d*Math.cos(c-.37)-.639*_-.116*m+i*(.26+R*.08),Pt=Rt.clone().multiply(ye(B,$t(.106*m-.407*_,-R*(.062+1.22*I+.557*_+u*.51),R*Dt)));U.set(2,Pt);for(let zt=0;zt<10;zt++){const qt=zt/9,Zt=Ev[zt],[se,Xt]=Rl(zt),ve=F(se*R,.043,Xt),ze=F(-Zt.z,0,Zt.x*R),Pe=F(Zt.x*R,0,Zt.z),Be=(.069+.112*qt)*d*Math.cos(c-.53-.31*qt)+G*qt*.49+.069*I*qt-.025*m+.016*Math.sin(31*e+zt*.47)*qt*_,W=(.012*m-.071*I+.005*_+.002*d)*(zt-4.5),Je=new kt().makeRotationAxis(ze,Be).multiply($t(0,R*W)).multiply(new kt().makeRotationAxis(Pe,R*(.23+.31*qt)*(_+.33*I)));U.set(3+zt,Pt.clone().multiply(ye(ve,Je)))}U.set(13,Pt.clone().multiply(ye(B,$t(0,.102*m*R,R*(.22*m+.097*_)))))}const b=.51+.93*m+.245*Math.abs(t.bank)+.11*d-.22*t.tuck,M=.65*t.alpha-.129*t.dive+.29*m+.061*x,T=$t(M,-t.bank*.164,-t.bank*.115),y=f?Math.min(t.spread,Math.exp(-Sl*a)):t.spread,w=n?S(1.17,.16,Math.atan2(-n.elements[6],n.elements[5])):0,L=Math.max(w,1-S(.03,.65,y+.51*t.tuck)),E=F(0,0,.098);if(L>0){const D=F(0,-.078,.012);n&&D.applyMatrix4(n),E.lerp(D,L);const U=$t(1.28);n&&U.premultiply(new kt().extractRotation(n));const R=new Ne().setFromRotationMatrix(T);T.makeRotationFromQuaternion(R.slerp(new Ne().setFromRotationMatrix(U),L))}if(r){const D=S(.036,.81,y+.51*t.tuck),U=F(0,-.121,.117).applyMatrix4(r);E.lerp(U,D);const R=F(0,-.247,.182).applyMatrix4(r),I=new Ne().setFromRotationMatrix($t(Math.atan2(U.y-R.y,R.z-U.z))),B=new Ne().setFromRotationMatrix(T);T.makeRotationFromQuaternion(B.slerp(I,4*D*(1-D)))}const C=ye(F(0,r?.028:0,.098),T.multiply(oi(1-.55*L,1-.38*L,1-.55*L)),E);for(let D=0;D<12;D++){const U=(D-5.5)/5.5,R=.27-.043*U*U,I=Math.atan2(U*(.107*b-.037),R)-Math.atan2(U*.07,R);this.tail.set(D,C.clone().multiply(ye(F(.037*U,.026,.092),$t(.049*U*U*m+.021*U*t.bank,I,.012*U))))}}}function Qo(s,t,e){const i=s.getAttribute("position"),n=s.getAttribute("uv"),a=s.getAttribute("normal"),r=s.getIndex(),o=new Ee,c=new Int32Array(i.count),l=F();function h(u){c.fill(-1);const f=u?.053:.085;for(let p=0;p<i.count;p++){const v=i.getX(p),g=i.getY(p),m=i.getZ(p),x=g+e,_=(u?.383-x:x-.329)/f;if(_>1.02)continue;l.fromBufferAttribute(a,p);let b=1;if(_>0){b=Math.sqrt(Math.max(1e-4,1-_*_));const M=(u?1:-1)*_/(b*f);l.y=l.y*b-M*((v-t.x)*l.x+(m-t.z)*l.z),l.normalize()}c[p]=o.add(t.x+(v-t.x)*b,g,t.z+(m-t.z)*b,n.getX(p),n.getY(p)),o.normals.push(l.x,l.y,l.z)}for(let p=0;p<r.count;p+=3){const v=c[r.getX(p)],g=c[r.getX(p+1)],m=c[r.getX(p+2)];v>=0&&g>=0&&m>=0&&o.faces.push(v,g,m)}}h(!1);const d=o.pos.length/3;return h(!0),s.dispose(),{full:o.finish(),firstHead:d}}const $i=[.271,.312,.351,.396];function Qd(s){const t=S($i[0],$i[1],s),e=S($i[1],$i[2],s),i=S($i[2],$i[3],s);return[1-t,t-e,e-i,i]}class tu{turn=0;nod=0;delayedTurn=0;delayedNod=0;speed=0;ready=!1;reset(){this.ready=!1}follow(t,e,i){this.ready||(this.turn=this.delayedTurn=t,this.nod=this.delayedNod=e,this.speed=0,this.ready=!0);const n=1-Math.exp(-27*i),a=1-Math.exp(-12*i);return this.turn=rt(this.turn,t,n),this.nod=rt(this.nod,e,n),this.delayedTurn=rt(this.delayedTurn,this.turn,a),this.delayedNod=rt(this.delayedNod,this.nod,a),this.speed=rt(this.speed,j(Math.hypot(t-this.turn,e-this.nod)*6),n),{turn:j(t-this.turn,-.31,.31),nod:j(e-this.nod,-.25,.25),motion:this.speed}}pose(t,e,i,n,a,r,o,c,l=0,h=.256){const u=F(i.x,$i[0]-h,i.z+.032).clone().applyMatrix4(n),f=i.clone().applyMatrix4(n),p=f.clone().sub(u).normalize(),v=a.clone().sub(u).normalize(),g=new Ne().setFromUnitVectors(p,v),m=a.clone().sub(f),x=new Ne,_=F();n.decompose(F(),x,_);const b=j(this.delayedTurn,-1.95,1.95),M=j(this.delayedNod,-1.13,.73);for(let T=0;T<3;T++){const y=$i[T+1],w=(y-$i[0])/($i[3]-$i[0]),L=4*w*(1-w),E=F(i.x,y-h,i.z+.032*(1-w)**2),C=E.clone().applyMatrix4(n).addScaledVector(m,w*(1-.67*l));C.x+=L*(.006*Math.sin(b)+.007*(this.turn-this.delayedTurn)),C.y+=L*(.003*c+.005*r),C.z-=L*(.007*r+.006*o);const D=[.29,.72,.9][T]*(1-.84*l),U=new Ne().slerp(g,D).multiply(x),R=j(this.turn-this.delayedTurn,-.41,.41)*.12,I=M*w*.18*(1-r)*(1-l),B=new kt().makeRotationFromQuaternion(U).multiply($t(I,-b*[.052,.15,.295][T],-R*w)),z=1+.035*L*this.speed+.034*L*c-.041*w*(1-r);B.multiply(oi(rt(_.x,1-.049*r,w)*z,_.y,rt(_.z,1-.07*r,Math.min(1,w*1.56))*(1+.022*L*c-.19*l*w))),t.set(e+T,ye(E,B,C))}}}function Av(s,t,e,i){const n=[];let a=s[s.length-1],r=t*a.s+e*a.t-i;for(const o of s){const c=t*o.s+e*o.t-i;if(c<0!=r<0){const l=r/(r-c);n.push({s:rt(a.s,o.s,l),t:rt(a.t,o.t,l),a:rt(a.a,o.a,l),b:rt(a.b,o.b,l)})}c<0&&n.push(o),r=c,a=o}return n}const Rv=[[0,-1,0],[0,1,1],[1,0,1],[-1,0,1],[1,-1.16,.49],[-1,-1.16,.49],[1,1.14,1.81],[-1,1.14,1.81],[1,4.4,4.76],[-1,4.4,4.76]],Sh=(s,t,e)=>(e+32)*4096+(t+32)*64+(s+32),cn=s=>Math.floor(s/.023);function Cv(s,t,e,i){const n=s.getAttribute("position"),a=s.getAttribute("normal"),r=s.getAttribute("uv"),o=s.getIndex(),c=new Ee,l=be(94218),h=F(),d=F(),u=F(),f=F(),p=F(),v=F(),g=F(),m=F(),x=[],_=[],b=F(0,0,1).applyAxisAngle(F(0,1,0),-.59),M=new Map,T=[],y=(k,q)=>{const tt=M.get(k);tt?tt.push(q):M.set(k,[q])};for(let k=0;k<o.count;k+=3){const q=o.getX(k),tt=q>=t,at=n.getY(q)+.256;if(tt?at<.317||at>.492:at<.165||at>.395)continue;h.fromBufferAttribute(n,q),d.fromBufferAttribute(n,o.getX(k+1)).sub(h),u.fromBufferAttribute(n,o.getX(k+2)).sub(h);const X=m.crossVectors(d,u).length();if(X<25e-8||Math.abs(m.normalize().dot(f.fromBufferAttribute(a,q)))<.72||(m.copy(h).addScaledVector(d,1/3).addScaledVector(u,1/3),y(Sh(cn(m.x),cn(m.y),cn(m.z)),k),tt?at<.36||at>.478:at<.22||at>.354))continue;const nt=Math.floor(X*(tt?8050:3260)+l());for(let ut=0;ut<nt;ut++)T.push(k)}function w(k,q,tt){return m.fromBufferAttribute(n,k).sub(p),{s:m.dot(g)/E,t:m.dot(v)/L,a:q,b:tt}}let L=0,E=0,C=0,D=0,U=0;function R(k,q){const tt=o.getX(k),at=o.getX(k+1),X=o.getX(k+2);if(tt>=t!==q||m.fromBufferAttribute(a,tt).dot(f)<.58)return;const nt=m.fromBufferAttribute(n,tt).sub(p);if(Math.abs(nt.dot(f))>.019||Math.abs(nt.dot(g))>E+.012||Math.abs(nt.dot(v)-.5*L)>.5*L+.012)return;let ut=[w(tt,1,0),w(at,0,1),w(X,0,0)];for(const[dt,wt,ht]of Rv)if(ut=Av(ut,dt,wt,ht),ut.length<3)return;const lt=c.pos.length/3,ct=(dt,wt)=>m.fromBufferAttribute(dt,tt).multiplyScalar(wt.a).addScaledVector(h.fromBufferAttribute(dt,at),wt.b).addScaledVector(d.fromBufferAttribute(dt,X),1-wt.a-wt.b);for(const dt of ut){const{s:wt,t:ht}=dt;ct(a,dt).normalize(),m.addScaledVector(g,wt*.085).addScaledVector(v,.083*(ht-.5)).normalize(),c.normals.push(m.x,m.y,m.z),ct(n,dt);const Rt=C*(1-(1-ht)**1.4)-.0011*(1-ht)**2-51e-5*wt*wt*ht;m.addScaledVector(f,Rt).addScaledVector(g,D*ht*ht).addScaledVector(v,.0012*ht*ht);const Dt=r.getX(tt)*dt.a+r.getX(at)*dt.b+r.getX(X)*(1-dt.a-dt.b),Pt=r.getY(tt)*dt.a+r.getY(at)*dt.b+r.getY(X)*(1-dt.a-dt.b),zt=c.add(m.x,m.y,m.z,Dt,Pt);zt>=lt+2&&c.faces.push(lt,zt-1,zt),x.push(wt,ht,U),_.push(Number(q))}}for(const k of T){const q=o.getX(k),tt=o.getX(k+1),at=o.getX(k+2),X=q>=t,nt=Math.sqrt(l()),ut=nt*l();p.fromBufferAttribute(n,q).multiplyScalar(1-nt).addScaledVector(d.fromBufferAttribute(n,tt),nt-ut).addScaledVector(u.fromBufferAttribute(n,at),ut),f.fromBufferAttribute(a,q).multiplyScalar(1-nt).addScaledVector(d.fromBufferAttribute(a,tt),nt-ut).addScaledVector(u.fromBufferAttribute(a,at),ut).normalize();const lt=m.copy(p).sub(e).dot(b),ct=p.y+.256;if(Math.abs(f.y)>.77||X&&(lt<-.035||lt<.001&&ct>.398))continue;const dt=(X?.28:.42)+l()*.14;if(v.set(X?b.x*dt:0,-1,X?b.z*dt:dt),v.addScaledVector(f,-f.dot(v)).normalize(),v.lengthSq()<.8)continue;v.applyAxisAngle(f,(l()-.5)*.32+.086*Math.cos(66*p.x+28*p.z)),g.crossVectors(v,f).normalize(),L=(.014+.014*l())*(X?.86:1.19)*(1-.38*S(.417,.48,ct)),E=L*(.15+.109*l()),C=L*(.058+.065*l()),D=L*(l()-.5)*.108,U=.03+.96*l();const wt=L*.55+.012,ht=p.clone().addScaledVector(v,.5*L);for(let Rt=cn(ht.x-wt);Rt<=cn(ht.x+wt);Rt++)for(let Dt=cn(ht.y-wt);Dt<=cn(ht.y+wt);Dt++)for(let Pt=cn(ht.z-wt);Pt<=cn(ht.z+wt);Pt++){const zt=M.get(Sh(Rt,Dt,Pt));if(zt)for(const qt of zt)R(qt,X)}}const I=F(),B=F();for(let k=0;k<o.count;k+=3){const q=o.getX(k),tt=o.getX(k+1),at=o.getX(k+2),X=q<t,nt=n.getY(q)+.256;if(X?nt<.294||nt>.356:nt<.353||nt>.408)continue;p.fromBufferAttribute(n,q);const ut=m.copy(p).sub(e).dot(b),lt=!X&&ut<-.038&&nt<.376;if((X?Math.hypot(p.x-.006,nt-.325)>.063||p.z>-.096:!lt&&(nt<.36||ut<-.073))||(f.fromBufferAttribute(a,q).normalize(),f.y<(lt?-.996:-.89)||f.y>(X?.91:.64)))continue;d.fromBufferAttribute(n,tt).sub(p),u.fromBufferAttribute(n,at).sub(p);const ct=Math.floor(m.crossVectors(d,u).length()*(X?139e3:lt?336e3:119e3)+l());I.set(f.z,0,-f.x).normalize();for(let dt=0;dt<ct;dt++){const wt=Math.sqrt(l()),ht=wt*l(),Rt=r.getX(q)*(1-wt)+r.getX(tt)*(wt-ht)+r.getX(at)*ht,Dt=r.getY(q)*(1-wt)+r.getY(tt)*(wt-ht)+r.getY(at)*ht;B.copy(p).addScaledVector(d,wt-ht).addScaledVector(u,ht).addScaledVector(f,-74e-5);const Pt=X?.006+.016*l()**1.6:lt?(.0067+.0105*l()**1.86)*(1-.53*S(.366,.377,nt)):(.004+.01*l()**1.7)*(1-.46*S(.382,.408,nt)),zt=l()-.5,qt=(104e-6+l()**1.6*476e-6)*(lt?1.27:1),Zt=c.pos.length/3;for(const se of[0,.37,.724,1])for(const Xt of se===1?[0]:[-1,1]){const ve=qt*(1.03-.86*se)*Xt+Pt*zt*(.31*se*se+.216*Math.sin(se*4));m.copy(B).addScaledVector(I,ve),c.add(m.x,m.y-68e-5*se,m.z,Rt+ve*.82,Dt+.0016*se),c.normals.push(f.x,f.y,f.z),x.push(zt+Xt*2,se,X?-Pt-.04:-Pt),_.push(+!X)}c.quad(Zt,Zt+2,Zt+3,Zt+1),c.quad(Zt+2,Zt+4,Zt+5,Zt+3),c.faces.push(Zt+4,Zt+6,Zt+5)}}const z=n.count,O=Bi([s,c.finish()]),G=new Float32Array(O.getAttribute("position").count*3);return G.set(x,z*3),O.setAttribute("vane",new Xe(G,3)),{full:O,hood:k=>k<z?k>=t:!!_[k-z]}}const Ki=.59,kn=Ii(-.004,-.256,0).multiply($t(0,Math.PI-Ki)),bi=F(.0315,.397,.05).applyMatrix4(kn),Pv=F(.035,.443,.127).applyMatrix4(kn),Co=F(.035,.3931,.1481).applyMatrix4(kn),hn=F(-.005,-.237,-.037),Lv=F(.035,.403,.124).applyMatrix4(kn);function Dv(){const s=new Ee;for(let e=0;e<=9;e++){const i=e/9;for(let n=0;n<=12;n++){const a=n*Math.PI/6,r=.011*Math.sqrt(1-.986*i*i),o=s.add(r*Math.cos(a),r*.46*Math.sin(a)-.002*Math.sin(i*Math.PI),.027*i,0,0),c=.032+.017*Math.sin(a);n<=6?s.col.push(.098,.034,.031):s.col.push(c,c*.97,c*1.14),n&&e&&s.quad(o-14,o-13,o,o-1)}}const t=new Ie(s.finish(),new He({roughness:.58,vertexColors:!0,side:2}));return t.position.copy(F(.035,.399,.117).applyMatrix4(kn)),t.visible=!1,t}const wh=F(0,.048,-.022);function Iv(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=s.getAttribute("uv"),n=new Ee,a=be(314),r=F(),o=F(),c=F(),l=F(),h=F();for(let d=0;d<24400;d++){const u=Math.floor(a()*t.count);r.fromBufferAttribute(t,u),o.fromBufferAttribute(e,u);const f=r.y+.256,p=(r.z-bi.z)*Math.cos(Ki)-(r.x-bi.x)*Math.sin(Ki),v=f>.367&&f<.425&&p>-.061;if(f<.072||f>.35&&p<-.04&&f<.494&&!v||o.y<-.7)continue;const g=f>.491&&Math.abs(r.x)>.037,m=17e-5+68e-5*a(),x=.0025+a()**2*(g?.01:v?.008:.007);c.copy(r).addScaledVector(o,-72e-5),l.set(o.z,0,-o.x).normalize().multiplyScalar(m),h.copy(c).addScaledVector(o,x*(.22+.42*a())),h.y+=x*(g?.65:-1),g&&(h.x+=Math.sign(r.x)*x*.65),h.z+=x*(g||v?.23:.51),v&&(h.x-=x*.23);const _=i.getX(u),b=i.getY(u),M=n.add(c.x-l.x,c.y,c.z-l.z,_-7e-4,b);n.add(c.x+l.x,c.y,c.z+l.z,_+7e-4,b),n.add(h.x,h.y,h.z,_,b+.0027),g?n.faces.push(M,M+1,M+2):n.faces.push(M,M+2,M+1);for(let T=0;T<3;T++)n.normals.push(o.x,o.y,o.z)}return n.finish()}function Fv(s){const t=s.meshes.owl.clone().applyMatrix4(kn),e=Qo(Iv(t),bi,.256),{full:i,firstHead:n}=Qo(t,bi,.256),a=i.getIndex().count,r=Cv(i,n,bi),o=r.full.getAttribute("position").count;return e.full.setAttribute("vane",new Xe(new Float32Array(e.full.getAttribute("position").count*3),3)),{full:Bi([r.full,e.full]),hood:h=>h<o?r.hood(h):h-o>=e.firstHead,base:a}}const Th=new WeakMap;function Nv(s,t,e,i){const n=t+.256;if(i){const h=(s-bi.x)*Math.cos(Ki)+(e-bi.z)*Math.sin(Ki),d=(e-bi.z)*Math.cos(Ki)-(s-bi.x)*Math.sin(Ki),u=S(.466,.514,n)*S(.016,.046,Math.abs(h)),f=S(.386,.349,n)*S(-.104,-.093,d)*(.47+.53*S(.042,-.027,d));return f>0?[0,1-f,0,0,0,0,0,0,0,0,0,f]:[0,1-u,0,0,0,h<0?u:0,0,h>=0?u:0]}const a=S(.156,.093,n)*S(.074,.036,e),r=S(.19,.071,n)*S(.059,.13,e),o=(1-a)*(1-r)*Math.max(S(.056,.118,Math.abs(s)),S(.014,.126,e));if(n>.271){const[h,d,u,f]=Qd(n);return[h*(1-o),0,0,0,h*o,0,0,0,d,u,f]}const c=a*S(.052,.025,n)*S(-.039,-.084,e),l=[Math.max(0,1-a-r-o),0,s<0?a-c:0,r,o,0,s<0?0:a-c];return c&&(l[s<0?12:13]=c),l}class Pl{constructor(t,e,i=!1){this.female=i;let n=Th.get(t);n||(n=Fv(t),Th.set(t,n));const{full:a,hood:r,base:o}=n,c=Si(t.maps.mantle,t.maps["mantle-n"],.56);i&&(this.random=be(9183),this.nextBlink=1.43,this.group.scale.set(1.104,1.061,1.079),c.color.setRGB(.968,.882,.825)),c.onBeforeCompile=l=>{l.uniforms.eyePoint={value:this.eye},l.uniforms.plumageWet=this.wet,l.uniforms.puff=this.throat,l.uniforms.pressure=this.pressure,l.uniforms.entrained=this.drag,l.uniforms.skull=this.skull,l.fragmentShader=`uniform float plumageWet;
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
   `)},this.body=new ss(a,c,14,(l,h,d,u)=>Nv(l,h,d,r(u))),this.full=a,this.distant.setIndex(a.getIndex());for(const[l,h]of Object.entries(a.attributes))this.distant.setAttribute(l,h);this.distant.setDrawRange(0,o),this.wings=new Cl(t,this.wet),this.eyes=new Zd(e,kn),this.body.joints[1].add(this.eyes.group,this.jaw),this.group.add(this.body.mesh,this.wings.group)}female;group=new Ue;gaze=0;tilt=0;eye=F();claws=F();bill=F();inside=F();catchPoint=F();jaw=Dv();body;wings;eyes;age=0;nextBlink=3.48;random=be(2258);roll=0;preen=0;wet={value:0};hinge=0;display=0;throat={value:0};initialized=!1;bearing=0;perch=new jd;neck=new tu;azimuth=new _a;elevation=new _a;impact=1;listenFor=0;stroke=null;pressure={value:new Me};drag={value:new Me};skull={value:F()};full;distant=new ai;aloft=!1;landingOffset=F();push;get takingOff(){return this.push?this.group.position:void 0}pitch=0;bank=0;get landing(){return this.aloft||this.impact>=.48?void 0:{time:this.impact,offset:this.landingOffset}}get gazeBearing(){return this.bearing+this.gaze}detail(t,e){const i=t.position.distanceTo(this.eye)*Math.tan(t.fov*Math.PI/360);this.body.mesh.geometry=i<(e?1.24:2.8)?this.full:this.distant}resetPose(){this.initialized=this.aloft=!1,this.age=0,this.nextBlink=this.female?1.43:3.48,this.random=be(this.female?9183:2258),this.display=this.throat.value=0,this.perch.reset(0,0),this.neck.reset(),this.azimuth.reset(),this.elevation.reset(),this.impact=1,this.push=void 0,this.listenFor=0,this.stroke=null,this.landingOffset.set(0,0,0),this.preen=this.pitch=this.roll=this.bank=0}update(t,e,i,n){const a=e.time;this.age+=n,t.flying?!this.aloft&&this.initialized&&i.looseWing===void 0&&t.spread<.86&&(this.push={from:this.group.position.clone(),grip:this.claws.clone(),time:0},this.landingOffset.set(0,0,0)):this.push=void 0,this.push&&(this.push.time+=n)>=.146&&(this.push=void 0);const r=this.push,o=r?S(0,.032,r.time)*S(.126,.036,r.time):0;if(t.flying){const{phase:Z,beating:Q,bank:ft,spread:gt,flare:vt,alpha:Nt,dive:Yt,tuck:mt}=t,Bt=Math.max(gt,(this.stroke?.spread??0)*Math.exp(-12*n));this.stroke={phase:Z,beating:Q,bank:ft,spread:Bt,flare:vt,alpha:Nt,dive:Yt,tuck:mt}}else if(this.stroke&&this.stroke.spread>.035){const Z=this.stroke,Q=Math.exp(-13*n);Z.phase=(Z.phase+n*3.68*Math.exp(-13*(this.aloft?0:this.impact)))%1,Z.beating*=Q,Z.flare*=Math.exp(-7.1*n),Z.tuck*=Q,Z.bank*=Q,Z.dive*=Q,Z.alpha*=Q;const ft=Sl*n;Z.spread=Math.min(Z.spread,Z.spread*Math.exp(-ft)+t.spread*ft)}else this.stroke=null;const c=this.stroke??t;this.wet.value=e.wet;const l=this.preen=oe(this.preen,i.preen??0,9,n),h=S(.04,.96,t.spread+.36*c.tuck),d=h*(1-.39*c.flare),u=i.listening?1:0;this.listenFor=u?this.listenFor+n:0;const f=i.gulp??0,p=i.gape??0;this.jaw.visible=p>.003,this.jaw.rotation.set(.16+.69*p,Math.PI-Ki,0,"YXZ");const v=i.call,g=i.settle??0,m=i.bow??0,x=t.flying?0:i.display??+(v>.055),_=this.display=oe(this.display,x,x?13.3:t.flying?17:3.5,n);this.throat.value=oe(this.throat.value,.73*v+.27*_+.83*f,32,n);const b=_*(this.female?.45:1)*(1-g)*(1-m),M=i.offering??0,T=S(0,.127,M)*(1-S(.174,.288,M)),y=S(.24,.52,M)*(1-S(.787,1,M)),w=S(.423,.531,M)*(1-S(.696,.796,M)),L=Math.sin(y*Math.PI*3),E=i.outlying?.102:.389,C=i.outlying?t.perch?.angle??0:-.108,D=this.female?a*.93+.721:a,U=Math.sin(D*2.18)+.28*Math.sin(D*4.5+.48),R=.0045*U*(1-d),I=c.beating*(1-c.tuck)*h,B=I*(.008*Math.sin(c.phase*Vt-.42)+.0013*Math.sin(c.phase*Vt*2-.81)),z=this.bearing,O=this.perch;if(t.flying){const Z=Qt(t.heading-this.bearing);!this.initialized||Math.abs(Z)<.035?this.bearing=t.heading:this.bearing=Qt(this.bearing+oe(0,Z,18,n)),this.aloft||O.reset(this.bearing,0)}else this.initialized?this.aloft&&O.reset(this.bearing,this.gaze):O.reset(t.heading,j(Qt(i.bearing-t.heading),-2.04,2.04)),O.update(i.bearing,h>.5?O.bearing:i.stance,n),t.heading=this.bearing=O.bearing;const G=-this.bearing;this.impact+=n,this.aloft&&!t.flying&&(this.impact=0,this.azimuth.reset(),this.landingOffset.copy(this.group.position).sub(F(t.x,t.y,t.z)).clampLength(0,.67));const k=S(0,.097,this.impact)*(1-S(.097,.351,this.impact))*(t.flying?0:1);this.aloft=t.flying,this.bank=t.flying?t.bank:oe(this.bank,0,16,n),this.pitch=t.flying?t.pitch:oe(this.pitch,0,16,n),this.group.rotation.set(this.pitch,G,-this.bank,"YXZ"),this.landingOffset.multiplyScalar(Math.exp(-17*n)),this.group.position.set(t.x-y*E*Math.cos(C),t.y+B+Math.abs(L)*.017,t.z-y*E*Math.sin(C)).add(this.landingOffset),r&&(this.group.position.lerp(r.from,S(.146,.008,r.time)),this.group.position.y-=.029*o),this.hinge=oe(this.hinge,-1.26*d-.865*o-.017*I*Math.cos(c.phase*Vt-.21)-Math.min(1.24,1.023*g+.87*m)-.89*T-(.33+.209*(i.small??0))*w-.067*k-.039*v-.604*b-.108*u*(1-d)-.078*l-R,20+15*o,n),this.initialized||(this.hinge=-1.26*d-Math.min(1.24,1.023*g+.87*m));const q=S(.51,1,g)*(1-S(.04,.62,m)),tt=Ii(O.shift,-.043*T-O.dip-.122*g-.006*q-.031*k,.045*T+.027*g-.106*q).multiply($t(this.hinge,0,.006*Math.sin(a*.75)*(1-d)-O.shift*1.2)).multiply(oi(1-.104*d+.126*g,1+.12*d+R,1-.306*d+R+v*.065+.12*g));this.body.set(0,tt);const at=S(.07,.61,c.spread+c.tuck*.4),X=tt.clone().multiply(ye(wh,oi(1-.245*at+l*(.069+.02*Math.sin(a*8.3)),1-.219*at,1-.652*at),wh.clone().add(F(0,0,.072*at))));X.premultiply(Ii(0,-.012*I*Math.sin(c.phase*Vt+.12),.005*I*Math.cos(c.phase*Vt))),this.body.set(4,X);const nt=j(Qt(i.bearing-this.bearing),-2.31,2.31),ut=h>.5?24:u?30:23;if(this.initialized||(this.gaze=nt,this.tilt=i.pitch,this.initialized=!0),t.flying){const Z=this.gaze-Qt(this.bearing-z);this.gaze=this.azimuth.update(j(Z,-2.31,2.31),nt,ut,7.6,n)}else this.gaze=O.gaze;this.tilt=this.elevation.update(this.tilt,j(i.pitch,-1.24,.85),ut,6.4,n);const lt=(.012+.111*u)*(1-d),ct=this.tilt+.097*f-1.36*T-.481*w+.011*Math.sin(a*1.4)+.036*v+.037*_,dt=this.neck.follow(this.gaze,ct,n),wt=this.listenFor%4.71,ht=u?S(.085,.31,wt)-1.78*S(.77,1.02,wt)+.78*S(1.42,1.76,wt):.47*Math.sin(a*.94+.24)+.37*Math.sin(1.66*a+.13);this.roll=oe(this.roll,lt*ht-.028*t.bank-.138*dt.turn,12,n);const Rt=F(0,-.132,-.021),Dt=Id(t,this.hinge*h,h),Pt=F(0,Dt.y-.076*g,Dt.z+.011*g),zt=oi(Dt.width,Dt.length-.723*g,Dt.depth);if(r&&r.time<.087){this.group.updateMatrix();const Z=r.grip.clone().applyMatrix4(this.group.matrix.clone().invert()),Q=hn.clone().applyMatrix4(ye(Rt,$t(Dt.angle).multiply(zt),Pt));Pt.addScaledVector(Z.sub(Q),S(.087,.044,r.time))}const qt=Math.max(0,L),Zt=Math.max(0,-L),se=(Z,Q)=>{if(t.flying)return Z;const ft=$t(0,this.bearing-Q.bearing);return Q.lift>0&&ft.multiply(ye(hn,$t(Q.lift*5),hn.clone().add(F(0,Q.lift,0)))),ft.multiply(Z)},Xt=i.prey,ve=Xt?.hold??0,ze=Xt?.depth??0,Pe=ze>.06,Be=(Z,Q)=>{const ft=Q>0||Pe?ve:0,gt=h*(1-t.feet);if(ft){const Nt=ze*.85*ft*(1-h),Yt=gt*ft,mt=hn.clone().applyMatrix4(Z),Bt=(-.114-mt.y)*Yt;Z.premultiply(Ii(0,Nt+Bt,-.029*ft*(1-h)+(.052-mt.z)*Yt)),Z.premultiply(ye(mt.add(F(0,Nt+Bt,-.029*ft*(1-h)+(.052-mt.z)*Yt)),$t(Yt*.9)))}const vt=-ft*(.24+.61*h);return this.body.set(Q<0?12:13,Z.clone().multiply(ye(F(0,-.228,-.054),$t(vt)))),Z},W=Be(se(ye(Rt,$t(Dt.angle).multiply(zt),Pt.clone().add(F(0,qt*.012,-L*.027))),O.left),-1);this.body.set(2,W);const Je=T*(Xt?.pick?1-Xt.pick:1),Ae=Be(se(ye(Rt,$t(Dt.angle+.68*Je).multiply(zt),Pt.add(F(0,Zt*.012+Je*.057,L*.027-.028*Je))),O.right),1);this.body.set(6,Ae),this.catchPoint.set(.047,hn.y,hn.z-.016).applyMatrix4(Ae),Pe&&this.catchPoint.lerp(F(-.047,hn.y,hn.z-.016).applyMatrix4(W),.5),this.catchPoint.y-=ze*.35;const de=bi.clone().applyMatrix4(tt),Mt=S(-.07,-1.14,ct)*(1-d)*(1-l)*(1-g)*(1-T),qe=(.012*Math.sin(this.gaze)+.039*dt.turn)*(1-d*.61),Ht=.094*Mt+.006*dt.motion;de.y+=-.022*d-.023*T+.00147*U*(1-d)-v*.006-.006*dt.motion+.024*Mt-.87*B,de.x+=qe+Ht*Math.sin(this.gaze),de.x+=.017*u*ht+.044*l,de.y-=(i.small??0)*w*.027+l*(.047-.008*Math.cos(a*9.4)),de.z-=.014*d-.036*T+.01*u+Ht*Math.cos(this.gaze),de.z+=.012*(1-Math.cos(this.gaze))*(1-d);const N=$t(-this.pitch,0,this.bank,"ZXY").multiply($t(ct-.058*d,-this.gaze,this.roll)).multiply($t(0,Ki));if(Xt?.pick){const Z=this.catchPoint.clone().add(F(Pe?-.012:-.026,.38*Xt.depth+.014*Xt.tug,Pe?-.043:-.015)),Q=Co.clone().sub(bi).applyMatrix4(N);de.lerp(Z.sub(Q),Xt.pick)}if(i.touch){this.group.updateMatrix();const Z=i.touch.point.clone().applyMatrix4(this.group.matrix.clone().invert()),Q=Co.clone().sub(bi).applyMatrix4(N);de.lerp(Z.sub(Q),i.touch.weight)}const A=ye(bi,N,de);this.body.set(1,A);const $=I*Math.max(0,-Math.sin(c.phase*Vt+.23));this.pressure.value.set(this.gaze,ct,d,$),this.drag.value.set(dt.turn,dt.nod,dt.motion,a),this.skull.value.copy(de),this.neck.pose(this.body,8,bi,tt,de,d,_,$,Mt);const pt=d*(.79+.15*t.tuck+.06*I),ot=j(dt.turn*.73+.085*this.gaze,-.32,.32),xt=$t(-.35*pt-.31*_-.69*ct-.36*dt.nod,ot,-.069*this.gaze-.026*ht*u).multiply(N).multiply(oi(.854,.86,.854));this.body.set(11,ye(bi,xt,de.clone().add(F(-.008*ot,.002*pt+.004*dt.motion,.024*pt+.021*_))));for(const Z of[-1,1]){const Q=F(.034-.052*Z,.473,.072).applyMatrix4(kn),ft=.179+.21*g+.255*_+.044*U+Z*(.19*dt.turn+.065*ht*u)-.071*u+.19*dt.motion,gt=(1-d)*ft+d*(1.29+.092*I*Math.cos(c.phase*Vt-.37)),vt=$t(gt,Z*(.07-.22*d),-Z*(.046+.09*d+.164*_)+.2*dt.turn).multiply(oi(1,1-.28*d-.083*g-.112*_,1));this.body.set(Z<0?5:7,A.clone().multiply(ye(Q,$t(0,-Ki).multiply(vt).multiply($t(0,Ki)))))}const _t=!t.flying&&this.stroke?this.impact:void 0,it=_t===void 0?d:Math.max(d,S(.03,.65,t.spread)*(1-.39*c.flare)),st=Ii(O.shift,-.026*it-.031*T-O.dip-.104*g,.036*T+.045*g-.106*q).multiply($t(-1.21*it-.78*T-.26*w-1.08*g-.61*m-.88*b)).multiply(oi(1-.36*it,1-.34*it,1-.37*it));this.body.set(3,st),this.age>this.nextBlink+.18&&(this.nextBlink=this.age+2.93+this.random()*12);const yt=this.age-this.nextBlink,H=S(-.066,-.006,yt)*(1-S(.011,.107,yt));this.eyes.update(1-e.sunlight+.31*e.dusk+.15*u,Math.max(H,.43*dt.motion*(1-t.beating),i.eyelids??0,.69*l,S(0,.18,i.startle??0))),this.wings.update(c,a,i.looseWing,tt,_t,st),this.group.updateMatrix(),this.claws.copy(hn).applyMatrix4(Ae).applyMatrix4(this.group.matrix),this.bill.copy(Co).applyMatrix4(A).applyMatrix4(this.group.matrix),this.inside.copy(Lv).applyMatrix4(A).applyMatrix4(this.group.matrix),this.catchPoint.applyMatrix4(this.group.matrix),this.eye.copy(Pv).applyMatrix4(A).applyMatrix4(this.group.matrix)}}let Po;function Uv(){if(Po)return Po;const s=be(71903),t=new Ee;for(let e=0;e<3490;e++){const i=e>=1560,n=(i?132:158)*Math.sqrt(s()),a=s()*Vt,r=n*Math.sin(a),o=n*Math.cos(a)+16,c=a+(s()-.5)*(n>113?1.53:6.24),l=s()*Vt,h=3.76*(s()-.5),d=s(),u=s()**3,f=i?-1.5+d*4.1:-5.4+d*6.9,p=i?6.5+s()*32:13+s()*58,v=i?.055+.37*s()**1.7:.39+s()**2*1.62,g=(.23+s()*.6+u*2.5)*(s()<.5?-1:1),m=(i?5:8)+Math.round(6*u),x=.069+s()*.046,_=i&&s()<.06,b=new Kt().setHSL(x,_?.098:.21+s()*.23,(i?.28:.22)+s()*.23+.095*d+(_?.118:0)),M=s()*.54,T=s()*.97;let y=r-Math.cos(c)*p*.43,w=o-Math.sin(c)*p*.43;for(let L=0;L<=m;L++){const E=L/m,C=c+g*(E-.5)+.29*Math.sin(l+4.6*E),D=.68*Math.sin(l+h*E)+.29*Math.sin(6.1*E+l),U=Math.sin(C),R=Math.cos(C);L&&(y+=R*p/m,w+=U*p/m);const I=S(93,179,Math.hypot(y,w)),B=f+I*11+(.84+1.78*u)*Math.sin(l+5.51*E)+u*1.63*E*E,z=v*(.82+.21*Math.sin(l+6*E))*(1-.89*E**5);for(const O of[-1,0,1]){const G=O*z,k=G*Math.cos(D),q=G*Math.sin(D)+(O===0?.29*z:0),tt=t.add(y-U*k,B+q,w+R*k,M+E*.43,T+O*.0021),at=(.49+.64*d)*(.87+.13*Math.sin(Math.PI*E))*(O===0?1.17:O===1?.95:.79);t.col.push(b.r*at,b.g*at,b.b*at),L&&O>-1&&t.quad(tt-4,tt-3,tt,tt-1)}}}return Po=t.finish()}class kv{contacts=Array.from({length:8},()=>new Me);p=F();index=0;object;constructor(t){const e=new He({side:2,roughness:.94,vertexColors:!0});e.onBeforeCompile=i=>{i.uniforms.pressure={value:this.contacts},i.uniforms.bast={value:t.maps.cedar};const n=`centroid varying float lightGap; centroid varying vec2 layer;
`,a=r=>r.replace("varying","centroid varying");i.vertexShader="uniform vec4 pressure[8];"+n+i.vertexShader.replace("#include <color_pars_vertex>",a(ae.color_pars_vertex)).replace("#include <begin_vertex>",`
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
`+i.fragmentShader.replace("#include <color_pars_fragment>",a(ae.color_pars_fragment)).replace("#include <color_fragment>",`
        #include <color_fragment>
        diffuseColor.rgb*=.48+1.73*texture2D(bast,layer).rgb;`).replace("#include <opaque_fragment>",`outgoingLight*=lightGap;
#include <opaque_fragment>`)},this.object=le(Uv(),e,!1),this.object.scale.setScalar(.001)}clear(){this.index=0;for(const t of this.contacts)t.w=0}load(t,e,i,n){this.p.copy(e).applyMatrix4(t.matrix).multiplyScalar(1e3);const a=Math.abs(t.scale.x)*1e3,r=Math.max(0,this.p.y-n*a),o=1-S(0,37*a,r);this.contacts[this.index++].set(this.p.x,this.p.z,1/(i*a+.34*r),o)}}class zv{end=F();velocity=F();start=F();aim=F();axis=F();pivot=F();last=F();direction=F();travel=F();rotation=new Ne;ready=!1;reset(){this.ready=!1}advance(t,e,i,n,a,r,o){const c=e.length(),l=this.axis.copy(e).divideScalar(c),h=this.velocity;(!this.ready||n<0||n>.16||this.start.distanceToSquared(t)>1.69)&&(this.ready=!0,this.start.copy(t),this.aim.copy(l),h.set(0,0,0),this.end.copy(t).add(e),n=0);const d=Math.max(1,Math.ceil(n*240-1e-7)),u=n/d,f=Math.exp(-a*.72*u),p=Math.cos(r),v=Math.sin(r),g=this.travel.subVectors(t,this.start),m=this.pivot,x=this.direction;for(let _=1;_<=d;_++){const b=_/d,M=this.start,T=M.x+(t.x-M.x)*b,y=M.y+(t.y-M.y)*b,w=M.z+(t.z-M.z)*b;m.lerpVectors(this.aim,l,b).normalize(),this.last.copy(this.end),u>0&&(h.multiplyScalar(f).addScaledVector(g,(1-f)/n),h.addScaledVector(i,u),x.set(T-this.end.x,y-this.end.y,w-this.end.z).addScaledVector(m,c),h.addScaledVector(x,a*a*u),this.end.addScaledVector(h,u)),x.set(this.end.x-T,this.end.y-y,this.end.z-w),x.lengthSq()<1e-15?x.copy(m):x.normalize();const L=x.dot(m);L<p&&(x.addScaledVector(m,-L),x.lengthSq()<1e-13?x.copy(m):x.setLength(v).addScaledVector(m,p));const E=(o-y)/c,C=x.y<E;if(C){const D=Math.min(E,1),U=Math.sqrt(1-D*D);x.y=0,x.lengthSq()<1e-13&&x.set(1,0,0),x.setLength(U),x.y=D}if(this.end.set(T,y,w).addScaledVector(x,c),u>0&&(h.subVectors(this.end,this.last).divideScalar(u),C)){const D=Math.exp(-38*u);h.x*=D,h.z*=D,h.y=Math.max(0,h.y)}}return this.start.copy(t),this.aim.copy(l),this.rotation.setFromUnitVectors(l,x)}}const ia=1,ua=2,Lr=3,tl=5,Dr=7,oa=9,el=14,Yi=[[4,44,42],[7,28,57],[10,13,71],[17,7,81],[31,4,92],[43,4,97],[53,4,94],[64,4,87],[72,3,77],[78,3,59],[79,3,49],[75,2,35],[69,1,21],[58,1,-4]].map(([s,t,e])=>F(s*.001,t*.001,e*.001)),Nn=[0];for(let s=1;s<Yi.length;s++)Nn.push(Nn[s-1]+Yi[s].distanceTo(Yi[s-1]));function Bv(s,t){const e=F(),i=F();let n=1/0,a=0,r=0;for(let d=1;d<Yi.length;d++){e.subVectors(Yi[d],Yi[d-1]);const u=j(i.subVectors(s,Yi[d-1]).dot(e)/e.lengthSq()),f=i.addScaledVector(e,-u).lengthSq();f<n&&(n=f,r=d,a=u)}const o=rt(Nn[r-1],Nn[r],a);e.subVectors(Yi[r],Yi[r-1]).normalize(),i.subVectors(s,Yi[r-1]).addScaledVector(e,-a*(Nn[r]-Nn[r-1]));const c=F(e.z,0,-e.x).normalize(),l=i.dot(c),h=i.dot(c.cross(e));return s.lerp(F(.004+l,.044-o*(t?.26:1),.042+h),S(0,.019,o)),o}function Ov(s,t){const e=t==="rabbit",i=e?.628:t==="vole"?.615:.487,n=e?s.meshes.rabbit.clone():s.meshes.rat.clone().translate(-.019,0,-.022);n.rotateY(Math.PI);const a=e?F(0,.19,-.054):F(0,.121,.002),r=$t(e?.64:.11),o=F(i*(e?.91:t==="vole"?1.12:1),i,i*(e?.862:1)),c=E=>E.sub(a).applyMatrix4(r).multiply(o),l=(E,C,D)=>c(F(E,C,D)),h=e?l(0,.247,-.095):l(0,.164,-.013),d=e?l(0,.124,.025):l(0,.077,.008),u=c(Yi[0].clone()),f=Nn.at(-1)/5*i*(t==="vole"?.26:1),p=e?.095:.083*i,v=[],g=(E,C,D,U,R,I,B)=>{v[E]={parent:C,root:D,end:U,spring:R,limit:I,radius:B,swing:new zv}},m=Ta[t]/2;g(0,-1,F(),d.clone().multiplyScalar(1.24),e?14:19,1.13,m*.91),g(ia,0,d,e?l(0,.05,.085):l(0,.035,.021),27,.65,m*.92),g(ua,0,h,e?l(0,.286,-.171):l(0,.208,-.054),e?20:28,1.32,m*.42);for(let E=0;E<2;E++){const C=E?1:-1;g(Lr+E,ua,e?l(C*.026,.33,-.092):l(C*.016,.186,-.006),e?l(C*.066,.445,-.078):l(C*.021,.216,.004),e?18+E*2:45,1.43,.0028),g(tl+E,0,e?l(C*.041,.14,-.096):l(C*.024,.137,-.019),e?l(C*.042,.014,-.14):l(C*.024,.134,-.049),e?15:24,1.41,e?.008:.0026),g(Dr+E,ia,e?l(C*.061,.052,.023):l(C*.028,.035,.003),e?l(C*.056,.009,-.073):l(C*.032,.008,-.028),e?17+E:23+E,1.36,e?.007:.003)}if(!e)for(let E=0;E<5;E++){const C=u.clone().add(F(0,-f*E,0));g(oa+E,E?oa+E-1:ia,C,C.clone().add(F(0,-f,0)),t==="vole"?43:27-E*1.3,.94,.0018)}const x=n.getAttribute("position"),_=new Float32Array(x.count),b=[];for(let E=0;E<x.count;E++){const C=F().fromBufferAttribute(x,E),{x:D,y:U,z:R}=C,I=D>0?1:0,B=[],z=!e&&U<.056&&(R>.044+.47*(U-.044)||D>.05)?Bv(C,t==="vole"):0,O=S(0,.018,z);if(O){const G=j(z/Nn.at(-1)*5-.49,0,4),k=Math.floor(G);B[ia]=1-O,B[oa+k]=(1-G+k)*O,k<4&&(B[oa+k+1]=(G-k)*O)}else{const G=e?S(.169,.076,U)*S(-.047,-.097,R):S(.149,.135,U)*S(.115,.127,U)*S(-.023,-.037,R),k=(1-G)*(e?S(.079,.023,U)*S(.122,.075,R):S(.045,.013,U)),q=(1-G-k)*(e?S(.182,.081,U+.5*(-R-.03)):S(.107,.047,U)),tt=e?S(.222,.276,U):S(.149,.181,U),at=tt*(e?S(.311,.36,U):S(.19,.218,U)*S(-.016,0,R));B[tl+I]=G,B[Dr+I]=k,B[ua]=tt-at,B[Lr+I]=at,B[ia]=q,B[0]=Math.max(0,1-G-k-q-tt)}c(C),_[E]=C.y,x.setXYZ(E,C.x,C.y,C.z),b.push(B)}n.computeVertexNormals();const M=Si(e?s.maps.rabbit:s.maps.rat,void 0,0,e?12824734:t==="vole"?10324600:12102554),T=new ss(n,M,el+1,(E,C,D,U)=>b[U]),y=n.getAttribute("skinIndex"),w=n.getAttribute("skinWeight");if(!e)for(let E=0;E<w.count;E++){if(w.getW(E)>1e-6)throw Error("No free mouth influence");y.setW(E,el)}!e&&w instanceof Xe&&w.setUsage(35048);const L=e?-.143:u.y-5*f;return{rig:T,weights:w,original:w.array.slice(),positions:_,links:v,up:p,end:L}}class Lo{constructor(t,e){this.kind=e,this.model=Ov(t,e),this.mesh=this.model.rig.mesh,this.pose=this.model.links.map(()=>new kt),this.mesh.visible=!1}kind;model;mesh;pressure=0;pose;force=F();orientation=new Ne;axis=F();root=F();end=F();rest=F();lastRoot=F();correction=new Ne;previous=-1;reset(){for(const t of this.model.links)t.swing.reset();this.pressure=0}swallow(t,e){if(this.kind==="rabbit")return;const{positions:i,weights:n,original:a,up:r,end:o,rig:c}=this.model;if(t>0&&c.set(el,new kt().makeScale(.012,.012,.012).setPosition(e)),t===this.previous)return;this.previous=t;const l=rt(r+.018,o-.023,t);for(let h=0;h<i.length;h++){const d=t===0?0:t===1?1:S(l-.013,l+.012,i[h]),u=1-d;n.setXYZW(h,u*a[h*4],u*a[h*4+1],u*a[h*4+2],d)}n.needsUpdate=!0}update(t,e){const{point:i,heading:n,bill:a,airborne:r,velocity:o,floor:c,eaten:l,inside:h,tug:d}=t,{links:u,rig:f,up:p,end:v}=this.model,g=this.kind==="rabbit";if((!this.mesh.visible||this.lastRoot.distanceToSquared(i)>1.69||e<0||e>.16)&&this.reset(),this.mesh.visible=g||l<1,!this.mesh.visible)return;this.lastRoot.copy(i),this.mesh.position.copy(i),this.pressure=rt(this.pressure,r,1-Math.exp(-e*20));const m=this.pressure,x=Ta[this.kind]/2,_=.5*1.208*.86*Math.PI*x*x/Ge[this.kind].mass;this.force.copy(o).multiplyScalar(-Math.min(1.52,_*o.length())*m),this.force.y-=9.81;const b=rt(-1.53+.36*m,-.08,a),M=-n+rt(1.04-.64*m,.13,a),T=rt(-.73,-.17,Math.max(m,a))+(g?.19:-.086);this.orientation.setFromEuler(new Ti(b,M,0,"YXZ")).multiply(new Ne().setFromAxisAngle(this.axis.set(0,1,0),T));const y=g?0:rt(p+.009,v-.014,l),w=this.rest.set(0,g?.037*a:y*a,0),L=g?0:S(0,.8,l);for(let E=0;E<u.length;E++){const C=u[E],{parent:D,root:U,end:R,spring:I,limit:B,swing:z}=C,O=E?U:w,G=this.pose[E];E?(this.root.copy(U).applyMatrix4(this.pose[D]),this.correction.setFromRotationMatrix(this.pose[D])):(this.root.set(0,0,0),this.correction.copy(this.orientation));let k=0;E===ua&&(k=rt(.29,.68,a)+.26*d),(E===Lr||E===Lr+1)&&(k=g?-.83-.36*m:0),E>=tl&&E<Dr&&(k=g?.16:-.53),E>=Dr&&E<oa&&(k=g?-.49:-.36),k&&this.correction.multiply(new Ne().setFromAxisAngle(this.axis.set(1,0,0),k)),this.axis.subVectors(R,U).applyQuaternion(this.correction),this.end.copy(this.root).add(i);const q=E===ua?a:L,tt=z.advance(this.end,this.axis,this.force,e,I+q*52,B*(1-.87*q),c+C.radius);this.correction.premultiply(tt),G.makeRotationFromQuaternion(this.correction),this.end.copy(O).applyMatrix4(G),G.setPosition(this.root.sub(this.end)),f.set(E,G)}this.swallow(l,this.end.copy(h).sub(i))}}function eu(){const s=new fl(.008,2),t=s.getAttribute("position");for(let i=0;i<t.count;i++){const n=t.getX(i),a=t.getY(i),r=t.getZ(i);t.setXYZ(i,n*(.82+24*a)+26*a*a,a*1.7,r*(.79-17*a)+92e-5*Math.sin(653*n+76*a))}s.computeVertexNormals();const e=le(s,new He({color:9922646,roughness:.59}));return e.visible=!1,e}const Eh=s=>{const t=s.brood;return s.feeding&&!t.attended&&t.recipient>=0&&(t.servingPrey==="rabbit"||t.shared||t.young[t.recipient].age<30)};class Gv{catches;piece=eu();pinned=F();previous;lastTime=-1;event=-1;constructor(t,e){this.catches={mouse:new Lo(e,"mouse"),vole:new Lo(e,"vole"),rabbit:new Lo(e,"rabbit")},t.add(this.piece,...Object.values(this.catches).map(i=>i.mesh))}update(t,e,i,n){const a=t.air.time,r=t.bird,o=t.offering,c=t===this.previous?a-this.lastTime:-1;this.previous=t,this.lastTime=a;const l=n?.delivery,h=t.practice,d=h&&h.time>=gn&&h.time<3.49?h:null,u=t.carry??t.meal?.kind??d?.kind??(t.feeding?t.brood.servingPrey:null)??l?.kind,f=u?this.catches[u]:null;this.piece.visible=!1;for(const C of Object.values(this.catches))C!==f&&(C.mesh.visible=!1);if(!u||!f||t.air.skipping){f&&(f.mesh.visible=!1);return}const p=e.catchPoint.clone(),v=e.inside.clone(),g=Ta[u],m=F(r.vx-t.air.wind.x,r.vy,r.vz-t.air.wind.z);let x=r.heading,_=r.flying?1:0,b=r.flying?De(p.x,p.z):r.y-ns,M=0,T=0,y=0;const w=(C,D)=>{p.lerp(C,D),M=D},L=(C,D,U,R)=>{this.piece.visible=U<1,this.piece.position.copy(C).lerp(D,U),this.piece.scale.setScalar(R),this.piece.rotation.set(-.32+.44*U,-x,.13-.26*U)};if(t.meal){const C=Dd(t.meal,a);y=C.pull,T=C.eaten,u==="rabbit"?C.portion>0&&L(e.bill,v,C.gulp,1.15):w(e.bill,1-C.hold)}else if(d){const C=i[d.child],D=d.time-gn,U=vn(d,gn);b=U.y,x=t.young[d.child].heading,p.copy(me(U)).add(F(0,g*.52,0)),w(C.beak,S(.135,.351,D)),v.copy(C.inside),T=S(.38,.87,D)}else if(t.feeding||l&&!t.carry){const C=i[t.brood.recipient];if(Eh(t)){const D=a-o*da;(c<0||Math.abs(this.event-D)>.2||o<.109)&&(this.pinned.copy(p),this.event=D),p.copy(this.pinned),y=S(.088,.132,o)*S(.195,.144,o);const U=S(.515,.573,o);o>.138&&o<.709&&L(e.bill.clone().lerp(C.beak,U),C.inside,S(.558,.699,o),u==="rabbit"?1.19:.96),T=S(.133,.68,o)}else if(w(e.bill,S(.122,.173,o)),l&&n){const D=n.mate,U=l.age,R=S(2.34,2.64,U);if(p.lerp(D.bill,R),v.lerp(D.inside,R),x+=R*.7,!t.brood.hatched&&u!=="rabbit")T=S(2.83,4.18,U);else{const I=S(2.78,3.65,U);p.lerp(l.spot,I),M*=1-I,b=rt(b,l.spot.y-.48*g,I),y=l.pull,T=S(3.88,t.brood.hatched>1?6.94:5.41,U)}}else if(C){const D=S(.514,.576,o);p.lerp(C.beak,D),v.lerp(C.inside,D),T=S(.581,.861,o)}else{const D=S(.423,.612,o);p.lerp(me(Ps),D),M*=1-D,T=S(.568,.731,o)}}if(u==="rabbit"||Eh(t)||!!l&&t.brood.hatched>0){const C=S(.04,.98,T);if(p.y=rt(p.y,b+.44*g,C)-g*.64*C,b-=g*.84*C,T>=1&&(!t.meal||a-t.meal.start>6.29)){f.mesh.visible=!1;return}T=0}f.update({point:p,heading:x,bill:M,airborne:_,floor:Math.min(b,p.y-g*.48),velocity:m,eaten:T,inside:v,tug:y},j(c,-1,1))}}const Ah=new Map;function Hv(s){const t=Ah.get(s);if(t)return t;const e=be(5151+s),i=256,n=128,a=new Uint8Array(i*n*4),r=new Uint8Array(i*n*16);for(let h=0;h<i*n;h++){const d=h%i/i,u=Math.floor(h/i)/n,f=Math.cos(d*Vt)*Math.cos((u-.5)*Math.PI),p=Math.sin(d*Vt)*Math.cos((u-.5)*Math.PI),v=Math.sin((u-.5)*Math.PI),g=Ce(f*3+s+4*v,p*3-1.7*v),m=S(.57,1.06,g*.78+.36*Ce(f*32+v*35,p*38+v*12)+e()*.22),x=e(),_=x>.999?.24*e():0,b=238+g*7+7*(x-.5)+Ce(f*36+v*29,p*32+v*11)*2,M=(m*.21+_+S(.15,.86,-f)*.048)*(.48+.52*e());a.set([b-M*126,b-4-M*187,b-12-M*202,255],4*h)}for(let h=0;h<r.length;h++){const d=e(),u=d<.012?69:0;r[h]=93+d*88-u}const o=new Ns(a,i,n);o.colorSpace=Mi;const c=new Ns(r,4*i,4*n,1028);for(const h of[o,c])h.wrapS=1e3,h.magFilter=1006,h.generateMipmaps=!0,h.minFilter=1008,h.needsUpdate=!0;const l=new He({map:o,bumpMap:c,bumpScale:45e-6,roughness:.79,vertexColors:!0,side:2});return Ah.set(s,l),l}function Vv(s,t){const e=new ci({transparent:!0,depthWrite:!1,side:2,vertexShader:"varying vec2 coord;void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord;void main(){float r=dot(coord,coord);gl_FragColor=vec4(.012,.006,.002,.73*(1.-smoothstep(.02,1.,r)));}"}),i=le(new yn(s,t),e,!1);return i.rotation.x=-Math.PI/2,i}const Ll=23.2,iu=28.8,pn=160,Pi=27,un=s=>Vt*s/pn;function Es(s,t,e=0){const i=(Ll-e)*Math.cos(t)*(1+.061*Math.sin(t));return F((iu-e)*Math.sin(t),Math.cos(s)*i,Math.sin(s)*i)}function Wv(s){const t=be(487+s),e=[],i=[0];for(;i.at(-1)<pn;)i.push(Math.min(pn,i.at(-1)+1+Math.floor(5*t())));const n=i.map(()=>.248+.127*(t()-.5));n[n.length-1]=n[0];let a=0;for(let r=0;r<pn;r++){r>=i[a+1]&&a++;const o=un(r),c=Math.cos(o),h=rt(n[a],n[a+1],(r-i[a])/(i[a+1]-i[a]))+.058*Math.sin(o*3+s)+.029*c+.034*(t()-.5),d=1-S(3,13,Math.abs(r-43));e[r]=rt(.243,h,S(.4,5,Math.abs(r-Pi)))-.238*d}return e}function Xv(s,t){const e=s-Pi,i=1-S(e>0?17:9,e>0?22:14,Math.abs(e)),n=t?.079+.038*Math.sin(e*1.1+.8):.071+.046*Math.cos(e*.83+.1);return i*(n+.012*(1-S(0,3,Math.abs(e)))+.041*S(7,12,e))}const ur=F(.79,0,.613).normalize();function qv(s,t,e,i){const n=s.getAttribute("position"),a=F(),r=i?F(32.6,0,41.18):F(30.46,0,42.54);let o=0;const c=1.16;for(let l=0;l<n.count;l++){a.fromBufferAttribute(n,l).applyQuaternion(e).add(t).sub(r);const h=a.dot(ur),d=a.x*ur.z-a.z*ur.x;h<-5.81||Math.abs(d)>=c||(o=Math.max(o,Math.sqrt(c*c-d*d)-h))}return o}function Yv(s){const t=be(3113+s),e=Wv(s),i=(v,g)=>e[v%pn]+(g?1:-1)*Xv(v,g),n=Hv(s),a=new He({color:16772566,roughness:.46,bumpMap:n.bumpMap,bumpScale:26e-6,vertexColors:!0,side:2}),r=new He({color:16774885,roughness:.91,side:2}),o=new He({color:5258028,roughness:.99,side:2});function c(v,g,m,x,_,b=!1){const M=un(g),T=v.add(x.x-(_?.x??0),x.y-(_?.y??0),x.z-(_?.z??0),g/pn,.5+m/Math.PI),y=F((Math.sin(m)-.061*Math.cos(m*2))*.806,Math.cos(M)*Math.cos(m),Math.sin(M)*Math.cos(m)).normalize(),w=Ce(x.x*.31+s,x.z*.28+x.y*.12),L=b?.45:.34+.68*S(-.98,.52,y.y)+.044*w;return v.col.push(L,L*(b?.91:1),L*(b?.74:.987)),b&&y.negate(),v.normals.push(y.x,y.y,y.z),{n:T,normal:y,stain:w}}const l=new Ee;for(let v=0;v<=pn;v++)for(let g=0;g<=64;g++){const m=(g/64-.5)*Math.PI,{n:x}=c(l,v,m,Es(un(v),m));v&&g&&l.quad(x-66,x-1,x,x-65)}const h=le(l.finish(),n);function d(v){const g=new Ee,m=new Ee,x=new Ee,_=[];for(let w=0;w<=pn;w++){const L=un(w);for(let E=0;E<=36;E++){const C=rt(i(w,v),(v?1:-1)*1.57078,E/36),D=Es(L,C),{n:U,normal:R,stain:I}=c(g,w,C,D),B=w/pn,z=.5+C/Math.PI,O=D.clone().addScaledVector(R,-.39),G=Ce(D.x*.77,D.z*.64+D.y*.42),k=Math.pow(.5+.5*Math.sin(35*L+3.27*I+C*2.57),4)*S(0,2,E)*(1-S(7,26,E));O.addScaledVector(R,-.19*k),m.add(O.x,O.y,O.z,B,z);const q=.235+.53*(1-E/36)**1.52+.13*I+.091*G-.098*k;if(m.col.push(q,q*(.83+.096*I),q*(.71+.081*G)),w&&E&&(g.quad(U-38,U-1,U,U-37,!v),m.quad(U-38,U-1,U,U-37,v)),!E){_.push(O);const tt=x.add(D.x,D.y,D.z,0,0);x.add(O.x,O.y,O.z,0,0),w&&x.quad(tt-2,tt,tt+1,tt-1)}}}const b=new Ue;b.add(le(g.finish(),n),le(m.finish(),a),le(x.finish(),r));const M=new Ee,T=[];for(let w=0;w<17;w++){const L=(w%2?-1:1)*Math.floor(w*1.43);let E=un(Pi+L),C=i(Pi+L,v);const D=(t()-.5)*.077,U=3+Math.floor(5*t());for(let R=0;R<=U;R++){const I=(.001+.004*(1-R/U))*t();for(const B of[-1,1]){const z=Es(E+B*I,C,-.042),O=M.add(z.x,z.y,z.z,0,0);B===1&&R&&M.quad(O-3,O-1,O,O-2)}C+=(v?1:-1)*(.007+.042*t()),E+=D+(t()-.5)*.069}T.push({at:w<3?0:.056*w,end:M.faces.length})}const y=le(M.finish(),o,!1);return b.add(y),{part:b,border:_,crack:y,marks:T}}const u=d(!1),f=d(!0),p=Pn.map(([v,g,m],x)=>{const _=new Ee,b=Es(un(Pi+(v+g)*.5),e[Pi+v]),M=6,T=2*(M+1);for(let U=Pi+v;U<=Pi+g;U++)for(let R=0;R<=M;R++){const I=rt(i(U,!1)-.0012,i(U,!0)+.0012,R/M);for(const B of[!1,!0]){const z=Es(un(U),I,B?.36:0),{n:O}=c(_,U,I,z,b,B);U>Pi+v&&R&&_.quad(O-T-2,O-2,O,O-T,B),U>Pi+v&&B&&(R===0||R===M)&&_.quad(O-T-1,O-T,O,O-1,R===M),(U===Pi+v||U===Pi+g)&&R&&B&&_.quad(O-3,O-2,O,O-1,U===Pi+g)}}const y=le(_.finish(),n),w=x%2?-1:1,L=F(4+w*(25+t()*14),.99+t()*.75,29+t()*17),E=(.51+t()*1.4)*w,C=new Ne().setFromUnitVectors(b.clone().normalize(),F(.31*E,.86,t()-.5).normalize()),D=Wr(Ad(m)).base;return{shard:y,center:b,end:L,at:m,spin:E,flat:C,start:D,push:qv(y.geometry,L,C,s)}});return{base:u,cap:f,flakes:p,whole:h}}function Rh(s,t,e,i){const n=new Ne().setFromEuler(s),a=F(0,-1,0).applyQuaternion(n.clone().invert()),r=iu*a.x,o=Ll*Math.hypot(a.y,a.z);let c=Math.atan2(r,o);for(let h=0;h<3;h++){const d=r*Math.cos(c)-o*Math.sin(c)+.061*o*Math.cos(2*c),u=r*Math.sin(c)+o*Math.cos(c)+.122*o*Math.sin(2*c);c+=d/Math.max(1,u)}c=i?Math.max(.173,c):Math.min(.285,c);const l=r*Math.sin(c)+o*Math.cos(c)*(1+.061*Math.sin(c));return{position:F(t,l+.84,e),rotation:n}}function Wr(s,t=0,e=0){const i=s?.t??0,n=s?.open??0,a=s?.release??0,r=s?.effort??0,o=s?.tick??e,c=.024+.38*t+.052*o+.057*r+.028*(s?.quiver??0),l=.017+.071*t+.014*o-.041*r,h=s?.scramble??0,d=s?.settle??0,u=.072*h-.051*d,f=Rh(new Ti(c-.091*a,.11*a,l+.223*n+.24*a+u,"YXZ"),-5.2*n-5.3*a-2.3*h-1.6*d,7.1*t-2.4*a,!1),p=Math.max(0,i-Ed),v=S(.035,.617,p),g=p<=.5?0:.22*Math.sin((p-.5)*14)*Math.exp(-4.8*(p-.5)),m=rt(n,1.237,v)+.27*Jt(p,.19,.493,.53,.796)+g,x=a*.352+.052*n,_=Rh(new Ti(c+.32*a,x,l-m,"YXZ"),Ll*Math.sin(m)+6.95*(1-Math.cos(m))+2.44*n+21.4*a,7.1*t-2.7*n-15.1*a,!0),b=Es(un(Pi),.243).applyQuaternion(f.rotation).add(f.position);return m<.18&&(_.position.y=rt(f.position.y,_.position.y,S(0,.18,m))),{base:f,cap:_,tooth:b}}function $v(s,t,e,i,n){const r=new Ee;for(let g=0;g<=8;g++)for(const m of[0,1]){const x=r.add(g,m,0,g/8,m),_=g/8,b=.86-.27*Math.sin(Math.PI*_);r.col.push(b,b*.83,b*.67),g&&m&&r.quad(x-3,x-2,x,x-1)}const o=r.finish(),c=le(o,new He({vertexColors:!0,side:2,roughness:.35,transparent:!0,opacity:.67,depthWrite:!1}),!1);c.frustumCulled=!1;const l=o.getAttribute("position"),h=F(0,-Math.cos(e),-Math.sin(e)),d=F().crossVectors(h,F(1,0,0)),u=F(),f=F(),p=F();return{film:c,update:(g,m,x)=>{const _=S(i,i+.128,g.t);u.copy(s).applyQuaternion(m.rotation).add(m.position),f.copy(t).applyQuaternion(x.rotation).add(x.position);const b=u.clone().addScaledVector(h,3.1).add(F(.8,-.97,.64));f.lerp(b,_);for(let M=0;M<=8;M++){const T=M/8,y=4*T*(1-T),w=Math.min(1,u.distanceTo(f)/16),L=n*(1-(.53+.32*w)*y)*(1-.81*_*T);for(const E of[0,1])p.lerpVectors(u,f,T).addScaledVector(h,(2.2-1.8*w)*y).addScaledVector(d,L*(E-.5)+y*.28*Math.sin(5*T+e)),p.y-=.53*y,l.setXYZ(M*2+E,p.x,p.y,p.z)}l.needsUpdate=!0,o.computeVertexNormals()}}}class Ch{constructor(t){this.i=t,this.root.scale.setScalar(.001);const{base:e,cap:i,flakes:n}=this.parts=Yv(t);this.threads=[[9,4.62,2.19],[22,5.986,.41],[36,6.26,.72],[44,7.47,1.29],[58,7.75,.38],[138,7.56,2.73]].map(([a,r,o])=>$v(e.border[a],i.border[a],un(a),r,o)),this.root.add(this.parts.whole,e.part,i.part,...n.map(a=>a.shard),...this.threads.map(a=>a.film))}i;root=new Ue;parts;threads;pose(t,e,i=!1,n=0){const{base:a,cap:r,flakes:o}=this.parts,c=i?Jt(t%6.35,1.8,1.87,1.9,2.21)+Jt(t%6.35,2.27,2.38,2.45,2.88):0,l=Wr(e,n,c),h=e?.open??0,{whole:d}=this.parts;d.visible=!e&&!i,d.position.copy(l.base.position),d.quaternion.copy(l.base.rotation);for(const u of[a,r]){const f=u===a?l.base:l.cap;u.part.visible=!d.visible,u.part.position.copy(f.position),u.part.quaternion.copy(f.rotation);const p=e?.breach??0;let v=0;for(const g of u.marks)p>=g.at&&(v=g.end);u.crack.visible=!!e||i,u.crack.geometry.setDrawRange(0,v)}for(const u of this.threads)u.film.visible=!!e&&h>.006,u.film.visible&&u.update(e,l.base,l.cap);for(const[u,f]of o.entries()){const{shard:p,at:v,center:g,end:m,spin:x}=f;if(p.visible=!d.visible&&u>0,!p.visible)continue;const _=e?e.t-v:-1,b=Math.max(0,_),M=_<0?l.base:f.start;p.position.copy(g).applyQuaternion(M.rotation).add(M.position),p.quaternion.copy(M.rotation);const T=j(b/(.144+.024*(u%4))),y=p.position.y;p.position.lerp(m,1-(1-T)**1.38),p.position.y=rt(y,m.y,T*T)+4.3*T*(1-T);const w=Math.max(0,b-(.144+.024*(u%4))),L=Math.sin(Math.min(Math.PI,w*36))*Math.exp(-w*16);if(p.position.y+=1.2*L,p.quaternion.slerp(f.flat,T),p.rotateX(Math.sin(T*Math.PI)*x+.35*L),p.rotateZ(x*T*(1-T)*1.43),e&&f.push&&e.settle>0){const E=Math.max(0,f.push-6.51*(1-e.settle)),C=E/f.push;p.position.addScaledVector(ur,E),p.position.y+=.43*Math.sin(C*Math.PI),p.rotateY(.18*C*x)}}return l}}const Ph=`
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
`,Lh=`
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
`,Kv=F(1,1,1);class Zv{fromWorld={value:new kt};toCup={value:new kt};toCap={value:new kt};closed={value:F()};wet={value:0};bind(t){const e=new Map;t.traverse(i=>{if(!(i instanceof Ie)||!(i.material instanceof He))return;const n=i.material,a=e.get(n);if(a){i.customDepthMaterial=a;return}const r={fromWorld:this.fromWorld,toCup:this.toCup,toCap:this.toCap,closed:this.closed},o=n.onBeforeCompile,c=n.customProgramCacheKey();n.customProgramCacheKey=()=>c+"-inShell",n.onBeforeCompile=(d,u)=>{o.call(n,d,u),Object.assign(d.uniforms,r),d.vertexShader=Ph+d.vertexShader.replace("#include <project_vertex>",Lh),d.fragmentShader=`varying float shelter;
`+d.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=shelter;
#include <opaque_fragment>`)};const l=new hd({depthPacking:3201,side:n.side}),h=i.geometry.hasAttribute("loosen");l.customProgramCacheKey=()=>h?"down-wet":"down-bare",l.onBeforeCompile=d=>{Object.assign(d.uniforms,r,{dampDown:this.wet}),d.vertexShader=Ph+d.vertexShader.replace("#include <project_vertex>",Lh),h&&(d.vertexShader=`attribute vec3 loosen;uniform float dampDown;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed-=loosen*dampDown;`))},i.customDepthMaterial=l,e.set(n,l)})}update(t,e,i){if(this.wet.value=e,this.closed.value.x=i?1:0,!i)return;t.updateWorldMatrix(!0,!1),this.fromWorld.value.copy(t.matrixWorld).invert();const{base:n,cap:a}=Wr(i),r=(o,c)=>o.compose(c.position,c.rotation,Kv).invert();r(this.toCup.value,n),r(this.toCap.value,a),this.closed.value.y=1-S(1.84,3.44,i.t),this.closed.value.z=1-S(7.73,8.26,i.t)}}const Dh=new Map;function jv(s,t){const e=s==="head",i=s==="wing",n=(e?2:i?4:0)+t,a=Dh.get(n);if(a)return a;const r=be(19+t*233+(e?922:0)),o=new Ee,c=g=>{const m=e?1-.114*g.z*g.z+.064*g.y:1-.096*g.z;if(i){const _=1.02-.31*g.z,b=g.clone().multiply(F(3.88*_,6.1*_,10.35));return b.y+=.83*g.z+.83*Math.cos(g.z*3.2)-2.17*S(.12,.95,g.z),b.x+=(t?-.9:.9)*Math.sin(g.z*3.52),b}const x=g.clone().multiply(e?F(13.4*m,12.7,13.1):F(15.2*m,14.1*m,21.5));if(e){x.z+=.85*g.y,x.y-=1.53*Math.max(0,g.z);const _=Math.hypot((Math.abs(g.x)-.58)*1.04,(g.y-.087)*1.37);x.addScaledVector(g,.77*(1-S(.044,.43,_))*S(.42,.73,g.z))}else x.y+=2.57*g.z+.62*Math.sin(g.x*4);return x},l=g=>{const m=e?Math.hypot((Math.abs(g.x)-.58)*1.2,(g.y-.08)*1.22)+S(.69,.15,g.z):1,x=S(.189,.488,m),_=e?S(.12,.46,Math.abs(g.x)+Math.abs(g.y+.16)*.58+S(.9,.7,g.z)):1;return Math.min(x,_)};function h(g,m,x,_,b=0){const M=o.add(g.x,g.y,g.z,x,b);return o.normals.push(m.x,m.y,m.z),o.col.push(_,_,_),M}const d=(g,m)=>F(Math.sin(g)*Math.cos(m),Math.sin(m),Math.cos(g)*Math.cos(m));for(let g=0;g<=44;g++)for(let m=0;m<=64;m++){const x=d(m*Vt/64,(g/44-.5)*Math.PI),_=c(x),b=h(_,x,l(x),.94+.12*r());g&&m&&o.quad(b-66,b-65,b,b-1)}const u=o.pos.length,f=[];for(let g=0;g<(e?4500:i?804:4900);g++){const m=d(Vt*r(),Math.asin(2*r()-1)),x=c(m),_=l(m);if(_<.05||m.y<-.89||r()>_*.97)continue;const b=F(m.z,.07,-m.x).normalize(),M=F().crossVectors(m,b).normalize(),T=.52+.47*r(),y=r()>.89,w=(e?4.75:i?2.62:5.5)*(.31+.68*r()+.15*Ce(m.x*10,m.y*10))*_*(y?1.45:1),L=F(-m.x*.33,-.82,-.46-.67*m.y).addScaledVector(m,m.x*m.x*.33+.82*m.y+m.z*(.46+.67*m.y)).normalize(),E=Ce(4*m.x+3.7*m.z+t,4.1*m.y-2.4*m.x)-.5,C=.61*Math.sin(26*m.x+7*m.y+19*m.z+E*12)+E,D=S(.16,.75,T+E*.68),U=(r()-.5)*.68-.35*m.x,R=(.25+.51*r())*(e?.91:1.1);for(let I=0;I<(y?2:3);I++){const B=(r()-.5)*.64,z=(y?.057:.202)*(.46+.63*r()),O=x.clone().addScaledVector(b,B).addScaledVector(m,-.15);for(let G=0;G<=3;G++){const k=G/3,q=k*(1.15-.62*k),tt=O.clone().addScaledVector(m,w*q);tt.y-=k*k*w*(.65-.49*Math.max(0,m.y)),tt.z-=k*k*w*(.29+Math.max(0,m.z)*.34),tt.addScaledVector(b,(U*w+.18*B)*k*k),tt.addScaledVector(M,-k*.63*w*Math.max(0,m.y));const at=m.clone().addScaledVector(L,(i?.193:.158)*w*k).addScaledVector(b,(.63*U*w*k*k+C*(1.29*k+.47*Math.sin(k*4.4))+.39*Math.sin(4*k+U*7)+.47*Ce(m.x*3+4*k,m.z*6)+B*(1-k))*(i?.1:.077)).normalize(),X=c(at).addScaledVector(at,-.139+(.15+.23*D)*k+w*(.023+.13*D)*Math.sin(k*2.69));X.addScaledVector(b,B*.46*(1-k));const nt=tt.clone().addScaledVector(m,k*.43*w).addScaledVector(b,B*k*R*2.4),ut=m.clone().multiplyScalar(.88).addScaledVector(b,U*k*.78).normalize(),lt=z*(1.09-.95*k);for(const ct of[-1,1]){const dt=nt.clone().addScaledVector(b,lt*ct),wt=h(dt,ut,_,T*(.67+.43*k),.5+.5*k),ht=X.clone().addScaledVector(b,lt*ct*(1.045-.62*k));f.push(dt.x-ht.x,dt.y-ht.y,dt.z-ht.z),ct===1&&G&&o.quad(wt-3,wt-1,wt,wt-2)}}}}const p=o.finish(),v=new Float32Array(o.pos.length);return v.set(f,u),p.setAttribute("loosen",new Xe(v,3)),i&&Jv(p),Dh.set(n,p),p}function Jv(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=F(0,.63,.92),n=F(),a=F(),r=new Ne;s.morphTargetsRelative=!0,s.morphAttributes.position=[],s.morphAttributes.normal=[];for(const o of[.51,-.31]){const c=new Float32Array(t.count*3),l=new Float32Array(t.count*3);for(let h=0;h<t.count;h++){a.fromBufferAttribute(t,h);const d=S(-.81,6.78,a.z)*o;d&&(r.setFromEuler(new Ti(d,-.19*d,-.31*d)),a.sub(i),n.copy(a).applyQuaternion(r).sub(a).toArray(c,h*3),a.fromBufferAttribute(e,h),n.copy(a).applyQuaternion(r).sub(a).toArray(l,h*3))}s.morphAttributes.position.push(new Xe(c,3)),s.morphAttributes.normal.push(new Xe(l,3))}}function Do(s,t,e,i,n){const a=jv(t,e),r=new He({vertexColors:!0,roughness:.94,side:2});return t==="wing"&&r.color.setRGB(.87,.799,.74),r.onBeforeCompile=o=>{Object.assign(o.uniforms,{moisture:i,ageDays:n,fuzz:{value:s.maps.down},face:{value:t==="head"?1:0}});const c=`varying vec3 p0; varying vec2 fur;uniform float moisture,ageDays;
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
    `)},le(a,r)}function Ih(s){const t=new Ee,e=s?68:24,i=s?51:24,n=r=>2.51*Math.sin(r*2.72)-4.24*r**3,a=r=>.042+Math.pow(1-r,.57);for(let r=0;r<=i;r++){const o=r/i,c=(s?3.87:3.22)*a(o),l=j((6.01*Math.min(.74,o)-.15)/7.31),h=n(l)-.84*3.87*a(l),d=s?n(o):rt(-.94*o-.46,h+.51+.42*(1-o)+.15*S(.72,1,o),S(.12,.39,o));for(let u=0;u<=e;u++){const f=Vt*u/e-Math.PI/2,p=Math.sin(f),v=Math.hypot((o-.394)/.1,(p-.247+.27*(o-.34))/.154),g=s?1-S(.52,1.14,v):0,m=s?Math.exp(-13*(v-1.18)**2):0,x=s?(1-S(.22,.58,o))*S(-.86,.08,p):0,_=c-.61*g+.13*m+.23*x,b=d+p*_*(s?.84:.35),M=t.add(_*Math.cos(f),b,(s?7.31:6.01)*o,o,u/e),y=(.031+.072*o**2+.081*(1-S(.05,.53,o))+.098*x+.049*m)*(1-.98*g)*(.89+.19*Ce(o*62,p*13)),w=s?0:S(.27,.69,p)*(1-S(.69,.89,o));t.col.push(rt(y*(.936+.16*x+.15*o),.227,w),rt(y,.061,w),rt(y*(1.101-.26*o),.045,w)),r&&u&&t.quad(M-e-2,M-e-1,M,M-1)}}return le(t.finish(),new He({vertexColors:!0,side:2,roughness:.37}))}class Fh{constructor(t,e,i){this.i=i;const n=new He({color:12945012,roughness:.54}),a=new He({color:14139801,roughness:.55});this.torso.add(Do(t,"body",i,this.wet,this.days)),this.skull.add(Do(t,"head",i,this.wet,this.days));const r=Ih(!0);r.position.set(0,-4.2,10.5),this.gape.position.set(0,-4.4,10.35),this.tooth=le(Re([F(0,0,-.395),F(-.012,.07,-.16),F(-.029,.16,.17),F(-.064,.224,.52)],.584,.022,15,1,.074).scale(1.05,1.49,1),a),this.tooth.position.set(.06,-3.88,16.85),this.skull.add(r,this.gape,this.tooth);const o=Do(t,"wing",i,this.wet,this.days);for(const c of[-1,1]){const l=new Ue,h=.645*c;l.rotation.y=h,l.position.set(c*7.37,.04,10.36);const d=Tv(e,this.closed);this.eyes.push(d),l.add(d),this.skull.add(l);const u=c<0?o:o.clone();u.position.set(c*13.2,.9,0),this.stubs.push(u),this.torso.add(u);const f=new Ue;f.position.set(c*8.21,-6.02,-5.7),f.add(le(Re([F(),F(c*3,-3.7,-1.2),F(c*5.3,-5.3,5.51)],2.63,1.56,10),n));for(let p=0;p<4;p++){const v=(p-1.51)*2.81,g=F(c*(6+v),-6,10.38-Math.abs(v)*.46),m=F(c*5.3,-5.3,5.51);f.add(le(Re([m,F(c*(5.4+v*.42),-6.6,8.15),g],.86,.53,7),n)),f.add(le(Re([g,g.clone().add(F(0,-.09,.95)),g.clone().add(F(0,-.71,1.43))],.51,.06,7),a))}this.torso.add(f),this.legs.push(f)}this.root.add(this.torso,this.skull),this.cradle.bind(this.root)}i;root=new Ue;torso=new Ue;cradle=new Zv;skull=new Ue;legs=[];stubs=[];eyes=[];closed={value:1};gape=Ih(!1);tooth;wet={value:0};days={value:0};beak=F();emerge(t){const{t:e,roll:i,brace:n,thrust:a,strain:r,effort:o,breath:c,quiver:l,shoulder:h,rest:d,scramble:u,settle:f,peep:p,tryLift:v}=t,g=this.i===1,m=Wr(t),x=.46*u+.78*a,_=.29*h+.43*n+.72*r,b=S(5.89,8.57,e),M=S(7.64,9.44,e),T=Jt(e,8.41,8.81,8.91,9.4),y=.085*Math.sin(4.63*e+.56)*u;this.torso.position.set(-6.51+1.18*o+2.2*b+4.27*M+7.37*S(8.36,9.27,e)+4.74*f,21.37+.39*c+1.64*_+1.43*a-2.89*M-4.11*f+1.04*T,-1.61+1.2*_+3.84*b+6.65*M+5.62*f+.41*c*d),this.torso.rotation.set(-.065+.24*_-.13*a+.32*T-.13*d,1.41-.13*_-.38*b-.27*M-.16*f+y,-.046-.18*r-.26*a-.16*i+.29*d+.17*u+.044*c*d,"YXZ"),this.torso.scale.set(.921+.079*M+.009*c,.924+.057*M+.022*c+.035*o,.783+.082*b+.135*f);const w=this.skull,L=S(2.04,3.6,e),E=S(5.87,7.85,e),C=S(7.84,8.55,e),D=S(8.49,9.18,e),U=Jt(e,8.87,9.17,9.26,9.62),R=(g?1:-1)*.09,I=.034*c+.029*l;w.scale.set(.93,.911,.94),w.rotation.set(-.592+.34*L+.23*E-.092*a+.17*C+.21*D+.052*U-.28*v+I,-.151-.55*L+.57*E+.54*C+.36*D+R*D+.057*u,.071+.79*L+.25*n-.23*r-.92*E-.48*D+.09*f+.13*v+.14*Jt(e,14.39,14.78,15.18,15.74)+y,"YXZ");const B=m.tooth.clone(),z=B.clone().sub(m.base.position).normalize();B.addScaledVector(z,-1.26+2.19*t.tick+1.07*h+.27*c);const O=this.tooth.position.clone().multiply(w.scale).applyQuaternion(w.quaternion);w.position.copy(B).sub(O);const G=F(10.12+1.51*_+1.07*a+3.81*E+4.82*C+5.3*f+1.26*u,26.37+1.51*_+1.35*a-1.38*E-4.94*C-7.57*D-.88*U+4.91*v+1.53*u+.31*c+.24*l,3.2+1.38*_+2.12*a+6.8*E+11.35*C+4.37*i+4.4*f+.42*d*c);w.position.lerp(G,L),this.torso.updateMatrix();for(const k of[0,1]){const q=k?1:-1,tt=k?Jt(e,7.24,7.71,7.92,8.39)+.54*T:Jt(e,8.11,8.67,8.73,9.32)+.82*Jt(e,9.65,10.09,10.21,10.67),at=this.legs[k];at.position.set(q*(4.1+2.04*M),-5.6,-5.77-2.1*tt),at.rotation.set(.43-.31*M-.33*tt+.081*l,q*(.038+.19*tt),q*(-.47+.28*M+.22*tt-.148*o));const X=this.stubs[k],nt=S(4.23,4.89,e)*(1-S(8.14,9.66,e)),ut=nt*(.74+.249*r+.092*n+.166*a),lt=k===0?ut:0,ct=k?.33+.42*tt-.24*u:.26+.32*nt+.23*d-.92*n-1.34*r-1.24*a+.23*Jt(e,6.37,6.78,7.19,7.48)+.31*Jt(e,7.81,8.23,8.42,8.96)-.73*u;if(this.flexWing(k,ct+.047*l),X.position.set(q*(12.14+2.14*i+1.67*lt),.61+2.26*_+.67*tt-1.94*d,.57+8.42*lt+3.93*i),X.rotation.set(-.17+.52*lt+.18*tt-.21*d,q*(.08+.86*lt+.49*x-.47*d),q*(-.23-.28*lt+.13*u+.076*l),"YXZ"),X.scale.set(1,1,1),!k){const dt=S(3.74,4.44,e)*(1-S(8.41,10.18,e)),wt=S(4.11,4.77,e)+.46*r+.52*a,ht=F(1.67+1.2*_+2.68*E+4.72*i,22.04+1.37*_-1.11*wt-5.61*i+.42*l,11.34+7.13*wt+1.26*E+2.76*i-1.11*Jt(e,4.84,5.16,5.51,5.88)),Rt=new Ne().setFromEuler(new Ti(.18+.16*n-.61*r+.28*b,-.35-.32*r-.45*a+.17*i,-.24-.42*b+.067*l,"YXZ"));X.position.lerp(ht.applyMatrix4(this.torso.matrix.clone().invert()),dt),X.quaternion.slerp(this.torso.quaternion.clone().invert().multiply(Rt),dt),X.scale.set(1-.23*dt,1-.31*dt,1+.044*dt)}}return .05*o+.097*u+.5*p+.123*t.tick}flexWing(t,e){const i=this.stubs[t].morphTargetInfluences;i[0]=j(e),i[1]=j(-e)}restOn(t){t.load(this.root,this.torso.position,26,14),t.load(this.root,this.skull.position,21,12)}pose(t,e,i=0,n,a=0){const r=this.i,o=e+r*2.15;this.days.value=t,this.wet.value=n?.997-.062*n.settle:0;const c=(.001+t*125e-6+S(0,7,t)*47e-5)*(1-r*.028);this.root.scale.setScalar(n?.t!==void 0?.001:c);let l;if(n)l=Math.max(this.emerge(n),a*.52),r&&(this.root.scale.x*=-1);else{const d=S(1.5,12.4,t),u=S(4,17,t),f=o%6.7,p=Math.sin(o*5.04+.4*Math.sin(o*2.1)),v=Jt(f,.21,.58,.75,1.72)+.42*Jt(f,4.03,4.27,4.58,5.21),g=Jt(f,1.98,2.09,2.12,2.39),m=Math.max(v*.48,i,a*.52);this.torso.position.set(.57*p,13.58+1.2*d+.45*p+1.67*m,-5.15+1.2*m),this.torso.rotation.set(-.098-.25*d-.15*m,-.08+.08*v,(.06*p+.15*g)*(r?-1:1),"YXZ"),this.torso.scale.set(1+.015*p,1+.028*p+.14*d,1);const x=6.9+d*3.2,_=1-S(0,7,t);this.skull.scale.set(1-.077*_,1-.114*_,1-.059*_),this.skull.position.set((r?1:-1)*(1.81-1.5*d)+.83*Math.sin(o*3.53)*m,16.6+u*11.5+x*m+.49*p+3.8*d,12.78-4.83*d+m*2.37);const b=(r?1:-1)*(.143+.31*v)+.037*Math.sin(o*3.24)+.31*g;this.skull.rotation.set(.29-.15*d-.49*m-.46*i+.037*p,b,(r?1:-1)*(.22-.161*d)+.18*v+.05*Math.sin(o*4.52),"YXZ"),l=Math.max(i,.28*v+.13*g,.63*a);for(const M of[0,1]){const T=M?1:-1;this.legs[M].position.set(T*(8.21-2.88*_),-6.02,-5.7),this.legs[M].rotation.set(.07+.14*g,.13*T,-T*(.107*g+.28*_)),this.flexWing(M,.28+.22*d-.43*m-.52*g),this.stubs[M].scale.setScalar(1),this.stubs[M].position.set(T*13.2,.9,0),this.stubs[M].rotation.set(-.18,.06*T,T*(-.16-.25*m-.106*g),"YXZ")}}this.gape.rotation.x=(n?.012:.061)+.96*l,this.tooth.visible=t<6;const h=1-Jt(o%(r?5.8:7.13),2.66,2.73,2.81,2.91);this.closed.value=1-h*S(8.2,12,t);for(const d of[0,1])this.eyes[d].visible=t>8.2;return this.skull.updateMatrix(),this.root.updateMatrix(),this.cradle.update(this.root,this.wet.value,n),this.beak.set(0,-4.3-l,17).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),j(l)}}const Xi=me(Pd),nu=s=>F(s?-.028:.026,0,s?.02:.047),su=s=>s?.name==="hatch"?s.time:s?.name==="siblings"?vl(s.time,!0):-1;class au{group=new Ue;chicks;eggs;bedding;constructor(t,e){this.eggs=[new Ch(0),new Ch(1)],this.chicks=[new Fh(t,e,0),new Fh(t,e,1)],this.bedding=new kv(t),this.group.add(this.bedding.object,...this.eggs.map(i=>i.root),...this.chicks.map(i=>i.root))}pose(t,e,i,n,a,r,o,c=0){this.bedding.clear();const l=su(o);for(const h of[0,1]){const d=this.eggs[h],u=this.chicks[h],f=l>=0&&(o?.name==="hatch"?h===0:h===1),p=o?.name==="siblings"&&o.time>=gl,v=f&&!p,g=h?-1:1,m=nu(h),x=S(0,16,t[h]),_=v?Ad(l,!!h):void 0;if(d.root.visible=h>=e||v,d.root.visible){d.root.position.copy(m),d.root.rotation.y=h?.27:-.154,d.root.scale.x=.001*g;const{base:b,cap:M}=d.pose(i,_,v||h===e,h===0?r:0);d.root.updateMatrix(),this.bedding.load(d.root,b.position,35,24),this.bedding.load(d.root,M.position,31,25)}u.root.visible=h<e||v,u.root.visible&&(v?(u.root.position.copy(m),u.root.rotation.copy(d.root.rotation)):(u.root.position.set(g*(.028+x*.056),.0015,.033+g*.011+x*.017),u.root.rotation.set(0,g*(.38-.74*S(2,8,t[h]))+.24*Math.sin(i*.31+h),0)),u.pose(t[h],i,h===a?n:0,_,h===Math.max(0,e-1)?c:0),u.restOn(this.bedding))}}}class Qv{constructor(t,e){this.a=t,this.m=e,this.mate=new Pl(t,e,!0),this.shadow.position.copy(Xi).add(F(-.068,.004,-.085)),this.portion=eu(),this.group.add(this.mate.group,this.shadow,this.portion)}a;m;group=new Ue;mate;brood;adult=new Or;portion;delivery;shadow=Vv(.38,.35);last=null;meal=-50;share=0;received=!1;update(t,e,i,n){const a=t.air.time,r=t.brood;this.delivery=void 0;const o=t.courtship;if(this.group.visible=!!o?.found||r.attended&&(!!n||At(t.bird,li)<88),!this.group.visible)return;if(t!==this.last&&(this.mate.resetPose(),this.last=t,this.received=!1,this.meal=-50),this.brood&&(this.brood.group.visible=r.attended&&n?.name!=="loss"),o){const lt=o.wingmate,ct=Gt(lt,t.bird);this.portion.visible=this.shadow.visible=!1,this.mate.group.visible=!0;const dt=t.voices.pulse("answer",a),wt=S(.34,.72,a-o.heard)*(1-S(1.46,1.79,a-o.heard)),ht=Math.max(wt,Jt((a-o.launched)%8.61,3.08,3.51,4.08,4.52)),Rt=lt.flying?lt.heading+j(Qt(ct-lt.heading),-1.6,1.6)*ht:ct,Dt=o.chapter==="duet"?S(1.23,1.67,a-o.heard):0,Pt=!lt.flying&&t.home?.32*Jt(a-o.heard,1.74,2.43,2.72,3.17):0;this.mate.update(lt,t.air,{bearing:rt(Rt,.19,Dt),stance:rt(ct,1.04,Dt),pitch:lt.flying?lt.gamma*.75-.074-.14*ht:t.home?-.26-.31*Pt:-.12,call:dt,display:t.voices.display("answer",a),bow:Pt,listening:!lt.flying&&a-o.heard<1.75,eyelids:Pt*.81},i);return}const l=this.adult,h=this.mate,d=r.young.map(lt=>lt.age);t.air.skipping&&(this.meal=-50);const u=!t.air.skipping&&r.serving>0;u&&!this.received&&(this.meal=a-r.mealProgress*da,this.share=(r.served+1)%Math.max(1,r.hatched)),this.received=u;const f=a-this.meal,p=f>5.51&&r.hatched===2?1:0,v=f-p*2.13,g=t.feeding?Jt(f,1.21,2.34,2.67,3.52):0,m=r.hatched?Jt(v,3.74,4.49,4.84,5.47):0,x=p?1-this.share:this.share,_=n?.name==="opening",b=n?.name==="loss",M=su(n),T=n?.name==="hatch"?Jt(a,13.07,14.67,15.14,17.11):0,y=n?.name==="siblings"?S(gl+.33,13.25,a):0,w=r.hatched===0?Jt(_?a:a%21,8.08,9.61,10.17,11.55):0,L=t.encounters.alert?1:0,E=_?Jt(a,4.9,7.47,12.44,15.63):M>=0?1-.79*y:Math.max(Jt(a%17,1.65,3.59,8.75,10.75),Jt(f,.39,2.25,7.32,9.03)),C=r.hatched?0:Jt(_?a:a%21,9.43,10.21,11.17,14.97);if(this.portion.visible=m>.12,b){this.shadow.visible=!1,h.group.visible=a<12.58;const lt=R1(l,a,t.voices.pulse("answer",a));a<4.81&&(l.heading=.61,lt.bearing=2.03-.72*S(.2,.66,a)-.44*S(4.16,4.7,a),lt.pitch=-.31+.26*S(1.2,1.56,a)),h.update(l,t.air,{...lt,display:t.voices.display("answer",a)},i);return}this.brood||(this.brood=new au(this.a,this.m),this.brood.group.position.copy(Xi),this.group.add(this.brood.group)),this.brood.pose(d,r.hatched,a,m,x,C,n,t.voices.pulse("hatchling",a)),this.shadow.visible=!0,h.group.visible=!0;const D=Math.max(t.voices.pulse("answer",a),t.voices.pulse("alarm",a),.37*t.voices.pulse("chitter",a)),U=Math.max(d[0],d[1]),R=S(3,16,U),I=j(1-.59*E-.37*R-.31*L-.12*D+.22*t.air.rain),B=2.31;l.x=Xi.x-.088-.014*R,l.z=Xi.z-.127-.039*R-(n?.name==="siblings"?.052*(1-y):0),l.y=Xi.y+.251,l.heading=B,l.mode="perch",l.bank=l.pitch=l.beating=l.spread=0,l.spread=L*.35*(.91+.07*Math.sin(a*8));const z=Jt(a%12,2.15,2.41,4.21,4.6),O=Jt(a%12,6.53,6.91,8.41,9.06);let G=2.69-.91*z+.53*O,k=-.16-.44*O+.046*Math.sin(a*1.4);_&&(G=2.38-.76*S(1.05,1.54,a)+.84*S(5.39,5.87,a)+.45*S(12.21,12.63,a),k=-.19+.24*S(1.15,1.47,a)-.53*S(5.8,6.42,a)),M>=0&&(G=2.43-.26*S(8.12,8.8,M),k=-.87+.28*Jt(M,11.39,11.91,12.88,13.8)),y&&(G+=.63*y,k+=.66*y),L&&(G=-2.7,k=-.48);const q=r.hatched?Jt(v,3.35,3.72,3.92,4.34):0,tt=r.servingPrey;if(tt&&f>=0&&f<7.8){const lt=Xi.clone().add(F(.054,.008+Ta[tt]*.41,.105));this.delivery={kind:tt,spot:lt,pull:q,age:f}}const at=Math.max(w,m,q,T),X=w>0?Xi.clone().add(nu(0)).add(F(-.006,.0466,.001+C*.007)):Xi.clone().add(this.brood.chicks[x].beak).add(F(0,.003,0));q>0&&X.lerp(this.delivery?.spot??Xi.clone().add(F(.036,.025,-.032)),q),T>0&&X.copy(Xi).add(F(.0427,.0261+81e-5*Math.cos(a*14),.0796)),g>0&&X.lerp(e.bill,g);const nt=Math.max(at,g),ut=Math.atan2(X.x-l.x,l.z-X.z);if(G+=Qt(ut-G)*nt,k=rt(k,-1.19,at),k=rt(k,-.32,g),h.update(l,t.air,{bearing:G,stance:B,pitch:k,call:D,display:t.voices.display("answer",a),listening:!1,settle:rt(I,.75,at),bow:.72*at+.46*g,touch:{point:X,weight:nt},gape:.54*Math.max(g,m,q),gulp:r.hatched?0:Jt(f,3.04,3.43,3.67,4.14),eyelids:.62*w+.45*q+.94*T},i),this.portion.visible){this.portion.position.copy(h.bill);const lt=this.brood.chicks[x],ct=S(4.59,4.875,v);this.portion.position.lerp(Xi.clone().add(lt.beak).add(F(0,-.003,-.007)),ct),this.portion.rotation.set(.48+.69*ct,0,.28),this.portion.scale.setScalar(.49),this.portion.visible=v<4.83}}}const We=new ki,sr=new Y,Nh=new ee,Uh=new ee,kh=new ee;class tx{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){const t=this.indexAttribute,e=this.positionAttribute,i=this.weightAttribute,n=t?t.count/3:e.count/3,a=new Float32Array(n);for(let c=0;c<n;c++){let l=1,h=3*c,d=3*c+1,u=3*c+2;t&&(h=t.getX(h),d=t.getX(d),u=t.getX(u)),i&&(l=i.getX(h)+i.getX(d)+i.getX(u)),We.a.fromBufferAttribute(e,h),We.b.fromBufferAttribute(e,d),We.c.fromBufferAttribute(e,u),l*=We.getArea(),a[c]=l}const r=new Float32Array(n);let o=0;for(let c=0;c<n;c++)o+=a[c],r[c]=o;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,i,n){const a=this._sampleFaceIndex();return this._sampleFace(a,t,e,i,n)}_sampleFaceIndex(){const t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){const e=this.distribution;let i=0,n=e.length-1,a=-1;for(;i<=n;){const r=Math.ceil((i+n)/2);if(r===0||e[r-1]<=t&&e[r]>t){a=r;break}else t<e[r]?n=r-1:i=r+1}return a}_sampleFace(t,e,i,n,a){let r=this.randomFunction(),o=this.randomFunction();r+o>1&&(r=1-r,o=1-o);const c=this.indexAttribute;let l=t*3,h=t*3+1,d=t*3+2;return c&&(l=c.getX(l),h=c.getX(h),d=c.getX(d)),We.a.fromBufferAttribute(this.positionAttribute,l),We.b.fromBufferAttribute(this.positionAttribute,h),We.c.fromBufferAttribute(this.positionAttribute,d),e.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),i!==void 0&&(this.normalAttribute!==void 0?(We.a.fromBufferAttribute(this.normalAttribute,l),We.b.fromBufferAttribute(this.normalAttribute,h),We.c.fromBufferAttribute(this.normalAttribute,d),i.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)).normalize()):We.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(We.a.fromBufferAttribute(this.colorAttribute,l),We.b.fromBufferAttribute(this.colorAttribute,h),We.c.fromBufferAttribute(this.colorAttribute,d),sr.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),n.r=sr.x,n.g=sr.y,n.b=sr.z),a!==void 0&&this.uvAttribute!==void 0&&(Nh.fromBufferAttribute(this.uvAttribute,l),Uh.fromBufferAttribute(this.uvAttribute,h),kh.fromBufferAttribute(this.uvAttribute,d),a.set(0,0).addScaledVector(Nh,r).addScaledVector(Uh,o).addScaledVector(kh,1-(r+o))),this}}function ex(s,t){const e=new Ee,i=be(t?4561:3942),n=new Ie(s,new cl),a=new tx(n).setRandomGenerator(i).build(),r=F(),o=F(),c=F(),l=F(),h=F(),d=new ee,u=[];for(let v=0;v<(t?31600:39e3);v++){if(a.sample(r,o,void 0,d),r.y<(t?.07:.048)||r.z<(t?-.337:-.399))continue;const g=S(t?.23:.14,t?.34:.205,r.z),m=S(t?-.24:-.235,t?-.34:-.364,r.z),x=i(),_=S(.046,.134,r.y),b=(.007+(.018+.014*g)*x*x)*(1-m*.75)*(.52+.48*_);r.addScaledVector(o,-85e-5),l.set((i()-.5)*.36,-.55+.31*o.y+.28*g,.69+.24*g),l.addScaledVector(o,-o.dot(l)).normalize(),c.copy(r).addScaledVector(o,b*(.34+.32*g+.22*x)).addScaledVector(l,b*.87),h.crossVectors(o,l).normalize(),h.addScaledVector(o,(i()-.5)*.64).multiplyScalar((43e-5+i()*88e-5)*(1-m*.36));const M=d.x,T=d.y,y=e.add(r.x-h.x,r.y-h.y,r.z-h.z,M-22e-5,T);e.add(r.x+h.x,r.y+h.y,r.z+h.z,M+22e-5,T),e.add(c.x,c.y,c.z,M,T+34e-5),e.faces.push(y,y+1,y+2);for(let L=0;L<3;L++)e.normals.push(o.x,o.y,o.z);const w=i();u.push(.52,.61,.53+w*w*1.85)}n.material.dispose();const f=Bi([s,e.finish()]),p=new Float32Array(f.getAttribute("position").count).fill(1);return p.set(u,p.length-u.length),f.setAttribute("ticking",new Xe(p,1)),f}function ix(s){const t=be(8422),e=[];for(const n of[-1,1])for(let a=0;a<10;a++){const r=F(n*.022,.229+a*.002,-.407+t()*.013),o=r.clone().add(F(n*.038,.006+.002*(a-5),-.013+t()*.026)),c=o.clone().add(F(n*(.028+t()*.026),-.014+.003*(a-5),.016+t()*.016));e.push(Re([r,o,c],46e-5,9e-5,4))}s.joints[1].add(le(Bi(e),new He({color:9866364,roughness:.63}),!1));const i=new He({color:5586995,roughness:.53});for(let n=0;n<4;n++){const a=n%2?1:-1,r=n<2,c=(r?[-.295,-.301,-.302,-.295,-.275]:[-.026,-.034,-.032,-.031,-.027]).map((l,h)=>{const d=a*(.052+.0097*h),u=r?.008:.016;return Re([F(d,u,l+.006),F(d,u+.001,l-.003),F(d+a*(h-2)*.0014,u-.007,l-.009)],.002,33e-5,5)});s.joints[4+n].add(le(Bi(c),i))}}const ru=ye(F(.014,.455,-.298),$t(0,.87));function nx(s){const t=s.getAttribute("position"),e=F(),i=F();for(let n=0;n<t.count;n++){e.fromBufferAttribute(t,n);const a=Math.max(S(.31,.46,e.y)*S(-.132,-.346,e.z),S(-.355,-.431,e.z));e.lerp(i.copy(e).applyMatrix4(ru),a),t.setXYZ(n,e.x,e.y,e.z)}return s.computeVertexNormals(),s}class zh{constructor(t,e){this.fox=e;const i=e?t.meshes.fox.clone().rotateY(-.924).translate(-.145,-.003,0).scale(.83,.82,.84):t.meshes.raccoon.clone().translate(0,.47,0).scale(.449,.402,.45);i.rotateY(Math.PI);const n=ex(e?nx(i):i,e),a=e?"fox":"raccoon",r=Si(t.maps[a],t.maps[e?"fox-n":"raccoon-n"],.58,e?14206135:16777215);e||r.color.multiplyScalar(1.58),r.side=2,r.onBeforeCompile=c=>{c.uniforms.coatMap={value:t.maps.down},c.uniforms.redFox={value:e};const l=`varying float coatLevel; varying vec3 skin,grain;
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
      `)},e||(this.climb=new vv),this.rig=new ss(n,r,e?8:12,(c,l,h)=>{const d=S(e?.21:.132,e?.322:.203,h),u=e?Math.max(S(.32,.465,l)*S(-.173,-.369,h),S(-.352,-.429,h)):S(.181,.252,l)*S(-.205,-.274,h),f=u*S(e?.563:.314,e?.633:.352,l),p=S(e?.346:.17,e?.161:.068,l)*(1-d),v=(h<(e?0:-.074)?0:2)+(c<0?0:1),g=e?0:p*S(.026,.099,l);return[1-u-p-d,u-f,f,d,...[0,1,2,3].map(m=>m===v?p-g:0),...e?[]:[0,1,2,3].map(m=>m===v?g:0)]}),e||ix(this.rig);const o=new Gn(e?.0064:.0073,14,10);for(const c of[-1,1]){const l=new Ie(o,this.glint);e?l.position.copy(c===1?F(.161,.511,-.396):F(.125,.512,-.441)).applyMatrix4(ru):l.position.set(c*.0405,.265,-.3798),this.rig.joints[1].add(l)}}fox;climb;rig;glint=new He({color:1052427,roughness:.13,emissive:16768918});update(t,e){const i=e.time,n=this.fox,a=e.escape,r=this.rig.mesh,o=n?Cr(e):Gd(e);r.position.copy(me(o));const c=n?4.72-o.x+30*S(0,5,a):o.y,l=n?.595:.271,h=c/l,d=S(.09,.91,a);let u=1;if(n){const L=Cr({...e,time:i+.04,escape:a?a+.04:0});u=S(.007,.23,At(o,L)/.04);const E=Gt(o,{x:.24,z:1.57}),C=Qt(1.86-E)*S(0,.65,a);r.rotation.set(-.035,-E-C,0,"YXZ"),this.rig.mesh.position.y+=d*.028*(1+Math.cos(Vt*h))}else this.climb.pose(r,o.y);this.glint.emissiveIntensity=(t.vision?2.13:.055)*(.75+.25*Math.cos(2.6*i));const f=Math.cos(Vt*h)*u,p=(.005+.006*d)*u*Math.cos(Vt*h*2)+.0019*Math.sin(i*4.4),v=t.sinceCall,g=n?0:(1-S(7,21,At(o,t.bird)))*S(.115,.49,v)*(1-S(1.46,2.72,v)),m=S(.067,.166,v)*(1-S(.24,.42,v)),x=Ii(f*(n?.005:.015),p+.013*g,.015*g).multiply($t(.021*f+.084*g,n?0:-.091*f,(n?.038:.072)*f));this.rig.set(0,x);const _=t.young[e.child],b=Math.sin(1.25*i)+.22*Math.sin(6*i),M=n?-.14+.085*b+.51*S(.51,2,_.y-o.y):.17+.065*b+.051*f+.43*g+.67*d,T=n?(1-d)*j(-Qt(Gt(o,_)+r.rotation.y),-.68,.68)+.09*Math.sin(2.18*i):-.31+.115*Math.cos(i*.7)+.052*f-.52*g-.53*d,y=n?F(.014,.455,-.298):F(0,.234,-.249),w=x.clone().multiply(ye(y,$t(M-.22*d,T,-.048*Math.cos(1.8*i))));this.rig.set(1,w),this.rig.set(2,w.clone().multiply(ye(n?F(.009,.563,-.394):F(0,.322,-.295),$t(-.21*d-.24*m+.17*Math.max(0,Math.sin(i*3.78))**14)))),this.rig.set(3,x.clone().multiply(ye(n?F(0,.39,.256):F(0,.176,.164),$t(n?-.12-.44*d:-.13+.064*Math.cos(i*1.6)-.17*g,(n?.21:.068)*Math.sin(2.37*i)+f*(n?.14:.237)))));for(let L=0;L<4;L++){if(this.climb){const{wrist:I,elbow:B}=this.climb.grip(r.position,L);this.rig.set(4+L,I),this.rig.set(8+L,B);continue}const E=h+L%2*.5+(L<2?0:.38),C=E-Math.floor(E),D=S(.51,1,C),U=Math.sin(Math.PI*D)*u,R=(C-D-.254)*l*u;this.rig.set(4+L,Ii(0,U*.079,R))}}}class Io{group=new Ue;wings;constructor(t){const e=t.meshes.crow.clone().translate(0,-.27,-.042),i=e.getAttribute("position"),n=F();for(let r=0;r<i.count;r++){n.fromBufferAttribute(i,r);const o=S(-.117,-.198,n.y)*S(-.107,-.043,n.z),c=S(.049,.113,n.y)*S(-.003,.062,n.z);if(o>0&&(n.z-=o*.106,n.y+=o*.116),c>0){const l=F(0,.092,.084);n.lerp(n.clone().sub(l).applyAxisAngle(F(0,1),1.19).applyAxisAngle(F(1),-.46).add(l),c)}i.setXYZ(r,n.x*.79,n.y,n.z)}e.rotateX(.669).rotateY(Math.PI).scale(.86,.86,.86),e.computeVertexNormals();const a=new Ie(e,Si(t.maps.crow));a.castShadow=a.receiveShadow=!0,this.wings=new Cl(t,void 0,!0),this.wings.group.scale.set(.713,.675,.514),this.group.add(a,this.wings.group)}update(t,e){const i="retreat"in t?t:null,n="time"in t?t:null,a=i?Er(i,e):Ko(n,e),r=i?i.t:n.time,o=i?Er(i,e,r+.026):Ko({...n,time:r+.026,escape:n.escape?n.escape+.026:0},e),c=i?.29*Math.sin((r-e*1.14)*1.62):(.52+.29*Math.sin(r*3.08+e))*(1-S(0,2,n.escape)),l=Math.atan2(o.y-a.y,At(a,o)),h=(r*(4.53+e*.138)+e*.57)%1,d=rt(.86,.04,S(-.4,.05,-l)*(1-S(0,1,n?.escape??0)));this.group.position.copy(me(a)),this.group.position.y+=d*.019*Math.cos(Vt*h),this.group.rotation.set(l,-Gt(a,o),c,"YXZ"),this.wings.update({spread:1,phase:h,beating:d,tuck:0,flare:0,bank:c,alpha:0,dive:0},r)}}class sx{constructor(t,e,i){this.a=e,this.mood=i,t.add(this.group)}a;mood;raccoon;fox;crows=[];rival;bird=new Or;group=new Ue;update(t,e){const i=t.encounters.active,n=t.courtship?.attack;if(this.group.visible=!!(i||n),!(!i&&!n)){for(const a of this.group.children)a.visible=!1;if(n||i?.kind==="crows")this.crows.length||(this.crows=[new Io(this.a),new Io(this.a),new Io(this.a)],this.group.add(...this.crows.map(a=>a.group))),this.crows.forEach((a,r)=>{a.group.visible=!0,a.update(n??i,r)});else if(i)if(i.kind==="rival"){this.rival||(this.rival=new Pl(this.a,this.mood),this.group.add(this.rival.group));const a=this.bird;a.setDown(Ds,Ds),a.heading=Gt(a,Ot);const r=i.escape;a.spread=S(0,.27,r),r&&(Object.assign(a,Is(i)),a.mode="air",a.perch=null,a.heading=.64,a.feet=1-S(.16,.51,r),a.beating=a.spread*(1-S(2,4.2,r)),a.phase=r*3.58%1,a.pitch=.23,a.airTime=r),this.rival.group.visible=!0,this.rival.update(a,t.air,{bearing:a.heading+.18*Math.sin(i.time),pitch:.124,listening:!1,call:t.voices.pulse("rival",t.air.time),display:t.voices.display("rival",t.air.time)},e)}else{const r=i.kind==="fox"?this.fox??=new zh(this.a,!0):this.raccoon??=new zh(this.a,!1);r.rig.mesh.parent||this.group.add(r.rig.mesh),r.rig.mesh.visible=!0,r.update(t,i)}else return}}}const fr=F(-.032,.397,-.05),ar=F(0,.23,0),ax=F(-.035,.381,-.15),ou=$t(0,Math.PI);function rx(){const s=new Ee;for(let e=0;e<=10;e++){const i=e/10,n=.012*(1-.68*i*i);for(let a=0;a<=12;a++){const r=a*Math.PI/6,o=Math.sin(r)*(.0049-.002*i),c=s.add(Math.cos(r)*n,o-.008*i*(.76+.24*i),-.0194*i,0,0);a<6?s.col.push(.082,.021,.016):s.col.push(.024,.019,.015),e&&a&&s.quad(c-14,c-13,c,c-1)}}const t=le(s.finish(),new He({vertexColors:!0,roughness:.59,side:2}));return t.position.set(-.035,.394,-.131),t.visible=!1,t}function ox(s){const{full:t,firstHead:e}=Qo(s.meshes.juvenile.clone().applyMatrix4(ou),fr,0),i=new Gn(1,52,29),n=i.getAttribute("position");for(let D=0;D<n.count;D++){const U=n.getX(D),R=n.getY(D),I=n.getZ(D),B=S(.13,.52,R),z=.004*Math.cos(17*U+6*R)+.0024*Math.sin(31*U-9*R),O=.051+.04*B+.011*S(.33,.77,Math.abs(U))+z*B,G=1+.016*Math.sin(21*U+8*R)*Math.cos(11*I+6*U)+.008*Math.sin(39*U+41*R)*Math.cos(41*I-17*R);n.setXYZ(D,-.034+U*.099*G,.42+R*.111*G,-.047+I*(I<0?O:.094)*G),i.getAttribute("uv").setX(D,-2)}i.computeVertexNormals();const a=Bi([t,i]),r=a.getAttribute("position"),o=a.getAttribute("normal"),c=a.getAttribute("uv"),l=a.getIndex(),h=new Ee,d=be(32654),u=new Float32Array(l.count/3),f=F(),p=F(),v=F(),g=F(),m=F(),x=F(),_=F(),b=F(),M=F();let T=0;for(let D=0;D<l.count;D+=3)_.fromBufferAttribute(r,l.getX(D)),b.fromBufferAttribute(r,l.getX(D+1)).sub(_),M.fromBufferAttribute(r,l.getX(D+2)).sub(_),u[D/3]=T+=b.cross(M).length();const y=[],w=[];for(let D=0;D<17600;D++){const U=T*d();let R=0,I=u.length-1;for(;R<I;){const Rt=R+I>>1;u[Rt]<U?R=Rt+1:I=Rt}const B=l.getX(R*3),z=l.getX(R*3+1),O=l.getX(R*3+2),G=Math.sqrt(d()),k=G*d(),q=1-G,tt=(Rt,Dt)=>Rt.fromBufferAttribute(Dt,B).multiplyScalar(q).addScaledVector(b.fromBufferAttribute(Dt,z),G-k).addScaledVector(M.fromBufferAttribute(Dt,O),k);tt(f,r),tt(p,o).normalize();const at=f.x+.035,X=f.y,nt=f.z;if(X<.07||X>.544||p.y<-.81)continue;const ut=nt<-.106&&Math.abs(at)<.062&&X>.453&&X<.492;if(!ut&&nt<-.09&&Math.abs(at)<.061&&X>.373&&X<.472)continue;const lt=X>.463,ct=p.z+.2*p.y,dt=(.006+d()**1.45*.019)*(X<.17?.48:1),wt=c.getX(B)*q+c.getX(z)*(G-k)+c.getX(O)*k,ht=c.getY(B)*q+c.getY(z)*(G-k)+c.getY(O)*k;g.copy(f).addScaledVector(p,-.0022);for(let Rt=0;Rt<(ut?6:2);Rt++){const Dt=33e-5+d()*94e-5,Pt=Rt*1.35+d()*.57;v.set(ct,.12*d(),-p.x).normalize().applyAxisAngle(p,Pt).multiplyScalar(Dt);const zt=dt*(.48+d()*.58);m.copy(f).addScaledVector(p,zt*.51),m.y+=zt*(lt?.22:-.82),m.z+=zt*(.51+d()*.35),m.x+=zt*(.77*d()-.385+.25*Math.sin(44*nt+18*X)),ut&&(m.z=f.z-zt*.52,m.x=f.x+zt*(-at*3+(d()-.5)*.7),m.y=f.y-zt*(.36+.37*d())*S(.453,.47,X)),x.lerpVectors(g,m,.52).addScaledVector(p,zt*.25),x.x+=zt*.096*Math.sin(130*X+52*at);const qt=h.add(g.x-v.x,g.y-v.y,g.z-v.z,wt-46e-5,ht);h.add(g.x+v.x,g.y+v.y,g.z+v.z,wt+46e-5,ht),v.multiplyScalar(.54),h.add(x.x-v.x,x.y-v.y,x.z-v.z,wt-25e-5,ht+54e-5),h.add(x.x+v.x,x.y+v.y,x.z+v.z,wt+25e-5,ht+54e-5),h.add(m.x,m.y,m.z,wt,ht+.0011),h.faces.push(qt,qt+2,qt+1,qt+1,qt+2,qt+3,qt+2,qt+4,qt+3);for(let Zt=0;Zt<5;Zt++)y.push(+(B>=e)),h.normals.push(p.x,p.y,p.z),Zt===4?w.push(m.x-g.x,m.y-g.y,m.z-g.z):Zt>1?w.push(x.x-g.x,x.y-g.y,x.z-g.z):w.push(0,0,0)}}const L=r.count,E=Bi([a,h.finish()]),C=new Float32Array(E.getAttribute("position").count*3);return C.set(w,L*3),E.setAttribute("strand",new Xe(C,3)),{shape:E,head:D=>D<L?D>=e:!!y[D-L]}}const Bh=new WeakMap;function lx(s,t,e,i,n){const a=Si(s.maps.mantle,s.maps["mantle-n"],.48);return a.onBeforeCompile=r=>{Object.assign(r.uniforms,{ageDays:e,downMap:{value:s.maps.down},rainOnDown:i,warmth:{value:n?0:1},edgeLight:t.keyLight,solarDir:t.sunDir});const o=`varying vec3 raw,coatNormal; varying float hood; uniform float ageDays,rainOnDown;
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
    `)},a}class Ir{constructor(t,e,i){this.i=i;let n=Bh.get(t);n||(n=ox(t),Bh.set(t,n));const a=n.shape.getAttribute("uv");this.rig=new ss(n.shape,lx(t,e,this.age,this.wet,i),11,(r,o,c,l)=>{if(a.getX(l)<-1)return[0,0,0,0,0,0,1];if(n.head(l)){const g=S(.468,.516,o);return[0,1-g,g]}const h=Math.abs(.887*r-.462*c),d=.462*r+.887*c,u=Math.max(S(.056,.118,h),S(.014,.126,d));if(o>.271){const[g,m,x,_]=Qd(o);return[g*(1-u),0,0,0,0,0,0,m,x,_,g*u]}const f=S(.198,.09,o)*S(.023,.096,c),p=S(.146,.071,o)*(1-f),v=1-p-f;return[v*(1-u),0,0,r<0?p:0,r<0?0:p,f,0,0,0,0,v*u]}),this.eyes=new Zd(e,ou),this.rig.joints[1].add(this.eyes.group,this.lower),this.wings=new Cl(t,this.wet),this.wings.group.visible=!1,this.mesh.add(this.wings.group)}i;eyes;lower=rx();rig;age={value:0};wet={value:0};wings;displayAge=0;azimuth=new _a;elevation=new _a;extension=0;gathering=0;gaze=0;roll=0;tilt=0;last=-1;stance=new jd;neck=new tu;previous=null;beak=F();inside=F();get mesh(){return this.rig.mesh}pose(t){const e=this.i,i=t.young[e],n=t.brood.young[e];if(this.mesh.visible=i.visible&&(i.leaving!==null||si(i,t.bird)<97),!this.mesh.visible)return;const a=t.air.time,r=j(a-this.last,0,.12),o=this.previous!==i||a-this.last>.3;this.previous=i,this.last=a,this.wet.value=t.air.wet;const c=si(i,t.bird),l=j(Qt(Gt(i,t.bird)-i.heading),-1.58,1.58),h=(1-S(4,12,c))*(1-i.jump),d=(a+e*5.7)%(e?13.8:16.1),u=d<2.1?-.38:d<4.76?.44:d<6.1?.08:d<9.3?-.67:d<11.8?.46:.03,f=t.voices.pulse(e?"begHigh":"beg",a),p=h*(i.alert||t.carry||i.reaching||i.calling?1:d<4.76?.12:.79),v=i.hunting?0:(rt(u*(1-i.jump),l,p)+.025*Math.cos(a*1.6+e))*(1-i.cling)*(1-i.scamper)*(1-i.peck),g=(d<2.1?.135:d<4.76?-.074:.008)*(1-i.jump)-.06*f,m=i.hunting,x=m?.stage==="watch"?Math.atan2(m.target.y-i.y-.23,si(m.target,i)):m?.stage==="down"?-.31:(d<2.1?-.22:.027)+.36*f+.32*i.reaching-.62*i.peck-.27*Number(i.alert);o&&(this.azimuth.reset(),this.elevation.reset(),this.extension=i.spread,this.gathering=0),this.gaze=o?v:this.azimuth.update(this.gaze,v,24,7.26,r),this.roll=o?g:oe(this.roll,g,7,r);const _=rt(x,.42+.086*i.step,i.cling);this.tilt=o?_:this.elevation.update(this.tilt,_,21,5.97,r);const b=1-S(.008,.092,Math.abs((a+e*2.1)%(e?5.61:7.68)-3.82));this.eyes.update(1-t.air.sunlight+.21*t.air.dusk+.89*(1-S(21,47,n.age)),Math.max(b,.82*i.peck));const M=this.stance;o||i.jump>.08||i.enRoute||i.cling||i.scamper?M.reset(i.heading,0):M.update(i.heading+this.gaze,i.heading,r),this.displayAge=o?n.age:oe(this.displayAge,n.age,3.78,r),o&&this.neck.reset(),this.draw({...n,age:this.displayAge},i,a,f,r)}portrait(t){const e=new ts(this.i);e.heading=Math.PI+(this.i?.3:-.24),e.x=this.i?.165:-.165,e.crouch=.12*(1-S(24,39,t.age)),this.stance.reset(e.heading,0),this.roll=this.i?-.081:.04,this.tilt=-.03,this.gaze=Math.PI-e.heading,this.eyes.update(.26+.84*(1-S(21,47,t.age)),0),this.mesh.visible=!0,this.neck.reset(),this.extension=this.gathering=0,this.draw(t,e,0,0,0)}draw(t,e,i,n,a){const r=this.i,o=this.age.value=t.age,c=S(21,63,o),l=S(25,37,o),h=.03+.4*S(22,25,o)+.19*S(34,49,o)+.38*S(55,95,o),d=this.stance,u=e.jump,f=u*e.spread,p=.0052*Math.sin(i*(r?3.54:3.13)+r*2.47)*(1-u),v=.058*e.crouch+d.dip+.058*(1-l)*(1-u),g=-(1.06+.113*c)*f*(1-.41*e.flare)-.23*e.peck-.096*e.reaching-.112*e.crouch+.14*e.cling-.17*e.scamper,m=Ii(d.shift,p-v+.012*n,0).multiply(ye(ar,$t(g,-.48,-d.shift))).multiply(oi(1.18-.21*c-.14*f,.71+.29*c+.07*f,1.165-.18*c-.22*f+p));this.rig.set(0,m);const x=S(.1,.68,e.spread)*(.57+.43*c);if(x){const C=$t(0,.48).multiply(oi(1-.215*x,1-.19*x,1-.58*x)).multiply($t(0,-.48)),D=ar.clone().add(F(.026*x,0,.051*x));this.rig.set(10,m.clone().multiply(ye(ar,C,D)))}else this.rig.set(10,m);const _=this.neck.follow(this.gaze,this.tilt,a),b=fr.clone().applyMatrix4(m);b.x+=(.008*Math.sin(this.gaze)+.022*_.turn+.003*Math.sin(i*1.43+r))*(1-u);const M=e.enRoute?(.006+.005*c)*e.beat*f*Math.cos(Vt*e.phase):0;b.y+=.011+.018*n+.019*e.reaching-.022*e.peck-.021*f-M,b.z-=.047*e.reaching+.011*f+.034*e.peck;const T=ye(fr,$t(this.tilt-e.pitch*.69,-this.gaze+Qt(d.bearing-e.heading),this.roll+e.bank*.68).multiply(oi(1.21-.19*c,1.065-.06*c,1.14-.12*c)),b);this.rig.set(1,T),this.neck.pose(this.rig,7,fr,m,b,f,n,e.beat*f,e.peck,0);const y=Math.max(n,e.reaching*.75*(1-e.peck));this.lower.visible=y>.03,this.lower.rotation.x=-y*.62,this.lower.scale.y=.72+.28*y,this.rig.set(2,T.clone().multiply(ye(F(-.034,.48,-.058),$t(1.09*f+.41*Number(e.alert)+.086*_.motion,.34*_.turn).multiply(oi(.66+.34*h,h*(1-.44*f),.71+.29*h)))));const w=1-.21*S(23,29,o)-.79*S(34,64,o);this.rig.set(6,T.clone().multiply(ye(F(-.034,.421,-.047),oi(.64+.36*w,.53+.47*w,.62+.38*w))));const L=Hd(t,r);for(let C=0;C<2;C++){const D=C?1:-1,U=C?d.right:d.left,R=(e.stride+.5*C)%1,I=S(.5,1,R),B=Math.sin(I*Math.PI),z=(R-I-.25)/L,O=1-e.scamper-e.cling,G=Math.max(0,D*e.step)*.019*O+U.lift+.036*B*e.scamper+e.cling*(.038-.237*z),k=e.step*.022*D*O+.223*e.scamper*z-e.cling*(.078-.062*B),q=Ii(0,G+.111*f*(1-e.flare)+.008*(1-l),k+.09*f-.192*e.flare*f).multiply($t(-.54*f+.87*e.flare+e.cling*(.78-.49*B),Qt(d.bearing-U.bearing)-.48)).multiply(oi(1,.46+.54*l,1));this.rig.set(3+C,q)}this.rig.set(5,ye(ar,$t(-1.18*f-.28*e.crouch,-.48)).multiply(oi(.89,.82+.18*c,.75+.25*c))),this.mesh.scale.setScalar(L),this.mesh.position.set(e.x,e.y,e.z),this.mesh.rotation.set(e.pitch,-d.bearing,-e.bank,"YXZ"),this.mesh.updateMatrix(),this.beak.copy(ax).applyMatrix4(T).applyMatrix4(this.mesh.matrix),this.inside.set(-.035,.401,-.122).applyMatrix4(T).applyMatrix4(this.mesh.matrix);const E=.51+.49*S(35,64,o);this.wings.group.position.set(d.shift,.184+.049*c-v+p,0),this.wings.group.scale.set(E,E,.83+.17*E),e.spread<this.extension-1e-4?(this.extension=oe(this.extension,e.spread,15,a),this.gathering+=a):(this.extension=e.spread,this.gathering=0),this.wings.update({spread:this.extension,phase:e.phase,beating:e.beat,tuck:0,flare:e.flare,bank:e.bank,alpha:.09,dive:0},i,0,void 0,this.gathering||void 0)}}class cx{constructor(t,e){this.species=t;const i=t==="rabbit",n=t==="vole",a=i?e.meshes.rabbit.clone():e.meshes.rat.clone().translate(-.019,0,-.022);if(a.rotateY(Math.PI),n){const c=a.getAttribute("position");for(let l=0;l<c.count;l++){const h=c.getY(l),d=c.getZ(l),u=S(.032,.083,d)*S(.064,.023,h);c.setX(l,c.getX(l)*(1-.67*u-.13*S(.173,.215,h))),c.setY(l,h-.017*S(.174,.219,h)),c.setZ(l,d*(1-.52*u))}a.computeVertexNormals()}const r=i?11708053:n?9010548:11840160,o=Si(i?e.maps.rabbit:e.maps.rat,void 0,0,r);this.rig=new ss(a,o,4,(c,l)=>{const h=S(i?.206:.133,i?.277:.178,l),d=h*S(i?.318:.189,i?.379:.22,l),u=S(i?.116:.047,i?.033:.016,l);return[1-u-h,u,h-d,d]}),this.group.add(this.rig.mesh)}species;rig;group=new Ue;active=-1;pose(t,e){const i=this.species==="rabbit",n=t?.mode==="startle"||t?.mode==="still",a=j((t?.speed??0)*3),r=(t?.stride??.78)*Vt,o=Math.max(0,Math.sin(r))*(i?.052:.014)*a,c=t?(i?-.264:-1.06)+(n?.17:0)+Math.cos(r)*a*.067:i?-.59:-1.12,l=i?F(0,.082,.031):F(0,.044,.031),h=i?F(0,.261,-.068):F(0,.168,-.022),d=ye(l,$t(c).multiply(oi(1,1+.061*a*Math.cos(r),1))),u=d.clone().multiply(ye(h,$t(t?-c*.86+(n?.09:-.28)+Math.sin(e*3.4)*.034:-.39,Math.sin(e*2)*.125))),f=u.clone().multiply(ye(F(0,i?.306:.184,i?-.092:-.022),$t(t?-.63*a+.06*Math.sin(e*17):1.35)));this.rig.set(0,d),this.rig.set(1,Ii(0,0,Math.sin(r)*a*(i?.042:.012))),this.rig.set(2,u),this.rig.set(3,f);const p=i?.66:this.species==="vole"?.674:.557;this.group.scale.set(p*(i?1:1.13),p*(i?.89:1),p),t&&(this.group.position.set(t.x,t.y+o,t.z),this.group.rotation.set(0,-t.heading,0))}}class hx{constructor(t,e,i){this.scene=t,this.a=e,this.mood=i,this.visitors=new sx(t,e,i),this.stores=new yv(t,e),this.young=[new Ir(e,i,0),new Ir(e,i,1)],this.food=new Gv(t,e),t.add(...this.young.map(n=>n.mesh));for(const n of["vole","mouse","rabbit"])for(let a=0;a<7;a++){const r=new cx(n,e);this.pool.push(r),t.add(r.group)}}scene;a;mood;nursery;get mother(){return this.nursery?.mate}young;visitors;pool=[];food;stores;prepare(t,e){if(this.young.forEach(i=>i.pose(t)),t.feeding&&t.brood.recipient>=0){const i=this.young[t.brood.recipient],n=t.offering,a=S(.37,.506,n)*S(.715,.583,n);i.mesh.visible&&a>0&&(e.touch={point:i.beak,weight:a})}}update(t,e,i,n){(t.brood.attended||t.courtship?.found)&&!this.nursery&&(this.nursery=new Qv(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery?.update(t,e,i,n),this.visitors.update(t,i);const a=t.air.time,r=t.bird;this.stores.update(t.brood,this.young[t.brood.recipient]?.beak,At(r,Ps)<22);const o=this.mood.disturbance.value;for(const f of o)f.set(0,-50,0,0);o[0].set(r.x,r.y-.15,r.z,.43+.35*r.beating);const c=t.life.animals.filter(f=>f.mode!=="hidden"&&At(f,r)<40).sort((f,p)=>At(f,r)-At(p,r));for(const f of this.pool)f.group.visible=!1,f.active=-1;let l=1;const h=t.hunter;h&&o[0].set(h.x,h.y,h.z,.85);const d=t.encounters.active;if(d?.kind==="fox"){const f=Cr(d),p=t.young[d.child];o[l++].set(f.x,f.y,f.z,.74),o[t.home?0:l++].set(p.x,p.y,p.z,.53)}if(t.practice){const f=vn(t.practice),p=t.young[t.practice.child];o[l++].set(f.x,f.y,f.z,1.25),o[t.site===t.practice.site?0:l++].set(p.x,p.y,p.z,.84)}for(const f of c){const p=this.pool.find(v=>v.species===f.species&&v.active===-1);p&&(p.group.visible=!0,p.active=f.id,p.pose(f,a+f.id),l<o.length&&o[l++].set(f.x,f.y,f.z,Ge[f.species].length*1.38+.062))}const u=t.practice;if(u&&u.time<gn){const f=this.pool.find(p=>p.species===u.kind&&p.active===-1);if(f){const p=vn(u);f.group.visible=!0,f.pose({...p,mode:"running",speed:u.time>.7?Ge[u.kind].run:0,stride:a*6.3,heading:Gt(p,vn(u,u.time+.02))},a)}}this.food.update(t,e,this.young,this.nursery)}}function dx(s){const t=be(2881),e=[],i=[];for(let c=0;c<7900;c++){const l=t()*28,h=t()*22,d=t()*28;e.push(l,h,d,l,h,d),i.push(0,.086+t()*.255)}const n=new ai;n.setAttribute("position",new ke(e,3)),n.setAttribute("end",new ke(i,1));const a={value:0},r=new ci({transparent:!0,depthWrite:!1,uniforms:{...s,amount:a},vertexShader:`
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
  `}),o=new of(n,r);return o.frustumCulled=!1,{object:o,amount:a}}function ux(s){const t=be(889),e=[];for(let r=0;r<940;r++)e.push(t()*22,t()*16,t()*22);const i=new ai;i.setAttribute("position",new ke(e,3));const n=new ci({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   `}),a=new cf(i,n);return a.frustumCulled=!1,a}class fx{rain;dust;constructor(t,e){this.rain=dx(e),this.dust=ux(e),t.add(this.rain.object,this.dust)}update(t,e,i){this.rain.amount.value=t,this.rain.object.visible=t>.012,this.dust.visible=e<13&&t<.1&&i<.12}}const Ss=520,Zn=400;class px{constructor(t,e,i){this.renderer=t,this.a=e;const n=F(-.55,.57,.6).normalize(),a={...i,night:{value:0},sun:{value:1},sunDir:{value:n},ambientLight:{value:new Kt(.24,.255,.29)},keyLight:{value:new Kt(.93,.79,.58)}};this.mood=a,this.birds=[new Ir(e,a,0),new Ir(e,a,1)];const r=new ks(16771265,2.16);r.position.copy(n);const o=new ks(16768689,3.24);o.position.set(.88,.62,-.73);const c=le(Re([F(-.55,-.057,-.036),F(-.161,-.05,0),F(.16,-.045,0),F(.46,-.029,-.03)],.061,.039,19),Si(e.maps.bark,e.maps["bark-n"]));this.perch=c,this.scene.add(...this.birds.map(l=>l.mesh),c,r,o,new Nr(14806271,13350289,1.66)),this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0)}renderer;a;scene=new Ma;camera=new Hs(-.416,.416,.32,-.32,.1,4);birds;perch;nursery;mood;target=new wi(Ss,Zn,{samples:4,colorSpace:Mi});cache=new Map;draw(t){const e=t.hatched!==void 0;if(this.perch.visible=!e,e&&!this.nursery&&(this.nursery=new au(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery&&(this.nursery.group.visible=e),e){const h=this.nursery;h.group.scale.setScalar(4.19/(1+t.ages[0]*.057)),h.pose(t.ages,t.hatched,3.51,0,-1,0),this.camera.position.set(.37,1.9,2.13),this.camera.lookAt(0,.092,.085)}else this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0);this.birds.forEach(h=>h.mesh.visible=!e),e||this.birds.forEach((h,d)=>h.portrait({age:t.ages[d],strength:t.strength[d],full:1,feeds:0,behind:0}));const i=this.renderer,n=i.getRenderTarget(),a=i.getClearColor(new Kt),r=i.getClearAlpha(),o=new Uint8Array(Ss*Zn*4);try{i.setRenderTarget(this.target),i.setClearColor(0,0),i.clear(),i.render(this.scene,this.camera),i.readRenderTargetPixels(this.target,0,0,Ss,Zn,o)}finally{i.setRenderTarget(n),i.setClearColor(a,r)}const c=new ImageData(Ss,Zn),l=Ss*4;for(let h=0;h<Zn;h++)c.data.set(o.subarray(h*l,(h+1)*l),(Zn-1-h)*l);return c}show(t,e){const i=[e.hatched??-1,...e.ages,...e.strength].map(a=>a.toFixed(3)).join("/");let n=this.cache.get(i);n||(n=this.draw(e),this.cache.size>=6&&this.cache.delete(this.cache.keys().next().value),this.cache.set(i,n)),t.width=Ss,t.height=Zn,t.getContext("2d")?.putImageData(n,0,0)}}class mx{constructor(t,e){this.renderer=t,this.a=e;const i=this.renderer,n=this.scene;i.shadowMap.enabled=!0,i.shadowMap.type=1,this.light=new iv(n,e);const a=this.light.mood;this.terrain=new gv(n,e,a,i),this.forest=new wv(n,i,e,a),this.owl=new Pl(e,a),this.owl.group.traverse(r=>r.layers.enable(1)),n.add(this.owl.group),this.fauna=new hx(n,e,a),this.weather=new fx(n,a),this.lens=new sv(i)}renderer;a;scene=new Ma;camera=new J1;owl;light;lens;terrain;forest;fauna;weather;quality="auto";scale=1;frame=0;mean=0;samples=0;adaptive=1;width=0;height=0;adapt=0;gallery;clearing;portrait(t,e){this.gallery??=new px(this.renderer,this.a,this.light.mood),this.gallery.show(t,e)}resize(t,e,i=this.quality){this.width=Math.max(1,t),this.height=Math.max(1,e),this.quality!==i&&(this.adaptive=1),this.quality=i;const a=Math.min(devicePixelRatio,Math.sqrt((i==="high"?475e4:i==="low"?75e4:i==="balanced"?149e4:245e4)/(this.width*this.height)));this.scale=a*(i==="auto"?this.adaptive:1),this.camera.resize(this.width,this.height),this.lens.resize(Math.max(1,Math.round(this.width*this.scale)),Math.max(1,Math.round(this.height*this.scale)))}timing(t){if(this.quality!=="auto"||t<=0||t>.18||this.frame<40||(this.mean+=t,this.samples++,this.samples<90))return;const e=this.mean*1e3/this.samples;this.mean=this.samples=0;const i=this.adaptive;e>32&&(this.adaptive=j(this.adaptive-.16,.52,1)),e<18.8&&(this.adaptive=j(this.adaptive+.08,.52,1)),Math.abs(i-this.adaptive)>.001&&this.resize(this.width,this.height)}update(t,e,i){const n=t.bird,a=t.air,r=this.camera,o=i?.attention()??r.attention(t,e);this.fauna.prepare(t,o),this.owl.update(n,a,o,e),i||r.update(t,this.owl,e),this.adapt=oe(this.adapt,t.vision?1:0,t.vision?1.16:3.9,e);const c=t.ripple;this.light.mood.ripple.value.set(c.x,c.z,c.at),this.fauna.update(t,this.owl,e,i),i?.name==="loss"?(this.clearing||(this.clearing=new D1(this.a),this.scene.add(this.clearing.group)),this.clearing.group.visible=!0,this.clearing.update(i.time)):this.clearing&&(this.clearing.group.visible=!1),i&&i.frame(r,this.owl,this.fauna.mother),this.weather.update(a.rain,n.agl,a.night);const l=i?.name==="loss"&&i.time>5&&i.time<12.66?this.fauna.mother.group.position:this.owl.group.position;this.light.update(a,l,!n.flying&&!t.listening)}draw(t){const e=this.renderer,i=t.bird,n=this.camera,a=this.quality==="low"||this.adaptive<.76;this.owl.detail(n.lens,a),this.fauna.mother?.detail(n.lens,a),this.forest.update(i),this.terrain.update(i.x,i.z),(!a||this.frame%2===0)&&this.terrain.river.draw(e,this.scene,n.lens),e.shadowMap.autoUpdate=!a||this.frame%2===0,this.lens.draw(this.scene,n.lens,t.air,n.focus,n.aperture*(a?.63:1),this.adapt),this.frame++}}const pr=["fair","breeze","showers","mist"],Dl={fair:"Clear",breeze:"Rising wind",showers:"Rain",mist:"Ground mist"};class gx{hour=19.36;day=1;time=0;weather="fair";wind={x:0,z:0};drift={x:0,z:0};windSpeed=0;windFrom=0;rain=0;fog=0;wet=0;groundWet=0;solar=0;sunBearing=.27;sunlight=0;dusk=0;night=0;rate=1;advancing=0;get skipping(){return this.advancing>0}get phase(){return this.hour<5.2||this.hour>=21.1?"Night":this.hour<6.7?"First light":this.hour<18.45?"Daylight":this.hour<19.83?"Golden hour":"Twilight"}constructor(){this.update(0,{x:0,z:0})}advance(t=!1,e=!1){if(e){this.advancing=(this.hour<5.2?5.52:29.52)-this.hour;return}if(t){this.advancing=(this.hour>=19.24?43.32:19.32)-this.hour;return}const i=[5.52,9.2,19.32,20.24,22,29.52].find(n=>n>this.hour+.08);this.advancing=i-this.hour}stop(){this.advancing=0}change(){this.weather=pr[(pr.indexOf(this.weather)+1)%pr.length]}update(t,e){this.time+=t;const i=this.time;if(this.advancing>0){const l=Math.min(this.advancing,Math.max(.22,this.advancing*1.55)*t);this.advancing-=l,this.hour+=l}else this.hour+=t*this.rate/270;this.hour>=24&&(this.hour-=24,this.day++);const n=(this.hour-5.56)*Math.PI/14.35;this.solar=Math.sin(n)*.82,this.sunBearing=.275+(n-Math.PI)*.84,this.sunlight=S(-.04,.095,this.solar),this.dusk=1-S(.03,.36,Math.abs(this.solar)),this.night=S(-.015,-.235,this.solar);const a=this.weather==="showers";this.rain=oe(this.rain,a?.82:0,1.1,t),this.fog=oe(this.fog,this.weather==="mist"?1:a?.38:0,.72,t),this.wet=j(this.wet+(this.rain>.08?t*this.rain*.024:-t*.009)),this.groundWet=oe(this.groundWet,this.rain,this.rain>.08?.097:.004+this.sunlight*.014,t);const r=.34*Math.sin(i*.57+e.z*.012)+.24*Math.sin(i*.186-e.x*.042)+.12*Math.cos(i*1.63),o=a?3.35:this.weather==="breeze"?4.35:this.weather==="mist"?.48:1.24;this.windSpeed=t===0?o:oe(this.windSpeed,o*j(1+r*.56,.5,1.55),2.5,t),this.windFrom=(293+18*Math.sin(i*.043)+5*Math.sin(.45*i+e.x*.05))*M1;const c=$e(this.windFrom+Math.PI);this.wind.x=c.x*this.windSpeed,this.wind.z=c.z*this.windSpeed,this.drift.x+=t*this.wind.x,this.drift.z+=t*this.wind.z}vertical(t){return this.windSpeed*(Math.sin(t.x*.18+this.time*.25)*.047+Math.cos(t.z*.21-this.time*.63)*.027)}get moonlight(){return rt(.5,1,.5+.5*Math.cos((this.day-1)/29.5*Vt))}}const vx=new Set(["pause","resume","guide","settings","map","notes","fullscreen","look","quiet","sound","instrument","view","night"]),xx=new Set(["home","perch","wait","dusk","weather","watch"]),yx=3,_x=7,Mx=.3,bx=2.6;function Sx(s,t,e){for(let i=2;i<=e+5;i+=1.5)if(Fi(s.x+t.x*i,s.z+t.z*i)<.35)return!1;for(const i of Fd){const n=i.x-s.x,a=i.z-s.z,r=n*t.x+a*t.z;if(!(r<1.4||r>e+6)&&Math.abs(n*t.z-a*t.x)<i.radius+1.7)return!1}return!0}class wx{constructor(t){this.world=t}world;stage=null;held=!1;reason=null;attempts=0;prey=null;distance=0;moved=()=>{};ended=t=>{};perch=null;spot={x:0,z:0};waiting=null;taught=new Set;missAt=0;since=0;loud=0;clock=0;get active(){return this.stage!==null}get calm(){return this.world.air.windSpeed<bx}get card(){return this.stage?this.stage==="retry"?this.reason:this.waiting?this.waiting:this.stage==="glide"||this.stage==="approach"?null:this.stage:null}begin(){const t=this.world,e=t.bird;if(this.stage)return!0;if(!e.perch)return t.say(e.flying?"Settle on a perch to begin the lesson":"Fly up to a perch to begin the lesson"),!1;if(t.carry)return t.say("Deliver or eat your catch before the lesson"),!1;if(!this.calm)return t.say("Too windy for the lesson · It works best in calm air"),!1;const i=this.choose(e.perch);if(!i)return t.say("This perch is too low for the lesson · The nest tree works well"),!1;this.perch=e.perch,this.spot=i;let n=1/0;for(const a of t.life.animals){if(a.species==="rabbit")continue;const r=At(a,this.spot)+(a.mode==="hidden"?30:0);r<n&&(n=r,this.prey=a)}return this.attempts=0,this.taught.clear(),this.missAt=t.missAt,t.air.stop(),t.abort(),t.listen(!1),this.settle(),this.stage="listen",!0}choose(t){const e=Gt(t,yl(t)),i=this.world.air.wind;let n=null,a=1/0;for(let r=0;r<24;r++){const o=(r%2?1:-1)*Math.ceil(r/2)*.2618,c=t.angle+o;if(Math.abs(Qt(c-e))<.9)continue;const l=$e(c),h=t.y+ns-De(t.x+l.x*10,t.z+l.z*10);if(h<yx)continue;const d=i.x*l.x+i.z*l.z,u=j(1+d/_x,.5,1.3);for(const f of[0,1.5,-1.5]){const p=j(Math.max(8+.5*h,2*h),9,22),v=j(p*u,7,Math.max(p,2.8*h))+f,g=Math.abs(o)+Math.abs(f)*.1+Math.max(0,-d)*Mx;g>=a||!Sx(t,l,v)||(a=g,n={x:t.x+l.x*v,z:t.z+l.z*v})}}return n}suits(t){return!!t&&!!this.choose(t)}settle(){const t=this.prey,e=this.spot,i=this.world.air.time;t.x=e.x,t.z=e.z,t.y=De(e.x,e.z),t.den={x:e.x,z:e.z},t.mode="still",t.until=i+.9,t.speed=t.alarm=t.steps=0,t.nextNoise=i+.25,t.heardAt=i,t.sound={x:e.x,z:e.z},t.volume=.9}tend(){const t=this.prey,e=this.world.air.time,i=At(t,this.spot);t.mode!=="forage"&&t.mode!=="still"?this.settle():i>4?this.settle():i>1.4&&(t.heading=Gt(t,this.spot)),t.alarm=t.steps=0,e-t.heardAt>2.4&&(t.nextNoise=Math.min(t.nextNoise,e))}fail(t){const e=t==="high"||t==="wide"||t==="adrift";this.reason=e&&this.loud>.5?"flapped":t,this.waiting=null,this.held=this.world.bird.flying,this.stage="retry"}hold(t){this.waiting=t,this.held=!0}release(){this.taught.add(this.waiting),this.waiting==="glide"&&(this.stage="approach"),this.waiting=null,this.held=!1,this.since=this.world.bird.airTime}launch(){const t=this.world,e=this.prey;e.heardAt=Math.max(e.heardAt,t.air.time-1),e.mode==="hidden"&&this.settle(),t.pursue(e),this.missAt=t.missAt,this.loud=this.clock=0,this.stage="glide"}again(){const t=this.world;this.attempts++,t.perchAt(this.perch),this.settle(),this.missAt=t.missAt,this.held=!1,this.reason=null,t.listen(!0),t.attend(this.prey),this.stage="find",this.moved()}stop(t=!1){this.stage&&(this.stage=this.waiting=this.prey=this.reason=null,this.held=!1,this.ended(t))}update(){const t=this.world,e=t.bird,i=this.prey;if(!(!this.stage||!i))switch(e.flying||(this.distance=At(e,i)),this.stage){case"listen":this.tend(),e.flying?this.fail("adrift"):t.listening&&(t.attend(i),this.stage="find");break;case"find":this.tend(),e.flying?this.fail("adrift"):t.listening?t.selected!==i&&t.attend(i):this.stage="listen";break;case"glide":case"approach":{if(i.steps=0,t.input.beat&&(this.loud+=e.airTime-this.clock),this.clock=e.airTime,t.carry){this.stage="caught",this.since=t.air.time;break}const n=t.missAt>this.missAt;if(!e.flying)this.fail(n?t.miss:"landed");else if(n)this.fail(t.miss);else if(t.guide||e.airTime>16||At(e,i)>60)this.fail("adrift");else if(this.waiting){const a=t.input;(this.waiting==="glide"?a.pitch<-.3||Math.abs(a.bank)>.3:a.feet)&&this.release()}else if(this.stage==="glide"){if(e.airTime<.38)break;this.taught.has("glide")?this.stage="approach":this.hold("glide")}else!this.taught.has("talons")&&At(e,i)<j(8.5+(e.agl-3)*1.1,8.5,13.5)&&e.airTime>this.since+.15&&this.hold("talons");break}case"caught":(!t.carry||e.flying||t.air.time-this.since>24)&&this.stop(!0);break}}act(t){if(!this.stage)return!1;const e=this.world;return t==="skip"?(this.stop(),!0):t==="confirm"?(this.stage==="retry"?this.again():this.waiting?(this.waiting==="talons"&&(e.strikeTime=5),this.release()):this.stage==="caught"?this.stop(!0):this.stage==="listen"?e.listen(!0):this.stage==="find"&&this.launch(),!0):vx.has(t)?!1:this.held?!0:this.stage==="caught"?!1:t==="hunt"?(this.stage==="listen"?e.listen(!0):this.stage==="find"?this.launch():e.pursue(this.prey),!0):xx.has(t)}}const Tx={start:14.36,seconds:2.2,gain:1.1,notes:[[14,30,.45],[34,58,.68],[96,141,1],[151,179,.83]]},Ex={start:21.64,seconds:2.17,gain:-1,notes:[[20,32,.48],[34,85,.83],[109,149,1],[158,197,.75]]},Ax={start:44.8,seconds:2.24,gain:-1.7,notes:[[15,27,.44],[27,67,.88],[94,138,1],[154,189,.89]]},Rx={start:65.33,seconds:1.85,gain:.7,notes:[[12,23,.38],[34,88,1],[107,149,.82]]},Cx={start:80.26,seconds:2.28,gain:1.2,notes:[[15,33,.66],[37,79,.95],[106,154,1],[156,202,.81]]},Px={start:102.32,seconds:2.35,gain:-3.1,notes:[[16,34,.48],[38,81,.83],[111,156,1],[167,203,.9]]},Lx={start:123.16,seconds:2.38,gain:-2.5,notes:[[15,33,.61],[37,81,.94],[106,139,1],[163,198,.84]]},Dx={start:154.77,seconds:2.52,gain:-1.9,notes:[[9,25,.52],[31,80,.86],[113,155,1],[174,207,.78]]},Ix={start:174.1,seconds:2.54,gain:-3.5,notes:[[14,29,.37],[38,90,.86],[123,166,1],[184,222,.88]]},Fx={start:204.12,seconds:2.77,gain:-.9,notes:[[9,26,.49],[33,49,.66],[49,77,.76],[112,156,1],[176,211,.88],[232,253,.4]]},Nx={start:227.06,seconds:2.71,gain:-2.2,notes:[[18,31,.46],[44,60,.6],[61,100,.78],[137,181,1],[201,235,.85]]},Ux={start:297.29,seconds:2.05,gain:-.1,notes:[[15,62,1],[82,120,.81],[137,160,.39]]},kx={start:18.06,seconds:.74,gain:-1,notes:[[12,53,.79]]},zx={start:54.32,seconds:1.04,gain:-6.2,notes:[[17,76,1]]},Bx={start:118.04,seconds:.8,gain:-2.1,notes:[[10,58,.79]]},Ox={start:180.54,seconds:.8,gain:-3.7,notes:[[19,64,.89]]},Gx={start:193.6,seconds:.82,gain:-3.8,notes:[[15,62,.94]]},Hx={start:279.4,seconds:.86,gain:-7.1,notes:[[17,61,1]]},Vx={cove:Tx,close:Ex,rise:Ax,short:Rx,hollow:Cx,carry:Px,ridge:Lx,drift:Dx,far:Ix,extra:Fx,split:Nx,two:Ux,softCry:kx,highCry:zx,rasp:Bx,sharp:Ox,lowCry:Gx,rough:Hx},lu={call:{clip:"call",offset:0,seconds:2.78,notes:[[10,31,.73],[47,66,.87],[69,85,.89],[84,122,.94],[149,201,1],[215,247,.96]]},reply:{clip:"reply",offset:0,seconds:2.78,notes:[[12,31,.75],[46,65,.91],[66,81,.92],[80,114,1],[144,161,.84],[160,193,.93],[206,240,.88]]}};let Oh=0;for(const[s,t]of Object.entries(Vx))lu[s]={clip:"voices",offset:Oh/100,seconds:t.seconds,notes:t.notes},Oh+=Math.round(100*t.seconds);const Wx={valley:["call","drift","ridge","split","carry","hollow","far"],fork:["hollow","close","call","short","drift"],air:["two","ridge","short","hollow","cove"],nest:["drift","call","cove","short","carry"],guard:["extra","split","carry","call","far"],vigil:["far","short","drift","two","hollow","call"],opening:["cove"],loss:["ridge"]},Xx={valley:["reply","rise","split","close","hollow"],fork:["rise","reply","cove","softCry","close"],air:["softCry","close","sharp","reply","short","rasp"],nest:["cove","reply","short","lowCry","rise"],guard:["highCry","sharp","rough"],vigil:[],opening:["split"],loss:["hollow"]},qx=["carry","extra","ridge","far","drift"],Yx=["rough","highCry","sharp","lowCry","rasp"],$x={chitter:[[[0,10,.51],[14,24,.76],[29,40,.62],[44,53,.34]],[[0,11,.63],[16,26,.89],[32,45,.46]],[[0,9,.43],[12,22,.76],[25,36,.97],[39,51,.68],[53,64,.45]]],pip:[[[0,13,.89],[19,28,.42]],[[0,18,.77]],[[0,10,.61],[27,38,.95],[42,52,.4]],[[0,9,.57],[13,30,.82]]],hatchling:[[[0,22,.93],[54,69,.55]],[[0,26,.82]],[[0,15,.94],[22,41,.64]],[[0,17,.73],[34,48,.95],[61,73,.45]]],beg:[[[0,65,1]],[[0,42,.9],[57,87,.57]],[[0,76,.79]],[[0,28,.6],[33,98,1]]],begHigh:[[[0,41,1],[58,101,.76]],[[0,27,.74],[39,72,.96],[79,99,.54]],[[0,56,.86]],[[0,34,.94],[47,85,.77]]]};function Kx(s,t){if(!s)return 0;const e=(t-s.at)*s.rate;if(e<0||e>s.seconds+.06)return 0;let i=0;for(const[n,a,r]of s.notes){const o=(e*100-n)/(a-n);o>-.09&&o<1.07&&(i=Math.max(i,r*S(-.09,.34,o)*S(1.07,.59,o)))}return j(i)}function Gh(s,t,e){if(s<3||t<s)return t%s;const i=Math.floor(t/s),n=o=>{const c=Array.from({length:s},(h,d)=>d);if(o===0)return c;const l=be(Math.imul(o,2654435761)^e);for(let h=s-1;h>0;h--){const d=Math.floor(l()*(h+1)),u=c[h];c[h]=c[d],c[d]=u}return c},a=n(i);let r=t%s;return r<2&&a[0]===n(i-1)[s-1]&&(r=1-r),a[r]}class Zx{sounding=new Map;repeats=new Map;pulse(t,e){return Kx(this.sounding.get(t),e)}display(t,e){const i=this.sounding.get(t);if(!i||i.seconds<1.1)return 0;const n=(e-i.at)*i.rate,a=i.notes[i.notes.length-1][1]/100;return S(.018,.3,n)*S(a+.37,a-.12,n)}clear(){this.sounding.clear(),this.repeats.clear()}say(t,e,i,n){if(t==="answer"&&e==="vigil")return;const a=this.repeats.get(t)??0;this.repeats.set(t,a+1);const r=n??a,o=t.charCodeAt(0)*3137+e.length*71,c=be(Math.imul(r+1,2654435761)+o),l=this.sounding.get(t);let h;if(t==="call"||t==="answer"||t==="rival"||t==="alarm"){const d=t==="call"?Wx[e]:t==="answer"?Xx[e]:t==="rival"?qx:Yx,u=Gh(d.length,r,o);let f=d[u];f===l?.name&&d.length>1&&(f=d[(u+1)%d.length]);const p=lu[f],g=p.seconds<1.1?.99:t==="rival"?.843:t==="answer"?1.092:f==="call"?.987:.932,m=e==="vigil"?r?.72:.94:e==="fork"?.87:e==="air"?.9:1;h={...p,name:f,at:i,rate:g*(.979+.042*c()),level:m*(.965+.07*c())}}else{const d=$x[t],u=Gh(d.length,r,o),f=d[u];h={notes:f,name:t+u,offset:0,seconds:f[f.length-1][1]*.01,at:i,rate:.948+c()*.106,level:.85+.21*c()}}return this.sounding.set(t,h),h}}const Fo=1/120,jx=3.7,cu=19.3,Il=5.2,as=s=>s>=cu||s<Il,Hh=(s,t,e)=>{const i=(e-s+24)%24;return i>0&&i<=t},il=s=>({side:.7+Ge[s].length*1.1,above:.75+Ge[s].length*.6}),No={ahead:9,side:3.2},Jx=.9,hu=7.8;function du({elapsed:s,last:t}){return t===null?s>=23:s>=15.7&&s-t>=hu}class zn{air=new gx;bird=new Or;brood=new X1;young=[new ts(0),new ts(1)];encounters=new Z1;practice=null;hints=!0;dawnTime=-100;firstMeal=-100;aloneAt=-100;vigil=null;voices=new Zx;get pending(){return this.brood.clutch?.pending??null}journey=null;get courtship(){return this.brood.clutch?null:this.journey}static solo(){const t=new zn;t.journey=new Ud,t.brood.empty=!0,t.brood.young.forEach(i=>i.age=0),t.young.forEach(i=>i.update(t,0)),t.lastPerch=To,t.visits.clear(),t.entries=[];const e=t.bird;return e.x=-108,e.y=22.7,e.z=36,t.air.hour=19.32,t.air.update(0,e),t.launch(Gt(e,To)),e.spread=1,e.feet=0,e.speed=10.9,e.gamma=-.138,e.beating=0,e.airTime=1.7,t.go(To),t.note("Alone above the west meadow"),t}nest(){this.air.stop(),this.air.hour=19.36,this.air.day+=32,this.air.update(0,this.bird),this.listen(!1),this.answerAt=1/0,this.brood.incubate(),this.brood.nextBeg=this.air.time+7.8,this.note("We stayed in the fork. Weeks later, two eggs lie in the hollow."),this.young.forEach(t=>t.update(this,0))}static fromEggs(){const t=new zn;return t.brood.incubate(),t.young.forEach(e=>e.update(t,0)),t}finishScene(t=!1){const e=this.brood.clutch;if(!e?.pending)return;const i=e.pending;if(e.pending=null,this.messageTime=0,i==="loss"){(!this.home||this.guide)&&(this.perchAt(Ot),this.bird.heading=Ot.angle,this.bird.spread=this.bird.airTime=0,this.bird.restTime=1,this.visits.add(Ot.name)),this.serveAt=1/0,e.aloneSince=this.nights,this.answerAt=1/0,this.voices.clear(),this.lastCall=-100,this.call=0,this.vigil={attempts:0,elapsed:0,last:null,sawCaption:t},this.aloneAt=-100,this.young=[new ts(0),new ts(1)];for(const n of this.young)n.update(this,0);this.note("A hunter shot my mate on her evening flight. Both owlets now depend on me.")}else i!=="opening"&&(i==="siblings"&&this.emit("family"),this.dawnTime=this.air.time,this.brood.nextBeg=this.air.time+2.5)}tendNest(){const t=this.vigil;if(!t)return;t.last!==null&&this.note("I called into the valley. She did not answer."),this.vigil=null;const e=t.last===null?0:Math.max(0,hu-(t.elapsed-t.last));this.aloneAt=this.air.time+e,this.brood.nextBeg=this.aloneAt+12}listenForMate(t){const e=this.vigil;e&&(e.elapsed+=t,du(e)&&this.tendNest())}signalId=null;heardBeg=[-100,-100];lastBeg=1;fedAt=-100;get hunter(){return this.site<=0?null:this.young.find(t=>t.hunting&&this.brood.sites[t.i]===this.site)??null}get departing(){const t=this.site;return t<0?null:this.young.find(e=>e.leaving!==null&&e.leaving<12&&this.brood.sites[e.i]===t)??null}get handover(){return this.carry&&Number.isFinite(this.serveAt)?Math.max(0,this.serveAt-this.air.time):null}resumeHandover(t){this.serveAt=this.air.time+t}get canPractice(){const t=this.brood.waitingAt(this.site);return!!this.carry&&this.carry!=="rabbit"&&!this.practice&&!this.encounters.alert&&this.site>0&&t>=0&&this.brood.young[t].age>=xa&&this.brood.young[t].full<=.91&&!this.young[t].enRoute}get site(){return this.bird.perch?ne.indexOf(this.bird.perch):-1}get signal(){const t=this.signalId;if(t===null)return null;if(t===-2&&this.courtship)return{child:-2,point:this.courtship.wingmate,perch:Ot,label:"A higher hoot"};if(t<0){const e=this.encounters.alert;return e?{child:-1,point:Pr(e),perch:Ot,label:Gr[e.kind]}:null}return this.brood.young[t].age>=ce?null:{child:t,point:this.young[t],perch:ne[this.brood.sites[t]],label:t?"Younger calling":"Elder calling"}}get watchingMeal(){return this.feeding||(this.air.time-this.fedAt<9||this.air.time-this.firstMeal<13.6)&&this.site===this.brood.servingSite}life=new z1;input=bl();guide=null;listening=!1;selected=null;intent=.096;look=-.16;guided=!0;slow=!0;vision=!1;mark=null;miss=null;missAt=-100;focus=0;carry=null;meal=null;lastPerch=Ot;visits=new Set([Ot.name]);seen=new Set;entries=[];caught=0;nights=0;nightsFed=0;hunts=0;calls=0;flights=0;message="";messageTime=0;sound=()=>{};startle=0;call=0;recovery=0;ripple={x:0,z:0,at:-30};strikeTime=0;bestTime=0;answerAt=1/0;lastSelection=-100;lastCall=-100;get sinceCall(){return this.air.time-this.lastCall}serveAt=1/0;rand=be(859);turnFromEdge=!1;nextWild=0;retryLanding=0;remainder=0;lastGuide=null;retryCount=0;pass={closest:1/0,rise:0,feet:!1};flushed=!1;spooked=!1;loudAt=-100;fixed=null;reflex=null;reflexAge=0;constructor(){this.bird.heading=1.435,this.note("First evening at the nest");for(const t of this.young)t.update(this,0)}get feeding(){return this.brood.serving>0&&!!this.brood.servingPrey&&this.site===this.brood.servingSite}get offering(){return this.feeding?this.brood.mealProgress:0}get home(){return this.bird.perch===Ot}get approaching(){return this.guide?.to.kind==="perch"?this.guide.to.point:null}get quarry(){return this.guide?.to.kind==="hunt"?this.guide.to.point:this.selected??this.mark}get tempo(){return 1-.6*this.focus}spot(t){return t.mode!=="hidden"&&At(this.bird,t)<9?t:t.sound}track(t){this.mark=t,this.pass.closest=1/0,this.flushed=this.spooked=!1}touchdown(){const t=this.bird;if(!t.flying||t.vy>-.25)return null;const e=wo(t);let i=0;for(let r=0;r<4;r++)i=Math.max(0,(e.y-De(e.x+t.vx*i,e.z+t.vz*i))/-t.vy);if(i>7)return null;const n=e.x+t.vx*i,a=e.z+t.vz*i;return{x:n,y:De(n,a),z:a}}perchAt(t){this.abort(),this.track(null),this.bird.setDown(t,t),this.lastPerch=t,this.intent=t.angle,this.strikeTime=this.recovery=this.startle=this.messageTime=0,this.listening=!1,this.selected=null,this.signalId=null}attend(t){this.listening&&this.faceSound(t)}get available(){return this.life.heard(this.bird,this.air,this.bird.flying?this.bird.heading:this.intent)}get situation(){return this.vigil?"vigil":this.encounters.alert?"guard":this.courtship?.inFlight&&!this.courtship.settled?"air":this.home&&this.courtship?.found?"fork":this.home&&this.brood.attended?"nest":"valley"}utterance(t,e=this.air.time,i){switch(t){case"feeding":return this.brood.attended&&this.brood.hatched?this.voices.say("chitter","nest",e):void 0;case"call":case"answer":case"rival":case"alarm":case"beg":case"begHigh":case"pip":case"hatchling":return this.voices.say(t,i??this.situation,e,!i&&t==="call"?Math.max(0,(this.vigil?.attempts??this.calls)-1):void 0)}}emit(t,e=this.bird,i=1,n){this.sound({kind:t,x:e.x,y:e.y,z:e.z,volume:i,species:n,utterance:this.utterance(t)})}note(t){const e=Br(this.bird.x,this.bird.z);this.entries.unshift({day:this.air.day,hour:this.air.hour,note:t,place:e}),this.entries.length=Math.min(56,this.entries.length)}say(t,e=jx){this.message=t,this.messageTime=e}rest(t=!1){if(this.tendNest(),this.bird.flying){this.say("Settle on a perch to wait");return}if(this.air.skipping){this.air.stop();return}if(this.encounters.alert){this.hints&&this.say("Wait until the young are safe");return}if(this.practice||this.carry&&Number.isFinite(this.serveAt)){this.say("The young are still feeding");return}if(this.courtship?.settled&&this.home){this.carry&&this.feed(),this.nest();return}const e=as(this.air.hour),i=!t&&e&&!this.brood.mature&&this.brood.satisfied;this.listen(!1),this.fedAt=this.firstMeal=this.dawnTime=-100,this.messageTime=0,this.brood.attended&&(this.brood.serving=0),this.air.advance(t||!e&&this.air.phase==="First light",i)}callOut(){const t=this.air,e=t.time,i=this.vigil;return e-this.lastCall<4.2||i&&i.last!==null&&i.elapsed-i.last<4.2?!1:(i&&(i.last=i.elapsed,i.attempts++),this.lastCall=e,this.calls++,this.emit("call"),this.courtship?(this.courtship.call(this),this.answerAt=e+(this.home||this.courtship.inFlight?2.7:3.58)+this.rand()*.41):this.encounters.alert?.kind==="rival"||this.brood.clutch&&!this.brood.attended?this.answerAt=1/0:this.brood.attended?this.answerAt=e+2.65+this.rand()*.7:(!this.bird.flying||this.rand()<.63)&&(this.answerAt=e+4.7+this.rand()*2.5),!0)}listen(t=!this.listening){this.listening=t,t?this.pickSound():(this.selected=null,this.signalId=null)}audibleBirds(){const t=[];if(this.vigil)return t;this.encounters.alert&&t.push(-1),this.courtship?.chapter==="reply"&&!this.home&&t.push(-2);for(let e=0;e<2;e++)this.brood.young[e].age>=ce||this.brood.startled[e]||(this.carry&&this.brood.sites.some(Boolean)||this.brood.sites[e]&&this.air.time-this.heardBeg[e]<25)&&t.push(e);return t}faceFamily(t){this.signalId=t,this.selected=null,this.lastSelection=this.air.time,this.align(),t>=0&&this.air.time-this.heardBeg[t]>3&&!this.young[t].enRoute&&!this.encounters.alert&&(this.beg(t),this.brood.nextBeg=Math.max(this.brood.nextBeg,this.air.time+5))}beg(t){const e=this.young[t],i=this.brood.young[t];this.lastBeg=t,e.calling=1.16,this.emit(t?"begHigh":"beg",e,.34+.63*(1-i.full)),this.heardBeg[t]=this.air.time}align(){const t=this.signal,e=this.bird;t&&!e.flying&&(this.intent=Gt(e,t.point),this.look=Math.atan2(t.point.y+.13-e.y,At(e,t.point)))}pickSound(){const t=this.audibleBirds();if(t[0]<0)return this.faceFamily(t[0]);if(this.carry&&t.length){const i=t.sort((n,a)=>this.brood.tonight[n]-this.brood.tonight[a]||this.brood.young[n].full-this.brood.young[a].full)[0];return this.faceFamily(i)}const e=this.available;if(!e.length&&t.length)return this.faceFamily(t[0]);this.faceSound(e[0]??null)}faceSound(t){this.signalId=null,this.selected=t,this.lastSelection=this.air.time;const e=this.bird;t&&!e.flying&&(this.intent=Gt(e,t.sound),this.look=Math.atan2(De(t.sound.x,t.sound.z)-e.y,At(e,t.sound)))}nextSound(t=1){if(!this.listening)this.listen(!0);else{const e=this.bird,i=this.available.sort((h,d)=>Gt(e,h.sound)-Gt(e,d.sound)),n=this.audibleBirds(),a=this.carry&&n.length?n:[...i,...n],r=this.selected??this.signalId,o=r===null?-1:a.indexOf(r),c=o<0?0:(o+t+a.length)%a.length,l=a[c];typeof l=="number"?this.faceFamily(l):this.faceSound(l??null)}}launch(t=this.intent,e){this.tendNest();const i=this.bird;i.flying||(this.serveAt=1/0,this.air.stop(),this.brood.serving=0,this.flights++,this.meal=null,i.launch(t,e),this.emit("takeoff"),this.intent=t,this.listening=!1,this.selected=null,this.signalId=null,this.messageTime=0)}abort(){this.guide=null,this.courtship&&(this.courtship.assisted=!1),this.turnFromEdge=!1,this.retryLanding=0,this.retryCount=0}direct(t){const e=this.bird;this.abort(),this.guide=new hr(t,e,this.air);const i=this.guide.point;e.flying||this.launch(this.crab(Gt(e,i)),t.kind==="hunt"?Math.atan2(i.y-e.y,At(e,i)):void 0),this.listen(!1)}crab(t){const e=this.air.wind;return t-Math.asin(j((e.x*Math.cos(t)+e.z*Math.sin(t))/6.41,-.71,.71))}pursue(t=this.selected??this.available[0]){const e=this.bird,i=t&&t.mode!=="hidden"&&this.air.time-t.heardAt<7.1?t:null;if(e.flying)this.abort(),this.listen(!1),this.strikeTime=1.48,i&&!this.mark&&this.track(i);else{const n=i?.sound;if(n){const a=Math.atan2(De(n.x,n.z)-e.y,At(e,n));this.launch(this.crab(Gt(e,n)),a)}else this.launch();this.track(i)}return!0}hunt(t=this.selected??this.available[0]){this.tendNest();const e=this.signal;return e?(this.listen(!1),e.child<0&&(this.home||this.encounters.alert?.kind==="rival")?this.callOut():this.go(e.perch),!0):this.canPractice?(this.feed(),!0):this.courtship?.ready&&!this.listening&&!this.carry?(this.courtship.takeWing(this,!0)||this.go(Ot),!0):this.courtship?.chapter==="reply"&&!this.home&&!this.listening&&!this.carry?(this.go(Ot),!0):this.carry?this.courtship&&!this.bird.flying?(this.feed(),!0):(this.say("Carrying a "+Ge[this.carry].name.toLowerCase()+" · Return to the nest or feed here"),!1):this.guide?.to.kind==="hunt"?(this.abort(),this.strikeTime=1.4,!1):this.guided?!t||t.mode==="hidden"||this.air.time-t.heardAt>7.1?(this.listen(!0),this.say("Listening for movement in the grass",2.6),!1):At(this.bird,t)<1.8&&!this.bird.flying?(this.say("Too close for a stoop"),!1):(this.hunts++,this.direct({kind:"hunt",point:t}),!0):this.pursue(t)}perchAhead(t=wr){const e=this.bird,i=e.flying?e.heading:this.intent;let n=null,a=1/0;for(const r of t){if(r===e.perch)continue;const o=Math.abs(Qt(Gt(e,r)-i)),c=si(e,r)*(.77+o*o*.66);c<a&&(a=c,n=r)}return n}go(t){if(this.tendNest(),t===this.bird.perch){this.carry&&(t===Ot||this.brood.waitingAt(this.site)>=0)?this.feed():this.say(t===Ot?"At the nest tree":t.name);return}if(t===this.approaching){this.abort(),this.say("Free flight",1.4);return}this.lastGuide=t,this.direct({kind:"perch",point:t})}offer(){if(!this.canPractice){this.feed();return}const t=this.brood.waitingAt(this.site);this.practice={site:this.site,child:t,kind:this.carry,time:0},this.carry=null,this.bird.load=0,this.serveAt=1/0,this.air.stop(),this.listen(!1),this.messageTime=0}foraged(t,e){this.brood.forage(t,e.species),this.emit("flutter",e,.59,e.species),this.life.take(e,this.air.time);const i="The "+Ye[t]+" owlet caught a "+Ge[e.species].name.toLowerCase()+" on its own";this.note(i),this.hints&&this.site===this.brood.sites[t]&&this.say(i,4.4)}practiceStep(t){const e=this.practice,i=e.time;if(e.time+=t,i<.7&&e.time>=.7&&this.emit("rustle",vn(e),.85,e.kind),i<gn&&e.time>=gn){this.brood.catches[e.child]++,this.brood.feed(e.kind,e.site),this.brood.serving=0,this.emit("flutter",vn(e),.7,e.kind);const n="The "+Ye[e.child]+" owlet caught a "+Ge[e.kind].name.toLowerCase();this.note(n),this.say(n,4.8)}e.time>=Al&&(this.practice=null)}feed(){if(this.tendNest(),this.bird.flying){this.strikeTime=1.3;return}const t=this.site;if(this.practice)return;if(this.encounters.alert&&this.home){this.hints&&this.say("The young are keeping under cover");return}const e=this.brood.waitingAt(t);if(this.carry&&t>0&&e>=0&&this.young[e].enRoute){this.serveAt=this.air.time,this.hints&&this.say("Waiting for the owlet to land");return}if(!this.brood.mature&&(this.home&&(this.carry||this.brood.cache)||e>=0&&this.carry)){const i=this.carry;if(this.serveAt=1/0,!this.brood.feed(i,t)){this.say(e<0?"No young are feeding here":"This owlet is full");return}if(this.carry=null,this.bird.load=0,this.journey&&i&&(this.journey.full=j(this.journey.full+.54)),this.fedAt=this.air.time,this.brood.attended){i&&this.brood.served===1&&(this.firstMeal=this.air.time),this.emit("feeding",li),this.note(i?"Delivered a "+Ge[i].name.toLowerCase()+" to my mate":"Shared food from the nest"),this.say(this.brood.hatched?"She is feeding the young":"Your mate has eaten");return}i&&this.brood.meals===1&&this.brood.recipient>=0&&(this.firstMeal=this.air.time),this.emit("feeding",t===0?li:this.bird);const n=this.brood.recipient<0;i&&this.note((n?"Cached a ":"Delivered a ")+Ge[i].name.toLowerCase());const a=Ye.filter((r,o)=>!this.brood.fed[o]);if(n)this.say("Stored in the nest");else if(!as(this.air.hour))this.say("Feeding the young");else if(a.length)this.say("Feeding the young · "+(a.length>1?"Both need more tonight":"The "+a[0]+" needs more tonight"),4.6);else{const r=this.brood.loneDependent;this.say(r<0?"Both young fed tonight":"The "+Ye[r]+" owlet is fed for tonight")}}else if(this.carry){if(t>=0&&this.brood.sites.some((i,n)=>i===t&&this.brood.startled[n])){this.say("The young need a moment to settle");return}this.note("Fed on a "+Ge[this.carry].name.toLowerCase()),this.meal={kind:this.carry,start:this.air.time},this.journey?.eat(this,this.carry),this.carry=null,this.bird.load=0,this.bird.stamina=j(this.bird.stamina+.5),this.emit("feeding"),this.say("Resting after a meal")}else this.home&&this.brood.cache>0&&this.brood.mature?(this.brood.cache--,this.bird.stamina=j(this.bird.stamina+.27),this.emit("feeding"),this.say("Fed from the cache")):this.say(this.home?"The nest is empty of food":"No prey in your talons")}settle(t,e){const i=this.bird,n=-i.vy,a=this.guide?.to;this.bestTime=Math.max(this.bestTime,i.airTime),this.guide=null,this.strikeTime=0,this.turnFromEdge=!1,this.track(null),i.setDown(e,t),this.intent=i.heading,t?(this.retryCount=0,this.lastPerch=t,this.intent=t.angle,this.visits.has(t.name)||(this.visits.add(t.name),this.note("Perched at "+t.name.toLowerCase())),this.emit("bough"),this.say(t.name,1.8),this.carry&&!this.brood.mature&&(this.brood.attended&&this.home||this.brood.waitingAt(this.site)>=0)&&(this.serveAt=this.air.time+(this.canPractice?7:1.24))):(this.emit("grip",i,j(.44+n*.085,.45,1)),a?.kind==="hunt"&&!this.carry?this.say("The rustle has gone quiet"):a?.kind==="perch"&&this.retryCount<2&&(this.lastGuide=a.point,this.retryLanding=.89,this.retryCount++),n>5.6&&!this.carry&&(i.stamina=j(i.stamina-.092),this.startle=.31,this.say("Hard landing · Flare earlier")))}intercept(){const t=this.bird,e=wo(t),i=De(t.x,t.z),n=this.guide?.to,a=t.feet>.46&&t.airTime>.31;if(a&&!this.carry&&e.y-i<1.1)for(const r of this.life.animals){if(r.mode==="hidden"||Math.abs(r.x-e.x)>1.2||Math.abs(r.z-e.z)>1.2)continue;const o=il(r.species);if(At(e,r)>o.side||e.y-r.y>o.above||e.y-r.y<-.067)continue;const c=Zi(r.x,r.z);this.life.take(r,this.air.time),this.carry=r.species,t.load=Ge[r.species].mass,n?.kind!=="hunt"&&this.hunts++,this.caught++,this.seen.add(r.species),this.emit("flutter",e,.46,r.species),this.note("Caught a "+Ge[r.species].name.toLowerCase()),this.settle(null,c),this.say(Ge[r.species].name+" in talons");return}if((a||t.flare>.51)&&t.airTime>.35)for(const r of wr){if(n?.kind==="perch"&&n.point!==r||At(e,r)>(r.kind==="post"?.374:.495))continue;const o=e.y-r.y;if(!(o<-.31||o>.25||t.speed>10.25)){this.settle(r,r);return}}if(t.y<i+.136||e.y<i+.009&&t.vy<.14&&t.airTime>.24){Fi(t.x,t.z)<-.02?(this.ripple={x:t.x,z:t.z,at:this.air.time},this.emit("splash",t),t.stamina=j(t.stamina-.089),this.air.wet=j(this.air.wet+.29),t.y=i+.236,t.gamma=.37,t.speed=Math.max(5.8,t.speed*.74),this.recovery=1.27):this.settle(null,Zi(t.x,t.z));return}for(const r of va(t)){if(t.y>r.tip+.16||t.y<r.base-.2)continue;const o=At(r,t),c=r.radius+.142;if(o>=c)continue;const l=(t.x-r.x)/(o||1),h=(t.z-r.z)/(o||1);t.x=r.x+l*(c+.024),t.z=r.z+h*(c+.024);const d=$e(t.heading);if(d.x*l+d.z*h<.19){const u=d.x*h-d.z*l>0?1:-1;t.heading=Qt(Math.atan2(l,-h)+u*.91),t.bank*=.4,t.speed=Math.max(5.8,t.speed*.69),t.stamina=j(t.stamina-.042),this.recovery=.76,this.startle=.23,this.emit("scrape")}break}n?.kind==="hunt"&&this.guide&&(this.guide.age>14||this.guide.closest<3&&At(t,this.guide.point)>this.guide.closest+1.12)&&(this.guide=null,this.say("Missed · Listen for another rustle"),this.recovery=.84)}follow(){const t=this.mark,e=this.bird;if(!t)return;if(!e.flying||this.carry){this.track(null);return}const i=(l,h)=>{this.miss=l,this.missAt=this.air.time,this.say(h,4.4)},n=Ge[t.species].name.toLowerCase();if(t.mode==="hidden"){this.spooked||i("cover","The "+n+(this.flushed?" reached cover":" slipped under cover")),this.track(null);return}const a=At(e,t);if(!this.flushed&&(t.mode==="startle"||t.mode==="running")){this.flushed=!0;const l=this.air.time-this.loudAt<1.2;(a>5.5||l&&a>3)&&(this.spooked=!0,i("flushed",l?"Your wingbeats flushed the "+n+" · Glide in silence":"The "+n+" saw you coming"))}const r=wo(e),o=this.pass,c=At(r,t);if(c<o.closest)o.closest=c,o.rise=r.y-t.y,o.feet=e.feet>.46;else if(o.closest<4.2&&c>o.closest+2.6){const l=il(t.species);o.rise>14||(o.rise>3?i("high","Far above it · Glide down to the grass"):o.feet?o.rise>l.above&&o.closest<l.side*1.6?i("high","Too high · Skim just above the grass"):i("wide","Just wide · Line up earlier"):i("late","Passed over it · Talons out before you arrive")),o.closest=1/0}a>120&&this.track(null)}concentrate(t){const e=this.bird;let i=null;const n=this.mark;if(n&&this.guided&&!this.guide&&e.flying&&!this.input.beat&&At(e,n)<5.4&&(this.strikeTime=.4),e.flying&&!this.guide&&!this.carry&&(this.input.feet||this.strikeTime>0)&&e.agl<12){const a=$e(e.heading),r=j(No.ahead+(e.agl-3)*1.1,No.ahead,14);let o=1/0;for(const c of this.life.animals){if(c.mode==="hidden")continue;const l=c.x-e.x,h=c.z-e.z,d=l*a.x+h*a.z;if(d<-.5||d>r)continue;const u=Math.abs(l*a.z-h*a.x);if(u>No.side)continue;const f=d+u*2-(c===this.mark?4:0);f<o&&(o=f,i=c)}}this.fixed=i,this.focus=oe(this.focus,i&&this.slow?1:0,i?12:6,t)}instinct(t,e){const i=this.fixed,n=this.bird;if(!i||!this.guided||!e.feet){this.reflex=null;return}this.reflex?.to.point!==i&&(this.reflex=new hr({kind:"hunt",point:i},n,this.air),this.reflexAge=0),this.reflexAge+=t;const a=this.reflex.guide(t,n,this.air),r=Jx*S(0,.3,this.reflexAge);return{bank:rt(e.bank*.935,a.bank,r),path:rt(-.102+e.pitch*.515-(e.tuck?.9:0),a.path,r),beat:e.beat,flare:Math.max(e.brake?1:0,a.flare*r),tuck:e.tuck&&!e.brake?1-r:0,feet:!0,speed:a.speed}}dawn(){this.dawnTime=this.air.time;const t=this.brood.loneDependent,e=this.brood.firstLight(++this.nights);if(this.brood.attended){e[0]&&this.nightsFed++;const n=this.pending==="hatch"?"The first chick has hatched":this.pending==="siblings"?"The second chick has hatched":e[0]?"Both parents cared for the owlets":"My mate waited for a delivery";this.note(n),this.pending&&(this.air.stop(),this.air.hour=5.52);return}if(e.every(Boolean)){this.nightsFed++;const n=t<0?"Both young were fed":"The "+Ye[t]+" owlet was fed";this.note(n+" through the night"),this.say("First light · "+n,4.6);return}const i=e.some(Boolean)?"The "+Ye[e.indexOf(!1)]+" owlet":"Both young";this.note(i+" went hungry through the night"),this.say("First light · "+i+" went hungry",4.6)}step(t){const e=this.air,i=this.bird,n=e.hour,a=this.brood.young,r=a.map(g=>ya(g.age)),o=!this.brood.mature;e.update(t,i);const c=(e.hour-n+24)%24;if(this.meal&&(i.flying||e.skipping||e.time-this.meal.start>=I1(this.meal.kind))&&(this.meal=null),this.listenForMate(t),this.brood.step(c,t,!this.vigil&&!this.encounters.alert&&!(this.carry&&this.home)),this.journey?.step(this,t,c,(g,m,x)=>this.emit(g,m,x)),!this.courtship&&!this.vigil&&e.time-this.aloneAt>5&&this.encounters.step(this,t,n,c,(g,m,x)=>this.emit(g,m,x)),o&&Hh(n,c,Il)&&this.dawn(),this.brood.attended||a.forEach((g,m)=>{for(let x=r[m]+1;x<=ya(g.age);x++)this.note("The "+Ye[m]+" owlet "+Ls[x].event),m===0&&Ls[x].name==="First flight"&&this.emit("fledge"),x===Ls.length-1&&this.say("The "+Ye[m]+" owlet has dispersed",6)}),o&&this.brood.mature&&this.note("Both young have dispersed"+(this.nights?" · Fed on "+this.nightsFed+" of "+this.nights+" nights":"")),!this.courtship&&Hh(n,c,cu)){if(this.brood.dusk(),this.pending==="loss")this.answerAt=1/0,e.stop(),e.hour=19.9,this.listen(!1);else if(this.brood.attended)this.say("Dusk · Bring food to your mate",4.5);else if(!this.brood.satisfied){const g=Ye.filter((m,x)=>!this.brood.fed[x]);this.say("Dusk · Feed "+(g.length===2?"both young":"the "+g[0]+" owlet")+" before first light",5)}}if(this.messageTime=Math.max(0,this.messageTime-t),this.startle=Math.max(0,this.startle-t),this.strikeTime=Math.max(0,this.strikeTime-t),this.recovery=Math.max(0,this.recovery-t),this.retryLanding>0&&(this.retryLanding-=t,this.retryLanding<=0&&!i.flying&&this.lastGuide)){const g=this.retryCount;this.go(this.lastGuide),this.retryCount=g}this.practice&&this.practiceStep(t);for(const g of this.young){const m=g.phase,x=g.enRoute,_=g.leaving;g.update(this,t),_!==null&&_<0&&g.leaving!==null&&g.leaving>=0&&this.emit("twig",g,.72),g.visible&&!e.skipping&&(g.phase<m||x&&!g.enRoute)&&At(g,i)<30&&(x&&!g.enRoute?this.emit("twig",g,.56):g.beat>.4&&this.emit("youngWing",g,.55*g.beat))}if(e.time>=this.serveAt&&this.carry&&i.perch&&!this.encounters.alert){const g=this.brood.waitingAt(this.site);(g<0||!this.young[g].enRoute)&&this.feed()}e.time>this.answerAt&&(this.answerAt=1/0,this.courtship?this.courtship.answer(this,(g,m,x)=>this.emit(g,m,x)):this.brood.attended?(this.emit("answer",li,.78),this.calls===1&&this.note("My mate answered from the nest")):this.brood.clutch||(this.emit("answer",ne[4]),this.calls===1&&this.note("A higher call answered from the west"))),this.call=this.voices.pulse("call",e.time);const l=e.time-this.aloneAt;if(l>0&&l<3&&!e.skipping&&!this.brood.satisfied&&!this.encounters.alert&&(l>=.35&&l-t<.35&&this.beg(1),l>=2.51&&l-t<2.51&&this.beg(0)),!this.vigil&&e.time>this.brood.nextBeg&&!this.brood.mature&&!e.skipping&&!this.practice&&!this.encounters.alert)if(this.brood.attended)this.emit(this.brood.hatched?"hatchling":"pip",li,this.brood.hatched?.88:.55),this.brood.nextBeg=e.time+6.4+this.rand()*10;else{const g=[1-this.lastBeg,this.lastBeg].find(m=>a[m].age<ce&&!this.brood.startled[m]&&a[m].full<.81&&this.brood.tonight[m]<1&&!this.young[m].enRoute);g!==void 0&&this.beg(g),this.brood.nextBeg=e.time+(g===void 0?3.4:(this.brood.sites[g]?5.6:9.1)+this.rand()*7+a[g].full*9)}if(this.life.step(t,e,i,g=>{(!this.vigil&&e.time-this.aloneAt>3.5||this.listening||i.flying)&&this.emit("rustle",g,g.volume,g.species)}),i.beating>.3&&(this.loudAt=e.time),this.follow(),this.concentrate(t),this.listening&&e.time>this.nextWild){this.nextWild=e.time+.15;const g=this.selected;this.signal?this.align():!g||g.mode==="hidden"||e.time-g.heardAt>6.4||this.life.audibility(i,g,e)<.016?this.pickSound():e.time-this.lastSelection>2.7&&Math.abs(Qt(Gt(i,g.sound)-this.intent))>.87&&this.pickSound(),this.selected&&At(this.selected,i)<12.5&&this.seen.add(this.selected.species)}if(!i.flying){i.step(t,this.input,e);return}const h=Math.hypot(i.x,i.z),d=(i.x*i.vx+i.z*i.vz)/Math.max(1,h);h>ca-Math.max(10,.92*d)&&d>0&&!this.turnFromEdge?(this.guide=new hr({kind:"return",point:{x:0,z:0,y:j(i.y,14,38)}},i,e),this.turnFromEdge=!0,this.say("Turning back from the edge of the territory",2.48)):this.turnFromEdge&&(h<ca-17||h<ca-6&&d<-5)&&this.abort();const u=this.guide;u&&(u.retries>4||u.age>74)&&(this.say("Approach broken off"),this.abort());const f=Math.abs(this.input.bank)+Math.abs(this.input.pitch)>.14||this.input.tuck||this.input.brake||this.input.beat;if(this.guide&&!this.turnFromEdge&&f&&this.guide.age>.21){const g=this.guide.to;this.abort(),g.kind==="hunt"&&(this.track(g.point),this.say("You have the stoop · Talons out to strike",2.6))}const p=this.guide?this.input:{...this.input,feet:this.input.feet||this.strikeTime>0},v=this.guide?this.guide.guide(t,i,e):this.courtship?.guide(this,f)??this.instinct(t,p);if(v&&this.approaching===Ot&&this.courtship?.wingmate.flying){const g=rt(1.148,.672,S(20,36,At(i,Ot)));v.bank=j(v.bank,-g,g)}if(this.recovery>0||i.y>78){const g=this.recovery>0,m={bank:v?.bank??this.input.bank*.68,path:g?.34:-.23,beat:g,feet:!1,flare:0,tuck:0,speed:8};i.step(t,p,e,m)&&this.emit("flap")}else i.step(t,p,e,v)&&this.emit("flap");this.intercept(),i.flying&&(this.intent=i.heading)}advance(t){if(!this.pending){for(this.remainder+=t;this.remainder>=Fo-1e-10;)if(this.step(Fo),this.remainder-=Fo,this.pending){this.remainder=0;break}}}}const Vh="nightfall.great-horned-owl.v1";function uu(s=!1){return{fast:!0,encounters:!0,mornings:!0,volume:.66,muted:!1,music:!0,hints:!0,markers:!0,guided:!0,reduced:s,invert:!1,readout:!1,focus:!0,coach:!0,quality:"auto",view:"follow"}}function Wh(s,t){const e=s.bird,i=s.air;return JSON.stringify({format:"nightfall",version:1,prefs:t,site:(e.perch??s.lastPerch).name,ground:e.mode==="earth"?{x:e.x,z:e.z,heading:e.heading}:null,day:i.day,hour:i.hour,weather:i.weather,wet:i.wet,groundWet:i.groundWet,vision:s.vision,young:s.brood.young,tonight:s.brood.tonight,sites:s.brood.sites,catches:s.brood.catches,wildMeals:s.brood.wildMeals,startled:s.brood.startled,dawns:s.brood.dawns,clutch:s.brood.clutch??void 0,vigil:s.vigil??void 0,journey:s.journey?{chapter:s.journey.chapter,full:s.journey.full,meals:s.journey.meals,followed:s.journey.followed,led:s.journey.led,shown:s.journey.shown,untilCrows:Math.max(0,s.journey.nextAttack-i.time)}:void 0,watch:s.encounters.last,incident:s.encounters.active,practice:s.practice,handover:s.handover,nights:s.nights,nightsFed:s.nightsFed,cache:s.brood.cache,served:s.brood.served,meals:s.brood.meals,stamina:e.stamina,high:e.high,travel:e.travel,bestTime:s.bestTime,caught:s.caught,hunts:s.hunts,calls:s.calls,flights:s.flights,carry:s.carry,visits:[...s.visits],seen:[...s.seen],entries:s.entries})}function Oe(){throw new Error("Choose an intact Noctua field record.")}function he(s,t=0,e=1e12){return(typeof s!="number"||!Number.isFinite(s)||s<t||s>e)&&Oe(),s}function Qi(s,t){return(typeof s!="string"||!t.includes(s))&&Oe(),s}function Xh(s,t=180){return(typeof s!="string"||s.length>t)&&Oe(),s}function jn(s,t){return(!Array.isArray(s)||s.length!==2)&&Oe(),s.map(t)}function Ei(s,t=1e12){const e=he(s,0,t);return Number.isInteger(e)||Oe(),e}function na(s,t){return typeof s=="boolean"?s:t}function nl(s){s.length>128e3&&Oe();const t=JSON.parse(s);(!t||t.format!=="nightfall"||t.version!==1||typeof t.prefs!="object"||!t.prefs)&&Oe();const e=new zn,i=e.air,n=e.bird,a=t.prefs,r=uu();for(const l of["fast","mornings","encounters","hints","markers","guided","muted","music","reduced","invert","readout","focus","coach"])r[l]=na(a[l],r[l]);r.quality=Qi(a.quality,["auto","high","balanced","low"]),r.view=Qi(a.view,["eyes","wide","follow"]),r.volume=he(a.volume,0,1),e.guided=r.guided,e.hints=r.hints,e.brood.fast=r.fast,e.encounters.enabled=r.encounters,e.vision=na(t.vision,!1);const o=wr.find(l=>l.name===t.site);if(o||Oe(),e.lastPerch=o,t.ground){const l=Zi(he(t.ground.x,-300,300),he(t.ground.z,-300,300));(l.y<=0||Math.hypot(l.x,l.z)>250)&&Oe(),n.setDown(l,null),n.heading=he(t.ground.heading,-10,10),e.intent=n.heading}else n.setDown(o,o),e.intent=o===Ot?.096:o.angle,n.heading=o===Ot?1.435:o.angle;i.day=Math.floor(he(t.day,1)),i.hour=he(t.hour,0,24),i.wet=he(t.wet,0,1),i.groundWet=he(t.groundWet??0,0,1),i.weather=Qi(t.weather,pr),i.update(0,n),n.stamina=he(t.stamina,0,1),n.high=he(t.high),n.travel=he(t.travel);for(const l of["caught","hunts","flights","bestTime"])e[l]=he(t[l]);if(e.calls=Ei(t.calls),(!Array.isArray(t.young)||t.young.length!==2)&&Oe(),e.brood.young=t.young.map(l=>({age:he(l.age,0,ce),full:he(l.full,0,1),feeds:Math.floor(he(l.feeds)),behind:he(l.behind??0),strength:he(l.strength??1,0,1)})),t.tonight===void 0?e.brood.dusk():!Array.isArray(t.tonight)||t.tonight.length!==2?Oe():e.brood.tonight=t.tonight.map(l=>he(l,0,1)),e.nights=Math.floor(he(t.nights??0)),e.nightsFed=Math.floor(he(t.nightsFed??0,0,e.nights)),t.clutch!==void 0){const{hatched:l,aloneSince:h,pending:d}=t.clutch,u=e.brood.clutch={hatched:Ei(l,2),aloneSince:h===null?null:Ei(h,e.nights),pending:d===null?null:Qi(d,W1)};(u.hatched!==Math.min(2,e.nights)||u.aloneSince!==null&&(u.aloneSince<4||u.pending!==null)||u.pending==="opening"&&e.nights!==0||u.pending==="hatch"&&e.nights!==1||u.pending==="siblings"&&e.nights!==2||u.pending==="loss"&&e.brood.young[1].age<16||u.aloneSince===null&&e.brood.young.some(f=>f.age>=30))&&Oe()}if(t.vigil!==void 0){const l=e.brood.clutch;(!l||l.aloneSince!==e.nights||l.pending||t.incident||t.practice||!t.vigil)&&Oe();const h=he(t.vigil.elapsed,0),d=t.vigil.last===null?null:he(t.vigil.last,0,h),u=Ei(t.vigil.attempts??+(d!==null),e.calls),f={elapsed:h,last:d,attempts:u,sawCaption:na(t.vigil.sawCaption,!1)};(d!==null!=u>0||du(f))&&Oe(),e.vigil=f}if(t.journey!==void 0){const l=e.journey=new Ud,h=t.journey;l.chapter=Qi(h.chapter,k1),l.full=he(h.full,0,1),l.meals=Ei(h.meals),l.followed=he(h.followed,0,7.5),l.led=he(h.led,0,8.5),l.shown=na(h.shown,!1),l.nextAttack=he(h.untilCrows,0,150),l.nextCall=4,e.brood.empty=!e.brood.clutch,(e.brood.empty?e.nights||e.brood.young.some(d=>d.age>0)||t.incident||t.practice||t.handover||t.served||t.cache||t.sites?.some(Boolean):l.chapter!=="paired")&&Oe(),(l.chapter!=="solitary"&&!l.meals||l.chapter==="paired"&&l.led<8.5||l.chapter==="lead"&&l.followed<7.5)&&Oe()}if(t.sites!==void 0){const l=jn(t.sites,h=>Ei(h));l[0]&&l[0]===l[1]&&Oe(),l.forEach((h,d)=>{h&&(!Zo.includes(h)||e.brood.young[d].age<wl||e.brood.attended)&&Oe()}),e.brood.sites=l}if(t.catches!==void 0&&(e.brood.catches=jn(t.catches,l=>Ei(l))),t.wildMeals!==void 0&&(e.brood.wildMeals=jn(t.wildMeals,l=>Ei(l))),t.startled!==void 0&&(e.brood.startled=jn(t.startled,l=>he(l,0,22))),t.dawns!==void 0){(!Array.isArray(t.dawns)||t.dawns.length>160)&&Oe();let l=0;e.brood.dawns=t.dawns.map(h=>{const d=Ei(h.night,e.nights);return d<=l&&Oe(),l=d,{night:d,...h.hatched===void 0?{}:{hatched:Ei(h.hatched,2)},ages:jn(h.ages,u=>he(u,0,ce)),strength:jn(h.strength,u=>he(u,0,1)),fed:jn(h.fed,u=>typeof u=="boolean"?u:Oe())}})}if(e.encounters.last=Ei(t.watch??0,e.nights+1),t.incident!=null&&r.encounters){const l=t.incident;e.encounters.active={kind:Qi(l.kind,q1),child:Ei(l.child,1),time:he(l.time,0,90),guard:he(l.guard,0,14),escape:he(l.escape,0,6.5),safe:na(l.safe,!1)}}if(t.practice!=null){const l=t.practice,h=Ei(l.child,1),d=Ei(l.site);(!d||d!==e.brood.sites[h]||e.brood.young[h].age<xa)&&Oe(),e.practice={site:d,child:h,kind:Qi(l.kind,["vole","mouse"]),time:he(l.time,0,Al)}}e.young=[new ts(0),new ts(1)];for(const l of e.young)l.update(e,0);for(const l of["cache","served","meals"])e.brood[l]=Math.floor(he(t[l]));(!Array.isArray(t.visits)||!Array.isArray(t.seen)||!Array.isArray(t.entries)||t.entries.length>56)&&Oe();const c=Object.keys(Ge);return t.carry!==null&&(e.carry=Qi(t.carry,c),n.load=Ge[e.carry].mass,t.handover!=null&&((!n.perch||e.site<0||e.practice)&&Oe(),e.resumeHandover(he(t.handover,0,7.01)))),e.visits=new Set(t.visits.map(l=>Qi(l,wr.map(h=>h.name)))),e.seen=new Set(t.seen.map(l=>Qi(l,c))),e.entries=t.entries.map(l=>({day:Math.round(he(l.day,1)),hour:he(l.hour,0,24),place:Xh(l.place,52),note:Xh(l.note)})),{world:e,prefs:r}}class fu{constructor(t,e=!1){this.initial=t,this.testBuild=e}initial;testBuild;get key(){return this.testBuild?Vh+".test":Vh}get preview(){return this.initial!==void 0}local=!0;unreadable=!1;load(t=!1){if(this.initial!==void 0){this.local=!1;const i=nl(this.initial);return i.prefs.reduced=t,i}let e;try{e=localStorage.getItem(this.key)}catch{this.local=!1}if(e)try{return nl(e)}catch{this.unreadable=!0}return{world:zn.solo(),prefs:uu(t)}}store(t,e,i=!1){if(this.preview||this.unreadable&&!i)return!1;try{return localStorage.setItem(this.key,Wh(t,e)),this.local=!0,this.unreadable=!1,!0}catch{return this.local=!1,!1}}download(t,e){const i=document.createElement("a"),n=URL.createObjectURL(new Blob([Wh(t,e)],{type:"application/json"}));i.href=n,i.download="Noctua-day-"+t.air.day+".json",i.click(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}}const Qx={bond:[[0,38,8.6,.042,-.19,!0],[.7,57,6.8,.052,.23],[1.73,62,6.2,.044,-.26],[2.31,52,6.5,.022,.3,!0],[3.62,64,5.5,.033,.21],[4.08,45,6.55,.026,-.34,!0],[5.92,59,5.72,.042,-.19],[7.91,54,5.42,.036,.18],[8.2,62,6.4,.024,-.15]],family:[[0,45,4.62,.021,-.21,!0],[.33,62,3.7,.028,-.2],[1.26,64,4.65,.02,.18],[2.49,57,4.13,.025,0]],fledge:[[0,38,5.6,.033,-.2,!0],[.58,57,4,.034,.2],[1.28,62,4.2,.037,-.21],[2.71,66,5.2,.029,.23],[3.64,69,4.6,.019,-.17]]};function ty(s,t,e,i){const n=s.currentTime+.035;for(const[a,r,o,c,l,h]of Qx[e]){const d=s.createStereoPanner();d.pan.value=l,d.connect(t);const u=440*2**((r-69)/12),f=n+a,p=h?[.84,.43,.24,.121,.06,.043,.029]:[1,.34,.139,.071,.03,.017];for(const v of[-1,1])p.forEach((g,m)=>{const x=f+.003*(v+1)+m*66e-5,_=m+1,b=o/(1+m*(h?.034:.51)),M=s.createOscillator(),T=s.createGain(),y=u*_*(1+17e-5*m*m)*(1+v*(h?.0023:83e-5));if(M.frequency.setValueAtTime(y*(h?.993:1.004),x),M.frequency.exponentialRampToValueAtTime(y,x+(h?.49:.06)),h)for(let E=1;E<b-.4;E+=.172)M.frequency.linearRampToValueAtTime(y*(1+.0015*Math.sin(27*E+m*.18)),x+E);const w=g*c*i*.56,L=h?b*.28:.012+.007*m;T.gain.setValueAtTime(0,x),T.gain.linearRampToValueAtTime(w,x+L),h?T.gain.linearRampToValueAtTime(.77*w,x+b*.59):T.gain.exponentialRampToValueAtTime(.31*w,x+b*.24),T.gain.exponentialRampToValueAtTime(2e-6,x+b),M.connect(T),T.connect(d),M.start(x),M.stop(x+b+.003)})}}const ey=["call","reply","voices","caw","crickets","shower","stream"],Ai=(s,t,e,i=.15)=>s.setTargetAtTime(t,e,i);function iy(s,t){const e=Math.floor(t.sampleRate*.64),i=s.createBuffer(1,t.length-e,t.sampleRate),n=t.getChannelData(0),a=i.getChannelData(0);a.set(n.subarray(e));for(let r=0;r<e;r++){const o=r/e*Math.PI/2;a[a.length-e+r]=n[a.length+r]*Math.cos(o)+n[r]*Math.sin(o)}return i}class ny{ctx=null;bus;events;score;flightMusic=-100;hush=-100;wet;sounds=new Map;beds=new Map;noise;random=be(4155);quiet=!1;ready=Promise.resolve();unlocked=!1;angle=0;ear=0;last=0;next=0;decay=0;get available(){return!this.unlocked||!!this.ctx}get active(){return this.ctx?.state==="running"}async load(){const t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain();e.gain.value=0,this.cut();const i=t.createDynamicsCompressor();i.threshold.value=-11,i.ratio.value=5,i.knee.value=16,i.attack.value=.005,i.release.value=.148,e.connect(i),i.connect(t.destination);const n=t.createBuffer(2,t.sampleRate*.76,t.sampleRate);for(let c=0;c<2;c++){const l=n.getChannelData(c);for(let h=0;h<l.length;h++){const d=h/t.sampleRate;l[h]=d<.042?0:(this.random()-.5)*Math.exp(-8.4*d)}}const a=this.wet=t.createConvolver();a.buffer=n;const r=t.createGain();r.gain.value=.22,a.connect(r),r.connect(e),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);const o=this.noise.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=this.random()*2-1;this.loop("air",this.noise,134,"lowpass"),this.loop("branches",this.noise,1190,"bandpass"),await Promise.all(ey.map(async c=>{try{const h=await(await fetch(Sr(c+".mp3"))).arrayBuffer(),d=await t.decodeAudioData(h);if(this.sounds.set(c,d),c==="crickets"||c==="shower"||c==="stream"){const u=iy(t,d);this.loop(c,u,13500,"lowpass"),c!=="stream"&&this.loop(c+"R",u,11400,"lowpass",.963,1.86)}}catch{}}))}activate(){this.unlocked||(this.unlocked=!0,this.ready=this.load().catch(()=>{this.ctx=null})),this.ctx&&!this.active&&this.ctx.resume().catch(()=>{})}cut(){const t=this.ctx;t&&(this.events&&this.events.gain.setTargetAtTime(0,t.currentTime,.026),this.events=t.createGain(),this.events.connect(this.bus),this.score=t.createGain(),this.score.gain.value=0,this.score.connect(this.events),this.flightMusic=this.hush=-100,this.last=-1)}pause(t){this.quiet=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.activate())}loop(t,e,i,n,a=1,r=0){const o=this.ctx,c=o.createBufferSource(),l=o.createStereoPanner(),h=o.createGain(),d=o.createBiquadFilter();c.buffer=e,c.loop=!0,c.playbackRate.value=a,d.frequency.value=i,d.type=n,d.Q.value=.53,h.gain.value=0,c.connect(d),d.connect(l),l.connect(h),h.connect(this.bus),c.start(0,r),this.beds.set(t,{pan:l,gain:h,filter:d,source:c})}layer(t,e,i=0,n){const a=this.beds.get(t);if(!a)return;const r=this.ctx.currentTime,o=r-this.hush;Ai(a.gain.gain,e*(.067+.933*S(2.2,6.1,o)),r,o<.31?.043:.29),Ai(a.pan.pan,i,r),n&&Ai(a.filter.frequency,n,r,.23)}spatial(t,e){const i=this.ctx;if(!i.listener.positionX)return e;const n=i.createPanner();return n.panningModel="HRTF",n.rolloffFactor=0,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.events),n}update(t,e,i,n){if(this.quiet||!this.ctx)return;const a=this.ctx.currentTime;if(a-this.last<.027)return;this.last=a;const r=t.air,o=t.bird;this.angle=i,this.ear=t.listening?1:0;const c=this.ctx.listener;if(c.positionX){const M=Math.sin(i),T=-Math.cos(i),y=Math.cos(n),w=Math.sin(n);Ai(c.positionX,o.x,a,.017),Ai(c.positionY,o.y+.12,a,.017),Ai(c.positionZ,o.z,a,.017),Ai(c.forwardX,M*y,a,.017),Ai(c.forwardY,w,a,.017),Ai(c.forwardZ,T*y,a,.017),Ai(c.upX,-M*w,a,.017),Ai(c.upY,y,a,.017),Ai(c.upZ,-T*w,a,.017)}const l=o.speed,h=S(4,19,l),d=S(0,7,r.windSpeed),u=zi(o.x,o.z),f=1-S(1,37,Math.hypot(u,o.agl*.86)),p=Math.tanh((xl(o.z)-o.x)*.51),v=t.vigil?1:1-S(2.65,7.1,t.air.time-t.aloneAt),g=Math.max(this.ear*.62,.48*v),m=(1-g)*(1-.51*r.rain),x=(.09+.82*Math.max(r.night,r.dusk))*m*(1-.87*v);Ai(this.bus.gain,e.muted?0:e.volume,a,.046),Ai(this.score.gain,e.music?1.18:0,a,.06);const _=a-this.flightMusic,b=e.music?1-.4*S(0,1.3,_)*S(12.8,9.1,_):1;if(this.layer("air",(.038+.132*d+.41*h)*(1-g)*b,Math.sin(r.windFrom-i)*.29,146+205*h+83*d),this.layer("branches",(.009+.023*d+.038*h)*(1-g)*b,-.13,470+750*d+1950*h),this.layer("crickets",.235*x,-.66),this.layer("cricketsR",.185*x,.72),this.layer("stream",.394*f*(1-g),.74*Math.cos(i)*p,1400+6900*f),this.layer("shower",r.rain*.46*(1-g*.78),-.69),this.layer("showerR",r.rain*.52*(1-g*.78),.64),v===0&&a-this.hush>13.2&&a>this.next&&r.night<.76&&r.rain<.35){const M=this.random()*1.7-.85,T=2350+this.random()*1750;for(let y=0;y<3+this.random()*2;y++)this.whistle(T+this.random()*166,T*(.814+this.random()*.39),.084,.0061*m,M,.18*y);this.next=a+4+this.random()*11}}emit(t,e){if(!this.ctx||this.quiet)return;const i=si(e.bird,t),n=Math.sin(Gt(e.bird,t)-this.angle),a=t.volume,r=this.random,o=t.utterance;switch(t.kind){case"bond":case"family":case"fledge":t.kind==="bond"&&(this.flightMusic=this.ctx.currentTime),ty(this.ctx,this.score,t.kind,a);break;case"pip":case"hatchling":{if(!o)break;const c=t.kind==="pip",l=a*o.level*2.31*S(24,1,i);if(l<.001)break;const h=(c?1870:2470)*(.92+r()*.17),d=this.spatial(t,n);for(const[u,f,p]of o.notes){const v=u/(100*o.rate),g=(f-u)/(100*o.rate),m=h*(1+v*.17)*(.976+r()*.071),x=l*p;this.chirp(m,g,x*(c?.011:.018),d,v,c),this.air(m*.92,g*.94,x*(c?.033:.086),d,v+.009,4.4)}break}case"shell":for(let c=0,l=1+Math.floor(a*4+r()*1.81);c<l;c++){const h=c*c*(.007+.007*r()),d=a/(1+c*.38);this.air(2150+r()*3120,.029+r()*.047,d*.423,-.15,h,2.1),this.air(693+r()*420,.043+r()*.023,d*.133,-.18,h+.006,1.4)}break;case"report":{this.hush=this.ctx.currentTime;for(const[c,l,h]of[[0,1,.19],[.187,.24,-.42],[.493,.136,.6],[.803,.065,-.32]])this.air(119,.48+c,1.54*a*l,h,c,.83),this.air(581,.19+c,.91*l*a,h,c,.97),this.air(2649,.062+c,.68*a*l,h,c,1.1),this.whistle(84,37,.57+c,.199*a*l,h,c);break}case"call":case"answer":{const c=t.kind==="answer",l=a*(c?.324*(.22+.78*S(218,24,i)):e.vigil?.46:.687),h=c?this.spatial(t,n*.78):0;o&&this.sing(o,l,h,c?i/343:0);break}case"rustle":{const c=Ge[t.species].earshot*(1-.34*e.air.rain),l=S(1.18,.06,i/c)*a;if(!l)break;const h=Gt(e.bird,t)-this.angle,d=l*(.18+this.ear*.76)*(.71+.29*Math.cos(h)),u=this.spatial(t,n*.94);for(let f=0;f<4;f++){const p=i/343+f*.041+r()*.029;this.air(1110+r()*2980,.044+r()*.069,(.13+r()*.36)*d,u,p,1.7)}this.air(379,.18,d*.37,u,i/343+.01,1.2);break}case"beg":case"begHigh":{const c=t.kind==="begHigh",l=this.spatial(t,n),h=a*(.44+.56*S(124,1,i))*S(314,190,i)*(1-.31*e.air.rain)*(1+.36*this.ear),d=e.brood.young[c?1:0].age,u=(c?2650:2320)*(1-.11*S(27,91,d))*(.967+r()*.066);if(o)for(const[f,p,v]of o.notes)this.begging(u*(1-.116*f/100)*(.967+.071*r()),(p-f)/(100*o.rate),h*v*o.level,l,i/343+f/(100*o.rate));break}case"youngWing":case"twig":{const c=a*S(23,0,i);if(c<.003)break;const l=this.spatial(t,n);t.kind==="twig"?(this.air(340,.17,c*.43,l,i/343,2.2),this.air(2390,.095,c*.13,l,i/343+.052,1.4)):(this.air(341+r()*91,.194,c*.21,l,i/343,.71),this.air(1280+r()*430,.101,c*.039,l,i/343+.051,1.44));break}case"claws":{const c=this.spatial(t,n),l=a*S(68,0,i);for(let h=0;h<5;h++){const d=(h<3?h*.094:.62+(h-3)*.09)+r()*.041+i/343;this.air(417+r()*85,.163,l*.43,c,d,1.67),this.air(2260,.097,l*.21,c,d+.011,2.7)}break}case"alarm":{const c=this.spatial(t,n),l=a*(.42+.58*S(164,0,i)),h=i/343,d=.55+.47*r();this.air(2580+760*r(),d,l*.215,c,h,2.13),this.air(1610+160*r(),.66*d,l*.098,c,.17+h,3.7),o&&o.name!=="sharp"&&this.sing(o,l*.44,c,h);let u=.17+r()*.24;for(let f=0,p=1+Math.floor(r()*3);f<p;f++){const v=u+.078+.056*r();for(const g of[u,v])this.air(1510+r()*920,.044+r()*.028,l*(.52+.28*r()),c,g+h,2.47),this.air(617+r()*124,.065,l*.486,c,g+.014+h,3.4);u=v+.096+.243*r()}break}case"rival":case"caw":{const c=this.spatial(t,n),l=t.kind==="rival",h=a*(l?.82:.59)*(.43+.57*S(174,3,i));if(l&&o)this.sing(o,h,c,i/343);else if(!l){const d=this.events;this.ready.then(()=>{if(this.events!==d)return;const u=.867+r()*.23,f=this.sounds.get("caw");if(f)this.sample(f,0,f.duration,u,h,c,i/343);else for(const p of[0,.42,.79])this.air(1287,.35,h*.48,c,p+i/343,6)})}break}case"flap":if(this.ctx.currentTime<this.decay)break;this.decay=this.ctx.currentTime+.14;for(const c of[-.58,.58])this.air(287+r()*48,.178,.108*a,c,.022*r(),.9);break;case"takeoff":this.air(420,.21,.185,0,.01,1.34),this.air(1277,.08,.046,-.16,0,1.1);break;case"splash":for(let c=0;c<7;c++)this.air(880+r()*2811,.37,.15*a,r()-.5,r()*.13,.79);break;case"feeding":case"flutter":o&&this.chitter(o,a*S(26,2,i),this.spatial(t,n));for(let c=0;c<6;c++)this.air(1290+r()*1320,.097,.071*a,n,r()*.51,1.16);break;case"scrape":case"grip":case"bough":this.air(147,.174,a*.56,0,0,1.45);for(let c=0;c<5;c++)this.air(530+r()*1800,.11,.11*a,r()*.47-.21,r()*.083,.88);t.kind==="bough"&&this.air(376,.47,.06,0,.05,5.4);break}}route(t,e,i){if(typeof e!="number"){t.connect(e),i&&e.connect(this.wet);return}const n=this.ctx.createStereoPanner();n.pan.value=j(e,-1,1),t.connect(n),n.connect(this.events),i&&n.connect(this.wet)}chitter(t,e,i){const n=this.sounds.get("reply");for(const[a,[r,o,c]]of t.notes.entries()){const l=r/(100*t.rate),h=(o-r)/(100*t.rate),d=e*t.level*c,u=.89+this.random()*.068;n?this.sample(n,[.497,.142,.681][a%3],h*u,u,.116*d,i,l):this.whistle(342*u,251,h,.013*d,i,l),this.air(842+this.random()*126,h,.029*d,i,l,2.6)}}sing(t,e,i,n){const a=this.events,r=this.ctx.currentTime+n;this.ready.then(()=>{if(!this.ctx||this.events!==a)return;const o=this.ctx.currentTime,c=Math.max(0,o-r);if(c>=t.seconds/t.rate)return;const l=e*t.level,h=t.clip&&this.sounds.get(t.clip);if(h){this.sample(h,t.offset+c*t.rate,t.seconds-c*t.rate,t.rate,l,i,Math.max(0,r-o));return}for(const[d,u,f]of t.notes){const p=r-o+d/(100*t.rate),v=(u-d)/(100*t.rate);if(p+v<.023)continue;const g=(t.seconds<1.1?446:334)*t.rate;this.whistle(g,g*.903,Math.min(v,v+p),l*f*.18,i,Math.max(0,p))}})}sample(t,e,i,n,a,r,o){if(!this.ctx||a<.001||i<.012)return;const c=this.ctx,l=c.createBufferSource(),h=c.createGain(),d=c.currentTime+o;l.buffer=t,l.playbackRate.value=n,h.gain.setValueAtTime(0,d),h.gain.linearRampToValueAtTime(a,d+Math.min(.009,i/n*.25)),h.gain.setValueAtTime(a,d+Math.max(i/n*.6,i/n-.019)),h.gain.linearRampToValueAtTime(0,d+i/n),l.connect(h),this.route(h,r,!0),l.start(d,e),l.stop(d+i/n)}chirp(t,e,i,n,a,r){const o=this.ctx,c=o.currentTime+a,l=new Float32Array(37),h=.061+.17*this.random(),d=.69+.27*this.random(),u=this.random()*6.28,f=.18+.24*this.random();for(let g=0;g<l.length;g++){const m=g/(l.length-1);l[g]=t*((.89+h*S(0,f,m))*(1-(1-d)*S(.45,1,m))+.017*Math.sin(19*m+u)+.009*Math.sin(52*m+.81*u))}const p=this.envelope(c,e,i,n,!0),v=r?[1,.031]:[1,.12];for(let g=0;g<2;g++){const m=o.createOscillator(),x=o.createGain();x.gain.value=v[g],m.frequency.setValueCurveAtTime(l.map(_=>_*(g?2.017:1)),c,e),m.connect(x).connect(p),m.start(c),m.stop(c+e)}}envelope(t,e,i,n,a=!1){const r=this.ctx.createGain();return r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(i,t+e*.19),r.gain.exponentialRampToValueAtTime(1e-5,t+e),this.route(r,n,a),r}air(t,e,i,n,a,r){if(i<1e-4)return;const o=this.ctx,c=o.currentTime+a,l=o.createBiquadFilter(),h=o.createBufferSource();l.type="bandpass",l.frequency.value=t,l.Q.value=r,h.buffer=this.noise,h.connect(l),l.connect(this.envelope(c,e,i,n)),h.start(c,this.random()*2.18,e)}begging(t,e,i,n,a){if(i<.001)return;const r=this.ctx,o=r.currentTime+a,c=r.createBufferSource(),l=r.createGain();c.buffer=this.noise;const h=new Float32Array(70);for(let d=0;d<h.length;d++){const u=d/(h.length-1);h[d]=i*.309*S(0,.25,u)*(1-S(.66,1,u))*(.76+.17*this.random()+.092*Math.sin(57*u))}l.gain.setValueCurveAtTime(h,o,e),this.route(l,n,!0);for(const[d,u,f]of[[1,7.4,1],[1.282,6.1,.83],[1.56,3.2,.29]]){const p=r.createBiquadFilter(),v=r.createGain();p.type="bandpass",p.Q.value=u,p.frequency.setValueAtTime(t*d*.835,o),p.frequency.linearRampToValueAtTime(t*d,o+e*.3),p.frequency.linearRampToValueAtTime(t*d*(1.02+this.random()*.055),o+e*.64),p.frequency.exponentialRampToValueAtTime(t*d*.78,o+e),v.gain.value=f,c.connect(p).connect(v).connect(l)}c.start(o,this.random()*2.17,e),this.whistle(t*.88,t*.96,e*.74,i*.017,n,a+.03)}whistle(t,e,i,n,a,r){if(n<1e-4)return;const o=this.ctx,c=o.currentTime+r,l=o.createOscillator();l.frequency.setValueAtTime(t,c),l.frequency.linearRampToValueAtTime(t*1.052,c+i*.3),l.frequency.exponentialRampToValueAtTime(e,c+i),l.connect(this.envelope(c,i,n,a,!0)),l.start(c),l.stop(c+i)}}const rr={KeyZ:"watch",KeyL:"listen",KeyF:"hunt",KeyH:"call",KeyN:"home",KeyR:"perch",KeyE:"use",KeyQ:"next",KeyI:"instrument",KeyV:"night",KeyC:"view",KeyG:"weather",KeyT:"wait",KeyU:"quiet",KeyM:"map",KeyJ:"notes",KeyP:"pause",Slash:"guide",Escape:"pause",KeyO:"sound",KeyB:"release",KeyK:"skip"},sy=new Set(["Space","ShiftLeft","ShiftRight","KeyW","KeyA","KeyS","KeyD","KeyX","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),qh={1:"hunt",2:"listen",3:"view",4:"perch",5:"home",8:"map",9:"pause",11:"lesson",12:"next",13:"night",14:"call",15:"release"},Yh={0:"accept",1:"back",4:"previous",5:"next"};function ay(s,t,e,i=navigator.userAgent){const n={swap:!1,triggers:!1};if(!/Linux/.test(i)||/Android/.test(i)||t!=="standard")return n;const a=Number(/Firefox\/(\d+)/.exec(i)?.[1]??0),r=/^([0-9a-f]{4})-([0-9a-f]{4})-/i.exec(s);if(!a||!r)return n;const o=r[1].toLowerCase()==="28de"&&r[2].toLowerCase()==="11ff",c=r[1].toLowerCase()==="045e";return{swap:o||c&&a<150,triggers:(o||c)&&a<151&&e>=6}}class ry{constructor(t,e){this.sim=t,document.addEventListener("keydown",r=>{if(r.altKey||r.metaKey||r.ctrlKey)return;const o=r.code;if(t.paused){if(r.target instanceof HTMLInputElement||r.target instanceof HTMLSelectElement)return;const c=rr[o];["guide","notes","map","settings","pause"].includes(c)&&o!=="Escape"&&!r.repeat&&(r.preventDefault(),t.action(c));return}(o==="Space"||o==="Enter")&&r.target instanceof HTMLButtonElement&&r.target.matches(":focus-visible")||!sy.has(o)&&!rr[o]&&o!=="Enter"||(r.preventDefault(),!(r.repeat||this.held.has(o))&&(this.wake(!1),this.held.add(o),o==="Space"?t.world.bird.flying?t.action("release"):t.action("takeoff"):o==="Enter"?t.action("confirm"):o==="KeyT"&&r.shiftKey?t.action("dusk"):rr[o]&&t.action(o==="KeyQ"&&r.shiftKey?"previous":rr[o])))}),document.addEventListener("keyup",r=>{this.held.delete(r.code)}),e.addEventListener("pointerdown",r=>{if(t.paused)return;if(this.wake(r.pointerType==="touch"),r.button===2){r.preventDefault(),t.action("listen");return}if(r.button!==0)return;e.setPointerCapture(r.pointerId);const o=t.world.bird.flying&&!r.altKey&&(!t.touch||r.clientX<innerWidth*.57);if(this.contacts.set(r.pointerId,{x:r.clientX,y:r.clientY,sx:r.clientX,sy:r.clientY,role:o?"steer":"aim",far:!1,time:performance.now()}),this.contacts.size===2){for(const c of this.contacts.values())c.role="pinch",c.far=!0;this.pinch=this.span(),this.stickX=this.stickY=0}t.camera.dragging=!o}),e.addEventListener("pointermove",r=>{const o=this.contacts.get(r.pointerId);if(!o){!t.paused&&r.pointerType==="mouse"&&performance.now()-this.lastMoved>420&&(this.lastMoved=performance.now(),t.action("look"));return}const c=r.clientX-o.x,l=r.clientY-o.y;if(o.x=r.clientX,o.y=r.clientY,Math.hypot(o.x-o.sx,o.y-o.sy)>5&&(o.far=!0),o.role==="pinch"&&this.contacts.size===2){const h=this.span();t.camera.magnify(Math.log(h/this.pinch)),this.pinch=h}if(o.far){if(o.role==="steer"){const h=Math.min(163,innerHeight*.18);this.stickX=j((o.x-o.sx)/h,-1,1),this.stickY=j((o.sy-o.y)/h,-1,1)}else if(o.role==="aim"){const h=t.camera.firstPerson?.87:1;t.camera.pan(t.world,c*h*4.3/innerWidth,l*3.52/innerHeight)}}});const i=r=>{const o=this.contacts.get(r.pointerId);o&&(this.contacts.delete(r.pointerId),o.role==="steer"&&(this.stickX=this.stickY=0),this.contacts.size||(t.camera.dragging=!1),!(r.type!=="pointerup"||o.far||t.paused||performance.now()-o.time>440)&&(t.world.listening&&(t.world.selected||t.world.signal)?t.action("hunt"):t.touch&&performance.now()-this.lastTap<330?t.action(t.world.bird.flying?"view":"takeoff"):t.touch&&!t.world.bird.flying&&t.action("look"),this.lastTap=performance.now()))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{t.paused||(r.preventDefault(),t.camera.magnify(-r.deltaY*(r.deltaMode===1?.043:.00164)))},{passive:!1});const n=document.getElementById("strip");n.addEventListener("pointerdown",r=>{const o=r.target.closest("button");if(!o)return;this.wake(r.pointerType==="touch");const c=o.dataset.action;["flap","feet","tuck","flare","takeoff"].includes(c)&&(r.preventDefault(),n.setPointerCapture(r.pointerId),this.pressing.set(r.pointerId,c==="takeoff"?"flap":c),c==="takeoff"&&t.action("takeoff"),c==="flap"&&t.action("release"))});const a=r=>{this.pressing.delete(r.pointerId)};n.addEventListener("lostpointercapture",a),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("click",r=>{const o=r.target.closest("button");if(!o)return;o.blur();const c=o.dataset.action;(!r.detail||!["flap","feet","tuck","flare","takeoff"].includes(c))&&t.action(c)}),document.getElementById("menu").addEventListener("click",()=>t.action("pause")),window.addEventListener("gamepadconnected",()=>{this.activePad=!0}),window.addEventListener("blur",()=>this.clear())}sim;held=new Set;pressing=new Map;contacts=new Map;pad=new Set;mute=new Set;layout={id:"",swap:!1,triggers:!1};rested=[!1,!1];heading=null;repeatAt=0;settle=!1;stickX=0;stickY=0;pinch=0;activePad=!1;lastMoved=0;lastTap=0;span(){const[t,e]=this.contacts.values();return Math.max(4,Math.hypot(t.x-e.x,t.y-e.y))}wake(t,e=!1){this.sim.touch=t,this.sim.gamepad=e,this.sim.engage()}clear(){this.stickX=this.stickY=0,this.contacts.clear(),this.pressing.clear(),this.held.clear(),this.mute=new Set(this.pad),this.settle=!0,this.sim.camera.dragging=!1,this.sim.world.input=bl()}trigger(t,e){return t<-.8&&(this.rested[e]=!0),t>(this.rested[e]?-.6:.5)}browse(t,e,i,n){const a=this.sim;for(const h of t)if(a.gamepad=!0,h===9?a.action("pause"):h===8?a.action("map"):Yh[h]&&a.navigate(Yh[h]),!a.paused)return;const r=i(0),o=i(1),c=e(12)?"up":e(13)?"down":e(14)?"left":e(15)?"right":Math.max(Math.abs(r),Math.abs(o))<.5?null:Math.abs(o)>=Math.abs(r)?o<0?"up":"down":r<0?"left":"right";if(this.settle){this.settle=!!c,this.heading=null;return}const l=performance.now();c!==this.heading?(this.heading=c,this.repeatAt=l+400,c&&(a.gamepad=!0,a.navigate(c))):c&&l>=this.repeatAt&&(this.repeatAt=l+110,a.navigate(c)),i(3)&&a.scroll(i(3)*n*1100)}poll(t){const e=this.sim,i=e.world,n=e.camera,a=(...f)=>f.some(p=>this.held.has(p)),r=f=>Array.from(this.pressing.values()).includes(f);let o=Number(a("ArrowRight","KeyD"))-Number(a("ArrowLeft","KeyA"))+this.stickX,c=Number(a("ArrowUp","KeyW"))-Number(a("ArrowDown","KeyS"))+this.stickY,l=a("Space")||r("flap"),h=a("ShiftLeft","ShiftRight")||r("tuck"),d=a("KeyE")||r("feet"),u=a("KeyX")||r("flare");if(!this.activePad&&e.gamepad&&(this.activePad=!0),this.activePad&&navigator.getGamepads){const f=Array.from(navigator.getGamepads()).find(p=>p?.connected);if(f){const p=M=>Math.sign(f.axes[M]||0)*j((Math.abs(f.axes[M]||0)-.14)/.86);this.layout.id!==f.id&&(this.layout={id:f.id,...ay(f.id,f.mapping,f.axes.length)},this.rested=[!1,!1]);const{swap:v,triggers:g}=this.layout,m=M=>f.buttons[M]?.pressed??!1,x=M=>v&&(M===2||M===3)?m(5-M):g&&(M===6||M===7)?m(M)||this.trigger(f.axes[M-2]??0,M-6):m(M),_=[];for(let M=0;M<16;M++)x(M)?this.pad.has(M)||(this.pad.add(M),_.push(M)):(this.pad.delete(M),this.mute.delete(M));const b=M=>this.pad.has(M)&&!this.mute.has(M);if(e.paused)this.browse(_,x,p,t);else{for(const M of _){this.wake(!1,!0);const T=e.lesson.held||e.lesson.stage==="retry";if(M===0?e.action(T?"confirm":i.bird.flying?"release":"takeoff"):!i.bird.flying&&!e.lesson.active&&M===7?e.action("use"):!i.bird.flying&&!e.lesson.active&&M===10?e.action("wait"):i.home&&!e.lesson.active&&M===6?e.action("watch"):qh[M]&&e.action(qh[M]),e.paused)break}o+=p(0),c-=p(1),l||=b(0),h||=b(6),d||=b(7),u||=b(10),(p(2)||p(3))&&n.pan(i,p(2)*t*2.56,p(3)*t*1.59)}}else this.activePad=!1,this.pad.clear(),this.mute.clear(),e.gamepad=!1}e.paused||(!i.bird.flying&&(c||o)&&(n.survey(i,o*t*1.48,-c*t*1.03),o=c=0),i.input.bank=j(o,-1,1),i.input.pitch=j(c,-1,1)*(e.prefs.invert?-1:1),e.touch&&i.bird.flying&&(h||=i.input.pitch<-.92&&!d,u||=i.input.pitch>.69&&d),i.input.beat=l,i.input.tuck=h,i.input.feet=d,i.input.brake=u)}}function oy(s){const t=s.courtship,e=()=>s.home?"She’s perched in the fork. Call to her again.":"Follow her higher voice to the nest tree. Once there, answer her call.";switch(t.chapter){case"solitary":return s.carry?"Eat your catch once you settle.":"Listen for a rustle. Glide silently toward it and eat your catch. A lean owl tires sooner.";case"calling":return"A low hoot comes from the ridge. Call and listen for a higher voice.";case"reply":return e();case"duet":return s.home?"She’s looking toward the river. Fly with her, or launch by hand and match her turn.":e();case"follow":return t.trade?"Call to her while you’re flying close. See if she will follow you.":"Stay within a few wingspans. Match her direction and pace until you hear her call again.";case"lead":return"She’s waiting for you to lead. Keep a steady course as she draws alongside.";case"paired":return s.home?t.close?"Rest here together to begin nesting.":"Wait for her to settle in the fork.":"You’ve flown together. Bring her back to the nest tree and rest there together."}}function ly(s){const t=s.courtship;if(!t.found||t.close&&s.home)return"";const e=si(s.bird,t.wingmate);return e>12?wa(Gt(s.bird,t.wingmate))+" · "+Math.round(e)+" m":""}function pu(s){const t=s.courtship;if(s.carry)return s.bird.flying?"Find a perch":"Eat your catch";if(t.low&&!t.inFlight)return"Hunt for yourself";if(t.attack&&!t.attack.retreat)return"Bank away or call";switch(t.chapter){case"solitary":return"Hunt for yourself";case"calling":return"Call into the valley";case"reply":return s.home?"Answer her":"Follow the higher call";case"duet":return s.home?"Fly with her":"Meet at the nest tree";case"follow":return s.bird.flying?t.trade?"Call her to your wing":"Stay on her course":"Join her in flight";case"lead":return s.bird.flying?"Take the lead":"Fly with her";case"paired":return s.home?t.close?"Rest together":"She’s coming in":"Return together"}}const cy={day:-2,label:"Eggs",shape:"M4 14C4 10 8 3 12 3S19 10 18 15C17 21 4 22 4 14ZM20 15C20 11 23 5 26 5S33 12 32 16C30 21 20 21 20 15ZM2 17Q17 24 34 17L29 22L9 23Z"},mu=[{day:0,label:"Nest",shape:"M5 18Q3 15 7 12C4 10 6 4 11 4C16 4 18 8 16 12Q19 15 17 18H5M22 18C19 15 21 13 22 12C19 9 22 6 25 6Q31 6 30 12Q34 15 31 18ZM0 17L10 19L23 18L36 17L30 21L20 23L9 22Z"},{day:Bs,label:"Branches",shape:"M9 20L14 13Q13 10 16 7L15 2L19 5Q23 4 25 5L28 2L27 8Q29 11 26 12Q26 18 22 19L22 21H20L19 19L17 21H15L16 18L9 21ZM1 21L12 21L7 17L8 16L15 21L36 20L27 22L15 23L5 23Z"},{day:Os,label:"Flight",shape:"M17 12L14 9L15 7Q18 5 21 7L22 11L27 5L35 1L33 4L36 3L34 6L36 5L33 9L35 9L31 12L28 15L23 16L25 20L20 22L15 21L11 19L15 16L9 15L3 11L5 11L1 8L4 8L1 5L4 6L0 2L11 6Z"},{day:ce,label:"Independence",shape:"M0 5L7 6L14 10L16 10Q18 7 21 10L24 9L30 5L36 4L32 7L36 6L33 9L35 9L31 12L27 12L23 15L21 15L23 18L18 19L13 18L15 15L11 14L8 12L3 11L6 10L2 9L5 8Z"}],hy=[cy,...mu];function gu(s,t){const e=t===void 0?mu:hy,i=s.map((c,l)=>{const h=t!==void 0&&l>=t?-2+t:c,d=Math.max(0,e.filter(p=>p.day<=h).length-1),u=e[d+1]?.day??ce+1,f=j((h-e[d].day)/(u-e[d].day));return{stage:d,percent:100*(d+f)/(e.length-1)}}),n=Math.min(...i.map(c=>c.percent)),a=Math.max(...i.map(c=>c.percent)),r=Math.min(...i.map(c=>c.stage)),o=i.map(({stage:c},l)=>t!==void 0&&l>=t?l?"Second egg":"First egg":(l?"Younger":"Elder")+", "+Math.floor(s[l])+" days, "+e[c].label).join(". ");return`<div class="growth${t===void 0?"":" from-eggs"}" style="--along:${n.toFixed(2)}%;--ahead:${a.toFixed(2)}%" role="img" aria-label="Growth from ${t===void 0?"nest":"eggs"} to independence. ${o}.">
  ${e.map((c,l)=>`<div class="${l===r?"now":l<r?"past":""}"><svg viewBox="0 0 36 24" aria-hidden="true"><path fill="currentColor" d="${c.shape}"/></svg><b></b><span>${c.label}</span></div>`).join("")}</div>`}function vu(s,t){const{ages:e,fed:i}=s;if(s.hatched!==void 0)return s.hatched===1?{title:"The first hatchling",line:"One egg remains. Your mate will keep them warm through the day."}:s.night===2?{title:"Two owlets",line:"She shelters both under her breast and divides the food you bring."}:i[0]?e[0]>=9&&(!t||t.ages[0]<9)?{title:"Eyes opening",line:"The elder lifts its head at the sound of your return."}:{title:"Growing under her wings",line:"Their down thickens. Watch their heads rise as she offers a morsel."}:{title:"A lean night",line:"Hunt for the family at dusk. The owlets grow more slowly on little food."};const n=t?.ages??El;if(e.every(f=>f>=ce))return{title:"Both owls are independent",line:"They can now hunt and live on their own. The valley is still yours to fly."};const a=e.findIndex((f,p)=>f>=ce&&n[p]<ce);if(a>=0){const f=1-a;return{title:"Independence",line:"The "+Ye[a]+" owlet has left the valley. "+(i[f]?"Keep bringing food to the "+Ye[f]+".":"The "+Ye[f]+" owlet still needs food.")}}const r=e.map((f,p)=>ya(f)-ya(n[p])),o=r[0]>0?0:r[1]>0||e[0]===ce?1:0,c=Ar(e[o]),l=r[o]>0,h=l?"The "+Ye[o]+" owlet "+c.event+".":c.next,d=l?c.name:Math.floor(e[o])+" days old";if(!i.every(Boolean)){const f=i.some(Boolean)?"The "+Ye[i.indexOf(!1)]+" owlet needs more food.":"Both owlets need more food.";return{title:l?d:"A lean night",line:f+" "+h}}const u=e[1-o]>=ce?"The "+Ye[o]+" owlet was fed. ":"Both were fed. ";return{title:d,line:l?h+" "+c.next:u+h}}function mr(s){return s.air.skipping?"Stop waiting":s.courtship?s.home&&s.courtship.settled?"Rest together":"":!as(s.air.hour)&&s.air.phase==="First light"?"Rest until dusk":as(s.air.hour)&&s.brood.satisfied&&!s.brood.mature?"Rest until dawn":""}const Uo=s=>document.getElementById(s);class dy{constructor(t){this.sim=t}sim;note=Uo("season");warning=Uo("alarm");echo=Uo("echo");last="";prior="";point=new Y;observe(){const t=this.sim,e=t.world,i=e.brood,n=e.air;if(t.lesson.active||e.bird.flying||n.skipping||e.listening||e.guide||e.encounters.active||e.practice)return"";const a=i.dawns.at(-1),r=n.time-e.firstMeal,o=t.prefs.mornings&&a&&n.time-e.dawnTime<16&&!as(n.hour);let c="",l="",h="",d=!1;if(e.courtship)return"";if(e.vigil)return!e.vigil.sawCaption&&e.vigil.elapsed<4.86?'<div class="observation"><p>Your mate was killed by a hunter.</p></div>':"";if(e.brood.clutch&&!e.brood.attended&&n.time-e.aloneAt>2.7&&n.time-e.aloneAt<16.7)c="Nest tree",l="Two voices remain",h="Both owlets depend on you for food each night. Listen for their calls.",d=!0;else if(i.attended&&!o&&(t.camera.watchingNest||t.prefs.hints&&r>3.42&&r<12.3&&e.watchingMeal))c="Nest watch",l=["Incubation","One egg remains","Under her wings"][i.hatched],h=i.hatched?"She divides your catch and shelters the young.":"Listen for a tap from inside the shell. Your mate keeps both eggs warm.",d=!!t.camera.watchingNest||r<12.3;else if(o){c="First light  ·  Night "+a.night+"  ·  "+(a.fed.every(Boolean)?a.hatched!==void 0?"Family fed":a.ages.some(f=>f>=ce)?"Well fed":"Both fed":"Short of food");const u=vu(a,i.dawns.at(-2));l=u.title,h=u.line,d=!0}else if(t.prefs.hints&&r>3.42&&r<13.6&&e.watchingMeal)c="At the nest",l="A first meal",h="Feed both owlets each night until they can fly and hunt on their own.",d=!0;else if(t.camera.watchingNest&&!e.carry&&!e.feeding){const u=i.young.map(g=>g.age);c="Nest watch  ·  "+(i.mature?"Independent":u.map((g,m)=>(m?"Younger ":"Elder ")+Math.floor(g)+" d").join("  ·  "));const f=Math.max(...u.filter(g=>g<ce)),p=Ar(i.mature?ce:f),v=i.loneDependent;l=i.mature?"An empty nest":p.name,i.mature?h="Both young have left to hunt on their own.":v>=0&&!i.atNest?h="Listen for the "+Ye[v]+" owlet at "+ne[i.sites[v]].name+".":i.atNest?v<0&&i.sites.some(Boolean)?h="One owlet is at the nest. Listen for the other in the trees.":h=p.next:h="The young are calling from other trees. Listen with a catch to find them.",d=!0}else e.canPractice&&t.prefs.hints?(c=ne[e.site].name,l="A hunting lesson",h="Release your catch for the fledgling to chase, or wait to feed it here."):e.carry&&i.sites.some((u,f)=>u&&!i.fed[f])&&t.prefs.hints&&i.waitingAt(e.site)<0&&(c="Beyond the nest",l="Listen for the young",h="Follow a begging call to deliver this catch.");return l?`<div class="observation"><div class="stamp">${c}</div><h2>${l}</h2><p>${h}</p></div>${d?gu(i.young.map(u=>u.age),i.clutch?.hatched):""}`:""}update(){const t=this.sim,e=t.world,i=this.observe();if(i!==this.last){const f=!!i&&!this.last;this.last=i,this.note.innerHTML=i,this.note.hidden=!i,f&&!t.prefs.reduced&&this.note.animate([{opacity:0},{opacity:1}],{duration:440})}const n=e.encounters.alert;if(this.warning.hidden=!n,!n)return;const a=Pr(n),r=si(e.bird,Ot)<8,o=Math.round(At(e.bird,a)),c=r&&n.kind!=="rival"?"Nest tree":wa(Gt(e.bird,a))+"  ·  "+o+" m",l=n.kind==="rival"?"Answer the territorial call.":r?n.kind==="fox"?"Stand guard as the owlet climbs.":n.kind==="raccoon"?"Call or stay until the raccoon retreats.":"Call or stay until the crows scatter.":"Return to guard the young.",h=`<div class="stamp" aria-live="off"></div><h2>${Gr[n.kind]}</h2>${t.prefs.hints?"<p>"+l+"</p>":""}<i></i>`;this.prior!==h&&(this.prior=h,this.warning.innerHTML=h);const d=this.warning.firstElementChild,u="Alarm  ·  "+c;d.textContent!==u&&(d.textContent=u),this.warning.style.setProperty("--guard",String(n.guard/Hr[n.kind]))}get showing(){return!this.note.hidden}marker(){const t=this.sim,e=t.world,i=e.encounters.alert,n=e.signal,a=t.camera.lens,r=!e.listening&&!e.guide?e.young.find(p=>p.calling>0&&p.visible):null,o=e.courtship,c=o&&o.found&&!e.listening&&!e.guide&&(e.air.time-o.heard<6||o.inFlight&&si(e.bird,o.wingmate)>14)?o.wingmate:null,l=n?.point??(i?Pr(i):c??r),h=this.echo;if(h.hidden=!0,!t.prefs.markers||!l||At(e.bird,l)<6||i&&e.home)return;const d=this.point.set(l.x,l.y+.32,l.z).project(a),u=d.z>1||d.z<0||Math.abs(d.x)>.89||Math.abs(d.y)>.68;d.z>1&&(d.x=2*(d.x<0?1:-1),d.y=-d.y);const f=Math.max(1,Math.abs(d.x)/.89,Math.abs(d.y)/.68);Number.isFinite(f)&&(h.style.left=(50+50*d.x/f).toFixed(2)+"%",h.style.top=(50-50*d.y/f).toFixed(2)+"%",h.style.setProperty("--dir",Math.atan2(-d.y,d.x)+"rad"),h.classList.toggle("outside",u),h.classList.toggle("warning",!!i),h.hidden=!1)}}const Rn=s=>document.getElementById(s),Ri=["takeoff","Space","Fly","A"],yi=["listen","L","Listen","X"],uy=["view","C","Owl’s view","Y"],Cn=["home","N","Return to nest","RB"],ko=["guide","Esc","Field guide","Menu"],fy=["hunt","F","Stoop","B"],$h=["next","Q","Next sound","↑"],Kh=["feet","E","Talons","RT"],Jn=["flap","Space","Flap","A"],ws=["perch","R","Perch","LB"],Ts=["release","B","Free flight","→"];class py{constructor(t){this.sim=t,this.season=new dy(t),this.brood.addEventListener("click",e=>{const i=e.target.closest("button");i&&t.action(i.dataset.family)})}sim;root=Rn("hud");strip=Rn("strip");result=Rn("outcome");marker=Rn("rustle");path=Rn("path");senses=Rn("senses");brood=Rn("brood");tonight="";label=Rn("bearing");last="";peek=0;changedAt=0;next=0;id=-1;previous="";point=new Y;hidden=!1;season;show(t=4){this.peek=performance.now()+t*1e3}get sharedFlight(){const t=this.sim.world,e=t.courtship;if(!e?.assisted||e.low||t.guide||t.listening)return!1;if(e.chapter==="lead")return!0;const i=this.sim.prefs.reduced?2.9:10.58;return e.chapter==="paired"&&(t.air.time-e.paired<i||!this.sim.prefs.reduced&&t.air.time-e.joined<19.1)}list(){const t=this.sim,e=t.world,i=e.bird,n=t.camera.mode,a=["view","C",n==="eyes"?"Wide view":n==="wide"?"Close view":"Owl’s view","Y"],r=e.encounters.alert,o=["call","H",r?.kind==="rival"?"Answer":"Call","←"];if(e.vigil&&!e.listening&&!i.flying)return t.touch?[o,Ri]:[o];const c=["notes","J","Field notes"],l=["listen","L","Release","X"],h=mr(e),d=["wait","T",h,"L3"];if(e.listening&&e.signal)return[["hunt","F",e.signal.child===-2?"Follow her":e.signal.child>=0?"Follow call":e.home||r?.kind==="rival"?"Answer":"Return to nest","B"],$h,l,a];if(r&&!e.listening)return e.guide?[Ts,o,a]:r.kind==="rival"?[o,yi,a]:e.home?[o,["night","V",e.vision?"Natural vision":"Night vision","↓"],yi,a]:[Cn,o,yi,a];if(e.listening){if(!e.selected)return[["listen","L","Stop listening","X"],a,ko];const v=["hunt","F",i.flying?"Talons":"Launch","B"];return[e.guided?fy:v,$h,["listen","L","Release","X"],a]}const u=e.courtship;if(e.guide)return u?.attack?[Ts,o,a]:[Ts,a];if(u&&!e.air.skipping){const v=["hunt","F",u.inFlight?"Match flight":"Fly with her","B"],g=["call","H","Take the lead","←"];if(e.carry)return i.flying?[ws,Jn,a]:[["use","E","Eat","RT"],Ri,ws,a];if(u.chapter==="reply")return e.home?[o,Ri,a,c]:[["home","N","Follow her","RB"],yi,o,a];if(u.chapter==="duet")return e.home?[v,Ri,o,a]:[Cn,yi,o,a];if(u.inFlight)return u.settled&&e.home?[d,v,yi,c]:u.chapter==="paired"?e.home?[o,a,c]:[Cn,u.assisted?Ts:v,Jn,a]:i.flying?u.trade?[g,u.assisted?Ts:v,Jn,a]:[u.assisted?Ts:v,Jn,o,a]:[v,Ri,yi,Cn];if(u.chapter==="calling")return[o,yi,i.flying?ws:Ri,a];if(!i.flying)return[yi,Ri,o,ko]}if(e.air.skipping)return[d,a];const f=e.brood.sites.some((v,g)=>v&&!e.brood.fed[g]),p=["listen","L","Find young","X"];if(e.carry&&e.canPractice)return[["use","E","Release prey","RT"],["hunt","F","Feed now","B"],a];if(e.practice&&!i.flying)return[a,c];if(e.carry&&f&&e.brood.waitingAt(e.site)<0)return[p,i.flying?Jn:Ri,Cn,a];if(i.flying)return e.carry?[Cn,Jn,ws,a]:t.touch?[Jn,Kh,yi,ws,a]:[["flap","Space","Flap","A"],["tuck","Shift","Tuck","LT"],["flare","X","Flare","Left stick"],Kh,ws];if(e.carry){const v=e.brood.waitingAt(e.site)>=0;return[["use","E",e.home&&e.brood.attended?"Give to mate":v?"Feed young":e.home&&!e.brood.mature?"Cache":"Eat","RT"],...e.home?[]:[Cn],Ri,a]}return h&&!t.lesson.active?[d,Ri,yi,c]:t.camera.watchingNest?[["watch","Z","Look out","LT"],yi,c,Ri]:e.home?t.touch?[Ri,yi,["call","H","Call","←"],a]:[Ri,yi,n==="follow"?uy:a,ko]:[Ri,yi,Cn,a]}night(){const t=this.sim,e=t.world,i=e.brood.young,n=as(e.air.hour)&&!e.brood.mature,a=!e.bird.flying&&!t.lesson.active&&!e.listening&&!e.air.skipping&&!e.encounters.alert&&(t.prefs.hints||t.touch);if(e.vigil){this.brood.hidden=!0;return}const r=e.courtship;if(r){const x=this.sharedFlight&&e.air.time-r.joined>1.67;if(this.brood.hidden=x||t.lesson.active||e.listening,this.brood.hidden)return;const _=ly(e),M="<p>"+(t.prefs.hints?pu(e):"")+'</p><ul><li style="--fed:'+r.full.toFixed(2)+'">'+r.condition+(_?"<em>"+_+"</em>":"")+"</li></ul>"+(a&&!t.gamepad?'<button type="button" data-family="notes">'+(t.touch?"":"<kbd>J</kbd>")+"Field notes</button>":"");M!==this.tonight&&(this.tonight=M,this.brood.innerHTML=M);return}if(this.brood.hidden=!n&&!a&&!e.journey?.low,this.brood.hidden)return;const o=e.brood.tonight,c=(Il-e.air.hour+24)%24,l=e.brood.loneDependent,h=e.brood.attended,d=h?e.brood.satisfied?"Family fed":"Bring food to your mate":e.brood.satisfied?l<0?"Both young fed":"Fed for tonight":l<0?"Feed the young":"Feed the "+Ye[l]+" owlet",u=c<1?"first light soon":Math.ceil(c)+" h to first light",f=h?'<li style="--fed:'+o[0]+'">'+["Two eggs","One egg · one owlet","Two owlets"][e.brood.hatched]+"<span>Mate "+Rr(o[0])+"</span></li>":i.map((x,_)=>Tl(x.age)==="Independent"?"":`<li style="--fed:${o[_].toFixed(2)}">${_?"Younger":"Elder"}${e.brood.sites[_]&&!e.bird.flying&&!e.listening&&!e.encounters.alert?"<em>"+ne[e.brood.sites[_]].name+"</em>":""}<span>${Rr(o[_])}</span></li>`).join(""),p=a&&e.home&&!t.camera.watchingNest&&e.brood.atNest,v=t.gamepad?p?"LT":"":p?"Z":"J",g=a&&(!t.gamepad||p)?`<button type="button" data-family="${p?"watch":"notes"}">${t.touch?"":"<kbd>"+v+"</kbd>"}${p?h?"Watch the nest":l<0?"Watch them grow":"Nest watch":"Field notes"}</button>`:"",m=(e.journey?.low?"<p>Hungry · Eat away from the nest</p>":"")+(n?`<p>${d} · ${u}</p><ul>${f}</ul>`:"")+g;m!==this.tonight&&(this.tonight=m,this.brood.innerHTML=m)}update(){const t=this.sim,e=t.camera,i=t.world,n=i.bird,a=i.air,r=performance.now(),o=this.hidden&&!t.lesson.active||t.paused;if(this.root.hidden=o,o)return;const c=i.vigil&&!n.flying&&!i.listening?i.vigil:null,l=[!!c,i.courtship?.chapter,i.courtship?.assisted,i.courtship?.trade,i.courtship?.settled,!!i.courtship?.attack,i.brood.attended,n.mode,i.home,i.listening,!!i.selected,i.signal?.child,i.canPractice,!!i.practice,i.brood.waitingAt(i.site)>=0,i.brood.sites.some((x,_)=>x&&!i.brood.fed[_]),i.encounters.alert?.kind,i.vision,mr(i),e.watchingNest,t.lesson.active,i.guide?.to.kind,i.carry,e.mode,t.touch,t.gamepad,t.prefs.guided].join("/");if(this.last!==l){this.last=l,this.changedAt=r;const x=this.list();this.strip.innerHTML=x.map(([_,b,M,T])=>{const y=t.gamepad?T:b;return`<button type="button" data-action="${_}">${t.touch||!y?"":"<kbd>"+y+"</kbd>"}<span>${M}</span></button>`}).join("")}const h=r<this.peek,d=c?t.touch||t.prefs.hints&&c.elapsed>(c.sawCaption?1.6:3.6)&&(c.last===null||c.elapsed-c.last>5.35):t.touch||t.prefs.hints&&(i.listening||!!i.courtship&&(i.courtship.trade||!n.flying||i.courtship.chapter==="paired"&&!this.sharedFlight)||!!i.encounters.alert||!!mr(i)&&!n.flying||e.watchingNest||this.season.showing||h||r-this.changedAt<(n.flying?4600:9300)||!!i.carry);this.root.classList.toggle("vigil",!!c),this.root.classList.toggle("touch",t.touch),this.root.classList.toggle("peek",h||t.touch);const u=this.sharedFlight;this.root.classList.toggle("show-controls",!!d&&(!u||t.touch||h)),this.root.classList.toggle("in-flight",n.flying),this.strip.inert=!d||!!(u&&!t.touch&&!h),this.season.marker(),this.result.classList.toggle("on",i.messageTime>0&&!t.lesson.card&&!this.season.showing&&!i.encounters.alert),this.previous!==i.message&&(this.previous=i.message,this.result.textContent=i.message);const f=!i.listening&&n.flying&&!i.guide,p=i.listening?i.selected:f?i.mark:null;if(this.marker.hidden=this.path.hidden=!0,p&&(t.prefs.markers||t.lesson.active)){const x=f?i.spot(p):p.sound,_=x.x,b=x.z,M=f?i.touchdown():null,T=il(p.species).side,y=!!M&&At(M,x)<T*1.5;if(M){const C=this.point.set(M.x,M.y+.05,M.z).project(e.lens);C.z<1&&C.z>0&&Math.abs(C.x)<.98&&Math.abs(C.y)<.98&&(this.path.hidden=!1,this.path.style.left=((C.x+1)*50).toFixed(2)+"%",this.path.style.top=((1-C.y)*50).toFixed(2)+"%",this.path.classList.toggle("on",y))}const w=this.point.set(_,p.y+.167,b).distanceTo(e.lens.position),L=T*innerHeight/(2*w*Math.tan(e.lens.fov*Math.PI/360)),E=this.point.project(e.lens);E.z<1&&E.z>0&&Math.abs(E.x)<.97&&Math.abs(E.y)<.95&&(this.marker.hidden=!1,this.marker.classList.toggle("aim",f),this.marker.classList.toggle("on",y),this.marker.style.setProperty("--reach",Math.min(90,Math.max(11,L)).toFixed(1)+"px"),this.marker.style.left=((E.x+1)*50).toFixed(2)+"%",this.marker.style.top=((1-E.y)*50).toFixed(2)+"%",this.id!==p.heardAt&&(this.id=p.heardAt,this.marker.getAnimations({subtree:!0}).forEach(C=>{C.cancel(),C.play()})))}if(r<this.next)return;this.next=r+86,this.night(),this.season.update(),this.senses.hidden=!!c||!t.prefs.readout||!!i.encounters.alert;const v=Dl[a.weather],g=[["Airspeed",n.speed.toFixed(1)+" m/s"],["Above ground",Math.max(0,n.agl-.237).toFixed(1)+" m"],["Bearing",String(wd(n.flying?n.heading:i.intent)).padStart(3,"0")+"°"],["Wind",wa(a.windFrom)+"  "+a.windSpeed.toFixed(1)+" m/s"],["Reserves",Math.round(100*n.stamina)+"%"]];t.prefs.readout&&(this.senses.innerHTML=`<div>${Br(n.x,n.z)} <span>${la(a.hour)} &nbsp; ${v}</span></div>
   <dl>${g.map(([x,_])=>`<div><dt>${x}</dt><dd>${_}</dd></div>`).join("")}</dl>`);let m="";if(i.listening&&i.signal&&(t.prefs.hints||t.touch||t.prefs.markers))m=i.signal.child===-1?"":i.signal.label+"   /   "+Math.round(At(n,i.signal.point))+" m";else if(i.listening&&(t.prefs.hints||t.touch))m=p&&t.prefs.markers?"Rustle   /   "+Math.round(At(n,p.sound))+" m":"Listening";else if(f&&i.mark&&t.prefs.hints&&t.prefs.markers)m="Rustle   /   "+Math.round(At(n,i.mark))+" m";else if(i.guide&&t.prefs.hints){const x=i.guide.to;m=(x.kind==="hunt"?"Stoop":x.kind==="perch"?x.point.name:"Turning")+"   /   "+Math.round(At(n,x.point))+" m"}else a.skipping?m=a.phase+"   /   "+la(a.hour):n.stall>.63&&t.prefs.hints&&(m="Losing lift");this.label.textContent=m,this.label.hidden=!m}}const gr=ca*2+24,fa=s=>s/gr+.5;let zo;function my(){const s=document.createElement("canvas"),t=s.width=s.height=568,e=s.getContext("2d"),i=e.createImageData(t,t),n=new Float32Array(t*t);for(let a=0;a<t*t;a++){const r=(a%t/t-.5)*gr,o=(Math.floor(a/t)/t-.5)*gr,c=n[a]=Fi(r,o),l=a%t?n[a-1]:c,h=a>=t?n[a-t]:c,d=Math.floor(c*.71)!==Math.floor(l*.71)||Math.floor(c*.71)!==Math.floor(h*.71),u=j((c-l+c-h)*1.28,-.52,.52),f=j(1.3-Math.hypot(r,o)/330,.53,1),p=Un(r,o),v=Ce(r*.8,o*.8)*6+Ce(r*.08,o*.08)*4,g=(1+u-(d?.125:0))*f,m=c<0?[70,100,106]:[174-66*p+c*1.56,162-42*p+c*1.37,125-32*p+c*1.14];for(let x=0;x<3;x++)i.data[a*4+x]=m[x]*g+v;i.data[a*4+3]=255}e.putImageData(i,0,0),e.fillStyle="rgba(20,45,30,.33)";for(const a of zs)e.beginPath(),e.arc(t*fa(a.x),t*fa(a.z),a.height*.185,0,Math.PI*2),e.fill();e.strokeStyle="rgba(32,40,32,.25)",e.lineWidth=.7;for(let a=-200;a<=200;a+=50){const r=fa(a)*t;e.beginPath(),e.moveTo(r,0),e.lineTo(r,t),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}return e.strokeStyle="rgba(255,239,197,.73)",e.setLineDash([5,5]),e.beginPath(),e.arc(t/2,t/2,t*ca/gr,0,Math.PI*2),e.stroke(),s}function Zh(s){return`left:${100*fa(s.x)}%;top:${100*fa(s.z)}%`}function gy(s,t){const e=document.createElement("div");e.className="territory";const i=s.bird,n=ne.map((f,p)=>s.brood.sites.flatMap((v,g)=>p===v&&p!==0&&s.brood.young[g].age<ce?[g?"Younger":"Elder"]:[]).join("")),a=s.encounters.alert,r=ne.map((f,p)=>`<button type="button" title="${f.name}" aria-label="${f.name}${n[p]?" · "+n[p]+" owlet":""}" data-place="${p}" class="landmark ${f===Ot?"nest":""}" style="${Zh(f)}"><i></i>${n[p]?"<span>"+n[p]+"</span>":""}</button>`).join("");e.innerHTML=`<div class="plate">
 <canvas width="568" height="568" aria-label="Topographic map of the river and woodland"></canvas>
 <div class="north">N</div>
 <div class="scale">50 m</div>
 ${r}
 <i class="bird-map" style="${Zh(i)};--face:${i.flying?i.heading:s.intent}rad"></i>
 </div>
 ${a?'<p class="map-alert">'+Gr[a.kind]+"</p>":""}
 <div class="coordinates">
 <div><label for="place">Approach</label>
 <select id="place">${ne.map((f,p)=>`<option value="${p}">${f.name}${n[p]?" · "+n[p]:""}</option>`).join("")}</select>
 <small></small></div>
 <button type="button" class="primary" id="depart">Fly here</button></div>`,zo||(zo=my()),e.querySelector("canvas").getContext("2d").drawImage(zo,0,0);const o=e.querySelector("select"),c=e.querySelector("#depart"),l=f=>{const p=ne[f];o.value=String(f),e.querySelectorAll("[data-place]").forEach((v,g)=>v.setAttribute("aria-pressed",String(f===g))),e.querySelector("small").textContent=p===i.perch?"Current perch":Math.round(At(i,p))+" m "+wa(Gt(i,p))+" · "+(p===Ot?"Nest":p.kind==="post"?"Fence post":"Standing snag"),c.disabled=p===i.perch,c.textContent=p===s.approaching?"Cancel approach":"Fly here"};o.addEventListener("change",()=>l(Number(o.value))),c.addEventListener("click",()=>t(Number(o.value))),e.querySelectorAll("[data-place]").forEach((f,p)=>f.addEventListener("click",()=>l(p)));const h=ne.indexOf(s.approaching??Ot),d=s.home?s.perchAhead(ne):Ot,u=s.signal?.perch;return l(s.approaching&&h>=0?h:a&&!s.home?0:ne.indexOf(u??d)),e}const vy=me(Pd),Ci=(s,t,e)=>vy.clone().add(F(s,t,e));class xy{constructor(t,e){this.name=t;const i=this.world,n=i.brood;n.clutch.pending=null,n.clutch.hatched=t==="opening"?0:t==="hatch"?1:2;const a=t==="loss"?e??[18,16]:t==="siblings"?[2,0]:[0,0];if(n.young.forEach((r,o)=>r.age=a[o]),i.air.hour=t==="loss"?19.74:t==="opening"?19.38:5.94,i.air.update(0,i.bird),i.bird.heading=-1.53,i.bird.restTime=1,t==="loss"){const r=fn(12.645);i.ripple={x:r.x,z:r.z,at:12.645};for(const o of i.young){const c=jo(n.young[o.i],o.i);o.visible=!0,o.x=c.x,o.y=c.y,o.z=c.z+.051,o.heading=o.i?2.69:3.23}}}name;time=0;world=zn.fromEggs();sound=0;get length(){return E1[this.name]}get end(){return this.time>=this.length}get shade(){return 1-S(0,.72,this.time)*S(0,.78,this.length-this.time)}get title(){return this.name==="opening"?S(.37,1.31,this.time)*S(4.16,3.34,this.time):0}advance(t,e){this.time+=t;const i=this.world,n=this.time,a=A1[this.name];for(;this.sound<a.length&&a[this.sound][0]<=n;){const[r,o,c]=a[this.sound++],l=i.utterance(o,r,this.name==="loss"?"loss":this.name==="opening"?"opening":"nest"),h=o==="call"?i.bird:o==="answer"||o==="pip"||o==="hatchling"||o==="feeding"?li:{x:1,y:i.bird.y,z:-2};e.emit({...h,kind:o,volume:c,utterance:l,species:"vole"},i)}if(i.air.update(t,i.bird),i.air.hour=this.name==="loss"?19.74+.16*S(5,18,n):this.name==="opening"?19.38:5.94,i.bird.restTime+=t,this.name==="loss")for(const r of i.young)r.crouch=.24}attention(){const t=this.time;if(this.name==="loss"){const e=S(4.8,6.2,t);return{bearing:-1.92+e*2.43+.22*S(17,17.3,t)-1.96*S(20.52,21.21,t),stance:-1.29+e*1.66,pitch:.1-.16*S(6.7,9.11,t)-.37*S(20.55,21.17,t),call:this.world.voices.pulse("call",t),display:this.world.voices.display("call",t),listening:!0}}return{bearing:-1.64-.78*S(1.06,1.43,t)-.46*S(13.2,13.7,t)-.83*S(14.56,14.87,t),stance:-1.74,display:this.world.voices.display("call",t),pitch:-.22+.19*S(.5,1.53,t)-.33*S(14.58,15,t),call:this.world.voices.pulse("call",t),listening:t>14.57}}frame(t,e,i){const n=t.lens,a=this.time,r=n.aspect,o=S(1.13,.49,r);function c(l,h,d,u=l.distanceTo(h),f=4.3){const p=Math.tan(d*Math.PI/360);n.position.copy(l),n.up.set(0,1,0),n.lookAt(h),n.near=u<.55?.006:.03,n.fov=Math.min(95,360/Math.PI*Math.atan(p*Math.max(1,1.21/r))),t.aperture=f,t.focus=u,n.updateProjectionMatrix(),n.updateMatrixWorld()}if(this.name==="opening")if(a<4.25){const l=S(-1.4,6.1,a),h=Ci(-1.26+1.57*l,.73-.26*l,4.53-2.38*l);c(h,Ci(.387,.267,.025),21.8,void 0,2.61)}else if(a<8.33){const l=(a-4.25)/4.08,h=Ci(.65-.27*l,.425+.095*l,1.34-.16*l),d=Ci(.012,.224-.027*l,.06);c(h,d,21.8,rt(h.distanceTo(i.eye),h.distanceTo(d),.34),4.4)}else if(a<13.04){const l=(a-8.33)/4.71;c(Ci(.182-.121*l,.183+.061*l,.391-.095*l),Ci(.005,.043,.024),18.3,void 0,7.3)}else{const l=(a-13.04)/4.56,h=F(.34+.42*l,e.group.position.y+.174,1.41-.24*l);c(h,e.group.position.clone().add(F(0,.138,.016)),15.4,h.distanceTo(e.eye),6.7)}else if(this.name==="hatch"||this.name==="siblings"){const l=this.name==="siblings",h=vl(a,l),d=l?gl:b1;if(a<d){const u=S(0,d,a),f=S(5.24,9.18,h),p=S(7.74,9.34,h),v=l?-1:1,g=Ci(v*((l?.032:.031)+.008*f),.029-.01*p,(l?.025:.051)+.028*p),m=v*(.114-.63*u)+(l?-.12:0),x=(l?.194:.239)+.019*u,_=g.clone().add(F(Math.sin(m)*x,(l?.103:.116)+.034*f-(l?.071:.106)*p,Math.cos(m)*x));c(_,g,l?20.6:rt(13.23,15.44,f),_.distanceTo(g)-.016+.008*f-.005*p,39)}else{const u=(a-d)/(this.length-d);if(l){const f=S(.02,1,u),p=Ci(.254+.13*u,.211+.154*f,.509+.59*u),v=Ci(.003,.041+.082*f,.051);c(p,v,17.9+u*4.48,void 0,6.8)}else{const f=Ci(-.302+.124*u,.141+.14*u,.384+.259*u),p=Ci(.024,.044+.036*u,.073);c(f,p,20.13+u*3.31,void 0,7.3)}}}else if(a<3.61)c(Ci(1.74-.16*a,.68,2.02),Ci(.326,.273,-.048),22.8,void 0,2.7);else if(a<6.67){const l=S(4.71,6.22,a),h=me(fn(a)),d=Ci(1.53+.75*l,.59+.48*l,1.18-.91*l).lerp(h.clone().add(F(3.11,1.6,2.65)),l*.85);c(d,h.clone().add(F(.067,.04,-.074)),20.1+14*l,d.distanceTo(h),3.65)}else if(a<9.3){const l=me(fn(a)),h=(a-6.67)/2.63;c(l.clone().add(F(3.86-.19*h,-.88-.53*h,1.39-3.2*h)),l.clone().add(F(.061,0,-.097)),18.3,void 0,3.91)}else if(a<11.04){const l=me(fn(a)),h=j((a-9.3)/1.74),d=me(ha).add(F(-1.22-.15*h,.92,1.26)),u=me(ha).add(F(4.38,4.87,-1.29));c(d,u,40+o*5,rt(d.distanceTo(me(ha).add(F(0,1.6,0))),d.distanceTo(l),S(10.09,10.66,a)),2.2)}else if(a<12.58){const l=me(fn(a)),h=j((a-11.04)/1.54),d=F(16.9,5.61,-51.87),u=l.clone().add(F(.029,.08+.071*h,-.02));c(d,u,12.8,void 0,3.34)}else if(a<16.48){const l=j((a-12.58)/3.9),h=Ld(a),d=h.clone().add(F(-.233+.18*l,.29-.074*l,.85-.16*l));d.y-=h.y*.51,c(d,h.clone().add(F(.008,-.012,0)),18.2,void 0,9.4)}else{const l=(a-16.48)/4.97,h=F(1.04-.79*l,e.group.position.y+.211,-1.47+.36*l);c(h,e.group.position.clone().add(F(-.014,.158,0)),14.9,h.distanceTo(e.eye),4.72)}}}class yy{name="river";world=zn.solo();time=0;step=0;landed=1/0;constructor(t){const e=this.world;e.perchAt(Ot),e.air.hour=19.54,e.air.update(0,e.bird),e.caught=1;const i=e.journey;i.meals=1,i.chapter="reply",i.full=.83,e.sound=n=>t(n,e)}get length(){return Math.min(68,this.landed+3.7)}get end(){return this.time>=this.length}get shade(){return 1-S(0,.82,this.time)*S(0,1.25,this.length-this.time)}advance(t){const e=this.world,i=e.journey;this.time+=t,this.step===0&&this.time>=1.01?(e.callOut(),this.step++):this.step===1&&i.ready&&this.time>=6.8?(e.hunt(),this.step++):this.step===2&&i.trade&&this.time>=17.12?(e.callOut(),this.step++):this.step===3&&i.chapter==="paired"&&this.time>=37.16?(e.go(Ot),this.step++):this.step===4&&e.home&&i.settled&&(this.landed=this.time,this.step++),e.advance(t)}}const sl={river:"Wing to wing",opening:"The nest",hatch:"First light",siblings:"Two owlets",loss:"The last call"};class _y{constructor(t,e,i){this.sound=t,this.complete=e,this.muted=i;const n=this.box;n.id="screening",n.setAttribute("aria-label","Opening film"),n.hidden=!0,n.innerHTML=`<div class="iris"></div>
      <div class="titles"><h1>Noctua</h1><button class="begin-story"><svg width="14" height="15" viewBox="0 0 15 15" aria-hidden="true"><path fill="currentColor" d="M3 1L14 7.5L3 14Z"/></svg>Begin</button></div>
      <p class="scene-caption" role="status"></p>
      <button class="skip-story"></button>`,document.querySelector("#field").append(n),this.play=n.querySelector(".begin-story"),this.skip=n.querySelector(".skip-story"),this.words=n.querySelector(".scene-caption"),this.title=n.querySelector(".titles"),this.fade=n.querySelector(".iris"),this.skip.onclick=()=>{this.sound.activate(),this.end()},this.play.onclick=()=>this.begin(),n.addEventListener("pointerdown",()=>this.sound.activate()),window.addEventListener("keydown",a=>{!this.running||a.metaKey||a.ctrlKey||a.altKey||a.key==="Tab"||a.key==="Enter"&&a.target===this.skip||(a.preventDefault(),a.stopImmediatePropagation(),!a.repeat&&(this.held&&(a.key==="Enter"||a.code==="Space")?this.begin():(a.key==="Escape"||a.code==="Space"||a.key==="Enter")&&(this.sound.activate(),this.end())))},!0)}sound;complete;muted;box=document.createElement("section");title;play;skip;words;fade;running=null;held=!1;replay=!1;paired=!1;begin(){this.held=!1,this.play.hidden=!0,this.sound.activate(),this.box.classList.remove("awaiting"),this.skip.textContent="Skip",this.box.focus({preventScroll:!0})}start(t,e,i){this.sound.cut(),this.replay=e;const n=this.paired=!!i.journey,a=i.brood,r=t==="loss"?e?a.dawns.find(o=>o.night===a.clutch?.aloneSince)?.ages:a.young.map(o=>o.age):void 0;this.running=t==="river"?new yy((o,c)=>this.sound.emit(o,c)):new xy(t,r),this.box.setAttribute("aria-label",sl[t]),this.box.tabIndex=-1,this.held=t==="opening"&&!e&&!n,this.box.classList.toggle("awaiting",this.held),this.play.hidden=!this.held,this.skip.textContent=this.held?"Skip opening":"Skip",this.words.textContent="",this.title.hidden=t!=="opening"||n,this.box.hidden=!1,this.paint()}end(){if(!this.running)return;const t=this.running.name==="loss"&&this.running.time>=19.83;this.sound.cut(),this.box.hidden=!0,this.running=null,this.held=!1,this.complete(this.replay,t)}paint(){const t=this.running,e=t.time;this.fade.style.opacity=String(this.held?0:t.name==="opening"?S(t.length-.78,t.length,e):t.shade),this.title.style.opacity=String(this.held?1:S(3.85,2.18,e));const i=t.name==="loss"&&(this.muted()||!this.sound.active)&&e>10.92&&e<12.72?"[A gunshot]":this.paired&&t.name==="opening"&&e<3.84?"Several weeks later":t.name==="loss"&&e>17.66?"Your mate was killed by a hunter.":t.name==="siblings"&&e<2.7?"The next morning":"";this.words.textContent!==i&&(this.words.textContent=i)}}const xu={guide:"Field guide",map:"Territory",notes:"Field notes",settings:"Settings"},My=Object.entries(xu).map(([s,t])=>`<button type="button" data-panel="${s}">${t}</button>`).join(""),by=[["Space","Launch or beat your wings. Release to glide."],["A / D","Bank left or right. On a perch, turn to choose a launch direction."],["W / S","Pitch up or down. Climbing costs airspeed."],["Shift","Fold the wings into a dive."],["X","Flare to trade speed for lift before landing."],["E","Extend talons in flight. While settled, eat, feed an owlet or release a small catch for a hunting lesson."],["L · Q","Listen for prey, alarm calls and begging. Cycle through sounds with Q."],["F","Fly with a companion, follow a begging call, feed a fledgling directly or stoop toward a rustle. With hunting guidance off, fly the stoop yourself."],["R · N","Approach a perch ahead, including unmarked dead branches, or return to the nest."],["B","Break off an approach. Steering also takes over."],["C · V","Change view or adapt your vision to darkness."],["H · Z","Call and listen for an answer, or turn to watch the young at the nest."],["T · G","Wait while settled, or change the weather. Once both owlets are fed, T rests to dawn. At first light, T rests to dusk."],["Shift T","Rest until dusk. Press T again to stop waiting."],["M · J","Open the map or field notes."],["I · U","Toggle flight readings or hide all overlays."],["O · Esc","Mute or open this guide."],["Enter · K","Continue or end the hunting lesson."]],jh=[["Left stick","Bank and pitch. Press it in to flare before landing, or to wait while perched."],["Right stick","Look around. Press it in to begin or end the hunting lesson."],["A · B","Launch or flap with A. Follow a sound or feed a fledgling directly with B."],["X · Y","Listen or change your view."],["LT · RT","Tuck your wings or extend your talons. At home LT watches the nest. On a perch RT feeds the young or releases prey."],["LB · RB","Approach a perch or return home."],["D-pad","Up cycles sounds, down adapts vision, left calls, right breaks off an approach."],["View · Menu","Open the map, or pause and open this guide."],["In this guide","Move with the D-pad or left stick. A selects, B goes back, LB and RB change page."]],Jh=[["Drag","Look around while perched. Pinch or scroll to zoom."],["Fly","Hold Fly or Flap to climb and release to glide."],["Steer","Drag on the left to steer in flight. Drag on the right to look."],["Listen","Tap Listen and cycle through calls and rustles. Tap the scene to follow a call or stoop."],["Dive","Drag all the way down on the left to tuck."],["Catch","Hold Talons as you reach the ring to catch prey. Steer upward with Talons held to flare."],["Nest","Return to feed the young. Tap Watch them grow for a closer look, or Field notes to compare mornings."]];function sa(s,t,e){return`<details ${e?"open":""}><summary>${s}</summary><dl class="keys">${t.map(([i,n])=>`<div><dt>${i}</dt><dd>${n}</dd></div>`).join("")}</dl></details>`}function Sy(s){return`${s.records.preview?'<button class="text-btn" data-manage="scenes">Back to playable scenes</button>':s.records.testBuild?'<a class="text-btn" href="./scenes/">Try playable scenes</a>':""}<p class="lead">Hunt at dusk, find a mate and raise two owlets until they can hunt on their own.</p>
 <button type="button" class="text-btn" data-invoke="lesson">${s.lesson.active?"End the hunting lesson":"Practice a hunt"}</button>
 <p>Wingbeats flush prey from ten metres away, so finish every approach in a glide. Once you launch toward a rustle, a ring as wide as your reach marks the animal and a small dot shows where your glide will touch down. Steer the dot onto the ring and hold your talons out as you arrive. Time slows while your feet are out near prey.</p>
 <p>Wind carries you sideways, and a steep bank costs lift. A silent drop from a branch reaches about three times its height. Farther than that, flap first and glide the last stretch.</p>
 ${s.touch?sa("Touch",Jh,!0):""}
 ${s.gamepad?sa("Gamepad",jh,!0):""}
 ${sa("Keyboard",by,!s.touch&&!s.gamepad)}
 <details><summary>Mouse</summary>
 <p>Drag to orbit the perched owl. Use the owl’s view or wide view to aim a launch. In flight, drag to steer or hold Alt and drag to look. Scroll to zoom. Right-click to listen. Click while listening to stoop toward the sound.</p>
 </details>
 ${s.touch?"":sa("Touch",Jh,!1)}
 ${s.gamepad?"":sa("Gamepad",jh,!1)}
 <details><summary>Finding a mate</summary>
 <p>Start with a hunt. Eat on the ground or on a perch. Long flights and long rests cost energy. You can turn away from mobbing crows or call to scatter them.</p>
 <p>When you hear a low hoot, call into the valley. Listen for the higher voice. Follow it to the fork of the nest tree and call there again. Wait for her answer.</p>
 <p>Choose Fly with her (F, gamepad B) to match her course, or launch and steer by hand. Stay close and match her pace. When she calls again, answer in flight and take the lead. A steady course lets her come alongside. Choose Match flight to rejoin after a separation. Once you’re a pair, return to the nest tree and rest together.</p></details>
 <details><summary>Raising the young</summary>
 <p>Your mate warms the clutch. Bring her a catch each night and rest until dawn. The eggs hatch on successive mornings. Watch her divide your catch between the chicks. Later, you’ll feed the young directly.</p>
 <p>Fill both circles before first light. Each catch goes to the hungrier owlet first. A small catch may only fill part of a circle. Surplus food stays in the nest. Young owls need more food as their wings develop.</p>
 <p>Watch the nest to see the next milestone. Once both young have eaten their share, rest until dawn from any perch. Compare mornings in Field notes. A lean night slows growth, and steady feeding restores condition.</p>
 <p>The owlets climb out onto branches, exercise their wings and try short flights. After they leave the tree, carry a catch and listen. Follow a begging call to the right perch. Release a vole or mouse there for an older fledgling to chase. Wait a few seconds to feed it directly. Practice helps it hunt independently. Later, stay quietly on its branch to watch it hunt wild prey.</p>
 <p>The valley clock takes four and a half minutes per hour. With faster growth, a full night of care stands in for about six days of development. Switch it off in Settings for one day at a time.</p></details>
 <details><summary>Calls and nest alarms</summary>
 <p>A harsh call, claws on bark, caws or an unfamiliar hoot can interrupt a rest. Fly home and stand guard. Calling from the tree can drive off an intruder sooner. A rival owl can hear you from farther away. If an owlet falls, stay close while it climbs back up.</p>
 <p>Ignoring an alarm can cost cached food or leave an owlet shaken and slow to feed. Wildlife encounters can be turned off in Settings. Listening quiets the surroundings and brings sounds ahead into focus. Adapted vision brightens the shadows and reveals eyeshine.</p></details>`}function wy(s){if(Tl(s.age)==="Independent")return"Dispersed";const t=Math.floor(s.behind);return[O1(s),s.strength>.75?"":G1(s),t?t+(t===1?" day":" days")+" behind":"On schedule"].filter(Boolean).join(" · ")}function Ty(s){if(s.brood.attended)return s.brood.satisfied?"Family fed":"Your mate is waiting";const t=s.brood.tonight,e=s.brood.loneDependent;return e>=0?(e?"Younger ":"Elder ")+Rr(t[e]):t.every(i=>i>=1)?"Both fed":t.map((i,n)=>(n?"Younger ":"Elder ")+Rr(i)).join(" · ")}function Ey(s,t){const e=s.world.brood,i=e.dawns,n={hatched:e.attended?e.hatched:void 0,ages:e.young.map(d=>d.age),strength:e.young.map(d=>d.strength)},a=[{hatched:e.clutch?0:void 0,ages:e.clutch?[0,0]:El,strength:[1,1]},...i,n],r=[e.clutch?"The clutch":"First evening",...i.map(d=>"Dawn "+d.night),"Today"],o=i.at(-1),c=o&&n.hatched===o.hatched&&n.ages.every((d,u)=>Math.abs(d-o.ages[u])<.035)?i.length:a.length-1,l=i.length?[e.mature?0:Math.max(0,c-1),c]:[c],h=document.createElement("div");h.className="album";for(const[d,u]of l.entries()){const f=document.createElement("figure");f.className="plate-study",f.innerHTML=`<canvas></canvas>
      <figcaption>${i.length?`<select aria-label="${d?"Right":"Left"} portrait">${r.map((x,_)=>`<option value="${_}">${x}</option>`).join("")}</select>`:"<b>Today</b>"}
      <span></span></figcaption>`;const p=f.querySelector("span"),v=f.querySelector("select"),g=f.querySelector("canvas"),m=x=>{const _=a[x],b=_.ages.map((M,T)=>(T?"Younger":"Elder")+" · "+(T>=(_.hatched??2)?"Egg":Math.floor(M)+" d"));p.textContent=b.join("   /   "),g.setAttribute("aria-label",r[x]+". "+b.join(". ")),s.portrait(g,_)};v&&(v.value=String(u),v.addEventListener("change",()=>m(Number(v.value)))),m(u),h.append(f)}t.append(h)}function Ay(s,t){const e=s.bird,i=s.brood,n=s.courtship;if(n)return`<p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  <h3>${pu(s)}</h3><p>${oy(s)}</p>
  <dl class="entries"><div><dt>Condition</dt><dd>${n.condition}</dd></div>
  <div><dt>Prey caught</dt><dd>${s.caught}</dd></div>
  <div><dt>Meals</dt><dd>${n.meals}</dd></div>
  <div><dt>Distance flown</dt><dd>${Math.round(e.travel)} m</dd></div>
  ${n.found?"<div><dt>Companion</dt><dd>"+(n.chapter==="paired"?"Your mate":"A female owl")+"</dd></div>":""}</dl>
  ${n.chapter==="paired"?'<h3>Replay</h3><div class="file-actions"><button type="button" data-film="river">'+sl.river+"</button></div>":""}
  <h3>Recent observations</h3><ol class="history"></ol>`;const a=i.dawns.at(-1),r=a?vu(a,i.dawns.at(-2)):null,o=i.young.map(u=>u.age),c=i.loneDependent,l=i.attended?"Hunt for your mate each night. She keeps the eggs warm and feeds each new chick.":i.mature?"Both owls now hunt on their own. The valley is still yours to fly.":(c<0?"Feed both owlets each night until they can hunt on their own. ":"Keep feeding the "+Ye[c]+" owlet each night. ")+Ar(Math.max(...o.filter(u=>u<ce))).next,h=s.journey?["river"]:[];i.clutch&&(h.push("opening"),i.hatched>0&&h.push("hatch"),i.hatched>1&&h.push("siblings"),i.attended||h.push("loss"));const d=mr(s);return`<div class="family-heading"><p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  ${s.home?'<button type="button" class="text-btn" data-invoke="watch">'+(t?"Look out over the valley":"Watch the nest")+"</button>":""}</div>
  <div id="portraits"></div>
  ${gu(o,i.clutch?.hatched)}
  <p class="forecast">${r&&a&&(!i.mature||a.ages.every(u=>u>=ce))?"<b>Dawn "+a.night+" · "+r.title+"</b> "+r.line:l}</p>
 <dl class="entries brood-record">${i.young.map((u,f)=>f>=i.hatched?`<div><dt>${f?"Second":"First"} egg<small>Nest tree</small></dt><dd>${f?"Incubating":"Pipping"}<small>Under your mate</small></dd></div>`:`<div><dt>${f?"Younger":"Elder"} · ${Tl(u.age)}<small>${u.age>=ce?"Independent":ne[i.sites[f]].name+" · "+Math.floor(u.age)+" days"}</small></dt><dd>${i.startled[f]?"Settling after an alarm":wy(u)}<small>${Ar(u.age).name}${i.catches[f]?" · "+i.catches[f]+" practice "+(i.catches[f]===1?"catch":"catches"):""}${i.wildMeals[f]?" · "+i.wildMeals[f]+" unaided":""}</small></dd></div>`).join("")}
 ${as(s.air.hour)&&!i.mature?`<div><dt>Tonight</dt><dd>${Ty(s)}</dd></div>`:""}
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
 ${h.length?'<h3>Replay</h3><div class="file-actions">'+h.map(u=>'<button type="button" data-film="'+u+'">'+sl[u]+"</button>").join("")+"</div>":""}
 <h3>Recent observations</h3><ol class="history"></ol>`}const Ry=[["guided","Guide hunting approaches"],["focus","Slow time during a strike"],["markers","Show the source of rustles and calls"],["hints","Show control hints"],["readout","Show flight readings"],["reduced","Reduce camera motion"],["invert","Invert pitch controls"]];function Cy(s){const t=s.prefs,e={auto:"Automatic",high:"High detail",balanced:"Balanced",low:"Performance"},i=(a,r)=>Object.entries(a).map(([o,c])=>`<option value="${o}" ${r===o?"selected":""}>${c}</option>`).join(""),n=(a,r)=>`<label class="option">${r}<input type="checkbox" name="${a}" ${t[a]?"checked":""}></label>`;return`<h3>Sound</h3>
 <label class="option">Volume<input aria-label="Volume" type="range" min="0" max="100" value="${Math.round(t.volume*100)}" name="volume"></label>
 ${n("music","Music at milestones")}
 ${n("muted","Mute")}
 <h3>Simulation</h3>
 <label class="option">Camera<select name="view">${i(Object.fromEntries(dr.map(a=>[a,Vd[a]])),t.view)}</select></label>
 <label class="option">Rendering<select name="quality">${i(e,t.quality)}</select></label>
 ${Ry.map(([a,r])=>n(a,r)).join("")}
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
 <p id="error" role="status"></p>`}class Py{constructor(t){this.s=t;const e=this.dialog;e.innerHTML=`<div class="spread">
    <div class="mast"><span id="site"></span><button class="resume" data-invoke="resume">Resume <svg width="20" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M1 8h19m-7-6 7 6-7 6" stroke="currentColor" stroke-width="1.4"/></svg></button></div>
    <nav>${My}</nav>
    <section class="page" tabindex="-1"></section>
    <div class="quick"><button data-invoke="call">Call</button><button data-invoke="wait">Wait</button><button data-invoke="weather">Weather</button><button data-invoke="night">Vision</button></div>
    <div class="pad-help" aria-hidden="true"><span><kbd>A</kbd>Select</span><span><kbd>B</kbd>Back</span><span><kbd>LB</kbd><kbd>RB</kbd>Page</span><span><kbd>Right stick</kbd>Scroll</span></div>
   </div>`,this.content=e.querySelector(".page");const i=()=>delete e.dataset.input;e.addEventListener("pointerdown",i),e.addEventListener("keydown",i),e.addEventListener("cancel",n=>{n.preventDefault(),this.s.action("resume")}),e.addEventListener("click",n=>{const a=n.target;if(a===e){this.s.action("resume");return}const r=a.closest("button")?.dataset;if(r)if(r.panel)this.show(r.panel);else if(r.film)t.replay(r.film);else if(r.invoke){const o=r.invoke;o==="resume"||o==="fullscreen"||t.action("resume"),t.action(o)}else r.manage==="export"?t.records.download(t.world,t.prefs):r.manage==="scenes"&&t.records.preview?location.reload():r.manage==="load"?this.file.click():r.manage==="new"?this.confirm({world:zn.solo(),prefs:t.prefs},!0):r.manage==="confirm"&&this.pending&&(t.restore(this.pending),this.pending=null,t.action("resume"))}),this.file.addEventListener("change",async()=>{const n=this.file.files?.[0];if(this.file.value="",!!n)try{if(n.size>128e3)throw Error();const a=nl(await n.text());e.open&&this.confirm(a,!1)}catch{const a=document.getElementById("error");a&&(a.textContent="Could not open this copy. Your current record is unchanged.")}}),e.addEventListener("input",n=>{const a=n.target;if(!(a instanceof HTMLInputElement||a instanceof HTMLSelectElement))return;const r=t.prefs;if(a.name==="volume")r.volume=Number(a.value)/100;else if(a.name==="quality")r.quality=a.value;else if(a.name==="view")r.view=a.value;else if(a instanceof HTMLInputElement&&a.type==="checkbox"&&a.name in r)Object.assign(r,{[a.name]:a.checked});else return;t.changed()}),document.addEventListener("fullscreenchange",()=>{this.dialog.open&&this.current==="settings"&&this.show("settings")})}s;dialog=document.querySelector("dialog");file=document.querySelector("#load");content;pending=null;current="guide";confirm(t,e){this.pending=t;const i=t.world;this.content.innerHTML=`<h2>${e?"Begin a new brood?":"Restore field record?"}</h2>
   <p>${e?"Start alone over the west meadow on the first evening.":"Day "+i.air.day+" · "+la(i.air.hour)+" · "+i.brood.served+" deliveries."} This will replace your current field record.</p><div class="file-actions"><button data-panel="settings">Cancel</button><button data-manage="export">Export current</button><button data-manage="confirm">${e?"Begin":"Restore"}</button></div>`,this.content.querySelector("button")?.focus()}show(t){const e=this.s,i=e.world,n=i.air;this.current=t,this.pending=null;const a=this.dialog,r=this.content,o=!a.open;if(a.dataset.page=t,a.querySelector("#site").textContent=Br(i.bird.x,i.bird.z)+" · "+la(n.hour)+" · "+Dl[n.weather]+" · "+wa(n.windFrom)+" "+n.windSpeed.toFixed(1)+" m/s",a.querySelectorAll("nav button").forEach(c=>c.setAttribute("aria-current",c.dataset.panel===t?"page":"false")),a.querySelector("[data-invoke=wait]").disabled=i.bird.flying,a.querySelector("[data-invoke=night]").textContent=i.vision?"Natural vision":"Night vision",r.innerHTML=t==="notes"?Ay(i,e.camera.watchingNest):t==="guide"?Sy(e):t==="settings"?Cy(e):"",t==="map"&&r.append(gy(i,c=>{e.action("resume"),e.world.go(ne[c])})),t==="notes"){i.courtship||Ey(e,r.querySelector("#portraits"));for(const c of i.entries){const l=document.createElement("li"),h=document.createElement("small");h.textContent="Day "+c.day+" · "+la(c.hour)+" · "+c.place,l.append(h,document.createTextNode(c.note)),r.querySelector(".history").append(l)}}r.scrollTop=0,o&&(e.gamepad?a.dataset.input="pad":delete a.dataset.input,a.showModal(),a.querySelector(".resume").focus())}close(){this.dialog.close(),this.pending=null}items(){return Array.from(this.dialog.querySelectorAll("button, select, input, summary")).filter(t=>!t.matches(":disabled, .landmark")&&t.getClientRects().length>0)}regain(){if(!this.dialog.open)return;const t=document.activeElement;(!t||t===document.body||!this.dialog.contains(t))&&this.dialog.querySelector("nav [aria-current=page]")?.focus()}navigate(t){const e=this.dialog;if(!e.open)return;if(e.dataset.input="pad",t==="back"){this.pending?(this.show("settings"),this.regain()):this.s.action("resume");return}if(t==="previous"||t==="next"){const a=Object.keys(xu),r=a.indexOf(this.current);this.show(a[(r+(t==="next"?1:a.length-1))%a.length]),e.querySelector("nav [aria-current=page]").focus();return}const i=this.items(),n=document.activeElement;t==="up"||t==="down"?this.step(i,t==="down"?1:-1):!n||!i.includes(n)?this.regain():t==="accept"?(n instanceof HTMLSelectElement?this.adjust(n,i,1):n instanceof HTMLInputElement&&n.type==="range"||n.click(),this.regain()):this.adjust(n,i,t==="right"?1:-1)}adjust(t,e,i){const n=()=>{t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))};if(t instanceof HTMLSelectElement){const a=t.options.length;t.selectedIndex=(t.selectedIndex+i+a)%a,n()}else if(t instanceof HTMLInputElement&&t.type==="range"){const a=Number(t.min||0),r=Number(t.max||100);t.value=String(j(Number(t.value)+i*(r-a)/20,a,r)),n()}else{const a=t.parentElement?.closest("nav, .quick, .file-actions, .coordinates");if(!a)return;const r=e.filter(c=>a.contains(c)),o=r[r.indexOf(t)+i];if(!o)return;a.matches("nav")&&this.show(o.dataset.panel),o.focus()}}step(t,e){const i=this.content,n=i.getBoundingClientRect(),a=f=>i.contains(f),r=f=>{const p=f.getBoundingClientRect();return p.bottom>n.top+1&&p.top<n.bottom-1},o=f=>f.closest("nav, .quick, .file-actions"),c=document.activeElement;let l=c?t.indexOf(c):-1;l>=0&&a(t[l])&&!r(t[l])&&(l=-1);let h;if(l>=0){const f=o(t[l]);let p=l+e;for(;f&&t[p]&&o(t[p])===f;)p+=e;h=t[p]}else{const f=p=>!!(i.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING);h=(e>0?t:[...t].reverse()).find(p=>{if(!a(p))return f(p)===e>0;const v=p.getBoundingClientRect();return e>0?v.bottom>n.top+1:v.top<n.bottom-1})}const d=h&&o(h);d&&(h=d.matches("nav")?d.querySelector("[aria-current=page]"):t.find(f=>o(f)===d));const u=e>0?i.scrollHeight-i.clientHeight-i.scrollTop:i.scrollTop;if((l<0||a(t[l]))&&u>2){const f=h&&a(h)?h.getBoundingClientRect():null;if((f?e>0?f.bottom-n.bottom:n.top-f.top:1/0)>n.height*.55){this.scroll(e*Math.min(u,n.height*.55));return}}h&&(h.focus({preventScroll:!0}),h.scrollIntoView({block:"nearest"}))}drift=0;scroll(t){if(!this.dialog.open)return;this.dialog.dataset.input="pad";const e=this.content;this.drift+=t;const i=Math.trunc(this.drift);this.drift-=i,e.scrollTop+=i;const n=document.activeElement;if(n&&n!==e&&e.contains(n)){const a=n.getBoundingClientRect(),r=e.getBoundingClientRect();(a.bottom<=r.top+1||a.top>=r.bottom-1)&&e.focus({preventScroll:!0})}}}async function Ly(s){const t=[...s.querySelectorAll("button[data-record]")];let e=0,i=!1;const n=r=>{const o=t.indexOf(document.activeElement);t[(o+r+t.length)%t.length].focus()};s.addEventListener("cancel",r=>r.preventDefault()),s.addEventListener("keydown",r=>{const o=r.key==="ArrowUp"||r.key==="ArrowLeft"?-1:r.key==="ArrowDown"||r.key==="ArrowRight"?1:0;o&&(r.preventDefault(),n(o))}),s.showModal();const a=await new Promise(r=>{let o=!1,c=!1;const l=()=>{let h;try{h=Array.from(navigator.getGamepads()).find(d=>d?.connected)}catch{return}if(h){const[d,u]=h.axes,f=h.buttons[12]?.pressed||h.buttons[14]?.pressed||d<-.6||u<-.6?-1:h.buttons[13]?.pressed||h.buttons[15]?.pressed||d>.6||u>.6?1:0;if(f&&!o&&n(f),o=!!f,h.buttons[0]?.pressed)c=!0;else if(c){i=!0;const p=t.find(v=>v===document.activeElement);r((p??t[0]).dataset.record);return}}else c=o=!1;e=requestAnimationFrame(l)};for(const h of t)h.addEventListener("click",()=>r(h.dataset.record));e=requestAnimationFrame(l)});return cancelAnimationFrame(e),s.close(),s.remove(),{selected:a,gamepad:i}}const qi=s=>"<kbd>"+s+"</kbd>";function Dy(s){const t=s.prefs.invert;if(s.touch)return{flap:"Flap",aim:"Put it on the ring by dragging on the left side of the screen: "+(t?"up":"down")+" brings it nearer, "+(t?"down":"up")+" carries it farther.",talons:"Talons",nearer:"Drag "+(t?"up":"down"),farther:"drag "+(t?"down":"up"),turn:"short drags left and right",others:"lift your other thumb"};if(s.gamepad)return{flap:qi("A"),aim:"Put it on the ring with the left stick: "+(t?"push forward":"pull back")+" to bring it nearer, "+(t?"pull back":"push forward")+" to carry it farther.",talons:qi("RT"),nearer:(t?"Push":"Pull")+" the stick "+(t?"forward":"back"),farther:t?"pull it back":"push it forward",turn:"small movements of the stick",others:"centre the stick"};const e=qi(t?"W":"S"),i=qi(t?"S":"W");return{flap:qi("Space"),aim:"Put it on the ring: "+qi("A")+" and "+qi("D")+" turn, "+e+" brings it nearer, "+i+" carries it farther.",talons:qi("E"),nearer:"Hold "+e,farther:"tap "+i,turn:"short taps of "+qi("A")+" and "+qi("D"),others:"let go of the other keys"}}class Iy{constructor(t){this.sim=t,this.root.addEventListener("click",e=>{const i=e.target.closest("button");i&&(i.blur(),t.engage(),t.action(i.dataset.act))})}sim;root=document.getElementById("coach");shade=document.getElementById("focus");veil=document.getElementById("veil");last="";dim=-1;cut(){this.veil.animate([{opacity:1},{opacity:1,offset:.2},{opacity:0}],{duration:520,easing:"ease-out"})}copy(t){const e=this.sim,i=e.world,n=e.lesson,a=e.gamepad,r=Dy(e),o=n.prey?Ge[n.prey.species].name.toLowerCase():"vole",c=a?"A":"Enter",l=["skip",a?"R3":"K","End lesson",!0],h=[["confirm",c,"Try again"],l],d="First hunt · Try again";switch(t){case"offer":return{step:"New to hunting?",title:"First hunt",text:"A short practice from this branch. Time stops at each decision until you make it.",acts:[a?["lesson","R3","Begin"]:["confirm","Enter","Begin"],["skip",a?"":"K","Not now",!0]]};case"listen":return{step:"First hunt · 1 of 4",title:"Listen",text:"You hunt by ear. Stay on the branch and listen for movement in the grass.",acts:[["listen",a?"X":"L","Listen"],l]};case"find":return{step:"First hunt · 2 of 4",title:"Find the rustle",text:"A "+o+" is feeding "+Math.round(n.distance)+" m out. The ring marks its last sound. Launch toward it.",acts:[["hunt",a?"B":"F","Launch"],l]};case"glide":return{step:"First hunt · 3 of 4",title:"Glide in silence",text:"Wingbeats are loud, so stay off "+r.flap+". The small dot shows where your glide will touch down. "+r.aim,acts:[["confirm",c,"Continue"],l]};case"talons":return{step:"First hunt · 4 of 4",title:"Talons",text:i.guided?"Hold "+r.talons+" and "+r.others+". With its feet out, the owl reaches for the ring itself"+(i.slow?", and time slows while it closes.":"."):"Hold "+r.talons+" and keep the dot on the ring. Your feet swing forward to reach"+(i.slow?", and time slows while they are out.":"."),acts:[["confirm",e.touch?"":a?"RT":"E","Talons out"],l]};case"caught":return i.courtship?{step:"First hunt · Complete",title:"Caught",text:"A "+o+" in your talons. Eat while you’re settled. Then listen for movement in the trees.",acts:[["use",a?"RT":"E","Eat"],["confirm","","Close",!0]]}:{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.brood.attended?" in your talons. Bring it to your mate at the nest.":" in your talons. Carry it home to feed the young. You can practice again from the field guide."),acts:[["home",a?"RB":"N","Return to nest"],["confirm","","Close",!0]]};case"flushed":return{step:d,title:"It heard you",text:"Wingbeats carry across the meadow. Once you launch, stay off "+r.flap+" and glide.",acts:h};case"late":return{step:d,title:"Talons came late",text:"You passed over it with your feet tucked. Hold "+r.talons+" before you arrive.",acts:h};case"high":return{step:d,title:"Too high",text:"Your feet passed above it. "+r.nearer+" until the dot sits on the ring before you arrive.",acts:h};case"wide":return{step:d,title:"Just wide",text:"You passed beside it. Line the dot up early with "+r.turn+".",acts:h};case"cover":return{step:d,title:"It slipped away",text:"It reached cover before you did. Launch soon after you hear it.",acts:h};case"flapped":return{step:d,title:"Too much wing",text:"Flapping carried you up and past it. Once you launch, stay off "+r.flap+" and let the glide bring you down.",acts:h};case"landed":return{step:d,title:"Down early",text:"You touched down before reaching it. Watch the dot: if it falls short of the ring, "+r.farther+" to stretch the glide.",acts:h};default:return{step:d,title:"Off the branch",text:"The practice starts from the perch, with a rustle to follow.",acts:h}}}update(){const t=this.sim,e=t.lesson,i=t.world,n=t.paused?null:e.card??(t.offering?"offer":null),a=t.paused?0:Math.max(i.focus*.85,e.held?.7:0);Math.abs(a-this.dim)>.004&&(this.dim=a,this.shade.style.opacity=a.toFixed(3));const r=n?[n,e.held,t.touch,t.gamepad,t.prefs.invert,i.guided,i.slow,e.prey?.species,n==="find"?Math.round(e.distance):0].join("/"):"";if(r===this.last||(this.last=r,this.root.hidden=!n,!n))return;const o=this.copy(n);this.root.classList.toggle("held",e.held),this.root.innerHTML=`<p class="step">${o.step}${e.held?"<b>Time held</b>":""}</p><h2>${o.title}</h2><p class="text">${o.text}</p><div class="acts">${o.acts.map(([c,l,h,d])=>`<button type="button" data-act="${c}"${d?' class="quiet"':""}>${t.touch||!l?"":qi(l)}<span>${h}</span></button>`).join("")}</div>`,this.root.getAnimations().forEach(c=>c.cancel()),t.prefs.reduced||this.root.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:320,easing:"ease-out"})}}const dn=document.getElementById("world"),Fs=document.getElementById("opening"),or=Fs.querySelector("#progress div"),Bo=()=>new Promise(s=>requestAnimationFrame(()=>s()));function Fl(s){const t=document.getElementById("problem");document.getElementById("progress").hidden=!0,Fs.hidden=!1,Fs.classList.remove("ready"),t.hidden=!1,t.textContent=s;const e=document.createElement("button");e.textContent="Try again",e.onclick=()=>location.reload(),t.append(e)}class Fy{constructor(t,e=new fu){this.habitat=t,this.records=e;const i=this.records.load(matchMedia("(prefers-reduced-motion: reduce)").matches);this.world=i.world,this.prefs=i.prefs,this.audio=new ny,this.records.preview&&this.audio.activate(),this.lesson=this.teach(),this.attach(),this.hud=new py(this),this.coach=new Iy(this),this.controls=new ry(this,dn),this.guide=new Py(this),this.cinema=new _y(this.audio,(n,a)=>{n||(this.world.finishScene(a),this.started=!0,this.save()),this.controls.clear(),this.camera.resetSession(),this.camera.mode=this.filmView,this.habitat.owl.resetPose(),this.last=0,this.hud.show(3),this.render(0),n?this.open("notes"):dn.focus({preventScroll:!0})},()=>this.prefs.muted||!this.prefs.volume),this.fit(),window.addEventListener("resize",()=>{cancelAnimationFrame(this.resizing),this.resizing=requestAnimationFrame(()=>{this.fit(),this.paused&&this.render(0)})}),document.addEventListener("visibilitychange",()=>{this.last=0,document.hidden?(this.cinema.running?this.audio.pause(!0):this.started&&!this.paused&&this.open("guide"),this.save()):this.cinema.running&&this.audio.pause(!1)}),window.addEventListener("pagehide",()=>this.save()),dn.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.save(),this.paused=!0,this.audio.pause(!0),Fl("The graphics device disconnected. Reload to continue from your last perch.")}),dn.addEventListener("webglcontextrestored",()=>location.reload()),this.world.pending&&this.startFilm(this.world.pending),this.cinema.running?this.project(0):this.render(0)}habitat;records;world;prefs;lesson;coach;cinema;suited=new Map;controls;guide;hud;audio;last=0;written=0;resizing=0;warned=!1;started=!1;fps=0;elapsed=0;frames=0;paused=!1;touch=matchMedia("(pointer: coarse)").matches;gamepad=!1;portrait(t,e){this.habitat.portrait(t,e)}get camera(){return this.habitat.camera}filmView="follow";replay(t){this.resume(),this.startFilm(t,!0)}startFilm(t,e=!1){if(this.prefs.reduced&&!e){this.world.finishScene(),this.save();return}e||this.save(),this.controls.clear(),this.filmView=this.camera.mode,this.camera.mode="follow",this.camera.resetSession(),this.habitat.owl.resetPose(),this.cinema.start(t,e,this.world),this.last=0}project(t){const e=this.cinema.running;if(document.hidden)return;const i=this.cinema.held?0:Math.min(.1,t);this.cinema.held||e.advance(i,this.audio),this.habitat.update(e.world,i,e.name==="river"?void 0:e),this.habitat.draw(e.world),this.audio.update(e.world,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.cinema.paint(),e.end&&this.cinema.end()}teach(){const t=new wx(this.world);return t.moved=()=>{this.camera.resetSession(),this.habitat.owl.resetPose(),this.coach.cut()},t.ended=()=>{this.prefs.coach=!1,this.save()},t}get offering(){const t=this.world,e=t.bird.perch;if(!this.prefs.coach||this.hud?.hidden||this.lesson.active||t.caught>0||!e||t.listening||t.carry||t.guide||t.air.skipping||this.camera.watchingNest||t.encounters.alert||!this.lesson.calm)return!1;let i=this.suited.get(e);return i===void 0&&this.suited.set(e,i=this.lesson.suits(e)),i}attach(){const t=this.world;t.brood.fast=this.prefs.fast,t.hints=this.prefs.hints,t.encounters.enabled=this.prefs.encounters,t.guided=this.prefs.guided,t.slow=this.prefs.focus,t.sound=e=>this.audio.emit(e,t),this.camera.reduced=this.prefs.reduced,this.camera.set(this.prefs.view,t)}fit(){this.habitat.resize(dn.clientWidth,dn.clientHeight,this.prefs.quality)}save(t=!1){!this.started&&!t||(this.records.store(this.world,this.prefs,t),this.written=performance.now())}open(t){this.paused=!0,this.controls.clear(),this.audio.pause(!0),this.hud.update(),this.coach.update(),this.save(),this.guide.show(t)}resume(){this.paused&&(this.guide.close(),this.paused=!1,this.last=0,this.controls.clear(),this.audio.pause(!1),this.hud.show(2.8),dn.focus({preventScroll:!0}))}navigate(t){this.paused&&this.guide.navigate(t)}scroll(t){this.paused&&this.guide.scroll(t)}engage(){this.started=!0,this.paused||this.audio.activate(),this.hud.show(2.7)}changed(){const t=this.prefs;this.camera.reduced=t.reduced,this.camera.mode!==t.view&&this.camera.set(t.view,this.world),this.world.brood.fast=t.fast,this.world.hints=t.hints,this.world.encounters.enabled=t.encounters,this.world.guided=t.guided,this.world.slow=t.focus,!t.guided&&this.world.guide?.to.kind==="hunt"&&this.world.abort(),t.quality!==this.habitat.quality&&this.fit(),this.save()}restore(t){this.world=t.world,this.prefs=t.prefs,this.lesson=this.teach(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.fit(),this.save(!0)}action(t){if(this.cinema?.running){(t==="confirm"||t==="takeoff"||t==="pause"||t==="skip")&&(this.audio.activate(),this.cinema.held&&t!=="pause"&&t!=="skip"?this.cinema.begin():this.cinema.end());return}if(t==="look"){this.hud.show(2.7);return}this.engage();const e=this.world,i=e.bird;if(t==="confirm"){if(this.paused||this.lesson.act(t))return;e.courtship&&e.carry&&!i.flying?t="use":e.courtship?.ready&&!e.listening?t="hunt":this.offering?t="lesson":t=e.listening?"hunt":"takeoff"}if(t==="skip"||t==="lesson"){if(this.paused)return;this.lesson.active?this.lesson.stop():t==="lesson"?this.lesson.begin():this.offering&&(this.prefs.coach=!1,this.save());return}if(t==="pause"||t==="resume"){this.paused?this.resume():t==="pause"&&this.open("guide");return}if(t==="guide"||t==="settings"||t==="map"||t==="notes"){this.paused&&t===this.guide.current?this.resume():this.open(t);return}if(t==="fullscreen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>e.say("Fullscreen is unavailable in this window"));return}if(!(this.paused||this.lesson.act(t)))switch(t){case"takeoff":case"flap":i.flying||e.courtship?.takeWing(e,!1)||(e.abort(),e.launch());break;case"release":(e.guide||e.courtship?.assisted)&&(e.abort(),e.say("Free flight",1.4));break;case"perch":e.go(e.perchAhead());break;case"home":e.go(Ot);break;case"feet":case"use":i.flying?e.strikeTime=.45:e.offer();break;case"hunt":e.hunt();break;case"listen":e.listen();break;case"next":case"previous":e.nextSound(t==="next"?1:-1);break;case"watch":e.home?(e.tendNest(),this.camera.watchNest(e),this.prefs.view=this.camera.mode):e.say("Return to the nest tree to watch the young");break;case"call":e.callOut();break;case"night":e.vision=!e.vision,e.say(e.vision?"Adapting to low light":"Natural vision",1.65);break;case"weather":e.air.change(),e.say(Dl[e.air.weather],2.1);break;case"wait":case"dusk":e.rest(t==="dusk");break;case"view":this.camera.cycle(e),this.prefs.view=this.camera.mode,e.say(Vd[this.camera.mode],1.5);break;case"instrument":this.prefs.readout=!this.prefs.readout;break;case"quiet":this.hud.hidden=!this.hud.hidden;break;case"sound":this.prefs.muted=!this.prefs.muted,e.say(this.prefs.muted?"Sound off":"Sound on",1.6);break}}render(t){const e=this.world;this.habitat.update(e,t),this.habitat.draw(e),this.audio.update(e,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.hud.update(),this.coach.update()}start(){this.hud.show(.5),this.tick(performance.now())}tick=t=>{const e=this.last===0?0:Math.max(0,(t-this.last)*.001);if(this.last=t,this.controls.poll(Math.min(e,.1)),!this.paused&&!this.cinema.running&&this.world.pending&&this.startFilm(this.world.pending),this.cinema.running)this.project(e);else if(!this.paused){this.lesson.update();const i=this.lesson.held?0:Math.min(e,.12)*this.world.tempo;this.habitat.timing(e),this.world.advance(i),this.render(i),this.elapsed+=e,this.frames++,this.elapsed>=1&&(this.fps=this.frames/this.elapsed,this.elapsed=0,this.frames=0),this.started&&t-this.written>7400&&this.save(),!this.warned&&this.started&&!this.audio.available&&(this.world.say("Audio unavailable · Visual rustles enabled"),this.prefs.markers=!0,this.warned=!0)}requestAnimationFrame(this.tick)};inspect(){const t=this.world,e=t.bird,i=this.camera.lens;return{scene:this.cinema.running?.name??null,sceneTime:this.cinema.running?.time??null,vigil:!!t.vigil,chapter:t.courtship?.chapter??(t.brood.attended?"brooding":t.brood.mature?"independence":"raising"),fullness:t.journey?.full??null,selfMeals:t.journey?.meals??null,assisted:t.courtship?.assisted??!1,followed:t.courtship?.followed??null,led:t.courtship?.led??null,wingmate:t.courtship?.found?[t.courtship.wingmate.x,t.courtship.wingmate.y,t.courtship.wingmate.z]:null,eggs:t.brood.empty?0:2-t.brood.hatched,mate:t.brood.attended||t.courtship?.chapter==="paired",mode:e.mode,position:[e.x,e.y,e.z],heading:e.heading,airspeed:e.speed,agl:e.agl,stamina:e.stamina,phase:t.air.phase,hour:t.air.hour,weather:t.air.weather,perch:e.perch?.name??null,carry:t.carry,caught:t.caught,delivered:t.brood.served,age:t.brood.young.map(n=>n.age),meals:t.brood.tonight.slice(),young:t.young.map(n=>({position:[n.x,n.y,n.z],spread:n.spread,site:t.brood.sites[n.i]})),nights:t.nights,encounter:t.courtship?.attack?"crows":t.encounters.alert?.kind??null,voice:t.signal?.label??null,practice:t.practice?.time??null,wildMeals:t.brood.wildMeals.slice(),skipping:t.air.skipping,watching:this.camera.watchingNest,approach:t.guide?.to.kind??null,view:this.camera.mode,fov:i.fov,eyes:[i.position.x,i.position.y,i.position.z],hearing:t.listening,signal:t.selected?.id??null,adapted:t.vision,paused:this.paused,audio:this.audio.active,muted:this.prefs.muted,call:t.calls,storage:this.records.local,readout:this.prefs.readout,lesson:this.lesson.stage,card:this.lesson.card,held:this.lesson.held,offer:this.offering,tempo:t.tempo,mark:t.mark?.id??null,talons:t.input.feet,tucked:t.input.tuck,scale:this.habitat.scale,fps:Math.round(this.fps)}}}async function Ny(){const s=dn.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!s){Fl("Noctua needs WebGL 2. Enable graphics acceleration in your browser or try a different device.");return}const t=new v1({canvas:dn,context:s,antialias:!1,powerPreference:"high-performance"});or.style.transform="scaleX(.08)";const e=await _1(c=>{or.style.transform="scaleX("+(.08+.59*c)+")"});await Bo();const i=new mx(t,e);or.style.transform="scaleX(.84)",await Bo();const n=document.querySelector("#moments"),a=n?await Ly(n):null,r=new Fy(i,new fu(a?.selected,document.documentElement.hasAttribute("data-test-build")));a?.gamepad&&(r.gamepad=!0,r.touch=!1),or.style.transform="scaleX(1)",await Bo(),r.start();const o=Object.freeze({inspect:()=>r.inspect()});Object.defineProperty(window,"noctua",{value:o}),Object.defineProperty(window,"nightfall",{value:o}),Fs.classList.add("ready"),window.setTimeout(()=>{Fs.classList.contains("ready")&&(Fs.hidden=!0)},800)}Ny().catch(s=>{console.error(s),Fl("The valley could not load. For offline play, open the complete Noctua.html file.")});
