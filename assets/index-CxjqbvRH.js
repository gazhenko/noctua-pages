const Ha="attached",lc="detached";const ln="srgb",Js="srgb-linear",Qs="linear",re="srgb";const Va="300 es";function cc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hc(){const i=ss("canvas");return i.style.display="block",i}const Wa={};function Xa(...i){const t="THREE."+i.shift();console.log(t,...i)}function gl(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=gl(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=gl(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xs(...i){const t=i.join(" ");t in Wa||(Wa[t]=!0,Dt(...i))}function uc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const dc={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vr=Math.PI/180,ea=180/Math.PI;function zi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function fc(i,t){return(i%t+t)%t}function xr(i,t,e){return(1-e)*i+e*t}function pc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ha(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mc(i,t){if(t.constructor===Float32Array)return i;const e=ha(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gc(i,t){if(t.constructor===Float32Array)return i;const e=ha(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Aa=class Aa{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Aa.prototype.isVector2=!0;let kt=Aa;class ki{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],f=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==p||h!==f){let g=l*u+c*p+h*f+d*v;g<0&&(u=-u,p=-p,f=-f,v=-v,g=-g);let m=1-o;if(g<.9995){const x=Math.acos(g),b=Math.sin(x);m=Math.sin(m*x)/b,o=Math.sin(o*x)/b,l=l*m+u*o,c=c*m+p*o,h=h*m+f*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+f*o,d=d*m+v*o;const x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],f=r[a+3];return t[e]=o*f+h*d+l*p-c*u,t[e+1]=l*f+h*u+c*d-o*p,t[e+2]=c*f+h*p+o*u-l*d,t[e+3]=h*f-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ra=class Ra{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mr.copy(this).projectOnVector(t),this.sub(Mr)}reflect(t){return this.sub(Mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ra.prototype.isVector3=!0;let B=Ra;const Mr=new B,qa=new ki,Ca=class Ca{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],f=n[8],v=s[0],g=s[3],m=s[6],x=s[1],b=s[4],M=s[7],w=s[2],T=s[5],_=s[8];return r[0]=a*v+o*x+l*w,r[3]=a*g+o*b+l*T,r[6]=a*m+o*M+l*_,r[1]=c*v+h*x+d*w,r[4]=c*g+h*b+d*T,r[7]=c*m+h*M+d*_,r[2]=u*v+p*x+f*w,r[5]=u*g+p*b+f*T,r[8]=u*m+p*M+f*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,f=e*d+n*u+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/f;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sr.makeScale(t,e)),this}rotate(t){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sr.makeRotation(-t)),this}translate(t,e){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ca.prototype.isMatrix3=!0;let Ut=Ca;const Sr=new Ut,Ya=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ka=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _c(){const i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Ya,fromXYZ:Ka,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Ya,fromXYZ:Ka,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const Kt=_c();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let di;class vc{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{di===void 0&&(di=ss("canvas")),di.width=t.width,di.height=t.height;const s=di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ss("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xc=0;class ua{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yr(s[a].image)):r.push(yr(s[a]))}else r=yr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}let Mc=0;const br=new B;class qe extends ui{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=qe.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=zi(),this.name="",this.source=new ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(br).x}get height(){return this.source.getSize(br).y}get depth(){return this.source.getSize(br).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=300;qe.DEFAULT_ANISOTROPY=1;const Pa=class Pa{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(p+1)/2,w=(m+1)/2,T=(h+u)/4,_=(d+v)/4,y=(f+g)/4;return b>M&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=_/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=y/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=y/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-f)*(g-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-f)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pa.prototype.isVector4=!0;let ae=Pa;class Sc extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends Sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _l extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yc extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const lr=class lr{constructor(t,e,n,s,r,a,o,l,c,h,d,u,p,f,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,p,f,v,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,p,f,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),a=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,p=a*d,f=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+f*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=f+p*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,f=c*h,v=c*d;e[0]=u+v*o,e[4]=f*o-p,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-f,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,f=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=f+p*o,e[1]=p+f*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,p=a*d,f=o*h,v=o*d;e[0]=l*h,e[4]=f*c-p,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=p*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=f*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*d+f,e[10]=u-v*d}else if(t.order==="XZY"){const u=a*l,p=a*c,f=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=p*d-f,e[2]=f*d-p,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bc,t,Ec)}lookAt(t,e,n){const s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Vn.crossVectors(n,rn),Vn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Vn.crossVectors(n,rn)),Vn.normalize(),ds.crossVectors(rn,Vn),s[0]=Vn.x,s[4]=ds.x,s[8]=rn.x,s[1]=Vn.y,s[5]=ds.y,s[9]=rn.y,s[2]=Vn.z,s[6]=ds.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],f=n[2],v=n[6],g=n[10],m=n[14],x=n[3],b=n[7],M=n[11],w=n[15],T=s[0],_=s[4],y=s[8],C=s[12],R=s[1],P=s[5],F=s[9],H=s[13],D=s[2],G=s[6],X=s[10],U=s[14],j=s[3],W=s[7],J=s[11],tt=s[15];return r[0]=a*T+o*R+l*D+c*j,r[4]=a*_+o*P+l*G+c*W,r[8]=a*y+o*F+l*X+c*J,r[12]=a*C+o*H+l*U+c*tt,r[1]=h*T+d*R+u*D+p*j,r[5]=h*_+d*P+u*G+p*W,r[9]=h*y+d*F+u*X+p*J,r[13]=h*C+d*H+u*U+p*tt,r[2]=f*T+v*R+g*D+m*j,r[6]=f*_+v*P+g*G+m*W,r[10]=f*y+v*F+g*X+m*J,r[14]=f*C+v*H+g*U+m*tt,r[3]=x*T+b*R+M*D+w*j,r[7]=x*_+b*P+M*G+w*W,r[11]=x*y+b*F+M*X+w*J,r[15]=x*C+b*H+M*U+w*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],f=t[3],v=t[7],g=t[11],m=t[15],x=l*p-c*u,b=o*p-c*d,M=o*u-l*d,w=a*p-c*h,T=a*u-l*h,_=a*d-o*h;return e*(v*x-g*b+m*M)-n*(f*x-g*w+m*T)+s*(f*b-v*w+m*_)-r*(f*M-v*T+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],f=t[12],v=t[13],g=t[14],m=t[15],x=e*o-n*a,b=e*l-s*a,M=e*c-r*a,w=n*l-s*o,T=n*c-r*o,_=s*c-r*l,y=h*v-d*f,C=h*g-u*f,R=h*m-p*f,P=d*g-u*v,F=d*m-p*v,H=u*m-p*g,D=x*H-b*F+M*P+w*R-T*C+_*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/D;return t[0]=(o*H-l*F+c*P)*G,t[1]=(s*F-n*H-r*P)*G,t[2]=(v*_-g*T+m*w)*G,t[3]=(u*T-d*_-p*w)*G,t[4]=(l*R-a*H-c*C)*G,t[5]=(e*H-s*R+r*C)*G,t[6]=(g*M-f*_-m*b)*G,t[7]=(h*_-u*M+p*b)*G,t[8]=(a*F-o*R+c*y)*G,t[9]=(n*R-e*F-r*y)*G,t[10]=(f*T-v*M+m*x)*G,t[11]=(d*M-h*T-p*x)*G,t[12]=(o*C-a*P-l*y)*G,t[13]=(e*P-n*C+s*y)*G,t[14]=(v*b-f*w-g*x)*G,t[15]=(h*w-d*b+u*x)*G,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,f=r*d,v=a*h,g=a*d,m=o*d,x=l*c,b=l*h,M=l*d,w=n.x,T=n.y,_=n.z;return s[0]=(1-(v+m))*w,s[1]=(p+M)*w,s[2]=(f-b)*w,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(u+m))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(f+b)*_,s[9]=(g-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fi.set(s[0],s[1],s[2]).length();const o=fi.set(s[4],s[5],s[6]).length(),l=fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);const c=1/a,h=1/o,d=1/l;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=2e3,l=!1){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===2e3)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===2001)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=2e3,l=!1){const c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s);let f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===2e3)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===2001)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lr.prototype.isMatrix4=!0;let It=lr;const fi=new B,mn=new It,bc=new B(0,0,0),Ec=new B(1,1,1),Vn=new B,ds=new B,rn=new B,$a=new It,Za=new ki;class wn{constructor(t=0,e=0,n=0,s=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $a.makeRotationFromQuaternion(t),this.setFromRotationMatrix($a,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Za.setFromEuler(this),this.setFromQuaternion(Za,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class vl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tc=0;const Ja=new B,pi=new ki,Cn=new It,fs=new B,Vi=new B,wc=new B,Ac=new ki,Qa=new B(1,0,0),ja=new B(0,1,0),to=new B(0,0,1),eo={type:"added"},Rc={type:"removed"},mi={type:"childadded",child:null},Er={type:"childremoved",child:null};class ye extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new B,e=new wn,n=new ki,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new Ut}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(Qa,t)}rotateY(t){return this.rotateOnAxis(ja,t)}rotateZ(t){return this.rotateOnAxis(to,t)}translateOnAxis(t,e){return Ja.copy(t).applyQuaternion(this.quaternion),this.position.add(Ja.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qa,t)}translateY(t){return this.translateOnAxis(ja,t)}translateZ(t){return this.translateOnAxis(to,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fs.copy(t):fs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Vi,fs,this.up):Cn.lookAt(fs,Vi,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),pi.setFromRotationMatrix(Cn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(eo),mi.child=t,this.dispatchEvent(mi),mi.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rc),Er.child=t,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(eo),mi.child=t,this.dispatchEvent(mi),mi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,wc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,Ac,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),f=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ye.DEFAULT_UP=new B(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Un extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cc={type:"move"};class Tr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cc)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function wr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=fc(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wr(a,r,t+1/3),this.g=wr(a,r,t),this.b=wr(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=xl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Kt.workingToColorSpace(He.copy(this),t),Math.round($t(He.r*255,0,255))*65536+Math.round($t(He.g*255,0,255))*256+Math.round($t(He.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(He.copy(this),e);const n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=ln){Kt.workingToColorSpace(He.copy(this),t);const e=He.r,n=He.g,s=He.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(ps);const n=xr(Wn.h,ps.h,e),s=xr(Wn.s,ps.s,e),r=xr(Wn.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Ot;Ot.NAMES=xl;class da{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new da(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cr extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const gn=new B,Pn=new B,Ar=new B,Ln=new B,gi=new B,_i=new B,no=new B,Rr=new B,Cr=new B,Pr=new B,Lr=new ae,Dr=new ae,Ir=new ae;class xn{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Pn.subVectors(n,e),Ar.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Pn),l=gn.dot(Ar),c=Pn.dot(Pn),h=Pn.dot(Ar),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(a,Ln.y),l.addScaledVector(o,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lr.setScalar(0),Dr.setScalar(0),Ir.setScalar(0),Lr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),Ir.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lr,r.x),a.addScaledVector(Dr,r.y),a.addScaledVector(Ir,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Pn.subVectors(t,e),gn.cross(Pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),gn.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;gi.subVectors(s,n),_i.subVectors(r,n),Rr.subVectors(t,n);const l=gi.dot(Rr),c=_i.dot(Rr);if(l<=0&&c<=0)return e.copy(n);Cr.subVectors(t,s);const h=gi.dot(Cr),d=_i.dot(Cr);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gi,a);Pr.subVectors(t,r);const p=gi.dot(Pr),f=_i.dot(Pr);if(f>=0&&p<=f)return e.copy(r);const v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(_i,o);const g=h*f-p*d;if(g<=0&&d-h>=0&&p-f>=0)return no.subVectors(r,s),o=(d-h)/(d-h+(p-f)),e.copy(s).addScaledVector(no,o);const m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(gi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Qn{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ms.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)),ms.applyMatrix4(t.matrixWorld),this.union(ms)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),gs.subVectors(this.max,Wi),vi.subVectors(t.a,Wi),xi.subVectors(t.b,Wi),Mi.subVectors(t.c,Wi),Xn.subVectors(xi,vi),qn.subVectors(Mi,xi),si.subVectors(vi,Mi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-si.z,si.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,si.z,0,-si.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-si.y,si.x,0];return!Nr(e,vi,xi,Mi,gs)||(e=[1,0,0,0,1,0,0,0,1],!Nr(e,vi,xi,Mi,gs))?!1:(_s.crossVectors(Xn,qn),e=[_s.x,_s.y,_s.z],Nr(e,vi,xi,Mi,gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Dn=[new B,new B,new B,new B,new B,new B,new B,new B],_n=new B,ms=new Qn,vi=new B,xi=new B,Mi=new B,Xn=new B,qn=new B,si=new B,Wi=new B,gs=new B,_s=new B,ri=new B;function Nr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ri.fromArray(i,r);const o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Se=new B,vs=new kt;let Pc=0;class je extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?ha(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vs.fromBufferAttribute(this,e),vs.applyMatrix3(t),this.setXY(e,vs.x,vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mc(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):gc(t,this.array)}}class Ml extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sl extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Lc=new Qn,Xi=new B,Fr=new B;class kn{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Lc.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(Fr)),this.expandByPoint(Xi.copy(t.center).sub(Fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Dc=0;const hn=new It,Ur=new ye,Si=new B,an=new Qn,qi=new Qn,De=new B;class Be extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dc++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cc(t)?Sl:Ml)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Ur.lookAt(t),Ur.updateMatrix(),this.applyMatrix4(Ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];qi.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(an.min,qi.min),an.expandByPoint(De),De.addVectors(an.max,qi.max),an.expandByPoint(De)):(an.expandByPoint(qi.min),an.expandByPoint(qi.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)De.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(t,c),De.add(Si)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new B,l[C]=new B;const h=new B,d=new B,u=new B,p=new kt,f=new kt,v=new kt,g=new B,m=new B;function x(C,R,P){c[C]=c[R]=c[P]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,R),v.fromBufferAttribute(r,P),d.sub(h),u.sub(h),f.sub(p),v.sub(p);const F=1/(f.x*v.y-v.x*f.y);isFinite(F)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(F),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(F),o[C].add(g),o[R].add(g),o[P].add(g),l[C].add(m),l[R].add(m),l[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,R=b.length;C<R;++C){const P=b[C],F=P.start,H=P.count;for(let D=F,G=F+H;D<G;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new B,w=new B,T=new B,_=new B;function y(C){T.fromBufferAttribute(s,C),_.copy(T);const R=o[C];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(_,R);const F=w.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,F)}for(let C=0,R=n.count;C<R;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){const f=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,f=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)u[f++]=c[p++]}return new je(u,h,d)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Br=new B,Ic=new B,Nc=new Ut;class Kn{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Br.subVectors(n,e).cross(Ic.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Br),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nc.getNormalMatrix(t),s=this.coplanarPoint(Br).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Fc=0;class jn extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fc++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const In=new B,Or=new B,xs=new B,Ms=new B;class hr{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Or.copy(t).add(e).multiplyScalar(.5),xs.copy(e).sub(t).normalize(),Ms.copy(this.origin).sub(Or);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xs),o=Ms.dot(this.direction),l=-Ms.dot(xs),c=Ms.lengthSq(),h=Math.abs(1-a*a);let d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){const v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Or).addScaledVector(xs,u),p}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,p=t.z-a.z,f=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,x=n.y-a.y,b=n.z-a.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h);let _,y,C,R,P,F,H,D,G,X,U,j;if(M>=w&&M>=T?(C=l,F=d,G=f,j=m,l>=0?(_=c,y=h,R=u,P=p,H=v,D=g,X=x,U=b):(_=h,y=c,R=p,P=u,H=g,D=v,X=b,U=x)):w>=T?(C=c,F=u,G=v,j=x,c>=0?(_=h,y=l,R=p,P=d,H=g,D=f,X=b,U=m):(_=l,y=h,R=d,P=p,H=f,D=g,X=m,U=b)):(C=h,F=p,G=g,j=b,h>=0?(_=l,y=c,R=d,P=u,H=f,D=v,X=m,U=x):(_=c,y=l,R=u,P=d,H=v,D=f,X=x,U=m)),C===0)return null;const W=_/C,J=y/C,tt=1/C,Mt=R-W*F,Pt=P-J*F,K=H-W*G,mt=D-J*G,St=X-W*j,bt=U-J*j,_t=St*mt-bt*K,Nt=Mt*bt-Pt*St,pe=K*Pt-mt*Mt;if(s){if(_t<0||Nt<0||pe<0)return null}else if((_t<0||Nt<0||pe<0)&&(_t>0||Nt>0||pe>0))return null;const Rt=_t+Nt+pe;if(Rt===0)return null;const Qt=tt*(_t*F+Nt*G+pe*j);return(Rt>0?Qt<0:Qt>0)?null:this.at(Qt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Uc extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const io=new It,ai=new hr,Ss=new kn,so=new B,ys=new B,bs=new B,Es=new B,zr=new B,Ts=new B,ro=new B,ws=new B;class be extends ye{constructor(t=new Be,e=new Uc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ts.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(zr.fromBufferAttribute(d,t),a?Ts.addScaledVector(zr,h):Ts.addScaledVector(zr.sub(e),h))}e.add(Ts)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(Ss.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Ss,so)===null||ai.origin.distanceToSquared(so)>(t.far-t.near)**2))&&(io.copy(r).invert(),ai.copy(t.ray).applyMatrix4(io),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){const g=u[f],m=a[g.materialIndex],x=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,w=b;M<w;M+=3){const T=o.getX(M),_=o.getX(M+1),y=o.getX(M+2);s=As(this,m,t,n,c,h,d,T,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=f,m=v;g<m;g+=3){const x=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=As(this,a,t,n,c,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){const g=u[f],m=a[g.materialIndex],x=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,w=b;M<w;M+=3){const T=M,_=M+1,y=M+2;s=As(this,m,t,n,c,h,d,T,_,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=f,m=v;g<m;g+=3){const x=g,b=g+1,M=g+2;s=As(this,a,t,n,c,h,d,x,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Bc(i,t,e,n,s,r,a,o){let l;if(t.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===0,o),l===null)return null;ws.copy(o),ws.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ws);return c<e.near||c>e.far?null:{distance:c,point:ws.clone(),object:i}}function As(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ys),i.getVertexPosition(l,bs),i.getVertexPosition(c,Es);const h=Bc(i,t,e,n,ys,bs,Es,ro);if(h){const d=new B;xn.getBarycoord(ro,ys,bs,Es,d),s&&(h.uv=xn.getInterpolatedAttribute(s,o,l,c,d,new kt)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,d,new kt)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new B,materialIndex:0};xn.getNormal(ys,bs,Es,u.normal),h.face=u,h.barycoord=d}return h}const Yi=new ae,ao=new ae,oo=new ae,Oc=new ae,lo=new It,Rs=new B,kr=new kn,co=new It,Gr=new hr;class zc extends be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ha,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rs),this.boundingBox.expandByPoint(Rs)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rs),this.boundingSphere.expandByPoint(Rs)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(s),t.ray.intersectsSphere(kr)!==!1&&(co.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(co),!(this.boundingBox!==null&&Gr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Gr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ha?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lc?this.bindMatrixInverse.copy(this.bindMatrix).invert():Dt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;ao.fromBufferAttribute(s.attributes.skinIndex,t),oo.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Yi.copy(e),e.set(0,0,0,0)):(Yi.set(e.x,e.y,e.z,1),e.set(0,0,0)),Yi.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=oo.getComponent(r);if(a!==0){const o=ao.getComponent(r);lo.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Oc.copy(Yi).applyMatrix4(lo),a)}}return e.isVector4&&(e.w=Yi.w),e.applyMatrix4(this.bindMatrixInverse)}}class yl extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ur extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ho=new It,kc=new It;class fa{constructor(t=[],e=[]){this.uuid=zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Dt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:kc;ho.multiplyMatrices(o,e[r]),ho.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new fa(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ur(e,t,t,1023,1015);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let a=e[r];a===void 0&&(Dt("Skeleton: No bone found with UUID:",r),a=new yl),this.bones.push(a),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const a=e[s];t.bones.push(a.uuid);const o=n[s];t.boneInverses.push(o.toArray())}return t}}class js extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yi=new It,uo=new It,Cs=[],fo=new Qn,Gc=new It,Ki=new be,$i=new kn;class Pi extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gc)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),fo.copy(t.boundingBox).applyMatrix4(yi),this.boundingBox.union(fo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),$i.copy(t.boundingSphere).applyMatrix4(yi),this.boundingSphere.union($i)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ki.geometry=this.geometry,Ki.material=this.material,Ki.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$i.copy(this.boundingSphere),$i.applyMatrix4(n),t.ray.intersectsSphere($i)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yi),uo.multiplyMatrices(n,yi),Ki.matrixWorld=uo,Ki.raycast(t,Cs);for(let a=0,o=Cs.length;a<o;a++){const l=Cs[a];l.instanceId=r,l.object=this,e.push(l)}Cs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oi=new kn,Hc=new kt(.5,.5),Ps=new B;class rs{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],f=r[8],v=r[9],g=r[10],m=r[11],x=r[12],b=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,m-f,w-x).normalize(),s[1].setComponents(c+a,p+h,m+f,w+x).normalize(),s[2].setComponents(c+o,p+d,m+v,w+b).normalize(),s[3].setComponents(c-o,p-d,m-v,w-b).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,p-u,m-g,w-M).normalize();else if(s[4].setComponents(c-l,p-u,m-g,w-M).normalize(),e===2e3)s[5].setComponents(c+l,p+u,m+g,w+M).normalize();else if(e===2001)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);const e=Hc.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ps.x=s.normal.x>0?t.max.x:t.min.x,Ps.y=s.normal.y>0?t.max.y:t.min.y,Ps.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const po=new It;class pa{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];po.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(po,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new pa().copy(this)}}class Vc extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const tr=new B,er=new B,mo=new It,Zi=new hr,Ls=new kn,Hr=new B,go=new B;class Wc extends ye{constructor(t=new Be,e=new Vc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)tr.fromBufferAttribute(e,s-1),er.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=tr.distanceTo(er);t.setAttribute("lineDistance",new ue(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),Ls.radius+=r,t.ray.intersectsSphere(Ls)===!1)return;mo.copy(s).invert(),Zi.copy(t.ray).applyMatrix4(mo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let v=p,g=f-1;v<g;v+=c){const m=h.getX(v),x=h.getX(v+1),b=Ds(this,t,Zi,l,m,x,v);b&&e.push(b)}if(this.isLineLoop){const v=h.getX(f-1),g=h.getX(p),m=Ds(this,t,Zi,l,v,g,f-1);m&&e.push(m)}}else{const p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let v=p,g=f-1;v<g;v+=c){const m=Ds(this,t,Zi,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Ds(this,t,Zi,l,f-1,p,f-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ds(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(tr.fromBufferAttribute(o,s),er.fromBufferAttribute(o,r),e.distanceSqToSegment(tr,er,Hr,go)>n)return;Hr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Hr);if(!(c<t.near||c>t.far))return{distance:c,point:go.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const _o=new B,vo=new B;class Xc extends Wc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_o.fromBufferAttribute(e,s),vo.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_o.distanceTo(vo);t.setAttribute("lineDistance",new ue(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qc extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const xo=new It,na=new hr,Is=new kn,Ns=new B;class Yc extends ye{constructor(t=new Be,e=new qc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Is.copy(n.boundingSphere),Is.applyMatrix4(s),Is.radius+=r,t.ray.intersectsSphere(Is)===!1)return;xo.copy(s).invert(),na.copy(t.ray).applyMatrix4(xo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=u,v=p;f<v;f++){const g=c.getX(f);Ns.fromBufferAttribute(d,g),Mo(Ns,g,l,s,t,e,this)}}else{const u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let f=u,v=p;f<v;f++)Ns.fromBufferAttribute(d,f),Mo(Ns,f,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Mo(i,t,e,n,s,r,a){const o=na.distanceSqToPoint(i);if(o<e){const l=new B;na.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class bl extends qe{constructor(t=[],e=301,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class li extends qe{constructor(t,e,n=1014,s,r,a,o=1003,l=1003,c,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class El extends li{constructor(t,e=1014,n=301,s,r,a=1003,o=1003,l,c=1026){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Tl extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ci extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;f("z","y","x",-1,-1,n,e,t,a,r,0),f("z","y","x",1,-1,n,e,-t,a,r,1),f("x","z","y",1,1,t,n,e,s,a,2),f("x","z","y",1,-1,t,n,-e,s,a,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(d,2));function f(v,g,m,x,b,M,w,T,_,y,C){const R=M/_,P=w/y,F=M/2,H=w/2,D=T/2,G=_+1,X=y+1;let U=0,j=0;const W=new B;for(let J=0;J<X;J++){const tt=J*P-H;for(let Mt=0;Mt<G;Mt++){const Pt=Mt*R-F;W[v]=Pt*x,W[g]=tt*b,W[m]=D,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(Mt/_),d.push(1-J/y),U+=1}}for(let J=0;J<y;J++)for(let tt=0;tt<_;tt++){const Mt=u+tt+G*J,Pt=u+tt+G*(J+1),K=u+(tt+1)+G*(J+1),mt=u+(tt+1)+G*J;l.push(Mt,Pt,mt),l.push(Pt,K,mt),j+=6}o.addGroup(p,j,C),p+=j,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ma extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new B,M=new B,w=new B;for(let T=0;T<e.length;T+=3)p(e[T+0],b),p(e[T+1],M),p(e[T+2],w),l(b,M,w,x)}function l(x,b,M,w){const T=w+1,_=[];for(let y=0;y<=T;y++){_[y]=[];const C=x.clone().lerp(M,y/T),R=b.clone().lerp(M,y/T),P=T-y;for(let F=0;F<=P;F++)F===0&&y===T?_[y][F]=C:_[y][F]=C.clone().lerp(R,F/P)}for(let y=0;y<T;y++)for(let C=0;C<2*(T-y)-1;C++){const R=Math.floor(C/2);C%2===0?(u(_[y][R+1]),u(_[y+1][R]),u(_[y][R])):(u(_[y][R+1]),u(_[y+1][R+1]),u(_[y+1][R]))}}function c(x){const b=new B;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const x=new B;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const M=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;a.push(M,1-w)}f(),d()}function d(){for(let x=0;x<a.length;x+=6){const b=a[x+0],M=a[x+2],w=a[x+4],T=Math.max(b,M,w),_=Math.min(b,M,w);T>.9&&_<.1&&(b<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function p(x,b){const M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function f(){const x=new B,b=new B,M=new B,w=new B,T=new kt,_=new kt,y=new kt;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),T.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),w.copy(x).add(b).add(M).divideScalar(3);const P=g(w);v(T,R+0,x,P),v(_,R+2,b,P),v(y,R+4,M,P)}}function v(x,b,M,w){w<0&&x.x===1&&(a[b]=x.x-1),M.x===0&&M.z===0&&(a[b]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.vertices,t.indices,t.radius,t.detail)}}class ga extends ma{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ga(t.radius,t.detail)}}class ti extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,p=[],f=[],v=[],g=[];for(let m=0;m<h;m++){const x=m*u-a;for(let b=0;b<c;b++){const M=b*d-r;f.push(M,-x,0),v.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const b=x+c*m,M=x+c*(m+1),w=x+1+c*(m+1),T=x+1+c*m;p.push(b,M,T),p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class dr extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new B,u=new B,p=[],f=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],b=m/n,M=a+b*o,w=t*Math.cos(M),T=Math.sqrt(t*t-w*w);let _=0;m===0&&a===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let y=0;y<=e;y++){const C=y/e,R=s+C*r;d.x=-T*Math.cos(R),d.y=w,d.z=T*Math.sin(R),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(C+_,1-b),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const b=h[m][x+1],M=h[m][x],w=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&p.push(b,M,T),(m!==n-1||l<Math.PI)&&p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Ni(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(So(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(So(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Ni(i[e]);for(const s in n)t[s]=n[s]}return t}function So(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kc(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Al={clone:Ni,merge:Ze};var $c=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$c,this.fragmentShader=Zc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Kc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Jc extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Rl extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zn extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qc extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class jc extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(yo(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!yo(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yo(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class th{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const eh=new th;class _a{constructor(t){this.manager=t!==void 0?t:eh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}_a.DEFAULT_MATERIAL_NAME="__DEFAULT";const bi=new WeakMap;class nh extends _a{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Vr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=bi.get(a);d===void 0&&(d=[],bi.set(a,d)),d.push({onLoad:e,onError:s})}return a}const o=ss("img");function l(){h(),e&&e(this);const d=bi.get(this)||[];for(let u=0;u<d.length;u++){const p=d[u];p.onLoad&&p.onLoad(this)}bi.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Vr.remove(`image:${t}`);const u=bi.get(this)||[];for(let p=0;p<u.length;p++){const f=u[p];f.onError&&f.onError(d)}bi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Vr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class ih extends _a{constructor(t){super(t)}load(t,e,n,s){const r=new qe,a=new nh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Cl extends ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class va extends Cl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Wr=new It,bo=new B,Eo=new B;class sh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;bo.setFromMatrixPosition(t.matrixWorld),e.position.copy(bo),Eo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eo),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Wr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Wr,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fs=new B,Us=new ki,Sn=new B;let Pl=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fs,Us,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fs,Us,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fs,Us,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fs,Us,Sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Yn=new B,To=new kt,wo=new kt;class un extends Pl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,To,wo),e.subVectors(wo,To)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ls extends Pl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rh extends sh{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nr extends Cl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class ah extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ei=-90,Ti=1;class ia extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(Ei,Ti,t,e);s.layers=this.layers,this.add(s);const r=new un(Ei,Ti,t,e);r.layers=this.layers,this.add(r);const a=new un(Ei,Ti,t,e);a.layers=this.layers,this.add(a);const o=new un(Ei,Ti,t,e);o.layers=this.layers,this.add(o);const l=new un(Ei,Ti,t,e);l.layers=this.layers,this.add(l);const c=new un(Ei,Ti,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class oh extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function Ao(i,t,e,n){const s=lh(n);switch(e){case 1021:return i*t;case 1028:return i*t/s.components*s.byteLength;case 1029:return i*t/s.components*s.byteLength;case 1030:return i*t*2/s.components*s.byteLength;case 1031:return i*t*2/s.components*s.byteLength;case 1022:return i*t*3/s.components*s.byteLength;case 1023:return i*t*4/s.components*s.byteLength;case 1033:return i*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lh(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ll(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ch(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){const f=d[u],v=d[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){const v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uh=`#ifdef USE_ALPHAHASH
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
#endif`,dh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ph=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gh=`#ifdef USE_AOMAP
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
#endif`,_h=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vh=`#ifdef USE_BATCHING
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
#endif`,xh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bh=`#ifdef USE_IRIDESCENCE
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
#endif`,Eh=`#ifdef USE_BUMPMAP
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
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ch=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ph=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ih=`#define PI 3.141592653589793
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
} // validated`,Nh=`vec3 transformedNormal = objectNormal;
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
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Oh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zh="gl_FragColor = linearToOutputTexel( gl_FragColor );",kh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gh=`#ifdef USE_ENVMAP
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
#endif`,Hh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$h=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zh=`#ifdef USE_GRADIENTMAP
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
}`,Jh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eu=`#ifdef USE_ENVMAP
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
#endif`,nu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,su=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,au=`PhysicalMaterial material;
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
#endif`,ou=`uniform sampler2D dfgLUT;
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
}`,lu=`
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
#endif`,cu=`#if defined( RE_IndirectDiffuse )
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
#endif`,hu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,du=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_u=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xu=`#if defined( USE_POINTS_UV )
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
#endif`,Mu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Su=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tu=`#ifdef USE_MORPHTARGETS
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
#endif`,wu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ru=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Du=`#ifdef USE_NORMALMAP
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
#endif`,Iu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ou=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ku=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ku=`float getShadowMask() {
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
}`,$u=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zu=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qu=`#ifdef USE_SKINNING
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
#endif`,ju=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ed=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,id=`#ifdef USE_TRANSMISSION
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
#endif`,sd=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hd=`uniform sampler2D t2D;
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
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dd=`uniform float backgroundBlurriness;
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,md=`#include <common>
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
}`,gd=`#if DEPTH_PACKING == 3200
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
}`,_d=`#define DISTANCE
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
}`,vd=`#define DISTANCE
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
}`,xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Md=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sd=`uniform float scale;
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
}`,yd=`uniform vec3 diffuse;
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
}`,bd=`#include <common>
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
}`,Ed=`uniform vec3 diffuse;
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
}`,Td=`#define LAMBERT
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
}`,wd=`#define LAMBERT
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
}`,Ad=`#define MATCAP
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
}`,Rd=`#define MATCAP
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
}`,Cd=`#define NORMAL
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
}`,Pd=`#define NORMAL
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
}`,Ld=`#define PHONG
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
}`,Dd=`#define PHONG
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
}`,Id=`#define STANDARD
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
}`,Nd=`#define STANDARD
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
}`,Fd=`#define TOON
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
}`,Ud=`#define TOON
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
}`,Bd=`uniform float size;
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
}`,Od=`uniform vec3 diffuse;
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
}`,zd=`#include <common>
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
}`,kd=`uniform vec3 color;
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
}`,Gd=`uniform float rotation;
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:hh,alphahash_pars_fragment:uh,alphamap_fragment:dh,alphamap_pars_fragment:fh,alphatest_fragment:ph,alphatest_pars_fragment:mh,aomap_fragment:gh,aomap_pars_fragment:_h,batching_pars_vertex:vh,batching_vertex:xh,begin_vertex:Mh,beginnormal_vertex:Sh,bsdfs:yh,iridescence_fragment:bh,bumpmap_pars_fragment:Eh,clipping_planes_fragment:Th,clipping_planes_pars_fragment:wh,clipping_planes_pars_vertex:Ah,clipping_planes_vertex:Rh,color_fragment:Ch,color_pars_fragment:Ph,color_pars_vertex:Lh,color_vertex:Dh,common:Ih,defaultnormal_vertex:Nh,displacementmap_pars_vertex:Fh,displacementmap_vertex:Uh,emissivemap_fragment:Bh,emissivemap_pars_fragment:Oh,colorspace_fragment:zh,colorspace_pars_fragment:kh,envmap_fragment:Gh,envmap_common_pars_fragment:Hh,envmap_pars_fragment:Vh,envmap_pars_vertex:Wh,envmap_physical_pars_fragment:eu,envmap_vertex:Xh,fog_vertex:qh,fog_pars_vertex:Yh,fog_fragment:Kh,fog_pars_fragment:$h,gradientmap_pars_fragment:Zh,lightmap_pars_fragment:Jh,lights_lambert_fragment:Qh,lights_lambert_pars_fragment:jh,lights_pars_begin:tu,lights_toon_fragment:nu,lights_toon_pars_fragment:iu,lights_phong_fragment:su,lights_phong_pars_fragment:ru,lights_physical_fragment:au,lights_physical_pars_fragment:ou,lights_fragment_begin:lu,lights_fragment_maps:cu,lights_fragment_end:hu,lightprobes_pars_fragment:uu,logdepthbuf_fragment:du,logdepthbuf_pars_fragment:fu,logdepthbuf_pars_vertex:pu,logdepthbuf_vertex:mu,map_fragment:gu,map_pars_fragment:_u,map_particle_fragment:vu,map_particle_pars_fragment:xu,metalnessmap_fragment:Mu,metalnessmap_pars_fragment:Su,morphinstance_vertex:yu,morphcolor_vertex:bu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Tu,morphtarget_vertex:wu,normal_fragment_begin:Au,normal_fragment_maps:Ru,normal_pars_fragment:Cu,normal_pars_vertex:Pu,normal_vertex:Lu,normalmap_pars_fragment:Du,clearcoat_normal_fragment_begin:Iu,clearcoat_normal_fragment_maps:Nu,clearcoat_pars_fragment:Fu,iridescence_pars_fragment:Uu,opaque_fragment:Bu,packing:Ou,premultiplied_alpha_fragment:zu,project_vertex:ku,dithering_fragment:Gu,dithering_pars_fragment:Hu,roughnessmap_fragment:Vu,roughnessmap_pars_fragment:Wu,shadowmap_pars_fragment:Xu,shadowmap_pars_vertex:qu,shadowmap_vertex:Yu,shadowmask_pars_fragment:Ku,skinbase_vertex:$u,skinning_pars_vertex:Zu,skinning_vertex:Ju,skinnormal_vertex:Qu,specularmap_fragment:ju,specularmap_pars_fragment:td,tonemapping_fragment:ed,tonemapping_pars_fragment:nd,transmission_fragment:id,transmission_pars_fragment:sd,uv_pars_fragment:rd,uv_pars_vertex:ad,uv_vertex:od,worldpos_vertex:ld,background_vert:cd,background_frag:hd,backgroundCube_vert:ud,backgroundCube_frag:dd,cube_vert:fd,cube_frag:pd,depth_vert:md,depth_frag:gd,distance_vert:_d,distance_frag:vd,equirect_vert:xd,equirect_frag:Md,linedashed_vert:Sd,linedashed_frag:yd,meshbasic_vert:bd,meshbasic_frag:Ed,meshlambert_vert:Td,meshlambert_frag:wd,meshmatcap_vert:Ad,meshmatcap_frag:Rd,meshnormal_vert:Cd,meshnormal_frag:Pd,meshphong_vert:Ld,meshphong_frag:Dd,meshphysical_vert:Id,meshphysical_frag:Nd,meshtoon_vert:Fd,meshtoon_frag:Ud,points_vert:Bd,points_frag:Od,shadow_vert:zd,shadow_frag:kd,sprite_vert:Gd,sprite_frag:Hd},gt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},bn={basic:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ze([gt.points,gt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ze([gt.common,gt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ze([gt.sprite,gt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:Ze([gt.common,gt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:Ze([gt.lights,gt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};bn.physical={uniforms:Ze([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Bs={r:0,b:0,g:0},Vd=new It,Dl=new Ut;Dl.set(-1,0,0,0,1,0,0,0,1);function Wd(i,t,e,n,s,r){const a=new Ot(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function p(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const M=x.backgroundBlurriness>0;b=t.get(b,M)}return b}function f(x){let b=!1;const M=p(x);M===null?g(a,o):M&&M.isColor&&(g(M,1),b=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,b){const M=p(b);M&&M.isCubeTexture?(c===void 0&&(c=new be(new ci(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Ni(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vd.makeRotationFromEuler(b.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dl),c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==re,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new be(new ti(2,2),new tn({name:"BackgroundMaterial",uniforms:Ni(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(M.colorSpace)!==re,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,b){x.getRGB(Bs,wl(i)),e.buffers.color.setClear(Bs.r,Bs.g,Bs.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:f,addToRenderList:v,dispose:m}}function Xd(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(P,F,H,D,G){let X=!1;const U=d(P,D,H,F);r!==U&&(r=U,c(r.object)),X=p(P,D,H,G),X&&f(P,D,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(P,F,H,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,F,H,D){const G=D.wireframe===!0;let X=n[F.id];X===void 0&&(X={},n[F.id]=X);const U=P.isInstancedMesh===!0?P.id:0;let j=X[U];j===void 0&&(j={},X[U]=j);let W=j[H.id];W===void 0&&(W={},j[H.id]=W);let J=W[G];return J===void 0&&(J=u(l()),W[G]=J),J}function u(P){const F=[],H=[],D=[];for(let G=0;G<e;G++)F[G]=0,H[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:D,object:P,attributes:{},index:null}}function p(P,F,H,D){const G=r.attributes,X=F.attributes;let U=0;const j=H.getAttributes();for(const W in j)if(j[W].location>=0){const tt=G[W];let Mt=X[W];if(Mt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(Mt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(Mt=P.instanceColor)),tt===void 0||tt.attribute!==Mt||Mt&&tt.data!==Mt.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function f(P,F,H,D){const G={},X=F.attributes;let U=0;const j=H.getAttributes();for(const W in j)if(j[W].location>=0){let tt=X[W];tt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor));const Mt={};Mt.attribute=tt,tt&&tt.data&&(Mt.data=tt.data),G[W]=Mt,U++}r.attributes=G,r.attributesNum=U,r.index=D}function v(){const P=r.newAttributes;for(let F=0,H=P.length;F<H;F++)P[F]=0}function g(P){m(P,0)}function m(P,F){const H=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;H[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),G[P]!==F&&(i.vertexAttribDivisor(P,F),G[P]=F)}function x(){const P=r.newAttributes,F=r.enabledAttributes;for(let H=0,D=F.length;H<D;H++)F[H]!==P[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function b(P,F,H,D,G,X,U){U===!0?i.vertexAttribIPointer(P,F,H,G,X):i.vertexAttribPointer(P,F,H,D,G,X)}function M(P,F,H,D){v();const G=D.attributes,X=H.getAttributes(),U=F.defaultAttributeValues;for(const j in X){const W=X[j];if(W.location>=0){let J=G[j];if(J===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){const tt=J.normalized,Mt=J.itemSize,Pt=t.get(J);if(Pt===void 0)continue;const K=Pt.buffer,mt=Pt.type,St=Pt.bytesPerElement,bt=mt===i.INT||mt===i.UNSIGNED_INT||J.gpuType===1013;if(J.isInterleavedBufferAttribute){const _t=J.data,Nt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,pe=J.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt,_t.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Rt=0;Rt<W.locationSize;Rt++)b(W.location+Rt,Mt/W.locationSize,mt,tt,Nt*St,(pe+Mt/W.locationSize*Rt)*St,bt)}else{if(J.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)m(W.location+_t,J.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _t=0;_t<W.locationSize;_t++)b(W.location+_t,Mt/W.locationSize,mt,tt,Mt*St,Mt/W.locationSize*_t*St,bt)}}else if(U!==void 0){const tt=U[j];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(W.location,tt);break;case 3:i.vertexAttrib3fv(W.location,tt);break;case 4:i.vertexAttrib4fv(W.location,tt);break;default:i.vertexAttrib1fv(W.location,tt)}}}}x()}function w(){C();for(const P in n){const F=n[P];for(const H in F){const D=F[H];for(const G in D){const X=D[G];for(const U in X)h(X[U].object),delete X[U];delete D[G]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;const F=n[P.id];for(const H in F){const D=F[H];for(const G in D){const X=D[G];for(const U in X)h(X[U].object),delete X[U];delete D[G]}}delete n[P.id]}function _(P){for(const F in n){const H=n[F];for(const D in H){const G=H[D];if(G[P.id]===void 0)continue;const X=G[P.id];for(const U in X)h(X[U].object),delete X[U];delete G[P.id]}}}function y(P){for(const F in n){const H=n[F],D=P.isInstancedMesh===!0?P.id:0,G=H[D];if(G!==void 0){for(const X in G){const U=G[X];for(const j in U)h(U[j].object),delete U[j];delete G[X]}delete H[D],Object.keys(H).length===0&&delete n[F]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function qd(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yd(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==1023&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:T}}function Kd(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Kn,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){const f=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||f===null||f.length===0||r&&!g)r?h(null):c();else{const x=r?0:n,b=x*4;let M=m.clippingState||null;l.value=M,M=h(f,u,b,p);for(let w=0;w!==b;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,p,f){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,f!==!0||g===null){const m=p+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,M=p;b!==v;++b,M+=4)a.copy(d[b]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class xa extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new bl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=e;const a=new be(s,r),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ro=256,$d=3,Zd=20,Il=256,Nl=16,Jd=3,Qd=new B,jd=new Ot;class ir{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ia(1,10,null),this._boxMesh=new be(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Qd}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(jd));const g=new ia(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=f,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Po(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ro,pc(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?Ro:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Co(t,!1,!1),n=Math.log2(t)-$d;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Co(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lo()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Po()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tf(),this._integrationMaterial=ef());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nl);for(let a=0;a<=n;a++){const o=ir.lodToRoughness(a,n);if(a>n-Jd)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Il*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nf());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function Co(i,t,e){return new xa(i,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:Js,depthBuffer:e})}function cs(i,t,e){return new tn({name:i,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tf(){return cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Il}u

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
	`)}function ef(){return cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nl}},`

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
	`)}function nf(){return cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zd}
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
	`)}function Po(){return cs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lo(){return cs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sf(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){const p=u.mapping;if(p===303||p===304)if(t.has(u)){const f=t.get(u).texture;return o(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const v=new xa(f.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,f=p===303||p===304,v=p===301||p===302;if(f||v){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ir(i)),g=f?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return f&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new ir(i)),g=f?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===303?u.mapping=301:p===304&&(u.mapping=302),u}function l(u){let p=0;const f=6;for(let v=0;v<f;v++)u[v]!==void 0&&p++;return p===f}function c(u){const p=u.target;p.removeEventListener("dispose",c);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function rf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Xs("WebGLRenderer: "+n+" extension not supported."),s}}}function af(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);const v=r.get(f);v&&(t.remove(v),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(f){const v=f.attributes;for(const g in v)t.update(v[g],i.ARRAY_BUFFER)}function d(f){const v=f.index,g=f.attributes.position;let m=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,b=g.count>=65535?Sl:Ml,M=new b(Math.ceil(x/3)*6,1),w=M.array;if(v!==null){const _=v.array;m=v.version;for(let y=0,C=0;y<x;y+=3){const R=_[y+0],P=_[y+1],F=_[y+2];w[C++]=R,w[C++]=P,w[C++]=P,w[C++]=F,w[C++]=F,w[C++]=R}}else{m=g.version;for(let _=0,y=0;_<x;_+=3){const C=_+0,R=_+1,P=_+2;w[y++]=C,w[y++]=R,w[y++]=R,w[y++]=P,w[y++]=P,w[y++]=C}}M.version=m;const T=r.get(f);T&&t.remove(T),r.set(f,M)}function u(f){const v=r.get(f);if(v){const g=f.index;g!==null&&v.version<g.version&&d(f)}else d(f);return r.get(f)}function p(){for(const f in s){const v=s[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function of(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),e.update(u,n,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let v=0;for(let g=0;g<p;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cf(i,t,e){const n=new WeakMap,s=new ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var p=R;u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let w=o.attributes.position.count*M,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const _=new Float32Array(w*T*4*d),y=new _l(_,w,T,d);y.type=1015,y.needsUpdate=!0;const C=M*4;for(let P=0;P<d;P++){const F=m[P],H=x[P],D=b[P],G=w*T*4*P;for(let X=0;X<F.count;X++){const U=X*C;f===!0&&(s.fromBufferAttribute(F,X),_[G+U+0]=s.x,_[G+U+1]=s.y,_[G+U+2]=s.z,_[G+U+3]=0),v===!0&&(s.fromBufferAttribute(H,X),_[G+U+4]=s.x,_[G+U+5]=s.y,_[G+U+6]=s.z,_[G+U+7]=0),g===!0&&(s.fromBufferAttribute(D,X),_[G+U+8]=s.x,_[G+U+9]=s.y,_[G+U+10]=s.z,_[G+U+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new kt(w,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hf(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const uf={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function df(i,t,e,n,s,r){const a=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Be;h.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ue([0,2,0,0,2,0],2));const d=new Jc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new be(h,d),p=new ls(-1,1,1,-1,0,1);let f=null,v=null,g=!1,m,x=null,b=[],M=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),l!==null&&l.setSize(w,T);for(let _=0;_<b.length;_++){const y=b[_];y.setSize&&y.setSize(w,T)}},this.setEffects=function(w){b=w,M=b.length>0&&b[0].isRenderPass===!0;const T=a.width,_=a.height;b.length>0&&o===null&&(o=new nn(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}),l=new nn(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&b.some(C=>C.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new li(T,_),r===!0&&(c.format=1027,c.type=1020)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let C=0;C<b.length;C++){const R=b[C];R.setSize&&R.setSize(T,_),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(g||w.toneMapping===0&&b.length===0)return!1;if(x=T,T!==null){const _=T.width,y=T.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=m,g=!0;let _=a,y=o;for(let C=0;C<b.length;C++){const R=b[C];R.enabled!==!1&&(R.render(w,y,_,T),R.needsSwap!==!1&&(_=y,y=y===o?l:o))}if(f!==w.outputColorSpace||v!==w.toneMapping){f=w.outputColorSpace,v=w.toneMapping,d.defines={},Kt.getTransfer(f)===re&&(d.defines.SRGB_TRANSFER="");const C=uf[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(u,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Fl=new qe,Ul=new li(1,1),Bl=new El(1),Ol=new _l,zl=new yc,kl=new bl,Do=[],Io=[],No=new Float32Array(16),Fo=new Float32Array(9),Uo=new Float32Array(4);function Gi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Do[s];if(r===void 0&&(r=new Float32Array(s),Do[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fr(i,t){let e=Io[t];e===void 0&&(e=new Int32Array(t),Io[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ff(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function mf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function gf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function _f(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Uo.set(n),i.uniformMatrix2fv(this.addr,!1,Uo),Ce(e,n)}}function vf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Fo.set(n),i.uniformMatrix3fv(this.addr,!1,Fo),Ce(e,n)}}function xf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;No.set(n),i.uniformMatrix4fv(this.addr,!1,No),Ce(e,n)}}function Mf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function yf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function bf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Ef(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function wf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Af(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function pr(i){return i.version===0&&(i.compareFunction=519,i.needsUpdate=!0),i}function Rf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pr(Ul):r=Fl,e.setTexture2D(t||r,s)}function Cf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zl,s)}function Pf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pr(Bl):r=kl,e.setTextureCube(t||r,s)}function Lf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ol,s)}function Df(i){switch(i){case 5126:return ff;case 35664:return pf;case 35665:return mf;case 35666:return gf;case 35674:return _f;case 35675:return vf;case 35676:return xf;case 5124:case 35670:return Mf;case 35667:case 35671:return Sf;case 35668:case 35672:return yf;case 35669:case 35673:return bf;case 5125:return Ef;case 36294:return Tf;case 36295:return wf;case 36296:return Af;case 35678:case 36198:case 36298:case 36306:case 35682:return Rf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}}function If(i,t){i.uniform1fv(this.addr,t)}function Nf(i,t){const e=Gi(t,this.size,2);i.uniform2fv(this.addr,e)}function Ff(i,t){const e=Gi(t,this.size,3);i.uniform3fv(this.addr,e)}function Uf(i,t){const e=Gi(t,this.size,4);i.uniform4fv(this.addr,e)}function Bf(i,t){const e=Gi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Of(i,t){const e=Gi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zf(i,t){const e=Gi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kf(i,t){i.uniform1iv(this.addr,t)}function Gf(i,t){i.uniform2iv(this.addr,t)}function Hf(i,t){i.uniform3iv(this.addr,t)}function Vf(i,t){i.uniform4iv(this.addr,t)}function Wf(i,t){i.uniform1uiv(this.addr,t)}function Xf(i,t){i.uniform2uiv(this.addr,t)}function qf(i,t){i.uniform3uiv(this.addr,t)}function Yf(i,t){i.uniform4uiv(this.addr,t)}function Kf(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pr(Ul):a=Fl;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $f(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zl,r[a])}function Zf(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pr(Bl):a=kl;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Jf(i,t,e){const n=this.cache,s=t.length,r=fr(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ol,r[a])}function Qf(i){switch(i){case 5126:return If;case 35664:return Nf;case 35665:return Ff;case 35666:return Uf;case 35674:return Bf;case 35675:return Of;case 35676:return zf;case 5124:case 35670:return kf;case 35667:case 35671:return Gf;case 35668:case 35672:return Hf;case 35669:case 35673:return Vf;case 5125:return Wf;case 36294:return Xf;case 36295:return qf;case 36296:return Yf;case 35678:case 36198:case 36298:case 36306:case 35682:return Kf;case 35679:case 36299:case 36307:return $f;case 35680:case 36300:case 36308:case 36293:return Zf;case 36289:case 36303:case 36311:case 36292:return Jf}}class jf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Df(e.type)}}class tp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qf(e.type)}}class ep{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Xr=/(\w+)(\])?(\[|\.)?/g;function Bo(i,t){i.seq.push(t),i.map[t.id]=t}function np(i,t,e){const n=i.name,s=n.length;for(Xr.lastIndex=0;;){const r=Xr.exec(n),a=Xr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bo(e,c===void 0?new jf(o,i,t):new tp(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ep(o),Bo(e,d)),e=d}}}class qs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);np(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Oo(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ip=37297;let sp=0;function rp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const zo=new Ut;function ap(i){Kt._getMatrix(zo,Kt.workingColorSpace,i);const t=`mat3( ${zo.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ko(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rp(i.getShaderSource(t),o)}else return r}function op(i,t){const e=ap(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lp={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function cp(i,t){const e=lp[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Os=new B;function hp(){Kt.getLuminanceCoefficients(Os);const i=Os.x.toFixed(4),t=Os.y.toFixed(4),e=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function up(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ji).join(`
`)}function dp(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ji(i){return i!==""}function Go(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ho(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pp=/^[ \t]*#include +<([\w\d./]+)>/gm;function sa(i){return i.replace(pp,mp)}function mp(i,t){const e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sa(e)}const gp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vo(i){return i.replace(gp,_p)}function _p(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wo(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const vp={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function xp(i){return vp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mp={302:"ENVMAP_MODE_REFRACTION"};function Sp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yp={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function bp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yp[i.combine]||"ENVMAP_BLENDING_NONE"}function Ep(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=xp(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sp(e),d=bp(e),u=up(e),p=dp(r),f=s.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ji).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ji).join(`
`),g.length>0&&(g+=`
`)):(v=[Wo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ji).join(`
`),g=[Wo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?Ht.tonemapping_pars_fragment:"",e.toneMapping!==0?cp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,op("linearToOutputTexel",e.outputColorSpace),hp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ji).join(`
`)),a=sa(a),a=Go(a,e),a=Ho(a,e),o=sa(o),o=Go(o,e),o=Ho(o,e),a=Vo(a),o=Vo(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+v+a,b=m+g+o,M=Oo(s,s.VERTEX_SHADER,x),w=Oo(s,s.FRAGMENT_SHADER,b);s.attachShader(f,M),s.attachShader(f,w),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function T(R){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(f)||"",F=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(w)||"",D=P.trim(),G=F.trim(),X=H.trim();let U=!0,j=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,w);else{const W=ko(s,M,"vertex"),J=ko(s,w,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+W+`
`+J)}else D!==""?Dt("WebGLProgram: Program Info Log:",D):(G===""||X==="")&&(j=!1);j&&(R.diagnostics={runnable:U,programLog:D,vertexShader:{log:G,prefix:v},fragmentShader:{log:X,prefix:g}})}s.deleteShader(M),s.deleteShader(w),_=new qs(s,f),y=fp(s,f)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let y;this.getAttributes=function(){return y===void 0&&T(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,ip)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sp++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=w,this}let Tp=0;class wp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ap(t),e.set(t,n)),n}}class Ap{constructor(t){this.id=Tp++,this.code=t,this.usedTimes=0}}function Rp(i){return i===1030||i===37490||i===36285}function Cp(i,t,e,n,s,r){const a=new vl,o=new wp,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,y,C,R,P,F){const H=R.fog,D=P.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||G,X),j=u[_.type];let W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Dt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));const J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,tt=J!==void 0?J.length:0;let Mt=0;D.morphAttributes.position!==void 0&&(Mt=1),D.morphAttributes.normal!==void 0&&(Mt=2),D.morphAttributes.color!==void 0&&(Mt=3);let Pt,K,mt,St;if(j){const vt=bn[j];Pt=vt.vertexShader,K=vt.fragmentShader}else{Pt=_.vertexShader,K=_.fragmentShader;const vt=o.getVertexShaderStage(_),se=o.getFragmentShaderStage(_);o.update(_,vt,se),mt=vt.id,St=se.id}const bt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Nt=P.isInstancedMesh===!0,pe=P.isBatchedMesh===!0,Rt=!!_.map,Qt=!!_.matcap,ie=!!U,Vt=ie&&U.isPMREMTexture===!0,Ee=!!_.aoMap,_e=!!_.lightMap,Yt=!!_.bumpMap&&_.wireframe===!1,te=!!_.normalMap,Oe=!!_.displacementMap,le=!!_.emissiveMap,Te=!!_.metalnessMap,Ye=!!_.roughnessMap,sn=_.anisotropy>0,N=_.clearcoat>0,cn=_.diffuseRoughness>0,de=_.dispersion>0,fe=_.retroreflectivity>0,pt=_.iridescence>0,we=_.sheen>0,Lt=_.transmission>0,Ft=sn&&!!_.anisotropyMap,A=N&&!!_.clearcoatMap,S=N&&!!_.clearcoatNormalMap,z=N&&!!_.clearcoatRoughnessMap,et=cn&&!!_.diffuseRoughnessMap,Q=pt&&!!_.iridescenceMap,at=pt&&!!_.iridescenceThicknessMap,ut=we&&!!_.sheenColorMap,Y=we&&!!_.sheenRoughnessMap,$=!!_.specularMap,lt=!!_.specularColorMap,L=!!_.specularIntensityMap,Z=Lt&&!!_.transmissionMap,q=Lt&&!!_.thicknessMap,ct=!!_.gradientMap,rt=!!_.alphaMap,ot=_.alphaTest>0,At=!!_.alphaHash,Gt=!!_.extensions;let it=0;_.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(it=i.toneMapping);const Ct=Vt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,zt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Pt,fragmentShader:K,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:pe,batchingColor:pe&&P._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&P.instanceColor!==null,instancingMorph:Nt&&P.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Rt,matcap:Qt,envMap:ie,envMapMode:ie&&U.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Ct.length-1:null,envMapSize:Vt?Ct[0].width:null,aoMap:Ee,lightMap:_e,bumpMap:Yt,normalMap:te,displacementMap:Oe,emissiveMap:le,normalMapObjectSpace:te&&_.normalMapType===1,normalMapTangentSpace:te&&_.normalMapType===0,packedNormalMap:te&&_.normalMapType===0&&Rp(_.normalMap.format),metalnessMap:Te,roughnessMap:Ye,anisotropy:sn,anisotropyMap:Ft,clearcoat:N,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:cn,diffuseRoughnessMap:et,dispersion:de,retroreflection:fe,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:we,sheenColorMap:ut,sheenRoughnessMap:Y,specularMap:$,specularColorMap:lt,specularIntensityMap:L,transmission:Lt,transmissionMap:Z,thicknessMap:q,gradientMap:ct,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:At,combine:_.combine,mapUv:Rt&&p(_.map.channel),aoMapUv:Ee&&p(_.aoMap.channel),lightMapUv:_e&&p(_.lightMap.channel),bumpMapUv:Yt&&p(_.bumpMap.channel),normalMapUv:te&&p(_.normalMap.channel),displacementMapUv:Oe&&p(_.displacementMap.channel),emissiveMapUv:le&&p(_.emissiveMap.channel),metalnessMapUv:Te&&p(_.metalnessMap.channel),roughnessMapUv:Ye&&p(_.roughnessMap.channel),anisotropyMapUv:Ft&&p(_.anisotropyMap.channel),clearcoatMapUv:A&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(_.sheenRoughnessMap.channel),specularMapUv:$&&p(_.specularMap.channel),specularColorMapUv:lt&&p(_.specularColorMap.channel),specularIntensityMapUv:L&&p(_.specularIntensityMap.channel),transmissionMapUv:Z&&p(_.transmissionMap.channel),thicknessMapUv:q&&p(_.thicknessMap.channel),alphaMapUv:rt&&p(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(te||sn),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Rt||rt),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:Mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Rt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===re,decodeVideoTextureEmissive:le&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===re,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const C in _.defines)y.push(C),y.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(y,_),m(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function g(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function m(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const y=u[_.type];let C;if(y){const R=bn[y];C=Al.clone(R.uniforms)}else C=_.uniforms;return C}function b(_,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new Ep(i,y,_,s),c.push(C),h.set(y,C)),C}function M(_){if(--_.usedTimes===0){const y=c.indexOf(_);c[y]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function Pp(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xo(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qo(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,f,v,g,m){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:f,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=f,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function l(u,p,f,v,g,m,x){x.reversedDepth===!0&&(g=-g);const b=o(u,p,f,v,g,m);f.transmission>0?n.push(b):f.transparent===!0?s.push(b):e.push(b)}function c(u,p,f,v,g,m){const x=o(u,p,f,v,g,m);f.transmission>0?n.unshift(x):f.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,p){e.length>1&&e.sort(u||Lp),n.length>1&&n.sort(p||Xo),s.length>1&&s.sort(p||Xo)}function d(){for(let u=t,p=i.length;u<p;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Dp(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new qo,i.set(n,[a])):s>=r.length?(a=new qo,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ip(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ot};break;case"SpotLight":e={position:new B,direction:new B,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Np(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Fp=0;function Up(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bp(i){const t=new Ip,e=Np(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new It,a=new It;function o(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,f=0,v=0,g=0,m=0,x=0,b=0,M=0,w=0,T=0,_=0,y=0,C=0,R=0;c.sort(Up);for(let F=0,H=c.length;F<H;F++){const D=c[F],G=D.color,X=D.intensity,U=D.distance;let j=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===1030?j=D.shadow.map.texture:j=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*X,d+=G.g*X,u+=G.b*X;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],X);R++}else if(D.isSunLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,tt=e.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[f]=tt,n.sunShadowMap[f]=j;const Mt=J.getViewportCount();for(let Pt=0;Pt<Mt;Pt++)n.sunShadowMatrix[v+Pt]=J.getMatrix(Pt),n.sunShadowCascade[v+Pt]=J._cascadeData[Pt];v+=Mt,f++}n.sun[p]=W,p++}else if(D.isDirectionalLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,tt=e.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=W,g++}else if(D.isSpotLight){const W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(G).multiplyScalar(X),W.distance=U,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[x]=W;const J=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,J.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[x]=J.matrix,D.castShadow){const tt=e.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=j,_++}x++}else if(D.isRectAreaLight){const W=t.get(D);W.color.copy(G).multiplyScalar(X),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=W,b++}else if(D.isPointLight){const W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const J=D.shadow,tt=e.get(D);tt.shadowIntensity=J.intensity,tt.shadowBias=J.bias,tt.shadowNormalBias=J.normalBias,tt.shadowRadius=J.radius,tt.shadowMapSize=J.mapSize,tt.shadowCameraNear=J.camera.near,tt.shadowCameraFar=J.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=D.shadow.matrix,T++}n.point[m]=W,m++}else if(D.isHemisphereLight){const W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(X),W.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[M]=W,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==b||P.hemiLength!==M||P.numSunShadows!==f||P.numDirectionalShadows!==w||P.numPointShadows!==T||P.numSpotShadows!==_||P.numSpotMaps!==y||P.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=x,P.rectAreaLength=b,P.hemiLength=M,P.numSunShadows=f,P.numDirectionalShadows=w,P.numPointShadows=T,P.numSpotShadows=_,P.numSpotMaps=y,P.numLightProbes=R,n.version=Fp++)}function l(c,h){let d=0,u=0,p=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){const M=c[x];if(M.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}else if(M.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(M.isSpotLight){const w=n.spot[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Yo(i){const t=new Bp(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Op(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Yo(i),t.set(s,[o])):r>=a.length?(o=new Yo(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kp=`uniform sampler2D shadow_pass;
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
}`,Gp=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Hp=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ko=new It,Ji=new B,qr=new B;function Vp(i,t,e){let n=new rs;const s=new kt,r=new kt,a=new ae,o=new Qc,l=new jc,c={},h=e.maxTextureSize,d={0:1,1:0,2:2},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:zp,fragmentShader:kp}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const f=new Be;f.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new be(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(T,_,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(0),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=m!==this.type;H&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=T.length;D<G;D++){const X=T[D],U=X.shadow;if(U===void 0){Dt("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const j=U.getFrameExtents();s.multiply(j),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,U.mapSize.y=r.y));const W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||H===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===3){if(X.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new nn(s.x,s.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new li(s.x,s.y,1015),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=1026,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=1003,U.map.depthTexture.magFilter=1003}else X.isPointLight?(U.map=new xa(s.x),U.map.depthTexture=new El(s.x,1014)):(U.map=new nn(s.x,s.y),U.map.depthTexture=new li(s.x,s.y,1014)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=1026,this.type===1?(U.map.depthTexture.compareFunction=W?518:515,U.map.depthTexture.minFilter=1006,U.map.depthTexture.magFilter=1006):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=1003,U.map.depthTexture.magFilter=1003);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const J=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();X.isPointLight!==!0&&U.updateMatrices(X,y);const tt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let Mt=0;Mt<J;Mt++){const Pt=U.getCamera(Mt);if(X.isPointLight){const K=U.camera,mt=U.matrix,St=X.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Ji.setFromMatrixPosition(X.matrixWorld),K.position.copy(Ji),qr.copy(K.position),qr.add(Gp[Mt]),K.up.copy(Hp[Mt]),K.lookAt(qr),K.updateMatrixWorld(),mt.makeTranslation(-Ji.x,-Ji.y,-Ji.z),Ko.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ko,K.coordinateSystem,K.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(U.map),i.clear());const K=U.getViewport(Mt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=U.getFrustum(Mt),M(_,y,Pt,X,tt,this.type)}U.isPointLightShadow!==!0&&this.type===3&&x(U,y),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,R,P)};function x(T,_){const y=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new nn(s.x,s.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,y,u,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,y,p,v,null)}function b(T,_,y,C){let R=null;const P=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const F=R.uuid,H=_.uuid;let D=c[F];D===void 0&&(D={},c[F]=D);let G=D[H];G===void 0&&(G=R.clone(),D[H]=G,_.addEventListener("dispose",w)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,C===3?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const F=i.properties.get(R);F.light=y}return R}function M(T,_,y,C,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===3)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);const D=t.update(T),G=T.material;if(Array.isArray(G)){const X=D.groups;for(let U=0,j=X.length;U<j;U++){const W=X[U],J=G[W.materialIndex];if(J&&J.visible){const tt=b(T,J,C,P);T.onBeforeShadow(i,T,_,y,D,tt,W),i.renderBufferDirect(y,null,D,tt,T,W),T.onAfterShadow(i,T,_,y,D,tt,W)}}}else if(G.visible){const X=b(T,G,C,P);T.onBeforeShadow(i,T,_,y,D,X,null),i.renderBufferDirect(y,null,D,X,T,null),T.onAfterShadow(i,T,_,y,D,X,null)}}const H=T.children;for(let D=0,G=H.length;D<G;D++)M(H[D],_,y,C,R,P)}function w(T){T.target.removeEventListener("dispose",w);for(const y in c){const C=c[y],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Wp(i,t){function e(){let L=!1;const Z=new ae;let q=null;const ct=new ae(0,0,0,0);return{setMask:function(rt){q!==rt&&!L&&(i.colorMask(rt,rt,rt,rt),q=rt)},setLocked:function(rt){L=rt},setClear:function(rt,ot,At,Gt,it){it===!0&&(rt*=Gt,ot*=Gt,At*=Gt),Z.set(rt,ot,At,Gt),ct.equals(Z)===!1&&(i.clearColor(rt,ot,At,Gt),ct.copy(Z))},reset:function(){L=!1,q=null,ct.set(-1,0,0,0)}}}function n(){let L=!1,Z=!1,q=null,ct=null,rt=null;return{setReversed:function(ot){if(Z!==ot){const At=t.get("EXT_clip_control");ot?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),Z=ot;const Gt=rt;rt=null,this.setClear(Gt)}},getReversed:function(){return Z},setTest:function(ot){ot?_t(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ot){q!==ot&&!L&&(i.depthMask(ot),q=ot)},setFunc:function(ot){if(Z&&(ot=dc[ot]),ct!==ot){switch(ot){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=ot}},setLocked:function(ot){L=ot},setClear:function(ot){rt!==ot&&(rt=ot,Z&&(ot=1-ot),i.clearDepth(ot))},reset:function(){L=!1,q=null,ct=null,rt=null,Z=!1}}}function s(){let L=!1,Z=null,q=null,ct=null,rt=null,ot=null,At=null,Gt=null,it=null;return{setTest:function(Ct){L||(Ct?_t(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Ct){Z!==Ct&&!L&&(i.stencilMask(Ct),Z=Ct)},setFunc:function(Ct,zt,vt){(q!==Ct||ct!==zt||rt!==vt)&&(i.stencilFunc(Ct,zt,vt),q=Ct,ct=zt,rt=vt)},setOp:function(Ct,zt,vt){(ot!==Ct||At!==zt||Gt!==vt)&&(i.stencilOp(Ct,zt,vt),ot=Ct,At=zt,Gt=vt)},setLocked:function(Ct){L=Ct},setClear:function(Ct){it!==Ct&&(i.clearStencil(Ct),it=Ct)},reset:function(){L=!1,Z=null,q=null,ct=null,rt=null,ot=null,At=null,Gt=null,it=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},p=new WeakMap,f=[],v=null,g=!1,m=null,x=null,b=null,M=null,w=null,T=null,_=null,y=new Ot(0,0,0),C=0,R=!1,P=null,F=null,H=null,D=null,G=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,j=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=j>=2);let J=null,tt={};const Mt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),K=new ae().fromArray(Mt),mt=new ae().fromArray(Pt);function St(L,Z,q,ct){const rt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(L,ot),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<q;At++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(Z+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return ot}const bt={};bt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(3),Yt(!1),te(1),_t(i.CULL_FACE),Ee(0);function _t(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Nt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function pe(L,Z){return u[L]!==Z?(i.bindFramebuffer(L,Z),u[L]=Z,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Z),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Rt(L,Z){let q=f,ct=!1;if(L){q=p.get(Z),q===void 0&&(q=[],p.set(Z,q));const rt=L.textures;if(q.length!==rt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,At=rt.length;ot<At;ot++)q[ot]=i.COLOR_ATTACHMENT0+ot;q.length=rt.length,ct=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ct=!0);ct&&i.drawBuffers(q)}function Qt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const ie={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};ie[103]=i.MIN,ie[104]=i.MAX;const Vt={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(L,Z,q,ct,rt,ot,At,Gt,it,Ct){if(L===0){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(_t(i.BLEND),g=!0),L!==5){if(L!==m||Ct!==R){if((x!==100||w!==100)&&(i.blendEquation(i.FUNC_ADD),x=100,w=100),Ct)switch(L){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",L);break}else switch(L){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",L);break}b=null,M=null,T=null,_=null,y.set(0,0,0),C=0,m=L,R=Ct}return}rt=rt||Z,ot=ot||q,At=At||ct,(Z!==x||rt!==w)&&(i.blendEquationSeparate(ie[Z],ie[rt]),x=Z,w=rt),(q!==b||ct!==M||ot!==T||At!==_)&&(i.blendFuncSeparate(Vt[q],Vt[ct],Vt[ot],Vt[At]),b=q,M=ct,T=ot,_=At),(Gt.equals(y)===!1||it!==C)&&(i.blendColor(Gt.r,Gt.g,Gt.b,it),y.copy(Gt),C=it),m=L,R=!1}function _e(L,Z){L.side===2?Nt(i.CULL_FACE):_t(i.CULL_FACE);let q=L.side===1;Z&&(q=!q),Yt(q),L.blending===1&&L.transparent===!1?Ee(0):Ee(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const ct=L.stencilWrite;o.setTest(ct),ct&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),le(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function te(L){L!==0?(_t(i.CULL_FACE),L!==F&&(L===1?i.cullFace(i.BACK):L===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),F=L}function Oe(L){L!==H&&(U&&i.lineWidth(L),H=L)}function le(L,Z,q){L?(_t(i.POLYGON_OFFSET_FILL),(D!==Z||G!==q)&&(D=Z,G=q,a.getReversed()&&(Z=-Z,q=-q),i.polygonOffset(Z,q))):Nt(i.POLYGON_OFFSET_FILL)}function Te(L){L?_t(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Ye(L){L===void 0&&(L=i.TEXTURE0+X-1),J!==L&&(i.activeTexture(L),J=L)}function sn(L,Z,q){q===void 0&&(J===null?q=i.TEXTURE0+X-1:q=J);let ct=tt[q];ct===void 0&&(ct={type:void 0,texture:void 0},tt[q]=ct),(ct.type!==L||ct.texture!==Z)&&(J!==q&&(i.activeTexture(q),J=q),i.bindTexture(L,Z||bt[L]),ct.type=L,ct.texture=Z)}function N(){const L=tt[J];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function fe(){try{i.texSubImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function pt(){try{i.texSubImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function we(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function Lt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function Ft(){try{i.texStorage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function S(){try{i.texImage2D(...arguments)}catch(L){ne("WebGLState:",L)}}function z(){try{i.texImage3D(...arguments)}catch(L){ne("WebGLState:",L)}}function et(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function Q(L,Z){d[L]!==Z&&(i.pixelStorei(L,Z),d[L]=Z)}function at(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function ut(L){mt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),mt.copy(L))}function Y(L,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let ct=q.get(L);ct===void 0&&(ct=i.getUniformBlockIndex(Z,L.name),i.uniformBlockBinding(Z,ct,ct),q.set(L,ct))}function $(L,Z,q){const rt=c.get(Z).get(L);l[rt]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,q),l[rt]=q)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,tt={},u={},l={},p=new WeakMap,f=[],v=null,g=!1,m=null,x=null,b=null,M=null,w=null,T=null,_=null,y=new Ot(0,0,0),C=0,R=!1,P=null,F=null,H=null,D=null,G=null,K.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Nt,bindFramebuffer:pe,drawBuffers:Rt,useProgram:Qt,setBlending:Ee,setMaterial:_e,setFlipSided:Yt,setCullFace:te,setLineWidth:Oe,setPolygonOffset:le,setScissorTest:Te,activeTexture:Ye,bindTexture:sn,unbindTexture:N,compressedTexImage2D:cn,compressedTexImage3D:de,texImage2D:S,texImage3D:z,pixelStorei:Q,getParameter:et,updateUBOMapping:Y,uniformBlockBinding:$,texStorage2D:Ft,texStorage3D:A,texSubImage2D:fe,texSubImage3D:pt,compressedTexSubImage2D:we,compressedTexSubImage3D:Lt,scissor:at,viewport:ut,reset:lt}}function Xp(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set;let u;const p=new WeakMap,f=new Set,v=new FinalizationRegistry(A=>f.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return g?new OffscreenCanvas(A,S):ss("canvas")}function x(A,S,z){let et=1;const Q=Ft(A);if((Q.width>z||Q.height>z)&&(et=z/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const at=Math.floor(et*Q.width),ut=Math.floor(et*Q.height);u===void 0&&(u=m(at,ut));const Y=S?m(at,ut):u;return Y.width=at,Y.height=ut,Y.getContext("2d").drawImage(A,0,0,at,ut),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),Y}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function b(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,z,et,Q,at=!1){if(A!==null){if(i[A]!==void 0)return i[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8),z===i.UNSIGNED_SHORT&&ut&&(Y=ut.R16_EXT),z===i.SHORT&&ut&&(Y=ut.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8),z===i.UNSIGNED_SHORT&&ut&&(Y=ut.RG16_EXT),z===i.SHORT&&ut&&(Y=ut.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&ut&&(Y=ut.RGB16_EXT),z===i.SHORT&&ut&&(Y=ut.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){const $=at?Qs:Kt.getTransfer(Q);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=$===re?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ut&&(Y=ut.RGBA16_EXT),z===i.SHORT&&ut&&(Y=ut.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(A,S){let z;return A?S===null||S===1014||S===1020?z=i.DEPTH24_STENCIL8:S===1015?z=i.DEPTH32F_STENCIL8:S===1012&&(z=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?z=i.DEPTH_COMPONENT24:S===1015?z=i.DEPTH_COMPONENT32F:S===1012&&(z=i.DEPTH_COMPONENT16),z}function y(A,S){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==1003&&A.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){const S=new WeakRef(A);n.get(A).__ref=S,f.add(S),v.register(A,S,S)}function R(A){const S=n.get(A).__ref;S!==void 0&&(f.delete(S),v.unregister(S))}function P(A){H(A.target)}function F(A){D(A.target)}function H(A){A.removeEventListener("dispose",P),R(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function D(A){A.removeEventListener("dispose",F),R(A),j(A)}function G(){for(const A of f){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):H(S))}f.clear(),d.clear()}function X(A){const S=n.get(A);if(S.__webglInit===void 0)return;const z=A.source,et=p.get(z);if(et){const Q=et[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(A),Object.keys(et).length===0&&p.delete(z)}n.remove(A)}function U(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const z=A.source,et=p.get(z);delete et[S.__cacheKey],a.memory.textures--}function j(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&H(z),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let at=0;at<S.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(S.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const et=A.textures;for(let Q=0,at=et.length;Q<at;Q++){const ut=n.get(et[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[Q])}n.remove(A)}let W=0;function J(){W=0}function tt(){return W}function Mt(A){W=A}function Pt(){const A=W;return A>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function K(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function mt(A,S){const z=n.get(A);if(A.isVideoTexture&&we(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const et=A.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(z,A,S);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function St(A,S){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){_e(z,A,S);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function bt(A,S){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){_e(z,A,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function _t(A,S){const z=n.get(A);if(A.version>0&&z.__version!==A.version){Yt(z,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const Nt={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},pe={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Rt={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Qt(A,S){if(S.type===1015&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Nt[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Nt[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Nt[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pe[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ie(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",P),C(S));const et=S.source;let Q=p.get(et);Q===void 0&&(Q={},p.set(et,Q));const at=K(S);if(at!==A.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[at].usedTimes++;const ut=Q[A.__cacheKey];ut!==void 0&&(Q[A.__cacheKey].usedTimes--,ut.usedTimes===0&&U(S)),A.__cacheKey=at,A.__webglTexture=Q[at].texture}return z}function Vt(A,S,z){return Math.floor(Math.floor(A/z)/S)}function Ee(A,S,z,et){const at=A.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,et,S.data);else{at.sort((L,Z)=>L.start-Z.start);let ut=0;for(let L=1;L<at.length;L++){const Z=at[ut],q=at[L],ct=Z.start+Z.count,rt=Vt(q.start,S.width,4),ot=Vt(Z.start,S.width,4);q.start<=ct+1&&rt===ot&&Vt(q.start+q.count-1,S.width,4)===rt?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++ut,at[ut]=q)}at.length=ut+1;const Y=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let L=0,Z=at.length;L<Z;L++){const q=at[L],ct=Math.floor(q.start/4),rt=Math.ceil(q.count/4),ot=ct%S.width,At=Math.floor(ct/S.width),Gt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,ot,At,Gt,it,z,et,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function _e(A,S,z){let et=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=i.TEXTURE_3D);const Q=ie(A,S),at=S.source;e.bindTexture(et,A.__webglTexture,i.TEXTURE0+z);const ut=n.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const it=Kt.getPrimaries(Kt.workingColorSpace),Ct=S.colorSpace===""?null:Kt.getPrimaries(S.colorSpace),zt=S.colorSpace===""||it===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let $=x(S.image,!1,s.maxTextureSize);$=Lt(S,$);const lt=r.convert(S.format,S.colorSpace),L=r.convert(S.type);let Z=T(S.internalFormat,lt,L,S.normalized,S.colorSpace,S.isVideoTexture);Qt(et,S);let q;const ct=S.mipmaps,rt=S.isVideoTexture!==!0,ot=ut.__version===void 0||Q===!0,At=at.dataReady,Gt=y(S,$);if(S.isDepthTexture)Z=_(S.format===1027,S.type),ot&&(rt?e.texStorage2D(i.TEXTURE_2D,1,Z,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,Z,$.width,$.height,0,lt,L,null));else if(S.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(i.TEXTURE_2D,Gt,Z,ct[0].width,ct[0].height);for(let it=0,Ct=ct.length;it<Ct;it++)q=ct[it],rt?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,L,q.data):e.texImage2D(i.TEXTURE_2D,it,Z,q.width,q.height,0,lt,L,q.data);S.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(i.TEXTURE_2D,Gt,Z,$.width,$.height),At&&Ee(S,$,lt,L)):e.texImage2D(i.TEXTURE_2D,0,Z,$.width,$.height,0,lt,L,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Z,ct[0].width,ct[0].height,$.depth);for(let it=0,Ct=ct.length;it<Ct;it++)if(q=ct[it],S.format!==1023)if(lt!==null)if(rt){if(At)if(S.layerUpdates.size>0){const zt=Ao(q.width,q.height,S.format,S.type);for(const vt of S.layerUpdates){const se=q.data.subarray(vt*zt/q.data.BYTES_PER_ELEMENT,(vt+1)*zt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,vt,q.width,q.height,1,lt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,lt,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Z,q.width,q.height,$.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,lt,L,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Z,q.width,q.height,$.depth,0,lt,L,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(i.TEXTURE_2D,Gt,Z,ct[0].width,ct[0].height);for(let it=0,Ct=ct.length;it<Ct;it++)q=ct[it],S.format!==1023?lt!==null?rt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Z,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,q.width,q.height,lt,L,q.data):e.texImage2D(i.TEXTURE_2D,it,Z,q.width,q.height,0,lt,L,q.data)}else if(S.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Z,$.width,$.height,$.depth),At)if(S.layerUpdates.size>0){const it=Ao($.width,$.height,S.format,S.type);for(const Ct of S.layerUpdates){const zt=$.data.subarray(Ct*it/$.data.BYTES_PER_ELEMENT,(Ct+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,$.width,$.height,1,lt,L,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,lt,L,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,$.width,$.height,$.depth,0,lt,L,$.data);else if(S.isData3DTexture)rt?(ot&&e.texStorage3D(i.TEXTURE_3D,Gt,Z,$.width,$.height,$.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,lt,L,$.data)):e.texImage3D(i.TEXTURE_3D,0,Z,$.width,$.height,$.depth,0,lt,L,$.data);else if(S.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(i.TEXTURE_2D,Gt,Z,$.width,$.height);else{let it=$.width,Ct=$.height;for(let zt=0;zt<Gt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Z,it,Ct,0,lt,L,null),it>>=1,Ct>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),$.parentNode!==it){it.appendChild($),d.add(S),it.onpaint=Ct=>{const zt=Ct.changedElements;for(const vt of d)zt.includes(vt.image)&&(vt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{const zt=i.RGBA,vt=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,zt,vt,se,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){const it=Ft(ct[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Z,it.width,it.height)}for(let it=0,Ct=ct.length;it<Ct;it++)q=ct[it],rt?At&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,L,q):e.texImage2D(i.TEXTURE_2D,it,Z,lt,L,q);S.generateMipmaps=!1}else if(rt){if(ot){const it=Ft($);e.texStorage2D(i.TEXTURE_2D,Gt,Z,it.width,it.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,L,$)}else e.texImage2D(i.TEXTURE_2D,0,Z,lt,L,$);b(S)&&S.mipmapsAutoUpdate===!0&&M(et),ut.__version=at.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Yt(A,S,z){if(S.image.length!==6)return;const et=ie(A,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const at=n.get(Q);if(Q.version!==at.__version||et===!0){e.activeTexture(i.TEXTURE0+z);const ut=Kt.getPrimaries(Kt.workingColorSpace),Y=S.colorSpace===""?null:Kt.getPrimaries(S.colorSpace),$=S.colorSpace===""||ut===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const lt=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,Z=[];for(let vt=0;vt<6;vt++)!lt&&!L?Z[vt]=x(S.image[vt],!0,s.maxCubemapSize):Z[vt]=L?S.image[vt].image:S.image[vt],Z[vt]=Lt(S,Z[vt]);const q=Z[0],ct=r.convert(S.format,S.colorSpace),rt=r.convert(S.type);let ot=T(S.internalFormat,ct,rt,S.normalized,S.colorSpace);const At=S.isVideoTexture!==!0,Gt=at.__version===void 0||et===!0,it=Q.dataReady;let Ct=y(S,q);Qt(i.TEXTURE_CUBE_MAP,S);let zt;if(S.isDepthTexture){if(ot=_(S.format===1027,S.type),Gt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ot,q.width,q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ot,q.width,q.height,0,ct,rt,null)}else if(lt){At&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ot,q.width,q.height);for(let vt=0;vt<6;vt++){zt=Z[vt].mipmaps;for(let se=0;se<zt.length;se++){const Pe=zt[se];S.format!==1023?ct!==null?At?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Pe.width,Pe.height,ct,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,ot,Pe.width,Pe.height,0,Pe.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Pe.width,Pe.height,ct,rt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,ot,Pe.width,Pe.height,0,ct,rt,Pe.data)}}}else{if(zt=S.mipmaps,At&&Gt){zt.length>0&&Ct++;const vt=Ft(Z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ot,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(L){At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Z[vt].width,Z[vt].height,ct,rt,Z[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ot,Z[vt].width,Z[vt].height,0,ct,rt,Z[vt].data);for(let se=0;se<zt.length;se++){const Gn=zt[se].image[vt].image;At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,Gn.width,Gn.height,ct,rt,Gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,ot,Gn.width,Gn.height,0,ct,rt,Gn.data)}}else{At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ct,rt,Z[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ot,ct,rt,Z[vt]);for(let se=0;se<zt.length;se++){const Pe=zt[se];At?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,ct,rt,Pe.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,ot,ct,rt,Pe.image[vt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function te(A,S,z,et,Q,at){const ut=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),$=T(z.internalFormat,ut,Y,z.normalized,z.colorSpace),lt=n.get(S),L=n.get(z);if(L.__renderTarget=S,!lt.__hasExternalTextures){const Z=Math.max(1,S.width>>at),q=Math.max(1,S.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,$,Z,q,S.depth,0,ut,Y,null):e.texImage2D(Q,at,$,Z,q,0,ut,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,Q,L.__webglTexture,0,fe(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,Q,L.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const et=S.depthTexture,Q=et&&et.isDepthTexture?et.type:null,at=_(S.stencilBuffer,Q),ut=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(S),at,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(S),at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,A)}else{const et=S.textures;for(let Q=0;Q<et.length;Q++){const at=et[Q],ut=r.convert(at.format,at.colorSpace),Y=r.convert(at.type),$=T(at.internalFormat,ut,Y,at.normalized,at.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(S),$,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(S),$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(A,S,z){const et=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(S.depthTexture);Q.__renderTarget=S;const at=et?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||at.width!==S.width||at.height!==S.height)&&(at.width=S.width,at.height=S.height,S.depthTexture.needsUpdate=!0),et?_t(S.depthTexture,0):mt(S.depthTexture,0);const ut=Q.__webglTexture,Y=fe(S),$=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,lt=S.depthTexture.format===1027?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===1026)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ut,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ut,0);else if(S.depthTexture.format===1027)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,$,ut,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,lt,$,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(A){const S=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const et=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),et){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=et}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)le(S.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?le(S.__webglFramebuffer[0],A,0):le(S.__webglFramebuffer,A,0);else if(z){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]===void 0)S.__webglDepthbuffer[et]=i.createRenderbuffer(),Oe(S.__webglDepthbuffer[et],A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Oe(S.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(A,S,z){const et=n.get(A);S!==void 0&&te(et.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Te(A)}function sn(A){const S=A.texture,z=n.get(A),et=n.get(S);A.addEventListener("dispose",F),C(A);const Q=A.textures,at=A.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=S.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let $=0;$<S.mipmaps.length;$++)z.__webglFramebuffer[Y][$]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ut)for(let Y=0,$=Q.length;Y<$;Y++){const lt=n.get(Q[Y]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){const $=Q[Y];z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);const lt=r.convert($.format,$.colorSpace),L=r.convert($.type),Z=T($.internalFormat,lt,L,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),q=fe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)te(z.__webglFramebuffer[Y][$],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else te(z.__webglFramebuffer[Y],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);b(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let Y=0,$=Q.length;Y<$;Y++){const lt=Q[Y],L=n.get(lt);let Z=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,L.__webglTexture),Qt(Z,lt),te(z.__webglFramebuffer,A,lt,i.COLOR_ATTACHMENT0+Y,Z,0),b(lt)&&M(Z)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),Qt(Y,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)te(z.__webglFramebuffer[$],A,S,i.COLOR_ATTACHMENT0,Y,$);else te(z.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,Y,0);b(S)?M(Y):S.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Te(A)}function N(A){const S=A.textures;for(let z=0,et=S.length;z<et;z++){const Q=S[z];if(b(Q)&&Q.mipmapsAutoUpdate===!0){const at=w(A),ut=n.get(Q).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}const cn=[];function de(A){if(A.samples>0){if(pt(A)===!1){const S=A.textures,z=A.width,et=A.height;let Q=i.COLOR_BUFFER_BIT;const at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(A),Y=S.length>1;if(Y)for(let lt=0;lt<S.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<S.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);const L=n.get(S[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,z,et,0,0,z,et,Q,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&cn.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let lt=0;lt<S.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);const L=n.get(S[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,L,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function fe(A){return Math.min(s.maxSamples,A.samples)}function pt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function we(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Lt(A,S){const z=A.colorSpace,et=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Js&&z!==""&&(Kt.getTransfer(z)===re?(et!==1023||Q!==1009)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",z)),S}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=J,this.getTextureUnits=tt,this.setTextureUnits=Mt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=bt,this.setTextureCube=_t,this.rebindTextures=Ye,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=te,this.useMultisampledRTT=pt,this.dispose=G}function qp(i,t){function e(n,s=""){let r;const a=Kt.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return r.COMPRESSED_R11_EAC;if(n===37489)return r.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return r.COMPRESSED_RG11_EAC;if(n===37491)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===36283)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Yp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kp=`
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

}`;class $p{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tn({vertexShader:Yp,fragmentShader:Kp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zp extends ui{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null;const v=typeof XRWebGLBinding<"u",g=new $p,m={},x=e.getContextAttributes();let b=null,M=null;const w=[],T=[],_=new kt;let y=null,C=null;const R=new un;R.viewport=new ae;const P=new un;P.viewport=new ae;const F=[R,P],H=new oh;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=w[K];return mt===void 0&&(mt=new Tr,w[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=w[K];return mt===void 0&&(mt=new Tr,w[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=w[K];return mt===void 0&&(mt=new Tr,w[K]=mt),mt.getHandSpace()};function X(K){const mt=T.indexOf(K.inputSource);if(mt===-1)return;const St=w[mt];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",j);for(let K=0;K<w.length;K++){const mt=T[K];mt!==null&&(T[K]=null,w[K].disconnect(mt))}D=null,G=null,g.reset();for(const K in m)delete m[K];if(t.setRenderTarget(b),p=null,u=null,d=null,s=null,M=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(_.width,_.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",U),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,bt=null,_t=null;x.depth&&(_t=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=x.stencil?1027:1026,bt=x.stencil?1020:1014);const Nt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new nn(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new li(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const St={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new nn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(K){for(let mt=0;mt<K.removed.length;mt++){const St=K.removed[mt],bt=T.indexOf(St);bt>=0&&(T[bt]=null,w[bt].disconnect(St))}for(let mt=0;mt<K.added.length;mt++){const St=K.added[mt];let bt=T.indexOf(St);if(bt===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=T.length){T.push(St),bt=Nt;break}else if(T[Nt]===null){T[Nt]=St,bt=Nt;break}if(bt===-1)break}const _t=w[bt];_t&&_t.connect(St)}}function W(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let mt=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),H.near=P.near=R.near=mt,H.far=P.far=R.far=St,(D!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,G=H.far),H.layers.mask=K.layers.mask|6,R.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;const bt=K.parent,_t=H.cameras;W(H,bt);for(let Nt=0;Nt<_t.length;Nt++)W(_t[Nt],bt);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),J(K,H,bt)};function J(K,mt,St){St===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ea*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(K){return m[K]};let tt=null;function Mt(K,mt){if(h=mt.getViewerPose(c||a),f=mt,h!==null){const St=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let bt=!1;St.length!==H.cameras.length&&(H.cameras.length=0,bt=!0);for(let Rt=0;Rt<St.length;Rt++){const Qt=St[Rt];let ie=null;if(p!==null)ie=p.getViewport(Qt);else{const Ee=d.getViewSubImage(u,Qt);ie=Ee.viewport,Rt===0&&(t.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(M))}let Vt=F[Rt];Vt===void 0&&(Vt=new un,Vt.layers.enable(Rt),Vt.viewport=new ae,F[Rt]=Vt),Vt.matrix.fromArray(Qt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Qt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ie.x,ie.y,ie.width,ie.height),Rt===0&&(H.matrix.copy(Vt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),bt===!0&&H.cameras.push(Vt)}const _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const Rt=d.getDepthInformation(St[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,s.renderState)}if(_t&&_t.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Rt=0;Rt<St.length;Rt++){const Qt=St[Rt].camera;if(Qt){let ie=m[Qt];ie||(ie=new Tl,m[Qt]=ie);const Vt=d.getCameraImage(Qt);ie.sourceTexture=Vt}}}}for(let St=0;St<w.length;St++){const bt=T[St],_t=w[St];bt!==null&&_t!==void 0&&_t.update(bt,mt,c||a)}tt&&tt(K,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),f=null}const Pt=new Ll;Pt.setAnimationLoop(Mt),this.setAnimationLoop=function(K){tt=K},this.dispose=function(){}}}const Jp=new It,Gl=new Ut;Gl.set(-1,0,0,0,1,0,0,0,1);function Qp(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,wl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,b,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),b=x.envMap,M=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gl),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jp(i,t,e,n){let s={},r={};function a(x,b){const M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,b){let M=s[x.id];M===void 0&&(f(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));const w=b.program;n.updateUBOMapping(x,w);const T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){const b=i.createBuffer(),M=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){const b=s[x.id],M=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,_=M.length;T<_;T++){const y=M[T];if(Array.isArray(y))for(let C=0,R=y.length;C<R;C++)h(y[C],T,C,w);else h(y,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,M,w){if(u(x,b,M,w)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let y=0;for(let C=0;C<_.length;C++){const R=_[C],P=v(R,!0);d(R,x.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function d(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function u(x,b,M,w){const T=x.value,_=b+"_"+M;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);const y=w[_];let C=!1;for(let R=0;R<T.length;R++)p(T[R],y,R)===!0&&(C=!0);return C}return p(T,w,_)}function p(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{const w=b[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function f(x){const b=x.uniforms;let M=0;const w=16;for(let _=0,y=b.length;_<y;_++){const C=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,P=C.length;R<P;R++){const F=C[R],H=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(b[_])||Array.isArray(F.value);let G=M;for(let U=0,j=H.length;U<j;U++){const W=H[U],J=v(W,D),tt=M%w,Mt=tt%J.boundary,Pt=tt+Mt;M+=Mt,Pt!==0&&w-Pt<J.storage&&(M+=w-Pt),U===0&&(G=M),M+=J.storage}const X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}const T=M%w;return T>0&&(M+=w-T),x.__size=M,x.__cache={},this}function v(x,b){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const b=x.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}const tm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let yn=null;function em(){return yn===null&&(yn=new ur(tm,16,16,1030,1016),yn.name="DFG_LUT",yn.minFilter=1006,yn.magFilter=1006,yn.wrapS=1001,yn.wrapT=1001,yn.generateMipmaps=!1,yn.needsUpdate=!0),yn}class nm{constructor(t={}){const{canvas:e=hc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=1009}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const v=p,g=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const _=[],y=[];let C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,F=null,H=null,D=null,G=null;this._outputColorSpace=ln;let X=0,U=0,j=null,W=-1,J=null;const tt=new ae,Mt=new ae;let Pt=null;const K=new Ot(0);let mt=0,St=e.width,bt=e.height,_t=1,Nt=null,pe=null;const Rt=new ae(0,0,St,bt),Qt=new ae(0,0,St,bt);let ie=!1;const Vt=new rs,Ee=new pa;let _e=!1,Yt=!1;const te=new It,Oe=new B,le=new ae,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function sn(){return j===null?_t:1}let N=n;function cn(E,I){return e.getContext(E,I)}let de,fe,pt,we,Lt,Ft,A,S,z,et,Q,at,ut,Y,$,lt,L,Z,q,ct,rt,ot,At;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r187"),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){const I="webgl2";if(N=cn(I,E),N===null)throw cn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),ne("WebGLRenderer: "+E.message),E}function Gt(){de=new rf(N),de.init(),rt=new qp(N,de),fe=new Yd(N,de,t,rt),pt=new Wp(N,de),fe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),H=N.createFramebuffer(),D=N.createFramebuffer(),G=N.createFramebuffer(),we=new lf(N),Lt=new Pp,Ft=new Xp(N,de,pt,Lt,fe,rt,we),A=new sf(R),S=new ch(N),ot=new Xd(N,S),z=new af(N,S,we,ot),et=new hf(N,z,S,ot,we),Z=new cf(N,fe,Ft),$=new Kd(Lt),Q=new Cp(R,A,de,fe,ot,$),at=new Qp(R,Lt),ut=new Dp,Y=new Op(de),L=new Wd(R,A,pt,et,f,l),lt=new Vp(R,et,fe),At=new jp(N,we,fe,pt),q=new qd(N,de,we),ct=new of(N,de,we),we.programs=Q.programs,R.capabilities=fe,R.extensions=de,R.properties=Lt,R.renderLists=ut,R.shadowMap=lt,R.state=pt,R.info=we}v!==1009&&(C=new df(v,e.width,e.height,o,s,r));const it=new Zp(R,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=de.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=de.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E!==void 0&&(_t=E,this.setSize(St,bt,!1))},this.getSize=function(E){return E.set(St,bt)},this.setSize=function(E,I,V=!0){if(it.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=E,bt=I,e.width=Math.floor(E*_t),e.height=Math.floor(I*_t),V===!0&&(e.style.width=E+"px",e.style.height=I+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(St*_t,bt*_t).floor()},this.setDrawingBufferSize=function(E,I,V){St=E,bt=I,_t=V,e.width=Math.floor(E*V),e.height=Math.floor(I*V),this.setViewport(0,0,E,I)},this.setEffects=function(E){if(v===1009){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let I=0;I<E.length;I++)if(E[I].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,I,V,O){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,I,V,O),pt.viewport(tt.copy(Rt).multiplyScalar(sn()).round())},this.getScissor=function(E){return E.copy(Qt)},this.setScissor=function(E,I,V,O){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,I,V,O),pt.scissor(Mt.copy(Qt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(E){pt.setScissorTest(ie=E)},this.setOpaqueSort=function(E){Nt=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,V=!0){let O=0;if(E){let k=!1;if(j!==null){const dt=j.texture.format;k=g.has(dt)}if(k){const dt=j.texture.type,yt=m.has(dt),ht=L.getClearColor(),xt=L.getClearAlpha(),wt=ht.r,Bt=ht.g,Xt=ht.b;yt?(x[0]=wt,x[1]=Bt,x[2]=Xt,x[3]=xt,N.clearBufferuiv(N.COLOR,0,x)):(b[0]=wt,b[1]=Bt,b[2]=Xt,b[3]=xt,N.clearBufferiv(N.COLOR,0,b))}else O|=N.COLOR_BUFFER_BIT}I&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),L.dispose(),ut.dispose(),Y.dispose(),Ft.dispose(),Lt.dispose(),A.dispose(),et.dispose(),z.dispose(),ot.dispose(),At.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",Da),it.removeEventListener("sessionend",Ia),ei.stop()};function Ct(E){E.preventDefault(),Xa("WebGLRenderer: Context Lost."),P=!0}function zt(){Xa("WebGLRenderer: Context Restored."),P=!1;const E=we.autoReset,I=lt.enabled,V=lt.autoUpdate,O=lt.needsUpdate,k=lt.type;Gt(),we.autoReset=E,lt.enabled=I,lt.autoUpdate=V,lt.needsUpdate=O,lt.type=k}function vt(E){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){const I=E.target;I.removeEventListener("dispose",se),Pe(I)}function Pe(E){Gn(E),Lt.remove(E)}function Gn(E){const I=Lt.get(E).programs;I!==void 0&&(I.forEach(function(V){Q.releaseProgram(V)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,V,O,k,dt){I===null&&(I=Te);const yt=k.isMesh&&k.matrixWorld.determinantAffine()<0,ht=rc(E,I,V,O,k);pt.setMaterial(O,yt);let xt=V.index,wt=1;if(O.wireframe===!0){if(xt=z.getWireframeAttribute(V),xt===void 0)return;wt=2}const Bt=V.drawRange,Xt=V.attributes.position;let Et=Bt.start*wt,qt=(Bt.start+Bt.count)*wt;dt!==null&&(Et=Math.max(Et,dt.start*wt),qt=Math.min(qt,(dt.start+dt.count)*wt)),xt!==null?(Et=Math.max(Et,0),qt=Math.min(qt,xt.count)):Xt!=null&&(Et=Math.max(Et,0),qt=Math.min(qt,Xt.count));const Me=qt-Et;if(Me<0||Me===1/0)return;ot.setup(k,O,ht,V,xt);let ce,oe=q;if(xt!==null&&(ce=S.get(xt),oe=ct,oe.setIndex(ce)),k.isMesh)O.wireframe===!0?(pt.setLineWidth(O.wireframeLinewidth*sn()),oe.setMode(N.LINES)):oe.setMode(N.TRIANGLES);else if(k.isLine){let ze=O.linewidth;ze===void 0&&(ze=1),pt.setLineWidth(ze*sn()),k.isLineSegments?oe.setMode(N.LINES):k.isLineLoop?oe.setMode(N.LINE_LOOP):oe.setMode(N.LINE_STRIP)}else k.isPoints?oe.setMode(N.POINTS):k.isSprite&&oe.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(de.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ze=k._multiDrawStarts,Tt=k._multiDrawCounts,Ke=k._multiDrawCount,ee=xt?S.get(xt).bytesPerElement:1,ni=Lt.get(O).currentProgram.getUniforms();for(let ke=0;ke<Ke;ke++)ni.setValue(N,"_gl_DrawID",ke),oe.render(ze[ke]/ee,Tt[ke])}else if(k.isInstancedMesh)oe.renderInstances(Et,Me,k.count);else if(V.isInstancedBufferGeometry){const ze=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Tt=Math.min(V.instanceCount,ze);oe.renderInstances(Et,Me,Tt)}else oe.render(Et,Me)};function La(E,I,V,O){F!==null&&E.isNodeMaterial&&F.setObject(O,E),_e===!0&&$.setState(E,V,!1),E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Hi(E,I,O),E.side=0,E.needsUpdate=!0,Hi(E,I,O),E.side=2):Hi(E,I,O)}this.compile=function(E,I,V=null){V===null&&(V=E),F!==null&&F.renderStart(E,I,V),T=Y.get(V),T.init(I),y.push(T),V.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),E!==V&&E.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Yt=this.localClippingEnabled,_e=$.init(this.clippingPlanes,Yt),_e===!0&&$.setGlobalState(this.clippingPlanes,I),F!==null&&lt.render(T.state.shadowsArray,V,I);const O=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const dt=k.material;if(dt)if(Array.isArray(dt))for(let yt=0;yt<dt.length;yt++){const ht=dt[yt];La(ht,V,I,k),O.add(ht)}else La(dt,V,I,k),O.add(dt)}),T=y.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(E,I,V=null){const O=this.compile(E,I,V);return new Promise(k=>{function dt(){if(O.forEach(function(yt){const xt=Lt.get(yt).currentProgram;(xt===void 0||xt.isReady())&&O.delete(yt)}),O.size===0){k(E);return}setTimeout(dt,10)}de.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let gr=null;function ic(E){gr&&gr(E)}function Da(){ei.stop()}function Ia(){ei.start()}const ei=new Ll;ei.setAnimationLoop(ic),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){gr=E,it.setAnimationLoop(E),E===null?ei.stop():ei.start()},it.addEventListener("sessionstart",Da),it.addEventListener("sessionend",Ia),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(E,I);const V=it.enabled===!0&&it.isPresenting===!0,O=C!==null&&(j===null||V)&&C.begin(R,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,I,j),T=Y.get(E,y.length),T.init(I),T.state.textureUnits=Ft.getTextureUnits(),y.push(T),te.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ee.setFromArrayCamera(I):Vt.setFromProjectionMatrix(te,2e3,I.reversedDepth),Yt=this.localClippingEnabled,_e=$.init(this.clippingPlanes,Yt),w=ut.get(E,_.length),w.init(),_.push(w),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const yt=R.xr.getDepthSensingMesh();yt!==null&&_r(yt,I,-1/0,R.sortObjects)}_r(E,I,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Nt,pe),Ye=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ye&&L.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),_e===!0&&$.beginShadows();const k=T.state.shadowsArray;if(lt.render(k,E,I),_e===!0&&$.endShadows(),(O&&C.hasRenderPass())===!1){const yt=w.opaque,ht=w.transmissive;if(T.setupLights(),I.isArrayCamera){const xt=I.cameras;if(ht.length>0)for(let wt=0,Bt=xt.length;wt<Bt;wt++){const Xt=xt[wt];Fa(yt,ht,E,Xt)}Ye&&L.render(E);for(let wt=0,Bt=xt.length;wt<Bt;wt++){const Xt=xt[wt];Na(w,E,Xt,Xt.viewport)}}else ht.length>0&&Fa(yt,ht,E,I),Ye&&L.render(E),Na(w,E,I)}j!==null&&U===0&&(Ft.updateMultisampleRenderTarget(j),Ft.updateRenderTargetMipmap(j)),O&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,I),ot.resetDefaultState(),W=-1,J=null,y.pop(),y.length>0?(T=y[y.length-1],Ft.setTextureUnits(T.state.textureUnits),_e===!0&&$.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function _r(E,I,V,O){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const yt=I.isArrayCamera?Ee:Vt;if(!E.frustumCulled||E.intersectsFrustum(yt)){O&&le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);const ht=et.update(E),xt=E.material;xt.visible&&w.push(E,ht,xt,V,le.z,null,I)}}else if(E.isMesh||E.isLine||E.isPoints){const yt=I.isArrayCamera?Ee:Vt;if(!E.frustumCulled||E.intersectsFrustum(yt)){const ht=et.update(E),xt=E.material;if(O&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),le.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),le.copy(ht.boundingSphere.center)),le.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(xt)){const wt=ht.groups;for(let Bt=0,Xt=wt.length;Bt<Xt;Bt++){const Et=wt[Bt],qt=xt[Et.materialIndex];qt&&qt.visible&&w.push(E,ht,qt,V,le.z,Et,I)}}else xt.visible&&w.push(E,ht,xt,V,le.z,null,I)}}}const dt=E.children;for(let yt=0,ht=dt.length;yt<ht;yt++)_r(dt[yt],I,V,O)}function Na(E,I,V,O){const{opaque:k,transmissive:dt,transparent:yt}=E;T.setupLightsView(V),_e===!0&&$.setGlobalState(R.clippingPlanes,V),O&&pt.viewport(tt.copy(O)),k.length>0&&hs(k,I,V),dt.length>0&&hs(dt,I,V),yt.length>0&&hs(yt,I,V),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Fa(E,I,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){const Et=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new nn(1,1,{generateMipmaps:!0,type:Et?1016:1009,minFilter:1008,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}const dt=T.state.transmissionRenderTarget[O.id],yt=O.viewport||tt;dt.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);const ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),wt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(K),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),Ye&&L.render(V);const Bt=R.toneMapping;R.toneMapping=0;const Xt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),_e===!0&&$.setGlobalState(R.clippingPlanes,O),hs(E,V,O),Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let qt=0,Me=I.length;qt<Me;qt++){const ce=I[qt],{object:oe,geometry:ze,material:Tt,group:Ke}=ce;if(Tt.side===2&&oe.layers.test(O.layers)){const ee=Tt.side;Tt.side=1,Tt.needsUpdate=!0,Ua(oe,V,O,ze,Tt,Ke),Tt.side=ee,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Ft.updateMultisampleRenderTarget(dt),Ft.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,xt,wt),R.setClearColor(K,mt),Xt!==void 0&&(O.viewport=Xt),R.toneMapping=Bt}function hs(E,I,V){const O=I.isScene===!0?I.overrideMaterial:null;for(let k=0,dt=E.length;k<dt;k++){const yt=E[k],{object:ht,geometry:xt,group:wt}=yt;let Bt=yt.material;Bt.allowOverride===!0&&O!==null&&(Bt=O),ht.layers.test(V.layers)&&Ua(ht,I,V,xt,Bt,wt)}}function Ua(E,I,V,O,k,dt){F!==null&&k.isNodeMaterial&&F.setObject(E,k),E.onBeforeRender(R,I,V,O,k,dt),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(R,I,V,O,E,dt),k.transparent===!0&&k.side===2&&k.forceSinglePass===!1?(k.side=1,k.needsUpdate=!0,R.renderBufferDirect(V,I,O,k,E,dt),k.side=0,k.needsUpdate=!0,R.renderBufferDirect(V,I,O,k,E,dt),k.side=2):R.renderBufferDirect(V,I,O,k,E,dt),E.onAfterRender(R,I,V,O,k,dt)}function Ba(E){let I=0;for(const V of E)V.texture!==null&&I++;return I}function Hi(E,I,V){I.isScene!==!0&&(I=Te);const O=Lt.get(E),k=T.state.lights,dt=T.state.shadowsArray,yt=k.state.version,ht=Q.getParameters(E,k.state,dt,I,V,T.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ht);let wt=O.programs;O.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;const Bt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;O.envMap=A.get(E.envMap||O.environment,Bt),O.envMapRotation=O.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,wt===void 0&&(E.addEventListener("dispose",se),wt=new Map,O.programs=wt,O.programVariants=new Map);let Xt=wt.get(xt);if(Xt!==void 0){if(O.currentProgram===Xt&&O.lightsStateVersion===yt)return za(E,ht),Xt}else ht.uniforms=Q.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,V,ht),E.onBeforeCompile(ht,R),Xt=Q.acquireProgram(ht,xt),wt.set(xt,Xt),O.uniforms=ht.uniforms;const Et=O.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=$.uniform),za(E,ht),O.needsLights=oc(E),O.lightsStateVersion=yt,O.needsLights&&(Et.ambientLightColor.value=k.state.ambient,Et.lightProbe.value=k.state.probe,Et.sunLights.value=k.state.sun,Et.sunLightShadows.value=k.state.sunShadow,Et.directionalLights.value=k.state.directional,Et.directionalLightShadows.value=k.state.directionalShadow,Et.spotLights.value=k.state.spot,Et.spotLightShadows.value=k.state.spotShadow,Et.rectAreaLights.value=k.state.rectArea,Et.ltc_1.value=k.state.rectAreaLTC1,Et.ltc_2.value=k.state.rectAreaLTC2,Et.pointLights.value=k.state.point,Et.pointLightShadows.value=k.state.pointShadow,Et.hemisphereLights.value=k.state.hemi,Et.sunShadowMatrix.value=k.state.sunShadowMatrix,Et.sunShadowCascade.value=k.state.sunShadowCascade,Et.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Et.spotLightMatrix.value=k.state.spotLightMatrix,Et.spotLightMap.value=k.state.spotLightMap,Et.pointShadowMatrix.value=k.state.pointShadowMatrix),O.numLightProbeGrids=Ba(T.state.lightProbeGridArray),O.currentProgram=Xt,O.uniformsList=null,Xt}function sc(E,I,V,O,k){const dt=Lt.get(E),yt=dt.currentProgram.id+","+O+","+k;let ht=dt.programVariants.get(yt);return ht===void 0?(ht=Hi(E,I,V),dt.programVariants.set(yt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=O,dt.toneMapping=k),ht}function Oa(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function za(E,I){const V=Lt.get(E);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function rc(E,I,V,O,k){I.isScene!==!0&&(I=Te),Ft.resetTextureUnits();const dt=I.fog,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ht=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Kt.workingColorSpace,xt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,wt=A.get(O.envMap||yt,xt),Bt=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Xt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Et=!!V.morphAttributes.position,qt=!!V.morphAttributes.normal,Me=!!V.morphAttributes.color;let ce=0;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ce=R.toneMapping);const oe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ze=oe!==void 0?oe.length:0,Tt=Lt.get(O),Ke=T.state.lights;if(_e===!0&&(Yt===!0||E!==J)){const me=E===J&&O.id===W;$.setState(O,E,me)}let ee=!1,ni=!1;O.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Ke.state.version||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==wt||O.fog===!0&&Tt.fog!==dt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==$.numPlanes||Tt.numIntersection!==$.numIntersection)||Tt.vertexAlphas!==Bt||Tt.vertexTangents!==Xt||Tt.morphTargets!==Et||Tt.morphNormals!==qt||Tt.morphColors!==Me||Tt.morphTargetsCount!==ze||Tt.numLightProbeGrids!==Ba(T.state.lightProbeGridArray)?ee=!0:(Tt.outputColorSpace!==ht||Tt.toneMapping!==ce)&&(ni=!0):(ee=!0,Tt.__version=O.version);let ke=Tt.currentProgram;(ee===!0||ni===!0)&&(ke=ni===!0?sc(O,I,k,ht,ce):Hi(O,I,k),F&&O.isNodeMaterial&&F.onUpdateProgram(O,ke,Tt));let us=!1,Hn=!1,ii=!1;const Jt=ke.getUniforms(),Fe=Tt.uniforms;if(pt.useProgram(ke.program)&&(us=!0,Hn=!0,ii=!0),O.id!==W&&(W=O.id,Hn=!0),us||J!==E){pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Jt.setValue(N,"projectionMatrix",E.projectionMatrix),Jt.setValue(N,"viewMatrix",E.matrixWorldInverse);const Le=Jt.map.cameraPosition;Le!==void 0&&Le.setValue(N,Oe.setFromMatrixPosition(E.matrixWorld)),fe.logarithmicDepthBuffer&&Jt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Jt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Hn=!0,ii=!0)}if(Tt.needsLights&&(Ke.state.sunShadowMap.length>0&&Jt.setValue(N,"sunShadowMap",Ke.state.sunShadowMap,Ft),Ke.state.directionalShadowMap.length>0&&Jt.setValue(N,"directionalShadowMap",Ke.state.directionalShadowMap,Ft),Ke.state.spotShadowMap.length>0&&Jt.setValue(N,"spotShadowMap",Ke.state.spotShadowMap,Ft),Ke.state.pointShadowMap.length>0&&Jt.setValue(N,"pointShadowMap",Ke.state.pointShadowMap,Ft)),k.isSkinnedMesh){Jt.setOptional(N,k,"bindMatrix"),Jt.setOptional(N,k,"bindMatrixInverse");const me=k.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),Jt.setValue(N,"boneTexture",me.boneTexture,Ft))}k.isBatchedMesh&&(Jt.setOptional(N,k,"batchingTexture"),Jt.setValue(N,"batchingTexture",k._matricesTexture,Ft),Jt.setOptional(N,k,"batchingIdTexture"),Jt.setValue(N,"batchingIdTexture",k._indirectTexture,Ft),Jt.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&Jt.setValue(N,"batchingColorTexture",k._colorsTexture,Ft));const pn=V.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Z.update(k,V,ke),(Hn||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,Jt.setValue(N,"receiveShadow",k.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Fe.envMapIntensity.value=I.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=em()),Hn){if(Jt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&ac(Fe,ii),dt&&O.fog===!0&&at.refreshFogUniforms(Fe,dt),at.refreshMaterialUniforms(Fe,O,_t,bt,T.state.transmissionRenderTarget[E.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){const me=M;let Le=0;for(const Rn of T.state.lightProbeGridArray)Rn.texture!==null&&(me.textures[Le]=Rn.texture,me.min[Le]=Rn.boundingBox.min,me.max[Le]=Rn.boundingBox.max,me.resolution[Le]=Rn.resolution,Le++);for(const Rn in me)me[Rn].length=Le;Fe.probesSH.value=me.textures,Fe.probesMin.value=me.min,Fe.probesMax.value=me.max,Fe.probesResolution.value=me.resolution}qs.upload(N,Oa(Tt),Fe,Ft)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(qs.upload(N,Oa(Tt),Fe,Ft),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Jt.setValue(N,"center",k.center),Jt.setValue(N,"modelViewMatrix",k.modelViewMatrix),Jt.setValue(N,"normalMatrix",k.normalMatrix),Jt.setValue(N,"modelMatrix",k.matrixWorld),O.uniformsGroups!==void 0){const me=O.uniformsGroups;for(let Le=0,Rn=me.length;Le<Rn;Le++){const Ga=me[Le];At.update(Ga,ke),At.bind(Ga,ke)}}return ke}function ac(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.sunLights.needsUpdate=I,E.sunLightShadows.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function oc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,I,V){const O=Lt.get(E);O.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=I,Lt.get(E.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){const V=Lt.get(E);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,V=0){j=E,X=I,U=V;let O=null,k=!1,dt=!1;if(E){const ht=Lt.get(E);if(ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(N.FRAMEBUFFER,ht.__webglFramebuffer),tt.copy(E.viewport),Mt.copy(E.scissor),Pt=E.scissorTest,pt.viewport(tt),pt.scissor(Mt),pt.setScissorTest(Pt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(ht.__hasExternalTextures)Ft.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Bt=E.depthTexture;if(ht.__boundDepthTexture!==Bt){if(Bt!==null&&Lt.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}const xt=E.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);const wt=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(wt[I])?O=wt[I][V]:O=wt[I],k=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?O=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(wt)?O=wt[V]:O=wt,tt.copy(E.viewport),Mt.copy(E.scissor),Pt=E.scissorTest}else tt.copy(Rt).multiplyScalar(_t).floor(),Mt.copy(Qt).multiplyScalar(_t).floor(),Pt=ie;if(V!==0&&(O=H),pt.bindFramebuffer(N.FRAMEBUFFER,O)&&pt.drawBuffers(E,O),pt.viewport(tt),pt.scissor(Mt),pt.setScissorTest(Pt),k){const ht=Lt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,ht.__webglTexture,V)}else if(dt){const ht=I;for(let xt=0;xt<E.textures.length;xt++){const wt=Lt.get(E.textures[xt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xt,wt.__webglTexture,V,ht)}}else if(E!==null&&V!==0){const ht=Lt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,V)}W=-1};function ka(E){const I=Lt.get(E);return(I.__readFormat!==E.format||I.__readType!==E.type)&&(I.__readFormat=E.format,I.__readType=E.type,I.__formatReadable=fe.textureFormatReadable(E.format),I.__typeReadable=fe.textureTypeReadable(E.type)),I}this.readRenderTargetPixels=function(E,I,V,O,k,dt,yt,ht=0){if(!(E&&E.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt],Array.isArray(xt)&&(xt=xt[0])),xt){pt.bindFramebuffer(N.FRAMEBUFFER,xt);try{const wt=E.textures[ht],Bt=wt.format,Xt=wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht);const Et=ka(wt);if(Et.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-O&&V>=0&&V<=E.height-k&&N.readPixels(I,V,O,k,rt.convert(Bt),rt.convert(Xt),dt)}finally{const wt=j!==null?Lt.get(j).__webglFramebuffer:null;pt.bindFramebuffer(N.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(E,I,V,O,k,dt,yt,ht=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt],Array.isArray(xt)&&(xt=xt[0])),xt)if(I>=0&&I<=E.width-O&&V>=0&&V<=E.height-k){pt.bindFramebuffer(N.FRAMEBUFFER,xt);const wt=E.textures[ht],Bt=wt.format,Xt=wt.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ht);const Et=ka(wt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.bufferData(N.PIXEL_PACK_BUFFER,dt.byteLength,N.STREAM_READ),N.readPixels(I,V,O,k,rt.convert(Bt),rt.convert(Xt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Me=j!==null?Lt.get(j).__webglFramebuffer:null;pt.bindFramebuffer(N.FRAMEBUFFER,Me);const ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await uc(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,qt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,dt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(qt),N.deleteSync(ce),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,I=null,V=0){const O=Math.pow(2,-V),k=Math.floor(E.image.width*O),dt=Math.floor(E.image.height*O),yt=I!==null?I.x:0,ht=I!==null?I.y:0;Ft.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,yt,ht,k,dt),pt.unbindTexture()},this.copyTextureToTexture=function(E,I,V=null,O=null,k=0,dt=0){let yt,ht,xt,wt,Bt,Xt,Et,qt,Me;const ce=E.isCompressedTexture?E.mipmaps[dt]:E.image;if(V!==null)yt=V.max.x-V.min.x,ht=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,wt=V.min.x,Bt=V.min.y,Xt=V.isBox3?V.min.z:0;else{const Jt=Math.pow(2,-k);yt=Math.floor(ce.width*Jt),ht=Math.floor(ce.height*Jt),E.isDataArrayTexture?xt=ce.depth:E.isData3DTexture?xt=Math.floor(ce.depth*Jt):xt=1,wt=0,Bt=0,Xt=0}O!==null?(Et=O.x,qt=O.y,Me=O.z):(Et=0,qt=0,Me=0);const oe=rt.convert(I.format),ze=rt.convert(I.type);let Tt;I.isData3DTexture?(Ft.setTexture3D(I,0),Tt=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ft.setTexture2DArray(I,0),Tt=N.TEXTURE_2D_ARRAY):(Ft.setTexture2D(I,0),Tt=N.TEXTURE_2D),pt.activeTexture(N.TEXTURE0),pt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),pt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),pt.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const Ke=pt.getParameter(N.UNPACK_ROW_LENGTH),ee=pt.getParameter(N.UNPACK_IMAGE_HEIGHT),ni=pt.getParameter(N.UNPACK_SKIP_PIXELS),ke=pt.getParameter(N.UNPACK_SKIP_ROWS),us=pt.getParameter(N.UNPACK_SKIP_IMAGES);pt.pixelStorei(N.UNPACK_ROW_LENGTH,ce.width),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ce.height),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,wt),pt.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,Xt);const Hn=E.isDataArrayTexture||E.isData3DTexture,ii=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const Jt=Lt.get(E),Fe=Lt.get(I),pn=Lt.get(Jt.__renderTarget),me=Lt.get(Fe.__renderTarget);pt.bindFramebuffer(N.READ_FRAMEBUFFER,pn.__webglFramebuffer),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Le=0;Le<xt;Le++)Hn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,k,Xt+Le),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(I).__webglTexture,dt,Me+Le)),N.blitFramebuffer(wt,Bt,wt+yt,Bt+ht,Et,qt,Et+yt,qt+ht,N.DEPTH_BUFFER_BIT,N.NEAREST);pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||E.isRenderTargetTexture||Lt.has(E)){const Jt=Lt.get(E),Fe=Lt.get(I);pt.bindFramebuffer(N.READ_FRAMEBUFFER,D),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let pn=0;pn<xt;pn++)Hn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,k,Xt+pn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,k),ii?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.__webglTexture,dt,Me+pn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,dt),k!==0?N.blitFramebuffer(wt,Bt,wt+yt,Bt+ht,Et,qt,Et+yt,qt+ht,N.COLOR_BUFFER_BIT,N.NEAREST):ii?N.copyTexSubImage3D(Tt,dt,Et,qt,Me+pn,wt,Bt,yt,ht):N.copyTexSubImage2D(Tt,dt,Et,qt,wt,Bt,yt,ht);pt.bindFramebuffer(N.READ_FRAMEBUFFER,null),pt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ii?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Tt,dt,Et,qt,Me,yt,ht,xt,oe,ze,ce.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,dt,Et,qt,Me,yt,ht,xt,oe,ce.data):N.texSubImage3D(Tt,dt,Et,qt,Me,yt,ht,xt,oe,ze,ce):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,dt,Et,qt,yt,ht,oe,ze,ce.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,dt,Et,qt,ce.width,ce.height,oe,ce.data):N.texSubImage2D(N.TEXTURE_2D,dt,Et,qt,yt,ht,oe,ze,ce);pt.pixelStorei(N.UNPACK_ROW_LENGTH,Ke),pt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee),pt.pixelStorei(N.UNPACK_SKIP_PIXELS,ni),pt.pixelStorei(N.UNPACK_SKIP_ROWS,ke),pt.pixelStorei(N.UNPACK_SKIP_IMAGES,us),dt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&N.generateMipmap(Tt),pt.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),pt.unbindTexture()},this.resetState=function(){X=0,U=0,j=null,pt.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const $o=["spruce","aspen"],Zo=["spruce","aspen","stump","rat","rabbit","mantle","mantle-n","branch","branch-n","bark","bark-n","stone","stone-n","sky","fir","sedge","prairie","moss","soil","cedar","feathers","willow","weed","fern"],Jo=["spruce","aspen","bole","stump","rat","rabbit","juvenile","owl","stone","branch","willow","weed","fern"],sr=i=>window.fieldFiles?.[i]??"./field/"+i;async function im(i){const t=await(await fetch(sr(i+".bin"))).arrayBuffer(),e=new DataView(t),n=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getFloat32(8,!0),a=new Float32Array(n*3),o=new Float32Array(n*3),l=new Float32Array(n*2);for(let u=0;u<n;u++){const p=12+u*14;for(let f=0;f<3;f++)a[u*3+f]=e.getInt16(p+f*2,!0)*r/32767,o[u*3+f]=e.getInt8(p+6+f)/127;for(let f=0;f<2;f++)l[u*2+f]=e.getUint16(p+10+f*2,!0)/65535}const c=12+14*n,h=n>65535?new Uint32Array(t.slice(c),0,s):new Uint16Array(t,c,s),d=new Be;return d.setAttribute("position",new je(a,3)),d.setAttribute("normal",new je(o,3)),d.setAttribute("uv",new je(l,2)),d.setIndex(new je(h,1)),d}async function sm(i){const t={},e={},n={},s=new ih;let r=0;const a=()=>i(++r/(Zo.length+Jo.length+$o.length));return await Promise.all([...$o.map(async o=>{const l=await fetch(sr(o+"-tips.bin"));t[o]=new Float32Array(await l.arrayBuffer()),a()}),...Zo.map(async o=>{const l=await s.loadAsync(sr(o+".webp"));l.flipY=!1,l.wrapS=1e3,o!=="sky"&&(l.wrapT=1e3),!o.endsWith("-n")&&o!=="sky"&&(l.colorSpace=ln),l.anisotropy=o==="mantle"?8:4,e[o]=l,a()}),...Jo.map(async o=>{n[o]=await im(o),a()})]),{maps:e,meshes:n,tips:t}}const ge=Math.PI*2,rm=Math.PI/180,ft=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ue=(i,t,e)=>i+(t-i)*e,ra=i=>i*i*(3-2*i),st=(i,t,e)=>ra(ft((e-i)/(t-i))),jt=(i,t,e,n)=>Ue(i,t,1-Math.exp(-e*n)),he=i=>i-ge*Math.floor((i+Math.PI)/ge),Hl=i=>Math.round(360+i*180/Math.PI)%360,Ma=i=>["N","NE","E","SE","S","SW","W","NW"][Math.round(Hl(i)/45)%8],zn=i=>({x:Math.sin(i),z:-Math.cos(i)}),xe=(i,t)=>Math.atan2(t.x-i.x,i.z-t.z),Wt=(i,t)=>Math.hypot(t.x-i.x,t.z-i.z),Vl=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y,i.z-t.z);function Ne(i){let t=i;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Ae(i,t){const e=Math.floor(i),n=Math.floor(t),s=(a,o)=>{let l=Math.imul(a,1588635695)^Math.imul(o,1117695901);return l=Math.imul(l^l>>>15,2246822519),((l^l>>>13)>>>0)/2147483648-1},r=ra(i-e);return Ue(Ue(s(e,n),s(e+1,n),r),Ue(s(e,n+1),s(e+1,n+1),r),ra(t-n))}const es=i=>{const t=Math.floor((i+24)%24*60+1e-4);return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},ns=216;function Sa(i){return 45+Math.sin(i*.035+.42)*18+Math.sin(i*.088-.73)*4+Math.sin(i*.016)*12}function dn(i,t){const e=Sa(t),n=6.4+2.9*Math.cos(t*.06)+30*Math.exp(-((t+102)**2)/1440)+8*Math.exp(-((t-85)**2)/1511);return Math.abs(i-e)-n+Ae(i*.1,t*.1)*1.65+Ae(i*.34,t*.34)*.31}function fn(i,t){const e=Math.sqrt(i*i+t*t),n=dn(i,t),s=Ae(i*.024+7,t*.024+9),r=2.7+1.9*Ae(i*.012+12,t*.012-2)+.86*s+.21*Ae(i*.056,t*.056)+.04*Ae(i*.19,t*.19),a=Math.max(.57,r)+st(58,231,e)*(6+6*Ae(i*.009,t*.009+34)),o=3.4*Math.exp(-(i*i/790+(t-5)**2/340)),l=1-.71*Math.exp(-(((i+.162*t)/97)**2)),c=st(203,451,e)*(55+37*Ae(i*.005,t*.005)+17*s+6*Ae(i*.055,t*.055))*l;return Ue(Math.max(-2.4,n*.16),a+o,st(.4,26,n))+c}const Xe=(i,t)=>Math.max(0,fn(i,t)),Fi=(i,t,e=0)=>({x:i,y:Xe(i,t)+e,z:t}),Ve=(i,t,e,n,s,r="post")=>({...Fi(i,t,e),name:n,angle:s,kind:r}),Zt=Ve(0,0,5.8,"Nest tree",0,"nest"),We=[Zt,Ve(-14,-30,1.77,"North fence",.42),Ve(13,-46,2.9,"River snag",.72,"snag"),Ve(-56,-16,3.55,"Old pine",1.42,"snag"),Ve(-53,14,1.72,"South fence",1.55),Ve(-12,42,2.95,"Grove edge",2.63,"snag"),Ve(25,29,1.82,"Marsh post",-2.47),Ve(76,-15,4.2,"East bank",-1.07,"snag"),Ve(102,-93,3.8,"Oxbow",-1,"snag"),Ve(-41,-90,4.3,"Aspen rise",.41,"snag"),Ve(-93,-67,1.9,"West gate",1.12),Ve(-105,84,3.59,"Upper meadow",2.71,"snag"),Ve(73,104,2.93,"Sand bar",-.73,"snag"),Ve(-31,134,2.59,"South saddle",2.33,"snag"),Ve(125,27,1.91,"High pass",-.8),Ve(-4,-152,3.7,"North ridge",.24,"snag")],Bn={x:-.815,z:.088,y:Zt.y+.17},Wl=[[{x:-.681,y:Zt.y+.215,z:-.234},{x:-1.19,y:Zt.y+1.59,z:-1.93}],[{x:-1.06,y:Zt.y+.275,z:.192},{x:-2.31,y:Zt.y+1.28,z:-1.7}]],Xl=i=>({x:i.x-Math.cos(i.angle)*1.33,z:i.z-Math.sin(i.angle)*1.33});function mr(i,t){return Wt({x:i,z:t},Zt)<16?"Nest tree":Math.abs(dn(i,t))<8?"Reed beds":dn(i,t)<0?t<-52?"Oxbow":"River bend":t<-112?"North ridge":t>84?"Upper meadow":i>50?"East bank":i<-64?"Pine hollow":"West meadow"}function Jn(i,t){const e=Ae(15+i*.018,t*.018)+.34*Ae(i*.05,t*.05-55),n=st(14,93,Math.hypot(i,t));return ft(st(-.15,.57,e)*n+.78*st(137,200,Math.hypot(i,t))+.22*st(19,1,Math.abs(dn(i,t)))*n)}function ya(i,t){return(.19+.24*st(-.6,.8,Ae(i*.14,t*.14))+.11*Ae(i*.46,t*.46))*(1-.54*Jn(i,t))}function am(){const i=Ne(9411),t=[],e=(n,s,r,a=!0)=>{t.push({...Fi(n,s,-.23),height:r,radius:r*.0125,seed:Math.floor(i()*1e8),live:a})};for(let n=0;n<4900;n++){const s=(i()-.5)*492,r=(i()-.5)*492;dn(s,r)<.7||i()>.012+Jn(s,r)*.57||Math.abs(s)<15&&r<12&&r>-73||Math.hypot(s,r)<16||We.some(a=>Wt({x:s,z:r},a)<7)||t.some(a=>Wt(a,{x:s,z:r})<3.05)||e(s,r,4.5+i()*11+Jn(s,r)*5.4,i()>.05)}for(const[n,s,r]of[[-5,5,14],[6,9,17],[9,12,14],[-9,-8,12],[-16,-13,16],[-12,-10,9],[16,-13,8],[18,-15,14],[22,-19,9],[-21,-4,11],[25,-4,12],[-5,12,19],[3,14,10]])e(n,s,r);return t}const Ui=am();function om(){const i=[],t=new Map;for(const e of Ui){if(e.live||e.height<7||Math.hypot(e.x,e.z)>180)continue;const n=Math.atan2(-e.z,-e.x),s=Ui.filter(c=>c!==e&&Wt(c,e)<12);let r=-1,a=n;for(let c=0;c<12;c++){const h=n+c*Math.PI/6,d=Math.cos(h),u=Math.sin(h),p={x:e.x+d*2.4,z:e.z+u*2.4},v=s.reduce((g,m)=>Math.min(g,Wt(m,p)-m.radius),5)+.44*Math.cos(n-h);v>r&&(r=v,a=h)}const o=mr(e.x,e.z),l=(t.get(o)??0)+1;t.set(o,l),i.push({x:e.x+1.33*Math.cos(a),z:e.z+1.33*Math.sin(a),y:e.y+e.height*(.532+e.seed%9*.005),angle:Math.atan2(Math.sin(a),Math.cos(a)),name:o+" · dead limb "+l,kind:"branch"})}return i}const ql=om(),rr=[...We,...ql],Yl=()=>({bank:0,pitch:0,beat:!1,tuck:!1,feet:!1,brake:!1}),ar=.237,lm=1.37,zs=9.81,cm=.318,hm=1.21;class um{x=Zt.x;y=Zt.y+ar;z=Zt.z;perch=Zt;mode="perch";heading=0;bank=0;gamma=0;pitch=0;speed=0;vx=0;vy=0;vz=0;stamina=1;phase=.38;beating=0;flare=0;feet=1;spread=0;tuck=0;airTime=0;restTime=0;stall=0;dive=0;load=0;travel=0;high=0;lift=0;drag=0;alpha=0;launchBeat=0;get flying(){return this.mode==="air"}get agl(){return Math.max(0,this.y-Xe(this.x,this.z))}get groundSpeed(){return Math.hypot(this.vx,this.vz)}setDown(t,e){this.x=t.x,this.z=t.z,this.y=t.y+ar,this.mode=e?"perch":"earth",this.perch=e,this.restTime=0,this.speed=this.vx=this.vy=this.vz=this.alpha=this.stall=this.drag=this.lift=0,this.bank=this.pitch=this.gamma=this.dive=0,this.feet=1,this.tuck=0,this.beating=0,this.flare=0}launch(t=this.heading,e){if(this.flying)return;this.heading=t;const n=!!this.perch&&e!==void 0&&e<-.15;this.speed=n?5.86:this.perch?6.58:5.32,this.gamma=n?ft(e*.53,-.44,-.12):this.perch?.105:.53,this.vy=this.speed*Math.sin(this.gamma),this.phase=.69,this.stamina=Math.max(.075,this.stamina-.022),this.beating=n?0:1,this.launchBeat=n?0:this.perch?.54:1.36,this.airTime=0,this.mode="air",this.perch=null}step(t,e,n,s){if(!this.flying)return this.restTime+=t,this.spread=jt(this.spread,0,8.6,t),this.stamina=ft(this.stamina+t*.048),!1;this.airTime+=t,this.launchBeat=Math.max(0,this.launchBeat-t);const r=this.launchBeat>0,a=s?.flare??(e.brake?1:0),o=s?.tuck??(e.tuck&&!e.brake?1:0),l=(s?.beat??e.beat)||r,c=e.pitch,h=this.speed,d=lm+this.load+n.wet*.11,u=1-st(.24,1.6,this.agl),p=ft(.59+.45*st(.045,.33,this.stamina)-.12*n.wet);this.tuck=jt(this.tuck,o,6.9,t),this.feet=jt(this.feet,(s?.feet??e.feet)||a>.58?1:0,14,t),this.flare=jt(this.flare,a,10,t),this.spread=jt(this.spread,1-this.tuck*.45,12,t);const f=l&&this.tuck<.45?p:0;this.beating=jt(this.beating,f,11,t);const v=this.phase;this.phase=(this.phase+t*(3.42+this.beating*.69+.43*this.flare))%1;const g=this.beating>.19&&v>.8&&this.phase<.2,m=(s?1.148:.935)-.32*this.flare,x=ft(s?.bank??e.bank*m,-m,m);this.bank=jt(this.bank,x,this.tuck>.5?3.4:4.5,t);const b=Math.sin(this.bank),M=Math.cos(this.bank),w=.5+.5*Math.cos(this.phase*ge),T=cm*(1-.53*this.tuck+.09*this.flare),_=.5*hm*h*h*T,y=s?.path??-.102+c*.515+.31*this.beating-.9*this.tuck+.28*this.flare,C=r?Math.max(y,this.airTime<.17?.24:.035):y,R=ft(C-this.gamma,-.95,.87),P=d*(zs*Math.cos(this.gamma)+h*R*2.38)/Math.max(.51,M),F=d*this.beating*(4.12+w*2.85+2.8*this.flare),H=ft((P-F)/Math.max(.25,_),-.32,1.63+.36*this.flare),D=ft((P-F-_*1.7)/(d*zs));this.stall=jt(this.stall,D,6,t),this.alpha=jt(this.alpha,H*.184-.048,11,t),this.lift=_*H+F;const G=(.071+.016*this.tuck)*(1-.31*u),X=.048-.017*this.tuck+.014*n.wet+.017*this.feet;this.drag=_*(X+G*H**2+this.flare*(.46+.33*this.feet));const U=s?ft(1-(h-s.speed)*.33,.12,1):1-.48*st(10,17,h),W=(d*this.beating*(3.48+w*2.16+1.96*ft((7-h)/3))*(1-.85*this.flare)*U-this.drag)/d-zs*Math.sin(this.gamma),J=(this.lift*M/d-zs*Math.cos(this.gamma))/Math.max(h,3.2),tt=this.lift*b/(d*Math.max(h,3.9)*Math.max(.46,Math.cos(this.gamma)));this.gamma=ft(this.gamma+J*t,-1.29,.89),this.heading=he(this.heading+tt*t),this.speed=ft(this.speed+W*t,2.3,26);const Mt=this.speed*Math.cos(this.gamma),Pt=zn(this.heading);return this.vx=Pt.x*Mt+n.wind.x,this.vz=Pt.z*Mt+n.wind.z,this.vy=this.speed*Math.sin(this.gamma)+n.vertical(this),this.pitch=jt(this.pitch,this.gamma+this.alpha*.56+.58*this.flare,10,t),this.dive=jt(this.dive,st(-.38,-1.07,this.gamma),9,t),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t,this.travel+=t*Math.hypot(this.vx,this.vy,this.vz),this.high=Math.max(this.high,this.agl),this.stamina=ft(this.stamina+t*Ue(.006,-.018-this.load*.02,this.beating)),g}}function Kl(i,t,e){const n=i.feet,s=e*(1-.39*i.flare),r=n*e,a=s*(1-n),o=-.132*(1+.12*s),l=-.021*(1-.306*s);return{y:o*Math.cos(t)-l*Math.sin(t)+.041*a-.023*r,z:o*Math.sin(t)+l*Math.cos(t)-.055*r,angle:-1.19*a+.68*r,length:1-.58*a,width:1-.32*a,depth:1-.64*a}}function dm(i){const t=st(.04,.96,i.spread+.36*i.tuck),e=Kl(i,-1.26*t*(1-.39*i.flare),t),n=e.y-.105*e.length*Math.cos(e.angle)+.016*e.depth*Math.sin(e.angle),s=e.z-.105*e.length*Math.sin(e.angle)-.016*e.depth*Math.cos(e.angle),r=Math.sin(i.bank)*n,a=n*Math.cos(i.bank),o=s*Math.cos(i.pitch)+a*Math.sin(i.pitch);return{x:i.x+r*Math.cos(i.heading)-o*Math.sin(i.heading),y:i.y+a*Math.cos(i.pitch)-s*Math.sin(i.pitch),z:i.z+o*Math.cos(i.heading)+r*Math.sin(i.heading)}}const fm=[...Ui.map(i=>({x:i.x,z:i.z,base:i.y,tip:i.y+i.height,radius:i.radius})),...We.filter(i=>i.kind!=="post").map(i=>{const t=Xl(i);return{...t,base:Xe(t.x,t.z),tip:i.y+(i===Zt?4.67:1.72),radius:i===Zt?.39:.225}})],aa=new Map,oa=(i,t)=>i+t*1e3;for(const i of fm){const t=oa(Math.floor(i.x/12),Math.floor(i.z/12)),e=aa.get(t)??[];e.push(i),aa.set(t,e)}const Qo=new Map;function ba(i){const t=Math.floor(i.x/12),e=Math.floor(i.z/12),n=oa(t,e);let s=Qo.get(n);if(!s){s=[];for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=aa.get(oa(t+r,e+a));o&&s.push(...o)}Qo.set(n,s)}return s}class jo{constructor(t,e,n){this.to=t;const s=t.kind==="hunt"?t.point.sound:t.point;this.target={x:s.x,y:t.kind==="hunt"?Xe(s.x,s.z):t.point.y,z:s.z};const r=t.point,a=Wt(r,e),o=Math.abs(he(xe(e,r)-e.heading)),l=e.flying?Math.max(5,e.speed*.94+o*e.speed*.53):3.7,c=r.y+ar-e.y,h=c>0?c*(1.83+n.windSpeed*.14):Math.abs(c)*1.23;t.kind==="perch"&&(a<Math.max(l,h)||o>1.43&&e.flying&&a<23)&&this.circle(e,n)}to;age=0;closest=1/0;retries=0;waypoint=null;committed=!1;target;last=1/0;climb=!1;behind=0;get point(){return this.waypoint??this.target}circle(t,e){const n=this.to.point,r=(t.flying&&t.speed>9?t.heading:e.windFrom+Math.PI)+(this.retries%2===0?.37:-.46),a=zn(r),o=ft(19+Math.max(0,t.y-n.y)*1.19+t.speed*.46,21,65),l=n.x+a.x*o,c=n.z+a.z*o;this.waypoint={x:l,z:c,y:Math.max(n.y+4,Xe(l,c)+8)},this.last=1/0,this.committed=!1,this.behind=0}guide(t,e,n){this.age+=t;const s=this.to,r=s.point,a=s.kind==="hunt",o=s.kind==="perch",l=Wt(e,r);if(a){const Yt=s.point,te=Yt.mode!=="hidden"&&l<8.7;if(te||n.time-Yt.heardAt<.6){const Oe=zn(Yt.heading),le=ft(l/Math.max(4,e.groundSpeed),.025,.78),Te=te?Yt.speed*le*.88:0;this.target.x=(te?Yt.x:Yt.sound.x)+Oe.x*Te,this.target.z=(te?Yt.z:Yt.sound.z)+Oe.z*Te,this.target.y=Xe(this.target.x,this.target.z)}}if(this.waypoint){const Yt=Wt(e,this.waypoint);Yt<6.7||Yt>this.last+.018&&this.last<14?(this.waypoint=null,this.closest=1/0,this.last=1/0,this.behind=0):this.last=Math.min(this.last,Yt)}const c=this.point,h=Wt(e,c),d=xe(e,c),u=zn(d),p=e.vx*u.x+e.vz*u.z,f=!this.waypoint&&s.kind!=="return",v=f&&h<12,g=n.wind.x*Math.cos(d)+n.wind.z*Math.sin(d),m=u.x*n.wind.x+u.z*n.wind.z,x=Math.asin(ft(g/Math.max(e.speed*Math.cos(e.gamma),4),-.87,.87));let b=d-x;f&&(this.closest=Math.min(this.closest,h),this.behind=p<-.13?this.behind+t:0,o&&(h>this.closest+1.38&&this.closest<7||this.behind>1.9)&&this.age>1.4&&(this.retries++,this.circle(e,n)));const M=f&&h<(a?5.5:6.4);M&&(this.committed=!0);let w=13,T=0;for(const Yt of ba(e)){if(e.y>Yt.tip+.45||Yt.base>e.y+3)continue;const te=Yt.x-e.x,Oe=Yt.z-e.z,le=u.x*te+u.z*Oe;if(le<=0||le>=w||le>h-.76)continue;const Te=te*u.z-Oe*u.x,Ye=Yt.radius+.98;if(Math.abs(Te)>Ye)continue;T=(Te>=0?1:-1)*Math.atan2(Ye-Math.abs(Te)+.43,Math.max(1,le-1.4)),w=le}b+=T;const _=he(b-e.heading),y=ft(_*(h<5?5.26:3.38),-2.1,2.1),C=Math.atan2(y*Math.max(e.speed,4)*Math.max(.51,Math.cos(e.gamma)),9.81)+.18*_,R=Math.abs(_),P=st(.35,1.58,R),F=c.y+ar,H=e.agl,D=Math.min(h,Math.max(3,Math.min(11,e.speed*1.15))),X=Xe(e.x+u.x*D,e.z+u.z*D)+Math.min(5.2,Math.max(0,h-D)*.31),U=f?F+st(11,56,h)*6.4:F+2,j=Math.max(X,U),J=(v?F:Math.max(F,j))-e.y,tt=ft(Math.max(2,p,e.speed*.44+m*.57),1.7,23),Mt=Math.max(.16,h/tt),Pt=J/Mt,K=ft((Pt-e.vy)*.38/Math.max(Mt,.32),-3.9,3.9),mt=n.vertical(e),St=Pt+K-mt;let bt=Math.asin(ft(St/Math.max(3,e.speed),-.89,.69));if(!v){const Yt=ft((X-e.y)/Math.max(D,3),-.94,.63);bt=Math.max(bt,Yt)}P>.01&&!M&&(bt=Ue(bt,ft((Math.max(F+2,X)-e.y)*.15,-.18,.5),P));const _t=J>1.1&&bt>.18,Nt=o?5.2:5.92,pe=ft(9.35+Math.max(0,-m)*.63,8.5,13.3),Rt=f?Ue(Nt,pe,st(.7,a?8:14,h)):pe+1,Qt=ft((e.speed-Rt)*.116),ie=o?st(7.2,1.25,h):st(4.8,.25,h),Vt=f&&h<(a?4.35:4.04),Ee=ft(Qt*(1-.64*P)+ie*(o?.54:.38),0,.89);this.climb?this.climb=e.speed<Rt+.27||bt>.04:this.climb=e.speed<Rt-1.3&&bt>-.31||bt>.161;const _e=(this.climb||_t||e.stall>.18||H<1.4&&!M||P>.48&&e.speed<9.8)&&!(a&&bt<-.09&&e.speed>5.28);return{bank:C,path:ft(bt,-1.05,.75),beat:_e,flare:f?Ee:Qt*.6,tuck:bt<-.72&&h>9?.46:0,feet:Vt,speed:Rt}}}function pm(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const p=i[u].index;for(let f=0;f<p.count;++f)d.push(p.getX(f)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(const h in r){const d=tl(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);const f=tl(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function tl(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new je(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,p=h.count;u<p;u++)for(let f=0;f<e;f++){const v=h.getComponent(u,f);o.setComponent(u+d,f,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const nt=(i=0,t=0,e=0)=>new B(i,t,e),En=i=>nt(i.x,i.y,i.z);function hi(i){const t=pm(i);if(!t)throw Error("Incompatible vertex layouts");for(const e of i)e.dispose();return t}function vn(i,t,e=!0){const n=new be(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function Tn(i,t,e=.6,n=16777215){const s=new Rl({map:i,color:n,roughness:.88});return t&&(s.normalMap=t,s.normalScale.setScalar(e)),s}class An{pos=[];uv=[];faces=[];col=[];normals=[];add(t,e,n,s,r){return this.pos.push(t,e,n),this.uv.push(s,r),this.pos.length/3-1}quad(t,e,n,s,r=!1){r?this.faces.push(t,n,e,t,s,n):this.faces.push(t,e,n,t,n,s)}finish(){const t=new Be;return t.setAttribute("position",new ue(this.pos,3)),this.uv.length&&t.setAttribute("uv",new ue(this.uv,2)),this.col.length&&t.setAttribute("color",new ue(this.col,3)),t.setIndex(this.faces),this.normals.length?t.setAttribute("normal",new ue(this.normals,3)):t.computeVertexNormals(),t.computeBoundingSphere(),t}}function Je(i,t,e,n=7,s=1,r=.065){const a=new An;let o=nt(0,0,1),l=0;for(let c=0;c<i.length;c++){const h=i[c];c&&(l+=h.distanceTo(i[c-1]));const d=i[Math.min(c+1,i.length-1)].clone().sub(i[Math.max(0,c-1)]).normalize();Math.abs(o.dot(d))>.995&&(o=nt(1,0,0));const u=d.clone().cross(o).normalize();o=u.clone().cross(d).normalize();const p=Ue(t,e,c/(i.length-1));for(let f=0;f<=n;f++){const v=ge*f/n,g=p*(1+r*(Math.sin(v*3+c*.4)+.5*Math.cos(v*5+c*2))),m=h.clone().addScaledVector(o,g*Math.cos(v)).addScaledVector(u,g*Math.sin(v)),x=a.add(m.x,m.y,m.z,f/n*s,l/(ge*t)*s);c&&f&&a.quad(x-n-2,x-n-1,x,x-1)}}return a.finish()}function or(i,t,e,n=!1){const s=new Pi(i,t,e.length);return e.forEach((r,a)=>s.setMatrixAt(a,r)),s.castShadow=n,s.receiveShadow=!0,s.computeBoundingSphere(),s}const as=(i,t=0,e=1,n=e,s=e)=>new It().makeRotationY(t).scale(nt(e,n,s)).setPosition(i.x,i.y,i.z),$l={follow:"Close follow",eyes:"Owl’s view",wide:"Wide follow"},Ys=["follow","eyes","wide"],Yr=(i,t,e,n)=>he(i+jt(0,he(t-i),e,n));class mm{lens=new un(35,1,.022,1480);mode="follow";reduced=!1;focus=1.32;aperture=3.2;zoom=1;yaw=0;pitch=0;dragging=!1;hold=0;first=!0;pivot=nt();offset=nt();aim=nt();yawTrail=.08;roll=0;airborne=!1;zero=nt();observed="follow";tracking=!1;nestShot=!1;restLook=0;lookingHome=!1;surveying=!1;orbitX=0;orbitY=0;lastSound=-1;get firstPerson(){return this.mode==="eyes"}get isPortrait(){return!this.firstPerson&&this.mode==="follow"&&!this.tracking}resize(t,e){this.lens.aspect=t/e,this.lens.updateProjectionMatrix()}resetSession(){this.first=!0,this.airborne=!1,this.lastSound=-1,this.roll=0,this.resetDrag()}cycle(t){this.set(Ys[(Ys.indexOf(this.mode)+1)%Ys.length],t)}set(t,e){this.mode=t,this.lookingHome=this.surveying=!1,this.resetDrag(),e.bird.flying||(e.listening||(e.look=e.bird.perch?-.19:-.03),this.firstPerson&&(e.bird.heading=e.intent))}watchNest(t){if(!t.home)return;t.listen(!1);const e=!this.lookingHome;this.set("follow",t),this.lookingHome=e}get watchingNest(){return this.lookingHome}resetDrag(){this.pitch=this.yaw=this.hold=this.orbitX=this.orbitY=0,this.zoom=1}survey(t,e,n){if(this.firstPerson||t.listening||t.bird.flying||this.mode==="wide"){this.pan(t,e,n);return}this.surveying||this.resetDrag(),this.surveying=!0,this.lookingHome=!1,t.intent=he(t.intent+e),t.look=ft(t.look-n,-1.26,.9)}pan(t,e,n){const s=t.bird;!s.flying&&(this.firstPerson||this.surveying)?(t.intent=he(t.intent+e),t.look=ft(t.look-n,-1.45,1.24)):s.flying?(this.yaw=he(this.yaw+e),this.pitch=ft(this.pitch-n,-1.21,1.09)):(this.orbitX=he(this.orbitX+e),this.orbitY=ft(this.orbitY-n,-1.3,.82),(this.mode==="wide"||t.listening)&&(t.intent=he(t.intent+e))),this.hold=3.4}magnify(t){this.zoom=ft(this.zoom*Math.exp(t),.62,3.35)}attention(t,e){const n=t.bird,s=t.air.time;this.hold=Math.max(0,this.hold-e);const r=t.quarry;let a=t.intent,o=t.look,l=0;const c=t.listening&&r,h=t.home;(!h||t.listening)&&(this.lookingHome=!1),(n.flying||t.listening)&&(this.surveying=!1);const d=h&&!this.lookingHome&&!t.carry&&!t.feeding&&(t.flights===0||n.restTime>=5.6);if(this.tracking=n.flying||t.listening||this.surveying||this.mode==="wide",this.nestShot=h&&!d,this.first&&(this.restLook=n.perch?.angle??n.heading),n.flying!==this.airborne&&(this.airborne=n.flying,this.resetDrag(),n.flying?this.yawTrail=n.heading:this.restLook=n.perch?.angle??n.heading),!this.dragging&&this.hold===0&&n.flying&&(this.yaw=Yr(this.yaw,0,4.6,e),this.pitch=jt(this.pitch,0,4.6,e)),n.flying){a=n.heading+ft(this.yaw,-2.09,2.09)+n.bank*.29,o=n.gamma*.66+this.pitch-.065;const u=t.guide?.point;if(u&&!this.dragging&&!this.hold){const p=Wt(n,u);p>.8&&(a=n.heading+ft(he(xe(n,u)-n.heading),-1.3,1.3),o=ft(Math.atan2(u.y-n.y,p),-1.19,.66))}}else if(t.feeding||t.carry&&h||this.lookingHome)a=xe(n,Bn),o=-.149-.05*Math.sin(4.6*t.brood.serving);else if(c&&!this.firstPerson){const u=r.sound;a=xe(n,u),o=Math.atan2(r.y-n.y,Wt(n,u)),this.lastSound!==r.id&&(this.orbitX=0,this.orbitY=0),a+=this.orbitX,o+=this.orbitY}else if(!this.tracking&&!this.firstPerson){const u=(n.restTime+1)%23.7,p=u<6.1?1.12:u<9.76?.59:u<10.78?.33:u<12.14?.08:u<17.72?.89:1.22,f=d?1.437:this.restLook;if(a=f+p+.048*Math.sin(s*.65),o=(u>9.76&&u<12.14?-.44:-.06)+.024*Math.sin(s*.91),!t.carry&&!this.dragging&&this.hold===0){const v=n.restTime%(48.31-22*t.air.wet);l=st(16.1,16.57,v)*(1-st(18.94,19.46,v))*(1-t.call),a+=l*(f+1.94-a+.122*Math.sin(s*8.3)),o+=l*(-1.04+.13*Math.cos(s*9.4))}}if(!n.flying){let u=a-.68;t.feeding||h&&t.carry||this.lookingHome?u=a-.133:!this.firstPerson&&this.isPortrait?u=d?1.435:this.restLook:this.firstPerson&&(u=n.heading+Math.sign(he(a-n.heading))*Math.max(0,Math.abs(he(a-n.heading))-1.1)),n.heading=Yr(n.heading,u,4.6,e)}return this.lastSound=t.selected?.id??-1,{bearing:a,pitch:o,call:t.call,listening:t.listening,offering:t.offering,preen:l,startle:t.startle}}update(t,e,n){const s=t.bird,r=this.lens,a=t.air.time,o=this.first||this.observed!==this.mode,l=En(s),c=nt(),h=nt();let d=1,u=-1,p=0,f=35;const v=this.mode==="wide",g=ft(1.34-r.aspect,0,1),m=this.reduced?0:1;if(r.near=this.firstPerson?.044:.022,this.firstPerson){r.position.copy(e.eye);const x=e.gazeBearing,b=e.tilt;r.rotation.set(b,-x,m*(-s.bank*.1-e.tilt*.005),"YXZ"),f=(t.listening?55:74)+g*11,u=t.selected?Wt(s,t.selected):11,d=t.listening?.5:0}else{if(s.flying){this.yawTrail=Yr(this.yawTrail,s.heading,this.reduced?5.5:8.7,n);const b=this.yawTrail+this.yaw,M=zn(b),w=(v?3.85:2.14)+Math.min(1.08,s.speed*.049)+g*1.11,T=t.guide?.to.kind==="hunt",_=ft(s.gamma*(T?.83:.63)+this.pitch-.294-(T?.112:0),-1.26,1.05),y=w*Math.cos(_);c.set(-M.x*y,-w*Math.sin(_),-M.z*y);const C=v?.88:.46;h.set(M.x*C,.105+C*Math.sin(_)*.61,M.z*C),f=(v?62:49)+g*7+m*st(7,19,s.speed)*7,p=-s.bank*(this.reduced?.028:.178),d=T?.59:.34}else if(t.listening||v||this.surveying){const b=t.listening?t.selected:null,M=b?xe(s,b.sound)+this.orbitX:t.intent,w=zn(M),T=b?1.44:v?2.75:1.67,_=b?.41:.54,y=b?Math.atan2(b.y-s.y-_,Wt(s,b.sound)+T):this.surveying?t.look:-.27,C=ft(y+this.orbitY,-1.35,.85),R=b||this.surveying?.34*(1-g*.72):0;if(c.set(-w.x*T-w.z*R,_-Math.sin(C)*T,-w.z*T+w.x*R),b){const P=Wt(s,b.sound);h.set(w.x*P,b.y-s.y+.14+Math.tan(this.orbitY)*P,w.z*P),u=c.distanceTo(h),h.sub(c).setLength(2.35).add(c)}else this.surveying?h.set(w.x*3,.06+Math.tan(C)*3,w.z*3):h.set(w.x*.97,.1+Math.tan(C),w.z*.97);f=b?30:v?59:43,d=b?1.28:this.surveying?.14:.85}else{const b=t.home&&!this.nestShot,M=this.nestShot,w=M&&!t.feeding&&!t.carry?st(36,61,t.brood.young[0].age):0,T=M?.14:b?.245:this.restLook-1.17,_=M?1.71+w*.475:b?1.317:1.49,y=T+this.orbitX+m*.018*Math.sin(a*.286),C=(M?.28-w*.095:b?-.012:.11)-this.orbitY,R=M?-.378-w*.153:b?.284*(1-g*1.23):.081*(1-g);c.set(Math.sin(y)*_*Math.cos(C),Math.sin(C)*_,Math.cos(y)*_*Math.cos(C)),h.set(R*Math.cos(this.orbitX),M?.016+w*.43:.026+Math.min(.12,(this.zoom-1)*.078),-R*Math.sin(this.orbitX)),t.home||(c.applyAxisAngle(nt(0,1,0),-2*this.restLook+Math.PI),h.applyAxisAngle(nt(0,1,0),-this.restLook)),b&&(h.x/=Math.max(1,this.zoom),h.z/=Math.max(1,this.zoom)),s.mode==="earth"&&(c.y+=.325,h.y-=.022,h.x-=.056*g,c.multiplyScalar(1+.155*g)),d=M?2.38-w*1.4:3.19,f=(M?35+10*w:34.7)+g*(M?32:9),u=c.distanceTo(e.eye.clone().sub(l))}const x=o?1:1-Math.exp(-n*(s.flying?12.7:t.listening?6.3:this.dragging?18:4.31));if(!o&&this.offset.dot(c)<0&&this.offset.lengthSq()>.01){const b=Math.hypot(c.x,c.z),M=Math.atan2(this.offset.x,this.offset.z),w=Math.atan2(c.x,c.z),T=M+he(w-M)*x,_=jt(Math.hypot(this.offset.x,this.offset.z),b,8,n);this.offset.set(_*Math.sin(T),jt(this.offset.y,c.y,8,n),_*Math.cos(T))}else this.offset.lerp(c,x);this.offset.lengthSq()<.397&&this.offset.setLength(.63),this.aim.lerp(h,x),this.roll=o?p:jt(this.roll,p,9,n),this.pivot.copy(l).add(this.aim),r.position.copy(l).add(this.offset),this.clip(l,r.position),r.up.set(0,1,0),r.lookAt(this.pivot),r.rotateZ(this.roll),u<0&&(u=Math.max(.14,r.position.distanceTo(l)))}r.fov=o?f/this.zoom:jt(r.fov,f/this.zoom,11.4,n),r.fov=ft(r.fov,11,94),this.focus=o?u:jt(this.focus,u,9,n),this.aperture=o?d:jt(this.aperture,d,7.6,n),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.first=!1,this.observed=this.mode}clip(t,e){const n=this.zero.copy(e).sub(t),s=n.x**2+n.z**2;let r=1;if(s>.001)for(const a of ba(t)){const o=a.x-t.x,l=a.z-t.z,c=ft((o*n.x+l*n.z)/s);if(t.y+n.y*c>a.tip+.13)continue;const d=a.radius+.14,u=(n.x*c-o)**2+(n.z*c-l)**2;if(u>d*d)continue;const p=c-Math.sqrt((d*d-u)/s);p>.15&&(r=Math.min(r,p))}e.copy(t).addScaledVector(n,r),e.y=Math.max(e.y,Xe(e.x,e.z)+.28)}}const gm=`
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
`,_m=`
varying vec3 vDir;
void main() {
 vDir=position;
 vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=p.xyww;
}
`,vm=gm+`
varying vec3 vDir;
void main(){gl_FragColor=vec4(firmament(normalize(vDir)),1.);}
`;class xm{sun=new nr;ambient=new va;bounce=new nr;key=new B;target=new B;mood={ripple:{value:new B(0,0,-30)},disturbance:{value:Array.from({length:8},()=>new ae(0,-40,0,0))},clouds:{value:null},hazeColor:{value:new Ot},sunDir:{value:new B},moonDir:{value:new B},sun:{value:1},dusk:{value:1},night:{value:0},overcast:{value:0},moon:{value:0},seconds:{value:0},keyLight:{value:new Ot},ambientLight:{value:new Ot},haze:{value:.004},drift:{value:new kt},wind:{value:new kt},wet:{value:0}};fog=new da("#9d9e99",.005);constructor(t,e){this.mood.clouds.value=e.maps.sky;const n=new be(new dr(1300,48,24),new tn({uniforms:this.mood,vertexShader:_m,fragmentShader:vm,depthWrite:!1,side:1}));n.frustumCulled=!1,n.renderOrder=800;for(const a of[n,this.sun,this.ambient,this.bounce])a.layers.enable(1);const s=this.sun;s.castShadow=!0;const r=s.shadow;r.mapSize.set(2048,2048),r.camera.near=.1,r.camera.far=146,r.radius=2.3,r.bias=-18e-5,r.normalBias=.013,t.fog=this.fog,t.add(n,s,s.target,this.ambient,this.bounce)}update(t,e,n){const s=this.mood,r=t.sunBearing,a=t.solar,o=s.sunDir.value.set(Math.sin(r)*Math.cos(a),Math.sin(a),-Math.cos(r)*Math.cos(a)),l=s.moonDir.value.set(-.224,.243+t.night*.187,-.94).normalize(),c=t.rain+.42*t.fog,h=t.sunlight,d=t.night,u=t.dusk;s.dusk.value=u,s.moon.value=t.moonlight,s.night.value=d,s.sun.value=h,s.overcast.value=ft(c),s.seconds.value=t.time,s.wind.value.set(t.wind.x,t.wind.z),s.drift.value.set(t.drift.x,t.drift.z),s.wet.value=t.groundWet;const p=s.hazeColor.value.setRGB(.497,.637,.731);p.lerp(Nn.setRGB(.269,.231,.211),u*h).lerp(Nn.setRGB(.238,.233,.273),u*(1-h)),p.lerp(Nn.setRGB(.25,.334,.413),ft(c)),p.lerp(Nn.setRGB(.035,.065,.099),d),this.fog.color.copy(p),this.fog.density=s.haze.value=.0039+t.fog*.018+t.rain*.003+d*.0011,this.key.copy(o).lerp(l,st(.16,.68,d)).normalize(),this.key.y=Math.max(.15,this.key.y),this.key.normalize();const f=this.sun.shadow,v=n?6.8:24;Object.assign(f.camera,{left:-v,right:v,bottom:-v,top:v}),f.camera.updateProjectionMatrix(),f.normalBias=n?.0022:.012,this.sun.position.copy(e).addScaledVector(this.key,65),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.color.setRGB(1,.904,.79).lerp(Nn.setRGB(1,.555,.271),u),this.sun.color.lerp(Nn.setRGB(.476,.684,1),d),this.sun.intensity=(h*Ue(3.48,5.15,u)+d*.57*t.moonlight)*(1-c*.78),this.ambient.color.setRGB(.645,.792,1).lerp(Nn.setRGB(.34,.565,.85),d),this.ambient.groundColor.setRGB(.373,.291,.204).lerp(Nn.setRGB(.077,.11,.161),d),this.ambient.intensity=Ue(Ue(1.18,1.85,h),.49,d)*(1-c*.18),this.bounce.position.set(-3,1.7,4),this.bounce.intensity=(.53+.32*h)*(1-d*.82),this.bounce.color.setRGB(.83,.84,1).lerp(Nn.setRGB(1,.82,.68),u*h),s.keyLight.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI),s.ambientLight.value.copy(this.ambient.color).multiplyScalar(this.ambient.intensity/Math.PI)}}const Nn=new Ot,Zl=`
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
`;function Jl(i){return i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float")?1016:1009}const Mm=`
varying vec2 vUv;
uniform sampler2D frame,depthTex;
uniform vec2 resolution;
uniform float focus,aperture,nearPlane,farPlane,exposure,night,adapt,grain;
float rangeAt(vec2 uv){
 float z=texture2D(depthTex,uv).r;
 return nearPlane*farPlane/(farPlane-z*(farPlane-nearPlane));
}
float rand(vec2 q){return fract(52.982*(fract(dot(q,vec2(.06711056,.00583715)))));}
vec3 lens(vec2 uv,float dist){
 vec3 tex=texture2D(frame,uv).rgb;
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
  vec3 c=texture2D(frame,tap).rgb;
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
`;class Sm{constructor(t){this.gl=t;const e=t.extensions.has("EXT_color_buffer_float")?Math.min(2,t.capabilities.maxSamples):0;this.rt=new nn(8,8,{type:Jl(t),depthTexture:new li(8,8,1014),samples:e}),this.material=new tn({uniforms:{frame:{value:this.rt.texture},depthTex:{value:this.rt.depthTexture},resolution:{value:new kt(8,8)},focus:{value:1},aperture:{value:0},night:{value:0},adapt:{value:0},nearPlane:{value:0},farPlane:{value:0},grain:{value:0},exposure:{value:1}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Mm,depthTest:!1,depthWrite:!1}),this.scene.add(new be(new ti(2,2),this.material))}gl;rt;scene=new cr;screen=new ls(-1,1,1,-1,0,1);material;resize(t,e){this.rt.setSize(t,e),this.material.uniforms.resolution.value.set(t,e),this.gl.setSize(t,e,!1)}draw(t,e,n,s,r,a=0){const o=this.material.uniforms;o.focus.value=s,o.aperture.value=r,o.nearPlane.value=e.near,o.farPlane.value=e.far,o.night.value=n.night,o.adapt.value=a,o.exposure.value=1.07+.64*n.night+.28*n.rain+a*(.24+n.night*1.96),o.grain.value=ft(Math.floor(n.time*17)%127,0,127),this.gl.setRenderTarget(this.rt),this.gl.render(t,e),this.gl.setRenderTarget(null),this.gl.render(this.scene,this.screen)}dispose(){this.material.dispose(),this.rt.dispose()}}const $e=1024,wi=512;class ym{shade=new Uint8Array($e*$e*4);constructor(){const t=wi/$e;for(let e=0;e<$e;e++){const n=(e+.5)*t-wi/2;for(let s=$e/2-110;s<$e/2+269;s++){const r=(s+.5)*t-wi/2,a=ft(-dn(r,n)*.16+.012,0,2);this.shade[(e*$e+s)*4+3]=Math.round(a*127.5)}}for(const e of Ui)this.paint(e.x,e.z,e.height*.18,e.height,1);for(const e of We)e.kind!=="post"&&this.paint(e.x-1.35,e.z,1.1,3,.64)}paint(t,e,n,s,r){const a=(t/wi+.5)*$e,o=(e/wi+.5)*$e,l=Math.max(1.4,n*1.44*$e/wi);for(let c=Math.max(0,Math.floor(o-l));c<Math.min($e,o+l);c++)for(let h=Math.max(0,Math.floor(a-l));h<Math.min($e,a+l);h++){const d=((c-o)**2+(h-a)**2)/(l*l);if(d>1)continue;const u=4*(c*$e+h),p=(1-d)*r*255;s>=3.5&&(this.shade[u]=Math.max(this.shade[u],p),this.shade[u+2]=Math.max(this.shade[u+2],Math.min(255,s*10*(1-d*.78)))),this.shade[u+1]=Math.max(this.shade[u+1],p*(s>3.5?.71:1))}}texture(){const t=new ur(this.shade,$e,$e);return t.magFilter=1006,t.minFilter=1008,t.generateMipmaps=!0,t.needsUpdate=!0,t}}const bm=`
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
`;function Em(i,t,e){const n=new cr,s=new ls(-1.14,1.14,1.84,-.08,.1,8),r=new nr(16772554,1.42);r.position.set(2,4,3),n.add(new va(14938111,10454098,2.65),r,new be(t,e)),s.position.set(-.15,0,3);const a=new nn(384,320,{samples:4,generateMipmaps:!0,minFilter:1008}),o=i.getRenderTarget();return i.setClearColor(0,0),i.setRenderTarget(a),i.render(n,s),i.setRenderTarget(o),a}class Tm{rows=[];x=-1024;z=-1024;shade=new ym;constructor(t,e,n,s){const r=Ne(7058),a={willow:[],stone:[],fern:[],weed:[]},o=(l,c,h,d)=>{const u=fn(c,h);if(u<(l==="stone"?-.18:.025)||We.some(g=>Wt(g,{x:c,z:h})<2.32))return;const p=l==="stone",f=p?u-d*.33:u-.054,v=d*(p?.49+r()*.74:.78+r()*.5);a[l].push({x:c,z:h,matrix:as({x:c,y:f,z:h},r()*ge,d,v,d*(.77+r()*.55))}),(p||l==="willow")&&this.shade.paint(c,h,d*(p?.99:.78),d*(p?.69:1.61),.89)};for(let l=0;l<17400;l++){const c=r()*431-213,h=r()*431-213,d=dn(c,h);if(d<-.25)continue;const u=st(9,1,d),p=Jn(c,h),f=Ae(c*.079+26,h*.079);if((f>.07||u>.6)&&r()<.072+p*.21+u*.69){const v=.45+r()**2*1.33;for(let g=0;g<2+r()*3;g++)o("willow",c+r()*4-2,h+r()*4-2,v*(.59+.51*r()))}else if(r()<.23+p*.4+u*.24){const v=r()>.29+p*.57?"weed":"fern";for(let g=0;g<3;g++)o(v,c+r()*2,h+r()*2,.67+r()*.97)}if(r()<u*.57+st(.48,.84,f)*.28){const v=.36+r()**3*1.46;for(let g=0;g<4;g++)o("stone",c+r()*2.4,h+r()*2.4,v*(.14+r()**2))}}for(let l=0;l<77;l++){const c=r()*ge,h=2+r()*20;o(l%4===2?"fern":"weed",Math.sin(c)*h,Math.cos(c)*h,.64+r()*.8)}for(const l of["willow","fern","weed","stone"]){const c=a[l],h=l==="stone"?Tn(e.maps.stone,e.maps["stone-n"],.74,11316895):new Zn({side:2,map:e.maps[l],color:l==="willow"?11712913:10855552,alphaTest:.34});l!=="stone"&&(h.onBeforeCompile=v=>{v.uniforms.disturbance=s.disturbance,v.uniforms.seconds=s.seconds,v.uniforms.wind=s.wind,v.vertexShader=`uniform vec4 disturbance[8];uniform vec2 wind;uniform float seconds;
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
      `)});const d={stone:180,willow:180,fern:120,weed:160}[l],u=new Pi(e.meshes[l],h,d),p={stone:37,willow:35,fern:18,weed:16}[l];u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const f={kind:l,items:c,object:u,radius:p};if(l==="willow"){const v=Em(n,e.meshes.willow,h),g=new Pi(new ti(2.28,1.92).translate(0,.88,0),new Zn({map:v.texture,side:2,alphaTest:.23,color:14013893}),c.length*3);g.frustumCulled=!1,g.layers.enable(1),t.add(g),f.far=g}this.rows.push(f)}}update(t,e){if(Math.abs(t-this.x)+Math.abs(e-this.z)<3)return;this.x=t,this.z=e;const n=new It,s=new It,r=new It;for(const a of this.rows){let o=0,l=0;const c=a.radius,h=a.object,d=a.far,u=[],p=m=>(m.x-t)**2+(m.z-e)**2;for(const m of a.items)p(m)<c*c&&u.push(m);const f=h.instanceMatrix.count;u.length>f&&u.sort((m,x)=>p(m)-p(x));const v=u.length>f?Math.sqrt(p(u[f])):c,g=d?a.items:u;for(const m of g){const x=(m.x-t)**2+(m.z-e)**2;let b=0;if(x<v*v&&o<f&&(b=ft((v-Math.sqrt(x))*.27),r.copy(m.matrix),d||r.multiply(n.makeScale(1,b,1)),h.setMatrixAt(o++,r)),d&&b<1&&x<36100)for(let M=0;M<3;M++)r.copy(m.matrix).multiply(s.makeRotationY(M*1.046)),r.multiply(n.makeScale(1,(1-b)*(1-.1*M),1)),d.setMatrixAt(l++,r)}h.count=o,h.instanceMatrix.needsUpdate=!0,d&&(d.count=l,d.instanceMatrix.needsUpdate=!0)}}}function wm(i,t){let e=Sa(i),n=e+t*53;for(let s=0;s<11;s++){const r=(e+n)*.5;dn(r,i)>0?n=r:e=r}return(e+n)*.5}function Am(i,t,e,n){const s=Ne(24865),r=[],a=[];for(const p of[-1,1])for(let f=-231;f<231;f+=.65+s()*.41){const v=wm(f,p),g=Ae(v*.088,f*.081+9),m=Ae(v*.21,f*.073);if(g>.04&&s()<.29+.42*g){const M=.17+.73*s()**2;for(let w=0;w<4+s()*5;w++){const T=v+(s()*2-.81)*2.6*p,_=f+(s()-.5)*4,y=fn(T,_),C=M*(.17+s()**2*1.2);y<-.51*C||(r.push(as({x:T,y:y-.11*C,z:_},ge*s(),C,C*(.25+s()*.48),C*(.77+s()*.87))),n.paint(T,_,C*1.23,1,.71))}}if(m<-.34||g>.61||s()<.21)continue;const x=.71+s()*2.62,b=.58+.64*s()+.34*m;for(let M=0;M<6+s()*9;M++){const w=v+(s()-.56)*x*p,T=f+(s()-.5)*2.46,_=fn(w,T);if(_<-.42||_>.34)continue;const y=b*(.55+s()*.58);a.push(as({x:w,y:_-.038,z:T},s()*ge,.63+s()*.48,y,.67+s()*.53))}}const o=new ga(1,1),l=o.getAttribute("position");for(let p=0;p<l.count;p++){const f=l.getX(p),v=l.getZ(p),g=l.getY(p),m=1+.18*Ae(f*3+g,v*2);l.setXYZ(p,(f+.21*g)*m,(g-.13*v)*m,v*m)}o.computeVertexNormals();const c=or(o,Tn(t.maps.stone,t.maps["stone-n"],.65,8683120),r);c.layers.enable(1);const h=new An;for(let p=0;p<17;p++){const f=p*2.4+s()*.34,v=Math.cos(f),g=Math.sin(f),m=.19*s(),x=.009+s()*.016,b=.45+s()*.73,M=s()*.39+.047,w=h.add(v*m-x*g,0,g*m+x*v,0,0);h.add(v*m+x*g,0,g*m-x*v,1,0),h.add(v*(m+M*.21)+x*g*.62,b*.68,g*(m+M*.21)-x*v*.62,.86,.64),h.add(v*(m+M*.21)-x*g*.62,b*.68,g*(m+M*.21)+x*v*.62,.14,.64),h.add(v*(m+M),b,g*(m+M),.5,1),h.quad(w,w+1,w+2,w+3),h.faces.push(w+3,w+2,w+4);const T=s(),_=.165+.175*T,y=.252+.116*T,C=.069+.067*T;for(const R of[.19,.24,.68,.74,1.38])h.col.push(_*R,y*R,C*R)}const d=new Zn({vertexColors:!0,side:2,color:12301723});d.onBeforeCompile=p=>{p.uniforms.wind=e.wind,p.uniforms.seconds=e.seconds,p.vertexShader=`uniform vec2 wind;uniform float seconds;
`+p.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 base=instanceMatrix[3].xz;
    float bend=sin(dot(base,vec2(.59,.22))+seconds*2.)*.056+.079;
    vec2 delta=bend*wind*position.y*position.y;
    transformed.xz+=delta.x*instanceMatrix[0].xz+delta.y*instanceMatrix[2].xz;
   `)};const u=or(h.finish(),d,a);u.layers.enable(1),i.add(c,u)}class Rm{mirror=new un;target;projection=new It;dir=nt();origin=nt();mesh;constructor(t,e,n,s){this.target=new nn(864,512,{type:Jl(e)}),this.mirror.layers.set(1),this.mesh=new be(new ti(920,1e3),new tn({uniforms:{...t,shore:{value:n},bed:{value:s},bank:{value:this.target.texture},reflection:{value:this.projection}},vertexShader:`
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
   `})),this.mesh.rotation.x=-Math.PI/2}draw(t,e,n){const s=this.mirror;n.getWorldPosition(this.origin),n.getWorldDirection(this.dir),this.origin.y*=-1,this.dir.y*=-1,s.position.copy(this.origin),s.up.set(0,1,0).applyQuaternion(n.quaternion),s.up.y*=-1,s.lookAt(this.origin.add(this.dir)),s.aspect=n.aspect,s.fov=n.fov*1.07,s.near=.04,s.far=n.far,s.updateProjectionMatrix(),s.updateMatrixWorld(),this.projection.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);const r=t.getRenderTarget(),a=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.target),t.render(e,s),t.setRenderTarget(r),t.shadowMap.autoUpdate=a}}const Cm=`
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
`,Pm=Zl+bm+`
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
`;function el(i=1){const t=new An,e=[],n=[];for(let a=-362;a<=362;a+=i)n.push(Math.sign(a)*(Math.abs(a)*.82+.044*Math.max(0,Math.abs(a)-230)**2));const s=n.length;for(let a=0;a<s;a++)for(let o=0;o<s;o++){const l=n[o],c=n[a],h=t.add(l,fn(l,c)-.012,c,l,c);e.push(dn(l,c),Jn(l,c),ya(l,c)),o&&a&&t.quad(h-s-1,h-s,h,h-1,!0)}const r=t.finish();return r.setAttribute("habitat",new ue(e,3)),r}const Lm=`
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
`,Dm=Zl+`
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
`;class nl{constructor(t,e,n,s){this.reed=s;const r=new ah,a=new An,o=Ne(86);if(s)for(let h=0;h<2;h++){const d=h*.53*Math.PI,u=Math.cos(d)*1.05,p=Math.sin(d)*1.05;a.add(-u,0,-p,0,0),a.add(u,0,p,1,0),a.add(u-.21,1,p,1,1),a.add(-u-.21,1,-p,0,1),a.quad(h*4,h*4+1,h*4+2,h*4+3)}else for(let h=0;h<6;h++){const d=o()*ge,u=Math.cos(d),p=Math.sin(d),f=.69+o()*.56,v=.012+.011*o(),g=.04+o()*.22,m=.1+.23*o(),x=a.add(u*g-p*v,0,p*g+u*v,0,0);a.add(u*g+p*v,0,p*g-u*v,1,0),a.add(u*(g+m*.34)+p*v*.62,f*.64,p*(g+m*.34)-u*v*.62,1,.61),a.add(u*(g+m*.34)-p*v*.62,f*.64,p*(g+m*.34)+u*v*.62,0,.61),a.add(u*(g+m),f,p*(g+m),.5,1),a.quad(x,x+1,x+2,x+3),a.faces.push(x+3,x+2,x+4)}const l=a.finish();r.setAttribute("position",l.attributes.position),r.setAttribute("uv",l.attributes.uv),r.setIndex(l.index);const c=s?71e3:41500;this.places=new js(new Float32Array(c*4),4).setUsage(35048),this.blades=new js(new Float32Array(c*2),2).setUsage(35048),r.setAttribute("place",this.places),r.setAttribute("blade",this.blades),this.object=new be(r,new tn({side:2,uniforms:{...t,canopy:{value:n},sedge:{value:e.maps.sedge}},defines:s?{REEDS:1}:{},vertexShader:Lm,fragmentShader:Dm})),this.object.frustumCulled=!1}reed;object;places;blades;lastX=-1024;lastZ=-1024;cache=new Map;update(t,e){const n=this.reed?10:3.6,s=Math.floor(t/n),r=Math.floor(e/n);if(this.lastX===s&&this.lastZ===r)return;this.lastX=s,this.lastZ=r;const a=new Set;let o=0;for(let l=-5;l<=5;l++)for(let c=-5;c<=5;c++){if(l*l+c*c>32)continue;const h=s+l,d=r+c,u=h+","+d;a.add(u);let p=this.cache.get(u);if(!p){const f=Ne((Math.imul(h,7347352)^Math.imul(d,72559))+(this.reed?55:777)),v=[];for(let g=0;g<(this.reed?655:395);g++){const m=(h+f())*n,x=(d+f())*n,b=fn(m,x);if(b<.03||Jn(m,x)*.44>f())continue;const M=f()*ge,w=this.reed&&dn(m,x)<2.1,T=ya(m,x)*(.62+f()*.71)*(w?2.58:this.reed?1.34:.99);v.push(m,b-.036,x,T,Math.cos(M),Math.sin(M))}p=new Float32Array(v),this.cache.set(u,p)}for(let f=0;f<p.length;f+=6)this.places.setXYZW(o,p[f],p[f+1],p[f+2],p[f+3]),this.blades.setXY(o,p[f+4],p[f+5]),o++}for(const l of this.cache.keys())a.has(l)||this.cache.delete(l);this.places.needsUpdate=this.blades.needsUpdate=!0,this.object.geometry.instanceCount=o}}class Im{river;brush;clumps;blades;constructor(t,e,n,s){this.brush=new Tm(t,e,s,n),Am(t,e,n,this.brush.shade);const r=this.brush.shade.texture(),a=new be(el(),new tn({lights:!0,uniforms:{...Al.clone(gt.lights),...n,canopy:{value:r},prairie:{value:e.maps.prairie},soil:{value:e.maps.soil},moss:{value:e.maps.moss}},vertexShader:Cm,fragmentShader:Pm}));a.receiveShadow=!0;const o=new be(el(4),a.material);o.layers.set(1),t.add(a,o),this.river=new Rm(n,s,r,e.maps.soil),t.add(this.river.mesh),this.clumps=new nl(n,e,r,!0),this.blades=new nl(n,e,r,!1),t.add(this.clumps.object,this.blades.object),this.update(Zt.x,Zt.z)}update(t,e){this.brush.update(t,e),this.clumps.update(t,e),this.blades.update(t,e)}}function ts(i,t,e,n,s){const r=e.clone().sub(t).normalize(),a=nt(r.z,0,-r.x).normalize().applyAxisAngle(r,s).multiplyScalar(n),o=i.add(t.x-a.x,t.y-a.y,t.z-a.z,0,1);i.add(t.x+a.x,t.y+a.y,t.z+a.z,1,1),i.add(e.x+a.x,e.y+a.y,e.z+a.z,1,0),i.add(e.x-a.x,e.y-a.y,e.z-a.z,0,0),i.quad(o,o+1,o+2,o+3)}function Nm(i,t){const e=Ne(i),n=[],s=new An,r=(e()-.5)*.047,a=.66+e()*.78;n.push(Je([nt(0,-.02,0),nt(0,.09,0),nt(r*.22,.42),nt(r,.98,0)],.014,.0018,9));for(let o=0;o<128;o++){const l=o*2.4+e()*.57,c=.085+.905*o/128;if(t&&c>.49&&c<.65)continue;const h=Math.cos(l),d=Math.sin(l),u=!t&&c>.054+e()*.33,p=Math.pow(1-c,.65)*a*(u?.125+.116*e():.027+.125*e()),f=nt(c*r,c,0),v=f.clone().add(nt(h*p,p*(c*.62-.54+e()*.25),d*p)),g=f.clone().lerp(v,.59);if(g.y-=p*.12,n.push(Je([f,g,v],.0014+p*.011,35e-5,4,1,.12)),!u)continue;const m=v.clone().add(nt(h*.021,.009,d*.021)),x=4+Math.floor(e()*5);for(let b=0;b<x;b++){const M=b%2===0?1:-1,w=.14+b/x*.8,T=f.clone().lerp(m,w);T.y-=Math.sin(w*Math.PI)*p*.12;const _=(.04+e()*.044)*(.078+Math.pow(1-c,.53))*(1-w*.36),y=l+M*(.47+.32*e()),C=e()*.8-.54+c*.22,R=T.clone().add(nt(Math.cos(y)*_,_*C,Math.sin(y)*_));ts(s,T,R,_*.5,M*(.3+e()*.92)),b<3&&ts(s,T,R,_*.44,-M*(.5+e()*.51))}ts(s,g,m,.032*(1.1-c),.3),ts(s,g,m,.04*(1.1-c),-1.03)}return{trunk:hi(n),leaves:t?null:s.finish()}}function Fm(i,t,e){const n=Ne(e),s=t==="aspen",r=i.tips[t],a=new An,o=nt(),l=nt(),c=nt();for(let u=0;u<r.length;u+=4){const p=r[u],f=r[u+1],v=r[u+2],g=r[u+3],m=Math.atan2(v-(s?.196*f:0),p),x=n()<g*.53?3:s&&n()<.38?1:2;for(let b=0;b<x;b++){const M=m+n()*2.4-1.2,w=(s?.058:.064)*(.6+.68*n())*(.91+.34*g),T=s?n()*1.78-.91:.05+n()*.76-.32*(1-f);o.set(Math.cos(M),T,Math.sin(M)).normalize(),l.set(p,f,v).addScaledVector(o,-.46*w),c.copy(l).addScaledVector(o,w),ts(a,l,c,w*(s?.29:.496),b*1.46+n()-.57)}}const h=i.meshes[t].clone();if(s)return{trunk:hi([h,i.meshes.bole.clone()]),leaves:a.finish()};const d=Je([nt(0,-.02),nt(0,.04),nt(.001,.118,.001),nt(0,.26)],.011,.0039,8);return{trunk:hi([h,d]),leaves:a.finish()}}function Um(i){return i.live?i.height<11.6&&(i.seed%13===3||dn(i.x,i.z)<15&&i.seed%4!==1)?7:i.height<15.1&&i.seed%9<4?6:i.seed%5:5}function Bm(i,t,e,n,s=!1){const r=new cr,a=new nr(16776172,1.8);a.position.set(-3,5,2),r.add(new va(14018558,9273182,2.4),a,vn(t.trunk,e)),t.leaves&&r.add(vn(t.leaves,n));const o=s?.53:.32,l=new ls(-o,o,.53,-.53,.05,6);l.position.set(0,.5,2);const c=new nn(s?640:384,640,{generateMipmaps:!0,minFilter:1008,samples:4}),h=i.getRenderTarget();return i.setRenderTarget(c),i.setClearColor(0,0),i.render(r,l),i.setRenderTarget(h),c}function Kr(i,t,e){const n=i.onBeforeCompile.bind(i);i.customProgramCacheKey=()=>"canopy-"+e,i.onBeforeCompile=(s,r)=>{n(s,r);const a=s;a.uniforms.wind=t.wind,a.uniforms.seconds=t.seconds,a.uniforms.traveler={value:t.disturbance.value[0]};const o=`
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
`,c="#include <morphtarget_vertex>";a.vertexShader=l+`uniform vec2 wind;uniform float seconds;
`+a.vertexShader.replace(c,o+c),a.fragmentShader=l+a.fragmentShader.replace("#include <alphatest_fragment>",`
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
  `)}}class Om{stands=[];x=1e3;z=0;constructor(t,e,n,s){const r=Tn(n.maps.bark,n.maps["bark-n"],.42,12367791),a=new Zn({map:n.maps.bark,color:11644328}),o=new Zn({map:n.maps.fir,alphaTest:.24,color:8426617,side:2}),l=new Zn({map:n.maps.spruce,side:2,color:12371897,alphaTest:.22}),c=new Zn({map:n.maps.aspen,side:2,color:12170898,alphaTest:.45});Kr(a,s,"stem");for(const f of[o,l,c])Kr(f,s,"tips");const h=Ne(617),d=Ui.slice();for(let f=0;f<7200;f++){const v=h()*ge,g=192+h()*318,m=Math.sin(v)*g,x=Math.cos(v)*g;Math.max(Math.abs(m),Math.abs(x))<228||d.push({x:m,z:x,y:fn(m,x)-.58,height:5+h()*18,seed:f*23,radius:.13,live:!0})}const u=Array.from({length:8},()=>[]);for(const f of d)u[Um(f)].push(f);for(let f=0;f<8;f++){const v=u[f],g=f===7?c:f===6?l:o,m=f<6?Nm(651+f*211,f===5):Fm(n,f===7?"aspen":"spruce",f*213),x=Bm(e,m,r,g,f===7),b=new Zn({map:x.texture,side:2,alphaTest:.38,color:12960696});b.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <beginnormal_vertex>",`
       vec3 offset=cameraPosition-instanceMatrix[3].xyz;
       vec3 objectNormal=normalize(vec3(offset.x,length(offset.xz)*.61,offset.z));
      `).replace("#include <begin_vertex>",`
        vec3 transformed=vec3(position.x*objectNormal.z,position.y,-position.x*objectNormal.x);
      `)},Kr(b,s,"far");const M=new Pi(new ti(f===7?1.15:.72,1.06).translate(0,.5,0),b,v.length),w=new Pi(m.trunk,a,175),T=m.leaves?new Pi(m.leaves,g,175):null;for(const _ of[w,M,T])_&&(_.frustumCulled=!1,_!==M&&(_.receiveShadow=_.castShadow=!0),t.add(_),_.layers.enable(1));this.stands.push({near:w,needles:T,far:M,trees:v,map:x})}const p=[];for(let f=0;f<97;f++){const v=h()*ge,g=12+h()*161,m=Math.sin(v)*g,x=Math.cos(v)*g;fn(m,x)<.17||p.push(as({x:m,y:Xe(m,x)-.055,z:x},h()*ge,.45+h()*.88))}t.add(or(n.meshes.stump,Tn(n.maps.stump),p)),this.update(Zt),this.perches(t,n,r)}update(t){if(Math.abs(t.x-this.x)+Math.abs(t.z-this.z)<3.5)return;this.x=t.x,this.z=t.z;const e=new It,n=nt();for(const s of this.stands){let r=0,a=0;for(const o of s.trees){const l=(t.x-o.x)**2+(t.z-o.z)**2,c=l<47**2&&r<s.near.instanceMatrix.count,h=o.height*(.63+o.seed%82*.0099);n.set(h,o.height,h),c&&(e.makeRotationY(o.seed).scale(n).setPosition(o.x,o.y,o.z),s.near.setMatrixAt(r,e),s.needles?.setMatrixAt(r,e),r++),(!c||l>25**2)&&(e.identity().scale(n).setPosition(o.x,o.y,o.z),s.far.setMatrixAt(a++,e))}for(const o of[s.near,s.needles,s.far])o&&(o.count=o===s.far?a:r,o.instanceMatrix.needsUpdate=!0)}}perches(t,e,n){const s=Tn(e.maps.branch,e.maps["branch-n"],.94),r=Ne(36),a=[],o=Tn(e.maps.cedar),l=[];for(const c of We){const h=new Un;h.position.set(c.x,c.y,c.z),h.rotation.y=-c.angle;const d=Xe(c.x,c.z)-c.y-.25;if(c.kind==="post"){const p=vn(new ci(.243,-d,.243),o);p.position.y=d/2,h.add(p);const f=r()-.5;for(const v of[-2,-1,1,2]){const g=v*3.25,m=c.x+g*Math.cos(c.angle),x=c.z+g*Math.sin(c.angle),b=1.1+r()*.47;l.push(as({x:m,y:Xe(m,x)+b*.44,z:x},f*.29,.115,b,.12))}}else{const u=vn(e.meshes.branch,s);u.scale.set(1.08,.74,1.26),u.position.set(-.28,-.117,.022),h.add(u);const p=c.kind==="nest",f=p?.43:.24,v=p?4.62:1.72,g=Xl(c),m=Xe(g.x,g.z)-c.y-.37,x=[nt(-1.49,m),nt(-1.46,m+.49,.11),nt(-1.36,-1.65,.04),nt(-1.33,-.095,0),nt(-1.52,1.12,-.12),nt(-1.44,v-.32,-.19),nt(-1.34,v,-.17)];h.add(vn(Je(x,f*1.44,f*.31,24,2.3),n));for(let b=0;b<9;b++){const M=b*2.4,w=nt(-1.43+Math.sin(M)*1.28,m,Math.cos(M)*1.3);h.add(vn(Je([x[1],w],f*.51,f*.12,7),n))}for(let b=0;b<14;b++){const M=b*2.41+1.41,w=r()*v*.91,T=(.8+r()*.86)*(p?1.44:1),_=Math.sin(M)*T,y=Math.cos(M)*T;if(_>0&&w<2)continue;const C=nt(-1.45,w,-.1),R=C.clone().add(nt(_,T*(.14+r()*.77),y)),P=C.clone().lerp(R,.6);P.y-=.17,h.add(vn(Je([C,P,R],.056+r()*.037,.013,7),n));for(let F=0;F<6;F++){const H=P.clone().lerp(R,F/6),D=H.clone().add(nt(r()-.52,r()*.6,r()-.49));h.add(vn(Je([H,D],.013,.0019,4),n))}}if(p){const b=[],M=En(Bn).sub(En(c));for(const y of[-1,1]){const C=[nt(-1.39,-.33,y*.05),nt(-.995,-.16,y*.24),nt(-.755,-.044,y*.29),nt(-.49,-.065,y*.26)];b.push(Je(C,.072,.023,8))}for(const[y,C]of Wl.entries())for(const[R,P]of C.entries()){const F=En(P).sub(En(c));F.y-=.036;const H=nt(-1.42,F.y-(R?.69:.41),-.1),D=y?nt(.138,.001,-.049):nt(.083,.001,-.133),G=F.clone().sub(D),X=F.clone().add(D),U=X.clone().addScaledVector(D,.55);U.y+=.025;const j=H.clone().lerp(G,.66);if(j.y-=R?.102:.035,b.push(Je([H,j,G,F,X,U],R?.078:.069,.014,10)),R){const W=j.clone().add(nt(-.17,.38,-.31));b.push(Je([j,W,W.clone().add(nt(.058,.21,-.16))],.021,.006,6))}}for(let y=0;y<435;y++){const C=r()*ge,R=nt(Math.sin(C),0,Math.cos(C)),P=nt(Math.cos(C),0,-Math.sin(C)),F=.113+r()*.223,H=.119+r()*.179,D=M.clone().addScaledVector(R,F);D.y-=.149+r()*.106-(F-.15)*.36;const G=r()*.06-.026,X=D.clone().addScaledVector(P,-H).addScaledVector(R,r()*.09-.034),U=D.clone().addScaledVector(P,H).addScaledVector(R,r()*.037);X.y+=G+.084*(F-.15),U.y-=G-.019;const j=.004+r()**2*.013;b.push(Je([X,D,U],j,j*.44,5))}for(let y=0;y<325;y++){const C=y*2.39,R=.146+r()*.269,P=r()*.36+.16,F=M.y+(R-.226)*.53-.067-r()*.082,H=U=>nt(M.x+Math.sin(C+U)*R,F+r()*.027,M.z+Math.cos(C+U)*R*.91),D=H(-P),G=H(0),X=H(P);G.y-=.018,b.push(Je([D,G,X],.0045+r()*.014,.0021,5))}h.add(vn(hi(b),n));const w=new dr(1,38,17),T=w.getAttribute("position");for(let y=0;y<T.count;y++){const C=T.getX(y),R=T.getZ(y),P=r()*.108+.935;T.setXYZ(y,C*P,T.getY(y)*P+.29*(C*C+R*R),R*P)}w.computeVertexNormals();const _=vn(w,Tn(e.maps.soil,void 0,.5,7828850));_.scale.set(.292,.044,.249),_.position.copy(En(Bn).sub(En(c))),_.position.y-=.117,h.add(_)}}h.updateMatrixWorld();for(const u of[...h.children])u instanceof be&&u.material===n&&(a.push(u.geometry.applyMatrix4(u.matrixWorld)),h.remove(u));t.add(h)}for(const c of ql){const h=(f,v,g=0)=>nt(c.x+f*Math.cos(c.angle)-g*Math.sin(c.angle),c.y+v,c.z+f*Math.sin(c.angle)+g*Math.cos(c.angle)),d=h(-.83,-.18,.035),u=h(.71,.067,.02);a.push(Je([h(-1.51,-.31),d,h(-.23,-.098),h(.19,-.079),u,h(.95,.126,-.075)],.155,.024,14));const p=h(-.31,.169,.27);a.push(Je([d,p,h(-.092,.275,.48)],.06,.009,8));for(let f=0;f<5;f++){const v=u.clone().lerp(d,r()*.2);a.push(Je([v,h(.74+r()*.39,.17+r()*.42,r()-.5)],.012,.002,5))}}t.add(vn(hi(a),n),or(new ci,o,l,!0))}}function zm(){const i=new An,t=40;for(let e=0;e<=11;e++)for(let n=0;n<=t;n++){const s=n*2*Math.PI/t,r=Math.max(.001,e/11),a=r*Math.cos(s),o=r*Math.sin(s),l=.0057*(1-r*r)+29e-5,c=i.add(.0136*a,.01295*o,l,a,o);e&&n&&i.quad(c-t-2,c-1,c,c-t-1)}return i.finish()}const km=`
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
`,Gm=`
uniform float radius,blink,night,sun;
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
 pigment=mix(pigment,vec3(.044,.025,.01),rim);
 pigment*=1.-.72*smoothstep(-.19,.82,disc.y);
 vec3 lamp=ambientLight*1.76+keyLight*(.12+.71*max(0.,dot(n,sunDir)));
 vec3 body=mix(vec3(.002,.003,.004),pigment*lamp,iris);
 float sky=smoothstep(-.2,.22,r.y-.14*sin(29.*r.x)-.05*cos(81.*r.x));
 float edge=pow(max(0.,1.-dot(v,n)),3.);
 float glint=pow(max(0.,dot(r,sunDir)),531.);
 vec3 reflection=vec3(.61,.79,1.)*(.009+.039*sky+.096*edge);
 float pin=length(disc-vec2(-.21,.29));
 reflection+=vec3(.93,.93,1.)*(.57*(1.-smoothstep(.032,.097,pin))+.12*exp(-13.*pin));
 body+=reflection*(1.-night*.75)*(1.-rim*.86)+vec3(2.,1.38,.61)*glint*sun;
 float lid=smoothstep(1.-blink*1.05-.03,1.-blink*1.05+.04,abs(disc.y+.08)+.34*disc.x*disc.x);
 vec3 skin=vec3(.174,.12,.081)*(.55+.62*hash(floor(disc.x*78.)))*lamp;
 gl_FragColor=vec4(mix(body,skin,lid),1.);
}
`;class Ql{group=new Un;blink={value:0};radius={value:.48};constructor(t,e){const n=zm(),s=new tn({uniforms:{...t,blink:this.blink,radius:this.radius},vertexShader:km,fragmentShader:Gm});for(const r of[-1,1]){const a=new be(n,s);r<0?a.position.set(.00364,.4435,.11355):a.position.set(.0673,.44225,.11208),a.rotation.y=r*.272,a.applyMatrix4(e),this.group.add(a)}}update(t,e){this.radius.value=ft(.435+.313*t,.43,.78),this.blink.value=e}}class os{mesh;joints;constructor(t,e,n,s){const r=t.getAttribute("position"),a=new Uint16Array(r.count*4),o=new Float32Array(r.count*4);for(let c=0;c<r.count;c++){const h=s(r.getX(c),r.getY(c),r.getZ(c),c);let d=0,u=0;for(let p=0;p<h.length;p++)if(h[p]>1e-5){if(d>=4)throw Error("Too many joint influences");a[4*c+d]=p,o[4*c+d]=h[p],u+=h[p],d++}if(!u)throw Error("Unbound vertex");for(let p=0;p<d;p++)o[4*c+p]/=u}t.setAttribute("skinIndex",new je(a,4)),t.setAttribute("skinWeight",new je(o,4));const l=this.mesh=new zc(t,e);this.joints=Array.from({length:n},()=>new yl);for(const c of this.joints)c.matrixAutoUpdate=!1,l.add(c);l.bind(new fa(this.joints,this.joints.map(()=>new It)),new It),l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0}set(t,e){const n=this.joints[t];n.matrix.copy(e),n.matrixWorldNeedsUpdate=!0}}const Bi=(i=0,t=0,e=0)=>new It().makeTranslation(i,t,e),ve=(i=0,t=0,e=0,n="YXZ")=>new It().makeRotationFromEuler(new wn(i,t,e,n));function en(i,t,e=i){return Bi(e.x,e.y,e.z).multiply(t).multiply(Bi(-i.x,-i.y,-i.z))}const Mn=(i,t,e)=>new It().makeScale(i,t,e),Hm=[[.409,.162],[.457,.158],[.505,.145],[.552,.133],[.592,.11],[.632,.075],[.658,.033],[.677,-.016],[.653,-.073],[.605,-.132]];function il(i,t=!1){const e=new An,n=Ne(i<0?7892:201),s=(a,o)=>{const l=ft((o+.167)/.33);return .027-.026*l+.037*Math.sin(l*Math.PI)-.012*st(.45,.67,a)};function r(a,o,l,c,h,d=0,u=0){const p=Math.floor(n()*4),f=o[0]-a[0],v=o[1]-a[1],g=Math.hypot(f,v),m=c<2?13:7,x=c<2?6:4,b=(.83+.46*n())*(c===3?1.49:c===2?1.23:1.11),M=(n()-.5)*.004+u;for(let w=0;w<=m;w++){const T=w/m,_=Math.sin(T*Math.PI),y=Math.sqrt(Math.max(.002,1-st(.76,1,T)**1.6))*Ue(.24,1,st(0,.4,T)),C=d*_;for(let R=0;R<=x;R++){const P=2*R/x-1,F=P*l*y*(P>0&&c===0?.72:1),H=a[0]+f*T+(F+C)*v/g,D=a[1]+v*T-(F+C)*f/g,X=(t?.029-.036*st(.095,.37,D):s(H,D))+h+M*T+l*(.135*(1-P*P)+P*.085)*y+.0028*_,U=e.add(i*H,X,D,(p+.014+.972*R/x)*.25,(c+.006+.986*T)*.25),j=Ue(.46,1.15,st(.04,.88,T))*(1-.24*P*P);e.col.push(...[1.03,.97,.94].map(W=>W*b*j)),w&&R&&e.quad(U-x-2,U-x-1,U,U-1,i>0)}}}if(t)for(let a=0;a<12;a++){const o=(a-5.5)/5.5;r([o*.037,.092],[o*.107,.362-o*o*.043],.031,1,.005*(1-o*o),o*.009)}else{for(let a=0;a<21;a++){const o=a/20,l=.039+o*.453,c=Math.min(-.115,-.124-.042*st(.12,.361,l))+.034*st(.386,.5,l);r([l,c],[l+.032,.092+.04*(1-o)],.036,1,-.008,.008)}for(let a=0;a<14;a++){const o=a/13,l=.056+.266*o,c=-.076+.018*Math.sin(o*Math.PI)-.043*o*o;r([l,c],[l+.012+.047*o,.167+.021*Math.sin(o*Math.PI)],.028,1,.001,-.004,-.001)}for(let a=0;a<10;a++){const o=a/9,l=.309+o*.119,c=-.092-.048*o;r([l,c],Hm[a],.034+.004*Math.sin(o*3.14),0,.001+.004*o,.005+.012*o,-.008*o)}for(let a=0;a<3;a++){const o=21+a*3;for(let l=0;l<=o;l++){const c=l/o,h=.042+.36*c,d=-.104-.071*st(.1,.385,h),u=.024*Math.sin(Math.PI*c),p=[.222,.157,.11][a],f=st(.58,1,c),v=d+u+n()*.011,g=h+f*(.16-a*.035)+.013,m=v+p*(1-f*.64+n()*.048);r([h,v],[g,m],.023+.008*f,a===0?2:3,.008+a*.0045,.004)}}for(let a=0;a<4;a++)r([.305+.015*a,-.14],[.432+a*.016,-.11-.014*a],.021,2,.024,-.009,.003*a)}return e.finish()}class jl{group=new Un;pair=[];tail;constructor(t,e={value:0}){const n=new Rl({map:t.maps.feathers,roughness:.89,alphaTest:.4,side:2,vertexColors:!0});n.onBeforeCompile=s=>{s.uniforms.plumageWet=e,s.fragmentShader=`uniform float plumageWet;
`+s.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     if(!gl_FrontFacing)diffuseColor.rgb=diffuseColor.rgb*1.23+vec3(.079,.059,.033);
     diffuseColor.rgb*=1.-.32*plumageWet;
    `)};for(const s of[-1,1]){const r=new os(il(s),n,3,a=>{const o=st(.129,.256,Math.abs(a)),l=st(.307,.43,Math.abs(a));return[1-o,o-l,l]});this.group.add(r.mesh),this.pair.push(r)}this.tail=new os(il(1,!0),n,1,()=>[1]),this.group.add(this.tail.mesh)}update(t,e){const n=st(.045,.96,t.spread);if(this.group.visible=n>.01,!this.group.visible)return;const s=t.phase*ge,r=t.beating*(1-t.tuck),a=.5-.5*Math.cos(s),o=1-n;for(const[l,c]of this.pair.entries()){const h=l?1:-1,d=nt(.339*h,.056,-.121),u=nt(.192*h,.053,-.058),p=nt(.059*h,.049,-.077),f=.028*Math.sin(e*4.2+h*.61)+.011*Math.sin(e*11.7),v=t.flare,g=h*t.bank*(.07+.019*Math.cos(s)),m=.11+f+v*.33-g-r*.72*Math.sin(s),x=o*1.21+.15*r*a-.12*v,b=.19*r*Math.cos(s)+.33*v,M=en(p,ve(b,-h*x,h*m).multiply(Mn(1-.57*o,1-.48*o,1-.59*o)));c.set(0,M);const w=-.093+r*(.32*a+.21*Math.cos(s+.4)),T=M.clone().multiply(en(u,ve(-.14*r*a,h*(.07+.32*r*a),h*w)));c.set(1,T);const _=.025+r*(.4*Math.cos(s-.42)-.64*a)-.13*v,y=T.multiply(en(d,ve(.11*v-.37*r*a,-h*(.09+r*.42*a+o*.46),h*_)));c.set(2,y)}this.tail.set(0,en(nt(0,0,.102),ve(t.bank*.035+t.alpha*.72-.16*t.dive-.39*t.flare,-t.bank*.17,-t.bank*.17).multiply(Mn((.56+t.flare*.79+Math.abs(t.bank)*.22+.1*t.beating)*n,1,.8+.2*n))))}}const Ks=.59,Li=Bi(-.004,-.256,0).multiply(ve(0,Math.PI-Ks)),sl=nt(.0315,.397,.05).applyMatrix4(Li),Vm=nt(.035,.443,.127).applyMatrix4(Li),Wm=nt(.035,.381,.153).applyMatrix4(Li),Xm=nt(-.005,-.237,-.037),qm=nt(0,.048,-.022);function Ym(i){const t=i.getAttribute("position"),e=i.getAttribute("normal"),n=i.getAttribute("uv"),s=new An,r=Ne(314),a=nt(),o=nt(),l=nt(),c=nt(),h=nt();for(let d=0;d<24400;d++){const u=Math.floor(r()*t.count);a.fromBufferAttribute(t,u),o.fromBufferAttribute(e,u);const p=a.y+.256;if(p<.072||p>.35&&a.z<-.065&&p<.494||o.y<-.7)continue;const f=p>.491&&Math.abs(a.x)>.037,v=26e-5+.00109*r(),g=.0025+r()**2*(f?.01:.008);l.copy(a).addScaledVector(o,-72e-5),c.set(o.z,0,-o.x).normalize().multiplyScalar(v),h.copy(l).addScaledVector(o,g*(.22+.42*r())),h.y+=g*(f?.65:-1),f&&(h.x+=Math.sign(a.x)*g*.65),h.z+=g*(f?.23:.58);const m=n.getX(u),x=n.getY(u),b=s.add(l.x-c.x,l.y,l.z-c.z,m-7e-4,x);s.add(l.x+c.x,l.y,l.z+c.z,m+7e-4,x),s.add(h.x,h.y,h.z,m,x+.0027),f?s.faces.push(b,b+1,b+2):s.faces.push(b,b+2,b+1);for(let M=0;M<3;M++)s.normals.push(o.x,o.y,o.z)}return s.finish()}function Km(i,t,e){const n=t+.256,s=st(.319,.391,n-.14*(e+.045)),r=st(.156,.093,n)*st(.074,.036,e),a=st(.19,.071,n)*st(.059,.13,e),o=(1-s)*(1-r)*(1-a)*Math.max(st(.056,.118,Math.abs(i)),st(.014,.126,e)),l=s*st(.471,.515,n);return[Math.max(0,1-s-r-a-o),s-l,i<0?r:0,a,o,l,i<0?0:r]}class $m{group=new Un;gaze=0;tilt=0;eye=nt();claws=nt();bill=nt();body;wings;eyes;age=0;nextBlink=3.48;random=Ne(2258);roll=0;preen=0;wet={value:0};hinge=0;initialized=!1;bearing=0;aloft=!1;landingOffset=nt();pitch=0;bank=0;get gazeBearing(){return this.bearing+this.gaze}constructor(t,e){const n=t.meshes.owl.clone().applyMatrix4(Li),s=hi([n,Ym(n)]),r=Tn(t.maps.mantle,t.maps["mantle-n"],.56);r.onBeforeCompile=a=>{a.uniforms.eyePoint={value:this.eye},a.uniforms.plumageWet=this.wet,a.fragmentShader=`uniform float plumageWet;
`+a.fragmentShader.replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor-=.39*plumageWet;
    diffuseColor.rgb*=1.-.32*plumageWet;
   `),a.vertexShader=`varying float anatomy;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    anatomy=position.y+.256;
   `),a.fragmentShader=`varying float anatomy;uniform vec3 eyePoint;
`+a.fragmentShader.replace("#include <clipping_planes_fragment>",`
    #include <clipping_planes_fragment>
    if(anatomy>.121&&distance(cameraPosition,eyePoint)<.001)discard;
   `),a.uniforms.sunDir=e.sunDir,a.uniforms.rimLight=e.keyLight,a.fragmentShader=`uniform vec3 sunDir, rimLight;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
    float fringe=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.2);
    float scattering=pow(max(.0,dot(normalize(-vViewPosition),mat3(viewMatrix)*sunDir)),3.);
    outgoingLight+=rimLight*diffuseColor.rgb*fringe*(.1+1.76*scattering);
    #include <opaque_fragment>
   `)},this.body=new os(s,r,7,Km),this.wings=new jl(t,this.wet),this.eyes=new Ql(e,Li),this.body.joints[1].add(this.eyes.group),this.group.add(this.body.mesh,this.wings.group)}resetPose(){this.initialized=this.aloft=!1,this.landingOffset.set(0,0,0),this.preen=this.pitch=this.roll=this.bank=0}update(t,e,n,s){const r=e.time;this.age+=s,this.wet.value=e.wet;const a=this.preen=jt(this.preen,n.preen??0,9,s),o=st(.04,.96,t.spread+.36*t.tuck),l=o*(1-.39*t.flare),c=n.listening?1:0,h=n.call,d=n.offering??0,u=st(0,.127,d)*(1-st(.174,.288,d)),p=st(.24,.52,d)*(1-st(.787,1,d)),f=st(.465,.578,d)*(1-st(.696,.796,d)),v=Math.sin(p*Math.PI*3),g=Math.sin(r*2.18)+.28*Math.sin(r*4.5),m=.0045*g*(1-l),x=t.beating*Math.cos(t.phase*ge)*.006,b=he(t.heading-this.bearing);!this.initialized||Math.abs(b)<.035?this.bearing=t.heading:this.bearing=he(this.bearing+jt(0,b,t.flying?18:11,s));const M=-this.bearing;this.aloft&&!t.flying&&this.landingOffset.copy(this.group.position).sub(nt(t.x,t.y,t.z)).clampLength(0,.67),this.aloft=t.flying,this.bank=t.flying?t.bank:jt(this.bank,0,16,s),this.pitch=t.flying?t.pitch:jt(this.pitch,0,16,s),this.group.rotation.set(this.pitch,M,-this.bank,"YXZ"),this.landingOffset.multiplyScalar(Math.exp(-17*s)),this.group.position.set(t.x-p*.389,t.y+x+Math.abs(v)*.017,t.z+p*.042).add(this.landingOffset),this.hinge=jt(this.hinge,-1.26*l-.89*u-.366*f-.13*h-.108*c*(1-l)-.078*a-m,20,s),this.initialized||(this.hinge=-1.26*l);const w=Bi(0,-.043*u,.045*u).multiply(ve(this.hinge,0,.009*Math.sin(r*.75)*(1-l))).multiply(Mn(1-.104*l,1+.12*l+m,1-.306*l+m+h*.065));this.body.set(0,w);const T=w.clone().multiply(en(qm,Mn(1-.167*l+a*(.069+.02*Math.sin(r*8.3)),1-.12*l,1-.092*l)));this.body.set(4,T);const _=ft(he(n.bearing-this.bearing),-2.31,2.31),y=o>.5?12:c?13:8.6;this.initialized||(this.gaze=_,this.tilt=n.pitch,this.initialized=!0),this.gaze=jt(this.gaze,_,y,s),this.tilt=jt(this.tilt,ft(n.pitch,-1.24,.85),y,s);const C=(.026+.097*c)*(1-l),R=this.tilt-1.36*u-.481*f+.011*Math.sin(r*1.4)+.061*h;this.roll=jt(this.roll,C*Math.sin(2.34*r+.23)-.025*t.bank,7.8,s);const P=sl.clone().applyMatrix4(w);P.y+=.032*l-.023*u+.0037*g*(1-l)-h*.012,P.x+=.012*c*Math.sin(r*2.6)+.044*a,P.y-=a*(.047-.008*Math.cos(r*9.4)),P.z-=.035*l-.036*u+.01*c;const H=ve(-this.pitch,0,this.bank,"ZXY").multiply(ve(R,-this.gaze,this.roll)).multiply(ve(0,Ks)),D=en(sl,H,P);this.body.set(1,D);const G=nt(.034,.47,.059).applyMatrix4(Li);this.body.set(5,D.clone().multiply(en(G,ve(0,-Ks).multiply(ve(.65*l)).multiply(Mn(1,1-.59*l,1)).multiply(ve(0,Ks)))));const X=nt(0,-.132,-.021),U=Kl(t,this.hinge*o,o),j=nt(0,U.y,U.z),W=Math.max(0,v),J=Math.max(0,-v),tt=Mn(U.width,U.length,U.depth);this.body.set(2,en(X,ve(U.angle).multiply(tt),j.clone().add(nt(0,W*.012,-v*.027))));const Mt=en(X,ve(U.angle+.68*u).multiply(tt),j.add(nt(0,J*.012+u*.057,v*.027-.028*u)));this.body.set(6,Mt),this.body.set(3,Bi(0,-.026*l-.031*u,.036*u).multiply(ve(-1.21*l-.78*u-.26*f)).multiply(Mn(1-.36*l,1-.34*l,1-.37*l))),this.age>this.nextBlink+.18&&(this.nextBlink=this.age+2.93+this.random()*12);const Pt=1-st(.011,.082,Math.abs(this.age-this.nextBlink));this.eyes.update(1-e.sunlight+.31*e.dusk+.15*c,Math.max(Pt,.69*a,st(0,.18,n.startle??0))),this.wings.update(t,r),this.group.updateMatrix(),this.claws.copy(Xm).applyMatrix4(Mt).applyMatrix4(this.group.matrix),this.bill.copy(Wm).applyMatrix4(D).applyMatrix4(this.group.matrix),this.eye.copy(Vm).applyMatrix4(D).applyMatrix4(this.group.matrix)}}const Qe={vole:{name:"Meadow vole",mass:.048,length:.137,earshot:29,run:1.72},mouse:{name:"Deer mouse",mass:.023,length:.094,earshot:23,run:2.06},rabbit:{name:"Young cottontail",mass:.284,length:.281,earshot:44,run:3.95}};function $r(i,t){return fn(i,t)>.14&&Math.hypot(i,t)<208&&We.every(e=>Wt({x:i,z:t},e)>2.9)}class Zm{animals=[];rand=Ne(682991);tick=0;constructor(){this.add("vole",1.94,-19.8,.2),this.add("mouse",-11.2,-11.1,1.4),this.add("rabbit",16.2,-23.8,3.4),this.add("vole",10.7,-6.3,5.2),this.add("vole",-3.4,17,2.6),this.add("mouse",-7.8,-34.5,4.2);for(const t of We.slice(1))for(let e=0;e<4;e++){const n=this.rand()*ge,s=8+this.rand()*15,r=t.x+Math.sin(n)*s,a=t.z+Math.cos(n)*s;$r(r,a)&&this.add(this.choose(r,a),r,a,.5+this.rand()*7)}for(let t=0;t<185;t++){const e=this.rand()*392-196,n=this.rand()*392-196;!$r(e,n)||Math.hypot(e,n)<31||this.animals.some(s=>Wt(s,{x:e,z:n})<5)||this.add(this.choose(e,n),e,n,.4+this.rand()*7)}}choose(t,e){const n=this.rand();return n<.18?"rabbit":n<.43+.34*Jn(t,e)?"mouse":"vole"}add(t,e,n,s){const r=ge*this.rand(),a=2.85+this.rand()*3.3;let o={x:e+Math.sin(r)*a,z:n+Math.cos(r)*a};$r(o.x,o.z)||(o={x:e,z:n});const l={...Fi(e,n),id:this.animals.length,species:t,den:o,mode:"forage",heading:this.rand()*ge,speed:0,until:.5+this.rand(),stride:this.rand(),nextNoise:s,heardAt:-100,sound:{x:e,z:n},volume:0,alarm:0,steps:0};this.animals.push(l)}take(t,e){t.mode="hidden",t.until=e+54+this.rand()*68,t.heardAt=-100,t.alarm=0,t.x=t.den.x,t.z=t.den.z,t.y=Xe(t.x,t.z)}scatter(t,e,n){t.mode="startle",t.until=n+(t.species==="rabbit"?.19:.27)+this.rand()*.21,t.heading=xe(e,t)+.84*(this.rand()-.5),t.speed=0}step(t,e,n,s){const r=e.time;this.tick++;for(const a of this.animals){const o=a.x-n.x,l=a.z-n.z,c=o*o+l*l<3364;if(!c&&this.tick%18!==a.id%18)continue;const h=c?t:t*18,d=Qe[a.species],u=a.species==="rabbit",p=Math.hypot(o,l);if(a.mode==="hidden"){r>a.until&&p>3.3&&(a.mode="forage",a.until=r+.65+this.rand(),a.nextNoise=r+.23);continue}if(c&&p<16&&a.mode!=="running"&&a.mode!=="startle"){const g=Math.hypot(p,n.y-a.y),m=n.beating*(1-.44*e.rain),x=(u?1.29:1)*(.88+.28*e.sunlight),b=(n.flying?2.64+m*8.6+.053*n.speed:n.perch?2.25:5.1)*x,M=st(b,b*.25,g);a.alarm=ft(a.alarm+h*(M*(3.1+m*3.4)-(1-M)*.84)),a.alarm>.56&&this.scatter(a,n,r)}if(r>=a.until)if(a.mode==="startle")a.mode="running",a.until=r+1.07+this.rand()*1.48,a.nextNoise=r;else if(a.mode==="running"){a.mode="hidden",a.until=r+5.4+this.rand()*8.4,a.alarm=0,a.speed=0,a.heardAt=-100;continue}else a.mode==="forage"?(a.mode="still",a.until=r+.36+this.rand()*(2.7+e.rain*2),a.steps>8&&this.rand()<.19+.06*e.rain+.11*(1-e.night-e.dusk)&&(a.mode="hidden",a.until=r+3+this.rand()*12,a.steps=0,a.heardAt=-100)):(a.mode="forage",a.until=r+.32+this.rand()*1.12,a.heading=Wt(a,a.den)>7.2?xe(a,a.den):a.heading+(this.rand()-.5)*3.87,a.steps++);const f=a.mode==="running",v=f?d.run:a.mode==="forage"?u?.47:.252:0;if(a.speed+=(v-a.speed)*(1-Math.exp(-h*(f?13:7))),a.speed>.007){const g=zn(a.heading),m=a.speed*h,x=a.x+g.x*m,b=a.z+g.z*m,M=fn(x,b);M<.12||x*x+b*b>44521?(a.heading=he(a.heading+2.07),a.speed*=.31):(a.x=x,a.z=b,a.y=M,a.stride=(a.stride+m/(u?.61:.19))%1)}a.mode!=="hidden"&&r>a.nextNoise&&(a.speed>.04||a.mode==="still")&&(a.nextNoise=r+(f?.25+.21*this.rand():1.46+this.rand()*3.85),c&&(a.heardAt=r,a.sound={x:a.x,z:a.z},a.volume=ft((f?1.36:a.mode==="still"?.48:.96)*(.83+.44*ya(a.x,a.z)),.31,1.3),this.audibility(n,a,e)>.018&&s({x:a.x,y:a.y,z:a.z,volume:a.volume,species:a.species})))}}audibility(t,e,n){if(e.mode==="hidden")return 0;const s=Qe[e.species].earshot*(1-.37*n.rain)*(1-.034*n.windSpeed),r=Math.hypot(Wt(t,e),t.y-e.y);return st(s*1.24,s*.15,r)*e.volume*(1-.41*t.beating)}heard(t,e,n){const s=[];for(const r of this.animals){const a=e.time-r.heardAt;if(a>6.6)continue;const o=this.audibility(t,r,e);if(o<.016)continue;const l=Math.abs(he(xe(t,r.sound)-n)),c=o*(.21+.79*st(2.7,.15,l))*(1-.52*a/6.6);s.push({p:r,score:c})}return s.sort((r,a)=>a.score-r.score).map(r=>r.p)}}const tc=4.42,la=34,ca=61,Oi=126,Di=i=>i<la?"Nestling":i<ca?"Brancher":i<Oi?"Fledgling":"Independent";class Jm{young=[{age:28,full:.29,feeds:0},{age:26,full:.37,feeds:0}];cache=0;served=0;meals=0;recipient=-1;serving=0;nextBeg=8.2;get hunger(){return 1-Math.min(...this.young.map(t=>t.full))}get mature(){return this.young.every(t=>Di(t.age)==="Independent")}step(t,e){this.serving=Math.max(0,this.serving-e);for(const n of this.young){n.age=Math.min(Oi,n.age+t/24);const s=ft((n.age-80)/(Oi-80));n.full=Di(n.age)==="Independent"?1:ft(n.full-t*.029*(1-.94*s))}this.cache>0&&this.hunger>.68&&this.serving===0&&this.feed(null)}feed(t){if(!t&&this.cache<=0)return!1;const e=t?Qe[t].mass:.042;t||(this.cache=Math.max(0,this.cache-1));const n=this.young[0].full<=this.young[1].full?0:1,s=this.young[n],r=this.young[1-n];if(this.served+=t?1:0,this.recipient=n,this.serving=tc,s.full>.91)return this.cache+=Math.max(1,Math.round(e/.053)),this.recipient=-1,!0;const a=Math.min(1-s.full,e/.092);s.full=ft(s.full+a),s.feeds++,this.meals++;let o=e-.092*a;if(o>.018&&r.full<.92){const l=Math.min(1-r.full,o/.092);r.full=ft(r.full+l),r.feeds++,o-=l*.092}return this.cache+=Math.max(0,Math.round(o/.052)),!0}}class ks{constructor(t,e){this.species=t;const n=t==="rabbit",s=t==="vole",r=n?e.meshes.rabbit.clone():e.meshes.rat.clone().translate(-.019,0,-.022);if(r.rotateY(Math.PI),s){const l=r.getAttribute("position");for(let c=0;c<l.count;c++){const h=l.getY(c),d=l.getZ(c),u=st(.032,.083,d)*st(.064,.023,h);l.setX(c,l.getX(c)*(1-.67*u-.13*st(.173,.215,h))),l.setY(c,h-.017*st(.174,.219,h)),l.setZ(c,d*(1-.52*u))}r.computeVertexNormals()}const a=n?11708053:s?9010548:11840160,o=Tn(n?e.maps.rabbit:e.maps.rat,void 0,0,a);this.rig=new os(r,o,4,(l,c)=>{const h=st(n?.206:.133,n?.277:.178,c),d=h*st(n?.318:.189,n?.379:.22,c),u=st(n?.116:.047,n?.033:.016,c);return[1-u-h,u,h-d,d]}),this.group.add(this.rig.mesh)}species;rig;group=new Un;active=-1;pose(t,e){const n=this.species==="rabbit",s=t?.mode==="startle"||t?.mode==="still",r=ft((t?.speed??0)*3),a=(t?.stride??.78)*ge,o=Math.max(0,Math.sin(a))*(n?.052:.014)*r,l=t?(n?-.264:-1.06)+(s?.17:0)+Math.cos(a)*r*.067:n?-.59:-1.12,c=n?nt(0,.082,.031):nt(0,.044,.031),h=n?nt(0,.261,-.068):nt(0,.168,-.022),d=en(c,ve(l).multiply(Mn(1,1+.061*r*Math.cos(a),1))),u=d.clone().multiply(en(h,ve(t?-l*.86+(s?.09:-.28)+Math.sin(e*3.4)*.034:-.39,Math.sin(e*2)*.125))),p=u.clone().multiply(en(nt(0,n?.306:.184,n?-.092:-.022),ve(t?-.63*r+.06*Math.sin(e*17):1.35)));this.rig.set(0,d),this.rig.set(1,Bi(0,0,Math.sin(a)*r*(n?.042:.012))),this.rig.set(2,u),this.rig.set(3,p);const f=n?.66:this.species==="vole"?.674:.557;this.group.scale.set(f*(n?1:1.13),f*(n?.89:1),f),t&&(this.group.position.set(t.x,t.y+o,t.z),this.group.rotation.set(0,-t.heading,0))}}function Qm(i){const t=Ne(188),e=new An,n=i.getAttribute("position"),s=i.getAttribute("normal"),r=i.getAttribute("uv"),a=nt(),o=nt(),l=nt(),c=nt(),h=nt();for(let d=0;d<18200;d++){const u=Math.floor(t()*n.count);if(a.fromBufferAttribute(n,u),o.fromBufferAttribute(s,u),a.y<.115||a.z<-.092&&a.y>.378&&a.y<.47||a.y>.509)continue;l.copy(a).addScaledVector(o,-.0045);const p=.0019+t()*.0054;c.set(o.z,.2*t(),-o.x).normalize().multiplyScalar(p),h.copy(a).addScaledVector(o,.006+.022*t()),h.y-=(.01+.018*t())*(a.y>.45?-.3:1);const f=r.getX(u),v=r.getY(u),g=e.add(l.x-c.x,l.y-c.y,l.z-c.z,f-.0014,v);e.add(l.x+c.x,l.y+c.y,l.z+c.z,f+.0014,v),e.add(h.x,h.y,h.z,f,v+.002),e.faces.push(g,g+2,g+1);for(let m=0;m<3;m++)e.normals.push(o.x,o.y,o.z)}return hi([i,e.finish()])}class rl{eyes;rig;age={value:0};wings;stepOut=0;hop=0;last=0;constructor(t,e){const n=Qm(t.meshes.juvenile.clone().rotateY(Math.PI)),s=Tn(t.maps.mantle,t.maps["mantle-n"],.26,16777215);s.onBeforeCompile=r=>{r.uniforms.fledged=this.age,r.vertexShader=`varying vec3 raw;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
raw=position;`),r.fragmentShader=`varying vec3 raw;uniform float fledged;
`+r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 c=diffuseColor.rgb;
      float l=dot(c,vec3(.27,.56,.17));
      float mask=1.-smoothstep(.353,.406,raw.y)*(1.-smoothstep(.453,.488,raw.y))*(1.-smoothstep(-.119,-.07,raw.z));
      vec3 down=vec3(.246+.65*l)*vec3(1.,.947,.864);
      diffuseColor.rgb=mix(c,down,(1.-fledged)*clamp(.21+.8*mask,0.,1.));
    `)},this.rig=new os(n,s,3,(r,a)=>{const o=st(.316,.387,a),l=st(.466,.51,a);return[1-o,o-l,l]}),this.eyes=new Ql(e,ve(0,Math.PI)),this.rig.joints[1].add(this.eyes.group),this.wings=new jl(t),this.wings.group.position.y=.226,this.wings.group.visible=!1,this.rig.mesh.add(this.wings.group)}get mesh(){return this.rig.mesh}pose(t,e){const n=t.brood.young[e],s=t.air.time+e*3.6;this.eyes.update(1,.96*st(.1,.005,Math.abs(s%5.93-4)));const r=this.age.value=st(28,68,n.age),a=st(la,la+.6,n.age),o=st(ca,ca+.6,n.age),l=ft(t.air.time-this.last,0,.14);if(this.last=t.air.time,this.mesh.visible=n.age<Oi&&Wt(t.bird,Zt)<70,!this.mesh.visible)return;const c=t.brood.serving>0&&t.brood.recipient===e,h=t.feeding||!!t.carry&&(t.home||t.approaching===Zt&&Wt(t.bird,Zt)<20),d=(t.air.time+12.9*e)%31,u=!h&&d<25&&a>0,p=u&&d>7.1&&d<17.5&&o>0;this.hop=ft(this.hop+(p?1:-1)*l*1.56),this.stepOut=ft(this.stepOut+(u||this.hop>0?1:-1)*l*1.77);const f=st(0,1,this.stepOut)*a,v=st(0,1,this.hop)*o,g=Math.sin(v*Math.PI),m=st(41,46,n.age)*st(2.7,3.08,d)*(1-st(4.29,4.94,d))*(1-o)*f,x=Math.max(g,m*.89),b=c?1:.15+n.full*.22,M=(.035+b*.058)*Math.sin(s*3.46),w=Ue(e?.476:.527,.917,r)*(.968+.054*n.full),T=e?-1:1,_=he(Math.atan2(t.bird.x-Bn.x,Bn.z-t.bird.z)),y=Wl[e],C=2.46-.33*T,R=p?xe(y[0],y[1]):xe(y[1],y[0]),P=C+he(R-C)*st(.01,.56,g),F=Wt(t.bird,Bn)<12?ft(he(_-P),-1.6,1.6)*(.47+.34*Math.sin(s*1.39)):Math.sin(s*.45),H=nt(-.03,.388,-.056),D=ve(M+b*.17,-F+.13*Math.sin(s*1.1),.083*Math.cos(s*1.42)),G=H.clone();G.y-=.107*(1-r)-.016*b;const X=en(H,D.multiply(Mn(1.24-.21*r,1.08,1.17)),G);this.rig.set(0,ve(M*.52).multiply(Mn(1.21-.17*r,.705+.265*r+.023*Math.sin(s*2.32),1.19-.16*r))),this.rig.set(1,X),this.rig.set(2,X.clone().multiply(en(nt(-.03,.477,-.048),Mn(1,.17+.82*r,1)))),this.mesh.scale.setScalar(w),this.mesh.position.copy(En(Bn)),this.mesh.position.x+=T*(.098+r*.049),this.mesh.position.y+=-.089+r*.037,this.mesh.position.z-=T*.058,this.mesh.position.lerp(En(y[0]),f).lerp(En(y[1]),v),this.mesh.position.y+=.114*Math.sin(Math.PI*f)+.379*g+.023*m,this.wings.update({spread:x,phase:s*4.95%1,beating:x,tuck:0,flare:0,bank:.12*g*T,alpha:.055,dive:0},s);const U=c?st(.28,.5,t.offering)*(1-st(.73,.89,t.offering)):0;this.mesh.position.x+=U*(e?.18:.039),this.mesh.position.z+=U*(e?.034:0),this.mesh.position.y+=.022*U*Math.sin(s*8.1),this.mesh.rotation.set(-.61*g-.127*m,-P,0,"YXZ")}}class jm{constructor(t,e,n){this.mood=n,this.young=[new rl(e,n),new rl(e,n)],this.caught={vole:new ks("vole",e),mouse:new ks("mouse",e),rabbit:new ks("rabbit",e)},t.add(...this.young.map(s=>s.mesh));for(const s of["vole","mouse","rabbit"]){t.add(this.caught[s].group);for(let r=0;r<7;r++){const a=new ks(s,e);this.pool.push(a),t.add(a.group)}}}mood;young;pool=[];caught;serving=null;update(t,e){const n=t.air.time,s=t.bird;this.young.forEach((h,d)=>h.pose(t,d));const r=this.mood.disturbance.value;for(const h of r)h.set(0,-50,0,0);r[0].set(s.x,s.y-.15,s.z,.43+.35*s.beating);const a=t.life.animals.filter(h=>h.mode!=="hidden"&&Wt(h,s)<40).sort((h,d)=>Wt(h,s)-Wt(d,s));for(const h of this.pool)h.group.visible=!1,h.active=-1;let o=1;for(const h of a){const d=this.pool.find(u=>u.species===h.species&&u.active===-1);d&&(d.group.visible=!0,d.active=h.id,d.pose(h,n+h.id),o<r.length&&r[o++].set(h.x,h.y,h.z,Qe[h.species].length*1.38+.062))}t.carry&&(this.serving=t.carry);const l=t.offering,c=t.carry??(t.feeding&&l<.685?this.serving:null);for(const h of Object.values(this.caught)){if(h.group.visible=c===h.species,!h.group.visible)continue;h.pose(null,0);const d=Qe[h.species].length;h.group.rotation.set(.17,-s.heading+Math.PI*.5,s.flying?-.18+.085*Math.sin(n*4.16):-.45,"YXZ"),c==="rabbit"&&h.group.scale.multiply(nt(.93,.7,.89)),h.group.position.copy(e.claws);const u=st(.125,.176,l);t.feeding&&(h.group.position.lerp(e.bill,u),h.group.scale.multiplyScalar(1-st(.563,.685,l)));const p=nt(0,h.species==="rabbit"?.168:.056,h.species==="rabbit"?-.058:-.029);p.multiply(h.group.scale).applyQuaternion(h.group.quaternion),h.group.position.sub(p),h.group.position.y+=d*(s.flying?-.36:Ue(.164,-.17,u))}!t.carry&&!t.feeding&&(this.serving=null)}}function t0(i){const t=Ne(2881),e=[],n=[];for(let l=0;l<7900;l++){const c=t()*28,h=t()*22,d=t()*28;e.push(c,h,d,c,h,d),n.push(0,.086+t()*.255)}const s=new Be;s.setAttribute("position",new ue(e,3)),s.setAttribute("end",new ue(n,1));const r={value:0},a=new tn({transparent:!0,depthWrite:!1,uniforms:{...i,amount:r},vertexShader:`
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
  `}),o=new Xc(s,a);return o.frustumCulled=!1,{object:o,amount:r}}function e0(i){const t=Ne(889),e=[];for(let a=0;a<940;a++)e.push(t()*22,t()*16,t()*22);const n=new Be;n.setAttribute("position",new ue(e,3));const s=new tn({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:`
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
   `}),r=new Yc(n,s);return r.frustumCulled=!1,r}class n0{rain;dust;constructor(t,e){this.rain=t0(e),this.dust=e0(e),t.add(this.rain.object,this.dust)}update(t,e,n){this.rain.amount.value=t,this.rain.object.visible=t>.012,this.dust.visible=e<13&&t<.1&&n<.12}}class i0{constructor(t,e){this.renderer=t;const n=this.renderer,s=this.scene;n.shadowMap.enabled=!0,n.shadowMap.type=1,this.light=new xm(s,e);const r=this.light.mood;this.terrain=new Im(s,e,r,n),this.forest=new Om(s,n,e,r),this.owl=new $m(e,r),this.owl.group.traverse(a=>a.layers.enable(1)),s.add(this.owl.group),this.fauna=new jm(s,e,r),this.weather=new n0(s,r),this.lens=new Sm(n)}renderer;scene=new cr;camera=new mm;owl;light;lens;terrain;forest;fauna;weather;quality="auto";scale=1;frame=0;mean=0;samples=0;adaptive=1;width=0;height=0;adapt=0;resize(t,e,n=this.quality){this.width=Math.max(1,t),this.height=Math.max(1,e),this.quality!==n&&(this.adaptive=1),this.quality=n;const r=Math.min(devicePixelRatio,Math.sqrt((n==="high"?475e4:n==="low"?75e4:n==="balanced"?149e4:245e4)/(this.width*this.height)));this.scale=r*(n==="auto"?this.adaptive:1),this.camera.resize(this.width,this.height),this.lens.resize(Math.max(1,Math.round(this.width*this.scale)),Math.max(1,Math.round(this.height*this.scale)))}timing(t){if(this.quality!=="auto"||t<=0||t>.18||this.frame<40||(this.mean+=t,this.samples++,this.samples<90))return;const e=this.mean*1e3/this.samples;this.mean=this.samples=0;const n=this.adaptive;e>32&&(this.adaptive=ft(this.adaptive-.16,.52,1)),e<18.8&&(this.adaptive=ft(this.adaptive+.08,.52,1)),Math.abs(n-this.adaptive)>.001&&this.resize(this.width,this.height)}update(t,e){const n=t.bird,s=t.air,r=this.camera;this.owl.update(n,s,r.attention(t,e),e),r.update(t,this.owl,e),this.adapt=jt(this.adapt,t.vision?1:0,t.vision?1.16:3.9,e);const a=t.ripple;this.light.mood.ripple.value.set(a.x,a.z,a.at),this.fauna.update(t,this.owl),this.weather.update(s.rain,n.agl,s.night),this.light.update(s,this.owl.group.position,!n.flying&&!t.listening)}draw(t){const e=this.renderer,n=t.bird,s=this.camera,r=this.quality==="low"||this.adaptive<.76;this.forest.update(n),this.terrain.update(n.x,n.z),(!r||this.frame%2===0)&&this.terrain.river.draw(e,this.scene,s.lens),e.shadowMap.autoUpdate=!r||this.frame%2===0,this.lens.draw(this.scene,s.lens,t.air,s.focus,s.aperture*(r?.63:1),this.adapt),this.frame++}}const $s=["fair","breeze","showers","mist"],Ea={fair:"Clear",breeze:"Rising wind",showers:"Rain",mist:"Ground mist"};class s0{hour=19.36;day=1;time=0;weather="fair";wind={x:0,z:0};drift={x:0,z:0};windSpeed=0;windFrom=0;rain=0;fog=0;wet=0;groundWet=0;solar=0;sunBearing=.27;sunlight=0;dusk=0;night=0;rate=1;advancing=0;get skipping(){return this.advancing>0}get phase(){return this.hour<5.2||this.hour>=21.1?"Night":this.hour<6.7?"First light":this.hour<18.45?"Daylight":this.hour<19.83?"Golden hour":"Twilight"}constructor(){this.update(0,{x:0,z:0})}advance(t=!1){if(t){this.advancing=(this.hour>=19.24?43.32:19.32)-this.hour;return}const e=[5.52,9.2,19.32,20.24,22,29.52].find(n=>n>this.hour+.08);this.advancing=e-this.hour}stop(){this.advancing=0}change(){this.weather=$s[($s.indexOf(this.weather)+1)%$s.length]}update(t,e){this.time+=t;const n=this.time;if(this.advancing>0){const c=Math.min(this.advancing,Math.max(.22,this.advancing*1.55)*t);this.advancing-=c,this.hour+=c}else this.hour+=t*this.rate/270;this.hour>=24&&(this.hour-=24,this.day++);const s=(this.hour-5.56)*Math.PI/14.35;this.solar=Math.sin(s)*.82,this.sunBearing=.275+(s-Math.PI)*.84,this.sunlight=st(-.04,.095,this.solar),this.dusk=1-st(.03,.36,Math.abs(this.solar)),this.night=st(-.015,-.235,this.solar);const r=this.weather==="showers";this.rain=jt(this.rain,r?.82:0,1.1,t),this.fog=jt(this.fog,this.weather==="mist"?1:r?.38:0,.72,t),this.wet=ft(this.wet+(this.rain>.08?t*this.rain*.024:-t*.009)),this.groundWet=jt(this.groundWet,this.rain,this.rain>.08?.097:.004+this.sunlight*.014,t);const a=.34*Math.sin(n*.57+e.z*.012)+.24*Math.sin(n*.186-e.x*.042)+.12*Math.cos(n*1.63),o=r?3.35:this.weather==="breeze"?4.35:this.weather==="mist"?.48:1.24;this.windSpeed=t===0?o:jt(this.windSpeed,o*ft(1+a*.56,.5,1.55),2.5,t),this.windFrom=(293+18*Math.sin(n*.043)+5*Math.sin(.45*n+e.x*.05))*rm;const l=zn(this.windFrom+Math.PI);this.wind.x=l.x*this.windSpeed,this.wind.z=l.z*this.windSpeed,this.drift.x+=t*this.wind.x,this.drift.z+=t*this.wind.z}vertical(t){return this.windSpeed*(Math.sin(t.x*.18+this.time*.25)*.047+Math.cos(t.z*.21-this.time*.63)*.027)}get moonlight(){return Ue(.5,1,.5+.5*Math.cos((this.day-1)/29.5*ge))}}const Zr=1/120,r0=[[.09,.21],[.45,.17],[.655,.559],[1.48,.53],[2.09,.335]],a0=3.7;class Ta{air=new s0;bird=new um;brood=new Jm;life=new Zm;input=Yl();guide=null;listening=!1;selected=null;intent=.096;look=-.16;guided=!0;vision=!1;carry=null;lastPerch=Zt;visits=new Set([Zt.name]);seen=new Set;entries=[];caught=0;hunts=0;calls=0;flights=0;message="";messageTime=0;sound=()=>{};startle=0;call=0;recovery=0;ripple={x:0,z:0,at:-30};strikeTime=0;bestTime=0;answerAt=1/0;lastSelection=-100;lastCall=-100;serveAt=1/0;rand=Ne(859);turnFromEdge=!1;nextWild=0;retryLanding=0;remainder=0;lastGuide=null;retryCount=0;constructor(){this.bird.heading=1.435,this.note("First evening at the nest")}get feeding(){return this.brood.serving>0&&this.bird.perch===Zt}get offering(){return this.feeding?1-this.brood.serving/tc:0}get home(){return this.bird.perch===Zt}get approaching(){return this.guide?.to.kind==="perch"?this.guide.to.point:null}get quarry(){return this.guide?.to.kind==="hunt"?this.guide.to.point:this.selected}get available(){return this.life.heard(this.bird,this.air,this.bird.flying?this.bird.heading:this.intent)}emit(t,e=this.bird,n=1,s){this.sound({kind:t,x:e.x,y:e.y,z:e.z,volume:n,species:s})}note(t){const e=mr(this.bird.x,this.bird.z);this.entries.unshift({day:this.air.day,hour:this.air.hour,note:t,place:e}),this.entries.length=Math.min(56,this.entries.length)}say(t,e=a0){this.message=t,this.messageTime=e}rest(t=!1){if(this.bird.flying){this.say("Settle on a perch to wait");return}this.air.skipping?this.air.stop():this.air.advance(t)}callOut(){const t=this.air,e=t.time;return e-this.lastCall<4.2?!1:(this.lastCall=e,this.calls++,this.emit("call"),(!this.bird.flying||this.rand()<.63)&&(this.answerAt=e+4.7+this.rand()*2.5),!0)}listen(t=!this.listening){this.listening=t,t?this.pickSound():this.selected=null}pickSound(){const t=this.available;this.faceSound(t[0]??null)}faceSound(t){this.selected=t,this.lastSelection=this.air.time;const e=this.bird;t&&!e.flying&&(this.intent=xe(e,t.sound),this.look=Math.atan2(Xe(t.sound.x,t.sound.z)-e.y,Wt(e,t.sound)))}nextSound(t=1){if(!this.listening)this.listen(!0);else{const e=this.bird,n=this.available.sort((a,o)=>xe(e,a.sound)-xe(e,o.sound)),s=this.selected?n.indexOf(this.selected):-1,r=s<0?0:(s+t+n.length)%n.length;this.faceSound(n[r]??null)}}launch(t=this.intent,e){const n=this.bird;n.flying||(this.serveAt=1/0,this.air.stop(),this.brood.serving=0,this.flights++,n.launch(t,e),this.emit("takeoff"),this.intent=t,this.listening=!1,this.selected=null,this.messageTime=0)}abort(){this.guide=null,this.turnFromEdge=!1,this.retryLanding=0,this.retryCount=0}direct(t){const e=this.bird;this.abort(),this.guide=new jo(t,e,this.air);const n=this.guide.point,s=xe(e,n),r=Math.asin(ft((this.air.wind.x*Math.cos(s)+this.air.wind.z*Math.sin(s))/6.41,-.71,.71));e.flying||this.launch(s-r,t.kind==="hunt"?Math.atan2(n.y-e.y,Wt(e,n)):void 0),this.listen(!1)}hunt(t=this.selected??this.available[0]){if(this.carry)return this.say("Carrying a "+Qe[this.carry].name.toLowerCase()+" · Return to the nest or feed here"),!1;if(this.guide?.to.kind==="hunt")return this.abort(),this.strikeTime=1.4,!1;if(!this.guided){const e=this.bird;if(e.flying)this.abort(),this.listen(!1),this.strikeTime=1.48;else{const n=t?.sound;if(n){const s=Math.atan2(Xe(n.x,n.z)-e.y,Wt(e,n));this.launch(xe(e,n),s)}else this.launch()}return!0}return!t||t.mode==="hidden"||this.air.time-t.heardAt>7.1?(this.listen(!0),this.say("Listening for movement in the grass",2.6),!1):Wt(this.bird,t)<1.8&&!this.bird.flying?(this.say("Too close for a stoop"),!1):(this.hunts++,this.direct({kind:"hunt",point:t}),!0)}perchAhead(t=rr){const e=this.bird,n=e.flying?e.heading:this.intent;let s=null,r=1/0;for(const a of t){if(a===e.perch)continue;const o=Math.abs(he(xe(e,a)-n)),l=Vl(e,a)*(.77+o*o*.66);l<r&&(r=l,s=a)}return s}go(t){if(t===this.bird.perch){t===Zt&&this.carry?this.feed():this.say(t===Zt?"At the nest tree":t.name);return}if(t===this.approaching){this.abort(),this.say("Free flight",1.4);return}this.lastGuide=t,this.direct({kind:"perch",point:t})}feed(){if(this.bird.flying){this.strikeTime=1.3;return}if(this.home&&!this.brood.mature&&(this.carry||this.brood.cache)){const t=this.carry;if(!this.brood.feed(t))return;this.carry=null,this.bird.load=0,this.serveAt=1/0,this.emit("feeding",Bn);const e=this.brood.recipient<0;t&&this.note((e?"Cached a ":"Delivered a ")+Qe[t].name.toLowerCase()),this.say(e?"Stored in the nest":"Feeding the young")}else this.carry?(this.note("Fed on a "+Qe[this.carry].name.toLowerCase()),this.carry=null,this.bird.load=0,this.bird.stamina=ft(this.bird.stamina+.5),this.emit("feeding"),this.say("Resting after a meal")):this.home&&this.brood.cache>0&&this.brood.mature?(this.brood.cache--,this.bird.stamina=ft(this.bird.stamina+.27),this.emit("feeding"),this.say("Fed from the cache")):this.say(this.home?"The nest is empty of food":"No prey in your talons")}settle(t,e){const n=this.bird,s=-n.vy,r=this.guide?.to;this.bestTime=Math.max(this.bestTime,n.airTime),this.guide=null,this.strikeTime=0,this.turnFromEdge=!1,n.setDown(e,t),this.intent=n.heading,t?(this.retryCount=0,this.lastPerch=t,this.intent=t.angle,this.visits.has(t.name)||(this.visits.add(t.name),this.note("Perched at "+t.name.toLowerCase())),this.emit("bough"),this.say(t.name,1.8),t===Zt&&this.carry&&!this.brood.mature&&(this.serveAt=this.air.time+1.24)):(this.emit("grip",n,ft(.44+s*.085,.45,1)),r?.kind==="hunt"&&!this.carry?this.say("The rustle has gone quiet"):r?.kind==="perch"&&this.retryCount<2&&(this.lastGuide=r.point,this.retryLanding=.89,this.retryCount++),s>5.6&&!this.carry&&(n.stamina=ft(n.stamina-.092),this.startle=.31,this.say("Hard landing · Flare earlier")))}intercept(){const t=this.bird,e=dm(t),n=Xe(t.x,t.z),s=this.guide?.to,r=t.feet>.46&&t.airTime>.31;if(r&&!this.carry&&e.y-n<.49)for(const a of this.life.animals){if(a.mode==="hidden"||Math.abs(a.x-e.x)>.6||Math.abs(a.z-e.z)>.6)continue;const o=Qe[a.species].length,l=.137+o*.62;if(!(Wt(e,a)>l||e.y-a.y>.103+o*.31||e.y-a.y<-.067)){this.life.take(a,this.air.time),this.carry=a.species,t.load=Qe[a.species].mass,s?.kind!=="hunt"&&this.hunts++,this.caught++,this.seen.add(a.species),this.emit("flutter",e,.46,a.species),this.note("Caught a "+Qe[a.species].name.toLowerCase()),this.settle(null,Fi(t.x,t.z)),this.say(Qe[a.species].name+" in talons");return}}if((r||t.flare>.51)&&t.airTime>.35)for(const a of rr){if(s?.kind==="perch"&&s.point!==a||Wt(e,a)>(a.kind==="post"?.374:.495))continue;const o=e.y-a.y;if(!(o<-.31||o>.25||t.speed>10.25)){this.settle(a,a);return}}if(t.y<n+.136||e.y<n+.009&&t.vy<.14&&t.airTime>.24){fn(t.x,t.z)<-.02?(this.ripple={x:t.x,z:t.z,at:this.air.time},this.emit("splash",t),t.stamina=ft(t.stamina-.089),this.air.wet=ft(this.air.wet+.29),t.y=n+.236,t.gamma=.37,t.speed=Math.max(5.8,t.speed*.74),this.recovery=1.27):this.settle(null,Fi(t.x,t.z));return}for(const a of ba(t)){if(t.y>a.tip+.16||t.y<a.base-.2)continue;const o=Wt(a,t),l=a.radius+.142;if(o>=l)continue;const c=(t.x-a.x)/(o||1),h=(t.z-a.z)/(o||1);t.x=a.x+c*(l+.024),t.z=a.z+h*(l+.024);const d=zn(t.heading);if(d.x*c+d.z*h<.19){const u=d.x*h-d.z*c>0?1:-1;t.heading=he(Math.atan2(c,-h)+u*.91),t.bank*=.4,t.speed=Math.max(5.8,t.speed*.69),t.stamina=ft(t.stamina-.042),this.recovery=.76,this.startle=.23,this.emit("scrape")}break}s?.kind==="hunt"&&this.guide&&(this.guide.age>14||this.guide.closest<3&&Wt(t,this.guide.point)>this.guide.closest+1.12)&&(this.guide=null,this.say("Missed · Listen for another rustle"),this.recovery=.84)}step(t){const e=this.air,n=this.bird,s=e.hour,r=Di(this.brood.young[0].age),a=!this.brood.mature;e.update(t,n);const o=(e.hour-s+24)%24;if(this.brood.step(o,t),r!==Di(this.brood.young[0].age)){const f=Di(this.brood.young[0].age);f==="Brancher"&&this.note("The elder owlet climbed onto a neighboring branch"),f==="Fledgling"&&this.note("The elder owlet made a first short flight"),f==="Independent"&&this.note("The elder owlet left the nest tree")}if(a&&this.brood.mature&&this.note("Both young have dispersed"),this.messageTime=Math.max(0,this.messageTime-t),this.startle=Math.max(0,this.startle-t),this.strikeTime=Math.max(0,this.strikeTime-t),this.recovery=Math.max(0,this.recovery-t),this.retryLanding>0&&(this.retryLanding-=t,this.retryLanding<=0&&!n.flying&&this.lastGuide)){const f=this.retryCount;this.go(this.lastGuide),this.retryCount=f}if(e.time>=this.serveAt&&this.carry&&this.home&&this.feed(),e.time>this.answerAt){this.answerAt=1/0;const f=We[4];this.emit("answer",f),this.calls===1&&this.note("A higher call answered from the west")}this.call=0;for(const[f,v]of r0){const g=e.time-this.lastCall-f;g>0&&g<v&&(this.call=Math.max(this.call,Math.sin(g/v*Math.PI)))}if(e.time>this.brood.nextBeg&&!this.brood.mature&&(Wt(n,Zt)<72&&this.emit("beg",Bn,.16+this.brood.hunger*.69),this.brood.nextBeg=e.time+7.3+this.rand()*15+(1-this.brood.hunger)*36),this.life.step(t,e,n,f=>this.emit("rustle",f,f.volume,f.species)),this.listening&&e.time>this.nextWild){this.nextWild=e.time+.15;const f=this.selected;!f||f.mode==="hidden"||e.time-f.heardAt>6.4||this.life.audibility(n,f,e)<.016?this.pickSound():e.time-this.lastSelection>2.7&&Math.abs(he(xe(n,f.sound)-this.intent))>.87&&this.pickSound(),this.selected&&Wt(this.selected,n)<12.5&&this.seen.add(this.selected.species)}if(!n.flying){n.step(t,this.input,e);return}const l=Math.hypot(n.x,n.z),c=(n.x*n.vx+n.z*n.vz)/Math.max(1,l);l>ns-Math.max(10,.92*c)&&c>0&&!this.turnFromEdge?(this.guide=new jo({kind:"return",point:{x:0,z:0,y:ft(n.y,14,38)}},n,e),this.turnFromEdge=!0,this.say("Turning back from the edge of the territory",2.48)):this.turnFromEdge&&(l<ns-17||l<ns-6&&c<-5)&&this.abort();const h=this.guide;h&&(h.retries>4||h.age>74)&&(this.say("Approach broken off"),this.abort());const d=Math.abs(this.input.bank)+Math.abs(this.input.pitch)>.14||this.input.tuck||this.input.brake||this.input.beat;this.guide&&!this.turnFromEdge&&d&&this.guide.age>.21&&this.abort();const u=this.guide?.guide(t,n,e),p=u?this.input:{...this.input,feet:this.input.feet||this.strikeTime>0};if(this.recovery>0||n.y>78){const f=this.recovery>0,v={bank:u?.bank??this.input.bank*.68,path:f?.34:-.23,beat:f,feet:!1,flare:0,tuck:0,speed:8};n.step(t,p,e,v)&&this.emit("flap")}else n.step(t,p,e,u)&&this.emit("flap");this.intercept(),n.flying&&(this.intent=n.heading)}advance(t){for(this.remainder+=t;this.remainder>=Zr-1e-10;)this.step(Zr),this.remainder-=Zr}}const al="nightfall.great-horned-owl.v1";function ec(i=!1){return{volume:.66,muted:!1,hints:!0,markers:!0,guided:!0,reduced:i,invert:!1,readout:!1,quality:"auto",view:"follow"}}function ol(i,t){const e=i.bird,n=i.air;return JSON.stringify({format:"nightfall",version:1,prefs:t,site:(e.perch??i.lastPerch).name,ground:e.mode==="earth"?{x:e.x,z:e.z,heading:e.heading}:null,day:n.day,hour:n.hour,weather:n.weather,wet:n.wet,groundWet:n.groundWet,vision:i.vision,young:i.brood.young,cache:i.brood.cache,served:i.brood.served,meals:i.brood.meals,stamina:e.stamina,high:e.high,travel:e.travel,bestTime:i.bestTime,caught:i.caught,hunts:i.hunts,calls:i.calls,flights:i.flights,carry:i.carry,visits:[...i.visits],seen:[...i.seen],entries:i.entries})}function Fn(){throw new Error("Choose an intact Noctua field record.")}function Ie(i,t=0,e=1e12){return(typeof i!="number"||!Number.isFinite(i)||i<t||i>e)&&Fn(),i}function Ai(i,t){return(typeof i!="string"||!t.includes(i))&&Fn(),i}function ll(i,t=180){return(typeof i!="string"||i.length>t)&&Fn(),i}function cl(i,t){return typeof i=="boolean"?i:t}function nc(i){i.length>128e3&&Fn();const t=JSON.parse(i);(!t||t.format!=="nightfall"||t.version!==1||typeof t.prefs!="object"||!t.prefs)&&Fn();const e=new Ta,n=e.air,s=e.bird,r=t.prefs,a=ec();for(const c of["hints","markers","guided","muted","reduced","invert","readout"])a[c]=cl(r[c],a[c]);a.quality=Ai(r.quality,["auto","high","balanced","low"]),a.view=Ai(r.view,["eyes","wide","follow"]),a.volume=Ie(r.volume,0,1),e.guided=a.guided,e.vision=cl(t.vision,!1);const o=rr.find(c=>c.name===t.site);if(o||Fn(),e.lastPerch=o,t.ground){const c=Fi(Ie(t.ground.x,-300,300),Ie(t.ground.z,-300,300));(c.y<=0||Math.hypot(c.x,c.z)>250)&&Fn(),s.setDown(c,null),s.heading=Ie(t.ground.heading,-10,10),e.intent=s.heading}else s.setDown(o,o),e.intent=o===Zt?.096:o.angle,s.heading=o===Zt?1.435:o.angle;n.day=Math.floor(Ie(t.day,1)),n.hour=Ie(t.hour,0,24),n.wet=Ie(t.wet,0,1),n.groundWet=Ie(t.groundWet??0,0,1),n.weather=Ai(t.weather,$s),n.update(0,s),s.stamina=Ie(t.stamina,0,1),s.high=Ie(t.high),s.travel=Ie(t.travel);for(const c of["caught","hunts","calls","flights","bestTime"])e[c]=Ie(t[c]);(!Array.isArray(t.young)||t.young.length!==2)&&Fn(),e.brood.young=t.young.map(c=>({age:Ie(c.age,0,Oi),full:Ie(c.full,0,1),feeds:Math.floor(Ie(c.feeds))}));for(const c of["cache","served","meals"])e.brood[c]=Math.floor(Ie(t[c]));(!Array.isArray(t.visits)||!Array.isArray(t.seen)||!Array.isArray(t.entries)||t.entries.length>56)&&Fn();const l=Object.keys(Qe);return t.carry!==null&&(e.carry=Ai(t.carry,l),s.load=Qe[e.carry].mass),e.visits=new Set(t.visits.map(c=>Ai(c,rr.map(h=>h.name)))),e.seen=new Set(t.seen.map(c=>Ai(c,l))),e.entries=t.entries.map(c=>({day:Math.round(Ie(c.day,1)),hour:Ie(c.hour,0,24),place:ll(c.place,52),note:ll(c.note)})),{world:e,prefs:a}}class o0{local=!0;unreadable=!1;load(t=!1){let e;try{e=localStorage.getItem(al)}catch{this.local=!1}if(e)try{return nc(e)}catch{this.unreadable=!0}return{world:new Ta,prefs:ec(t)}}store(t,e,n=!1){if(this.unreadable&&!n)return!1;try{return localStorage.setItem(al,ol(t,e)),this.local=!0,this.unreadable=!1,!0}catch{return this.local=!1,!1}}download(t,e){const n=document.createElement("a"),s=URL.createObjectURL(new Blob([ol(t,e)],{type:"application/json"}));n.href=s,n.download="Noctua-day-"+t.air.day+".json",n.click(),setTimeout(()=>URL.revokeObjectURL(s),2e3)}}const l0=["call","reply","crickets","shower","stream"],on=(i,t,e,n=.15)=>i.setTargetAtTime(t,e,n);function c0(i,t){const e=Math.floor(t.sampleRate*.64),n=i.createBuffer(1,t.length-e,t.sampleRate),s=t.getChannelData(0),r=n.getChannelData(0);r.set(s.subarray(e));for(let a=0;a<e;a++){const o=a/e*Math.PI/2;r[r.length-e+a]=s[r.length+a]*Math.cos(o)+s[a]*Math.sin(o)}return n}class h0{ctx=null;bus;wet;sounds=new Map;beds=new Map;noise;random=Ne(4155);quiet=!1;ready=Promise.resolve();unlocked=!1;angle=0;ear=0;last=0;next=0;decay=0;get available(){return!this.unlocked||!!this.ctx}get active(){return this.ctx?.state==="running"}async load(){const t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain();e.gain.value=0;const n=t.createDynamicsCompressor();n.threshold.value=-11,n.ratio.value=5,n.knee.value=16,n.attack.value=.005,n.release.value=.148,e.connect(n),n.connect(t.destination);const s=t.createBuffer(2,t.sampleRate*.76,t.sampleRate);for(let l=0;l<2;l++){const c=s.getChannelData(l);for(let h=0;h<c.length;h++){const d=h/t.sampleRate;c[h]=d<.042?0:(this.random()-.5)*Math.exp(-8.4*d)}}const r=this.wet=t.createConvolver();r.buffer=s;const a=t.createGain();a.gain.value=.22,r.connect(a),a.connect(e),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);const o=this.noise.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=this.random()*2-1;this.loop("air",this.noise,134,"lowpass"),this.loop("branches",this.noise,1190,"bandpass"),await Promise.all(l0.map(async l=>{try{const h=await(await fetch(sr(l+".mp3"))).arrayBuffer(),d=await t.decodeAudioData(h);if(this.sounds.set(l,d),l!=="call"&&l!=="reply"){const u=c0(t,d);this.loop(l,u,13500,"lowpass"),l!=="stream"&&this.loop(l+"R",u,11400,"lowpass",.963,1.86)}}catch{}}))}activate(){this.unlocked||(this.unlocked=!0,this.ready=this.load().catch(()=>{this.ctx=null})),this.ctx&&!this.active&&this.ctx.resume().catch(()=>{})}pause(t){this.quiet=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.activate())}loop(t,e,n,s,r=1,a=0){const o=this.ctx,l=o.createBufferSource(),c=o.createStereoPanner(),h=o.createGain(),d=o.createBiquadFilter();l.buffer=e,l.loop=!0,l.playbackRate.value=r,d.frequency.value=n,d.type=s,d.Q.value=.53,h.gain.value=0,l.connect(d),d.connect(c),c.connect(h),h.connect(this.bus),l.start(0,a),this.beds.set(t,{pan:c,gain:h,filter:d,source:l})}layer(t,e,n=0,s){const r=this.beds.get(t);if(!r)return;const a=this.ctx.currentTime;on(r.gain.gain,e,a,.29),on(r.pan.pan,n,a),s&&on(r.filter.frequency,s,a,.23)}spatial(t,e){const n=this.ctx;if(!n.listener.positionX)return e;const s=n.createPanner();return s.panningModel="HRTF",s.rolloffFactor=0,s.positionX.value=t.x,s.positionY.value=t.y,s.positionZ.value=t.z,s.connect(this.bus),s}update(t,e,n,s){if(this.quiet||!this.ctx)return;const r=this.ctx.currentTime;if(r-this.last<.027)return;this.last=r;const a=t.air,o=t.bird;this.angle=n,this.ear=t.listening?1:0;const l=this.ctx.listener;if(l.positionX){const x=Math.sin(n),b=-Math.cos(n),M=Math.cos(s),w=Math.sin(s);on(l.positionX,o.x,r,.017),on(l.positionY,o.y+.12,r,.017),on(l.positionZ,o.z,r,.017),on(l.forwardX,x*M,r,.017),on(l.forwardY,w,r,.017),on(l.forwardZ,b*M,r,.017),on(l.upX,-x*w,r,.017),on(l.upY,M,r,.017),on(l.upZ,-b*w,r,.017)}const c=o.speed,h=st(4,19,c),d=st(0,7,a.windSpeed),u=dn(o.x,o.z),p=1-st(1,37,Math.hypot(u,o.agl*.86)),f=Math.tanh((Sa(o.z)-o.x)*.51),v=this.ear*.62,g=(1-v)*(1-.51*a.rain),m=(.09+.82*Math.max(a.night,a.dusk))*g;if(on(this.bus.gain,e.muted?0:e.volume,r,.046),this.layer("air",(.038+.132*d+.41*h)*(1-v),Math.sin(a.windFrom-n)*.29,146+205*h+83*d),this.layer("branches",(.009+.023*d+.038*h)*(1-v),-.13,470+750*d+1950*h),this.layer("crickets",.235*m,-.66),this.layer("cricketsR",.185*m,.72),this.layer("stream",.54*p*(1-v),.74*Math.cos(n)*f,1400+6900*p),this.layer("shower",a.rain*.46*(1-v*.78),-.69),this.layer("showerR",a.rain*.52*(1-v*.78),.64),r>this.next&&a.night<.76&&a.rain<.35){const x=this.random()*1.7-.85,b=2350+this.random()*1750;for(let M=0;M<3+this.random()*2;M++)this.whistle(b+this.random()*166,b*(.814+this.random()*.39),.084,.0061*g,x,.18*M);this.next=r+4+this.random()*11}}emit(t,e){if(!this.ctx||this.quiet)return;const n=Vl(e.bird,t),s=Math.sin(xe(e.bird,t)-this.angle),r=t.volume,a=this.random;switch(t.kind){case"call":case"answer":{const o=t.kind==="answer",l=o?.39*st(180,24,n):1.1,c=o?this.spatial(t,s*.78):0;this.ready.then(()=>this.voice(o?"reply":"call",l,c,o?n/343:0));break}case"rustle":{const o=Qe[t.species].earshot*(1-.34*e.air.rain),l=st(1.18,.06,n/o)*r;if(!l)break;const c=xe(e.bird,t)-this.angle,h=l*(.18+this.ear*.76)*(.71+.29*Math.cos(c)),d=this.spatial(t,s*.94);for(let u=0;u<4;u++){const p=n/343+u*.041+a()*.029;this.air(1110+a()*2980,.044+a()*.069,(.13+a()*.36)*h,d,p,1.7)}this.air(379,.18,h*.37,d,n/343+.01,1.2);break}case"beg":{const o=this.spatial(t,s);for(let l=0;l<2;l++)this.air(2260-l*120,.54,r*.036*st(50,1,n),o,l*.76,7.6);this.whistle(1820,1590,.46,.014*r*st(32,1,n),o,.05);break}case"flap":if(this.ctx.currentTime<this.decay)break;this.decay=this.ctx.currentTime+.14;for(const o of[-.58,.58])this.air(287+a()*48,.178,.108*r,o,.022*a(),.9);break;case"takeoff":this.air(420,.21,.185,0,.01,1.34),this.air(1277,.08,.046,-.16,0,1.1);break;case"splash":for(let o=0;o<7;o++)this.air(880+a()*2811,.37,.15,a()-.5,a()*.13,.79);break;case"feeding":case"flutter":for(let o=0;o<6;o++)this.air(1290+a()*1320,.097,.071*r,s,a()*.51,1.16);break;case"scrape":case"grip":case"bough":this.air(147,.174,r*.56,0,0,1.45);for(let o=0;o<5;o++)this.air(530+a()*1800,.11,.11*r,a()*.47-.21,a()*.083,.88);t.kind==="bough"&&this.air(376,.47,.06,0,.05,5.4);break}}route(t,e,n){if(typeof e!="number"){t.connect(e),n&&e.connect(this.wet);return}const s=this.ctx.createStereoPanner();s.pan.value=ft(e,-1,1),t.connect(s),s.connect(this.bus),n&&s.connect(this.wet)}voice(t,e,n,s){if(!this.ctx||e<=0)return;const r=this.ctx,a=this.sounds.get(t);if(!a){for(const c of[.1,.47,.7,1.52,2.18]){const h=t==="reply"?365:317;this.whistle(h,h*.93,c<.6?.17:.39,e*.14,n,c+s)}return}const o=r.createBufferSource(),l=r.createGain();o.buffer=a,l.gain.value=e,o.playbackRate.value=(t==="reply"?1.102:.991)+this.random()*.015,o.connect(l),this.route(l,n,!0),o.start(r.currentTime+s)}envelope(t,e,n,s,r=!1){const a=this.ctx.createGain();return a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(n,t+e*.19),a.gain.exponentialRampToValueAtTime(1e-5,t+e),this.route(a,s,r),a}air(t,e,n,s,r,a){if(n<1e-4)return;const o=this.ctx,l=o.currentTime+r,c=o.createBiquadFilter(),h=o.createBufferSource();c.type="bandpass",c.frequency.value=t,c.Q.value=a,h.buffer=this.noise,h.connect(c),c.connect(this.envelope(l,e,n,s)),h.start(l,this.random()*2.18,e)}whistle(t,e,n,s,r,a){if(s<1e-4)return;const o=this.ctx,l=o.currentTime+a,c=o.createOscillator();c.frequency.setValueAtTime(t,l),c.frequency.linearRampToValueAtTime(t*1.052,l+n*.3),c.frequency.exponentialRampToValueAtTime(e,l+n),c.connect(this.envelope(l,n,s,r,!0)),c.start(l),c.stop(l+n)}}const Gs={KeyZ:"watch",KeyL:"listen",KeyF:"hunt",KeyH:"call",KeyN:"home",KeyR:"perch",KeyE:"use",KeyQ:"next",KeyI:"instrument",KeyV:"night",KeyC:"view",KeyG:"weather",KeyT:"wait",KeyU:"quiet",KeyM:"map",KeyJ:"notes",KeyP:"pause",Slash:"guide",Escape:"pause",KeyO:"sound",KeyB:"release"},u0=new Set(["Space","ShiftLeft","ShiftRight","KeyW","KeyA","KeyS","KeyD","KeyX","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),d0={1:"hunt",2:"listen",3:"view",4:"perch",5:"home",8:"map",9:"pause",12:"next",13:"night",14:"call",15:"release"};class f0{constructor(t,e){this.sim=t,document.addEventListener("keydown",a=>{if(a.altKey||a.metaKey||a.ctrlKey)return;const o=a.code;if(t.paused){if(a.target instanceof HTMLInputElement||a.target instanceof HTMLSelectElement)return;const l=Gs[o];["guide","notes","map","settings","pause"].includes(l)&&o!=="Escape"&&!a.repeat&&(a.preventDefault(),t.action(l));return}(o==="Space"||o==="Enter")&&a.target instanceof HTMLButtonElement&&a.target.matches(":focus-visible")||!u0.has(o)&&!Gs[o]&&o!=="Enter"||(a.preventDefault(),!(a.repeat||this.held.has(o))&&(this.wake(!1),this.held.add(o),o==="Space"?t.world.bird.flying?t.action("release"):t.action("takeoff"):o==="Enter"?t.action(t.world.listening?"hunt":"takeoff"):o==="KeyT"&&a.shiftKey?t.action("dusk"):Gs[o]&&t.action(o==="KeyQ"&&a.shiftKey?"previous":Gs[o])))}),document.addEventListener("keyup",a=>{this.held.delete(a.code)}),e.addEventListener("pointerdown",a=>{if(t.paused)return;if(this.wake(a.pointerType==="touch"),a.button===2){a.preventDefault(),t.action("listen");return}if(a.button!==0)return;e.setPointerCapture(a.pointerId);const o=t.world.bird.flying&&!a.altKey&&(!t.touch||a.clientX<innerWidth*.57);if(this.contacts.set(a.pointerId,{x:a.clientX,y:a.clientY,sx:a.clientX,sy:a.clientY,role:o?"steer":"aim",far:!1,time:performance.now()}),this.contacts.size===2){for(const l of this.contacts.values())l.role="pinch",l.far=!0;this.pinch=this.span(),this.stickX=this.stickY=0}t.camera.dragging=!o}),e.addEventListener("pointermove",a=>{const o=this.contacts.get(a.pointerId);if(!o){!t.paused&&a.pointerType==="mouse"&&performance.now()-this.lastMoved>420&&(this.lastMoved=performance.now(),t.action("look"));return}const l=a.clientX-o.x,c=a.clientY-o.y;if(o.x=a.clientX,o.y=a.clientY,Math.hypot(o.x-o.sx,o.y-o.sy)>5&&(o.far=!0),o.role==="pinch"&&this.contacts.size===2){const h=this.span();t.camera.magnify(Math.log(h/this.pinch)),this.pinch=h}if(o.far){if(o.role==="steer"){const h=Math.min(163,innerHeight*.18);this.stickX=ft((o.x-o.sx)/h,-1,1),this.stickY=ft((o.sy-o.y)/h,-1,1)}else if(o.role==="aim"){const h=t.camera.firstPerson?.87:1;t.camera.pan(t.world,l*h*4.3/innerWidth,c*3.52/innerHeight)}}});const n=a=>{const o=this.contacts.get(a.pointerId);o&&(this.contacts.delete(a.pointerId),o.role==="steer"&&(this.stickX=this.stickY=0),this.contacts.size||(t.camera.dragging=!1),!(a.type!=="pointerup"||o.far||t.paused||performance.now()-o.time>440)&&(t.world.listening&&t.world.selected?t.action("hunt"):t.touch&&performance.now()-this.lastTap<330?t.action(t.world.bird.flying?"view":"takeoff"):t.touch&&!t.world.bird.flying&&t.action("look"),this.lastTap=performance.now()))};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("lostpointercapture",n),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("wheel",a=>{t.paused||(a.preventDefault(),t.camera.magnify(-a.deltaY*(a.deltaMode===1?.043:.00164)))},{passive:!1});const s=document.getElementById("strip");s.addEventListener("pointerdown",a=>{const o=a.target.closest("button");if(!o)return;this.wake(a.pointerType==="touch");const l=o.dataset.action;["flap","feet","tuck","flare","takeoff"].includes(l)&&(a.preventDefault(),s.setPointerCapture(a.pointerId),this.pressing.set(a.pointerId,l==="takeoff"?"flap":l),l==="takeoff"&&t.action("takeoff"),l==="flap"&&t.action("release"))});const r=a=>{this.pressing.delete(a.pointerId)};s.addEventListener("lostpointercapture",r),s.addEventListener("pointerup",r),s.addEventListener("pointercancel",r),s.addEventListener("click",a=>{const o=a.target.closest("button");if(!o)return;o.blur();const l=o.dataset.action;(!a.detail||!["flap","feet","tuck","flare","takeoff"].includes(l))&&t.action(l)}),document.getElementById("menu").addEventListener("click",()=>t.action("pause")),window.addEventListener("gamepadconnected",()=>{this.activePad=!0}),window.addEventListener("blur",()=>this.clear())}sim;held=new Set;pressing=new Map;contacts=new Map;pad=new Set;stickX=0;stickY=0;pinch=0;activePad=!1;pulse=!1;lastMoved=0;lastTap=0;span(){const[t,e]=this.contacts.values();return Math.max(4,Math.hypot(t.x-e.x,t.y-e.y))}wake(t,e=!1){this.sim.touch=t,this.sim.gamepad=e,this.sim.engage()}clear(){this.stickX=this.stickY=0,this.contacts.clear(),this.pressing.clear(),this.held.clear(),this.sim.camera.dragging=!1,this.sim.world.input=Yl()}poll(t){const e=this.sim,n=e.world,s=e.camera,r=(...p)=>p.some(f=>this.held.has(f)),a=p=>Array.from(this.pressing.values()).includes(p);let o=Number(r("ArrowRight","KeyD"))-Number(r("ArrowLeft","KeyA"))+this.stickX,l=Number(r("ArrowUp","KeyW"))-Number(r("ArrowDown","KeyS"))+this.stickY,c=r("Space")||a("flap"),h=r("ShiftLeft","ShiftRight")||a("tuck"),d=r("KeyE")||a("feet"),u=r("KeyX")||a("flare");if(this.activePad&&navigator.getGamepads){const p=Array.from(navigator.getGamepads()).find(f=>f?.connected);if(p){const f=m=>Math.sign(p.axes[m]||0)*ft((Math.abs(p.axes[m]||0)-.14)/.86),v=m=>p.buttons[m]?.pressed??!1,g=v(0);g&&!this.pulse&&!e.paused&&(this.wake(!1,!0),e.action(n.bird.flying?"release":"takeoff")),this.pulse=g;for(const[m,x]of Object.entries(d0))v(+m)&&!this.pad.has(+m)?(this.pad.add(+m),(!e.paused||x==="pause")&&(this.wake(!1,!0),e.action(x))):v(+m)||this.pad.delete(+m);o+=f(0),l-=f(1),c||=g,h||=v(6),d||=v(7),u||=v(10),!e.paused&&(f(2)||f(3))&&s.pan(n,f(2)*t*2.56,f(3)*t*1.59)}else this.activePad=!1,this.pulse=!1,this.pad.clear(),e.gamepad=!1}e.paused||(!n.bird.flying&&(l||o)&&(s.survey(n,o*t*1.48,-l*t*1.03),o=l=0),n.input.bank=ft(o,-1,1),n.input.pitch=ft(l,-1,1)*(e.prefs.invert?-1:1),e.touch&&n.bird.flying&&(h||=n.input.pitch<-.92&&!d,u||=n.input.pitch>.69&&d),n.input.beat=c,n.input.tuck=h,n.input.feet=d,n.input.brake=u)}}const Ri=i=>document.getElementById(i),Hs=["takeoff","Space","Fly","A"],Vs=["listen","L","Listen","X"],p0=["view","C","Owl’s view","Y"],Jr=["home","N","Return to nest","RB"],hl=["guide","Esc","Field guide","Menu"],m0=["hunt","F","Stoop","B"],g0=["next","Q","Next rustle","↑"],ul=["feet","E","Talons","RT"],dl=["flap","Space","Flap","A"],Qr=["perch","R","Perch","LB"],_0=["release","B","Free flight","→"];class v0{constructor(t){this.sim=t}sim;root=Ri("hud");strip=Ri("strip");result=Ri("outcome");marker=Ri("rustle");senses=Ri("senses");label=Ri("bearing");last="";peek=0;changedAt=0;next=0;id=-1;previous="";point=new B;hidden=!1;show(t=4){this.peek=performance.now()+t*1e3}list(){const t=this.sim,e=t.world,n=e.bird,s=t.camera.mode,r=["view","C",s==="eyes"?"Wide view":s==="wide"?"Close view":"Owl’s view","Y"];if(e.listening){if(!e.selected)return[["listen","L","Stop listening","X"],r,hl];const a=["hunt","F",n.flying?"Talons":"Launch","B"];return[e.guided?m0:a,g0,["listen","L","Release","X"],r]}return e.guide?[_0,r]:n.flying?e.carry?[Jr,dl,Qr,r]:t.touch?[dl,ul,Vs,Qr,r]:[["flap","Space","Flap","A"],["tuck","Shift","Tuck","LT"],["flare","X","Flare","Left stick"],ul,Qr]:e.carry?[Jr,["use","E",e.home&&!e.brood.mature?"Feed young":"Eat"],Hs,r]:e.home?t.touch?[Hs,Vs,["call","H","Call","←"],r]:[Hs,Vs,s==="follow"?p0:r,hl]:[Hs,Vs,Jr,r]}update(){const t=this.sim,e=t.camera,n=t.world,s=n.bird,r=n.air,a=performance.now(),o=this.hidden||t.paused;if(this.root.hidden=o,o)return;const l=[s.mode,n.home,n.listening,!!n.selected,n.guide?.to.kind,n.carry,e.mode,t.touch,t.gamepad,t.prefs.guided].join("/");if(this.last!==l){this.last=l,this.changedAt=a;const v=this.list();this.strip.innerHTML=v.map(([g,m,x,b])=>{const M=t.gamepad?b:m;return`<button type="button" data-action="${g}">${t.touch||!M?"":"<kbd>"+M+"</kbd>"}<span>${x}</span></button>`}).join("")}const c=a<this.peek,h=t.touch||t.prefs.hints&&(n.listening||c||a-this.changedAt<(s.flying?4600:9300)||!!n.carry);this.root.classList.toggle("touch",t.touch),this.root.classList.toggle("peek",c||t.touch),this.root.classList.toggle("show-controls",!!h),this.root.classList.toggle("in-flight",s.flying),this.strip.inert=!h,this.result.classList.toggle("on",n.messageTime>0),this.previous!==n.message&&(this.previous=n.message,this.result.textContent=n.message);const d=n.selected;if(this.marker.hidden=!0,n.listening&&d&&t.prefs.markers){const v=d.sound.x,g=d.sound.z,m=this.point.set(v,d.y+.167,g).project(e.lens);m.z<1&&m.z>0&&Math.abs(m.x)<.97&&Math.abs(m.y)<.95&&(this.marker.hidden=!1,this.marker.style.left=((m.x+1)*50).toFixed(2)+"%",this.marker.style.top=((1-m.y)*50).toFixed(2)+"%",this.id!==d.heardAt&&(this.id=d.heardAt,this.marker.getAnimations({subtree:!0}).forEach(x=>{x.cancel(),x.play()})))}if(a<this.next)return;this.next=a+86,this.senses.hidden=!t.prefs.readout;const u=Ea[r.weather],p=[["Airspeed",s.speed.toFixed(1)+" m/s"],["Above ground",Math.max(0,s.agl-.237).toFixed(1)+" m"],["Bearing",String(Hl(s.flying?s.heading:n.intent)).padStart(3,"0")+"°"],["Wind",Ma(r.windFrom)+"  "+r.windSpeed.toFixed(1)+" m/s"],["Reserves",Math.round(100*s.stamina)+"%"]];t.prefs.readout&&(this.senses.innerHTML=`<div>${mr(s.x,s.z)} <span>${es(r.hour)} &nbsp; ${u}</span></div>
   <dl>${p.map(([v,g])=>`<div><dt>${v}</dt><dd>${g}</dd></div>`).join("")}</dl>`);let f="";if(n.listening&&(t.prefs.hints||t.touch))f=d&&t.prefs.markers?"Rustle   /   "+Math.round(Wt(s,d.sound))+" m":"Listening";else if(n.guide&&t.prefs.hints){const v=n.guide.to;f=(v.kind==="hunt"?"Stoop":v.kind==="perch"?v.point.name:"Turning")+"   /   "+Math.round(Wt(s,v.point))+" m"}else r.skipping?f=r.phase+"   /   "+es(r.hour):s.stall>.63&&t.prefs.hints&&(f="Losing lift");this.label.textContent=f,this.label.hidden=!f}}const Zs=ns*2+24,is=i=>i/Zs+.5;let jr;function x0(){const i=document.createElement("canvas"),t=i.width=i.height=568,e=i.getContext("2d"),n=e.createImageData(t,t),s=new Float32Array(t*t);for(let r=0;r<t*t;r++){const a=(r%t/t-.5)*Zs,o=(Math.floor(r/t)/t-.5)*Zs,l=s[r]=fn(a,o),c=r%t?s[r-1]:l,h=r>=t?s[r-t]:l,d=Math.floor(l*.71)!==Math.floor(c*.71)||Math.floor(l*.71)!==Math.floor(h*.71),u=ft((l-c+l-h)*1.28,-.52,.52),p=ft(1.3-Math.hypot(a,o)/330,.53,1),f=Jn(a,o),v=Ae(a*.8,o*.8)*6+Ae(a*.08,o*.08)*4,g=(1+u-(d?.125:0))*p,m=l<0?[70,100,106]:[174-66*f+l*1.56,162-42*f+l*1.37,125-32*f+l*1.14];for(let x=0;x<3;x++)n.data[r*4+x]=m[x]*g+v;n.data[r*4+3]=255}e.putImageData(n,0,0),e.fillStyle="rgba(20,45,30,.33)";for(const r of Ui)e.beginPath(),e.arc(t*is(r.x),t*is(r.z),r.height*.185,0,Math.PI*2),e.fill();e.strokeStyle="rgba(32,40,32,.25)",e.lineWidth=.7;for(let r=-200;r<=200;r+=50){const a=is(r)*t;e.beginPath(),e.moveTo(a,0),e.lineTo(a,t),e.moveTo(0,a),e.lineTo(t,a),e.stroke()}return e.strokeStyle="rgba(255,239,197,.73)",e.setLineDash([5,5]),e.beginPath(),e.arc(t/2,t/2,t*ns/Zs,0,Math.PI*2),e.stroke(),i}function fl(i){return`left:${100*is(i.x)}%;top:${100*is(i.z)}%`}function M0(i,t){const e=document.createElement("div");e.className="territory";const n=i.bird,s=We.map((h,d)=>`<button type="button" title="${h.name}" aria-label="${h.name}" data-place="${d}" class="landmark ${h===Zt?"nest":""}" style="${fl(h)}"><i></i></button>`).join("");e.innerHTML=`<div class="plate">
 <canvas width="568" height="568" aria-label="Topographic map of the river and woodland"></canvas>
 <div class="north">N</div>
 <div class="scale">50 m</div>
 ${s}
 <i class="bird-map" style="${fl(n)};--face:${n.flying?n.heading:i.intent}rad"></i>
 </div>
 <div class="coordinates">
 <div><label for="place">Approach</label>
 <select id="place">${We.map((h,d)=>`<option value="${d}">${h.name}</option>`).join("")}</select>
 <small></small></div>
 <button type="button" class="primary" id="depart">Fly here</button></div>`,jr||(jr=x0()),e.querySelector("canvas").getContext("2d").drawImage(jr,0,0);const r=e.querySelector("select"),a=e.querySelector("#depart"),o=h=>{const d=We[h];r.value=String(h),e.querySelectorAll("[data-place]").forEach((u,p)=>u.setAttribute("aria-pressed",String(h===p))),e.querySelector("small").textContent=d===n.perch?"Current perch":Math.round(Wt(n,d))+" m "+Ma(xe(n,d))+" · "+(d===Zt?"Nest":d.kind==="post"?"Fence post":"Standing snag"),a.disabled=d===n.perch,a.textContent=d===i.approaching?"Cancel approach":"Fly here"};r.addEventListener("change",()=>o(Number(r.value))),a.addEventListener("click",()=>t(Number(r.value))),e.querySelectorAll("[data-place]").forEach((h,d)=>h.addEventListener("click",()=>o(d)));const l=We.indexOf(i.approaching??Zt),c=i.home?i.perchAhead(We):Zt;return o(i.approaching&&l>=0?l:We.indexOf(c)),e}const S0={guide:"Field guide",map:"Territory",notes:"Field notes",settings:"Settings"},y0=Object.entries(S0).map(([i,t])=>`<button type="button" data-panel="${i}">${t}</button>`).join(""),b0=[["Space","Launch or beat your wings. Release to glide."],["A / D","Bank left or right. On a perch, turn to choose a launch direction."],["W / S","Pitch up or down. Climbing costs airspeed."],["Shift","Fold the wings into a dive."],["X","Flare to trade speed for lift before landing."],["E","Extend talons in flight. Eat a catch on the ground or feed at the nest."],["L · Q","Listen for rustles. Cycle through them with Q."],["F","Stoop toward the last sound. With guidance off, launch toward the sound. Press again near the ground to reach with your talons."],["R · N","Approach a perch ahead, including unmarked dead branches, or return to the nest."],["B","Break off an approach. Steering also takes over."],["C · V","Change view or adapt your vision to darkness."],["H · Z","Call and listen for an answer, or turn to watch the young at the nest."],["T · G","Wait for the next light while settled or change the weather."],["Shift T","Rest until dusk. Press T again to stop waiting."],["M · J","Open the map or field notes."],["I · U","Toggle flight readings or hide all overlays."],["O · Esc","Mute or open this guide."]],pl=[["Left stick","Bank and pitch. Use the right stick to look."],["A · B","Launch or flap with A. Stoop with B."],["X · Y","Listen or change your view."],["LT · RT","Tuck your wings or extend your talons."],["LB · RB","Approach a perch or return home."],["D-pad","Up cycles sounds, down adapts vision, left calls, right breaks off an approach."],["Menu","Pause or resume."]],ml=[["Drag","Look around while perched. Pinch or scroll to zoom."],["Fly","Hold Fly or Flap to climb and release to glide."],["Steer","Drag on the left to steer in flight. Drag on the right to look."],["Listen","Tap Listen and follow a rustle. Tap the ground to stoop."],["Dive","Drag all the way down on the left to tuck."],["Catch","Hold Talons low over the grass to catch prey. Steer upward with Talons held to flare."],["Nest","Return to feed the young or eat on the ground."]];function Qi(i,t,e){return`<details ${e?"open":""}><summary>${i}</summary><dl class="keys">${t.map(([n,s])=>`<div><dt>${n}</dt><dd>${s}</dd></div>`).join("")}</dl></details>`}function E0(i){return`<p class="lead">Listen from a branch. Watch the grass move, glide in quietly, and bring a catch back to your young.</p>
 <p>Wind carries you sideways. A steep bank costs lift, and flapping close to the ground can startle prey. For a manual catch, lower your feet just before contact.</p>
 ${i.touch?Qi("Touch",ml,!0):""}
 ${i.gamepad?Qi("Gamepad",pl,!0):""}
 ${Qi("Keyboard",b0,!i.touch&&!i.gamepad)}
 <details><summary>Mouse</summary>
 <p>Drag to orbit the perched owl. Use the owl’s view or wide view to aim a launch. In flight, drag to steer or hold Alt and drag to look. Scroll to zoom. Right-click to listen. Click while listening to stoop toward the sound.</p>
 </details>
 ${i.touch?"":Qi("Touch",ml,!1)}
 ${i.gamepad?"":Qi("Gamepad",pl,!1)}
 <details><summary>Nest and light</summary>
 <p>Each arrival at the nest with prey feeds the young. Extra food goes into a cache. In their fifth week the young start climbing out onto branches. They practice flapping before their first short flights around nine weeks. They still depend on you for food afterward. Waiting advances daylight and hunger.</p>
 <p>One hour passes in four and a half minutes. Adapted vision brightens dark areas and reduces color. Listening quiets the surroundings and brings sounds in front of you into focus.</p></details>`}function T0(i,t){const e=i.bird;return`<p class="lead">Great horned owl <i>Bubo virginianus</i></p>
 <h3>Nest tree</h3>
 ${i.home?'<button type="button" class="text-btn" data-invoke="watch">'+(t?"Look out over the valley":"Watch the nest")+"</button>":""}
 <dl class="entries">${i.brood.young.map((n,s)=>`<div><dt>${s?"Younger":"Elder"} · ${Di(n.age)}</dt><dd>${Math.floor(n.age)} days · ${n.age>=Oi?"Dispersed":n.full>.67?"Fed":n.full>.27?"Resting":"Hungry"}</dd></div>`).join("")}
 <div><dt>Food cached</dt><dd>${i.brood.cache} ${i.brood.cache===1?"portion":"portions"}</dd></div>
 <div><dt>Prey delivered</dt><dd>${i.brood.served}</dd></div></dl>
 ${e.flying?"":'<button type="button" class="text-btn" data-invoke="dusk">'+(i.air.skipping?"Stop waiting":"Rest until dusk")+"</button>"}
 <h3>Flight record</h3>
 <dl class="entries">
 <div><dt>Distance flown</dt><dd>${e.travel<1e3?Math.round(e.travel)+" m":(e.travel/1e3).toFixed(2)+" km"}</dd></div>
 <div><dt>Longest flight</dt><dd>${Math.round(Math.max(i.bestTime,e.airTime))} s</dd></div>
 <div><dt>Highest above ground</dt><dd>${e.high.toFixed(1)} m</dd></div>
 <div><dt>Prey caught</dt><dd>${i.caught}</dd></div></dl>
 <h3>Recent observations</h3><ol class="history"></ol>`}const w0=[["guided","Guide hunting approaches"],["markers","Show the source of a rustle"],["hints","Show control hints"],["readout","Show flight readings"],["reduced","Reduce camera motion"],["invert","Invert pitch controls"]];function A0(i){const t=i.prefs,e={auto:"Automatic",high:"High detail",balanced:"Balanced",low:"Performance"},n=(r,a)=>Object.entries(r).map(([o,l])=>`<option value="${o}" ${a===o?"selected":""}>${l}</option>`).join(""),s=(r,a)=>`<label class="option">${a}<input type="checkbox" name="${r}" ${t[r]?"checked":""}></label>`;return`<h3>Sound</h3>
 <label class="option">Volume<input aria-label="Volume" type="range" min="0" max="100" value="${Math.round(t.volume*100)}" name="volume"></label>
 ${s("muted","Mute")}
 <h3>Simulation</h3>
 <label class="option">Camera<select name="view">${n(Object.fromEntries(Ys.map(r=>[r,$l[r]])),t.view)}</select></label>
 <label class="option">Rendering<select name="quality">${n(e,t.quality)}</select></label>
 ${w0.map(([r,a])=>s(r,a)).join("")}
 <p class="help">With hunting guidance off, steer and extend your talons yourself. Perch and nest approaches remain available.</p>
 ${document.fullscreenEnabled?'<button class="text-btn" data-invoke="fullscreen">'+(document.fullscreenElement?"Leave fullscreen":"Enter fullscreen")+"</button>":""}
 <h3>Field record</h3>
 <p class="help">${i.records.unreadable?"An unreadable local record has been preserved. Load a backup or start a new brood to replace it.":i.records.local?"Saved in this browser. In-flight sessions resume at your last perch. Export a copy to take it elsewhere.":"Browser storage is unavailable. Export a copy before closing."}</p>
 <div class="file-actions"><button data-manage="export">Export</button><button data-manage="load">Load copy</button><button data-manage="new">New brood</button></div>
 <p id="error" role="status"></p>`}class R0{constructor(t){this.s=t;const e=this.dialog;e.innerHTML=`<div class="spread">
    <div class="mast"><span id="site"></span><button class="resume" data-invoke="resume">Resume <svg width="20" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M1 8h19m-7-6 7 6-7 6" stroke="currentColor" stroke-width="1.4"/></svg></button></div>
    <nav>${y0}</nav>
    <section class="page" tabindex="-1"></section>
    <div class="quick"><button data-invoke="call">Call</button><button data-invoke="wait">Wait</button><button data-invoke="weather">Weather</button><button data-invoke="night">Vision</button></div>
   </div>`,this.content=e.querySelector(".page"),e.addEventListener("cancel",n=>{n.preventDefault(),this.s.action("resume")}),e.addEventListener("click",n=>{const s=n.target;if(s===e){this.s.action("resume");return}const r=s.closest("button")?.dataset;if(r)if(r.panel)this.show(r.panel);else if(r.invoke){const a=r.invoke;a==="resume"||a==="fullscreen"||t.action("resume"),t.action(a)}else r.manage==="export"?t.records.download(t.world,t.prefs):r.manage==="load"?this.file.click():r.manage==="new"?this.confirm({world:new Ta,prefs:t.prefs},!0):r.manage==="confirm"&&this.pending&&(t.restore(this.pending),this.pending=null,t.action("resume"))}),this.file.addEventListener("change",async()=>{const n=this.file.files?.[0];if(this.file.value="",!!n)try{if(n.size>128e3)throw Error();const s=nc(await n.text());e.open&&this.confirm(s,!1)}catch{const s=document.getElementById("error");s&&(s.textContent="Could not open this copy. Your current record is unchanged.")}}),e.addEventListener("input",n=>{const s=n.target;if(!(s instanceof HTMLInputElement||s instanceof HTMLSelectElement))return;const r=t.prefs;if(s.name==="volume")r.volume=Number(s.value)/100;else if(s.name==="quality")r.quality=s.value;else if(s.name==="view")r.view=s.value;else if(s instanceof HTMLInputElement&&s.type==="checkbox"&&s.name in r)Object.assign(r,{[s.name]:s.checked});else return;t.changed()}),document.addEventListener("fullscreenchange",()=>{this.dialog.open&&this.current==="settings"&&this.show("settings")})}s;dialog=document.querySelector("dialog");file=document.querySelector("#load");content;pending=null;current="guide";confirm(t,e){this.pending=t;const n=t.world;this.content.innerHTML=`<h2>${e?"Begin a new brood?":"Restore field record?"}</h2>
   <p>${e?"This starts you at the nest tree on the first evening.":"Day "+n.air.day+" · "+es(n.air.hour)+" · "+n.brood.served+" deliveries."} This will replace your current field record.</p><div class="file-actions"><button data-panel="settings">Cancel</button><button data-manage="export">Export current</button><button data-manage="confirm">${e?"Begin":"Restore"}</button></div>`,this.content.querySelector("button")?.focus()}show(t){const e=this.s,n=e.world,s=n.air;this.current=t,this.pending=null;const r=this.dialog,a=this.content,o=!r.open;if(r.dataset.page=t,r.querySelector("#site").textContent=mr(n.bird.x,n.bird.z)+" · "+es(s.hour)+" · "+Ea[s.weather]+" · "+Ma(s.windFrom)+" "+s.windSpeed.toFixed(1)+" m/s",r.querySelectorAll("nav button").forEach(l=>l.setAttribute("aria-current",l.dataset.panel===t?"page":"false")),r.querySelector("[data-invoke=wait]").disabled=n.bird.flying,r.querySelector("[data-invoke=night]").textContent=n.vision?"Natural vision":"Night vision",a.innerHTML=t==="notes"?T0(n,e.camera.watchingNest):t==="guide"?E0(e):t==="settings"?A0(e):"",t==="map"&&a.append(M0(n,l=>{e.action("resume"),e.world.go(We[l])})),t==="notes")for(const l of n.entries){const c=document.createElement("li"),h=document.createElement("small");h.textContent="Day "+l.day+" · "+es(l.hour)+" · "+l.place,c.append(h,document.createTextNode(l.note)),a.querySelector("ol").append(c)}a.scrollTop=0,o&&r.showModal(),o&&r.querySelector(".resume").focus()}close(){this.dialog.close(),this.pending=null}}const $n=document.getElementById("world"),Ii=document.getElementById("opening"),Ws=Ii.querySelector("#progress div"),ta=()=>new Promise(i=>requestAnimationFrame(()=>i()));function wa(i){const t=document.getElementById("problem");document.getElementById("progress").hidden=!0,Ii.hidden=!1,Ii.classList.remove("ready"),t.hidden=!1,t.textContent=i;const e=document.createElement("button");e.textContent="Try again",e.onclick=()=>location.reload(),t.append(e)}class C0{constructor(t){this.habitat=t;const e=this.records.load(matchMedia("(prefers-reduced-motion: reduce)").matches);this.world=e.world,this.prefs=e.prefs,this.audio=new h0,this.attach(),this.hud=new v0(this),this.controls=new f0(this,$n),this.guide=new R0(this),this.fit(),window.addEventListener("resize",()=>{cancelAnimationFrame(this.resizing),this.resizing=requestAnimationFrame(()=>{this.fit(),this.paused&&this.render(0)})}),document.addEventListener("visibilitychange",()=>{this.last=0,document.hidden&&(this.started&&!this.paused&&this.open("guide"),this.save())}),window.addEventListener("pagehide",()=>this.save()),$n.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.save(),this.paused=!0,this.audio.pause(!0),wa("The graphics device disconnected. Reload to continue from your last perch.")}),$n.addEventListener("webglcontextrestored",()=>location.reload()),this.render(0)}habitat;world;prefs;controls;guide;hud;audio;last=0;written=0;resizing=0;warned=!1;started=!1;fps=0;elapsed=0;frames=0;paused=!1;touch=matchMedia("(pointer: coarse)").matches;gamepad=!1;records=new o0;get camera(){return this.habitat.camera}attach(){const t=this.world;t.guided=this.prefs.guided,t.sound=e=>this.audio.emit(e,t),this.camera.reduced=this.prefs.reduced,this.camera.set(this.prefs.view,t)}fit(){this.habitat.resize($n.clientWidth,$n.clientHeight,this.prefs.quality)}save(t=!1){!this.started&&!t||(this.records.store(this.world,this.prefs,t),this.written=performance.now())}open(t){this.paused=!0,this.controls.clear(),this.audio.pause(!0),this.hud.update(),this.save(),this.guide.show(t)}resume(){this.paused&&(this.guide.close(),this.paused=!1,this.last=0,this.controls.clear(),this.audio.pause(!1),this.hud.show(2.8),$n.focus({preventScroll:!0}))}engage(){this.started=!0,this.paused||this.audio.activate(),this.hud.show(2.7)}changed(){const t=this.prefs;this.camera.reduced=t.reduced,this.camera.mode!==t.view&&this.camera.set(t.view,this.world),this.world.guided=t.guided,!t.guided&&this.world.guide?.to.kind==="hunt"&&this.world.abort(),t.quality!==this.habitat.quality&&this.fit(),this.save()}restore(t){this.world=t.world,this.prefs=t.prefs,this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.fit(),this.save(!0)}action(t){if(t==="look"){this.hud.show(2.7);return}this.engage();const e=this.world,n=e.bird;if(t==="pause"||t==="resume"){this.paused?this.resume():t==="pause"&&this.open("guide");return}if(t==="guide"||t==="settings"||t==="map"||t==="notes"){this.paused&&t===this.guide.current?this.resume():this.open(t);return}if(t==="fullscreen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>e.say("Fullscreen is unavailable in this window"));return}if(!this.paused)switch(t){case"takeoff":case"flap":n.flying||(e.abort(),e.launch());break;case"release":e.guide&&(e.abort(),e.say("Free flight",1.4));break;case"perch":e.go(e.perchAhead());break;case"home":e.go(Zt);break;case"feet":case"use":n.flying?e.strikeTime=.45:e.feed();break;case"hunt":e.hunt();break;case"listen":e.listen();break;case"next":case"previous":e.nextSound(t==="next"?1:-1);break;case"watch":e.home?(this.camera.watchNest(e),this.prefs.view=this.camera.mode):e.say("Return to the nest tree to watch the young");break;case"call":e.callOut();break;case"night":e.vision=!e.vision,e.say(e.vision?"Adapting to low light":"Natural vision",1.65);break;case"weather":e.air.change(),e.say(Ea[e.air.weather],2.1);break;case"wait":case"dusk":e.rest(t==="dusk");break;case"view":this.camera.cycle(e),this.prefs.view=this.camera.mode,e.say($l[this.camera.mode],1.5);break;case"instrument":this.prefs.readout=!this.prefs.readout;break;case"quiet":this.hud.hidden=!this.hud.hidden;break;case"sound":this.prefs.muted=!this.prefs.muted,e.say(this.prefs.muted?"Sound off":"Sound on",1.6);break}}render(t){const e=this.world;this.habitat.update(e,t),this.habitat.draw(e),this.audio.update(e,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.hud.update()}start(){this.hud.show(.5),this.tick(performance.now())}tick=t=>{const e=this.last===0?0:Math.max(0,(t-this.last)*.001);if(this.last=t,this.controls.poll(Math.min(e,.1)),!this.paused){const n=Math.min(e,.12);this.habitat.timing(e),this.world.advance(n),this.render(n),this.elapsed+=e,this.frames++,this.elapsed>=1&&(this.fps=this.frames/this.elapsed,this.elapsed=0,this.frames=0),this.started&&t-this.written>7400&&this.save(),!this.warned&&this.started&&!this.audio.available&&(this.world.say("Audio unavailable · Visual rustles enabled"),this.prefs.markers=!0,this.warned=!0)}requestAnimationFrame(this.tick)};inspect(){const t=this.world,e=t.bird,n=this.camera.lens;return{mode:e.mode,position:[e.x,e.y,e.z],heading:e.heading,airspeed:e.speed,agl:e.agl,stamina:e.stamina,phase:t.air.phase,hour:t.air.hour,weather:t.air.weather,perch:e.perch?.name??null,carry:t.carry,caught:t.caught,delivered:t.brood.served,approach:t.guide?.to.kind??null,view:this.camera.mode,fov:n.fov,eyes:[n.position.x,n.position.y,n.position.z],hearing:t.listening,signal:t.selected?.id??null,adapted:t.vision,paused:this.paused,audio:this.audio.active,muted:this.prefs.muted,call:t.calls,storage:this.records.local,readout:this.prefs.readout,scale:this.habitat.scale,fps:Math.round(this.fps)}}}async function P0(){const i=$n.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!i){wa("Noctua needs WebGL 2. Enable graphics acceleration in your browser or try a different device.");return}const t=new nm({canvas:$n,context:i,antialias:!1,powerPreference:"high-performance"});Ws.style.transform="scaleX(.08)";const e=await sm(a=>{Ws.style.transform="scaleX("+(.08+.59*a)+")"});await ta();const n=new i0(t,e);Ws.style.transform="scaleX(.84)",await ta();const s=new C0(n);Ws.style.transform="scaleX(1)",await ta(),s.start();const r=Object.freeze({inspect:()=>s.inspect()});Object.defineProperty(window,"noctua",{value:r}),Object.defineProperty(window,"nightfall",{value:r}),Ii.classList.add("ready"),window.setTimeout(()=>{Ii.classList.contains("ready")&&(Ii.hidden=!0)},800)}P0().catch(i=>{console.error(i),wa("The valley could not load. For offline play, open the complete Noctua.html file.")});
