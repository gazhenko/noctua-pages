const tc="attached",Pu="detached";const bi="srgb",br="srgb-linear",Sr="linear",we="srgb";const ec="300 es";function Lu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ma(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Du(){const s=ma("canvas");return s.style.display="block",s}const ic={};function nc(...s){const t="THREE."+s.shift();console.log(t,...s)}function sd(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=sd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function xe(...s){s=sd(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function fr(...s){const t=s.join(" ");t in ic||(ic[t]=!0,Xt(...s))}function Iu(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const Fu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zr=Math.PI/180,Vo=180/Math.PI;function Hs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[s&255]+pi[s>>8&255]+pi[s>>16&255]+pi[s>>24&255]+"-"+pi[t&255]+pi[t>>8&255]+"-"+pi[t>>16&15|64]+pi[t>>24&255]+"-"+pi[e&63|128]+pi[e>>8&255]+"-"+pi[e>>16&255]+pi[e>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function Nu(s,t){return(s%t+t)%t}function jr(s,t,e){return(1-e)*s+e*t}function Uu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ku(s,t){if(t.constructor===Float32Array)return s;const e=cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function zu(s,t){if(t.constructor===Float32Array)return s;const e=cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const Bl=class Bl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bl.prototype.isVector2=!0;let ee=Bl;class Ue{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=a[r+0],f=a[r+1],p=a[r+2],v=a[r+3];if(d!==v||c!==u||l!==f||h!==p){let g=c*u+l*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const x=Math.acos(g),y=Math.sin(x);m=Math.sin(m*x)/y,o=Math.sin(o*x)/y,c=c*m+u*o,l=l*m+f*o,h=h*m+p*o,d=d*m+v*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+p*o,d=d*m+v*o;const x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=a[r],u=a[r+1],f=a[r+2],p=a[r+3];return t[e]=o*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-o*f,t[e+2]=l*p+h*f+o*u-c*d,t[e+3]=h*p-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(a/2),u=c(i/2),f=c(n/2),p=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-l)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-n)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*o+n*l-a*c,this._y=n*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-n*o,this._w=r*h-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ol=class Ol{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*n-o*i),h=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+c*l+r*d-o*h,this.y=i+c*h+o*l-a*d,this.z=n+c*d+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-a*o,this.y=a*r-i*c,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jr.copy(this).projectOnVector(t),this.sub(Jr)}reflect(t){return this.sub(Jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ol.prototype.isVector3=!0;let $=Ol;const Jr=new $,sc=new Ue,Gl=class Gl{constructor(t,e,i,n,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l)}set(t,e,i,n,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],x=n[1],y=n[4],M=n[7],w=n[2],T=n[5],_=n[8];return a[0]=r*v+o*x+c*w,a[3]=r*g+o*y+c*T,a[6]=r*m+o*M+c*_,a[1]=l*v+h*x+d*w,a[4]=l*g+h*y+d*T,a[7]=l*m+h*M+d*_,a[2]=u*v+f*x+p*w,a[5]=u*g+f*y+p*T,a[8]=u*m+f*M+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-i*a*h+i*o*c+n*a*l-n*r*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*r-o*l,u=o*c-h*a,f=l*a-r*c,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=d*v,t[1]=(n*l-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*c)*v,t[5]=(n*a-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-n*l,n*c,-n*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qr.makeScale(t,e)),this}rotate(t){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qr.makeRotation(-t)),this}translate(t,e){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gl.prototype.isMatrix3=!0;let Zt=Gl;const Qr=new Zt,ac=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bu(){const s={enabled:!0,workingColorSpace:br,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===we&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===we&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?Sr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[br]:{primaries:t,whitePoint:i,transfer:Sr,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:t,whitePoint:i,transfer:we,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),s}const pe=Bu();function vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let cs;class Ou{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=ma("canvas")),cs.width=t.width,cs.height=t.height;const n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ma("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=vn(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vn(e[i]/255)*255):e[i]=vn(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gu=0;class hl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(to(n[r].image)):a.push(to(n[r]))}else a=to(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function to(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ou.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let Hu=0;const eo=new $;class xi extends ls{constructor(t=xi.DEFAULT_IMAGE,e=xi.DEFAULT_MAPPING,i=1001,n=1001,a=1006,r=1008,o=1023,c=1009,l=xi.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Hs(),this.name="",this.source=new hl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eo).x}get height(){return this.source.getSize(eo).y}get depth(){return this.source.getSize(eo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=300;xi.DEFAULT_ANISOTROPY=1;const Hl=class Hl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(f+1)/2,w=(m+1)/2,T=(h+u)/4,_=(d+v)/4,S=(p+g)/4;return y>M&&y>w?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=T/i,a=_/i):M>w?M<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(M),i=T/n,a=S/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=_/a,n=S/a),this.set(i,n,a,e),this}let x=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hl.prototype.isVector4=!0;let _e=Hl;class Vu extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new xi({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new hl(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Vu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class ad extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wu extends xi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const kr=class kr{constructor(t,e,i,n,a,r,o,c,l,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l,h,d,u,f,p,v,g)}set(t,e,i,n,a,r,o,c,l,h,d,u,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=a,m[5]=r,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/hs.setFromMatrixColumn(t,0).length(),a=1/hs.setFromMatrixColumn(t,1).length(),r=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,p=l*h,v=l*d;e[0]=u-v*o,e[4]=-r*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,f=r*d,p=o*h,v=o*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*c,f=r*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xu,t,qu)}lookAt(t,e,i){const n=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),Tn.crossVectors(i,Di),Tn.lengthSq()===0&&(Math.abs(i.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),Tn.crossVectors(i,Di)),Tn.normalize(),La.crossVectors(Di,Tn),n[0]=Tn.x,n[4]=La.x,n[8]=Di.x,n[1]=Tn.y,n[5]=La.y,n[9]=Di.y,n[2]=Tn.z,n[6]=La.z,n[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],x=i[3],y=i[7],M=i[11],w=i[15],T=n[0],_=n[4],S=n[8],L=n[12],E=n[1],D=n[5],C=n[9],N=n[13],A=n[2],I=n[6],B=n[10],k=n[14],O=n[3],G=n[7],z=n[11],q=n[15];return a[0]=r*T+o*E+c*A+l*O,a[4]=r*_+o*D+c*I+l*G,a[8]=r*S+o*C+c*B+l*z,a[12]=r*L+o*N+c*k+l*q,a[1]=h*T+d*E+u*A+f*O,a[5]=h*_+d*D+u*I+f*G,a[9]=h*S+d*C+u*B+f*z,a[13]=h*L+d*N+u*k+f*q,a[2]=p*T+v*E+g*A+m*O,a[6]=p*_+v*D+g*I+m*G,a[10]=p*S+v*C+g*B+m*z,a[14]=p*L+v*N+g*k+m*q,a[3]=x*T+y*E+M*A+w*O,a[7]=x*_+y*D+M*I+w*G,a[11]=x*S+y*C+M*B+w*z,a[15]=x*L+y*N+M*k+w*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=c*f-l*u,y=o*f-l*d,M=o*u-c*d,w=r*f-l*h,T=r*u-c*h,_=r*d-o*h;return e*(v*x-g*y+m*M)-i*(p*x-g*w+m*T)+n*(p*y-v*w+m*_)-a*(p*M-v*T+g*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-o*l)-i*(a*h-o*c)+n*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-i*r,y=e*c-n*r,M=e*l-a*r,w=i*c-n*o,T=i*l-a*o,_=n*l-a*c,S=h*v-d*p,L=h*g-u*p,E=h*m-f*p,D=d*g-u*v,C=d*m-f*v,N=u*m-f*g,A=x*N-y*C+M*D+w*E-T*L+_*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/A;return t[0]=(o*N-c*C+l*D)*I,t[1]=(n*C-i*N-a*D)*I,t[2]=(v*_-g*T+m*w)*I,t[3]=(u*T-d*_-f*w)*I,t[4]=(c*E-r*N-l*L)*I,t[5]=(e*N-n*E+a*L)*I,t[6]=(g*M-p*_-m*y)*I,t[7]=(h*_-u*M+f*y)*I,t[8]=(r*C-o*E+l*S)*I,t[9]=(i*E-e*C-a*S)*I,t[10]=(p*T-v*M+m*x)*I,t[11]=(d*M-h*T-f*x)*I,t[12]=(o*L-r*D-c*S)*I,t[13]=(e*D-i*L+n*S)*I,t[14]=(v*y-p*w-g*x)*I,t[15]=(h*w-d*y+u*x)*I,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*r,0,l*c-n*o,h*c+n*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,d=o+o,u=a*l,f=a*h,p=a*d,v=r*h,g=r*d,m=o*d,x=c*l,y=c*h,M=c*d,w=i.x,T=i.y,_=i.z;return n[0]=(1-(v+m))*w,n[1]=(f+M)*w,n[2]=(p-y)*w,n[3]=0,n[4]=(f-M)*T,n[5]=(1-(u+m))*T,n[6]=(g+x)*T,n[7]=0,n[8]=(p+y)*_,n[9]=(g-x)*_,n[10]=(1-(u+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=hs.set(n[0],n[1],n[2]).length();const o=hs.set(n[4],n[5],n[6]).length(),c=hs.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Gi.copy(this);const l=1/r,h=1/o,d=1/c;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=d,Gi.elements[9]*=d,Gi.elements[10]*=d,e.setFromRotationMatrix(Gi),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,h=2*a/(e-t),d=2*a/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let p,v;if(c)p=a/(r-a),v=r*a/(r-a);else if(o===2e3)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===2001)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n);let p,v;if(c)p=1/(r-a),v=r/(r-a);else if(o===2e3)p=-2/(r-a),v=-(r+a)/(r-a);else if(o===2001)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};kr.prototype.isMatrix4=!0;let kt=kr;const hs=new $,Gi=new kt,Xu=new $(0,0,0),qu=new $(1,1,1),Tn=new $,La=new $,Di=new $,oc=new kt,lc=new Ue;class Ti{constructor(t=0,e=0,i=0,n=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lc.setFromEuler(this),this.setFromQuaternion(lc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yu=0;const cc=new $,ds=new Ue,an=new kt,Da=new $,qs=new $,$u=new $,Ku=new Ue,hc=new $(1,0,0),dc=new $(0,1,0),uc=new $(0,0,1),fc={type:"added"},Zu={type:"removed"},us={type:"childadded",child:null},io={type:"childremoved",child:null};class je extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new $,e=new Ti,i=new Ue,n=new $(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new kt},normalMatrix:{value:new Zt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(hc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(uc,t)}translateOnAxis(t,e){return cc.copy(t).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Da.copy(t):Da.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(qs,Da,this.up):an.lookAt(Da,qs,this.up),this.quaternion.setFromRotationMatrix(an),n&&(an.extractRotation(n.matrixWorld),ds.setFromRotationMatrix(an),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fc),us.child=t,this.dispatchEvent(us),us.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zu),io.child=t,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),an.multiply(t.parent.matrixWorld)),t.applyMatrix4(an),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fc),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,$u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ku,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*n,a[13]+=i-a[1]*e-a[5]*i-a[9]*n,a[14]+=n-a[2]*e-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),p=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}je.DEFAULT_UP=new $(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ke extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ju={type:"move"};class no{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function so(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=Nu(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=so(r,a,t+1/3),this.g=so(r,a,t),this.b=so(r,a,t-1/3)}return pe.colorSpaceToWorking(this,n),this}setStyle(t,e=bi){function i(a){a!==void 0&&parseFloat(a)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bi){const i=rd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bi){return pe.workingToColorSpace(mi.copy(this),t),Math.round(ge(mi.r*255,0,255))*65536+Math.round(ge(mi.g*255,0,255))*256+Math.round(ge(mi.b*255,0,255))}getHexString(t=bi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(mi.copy(this),e);const i=mi.r,n=mi.g,a=mi.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case i:c=(n-a)/d+(n<a?6:0);break;case n:c=(a-i)/d+2;break;case a:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(mi.copy(this),e),t.r=mi.r,t.g=mi.g,t.b=mi.b,t}getStyle(t=bi){pe.workingToColorSpace(mi.copy(this),t);const e=mi.r,i=mi.g,n=mi.b;return t!==bi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(Ia);const i=jr(En.h,Ia.h,e),n=jr(En.s,Ia.s,e),a=jr(En.l,Ia.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mi=new $t;$t.NAMES=rd;class ul{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new ul(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wa extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Hi=new $,rn=new $,ao=new $,on=new $,fs=new $,ps=new $,pc=new $,ro=new $,oo=new $,lo=new $,co=new _e,ho=new _e,uo=new _e;class ki{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Hi.subVectors(t,e),n.cross(Hi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Hi.subVectors(n,e),rn.subVectors(i,e),ao.subVectors(t,e);const r=Hi.dot(Hi),o=Hi.dot(rn),c=Hi.dot(ao),l=rn.dot(rn),h=rn.dot(ao),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,p=(r*h-o*c)*u;return a.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(t,e,i,n,a,r,o,c){return this.getBarycoord(t,e,i,n,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,on.x),c.addScaledVector(r,on.y),c.addScaledVector(o,on.z),c)}static getInterpolatedAttribute(t,e,i,n,a,r){return co.setScalar(0),ho.setScalar(0),uo.setScalar(0),co.fromBufferAttribute(t,e),ho.fromBufferAttribute(t,i),uo.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(co,a.x),r.addScaledVector(ho,a.y),r.addScaledVector(uo,a.z),r}static isFrontFacing(t,e,i,n){return Hi.subVectors(i,e),rn.subVectors(t,e),Hi.cross(rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Hi.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ki.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ki.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return ki.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return ki.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ki.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;fs.subVectors(n,i),ps.subVectors(a,i),ro.subVectors(t,i);const c=fs.dot(ro),l=ps.dot(ro);if(c<=0&&l<=0)return e.copy(i);oo.subVectors(t,n);const h=fs.dot(oo),d=ps.dot(oo);if(h>=0&&d<=h)return e.copy(n);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(i).addScaledVector(fs,r);lo.subVectors(t,a);const f=fs.dot(lo),p=ps.dot(lo);if(p>=0&&f<=p)return e.copy(a);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(ps,o);const g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return pc.subVectors(a,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(pc,o);const m=1/(g+v+u);return r=v*m,o=u*m,e.copy(i).addScaledVector(fs,r).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Gn{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Vi):Vi.fromBufferAttribute(a,r),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Na.subVectors(this.max,Ys),ms.subVectors(t.a,Ys),gs.subVectors(t.b,Ys),vs.subVectors(t.c,Ys),An.subVectors(gs,ms),Rn.subVectors(vs,gs),Yn.subVectors(ms,vs);let e=[0,-An.z,An.y,0,-Rn.z,Rn.y,0,-Yn.z,Yn.y,An.z,0,-An.x,Rn.z,0,-Rn.x,Yn.z,0,-Yn.x,-An.y,An.x,0,-Rn.y,Rn.x,0,-Yn.y,Yn.x,0];return!fo(e,ms,gs,vs,Na)||(e=[1,0,0,0,1,0,0,0,1],!fo(e,ms,gs,vs,Na))?!1:(Ua.crossVectors(An,Rn),e=[Ua.x,Ua.y,Ua.z],fo(e,ms,gs,vs,Na))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ln=[new $,new $,new $,new $,new $,new $,new $,new $],Vi=new $,Fa=new Gn,ms=new $,gs=new $,vs=new $,An=new $,Rn=new $,Yn=new $,Ys=new $,Na=new $,Ua=new $,$n=new $;function fo(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){$n.fromArray(s,a);const o=n.x*Math.abs($n.x)+n.y*Math.abs($n.y)+n.z*Math.abs($n.z),c=t.dot($n),l=e.dot($n),h=i.dot($n);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ze=new $,ka=new ee;let Ju=0;class Xe extends ls{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ju++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ku(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):zu(t,this.array)}}class od extends Xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ld extends Xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ze extends Xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}const Qu=new Gn,$s=new $,po=new $;class Mn{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Qu.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector($s,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(po)),this.expandByPoint($s.copy(t.center).sub(po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let tf=0;const Ni=new kt,mo=new je,xs=new $,Ii=new Gn,Ks=new Gn,ai=new $;class oi extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lu(t)?ld:od)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Zt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return mo.lookAt(t),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ze(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Ii.setFromBufferAttribute(a),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const i=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(Ii.min,Ks.min),Ii.expandByPoint(ai),ai.addVectors(Ii.max,Ks.max),Ii.expandByPoint(ai)):(Ii.expandByPoint(Ks.min),Ii.expandByPoint(Ks.max))}Ii.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)ai.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(ai));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ai.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(t,l),ai.add(xs)),n=Math.max(n,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Xe(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new $,c[L]=new $;const h=new $,d=new $,u=new $,f=new ee,p=new ee,v=new ee,g=new $,m=new $;function x(L,E,D){l[L]=l[E]=l[D]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,D),f.fromBufferAttribute(a,L),p.fromBufferAttribute(a,E),v.fromBufferAttribute(a,D),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(C),o[L].add(g),o[E].add(g),o[D].add(g),c[L].add(m),c[E].add(m),c[D].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,E=y.length;L<E;++L){const D=y[L],C=D.start,N=D.count;for(let A=C,I=C+N;A<I;A+=3)x(t.getX(A+0),t.getX(A+1),t.getX(A+2))}const M=new $,w=new $,T=new $,_=new $;function S(L){T.fromBufferAttribute(n,L),_.copy(T);const E=o[L];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),w.crossVectors(_,E);const C=w.dot(c[L])<0?-1:1;r.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,E=i.count;L<E;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new $,a=new $,r=new $,o=new $,c=new $,l=new $,h=new $,d=new $;if(t)for(let u=0,f=t.count;u<f;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,p),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new Xe(u,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new oi,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],d=a[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const go=new $,ef=new $,nf=new Zt;class Fn{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=go.subVectors(i,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(go),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||nf.getNormalMatrix(t),n=this.coplanarPoint(go).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let sf=0;class Hn extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const cn=new $,vo=new $,za=new $,Ba=new $;class Ta{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cn.copy(this.origin).addScaledVector(this.direction,e),cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){vo.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),Ba.copy(this.origin).sub(vo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(za),o=Ba.dot(this.direction),c=-Ba.dot(za),l=Ba.lengthSq(),h=Math.abs(1-r*r);let d,u,f,p;if(h>0)if(d=r*c-o,u=r*o-c,p=a*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(vo).addScaledVector(za,u),f}intersectSphere(t,e){if(t.radius<0)return null;cn.subVectors(t.center,this.origin);const i=cn.dot(this.direction),n=cn.dot(cn)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,cn)!==null}intersectTriangle(t,e,i,n,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,f=t.z-r.z,p=e.x-r.x,v=e.y-r.y,g=e.z-r.z,m=i.x-r.x,x=i.y-r.y,y=i.z-r.z,M=Math.abs(c),w=Math.abs(l),T=Math.abs(h);let _,S,L,E,D,C,N,A,I,B,k,O;if(M>=w&&M>=T?(L=c,C=d,I=p,O=m,c>=0?(_=l,S=h,E=u,D=f,N=v,A=g,B=x,k=y):(_=h,S=l,E=f,D=u,N=g,A=v,B=y,k=x)):w>=T?(L=l,C=u,I=v,O=x,l>=0?(_=h,S=c,E=f,D=d,N=g,A=p,B=y,k=m):(_=c,S=h,E=d,D=f,N=p,A=g,B=m,k=y)):(L=h,C=f,I=g,O=y,h>=0?(_=c,S=l,E=d,D=u,N=p,A=v,B=m,k=x):(_=l,S=c,E=u,D=d,N=v,A=p,B=x,k=m)),L===0)return null;const G=_/L,z=S/L,q=1/L,J=E-G*C,it=D-z*C,W=N-G*I,et=A-z*I,dt=B-G*O,lt=k-z*O,ct=dt*et-lt*W,ut=J*lt-it*dt,Tt=W*it-et*J;if(n){if(ct<0||ut<0||Tt<0)return null}else if((ct<0||ut<0||Tt<0)&&(ct>0||ut>0||Tt>0))return null;const ht=ct+ut+Tt;if(ht===0)return null;const Rt=q*(ct*C+ut*I+Tt*O);return(ht>0?Rt<0:Rt>0)?null:this.at(Rt/ht,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fl extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mc=new kt,Kn=new Ta,Oa=new Mn,gc=new $,Ga=new $,Ha=new $,Va=new $,xo=new $,Wa=new $,vc=new $,Xa=new $;class Ie extends je{constructor(t=new oi,e=new fl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Wa.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(xo.fromBufferAttribute(d,t),r?Wa.addScaledVector(xo,h):Wa.addScaledVector(xo.sub(e),h))}e.add(Wa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(a),Kn.copy(t.ray).recast(t.near),!(Oa.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(Oa,gc)===null||Kn.origin.distanceToSquared(gc)>(t.far-t.near)**2))&&(mc.copy(a).invert(),Kn.copy(t.ray).applyMatrix4(mc),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,w=y;M<w;M+=3){const T=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);n=qa(this,m,t,i,l,h,d,T,_,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);n=qa(this,r,t,i,l,h,d,x,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,w=y;M<w;M+=3){const T=M,_=M+1,S=M+2;n=qa(this,m,t,i,l,h,d,T,_,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const x=g,y=g+1,M=g+2;n=qa(this,r,t,i,l,h,d,x,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function af(s,t,e,i,n,a,r,o){let c;if(t.side===1?c=i.intersectTriangle(r,a,n,!0,o):c=i.intersectTriangle(n,a,r,t.side===0,o),c===null)return null;Xa.copy(o),Xa.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Xa);return l<e.near||l>e.far?null:{distance:l,point:Xa.clone(),object:s}}function qa(s,t,e,i,n,a,r,o,c,l){s.getVertexPosition(o,Ga),s.getVertexPosition(c,Ha),s.getVertexPosition(l,Va);const h=af(s,t,e,i,Ga,Ha,Va,vc);if(h){const d=new $;ki.getBarycoord(vc,Ga,Ha,Va,d),n&&(h.uv=ki.getInterpolatedAttribute(n,o,c,l,d,new ee)),a&&(h.uv1=ki.getInterpolatedAttribute(a,o,c,l,d,new ee)),r&&(h.normal=ki.getInterpolatedAttribute(r,o,c,l,d,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new $,materialIndex:0};ki.getNormal(Ga,Ha,Va,u.normal),h.face=u,h.barycoord=d}return h}const Zs=new _e,xc=new _e,yc=new _e,rf=new _e,_c=new kt,Ya=new $,yo=new Mn,Mc=new kt,_o=new Ta;class of extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tc,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ya),this.boundingSphere.expandByPoint(Ya)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),t.ray.intersectsSphere(yo)!==!1&&(Mc.copy(n).invert(),_o.copy(t.ray).applyMatrix4(Mc),!(this.boundingBox!==null&&_o.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,_o)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===tc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;xc.fromBufferAttribute(n.attributes.skinIndex,t),yc.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Zs.copy(e),e.set(0,0,0,0)):(Zs.set(e.x,e.y,e.z,1),e.set(0,0,0)),Zs.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=yc.getComponent(a);if(r!==0){const o=xc.getComponent(a);_c.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(rf.copy(Zs).applyMatrix4(_c),r)}}return e.isVector4&&(e.w=Zs.w),e.applyMatrix4(this.bindMatrixInverse)}}class cd extends je{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Us extends xi{constructor(t=null,e=1,i=1,n,a,r,o,c,l=1003,h=1003,d,u){super(null,r,o,c,l,h,n,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bc=new kt,lf=new kt;class pl{constructor(t=[],e=[]){this.uuid=Hs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new kt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:lf;bc.multiplyMatrices(o,e[a]),bc.toArray(i,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new pl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Us(e,t,t,1023,1015);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const a=t.bones[i];let r=e[a];r===void 0&&(Xt("Skeleton: No bone found with UUID:",a),r=new cd),this.bones.push(r),this.boneInverses.push(new kt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,a=e.length;n<a;n++){const r=e[n];t.bones.push(r.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class wr extends Xe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new kt,Sc=new kt,$a=[],wc=new Gn,cf=new kt,js=new Ie,Js=new Mn;class Ps extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,cf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),wc.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(wc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),Js.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),t.ray.intersectsSphere(Js)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,ys),Sc.multiplyMatrices(i,ys),js.matrixWorld=Sc,js.raycast(t,$a);for(let r=0,o=$a.length;r<o;r++){const c=$a[r];c.instanceId=a,c.object=this,e.push(c)}$a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(n*this.count),n,this.count,1028,1015));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=n*t;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zn=new Mn,hf=new ee(.5,.5),Ka=new $;class ga{constructor(t=new Fn,e=new Fn,i=new Fn,n=new Fn,a=new Fn,r=new Fn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const n=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],f=a[7],p=a[8],v=a[9],g=a[10],m=a[11],x=a[12],y=a[13],M=a[14],w=a[15];if(n[0].setComponents(l-r,f-h,m-p,w-x).normalize(),n[1].setComponents(l+r,f+h,m+p,w+x).normalize(),n[2].setComponents(l+o,f+d,m+v,w+y).normalize(),n[3].setComponents(l-o,f-d,m-v,w-y).normalize(),i)n[4].setComponents(c,u,g,M).normalize(),n[5].setComponents(l-c,f-u,m-g,w-M).normalize();else if(n[4].setComponents(l-c,f-u,m-g,w-M).normalize(),e===2e3)n[5].setComponents(l+c,f+u,m+g,w+M).normalize();else if(e===2001)n[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);const e=hf.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ka.x=n.normal.x>0?t.max.x:t.min.x,Ka.y=n.normal.y>0?t.max.y:t.min.y,Ka.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tc=new kt;class ml{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const a=e[n];Tc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new ga),i[n].setFromProjectionMatrix(Tc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ga),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new ml().copy(this)}}class df extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Tr=new $,Er=new $,Ec=new kt,Qs=new Ta,Za=new Mn,Mo=new $,Ac=new $;class uf extends je{constructor(t=new oi,e=new df){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)Tr.fromBufferAttribute(e,n-1),Er.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Tr.distanceTo(Er);t.setAttribute("lineDistance",new ze(i,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(n),Za.radius+=a,t.ray.intersectsSphere(Za)===!1)return;Ec.copy(n).invert(),Qs.copy(t.ray).applyMatrix4(Ec);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=l){const m=h.getX(v),x=h.getX(v+1),y=ja(this,t,Qs,c,m,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(f),m=ja(this,t,Qs,c,v,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=l){const m=ja(this,t,Qs,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=ja(this,t,Qs,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ja(s,t,e,i,n,a,r){const o=s.geometry.attributes.position;if(Tr.fromBufferAttribute(o,n),Er.fromBufferAttribute(o,a),e.distanceSqToSegment(Tr,Er,Mo,Ac)>i)return;Mo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Mo);if(!(l<t.near||l>t.far))return{distance:l,point:Ac.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Rc=new $,Cc=new $;class ff extends uf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Rc.distanceTo(Cc);t.setAttribute("lineDistance",new ze(i,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pf extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Pc=new kt,Wo=new Ta,Ja=new Mn,Qa=new $;class mf extends je{constructor(t=new oi,e=new pf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(n),Ja.radius+=a,t.ray.intersectsSphere(Ja)===!1)return;Pc.copy(n).invert(),Wo.copy(t.ray).applyMatrix4(Pc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=u,v=f;p<v;p++){const g=l.getX(p);Qa.fromBufferAttribute(d,g),Lc(Qa,g,c,n,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let p=u,v=f;p<v;p++)Qa.fromBufferAttribute(d,p),Lc(Qa,p,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Lc(s,t,e,i,n,a,r){const o=Wo.distanceSqToPoint(s);if(o<e){const c=new $;Wo.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class hd extends xi{constructor(t=[],e=301,i,n,a,r,o,c,l,h){super(t,e,i,n,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ns extends xi{constructor(t,e,i=1014,n,a,r,o=1003,c=1003,l,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,n,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class dd extends ns{constructor(t,e=1014,i=301,n,a,r=1003,o=1003,c,l=1026){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,a,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ud extends xi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ss extends oi{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,e,t,r,a,0),p("z","y","x",1,-1,i,e,-t,r,a,1),p("x","z","y",1,1,t,i,e,n,r,2),p("x","z","y",1,-1,t,i,-e,n,r,3),p("x","y","z",1,-1,t,e,i,n,a,4),p("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function p(v,g,m,x,y,M,w,T,_,S,L){const E=M/_,D=w/S,C=M/2,N=w/2,A=T/2,I=_+1,B=S+1;let k=0,O=0;const G=new $;for(let z=0;z<B;z++){const q=z*D-N;for(let J=0;J<I;J++){const it=J*E-C;G[v]=it*x,G[g]=q*y,G[m]=A,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=T>0?1:-1,h.push(G.x,G.y,G.z),d.push(J/_),d.push(1-z/S),k+=1}}for(let z=0;z<S;z++)for(let q=0;q<_;q++){const J=u+q+I*z,it=u+q+I*(z+1),W=u+(q+1)+I*(z+1),et=u+(q+1)+I*z;c.push(J,it,et),c.push(it,W,et),O+=6}o.addGroup(f,O,L),f+=O,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ss(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class gl extends oi{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),l(i),h(),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(a.slice(),3)),this.setAttribute("uv",new ze(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new $,M=new $,w=new $;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],M),f(e[T+2],w),c(y,M,w,x)}function c(x,y,M,w){const T=w+1,_=[];for(let S=0;S<=T;S++){_[S]=[];const L=x.clone().lerp(M,S/T),E=y.clone().lerp(M,S/T),D=T-S;for(let C=0;C<=D;C++)C===0&&S===T?_[S][C]=L:_[S][C]=L.clone().lerp(E,C/D)}for(let S=0;S<T;S++)for(let L=0;L<2*(T-S)-1;L++){const E=Math.floor(L/2);L%2===0?(u(_[S][E+1]),u(_[S+1][E]),u(_[S][E])):(u(_[S][E+1]),u(_[S+1][E+1]),u(_[S+1][E]))}}function l(x){const y=new $;for(let M=0;M<a.length;M+=3)y.x=a[M+0],y.y=a[M+1],y.z=a[M+2],y.normalize().multiplyScalar(x),a[M+0]=y.x,a[M+1]=y.y,a[M+2]=y.z}function h(){const x=new $;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const M=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;r.push(M,1-w)}p(),d()}function d(){for(let x=0;x<r.length;x+=6){const y=r[x+0],M=r[x+2],w=r[x+4],T=Math.max(y,M,w),_=Math.min(y,M,w);T>.9&&_<.1&&(y<.2&&(r[x+0]+=1),M<.2&&(r[x+2]+=1),w<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){const x=new $,y=new $,M=new $,w=new $,T=new ee,_=new ee,S=new ee;for(let L=0,E=0;L<a.length;L+=9,E+=6){x.set(a[L+0],a[L+1],a[L+2]),y.set(a[L+3],a[L+4],a[L+5]),M.set(a[L+6],a[L+7],a[L+8]),T.set(r[E+0],r[E+1]),_.set(r[E+2],r[E+3]),S.set(r[E+4],r[E+5]),w.copy(x).add(y).add(M).divideScalar(3);const D=g(w);v(T,E+0,x,D),v(_,E+2,y,D),v(S,E+4,M,D)}}function v(x,y,M,w){w<0&&x.x===1&&(r[y]=x.x-1),M.x===0&&M.z===0&&(r[y]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.vertices,t.indices,t.radius,t.detail)}}class vl extends gl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vl(t.radius,t.detail)}}class bn extends oi{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=t/o,u=e/c,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const x=m*u-r;for(let y=0;y<l;y++){const M=y*d-a;p.push(M,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){const y=x+l*m,M=x+l*(m+1),w=x+1+l*(m+1),T=x+1+l*m;f.push(y,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Vn extends oi{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new $,u=new $,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){const x=[],y=m/i,M=r+y*o,w=t*Math.cos(M),T=Math.sqrt(t*t-w*w);let _=0;m===0&&r===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const L=S/e,E=n+L*a;d.x=-T*Math.cos(E),d.y=w,d.z=T*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(L+_,1-y),x.push(l++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){const y=h[m][x+1],M=h[m][x],w=h[m+1][x],T=h[m+1][x+1];(m!==0||r>0)&&f.push(y,M,T),(m!==i-1||c<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function ks(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(Dc(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Dc(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();t[e][i]=a}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Mi(s){const t={};for(let e=0;e<s.length;e++){const i=ks(s[e]);for(const n in i)t[n]=i[n]}return t}function Dc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const pd={clone:ks,merge:Mi};var vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(n.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(n.value);break;case"v3":this.uniforms[i].value=new $().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class yf extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ge extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nn extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class md extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _f extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const bo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Ic(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Ic(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ic(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Mf{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const bf=new Mf;class xl{constructor(t){this.manager=t!==void 0?t:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}xl.DEFAULT_MATERIAL_NAME="__DEFAULT";const _s=new WeakMap;class Sf extends xl{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=bo.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let d=_s.get(r);d===void 0&&(d=[],_s.set(r,d)),d.push({onLoad:e,onError:n})}return r}const o=ma("img");function c(){h(),e&&e(this);const d=_s.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}_s.delete(this),a.manager.itemEnd(t)}function l(d){h(),n&&n(d),bo.remove(`image:${t}`);const u=_s.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(d)}_s.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bo.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class wf extends xl{constructor(t){super(t)}load(t,e,i,n){const a=new xi,r=new Sf(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class gd extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class zr extends gd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const So=new kt,Fc=new $,Nc=new $;class Tf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ga,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fc),Nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(So,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,c=n?n.x/a.x:0,l=n?n.y/a.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(So)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const tr=new $,er=new Ue,ji=new $;let vd=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tr,er,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,er,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(tr,er,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tr,er,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Cn=new $,Uc=new ee,kc=new ee;class Ui extends vd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,Uc,kc),e.subVectors(kc,Uc)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*n/c,e-=r.offsetY*i/l,n*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Vs extends vd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ef extends Tf{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zs extends gd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Ef}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Af extends oi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ms=-90,bs=1;class Xo extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ui(Ms,bs,t,e);n.layers=this.layers,this.add(n);const a=new Ui(Ms,bs,t,e);a.layers=this.layers,this.add(a);const r=new Ui(Ms,bs,t,e);r.layers=this.layers,this.add(r);const o=new Ui(Ms,bs,t,e);o.layers=this.layers,this.add(o);const c=new Ui(Ms,bs,t,e);c.layers=this.layers,this.add(c);const l=new Ui(Ms,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Rf extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const zc=new kt;class Cf{constructor(t,e,i=0,n=1/0){this.ray=new Ta(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zc),this}intersectObject(t,e=!0,i=[]){return qo(t,this,i,e),i.sort(Bc),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)qo(t[n],this,i,e);return i.sort(Bc),i}}function Bc(s,t){return s.distance-t.distance}function qo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)qo(a[r],t,e,!0)}}function Oc(s,t,e,i){const n=Pf(i);switch(e){case 1021:return s*t;case 1028:return s*t/n.components*n.byteLength;case 1029:return s*t/n.components*n.byteLength;case 1030:return s*t*2/n.components*n.byteLength;case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case 1023:return s*t*4/n.components*n.byteLength;case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pf(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xd(){let s=null,t=!1,e=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Lf(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:r}}var Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,Bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`uniform sampler2D dfgLUT;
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
}`,Pp=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,$p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,e0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,M0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform float backgroundBlurriness;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,B0=`#define DISTANCE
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
}`,O0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,Q0=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,sm=`#define TOON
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
}`,am=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Df,alphahash_pars_fragment:If,alphamap_fragment:Ff,alphamap_pars_fragment:Nf,alphatest_fragment:Uf,alphatest_pars_fragment:kf,aomap_fragment:zf,aomap_pars_fragment:Bf,batching_pars_vertex:Of,batching_vertex:Gf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Wf,iridescence_fragment:Xf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:$f,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:Zf,color_fragment:jf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:tp,common:ep,defaultnormal_vertex:ip,displacementmap_pars_vertex:np,displacementmap_vertex:sp,emissivemap_fragment:ap,emissivemap_pars_fragment:rp,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:dp,envmap_pars_vertex:up,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:Mp,lights_pars_begin:bp,lights_toon_fragment:wp,lights_toon_pars_fragment:Tp,lights_phong_fragment:Ep,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Lp,lights_fragment_end:Dp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:kp,map_fragment:zp,map_pars_fragment:Bp,map_particle_fragment:Op,map_particle_pars_fragment:Gp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:qp,morphtarget_pars_vertex:Yp,morphtarget_vertex:$p,normal_fragment_begin:Kp,normal_fragment_maps:Zp,normal_pars_fragment:jp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:n0,iridescence_pars_fragment:s0,opaque_fragment:a0,packing:r0,premultiplied_alpha_fragment:o0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:u0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:v0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:_0,specularmap_fragment:M0,specularmap_pars_fragment:b0,tonemapping_fragment:S0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:E0,uv_pars_fragment:A0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:P0,background_vert:L0,background_frag:D0,backgroundCube_vert:I0,backgroundCube_frag:F0,cube_vert:N0,cube_frag:U0,depth_vert:k0,depth_frag:z0,distance_vert:B0,distance_frag:O0,equirect_vert:G0,equirect_frag:H0,linedashed_vert:V0,linedashed_frag:W0,meshbasic_vert:X0,meshbasic_frag:q0,meshlambert_vert:Y0,meshlambert_frag:$0,meshmatcap_vert:K0,meshmatcap_frag:Z0,meshnormal_vert:j0,meshnormal_frag:J0,meshphong_vert:Q0,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:im,meshtoon_vert:nm,meshtoon_frag:sm,points_vert:am,points_frag:rm,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},Et={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},nn={basic:{uniforms:Mi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Mi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Mi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Mi([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Mi([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new $t(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Mi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Mi([Et.points,Et.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Mi([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Mi([Et.common,Et.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Mi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Mi([Et.sprite,Et.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Mi([Et.common,Et.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Mi([Et.lights,Et.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};nn.physical={uniforms:Mi([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};const ir={r:0,b:0,g:0},dm=new kt,yd=new Zt;yd.set(-1,0,0,0,1,0,0,0,1);function um(s,t,e,i,n,a){const r=new $t(0);let o=n===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function p(x){let y=!1;const M=f(x);M===null?g(r,o):M&&M.isColor&&(g(M,1),y=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,y){const M=f(y);M&&M.isCubeTexture?(l===void 0&&(l=new Ie(new ss(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:ks(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yd),l.material.toneMapped=pe.getTransfer(M.colorSpace)!==we,(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ie(new bn(2,2),new di({name:"BackgroundMaterial",uniforms:ks(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(M.colorSpace)!==we,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,y){x.getRGB(ir,fd(s)),e.buffers.color.setClear(ir.r,ir.g,ir.b,y,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,y=1){r.set(x),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(r,o)},render:p,addToRenderList:v,dispose:m}}function fm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(D,C,N,A,I){let B=!1;const k=d(D,A,N,C);a!==k&&(a=k,l(a.object)),B=f(D,A,N,I),B&&p(D,A,N,I),I!==null&&t.update(I,s.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,M(D,C,N,A),I!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function d(D,C,N,A){const I=A.wireframe===!0;let B=i[C.id];B===void 0&&(B={},i[C.id]=B);const k=D.isInstancedMesh===!0?D.id:0;let O=B[k];O===void 0&&(O={},B[k]=O);let G=O[N.id];G===void 0&&(G={},O[N.id]=G);let z=G[I];return z===void 0&&(z=u(c()),G[I]=z),z}function u(D){const C=[],N=[],A=[];for(let I=0;I<e;I++)C[I]=0,N[I]=0,A[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:A,object:D,attributes:{},index:null}}function f(D,C,N,A){const I=a.attributes,B=C.attributes;let k=0;const O=N.getAttributes();for(const G in O)if(O[G].location>=0){const q=I[G];let J=B[G];if(J===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;k++}return a.attributesNum!==k||a.index!==A}function p(D,C,N,A){const I={},B=C.attributes;let k=0;const O=N.getAttributes();for(const G in O)if(O[G].location>=0){let q=B[G];q===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));const J={};J.attribute=q,q&&q.data&&(J.data=q.data),I[G]=J,k++}a.attributes=I,a.attributesNum=k,a.index=A}function v(){const D=a.newAttributes;for(let C=0,N=D.length;C<N;C++)D[C]=0}function g(D){m(D,0)}function m(D,C){const N=a.newAttributes,A=a.enabledAttributes,I=a.attributeDivisors;N[D]=1,A[D]===0&&(s.enableVertexAttribArray(D),A[D]=1),I[D]!==C&&(s.vertexAttribDivisor(D,C),I[D]=C)}function x(){const D=a.newAttributes,C=a.enabledAttributes;for(let N=0,A=C.length;N<A;N++)C[N]!==D[N]&&(s.disableVertexAttribArray(N),C[N]=0)}function y(D,C,N,A,I,B,k){k===!0?s.vertexAttribIPointer(D,C,N,I,B):s.vertexAttribPointer(D,C,N,A,I,B)}function M(D,C,N,A){v();const I=A.attributes,B=N.getAttributes(),k=C.defaultAttributeValues;for(const O in B){const G=B[O];if(G.location>=0){let z=I[O];if(z===void 0&&(O==="instanceMatrix"&&D.instanceMatrix&&(z=D.instanceMatrix),O==="instanceColor"&&D.instanceColor&&(z=D.instanceColor)),z!==void 0){const q=z.normalized,J=z.itemSize,it=t.get(z);if(it===void 0)continue;const W=it.buffer,et=it.type,dt=it.bytesPerElement,lt=et===s.INT||et===s.UNSIGNED_INT||z.gpuType===1013;if(z.isInterleavedBufferAttribute){const ct=z.data,ut=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Tt=z.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let ht=0;ht<G.locationSize;ht++)m(G.location+ht,ct.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ht=0;ht<G.locationSize;ht++)g(G.location+ht);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ht=0;ht<G.locationSize;ht++)y(G.location+ht,J/G.locationSize,et,q,ut*dt,(Tt+J/G.locationSize*ht)*dt,lt)}else{if(z.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct,z.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ct=0;ct<G.locationSize;ct++)g(G.location+ct);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ct=0;ct<G.locationSize;ct++)y(G.location+ct,J/G.locationSize,et,q,J*dt,J/G.locationSize*ct*dt,lt)}}else if(k!==void 0){const q=k[O];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(G.location,q);break;case 3:s.vertexAttrib3fv(G.location,q);break;case 4:s.vertexAttrib4fv(G.location,q);break;default:s.vertexAttrib1fv(G.location,q)}}}}x()}function w(){L();for(const D in i){const C=i[D];for(const N in C){const A=C[N];for(const I in A){const B=A[I];for(const k in B)h(B[k].object),delete B[k];delete A[I]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const C=i[D.id];for(const N in C){const A=C[N];for(const I in A){const B=A[I];for(const k in B)h(B[k].object),delete B[k];delete A[I]}}delete i[D.id]}function _(D){for(const C in i){const N=i[C];for(const A in N){const I=N[A];if(I[D.id]===void 0)continue;const B=I[D.id];for(const k in B)h(B[k].object),delete B[k];delete I[D.id]}}}function S(D){for(const C in i){const N=i[C],A=D.isInstancedMesh===!0?D.id:0,I=N[A];if(I!==void 0){for(const B in I){const k=I[B];for(const O in k)h(k[O].object),delete k[O];delete I[B]}delete N[A],Object.keys(N).length===0&&delete i[C]}}}function L(){E(),r=!0,a!==n&&(a=n,l(a.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function pm(s,t,e){let i;function n(c){i=c}function a(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function r(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function mm(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(_){return!(_!==1023&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!S&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Xt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:T}}function gm(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new Fn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=s.get(d);if(!n||p===null||p.length===0||a&&!g)a?h(null):l();else{const x=a?0:i,y=x*4;let M=m.clippingState||null;c.value=M,M=h(p,u,y,f);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=f;y!==v;++y,M+=4)r.copy(d[y]).applyMatrix4(x,o),r.normal.toArray(g,M),g[M+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class yl extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new hd(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ss(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=e;const r=new Ie(n,a),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new Xo(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const Gc=256,vm=3,xm=20,_d=256,Md=16,ym=3,_m=new $,Mm=new $t;class Ar{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new Ie(new ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=_m}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Mm));const g=new Xo(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gc,Uu(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?Gc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=Hc(t,!1,!1),i=Math.log2(t)-vm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bm(),this._integrationMaterial=Sm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Md);for(let r=0;r<=i;r++){const o=Ar.lodToRoughness(r,i);if(r>i-ym)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(_d*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wm());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(a,0,i)}}function Hc(s,t,e){return new yl(s,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:br,depthBuffer:e})}function Ea(s,t,e){return new di({name:s,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function bm(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_d}u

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
	`)}function Sm(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function wm(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xm}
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
	`)}function Vc(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wc(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tm(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===303||f===304)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new yl(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===303||f===304,v=f===301||f===302;if(p||v){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ar(s)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return p&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new Ar(s)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===303?u.mapping=301:f===304&&(u.mapping=302),u}function c(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Em(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&fr("WebGLRenderer: "+i+" extension not supported."),n}}}function Am(s,t,e,i){const n={},a=new WeakMap,r=new FinalizationRegistry(p=>delete n[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],r.unregister(p);const v=a.get(p);v&&(t.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,y=g.count>=65535?ld:od,M=new y(Math.ceil(x/3)*6,1),w=M.array;if(v!==null){const _=v.array;m=v.version;for(let S=0,L=0;S<x;S+=3){const E=_[S+0],D=_[S+1],C=_[S+2];w[L++]=E,w[L++]=D,w[L++]=D,w[L++]=C,w[L++]=C,w[L++]=E}}else{m=g.version;for(let _=0,S=0;_<x;_+=3){const L=_+0,E=_+1,D=_+2;w[S++]=L,w[S++]=E,w[S++]=E,w[S++]=D,w[S++]=D,w[S++]=L}}M.version=m;const T=a.get(p);T&&t.remove(T),a.set(p,M)}function u(p){const v=a.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return a.get(p)}function f(){for(const p in n){const v=n[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Rm(s,t,e){let i;function n(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,u){s.drawElements(i,u,a,d*r),e.update(u,i,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,a,d*r,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Cm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:xe("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Pm(s,t,e){const i=new WeakMap,n=new _e;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let E=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var f=E;u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let w=o.attributes.position.count*M,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const _=new Float32Array(w*T*4*d),S=new ad(_,w,T,d);S.type=1015,S.needsUpdate=!0;const L=M*4;for(let D=0;D<d;D++){const C=m[D],N=x[D],A=y[D],I=w*T*4*D;for(let B=0;B<C.count;B++){const k=B*L;p===!0&&(n.fromBufferAttribute(C,B),_[I+k+0]=n.x,_[I+k+1]=n.y,_[I+k+2]=n.z,_[I+k+3]=0),v===!0&&(n.fromBufferAttribute(N,B),_[I+k+4]=n.x,_[I+k+5]=n.y,_[I+k+6]=n.z,_[I+k+7]=0),g===!0&&(n.fromBufferAttribute(A,B),_[I+k+8]=n.x,_[I+k+9]=n.y,_[I+k+10]=n.z,_[I+k+11]=A.itemSize===4?n.w:1)}}u={count:d,texture:S,size:new ee(w,T)},i.set(o,u),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Lm(s,t,e,i,n){let a=new WeakMap;function r(l){const h=n.render.frame,d=l.geometry,u=t.get(l,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Dm={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Im(s,t,e,i,n,a){const r=new wi(t,e,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new oi;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));const d=new yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,d),f=new Vs(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,x=null,y=[],M=!1;this.setSize=function(w,T){r.setSize(w,T),o!==null&&o.setSize(w,T),c!==null&&c.setSize(w,T);for(let _=0;_<y.length;_++){const S=y[_];S.setSize&&S.setSize(w,T)}},this.setEffects=function(w){y=w,M=y.length>0&&y[0].isRenderPass===!0;const T=r.width,_=r.height;y.length>0&&o===null&&(o=new wi(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new wi(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const S=n===!0&&y.some(L=>L.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&l===null&&(l=new ns(T,_),a===!0&&(l.format=1027,l.type=1020)),r.dispose(),r.depthTexture=S?l:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let L=0;L<y.length;L++){const E=y[L];E.setSize&&E.setSize(T,_),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(w,T){if(g||w.toneMapping===0&&y.length===0)return!1;if(x=T,T!==null){const _=T.width,S=T.height;(r.width!==_||r.height!==S)&&this.setSize(_,S)}return M===!1&&w.setRenderTarget(r),m=w.toneMapping,w.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=m,g=!0;let _=r,S=o;for(let L=0;L<y.length;L++){const E=y[L];E.enabled!==!1&&(E.render(w,S,_,T),E.needsSwap!==!1&&(_=S,S=S===o?c:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,d.defines={},pe.getTransfer(p)===we&&(d.defines.SRGB_TRANSFER="");const L=Dm[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const bd=new xi,Sd=new ns(1,1),wd=new dd(1),Td=new ad,Ed=new Wu,Ad=new hd,Xc=[],qc=[],Yc=new Float32Array(16),$c=new Float32Array(9),Kc=new Float32Array(4);function Ws(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=Xc[n];if(a===void 0&&(a=new Float32Array(n),Xc[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function ti(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ei(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Br(s,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Fm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2fv(this.addr,t),ei(e,t)}}function Um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;s.uniform3fv(this.addr,t),ei(e,t)}}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4fv(this.addr,t),ei(e,t)}}function zm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Kc.set(i),s.uniformMatrix2fv(this.addr,!1,Kc),ei(e,i)}}function Bm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;$c.set(i),s.uniformMatrix3fv(this.addr,!1,$c),ei(e,i)}}function Om(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Yc.set(i),s.uniformMatrix4fv(this.addr,!1,Yc),ei(e,i)}}function Gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2iv(this.addr,t),ei(e,t)}}function Vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;s.uniform3iv(this.addr,t),ei(e,t)}}function Wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4iv(this.addr,t),ei(e,t)}}function Xm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2uiv(this.addr,t),ei(e,t)}}function Ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;s.uniform3uiv(this.addr,t),ei(e,t)}}function $m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4uiv(this.addr,t),ei(e,t)}}function Or(s){return s.version===0&&(s.compareFunction=519,s.needsUpdate=!0),s}function Km(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=Or(Sd):a=bd,e.setTexture2D(t||a,n)}function Zm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ed,n)}function jm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Or(wd):a=Ad,e.setTextureCube(t||a,n)}function Jm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Td,n)}function Qm(s){switch(s){case 5126:return Fm;case 35664:return Nm;case 35665:return Um;case 35666:return km;case 35674:return zm;case 35675:return Bm;case 35676:return Om;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return Vm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Jm}}function tg(s,t){s.uniform1fv(this.addr,t)}function eg(s,t){const e=Ws(t,this.size,2);s.uniform2fv(this.addr,e)}function ig(s,t){const e=Ws(t,this.size,3);s.uniform3fv(this.addr,e)}function ng(s,t){const e=Ws(t,this.size,4);s.uniform4fv(this.addr,e)}function sg(s,t){const e=Ws(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ag(s,t){const e=Ws(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function rg(s,t){const e=Ws(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function og(s,t){s.uniform1iv(this.addr,t)}function lg(s,t){s.uniform2iv(this.addr,t)}function cg(s,t){s.uniform3iv(this.addr,t)}function hg(s,t){s.uniform4iv(this.addr,t)}function dg(s,t){s.uniform1uiv(this.addr,t)}function ug(s,t){s.uniform2uiv(this.addr,t)}function fg(s,t){s.uniform3uiv(this.addr,t)}function pg(s,t){s.uniform4uiv(this.addr,t)}function mg(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);ti(i,a)||(s.uniform1iv(this.addr,a),ei(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=Or(Sd):r=bd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,a[o])}function gg(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);ti(i,a)||(s.uniform1iv(this.addr,a),ei(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Ed,a[r])}function vg(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);ti(i,a)||(s.uniform1iv(this.addr,a),ei(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Or(wd):r=Ad;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,a[o])}function xg(s,t,e){const i=this.cache,n=t.length,a=Br(e,n);ti(i,a)||(s.uniform1iv(this.addr,a),ei(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Td,a[r])}function yg(s){switch(s){case 5126:return tg;case 35664:return eg;case 35665:return ig;case 35666:return ng;case 35674:return sg;case 35675:return ag;case 35676:return rg;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return dg;case 36294:return ug;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}class _g{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}}class Mg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yg(e.type)}}class bg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function Zc(s,t){s.seq.push(t),s.map[t.id]=t}function Sg(s,t,e){const i=s.name,n=i.length;for(wo.lastIndex=0;;){const a=wo.exec(i),r=wo.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===n){Zc(e,l===void 0?new _g(o,s,t):new Mg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new bg(o),Zc(e,d)),e=d}}}class pr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);Sg(o,c,this)}const n=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function jc(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const wg=37297;let Tg=0;function Eg(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Jc=new Zt;function Ag(s){pe._getMatrix(Jc,pe.workingColorSpace,s);const t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case Sr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Qc(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Eg(s.getShaderSource(t),o)}else return a}function Rg(s,t){const e=Ag(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function Pg(s,t){const e=Cg[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const nr=new $;function Lg(){pe.getLuminanceCoefficients(nr);const s=nr.x.toFixed(4),t=nr.y.toFixed(4),e=nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function Ig(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ra(s){return s!==""}function th(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function eh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(s){return s.replace(Ng,Ug)}function Ug(s,t){const e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yo(e)}const kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(s){return s.replace(kg,zg)}function zg(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function nh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Bg={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function Og(s){return Bg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gg={302:"ENVMAP_MODE_REFRACTION"};function Hg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Gg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vg={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function Wg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Vg[s.combine]||"ENVMAP_BLENDING_NONE"}function Xg(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=Og(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Hg(e),d=Wg(e),u=Dg(e),f=Ig(a),p=n.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ra).join(`
`),g.length>0&&(g+=`
`)):(v=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),g=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?ae.tonemapping_pars_fragment:"",e.toneMapping!==0?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Rg("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),r=Yo(r),r=th(r,e),r=eh(r,e),o=Yo(o),o=th(o,e),o=eh(o,e),r=ih(r),o=ih(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=m+v+r,y=m+g+o,M=jc(n,n.VERTEX_SHADER,x),w=jc(n,n.FRAGMENT_SHADER,y);n.attachShader(p,M),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(E){if(s.debug.checkShaderErrors){const D=n.getProgramInfoLog(p)||"",C=n.getShaderInfoLog(M)||"",N=n.getShaderInfoLog(w)||"",A=D.trim(),I=C.trim(),B=N.trim();let k=!0,O=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,M,w);else{const G=Qc(n,M,"vertex"),z=Qc(n,w,"fragment");xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+A+`
`+G+`
`+z)}else A!==""?Xt("WebGLProgram: Program Info Log:",A):(I===""||B==="")&&(O=!1);O&&(E.diagnostics={runnable:k,programLog:A,vertexShader:{log:I,prefix:v},fragmentShader:{log:B,prefix:g}})}n.deleteShader(M),n.deleteShader(w),_=new pr(n,p),S=Fg(n,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,wg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}let qg=0;class Yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new $g(t),e.set(t,i)),i}}class $g{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}}function Kg(s){return s===1030||s===37490||s===36285}function Zg(s,t,e,i,n,a){const r=new dl,o=new Yg,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function p(_,S,L,E,D,C){const N=E.fog,A=D.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||I,B),O=u[_.type];let G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&Xt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,q=z!==void 0?z.length:0;let J=0;A.morphAttributes.position!==void 0&&(J=1),A.morphAttributes.normal!==void 0&&(J=2),A.morphAttributes.color!==void 0&&(J=3);let it,W,et,dt;if(O){const St=nn[O];it=St.vertexShader,W=St.fragmentShader}else{it=_.vertexShader,W=_.fragmentShader;const St=o.getVertexShaderStage(_),Se=o.getFragmentShaderStage(_);o.update(_,St,Se),et=St.id,dt=Se.id}const lt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),ut=D.isInstancedMesh===!0,Tt=D.isBatchedMesh===!0,ht=!!_.map,Rt=!!_.matcap,Nt=!!k,Pt=Nt&&k.isPMREMTexture===!0,zt=!!_.aoMap,Wt=!!_.lightMap,Kt=!!_.bumpMap&&_.wireframe===!1,re=!!_.normalMap,ie=!!_.displacementMap,le=!!_.emissiveMap,qe=!!_.metalnessMap,Fe=!!_.roughnessMap,Ee=_.anisotropy>0,X=_.clearcoat>0,ii=_.diffuseRoughness>0,Ae=_.dispersion>0,Re=_.retroreflectivity>0,vt=_.iridescence>0,He=_.sheen>0,Vt=_.transmission>0,qt=Ee&&!!_.anisotropyMap,U=X&&!!_.clearcoatMap,R=X&&!!_.clearcoatNormalMap,K=X&&!!_.clearcoatRoughnessMap,gt=ii&&!!_.diffuseRoughnessMap,ot=vt&&!!_.iridescenceMap,yt=vt&&!!_.iridescenceThicknessMap,Mt=He&&!!_.sheenColorMap,nt=He&&!!_.sheenRoughnessMap,st=!!_.specularMap,_t=!!_.specularColorMap,H=!!_.specularIntensityMap,at=Vt&&!!_.transmissionMap,Y=Vt&&!!_.thicknessMap,ft=!!_.gradientMap,pt=!!_.alphaMap,xt=_.alphaTest>0,Dt=!!_.alphaHash,Qt=!!_.extensions;let mt=0;_.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(mt=s.toneMapping);const Bt=Pt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,te={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:it,fragmentShader:W,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:dt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:Tt,batchingColor:Tt&&D._colorsTexture!==null,instancing:ut,instancingColor:ut&&D.instanceColor!==null,instancingMorph:ut&&D.morphTexture!==null,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ht,matcap:Rt,envMap:Nt,envMapMode:Nt&&k.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Bt.length-1:null,envMapSize:Pt?Bt[0].width:null,aoMap:zt,lightMap:Wt,bumpMap:Kt,normalMap:re,displacementMap:ie,emissiveMap:le,normalMapObjectSpace:re&&_.normalMapType===1,normalMapTangentSpace:re&&_.normalMapType===0,packedNormalMap:re&&_.normalMapType===0&&Kg(_.normalMap.format),metalnessMap:qe,roughnessMap:Fe,anisotropy:Ee,anisotropyMap:qt,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:ii,diffuseRoughnessMap:gt,dispersion:Ae,retroreflection:Re,iridescence:vt,iridescenceMap:ot,iridescenceThicknessMap:yt,sheen:He,sheenColorMap:Mt,sheenRoughnessMap:nt,specularMap:st,specularColorMap:_t,specularIntensityMap:H,transmission:Vt,transmissionMap:at,thicknessMap:Y,gradientMap:ft,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:pt,alphaTest:xt,alphaHash:Dt,combine:_.combine,mapUv:ht&&f(_.map.channel),aoMapUv:zt&&f(_.aoMap.channel),lightMapUv:Wt&&f(_.lightMap.channel),bumpMapUv:Kt&&f(_.bumpMap.channel),normalMapUv:re&&f(_.normalMap.channel),displacementMapUv:ie&&f(_.displacementMap.channel),emissiveMapUv:le&&f(_.emissiveMap.channel),metalnessMapUv:qe&&f(_.metalnessMap.channel),roughnessMapUv:Fe&&f(_.roughnessMap.channel),anisotropyMapUv:qt&&f(_.anisotropyMap.channel),clearcoatMapUv:U&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(_.sheenRoughnessMap.channel),specularMapUv:st&&f(_.specularMap.channel),specularColorMapUv:_t&&f(_.specularColorMap.channel),specularIntensityMapUv:H&&f(_.specularIntensityMap.channel),transmissionMapUv:at&&f(_.transmissionMap.channel),thicknessMapUv:Y&&f(_.thicknessMap.channel),alphaMapUv:pt&&f(_.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(re||Ee),vertexNormals:!!A.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(ht||pt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||A.attributes.normal===void 0&&re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:J,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(St=>St.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:mt,decodeVideoTexture:ht&&_.map.isVideoTexture===!0&&pe.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:le&&_.emissiveMap.isVideoTexture===!0&&pe.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function v(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(S,_),m(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function x(_){const S=u[_.type];let L;if(S){const E=nn[S];L=pd.clone(E.uniforms)}else L=_.uniforms;return L}function y(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Xg(s,S,_,n),l.push(L),h.set(S,L)),L}function M(_){if(--_.usedTimes===0){const S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:T}}function jg(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function Jg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function sh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ah(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=r(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=m),t++,x}function c(u,f,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);const y=o(u,f,p,v,g,m);p.transmission>0?i.push(y):p.transparent===!0?n.push(y):e.push(y)}function l(u,f,p,v,g,m){const x=o(u,f,p,v,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||Jg),i.length>1&&i.sort(f||sh),n.length>1&&n.sort(f||sh)}function d(){for(let u=t,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:d,sort:h}}function Qg(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new ah,s.set(i,[r])):n>=a.length?(r=new ah,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function t1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new $t};break;case"SpotLight":e={position:new $,direction:new $,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new $,halfWidth:new $,halfHeight:new $};break}return s[t.id]=e,e}}}function e1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let i1=0;function n1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function s1(s){const t=new t1,e=e1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new $);const n=new $,a=new kt,r=new kt;function o(l){let h=0,d=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,x=0,y=0,M=0,w=0,T=0,_=0,S=0,L=0,E=0;l.sort(n1);for(let C=0,N=l.length;C<N;C++){const A=l[C],I=A.color,B=A.intensity,k=A.distance;let O=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===1030?O=A.shadow.map.texture:O=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=I.r*B,d+=I.g*B,u+=I.b*B;else if(A.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(A.sh.coefficients[G],B);E++}else if(A.isSunLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const z=A.shadow,q=e.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=O;const J=z.getViewportCount();for(let it=0;it<J;it++)i.sunShadowMatrix[v+it]=z.getMatrix(it),i.sunShadowCascade[v+it]=z._cascadeData[it];v+=J,p++}i.sun[f]=G,f++}else if(A.isDirectionalLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const z=A.shadow,q=e.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=A.shadow.matrix,w++}i.directional[g]=G,g++}else if(A.isSpotLight){const G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(I).multiplyScalar(B),G.distance=k,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,i.spot[x]=G;const z=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,z.updateMatrices(A),A.castShadow&&L++),i.spotLightMatrix[x]=z.matrix,A.castShadow){const q=e.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,i.spotShadow[x]=q,i.spotShadowMap[x]=O,_++}x++}else if(A.isRectAreaLight){const G=t.get(A);G.color.copy(I).multiplyScalar(B),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),i.rectArea[y]=G,y++}else if(A.isPointLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const z=A.shadow,q=e.get(A);q.shadowIntensity=z.intensity,q.shadowBias=z.bias,q.shadowNormalBias=z.normalBias,q.shadowRadius=z.radius,q.shadowMapSize=z.mapSize,q.shadowCameraNear=z.camera.near,q.shadowCameraFar=z.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=A.shadow.matrix,T++}i.point[m]=G,m++}else if(A.isHemisphereLight){const G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(B),G.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[M]=G,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==y||D.hemiLength!==M||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=y,i.point.length=m,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=E,D.sunLength=f,D.directionalLength=g,D.pointLength=m,D.spotLength=x,D.rectAreaLength=y,D.hemiLength=M,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=E,i.version=i1++)}function c(l,h){let d=0,u=0,f=0,p=0,v=0,g=0;const m=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){const M=l[x];if(M.isSunLight){const w=i.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),d++}else if(M.isDirectionalLight){const w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),u++}else if(M.isSpotLight){const w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const w=i.rectArea[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),r.identity(),a.copy(M.matrixWorld),a.premultiply(m),r.extractRotation(a),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function rh(s){const t=new s1(s),e=[],i=[],n=[];function a(d){h.camera=d,e.length=0,i.length=0,n.length=0}function r(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function a1(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new rh(s),t.set(n,[o])):a>=r.length?(o=new rh(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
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
}`,l1=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],c1=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],oh=new kt,ta=new $,To=new $;function h1(s,t,e){let i=new ga;const n=new ee,a=new ee,r=new _e,o=new md,c=new _f,l={},h=e.maxTextureSize,d={0:1,1:0,2:2},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:r1,fragmentShader:o1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new oi;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ie(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(T,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const L=s.getRenderTarget(),E=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),C=s.state;C.setBlending(0),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const N=m!==this.type;N&&_.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(I=>I.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,I=T.length;A<I;A++){const B=T[A],k=B.shadow;if(k===void 0){Xt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);const O=k.getFrameExtents();n.multiply(O),a.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/O.x),n.x=a.x*O.x,k.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/O.y),n.y=a.y*O.y,k.mapSize.y=a.y));const G=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===3){if(B.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new wi(n.x,n.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new ns(n.x,n.y,1015),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=1026,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=1003,k.map.depthTexture.magFilter=1003}else B.isPointLight?(k.map=new yl(n.x),k.map.depthTexture=new dd(n.x,1014)):(k.map=new wi(n.x,n.y),k.map.depthTexture=new ns(n.x,n.y,1014)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=1026,this.type===1?(k.map.depthTexture.compareFunction=G?518:515,k.map.depthTexture.minFilter=1006,k.map.depthTexture.magFilter=1006):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=1003,k.map.depthTexture.magFilter=1003);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);const z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,S);const q=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let J=0;J<z;J++){const it=k.getCamera(J);if(B.isPointLight){const W=k.camera,et=k.matrix,dt=B.distance||W.far;dt!==W.far&&(W.far=dt,W.updateProjectionMatrix()),ta.setFromMatrixPosition(B.matrixWorld),W.position.copy(ta),To.copy(W.position),To.add(l1[J]),W.up.copy(c1[J]),W.lookAt(To),W.updateMatrixWorld(),et.makeTranslation(-ta.x,-ta.y,-ta.z),oh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(oh,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,J),s.clear();else{J===0&&(s.setRenderTarget(k.map),s.clear());const W=k.getViewport(J);r.set(a.x*W.x,a.y*W.y,a.x*W.z,a.y*W.w),C.viewport(r)}i=k.getFrustum(J),M(_,S,it,B,q,this.type)}k.isPointLightShadow!==!0&&this.type===3&&x(k,S),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(L,E,D)};function x(T,_){const S=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new wi(n.x,n.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,S,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,S,f,v,null)}function y(T,_,S,L){let E=null;const D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)E=D;else if(E=S.isPointLight===!0?c:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const C=E.uuid,N=_.uuid;let A=l[C];A===void 0&&(A={},l[C]=A);let I=A[N];I===void 0&&(I=E.clone(),A[N]=I,_.addEventListener("dispose",w)),E=I}if(E.visible=_.visible,E.wireframe=_.wireframe,L===3?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const C=s.properties.get(E);C.light=S}return E}function M(T,_,S,L,E,D){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===3)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const A=t.update(T),I=T.material;if(Array.isArray(I)){const B=A.groups;for(let k=0,O=B.length;k<O;k++){const G=B[k],z=I[G.materialIndex];if(z&&z.visible){const q=y(T,z,L,D);T.onBeforeShadow(s,T,_,S,A,q,G),s.renderBufferDirect(S,null,A,q,T,G),T.onAfterShadow(s,T,_,S,A,q,G)}}}else if(I.visible){const B=y(T,I,L,D);T.onBeforeShadow(s,T,_,S,A,B,null),s.renderBufferDirect(S,null,A,B,T,null),T.onAfterShadow(s,T,_,S,A,B,null)}}const N=T.children;for(let A=0,I=N.length;A<I;A++)M(N[A],_,S,L,E,D)}function w(T){T.target.removeEventListener("dispose",w);for(const S in l){const L=l[S],E=T.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function d1(s,t){function e(){let H=!1;const at=new _e;let Y=null;const ft=new _e(0,0,0,0);return{setMask:function(pt){Y!==pt&&!H&&(s.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){H=pt},setClear:function(pt,xt,Dt,Qt,mt){mt===!0&&(pt*=Qt,xt*=Qt,Dt*=Qt),at.set(pt,xt,Dt,Qt),ft.equals(at)===!1&&(s.clearColor(pt,xt,Dt,Qt),ft.copy(at))},reset:function(){H=!1,Y=null,ft.set(-1,0,0,0)}}}function i(){let H=!1,at=!1,Y=null,ft=null,pt=null;return{setReversed:function(xt){if(at!==xt){const Dt=t.get("EXT_clip_control");xt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),at=xt;const Qt=pt;pt=null,this.setClear(Qt)}},getReversed:function(){return at},setTest:function(xt){xt?ct(s.DEPTH_TEST):ut(s.DEPTH_TEST)},setMask:function(xt){Y!==xt&&!H&&(s.depthMask(xt),Y=xt)},setFunc:function(xt){if(at&&(xt=Fu[xt]),ft!==xt){switch(xt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=xt}},setLocked:function(xt){H=xt},setClear:function(xt){pt!==xt&&(pt=xt,at&&(xt=1-xt),s.clearDepth(xt))},reset:function(){H=!1,Y=null,ft=null,pt=null,at=!1}}}function n(){let H=!1,at=null,Y=null,ft=null,pt=null,xt=null,Dt=null,Qt=null,mt=null;return{setTest:function(Bt){H||(Bt?ct(s.STENCIL_TEST):ut(s.STENCIL_TEST))},setMask:function(Bt){at!==Bt&&!H&&(s.stencilMask(Bt),at=Bt)},setFunc:function(Bt,te,St){(Y!==Bt||ft!==te||pt!==St)&&(s.stencilFunc(Bt,te,St),Y=Bt,ft=te,pt=St)},setOp:function(Bt,te,St){(xt!==Bt||Dt!==te||Qt!==St)&&(s.stencilOp(Bt,te,St),xt=Bt,Dt=te,Qt=St)},setLocked:function(Bt){H=Bt},setClear:function(Bt){mt!==Bt&&(s.clearStencil(Bt),mt=Bt)},reset:function(){H=!1,at=null,Y=null,ft=null,pt=null,xt=null,Dt=null,Qt=null,mt=null}}}const a=new e,r=new i,o=new n;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,w=null,T=null,_=null,S=new $t(0,0,0),L=0,E=!1,D=null,C=null,N=null,A=null,I=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,O=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=O>=1):G.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=O>=2);let z=null,q={};const J=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),W=new _e().fromArray(J),et=new _e().fromArray(it);function dt(H,at,Y,ft){const pt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(H,xt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<Y;Dt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(at+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return xt}const lt={};lt[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),lt[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),lt[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),r.setFunc(3),Kt(!1),re(1),ct(s.CULL_FACE),zt(0);function ct(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function ut(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function Tt(H,at){return u[H]!==at?(s.bindFramebuffer(H,at),u[H]=at,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function ht(H,at){let Y=p,ft=!1;if(H){Y=f.get(at),Y===void 0&&(Y=[],f.set(at,Y));const pt=H.textures;if(Y.length!==pt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Dt=pt.length;xt<Dt;xt++)Y[xt]=s.COLOR_ATTACHMENT0+xt;Y.length=pt.length,ft=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ft=!0);ft&&s.drawBuffers(Y)}function Rt(H){return v!==H?(s.useProgram(H),v=H,!0):!1}const Nt={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};Nt[103]=s.MIN,Nt[104]=s.MAX;const Pt={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function zt(H,at,Y,ft,pt,xt,Dt,Qt,mt,Bt){if(H===0){g===!0&&(ut(s.BLEND),g=!1);return}if(g===!1&&(ct(s.BLEND),g=!0),H!==5){if(H!==m||Bt!==E){if((x!==100||w!==100)&&(s.blendEquation(s.FUNC_ADD),x=100,w=100),Bt)switch(H){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:xe("WebGLState: Invalid blending: ",H);break}else switch(H){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case 3:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",H);break}y=null,M=null,T=null,_=null,S.set(0,0,0),L=0,m=H,E=Bt}return}pt=pt||at,xt=xt||Y,Dt=Dt||ft,(at!==x||pt!==w)&&(s.blendEquationSeparate(Nt[at],Nt[pt]),x=at,w=pt),(Y!==y||ft!==M||xt!==T||Dt!==_)&&(s.blendFuncSeparate(Pt[Y],Pt[ft],Pt[xt],Pt[Dt]),y=Y,M=ft,T=xt,_=Dt),(Qt.equals(S)===!1||mt!==L)&&(s.blendColor(Qt.r,Qt.g,Qt.b,mt),S.copy(Qt),L=mt),m=H,E=!1}function Wt(H,at){H.side===2?ut(s.CULL_FACE):ct(s.CULL_FACE);let Y=H.side===1;at&&(Y=!Y),Kt(Y),H.blending===1&&H.transparent===!1?zt(0):zt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),a.setMask(H.colorWrite);const ft=H.stencilWrite;o.setTest(ft),ft&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),le(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):ut(s.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(H){D!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),D=H)}function re(H){H!==0?(ct(s.CULL_FACE),H!==C&&(H===1?s.cullFace(s.BACK):H===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ut(s.CULL_FACE),C=H}function ie(H){H!==N&&(k&&s.lineWidth(H),N=H)}function le(H,at,Y){H?(ct(s.POLYGON_OFFSET_FILL),(A!==at||I!==Y)&&(A=at,I=Y,r.getReversed()&&(at=-at,Y=-Y),s.polygonOffset(at,Y))):ut(s.POLYGON_OFFSET_FILL)}function qe(H){H?ct(s.SCISSOR_TEST):ut(s.SCISSOR_TEST)}function Fe(H){H===void 0&&(H=s.TEXTURE0+B-1),z!==H&&(s.activeTexture(H),z=H)}function Ee(H,at,Y){Y===void 0&&(z===null?Y=s.TEXTURE0+B-1:Y=z);let ft=q[Y];ft===void 0&&(ft={type:void 0,texture:void 0},q[Y]=ft),(ft.type!==H||ft.texture!==at)&&(z!==Y&&(s.activeTexture(Y),z=Y),s.bindTexture(H,at||lt[H]),ft.type=H,ft.texture=at)}function X(){const H=q[z];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ii(){try{s.compressedTexImage2D(...arguments)}catch(H){xe("WebGLState:",H)}}function Ae(){try{s.compressedTexImage3D(...arguments)}catch(H){xe("WebGLState:",H)}}function Re(){try{s.texSubImage2D(...arguments)}catch(H){xe("WebGLState:",H)}}function vt(){try{s.texSubImage3D(...arguments)}catch(H){xe("WebGLState:",H)}}function He(){try{s.compressedTexSubImage2D(...arguments)}catch(H){xe("WebGLState:",H)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){xe("WebGLState:",H)}}function qt(){try{s.texStorage2D(...arguments)}catch(H){xe("WebGLState:",H)}}function U(){try{s.texStorage3D(...arguments)}catch(H){xe("WebGLState:",H)}}function R(){try{s.texImage2D(...arguments)}catch(H){xe("WebGLState:",H)}}function K(){try{s.texImage3D(...arguments)}catch(H){xe("WebGLState:",H)}}function gt(H){return d[H]!==void 0?d[H]:s.getParameter(H)}function ot(H,at){d[H]!==at&&(s.pixelStorei(H,at),d[H]=at)}function yt(H){W.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),W.copy(H))}function Mt(H){et.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),et.copy(H))}function nt(H,at){let Y=l.get(at);Y===void 0&&(Y=new WeakMap,l.set(at,Y));let ft=Y.get(H);ft===void 0&&(ft=s.getUniformBlockIndex(at,H.name),s.uniformBlockBinding(at,ft,ft),Y.set(H,ft))}function st(H,at,Y){const pt=l.get(at).get(H);c[pt]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,Y),c[pt]=Y)}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},z=null,q={},u={},c={},f=new WeakMap,p=[],v=null,g=!1,m=null,x=null,y=null,M=null,w=null,T=null,_=null,S=new $t(0,0,0),L=0,E=!1,D=null,C=null,N=null,A=null,I=null,W.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:ut,bindFramebuffer:Tt,drawBuffers:ht,useProgram:Rt,setBlending:zt,setMaterial:Wt,setFlipSided:Kt,setCullFace:re,setLineWidth:ie,setPolygonOffset:le,setScissorTest:qe,activeTexture:Fe,bindTexture:Ee,unbindTexture:X,compressedTexImage2D:ii,compressedTexImage3D:Ae,texImage2D:R,texImage3D:K,pixelStorei:ot,getParameter:gt,updateUBOMapping:nt,uniformBlockBinding:st,texStorage2D:qt,texStorage3D:U,texSubImage2D:Re,texSubImage3D:vt,compressedTexSubImage2D:He,compressedTexSubImage3D:Vt,scissor:yt,viewport:Mt,reset:_t}}function u1(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(U=>p.delete(U));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return g?new OffscreenCanvas(U,R):ma("canvas")}function x(U,R,K){let gt=1;const ot=qt(U);if((ot.width>K||ot.height>K)&&(gt=K/Math.max(ot.width,ot.height)),gt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const yt=Math.floor(gt*ot.width),Mt=Math.floor(gt*ot.height);u===void 0&&(u=m(yt,Mt));const nt=R?m(yt,Mt):u;return nt.width=yt,nt.height=Mt,nt.getContext("2d").drawImage(U,0,0,yt,Mt),Xt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+yt+"x"+Mt+")."),nt}else return"data"in U&&Xt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),U;return U}function y(U){return U.generateMipmaps}function M(U){s.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(U,R,K,gt,ot,yt=!1){if(U!==null){if(s[U]!==void 0)return s[U];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Mt;gt&&(Mt=t.get("EXT_texture_norm16"),Mt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=R;if(R===s.RED&&(K===s.FLOAT&&(nt=s.R32F),K===s.HALF_FLOAT&&(nt=s.R16F),K===s.UNSIGNED_BYTE&&(nt=s.R8),K===s.UNSIGNED_SHORT&&Mt&&(nt=Mt.R16_EXT),K===s.SHORT&&Mt&&(nt=Mt.R16_SNORM_EXT)),R===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(nt=s.R8UI),K===s.UNSIGNED_SHORT&&(nt=s.R16UI),K===s.UNSIGNED_INT&&(nt=s.R32UI),K===s.BYTE&&(nt=s.R8I),K===s.SHORT&&(nt=s.R16I),K===s.INT&&(nt=s.R32I)),R===s.RG&&(K===s.FLOAT&&(nt=s.RG32F),K===s.HALF_FLOAT&&(nt=s.RG16F),K===s.UNSIGNED_BYTE&&(nt=s.RG8),K===s.UNSIGNED_SHORT&&Mt&&(nt=Mt.RG16_EXT),K===s.SHORT&&Mt&&(nt=Mt.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(nt=s.RG8UI),K===s.UNSIGNED_SHORT&&(nt=s.RG16UI),K===s.UNSIGNED_INT&&(nt=s.RG32UI),K===s.BYTE&&(nt=s.RG8I),K===s.SHORT&&(nt=s.RG16I),K===s.INT&&(nt=s.RG32I)),R===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),K===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),K===s.UNSIGNED_INT&&(nt=s.RGB32UI),K===s.BYTE&&(nt=s.RGB8I),K===s.SHORT&&(nt=s.RGB16I),K===s.INT&&(nt=s.RGB32I)),R===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),K===s.UNSIGNED_INT&&(nt=s.RGBA32UI),K===s.BYTE&&(nt=s.RGBA8I),K===s.SHORT&&(nt=s.RGBA16I),K===s.INT&&(nt=s.RGBA32I)),R===s.RGB&&(K===s.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGB16_EXT),K===s.SHORT&&Mt&&(nt=Mt.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),R===s.RGBA){const st=yt?Sr:pe.getTransfer(ot);K===s.FLOAT&&(nt=s.RGBA32F),K===s.HALF_FLOAT&&(nt=s.RGBA16F),K===s.UNSIGNED_BYTE&&(nt=st===we?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Mt&&(nt=Mt.RGBA16_EXT),K===s.SHORT&&Mt&&(nt=Mt.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(U,R){let K;return U?R===null||R===1014||R===1020?K=s.DEPTH24_STENCIL8:R===1015?K=s.DEPTH32F_STENCIL8:R===1012&&(K=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===1014||R===1020?K=s.DEPTH_COMPONENT24:R===1015?K=s.DEPTH_COMPONENT32F:R===1012&&(K=s.DEPTH_COMPONENT16),K}function S(U,R){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function L(U){const R=new WeakRef(U);i.get(U).__ref=R,p.add(R),v.register(U,R,R)}function E(U){const R=i.get(U).__ref;R!==void 0&&(p.delete(R),v.unregister(R))}function D(U){N(U.target)}function C(U){A(U.target)}function N(U){U.removeEventListener("dispose",D),E(U),B(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&d.delete(U)}function A(U){U.removeEventListener("dispose",C),E(U),O(U)}function I(){for(const U of p){const R=U.deref();R!==void 0&&(R.isRenderTarget===!0?A(R):N(R))}p.clear(),d.clear()}function B(U){const R=i.get(U);if(R.__webglInit===void 0)return;const K=U.source,gt=f.get(K);if(gt){const ot=gt[R.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&k(U),Object.keys(gt).length===0&&f.delete(K)}i.remove(U)}function k(U){const R=i.get(U);s.deleteTexture(R.__webglTexture);const K=U.source,gt=f.get(K);delete gt[R.__cacheKey],r.memory.textures--}function O(U){const R=i.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();const K=U.depthTexture;if(K&&K.renderTarget===U&&N(K),U.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(R.__webglFramebuffer[ot]))for(let yt=0;yt<R.__webglFramebuffer[ot].length;yt++)s.deleteFramebuffer(R.__webglFramebuffer[ot][yt]);else s.deleteFramebuffer(R.__webglFramebuffer[ot]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[ot])}else{if(Array.isArray(R.__webglFramebuffer))for(let ot=0;ot<R.__webglFramebuffer.length;ot++)s.deleteFramebuffer(R.__webglFramebuffer[ot]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ot=0;ot<R.__webglColorRenderbuffer.length;ot++)R.__webglColorRenderbuffer[ot]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[ot]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const gt=U.textures;for(let ot=0,yt=gt.length;ot<yt;ot++){const Mt=i.get(gt[ot]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),r.memory.textures--),i.remove(gt[ot])}i.remove(U)}let G=0;function z(){G=0}function q(){return G}function J(U){G=U}function it(){const U=G;return U>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,U}function W(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function et(U,R){const K=i.get(U);if(U.isVideoTexture&&He(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){const gt=U.image;if(gt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(K,U,R);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+R)}function dt(U,R){const K=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){Wt(K,U,R);return}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+R)}function lt(U,R){const K=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){Wt(K,U,R);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+R)}function ct(U,R){const K=i.get(U);if(U.version>0&&K.__version!==U.version){Kt(K,U,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+R)}const ut={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},Tt={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},ht={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Rt(U,R){if(R.type===1015&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===1006||R.magFilter===1007||R.magFilter===1005||R.magFilter===1008||R.minFilter===1006||R.minFilter===1007||R.minFilter===1005||R.minFilter===1008)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ut[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ut[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ut[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,Tt[R.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,Tt[R.minFilter]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,ht[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===1003||R.minFilter!==1005&&R.minFilter!==1008||R.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,n.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Nt(U,R){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",D),L(R));const gt=R.source;let ot=f.get(gt);ot===void 0&&(ot={},f.set(gt,ot));const yt=W(R);if(yt!==U.__cacheKey){ot[yt]===void 0&&(ot[yt]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,K=!0),ot[yt].usedTimes++;const Mt=ot[U.__cacheKey];Mt!==void 0&&(ot[U.__cacheKey].usedTimes--,Mt.usedTimes===0&&k(R)),U.__cacheKey=yt,U.__webglTexture=ot[yt].texture}return K}function Pt(U,R,K){return Math.floor(Math.floor(U/K)/R)}function zt(U,R,K,gt){const yt=U.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,K,gt,R.data);else{yt.sort((H,at)=>H.start-at.start);let Mt=0;for(let H=1;H<yt.length;H++){const at=yt[Mt],Y=yt[H],ft=at.start+at.count,pt=Pt(Y.start,R.width,4),xt=Pt(at.start,R.width,4);Y.start<=ft+1&&pt===xt&&Pt(Y.start+Y.count-1,R.width,4)===pt?at.count=Math.max(at.count,Y.start+Y.count-at.start):(++Mt,yt[Mt]=Y)}yt.length=Mt+1;const nt=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let H=0,at=yt.length;H<at;H++){const Y=yt[H],ft=Math.floor(Y.start/4),pt=Math.ceil(Y.count/4),xt=ft%R.width,Dt=Math.floor(ft/R.width),Qt=pt,mt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,xt,Dt,Qt,mt,K,gt,R.data)}U.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function Wt(U,R,K){let gt=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(gt=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(gt=s.TEXTURE_3D);const ot=Nt(U,R),yt=R.source;e.bindTexture(gt,U.__webglTexture,s.TEXTURE0+K);const Mt=i.get(yt);if(yt.version!==Mt.__version||ot===!0){if(e.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const mt=pe.getPrimaries(pe.workingColorSpace),Bt=R.colorSpace===""?null:pe.getPrimaries(R.colorSpace),te=R.colorSpace===""||mt===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let st=x(R.image,!1,n.maxTextureSize);st=Vt(R,st);const _t=a.convert(R.format,R.colorSpace),H=a.convert(R.type);let at=T(R.internalFormat,_t,H,R.normalized,R.colorSpace,R.isVideoTexture);Rt(gt,R);let Y;const ft=R.mipmaps,pt=R.isVideoTexture!==!0,xt=Mt.__version===void 0||ot===!0,Dt=yt.dataReady,Qt=S(R,st);if(R.isDepthTexture)at=_(R.format===1027,R.type),xt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,at,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,at,st.width,st.height,0,_t,H,null));else if(R.isDataTexture)if(ft.length>0){pt&&xt&&e.texStorage2D(s.TEXTURE_2D,Qt,at,ft[0].width,ft[0].height);for(let mt=0,Bt=ft.length;mt<Bt;mt++)Y=ft[mt],pt?Dt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,Y.width,Y.height,_t,H,Y.data):e.texImage2D(s.TEXTURE_2D,mt,at,Y.width,Y.height,0,_t,H,Y.data);R.generateMipmaps=!1}else pt?(xt&&e.texStorage2D(s.TEXTURE_2D,Qt,at,st.width,st.height),Dt&&zt(R,st,_t,H)):e.texImage2D(s.TEXTURE_2D,0,at,st.width,st.height,0,_t,H,st.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){pt&&xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,at,ft[0].width,ft[0].height,st.depth);for(let mt=0,Bt=ft.length;mt<Bt;mt++)if(Y=ft[mt],R.format!==1023)if(_t!==null)if(pt){if(Dt)if(R.layerUpdates.size>0){const te=Oc(Y.width,Y.height,R.format,R.type);for(const St of R.layerUpdates){const Se=Y.data.subarray(St*te/Y.data.BYTES_PER_ELEMENT,(St+1)*te/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,St,Y.width,Y.height,1,_t,Se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,Y.width,Y.height,st.depth,_t,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,mt,at,Y.width,Y.height,st.depth,0,Y.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,mt,0,0,0,Y.width,Y.height,st.depth,_t,H,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,mt,at,Y.width,Y.height,st.depth,0,_t,H,Y.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{pt&&xt&&e.texStorage2D(s.TEXTURE_2D,Qt,at,ft[0].width,ft[0].height);for(let mt=0,Bt=ft.length;mt<Bt;mt++)Y=ft[mt],R.format!==1023?_t!==null?pt?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,mt,0,0,Y.width,Y.height,_t,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,mt,at,Y.width,Y.height,0,Y.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Dt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,Y.width,Y.height,_t,H,Y.data):e.texImage2D(s.TEXTURE_2D,mt,at,Y.width,Y.height,0,_t,H,Y.data)}else if(R.isDataArrayTexture)if(pt){if(xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,at,st.width,st.height,st.depth),Dt)if(R.layerUpdates.size>0){const mt=Oc(st.width,st.height,R.format,R.type);for(const Bt of R.layerUpdates){const te=st.data.subarray(Bt*mt/st.data.BYTES_PER_ELEMENT,(Bt+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,st.width,st.height,1,_t,H,te)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,H,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,at,st.width,st.height,st.depth,0,_t,H,st.data);else if(R.isData3DTexture)pt?(xt&&e.texStorage3D(s.TEXTURE_3D,Qt,at,st.width,st.height,st.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,H,st.data)):e.texImage3D(s.TEXTURE_3D,0,at,st.width,st.height,st.depth,0,_t,H,st.data);else if(R.isFramebufferTexture){if(xt)if(pt)e.texStorage2D(s.TEXTURE_2D,Qt,at,st.width,st.height);else{let mt=st.width,Bt=st.height;for(let te=0;te<Qt;te++)e.texImage2D(s.TEXTURE_2D,te,at,mt,Bt,0,_t,H,null),mt>>=1,Bt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){const mt=s.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),st.parentNode!==mt){mt.appendChild(st),d.add(R),mt.onpaint=Bt=>{const te=Bt.changedElements;for(const St of d)te.includes(St.image)&&(St.needsUpdate=!0)},mt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,st);else{const te=s.RGBA,St=s.RGBA,Se=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,te,St,Se,st)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(pt&&xt){const mt=qt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Qt,at,mt.width,mt.height)}for(let mt=0,Bt=ft.length;mt<Bt;mt++)Y=ft[mt],pt?Dt&&e.texSubImage2D(s.TEXTURE_2D,mt,0,0,_t,H,Y):e.texImage2D(s.TEXTURE_2D,mt,at,_t,H,Y);R.generateMipmaps=!1}else if(pt){if(xt){const mt=qt(st);e.texStorage2D(s.TEXTURE_2D,Qt,at,mt.width,mt.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,H,st)}else e.texImage2D(s.TEXTURE_2D,0,at,_t,H,st);y(R)&&R.mipmapsAutoUpdate===!0&&M(gt),Mt.__version=yt.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Kt(U,R,K){if(R.image.length!==6)return;const gt=Nt(U,R),ot=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+K);const yt=i.get(ot);if(ot.version!==yt.__version||gt===!0){e.activeTexture(s.TEXTURE0+K);const Mt=pe.getPrimaries(pe.workingColorSpace),nt=R.colorSpace===""?null:pe.getPrimaries(R.colorSpace),st=R.colorSpace===""||Mt===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const _t=R.isCompressedTexture||R.image[0].isCompressedTexture,H=R.image[0]&&R.image[0].isDataTexture,at=[];for(let St=0;St<6;St++)!_t&&!H?at[St]=x(R.image[St],!0,n.maxCubemapSize):at[St]=H?R.image[St].image:R.image[St],at[St]=Vt(R,at[St]);const Y=at[0],ft=a.convert(R.format,R.colorSpace),pt=a.convert(R.type);let xt=T(R.internalFormat,ft,pt,R.normalized,R.colorSpace);const Dt=R.isVideoTexture!==!0,Qt=yt.__version===void 0||gt===!0,mt=ot.dataReady;let Bt=S(R,Y);Rt(s.TEXTURE_CUBE_MAP,R);let te;if(R.isDepthTexture){if(xt=_(R.format===1027,R.type),Qt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,xt,Y.width,Y.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,Y.width,Y.height,0,ft,pt,null)}else if(_t){Dt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,xt,Y.width,Y.height);for(let St=0;St<6;St++){te=at[St].mipmaps;for(let Se=0;Se<te.length;Se++){const ni=te[Se];R.format!==1023?ft!==null?Dt?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se,0,0,ni.width,ni.height,ft,ni.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se,xt,ni.width,ni.height,0,ni.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se,0,0,ni.width,ni.height,ft,pt,ni.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se,xt,ni.width,ni.height,0,ft,pt,ni.data)}}}else{if(te=R.mipmaps,Dt&&Qt){te.length>0&&Bt++;const St=qt(at[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,xt,St.width,St.height)}for(let St=0;St<6;St++)if(H){Dt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,at[St].width,at[St].height,ft,pt,at[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,at[St].width,at[St].height,0,ft,pt,at[St].data);for(let Se=0;Se<te.length;Se++){const Sn=te[Se].image[St].image;Dt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se+1,0,0,Sn.width,Sn.height,ft,pt,Sn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se+1,xt,Sn.width,Sn.height,0,ft,pt,Sn.data)}}else{Dt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ft,pt,at[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,ft,pt,at[St]);for(let Se=0;Se<te.length;Se++){const ni=te[Se];Dt?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se+1,0,0,ft,pt,ni.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,Se+1,xt,ft,pt,ni.image[St])}}}y(R)&&R.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),yt.__version=ot.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function re(U,R,K,gt,ot,yt){const Mt=a.convert(K.format,K.colorSpace),nt=a.convert(K.type),st=T(K.internalFormat,Mt,nt,K.normalized,K.colorSpace),_t=i.get(R),H=i.get(K);if(H.__renderTarget=R,!_t.__hasExternalTextures){const at=Math.max(1,R.width>>yt),Y=Math.max(1,R.height>>yt);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,yt,st,at,Y,R.depth,0,Mt,nt,null):e.texImage2D(ot,yt,st,at,Y,0,Mt,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),vt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,ot,H.__webglTexture,0,Re(R)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,gt,ot,H.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(U,R,K){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){const gt=R.depthTexture,ot=gt&&gt.isDepthTexture?gt.type:null,yt=_(R.stencilBuffer,ot),Mt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re(R),yt,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re(R),yt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,yt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,U)}else{const gt=R.textures;for(let ot=0;ot<gt.length;ot++){const yt=gt[ot],Mt=a.convert(yt.format,yt.colorSpace),nt=a.convert(yt.type),st=T(yt.internalFormat,Mt,nt,yt.normalized,yt.colorSpace);vt(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re(R),st,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re(R),st,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,st,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(U,R,K){const gt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ot=i.get(R.depthTexture);ot.__renderTarget=R;const yt=gt?R.depthTexture.image[0]:R.depthTexture.image;(!ot.__webglTexture||yt.width!==R.width||yt.height!==R.height)&&(yt.width=R.width,yt.height=R.height,R.depthTexture.needsUpdate=!0),gt?ct(R.depthTexture,0):et(R.depthTexture,0);const Mt=ot.__webglTexture,nt=Re(R),st=gt?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,_t=R.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===1026)vt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,st,Mt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,st,Mt,0);else if(R.depthTexture.format===1027)vt(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,st,Mt,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,st,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(U){const R=i.get(U),K=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const gt=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),gt){const ot=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,gt.removeEventListener("dispose",ot)};gt.addEventListener("dispose",ot),R.__depthDisposeCallback=ot}R.__boundDepthTexture=gt}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let gt=0;gt<6;gt++)le(R.__webglFramebuffer[gt],U,gt);else U.texture.mipmaps.length>0?le(R.__webglFramebuffer[0],U,0):le(R.__webglFramebuffer,U,0);else if(K){R.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[gt]),R.__webglDepthbuffer[gt]===void 0)R.__webglDepthbuffer[gt]=s.createRenderbuffer(),ie(R.__webglDepthbuffer[gt],U,!1);else{const ot=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=R.__webglDepthbuffer[gt];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,yt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ie(R.__webglDepthbuffer,U,!1);else{const ot=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(U,R,K){const gt=i.get(U);R!==void 0&&re(gt.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&qe(U)}function Ee(U){const R=U.texture,K=i.get(U),gt=i.get(R);U.addEventListener("dispose",C),L(U);const ot=U.textures,yt=U.isWebGLCubeRenderTarget===!0,Mt=ot.length>1;if(Mt||(gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture()),gt.__version=R.version,r.memory.textures++),yt){K.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0){K.__webglFramebuffer[nt]=[];for(let st=0;st<R.mipmaps.length;st++)K.__webglFramebuffer[nt][st]=s.createFramebuffer()}else K.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let nt=0;nt<R.mipmaps.length;nt++)K.__webglFramebuffer[nt]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let nt=0,st=ot.length;nt<st;nt++){const _t=i.get(ot[nt]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),r.memory.textures++)}if(U.samples>0&&vt(U)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let nt=0;nt<ot.length;nt++){const st=ot[nt];K.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[nt]);const _t=a.convert(st.format,st.colorSpace),H=a.convert(st.type),at=T(st.internalFormat,_t,H,st.normalized,st.colorSpace,U.isXRRenderTarget===!0),Y=Re(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,at,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,K.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(K.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,gt.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,R);for(let nt=0;nt<6;nt++)if(R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)re(K.__webglFramebuffer[nt][st],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,st);else re(K.__webglFramebuffer[nt],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(R)?M(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let nt=0,st=ot.length;nt<st;nt++){const _t=ot[nt],H=i.get(_t);let at=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(at=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,H.__webglTexture),Rt(at,_t),re(K.__webglFramebuffer,U,_t,s.COLOR_ATTACHMENT0+nt,at,0),y(_t)&&M(at)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(nt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,gt.__webglTexture),Rt(nt,R),R.mipmaps.length>0)for(let st=0;st<R.mipmaps.length;st++)re(K.__webglFramebuffer[st],U,R,s.COLOR_ATTACHMENT0,nt,st);else re(K.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,nt,0);y(R)?M(nt):R.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&qe(U)}function X(U){const R=U.textures;for(let K=0,gt=R.length;K<gt;K++){const ot=R[K];if(y(ot)&&ot.mipmapsAutoUpdate===!0){const yt=w(U),Mt=i.get(ot).__webglTexture;e.bindTexture(yt,Mt),M(yt),e.unbindTexture()}}}const ii=[];function Ae(U){if(U.samples>0){if(vt(U)===!1){const R=U.textures,K=U.width,gt=U.height;let ot=s.COLOR_BUFFER_BIT;const yt=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=i.get(U),nt=R.length>1;if(nt)for(let _t=0;_t<R.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<R.length;_t++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const H=i.get(R[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,K,gt,0,0,K,gt,ot,s.NEAREST),c===!0&&(ii.length=0,ii.push(s.COLOR_ATTACHMENT0+_t),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ii.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ii))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let _t=0;_t<R.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);const H=i.get(R[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,H,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){const R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Re(U){return Math.min(n.maxSamples,U.samples)}function vt(U){const R=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function He(U){const R=r.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function Vt(U,R){const K=U.colorSpace,gt=U.format,ot=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==br&&K!==""&&(pe.getTransfer(K)===we?(gt!==1023||ot!==1009)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",K)),R}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=it,this.resetTextureUnits=z,this.getTextureUnits=q,this.setTextureUnits=J,this.setTexture2D=et,this.setTexture2DArray=dt,this.setTexture3D=lt,this.setTextureCube=ct,this.rebindTextures=Fe,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=vt,this.dispose=I}function f1(s,t){function e(i,n=""){let a;const r=pe.getTransfer(n);if(i===1009)return s.UNSIGNED_BYTE;if(i===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===1012)return s.UNSIGNED_SHORT;if(i===1013)return s.INT;if(i===1014)return s.UNSIGNED_INT;if(i===1015)return s.FLOAT;if(i===1016)return s.HALF_FLOAT;if(i===1021)return s.ALPHA;if(i===1022)return s.RGB;if(i===1023)return s.RGBA;if(i===1026)return s.DEPTH_COMPONENT;if(i===1027)return s.DEPTH_STENCIL;if(i===1028)return s.RED;if(i===1029)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===1031)return s.RG_INTEGER;if(i===1033)return s.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(r===we)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===36196||i===37492)return r===we?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===37808)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return r===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===36492)return r===we?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const p1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m1=`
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

}`;class g1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new ud(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new di({vertexShader:p1,fragmentShader:m1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class v1 extends ls{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new g1,m={},x=e.getContextAttributes();let y=null,M=null;const w=[],T=[],_=new ee;let S=null,L=null;const E=new Ui;E.viewport=new _e;const D=new Ui;D.viewport=new _e;const C=[E,D],N=new Rf;let A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=w[W];return et===void 0&&(et=new no,w[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=w[W];return et===void 0&&(et=new no,w[W]=et),et.getGripSpace()},this.getHand=function(W){let et=w[W];return et===void 0&&(et=new no,w[W]=et),et.getHandSpace()};function B(W){const et=T.indexOf(W.inputSource);if(et===-1)return;const dt=w[et];dt!==void 0&&(dt.update(W.inputSource,W.frame,l||r),dt.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",O);for(let W=0;W<w.length;W++){const et=T[W];et!==null&&(T[W]=null,w[W].disconnect(et))}A=null,I=null,g.reset();for(const W in m)delete m[W];if(t.setRenderTarget(y),f=null,u=null,d=null,n=null,M=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),L!==null){const W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",k),n.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,lt=null,ct=null;x.depth&&(ct=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?1027:1026,lt=x.stencil?1020:1014);const ut={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(ut),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new wi(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new ns(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,dt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wi(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await n.requestReferenceSpace(o),it.setContext(n),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(W){for(let et=0;et<W.removed.length;et++){const dt=W.removed[et],lt=T.indexOf(dt);lt>=0&&(T[lt]=null,w[lt].disconnect(dt))}for(let et=0;et<W.added.length;et++){const dt=W.added[et];let lt=T.indexOf(dt);if(lt===-1){for(let ut=0;ut<w.length;ut++)if(ut>=T.length){T.push(dt),lt=ut;break}else if(T[ut]===null){T[ut]=dt,lt=ut;break}if(lt===-1)break}const ct=w[lt];ct&&ct.connect(dt)}}function G(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let et=W.near,dt=W.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),N.near=D.near=E.near=et,N.far=D.far=E.far=dt,(A!==N.near||I!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),A=N.near,I=N.far),N.layers.mask=W.layers.mask|6,E.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;const lt=W.parent,ct=N.cameras;G(N,lt);for(let ut=0;ut<ct.length;ut++)G(ct[ut],lt);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),z(W,N,lt)};function z(W,et,dt){dt===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(dt.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Vo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(W){return m[W]};let q=null;function J(W,et){if(h=et.getViewerPose(l||r),p=et,h!==null){const dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;dt.length!==N.cameras.length&&(N.cameras.length=0,lt=!0);for(let ht=0;ht<dt.length;ht++){const Rt=dt[ht];let Nt=null;if(f!==null)Nt=f.getViewport(Rt);else{const zt=d.getViewSubImage(u,Rt);Nt=zt.viewport,ht===0&&(t.setRenderTargetTextures(M,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(M))}let Pt=C[ht];Pt===void 0&&(Pt=new Ui,Pt.layers.enable(ht),Pt.viewport=new _e,C[ht]=Pt),Pt.matrix.fromArray(Rt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Rt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),ht===0&&(N.matrix.copy(Pt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),lt===!0&&N.cameras.push(Pt)}const ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const ht=d.getDepthInformation(dt[0]);ht&&ht.isValid&&ht.texture&&g.init(ht,n.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let ht=0;ht<dt.length;ht++){const Rt=dt[ht].camera;if(Rt){let Nt=m[Rt];Nt||(Nt=new ud,m[Rt]=Nt);const Pt=d.getCameraImage(Rt);Nt.sourceTexture=Pt}}}}for(let dt=0;dt<w.length;dt++){const lt=T[dt],ct=w[dt];lt!==null&&ct!==void 0&&ct.update(lt,et,l||r)}q&&q(W,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}const it=new xd;it.setAnimationLoop(J),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}}const x1=new kt,Rd=new Zt;Rd.set(-1,0,0,0,1,0,0,0,1);function y1(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,fd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,x,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),d(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),v(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(x1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _1(s,t,e,i){let n={},a={};function r(x,y){const M=y.program;i.uniformBlockBinding(x,M,n[x.id])}function o(x,y){let M=n[x.id];M===void 0&&(p(x),M=c(x),n[x.id]=M,x.addEventListener("dispose",g));const w=y.program;i.updateUBOMapping(x,w);const T=t.render.frame;a[x.id]!==T&&(l(x),a[x.id]=T)}function c(x){const y=s.createBuffer(),M=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(x){const y=n[x.id],M=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){const S=M[T];if(Array.isArray(S))for(let L=0,E=S.length;L<E;L++)h(S[L],T,L,w);else h(S,T,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,M,w){if(u(x,y,M,w)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){const E=_[L],D=v(E,!0);d(E,x.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function u(x,y,M,w){const T=x.value,_=y+"_"+M;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);const S=w[_];let L=!1;for(let E=0;E<T.length;E++)f(T[E],S,E)===!0&&(L=!0);return L}return f(T,w,_)}function f(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const w=y[M];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){const y=x.uniforms;let M=0;const w=16;for(let _=0,S=y.length;_<S;_++){const L=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,D=L.length;E<D;E++){const C=L[E],N=Array.isArray(C.value)?C.value:[C.value],A=Array.isArray(y[_])||Array.isArray(C.value);let I=M;for(let k=0,O=N.length;k<O;k++){const G=N[k],z=v(G,A),q=M%w,J=q%z.boundary,it=q+J;M+=J,it!==0&&w-it<z.storage&&(M+=w-it),k===0&&(I=M),M+=z.storage}const B=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new B((M-I)/Float32Array.BYTES_PER_ELEMENT),C.__offset=I}}const T=M%w;return T>0&&(M+=w-T),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const y=x.target;y.removeEventListener("dispose",g),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function m(){for(const x in n)s.deleteBuffer(n[x]);n={},a={}}return{bind:r,update:o,dispose:m}}const M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ji=null;function b1(){return Ji===null&&(Ji=new Us(M1,16,16,1030,1016),Ji.name="DFG_LUT",Ji.minFilter=1006,Ji.magFilter=1006,Ji.wrapS=1001,Ji.wrapT=1001,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}class S1{constructor(t={}){const{canvas:e=Du(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=1009}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const v=f,g=new Set([1033,1031,1029]),m=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const _=[],S=[];let L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let D=!1,C=null,N=null,A=null,I=null;this._outputColorSpace=bi;let B=0,k=0,O=null,G=-1,z=null;const q=new _e,J=new _e;let it=null;const W=new $t(0);let et=0,dt=e.width,lt=e.height,ct=1,ut=null,Tt=null;const ht=new _e(0,0,dt,lt),Rt=new _e(0,0,dt,lt);let Nt=!1;const Pt=new ga,zt=new ml;let Wt=!1,Kt=!1;const re=new kt,ie=new $,le=new _e,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function Ee(){return O===null?ct:1}let X=i;function ii(P,V){return e.getContext(P,V)}let Ae,Re,vt,He,Vt,qt,U,R,K,gt,ot,yt,Mt,nt,st,_t,H,at,Y,ft,pt,xt,Dt;try{const P={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r187"),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",St,!1),X===null){const V="webgl2";if(X=ii(V,P),X===null)throw ii(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(P){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",St,!1),xe("WebGLRenderer: "+P.message),P}function Qt(){Ae=new Em(X),Ae.init(),pt=new f1(X,Ae),Re=new mm(X,Ae,t,pt),vt=new d1(X,Ae),Re.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),N=X.createFramebuffer(),A=X.createFramebuffer(),I=X.createFramebuffer(),He=new Cm(X),Vt=new jg,qt=new u1(X,Ae,vt,Vt,Re,pt,He),U=new Tm(E),R=new Lf(X),xt=new fm(X,R),K=new Am(X,R,He,xt),gt=new Lm(X,K,R,xt,He),at=new Pm(X,Re,qt),st=new gm(Vt),ot=new Zg(E,U,Ae,Re,xt,st),yt=new y1(E,Vt),Mt=new Qg,nt=new a1(Ae),H=new um(E,U,vt,gt,p,c),_t=new h1(E,gt,Re),Dt=new _1(X,He,Re,vt),Y=new pm(X,Ae,He),ft=new Rm(X,Ae,He),He.programs=ot.programs,E.capabilities=Re,E.extensions=Ae,E.properties=Vt,E.renderLists=Mt,E.shadowMap=_t,E.state=vt,E.info=He}v!==1009&&(L=new Im(v,e.width,e.height,o,n,a));const mt=new v1(E,X);this.xr=mt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const P=Ae.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Ae.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(P){P!==void 0&&(ct=P,this.setSize(dt,lt,!1))},this.getSize=function(P){return P.set(dt,lt)},this.setSize=function(P,V,tt=!0){if(mt.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=P,lt=V,e.width=Math.floor(P*ct),e.height=Math.floor(V*ct),tt===!0&&(e.style.width=P+"px",e.style.height=V+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(dt*ct,lt*ct).floor()},this.setDrawingBufferSize=function(P,V,tt){dt=P,lt=V,ct=tt,e.width=Math.floor(P*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,P,V)},this.setEffects=function(P){if(v===1009){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let V=0;V<P.length;V++)if(P[V].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(ht)},this.setViewport=function(P,V,tt,Z){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,V,tt,Z),vt.viewport(q.copy(ht).multiplyScalar(Ee()).round())},this.getScissor=function(P){return P.copy(Rt)},this.setScissor=function(P,V,tt,Z){P.isVector4?Rt.set(P.x,P.y,P.z,P.w):Rt.set(P,V,tt,Z),vt.scissor(J.copy(Rt).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(P){vt.setScissorTest(Nt=P)},this.setOpaqueSort=function(P){ut=P},this.setTransparentSort=function(P){Tt=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,tt=!0){let Z=0;if(P){let Q=!1;if(O!==null){const wt=O.texture.format;Q=g.has(wt)}if(Q){const wt=O.texture.type,Lt=m.has(wt),bt=H.getClearColor(),Ct=H.getClearAlpha(),Ut=bt.r,ne=bt.g,ue=bt.b;Lt?(x[0]=Ut,x[1]=ne,x[2]=ue,x[3]=Ct,X.clearBufferuiv(X.COLOR,0,x)):(y[0]=Ut,y[1]=ne,y[2]=ue,y[3]=Ct,X.clearBufferiv(X.COLOR,0,y))}else Z|=X.COLOR_BUFFER_BIT}V&&(Z|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Z|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&X.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",St,!1),H.dispose(),Mt.dispose(),nt.dispose(),qt.dispose(),Vt.dispose(),U.dispose(),gt.dispose(),K.dispose(),xt.dispose(),Dt.dispose(),ot.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Wl),mt.removeEventListener("sessionend",Xl),Wn.stop()};function Bt(P){P.preventDefault(),nc("WebGLRenderer: Context Lost."),D=!0}function te(){nc("WebGLRenderer: Context Restored."),D=!1;const P=He.autoReset,V=_t.enabled,tt=_t.autoUpdate,Z=_t.needsUpdate,Q=_t.type;Qt(),He.autoReset=P,_t.enabled=V,_t.autoUpdate=tt,_t.needsUpdate=Z,_t.type=Q}function St(P){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Se(P){const V=P.target;V.removeEventListener("dispose",Se),ni(V)}function ni(P){Sn(P),Vt.remove(P)}function Sn(P){const V=Vt.get(P).programs;V!==void 0&&(V.forEach(function(tt){ot.releaseProgram(tt)}),P.isShaderMaterial&&ot.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,tt,Z,Q,wt){V===null&&(V=qe);const Lt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,bt=Au(P,V,tt,Z,Q);vt.setMaterial(Z,Lt);let Ct=tt.index,Ut=1;if(Z.wireframe===!0){if(Ct=K.getWireframeAttribute(tt),Ct===void 0)return;Ut=2}const ne=tt.drawRange,ue=tt.attributes.position;let It=ne.start*Ut,fe=(ne.start+ne.count)*Ut;wt!==null&&(It=Math.max(It,wt.start*Ut),fe=Math.min(fe,(wt.start+wt.count)*Ut)),Ct!==null?(It=Math.max(It,0),fe=Math.min(fe,Ct.count)):ue!=null&&(It=Math.max(It,0),fe=Math.min(fe,ue.count));const Ke=fe-It;if(Ke<0||Ke===1/0)return;xt.setup(Q,Z,bt,tt,Ct);let Ne,Le=Y;if(Ct!==null&&(Ne=R.get(Ct),Le=ft,Le.setIndex(Ne)),Q.isMesh)Z.wireframe===!0?(vt.setLineWidth(Z.wireframeLinewidth*Ee()),Le.setMode(X.LINES)):Le.setMode(X.TRIANGLES);else if(Q.isLine){let ui=Z.linewidth;ui===void 0&&(ui=1),vt.setLineWidth(ui*Ee()),Q.isLineSegments?Le.setMode(X.LINES):Q.isLineLoop?Le.setMode(X.LINE_LOOP):Le.setMode(X.LINE_STRIP)}else Q.isPoints?Le.setMode(X.POINTS):Q.isSprite&&Le.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Le.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const ui=Q._multiDrawStarts,Ft=Q._multiDrawCounts,yi=Q._multiDrawCount,be=Ct?R.get(Ct).bytesPerElement:1,Xn=Vt.get(Z).currentProgram.getUniforms();for(let fi=0;fi<yi;fi++)Xn.setValue(X,"_gl_DrawID",fi),Le.render(ui[fi]/be,Ft[fi])}else if(Q.isInstancedMesh)Le.renderInstances(It,Ke,Q.count);else if(tt.isInstancedBufferGeometry){const ui=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ft=Math.min(tt.instanceCount,ui);Le.renderInstances(It,Ke,Ft)}else Le.render(It,Ke)};function Vl(P,V,tt,Z){C!==null&&P.isNodeMaterial&&C.setObject(Z,P),Wt===!0&&st.setState(P,tt,!1),P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,Xs(P,V,Z),P.side=0,P.needsUpdate=!0,Xs(P,V,Z),P.side=2):Xs(P,V,Z)}this.compile=function(P,V,tt=null){tt===null&&(tt=P),C!==null&&C.renderStart(P,V,tt),T=nt.get(tt),T.init(V),S.push(T),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),P!==tt&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),C!==null&&C.updateLights(T.state.lightsArray),Kt=this.localClippingEnabled,Wt=st.init(this.clippingPlanes,Kt),Wt===!0&&st.setGlobalState(this.clippingPlanes,V),C!==null&&_t.render(T.state.shadowsArray,tt,V);const Z=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const wt=Q.material;if(wt)if(Array.isArray(wt))for(let Lt=0;Lt<wt.length;Lt++){const bt=wt[Lt];Vl(bt,tt,V,Q),Z.add(bt)}else Vl(wt,tt,V,Q),Z.add(wt)}),T=S.pop(),C!==null&&C.renderEnd(),Z},this.compileAsync=function(P,V,tt=null){const Z=this.compile(P,V,tt);return new Promise(Q=>{function wt(){if(Z.forEach(function(Lt){const Ct=Vt.get(Lt).currentProgram;(Ct===void 0||Ct.isReady())&&Z.delete(Lt)}),Z.size===0){Q(P);return}setTimeout(wt,10)}Ae.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let $r=null;function Tu(P){$r&&$r(P)}function Wl(){Wn.stop()}function Xl(){Wn.start()}const Wn=new xd;Wn.setAnimationLoop(Tu),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(P){$r=P,mt.setAnimationLoop(P),P===null?Wn.stop():Wn.start()},mt.addEventListener("sessionstart",Wl),mt.addEventListener("sessionend",Xl),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;C!==null&&C.renderStart(P,V);const tt=mt.enabled===!0&&mt.isPresenting===!0,Z=L!==null&&(O===null||tt)&&L.begin(E,O);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(V),V=mt.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,V,O),T=nt.get(P,S.length),T.init(V),T.state.textureUnits=qt.getTextureUnits(),S.push(T),re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?zt.setFromArrayCamera(V):Pt.setFromProjectionMatrix(re,2e3,V.reversedDepth),Kt=this.localClippingEnabled,Wt=st.init(this.clippingPlanes,Kt),w=Mt.get(P,_.length),w.init(),_.push(w),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){const Lt=E.xr.getDepthSensingMesh();Lt!==null&&Kr(Lt,V,-1/0,E.sortObjects)}Kr(P,V,0,E.sortObjects),w.finish(),C!==null&&C.updateLights(T.state.lightsArray),E.sortObjects===!0&&w.sort(ut,Tt),Fe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Fe&&H.addToRenderList(w,P),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&st.beginShadows();const Q=T.state.shadowsArray;if(_t.render(Q,P,V),Wt===!0&&st.endShadows(),(Z&&L.hasRenderPass())===!1){const Lt=w.opaque,bt=w.transmissive;if(T.setupLights(),V.isArrayCamera){const Ct=V.cameras;if(bt.length>0)for(let Ut=0,ne=Ct.length;Ut<ne;Ut++){const ue=Ct[Ut];Yl(Lt,bt,P,ue)}Fe&&H.render(P);for(let Ut=0,ne=Ct.length;Ut<ne;Ut++){const ue=Ct[Ut];ql(w,P,ue,ue.viewport)}}else bt.length>0&&Yl(Lt,bt,P,V),Fe&&H.render(P),ql(w,P,V)}O!==null&&k===0&&(qt.updateMultisampleRenderTarget(O),qt.updateRenderTargetMipmap(O)),Z&&L.end(E),P.isScene===!0&&P.onAfterRender(E,P,V),xt.resetDefaultState(),G=-1,z=null,S.pop(),S.length>0?(T=S[S.length-1],qt.setTextureUnits(T.state.textureUnits),Wt===!0&&st.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,C!==null&&C.renderEnd()};function Kr(P,V,tt,Z){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)tt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){const Lt=V.isArrayCamera?zt:Pt;if(!P.frustumCulled||P.intersectsFrustum(Lt)){Z&&le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(re);const bt=gt.update(P),Ct=P.material;Ct.visible&&w.push(P,bt,Ct,tt,le.z,null,V)}}else if(P.isMesh||P.isLine||P.isPoints){const Lt=V.isArrayCamera?zt:Pt;if(!P.frustumCulled||P.intersectsFrustum(Lt)){const bt=gt.update(P),Ct=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),le.copy(P.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),le.copy(bt.boundingSphere.center)),le.applyMatrix4(P.matrixWorld).applyMatrix4(re)),Array.isArray(Ct)){const Ut=bt.groups;for(let ne=0,ue=Ut.length;ne<ue;ne++){const It=Ut[ne],fe=Ct[It.materialIndex];fe&&fe.visible&&w.push(P,bt,fe,tt,le.z,It,V)}}else Ct.visible&&w.push(P,bt,Ct,tt,le.z,null,V)}}}const wt=P.children;for(let Lt=0,bt=wt.length;Lt<bt;Lt++)Kr(wt[Lt],V,tt,Z)}function ql(P,V,tt,Z){const{opaque:Q,transmissive:wt,transparent:Lt}=P;T.setupLightsView(tt),Wt===!0&&st.setGlobalState(E.clippingPlanes,tt),Z&&vt.viewport(q.copy(Z)),Q.length>0&&Ca(Q,V,tt),wt.length>0&&Ca(wt,V,tt),Lt.length>0&&Ca(Lt,V,tt),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Yl(P,V,tt,Z){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){const It=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new wi(1,1,{generateMipmaps:!0,type:It?1016:1009,minFilter:1008,samples:Math.max(4,Re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}const wt=T.state.transmissionRenderTarget[Z.id],Lt=Z.viewport||q;wt.setSize(Lt.z*E.transmissionResolutionScale,Lt.w*E.transmissionResolutionScale);const bt=E.getRenderTarget(),Ct=E.getActiveCubeFace(),Ut=E.getActiveMipmapLevel();E.setRenderTarget(wt),E.getClearColor(W),et=E.getClearAlpha(),et<1&&E.setClearColor(16777215,.5),E.clear(),Fe&&H.render(tt);const ne=E.toneMapping;E.toneMapping=0;const ue=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),Wt===!0&&st.setGlobalState(E.clippingPlanes,Z),Ca(P,tt,Z),qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let fe=0,Ke=V.length;fe<Ke;fe++){const Ne=V[fe],{object:Le,geometry:ui,material:Ft,group:yi}=Ne;if(Ft.side===2&&Le.layers.test(Z.layers)){const be=Ft.side;Ft.side=1,Ft.needsUpdate=!0,$l(Le,tt,Z,ui,Ft,yi),Ft.side=be,Ft.needsUpdate=!0,It=!0}}It===!0&&(qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt))}E.setRenderTarget(bt,Ct,Ut),E.setClearColor(W,et),ue!==void 0&&(Z.viewport=ue),E.toneMapping=ne}function Ca(P,V,tt){const Z=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,wt=P.length;Q<wt;Q++){const Lt=P[Q],{object:bt,geometry:Ct,group:Ut}=Lt;let ne=Lt.material;ne.allowOverride===!0&&Z!==null&&(ne=Z),bt.layers.test(tt.layers)&&$l(bt,V,tt,Ct,ne,Ut)}}function $l(P,V,tt,Z,Q,wt){C!==null&&Q.isNodeMaterial&&C.setObject(P,Q),P.onBeforeRender(E,V,tt,Z,Q,wt),P.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(E,V,tt,Z,P,wt),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=1,Q.needsUpdate=!0,E.renderBufferDirect(tt,V,Z,Q,P,wt),Q.side=0,Q.needsUpdate=!0,E.renderBufferDirect(tt,V,Z,Q,P,wt),Q.side=2):E.renderBufferDirect(tt,V,Z,Q,P,wt),P.onAfterRender(E,V,tt,Z,Q,wt)}function Kl(P){let V=0;for(const tt of P)tt.texture!==null&&V++;return V}function Xs(P,V,tt){V.isScene!==!0&&(V=qe);const Z=Vt.get(P),Q=T.state.lights,wt=T.state.shadowsArray,Lt=Q.state.version,bt=ot.getParameters(P,Q.state,wt,V,tt,T.state.lightProbeGridArray),Ct=ot.getProgramCacheKey(bt);let Ut=Z.programs;Z.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;const ne=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Z.envMap=U.get(P.envMap||Z.environment,ne),Z.envMapRotation=Z.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Ut===void 0&&(P.addEventListener("dispose",Se),Ut=new Map,Z.programs=Ut,Z.programVariants=new Map);let ue=Ut.get(Ct);if(ue!==void 0){if(Z.currentProgram===ue&&Z.lightsStateVersion===Lt)return jl(P,bt),ue}else bt.uniforms=ot.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,tt,bt),P.onBeforeCompile(bt,E),ue=ot.acquireProgram(bt,Ct),Ut.set(Ct,ue),Z.uniforms=bt.uniforms;const It=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(It.clippingPlanes=st.uniform),jl(P,bt),Z.needsLights=Cu(P),Z.lightsStateVersion=Lt,Z.needsLights&&(It.ambientLightColor.value=Q.state.ambient,It.lightProbe.value=Q.state.probe,It.sunLights.value=Q.state.sun,It.sunLightShadows.value=Q.state.sunShadow,It.directionalLights.value=Q.state.directional,It.directionalLightShadows.value=Q.state.directionalShadow,It.spotLights.value=Q.state.spot,It.spotLightShadows.value=Q.state.spotShadow,It.rectAreaLights.value=Q.state.rectArea,It.ltc_1.value=Q.state.rectAreaLTC1,It.ltc_2.value=Q.state.rectAreaLTC2,It.pointLights.value=Q.state.point,It.pointLightShadows.value=Q.state.pointShadow,It.hemisphereLights.value=Q.state.hemi,It.sunShadowMatrix.value=Q.state.sunShadowMatrix,It.sunShadowCascade.value=Q.state.sunShadowCascade,It.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,It.spotLightMatrix.value=Q.state.spotLightMatrix,It.spotLightMap.value=Q.state.spotLightMap,It.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=Kl(T.state.lightProbeGridArray),Z.currentProgram=ue,Z.uniformsList=null,ue}function Eu(P,V,tt,Z,Q){const wt=Vt.get(P),Lt=wt.currentProgram.id+","+Z+","+Q;let bt=wt.programVariants.get(Lt);return bt===void 0?(bt=Xs(P,V,tt),wt.programVariants.set(Lt,bt)):(wt.currentProgram=bt,wt.uniformsList=null,wt.outputColorSpace=Z,wt.toneMapping=Q),bt}function Zl(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=pr.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function jl(P,V){const tt=Vt.get(P);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function Au(P,V,tt,Z,Q){V.isScene!==!0&&(V=qe),qt.resetTextureUnits();const wt=V.fog,Lt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,bt=O===null?E.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:pe.workingColorSpace,Ct=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ut=U.get(Z.envMap||Lt,Ct),ne=Z.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ue=!!tt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),It=!!tt.morphAttributes.position,fe=!!tt.morphAttributes.normal,Ke=!!tt.morphAttributes.color;let Ne=0;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ne=E.toneMapping);const Le=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ui=Le!==void 0?Le.length:0,Ft=Vt.get(Z),yi=T.state.lights;if(Wt===!0&&(Kt===!0||P!==z)){const Ve=P===z&&Z.id===G;st.setState(Z,P,Ve)}let be=!1,Xn=!1;Z.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==yi.state.version||Q.isBatchedMesh&&Ft.batching===!1||!Q.isBatchedMesh&&Ft.batching===!0||Q.isBatchedMesh&&Ft.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ft.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ft.instancing===!1||!Q.isInstancedMesh&&Ft.instancing===!0||Q.isSkinnedMesh&&Ft.skinning===!1||!Q.isSkinnedMesh&&Ft.skinning===!0||Q.isInstancedMesh&&Ft.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ft.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ft.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ft.instancingMorph===!1&&Q.morphTexture!==null||Ft.envMap!==Ut||Z.fog===!0&&Ft.fog!==wt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==st.numPlanes||Ft.numIntersection!==st.numIntersection)||Ft.vertexAlphas!==ne||Ft.vertexTangents!==ue||Ft.morphTargets!==It||Ft.morphNormals!==fe||Ft.morphColors!==Ke||Ft.morphTargetsCount!==ui||Ft.numLightProbeGrids!==Kl(T.state.lightProbeGridArray)?be=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==Ne)&&(Xn=!0):(be=!0,Ft.__version=Z.version);let fi=Ft.currentProgram;(be===!0||Xn===!0)&&(fi=Xn===!0?Eu(Z,V,Q,bt,Ne):Xs(Z,V,Q),C&&Z.isNodeMaterial&&C.onUpdateProgram(Z,fi,Ft));let Pa=!1,wn=!1,qn=!1;const ve=fi.getUniforms(),li=Ft.uniforms;if(vt.useProgram(fi.program)&&(Pa=!0,wn=!0,qn=!0),Z.id!==G&&(G=Z.id,wn=!0),Pa||z!==P){vt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ve.setValue(X,"projectionMatrix",P.projectionMatrix),ve.setValue(X,"viewMatrix",P.matrixWorldInverse);const si=ve.map.cameraPosition;si!==void 0&&si.setValue(X,ie.setFromMatrixPosition(P.matrixWorld)),Re.logarithmicDepthBuffer&&ve.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ve.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),z!==P&&(z=P,wn=!0,qn=!0)}if(Ft.needsLights&&(yi.state.sunShadowMap.length>0&&ve.setValue(X,"sunShadowMap",yi.state.sunShadowMap,qt),yi.state.directionalShadowMap.length>0&&ve.setValue(X,"directionalShadowMap",yi.state.directionalShadowMap,qt),yi.state.spotShadowMap.length>0&&ve.setValue(X,"spotShadowMap",yi.state.spotShadowMap,qt),yi.state.pointShadowMap.length>0&&ve.setValue(X,"pointShadowMap",yi.state.pointShadowMap,qt)),Q.isSkinnedMesh){ve.setOptional(X,Q,"bindMatrix"),ve.setOptional(X,Q,"bindMatrixInverse");const Ve=Q.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),ve.setValue(X,"boneTexture",Ve.boneTexture,qt))}Q.isBatchedMesh&&(ve.setOptional(X,Q,"batchingTexture"),ve.setValue(X,"batchingTexture",Q._matricesTexture,qt),ve.setOptional(X,Q,"batchingIdTexture"),ve.setValue(X,"batchingIdTexture",Q._indirectTexture,qt),ve.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ve.setValue(X,"batchingColorTexture",Q._colorsTexture,qt));const Oi=tt.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&at.update(Q,tt,fi),(wn||Ft.receiveShadow!==Q.receiveShadow)&&(Ft.receiveShadow=Q.receiveShadow,ve.setValue(X,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(li.envMapIntensity.value=V.environmentIntensity),li.dfgLUT!==void 0&&(li.dfgLUT.value=b1()),wn){if(ve.setValue(X,"toneMappingExposure",E.toneMappingExposure),Ft.needsLights&&Ru(li,qn),wt&&Z.fog===!0&&yt.refreshFogUniforms(li,wt),yt.refreshMaterialUniforms(li,Z,ct,lt,T.state.transmissionRenderTarget[P.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){const Ve=M;let si=0;for(const sn of T.state.lightProbeGridArray)sn.texture!==null&&(Ve.textures[si]=sn.texture,Ve.min[si]=sn.boundingBox.min,Ve.max[si]=sn.boundingBox.max,Ve.resolution[si]=sn.resolution,si++);for(const sn in Ve)Ve[sn].length=si;li.probesSH.value=Ve.textures,li.probesMin.value=Ve.min,li.probesMax.value=Ve.max,li.probesResolution.value=Ve.resolution}pr.upload(X,Zl(Ft),li,qt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(pr.upload(X,Zl(Ft),li,qt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ve.setValue(X,"center",Q.center),ve.setValue(X,"modelViewMatrix",Q.modelViewMatrix),ve.setValue(X,"normalMatrix",Q.normalMatrix),ve.setValue(X,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){const Ve=Z.uniformsGroups;for(let si=0,sn=Ve.length;si<sn;si++){const Ql=Ve[si];Dt.update(Ql,fi),Dt.bind(Ql,fi)}}return fi}function Ru(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.sunLights.needsUpdate=V,P.sunLightShadows.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function Cu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(P,V,tt){const Z=Vt.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Vt.get(P.texture).__webglTexture=V,Vt.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:tt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){const tt=Vt.get(P);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(P,V=0,tt=0){O=P,B=V,k=tt;let Z=null,Q=!1,wt=!1;if(P){const bt=Vt.get(P);if(bt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(X.FRAMEBUFFER,bt.__webglFramebuffer),q.copy(P.viewport),J.copy(P.scissor),it=P.scissorTest,vt.viewport(q),vt.scissor(J),vt.setScissorTest(it),G=-1;return}else if(bt.__webglFramebuffer===void 0)qt.setupRenderTarget(P);else if(bt.__hasExternalTextures)qt.rebindTextures(P,Vt.get(P.texture).__webglTexture,Vt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ne=P.depthTexture;if(bt.__boundDepthTexture!==ne){if(ne!==null&&Vt.has(ne)&&(P.width!==ne.image.width||P.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(P)}}const Ct=P.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(wt=!0);const Ut=Vt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ut[V])?Z=Ut[V][tt]:Z=Ut[V],Q=!0):P.samples>0&&qt.useMultisampledRTT(P)===!1?Z=Vt.get(P).__webglMultisampledFramebuffer:Array.isArray(Ut)?Z=Ut[tt]:Z=Ut,q.copy(P.viewport),J.copy(P.scissor),it=P.scissorTest}else q.copy(ht).multiplyScalar(ct).floor(),J.copy(Rt).multiplyScalar(ct).floor(),it=Nt;if(tt!==0&&(Z=N),vt.bindFramebuffer(X.FRAMEBUFFER,Z)&&vt.drawBuffers(P,Z),vt.viewport(q),vt.scissor(J),vt.setScissorTest(it),Q){const bt=Vt.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,tt)}else if(wt){const bt=V;for(let Ct=0;Ct<P.textures.length;Ct++){const Ut=Vt.get(P.textures[Ct]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ct,Ut.__webglTexture,tt,bt)}}else if(P!==null&&tt!==0){const bt=Vt.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,bt.__webglTexture,tt)}G=-1};function Jl(P){const V=Vt.get(P);return(V.__readFormat!==P.format||V.__readType!==P.type)&&(V.__readFormat=P.format,V.__readType=P.type,V.__formatReadable=Re.textureFormatReadable(P.format),V.__typeReadable=Re.textureTypeReadable(P.type)),V}this.readRenderTargetPixels=function(P,V,tt,Z,Q,wt,Lt,bt=0){if(!(P&&P.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Vt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){vt.bindFramebuffer(X.FRAMEBUFFER,Ct);try{const Ut=P.textures[bt],ne=Ut.format,ue=Ut.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);const It=Jl(Ut);if(It.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-Z&&tt>=0&&tt<=P.height-Q&&X.readPixels(V,tt,Z,Q,pt.convert(ne),pt.convert(ue),wt)}finally{const Ut=O!==null?Vt.get(O).__webglFramebuffer:null;vt.bindFramebuffer(X.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(P,V,tt,Z,Q,wt,Lt,bt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Vt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ct=Ct[Lt],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(V>=0&&V<=P.width-Z&&tt>=0&&tt<=P.height-Q){vt.bindFramebuffer(X.FRAMEBUFFER,Ct);const Ut=P.textures[bt],ne=Ut.format,ue=Ut.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);const It=Jl(Ut);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const fe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,fe),X.bufferData(X.PIXEL_PACK_BUFFER,wt.byteLength,X.STREAM_READ),X.readPixels(V,tt,Z,Q,pt.convert(ne),pt.convert(ue),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Ke=O!==null?Vt.get(O).__webglFramebuffer:null;vt.bindFramebuffer(X.FRAMEBUFFER,Ke);const Ne=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Iu(X,Ne,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,fe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,wt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(fe),X.deleteSync(Ne),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,tt=0){const Z=Math.pow(2,-tt),Q=Math.floor(P.image.width*Z),wt=Math.floor(P.image.height*Z),Lt=V!==null?V.x:0,bt=V!==null?V.y:0;qt.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,tt,0,0,Lt,bt,Q,wt),vt.unbindTexture()},this.copyTextureToTexture=function(P,V,tt=null,Z=null,Q=0,wt=0){let Lt,bt,Ct,Ut,ne,ue,It,fe,Ke;const Ne=P.isCompressedTexture?P.mipmaps[wt]:P.image;if(tt!==null)Lt=tt.max.x-tt.min.x,bt=tt.max.y-tt.min.y,Ct=tt.isBox3?tt.max.z-tt.min.z:1,Ut=tt.min.x,ne=tt.min.y,ue=tt.isBox3?tt.min.z:0;else{const ve=Math.pow(2,-Q);Lt=Math.floor(Ne.width*ve),bt=Math.floor(Ne.height*ve),P.isDataArrayTexture?Ct=Ne.depth:P.isData3DTexture?Ct=Math.floor(Ne.depth*ve):Ct=1,Ut=0,ne=0,ue=0}Z!==null?(It=Z.x,fe=Z.y,Ke=Z.z):(It=0,fe=0,Ke=0);const Le=pt.convert(V.format),ui=pt.convert(V.type);let Ft;V.isData3DTexture?(qt.setTexture3D(V,0),Ft=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(qt.setTexture2DArray(V,0),Ft=X.TEXTURE_2D_ARRAY):(qt.setTexture2D(V,0),Ft=X.TEXTURE_2D),vt.activeTexture(X.TEXTURE0),vt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),vt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),vt.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);const yi=vt.getParameter(X.UNPACK_ROW_LENGTH),be=vt.getParameter(X.UNPACK_IMAGE_HEIGHT),Xn=vt.getParameter(X.UNPACK_SKIP_PIXELS),fi=vt.getParameter(X.UNPACK_SKIP_ROWS),Pa=vt.getParameter(X.UNPACK_SKIP_IMAGES);vt.pixelStorei(X.UNPACK_ROW_LENGTH,Ne.width),vt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ne.height),vt.pixelStorei(X.UNPACK_SKIP_PIXELS,Ut),vt.pixelStorei(X.UNPACK_SKIP_ROWS,ne),vt.pixelStorei(X.UNPACK_SKIP_IMAGES,ue);const wn=P.isDataArrayTexture||P.isData3DTexture,qn=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const ve=Vt.get(P),li=Vt.get(V),Oi=Vt.get(ve.__renderTarget),Ve=Vt.get(li.__renderTarget);vt.bindFramebuffer(X.READ_FRAMEBUFFER,Oi.__webglFramebuffer),vt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let si=0;si<Ct;si++)wn&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Vt.get(P).__webglTexture,Q,ue+si),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Vt.get(V).__webglTexture,wt,Ke+si)),X.blitFramebuffer(Ut,ne,Ut+Lt,ne+bt,It,fe,It+Lt,fe+bt,X.DEPTH_BUFFER_BIT,X.NEAREST);vt.bindFramebuffer(X.READ_FRAMEBUFFER,null),vt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||Vt.has(P)){const ve=Vt.get(P),li=Vt.get(V);vt.bindFramebuffer(X.READ_FRAMEBUFFER,A),vt.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let Oi=0;Oi<Ct;Oi++)wn?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ve.__webglTexture,Q,ue+Oi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ve.__webglTexture,Q),qn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,li.__webglTexture,wt,Ke+Oi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,li.__webglTexture,wt),Q!==0?X.blitFramebuffer(Ut,ne,Ut+Lt,ne+bt,It,fe,It+Lt,fe+bt,X.COLOR_BUFFER_BIT,X.NEAREST):qn?X.copyTexSubImage3D(Ft,wt,It,fe,Ke+Oi,Ut,ne,Lt,bt):X.copyTexSubImage2D(Ft,wt,It,fe,Ut,ne,Lt,bt);vt.bindFramebuffer(X.READ_FRAMEBUFFER,null),vt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else qn?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Ft,wt,It,fe,Ke,Lt,bt,Ct,Le,ui,Ne.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(Ft,wt,It,fe,Ke,Lt,bt,Ct,Le,Ne.data):X.texSubImage3D(Ft,wt,It,fe,Ke,Lt,bt,Ct,Le,ui,Ne):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,wt,It,fe,Lt,bt,Le,ui,Ne.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,wt,It,fe,Ne.width,Ne.height,Le,Ne.data):X.texSubImage2D(X.TEXTURE_2D,wt,It,fe,Lt,bt,Le,ui,Ne);vt.pixelStorei(X.UNPACK_ROW_LENGTH,yi),vt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,be),vt.pixelStorei(X.UNPACK_SKIP_PIXELS,Xn),vt.pixelStorei(X.UNPACK_SKIP_ROWS,fi),vt.pixelStorei(X.UNPACK_SKIP_IMAGES,Pa),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&X.generateMipmap(Ft),vt.unbindTexture()},this.initRenderTarget=function(P){Vt.get(P).__webglFramebuffer===void 0&&qt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?qt.setTextureCube(P,0):P.isData3DTexture?qt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?qt.setTexture2DArray(P,0):qt.setTexture2D(P,0),vt.unbindTexture()},this.resetState=function(){B=0,k=0,O=null,vt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const lh=["spruce","aspen"],ch=["spruce","aspen","stump","raccoon-n","fox-n","raccoon","fox","crow","rat","rabbit","mantle","mantle-n","branch","branch-n","bark","bark-n","stone","stone-n","sky","fir","sedge","prairie","moss","soil","cedar","feathers","down","willow","weed","fern"],hh=["spruce","aspen","bole","stump","raccoon","fox","crow","rat","rabbit","juvenile","owl","stone","branch","willow","weed","fern"],va=s=>window.fieldFiles?.[s]??"./field/"+s;async function w1(s){return T1(await(await fetch(va(s+".bin"))).arrayBuffer())}function T1(s){const t=new DataView(s),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=t.getFloat32(8,!0),a=new Float32Array(e*3),r=new Float32Array(e*3),o=new Float32Array(e*2);for(let d=0;d<e;d++){const u=12+d*14;for(let f=0;f<3;f++)a[d*3+f]=t.getInt16(u+f*2,!0)*n/32767,r[d*3+f]=t.getInt8(u+6+f)/127;for(let f=0;f<2;f++)o[d*2+f]=t.getUint16(u+10+f*2,!0)/65535}const c=12+14*e,l=e>65535?new Uint32Array(s.slice(c),0,i):new Uint16Array(s,c,i),h=new oi;return h.setAttribute("position",new Xe(a,3)),h.setAttribute("normal",new Xe(r,3)),h.setAttribute("uv",new Xe(o,2)),h.setIndex(new Xe(l,1)),h}async function E1(s){const t={},e={},i={},n=new wf;let a=0;const r=()=>s(++a/(ch.length+hh.length+lh.length));return await Promise.all([...lh.map(async o=>{const c=await fetch(va(o+"-tips.bin"));t[o]=new Float32Array(await c.arrayBuffer()),r()}),...ch.map(async o=>{const c=await n.loadAsync(va(o+".webp"));c.flipY=!1,c.wrapS=1e3,o!=="sky"&&(c.wrapT=1e3),!o.endsWith("-n")&&o!=="sky"&&o!=="down"&&(c.colorSpace=bi),c.anisotropy=o==="mantle"?8:4,e[o]=c,r()}),...hh.map(async o=>{i[o]=await w1(o),r()})]),{maps:e,meshes:i,tips:t}}const Ht=Math.PI*2,A1=Math.PI/180,j=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),rt=(s,t,e)=>s+(t-s)*e,$o=s=>s*s*(3-2*s),b=(s,t,e)=>$o(j((e-s)/(t-s))),oe=(s,t,e,i)=>rt(s,t,1-Math.exp(-e*i)),Yt=s=>s-Ht*Math.floor((s+Math.PI)/Ht),Cd=s=>Math.round(360+s*180/Math.PI)%360,Aa=s=>["N","NE","E","SE","S","SW","W","NW"][Math.round(Cd(s)/45)%8],$e=s=>({x:Math.sin(s),z:-Math.cos(s)}),Gt=(s,t)=>Math.atan2(t.x-s.x,s.z-t.z),At=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z),Qe=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z);function Me(s){let t=s;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Pe(s,t){const e=Math.floor(s),i=Math.floor(t),n=(r,o)=>{let c=Math.imul(r,1588635695)^Math.imul(o,1117695901);return c=Math.imul(c^c>>>15,2246822519),((c^c>>>13)>>>0)/2147483648-1},a=$o(s-e);return rt(rt(n(e,i),n(e+1,i),a),rt(n(e,i+1),n(e+1,i+1),a),$o(t-i))}const ca=s=>{const t=Math.floor((s+24)%24*60+1e-4);return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},R1=13.34,_l=8.64,C1=17.76,Pd=13.65,Ld=7.48,jt=(s,t,e,i,n)=>b(t,e,s)*(1-b(i,n,s));function Ml(s,t=!1){return t?4.78+s-.49*b(.1,1.72,s)+.53*b(2.23,3.86,s):s}function Eo(s){let t=0,e=Pd;for(let i=0;i<22;i++){const n=(t+e)/2;Ml(n,!0)<s?t=n:e=n}return(t+e)/2}const In=[[-1,1,-1],[-3,-1,.79],[1,3,1.83],[3,6,2.13],[-6,-3,3.29],[6,10,3.48],[10,14,4.33],[14,18,4.52],[18,22,4.67],[-10,-6,5.88],[-14,-10,7.45]],dh=[[In[1][2],.33],[In[2][2],.41],[In[3][2],.39],[In[4][2],.49],[In[7][2],.71],[In[9][2],.57],[6.21,.38],[In[10][2],.88]];function Dd(s,t=!1){const e=jt(s,.45,.73,.82,1.18)+.61*jt(s,1.54,1.81,1.85,2.01)+.82*jt(s,1.97,2.11,2.16,2.59),i=jt(s,2.93,3.32,3.46,4.03),n=jt(s,4.16,4.56,4.69,5.35),a=jt(s,5.47,5.94,6.01,6.16)+.77*jt(s,6.08,6.29,6.37,6.94),r=jt(s,7.02,7.61,7.83,8.36),o=.12*e+.36*i+.51*n+.73*a+r,c=b(7.44,8.91,s),l=jt(s,8.33,8.79,8.88,9.61)+.63*jt(s,9.83,10.14,10.24,10.76),h=b(8.48,9.37,s),d=b(9.92,10.96,s),u=jt(s,11.17,11.49,11.61,11.91)+.47*jt(s,11.88,12.06,12.12,12.52)+.76*jt(s,14.55,14.84,14.93,15.34),f=jt(s,11.07,11.54,11.71,12.39)+.44*jt(s,14.44,14.91,15.02,15.87),p=Math.sin((t?4.73:4.18)*s+.37*Math.sin(2.32*s))+.22*Math.cos(9.1*s+.34),v=(Math.sin(33*s+.6)+.41*Math.sin(52*s))*(o+.71*l+.22*f),g=.13*b(.55,.81,s)+.14*b(1.76,2.16,s)+.18*b(3.12,3.36,s)+.19*b(4.35,4.58,s)+.21*b(5.76,6.21,s)+.15*b(7.14,7.53,s),m=.032*b(3.12,3.51,s)+.059*b(4.26,4.73,s)+.15*b(5.61,6.44,s)+.188*b(7.06,7.52,s),x=.051*i+.109*n+.179*a+.297*r,y=m+x+.008*v*b(2.86,3.38,s),M=b(Ld,8.48,s);return{t:s,tick:e,breach:g,shoulder:i,brace:n,strain:a,thrust:r,effort:o,roll:c,scramble:l,rest:h,settle:d,peep:u,tryLift:f,breath:p,quiver:v,open:y,release:M}}const ha=216;function bl(s){return 45+Math.sin(s*.035+.42)*18+Math.sin(s*.088-.73)*4+Math.sin(s*.016)*12}function zi(s,t){const e=bl(t),i=6.4+2.9*Math.cos(t*.06)+30*Math.exp(-((t+102)**2)/1440)+8*Math.exp(-((t-85)**2)/1511);return Math.abs(s-e)-i+Pe(s*.1,t*.1)*1.65+Pe(s*.34,t*.34)*.31}function Fi(s,t){const e=Math.sqrt(s*s+t*t),i=zi(s,t),n=Pe(s*.024+7,t*.024+9),a=2.7+1.9*Pe(s*.012+12,t*.012-2)+.86*n+.21*Pe(s*.056,t*.056)+.04*Pe(s*.19,t*.19),r=Math.max(.57,a)+b(58,231,e)*(6+6*Pe(s*.009,t*.009+34)),o=3.4*Math.exp(-(s*s/790+(t-5)**2/340)),c=1-.71*Math.exp(-(((s+.162*t)/97)**2)),l=b(203,451,e)*(55+37*Pe(s*.005,t*.005)+17*n+6*Pe(s*.055,t*.055))*c;return rt(Math.max(-2.4,i*.16),r+o,b(.4,26,i))+l}const De=(s,t)=>Math.max(0,Fi(s,t)),Zi=(s,t,e=0)=>({x:s,y:De(s,t)+e,z:t}),vi=(s,t,e,i,n,a="post")=>({...Zi(s,t,e),name:i,angle:n,kind:a}),Ot=vi(0,0,5.8,"Nest tree",0,"nest"),se=[Ot,vi(-14,-30,1.77,"North fence",.42),vi(13,-46,2.9,"River snag",.72,"snag"),vi(-56,-16,3.55,"Old pine",1.42,"snag"),vi(-53,14,1.72,"South fence",1.55),vi(-12,42,2.95,"Grove edge",2.63,"snag"),vi(25,29,1.82,"Marsh post",-2.47),vi(76,-15,4.2,"East bank",-1.07,"snag"),vi(102,-93,3.8,"Oxbow",-1,"snag"),vi(-41,-90,4.3,"Aspen rise",.41,"snag"),vi(-93,-67,1.9,"West gate",1.12),vi(-105,84,3.59,"Upper meadow",2.71,"snag"),vi(73,104,2.93,"Sand bar",-.73,"snag"),vi(-31,134,2.59,"South saddle",2.33,"snag"),vi(125,27,1.91,"High pass",-.8),vi(-4,-152,3.7,"North ridge",.24,"snag")],hi={x:-.815,z:.088,y:Ot.y+.17},Ls={x:-.61,z:.289,y:hi.y-.041},Ko={x:-1.37,y:Ot.y+.543,z:.467},Gr=[[{x:-.681,y:Ot.y+.215,z:-.234},{x:-1.19,y:Ot.y+1.59,z:-1.93}],[{x:-.957,y:Ot.y+.174,z:.456},{x:-.59,y:Ot.y+1.16,z:-1.37}]],Sl=s=>({x:s.x-Math.cos(s.angle)*1.33,z:s.z-Math.sin(s.angle)*1.33});function Hr(s,t){return At({x:s,z:t},Ot)<16?"Nest tree":Math.abs(zi(s,t))<8?"Reed beds":zi(s,t)<0?t<-52?"Oxbow":"River bend":t<-112?"North ridge":t>84?"Upper meadow":s>50?"East bank":s<-64?"Pine hollow":"West meadow"}function Bn(s,t){const e=Pe(15+s*.018,t*.018)+.34*Pe(s*.05,t*.05-55),i=b(14,93,Math.hypot(s,t));return j(b(-.15,.57,e)*i+.78*b(137,200,Math.hypot(s,t))+.22*b(19,1,Math.abs(zi(s,t)))*i)}function wl(s,t){return(.19+.24*b(-.6,.8,Pe(s*.14,t*.14))+.11*Pe(s*.46,t*.46))*(1-.54*Bn(s,t))}function P1(){const s=Me(9411),t=[],e=(i,n,a,r=!0)=>{t.push({...Zi(i,n,-.23),height:a,radius:a*.0125,seed:Math.floor(s()*1e8),live:r})};for(let i=0;i<4900;i++){const n=(s()-.5)*492,a=(s()-.5)*492;zi(n,a)<.7||s()>.012+Bn(n,a)*.57||Math.abs(n)<15&&a<12&&a>-73||Math.hypot(n,a)<16||se.some(r=>At({x:n,z:a},r)<7)||t.some(r=>At(r,{x:n,z:a})<3.05)||e(n,a,4.5+s()*11+Bn(n,a)*5.4,s()>.05)}for(const[i,n,a]of[[-5,5,14],[6,9,17],[9,12,14],[-9,-8,12],[-16,-13,16],[-12,-10,9],[16,-13,8],[18,-15,14],[22,-19,9],[-21,-4,11],[25,-4,12],[-5,12,19],[3,14,10]])e(i,n,a);return t}const Bs=P1();function L1(){const s=[],t=new Map;for(const e of Bs){if(e.live||e.height<7||Math.hypot(e.x,e.z)>180)continue;const i=Math.atan2(-e.z,-e.x),n=Bs.filter(l=>l!==e&&At(l,e)<12);let a=-1,r=i;for(let l=0;l<12;l++){const h=i+l*Math.PI/6,d=Math.cos(h),u=Math.sin(h),f={x:e.x+d*2.4,z:e.z+u*2.4},v=n.reduce((g,m)=>Math.min(g,At(m,f)-m.radius),5)+.44*Math.cos(i-h);v>a&&(a=v,r=h)}const o=Hr(e.x,e.z),c=(t.get(o)??0)+1;t.set(o,c),s.push({x:e.x+1.33*Math.cos(r),z:e.z+1.33*Math.sin(r),y:e.y+e.height*(.532+e.seed%9*.005),angle:Math.atan2(Math.sin(r),Math.cos(r)),name:o+" · dead limb "+c,kind:"branch"})}return s}const Id=L1(),xa=[...se,...Id],D1={opening:17.6,hatch:C1,siblings:Pd,loss:21.45},I1={opening:[[1.17,"call",.81],[4.13,"answer",.77],[6.54,"twig",.4],[8.43,"pip",.81],[9.35,"shell",.37],[11.74,"pip",1],[14.57,"rustle",1.1]],hatch:[[.63,"pip",.69],...dh.map(([s,t])=>[s,"shell",t]),[8.19,"twig",.19],[9.26,"rustle",.23],[11.42,"hatchling",.58],[14.79,"hatchling",.52]],siblings:[[.31,"pip",.42],...dh.slice(-3).map(([s,t])=>[Eo(s),"shell",t*.91]),[Eo(8.37),"twig",.21],[Eo(11.42),"hatchling",.59],[9.16,"hatchling",.72],[12.13,"feeding",.38]],loss:[[.41,"call",.69],[2.78,"answer",.78],[5.02,"takeoff",.9],[5.29,"flap",.9],[5.63,"flap",.79],[5.95,"flap",.62],[6.27,"flap",.48],[8.32,"flap",.35],[8.65,"flap",.29],[10.92,"report",1],[12.65,"splash",.23]]},Fd=5.14,Tl=10.92;function mn(s){const t=Gr[0][0],e=Math.max(0,s-Fd),i=Math.max(0,s-Tl),n=8.83*e-1.92*(1-Math.exp(-e*2.52))-.83*i*i,a=.604-.118*b(1.6,4.22,e),r=$e(.59),o=4.73*b(1.17,6.98,e),c=1.06*Math.sin(e*.86),l=3.13*e-.265*Math.sin(e*1.77)+.754,h=(1-b(1.35,1.96,e)+b(2.58,3.06,e)-b(3.53,4.1,e))*(1-b(0,.23,i)),d=.287*(1-Math.exp(-e*8))-.69*Math.sin(Math.min(Math.PI,e*1.84))+.4*b(1,3.45,e)+.095*c,u=4.21*i*i;return{x:t.x+r.x*n-o,y:t.y+.25+d-.033*h*Math.cos(Ht*l)*b(0,.22,e)-u,z:t.z+r.z*n-.61*o,heading:a,phase:l,beat:h}}function F1(s,t,e=0){const i=mn(t),n=t-Fd,a=t-Tl,r=b(-.15,.22,n),o=b(0,.69,a),c=b(-.72,-.21,n)*(1-b(-.21,.11,n));return s.mode=n>=0?"air":"perch",s.x=i.x,s.z=i.z,s.y=i.y-.022*c,s.heading=i.heading,s.pitch=-.347*Math.sin(Math.PI*j(n/1.75))-1.24*o+.13*r,s.bank=r*.17*Math.sin(n*1.53)-1.98*b(.1,1.16,a),s.spread=r*(1-.405*o),s.feet=1-b(.04,.56,n),s.beating=i.beat*(1-b(0,.2,a)),s.phase=i.phase%1,{bearing:i.heading-.23*(1-r),stance:i.heading,pitch:rt(-.24,-.12,r)-.94*o,call:e,listening:!1,settle:.42*c,bow:.32*c,eyelids:b(.11,.38,a),looseWing:o}}const da=(()=>{const s=mn(Tl),t=s.x-10,e=s.z+5.3;return{x:t,y:De(t,e),z:e}})(),Nd={...hi,y:hi.y-.057};function N1(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new oi;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in a){const d=uh(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][u]);const p=uh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function uh(s){let t,e,i,n=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new Xe(r,e,i);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){const v=h.getComponent(u,p);o.setComponent(u+d,p,v)}}else r.set(h.array,c);c+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const F=(s=0,t=0,e=0)=>new $(s,t,e),me=s=>F(s.x,s.y,s.z);function Bi(s){const t=N1(s);if(!t)throw Error("Incompatible vertex layouts");for(const e of s)e.dispose();return t}function ce(s,t,e=!0){const i=new Ie(s,t);return i.castShadow=e,i.receiveShadow=!0,i}function Pi(s,t,e=.6,i=16777215){const n=new Ge({map:s,color:i,roughness:.88});return t&&(n.normalMap=t,n.normalScale.setScalar(e)),n}class Te{pos=[];uv=[];faces=[];col=[];normals=[];add(t,e,i,n,a){return this.pos.push(t,e,i),this.uv.push(n,a),this.pos.length/3-1}quad(t,e,i,n,a=!1){a?this.faces.push(t,i,e,t,n,i):this.faces.push(t,e,i,t,i,n)}finish(){const t=new oi;return t.setAttribute("position",new ze(this.pos,3)),this.uv.length&&t.setAttribute("uv",new ze(this.uv,2)),this.col.length&&t.setAttribute("color",new ze(this.col,3)),t.setIndex(this.faces),this.normals.length?t.setAttribute("normal",new ze(this.normals,3)):t.computeVertexNormals(),t.computeBoundingSphere(),t}}function Ce(s,t,e,i=7,n=1,a=.065){const r=new Te;let o=F(0,0,1),c=0;for(let l=0;l<s.length;l++){const h=s[l];l&&(c+=h.distanceTo(s[l-1]));const d=s[Math.min(l+1,s.length-1)].clone().sub(s[Math.max(0,l-1)]).normalize();Math.abs(o.dot(d))>.995&&(o=F(1,0,0));const u=d.clone().cross(o).normalize();o=u.clone().cross(d).normalize();const f=rt(t,e,l/(s.length-1));for(let p=0;p<=i;p++){const v=Ht*p/i,g=f*(1+a*(Math.sin(v*3+l*.4)+.5*Math.cos(v*5+l*2))),m=h.clone().addScaledVector(o,g*Math.cos(v)).addScaledVector(u,g*Math.sin(v)),x=r.add(m.x,m.y,m.z,p/i*n,c/(Ht*t)*n);l&&p&&r.quad(x-i-2,x-i-1,x,x-1)}}return r.finish()}function Rr(s,t,e,i=!1){const n=new Ps(s,t,e.length);return e.forEach((a,r)=>n.setMatrixAt(r,a)),n.castShadow=i,n.receiveShadow=!0,n.computeBoundingSphere(),n}const ya=(s,t=0,e=1,i=e,n=e)=>new kt().makeRotationY(t).scale(F(e,i,n)).setPosition(s.x,s.y,s.z);function jn(s,t,e=0){const i=new Te;for(const[n,[a,r,o,c=0]]of s.entries())for(let l=0;l<=48;l++){const h=l/48,d=Ht*h,u=e*(.58*Math.sin(d*12+a*16)+.21*Math.sin(d*7-a*28)+.21*Math.sin(d*21+a*33)),f=e*Math.sin(5*d+a*31)*.58,p=i.add((r+u)*Math.sin(d),a+f,c+(o+u)*Math.cos(d),h,a);n&&l&&i.quad(p-50,p-49,p,p-1)}return ce(i.finish(),t,!1)}function Ss(s,t=!1){const e=new Ge({color:s,roughness:.891,side:2});return e.onBeforeCompile=i=>{i.vertexShader=`varying vec3 fabric;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fabric=position;`),i.fragmentShader=`varying vec3 fabric;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=fabric.xy+fabric.z*vec2(.6,.25);
    float weave=.032*sin(720.*p.x)*sin(620.*p.y)+.035*sin(850.*p.y);
    float fibre=fract(sin(dot(floor(p*490.),vec2(19.73,39.871)))*8344.044);
    diffuseColor.rgb*=.77+.25*fibre+weave+.065*sin(128.*p.y+2.1*sin(36.*p.x));
    `)},t&&(e.roughness=.74),e}function Wi(s,t,e,i,n){const a=ce(new Vn(1,34,24).scale(e,i,n),s,!1);return a.position.copy(t),a}function U1(){const s=new ke,t=new ke,e=Ss(4604720),i=Ss(2498325),n=Ss(14505753,!0),a=Ss(3484707),r=Ss(2631195),o=Ss(10052419);for(const u of[-1,1]){const f=jn([[.106,.093,.073],[.26,.078,.082],[.41,.076,.087],[.53,.097,.093,-.033],[.63,.092,.094,-.029],[.79,.112,.118],[1,.113,.133]],e,.008);f.position.x=u*.118,f.rotation.z=u*.043,f.position.z=u*.067,s.add(f,Wi(a,F(u*.132,.079,u*.067-.054),.094,.077,.155));const p=jn([[0,.061,.069],[.06,.077,.077],[.17,.072,.083],[.28,.083,.086],[.34,.072,.077],[.44,.085,.092],[.56,.091,.106],[.608,.072,.087],[.631,.031,.041]],e,.009);p.rotation.set(-.251,.2*u,.087*u),p.position.set(.279*u,.854,-.025),s.add(p,Wi(a,F(u*.279,.79,-.038),.056,.124,.073));const v=Wi(i,F(.143*u,1.073,.134),.088,.069,.024);v.rotation.y=.47*u,s.add(v)}s.add(jn([[.88,.208,.132],[.956,.22,.13],[1.09,.21,.145],[1.25,.224,.142],[1.37,.238,.148],[1.435,.23,.122],[1.488,.16,.116],[1.499,.117,.097]],n,.0058)),s.add(jn([[1.41,.2,.137,.019],[1.446,.181,.145,.021],[1.503,.145,.134,.016],[1.565,.141,.112,.016],[1.567,.084,.092]],r,.0059)),s.add(jn([[1.465,.213,.139],[1.493,.169,.144],[1.511,.15,.124]],e,.006));for(const u of[-1,1]){const f=[F(.09*u,.96,.135),F(.112*u,1.16,.132),F(.153*u,1.298,.116),F(.144*u,1.428,.097),F(.136*u,1.488,.04)];s.add(ce(Ce(f,.021,.027,10),i,!1)),s.add(Wi(e,F(.207*u,1.39,-.008),.092,.105,.132))}t.position.set(-.014,1.527,-.036),t.add(Wi(o,F(0,.102,0),.092,.133,.107),Wi(r,F(0,.123,.035),.093,.117,.087),Wi(i,F(0,.039,-.058),.088,.074,.068));for(const u of[-1,1])t.add(Wi(o,F(.091*u,.093,.012),.016,.034,.019));const c=jn([[.145,.104,.119],[.168,.106,.126],[.209,.104,.122],[.235,.079,.105],[.253,.037,.058],[.254,.001,.002]],n,.0011),l=Wi(i,F(0,.154,-.125),.102,.008,.088),h=Wi(n,F(0,.159,-.124),.101,.0066,.087),d=jn([[.134,.103,.121],[.145,.108,.123],[.16,.106,.121]],i);t.add(c,l,h,d,Wi(n,F(0,.255,0),.009,.005,.009));for(const u of[-1,1])t.add(ce(Ce([F(.086*u,.153,.068),F(.08*u,.208,.069),F(.064*u,.235,.059),F(.019*u,.252,.022),F(0,.253,0)],.0016,.0014,6),a,!1));return s.add(t),{body:s,head:t}}function k1(s){const t=new ke,e=new Te,i=a=>F(.243*(a-.5),.0039+.021*(a-.56)**2,.009*Math.sin(Math.PI*a));for(let a=0;a<=122;a++)for(let r=0;r<=8;r++){const o=a/122,c=r/4-1,l=.002+.998*Math.sqrt(1-b(.79,1,o)),h=b(.08,.33,o),d=c*(c>0?.018:.027)*l*h,u=Math.pow(.5+.5*Math.sin(71*o+Math.cos(o*53)),31)*.007,f=i(o),p=Math.abs(c)**4*u,v=e.add(f.x+Math.abs(d)*.77,f.y-c*c*.002+d*.07,f.z+d-Math.sign(c)*p,.25*(1.013+.974*r/8),.25*(.008+o*.984));a&&r&&e.quad(v-10,v-9,v,v-1)}t.add(ce(e.finish(),new Ge({map:s.maps.feathers,color:14140068,roughness:.51,side:2}),!1));const n=ce(Ce(Array.from({length:14},(a,r)=>i(r/13).add(F(0,1e-4,0))),.00166,25e-5,10),new Ge({color:11899746}),!1);return t.add(n),t}const fh=mn(12.645);function Ud(s){const t=j((s-12.58)/3.9);return F(fh.x+.052*Math.sin(2.5*t),.0015+.0013*Math.cos(7.8*s)+.37*(1-b(12.79,13.86,s))**1.37,fh.z+t*.452)}class z1{person=U1();feather;group=new ke;constructor(t){this.feather=k1(t),this.group.add(this.person.body,this.feather),this.person.body.position.copy(me(da))}update(t){const{body:e,head:i}=this.person;if(e.visible=t>=9.3&&t<11.04,this.feather.visible=t>=12.58&&t<16.48,e.visible){const n=Gt(da,mn(t));e.rotation.y=-1.44-.31*(n-1.44),i.rotation.set(.39+.047*Math.sin(t*2.14),-n-e.rotation.y,.088,"YXZ"),e.scale.y=1+.0026*Math.sin(t*2.6)}if(this.feather.visible){const n=1-b(12.81,13.86,t);this.feather.position.copy(Ud(t)),this.feather.rotation.set(-.018+.074*Math.sin(4.37*t)+.65*n,rt(.15,.37,b(13.48,16.74,t))+.03*Math.cos(4.31*t)+n*.53,.011*Math.sin(5.2*t)+.41*n*Math.cos(8.51*t),"YXZ")}}}const B1=s=>s==="rabbit"?6.42:2.92;function gi(s,t,e,i,n){return b(t,e,s)*b(n,i,s)}function kd({kind:s,start:t},e){const i=e-t;if(s==="rabbit"){const o=i>=4.25?2:i>=1.91?1:0,c=(i-[0,1.91,4.25][o])*[1.07,.91,1.01][o],l=gi(c,0,.44,.71,1.02),h=gi(c,.48,.73,.76,.96),d=gi(c,1.122,1.28,1.334,1.61);return{dip:l,pull:h,gulp:d,contact:gi(c,.27,.455,.657,.858),lift:gi(c,.79,1.13,1.35,1.79),gape:gi(c,.255,.467,.48,.614)+.53*gi(c,1,1.12,1.19,1.37),hold:1-b(5.64,6.29,i),portion:gi(c,.635,.777,1.05,1.27),eaten:(o+b(.68,1.19,c))/3,take:o}}const n=i*(s==="mouse"?1.08:1),a=gi(n,.92,1.14,1.178,1.39),r=gi(n,1.51,1.726,1.83,2.18);return{dip:gi(n,0,.474,.563,.979),pull:0,contact:gi(n,.29,.448,.59,.754),lift:gi(n,.717,1.061,1.882,2.595),gulp:.84*a+r,gape:gi(n,.334,.458,.561,.657)+.76*gi(n,.869,1.018,1.11,1.272)+.62*gi(n,1.411,1.621,1.76,1.94),hold:1-b(.519,.685,n),portion:0,eaten:.49*b(.915,1.293,n)+.125*b(1.234,1.572,n)+.385*b(1.53,1.958,n),take:0}}const Ra={mouse:.032,vole:.043,rabbit:.082},El=()=>({bank:0,pitch:0,beat:!1,tuck:!1,feet:!1,brake:!1}),as=.237,O1=1.37,Al=8.6,sr=9.81,G1=.318,H1=1.21;class Vr{x=Ot.x;y=Ot.y+as;z=Ot.z;perch=Ot;mode="perch";heading=0;bank=0;gamma=0;pitch=0;speed=0;vx=0;vy=0;vz=0;stamina=1;phase=.38;beating=0;flare=0;feet=1;spread=0;tuck=0;airTime=0;restTime=0;stall=0;dive=0;load=0;travel=0;high=0;lift=0;drag=0;alpha=0;launchBeat=0;get flying(){return this.mode==="air"}get agl(){return Math.max(0,this.y-De(this.x,this.z))}get groundSpeed(){return Math.hypot(this.vx,this.vz)}setDown(t,e){this.x=t.x,this.z=t.z,this.y=t.y+as,this.mode=e?"perch":"earth",this.perch=e,this.restTime=0,this.speed=this.vx=this.vy=this.vz=this.alpha=this.stall=this.drag=this.lift=0,this.bank=this.pitch=this.gamma=this.dive=0,this.feet=1,this.tuck=0,this.beating=0,this.flare=0}launch(t=this.heading,e){if(this.flying)return;this.heading=t;const i=!!this.perch&&e!==void 0&&e<-.3;this.speed=i?5.86:this.perch?6.58:5.32,this.gamma=i?j(e*.53,-.44,-.12):this.perch?.105:.53,this.vy=this.speed*Math.sin(this.gamma),this.phase=.69,this.stamina=Math.max(.075,this.stamina-.022),this.beating=i?0:1,this.launchBeat=i?0:this.perch?.54:1.36,this.airTime=0,this.mode="air",this.perch=null}step(t,e,i,n){if(!this.flying)return this.restTime+=t,this.spread=oe(this.spread,0,Al,t),this.stamina=j(this.stamina+t*.048),!1;this.airTime+=t,this.launchBeat=Math.max(0,this.launchBeat-t);const a=this.launchBeat>0,r=n?.flare??(e.brake?1:0),o=n?.tuck??(e.tuck&&!e.brake?1:0),c=(n?.beat??e.beat)||a,l=e.pitch,h=this.speed,d=O1+this.load+i.wet*.11,u=1-b(.24,1.6,this.agl),f=j(.59+.45*b(.045,.33,this.stamina)-.12*i.wet);this.tuck=oe(this.tuck,o,6.9,t),this.feet=oe(this.feet,(n?.feet??e.feet)||r>.58?1:0,14,t),this.flare=oe(this.flare,r,10,t),this.spread=oe(this.spread,1-this.tuck*.45,12,t);const p=c&&this.tuck<.45?f:0;this.beating=oe(this.beating,p,11,t);const v=this.phase;this.phase=(this.phase+t*(3.42+this.beating*.69+.43*this.flare))%1;const g=this.beating>.19&&v>.8&&this.phase<.2,m=(n?1.148:.935)-.32*this.flare,x=j(n?.bank??e.bank*m,-m,m);this.bank=oe(this.bank,x,this.tuck>.5?3.4:4.5,t);const y=Math.sin(this.bank),M=Math.cos(this.bank),w=.5+.5*Math.cos(this.phase*Ht),T=G1*(1-.53*this.tuck+.09*this.flare),_=.5*H1*h*h*T,S=n?.path??-.102+l*.515+.31*this.beating-.9*this.tuck+.28*this.flare,L=a?Math.max(S,this.airTime<.17?.24:.035):S,E=j(L-this.gamma,-.95,.87),D=d*(sr*Math.cos(this.gamma)+h*E*2.38)/Math.max(.51,M),C=d*this.beating*(4.12+w*2.85+2.8*this.flare),N=j((D-C)/Math.max(.25,_),-.32,1.63+.36*this.flare),A=j((D-C-_*1.7)/(d*sr));this.stall=oe(this.stall,A,6,t),this.alpha=oe(this.alpha,N*.184-.048,11,t),this.lift=_*N+C;const I=(.071+.016*this.tuck)*(1-.31*u),B=.048-.017*this.tuck+.014*i.wet+.017*this.feet;this.drag=_*(B+I*N**2+this.flare*(.46+.33*this.feet));const k=n?j(1-(h-n.speed)*.33,.12,1):1-.48*b(10,17,h),G=(d*this.beating*(3.48+w*2.16+1.96*j((7-h)/3))*(1-.85*this.flare)*k-this.drag)/d-sr*Math.sin(this.gamma),z=(this.lift*M/d-sr*Math.cos(this.gamma))/Math.max(h,3.2),q=this.lift*y/(d*Math.max(h,3.9)*Math.max(.46,Math.cos(this.gamma)));this.gamma=j(this.gamma+z*t,-1.29,.89),this.heading=Yt(this.heading+q*t),this.speed=j(this.speed+G*t,2.3,26);const J=this.speed*Math.cos(this.gamma),it=$e(this.heading);return this.vx=it.x*J+i.wind.x,this.vz=it.z*J+i.wind.z,this.vy=this.speed*Math.sin(this.gamma)+i.vertical(this),this.pitch=oe(this.pitch,this.gamma+this.alpha*.56+.58*this.flare,10,t),this.dive=oe(this.dive,b(-.38,-1.07,this.gamma),9,t),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t,this.travel+=t*Math.hypot(this.vx,this.vy,this.vz),this.high=Math.max(this.high,this.agl),this.stamina=j(this.stamina+t*rt(.006,-.018-this.load*.02,this.beating)),g}}function zd(s,t,e){const i=s.feet,n=e*(1-.39*s.flare),a=i*e,r=n*(1-i),o=-.132*(1+.12*n),c=-.021*(1-.306*n);return{y:o*Math.cos(t)-c*Math.sin(t)+.041*r-.023*a,z:o*Math.sin(t)+c*Math.cos(t)-.055*a,angle:-1.19*r+.68*a,length:1-.58*r,width:1-.32*r,depth:1-.64*r}}function Ao(s){const t=b(.04,.96,s.spread+.36*s.tuck),e=zd(s,-1.26*t*(1-.39*s.flare),t),i=e.y-.105*e.length*Math.cos(e.angle)+.016*e.depth*Math.sin(e.angle),n=e.z-.105*e.length*Math.sin(e.angle)-.016*e.depth*Math.cos(e.angle),a=Math.sin(s.bank)*i,r=i*Math.cos(s.bank),o=n*Math.cos(s.pitch)+r*Math.sin(s.pitch);return{x:s.x+a*Math.cos(s.heading)-o*Math.sin(s.heading),y:s.y+r*Math.cos(s.pitch)-n*Math.sin(s.pitch),z:s.z+o*Math.cos(s.heading)+a*Math.sin(s.heading)}}const Bd=[...Bs.map(s=>({x:s.x,z:s.z,base:s.y,tip:s.y+s.height,radius:s.radius})),...se.filter(s=>s.kind!=="post").map(s=>{const t=Sl(s);return{...t,base:De(t.x,t.z),tip:s.y+(s===Ot?4.67:1.72),radius:s===Ot?.39:.225}})],Zo=new Map,jo=(s,t)=>s+t*1e3;for(const s of Bd){const t=jo(Math.floor(s.x/12),Math.floor(s.z/12)),e=Zo.get(t)??[];e.push(s),Zo.set(t,e)}const ph=new Map;function _a(s){const t=Math.floor(s.x/12),e=Math.floor(s.z/12),i=jo(t,e);let n=ph.get(i);if(!n){n=[];for(let a=-1;a<=1;a++)for(let r=-1;r<=1;r++){const o=Zo.get(jo(t+a,e+r));o&&n.push(...o)}ph.set(i,n)}return n}class mr{constructor(t,e,i){this.to=t;const n=t.kind==="hunt"?t.point.sound:t.point;this.target={x:n.x,y:t.kind==="hunt"?De(n.x,n.z):t.point.y,z:n.z};const a=t.point,r=At(a,e),o=Math.abs(Yt(Gt(e,a)-e.heading)),c=e.flying?Math.max(5,e.speed*.94+o*e.speed*.53):3.7,l=a.y+as-e.y,h=l>0?l*(1.83+i.windSpeed*.14):Math.abs(l)*1.23;t.kind==="perch"&&(r<Math.max(c,h)||o>1.43&&e.flying&&r<23)&&this.circle(e,i)}to;age=0;closest=1/0;retries=0;waypoint=null;committed=!1;target;last=1/0;climb=!1;behind=0;get point(){return this.waypoint??this.target}circle(t,e){const i=this.to.point,a=(t.flying&&t.speed>9?t.heading:e.windFrom+Math.PI)+(this.retries%2===0?.37:-.46),r=$e(a),o=j(19+Math.max(0,t.y-i.y)*1.19+t.speed*.46,21,65),c=i.x+r.x*o,l=i.z+r.z*o;this.waypoint={x:c,z:l,y:Math.max(i.y+4,De(c,l)+8)},this.last=1/0,this.committed=!1,this.behind=0}guide(t,e,i){this.age+=t;const n=this.to,a=n.point,r=n.kind==="hunt",o=n.kind==="perch",c=At(e,a);if(r){const ie=n.point,le=ie.mode!=="hidden"&&c<8.7;if(le||i.time-ie.heardAt<.6){const qe=$e(ie.heading),Fe=j(c/Math.max(4,e.groundSpeed),.025,.78),Ee=le?ie.speed*Fe*.88:0;this.target.x=(le?ie.x:ie.sound.x)+qe.x*Ee,this.target.z=(le?ie.z:ie.sound.z)+qe.z*Ee,this.target.y=De(this.target.x,this.target.z)}}if(this.waypoint){const ie=At(e,this.waypoint);ie<6.7||ie>this.last+.018&&this.last<14?(this.waypoint=null,this.closest=1/0,this.last=1/0,this.behind=0):this.last=Math.min(this.last,ie)}const l=this.point,h=At(e,l),d=Gt(e,l),u=$e(d),f=e.vx*u.x+e.vz*u.z,p=!this.waypoint&&n.kind!=="return",v=p&&h<12,g=i.wind.x*Math.cos(d)+i.wind.z*Math.sin(d),m=u.x*i.wind.x+u.z*i.wind.z,x=Math.asin(j(g/Math.max(e.speed*Math.cos(e.gamma),4),-.87,.87));let y=d-x;if(p){this.closest=Math.min(this.closest,h),this.behind=f<-.13?this.behind+t:0;const ie=this.behind>1.9+3.6*b(17,34,this.closest);o&&(h>this.closest+1.38&&this.closest<7||ie)&&this.age>1.4&&(this.retries++,this.circle(e,i))}const M=p&&h<(r?5.5:6.4);M&&(this.committed=!0);let w=13,T=0;for(const ie of _a(e)){if(e.y>ie.tip+.45||ie.base>e.y+3)continue;const le=ie.x-e.x,qe=ie.z-e.z,Fe=u.x*le+u.z*qe;if(Fe<=0||Fe>=w||Fe>h-.76)continue;const Ee=le*u.z-qe*u.x,X=ie.radius+.98;if(Math.abs(Ee)>X)continue;T=(Ee>=0?1:-1)*Math.atan2(X-Math.abs(Ee)+.43,Math.max(1,Fe-1.4)),w=Fe}y+=T;const _=Yt(y-e.heading),S=j(_*(h<5?5.26:3.38),-2.1,2.1),L=Math.atan2(S*Math.max(e.speed,4)*Math.max(.51,Math.cos(e.gamma)),9.81)+.18*_,E=Math.abs(_),D=b(.35,1.58,E),C=l.y+as,N=e.agl,A=Math.min(h,Math.max(3,Math.min(11,e.speed*1.15))),B=De(e.x+u.x*A,e.z+u.z*A)+Math.min(5.2,Math.max(0,h-A)*.31),k=p?C+b(11,56,h)*6.4:C+2,O=Math.max(B,k),z=(v?C:Math.max(C,O))-e.y,q=j(Math.max(2,f,e.speed*.44+m*.57),1.7,23),J=Math.max(.16,h/q),it=z/J,W=j((it-e.vy)*.38/Math.max(J,.32),-3.9,3.9),et=i.vertical(e),dt=it+W-et;let lt=Math.asin(j(dt/Math.max(3,e.speed),-.89,.69));if(!v){const ie=j((B-e.y)/Math.max(A,3),-.94,.63);lt=Math.max(lt,ie)}D>.01&&!M&&(lt=rt(lt,j((Math.max(C+2,B)-e.y)*.15,-.18,.5),D));const ct=z>1.1&&lt>.18,ut=Math.hypot(Math.max(0,2.54-m),g),Tt=o?j(ut,5.2,8.87):5.92,ht=j(9.35+Math.max(0,-m)*.63,8.5,13.3),Rt=p?rt(Tt,ht,b(.7,r?8:14,h)):ht+1,Nt=j((e.speed-Rt)*.116),Pt=o?b(7.2,1.25,h):b(4.8,.25,h),zt=p&&h<(r?4.35:4.04),Wt=o?.54-.34*b(5.2,7.1,ut)*b(4.4,1.85,f):.38,Kt=j(Nt*(1-.64*D)+Pt*Wt,0,.89);this.climb?this.climb=e.speed<Rt+.27||lt>.04:this.climb=e.speed<Rt-1.3&&lt>-.31||lt>.161;const re=(this.climb||ct||e.stall>.18||N<1.4&&!M||D>.48&&e.speed<9.8)&&!(r&&lt<-.09&&e.speed>5.28);return{bank:L,path:j(lt,-1.05,.75),beat:re,flare:p?Kt:Nt*.6,tuck:lt<-.72&&h>9?.46:0,feet:zt,speed:Rt}}}const V1=["solitary","calling","reply","duet","follow","lead","paired"],en={...Ot,...Gr[0][0],name:"Upper fork"},Ro=se[3],mh=7.5,gh=8.5,vh={x:47,z:-69},ar=El();function Od(s,t,e,i,n,a=0){const r=t.wind.x*Math.cos(e)+t.wind.z*Math.sin(e),o=Math.asin(j(r/Math.max(6.7,s.speed),-.61,.61)),c=Yt(e-o-s.heading),l=Math.atan(Math.max(6,s.speed)/9.81*(a+1.91*c)),h=j((i-s.y)*.109,-.37,.268),d=s.speed<n+(s.beating>.39?.76:-.63)+.83*h||s.agl<2.26;return{bank:j(l,-.993,.993),path:h,speed:n,beat:d,flare:j((s.speed-n-1.42)*.08,0,.28),feet:!1,tuck:0}}function rr(s,t,e){const i=At(s,vh),n=Math.PI/2-Math.atan((i-32)/20),a=Gt(s,vh)-rt(Math.asin(Math.min(1,32/Math.max(32,i))),n,b(65,35,i)),r=13.4+1.87*Math.sin(s.z*.056)+1.24*Math.sin(s.x*.061);return Od(s,t,a,r,e,b(62,33,i)*s.groundSpeed/32)}function xh(s,t,e,i,n,a){const r=t.groundSpeed>3?Math.atan2(t.vx,-t.vz):t.heading,o=$e(r),c=$e(r+Math.PI/2),l=t.x-s.x,h=t.z-s.z,d=l*o.x+h*o.z-n,u=l*c.x+h*c.z+i,f=Math.tan(t.bank)*9.81/Math.max(7,t.speed),p=Math.hypot(l,h),v=f*t.speed*Math.cos(r-t.heading)/Math.max(t.groundSpeed,3),g=(t.vx-s.vx)*c.x+(t.vz-s.vz)*c.z-v*(d+n),m=j(g*.31,-2,2)*b(8,3,p),x=r+Math.atan2(u+m+.21*f*d,Math.max(4.7,d+.4)),y=Gt(s,{x:t.x+t.vx*1.04,z:t.z+t.vz*1.04}),M=b(22,6.4,p),w=y+Yt(x-y)*M,T=rt(13.52,j(t.speed-f*i+.96*d,7.33,14.03),M),_=Math.max(De(s.x,s.z)+2.69,t.y+a+t.vy*.86+(1-M)*2.6+b(2.4,.98,p)*1.4);return Od(s,e,w,_,T,f*M)}function Cr(s,t,e=s.t){const i=e-2.72-1.14*t,a=(t===1?-1:1)*(i*7.78+1.18),r=$e(s.h),o=$e(s.h+Math.PI/2),c=Math.max(0,e-4),l=2.16-1.17*i+.61*Math.sin(2*i)-c*c,h=s.retreat>0?b(0,2.78,s.retreat):0,d=s.start.x+s.vx*e+r.x*l+o.x*a,u=s.start.z+s.vz*e+r.z*l+o.z*a;return{x:d,z:u,y:Math.max(De(d,u)+1.21,s.start.y+s.vy*Math.min(e,4.5)+.58-(s.vy<-.4?.112:0)*Math.min(22,e*e)+Math.min(14,i*i*1.33)+h*9)}}class Gd{chapter="solitary";full=.32;meals=0;heard=-100;followed=0;led=0;launched=-100;paired=-100;joined=-100;shown=!1;wingmate=new Vr;assisted=!1;attack=null;nextAttack=1.4;nextCall=1/0;nextVisitor=79;homeward=null;lastPass=0;loop=!1;lastReply=-100;landed=-100;followAt=1/0;constructor(){this.wingmate.setDown(en,en),this.wingmate.heading=1.62}get firstNight(){return this.chapter==="solitary"&&this.meals>0}get found(){return this.chapter!=="solitary"&&this.chapter!=="calling"}get ready(){return this.chapter==="duet"||this.inFlight}get inFlight(){return this.chapter==="follow"||this.chapter==="lead"||this.chapter==="paired"}get trade(){return this.chapter==="follow"&&this.followed>=mh}get close(){return this.wingmate.perch===en}get settled(){return this.chapter==="paired"&&this.close}get low(){return this.full<.23}get condition(){return this.full<.11?"Weak":this.full<.39?"Hungry":this.full<.66?"Resting":"Fed"}eat(t){this.meals++,this.full=j(this.full+{mouse:.53,vole:.71,rabbit:.94}[t])}firstLight(t){this.firstNight&&(this.chapter="calling",this.nextCall=t.air.time+4.2,t.note("First light after my first hunt"))}answer(t,e){const i=t.air.time;if(this.chapter==="solitary"){this.firstNight||e("rival",se[9],.56);return}this.heard=i,e("answer",this.wingmate,1.21),this.found?this.chapter==="reply"&&t.home&&(this.chapter="duet",t.note("We called to each other from the same tree"),t.say("She turns toward the river",3.28)):(this.chapter="reply",t.note("A higher voice answered from the fork of the nest tree"),t.say(t.home?"A female in the fork above":"A higher voice answers from the nest tree",4.15))}call(t){if(this.chapter==="calling"&&(this.nextCall=t.air.time+27),this.attack&&(this.attack.retreat=.001),this.trade&&t.bird.flying&&this.wingmate.flying&&Qe(t.bird,this.wingmate)<17){this.chapter="lead",this.joined=t.air.time,t.note("She came alongside when I called");return}}takeWing(t,e){if(!this.ready||!t.home&&this.chapter==="duet"||t.carry)return!1;t.abort(),t.listen(!1),this.chapter==="duet"&&(this.chapter="follow");const i=this.wingmate;return this.followAt=e&&t.home&&!i.flying?t.air.time+.354:1/0,!t.bird.flying&&this.followAt===1/0&&t.launch(t.home?.49:Gt(t.bird,i)),i.flying||(this.chapter==="lead"&&(this.joined=t.air.time),i.launch(.056),i.phase=.34,this.launched=t.air.time,this.homeward=null),this.assisted=e,!0}guide(t,e){if(!this.assisted||!this.wingmate.flying)return;const i=t.bird;if(t.guide||e&&i.airTime>.32){this.assisted=!1;return}return this.chapter==="follow"?xh(i,this.wingmate,t.air,2.65,2.96,.27):rr(i,t.air,10.51)}land(t,e,i){const n=this.wingmate;this.homeward??=new mr({kind:"perch",point:en},n,t.air);const a=this.homeward.guide(e,n,t.air);if(t.bird.flying&&t.approaching===Ot){const r=At(n,en)-At(t.bird,Ot),o=j(t.bird.speed+(r-4.25)*.67,5.91,10.1);a.speed=Math.min(a.speed,o),n.speed>o-.16&&(a.beat=!1),a.flare=Math.max(a.flare,j(.16+(n.speed-o)*.19,0,.62))}n.step(e,ar,t.air,a)&&i("youngWing",n,.72),At(n,en)<.62&&Math.abs(n.y-en.y-as)<.45&&n.speed<10.81&&(n.setDown(en,en),this.homeward=null,this.landed=t.air.time,this.assisted=!1,i("bough",n,.44),this.chapter==="paired"&&t.note("We settled together in the fork"))}fly(t,e,i){const n=this.wingmate,a=t.bird,r=t.air.time;if(this.followAt!==1/0){if(this.assisted&&t.home&&r<this.followAt){n.step(e,ar,t.air,rr(n,t.air,10.72))&&i("youngWing",n,.91);return}this.followAt=1/0,this.assisted&&t.home&&t.launch(.49)}if(!n.flying){n.step(e,ar,t.air),t.home&&this.settled&&r-this.landed>1.2&&r-this.landed<1.2+e&&i("answer",n,.62);return}if(a.flying||(this.assisted=!1),t.home||t.approaching===Ot&&(At(a,Ot)<21||At(n,Ot)<23)){this.land(t,e,i);return}this.homeward=null;const c=Qe(n,a),l=Math.abs(Yt(n.heading-a.heading));(c>28||!a.flying)&&(this.loop=!0),c<11&&a.flying&&(this.loop=!1);const h=r-this.launched,d=this.chapter!=="follow",u=b(0,2.87,r-this.joined),f=t.approaching===Ot,p=f?1.09+2.86*b(63,22,At(a,Ot)):rt(-2.92,.26,u)+.78*Math.sin(h*.57),v=f?1.24+2.07*b(.26,.77,Math.abs(a.bank))+1.3*b(3.26,1.75,c):rt(-.3,.34,u)+.47*Math.sin(h*.88),g=a.flying?d||this.loop||f?xh(n,a,t.air,-2.59-.38*Math.sin(r*.84),p,v):rr(n,t.air,h<1.76?10.72:10.07+.62*Math.sin(.43*h)):rr(n,t.air,9.8);if(n.step(e,ar,t.air,g)&&i("youngWing",n,.68),a.flying&&!t.guide&&c>1.37&&c<12&&l<.67&&Math.abs(n.speed-a.speed)<4.71&&h>.86){if(this.chapter==="follow"&&!this.trade)this.followed=Math.min(mh,this.followed+e),this.trade&&(t.note("I held her course across the river bend"),this.heard=r,i("answer",n,.71));else if(this.chapter==="lead"&&c<8.5){const x=this.led;this.led=Math.min(gh,this.led+e),x<4.59&&this.led>=4.59&&i("bond",a,1),this.led>=gh&&(this.chapter="paired",this.paired=r,t.note("We flew wing to wing above the valley"))}}c>19&&r-this.lastReply>11&&r-this.heard>8&&(this.lastReply=this.heard=r,i("answer",n,.84))}visitors(t,e,i){const n=t.air,a=t.bird,r=n.time;if(!t.encounters.enabled||this.ready||n.skipping){this.attack=null;return}!this.attack&&r>=this.nextAttack&&a.flying&&a.agl>3&&!t.carry&&!t.listening&&t.guide?.to.kind!=="hunt"&&n.night<.54&&(this.attack={t:0,h:a.heading,start:{x:a.x,y:a.y,z:a.z},vx:a.vx,vy:j(a.vy,-1.95,1.5),vz:a.vz,retreat:0},this.lastPass=0,this.nextAttack=r+132,t.note("Crows mobbed me over the meadow"),t.say("Crows overhead",2.26));const o=this.attack;if(o){if(o.t+=e,o.retreat&&(o.retreat+=e),o.t>7.8||o.retreat>3.1){this.attack=null;return}this.lastPass<3&&o.t>.54+this.lastPass*1.14&&(i("caw",Cr(o,this.lastPass),.62),this.lastPass++);for(let c=0;c<3;c++){const l=2.72+c*1.14;o.t>=l&&o.t<l+e&&Qe(Cr(o,c),a)<5.9&&(i("flutter",a,.51),a.stamina=j(a.stamina-.061),t.startle=.37)}}r>this.nextVisitor&&a.flying&&!t.guide&&!this.attack&&(i("rival",se[9],.58),this.nextVisitor=r+107)}step(t,e,i,n){const a=t.bird,r=t.air.time,o=this.low;this.full=j(this.full-i*.021-e*(a.flying?39e-5+.00127*a.beating:19e-5)),!o&&this.low&&t.say("Hunger is wearing you down",3),this.low&&(a.stamina=Math.min(a.stamina,.24+this.full*3.31)),!t.brood.clutch&&(this.visitors(t,e,n),this.chapter==="calling"&&r>this.nextCall&&!t.air.skipping&&!t.listening&&!t.guide&&(this.nextCall=r+27,n("rival",se[9],.55),this.shown||(t.note("A low hoot carries from the ridge"),t.say("A distant owl is calling",3.2),this.shown=!0)),this.found&&this.fly(t,e,n))}}const Oe={vole:{name:"Meadow vole",mass:.048,length:.137,earshot:29,run:1.72},mouse:{name:"Deer mouse",mass:.023,length:.094,earshot:23,run:2.06},rabbit:{name:"Young cottontail",mass:.284,length:.281,earshot:44,run:3.95}};function Co(s,t){return Fi(s,t)>.14&&Math.hypot(s,t)<208&&se.every(e=>At({x:s,z:t},e)>2.9)}class W1{animals=[];rand=Me(682991);tick=0;constructor(){this.add("vole",1.94,-19.8,.2),this.add("mouse",-11.2,-11.1,1.4),this.add("rabbit",16.2,-23.8,3.4),this.add("vole",10.7,-6.3,5.2),this.add("vole",-3.4,17,2.6),this.add("mouse",-7.8,-34.5,4.2);for(const t of se.slice(1))for(let e=0;e<4;e++){const i=this.rand()*Ht,n=8+this.rand()*15,a=t.x+Math.sin(i)*n,r=t.z+Math.cos(i)*n;Co(a,r)&&this.add(this.choose(a,r),a,r,.5+this.rand()*7)}for(let t=0;t<185;t++){const e=this.rand()*392-196,i=this.rand()*392-196;!Co(e,i)||Math.hypot(e,i)<31||this.animals.some(n=>At(n,{x:e,z:i})<5)||this.add(this.choose(e,i),e,i,.4+this.rand()*7)}}choose(t,e){const i=this.rand();return i<.18?"rabbit":i<.43+.34*Bn(t,e)?"mouse":"vole"}add(t,e,i,n){const a=Ht*this.rand(),r=2.85+this.rand()*3.3;let o={x:e+Math.sin(a)*r,z:i+Math.cos(a)*r};Co(o.x,o.z)||(o={x:e,z:i});const c={...Zi(e,i),id:this.animals.length,species:t,den:o,mode:"forage",heading:this.rand()*Ht,speed:0,until:.5+this.rand(),stride:this.rand(),nextNoise:n,heardAt:-100,sound:{x:e,z:i},volume:0,alarm:0,steps:0};this.animals.push(c)}take(t,e){t.mode="hidden",t.until=e+54+this.rand()*68,t.heardAt=-100,t.alarm=0,t.x=t.den.x,t.z=t.den.z,t.y=De(t.x,t.z)}scatter(t,e,i){t.mode="startle",t.until=i+(t.species==="rabbit"?.19:.27)+this.rand()*.21,t.heading=Gt(e,t)+.84*(this.rand()-.5),t.speed=0}step(t,e,i,n){const a=e.time;this.tick++;for(const r of this.animals){const o=r.x-i.x,c=r.z-i.z,l=o*o+c*c<3364;if(!l&&this.tick%18!==r.id%18)continue;const h=l?t:t*18,d=Oe[r.species],u=r.species==="rabbit",f=Math.hypot(o,c);if(r.mode==="hidden"){a>r.until&&f>3.3&&(r.mode="forage",r.until=a+.65+this.rand(),r.nextNoise=a+.23);continue}if(l&&f<16&&r.mode!=="running"&&r.mode!=="startle"){const g=Math.hypot(f,i.y-r.y),m=i.beating*(1-.44*e.rain),x=(u?1.29:1)*(.88+.28*e.sunlight),y=(i.flying?2.64+m*8.6+.053*i.speed:i.perch?2.25:5.1)*x,M=b(y,y*.25,g);r.alarm=j(r.alarm+h*(M*(3.1+m*3.4)-(1-M)*.84)),r.alarm>.56&&this.scatter(r,i,a)}if(a>=r.until)if(r.mode==="startle")r.mode="running",r.until=a+1.07+this.rand()*1.48,r.nextNoise=a;else if(r.mode==="running"){r.mode="hidden",r.until=a+5.4+this.rand()*8.4,r.alarm=0,r.speed=0,r.heardAt=-100;continue}else r.mode==="forage"?(r.mode="still",r.until=a+.36+this.rand()*(2.7+e.rain*2),r.steps>8&&this.rand()<.19+.06*e.rain+.11*(1-e.night-e.dusk)&&(r.mode="hidden",r.until=a+3+this.rand()*12,r.steps=0,r.heardAt=-100)):(r.mode="forage",r.until=a+.32+this.rand()*1.12,r.heading=At(r,r.den)>7.2?Gt(r,r.den):r.heading+(this.rand()-.5)*3.87,r.steps++);const p=r.mode==="running",v=p?d.run:r.mode==="forage"?u?.47:.252:0;if(r.speed+=(v-r.speed)*(1-Math.exp(-h*(p?13:7))),r.speed>.007){const g=$e(r.heading),m=r.speed*h,x=r.x+g.x*m,y=r.z+g.z*m,M=Fi(x,y);M<.12||x*x+y*y>44521?(r.heading=Yt(r.heading+2.07),r.speed*=.31):(r.x=x,r.z=y,r.y=M,r.stride=(r.stride+m/(u?.61:.19))%1)}r.mode!=="hidden"&&a>r.nextNoise&&(r.speed>.04||r.mode==="still")&&(r.nextNoise=a+(p?.25+.21*this.rand():1.46+this.rand()*3.85),l&&(r.heardAt=a,r.sound={x:r.x,z:r.z},r.volume=j((p?1.36:r.mode==="still"?.48:.96)*(.83+.44*wl(r.x,r.z)),.31,1.3),this.audibility(i,r,e)>.018&&n({x:r.x,y:r.y,z:r.z,volume:r.volume,species:r.species})))}}audibility(t,e,i){if(e.mode==="hidden")return 0;const n=Oe[e.species].earshot*(1-.37*i.rain)*(1-.034*i.windSpeed),a=Math.hypot(At(t,e),t.y-e.y);return b(n*1.24,n*.15,a)*e.volume*(1-.41*t.beating)}heard(t,e,i){const n=[];for(const a of this.animals){const r=e.time-a.heardAt;if(r>6.6)continue;const o=this.audibility(t,a,e);if(o<.016)continue;const c=Math.abs(Yt(Gt(t,a.sound)-i)),l=o*(.21+.79*b(2.7,.15,c))*(1-.52*r/6.6);n.push({p:a,score:l})}return n.sort((a,r)=>r.score-a.score).map(a=>a.p)}}const ua=4.42,Os=34,Hd=41,Vd=49,Gs=61,Rl=68,Ma=80,Wd=96,he=126,X1=.67,ea=.91,Xd=.05,Ye=["elder","younger"],Ds=[{day:0,name:"Pale down",event:"is covered in pale down",next:"Small tufts will show above the eyes."},{day:23,name:"Ear tufts",event:"has two small tufts above the eyes",next:"Look for a dark rim around the face."},{day:26,name:"Facial disc",event:"has a darker outline around the face",next:"Soon the young will stand at the nest rim."},{day:30,name:"Nest rim",event:"can stand at the rim of the nest",next:"The next step is out onto a branch."},{day:Os,name:"Branching",event:"can climb onto the nearest branch",next:"Watch for the first wing exercises."},{day:Hd,name:"Wingbeats",event:"is ready to exercise its wings",next:"Short hops will become practice pounces."},{day:Vd,name:"Practice pounces",event:"can pounce on a loose stick",next:"The first flight will only cross the fork."},{day:Gs,name:"First flight",event:"can fly between branches",next:"Watch the upper fork of the nest tree."},{day:Rl,name:"Following",event:"can follow you to other trees",next:"Listen for begging calls when you have a catch."},{day:Ma,name:"Learning to hunt",event:"is ready to chase live prey",next:"Practice helps the young find their own food."},{day:Wd,name:"Hunting alone",event:"is ready to hunt without help",next:"Stay on its branch and watch for a dive into the grass."},{day:113,name:"Longer flights",event:"can travel farther from home",next:"Soon the young will leave the valley."},{day:he,name:"Independence",event:"has left the valley",next:"This owl now hunts on its own."}];function ba(s){let t=Ds.length-1;for(;t&&s<Ds[t].day;)t--;return t}const Pr=s=>Ds[ba(s)],Cl=s=>s<Os?"Nestling":s<Gs?"Brancher":s<he?"Fledgling":"Independent",q1=s=>s.full>X1?"Fed":s.full>.27?"Resting":s.full>Xd?"Hungry":"Starving",Lr=s=>s>=1?"fed":s>0?"partly fed":"not yet fed",Y1=s=>s.strength>.75?"Strong":s.strength>.4?"Thin":"Weak",$1=s=>j((s.full-Xd)/.3)*(.4+.6*s.strength),yh=s=>rt(.092,.143,b(27,62,s.age)),K1=(s,t)=>j((s.age-Ma)/(he-Ma)*(1+Math.min(4,t)*.08)),Po=(s,t=0)=>24*.029*(1-K1(s,t)),Z1=["opening","hatch","siblings","loss"],Pl=[22,20];class j1{empty=!1;clutch=null;get attended(){return this.clutch?.aloneSince===null}get hatched(){return this.empty?0:this.clutch?.hatched??2}incubate(){this.empty=!1,this.clutch={hatched:0,aloneSince:null,pending:"opening"},this.young.forEach(t=>{t.age=0,t.full=.46})}young=Pl.map((t,e)=>({age:t,full:e?.37:.29,feeds:0,behind:0,strength:1}));tonight=[0,0];sites=[0,0];catches=[0,0];wildMeals=[0,0];startled=[0,0];dawns=[];fast=!0;cache=0;served=0;meals=0;recipient=-1;serving=0;servingPrey=null;cachedBefore=0;servingSite=0;shared=!1;nextBeg=8.2;get hunger(){return 1-Math.min(...this.young.map(t=>t.full))}get mealProgress(){return this.serving>0?1-this.serving/ua:0}get mature(){return this.empty||this.young.every(t=>t.age>=he)}get loneDependent(){const t=this.young[0].age<he,e=this.young[1].age<he;return t===e?-1:t?0:1}get atNest(){return!this.empty&&this.young.some((t,e)=>!this.sites[e]&&t.age<he)}get fed(){return this.tonight.map(t=>t>=1)}get satisfied(){return this.tonight.every(t=>t>=1)}firstLight(t){const e=this.fed;if(this.clutch&&this.attended){const i=this.clutch;if(i.hatched<2)i.hatched===1&&(this.young[0].age=this.fast?2:1),i.hatched++,i.pending=i.hatched===1?"hatch":"siblings";else for(const n of this.young){const a=this.fast?e[0]?8:6:1;n.age+=a,n.strength=j(n.strength+(e[0]?.12:-.065)),this.fast&&(n.behind+=8-a)}}else this.fast&&this.young.forEach((i,n)=>{if(i.age>=he)return;const a=5*this.tonight[n]*(.4+.6*i.strength);i.age=Math.min(he,i.age+a),i.behind+=5-a,i.age===he&&this.leave(n)});return this.dawns.push({night:t,fed:e,ages:this.young.map(i=>i.age),strength:this.young.map(i=>i.strength),...this.attended?{hatched:this.hatched}:{}}),this.dawns.length>160&&this.dawns.splice(1,1),e}leave(t){this.young[t].full=1,this.tonight[t]=1,this.startled[t]=0}step(t,e,i=!0){if(!this.empty){this.serving=Math.max(0,this.serving-e);for(let n=0;n<2;n++)this.startled[n]=Math.max(0,this.startled[n]-e);for(let n=t;n>0;n-=.25)this.grow(Math.min(.25,n),i)}}grow(t,e){if(this.attended){for(let i=0;i<this.hatched;i++){const n=this.young[i];n.full=j(n.full-t*.023)}return}if(this.young.forEach((i,n)=>{if(i.age>=he)return this.leave(n);i.full=j(i.full-t/24*Po(i,this.catches[n]));const a=$1(i);i.age=Math.min(he,i.age+t/24*a),i.behind+=t/24*(1-a),i.strength=j(i.strength+t*(i.full<.1?-.022:i.full>.5?.012:0)),i.age===he?this.leave(n):i.full>ea&&(this.tonight[n]=1)}),e&&this.cache>0&&!this.serving){const i=this.waitingAt(0);i>=0&&this.young[i].full<.32&&this.feed(null)}}dusk(){if(this.attended){this.tonight=[0,0],this.clutch&&this.young[1].age>=16&&(this.clutch.pending="loss");return}this.tonight=this.young.map((t,e)=>t.age>=he||t.full>ea||!Po(t,this.catches[e])?1:0)}waitingAt(t){if(this.empty||this.attended)return-1;let e=-1;for(let i=0;i<2;i++){const n=this.young[i];this.sites[i]!==t||n.age>=he||this.startled[i]||(e<0||n.full<this.young[e].full)&&(e=i)}return e}eat(t,e){const i=this.young[t],n=Math.min(1-i.full,e/yh(i));i.full=j(i.full+n),i.feeds++;const a=Po(i,this.catches[t]);return this.tonight[t]=i.full>ea||!a?1:Math.min(1,this.tonight[t]+n/a),e-n*yh(i)}forage(t,e){this.wildMeals[t]++,this.eat(t,Oe[e].mass)}feed(t,e=0){if(!t&&(!this.cache||e!==0))return!1;if(this.attended){if(e!==0)return!1;this.servingSite=0,this.cachedBefore=this.cache,this.recipient=-1,this.servingPrey=t,this.serving=ua,this.shared=this.hatched===2,t?this.served++:this.cache--,this.satisfied&&t&&this.cache++,t==="rabbit"&&this.cache++,this.hatched&&this.meals++;for(let c=0;c<this.hatched;c++)this.young[c].full=1,this.young[c].feeds++;return this.tonight=[1,1],!0}const i=this.waitingAt(e),n=i<0||this.young[i].full>ea;if(n&&(e!==0||!t))return!1;const a=t?Oe[t].mass:.042;if(this.cachedBefore=this.cache,t?this.served++:this.cache--,this.recipient=n?-1:i,this.servingPrey=t,this.servingSite=e,this.serving=ua,this.shared=!1,n)return this.cache+=Math.max(1,Math.round(a/.053)),!0;let r=this.eat(i,a);this.meals++;const o=1-i;return r>.009&&this.sites[o]===e&&this.young[o].age<he&&!this.startled[o]&&this.young[o].full<=ea&&(r=this.eat(o,r),this.shared=!0),e===0&&(this.cache+=Math.max(0,Math.round(r/.052))),!0}}const J1=["raccoon","crows","fox","rival"],Wr={raccoon:"Claws on the nest tree",crows:"Crows over the nest",fox:"An owlet on the ground",rival:"An unfamiliar hoot"},Un=Zi(-1.24,.713),Rs=Zi(.98,2.38),Is=se[1],Xr={raccoon:11,crows:9,fox:14,rival:12},qr={raccoon:67,crows:49,fox:76,rival:63};function Q1(s){return s.escape>0||s.guard>=Xr[s.kind]}const tv=s=>j(Math.max(s.guard/Xr.fox,s.time/qr.fox));function qd(s){const t=j((s.time-s.escape)/qr.raccoon),e=.21+.27*b(0,.16,t)+.52*t,n=(e-.006*Math.sin(e*Ht*16))*(1-b(0,6.4,s.escape)),a=1-n;return{x:-1.241-.113*a,y:rt(Un.y+.42,Ot.y-.08,n)+.018*Math.sin(63*n),z:.351+.284*a}}function Dr(s){const t=j((s.time-s.escape)/qr.fox),e=b(0,.076,t)*.57+t*.43,i=b(0,5,s.escape),n=rt(4.72,.95,e)+i*15;return Zi(n,1.48+.38*Math.sin(e*5.63)+4.3*i)}function Jo(s,t=0){const e=s.time*(1.47+t*.088)+t*Ht/3,i=3.51+t*.51+1.03*Math.sin(e*.58+t),n=b(0,5.8,s.escape);return{x:.39+Math.sin(e)*i+(t-1.3)*n*18,z:-.48+Math.cos(e)*i-n*26,y:Ot.y+2.44+.83*Math.sin(e+.3)-.99*Math.cos(e*2)+n*11}}function Fs(s){if(s.kind==="raccoon")return qd(s);if(s.kind==="fox")return Dr(s);if(s.kind==="crows")return Jo(s);const t=b(0,6,s.escape);return{x:Is.x+t*27,z:Is.z-t*36,y:Is.y+.24+t*12}}function Ir(s){return s.kind==="fox"?Rs:s.kind==="crows"?hi:Fs(s)}function ev(s,t,e){if(t.attended)return s===3&&e!==s?{kind:"raccoon",child:0,hour:20.17}:null;const i=t.clutch?.aloneSince??0;if(s-=i,e=Math.max(0,e-i),s<2||s-e<2||t.mature||!t.served)return null;const n=Me(62347+s*7927),a=t.young.findIndex((h,d)=>h.age<he&&!t.sites[d]),r=[1,0].find(h=>t.young[h].age>=Os&&t.young[h].age<Gs&&!t.sites[h])??-1,o=r>=0?.68:a>=0?.36:.19;if(s!==2&&!(r>=0&&(s===4||s===6))&&s-e<(a>=0?4:6)&&n()>=o)return null;const c=a<0?"rival":s===2?"raccoon":r>=0&&s!==6&&(s===4||n()<.44)?"fox":s===6||n()<.57?"crows":n()<.67?"raccoon":"rival",l=c==="crows"?5.01:19.68+n()*1.83;return{kind:c,child:c==="fox"?r:Math.max(0,a),hour:l}}class iv{active=null;enabled=!0;last=0;nextNoise=0;checked=-1;due=null;get alert(){return this.active&&!this.active.escape?this.active:null}begin(t,e,i){this.last=t.nights+1,this.nextNoise=0,this.active={kind:e,child:i,time:0,guard:0,escape:0,safe:!1},t.air.stop(),t.note(Wr[e])}end(t,e){const i=this.active;i.safe=e,i.escape=.001;const n=t.brood,a=n.young[i.child];let r="";if(e)r={raccoon:"The raccoon backed down the trunk",crows:"The crows broke away",fox:"The "+Ye[i.child]+" owlet climbed back to safety",rival:"The other owl turned away"}[i.kind];else if(i.kind==="raccoon"&&n.cache){const o=Math.min(2,n.cache);n.cache-=o,r="The raccoon took "+(o===1?"one cached portion":"two cached portions")}else a.strength=j(a.strength-(i.kind==="fox"?.17:.1)),n.startled[i.child]=22,r="The "+Ye[i.child]+" owlet is shaken and needs time to settle";t.note(r),t.hints&&t.say(r,4.6)}step(t,e,i,n,a){if(!this.enabled){this.active=null;return}const r=t.air,o=t.nights+1;if(!this.active&&this.last!==o&&t.brood.served&&!t.brood.mature){this.checked!==o&&(this.checked=o,this.due=ev(o,t.brood,this.last));const f=this.due;if(f){const p=(f.hour-i+24)%24;p>0&&p<=n&&!t.practice&&(f.kind==="rival"||!t.brood.sites[f.child])&&this.begin(t,f.kind,f.child)}}const c=this.active;if(!c)return;if(c.time+=e,c.escape){c.escape+=e,c.escape>6.5&&(this.active=null);return}r.stop();const l=Qe(t.bird,Ot)<8,h=t.brood.attended||l||c.kind==="rival"&&Qe(t.bird,Is)<14,d=t.sinceCall>=.09&&t.sinceCall<1.894&&(h||c.kind==="rival"),u=c.kind==="fox"?1:d?9:1;if(c.guard=j(c.guard+e*(h||d?u:c.kind==="fox"?0:-.45),0,Xr[c.kind]),c.time>=this.nextNoise){const f=Fs(c);a({raccoon:"claws",crows:"caw",fox:"alarm",rival:"rival"}[c.kind],c.kind==="fox"?Rs:f,1),(c.kind==="raccoon"||c.kind==="crows")&&a("alarm",hi,.96),this.nextNoise=c.time+(c.kind==="rival"?6.2:c.kind==="crows"?1.42:3.7)+Math.sin(4.92*c.time)*.32}Q1(c)||t.brood.mature?this.end(t,!0):c.time>=qr[c.kind]&&this.end(t,!1)}}class nv{points=[];lengths=[0];length=0;constructor(t,e,i,n=!1){const a=At(t,e),r=$e(Gt(t,e)),o=Math.ceil(a/.14),c=i*Math.min(5.6,a*.078),l=Array.from({length:o+1},(f,p)=>Math.sin(Math.PI*p/o)*c),h=n?Math.min(.84,.045*a):Math.min(17,3+a*.11),d=f=>{const p=f/o;return{x:rt(t.x,e.x,p)-r.z*l[f],z:rt(t.z,e.z,p)+r.x*l[f],y:rt(t.y,e.y,p)+h*Math.sin(p*Math.PI)}},u=new Set;for(let f=0;f<=o;f+=31)for(const p of _a(d(f)))u.add(p);for(const f of u){const p=f.x-t.x,v=f.z-t.z,g=p*r.x+v*r.z,m=v*r.x-p*r.z,x=Math.min(g,a-g),y=f.radius+rt(.287,1.42,b(.7,9,x)),M=Math.max(1,Math.floor((g-y)*o/a)),w=Math.min(o-1,Math.ceil((g+y)*o/a));if(M>w||Math.abs(m)>Math.abs(c)+y+2)continue;const T=3.4+2.5*y,_=j(g,.74,a-.74),S=C=>b(1,0,Math.abs(C-_)/T)*(1-j(1-C/Math.min(_,T))**2)*(1-j(1-(a-C)/Math.min(a-_,T))**2);let L=0,E=0;for(let C=M;C<=w;C++){const N=a*C/o;if(Math.abs(N-g)>y||d(C).y>f.tip+.48)continue;const A=Math.sqrt(Math.max(0,y**2-(N-g)**2)),I=S(N);L=Math.max(L,(m+A-l[C])/I),E=Math.max(E,(l[C]-m+A)/I)}if(!E||!L)continue;const D=E<L?-E:L;for(let C=Math.max(1,Math.floor((_-T)*o/a));C<Math.min(o,(_+T)*o/a);C++)l[C]+=D*S(a*C/o)}for(let f=0;f<=o;f++){const p=d(f);p.y=Math.max(p.y,De(p.x,p.z)+Math.min(1.36,f*a/o*(n?.38:1),(o-f)*a/o*(n?.22:1))),this.points.push(p),f&&(this.length+=Qe(this.points[f-1],p),this.lengths.push(this.length))}}at(t){if(t<=0)return this.points[0];let e=0,i=this.points.length-1;if(t>=this.length)return this.points[i];for(;i-e>1;){const o=i+e>>1;this.lengths[o]<t?e=o:i=o}const n=this.points[e],a=this.points[i],r=(t-this.lengths[e])/(this.lengths[i]-this.lengths[e]);return{x:rt(n.x,a.x,r),y:rt(n.y,a.y,r),z:rt(n.z,a.z,r)}}sample(t){const e=this.length*t,i=this.at(e),n=this.at(e-.63),a=this.at(e+.63),r=Yt(Gt(i,this.at(e+2.84))-Gt(this.at(e-1.16),i));return{p:i,heading:Gt(n,a),pitch:Math.atan2(a.y-n.y,At(n,a)),bank:j(r*1.7,-.69,.69)}}}const Qo=[2,5,3,7,9,11,8,13,15];function kn(s){return{x:s.x-.52*Math.cos(s.angle),y:s.y-.035,z:s.z-.52*Math.sin(s.angle)}}const Yd=(s,t)=>(.515-t*.021+.227*b(18,39,s.age)+.194*b(39,66,s.age)+.044*b(65,103,s.age))*(.93+.07*s.strength);function tl(s,t){const e=t?-1:1,i=Yd(s,t);return{x:hi.x+e*(.058+i*.095),y:hi.y-.078,z:hi.z-e*(.04+i*.048)}}const xn=2.56,Ll=5.76;function yn(s,t=s.time){const e=se[s.site],i=s.child?1:-1,n=$e(e.angle+i*.15),a=j((t-.7)/(xn-.7)),r=.37+Oe[s.kind].run*1.2*(a*.7+.3*a*a),o=i*(.15+.18*Math.sin(a*4.5)),c=Zi(e.x+n.x*r-n.z*o,e.z+n.z*r+n.x*o);if(t<.7){const l=j(t/.7);c.x=rt(e.x,c.x,l),c.z=rt(e.z,c.z,l),c.y=rt(e.y+.065,c.y,l*l)}return c}function ia(s,t,e,i,n=!1){const a=Qe(s,t),r=e!=="hop",o=n||At(s,t)>5?new nv(s,t,i,n):null,c=r?.35:.074,l=o?(n?.55:1.16)+o.length/7.41:r?.58+a*.321:.32+a*.66;return{from:{x:s.x,y:s.y,z:s.z},to:t,time:0,length:l,high:c,bend:i*a*.078,mode:e,route:o}}class is{constructor(t){this.i=t,this.nextPractice=t*4.8}i;x=0;y=0;z=0;heading=2.2;bank=0;pitch=0;spread=0;beat=0;flare=0;phase=0;jump=0;step=0;cling=0;scamper=0;stride=0;crouch=0;reaching=0;peck=0;calling=0;alert=!1;visible=!0;journey=null;station="cup";lastSite=-1;since=0;lastOut=-1e3;fallen=!1;departure=!1;nextHunt=0;hunting=null;lastPractice=-1e3;nextPractice=0;exercised=!1;place(t){this.x=t.x,this.y=t.y,this.z=t.z}roost(t,e){const i=tl(t.brood.young[this.i],this.i);return e==="cup"?i:e==="feeding"?{x:-.701,y:i.y+.009,z:this.i?.197:.031}:e==="waiting"?{x:-.918,y:i.y+.012,z:this.i?.217:-.099}:e==="shelter"?Ko:e==="rim"?{...i,z:i.z+(this.i?.155:.14),y:i.y+.066}:Gr[this.i][e==="fork"?1:0]}turn(t,e,i=9){this.heading=Yt(this.heading+Yt(t-this.heading)*(1-Math.exp(-e*i)))}travel(t){const e=this.journey;if(e.time+=t,e.time<0){this.turn(Gt(e.from,e.to),t,5),this.crouch=.81*b(-.47,-.09,e.time),this.spread=.14*b(-.23,0,e.time);return}const i=j(e.time/e.length),n=e.mode!=="hop",a=Math.sin(i*Math.PI),r=Gt(e.from,e.to),o=e.length>2?rt(i,b(0,1,i),.22)*b(-.12,.35,e.time):b(.08,.94,i),c=e.route?Math.min(.18,.57/e.length):.25,l=b(0,c,i)*(1-b(1-c,1,i)),h=e.route?.sample(o);if(h?(this.place(h.p),this.turn(h.heading,t,14)):(this.x=rt(e.from.x,e.to.x,o)+Math.cos(r)*a*e.bend,this.z=rt(e.from.z,e.to.z,o)+Math.sin(r)*a*e.bend,this.y=rt(e.from.y,e.to.y,o)+Math.sin(Math.PI*o)*e.high,this.turn(r+.22*Math.cos(Math.PI*i)*Math.sign(e.bend),t,12)),this.crouch=(e.mode==="depart"?.81:b(0,.32*c,i))*(1-b(.32*c,.9*c,i))+.74*b(1-.76*c,1-.24*c,i)*(1-b(1-.24*c,1,i)),this.jump=l,this.step=n?0:Math.sin(2*Math.PI*i)*a,n){this.flare=b(1-1.48*c,1-.36*c,i)*(1-b(1-.17*c,1,i)),this.pitch=j(h?.pitch??Math.atan2(e.to.y-e.from.y+Math.PI*e.high*Math.cos(Math.PI*o),At(e.to,e.from)),-.58,.58)*l,this.bank=(h?.bank??-.22*Math.sign(e.bend))*l,this.spread=rt(e.mode==="depart"?.14:0,1,b(0,Math.min(.2,.26/e.length),i))*(1-b(1-Math.min(.24,.35/e.length),1,i));const d=h?b(.24,-.18,this.pitch)*b(-.81,.33,Math.sin(2.12*e.time+2.79*this.i)):0;this.beat=this.spread*(1-.98*l*d),this.y+=.014*this.beat*Math.cos(Ht*this.phase)}else this.spread=a*.26,this.beat=a*.24;i>=1&&(this.journey=null,e.mode==="depart"&&(this.visible=!1),this.since=0)}follow(t,e){const i=this.i,n=t.bird,a=t.brood.young[i],r=t.air.time;if(a.age<Rl||t.practice||t.encounters.alert||t.feeding||t.air.skipping||t.approaching===se[e]||t.signal?.child===i||n.perch===se[e]&&e!==0)return;const o=t.brood.sites[1-i],c=Qo.slice(0,a.age<85?3:a.age<113?5:Qo.length);let l=e;if(!e&&this.since>2.5+i*2.4)l=c[(i+t.nights)%3],l===o&&(l=c[(i+t.nights+1)%3]);else if(e&&r-this.lastOut>48&&!t.carry&&n.perch&&n.restTime>6+i*3){const h=se.indexOf(n.perch);c.includes(h)&&o!==h&&(l=h)}l!==e&&(this.lastSite=t.brood.sites[i]=l,this.lastOut=r,this.journey=ia(this,kn(se[l]),"fly",i?1:-1),t.note("The "+Ye[i]+" owlet flew to "+se[l].name.toLowerCase()),t.brood.nextBeg=Math.min(t.brood.nextBeg,r+this.journey.length+.3))}findFood(t,e){const i=t.bird,n=t.air.time;if(!e||t.site!==e||t.brood.young[this.i].age<Wd||i.restTime<14||n<this.nextHunt||t.carry||this.alert||t.feeding||t.listening||t.air.skipping||t.practice||t.brood.fed[this.i])return;this.nextHunt=n+4.5;let a=20,r=null;for(const o of t.life.animals){if(o.species==="rabbit"||o.mode!=="forage"&&o.mode!=="still"||o===t.quarry||n-o.heardAt>4.5)continue;const c=At(this,o),l=c+(o.mode==="still"?0:1.5);c>3.6&&l<a&&(a=l,r=o)}r&&(this.hunting={target:r,heading:Gt(this,r),stage:"watch",age:0},this.nextHunt=n+39)}solo(t,e,i){const n=this.hunting,a=n.target;if(n.age+=i,n.stage==="watch"){if(this.turn(Gt(this,a),i),this.crouch=.75*b(0,1.14,n.age),a.mode==="hidden"||t.listening||t.carry||this.alert||t.air.skipping){this.hunting=null;return}if(n.age>1.14){const r=$e(a.heading),o=a.speed*.7;this.journey=ia(this,Zi(a.x+o*r.x,a.z+o*r.z),"fly",this.i?1:-1,!0),n.stage="down",n.age=0}return}if(n.stage==="eat"){this.crouch=.6,this.peck=b(0,.28,n.age)*(1-b(.78,1.1,n.age)),this.turn(Gt(this,se[e]),i,5),n.age>1.22&&(this.journey=ia(this,kn(se[e]),"fly",this.i?-1:1,!0),n.stage="up",n.age=0);return}if(this.travel(i),this.journey){n.stage==="down"&&(this.beat*=.14);return}if(n.stage==="up"){this.hunting=null;return}a!==t.quarry&&a.mode!=="hidden"&&Qe(a,this)<.32&&t.foraged(this.i,a),n.stage="eat",n.age=0}chase(t,e){const i=se[t.site],n=yn(t,xn),a=kn(i),r=t.time,o=j((r-1.48)/(xn-1.48)),c=j((r-3.5)/(Ll-3.5)),l=b(0,1,o),h=b(0,1,c),d=l-h;this.x=rt(a.x,n.x,d),this.z=rt(a.z,n.z,d),this.y=rt(a.y,n.y,d)+.22*Math.sin(l*Math.PI)+.56*Math.sin(h*Math.PI),this.turn(r<3.1?Gt(a,n):Gt(n,a),e),this.crouch=b(.71,1.46,r)*(1-b(1.48,1.73,r))+b(2.44,2.61,r)*(1-b(2.95,3.54,r)),this.spread=b(0,.19,o)*(1-b(2.55,2.99,r))+b(0,.18,c)*(1-b(.82,1,c)),this.beat=c>0?this.spread:.23*this.spread,this.pitch=-.7*Math.sin(Math.PI*o)+.42*Math.sin(Math.PI*c),this.jump=Math.sin(Math.PI*o)+Math.sin(Math.PI*c),this.flare=b(.55,.91,o)*(1-b(2.52,2.87,r))+b(.65,.9,c)*(1-b(.9,1,c)),this.peck=b(2.58,2.85,r)*(1-b(3.04,3.4,r))}get enRoute(){return!!this.journey||!!this.hunting}get leaving(){return this.journey?.mode==="depart"?this.journey.time:null}update(t,e){const i=this.i,n=t.brood,a=n.young[i],r=n.sites[i],o=t.air,c=o.time,l=i?-1:1,h=t.encounters.active;if(this.since+=e,this.calling=Math.max(0,this.calling-e),this.phase=(this.phase+e*(4.39+.18*i+.44*(1-this.beat)))%1,this.spread=this.beat=this.jump=this.flare=this.pitch=this.bank=this.step=this.crouch=this.peck=this.reaching=0,this.cling=this.scamper=this.stride=0,this.alert=!!t.encounters.alert&&(!r||h?.child===i)||n.startled[i]>0,this.lastSite!==r&&(this.lastSite=r,this.nextPractice=c+i*4.8,this.visible=a.age<he,this.station=a.age>=Gs?"fork":a.age>=Os?"branch":"cup",this.place(r?kn(se[r]):this.roost(t,this.station)),this.heading=r?se[r].angle+1.15:2.57-l*.25,this.since=0),n.attended||n.empty){this.visible=!1,this.place(tl(a,i));return}if(!this.visible||(a.age>=he&&!this.departure&&(this.hunting=null,this.departure=!0,this.journey=ia(this,{x:this.x+l*92,y:this.y+40,z:this.z-182},"depart",l),this.journey.time=-.79-i*.42),this.departure&&o.skipping&&this.journey&&this.journey.time<0))return;if(h?.kind==="fox"&&h.child===i&&!r&&!this.departure){const m=tv(h),x=b(0,.56,h.time),y=j((h.time-.44)/1.21),M=b(.09,.364,m),w=b(.36,.96,m),T=w-.0046*Math.sin(w*Ht*25),_=b(.34,.41,m)*(1-b(.866,.966,m)),S=this.roost(t,"branch"),L=Ko;this.journey=null,this.fallen=!0,this.station="shelter",this.x=rt(rt(S.x,-.523,x),rt(Rs.x,Un.x,M),y),this.z=rt(rt(S.z,.517,x),rt(Rs.z,Un.z,M),y),this.y=rt(S.y+.19*Math.sin(x*Math.PI),De(this.x,this.z),y**1.83);const E=.36-.39*T,D=.636-.181*T;this.x=rt(rt(this.x,L.x,T),-1.46+.13*T+D*Math.sin(E),_),this.z=rt(rt(this.z,L.z,T),.11*(1-T)+D*Math.cos(E),_),this.cling=_,this.scamper=y*b(0,.1,M)*(1-b(.91,1,M));const C=M*At(Rs,Un)/.223;this.y=rt(this.y,L.y,T)+.024*Math.abs(Math.sin(Ht*C))*this.scamper,this.turn(y<1?2.42:m>.9?2.28:_>0?-E:Gt(Rs,Un),e),this.stride=_?(this.y-Un.y)/.237:C,this.step=Math.sin(Ht*this.stride)*Math.max(_,this.scamper),this.spread=.53*Math.sin(x*Math.PI)+Math.sin(y*Math.PI)*.84+_*(.64+.22*Math.sin(Ht*w*7))+.19*this.scamper,this.beat=this.spread,this.crouch=.53*(1-T)*y+.21*_*(1+Math.sin(this.stride*Ht*2));return}if(this.fallen&&(this.fallen=!1,this.since=0),t.practice?.child===i){this.chase(t.practice,e);return}if(!this.journey&&!this.departure&&!this.hunting&&this.findFood(t,r),this.hunting){this.solo(t,r,e);return}if(this.journey){this.travel(e);return}if(this.follow(t,r),this.journey)return;const d=Qe(this,t.bird)<10,u=t.carry&&(t.bird.perch===se[r]||t.approaching===se[r]&&d)||n.serving>0&&n.servingSite===r,f=n.serving>0&&n.servingSite===r&&(n.recipient===i||n.shared),p=(c+11.7*i)%26;if(!r){const m=n.serving>0&&n.servingSite===r?n.recipient:n.waitingAt(r),x=u&&m>=0?m===i?"feeding":"waiting":a.age>=Gs&&p<17.5?"fork":a.age>=Os?"branch":a.age>=30&&p<16?"rim":"cup";if(x!==this.station&&this.since>(u?.03:this.station==="shelter"?2.6:.74)){const y=this.station==="fork"||x==="fork",M=y?this.station==="branch"?"fork":"branch":x,w=this.roost(t,M);if(Qe(this,w)>.042){const T=y||this.station==="shelter";this.journey=ia(this,w,T?"fly":"hop",l)}if(this.station=M,this.journey)return}}this.place(r?kn(se[r]):this.roost(t,this.station));const v=2.58-.29*l,g=f&&!n.servingPrey;if(this.turn(g?Gt(this,Ls):u?Gt(this,t.bird):r?se[r].angle+1.08:v,e,u?6:3.8),!r&&this.station==="branch"&&!this.alert&&a.age>=Hd&&this.since>.25){this.exercised||(this.exercised=!0,this.nextPractice=c+i*4.8),c>=this.nextPractice&&(this.lastPractice=c,this.nextPractice=c+8.4+3.7*i+2.43*Math.sin(c*.41));const m=c-this.lastPractice,x=b(0,.46,m)*(1-b(1.55,2.17,m));if(this.beat=x*.91,this.spread=x*.91,this.crouch=.22*x*(1+Math.sin(Ht*this.phase)),a.age>=Vd){const y=j((m-2.38)/.49);this.jump=Math.sin(Math.PI*y),this.y+=.097*this.jump,this.x+=l*.019*this.jump,this.peck=b(2.78,2.94,m)*(1-b(3.22,3.57,m)),this.crouch=b(2.06,2.34,m)*(1-b(2.36,2.56,m))+this.peck*.64,this.spread+=this.jump*.49}}if(g){const m=n.mealProgress;this.peck=b(.24,.49,m)*(1-b(.69,.94,m)),this.crouch=this.peck*.91}else if(f){const m=n.mealProgress-(n.recipient!==i?.124:0);this.reaching=b(.26,.49,m)*(1-b(.71,.9,m)),this.peck=b(.56,.68,m)*(1-b(.75,.87,m))}if(t.vigil||t.air.time-t.aloneAt<3.4){const m=t.vigil?-1:t.air.time-t.aloneAt,x=i?.35:2.51;this.crouch+=.36*(1-b(x-.27,x+.42,m))}this.alert&&(this.crouch=.42),!u&&!this.alert&&a.age<30&&(this.crouch+=.15)}}const $d={follow:"Close follow",eyes:"Owl’s view",wide:"Wide follow"},gr=["follow","eyes","wide"],_h=(s,t,e,i)=>Yt(s+oe(0,Yt(t-s),e,i));class sv{lens=new Ui(35,1,.022,1480);mode="follow";reduced=!1;focus=1.32;aperture=3.2;zoom=1;yaw=0;pitch=0;dragging=!1;hold=0;first=!0;pivot=F();offset=F();aim=F();yawTrail=.08;roll=0;airborne=!1;zero=F();observed="follow";tracking=!1;nestShot=!1;restLook=0;roosting=0;lookingHome=!1;surveying=!1;orbitingHome=!1;get manualView(){return this.surveying||this.orbitingHome}lastGaze=0;lastTilt=0;orbitX=0;orbitY=0;lastSound=-1;pairArc=0;pairRoom=0;pairLift=0;watchingBelow=!1;get firstPerson(){return this.mode==="eyes"}get isPortrait(){return!this.firstPerson&&this.mode==="follow"&&!this.tracking}resize(t,e){this.lens.aspect=t/e,this.lens.updateProjectionMatrix()}resetSession(){this.first=!0,this.airborne=!1,this.surveying=this.lookingHome=this.orbitingHome=!1,this.watchingBelow=!1,this.lastSound=-1,this.roosting=0,this.roll=0,this.resetDrag()}cycle(t){this.set(gr[(gr.indexOf(this.mode)+1)%gr.length],t)}set(t,e){!this.first&&!e.bird.flying&&!e.listening&&this.isPortrait&&t!=="follow"&&this.startSurvey(e),this.mode=t,e.home&&t==="wide"&&!e.listening&&(this.surveying=!0),this.lookingHome=!1,this.resetDrag(),!e.bird.flying&&!e.listening&&!this.surveying&&(e.look=e.bird.perch?-.19:-.03)}watchNest(t){if(!t.home)return;t.listen(!1);const e=!this.lookingHome;this.surveying=!1,this.set("follow",t),this.lookingHome=e,this.surveying=!e}get watchingNest(){return this.lookingHome}resetDrag(){this.orbitingHome=!1,this.pitch=this.yaw=this.hold=this.orbitX=this.orbitY=0,this.zoom=1}startSurvey(t){this.surveying||((this.isPortrait||this.firstPerson)&&!this.first&&(t.intent=Yt(this.lastGaze),t.look=this.lastTilt),this.surveying=!0,this.lookingHome=!1)}survey(t,e,i){if(t.bird.flying||t.listening){this.pan(t,e,i);return}this.startSurvey(t),t.intent=Yt(t.intent+e),t.look=j(t.look-i,-1.26,.9),this.mode==="wide"&&(this.orbitY=j(this.orbitY-i,-1.3,.82))}pan(t,e,i){const n=t.bird;!n.flying&&this.firstPerson?(t.listening||this.startSurvey(t),t.intent=Yt(t.intent+e),t.look=j(t.look-i,-1.45,1.24)):n.flying?(this.yaw=Yt(this.yaw+e),this.pitch=j(this.pitch-i,-1.21,1.09)):(this.mode==="wide"&&!t.listening&&this.startSurvey(t),t.home&&!t.listening&&(this.orbitingHome=!0,this.lookingHome=!1),this.orbitX=Yt(this.orbitX+e),this.orbitY=j(this.orbitY-i,-1.3,.82),(this.mode==="wide"||t.listening)&&(t.intent=Yt(t.intent+e))),this.hold=3.4}magnify(t){this.zoom=j(this.zoom*Math.exp(t),.62,3.35)}attention(t,e){const i=t.bird,n=t.air.time;this.hold=Math.max(0,this.hold-e);const a=t.quarry,r=t.signal;let o=t.intent,c=t.look,l=0;const h=t.listening&&a,d=t.home;(!d||t.listening)&&(this.lookingHome=!1),i.flying&&(this.surveying=!1),d||(this.orbitingHome=!1);const u=d&&!this.lookingHome&&!t.carry&&!t.brood.attended&&!t.courtship?.found&&!t.watchingMeal&&!t.encounters.alert&&n-t.dawnTime>15&&(t.flights===0||i.restTime>=5.6);this.tracking=i.flying||t.listening||this.mode==="wide",this.nestShot=d&&!this.manualView&&(!u||!!t.vigil||n-t.aloneAt<16.7||!!t.encounters.active);const f=t.feeding||!this.surveying&&(t.watchingMeal||t.carry&&(d||t.brood.waitingAt(t.site)>=0)||this.lookingHome||this.nestShot);if(this.first&&(this.restLook=i.perch?.angle??i.heading),i.flying!==this.airborne&&(this.airborne=i.flying,this.resetDrag(),i.flying?this.yawTrail=i.heading:this.restLook=i.perch?.angle??i.heading),!this.dragging&&this.hold===0&&i.flying&&(this.yaw=_h(this.yaw,0,4.6,e),this.pitch=oe(this.pitch,0,4.6,e)),i.flying){o=i.heading+j(this.yaw,-2.09,2.09)+i.bank*.29,c=i.gamma*.66+this.pitch-.065;const S=t.guide?.point;if(S&&!this.dragging&&!this.hold){const L=At(i,S);L>.8&&(o=i.heading+j(Yt(Gt(i,S)-i.heading),-1.3,1.3),c=j(Math.atan2(S.y-i.y,L),-1.19,.66))}}else if(t.vigil&&d&&!this.surveying&&!t.listening){const S=t.vigil,L=S.elapsed-(S.last??0),E=S.last===null?2.24:1.74,D=b(E,E+.38,L)*(1-b(5.43,5.82,L)),C=b(9.16,9.47,L)*(1-b(12.42,12.78,L)),N=Gt(i,en);o=N+Yt(.54-N)*D+.78*C+.035*Math.sin(1.59*S.elapsed),c=rt(.16,-.072,D)-.11*C+.019*Math.sin(S.elapsed*2.04)}else if(t.courtship?.found&&d&&!t.listening&&!this.surveying){const S=t.courtship.wingmate;if(o=Gt(i,S),c=j(Math.atan2(S.y-i.y,At(i,S)),-.75,.51),t.courtship.chapter==="duet"&&t.courtship.close){const L=b(2.32,2.79,n-t.courtship.heard);o+=Yt(.32-o)*L,c=rt(c,-.17,L)}}else if(r||t.encounters.alert&&d&&!t.listening&&!this.surveying){const S=r?.point??Fs(t.encounters.alert);o=Gt(i,S),c=j(Math.atan2(S.y-i.y,At(S,i)),-1.19,.69)}else if((t.hunter||t.departing)&&!t.listening&&!this.surveying){const S=t.hunter??t.departing;o=Gt(i,S),c=Math.atan2(S.y+.18-i.y,At(i,S))}else if(t.practice&&t.site===t.practice.site&&!this.surveying){const S=yn(t.practice);o=Gt(i,S),c=Math.atan2(S.y-i.y,At(S,i))}else if(!t.listening&&f){const S=t.brood.recipient,L=t.feeding&&S>=0?t.young[S]:d?hi:kn(i.perch),E=t.offering,D=d?.38*b(.24,.52,E)*(1-b(.787,1,E)):0;o=Gt({x:i.x-D,z:i.z+D*.11},L),c=(d?-.149:.015)-.05*Math.sin(4.6*t.brood.serving)}else if(h&&!this.firstPerson){const S=a.sound;o=Gt(i,S),c=Math.atan2(a.y-i.y,At(i,S)),this.lastSound!==a.id&&(this.orbitX=0,this.orbitY=0),o+=this.orbitX,c+=this.orbitY}else if(this.isPortrait&&!this.surveying){const S=(i.restTime+1)%23.7,L=S<6.1?1.12:S<9.76?.59:S<10.78?.33:S<12.14?.08:S<17.72?.89:1.22,E=u?1.437:this.restLook;if(o=E+L+.009*Math.sin(n*.65),c=(S>9.76&&S<12.14?-.44:-.06)+.008*Math.sin(n*.91),!t.carry&&!this.dragging&&this.hold===0){const D=i.restTime%(48.31-22*t.air.wet);l=b(16.1,16.57,D)*(1-b(18.94,19.46,D))*(1-t.call),o+=l*(E+1.94-o+.122*Math.sin(n*8.3)),c+=l*(-1.04+.13*Math.cos(n*9.4))}}let p;!t.listening&&(f||!this.surveying&&t.practice)?p=o-.133:this.isPortrait&&!this.surveying&&(p=u?1.435:this.restLook),t.vigil&&d&&!this.surveying&&!t.listening&&(p=-1.18);const v=t.meal&&!i.flying?kd(t.meal,n):null,g=v?.dip??0,m=t.courtship?.firstNight&&t.air.skipping&&i.perch&&!t.carry&&!t.listening&&!t.call&&!this.surveying?b(.08,.72,t.air.night):0;this.roosting=oe(this.roosting,m,m>this.roosting?3.9:7.2,e);const x=this.roosting*(i.flying||t.listening||t.carry||t.call||v||this.surveying?0:1);x>0&&(o+=x*Yt(i.heading+.48-o),c=rt(c,-.45,x),l*=1-x);const y=t.offering,M=t.carry??t.meal?.kind??(t.feeding?t.brood.servingPrey:null),w=v?.contact??b(.067,.115,y)*b(.201,.142,y),T=b(.464,.516,y)*b(.661,.574,y),_=M?{depth:Ra[M],hold:v?.hold??1-b(.134,.186,y),pick:w,tug:v?.pull??0}:void 0;return v&&(p=o=i.heading,c=-.12-.953*g+.69*v.lift+.11*v.pull,l=0),this.lastSound=t.selected?.id??-1,{bearing:o,bow:g+.106*x,settle:g*.36+.235*x,eyelids:Math.max(g*.56+.34*(v?.gulp??0),b(.06,.87,x)),gulp:v?.gulp,gape:v?.gape??Math.max(w,T)*.46,prey:_,stance:p,pitch:c,call:t.call,display:t.voices.display("call",n),listening:t.listening||!!t.vigil,offering:t.offering,small:t.feeding&&t.brood.recipient>=0?1-b(23,43,t.brood.young[t.brood.recipient].age):0,outlying:!d,preen:l,startle:t.startle}}framePair(t,e,i,n,a,r){let o=0;const c=i.x-n.x,l=i.z-n.z,h=c*c+l*l;if(h>.01)for(const y of _a(t)){const M=y.x-t.x-n.x,w=y.z-t.z-n.z,T=j((M*c+w*l)/h),_=y.tip+.85-t.y-rt(n.y,i.y,T);if(T===0||_<=0)continue;const S=Math.hypot(M-T*c,w-T*l)-y.radius,L=b(0,.43,T)*b(3.5,.64,S);o=Math.max(o,L*Math.min(4.2,_/Math.max(T,.33)))}this.pairLift=oe(this.pairLift,o,o>this.pairLift?6:2.4,r),i.y+=this.pairLift;const d=n.clone().sub(i),u=d.length();d.normalize();const f=F(-d.z,0,d.x).normalize(),p=f.clone().cross(d),v=Math.tan(a*Math.PI/360),g=.95+.14*b(.51,.37,this.lens.aspect),m=y=>{const M=(Math.abs(y.dot(f))+g)/(v*this.lens.aspect),w=(Math.abs(y.dot(p))+.88)/v;return Math.max(M,w)-y.dot(d)},x=j(Math.max(m(n.clone().negate()),m(e.clone().sub(n)))-u,0,5);this.pairRoom=oe(this.pairRoom,x,x>this.pairRoom?9.5:1.7,r),i.addScaledVector(d,-this.pairRoom)}update(t,e,i){this.lastGaze=e.gazeBearing,this.lastTilt=e.tilt;const n=t.bird,a=this.lens,r=t.air.time;let o=this.first||this.observed!==this.mode;(o||!n.flying||!t.courtship?.wingmate.flying)&&(this.pairArc=this.pairRoom=this.pairLift=0);const c=me(n),l=e.landing;l?c.add(l.offset):e.takingOff&&c.copy(e.takingOff);const h=l?i*b(0,.16,l.time+.5*i):i,d=F(),u=F();let f=1,p=0,v=-1,g=0,m=35;const x=this.mode==="wide",y=j(1.34-a.aspect,0,1),M=this.reduced?0:1,w=t.encounters.active,T=w&&t.home&&(!t.listening||t.signal?.child===-1)&&!this.manualView&&!x&&w.escape<2&&(!this.reduced||this.lookingHome||t.listening),_=!!T&&(w.kind==="fox"||w.kind==="raccoon");this.watchingBelow!==_&&t.home&&!this.manualView&&!t.listening&&!this.reduced&&!x&&(o=!0),this.watchingBelow=_;const S=t.practice?.site===t.site?t.practice:null,L=t.hunter,E=!x&&!this.reduced&&!t.listening&&!this.manualView?t.departing:null,D=!!(L||S)&&!x&&!this.reduced&&!t.listening&&!this.manualView;if(a.near=this.firstPerson?.044:.022,this.firstPerson){a.position.copy(e.eye);const C=e.gazeBearing,N=e.tilt;a.rotation.set(N,-C,M*(-n.bank*.1-e.tilt*.005),"YXZ"),m=(t.listening?55:74)+y*11,v=t.selected?At(n,t.selected):11,f=t.listening?.5:0}else{if(n.flying){this.yawTrail=_h(this.yawTrail,n.heading,this.reduced?5.5:8.7,i);const A=this.yawTrail+this.yaw,I=$e(A),B=(x?3.85:2.14)+Math.min(1.08,n.speed*.049)+y*1.11,k=t.guide?.to.kind==="hunt",O=j(n.gamma*(k?.83:.63)+this.pitch-.294-(k?.112:0),-1.26,1.05),G=B*Math.cos(O);d.set(-I.x*G,-B*Math.sin(O),-I.z*G);const z=x?.88:.46;u.set(I.x*z,.105+z*Math.sin(O)*.61,I.z*z),m=(x?62:49)+y*7+M*b(7,19,n.speed)*7,g=-n.bank*(this.reduced?.028:.178),f=k?.59:.34;const q=t.courtship;if(q?.attack&&!x&&!k&&!this.dragging&&!this.hold){const J=q.attack,it=b(.08,1.2,J.t)*(1-b(3.93,5.61,J.t))*(1-b(0,1.47,J.retreat));d.lerp(F(-I.x*3.27,.44,-I.z*3.27),it),u.y+=it*.51,m+=it*6.4}if(q?.wingmate.flying&&!t.listening&&!x&&!k){const J=q.wingmate,it=me(J).sub(c),W=it.length(),et=b(14,8.5,W)*b(.22,1.34,n.airTime)*(1-b(.27,.86,Math.abs(this.yaw)))*(1-b(.62,1.25,Math.abs(n.gamma))),dt=r-q.joined,ct=q.assisted&&!this.dragging&&!this.hold&&!this.reduced?b(.8,9.47,dt)*(1-b(12.49,19.38,dt)):0,ut=t.approaching===Ot?.46:1.27,Tt=this.pairArc+=j(ct-this.pairArc,-ut*i,1.27*i),ht=Tt*Math.PI*.96,Rt=$e(A+ht),Nt=it.clone().multiplyScalar(.47),Pt=.77*b(.51,.37,a.aspect),zt=5.26+.96*b(2.2,5,W)+1.96*y+Pt,Wt=.78+1.85*Math.sin(ht)-1.29*Tt-this.pitch*zt,Kt=Nt.clone().add(F(-Rt.x*zt,Wt,-Rt.z*zt)),re=Nt.clone().add(F(I.x*.24,.047,I.z*.24)),ie=32+y*44+b(3.52,7,W)*16;p=et,this.framePair(c,it,Kt,re,ie,i),d.lerp(Kt,et),u.lerp(re,et),m=rt(m,ie,et),g*=1-.81*et,v=rt(B,d.distanceTo(u),et),f=1.25}}else if(T&&w&&w.kind==="rival"){const A=Fs(w);u.copy(me(A)).sub(c),d.set(.36,.52,.23),v=d.distanceTo(u),f=.65,m=12+y*6}else if(T&&w){const A=w.kind==="fox"?t.young[w.child]:Ir(w),I=w.kind==="crows",B=w.kind==="fox",k=B?A.y-De(A.x,A.z):0,O=b(.19,1.49,k),G=(I?.34:B?.07+O*1.16-.66*b(4.45,5.97,k):1.207)+this.orbitX,z=I?7.85:B?rt(4.54,2.08,O):1.973;u.copy(me(A)).sub(c),I&&(u.y+=1.55,u.z-=.4),B?(u.lerp(me(Fs(w)).sub(c),.48*(1-O)*(1-b(0,.92,w.escape))),u.y+=.29):I||(u.z+=.136,u.y+=.056),d.copy(u).add(F(Math.sin(G)*z,(I?-1.14:B?1.03-.59*O:.747)-this.orbitY*z,Math.cos(G)*z)),m=(I?43:B?39-9*O:29)+y*(B?46:26),v=d.distanceTo(u),f=I?.71:1.41}else if(E){const A=(E.i?-1:1)*Math.atan2(92,182),I=Math.cos(n.perch.angle-A),B=A-Math.sign(I)*.68+this.orbitX,k=.42+1.28*b(.56,.08,Math.abs(I));d.set(-Math.sin(B)*1.97,k-this.orbitY*1.8,Math.cos(B)*1.97),u.copy(me(E)).sub(c),u.y+=.23,v=u.distanceTo(d),u.sub(d).setLength(2.65).add(d),m=43-29*b(3,32,v)+y*17,f=.6}else if(L?.hunting&&D){const A=kn(n.perch),I=L.hunting.stage==="watch"?L.hunting.target:L,B=L.hunting.heading+this.orbitX,k=At(A,I),O=$e(B),G=b(0,.92,L.hunting.age),z=L.hunting.stage==="watch"?G:b(0,1.2,k);u.copy(me(L)).sub(c),u.y+=.21,d.copy(u).add(F(-O.z*2.4-O.x*1.58,1.16-this.orbitY*2.7,O.x*2.4-O.z*1.58)),m=29+z*9+y*25,v=d.distanceTo(u),f=1.32}else if(S&&D){const A=t.young[S.child],I=yn(S),B=(n.perch?.angle??0)+this.orbitX+.33,k=b(0,1.3,S.time)*(1-b(4.6,5.73,S.time));u.copy(me(A)).lerp(me(I),.174*(1-b(1.5,2.38,S.time))).sub(c),u.y+=.19;const O=b(1.42,2.46,S.time)*(1-b(3.68,4.87,S.time)),G=3.53-O*1.61;d.set(Math.cos(B)*G,1.3+O*.31-this.orbitY*G,Math.sin(B)*G),d.addScaledVector(u,.84*k),v=d.distanceTo(u),m=44-12*O+y*23,f=1.07}else if(t.listening||x){const A=t.signal,I=A?{sound:A.point,y:A.point.y}:t.listening?t.selected:null,B=I?Gt(n,I.sound)+this.orbitX:t.intent,k=$e(B),O=I?1.44:x?2.75:1.67,G=I?.41:.54,z=I?Math.atan2(I.y-n.y-G,At(n,I.sound)+O):-.27,q=j(z+this.orbitY,-1.35,.85),J=I?.34*(1-y*.72):0;if(d.set(-k.x*O-k.z*J,G-Math.sin(q)*O,-k.z*O+k.x*J),I){const it=At(n,I.sound);u.set(k.x*it,I.y-n.y+.14+Math.tan(this.orbitY)*it,k.z*it),v=d.distanceTo(u),u.sub(d).setLength(2.35).add(d)}else u.set(k.x*.97,.1+Math.tan(q),k.z*.97);m=A?22:I?30:x?59:43,f=I?1.28:.85}else if(t.home&&!this.manualView&&!this.lookingHome&&!t.carry&&(t.vigil||r-t.aloneAt<10.5)){const A=r-t.aloneAt,I=t.vigil?0:M*b(.52,4.17,A)*(1-b(7.23,10.5,A)),B=this.orbitX-.193+.34*I,k=2.1-.98*I,O=.24+.092*I-this.orbitY*k;u.set(rt(-.34,-.818,I),rt(.123,-.034,I),rt(-.11,.071,I)),d.copy(u).add(F(Math.sin(B)*k,O,Math.cos(B)*k)),m=rt(26+y*35,25+y*22,I),v=d.distanceTo(u),f=2.89+1.2*I}else if(t.home&&t.courtship?.found&&!this.manualView){const A=this.orbitX-.193+.372*M*b(-.24,1.65,r-t.courtship.heard)*(1-b(3.62,6.9,r-t.courtship.heard)),I=this.lookingHome?1.71:2.1;u.set(-.34,.123,-.11),d.copy(u).add(F(Math.sin(A)*I,.24-this.orbitY*I,Math.cos(A)*I)),m=26+y*35,v=d.distanceTo(u),f=2.89}else if(t.home&&t.brood.attended&&!this.manualView){const A=t.feeding||!!t.carry,I=!A&&(this.lookingHome||t.watchingMeal),B=1-b(1,17,t.brood.young[0].age),k=I?1:0,O=this.orbitX+(A?.09:I?.29:.21),G=A?1.74:I?1.21-.59*B:2.1,z=(I?.32+.036*B:.44)-this.orbitY*G;u.set(I?-.816:-.47,I?-.018-.056*B:.083,I?.119:.037),d.copy(u).add(F(Math.sin(O)*G,z,Math.cos(O)*G)),m=I?22+y*19:27+y*37,f=2.4+k*2.35,v=d.distanceTo(u)}else if(t.site>0&&t.brood.sites.some((A,I)=>A===t.site&&t.young[I].visible&&t.young[I].leaving===null)&&n.perch&&!this.surveying){const A=n.perch,I=A.angle-this.orbitX,B=me(kn(A)).sub(c);u.copy(B).multiplyScalar(.53),u.y=.02,d.copy(u).add(F(-Math.sin(I)*1.58,.257-this.orbitY*1.6,Math.cos(I)*1.58)),m=32+y*35,v=d.distanceTo(u),f=2.45}else{const A=t.home&&!this.nestShot,I=this.nestShot,B=t.brood.young,k=Math.max(...B.map((Rt,Nt)=>t.brood.sites[Nt]||Rt.age>=he?0:Rt.age)),O=I&&!t.feeding&&!t.carry?b(54,61,k):0,G=I&&(t.feeding||!!t.carry),z=I&&!G&&t.brood.atNest&&(this.lookingHome||t.watchingMeal),q=b(28,33.2,k),J=z?1-O:0,it=q*J*b(.84,1.51,a.aspect),W=q*J*b(.86,.48,a.aspect),et=I?(G?-.318:.08)-.13*J-.19*it-.27*W:A?.245:this.restLook-1.17,dt=I?1.71+O*.475+.23*it+.49*W:A?1.317:1.49,lt=et+this.orbitX+M*.018*Math.sin(r*.286),ct=(I?.27-O*.095+J*.043:A?-.012:.11)-this.orbitY,ut=I?rt(G?-.473-.056*y:-.378-O*.153,-.816-y*.013,J)+.241*it-.035*W:A?(this.manualView?.018:.284)*(1-y*1.23):.081*(1-y);d.set(Math.sin(lt)*dt*Math.cos(ct),Math.sin(ct)*dt,Math.cos(lt)*dt*Math.cos(ct)),u.set(ut*Math.cos(this.orbitX),I?rt(.016+O*.43,-.044+.209*q,J):.026+Math.min(.12,(this.zoom-1)*.078),-ut*Math.sin(this.orbitX)),t.home||(d.applyAxisAngle(F(0,1,0),-2*this.restLook+Math.PI),u.applyAxisAngle(F(0,1,0),-this.restLook)),A&&(u.x/=Math.max(1,this.zoom),u.z/=Math.max(1,this.zoom));const Tt=n.mode==="earth";Tt&&(d.y+=.325,u.y-=.022,u.x-=.056*y,d.multiplyScalar(1+.155*y));const ht=I||Tt?0:b(1.07,2.93,this.zoom);if(ht){const Rt=e.eye.clone().sub(c);u.x=rt(u.x,Rt.x,.75*ht),u.z=rt(u.z,Rt.z,.75*ht),u.y=rt(u.y,Rt.y-.012,.72*ht)}f=I?2.38-O*1.4:3.19+9.33*ht,m=(I?35+10*O:34.7)+y*(I?32:9),z?(m=rt(m,17.9+10.8*q+y*(21+8*q),J)+6.4*it+4*W,f=2.29-O*1.32):G&&(m=30+40*y),v=I?d.distanceTo(u):d.distanceTo(e.eye.clone().sub(c))}const C=o?1:1-Math.exp(-h*(n.flying?12.7:E?9:t.listening?6.3:this.dragging?18:4.31));if(!o&&D){const A=this.offset.sub(this.aim),I=d.sub(u),B=Math.atan2(A.x,A.z),k=Yt(Math.atan2(I.x,I.z)-B),O=B+j(k*C,-i*3.9,i*3.9),G=oe(Math.hypot(A.x,A.z),Math.hypot(I.x,I.z),9,i);this.aim.lerp(u,1-Math.exp(-i*22)),this.offset.set(G*Math.sin(O),oe(A.y,I.y,10,i),G*Math.cos(O)).add(this.aim)}else if(!o&&(!n.flying||this.offset.dot(d)<0)&&this.offset.lengthSq()>.01){const A=Math.hypot(d.x,d.z),I=Math.atan2(this.offset.x,this.offset.z),B=Math.atan2(d.x,d.z),k=n.flying?24:this.dragging?7.5:this.reduced?2.5:4.3,O=I+j(Yt(B-I)*C,-k*h,k*h),G=oe(Math.hypot(this.offset.x,this.offset.z),A,8,h);this.offset.set(G*Math.sin(O),oe(this.offset.y,d.y,8,h),G*Math.cos(O))}else this.offset.lerp(d,C);!D&&this.offset.lengthSq()<.397&&this.offset.setLength(.63),(o||!D)&&this.aim.lerp(u,C),this.roll=o?g:oe(this.roll,g,9,i),this.pivot.copy(c).add(this.aim),a.position.copy(c).add(this.offset);const N=this.clip(D?this.pivot:c,a.position,!n.flying,p);!n.flying&&N<1&&(m+=Math.min(23,(1-N)*m*.85),v>0&&!t.listening&&(v=a.position.distanceTo(D?this.pivot:e.eye))),a.up.set(0,1,0),a.lookAt(this.pivot),a.rotateZ(this.roll),v<0&&(v=Math.max(.14,a.position.distanceTo(c)))}a.fov=o?m/this.zoom:oe(a.fov,m/this.zoom,11.4,h),a.fov=j(a.fov,11,94),this.focus=o?v:oe(this.focus,v,9,i),this.aperture=o?f:oe(this.aperture,f,7.6,i),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.first=!1,this.observed=this.mode}clip(t,e,i,n){const a=this.zero.copy(e).sub(t),r=a.x**2+a.z**2;let o=1;if(r>.001)for(const c of _a(t)){const l=c.x-t.x,h=c.z-t.z,d=j((l*a.x+h*a.z)/r);if(t.y+a.y*d>c.tip+.13)continue;const f=c.radius+.14,p=(a.x*d-l)**2+(a.z*d-h)**2;if(i){const g=Math.hypot(l,h),m=(g-f)/Math.sqrt(r);if(m<=0||m>=1)continue;const x=b(f,Math.min(f+.74,g),Math.sqrt(p));o=Math.min(o,rt(m,1,x));continue}if(p>f*f)continue;const v=d-Math.sqrt((f*f-p)/r);v>.15&&(o=Math.min(o,v))}return o=rt(o,1,n),e.copy(t).addScaledVector(a,o),e.y=Math.max(e.y,De(e.x,e.z)+.28),o}}const av=`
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
`,rv=`
varying vec3 vDir;
void main() {
 vDir=position;
 vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=p.xyww;
}
`,ov=av+`
varying vec3 vDir;
void main(){gl_FragColor=vec4(firmament(normalize(vDir)),1.);}
`;class lv{sun=new zs;ambient=new zr;bounce=new zs;key=new $;target=new $;mood={ripple:{value:new $(0,0,-30)},disturbance:{value:Array.from({length:8},()=>new _e(0,-40,0,0))},clouds:{value:null},hazeColor:{value:new $t},sunDir:{value:new $},moonDir:{value:new $},sun:{value:1},dusk:{value:1},night:{value:0},overcast:{value:0},moon:{value:0},seconds:{value:0},keyLight:{value:new $t},ambientLight:{value:new $t},haze:{value:.004},drift:{value:new ee},wind:{value:new ee},wet:{value:0}};fog=new ul("#9d9e99",.005);constructor(t,e){this.mood.clouds.value=e.maps.sky;const i=new Ie(new Vn(1300,48,24),new di({uniforms:this.mood,vertexShader:rv,fragmentShader:ov,depthWrite:!1,side:1}));i.frustumCulled=!1,i.renderOrder=800;for(const r of[i,this.sun,this.ambient,this.bounce])r.layers.enable(1);const n=this.sun;n.castShadow=!0;const a=n.shadow;a.mapSize.set(2048,2048),a.camera.near=.1,a.camera.far=146,a.radius=2.3,a.bias=-18e-5,a.normalBias=.013,t.fog=this.fog,t.add(i,n,n.target,this.ambient,this.bounce)}update(t,e,i){const n=this.mood,a=t.sunBearing,r=t.solar,o=n.sunDir.value.set(Math.sin(a)*Math.cos(r),Math.sin(r),-Math.cos(a)*Math.cos(r)),c=n.moonDir.value.set(-.224,.243+t.night*.187,-.94).normalize(),l=t.rain+.42*t.fog,h=t.sunlight,d=t.night,u=t.dusk;n.dusk.value=u,n.moon.value=t.moonlight,n.night.value=d,n.sun.value=h,n.overcast.value=j(l),n.seconds.value=t.time,n.wind.value.set(t.wind.x,t.wind.z),n.drift.value.set(t.drift.x,t.drift.z),n.wet.value=t.groundWet;const f=n.hazeColor.value.setRGB(.497,.637,.731);f.lerp(Pn.setRGB(rt(.054,.269,h),rt(.061,.231,h),rt(.096,.211,h)),u),f.lerp(Pn.setRGB(.25,.334,.413),j(l)),f.lerp(Pn.setRGB(.035,.065,.099),d),this.fog.color.copy(f),this.fog.density=n.haze.value=.0039+t.fog*.018+t.rain*.003+d*.0011,this.key.copy(o).lerp(c,b(.16,.68,d)).normalize(),this.key.y=Math.max(.15,this.key.y),this.key.normalize();const p=this.sun.shadow,v=i?6.8:24;Object.assign(p.camera,{left:-v,right:v,bottom:-v,top:v}),p.camera.updateProjectionMatrix(),p.normalBias=i?.0022:.012,this.sun.position.copy(e).addScaledVector(this.key,65),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.color.setRGB(1,.904,.79).lerp(Pn.setRGB(1,.555,.271),u),this.sun.color.lerp(Pn.setRGB(.476,.684,1),d),this.sun.intensity=(h*rt(3.48,5.15,u)+d*.57*t.moonlight)*(1-l*.78),this.ambient.color.setRGB(.645,.792,1).lerp(Pn.setRGB(.34,.565,.85),d),this.ambient.groundColor.setRGB(.373,.291,.204).lerp(Pn.setRGB(.077,.11,.161),d),this.ambient.intensity=rt(rt(1.18,1.85,h),.49,d)*(1-l*.18),this.bounce.position.set(-3,1.7,4),this.bounce.intensity=(.53+.32*h)*(1-d*.82),this.bounce.color.setRGB(.83,.84,1).lerp(Pn.setRGB(1,.82,.68),u*h),n.keyLight.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI),n.ambientLight.value.copy(this.ambient.color).multiplyScalar(this.ambient.intensity/Math.PI)}}const Pn=new $t,Kd=`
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
`;function Zd(s){return s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float")?1016:1009}const cv=`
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
`;class hv{constructor(t){this.gl=t;const e=t.extensions.has("EXT_color_buffer_float")?Math.min(2,t.capabilities.maxSamples):0;this.rt=new wi(8,8,{type:Zd(t),depthTexture:new ns(8,8,1014),samples:e}),this.material=new di({uniforms:{frame:{value:this.rt.texture},depthTex:{value:this.rt.depthTexture},resolution:{value:new ee(8,8)},focus:{value:1},aperture:{value:0},night:{value:0},adapt:{value:0},nearPlane:{value:0},farPlane:{value:0},grain:{value:0},exposure:{value:1}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:cv,depthTest:!1,depthWrite:!1}),this.scene.add(new Ie(new bn(2,2),this.material))}gl;rt;scene=new wa;screen=new Vs(-1,1,1,-1,0,1);material;resize(t,e){this.rt.setSize(t,e),this.material.uniforms.resolution.value.set(t,e),this.gl.setSize(t,e,!1)}draw(t,e,i,n,a,r=0){const o=this.material.uniforms;o.focus.value=n,o.aperture.value=a,o.nearPlane.value=e.near,o.farPlane.value=e.far,o.night.value=i.night,o.adapt.value=r,o.exposure.value=1.07+.64*i.night+.28*i.rain+r*(.24+i.night*1.96),o.grain.value=j(Math.floor(i.time*17)%127,0,127),this.gl.setRenderTarget(this.rt),this.gl.render(t,e),this.gl.setRenderTarget(null),this.gl.render(this.scene,this.screen)}dispose(){this.material.dispose(),this.rt.dispose()}}const _i=1024,ws=512;class dv{shade=new Uint8Array(_i*_i*4);constructor(){const t=ws/_i;for(let e=0;e<_i;e++){const i=(e+.5)*t-ws/2;for(let n=_i/2-110;n<_i/2+269;n++){const a=(n+.5)*t-ws/2,r=j(-zi(a,i)*.16+.012,0,2);this.shade[(e*_i+n)*4+3]=Math.round(r*127.5)}}for(const e of Bs)this.paint(e.x,e.z,e.height*.18,e.height,1);for(const e of se)e.kind!=="post"&&this.paint(e.x-1.35,e.z,1.1,3,.64)}paint(t,e,i,n,a){const r=(t/ws+.5)*_i,o=(e/ws+.5)*_i,c=Math.max(1.4,i*1.44*_i/ws);for(let l=Math.max(0,Math.floor(o-c));l<Math.min(_i,o+c);l++)for(let h=Math.max(0,Math.floor(r-c));h<Math.min(_i,r+c);h++){const d=((l-o)**2+(h-r)**2)/(c*c);if(d>1)continue;const u=4*(l*_i+h),f=(1-d)*a*255;n>=3.5&&(this.shade[u]=Math.max(this.shade[u],f),this.shade[u+2]=Math.max(this.shade[u+2],Math.min(255,n*10*(1-d*.78)))),this.shade[u+1]=Math.max(this.shade[u+1],f*(n>3.5?.71:1))}}texture(){const t=new Us(this.shade,_i,_i);return t.magFilter=1006,t.minFilter=1008,t.generateMipmaps=!0,t.needsUpdate=!0,t}}const uv=`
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
`;function fv(s,t,e){const i=new wa,n=new Vs(-1.14,1.14,1.84,-.08,.1,8),a=new zs(16772554,1.42);a.position.set(2,4,3),i.add(new zr(14938111,10454098,2.65),a,new Ie(t,e)),n.position.set(-.15,0,3);const r=new wi(384,320,{samples:4,generateMipmaps:!0,minFilter:1008}),o=s.getRenderTarget();return s.setClearColor(0,0),s.setRenderTarget(r),s.render(i,n),s.setRenderTarget(o),r}class pv{rows=[];x=-1024;z=-1024;shade=new dv;constructor(t,e,i,n){const a=Me(7058),r={willow:[],stone:[],fern:[],weed:[]},o=(c,l,h,d)=>{const u=Fi(l,h);if(u<(c==="stone"?-.18:.025)||se.some(g=>At(g,{x:l,z:h})<2.32))return;const f=c==="stone",p=f?u-d*.33:u-.054,v=d*(f?.49+a()*.74:.78+a()*.5);r[c].push({x:l,z:h,matrix:ya({x:l,y:p,z:h},a()*Ht,d,v,d*(.77+a()*.55))}),(f||c==="willow")&&this.shade.paint(l,h,d*(f?.99:.78),d*(f?.69:1.61),.89)};for(let c=0;c<17400;c++){const l=a()*431-213,h=a()*431-213,d=zi(l,h);if(d<-.25)continue;const u=b(9,1,d),f=Bn(l,h),p=Pe(l*.079+26,h*.079);if((p>.07||u>.6)&&a()<.072+f*.21+u*.69){const v=.45+a()**2*1.33;for(let g=0;g<2+a()*3;g++)o("willow",l+a()*4-2,h+a()*4-2,v*(.59+.51*a()))}else if(a()<.23+f*.4+u*.24){const v=a()>.29+f*.57?"weed":"fern";for(let g=0;g<3;g++)o(v,l+a()*2,h+a()*2,.67+a()*.97)}if(a()<u*.57+b(.48,.84,p)*.28){const v=.36+a()**3*1.46;for(let g=0;g<4;g++)o("stone",l+a()*2.4,h+a()*2.4,v*(.14+a()**2))}}for(let c=0;c<77;c++){const l=a()*Ht,h=2+a()*20;o(c%4===2?"fern":"weed",Math.sin(l)*h,Math.cos(l)*h,.64+a()*.8)}for(const c of["willow","fern","weed","stone"]){const l=r[c],h=c==="stone"?Pi(e.maps.stone,e.maps["stone-n"],.74,11316895):new Nn({side:2,map:e.maps[c],color:c==="willow"?11712913:10855552,alphaTest:.34});c!=="stone"&&(h.onBeforeCompile=v=>{v.uniforms.disturbance=n.disturbance,v.uniforms.seconds=n.seconds,v.uniforms.wind=n.wind,v.vertexShader=`uniform vec4 disturbance[8];uniform vec2 wind;uniform float seconds;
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
      `)});const d={stone:180,willow:180,fern:120,weed:160}[c],u=new Ps(e.meshes[c],h,d),f={stone:37,willow:35,fern:18,weed:16}[c];u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const p={kind:c,items:l,object:u,radius:f};if(c==="willow"){const v=fv(i,e.meshes.willow,h),g=new Ps(new bn(2.28,1.92).translate(0,.88,0),new Nn({map:v.texture,side:2,alphaTest:.23,color:14013893}),l.length*3);g.frustumCulled=!1,g.layers.enable(1),t.add(g),p.far=g}this.rows.push(p)}}update(t,e){if(Math.abs(t-this.x)+Math.abs(e-this.z)<3)return;this.x=t,this.z=e;const i=new kt,n=new kt,a=new kt;for(const r of this.rows){let o=0,c=0;const l=r.radius,h=r.object,d=r.far,u=[],f=m=>(m.x-t)**2+(m.z-e)**2;for(const m of r.items)f(m)<l*l&&u.push(m);const p=h.instanceMatrix.count;u.length>p&&u.sort((m,x)=>f(m)-f(x));const v=u.length>p?Math.sqrt(f(u[p])):l,g=d?r.items:u;for(const m of g){const x=(m.x-t)**2+(m.z-e)**2;let y=0;if(x<v*v&&o<p&&(y=j((v-Math.sqrt(x))*.27),a.copy(m.matrix),d||a.multiply(i.makeScale(1,y,1)),h.setMatrixAt(o++,a)),d&&y<1&&x<36100)for(let M=0;M<3;M++)a.copy(m.matrix).multiply(n.makeRotationY(M*1.046)),a.multiply(i.makeScale(1,(1-y)*(1-.1*M),1)),d.setMatrixAt(c++,a)}h.count=o,h.instanceMatrix.needsUpdate=!0,d&&(d.count=c,d.instanceMatrix.needsUpdate=!0)}}}function mv(s,t){let e=bl(s),i=e+t*53;for(let n=0;n<11;n++){const a=(e+i)*.5;zi(a,s)>0?i=a:e=a}return(e+i)*.5}function gv(s,t,e,i){const n=Me(24865),a=[],r=[];for(const p of[-1,1])for(let v=-231;v<231;v+=.65+n()*.41){const g=mv(v,p),m=Pe(g*.088,v*.081+9),x=Pe(g*.21,v*.073);if(m>.04&&n()<.29+.42*m){const w=.17+.73*n()**2;for(let T=0;T<4+n()*5;T++){const _=g+(n()*2-.81)*2.6*p,S=v+(n()-.5)*4,L=Fi(_,S),E=w*(.17+n()**2*1.2);L<-.51*E||(a.push(ya({x:_,y:L-.11*E,z:S},Ht*n(),E,E*(.25+n()*.48),E*(.77+n()*.87))),i.paint(_,S,E*1.23,1,.71))}}if(x<-.34||m>.61||n()<.21)continue;const y=.71+n()*2.62,M=.58+.64*n()+.34*x;for(let w=0;w<6+n()*9;w++){const T=g+(n()-.56)*y*p,_=v+(n()-.5)*2.46,S=Fi(T,_);if(S<-.42||S>.34)continue;const L=M*(.55+n()*.58);r.push(ya({x:T,y:S-.038,z:_},n()*Ht,.63+n()*.48,L,.67+n()*.53))}}const o=new Vn(1,14,10),c=o.getAttribute("position");for(let p=0;p<c.count;p++){const v=c.getX(p),g=c.getZ(p),m=c.getY(p),x=1+.18*Pe(v*3+m,g*2);c.setXYZ(p,(v+.21*m)*x,(m-.13*g)*x,g*x)}o.computeVertexNormals();const l=Pi(t.maps.moss,void 0,0,12369859);l.roughness=.65,l.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float grain = dot(diffuseColor.rgb, vec3(.25, .6, .15));
      diffuseColor.rgb = mix(vec3(.97, 1., 1.05) * grain, diffuseColor.rgb, .36);
    `)};const h=Rr(o,l,a);h.layers.enable(1);const d=new Te;for(let p=0;p<17;p++){const v=p*2.4+n()*.34,g=Math.cos(v),m=Math.sin(v),x=.19*n(),y=.009+n()*.016,M=.45+n()*.73,w=n()*.39+.047,T=d.add(g*x-y*m,0,m*x+y*g,0,0);d.add(g*x+y*m,0,m*x-y*g,1,0),d.add(g*(x+w*.21)+y*m*.62,M*.68,m*(x+w*.21)-y*g*.62,.86,.64),d.add(g*(x+w*.21)-y*m*.62,M*.68,m*(x+w*.21)+y*g*.62,.14,.64),d.add(g*(x+w),M,m*(x+w),.5,1),d.quad(T,T+1,T+2,T+3),d.faces.push(T+3,T+2,T+4);const _=n(),S=.165+.175*_,L=.252+.116*_,E=.069+.067*_;for(const D of[.19,.24,.68,.74,1.38])d.col.push(S*D,L*D,E*D)}const u=new Nn({vertexColors:!0,side:2,color:12301723});u.onBeforeCompile=p=>{p.uniforms.wind=e.wind,p.uniforms.seconds=e.seconds,p.vertexShader=`uniform vec2 wind;uniform float seconds;
`+p.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 base=instanceMatrix[3].xz;
    float bend=sin(dot(base,vec2(.59,.22))+seconds*2.)*.056+.079;
    vec2 delta=bend*wind*position.y*position.y;
    transformed.xz+=delta.x*instanceMatrix[0].xz+delta.y*instanceMatrix[2].xz;
   `)};const f=Rr(d.finish(),u,r);f.layers.enable(1),s.add(h,f)}class vv{mirror=new Ui;target;projection=new kt;dir=F();origin=F();mesh;constructor(t,e,i,n){this.target=new wi(864,512,{type:Zd(e)}),this.mirror.layers.set(1),this.mesh=new Ie(new bn(920,1e3),new di({uniforms:{...t,shore:{value:i},bed:{value:n},bank:{value:this.target.texture},reflection:{value:this.projection}},vertexShader:`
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
   `})),this.mesh.rotation.x=-Math.PI/2}draw(t,e,i){const n=this.mirror;i.getWorldPosition(this.origin),i.getWorldDirection(this.dir),this.origin.y*=-1,this.dir.y*=-1,n.position.copy(this.origin),n.up.set(0,1,0).applyQuaternion(i.quaternion),n.up.y*=-1,n.lookAt(this.origin.add(this.dir)),n.aspect=i.aspect,n.fov=i.fov*1.07,n.near=.04,n.far=i.far,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.projection.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);const a=t.getRenderTarget(),r=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.target),t.render(e,n),t.setRenderTarget(a),t.shadowMap.autoUpdate=r}}const xv=`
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
`,yv=Kd+uv+`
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
`;function Mh(s=1){const t=new Te,e=[],i=[];for(let r=-362;r<=362;r+=s)i.push(Math.sign(r)*(Math.abs(r)*.82+.044*Math.max(0,Math.abs(r)-230)**2));const n=i.length;for(let r=0;r<n;r++)for(let o=0;o<n;o++){const c=i[o],l=i[r],h=t.add(c,Fi(c,l)-.012,l,c,l);e.push(zi(c,l),Bn(c,l),wl(c,l)),o&&r&&t.quad(h-n-1,h-n,h,h-1,!0)}const a=t.finish();return a.setAttribute("habitat",new ze(e,3)),a}const _v=`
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
`,Mv=Kd+`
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
`;class bh{constructor(t,e,i,n){this.reed=n;const a=new Af,r=new Te,o=Me(86);if(n)for(let h=0;h<2;h++){const d=h*.53*Math.PI,u=Math.cos(d)*1.05,f=Math.sin(d)*1.05;r.add(-u,0,-f,0,0),r.add(u,0,f,1,0),r.add(u-.21,1,f,1,1),r.add(-u-.21,1,-f,0,1),r.quad(h*4,h*4+1,h*4+2,h*4+3)}else for(let h=0;h<6;h++){const d=o()*Ht,u=Math.cos(d),f=Math.sin(d),p=.69+o()*.56,v=.012+.011*o(),g=.04+o()*.22,m=.1+.23*o(),x=r.add(u*g-f*v,0,f*g+u*v,0,0);r.add(u*g+f*v,0,f*g-u*v,1,0),r.add(u*(g+m*.34)+f*v*.62,p*.64,f*(g+m*.34)-u*v*.62,1,.61),r.add(u*(g+m*.34)-f*v*.62,p*.64,f*(g+m*.34)+u*v*.62,0,.61),r.add(u*(g+m),p,f*(g+m),.5,1),r.quad(x,x+1,x+2,x+3),r.faces.push(x+3,x+2,x+4)}const c=r.finish();a.setAttribute("position",c.attributes.position),a.setAttribute("uv",c.attributes.uv),a.setIndex(c.index);const l=n?71e3:41500;this.places=new wr(new Float32Array(l*4),4).setUsage(35048),this.blades=new wr(new Float32Array(l*2),2).setUsage(35048),a.setAttribute("place",this.places),a.setAttribute("blade",this.blades),this.object=new Ie(a,new di({side:2,uniforms:{...t,canopy:{value:i},sedge:{value:e.maps.sedge}},defines:n?{REEDS:1}:{},vertexShader:_v,fragmentShader:Mv})),this.object.frustumCulled=!1}reed;object;places;blades;lastX=-1024;lastZ=-1024;cache=new Map;update(t,e){const i=this.reed?10:3.6,n=Math.floor(t/i),a=Math.floor(e/i);if(this.lastX===n&&this.lastZ===a)return;this.lastX=n,this.lastZ=a;const r=new Set;let o=0;for(let c=-5;c<=5;c++)for(let l=-5;l<=5;l++){if(c*c+l*l>32)continue;const h=n+c,d=a+l,u=h+","+d;r.add(u);let f=this.cache.get(u);if(!f){const p=Me((Math.imul(h,7347352)^Math.imul(d,72559))+(this.reed?55:777)),v=[];for(let g=0;g<(this.reed?655:395);g++){const m=(h+p())*i,x=(d+p())*i,y=Fi(m,x);if(y<.03||Bn(m,x)*.44>p())continue;const M=p()*Ht,w=this.reed&&zi(m,x)<2.1,T=wl(m,x)*(.62+p()*.71)*(w?2.58:this.reed?1.34:.99);v.push(m,y-.036,x,T,Math.cos(M),Math.sin(M))}f=new Float32Array(v),this.cache.set(u,f)}for(let p=0;p<f.length;p+=6)this.places.setXYZW(o,f[p],f[p+1],f[p+2],f[p+3]),this.blades.setXY(o,f[p+4],f[p+5]),o++}for(const c of this.cache.keys())r.has(c)||this.cache.delete(c);this.places.needsUpdate=this.blades.needsUpdate=!0,this.object.geometry.instanceCount=o}}class bv{river;brush;clumps;blades;constructor(t,e,i,n){this.brush=new pv(t,e,n,i),gv(t,e,i,this.brush.shade);const a=this.brush.shade.texture(),r=new Ie(Mh(),new di({lights:!0,uniforms:{...pd.clone(Et.lights),...i,canopy:{value:a},prairie:{value:e.maps.prairie},soil:{value:e.maps.soil},moss:{value:e.maps.moss}},vertexShader:xv,fragmentShader:yv}));r.receiveShadow=!0;const o=new Ie(Mh(4),r.material);o.layers.set(1),t.add(r,o),this.river=new vv(i,n,a,e.maps.soil),t.add(this.river.mesh),this.clumps=new bh(i,e,a,!0),this.blades=new bh(i,e,a,!1),t.add(this.clumps.object,this.blades.object),this.update(Ot.x,Ot.z)}update(t,e){this.brush.update(t,e),this.clumps.update(t,e),this.blades.update(t,e)}}class rs{mesh;joints;constructor(t,e,i,n){if(!t.hasAttribute("skinIndex")){const r=t.getAttribute("position"),o=new Uint16Array(r.count*4),c=new Float32Array(r.count*4);for(let l=0;l<r.count;l++){const h=n(r.getX(l),r.getY(l),r.getZ(l),l);let d=0,u=0;for(let f=0;f<h.length;f++)if(h[f]>1e-5){if(d>=4)throw Error("Too many joint influences");o[4*l+d]=f,c[4*l+d]=h[f],u+=h[f],d++}if(!u)throw Error("Unbound vertex");for(let f=0;f<d;f++)c[4*l+f]/=u}t.setAttribute("skinIndex",new Xe(o,4)),t.setAttribute("skinWeight",new Xe(c,4))}const a=this.mesh=new of(t,e);this.joints=Array.from({length:i},()=>new cd);for(const r of this.joints)r.matrixAutoUpdate=!1,a.add(r);a.bind(new pl(this.joints,this.joints.map(()=>new kt)),new kt),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0}set(t,e){const i=this.joints[t];i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0}}const Li=(s=0,t=0,e=0)=>new kt().makeTranslation(s,t,e),Jt=(s=0,t=0,e=0,i="YXZ")=>new kt().makeRotationFromEuler(new Ti(s,t,e,i));function ye(s,t,e=s){return Li(e.x,e.y,e.z).multiply(t).multiply(Li(-s.x,-s.y,-s.z))}const Je=(s,t,e)=>new kt().makeScale(s,t,e);function jd(s){const t=s.kind==="nest",e=t?.43:.24,i=t?4.62:1.72,n=Sl(s),a=De(n.x,n.z)-s.y-.37,r=[F(-1.49,a),F(-1.46,a+.49,.11),F(-1.36,-1.65,.04),F(-1.33,-.095,0),F(-1.52,1.12,-.12),F(-1.44,i-.32,-.19),F(-1.34,i,-.17)];return{trunk:r,w:e,height:i,bottom:a,geometry:Ce(r,e*1.44,e*.31,24,2.3)}}const el=.24,es=F(Math.sin(el),0,Math.cos(el)),Sh=F(es.z,0,-es.x),wh=.271;class Sv{tree=new Ie(jd(Ot).geometry,new fl({side:2}));ray=new Cf;constructor(){this.tree.position.copy(Ot),this.tree.rotation.y=-Ot.angle,this.tree.updateMatrixWorld(),this.ray.ray.direction.copy(es).negate()}surface(t,e=0){const i=j((t-Un.y-.42)/(Ot.y-Un.y-.5)),n=F(-1.354+.113*i,t,.635-.284*i).addScaledVector(Sh,e);return this.ray.ray.origin.copy(n).addScaledVector(es,.81),this.ray.intersectObject(this.tree,!1)[0]?.point??n}pose(t,e){t.position.copy(this.surface(e)).addScaledVector(es,.01),t.rotation.set(Math.PI/2,el,0,"YXZ")}grip(t,e){const i=e<2,n=e%2?1:-1,a=F(n*(i?.071:.069),i?.006:.011,i?-.278:-.003),r=t.y/wh+e%2*.5+(i?0:.31),o=r-Math.floor(r),c=b(.61,1,o),l=Math.sin(Math.PI*c),h=(o-c-.305)*wh,d=t.y-a.z-h,u=n*((i?.128:.105)+l*.021),f=this.surface(d,u).addScaledVector(es,a.y+l*(i?.064:.047)),p=f.clone().sub(t),v=F(p.dot(Sh),p.dot(es),-p.y),g=ye(a,Jt(.32*l,-.12*n*l,-.22*n),v),m=Li(n*(.023+.019*l),.39*(v.y-a.y)+.009*l,h*.49);return{toe:a,wrist:g,elbow:m,lift:l,point:f}}}function wv(s,t){const e=new ke,i=Me(54951);e.position.copy(t);const n=new Te,a=new Te;for(let r=0;r<2140;r++){const o=i()*Ht,c=r%13===0,l=Math.sqrt(i())*.372,h=(.36+i()*.7)*(i()<.5?1:-1),d=-.088+i()*.017+.091*Math.pow(l/.375,2.74),u=.051+i()*.168,f=(c?.0059:.00181)*(.36+.75*i()),p=(i()-.47)*.058,v=o+i()*.94-.47,g=c?[.63,.392,.19]:[1.28,1.006,.624],m=(.23+i()*.84)*(.69+Math.min(.34,l));for(let x=0;x<=6;x++){const y=x/6,M=y-.5,w=o+M*h,T=l*Math.sin(w)+Math.cos(v)*u*M,_=l*Math.cos(w)-Math.sin(v)*u*M,S=f*(1-.92*y*y)*(.89+.28*Math.sin(x*.69+o*8)),L=d+p*M+Math.sin(y*Math.PI*1.5)*.007;for(const E of[-1,1]){const D=n.add(T+S*E*Math.sin(w),L+S*(.32+.47*Math.sin(y*5+o))*E,_+S*E*Math.cos(w),.64*y+o*.053,.42+l+E*(c?.0082:.0029));n.col.push(...g.map(C=>C*m*(.83+.17*E))),E>0&&x&&n.quad(D-3,D-2,D,D-1)}}}e.add(ce(n.finish(),new Ge({map:s.maps.cedar,roughness:.97,vertexColors:!0,side:2})));for(let r=0;r<39;r++){const o=i()*Ht,c=.125+.22*i(),l=-.064+.095*(c/.36)**2.75,h=o+i()-.5,d=.041+i()*.086,u=r%4,f=.44+i()*.86;for(let p=0;p<=9;p++){const v=p/9,g=d*.119*(.15+.85*Math.sin(v*Math.PI)**.51);for(const m of[-1,1]){const x=c*Math.sin(o)+Math.cos(h)*d*(v-.5),y=c*Math.cos(o)-Math.sin(h)*d*(v-.5),M=a.add(x+m*g*Math.sin(h),l+.011*Math.sin(v*Math.PI)+.01*g*m,y+m*g*Math.cos(h),(u+.5+.48*m)/4,rt(.52,.747,v));a.col.push(f,f*.96,f*.89),m>0&&p&&a.quad(M-3,M-2,M,M-1)}}}return e.add(ce(a.finish(),new Ge({map:s.maps.feathers,alphaTest:.44,vertexColors:!0,side:2,roughness:.93}))),e}class Tv{pieces=[];spots=[me(Ls),me(Ls).add(F(.049,.004,-.074)),me(Ls).add(F(.028,.018,-.035))];constructor(t,e){const i=Pi(e.maps.rat,void 0,0,7636376);for(let n=0;n<this.spots.length;n++){const a=e.meshes.rat.clone(),r=a.getAttribute("position");for(let c=0;c<r.count;c++){const l=r.getX(c)-.019,h=r.getY(c)-.101,d=r.getZ(c)-.021,u=b(-.022,-.082,d)*b(-.045,-.094,h),f=.017*Math.sin(h*18+n*.7);r.setXYZ(c,h*.52+u*.024,l*.43-.004,-d*.54+f-.057*u)}a.computeVertexNormals();const o=ce(a,i);o.rotation.set(.08*n,.41+.21*n+(n===1?Math.PI:0),-.06+n*.035),this.pieces.push(o),t.add(o)}}update(t,e,i){const n=t.mealProgress,a=t.serving>0&&!t.servingPrey;this.pieces.forEach((r,o)=>{const c=a&&e&&o===Math.min(t.cache,this.pieces.length-1),l=t.serving>0&&t.servingPrey&&o>=t.cachedBefore;if(r.visible=i&&(o<t.cache||!!c),!r.visible)return;let h=1-o*.072;r.position.copy(this.spots[o]),c?(r.position.lerp(e,b(.39,.54,n)),h*=1-b(.49,.74,n)):l&&(h*=b(.56,.74,n)),r.scale.setScalar(Math.max(h,1e-4))})}}function oa(s,t,e,i,n){const a=e.clone().sub(t).normalize(),r=F(a.z,0,-a.x).normalize().applyAxisAngle(a,n).multiplyScalar(i),o=s.add(t.x-r.x,t.y-r.y,t.z-r.z,0,1);s.add(t.x+r.x,t.y+r.y,t.z+r.z,1,1),s.add(e.x+r.x,e.y+r.y,e.z+r.z,1,0),s.add(e.x-r.x,e.y-r.y,e.z-r.z,0,0),s.quad(o,o+1,o+2,o+3)}function Ev(s,t){const e=Me(s),i=[],n=new Te,a=(e()-.5)*.047,r=.66+e()*.78;i.push(Ce([F(0,-.02,0),F(0,.09,0),F(a*.22,.42),F(a,.98,0)],.014,.0018,9));for(let o=0;o<128;o++){const c=o*2.4+e()*.57,l=.085+.905*o/128;if(t&&l>.49&&l<.65)continue;const h=Math.cos(c),d=Math.sin(c),u=!t&&l>.054+e()*.33,f=Math.pow(1-l,.65)*r*(u?.125+.116*e():.027+.125*e()),p=F(l*a,l,0),v=p.clone().add(F(h*f,f*(l*.62-.54+e()*.25),d*f)),g=p.clone().lerp(v,.59);if(g.y-=f*.12,i.push(Ce([p,g,v],.0014+f*.011,35e-5,4,1,.12)),!u)continue;const m=v.clone().add(F(h*.021,.009,d*.021)),x=4+Math.floor(e()*5);for(let y=0;y<x;y++){const M=y%2===0?1:-1,w=.14+y/x*.8,T=p.clone().lerp(m,w);T.y-=Math.sin(w*Math.PI)*f*.12;const _=(.04+e()*.044)*(.078+Math.pow(1-l,.53))*(1-w*.36),S=c+M*(.47+.32*e()),L=e()*.8-.54+l*.22,E=T.clone().add(F(Math.cos(S)*_,_*L,Math.sin(S)*_));oa(n,T,E,_*.5,M*(.3+e()*.92)),y<3&&oa(n,T,E,_*.44,-M*(.5+e()*.51))}oa(n,g,m,.032*(1.1-l),.3),oa(n,g,m,.04*(1.1-l),-1.03)}return{trunk:Bi(i),leaves:t?null:n.finish()}}function Av(s,t,e){const i=Me(e),n=t==="aspen",a=s.tips[t],r=new Te,o=F(),c=F(),l=F();for(let u=0;u<a.length;u+=4){const f=a[u],p=a[u+1],v=a[u+2],g=a[u+3],m=Math.atan2(v-(n?.196*p:0),f),x=i()<g*.53?3:n&&i()<.38?1:2;for(let y=0;y<x;y++){const M=m+i()*2.4-1.2,w=(n?.058:.064)*(.6+.68*i())*(.91+.34*g),T=n?i()*1.78-.91:.05+i()*.76-.32*(1-p);o.set(Math.cos(M),T,Math.sin(M)).normalize(),c.set(f,p,v).addScaledVector(o,-.46*w),l.copy(c).addScaledVector(o,w),oa(r,c,l,w*(n?.29:.496),y*1.46+i()-.57)}}const h=s.meshes[t].clone();if(n)return{trunk:Bi([h,s.meshes.bole.clone()]),leaves:r.finish()};const d=Ce([F(0,-.02),F(0,.04),F(.001,.118,.001),F(0,.26)],.011,.0039,8);return{trunk:Bi([h,d]),leaves:r.finish()}}function Rv(s){return s.live?s.height<11.6&&(s.seed%13===3||zi(s.x,s.z)<15&&s.seed%4!==1)?7:s.height<15.1&&s.seed%9<4?6:s.seed%5:5}function Cv(s,t,e,i,n=!1){const a=new wa,r=new zs(16776172,1.8);r.position.set(-3,5,2),a.add(new zr(14018558,9273182,2.4),r,ce(t.trunk,e)),t.leaves&&a.add(ce(t.leaves,i));const o=n?.53:.32,c=new Vs(-o,o,.53,-.53,.05,6);c.position.set(0,.5,2);const l=new wi(n?640:384,640,{generateMipmaps:!0,minFilter:1008,samples:4}),h=s.getRenderTarget();return s.setRenderTarget(l),s.setClearColor(0,0),s.render(a,c),s.setRenderTarget(h),l}function Lo(s,t,e){const i=s.onBeforeCompile.bind(s);s.customProgramCacheKey=()=>"canopy-"+e,s.onBeforeCompile=(n,a)=>{i(n,a);const r=n;r.uniforms.wind=t.wind,r.uniforms.seconds=t.seconds,r.uniforms.traveler={value:t.disturbance.value[0]};const o=`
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
  `)}}class Pv{stands=[];x=1e3;z=0;constructor(t,e,i,n){const a=Pi(i.maps.bark,i.maps["bark-n"],.42,12367791),r=new Nn({map:i.maps.bark,color:11644328}),o=new Nn({map:i.maps.fir,alphaTest:.24,color:8426617,side:2}),c=new Nn({map:i.maps.spruce,side:2,color:12371897,alphaTest:.22}),l=new Nn({map:i.maps.aspen,side:2,color:12170898,alphaTest:.45});Lo(r,n,"stem");for(const p of[o,c,l])Lo(p,n,"tips");const h=Me(617),d=Bs.slice();for(let p=0;p<7200;p++){const v=h()*Ht,g=192+h()*318,m=Math.sin(v)*g,x=Math.cos(v)*g;Math.max(Math.abs(m),Math.abs(x))<228||d.push({x:m,z:x,y:Fi(m,x)-.58,height:5+h()*18,seed:p*23,radius:.13,live:!0})}const u=Array.from({length:8},()=>[]);for(const p of d)u[Rv(p)].push(p);for(let p=0;p<8;p++){const v=u[p],g=p===7?l:p===6?c:o,m=p<6?Ev(651+p*211,p===5):Av(i,p===7?"aspen":"spruce",p*213),x=Cv(e,m,a,g,p===7),y=new Nn({map:x.texture,side:2,alphaTest:.38,color:12960696});y.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <beginnormal_vertex>",`
       vec3 offset=cameraPosition-instanceMatrix[3].xyz;
       vec3 objectNormal=normalize(vec3(offset.x,length(offset.xz)*.61,offset.z));
      `).replace("#include <begin_vertex>",`
        vec3 transformed=vec3(position.x*objectNormal.z,position.y,-position.x*objectNormal.x);
      `)},Lo(y,n,"far");const M=new Ps(new bn(p===7?1.15:.72,1.06).translate(0,.5,0),y,v.length),w=new Ps(m.trunk,r,175),T=m.leaves?new Ps(m.leaves,g,175):null;for(const _ of[w,M,T])_&&(_.frustumCulled=!1,_!==M&&(_.receiveShadow=_.castShadow=!0),t.add(_),_.layers.enable(1));this.stands.push({near:w,needles:T,far:M,trees:v,map:x})}const f=[];for(let p=0;p<97;p++){const v=h()*Ht,g=12+h()*161,m=Math.sin(v)*g,x=Math.cos(v)*g;Fi(m,x)<.17||f.push(ya({x:m,y:De(m,x)-.055,z:x},h()*Ht,.45+h()*.88))}t.add(Rr(i.meshes.stump,Pi(i.maps.stump),f)),this.update(Ot),this.perches(t,i,a)}update(t){if(Math.abs(t.x-this.x)+Math.abs(t.z-this.z)<3.5)return;this.x=t.x,this.z=t.z;const e=new kt,i=F();for(const n of this.stands){let a=0,r=0;for(const o of n.trees){const c=(t.x-o.x)**2+(t.z-o.z)**2,l=c<47**2&&a<n.near.instanceMatrix.count,h=o.height*(.63+o.seed%82*.0099);i.set(h,o.height,h),l&&(e.makeRotationY(o.seed).scale(i).setPosition(o.x,o.y,o.z),n.near.setMatrixAt(a,e),n.needles?.setMatrixAt(a,e),a++),(!l||c>25**2)&&(e.identity().scale(i).setPosition(o.x,o.y,o.z),n.far.setMatrixAt(r++,e))}for(const o of[n.near,n.needles,n.far])o&&(o.count=o===n.far?r:a,o.instanceMatrix.needsUpdate=!0)}}perches(t,e,i){const n=Pi(e.maps.branch,e.maps["branch-n"],.94),a=Me(36),r=[],o=Pi(e.maps.cedar),c=[];for(const l of se){const h=new ke;h.position.set(l.x,l.y,l.z),h.rotation.y=-l.angle;const d=De(l.x,l.z)-l.y-.25;if(l.kind==="post"){const f=ce(new ss(.243,-d,.243),o);f.position.y=d/2,h.add(f);const p=a()-.5;for(const v of[-2,-1,1,2]){const g=v*3.25,m=l.x+g*Math.cos(l.angle),x=l.z+g*Math.sin(l.angle),y=1.1+a()*.47;c.push(ya({x:m,y:De(m,x)+y*.44,z:x},p*.29,.115,y,.12))}}else{const u=ce(e.meshes.branch,n);u.scale.set(1.08,.74,1.26),u.position.set(-.28,-.117,.022),h.add(u);const f=l.kind==="nest",{w:p,height:v,bottom:g,trunk:m,geometry:x}=jd(l);h.add(ce(x,i));for(let y=0;y<9;y++){const M=y*2.4,w=F(-1.43+Math.sin(M)*1.28,g,Math.cos(M)*1.3);h.add(ce(Ce([m[1],w],p*.51,p*.12,7),i))}for(let y=0;y<14;y++){const M=y*2.41+1.41,w=a()*v*.91,T=(.8+a()*.86)*(f?1.44:1),_=Math.sin(M)*T,S=Math.cos(M)*T;if(_>0&&w<2)continue;const L=F(-1.45,w,-.1),E=L.clone().add(F(_,T*(.14+a()*.77),S)),D=L.clone().lerp(E,.6);D.y-=.17,h.add(ce(Ce([L,D,E],.056+a()*.037,.013,7),i));for(let C=0;C<6;C++){const N=D.clone().lerp(E,C/6),A=N.clone().add(F(a()-.52,a()*.6,a()-.49));h.add(ce(Ce([N,A],.013,.0019,4),i))}}if(f){const y=[],M=me(hi).sub(me(l));for(const L of[-1,1]){const E=[F(-1.39,-.33,L*.05),F(-.995,-.16,L*.24),F(-.755,-.044,L*.29),F(-.49,-.065,L*.26)];y.push(Ce(E,.072,.023,8))}const w=me(Ko).sub(me(l));w.y-=.035,y.push(Ce([F(-1.45,.204,.043),F(-1.565,.414,.344),w.clone().add(F(-.114,.006,.018)),w,w.clone().add(F(.132,-.008,-.052)),w.clone().add(F(.227,.041,-.104))],.064,.014,9));for(const[L,E]of Gr.entries())for(const[D,C]of E.entries()){const N=me(C).sub(me(l));N.y-=.036;const A=F(-1.42,N.y-(D?.69:.41),-.1),I=L?F(D?.138:.101,.001,D?-.049:-.023):F(.083,.001,-.133),B=N.clone().sub(I),k=N.clone().add(I),O=k.clone().addScaledVector(I,.55);O.y+=D?.025:-.019;const G=A.clone().lerp(B,.66);if(G.y-=D?.102:.035,y.push(Ce([A,G,B,N,k,O],D?.078:.069,.014,10)),!D){const z=N.clone().add(F(-.042,.038,.024)),q=z.clone().add(F(.101,-.002,-.025));y.push(Ce([z,q,q.clone().add(F(.037,.012,-.016))],.0048,.0024,5)),y.push(Ce([q,q.clone().add(F(.019,.023,.019))],.0034,.0017,5))}if(D){const z=G.clone().add(F(-.17,.38,-.31));y.push(Ce([G,z,z.clone().add(F(.058,.21,-.16))],.021,.006,6))}}for(let L=0;L<435;L++){const E=a()*Ht,D=F(Math.sin(E),0,Math.cos(E)),C=F(Math.cos(E),0,-Math.sin(E)),N=.113+a()*.223,A=.119+a()*.179,I=M.clone().addScaledVector(D,N);I.y-=.149+a()*.106-(N-.15)*.36;const B=a()*.06-.026,k=I.clone().addScaledVector(C,-A).addScaledVector(D,a()*.09-.034),O=I.clone().addScaledVector(C,A).addScaledVector(D,a()*.037);k.y+=B+.084*(N-.15),O.y-=B-.019;const G=.0026+a()**2*.01;y.push(Ce([k,I,O],G,G*.44,5))}for(let L=0;L<325;L++){const E=L*2.39,D=.146+a()*.269,C=a()*.36+.16,N=M.y+(D-.226)*.53-.067-a()*.082,A=O=>F(M.x+Math.sin(E+O)*D,N+a()*.027,M.z+Math.cos(E+O)*D*.91),I=A(-C),B=A(0),k=A(C);B.y-=.018,y.push(Ce([I,B,k],.0029+a()**2*.01,.0012,6))}h.add(ce(Bi(y),i));const T=new Vn(1,38,17),_=T.getAttribute("position");for(let L=0;L<_.count;L++){const E=_.getX(L),D=_.getZ(L),C=a()*.108+.935;_.setXYZ(L,E*C,_.getY(L)*C+.29*(E*E+D*D),D*C)}T.computeVertexNormals();const S=ce(T,Pi(e.maps.soil,void 0,.5,7828850));S.scale.set(.292,.044,.249),S.position.copy(me(hi).sub(me(l))),S.position.y-=.117,h.add(S,wv(e,M))}}h.updateMatrixWorld();for(const u of[...h.children])u instanceof Ie&&u.material===i&&(r.push(u.geometry.applyMatrix4(u.matrixWorld)),h.remove(u));t.add(h)}for(const l of Id){const h=(p,v,g=0)=>F(l.x+p*Math.cos(l.angle)-g*Math.sin(l.angle),l.y+v,l.z+p*Math.sin(l.angle)+g*Math.cos(l.angle)),d=h(-.83,-.18,.035),u=h(.71,.067,.02);r.push(Ce([h(-1.51,-.31),d,h(-.23,-.098),h(.19,-.079),u,h(.95,.126,-.075)],.155,.024,14));const f=h(-.31,.169,.27);r.push(Ce([d,f,h(-.092,.275,.48)],.06,.009,8));for(let p=0;p<5;p++){const v=u.clone().lerp(d,a()*.2);r.push(Ce([v,h(.74+a()*.39,.17+a()*.42,a()-.5)],.012,.002,5))}}t.add(ce(Bi(r),i),Rr(new ss,o,c,!0))}}function Jd(){const s=new Te,t=40;for(let e=0;e<=11;e++)for(let i=0;i<=t;i++){const n=i*2*Math.PI/t,a=Math.max(.001,e/11),r=a*Math.cos(n),o=a*Math.sin(n),c=.0057*(1-a*a)+29e-5,l=s.add(.0136*r,.01295*o,c,r,o);e&&i&&s.quad(l-t-2,l-1,l,l-t-1)}return s.finish()}const Qd=`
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
`,tu=`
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
`;function Lv(s,t){const e=new di({uniforms:{...s,blink:t,radius:{value:.696},hatch:{value:1}},vertexShader:Qd,fragmentShader:tu}),i=new Ie(Jd(),e);return i.scale.set(209,198,227),i.position.z=.416,i}class eu{group=new ke;blink={value:0};radius={value:.48};constructor(t,e){const i=Jd(),n=new di({uniforms:{...t,blink:this.blink,radius:this.radius,hatch:{value:0}},vertexShader:Qd,fragmentShader:tu});for(const a of[-1,1]){const r=new Ie(i,n);a<0?r.position.set(.00364,.4435,.11355):r.position.set(.0673,.44225,.11208),r.rotation.y=a*.272,r.applyMatrix4(e),this.group.add(r)}}update(t,e){this.radius.value=j(.435+.313*t,.43,.78),this.blink.value=e}}function Th(s,t){const e=Yt(s);return Math.abs(e)>Math.PI-.32&&e*t<0&&Math.abs(t)>.3?e-Math.sign(e)*Math.PI*2:e}class Sa{velocity=0;reset(){this.velocity=0}update(t,e,i,n,a){const r=Math.ceil(a*120);for(let o=0;o<r;o++){const c=a/r,l=Math.exp(-i*c),h=t-e,d=this.velocity+i*h,u=e+(h+d*c)*l;this.velocity=j((this.velocity-d*i*c)*l,-n,n),t+=j(u-t,-n*c,n*c)}return t}}class iu{bearing=0;gaze=0;shift=0;dip=0;left={bearing:0,lift:0};right={bearing:0,lift:0};pivot=null;sight=new Sa;reset(t,e){this.bearing=this.left.bearing=this.right.bearing=Yt(t),this.gaze=e,this.sight.reset(),this.left.lift=this.right.lift=this.shift=this.dip=0,this.pivot=null}update(t,e,i){const n=Math.ceil(i*120);for(let a=0;a<n;a++)this.advance(t,e,i/n)}advance(t,e,i){const n=this.bearing;if(!this.pivot){const o=Th((e??t)-this.bearing,this.gaze),c=e!==void 0;if(Math.abs(o)>(c?.045:1.34)){const l=Math.sign(o)*Math.min(.82,Math.abs(o)-(c?0:.53));this.pivot={from:this.bearing,arc:l,elapsed:0,duration:.26+.17*Math.abs(l)-.11*b(1.45,2.4,Math.abs(o))}}}if(this.pivot){const o=this.pivot;o.elapsed+=i;const c=j(o.elapsed/o.duration),l=Math.sign(o.arc),h=l>0?this.right:this.left,d=l>0?this.left:this.right,u=b(.08,.47,c),f=b(.53,.92,c),p=b(0,.6,Math.abs(o.arc)),v=.008+.016*p;h.bearing=Yt(o.from+o.arc*u),d.bearing=Yt(o.from+o.arc*f),h.lift=v*4*u*(1-u),d.lift=v*4*f*(1-f),this.bearing=Yt(o.from+o.arc*b(.03,.97,c));const g=b(0,.18,c)-2*b(.33,.67,c)+b(.82,1,c);this.shift=-l*g*(.005+.009*p),this.dip=(.003+.003*p)*Math.sin(2*Math.PI*c)**2,c===1&&(this.pivot=null)}const a=this.gaze-Yt(this.bearing-n),r=j(Th(t-this.bearing,a),-2.04,2.04);this.gaze=j(this.sight.update(a,r,32,8.15,i),-2.04,2.04)}}const nu=[[.409,.162],[.457,.158],[.505,.145],[.552,.133],[.592,.11],[.632,.075],[.658,.033],[.677,-.016],[.653,-.073],[.605,-.132]],Dl=s=>[.309+s*.119/9,-.092-.048*s/9],Dv=nu.map(([s,t],e)=>{const[i,n]=Dl(e),a=Math.hypot(s-i,t-n);return{x:(s-i)/a,z:(t-n)/a}});function Eh(s,t=!1,e=!1){const i=[],n=[],a=new Te,r=Me(s<0?7892:201),o=(l,h)=>{const d=j((h+.167)/.33);return .027-.026*d+.037*Math.sin(d*Math.PI)-.012*b(.45,.67,l)};function c(l,h,d,u,f,p=0,v=0,g=-1){const m=Math.floor(r()*4),x=h[0]-l[0],y=h[1]-l[1],M=Math.hypot(x,y),w=u<2?17:8,T=u<2?6:4,_=(.83+.46*r())*(u===3?1.49:u===2?1.23:1.11),S=(r()-.5)*.004+v;for(let L=0;L<=w;L++){const E=Math.sin(.5*Math.PI*L/w),D=Math.sin(E*Math.PI),C=Math.sqrt(Math.max(9e-4,1-j((E-(u<2?.852:.753))/(u<2?.148:.247))**2))*rt(.38,1,b(0,.34,E)),N=p*D;for(let A=0;A<=T;A++){const I=2*A/T-1,B=I*d*C*(I>0&&u===0?.72:1),k=l[0]+x*E+(B+N)*y/M,O=l[1]+y*E-(B+N)*x/M,G=t?.029-.036*b(.095,.37,O):o(k,O),z=u===3?-.017*(1-b(0,.31,E))+.003*D:0,J=(g===-2?-.064*(1-b(0,.94,E)):0)+G+f+S*E+d*(.135*(1-I*I)+I*.085)*C+.0028*D+z,it=a.add(s*k,J,O,(m+.014+.972*A/T)*.25,(u+.006+.986*E)*.25);i.push(g),n.push(b(.075,1,E));const W=rt(u===3?.86:.46,1.15,b(.04,.88,E))*(1-.185*I*I);a.col.push(...[1.03,.97,.94].map(et=>et*_*W)),L&&A&&a.quad(it-T-2,it-T-1,it,it-1,s>0)}}}if(t)for(let l=0;l<12;l++){const h=(l-5.5)/5.5;c([h*.037,.092],[h*.107,.362-h*h*.043],.023,1,.012*(1-h*h),h*.009,0,l)}else{for(let l=0;l<21;l++){const h=l/20,d=.039+h*.453,u=Math.min(-.115,-.124-.042*b(.12,.361,d))+.034*b(.386,.5,d);c([d,u],[d+.032,.092+.04*(1-h)],.036,1,-.008,.008)}for(let l=0;l<14;l++){const h=l/13,d=.056+.266*h,u=-.076+.018*Math.sin(h*Math.PI)-.043*h*h;c([d,u],[d+.012+.047*h,.167+.021*Math.sin(h*Math.PI)],.028,1,.001,-.004,-.001)}for(let l=0;l<10;l++){const h=l/9;c(Dl(l),nu[l],.034+.004*Math.sin(h*3.14),0,.001+.004*h,.005+.012*h,-.008*h,l)}for(let l=0;l<3;l++){const h=21+l*3;for(let d=0;d<=h;d++){const u=d/h,f=.042+.36*u,p=-.104-.071*b(.1,.385,f),v=.024*Math.sin(Math.PI*u),g=[.222,.157,.11][l],m=b(.58,1,u),x=p+v+r()*.011,y=f+m*(.16-l*.035)+.013,M=x+g*(1-m*.64+r()*.048);c([f,x],[y,M],.023+.008*m,l===0?2:3,.008+l*.0045,.004)}}for(let l=0;l<9;l++){const h=.022+l*.013;c([h,-.089-l*.004],[h+.055,.069+.032*r()],.018+r()*.007,3,.026-.001*l,-.024,-.002*l)}if(e)for(let l=0;l<14;l++){const h=Math.sin(l*Math.PI/13),d=-.119+l*.012,u=.114+.039*h+.018*r();c([.037+h*.012,d],[u,d+.065+r()*.027],.0137,3,-.009-.004*r(),-.009,0,-2)}for(let l=0;l<4;l++)c([.305+.015*l,-.14],[.419+l*.017,-.096-.013*l],.021,2,.021,-.009,.001*l,10)}return{g:a.finish(),slot:i,bendWeight:n}}class Il{group=new ke;pair=[];tail;constructor(t,e={value:0},i=!1){const n=new Ge({map:t.maps.feathers,roughness:.89,alphaTest:.4,side:2,vertexColors:!0});n.onBeforeCompile=r=>{r.uniforms.plumageWet=e,r.uniforms.corvid={value:i},r.fragmentShader=`uniform bool corvid; uniform float plumageWet;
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
    `)};for(const r of[-1,1]){const o=Eh(r,!1,!i),c=new rs(o.g,n,15,(l,h,d,u)=>{if(o.slot[u]===-2){const g=o.bendWeight[u],m=[g];return m[14]=1-g,m}const f=b(.129,.256,Math.abs(l)),p=b(.307,.43,Math.abs(l)),v=[1-f,f-p,p];if(o.slot[u]>=0){const g=p*o.bendWeight[u];v[2]-=g,v[3+o.slot[u]]=g}return v});this.group.add(c.mesh),this.pair.push(c)}const a=Eh(1,!0);this.tail=new rs(a.g,n,12,(r,o,c,l)=>{const h=[];return h[a.slot[l]]=1,h}),this.group.add(this.tail.mesh)}update(t,e,i=0,n,a,r){const o=b(.045,.96,t.spread);if(this.group.visible=o>.01,!this.group.visible)return;const c=t.phase*Ht,l=Math.cos(c),h=.5-.5*l,d=t.beating*(1-t.tuck)*b(0,.74,t.spread),u=1-o,f=a!==void 0,p=b(f?.045:.078,.77,t.spread+.52*t.tuck),v=f?b(0,.09,a)*4*u*o:0,g=f?0:b(.04,.37,t.spread)*(1-b(.38,.89,t.spread))*t.beating*(1-t.tuck),m=t.flare,x=d*Math.cos(c-.57),y=d*h;for(const[C,N]of this.pair.entries()){const A=C?1:-1,I=v*(.86+A*(.039+.088*t.bank)),B=F(.339*A,.056,-.121),k=F(.192*A,.053,-.058),O=F(.059*A,.049,-.077),G=.023*Math.sin(e*4.2+A*.61)+.008*Math.sin(e*11.7),z=A*t.bank*(.077+.021*l),q=-d*(.76*Math.sin(c+.12)+.064*Math.sin(c*2+.3)),J=.105+I*(.246+.023*A)+G+m*.29-z+q+.866*g+i*(.32+A*.39),it=.91*u+.476*I+.18*y-.11*m-.062*g+i*(.27-A*.12),W=.202*I+.154*d*l+.295*m,et=Jt(W,-A*it,A*J),dt=O.clone(),lt=f?b(0,.147,a):0;if(p<1||lt>0){const zt=F(A*.052,.04,-.005),Wt=Jt(0,.12*A,-1.43*A);n&&(zt.applyMatrix4(n),Wt.premultiply(new kt().extractRotation(n))),dt.lerp(zt,1-p*(1-lt));const Kt=new Ue().setFromRotationMatrix(Wt);Kt.slerp(new Ue().setFromRotationMatrix(et),p),et.makeRotationFromQuaternion(Kt)}const ct=Je(1-.632*u,1-.576*u,1-.644*u+.206*g),ut=new Ue().setFromRotationMatrix(et).slerp(new Ue().setFromRotationMatrix(Jt(.51*m,0,A*.12*J)),p*(1-lt));N.set(14,ye(O,new kt().makeRotationFromQuaternion(ut).multiply(ct),dt));const Tt=ye(O,et.multiply(ct),dt);N.set(0,Tt);const ht=-.081+.39*I+.38*g+.41*y+.159*d*Math.cos(c+.46),Rt=Tt.clone().multiply(ye(k,Jt(-.1*y,A*(.065+.827*I+.54*y-.17*u),A*ht)));N.set(1,Rt);const Nt=.009-.62*I-.42*g+.362*d*Math.cos(c-.37)-.639*y-.116*m+i*(.26+A*.08),Pt=Rt.clone().multiply(ye(B,Jt(.106*m-.407*y,-A*(.062+1.22*I+.557*y+u*.51),A*Nt)));N.set(2,Pt);for(let zt=0;zt<10;zt++){const Wt=zt/9,Kt=Dv[zt],[re,ie]=Dl(zt),le=F(re*A,.043,ie),qe=F(-Kt.z,0,Kt.x*A),Fe=F(Kt.x*A,0,Kt.z),Ee=(.069+.112*Wt)*d*Math.cos(c-.53-.31*Wt)+G*Wt*.49+.069*I*Wt-.025*m+.016*Math.sin(31*e+zt*.47)*Wt*y,X=(.012*m-.071*I+.005*y+.002*d)*(zt-4.5),ii=new kt().makeRotationAxis(qe,Ee).multiply(Jt(0,A*X)).multiply(new kt().makeRotationAxis(Fe,A*(.23+.31*Wt)*(y+.33*I)));N.set(3+zt,Pt.clone().multiply(ye(le,ii)))}N.set(13,Pt.clone().multiply(ye(B,Jt(0,.102*m*A,A*(.22*m+.097*y)))))}const M=.51+.93*m+.245*Math.abs(t.bank)+.11*d-.22*t.tuck,w=.65*t.alpha-.129*t.dive+.29*m+.061*x,T=Jt(w,-t.bank*.164,-t.bank*.115),_=f?Math.min(t.spread,Math.exp(-Al*a)):t.spread,S=n?b(1.17,.16,Math.atan2(-n.elements[6],n.elements[5])):0,L=Math.max(S,1-b(.03,.65,_+.51*t.tuck)),E=F(0,0,.098);if(L>0){const C=F(0,-.078,.012);n&&C.applyMatrix4(n),E.lerp(C,L);const N=Jt(1.28);n&&N.premultiply(new kt().extractRotation(n));const A=new Ue().setFromRotationMatrix(T);T.makeRotationFromQuaternion(A.slerp(new Ue().setFromRotationMatrix(N),L))}if(r){const C=b(.036,.81,_+.51*t.tuck),N=F(0,-.121,.117).applyMatrix4(r);E.lerp(N,C);const A=F(0,-.247,.182).applyMatrix4(r),I=new Ue().setFromRotationMatrix(Jt(Math.atan2(N.y-A.y,A.z-N.z))),B=new Ue().setFromRotationMatrix(T);T.makeRotationFromQuaternion(B.slerp(I,4*C*(1-C)))}const D=ye(F(0,r?.028:0,.098),T.multiply(Je(1-.55*L,1-.38*L,1-.55*L)),E);for(let C=0;C<12;C++){const N=(C-5.5)/5.5,A=.27-.043*N*N,I=Math.atan2(N*(.107*M-.037),A)-Math.atan2(N*.07,A);this.tail.set(C,D.clone().multiply(ye(F(.037*N,.026,.092),Jt(.049*N*N*m+.021*N*t.bank,I,.012*N))))}}}function il(s,t,e){const i=s.getAttribute("position"),n=s.getAttribute("uv"),a=s.getAttribute("normal"),r=s.getIndex(),o=new Te,c=new Int32Array(i.count),l=F();function h(u){c.fill(-1);const f=u?.053:.085;for(let p=0;p<i.count;p++){const v=i.getX(p),g=i.getY(p),m=i.getZ(p),x=g+e,y=(u?.383-x:x-.329)/f;if(y>1.02)continue;l.fromBufferAttribute(a,p);let M=1;if(y>0){M=Math.sqrt(Math.max(1e-4,1-y*y));const w=(u?1:-1)*y/(M*f);l.y=l.y*M-w*((v-t.x)*l.x+(m-t.z)*l.z),l.normalize()}c[p]=o.add(t.x+(v-t.x)*M,g,t.z+(m-t.z)*M,n.getX(p),n.getY(p)),o.normals.push(l.x,l.y,l.z)}for(let p=0;p<r.count;p+=3){const v=c[r.getX(p)],g=c[r.getX(p+1)],m=c[r.getX(p+2)];v>=0&&g>=0&&m>=0&&o.faces.push(v,g,m)}}h(!1);const d=o.pos.length/3;return h(!0),s.dispose(),{full:o.finish(),firstHead:d}}const $i=[.271,.312,.351,.396];function su(s){const t=b($i[0],$i[1],s),e=b($i[1],$i[2],s),i=b($i[2],$i[3],s);return[1-t,t-e,e-i,i]}class au{turn=0;nod=0;delayedTurn=0;delayedNod=0;speed=0;ready=!1;reset(){this.ready=!1}follow(t,e,i){this.ready||(this.turn=this.delayedTurn=t,this.nod=this.delayedNod=e,this.speed=0,this.ready=!0);const n=1-Math.exp(-27*i),a=1-Math.exp(-12*i);return this.turn=rt(this.turn,t,n),this.nod=rt(this.nod,e,n),this.delayedTurn=rt(this.delayedTurn,this.turn,a),this.delayedNod=rt(this.delayedNod,this.nod,a),this.speed=rt(this.speed,j(Math.hypot(t-this.turn,e-this.nod)*6),n),{turn:j(t-this.turn,-.31,.31),nod:j(e-this.nod,-.25,.25),motion:this.speed}}pose(t,e,i,n,a,r,o,c,l=0,h=.256){const u=F(i.x,$i[0]-h,i.z+.032).clone().applyMatrix4(n),f=i.clone().applyMatrix4(n),p=f.clone().sub(u).normalize(),v=a.clone().sub(u).normalize(),g=new Ue().setFromUnitVectors(p,v),m=a.clone().sub(f),x=new Ue,y=F();n.decompose(F(),x,y);const M=j(this.delayedTurn,-1.95,1.95),w=j(this.delayedNod,-1.13,.73);for(let T=0;T<3;T++){const _=$i[T+1],S=(_-$i[0])/($i[3]-$i[0]),L=4*S*(1-S),E=F(i.x,_-h,i.z+.032*(1-S)**2),D=E.clone().applyMatrix4(n).addScaledVector(m,S*(1-.67*l));D.x+=L*(.006*Math.sin(M)+.007*(this.turn-this.delayedTurn)),D.y+=L*(.003*c+.005*r),D.z-=L*(.007*r+.006*o);const C=[.29,.72,.9][T]*(1-.84*l),N=new Ue().slerp(g,C).multiply(x),A=j(this.turn-this.delayedTurn,-.41,.41)*.12,I=w*S*.18*(1-r)*(1-l),B=new kt().makeRotationFromQuaternion(N).multiply(Jt(I,-M*[.052,.15,.295][T],-A*S)),k=1+.035*L*this.speed+.034*L*c-.041*S*(1-r);B.multiply(Je(rt(y.x,1-.049*r,S)*k,y.y,rt(y.z,1-.07*r,Math.min(1,S*1.56))*(1+.022*L*c-.19*l*S))),t.set(e+T,ye(E,B,D))}}}function Iv(s,t,e,i){const n=[];let a=s[s.length-1],r=t*a.s+e*a.t-i;for(const o of s){const c=t*o.s+e*o.t-i;if(c<0!=r<0){const l=r/(r-c);n.push({s:rt(a.s,o.s,l),t:rt(a.t,o.t,l),a:rt(a.a,o.a,l),b:rt(a.b,o.b,l)})}c<0&&n.push(o),r=c,a=o}return n}const Fv=[[0,-1,0],[0,1,1],[1,0,1],[-1,0,1],[1,-1.16,.49],[-1,-1.16,.49],[1,1.14,1.81],[-1,1.14,1.81],[1,4.4,4.76],[-1,4.4,4.76]],Ah=(s,t,e)=>(e+32)*4096+(t+32)*64+(s+32),hn=s=>Math.floor(s/.023);function Nv(s,t,e,i){const n=s.getAttribute("position"),a=s.getAttribute("normal"),r=s.getAttribute("uv"),o=s.getIndex(),c=new Te,l=Me(94218),h=F(),d=F(),u=F(),f=F(),p=F(),v=F(),g=F(),m=F(),x=[],y=[],M=F(0,0,1).applyAxisAngle(F(0,1,0),-.59),w=new Map,T=[],_=(z,q)=>{const J=w.get(z);J?J.push(q):w.set(z,[q])};for(let z=0;z<o.count;z+=3){const q=o.getX(z),J=q>=t,it=n.getY(q)+.256;if(J?it<.317||it>.492:it<.165||it>.395)continue;h.fromBufferAttribute(n,q),d.fromBufferAttribute(n,o.getX(z+1)).sub(h),u.fromBufferAttribute(n,o.getX(z+2)).sub(h);const W=m.crossVectors(d,u).length();if(W<25e-8||Math.abs(m.normalize().dot(f.fromBufferAttribute(a,q)))<.72||(m.copy(h).addScaledVector(d,1/3).addScaledVector(u,1/3),_(Ah(hn(m.x),hn(m.y),hn(m.z)),z),J?it<.36||it>.478:it<.22||it>.354))continue;const et=Math.floor(W*(J?8050:3260)+l());for(let dt=0;dt<et;dt++)T.push(z)}function S(z,q,J){return m.fromBufferAttribute(n,z).sub(p),{s:m.dot(g)/E,t:m.dot(v)/L,a:q,b:J}}let L=0,E=0,D=0,C=0,N=0;function A(z,q){const J=o.getX(z),it=o.getX(z+1),W=o.getX(z+2);if(J>=t!==q||m.fromBufferAttribute(a,J).dot(f)<.58)return;const et=m.fromBufferAttribute(n,J).sub(p);if(Math.abs(et.dot(f))>.019||Math.abs(et.dot(g))>E+.012||Math.abs(et.dot(v)-.5*L)>.5*L+.012)return;let dt=[S(J,1,0),S(it,0,1),S(W,0,0)];for(const[ut,Tt,ht]of Fv)if(dt=Iv(dt,ut,Tt,ht),dt.length<3)return;const lt=c.pos.length/3,ct=(ut,Tt)=>m.fromBufferAttribute(ut,J).multiplyScalar(Tt.a).addScaledVector(h.fromBufferAttribute(ut,it),Tt.b).addScaledVector(d.fromBufferAttribute(ut,W),1-Tt.a-Tt.b);for(const ut of dt){const{s:Tt,t:ht}=ut;ct(a,ut).normalize(),m.addScaledVector(g,Tt*.085).addScaledVector(v,.083*(ht-.5)).normalize(),c.normals.push(m.x,m.y,m.z),ct(n,ut);const Rt=D*(1-(1-ht)**1.4)-.0011*(1-ht)**2-51e-5*Tt*Tt*ht;m.addScaledVector(f,Rt).addScaledVector(g,C*ht*ht).addScaledVector(v,.0012*ht*ht);const Nt=r.getX(J)*ut.a+r.getX(it)*ut.b+r.getX(W)*(1-ut.a-ut.b),Pt=r.getY(J)*ut.a+r.getY(it)*ut.b+r.getY(W)*(1-ut.a-ut.b),zt=c.add(m.x,m.y,m.z,Nt,Pt);zt>=lt+2&&c.faces.push(lt,zt-1,zt),x.push(Tt,ht,N),y.push(Number(q))}}for(const z of T){const q=o.getX(z),J=o.getX(z+1),it=o.getX(z+2),W=q>=t,et=Math.sqrt(l()),dt=et*l();p.fromBufferAttribute(n,q).multiplyScalar(1-et).addScaledVector(d.fromBufferAttribute(n,J),et-dt).addScaledVector(u.fromBufferAttribute(n,it),dt),f.fromBufferAttribute(a,q).multiplyScalar(1-et).addScaledVector(d.fromBufferAttribute(a,J),et-dt).addScaledVector(u.fromBufferAttribute(a,it),dt).normalize();const lt=m.copy(p).sub(e).dot(M),ct=p.y+.256;if(Math.abs(f.y)>.77||W&&(lt<-.035||lt<.001&&ct>.398))continue;const ut=(W?.28:.42)+l()*.14;if(v.set(W?M.x*ut:0,-1,W?M.z*ut:ut),v.addScaledVector(f,-f.dot(v)).normalize(),v.lengthSq()<.8)continue;v.applyAxisAngle(f,(l()-.5)*.32+.086*Math.cos(66*p.x+28*p.z)),g.crossVectors(v,f).normalize(),L=(.014+.014*l())*(W?.86:1.19)*(1-.38*b(.417,.48,ct)),E=L*(.15+.109*l()),D=L*(.058+.065*l()),C=L*(l()-.5)*.108,N=.03+.96*l();const Tt=L*.55+.012,ht=p.clone().addScaledVector(v,.5*L);for(let Rt=hn(ht.x-Tt);Rt<=hn(ht.x+Tt);Rt++)for(let Nt=hn(ht.y-Tt);Nt<=hn(ht.y+Tt);Nt++)for(let Pt=hn(ht.z-Tt);Pt<=hn(ht.z+Tt);Pt++){const zt=w.get(Ah(Rt,Nt,Pt));if(zt)for(const Wt of zt)A(Wt,W)}}const I=F(),B=F();for(let z=0;z<o.count;z+=3){const q=o.getX(z),J=o.getX(z+1),it=o.getX(z+2),W=q<t,et=n.getY(q)+.256;if(W?et<.294||et>.356:et<.353||et>.408)continue;p.fromBufferAttribute(n,q);const dt=m.copy(p).sub(e).dot(M),lt=!W&&dt<-.038&&et<.376;if((W?Math.hypot(p.x-.006,et-.325)>.063||p.z>-.096:!lt&&(et<.36||dt<-.073))||(f.fromBufferAttribute(a,q).normalize(),f.y<(lt?-.996:-.89)||f.y>(W?.91:.64)))continue;d.fromBufferAttribute(n,J).sub(p),u.fromBufferAttribute(n,it).sub(p);const ct=Math.floor(m.crossVectors(d,u).length()*(W?139e3:lt?336e3:119e3)+l());I.set(f.z,0,-f.x).normalize();for(let ut=0;ut<ct;ut++){const Tt=Math.sqrt(l()),ht=Tt*l(),Rt=r.getX(q)*(1-Tt)+r.getX(J)*(Tt-ht)+r.getX(it)*ht,Nt=r.getY(q)*(1-Tt)+r.getY(J)*(Tt-ht)+r.getY(it)*ht;B.copy(p).addScaledVector(d,Tt-ht).addScaledVector(u,ht).addScaledVector(f,-74e-5);const Pt=W?.006+.016*l()**1.6:lt?(.0067+.0105*l()**1.86)*(1-.53*b(.366,.377,et)):(.004+.01*l()**1.7)*(1-.46*b(.382,.408,et)),zt=l()-.5,Wt=(104e-6+l()**1.6*476e-6)*(lt?1.27:1),Kt=c.pos.length/3;for(const re of[0,.37,.724,1])for(const ie of re===1?[0]:[-1,1]){const le=Wt*(1.03-.86*re)*ie+Pt*zt*(.31*re*re+.216*Math.sin(re*4));m.copy(B).addScaledVector(I,le),c.add(m.x,m.y-68e-5*re,m.z,Rt+le*.82,Nt+.0016*re),c.normals.push(f.x,f.y,f.z),x.push(zt+ie*2,re,W?-Pt-.04:-Pt),y.push(+!W)}c.quad(Kt,Kt+2,Kt+3,Kt+1),c.quad(Kt+2,Kt+4,Kt+5,Kt+3),c.faces.push(Kt+4,Kt+6,Kt+5)}}const k=n.count,O=Bi([s,c.finish()]),G=new Float32Array(O.getAttribute("position").count*3);return G.set(x,k*3),O.setAttribute("vane",new Xe(G,3)),{full:O,hood:z=>z<k?z>=t:!!y[z-k]}}const Ki=.59,On=Li(-.004,-.256,0).multiply(Jt(0,Math.PI-Ki)),Si=F(.0315,.397,.05).applyMatrix4(On),Uv=F(.035,.443,.127).applyMatrix4(On),Do=F(.035,.3931,.1481).applyMatrix4(On),dn=F(-.005,-.237,-.037),kv=F(.035,.403,.124).applyMatrix4(On);function zv(){const s=new Te;for(let e=0;e<=9;e++){const i=e/9;for(let n=0;n<=12;n++){const a=n*Math.PI/6,r=.011*Math.sqrt(1-.986*i*i),o=s.add(r*Math.cos(a),r*.46*Math.sin(a)-.002*Math.sin(i*Math.PI),.027*i,0,0),c=.032+.017*Math.sin(a);n<=6?s.col.push(.098,.034,.031):s.col.push(c,c*.97,c*1.14),n&&e&&s.quad(o-14,o-13,o,o-1)}}const t=new Ie(s.finish(),new Ge({roughness:.58,vertexColors:!0,side:2}));return t.position.copy(F(.035,.399,.117).applyMatrix4(On)),t.visible=!1,t}const Rh=F(0,.048,-.022);function Bv(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=s.getAttribute("uv"),n=new Te,a=Me(314),r=F(),o=F(),c=F(),l=F(),h=F();for(let d=0;d<24400;d++){const u=Math.floor(a()*t.count);r.fromBufferAttribute(t,u),o.fromBufferAttribute(e,u);const f=r.y+.256,p=(r.z-Si.z)*Math.cos(Ki)-(r.x-Si.x)*Math.sin(Ki),v=f>.367&&f<.425&&p>-.061;if(f<.072||f>.35&&p<-.04&&f<.494&&!v||o.y<-.7)continue;const g=f>.491&&Math.abs(r.x)>.037,m=17e-5+68e-5*a(),x=.0025+a()**2*(g?.01:v?.008:.007);c.copy(r).addScaledVector(o,-72e-5),l.set(o.z,0,-o.x).normalize().multiplyScalar(m),h.copy(c).addScaledVector(o,x*(.22+.42*a())),h.y+=x*(g?.65:-1),g&&(h.x+=Math.sign(r.x)*x*.65),h.z+=x*(g||v?.23:.51),v&&(h.x-=x*.23);const y=i.getX(u),M=i.getY(u),w=n.add(c.x-l.x,c.y,c.z-l.z,y-7e-4,M);n.add(c.x+l.x,c.y,c.z+l.z,y+7e-4,M),n.add(h.x,h.y,h.z,y,M+.0027),g?n.faces.push(w,w+1,w+2):n.faces.push(w,w+2,w+1);for(let T=0;T<3;T++)n.normals.push(o.x,o.y,o.z)}return n.finish()}function Ov(s){const t=s.meshes.owl.clone().applyMatrix4(On),e=il(Bv(t),Si,.256),{full:i,firstHead:n}=il(t,Si,.256),a=i.getIndex().count,r=Nv(i,n,Si),o=r.full.getAttribute("position").count;return e.full.setAttribute("vane",new Xe(new Float32Array(e.full.getAttribute("position").count*3),3)),{full:Bi([r.full,e.full]),hood:h=>h<o?r.hood(h):h-o>=e.firstHead,base:a}}const Ch=new WeakMap;function Gv(s,t,e,i){const n=t+.256;if(i){const h=(s-Si.x)*Math.cos(Ki)+(e-Si.z)*Math.sin(Ki),d=(e-Si.z)*Math.cos(Ki)-(s-Si.x)*Math.sin(Ki),u=b(.466,.514,n)*b(.016,.046,Math.abs(h)),f=b(.386,.349,n)*b(-.104,-.093,d)*(.47+.53*b(.042,-.027,d));return f>0?[0,1-f,0,0,0,0,0,0,0,0,0,f]:[0,1-u,0,0,0,h<0?u:0,0,h>=0?u:0]}const a=b(.156,.093,n)*b(.074,.036,e),r=b(.19,.071,n)*b(.059,.13,e),o=(1-a)*(1-r)*Math.max(b(.056,.118,Math.abs(s)),b(.014,.126,e));if(n>.271){const[h,d,u,f]=su(n);return[h*(1-o),0,0,0,h*o,0,0,0,d,u,f]}const c=a*b(.052,.025,n)*b(-.039,-.084,e),l=[Math.max(0,1-a-r-o),0,s<0?a-c:0,r,o,0,s<0?0:a-c];return c&&(l[s<0?12:13]=c),l}class Fl{constructor(t,e,i=!1){this.female=i;let n=Ch.get(t);n||(n=Ov(t),Ch.set(t,n));const{full:a,hood:r,base:o}=n,c=Pi(t.maps.mantle,t.maps["mantle-n"],.56);i&&(this.random=Me(9183),this.nextBlink=1.43,this.group.scale.set(1.104,1.061,1.079),c.color.setRGB(.968,.882,.825)),c.onBeforeCompile=l=>{l.uniforms.eyePoint={value:this.eye},l.uniforms.plumageWet=this.wet,l.uniforms.puff=this.throat,l.uniforms.pressure=this.pressure,l.uniforms.entrained=this.drag,l.uniforms.skull=this.skull,l.fragmentShader=`uniform float plumageWet;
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
   `)},this.body=new rs(a,c,14,(l,h,d,u)=>Gv(l,h,d,r(u))),this.full=a,this.distant.setIndex(a.getIndex());for(const[l,h]of Object.entries(a.attributes))this.distant.setAttribute(l,h);this.distant.setDrawRange(0,o),this.wings=new Il(t,this.wet),this.eyes=new eu(e,On),this.body.joints[1].add(this.eyes.group,this.jaw),this.group.add(this.body.mesh,this.wings.group)}female;group=new ke;gaze=0;tilt=0;eye=F();claws=F();bill=F();inside=F();catchPoint=F();jaw=zv();body;wings;eyes;age=0;nextBlink=3.48;random=Me(2258);roll=0;preen=0;wet={value:0};hinge=0;display=0;throat={value:0};initialized=!1;bearing=0;perch=new iu;neck=new au;azimuth=new Sa;elevation=new Sa;impact=1;listenFor=0;stroke=null;pressure={value:new _e};drag={value:new _e};skull={value:F()};full;distant=new oi;aloft=!1;landingOffset=F();push;get takingOff(){return this.push?this.group.position:void 0}pitch=0;bank=0;get landing(){return this.aloft||this.impact>=.48?void 0:{time:this.impact,offset:this.landingOffset}}get gazeBearing(){return this.bearing+this.gaze}detail(t,e){const i=t.position.distanceTo(this.eye)*Math.tan(t.fov*Math.PI/360);this.body.mesh.geometry=i<(e?1.24:2.8)?this.full:this.distant}resetPose(){this.initialized=this.aloft=!1,this.age=0,this.nextBlink=this.female?1.43:3.48,this.random=Me(this.female?9183:2258),this.display=this.throat.value=0,this.perch.reset(0,0),this.neck.reset(),this.azimuth.reset(),this.elevation.reset(),this.impact=1,this.push=void 0,this.listenFor=0,this.stroke=null,this.landingOffset.set(0,0,0),this.preen=this.pitch=this.roll=this.bank=0}update(t,e,i,n){const a=e.time;this.age+=n,t.flying?!this.aloft&&this.initialized&&i.looseWing===void 0&&t.spread<.86&&(this.push={from:this.group.position.clone(),feet:[2,6].map(Y=>dn.clone().applyMatrix4(this.body.joints[Y].matrix).applyMatrix4(this.group.matrix)),time:0},this.landingOffset.set(0,0,0)):this.push=void 0,this.push&&(this.push.time+=n)>=.146&&(this.push=void 0);const r=this.push,o=r?b(0,.032,r.time)*b(.126,.036,r.time):0;if(t.flying){const{phase:Y,beating:ft,bank:pt,spread:xt,flare:Dt,alpha:Qt,dive:mt,tuck:Bt}=t,te=Math.max(xt,(this.stroke?.spread??0)*Math.exp(-12*n));this.stroke={phase:Y,beating:ft,bank:pt,spread:te,flare:Dt,alpha:Qt,dive:mt,tuck:Bt}}else if(this.stroke&&this.stroke.spread>.035){const Y=this.stroke,ft=Math.exp(-13*n);Y.phase=(Y.phase+n*3.68*Math.exp(-13*(this.aloft?0:this.impact)))%1,Y.beating*=ft,Y.flare*=Math.exp(-7.1*n),Y.tuck*=ft,Y.bank*=ft,Y.dive*=ft,Y.alpha*=ft;const pt=Al*n;Y.spread=Math.min(Y.spread,Y.spread*Math.exp(-pt)+t.spread*pt)}else this.stroke=null;const c=this.stroke??t;this.wet.value=e.wet;const l=this.preen=oe(this.preen,i.preen??0,9,n),h=b(.04,.96,t.spread+.36*c.tuck),d=h*(1-.39*c.flare),u=i.listening?1:0;this.listenFor=u?this.listenFor+n:0;const f=i.gulp??0,p=i.gape??0;this.jaw.visible=p>.003,this.jaw.rotation.set(.16+.69*p,Math.PI-Ki,0,"YXZ");const v=i.call,g=i.settle??0,m=i.bow??0,x=t.flying?0:i.display??+(v>.055),y=this.display=oe(this.display,x,x?13.3:t.flying?17:3.5,n);this.throat.value=oe(this.throat.value,.73*v+.27*y+.83*f,32,n);const M=y*(this.female?.45:1)*(1-g)*(1-m),w=i.offering??0,T=b(0,.127,w)*(1-b(.174,.288,w)),_=b(.24,.52,w)*(1-b(.787,1,w)),S=b(.423,.531,w)*(1-b(.696,.796,w)),L=Math.sin(_*Math.PI*3),E=i.outlying?.102:.389,D=i.outlying?t.perch?.angle??0:-.108,C=this.female?a*.93+.721:a,N=Math.sin(C*2.18)+.28*Math.sin(C*4.5+.48),A=.0045*N*(1-d),I=c.beating*(1-c.tuck)*h,B=I*(.008*Math.sin(c.phase*Ht-.42)+.0013*Math.sin(c.phase*Ht*2-.81)),k=this.bearing,O=this.perch;if(t.flying){const Y=Yt(t.heading-this.bearing);!this.initialized||Math.abs(Y)<.035?this.bearing=t.heading:this.bearing=Yt(this.bearing+oe(0,Y,18,n)),this.aloft||O.reset(this.bearing,0)}else this.initialized?this.aloft&&O.reset(this.bearing,this.gaze):O.reset(t.heading,j(Yt(i.bearing-t.heading),-2.04,2.04)),O.update(i.bearing,h>.5?O.bearing:i.stance,n),t.heading=this.bearing=O.bearing;const G=-this.bearing;this.impact+=n,this.aloft&&!t.flying&&(this.impact=0,this.azimuth.reset(),this.landingOffset.copy(this.group.position).sub(F(t.x,t.y,t.z)).clampLength(0,.67));const z=b(0,.097,this.impact)*(1-b(.097,.351,this.impact))*(t.flying?0:1);this.aloft=t.flying,this.bank=t.flying?t.bank:oe(this.bank,0,16,n),this.pitch=t.flying?t.pitch:oe(this.pitch,0,16,n),this.group.rotation.set(this.pitch,G,-this.bank,"YXZ"),this.landingOffset.multiplyScalar(Math.exp(-17*n)),this.group.position.set(t.x-_*E*Math.cos(D),t.y+B+Math.abs(L)*.017,t.z-_*E*Math.sin(D)).add(this.landingOffset),r&&(this.group.position.lerp(r.from,b(.146,.008,r.time)),this.group.position.y-=.029*o),this.hinge=oe(this.hinge,-1.26*d-.865*o-.017*I*Math.cos(c.phase*Ht-.21)-Math.min(1.24,1.023*g+.87*m)-.89*T-(.33+.209*(i.small??0))*S-.067*z-.039*v-.604*M-.108*u*(1-d)-.078*l-A,20+15*o,n),this.initialized||(this.hinge=-1.26*d-Math.min(1.24,1.023*g+.87*m));const q=b(.51,1,g)*(1-b(.04,.62,m)),J=Li(O.shift,-.043*T-O.dip-.122*g-.006*q-.031*z,.045*T+.027*g-.106*q).multiply(Jt(this.hinge,0,.006*Math.sin(a*.75)*(1-d)-O.shift*1.2)).multiply(Je(1-.104*d+.126*g,1+.12*d+A,1-.306*d+A+v*.065+.12*g));this.body.set(0,J);const it=b(.07,.61,c.spread+c.tuck*.4),W=J.clone().multiply(ye(Rh,Je(1-.245*it+l*(.069+.02*Math.sin(a*8.3)),1-.219*it,1-.652*it),Rh.clone().add(F(0,0,.072*it))));W.premultiply(Li(0,-.012*I*Math.sin(c.phase*Ht+.12),.005*I*Math.cos(c.phase*Ht))),this.body.set(4,W);const et=j(Yt(i.bearing-this.bearing),-2.31,2.31),dt=h>.5?24:u?30:23;if(this.initialized||(this.gaze=et,this.tilt=i.pitch,this.initialized=!0),t.flying){const Y=this.gaze-Yt(this.bearing-k);this.gaze=this.azimuth.update(j(Y,-2.31,2.31),et,dt,7.6,n)}else this.gaze=O.gaze;this.tilt=this.elevation.update(this.tilt,j(i.pitch,-1.24,.85),dt,6.4,n);const lt=(.012+.111*u)*(1-d),ct=this.tilt+.097*f-1.36*T-.481*S+.011*Math.sin(a*1.4)+.036*v+.037*y,ut=this.neck.follow(this.gaze,ct,n),Tt=this.listenFor%4.71,ht=u?b(.085,.31,Tt)-1.78*b(.77,1.02,Tt)+.78*b(1.42,1.76,Tt):.47*Math.sin(a*.94+.24)+.37*Math.sin(1.66*a+.13);this.roll=oe(this.roll,lt*ht-.028*t.bank-.138*ut.turn,12,n);const Rt=F(0,-.132,-.021),Nt=zd(t,this.hinge*h,h),Pt=F(0,Nt.y-.076*g,Nt.z+.011*g),zt=Je(Nt.width,Nt.length-.723*g,Nt.depth),Wt=r?b(.087,.044,r.time):0;Wt&&this.group.updateMatrix();const Kt=Math.max(0,L),re=Math.max(0,-L),ie=(Y,ft)=>{if(t.flying)return Y;const pt=Jt(0,this.bearing-ft.bearing);return ft.lift>0&&pt.multiply(ye(dn,Jt(ft.lift*5),dn.clone().add(F(0,ft.lift,0)))),pt.multiply(Y)},le=i.prey,qe=le?.hold??0,Fe=le?.depth??0,Ee=Fe>.06,X=(Y,ft)=>{const pt=ft>0||Ee?qe:0,xt=h*(1-t.feet);if(pt){const Qt=Fe*.82*pt*(1-h),mt=xt*pt;if(mt>0){const Bt=Je(.92,Ee?1.21:1.09,.935),te=ye(Rt,Jt(.32).multiply(Bt),Pt);for(let St=0;St<16;St++)Y.elements[St]+=(te.elements[St]-Y.elements[St])*mt}Y.premultiply(Li(-ft*(Ee?.014:.009)*pt,Qt,-.026*pt*(1-h)))}if(r&&Wt){const mt=r.feet[ft<0?0:1].clone().applyMatrix4(this.group.matrix.clone().invert()).sub(dn.clone().applyMatrix4(Y)).multiplyScalar(Wt);Y.premultiply(Li(mt.x,mt.y,mt.z))}const Dt=-pt*(.24+.61*h);return this.body.set(ft<0?12:13,Y.clone().multiply(ye(F(0,-.228,-.054),Jt(Dt)))),Y},ii=X(ie(ye(Rt,Jt(Nt.angle).multiply(zt),Pt.clone().add(F(0,Kt*.012,-L*.027))),O.left),-1);this.body.set(2,ii);const Ae=T*(le?.pick?1-le.pick:1),Re=X(ie(ye(Rt,Jt(Nt.angle+.68*Ae).multiply(zt),Pt.add(F(0,re*.012+Ae*.057,L*.027-.028*Ae))),O.right),1);this.body.set(6,Re),this.catchPoint.set(.047,dn.y,dn.z-.016).applyMatrix4(Re),Ee&&this.catchPoint.lerp(F(-.047,dn.y,dn.z-.016).applyMatrix4(ii),.5),this.catchPoint.y-=Fe*.35;const vt=Si.clone().applyMatrix4(J),He=b(-.07,-1.14,ct)*(1-d)*(1-l)*(1-g)*(1-T),Vt=(.012*Math.sin(this.gaze)+.039*ut.turn)*(1-d*.61),qt=.094*He+.006*ut.motion;vt.y+=-.022*d-.023*T+.00147*N*(1-d)-v*.006-.006*ut.motion+.024*He-.87*B,vt.x+=Vt+qt*Math.sin(this.gaze),vt.x+=.017*u*ht+.044*l,vt.y-=(i.small??0)*S*.027+l*(.047-.008*Math.cos(a*9.4)),vt.z-=.014*d-.036*T+.01*u+qt*Math.cos(this.gaze),vt.z+=.012*(1-Math.cos(this.gaze))*(1-d);const R=Jt(-this.pitch,0,this.bank,"ZXY").multiply(Jt(ct-.058*d,-this.gaze,this.roll)).multiply(Jt(0,Ki));if(le?.pick){const Y=this.catchPoint.clone().add(F(Ee?-.012:-.026,.38*le.depth+.014*le.tug,Ee?-.043:-.015)),ft=Do.clone().sub(Si).applyMatrix4(R);vt.lerp(Y.sub(ft),le.pick)}if(i.touch){this.group.updateMatrix();const Y=i.touch.point.clone().applyMatrix4(this.group.matrix.clone().invert()),ft=Do.clone().sub(Si).applyMatrix4(R);vt.lerp(Y.sub(ft),i.touch.weight)}const K=ye(Si,R,vt);this.body.set(1,K);const gt=I*Math.max(0,-Math.sin(c.phase*Ht+.23));this.pressure.value.set(this.gaze,ct,d,gt),this.drag.value.set(ut.turn,ut.nod,ut.motion,a),this.skull.value.copy(vt),this.neck.pose(this.body,8,Si,J,vt,d,y,gt,He);const ot=d*(.79+.15*t.tuck+.06*I),yt=j(ut.turn*.73+.085*this.gaze,-.32,.32),Mt=Jt(-.35*ot-.31*y-.69*ct-.36*ut.nod,yt,-.069*this.gaze-.026*ht*u).multiply(R).multiply(Je(.854,.86,.854));this.body.set(11,ye(Si,Mt,vt.clone().add(F(-.008*yt,.002*ot+.004*ut.motion,.024*ot+.021*y))));for(const Y of[-1,1]){const ft=F(.034-.052*Y,.473,.072).applyMatrix4(On),pt=.179+.21*g+.255*y+.044*N+Y*(.19*ut.turn+.065*ht*u)-.071*u+.19*ut.motion,xt=(1-d)*pt+d*(1.29+.092*I*Math.cos(c.phase*Ht-.37)),Dt=Jt(xt,Y*(.07-.22*d),-Y*(.046+.09*d+.164*y)+.2*ut.turn).multiply(Je(1,1-.28*d-.083*g-.112*y,1));this.body.set(Y<0?5:7,K.clone().multiply(ye(ft,Jt(0,-Ki).multiply(Dt).multiply(Jt(0,Ki)))))}const nt=!t.flying&&this.stroke?this.impact:void 0,st=nt===void 0?d:Math.max(d,b(.03,.65,t.spread)*(1-.39*c.flare)),_t=Li(O.shift,-.026*st-.031*T-O.dip-.104*g,.036*T+.045*g-.106*q).multiply(Jt(-1.21*st-.78*T-.26*S-1.08*g-.61*m-.88*M)).multiply(Je(1-.36*st,1-.34*st,1-.37*st));this.body.set(3,_t),this.age>this.nextBlink+.18&&(this.nextBlink=this.age+2.93+this.random()*12);const H=this.age-this.nextBlink,at=b(-.066,-.006,H)*(1-b(.011,.107,H));this.eyes.update(1-e.sunlight+.31*e.dusk+.15*u,Math.max(at,.43*ut.motion*(1-t.beating),i.eyelids??0,.69*l,b(0,.18,i.startle??0))),this.wings.update(c,a,i.looseWing,J,nt,_t),this.group.updateMatrix(),this.claws.copy(dn).applyMatrix4(Re).applyMatrix4(this.group.matrix),this.bill.copy(Do).applyMatrix4(K).applyMatrix4(this.group.matrix),this.inside.copy(kv).applyMatrix4(K).applyMatrix4(this.group.matrix),this.catchPoint.applyMatrix4(this.group.matrix),this.eye.copy(Uv).applyMatrix4(K).applyMatrix4(this.group.matrix)}}let Io;function Hv(){if(Io)return Io;const s=Me(71903),t=new Te;for(let e=0;e<3490;e++){const i=e>=1560,n=(i?132:158)*Math.sqrt(s()),a=s()*Ht,r=n*Math.sin(a),o=n*Math.cos(a)+16,c=a+(s()-.5)*(n>113?1.53:6.24),l=s()*Ht,h=3.76*(s()-.5),d=s(),u=s()**3,f=i?-1.5+d*4.1:-5.4+d*6.9,p=i?6.5+s()*32:13+s()*58,v=i?.055+.37*s()**1.7:.39+s()**2*1.62,g=(.23+s()*.6+u*2.5)*(s()<.5?-1:1),m=(i?5:8)+Math.round(6*u),x=.069+s()*.046,y=i&&s()<.06,M=new $t().setHSL(x,y?.098:.21+s()*.23,(i?.28:.22)+s()*.23+.095*d+(y?.118:0)),w=s()*.54,T=s()*.97;let _=r-Math.cos(c)*p*.43,S=o-Math.sin(c)*p*.43;for(let L=0;L<=m;L++){const E=L/m,D=c+g*(E-.5)+.29*Math.sin(l+4.6*E),C=.68*Math.sin(l+h*E)+.29*Math.sin(6.1*E+l),N=Math.sin(D),A=Math.cos(D);L&&(_+=A*p/m,S+=N*p/m);const I=b(93,179,Math.hypot(_,S)),B=f+I*11+(.84+1.78*u)*Math.sin(l+5.51*E)+u*1.63*E*E,k=v*(.82+.21*Math.sin(l+6*E))*(1-.89*E**5);for(const O of[-1,0,1]){const G=O*k,z=G*Math.cos(C),q=G*Math.sin(C)+(O===0?.29*k:0),J=t.add(_-N*z,B+q,S+A*z,w+E*.43,T+O*.0021),it=(.49+.64*d)*(.87+.13*Math.sin(Math.PI*E))*(O===0?1.17:O===1?.95:.79);t.col.push(M.r*it,M.g*it,M.b*it),L&&O>-1&&t.quad(J-4,J-3,J,J-1)}}}return Io=t.finish()}class Vv{contacts=Array.from({length:8},()=>new _e);p=F();index=0;object;constructor(t){const e=new Ge({side:2,roughness:.94,vertexColors:!0});e.onBeforeCompile=i=>{i.uniforms.pressure={value:this.contacts},i.uniforms.bast={value:t.maps.cedar};const n=`centroid varying float lightGap; centroid varying vec2 layer;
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
#include <opaque_fragment>`)},this.object=ce(Hv(),e,!1),this.object.scale.setScalar(.001)}clear(){this.index=0;for(const t of this.contacts)t.w=0}load(t,e,i,n){this.p.copy(e).applyMatrix4(t.matrix).multiplyScalar(1e3);const a=Math.abs(t.scale.x)*1e3,r=Math.max(0,this.p.y-n*a),o=1-b(0,37*a,r);this.contacts[this.index++].set(this.p.x,this.p.z,1/(i*a+.34*r),o)}}class Wv{end=F();velocity=F();start=F();aim=F();axis=F();pivot=F();last=F();direction=F();travel=F();rotation=new Ue;ready=!1;moving=!1;reset(){this.ready=!1}advance(t,e,i,n,a,r,o){const c=e.length(),l=this.axis.copy(e).divideScalar(c),h=this.velocity;(!this.ready||n<0||n>.16||this.start.distanceToSquared(t)>1.69)&&(this.ready=!0,this.moving=!1,this.start.copy(t),this.aim.copy(l),h.set(0,0,0),this.end.copy(t).add(e),n=0);const d=Math.max(1,Math.ceil(n*240-1e-7)),u=n/d,f=Math.exp(-a*1.11*u),p=Math.cos(r),v=Math.sin(r),g=this.travel.subVectors(t,this.start),m=this.end.sub(this.start);n>0&&(g.divideScalar(n),this.moving?h.sub(g):h.set(0,0,0),this.moving=!0);const x=this.pivot,y=this.direction;for(let M=1;M<=d;M++){const w=M/d,T=this.start,_=T.y+(t.y-T.y)*w;x.lerpVectors(this.aim,l,w).normalize(),this.last.copy(m),u>0&&(y.copy(x).multiplyScalar(c).sub(m),h.multiplyScalar(f).addScaledVector(i,u).addScaledVector(y,a*a*u),m.addScaledVector(h,u)),y.copy(m),y.lengthSq()<1e-15?y.copy(x):y.normalize();const S=y.dot(x);S<p&&(y.addScaledVector(x,-S),y.lengthSq()<1e-13?y.copy(x):y.setLength(v).addScaledVector(x,p));const L=(o-_)/c,E=y.y<L;if(E){const D=Math.min(L,1),C=Math.sqrt(1-D*D);y.y=0,y.lengthSq()<1e-13&&y.set(1,0,0),y.setLength(C),y.y=D}if(m.copy(y).multiplyScalar(c),u>0&&(h.subVectors(m,this.last).divideScalar(u),E)){const D=Math.exp(-38*u);h.x*=D,h.z*=D,h.y=Math.max(0,h.y)}}return n>0&&h.add(g),this.end.add(t),this.start.copy(t),this.aim.copy(l),this.rotation.setFromUnitVectors(l,y)}}function ru(s,t){const e=Pi(t==="rabbit"?s.maps.rabbit:s.maps.rat,void 0,0,t==="rabbit"?12696753:t==="vole"?10001821:12631733),i=t==="vole"?.78:t==="mouse"?.57:.165;return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    float coatValue = dot(diffuseColor.rgb,vec3(.233,.699,.068));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(coatValue),${i});`)},e.customProgramCacheKey=()=>t,e}const na=1,fa=2,Fr=3,nl=5,Nr=7,la=9,sl=14,Yi=[[4,44,42],[7,28,57],[10,13,71],[17,7,81],[31,4,92],[43,4,97],[53,4,94],[64,4,87],[72,3,77],[78,3,59],[79,3,49],[75,2,35],[69,1,21],[60,1,3],[56,0,-11]].map(([s,t,e])=>F(s*.001,t*.001,e*.001)),zn=[0];for(let s=1;s<Yi.length;s++)zn.push(zn[s-1]+Yi[s].distanceTo(Yi[s-1]));function Xv(s,t,e){const i=F(),n=F();let a=1/0,r=0,o=0;for(let p=1;p<Yi.length;p++){i.subVectors(Yi[p],Yi[p-1]);const v=j(n.subVectors(s,Yi[p-1]).dot(i)/i.lengthSq()),g=n.addScaledVector(i,-v).lengthSq();g<a&&(a=g,o=p,r=v)}const c=rt(zn[o-1],zn[o],r);i.subVectors(Yi[o],Yi[o-1]).normalize(),n.subVectors(s,Yi[o-1]).addScaledVector(i,-r*(zn[o]-zn[o-1]));const l=F(i.z,0,-i.x).normalize(),h=n.dot(l),d=F().crossVectors(i,l),u=n.dot(d),f=b(0,.019,c);return t.lerp(F(t.dot(l),-t.dot(i),t.dot(d)),f).normalize(),s.lerp(F(.004+h,.044-c*(e?.26:1),.042+u),f),c}function qv(s,t){const e=t==="rabbit",i=e?.628:t==="vole"?.615:.487,n=e?s.meshes.rabbit.clone():s.meshes.rat.clone().translate(-.019,0,-.022);n.rotateY(Math.PI);const a=e?F(0,.19,-.054):F(0,.121,.002),r=Jt(e?.64:.11),o=F(i*(e?.91:t==="vole"?1.12:1),i,i*(e?.862:1)),c=new Zt().getNormalMatrix(Je(o.x,o.y,o.z).multiply(r)),l=C=>C.sub(a).applyMatrix4(r).multiply(o),h=(C,N,A)=>l(F(C,N,A)),d=e?h(0,.247,-.095):h(0,.164,-.013),u=e?h(0,.124,.025):h(0,.077,.008),f=l(Yi[0].clone()),p=zn.at(-1)/5*i*(t==="vole"?.26:1),v=e?.095:.083*i,g=[],m=(C,N,A,I,B,k,O)=>{g[C]={parent:N,root:A,end:I,spring:B,limit:k,radius:O,swing:new Wv}},x=Ra[t]/2;m(0,-1,F(),F(0,-x*.89,-x*.62),e?19:26,.64,x*.14),m(na,0,u,e?h(0,.05,.085):h(0,.035,.021),e?22:26,.76,x*.9),m(fa,0,d,e?h(0,.286,-.171):h(0,.208,-.054),e?19:28,1.19,x*.42);for(let C=0;C<2;C++){const N=C?1:-1;m(Fr+C,fa,e?h(N*.026,.33,-.092):h(N*.016,.186,-.006),e?h(N*.066,.445,-.078):h(N*.021,.216,.004),e?18+C*2:45,1.43,.0028),m(nl+C,0,e?h(N*.041,.14,-.096):h(N*.024,.137,-.019),e?h(N*.042,.014,-.14):h(N*.024,.134,-.049),e?15:24,1.41,e?.008:.0026),m(Nr+C,na,e?h(N*.061,.052,.023):h(N*.028,.035,.003),e?h(N*.056,.009,-.073):h(N*.032,.008,-.028),e?17+C:23+C,1.36,e?.007:.003)}if(!e)for(let C=0;C<5;C++){const N=f.clone().add(F(0,-p*C,0));m(la+C,C?la+C-1:na,N,N.clone().add(F(0,-p,0)),t==="vole"?43:27-C*1.3,.94,.0018)}const y=n.getAttribute("position"),M=n.getAttribute("normal"),w=new Float32Array(y.count),T=[];for(let C=0;C<y.count;C++){const N=F().fromBufferAttribute(y,C),A=F().fromBufferAttribute(M,C),{x:I,y:B,z:k}=N,O=I>0?1:0,G=[],z=!e&&B<.056&&(k>.044+.47*(B-.044)||I>.05)?Xv(N,A,t==="vole"):0,q=b(0,.018,z);if(q){const J=j(z/zn.at(-1)*5-.49,0,4),it=Math.floor(J);G[na]=1-q,G[la+it]=(1-J+it)*q,it<4&&(G[la+it+1]=(J-it)*q)}else{const J=e?b(.169,.076,B)*b(-.047,-.097,k):b(.149,.135,B)*b(.115,.127,B)*b(-.023,-.037,k),it=(1-J)*(e?b(.079,.023,B)*b(.122,.075,k):b(.045,.013,B)),W=(1-J-it)*(e?b(.182,.081,B+.5*(-k-.03)):b(.107,.047,B)),et=e?b(.222,.276,B):b(.149,.181,B),dt=et*(e?b(.311,.36,B):b(.19,.218,B)*b(-.016,0,k));G[nl+O]=J,G[Nr+O]=it,G[fa]=et-dt,G[Fr+O]=dt,G[na]=W,G[0]=Math.max(0,1-J-it-W-et)}l(N),A.applyNormalMatrix(c),M.setXYZ(C,A.x,A.y,A.z),w[C]=N.y,y.setXYZ(C,N.x,N.y,N.z),T.push(G)}const _=ru(s,t),S=new rs(n,_,sl+1,(C,N,A,I)=>T[I]),L=n.getAttribute("skinIndex"),E=n.getAttribute("skinWeight");if(!e)for(let C=0;C<E.count;C++){if(E.getW(C)>1e-6)throw Error("No free mouth influence");L.setW(C,sl)}!e&&E instanceof Xe&&E.setUsage(35048);const D=e?-.143:f.y-5*p;return{rig:S,weights:E,original:E.array.slice(),positions:w,links:g,up:v,end:D}}class Fo{constructor(t,e){this.kind=e,this.model=qv(t,e),this.mesh=this.model.rig.mesh,this.pose=this.model.links.map(()=>new kt),this.mesh.visible=!1}kind;model;mesh;pressure=0;pose;force=F();orientation=new Ue;axis=F();root=F();end=F();rest=F();lastRoot=F();correction=new Ue;previous=-1;reset(){for(const t of this.model.links)t.swing.reset();this.pressure=0}swallow(t,e){if(this.kind==="rabbit")return;const{positions:i,weights:n,original:a,up:r,end:o,rig:c}=this.model;if(t>0&&c.set(sl,new kt().makeScale(.012,.012,.012).setPosition(e)),t===this.previous)return;this.previous=t;const l=rt(r+.018,o-.023,t);for(let h=0;h<i.length;h++){const d=t===0?0:t===1?1:b(l-.013,l+.012,i[h]),u=1-d;n.setXYZW(h,u*a[h*4],u*a[h*4+1],u*a[h*4+2],d)}n.needsUpdate=!0}update(t,e){const{point:i,heading:n,bill:a,airborne:r,velocity:o,floor:c,eaten:l,inside:h,tug:d}=t,{links:u,rig:f,up:p,end:v}=this.model,g=this.kind==="rabbit";if((!this.mesh.visible||this.lastRoot.distanceToSquared(i)>1.69||e<0||e>.16)&&(this.reset(),this.pressure=r,e=0),this.mesh.visible=g||l<1,!this.mesh.visible)return;this.lastRoot.copy(i),this.mesh.position.copy(i),this.pressure=rt(this.pressure,r,1-Math.exp(-e*20));const m=this.pressure,x=Ra[this.kind]/2,y=.5*1.208*.86*Math.PI*x*x/Oe[this.kind].mass;this.force.copy(o).multiplyScalar(-Math.min(1.52,y*o.length())*m),this.force.y-=9.81;const M=rt(-1.53+.043*m,-.082,a),w=-n+rt(1.04-.91*m,.13,a),T=rt(-.73,-.17,Math.max(m,a))+(g?.19:-.086);this.orientation.setFromEuler(new Ti(M,w,0,"YXZ")).multiply(new Ue().setFromAxisAngle(this.axis.set(0,1,0),T));const _=g?0:rt(p+.009,v-.014,l),S=this.rest.set(0,rt(x*.19*m,g?.037:_,a),x*.63*m*(1-a)),L=g?0:b(0,.8,l);for(let E=0;E<u.length;E++){const D=u[E],{parent:C,root:N,end:A,spring:I,limit:B,swing:k}=D,O=E?N:S,G=this.pose[E];E?(this.root.copy(N).applyMatrix4(this.pose[C]),this.correction.setFromRotationMatrix(this.pose[C])):(this.root.set(0,0,0),this.correction.copy(this.orientation));let z=0;E===fa&&(z=rt(-.16-.49*m,.68,a)+.36*d),(E===Fr||E===Fr+1)&&(z=g?1.67+.45*m:0),E>=nl&&E<Nr&&(z=g?.43:-.43),E>=Nr&&E<la&&(z=g?.27+.74*m:-.48),z&&this.correction.multiply(new Ue().setFromAxisAngle(this.axis.set(1,0,0),z)),this.axis.subVectors(A,N).applyQuaternion(this.correction),this.end.copy(this.root).add(i);const q=E===fa?a:E===0?Math.max(L,a*.83):L,J=k.advance(this.end,this.axis,this.force,e,I+q*52,B*(1-.87*q),c+D.radius);this.correction.premultiply(J),G.makeRotationFromQuaternion(this.correction),this.end.copy(O).applyMatrix4(G),G.setPosition(this.root.sub(this.end)),f.set(E,G)}this.swallow(l,this.end.copy(h).sub(i))}}function ou(){const s=new vl(.008,2),t=s.getAttribute("position");for(let i=0;i<t.count;i++){const n=t.getX(i),a=t.getY(i),r=t.getZ(i);t.setXYZ(i,n*(.82+24*a)+26*a*a,a*1.7,r*(.79-17*a)+92e-5*Math.sin(653*n+76*a))}s.computeVertexNormals();const e=ce(s,new Ge({color:9922646,roughness:.59}));return e.visible=!1,e}const Ph=s=>{const t=s.brood;return s.feeding&&!t.attended&&t.recipient>=0&&(t.servingPrey==="rabbit"||t.shared||t.young[t.recipient].age<30)};class Yv{catches;piece=ou();pinned=F();previous;lastTime=-1;event=-1;constructor(t,e){this.catches={mouse:new Fo(e,"mouse"),vole:new Fo(e,"vole"),rabbit:new Fo(e,"rabbit")},t.add(this.piece,...Object.values(this.catches).map(i=>i.mesh))}update(t,e,i,n){const a=t.air.time,r=t.bird,o=t.offering,c=t===this.previous?a-this.lastTime:-1;this.previous=t,this.lastTime=a;const l=n?.delivery,h=t.practice,d=h&&h.time>=xn&&h.time<3.49?h:null,u=t.carry??t.meal?.kind??d?.kind??(t.feeding?t.brood.servingPrey:null)??l?.kind,f=u?this.catches[u]:null;this.piece.visible=!1;for(const D of Object.values(this.catches))D!==f&&(D.mesh.visible=!1);if(!u||!f||t.air.skipping){f&&(f.mesh.visible=!1);return}const p=e.catchPoint.clone(),v=e.inside.clone(),g=Ra[u],m=F(r.vx-t.air.wind.x,r.vy,r.vz-t.air.wind.z);let x=r.heading,y=r.flying?1:0,M=r.flying?De(p.x,p.z):r.y-as,w=0,T=0,_=0;const S=(D,C)=>{p.lerp(D,C),w=C},L=(D,C,N,A)=>{this.piece.visible=N<1,this.piece.position.copy(D).lerp(C,N),this.piece.scale.setScalar(A),this.piece.rotation.set(-.32+.44*N,-x,.13-.26*N)};if(t.meal){const D=kd(t.meal,a);_=D.pull,T=D.eaten,u==="rabbit"?D.portion>0&&L(e.bill,v,D.gulp,1.15):S(e.bill,1-D.hold)}else if(d){const D=i[d.child],C=d.time-xn,N=yn(d,xn);M=N.y,x=t.young[d.child].heading,p.copy(me(N)).add(F(0,g*.52,0)),S(D.beak,b(.135,.351,C)),v.copy(D.inside),T=b(.38,.87,C)}else if(t.feeding||l&&!t.carry){const D=i[t.brood.recipient];if(Ph(t)){const C=a-o*ua;(c<0||Math.abs(this.event-C)>.2||o<.109)&&(this.pinned.copy(p),this.event=C),p.copy(this.pinned),_=b(.088,.132,o)*b(.195,.144,o);const N=b(.515,.573,o);o>.138&&o<.709&&L(e.bill.clone().lerp(D.beak,N),D.inside,b(.558,.699,o),u==="rabbit"?1.19:.96),T=b(.133,.68,o)}else if(S(e.bill,b(.122,.173,o)),l&&n){const C=n.mate,N=l.age,A=b(2.34,2.64,N);if(p.lerp(C.bill,A),v.lerp(C.inside,A),x+=A*.7,!t.brood.hatched&&u!=="rabbit")T=b(2.83,4.18,N);else{const I=b(2.78,3.65,N);p.lerp(l.spot,I),w*=1-I,M=rt(M,l.spot.y-.48*g,I),_=l.pull,T=b(3.88,t.brood.hatched>1?6.94:5.41,N)}}else if(D){const C=b(.514,.576,o);p.lerp(D.beak,C),v.lerp(D.inside,C),T=b(.581,.861,o)}else{const C=b(.423,.612,o);p.lerp(me(Ls),C),w*=1-C,T=b(.568,.731,o)}}if(u==="rabbit"||Ph(t)||!!l&&t.brood.hatched>0){const D=b(.04,.98,T);if(p.y=rt(p.y,M+.44*g,D)-g*.64*D,M-=g*.84*D,T>=1&&(!t.meal||a-t.meal.start>6.29)){f.mesh.visible=!1;return}T=0}f.update({point:p,heading:x,bill:w,airborne:y,floor:Math.min(M,p.y-g*.48),velocity:m,eaten:T,inside:v,tug:_},j(c,-1,1))}}const Lh=new Map;function $v(s){const t=Lh.get(s);if(t)return t;const e=Me(5151+s),i=256,n=128,a=new Uint8Array(i*n*4),r=new Uint8Array(i*n*16);for(let h=0;h<i*n;h++){const d=h%i/i,u=Math.floor(h/i)/n,f=Math.cos(d*Ht)*Math.cos((u-.5)*Math.PI),p=Math.sin(d*Ht)*Math.cos((u-.5)*Math.PI),v=Math.sin((u-.5)*Math.PI),g=Pe(f*3+s+4*v,p*3-1.7*v),m=b(.57,1.06,g*.78+.36*Pe(f*32+v*35,p*38+v*12)+e()*.22),x=e(),y=x>.999?.24*e():0,M=238+g*7+7*(x-.5)+Pe(f*36+v*29,p*32+v*11)*2,w=(m*.21+y+b(.15,.86,-f)*.048)*(.48+.52*e());a.set([M-w*126,M-4-w*187,M-12-w*202,255],4*h)}for(let h=0;h<r.length;h++){const d=e(),u=d<.012?69:0;r[h]=93+d*88-u}const o=new Us(a,i,n);o.colorSpace=bi;const c=new Us(r,4*i,4*n,1028);for(const h of[o,c])h.wrapS=1e3,h.magFilter=1006,h.generateMipmaps=!0,h.minFilter=1008,h.needsUpdate=!0;const l=new Ge({map:o,bumpMap:c,bumpScale:45e-6,roughness:.79,vertexColors:!0,side:2});return Lh.set(s,l),l}function Kv(s,t){const e=new di({transparent:!0,depthWrite:!1,side:2,vertexShader:"varying vec2 coord;void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord;void main(){float r=dot(coord,coord);gl_FragColor=vec4(.012,.006,.002,.73*(1.-smoothstep(.02,1.,r)));}"}),i=ce(new bn(s,t),e,!1);return i.rotation.x=-Math.PI/2,i}const Nl=23.2,lu=28.8,gn=160,Ci=27,pn=s=>Ht*s/gn;function As(s,t,e=0){const i=(Nl-e)*Math.cos(t)*(1+.061*Math.sin(t));return F((lu-e)*Math.sin(t),Math.cos(s)*i,Math.sin(s)*i)}function Zv(s){const t=Me(487+s),e=[],i=[0];for(;i.at(-1)<gn;)i.push(Math.min(gn,i.at(-1)+1+Math.floor(5*t())));const n=i.map(()=>.248+.127*(t()-.5));n[n.length-1]=n[0];let a=0;for(let r=0;r<gn;r++){r>=i[a+1]&&a++;const o=pn(r),c=Math.cos(o),h=rt(n[a],n[a+1],(r-i[a])/(i[a+1]-i[a]))+.058*Math.sin(o*3+s)+.029*c+.034*(t()-.5),d=1-b(3,13,Math.abs(r-43));e[r]=rt(.243,h,b(.4,5,Math.abs(r-Ci)))-.238*d}return e}function jv(s,t){const e=s-Ci,i=1-b(e>0?17:9,e>0?22:14,Math.abs(e)),n=t?.079+.038*Math.sin(e*1.1+.8):.071+.046*Math.cos(e*.83+.1);return i*(n+.012*(1-b(0,3,Math.abs(e)))+.041*b(7,12,e))}const vr=F(.79,0,.613).normalize();function Jv(s,t,e,i){const n=s.getAttribute("position"),a=F(),r=i?F(32.6,0,41.18):F(30.46,0,42.54);let o=0;const c=1.16;for(let l=0;l<n.count;l++){a.fromBufferAttribute(n,l).applyQuaternion(e).add(t).sub(r);const h=a.dot(vr),d=a.x*vr.z-a.z*vr.x;h<-5.81||Math.abs(d)>=c||(o=Math.max(o,Math.sqrt(c*c-d*d)-h))}return o}function Qv(s){const t=Me(3113+s),e=Zv(s),i=(v,g)=>e[v%gn]+(g?1:-1)*jv(v,g),n=$v(s),a=new Ge({color:16772566,roughness:.46,bumpMap:n.bumpMap,bumpScale:26e-6,vertexColors:!0,side:2}),r=new Ge({color:16774885,roughness:.91,side:2}),o=new Ge({color:5258028,roughness:.99,side:2});function c(v,g,m,x,y,M=!1){const w=pn(g),T=v.add(x.x-(y?.x??0),x.y-(y?.y??0),x.z-(y?.z??0),g/gn,.5+m/Math.PI),_=F((Math.sin(m)-.061*Math.cos(m*2))*.806,Math.cos(w)*Math.cos(m),Math.sin(w)*Math.cos(m)).normalize(),S=Pe(x.x*.31+s,x.z*.28+x.y*.12),L=M?.45:.34+.68*b(-.98,.52,_.y)+.044*S;return v.col.push(L,L*(M?.91:1),L*(M?.74:.987)),M&&_.negate(),v.normals.push(_.x,_.y,_.z),{n:T,normal:_,stain:S}}const l=new Te;for(let v=0;v<=gn;v++)for(let g=0;g<=64;g++){const m=(g/64-.5)*Math.PI,{n:x}=c(l,v,m,As(pn(v),m));v&&g&&l.quad(x-66,x-1,x,x-65)}const h=ce(l.finish(),n);function d(v){const g=new Te,m=new Te,x=new Te,y=[];for(let S=0;S<=gn;S++){const L=pn(S);for(let E=0;E<=36;E++){const D=rt(i(S,v),(v?1:-1)*1.57078,E/36),C=As(L,D),{n:N,normal:A,stain:I}=c(g,S,D,C),B=S/gn,k=.5+D/Math.PI,O=C.clone().addScaledVector(A,-.39),G=Pe(C.x*.77,C.z*.64+C.y*.42),z=Math.pow(.5+.5*Math.sin(35*L+3.27*I+D*2.57),4)*b(0,2,E)*(1-b(7,26,E));O.addScaledVector(A,-.19*z),m.add(O.x,O.y,O.z,B,k);const q=.235+.53*(1-E/36)**1.52+.13*I+.091*G-.098*z;if(m.col.push(q,q*(.83+.096*I),q*(.71+.081*G)),S&&E&&(g.quad(N-38,N-1,N,N-37,!v),m.quad(N-38,N-1,N,N-37,v)),!E){y.push(O);const J=x.add(C.x,C.y,C.z,0,0);x.add(O.x,O.y,O.z,0,0),S&&x.quad(J-2,J,J+1,J-1)}}}const M=new ke;M.add(ce(g.finish(),n),ce(m.finish(),a),ce(x.finish(),r));const w=new Te,T=[];for(let S=0;S<17;S++){const L=(S%2?-1:1)*Math.floor(S*1.43);let E=pn(Ci+L),D=i(Ci+L,v);const C=(t()-.5)*.077,N=3+Math.floor(5*t());for(let A=0;A<=N;A++){const I=(.001+.004*(1-A/N))*t();for(const B of[-1,1]){const k=As(E+B*I,D,-.042),O=w.add(k.x,k.y,k.z,0,0);B===1&&A&&w.quad(O-3,O-1,O,O-2)}D+=(v?1:-1)*(.007+.042*t()),E+=C+(t()-.5)*.069}T.push({at:S<3?0:.056*S,end:w.faces.length})}const _=ce(w.finish(),o,!1);return M.add(_),{part:M,border:y,crack:_,marks:T}}const u=d(!1),f=d(!0),p=In.map(([v,g,m],x)=>{const y=new Te,M=As(pn(Ci+(v+g)*.5),e[Ci+v]),w=6,T=2*(w+1);for(let N=Ci+v;N<=Ci+g;N++)for(let A=0;A<=w;A++){const I=rt(i(N,!1)-.0012,i(N,!0)+.0012,A/w);for(const B of[!1,!0]){const k=As(pn(N),I,B?.36:0),{n:O}=c(y,N,I,k,M,B);N>Ci+v&&A&&y.quad(O-T-2,O-2,O,O-T,B),N>Ci+v&&B&&(A===0||A===w)&&y.quad(O-T-1,O-T,O,O-1,A===w),(N===Ci+v||N===Ci+g)&&A&&B&&y.quad(O-3,O-2,O,O-1,N===Ci+g)}}const _=ce(y.finish(),n),S=x%2?-1:1,L=F(4+S*(25+t()*14),.99+t()*.75,29+t()*17),E=(.51+t()*1.4)*S,D=new Ue().setFromUnitVectors(M.clone().normalize(),F(.31*E,.86,t()-.5).normalize()),C=Yr(Dd(m)).base;return{shard:_,center:M,end:L,at:m,spin:E,flat:D,start:C,push:Jv(_.geometry,L,D,s)}});return{base:u,cap:f,flakes:p,whole:h}}function Dh(s,t,e,i){const n=new Ue().setFromEuler(s),a=F(0,-1,0).applyQuaternion(n.clone().invert()),r=lu*a.x,o=Nl*Math.hypot(a.y,a.z);let c=Math.atan2(r,o);for(let h=0;h<3;h++){const d=r*Math.cos(c)-o*Math.sin(c)+.061*o*Math.cos(2*c),u=r*Math.sin(c)+o*Math.cos(c)+.122*o*Math.sin(2*c);c+=d/Math.max(1,u)}c=i?Math.max(.173,c):Math.min(.285,c);const l=r*Math.sin(c)+o*Math.cos(c)*(1+.061*Math.sin(c));return{position:F(t,l+.84,e),rotation:n}}function Yr(s,t=0,e=0){const i=s?.t??0,n=s?.open??0,a=s?.release??0,r=s?.effort??0,o=s?.tick??e,c=.024+.38*t+.052*o+.057*r+.028*(s?.quiver??0),l=.017+.071*t+.014*o-.041*r,h=s?.scramble??0,d=s?.settle??0,u=.072*h-.051*d,f=Dh(new Ti(c-.091*a,.11*a,l+.223*n+.24*a+u,"YXZ"),-5.2*n-5.3*a-2.3*h-1.6*d,7.1*t-2.4*a,!1),p=Math.max(0,i-Ld),v=b(.035,.617,p),g=p<=.5?0:.22*Math.sin((p-.5)*14)*Math.exp(-4.8*(p-.5)),m=rt(n,1.237,v)+.27*jt(p,.19,.493,.53,.796)+g,x=a*.352+.052*n,y=Dh(new Ti(c+.32*a,x,l-m,"YXZ"),Nl*Math.sin(m)+6.95*(1-Math.cos(m))+2.44*n+21.4*a,7.1*t-2.7*n-15.1*a,!0),M=As(pn(Ci),.243).applyQuaternion(f.rotation).add(f.position);return m<.18&&(y.position.y=rt(f.position.y,y.position.y,b(0,.18,m))),{base:f,cap:y,tooth:M}}function tx(s,t,e,i,n){const r=new Te;for(let g=0;g<=8;g++)for(const m of[0,1]){const x=r.add(g,m,0,g/8,m),y=g/8,M=.86-.27*Math.sin(Math.PI*y);r.col.push(M,M*.83,M*.67),g&&m&&r.quad(x-3,x-2,x,x-1)}const o=r.finish(),c=ce(o,new Ge({vertexColors:!0,side:2,roughness:.35,transparent:!0,opacity:.67,depthWrite:!1}),!1);c.frustumCulled=!1;const l=o.getAttribute("position"),h=F(0,-Math.cos(e),-Math.sin(e)),d=F().crossVectors(h,F(1,0,0)),u=F(),f=F(),p=F();return{film:c,update:(g,m,x)=>{const y=b(i,i+.128,g.t);u.copy(s).applyQuaternion(m.rotation).add(m.position),f.copy(t).applyQuaternion(x.rotation).add(x.position);const M=u.clone().addScaledVector(h,3.1).add(F(.8,-.97,.64));f.lerp(M,y);for(let w=0;w<=8;w++){const T=w/8,_=4*T*(1-T),S=Math.min(1,u.distanceTo(f)/16),L=n*(1-(.53+.32*S)*_)*(1-.81*y*T);for(const E of[0,1])p.lerpVectors(u,f,T).addScaledVector(h,(2.2-1.8*S)*_).addScaledVector(d,L*(E-.5)+_*.28*Math.sin(5*T+e)),p.y-=.53*_,l.setXYZ(w*2+E,p.x,p.y,p.z)}l.needsUpdate=!0,o.computeVertexNormals()}}}class Ih{constructor(t){this.i=t,this.root.scale.setScalar(.001);const{base:e,cap:i,flakes:n}=this.parts=Qv(t);this.threads=[[9,4.62,2.19],[22,5.986,.41],[36,6.26,.72],[44,7.47,1.29],[58,7.75,.38],[138,7.56,2.73]].map(([a,r,o])=>tx(e.border[a],i.border[a],pn(a),r,o)),this.root.add(this.parts.whole,e.part,i.part,...n.map(a=>a.shard),...this.threads.map(a=>a.film))}i;root=new ke;parts;threads;pose(t,e,i=!1,n=0){const{base:a,cap:r,flakes:o}=this.parts,c=i?jt(t%6.35,1.8,1.87,1.9,2.21)+jt(t%6.35,2.27,2.38,2.45,2.88):0,l=Yr(e,n,c),h=e?.open??0,{whole:d}=this.parts;d.visible=!e&&!i,d.position.copy(l.base.position),d.quaternion.copy(l.base.rotation);for(const u of[a,r]){const f=u===a?l.base:l.cap;u.part.visible=!d.visible,u.part.position.copy(f.position),u.part.quaternion.copy(f.rotation);const p=e?.breach??0;let v=0;for(const g of u.marks)p>=g.at&&(v=g.end);u.crack.visible=!!e||i,u.crack.geometry.setDrawRange(0,v)}for(const u of this.threads)u.film.visible=!!e&&h>.006,u.film.visible&&u.update(e,l.base,l.cap);for(const[u,f]of o.entries()){const{shard:p,at:v,center:g,end:m,spin:x}=f;if(p.visible=!d.visible&&u>0,!p.visible)continue;const y=e?e.t-v:-1,M=Math.max(0,y),w=y<0?l.base:f.start;p.position.copy(g).applyQuaternion(w.rotation).add(w.position),p.quaternion.copy(w.rotation);const T=j(M/(.144+.024*(u%4))),_=p.position.y;p.position.lerp(m,1-(1-T)**1.38),p.position.y=rt(_,m.y,T*T)+4.3*T*(1-T);const S=Math.max(0,M-(.144+.024*(u%4))),L=Math.sin(Math.min(Math.PI,S*36))*Math.exp(-S*16);if(p.position.y+=1.2*L,p.quaternion.slerp(f.flat,T),p.rotateX(Math.sin(T*Math.PI)*x+.35*L),p.rotateZ(x*T*(1-T)*1.43),e&&f.push&&e.settle>0){const E=Math.max(0,f.push-6.51*(1-e.settle)),D=E/f.push;p.position.addScaledVector(vr,E),p.position.y+=.43*Math.sin(D*Math.PI),p.rotateY(.18*D*x)}}return l}}const Fh=`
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
`,Nh=`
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
`,ex=F(1,1,1);class ix{fromWorld={value:new kt};toCup={value:new kt};toCap={value:new kt};closed={value:F()};wet={value:0};bind(t){const e=new Map;t.traverse(i=>{if(!(i instanceof Ie)||!(i.material instanceof Ge))return;const n=i.material,a=e.get(n);if(a){i.customDepthMaterial=a;return}const r={fromWorld:this.fromWorld,toCup:this.toCup,toCap:this.toCap,closed:this.closed},o=n.onBeforeCompile,c=n.customProgramCacheKey();n.customProgramCacheKey=()=>c+"-inShell",n.onBeforeCompile=(d,u)=>{o.call(n,d,u),Object.assign(d.uniforms,r),d.vertexShader=Fh+d.vertexShader.replace("#include <project_vertex>",Nh),d.fragmentShader=`varying float shelter;
`+d.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=shelter;
#include <opaque_fragment>`)};const l=new md({depthPacking:3201,side:n.side}),h=i.geometry.hasAttribute("loosen");l.customProgramCacheKey=()=>h?"down-wet":"down-bare",l.onBeforeCompile=d=>{Object.assign(d.uniforms,r,{dampDown:this.wet}),d.vertexShader=Fh+d.vertexShader.replace("#include <project_vertex>",Nh),h&&(d.vertexShader=`attribute vec3 loosen;uniform float dampDown;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed-=loosen*dampDown;`))},i.customDepthMaterial=l,e.set(n,l)})}update(t,e,i){if(this.wet.value=e,this.closed.value.x=i?1:0,!i)return;t.updateWorldMatrix(!0,!1),this.fromWorld.value.copy(t.matrixWorld).invert();const{base:n,cap:a}=Yr(i),r=(o,c)=>o.compose(c.position,c.rotation,ex).invert();r(this.toCup.value,n),r(this.toCap.value,a),this.closed.value.y=1-b(1.84,3.44,i.t),this.closed.value.z=1-b(7.73,8.26,i.t)}}const Uh=new Map;function nx(s,t){const e=s==="head",i=s==="wing",n=(e?2:i?4:0)+t,a=Uh.get(n);if(a)return a;const r=Me(19+t*233+(e?922:0)),o=new Te,c=g=>{const m=e?1-.114*g.z*g.z+.064*g.y:1-.096*g.z;if(i){const y=1.02-.31*g.z,M=g.clone().multiply(F(3.88*y,6.1*y,10.35));return M.y+=.83*g.z+.83*Math.cos(g.z*3.2)-2.17*b(.12,.95,g.z),M.x+=(t?-.9:.9)*Math.sin(g.z*3.52),M}const x=g.clone().multiply(e?F(13.4*m,12.7,13.1):F(15.2*m,14.1*m,21.5));if(e){x.z+=.85*g.y,x.y-=1.53*Math.max(0,g.z);const y=Math.hypot((Math.abs(g.x)-.58)*1.04,(g.y-.087)*1.37);x.addScaledVector(g,.77*(1-b(.044,.43,y))*b(.42,.73,g.z))}else x.y+=2.57*g.z+.62*Math.sin(g.x*4);return x},l=g=>{const m=e?Math.hypot((Math.abs(g.x)-.58)*1.2,(g.y-.08)*1.22)+b(.69,.15,g.z):1,x=b(.189,.488,m),y=e?b(.12,.46,Math.abs(g.x)+Math.abs(g.y+.16)*.58+b(.9,.7,g.z)):1;return Math.min(x,y)};function h(g,m,x,y,M=0){const w=o.add(g.x,g.y,g.z,x,M);return o.normals.push(m.x,m.y,m.z),o.col.push(y,y,y),w}const d=(g,m)=>F(Math.sin(g)*Math.cos(m),Math.sin(m),Math.cos(g)*Math.cos(m));for(let g=0;g<=44;g++)for(let m=0;m<=64;m++){const x=d(m*Ht/64,(g/44-.5)*Math.PI),y=c(x),M=h(y,x,l(x),.94+.12*r());g&&m&&o.quad(M-66,M-65,M,M-1)}const u=o.pos.length,f=[];for(let g=0;g<(e?4500:i?804:4900);g++){const m=d(Ht*r(),Math.asin(2*r()-1)),x=c(m),y=l(m);if(y<.05||m.y<-.89||r()>y*.97)continue;const M=F(m.z,.07,-m.x).normalize(),w=F().crossVectors(m,M).normalize(),T=.52+.47*r(),_=r()>.89,S=(e?4.75:i?2.62:5.5)*(.31+.68*r()+.15*Pe(m.x*10,m.y*10))*y*(_?1.45:1),L=F(-m.x*.33,-.82,-.46-.67*m.y).addScaledVector(m,m.x*m.x*.33+.82*m.y+m.z*(.46+.67*m.y)).normalize(),E=Pe(4*m.x+3.7*m.z+t,4.1*m.y-2.4*m.x)-.5,D=.61*Math.sin(26*m.x+7*m.y+19*m.z+E*12)+E,C=b(.16,.75,T+E*.68),N=(r()-.5)*.68-.35*m.x,A=(.25+.51*r())*(e?.91:1.1);for(let I=0;I<(_?2:3);I++){const B=(r()-.5)*.64,k=(_?.057:.202)*(.46+.63*r()),O=x.clone().addScaledVector(M,B).addScaledVector(m,-.15);for(let G=0;G<=3;G++){const z=G/3,q=z*(1.15-.62*z),J=O.clone().addScaledVector(m,S*q);J.y-=z*z*S*(.65-.49*Math.max(0,m.y)),J.z-=z*z*S*(.29+Math.max(0,m.z)*.34),J.addScaledVector(M,(N*S+.18*B)*z*z),J.addScaledVector(w,-z*.63*S*Math.max(0,m.y));const it=m.clone().addScaledVector(L,(i?.193:.158)*S*z).addScaledVector(M,(.63*N*S*z*z+D*(1.29*z+.47*Math.sin(z*4.4))+.39*Math.sin(4*z+N*7)+.47*Pe(m.x*3+4*z,m.z*6)+B*(1-z))*(i?.1:.077)).normalize(),W=c(it).addScaledVector(it,-.139+(.15+.23*C)*z+S*(.023+.13*C)*Math.sin(z*2.69));W.addScaledVector(M,B*.46*(1-z));const et=J.clone().addScaledVector(m,z*.43*S).addScaledVector(M,B*z*A*2.4),dt=m.clone().multiplyScalar(.88).addScaledVector(M,N*z*.78).normalize(),lt=k*(1.09-.95*z);for(const ct of[-1,1]){const ut=et.clone().addScaledVector(M,lt*ct),Tt=h(ut,dt,y,T*(.67+.43*z),.5+.5*z),ht=W.clone().addScaledVector(M,lt*ct*(1.045-.62*z));f.push(ut.x-ht.x,ut.y-ht.y,ut.z-ht.z),ct===1&&G&&o.quad(Tt-3,Tt-1,Tt,Tt-2)}}}}const p=o.finish(),v=new Float32Array(o.pos.length);return v.set(f,u),p.setAttribute("loosen",new Xe(v,3)),i&&sx(p),Uh.set(n,p),p}function sx(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=F(0,.63,.92),n=F(),a=F(),r=new Ue;s.morphTargetsRelative=!0,s.morphAttributes.position=[],s.morphAttributes.normal=[];for(const o of[.51,-.31]){const c=new Float32Array(t.count*3),l=new Float32Array(t.count*3);for(let h=0;h<t.count;h++){a.fromBufferAttribute(t,h);const d=b(-.81,6.78,a.z)*o;d&&(r.setFromEuler(new Ti(d,-.19*d,-.31*d)),a.sub(i),n.copy(a).applyQuaternion(r).sub(a).toArray(c,h*3),a.fromBufferAttribute(e,h),n.copy(a).applyQuaternion(r).sub(a).toArray(l,h*3))}s.morphAttributes.position.push(new Xe(c,3)),s.morphAttributes.normal.push(new Xe(l,3))}}function No(s,t,e,i,n){const a=nx(t,e),r=new Ge({vertexColors:!0,roughness:.94,side:2});return t==="wing"&&r.color.setRGB(.87,.799,.74),r.onBeforeCompile=o=>{Object.assign(o.uniforms,{moisture:i,ageDays:n,fuzz:{value:s.maps.down},face:{value:t==="head"?1:0}});const c=`varying vec3 p0; varying vec2 fur;uniform float moisture,ageDays;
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
    `)},ce(a,r)}function kh(s){const t=new Te,e=s?68:24,i=s?51:24,n=r=>2.51*Math.sin(r*2.72)-4.24*r**3,a=r=>.042+Math.pow(1-r,.57);for(let r=0;r<=i;r++){const o=r/i,c=(s?3.87:3.22)*a(o),l=j((6.01*Math.min(.74,o)-.15)/7.31),h=n(l)-.84*3.87*a(l),d=s?n(o):rt(-.94*o-.46,h+.51+.42*(1-o)+.15*b(.72,1,o),b(.12,.39,o));for(let u=0;u<=e;u++){const f=Ht*u/e-Math.PI/2,p=Math.sin(f),v=Math.hypot((o-.394)/.1,(p-.247+.27*(o-.34))/.154),g=s?1-b(.52,1.14,v):0,m=s?Math.exp(-13*(v-1.18)**2):0,x=s?(1-b(.22,.58,o))*b(-.86,.08,p):0,y=c-.61*g+.13*m+.23*x,M=d+p*y*(s?.84:.35),w=t.add(y*Math.cos(f),M,(s?7.31:6.01)*o,o,u/e),_=(.031+.072*o**2+.081*(1-b(.05,.53,o))+.098*x+.049*m)*(1-.98*g)*(.89+.19*Pe(o*62,p*13)),S=s?0:b(.27,.69,p)*(1-b(.69,.89,o));t.col.push(rt(_*(.936+.16*x+.15*o),.227,S),rt(_,.061,S),rt(_*(1.101-.26*o),.045,S)),r&&u&&t.quad(w-e-2,w-e-1,w,w-1)}}return ce(t.finish(),new Ge({vertexColors:!0,side:2,roughness:.37}))}class zh{constructor(t,e,i){this.i=i;const n=new Ge({color:12945012,roughness:.54}),a=new Ge({color:14139801,roughness:.55});this.torso.add(No(t,"body",i,this.wet,this.days)),this.skull.add(No(t,"head",i,this.wet,this.days));const r=kh(!0);r.position.set(0,-4.2,10.5),this.gape.position.set(0,-4.4,10.35),this.tooth=ce(Ce([F(0,0,-.395),F(-.012,.07,-.16),F(-.029,.16,.17),F(-.064,.224,.52)],.584,.022,15,1,.074).scale(1.05,1.49,1),a),this.tooth.position.set(.06,-3.88,16.85),this.skull.add(r,this.gape,this.tooth);const o=No(t,"wing",i,this.wet,this.days);for(const c of[-1,1]){const l=new ke,h=.645*c;l.rotation.y=h,l.position.set(c*7.37,.04,10.36);const d=Lv(e,this.closed);this.eyes.push(d),l.add(d),this.skull.add(l);const u=c<0?o:o.clone();u.position.set(c*13.2,.9,0),this.stubs.push(u),this.torso.add(u);const f=new ke;f.position.set(c*8.21,-6.02,-5.7),f.add(ce(Ce([F(),F(c*3,-3.7,-1.2),F(c*5.3,-5.3,5.51)],2.63,1.56,10),n));for(let p=0;p<4;p++){const v=(p-1.51)*2.81,g=F(c*(6+v),-6,10.38-Math.abs(v)*.46),m=F(c*5.3,-5.3,5.51);f.add(ce(Ce([m,F(c*(5.4+v*.42),-6.6,8.15),g],.86,.53,7),n)),f.add(ce(Ce([g,g.clone().add(F(0,-.09,.95)),g.clone().add(F(0,-.71,1.43))],.51,.06,7),a))}this.torso.add(f),this.legs.push(f)}this.root.add(this.torso,this.skull),this.cradle.bind(this.root)}i;root=new ke;torso=new ke;cradle=new ix;skull=new ke;legs=[];stubs=[];eyes=[];closed={value:1};gape=kh(!1);tooth;wet={value:0};days={value:0};beak=F();emerge(t){const{t:e,roll:i,brace:n,thrust:a,strain:r,effort:o,breath:c,quiver:l,shoulder:h,rest:d,scramble:u,settle:f,peep:p,tryLift:v}=t,g=this.i===1,m=Yr(t),x=.46*u+.78*a,y=.29*h+.43*n+.72*r,M=b(5.89,8.57,e),w=b(7.64,9.44,e),T=jt(e,8.41,8.81,8.91,9.4),_=.085*Math.sin(4.63*e+.56)*u;this.torso.position.set(-6.51+1.18*o+2.2*M+4.27*w+7.37*b(8.36,9.27,e)+4.74*f,21.37+.39*c+1.64*y+1.43*a-2.89*w-4.11*f+1.04*T,-1.61+1.2*y+3.84*M+6.65*w+5.62*f+.41*c*d),this.torso.rotation.set(-.065+.24*y-.13*a+.32*T-.13*d,1.41-.13*y-.38*M-.27*w-.16*f+_,-.046-.18*r-.26*a-.16*i+.29*d+.17*u+.044*c*d,"YXZ"),this.torso.scale.set(.921+.079*w+.009*c,.924+.057*w+.022*c+.035*o,.783+.082*M+.135*f);const S=this.skull,L=b(2.04,3.6,e),E=b(5.87,7.85,e),D=b(7.84,8.55,e),C=b(8.49,9.18,e),N=jt(e,8.87,9.17,9.26,9.62),A=(g?1:-1)*.09,I=.034*c+.029*l;S.scale.set(.93,.911,.94),S.rotation.set(-.592+.34*L+.23*E-.092*a+.17*D+.21*C+.052*N-.28*v+I,-.151-.55*L+.57*E+.54*D+.36*C+A*C+.057*u,.071+.79*L+.25*n-.23*r-.92*E-.48*C+.09*f+.13*v+.14*jt(e,14.39,14.78,15.18,15.74)+_,"YXZ");const B=m.tooth.clone(),k=B.clone().sub(m.base.position).normalize();B.addScaledVector(k,-1.26+2.19*t.tick+1.07*h+.27*c);const O=this.tooth.position.clone().multiply(S.scale).applyQuaternion(S.quaternion);S.position.copy(B).sub(O);const G=F(10.12+1.51*y+1.07*a+3.81*E+4.82*D+5.3*f+1.26*u,26.37+1.51*y+1.35*a-1.38*E-4.94*D-7.57*C-.88*N+4.91*v+1.53*u+.31*c+.24*l,3.2+1.38*y+2.12*a+6.8*E+11.35*D+4.37*i+4.4*f+.42*d*c);S.position.lerp(G,L),this.torso.updateMatrix();for(const z of[0,1]){const q=z?1:-1,J=z?jt(e,7.24,7.71,7.92,8.39)+.54*T:jt(e,8.11,8.67,8.73,9.32)+.82*jt(e,9.65,10.09,10.21,10.67),it=this.legs[z];it.position.set(q*(4.1+2.04*w),-5.6,-5.77-2.1*J),it.rotation.set(.43-.31*w-.33*J+.081*l,q*(.038+.19*J),q*(-.47+.28*w+.22*J-.148*o));const W=this.stubs[z],et=b(4.23,4.89,e)*(1-b(8.14,9.66,e)),dt=et*(.74+.249*r+.092*n+.166*a),lt=z===0?dt:0,ct=z?.33+.42*J-.24*u:.26+.32*et+.23*d-.92*n-1.34*r-1.24*a+.23*jt(e,6.37,6.78,7.19,7.48)+.31*jt(e,7.81,8.23,8.42,8.96)-.73*u;if(this.flexWing(z,ct+.047*l),W.position.set(q*(12.14+2.14*i+1.67*lt),.61+2.26*y+.67*J-1.94*d,.57+8.42*lt+3.93*i),W.rotation.set(-.17+.52*lt+.18*J-.21*d,q*(.08+.86*lt+.49*x-.47*d),q*(-.23-.28*lt+.13*u+.076*l),"YXZ"),W.scale.set(1,1,1),!z){const ut=b(3.74,4.44,e)*(1-b(8.41,10.18,e)),Tt=b(4.11,4.77,e)+.46*r+.52*a,ht=F(1.67+1.2*y+2.68*E+4.72*i,22.04+1.37*y-1.11*Tt-5.61*i+.42*l,11.34+7.13*Tt+1.26*E+2.76*i-1.11*jt(e,4.84,5.16,5.51,5.88)),Rt=new Ue().setFromEuler(new Ti(.18+.16*n-.61*r+.28*M,-.35-.32*r-.45*a+.17*i,-.24-.42*M+.067*l,"YXZ"));W.position.lerp(ht.applyMatrix4(this.torso.matrix.clone().invert()),ut),W.quaternion.slerp(this.torso.quaternion.clone().invert().multiply(Rt),ut),W.scale.set(1-.23*ut,1-.31*ut,1+.044*ut)}}return .05*o+.097*u+.5*p+.123*t.tick}flexWing(t,e){const i=this.stubs[t].morphTargetInfluences;i[0]=j(e),i[1]=j(-e)}restOn(t){t.load(this.root,this.torso.position,26,14),t.load(this.root,this.skull.position,21,12)}pose(t,e,i=0,n,a=0){const r=this.i,o=e+r*2.15;this.days.value=t,this.wet.value=n?.997-.062*n.settle:0;const c=(.001+t*125e-6+b(0,7,t)*47e-5)*(1-r*.028);this.root.scale.setScalar(n?.t!==void 0?.001:c);let l;if(n)l=Math.max(this.emerge(n),a*.52),r&&(this.root.scale.x*=-1);else{const d=b(1.5,12.4,t),u=b(4,17,t),f=o%6.7,p=Math.sin(o*5.04+.4*Math.sin(o*2.1)),v=jt(f,.21,.58,.75,1.72)+.42*jt(f,4.03,4.27,4.58,5.21),g=jt(f,1.98,2.09,2.12,2.39),m=Math.max(v*.48,i,a*.52);this.torso.position.set(.57*p,13.58+1.2*d+.45*p+1.67*m,-5.15+1.2*m),this.torso.rotation.set(-.098-.25*d-.15*m,-.08+.08*v,(.06*p+.15*g)*(r?-1:1),"YXZ"),this.torso.scale.set(1+.015*p,1+.028*p+.14*d,1);const x=6.9+d*3.2,y=1-b(0,7,t);this.skull.scale.set(1-.077*y,1-.114*y,1-.059*y),this.skull.position.set((r?1:-1)*(1.81-1.5*d)+.83*Math.sin(o*3.53)*m,16.6+u*11.5+x*m+.49*p+3.8*d,12.78-4.83*d+m*2.37);const M=(r?1:-1)*(.143+.31*v)+.037*Math.sin(o*3.24)+.31*g;this.skull.rotation.set(.29-.15*d-.49*m-.46*i+.037*p,M,(r?1:-1)*(.22-.161*d)+.18*v+.05*Math.sin(o*4.52),"YXZ"),l=Math.max(i,.28*v+.13*g,.63*a);for(const w of[0,1]){const T=w?1:-1;this.legs[w].position.set(T*(8.21-2.88*y),-6.02,-5.7),this.legs[w].rotation.set(.07+.14*g,.13*T,-T*(.107*g+.28*y)),this.flexWing(w,.28+.22*d-.43*m-.52*g),this.stubs[w].scale.setScalar(1),this.stubs[w].position.set(T*13.2,.9,0),this.stubs[w].rotation.set(-.18,.06*T,T*(-.16-.25*m-.106*g),"YXZ")}}this.gape.rotation.x=(n?.012:.061)+.96*l,this.tooth.visible=t<6;const h=1-jt(o%(r?5.8:7.13),2.66,2.73,2.81,2.91);this.closed.value=1-h*b(8.2,12,t);for(const d of[0,1])this.eyes[d].visible=t>8.2;return this.skull.updateMatrix(),this.root.updateMatrix(),this.cradle.update(this.root,this.wet.value,n),this.beak.set(0,-4.3-l,17).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),j(l)}}const Xi=me(Nd),cu=s=>F(s?-.028:.026,0,s?.02:.047),hu=s=>s?.name==="hatch"?s.time:s?.name==="siblings"?Ml(s.time,!0):-1;class du{group=new ke;chicks;eggs;bedding;constructor(t,e){this.eggs=[new Ih(0),new Ih(1)],this.chicks=[new zh(t,e,0),new zh(t,e,1)],this.bedding=new Vv(t),this.group.add(this.bedding.object,...this.eggs.map(i=>i.root),...this.chicks.map(i=>i.root))}pose(t,e,i,n,a,r,o,c=0){this.bedding.clear();const l=hu(o);for(const h of[0,1]){const d=this.eggs[h],u=this.chicks[h],f=l>=0&&(o?.name==="hatch"?h===0:h===1),p=o?.name==="siblings"&&o.time>=_l,v=f&&!p,g=h?-1:1,m=cu(h),x=b(0,16,t[h]),y=v?Dd(l,!!h):void 0;if(d.root.visible=h>=e||v,d.root.visible){d.root.position.copy(m),d.root.rotation.y=h?.27:-.154,d.root.scale.x=.001*g;const{base:M,cap:w}=d.pose(i,y,v||h===e,h===0?r:0);d.root.updateMatrix(),this.bedding.load(d.root,M.position,35,24),this.bedding.load(d.root,w.position,31,25)}u.root.visible=h<e||v,u.root.visible&&(v?(u.root.position.copy(m),u.root.rotation.copy(d.root.rotation)):(u.root.position.set(g*(.028+x*.056),.0015,.033+g*.011+x*.017),u.root.rotation.set(0,g*(.38-.74*b(2,8,t[h]))+.24*Math.sin(i*.31+h),0)),u.pose(t[h],i,h===a?n:0,y,h===Math.max(0,e-1)?c:0),u.restOn(this.bedding))}}}class ax{constructor(t,e){this.a=t,this.m=e,this.mate=new Fl(t,e,!0),this.shadow.position.copy(Xi).add(F(-.068,.004,-.085)),this.portion=ou(),this.group.add(this.mate.group,this.shadow,this.portion)}a;m;group=new ke;mate;brood;adult=new Vr;portion;delivery;shadow=Kv(.38,.35);last=null;meal=-50;share=0;received=!1;update(t,e,i,n){const a=t.air.time,r=t.brood;this.delivery=void 0;const o=t.courtship;if(this.group.visible=!!o?.found||r.attended&&(!!n||At(t.bird,hi)<88),!this.group.visible)return;if(t!==this.last&&(this.mate.resetPose(),this.last=t,this.received=!1,this.meal=-50),this.brood&&(this.brood.group.visible=r.attended&&n?.name!=="loss"),o){const lt=o.wingmate,ct=Gt(lt,t.bird);this.portion.visible=this.shadow.visible=!1,this.mate.group.visible=!0;const ut=t.voices.pulse("answer",a),Tt=b(.34,.72,a-o.heard)*(1-b(1.46,1.79,a-o.heard)),ht=Math.max(Tt,jt((a-o.launched)%8.61,3.08,3.51,4.08,4.52)),Rt=lt.flying?lt.heading+j(Yt(ct-lt.heading),-1.6,1.6)*ht:ct,Nt=o.chapter==="duet"?b(1.23,1.67,a-o.heard):0,Pt=!lt.flying&&t.home?.32*jt(a-o.heard,1.74,2.43,2.72,3.17):0;this.mate.update(lt,t.air,{bearing:rt(Rt,.19,Nt),stance:rt(ct,1.04,Nt),pitch:lt.flying?lt.gamma*.75-.074-.14*ht:t.home?-.26-.31*Pt:-.12,call:ut,display:t.voices.display("answer",a),bow:Pt,listening:!lt.flying&&a-o.heard<1.75,eyelids:Pt*.81},i);return}const l=this.adult,h=this.mate,d=r.young.map(lt=>lt.age);t.air.skipping&&(this.meal=-50);const u=!t.air.skipping&&r.serving>0;u&&!this.received&&(this.meal=a-r.mealProgress*ua,this.share=(r.served+1)%Math.max(1,r.hatched)),this.received=u;const f=a-this.meal,p=f>5.51&&r.hatched===2?1:0,v=f-p*2.13,g=t.feeding?jt(f,1.21,2.34,2.67,3.52):0,m=r.hatched?jt(v,3.74,4.49,4.84,5.47):0,x=p?1-this.share:this.share,y=n?.name==="opening",M=n?.name==="loss",w=hu(n),T=n?.name==="hatch"?jt(a,13.07,14.67,15.14,17.11):0,_=n?.name==="siblings"?b(_l+.33,13.25,a):0,S=r.hatched===0?jt(y?a:a%21,8.08,9.61,10.17,11.55):0,L=t.encounters.alert?1:0,E=y?jt(a,4.9,7.47,12.44,15.63):w>=0?1-.79*_:Math.max(jt(a%17,1.65,3.59,8.75,10.75),jt(f,.39,2.25,7.32,9.03)),D=r.hatched?0:jt(y?a:a%21,9.43,10.21,11.17,14.97);if(this.portion.visible=m>.12,M){this.shadow.visible=!1,h.group.visible=a<12.58;const lt=F1(l,a,t.voices.pulse("answer",a));a<4.81&&(l.heading=.61,lt.bearing=2.03-.72*b(.2,.66,a)-.44*b(4.16,4.7,a),lt.pitch=-.31+.26*b(1.2,1.56,a)),h.update(l,t.air,{...lt,display:t.voices.display("answer",a)},i);return}this.brood||(this.brood=new du(this.a,this.m),this.brood.group.position.copy(Xi),this.group.add(this.brood.group)),this.brood.pose(d,r.hatched,a,m,x,D,n,t.voices.pulse("hatchling",a)),this.shadow.visible=!0,h.group.visible=!0;const C=Math.max(t.voices.pulse("answer",a),t.voices.pulse("alarm",a),.37*t.voices.pulse("chitter",a)),N=Math.max(d[0],d[1]),A=b(3,16,N),I=j(1-.59*E-.37*A-.31*L-.12*C+.22*t.air.rain),B=2.31;l.x=Xi.x-.088-.014*A,l.z=Xi.z-.127-.039*A-(n?.name==="siblings"?.052*(1-_):0),l.y=Xi.y+.251,l.heading=B,l.mode="perch",l.bank=l.pitch=l.beating=l.spread=0,l.spread=L*.35*(.91+.07*Math.sin(a*8));const k=jt(a%12,2.15,2.41,4.21,4.6),O=jt(a%12,6.53,6.91,8.41,9.06);let G=2.69-.91*k+.53*O,z=-.16-.44*O+.046*Math.sin(a*1.4);y&&(G=2.38-.76*b(1.05,1.54,a)+.84*b(5.39,5.87,a)+.45*b(12.21,12.63,a),z=-.19+.24*b(1.15,1.47,a)-.53*b(5.8,6.42,a)),w>=0&&(G=2.43-.26*b(8.12,8.8,w),z=-.87+.28*jt(w,11.39,11.91,12.88,13.8)),_&&(G+=.63*_,z+=.66*_),L&&(G=-2.7,z=-.48);const q=r.hatched?jt(v,3.35,3.72,3.92,4.34):0,J=r.servingPrey;if(J&&f>=0&&f<7.8){const lt=Xi.clone().add(F(.054,.008+Ra[J]*.41,.105));this.delivery={kind:J,spot:lt,pull:q,age:f}}const it=Math.max(S,m,q,T),W=S>0?Xi.clone().add(cu(0)).add(F(-.006,.0466,.001+D*.007)):Xi.clone().add(this.brood.chicks[x].beak).add(F(0,.003,0));q>0&&W.lerp(this.delivery?.spot??Xi.clone().add(F(.036,.025,-.032)),q),T>0&&W.copy(Xi).add(F(.0427,.0261+81e-5*Math.cos(a*14),.0796)),g>0&&W.lerp(e.bill,g);const et=Math.max(it,g),dt=Math.atan2(W.x-l.x,l.z-W.z);if(G+=Yt(dt-G)*et,z=rt(z,-1.19,it),z=rt(z,-.32,g),h.update(l,t.air,{bearing:G,stance:B,pitch:z,call:C,display:t.voices.display("answer",a),listening:!1,settle:rt(I,.75,it),bow:.72*it+.46*g,touch:{point:W,weight:et},gape:.54*Math.max(g,m,q),gulp:r.hatched?0:jt(f,3.04,3.43,3.67,4.14),eyelids:.62*S+.45*q+.94*T},i),this.portion.visible){this.portion.position.copy(h.bill);const lt=this.brood.chicks[x],ct=b(4.59,4.875,v);this.portion.position.lerp(Xi.clone().add(lt.beak).add(F(0,-.003,-.007)),ct),this.portion.rotation.set(.48+.69*ct,0,.28),this.portion.scale.setScalar(.49),this.portion.visible=v<4.83}}}const We=new ki,or=new $,Bh=new ee,Oh=new ee,Gh=new ee;class rx{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){const t=this.indexAttribute,e=this.positionAttribute,i=this.weightAttribute,n=t?t.count/3:e.count/3,a=new Float32Array(n);for(let c=0;c<n;c++){let l=1,h=3*c,d=3*c+1,u=3*c+2;t&&(h=t.getX(h),d=t.getX(d),u=t.getX(u)),i&&(l=i.getX(h)+i.getX(d)+i.getX(u)),We.a.fromBufferAttribute(e,h),We.b.fromBufferAttribute(e,d),We.c.fromBufferAttribute(e,u),l*=We.getArea(),a[c]=l}const r=new Float32Array(n);let o=0;for(let c=0;c<n;c++)o+=a[c],r[c]=o;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,i,n){const a=this._sampleFaceIndex();return this._sampleFace(a,t,e,i,n)}_sampleFaceIndex(){const t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){const e=this.distribution;let i=0,n=e.length-1,a=-1;for(;i<=n;){const r=Math.ceil((i+n)/2);if(r===0||e[r-1]<=t&&e[r]>t){a=r;break}else t<e[r]?n=r-1:i=r+1}return a}_sampleFace(t,e,i,n,a){let r=this.randomFunction(),o=this.randomFunction();r+o>1&&(r=1-r,o=1-o);const c=this.indexAttribute;let l=t*3,h=t*3+1,d=t*3+2;return c&&(l=c.getX(l),h=c.getX(h),d=c.getX(d)),We.a.fromBufferAttribute(this.positionAttribute,l),We.b.fromBufferAttribute(this.positionAttribute,h),We.c.fromBufferAttribute(this.positionAttribute,d),e.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),i!==void 0&&(this.normalAttribute!==void 0?(We.a.fromBufferAttribute(this.normalAttribute,l),We.b.fromBufferAttribute(this.normalAttribute,h),We.c.fromBufferAttribute(this.normalAttribute,d),i.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)).normalize()):We.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(We.a.fromBufferAttribute(this.colorAttribute,l),We.b.fromBufferAttribute(this.colorAttribute,h),We.c.fromBufferAttribute(this.colorAttribute,d),or.set(0,0,0).addScaledVector(We.a,r).addScaledVector(We.b,o).addScaledVector(We.c,1-(r+o)),n.r=or.x,n.g=or.y,n.b=or.z),a!==void 0&&this.uvAttribute!==void 0&&(Bh.fromBufferAttribute(this.uvAttribute,l),Oh.fromBufferAttribute(this.uvAttribute,h),Gh.fromBufferAttribute(this.uvAttribute,d),a.set(0,0).addScaledVector(Bh,r).addScaledVector(Oh,o).addScaledVector(Gh,1-(r+o))),this}}function ox(s,t){const e=new Te,i=Me(t?4561:3942),n=new Ie(s,new fl),a=new rx(n).setRandomGenerator(i).build(),r=F(),o=F(),c=F(),l=F(),h=F(),d=new ee,u=[];for(let v=0;v<(t?31600:39e3);v++){if(a.sample(r,o,void 0,d),r.y<(t?.07:.048)||r.z<(t?-.337:-.399))continue;const g=b(t?.23:.14,t?.34:.205,r.z),m=b(t?-.24:-.235,t?-.34:-.364,r.z),x=i(),y=b(.046,.134,r.y),M=(.007+(.018+.014*g)*x*x)*(1-m*.75)*(.52+.48*y);r.addScaledVector(o,-85e-5),l.set((i()-.5)*.36,-.55+.31*o.y+.28*g,.69+.24*g),l.addScaledVector(o,-o.dot(l)).normalize(),c.copy(r).addScaledVector(o,M*(.34+.32*g+.22*x)).addScaledVector(l,M*.87),h.crossVectors(o,l).normalize(),h.addScaledVector(o,(i()-.5)*.64).multiplyScalar((43e-5+i()*88e-5)*(1-m*.36));const w=d.x,T=d.y,_=e.add(r.x-h.x,r.y-h.y,r.z-h.z,w-22e-5,T);e.add(r.x+h.x,r.y+h.y,r.z+h.z,w+22e-5,T),e.add(c.x,c.y,c.z,w,T+34e-5),e.faces.push(_,_+1,_+2);for(let L=0;L<3;L++)e.normals.push(o.x,o.y,o.z);const S=i();u.push(.52,.61,.53+S*S*1.85)}n.material.dispose();const f=Bi([s,e.finish()]),p=new Float32Array(f.getAttribute("position").count).fill(1);return p.set(u,p.length-u.length),f.setAttribute("ticking",new Xe(p,1)),f}function lx(s){const t=Me(8422),e=[];for(const n of[-1,1])for(let a=0;a<10;a++){const r=F(n*.022,.229+a*.002,-.407+t()*.013),o=r.clone().add(F(n*.038,.006+.002*(a-5),-.013+t()*.026)),c=o.clone().add(F(n*(.028+t()*.026),-.014+.003*(a-5),.016+t()*.016));e.push(Ce([r,o,c],46e-5,9e-5,4))}s.joints[1].add(ce(Bi(e),new Ge({color:9866364,roughness:.63}),!1));const i=new Ge({color:5586995,roughness:.53});for(let n=0;n<4;n++){const a=n%2?1:-1,r=n<2,c=(r?[-.295,-.301,-.302,-.295,-.275]:[-.026,-.034,-.032,-.031,-.027]).map((l,h)=>{const d=a*(.052+.0097*h),u=r?.008:.016;return Ce([F(d,u,l+.006),F(d,u+.001,l-.003),F(d+a*(h-2)*.0014,u-.007,l-.009)],.002,33e-5,5)});s.joints[4+n].add(ce(Bi(c),i))}}const uu=ye(F(.014,.455,-.298),Jt(0,.87));function cx(s){const t=s.getAttribute("position"),e=F(),i=F();for(let n=0;n<t.count;n++){e.fromBufferAttribute(t,n);const a=Math.max(b(.31,.46,e.y)*b(-.132,-.346,e.z),b(-.355,-.431,e.z));e.lerp(i.copy(e).applyMatrix4(uu),a),t.setXYZ(n,e.x,e.y,e.z)}return s.computeVertexNormals(),s}class Hh{constructor(t,e){this.fox=e;const i=e?t.meshes.fox.clone().rotateY(-.924).translate(-.145,-.003,0).scale(.83,.82,.84):t.meshes.raccoon.clone().translate(0,.47,0).scale(.449,.402,.45);i.rotateY(Math.PI);const n=ox(e?cx(i):i,e),a=e?"fox":"raccoon",r=Pi(t.maps[a],t.maps[e?"fox-n":"raccoon-n"],.58,e?14206135:16777215);e||r.color.multiplyScalar(1.58),r.side=2,r.onBeforeCompile=c=>{c.uniforms.coatMap={value:t.maps.down},c.uniforms.redFox={value:e};const l=`varying float coatLevel; varying vec3 skin,grain;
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
      `)},e||(this.climb=new Sv),this.rig=new rs(n,r,e?8:12,(c,l,h)=>{const d=b(e?.21:.132,e?.322:.203,h),u=e?Math.max(b(.32,.465,l)*b(-.173,-.369,h),b(-.352,-.429,h)):b(.181,.252,l)*b(-.205,-.274,h),f=u*b(e?.563:.314,e?.633:.352,l),p=b(e?.346:.17,e?.161:.068,l)*(1-d),v=(h<(e?0:-.074)?0:2)+(c<0?0:1),g=e?0:p*b(.026,.099,l);return[1-u-p-d,u-f,f,d,...[0,1,2,3].map(m=>m===v?p-g:0),...e?[]:[0,1,2,3].map(m=>m===v?g:0)]}),e||lx(this.rig);const o=new Vn(e?.0064:.0073,14,10);for(const c of[-1,1]){const l=new Ie(o,this.glint);e?l.position.copy(c===1?F(.161,.511,-.396):F(.125,.512,-.441)).applyMatrix4(uu):l.position.set(c*.0405,.265,-.3798),this.rig.joints[1].add(l)}}fox;climb;rig;glint=new Ge({color:1052427,roughness:.13,emissive:16768918});update(t,e){const i=e.time,n=this.fox,a=e.escape,r=this.rig.mesh,o=n?Dr(e):qd(e);r.position.copy(me(o));const c=n?4.72-o.x+30*b(0,5,a):o.y,l=n?.595:.271,h=c/l,d=b(.09,.91,a);let u=1;if(n){const L=Dr({...e,time:i+.04,escape:a?a+.04:0});u=b(.007,.23,At(o,L)/.04);const E=Gt(o,{x:.24,z:1.57}),D=Yt(1.86-E)*b(0,.65,a);r.rotation.set(-.035,-E-D,0,"YXZ"),this.rig.mesh.position.y+=d*.028*(1+Math.cos(Ht*h))}else this.climb.pose(r,o.y);this.glint.emissiveIntensity=(t.vision?2.13:.055)*(.75+.25*Math.cos(2.6*i));const f=Math.cos(Ht*h)*u,p=(.005+.006*d)*u*Math.cos(Ht*h*2)+.0019*Math.sin(i*4.4),v=t.sinceCall,g=n?0:(1-b(7,21,At(o,t.bird)))*b(.115,.49,v)*(1-b(1.46,2.72,v)),m=b(.067,.166,v)*(1-b(.24,.42,v)),x=Li(f*(n?.005:.015),p+.013*g,.015*g).multiply(Jt(.021*f+.084*g,n?0:-.091*f,(n?.038:.072)*f));this.rig.set(0,x);const y=t.young[e.child],M=Math.sin(1.25*i)+.22*Math.sin(6*i),w=n?-.14+.085*M+.51*b(.51,2,y.y-o.y):.17+.065*M+.051*f+.43*g+.67*d,T=n?(1-d)*j(-Yt(Gt(o,y)+r.rotation.y),-.68,.68)+.09*Math.sin(2.18*i):-.31+.115*Math.cos(i*.7)+.052*f-.52*g-.53*d,_=n?F(.014,.455,-.298):F(0,.234,-.249),S=x.clone().multiply(ye(_,Jt(w-.22*d,T,-.048*Math.cos(1.8*i))));this.rig.set(1,S),this.rig.set(2,S.clone().multiply(ye(n?F(.009,.563,-.394):F(0,.322,-.295),Jt(-.21*d-.24*m+.17*Math.max(0,Math.sin(i*3.78))**14)))),this.rig.set(3,x.clone().multiply(ye(n?F(0,.39,.256):F(0,.176,.164),Jt(n?-.12-.44*d:-.13+.064*Math.cos(i*1.6)-.17*g,(n?.21:.068)*Math.sin(2.37*i)+f*(n?.14:.237)))));for(let L=0;L<4;L++){if(this.climb){const{wrist:I,elbow:B}=this.climb.grip(r.position,L);this.rig.set(4+L,I),this.rig.set(8+L,B);continue}const E=h+L%2*.5+(L<2?0:.38),D=E-Math.floor(E),C=b(.51,1,D),N=Math.sin(Math.PI*C)*u,A=(D-C-.254)*l*u;this.rig.set(4+L,Li(0,N*.079,A))}}}class Uo{group=new ke;wings;constructor(t){const e=t.meshes.crow.clone().translate(0,-.27,-.042),i=e.getAttribute("position"),n=F();for(let r=0;r<i.count;r++){n.fromBufferAttribute(i,r);const o=b(-.117,-.198,n.y)*b(-.107,-.043,n.z),c=b(.049,.113,n.y)*b(-.003,.062,n.z);if(o>0&&(n.z-=o*.106,n.y+=o*.116),c>0){const l=F(0,.092,.084);n.lerp(n.clone().sub(l).applyAxisAngle(F(0,1),1.19).applyAxisAngle(F(1),-.46).add(l),c)}i.setXYZ(r,n.x*.79,n.y,n.z)}e.rotateX(.669).rotateY(Math.PI).scale(.86,.86,.86),e.computeVertexNormals();const a=new Ie(e,Pi(t.maps.crow));a.castShadow=a.receiveShadow=!0,this.wings=new Il(t,void 0,!0),this.wings.group.scale.set(.713,.675,.514),this.group.add(a,this.wings.group)}update(t,e){const i="retreat"in t?t:null,n="time"in t?t:null,a=i?Cr(i,e):Jo(n,e),r=i?i.t:n.time,o=i?Cr(i,e,r+.026):Jo({...n,time:r+.026,escape:n.escape?n.escape+.026:0},e),c=i?.29*Math.sin((r-e*1.14)*1.62):(.52+.29*Math.sin(r*3.08+e))*(1-b(0,2,n.escape)),l=Math.atan2(o.y-a.y,At(a,o)),h=(r*(4.53+e*.138)+e*.57)%1,d=rt(.86,.04,b(-.4,.05,-l)*(1-b(0,1,n?.escape??0)));this.group.position.copy(me(a)),this.group.position.y+=d*.019*Math.cos(Ht*h),this.group.rotation.set(l,-Gt(a,o),c,"YXZ"),this.wings.update({spread:1,phase:h,beating:d,tuck:0,flare:0,bank:c,alpha:0,dive:0},r)}}class hx{constructor(t,e,i){this.a=e,this.mood=i,t.add(this.group)}a;mood;raccoon;fox;crows=[];rival;bird=new Vr;group=new ke;update(t,e){const i=t.encounters.active,n=t.courtship?.attack;if(this.group.visible=!!(i||n),!(!i&&!n)){for(const a of this.group.children)a.visible=!1;if(n||i?.kind==="crows")this.crows.length||(this.crows=[new Uo(this.a),new Uo(this.a),new Uo(this.a)],this.group.add(...this.crows.map(a=>a.group))),this.crows.forEach((a,r)=>{a.group.visible=!0,a.update(n??i,r)});else if(i)if(i.kind==="rival"){this.rival||(this.rival=new Fl(this.a,this.mood),this.group.add(this.rival.group));const a=this.bird;a.setDown(Is,Is),a.heading=Gt(a,Ot);const r=i.escape;a.spread=b(0,.27,r),r&&(Object.assign(a,Fs(i)),a.mode="air",a.perch=null,a.heading=.64,a.feet=1-b(.16,.51,r),a.beating=a.spread*(1-b(2,4.2,r)),a.phase=r*3.58%1,a.pitch=.23,a.airTime=r),this.rival.group.visible=!0,this.rival.update(a,t.air,{bearing:a.heading+.18*Math.sin(i.time),pitch:.124,listening:!1,call:t.voices.pulse("rival",t.air.time),display:t.voices.display("rival",t.air.time)},e)}else{const r=i.kind==="fox"?this.fox??=new Hh(this.a,!0):this.raccoon??=new Hh(this.a,!1);r.rig.mesh.parent||this.group.add(r.rig.mesh),r.rig.mesh.visible=!0,r.update(t,i)}else return}}}const xr=F(-.032,.397,-.05),lr=F(0,.23,0),dx=F(-.035,.381,-.15),fu=Jt(0,Math.PI);function ux(){const s=new Te;for(let e=0;e<=10;e++){const i=e/10,n=.012*(1-.68*i*i);for(let a=0;a<=12;a++){const r=a*Math.PI/6,o=Math.sin(r)*(.0049-.002*i),c=s.add(Math.cos(r)*n,o-.008*i*(.76+.24*i),-.0194*i,0,0);a<6?s.col.push(.082,.021,.016):s.col.push(.024,.019,.015),e&&a&&s.quad(c-14,c-13,c,c-1)}}const t=ce(s.finish(),new Ge({vertexColors:!0,roughness:.59,side:2}));return t.position.set(-.035,.394,-.131),t.visible=!1,t}function fx(s){const{full:t,firstHead:e}=il(s.meshes.juvenile.clone().applyMatrix4(fu),xr,0),i=new Vn(1,52,29),n=i.getAttribute("position");for(let C=0;C<n.count;C++){const N=n.getX(C),A=n.getY(C),I=n.getZ(C),B=b(.13,.52,A),k=.004*Math.cos(17*N+6*A)+.0024*Math.sin(31*N-9*A),O=.051+.04*B+.011*b(.33,.77,Math.abs(N))+k*B,G=1+.016*Math.sin(21*N+8*A)*Math.cos(11*I+6*N)+.008*Math.sin(39*N+41*A)*Math.cos(41*I-17*A);n.setXYZ(C,-.034+N*.099*G,.42+A*.111*G,-.047+I*(I<0?O:.094)*G),i.getAttribute("uv").setX(C,-2)}i.computeVertexNormals();const a=Bi([t,i]),r=a.getAttribute("position"),o=a.getAttribute("normal"),c=a.getAttribute("uv"),l=a.getIndex(),h=new Te,d=Me(32654),u=new Float32Array(l.count/3),f=F(),p=F(),v=F(),g=F(),m=F(),x=F(),y=F(),M=F(),w=F();let T=0;for(let C=0;C<l.count;C+=3)y.fromBufferAttribute(r,l.getX(C)),M.fromBufferAttribute(r,l.getX(C+1)).sub(y),w.fromBufferAttribute(r,l.getX(C+2)).sub(y),u[C/3]=T+=M.cross(w).length();const _=[],S=[];for(let C=0;C<17600;C++){const N=T*d();let A=0,I=u.length-1;for(;A<I;){const Rt=A+I>>1;u[Rt]<N?A=Rt+1:I=Rt}const B=l.getX(A*3),k=l.getX(A*3+1),O=l.getX(A*3+2),G=Math.sqrt(d()),z=G*d(),q=1-G,J=(Rt,Nt)=>Rt.fromBufferAttribute(Nt,B).multiplyScalar(q).addScaledVector(M.fromBufferAttribute(Nt,k),G-z).addScaledVector(w.fromBufferAttribute(Nt,O),z);J(f,r),J(p,o).normalize();const it=f.x+.035,W=f.y,et=f.z;if(W<.07||W>.544||p.y<-.81)continue;const dt=et<-.106&&Math.abs(it)<.062&&W>.453&&W<.492;if(!dt&&et<-.09&&Math.abs(it)<.061&&W>.373&&W<.472)continue;const lt=W>.463,ct=p.z+.2*p.y,ut=(.006+d()**1.45*.019)*(W<.17?.48:1),Tt=c.getX(B)*q+c.getX(k)*(G-z)+c.getX(O)*z,ht=c.getY(B)*q+c.getY(k)*(G-z)+c.getY(O)*z;g.copy(f).addScaledVector(p,-.0022);for(let Rt=0;Rt<(dt?6:2);Rt++){const Nt=33e-5+d()*94e-5,Pt=Rt*1.35+d()*.57;v.set(ct,.12*d(),-p.x).normalize().applyAxisAngle(p,Pt).multiplyScalar(Nt);const zt=ut*(.48+d()*.58);m.copy(f).addScaledVector(p,zt*.51),m.y+=zt*(lt?.22:-.82),m.z+=zt*(.51+d()*.35),m.x+=zt*(.77*d()-.385+.25*Math.sin(44*et+18*W)),dt&&(m.z=f.z-zt*.52,m.x=f.x+zt*(-it*3+(d()-.5)*.7),m.y=f.y-zt*(.36+.37*d())*b(.453,.47,W)),x.lerpVectors(g,m,.52).addScaledVector(p,zt*.25),x.x+=zt*.096*Math.sin(130*W+52*it);const Wt=h.add(g.x-v.x,g.y-v.y,g.z-v.z,Tt-46e-5,ht);h.add(g.x+v.x,g.y+v.y,g.z+v.z,Tt+46e-5,ht),v.multiplyScalar(.54),h.add(x.x-v.x,x.y-v.y,x.z-v.z,Tt-25e-5,ht+54e-5),h.add(x.x+v.x,x.y+v.y,x.z+v.z,Tt+25e-5,ht+54e-5),h.add(m.x,m.y,m.z,Tt,ht+.0011),h.faces.push(Wt,Wt+2,Wt+1,Wt+1,Wt+2,Wt+3,Wt+2,Wt+4,Wt+3);for(let Kt=0;Kt<5;Kt++)_.push(+(B>=e)),h.normals.push(p.x,p.y,p.z),Kt===4?S.push(m.x-g.x,m.y-g.y,m.z-g.z):Kt>1?S.push(x.x-g.x,x.y-g.y,x.z-g.z):S.push(0,0,0)}}const L=r.count,E=Bi([a,h.finish()]),D=new Float32Array(E.getAttribute("position").count*3);return D.set(S,L*3),E.setAttribute("strand",new Xe(D,3)),{shape:E,head:C=>C<L?C>=e:!!_[C-L]}}const Vh=new WeakMap;function px(s,t,e,i,n){const a=Pi(s.maps.mantle,s.maps["mantle-n"],.48);return a.onBeforeCompile=r=>{Object.assign(r.uniforms,{ageDays:e,downMap:{value:s.maps.down},rainOnDown:i,warmth:{value:n?0:1},edgeLight:t.keyLight,solarDir:t.sunDir});const o=`varying vec3 raw,coatNormal; varying float hood; uniform float ageDays,rainOnDown;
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
    `)},a}class Ur{constructor(t,e,i){this.i=i;let n=Vh.get(t);n||(n=fx(t),Vh.set(t,n));const a=n.shape.getAttribute("uv");this.rig=new rs(n.shape,px(t,e,this.age,this.wet,i),11,(r,o,c,l)=>{if(a.getX(l)<-1)return[0,0,0,0,0,0,1];if(n.head(l)){const g=b(.468,.516,o);return[0,1-g,g]}const h=Math.abs(.887*r-.462*c),d=.462*r+.887*c,u=Math.max(b(.056,.118,h),b(.014,.126,d));if(o>.271){const[g,m,x,y]=su(o);return[g*(1-u),0,0,0,0,0,0,m,x,y,g*u]}const f=b(.198,.09,o)*b(.023,.096,c),p=b(.146,.071,o)*(1-f),v=1-p-f;return[v*(1-u),0,0,r<0?p:0,r<0?0:p,f,0,0,0,0,v*u]}),this.eyes=new eu(e,fu),this.rig.joints[1].add(this.eyes.group,this.lower),this.wings=new Il(t,this.wet),this.wings.group.visible=!1,this.mesh.add(this.wings.group)}i;eyes;lower=ux();rig;age={value:0};wet={value:0};wings;displayAge=0;azimuth=new Sa;elevation=new Sa;extension=0;gathering=0;gaze=0;roll=0;tilt=0;last=-1;stance=new iu;neck=new au;previous=null;beak=F();inside=F();get mesh(){return this.rig.mesh}pose(t){const e=this.i,i=t.young[e],n=t.brood.young[e];if(this.mesh.visible=i.visible&&(i.leaving!==null||Qe(i,t.bird)<97),!this.mesh.visible)return;const a=t.air.time,r=j(a-this.last,0,.12),o=this.previous!==i||a-this.last>.3;this.previous=i,this.last=a,this.wet.value=t.air.wet;const c=Qe(i,t.bird),l=j(Yt(Gt(i,t.bird)-i.heading),-1.58,1.58),h=(1-b(4,12,c))*(1-i.jump),d=(a+e*5.7)%(e?13.8:16.1),u=d<2.1?-.38:d<4.76?.44:d<6.1?.08:d<9.3?-.67:d<11.8?.46:.03,f=t.voices.pulse(e?"begHigh":"beg",a),p=h*(i.alert||t.carry||i.reaching||i.calling?1:d<4.76?.12:.79),v=i.hunting?0:(rt(u*(1-i.jump),l,p)+.025*Math.cos(a*1.6+e))*(1-i.cling)*(1-i.scamper)*(1-i.peck),g=(d<2.1?.135:d<4.76?-.074:.008)*(1-i.jump)-.06*f,m=i.hunting,x=m?.stage==="watch"?Math.atan2(m.target.y-i.y-.23,Qe(m.target,i)):m?.stage==="down"?-.31:(d<2.1?-.22:.027)+.36*f+.32*i.reaching-.62*i.peck-.27*Number(i.alert);o&&(this.azimuth.reset(),this.elevation.reset(),this.extension=i.spread,this.gathering=0),this.gaze=o?v:this.azimuth.update(this.gaze,v,24,7.26,r),this.roll=o?g:oe(this.roll,g,7,r);const y=rt(x,.42+.086*i.step,i.cling);this.tilt=o?y:this.elevation.update(this.tilt,y,21,5.97,r);const M=1-b(.008,.092,Math.abs((a+e*2.1)%(e?5.61:7.68)-3.82));this.eyes.update(1-t.air.sunlight+.21*t.air.dusk+.89*(1-b(21,47,n.age)),Math.max(M,.82*i.peck));const w=this.stance;o||i.jump>.08||i.enRoute||i.cling||i.scamper?w.reset(i.heading,0):w.update(i.heading+this.gaze,i.heading,r),this.displayAge=o?n.age:oe(this.displayAge,n.age,3.78,r),o&&this.neck.reset(),this.draw({...n,age:this.displayAge},i,a,f,r)}portrait(t){const e=new is(this.i);e.heading=Math.PI+(this.i?.3:-.24),e.x=this.i?.165:-.165,e.crouch=.12*(1-b(24,39,t.age)),this.stance.reset(e.heading,0),this.roll=this.i?-.081:.04,this.tilt=-.03,this.gaze=Math.PI-e.heading,this.eyes.update(.26+.84*(1-b(21,47,t.age)),0),this.mesh.visible=!0,this.neck.reset(),this.extension=this.gathering=0,this.draw(t,e,0,0,0)}draw(t,e,i,n,a){const r=this.i,o=this.age.value=t.age,c=b(21,63,o),l=b(25,37,o),h=.03+.4*b(22,25,o)+.19*b(34,49,o)+.38*b(55,95,o),d=this.stance,u=e.jump,f=u*e.spread,p=.0052*Math.sin(i*(r?3.54:3.13)+r*2.47)*(1-u),v=.058*e.crouch+d.dip+.058*(1-l)*(1-u),g=-(1.06+.113*c)*f*(1-.41*e.flare)-.23*e.peck-.096*e.reaching-.112*e.crouch+.14*e.cling-.17*e.scamper,m=Li(d.shift,p-v+.012*n,0).multiply(ye(lr,Jt(g,-.48,-d.shift))).multiply(Je(1.18-.21*c-.14*f,.71+.29*c+.07*f,1.165-.18*c-.22*f+p));this.rig.set(0,m);const x=b(.1,.68,e.spread)*(.57+.43*c);if(x){const D=Jt(0,.48).multiply(Je(1-.215*x,1-.19*x,1-.58*x)).multiply(Jt(0,-.48)),C=lr.clone().add(F(.026*x,0,.051*x));this.rig.set(10,m.clone().multiply(ye(lr,D,C)))}else this.rig.set(10,m);const y=this.neck.follow(this.gaze,this.tilt,a),M=xr.clone().applyMatrix4(m);M.x+=(.008*Math.sin(this.gaze)+.022*y.turn+.003*Math.sin(i*1.43+r))*(1-u);const w=e.enRoute?(.006+.005*c)*e.beat*f*Math.cos(Ht*e.phase):0;M.y+=.011+.018*n+.019*e.reaching-.022*e.peck-.021*f-w,M.z-=.047*e.reaching+.011*f+.034*e.peck;const T=ye(xr,Jt(this.tilt-e.pitch*.69,-this.gaze+Yt(d.bearing-e.heading),this.roll+e.bank*.68).multiply(Je(1.21-.19*c,1.065-.06*c,1.14-.12*c)),M);this.rig.set(1,T),this.neck.pose(this.rig,7,xr,m,M,f,n,e.beat*f,e.peck,0);const _=Math.max(n,e.reaching*.75*(1-e.peck));this.lower.visible=_>.03,this.lower.rotation.x=-_*.62,this.lower.scale.y=.72+.28*_,this.rig.set(2,T.clone().multiply(ye(F(-.034,.48,-.058),Jt(1.09*f+.41*Number(e.alert)+.086*y.motion,.34*y.turn).multiply(Je(.66+.34*h,h*(1-.44*f),.71+.29*h)))));const S=1-.21*b(23,29,o)-.79*b(34,64,o);this.rig.set(6,T.clone().multiply(ye(F(-.034,.421,-.047),Je(.64+.36*S,.53+.47*S,.62+.38*S))));const L=Yd(t,r);for(let D=0;D<2;D++){const C=D?1:-1,N=D?d.right:d.left,A=(e.stride+.5*D)%1,I=b(.5,1,A),B=Math.sin(I*Math.PI),k=(A-I-.25)/L,O=1-e.scamper-e.cling,G=Math.max(0,C*e.step)*.019*O+N.lift+.036*B*e.scamper+e.cling*(.038-.237*k),z=e.step*.022*C*O+.223*e.scamper*k-e.cling*(.078-.062*B),q=Li(0,G+.111*f*(1-e.flare)+.008*(1-l),z+.09*f-.192*e.flare*f).multiply(Jt(-.54*f+.87*e.flare+e.cling*(.78-.49*B),Yt(d.bearing-N.bearing)-.48)).multiply(Je(1,.46+.54*l,1));this.rig.set(3+D,q)}this.rig.set(5,ye(lr,Jt(-1.18*f-.28*e.crouch,-.48)).multiply(Je(.89,.82+.18*c,.75+.25*c))),this.mesh.scale.setScalar(L),this.mesh.position.set(e.x,e.y,e.z),this.mesh.rotation.set(e.pitch,-d.bearing,-e.bank,"YXZ"),this.mesh.updateMatrix(),this.beak.copy(dx).applyMatrix4(T).applyMatrix4(this.mesh.matrix),this.inside.set(-.035,.401,-.122).applyMatrix4(T).applyMatrix4(this.mesh.matrix);const E=.51+.49*b(35,64,o);this.wings.group.position.set(d.shift,.184+.049*c-v+p,0),this.wings.group.scale.set(E,E,.83+.17*E),e.spread<this.extension-1e-4?(this.extension=oe(this.extension,e.spread,15,a),this.gathering+=a):(this.extension=e.spread,this.gathering=0),this.wings.update({spread:this.extension,phase:e.phase,beating:e.beat,tuck:0,flare:e.flare,bank:e.bank,alpha:.09,dive:0},i,0,void 0,this.gathering||void 0)}}class mx{constructor(t,e){this.species=t;const i=t==="rabbit",n=t==="vole",a=i?e.meshes.rabbit.clone():e.meshes.rat.clone().translate(-.019,0,-.022);if(a.rotateY(Math.PI),n){const o=a.getAttribute("position");for(let c=0;c<o.count;c++){const l=o.getY(c),h=o.getZ(c),d=b(.032,.083,h)*b(.064,.023,l);o.setX(c,o.getX(c)*(1-.67*d-.13*b(.173,.215,l))),o.setY(c,l-.017*b(.174,.219,l)),o.setZ(c,h*(1-.52*d))}a.computeVertexNormals()}const r=ru(e,t);this.rig=new rs(a,r,4,(o,c)=>{const l=b(i?.206:.133,i?.277:.178,c),h=l*b(i?.318:.189,i?.379:.22,c),d=b(i?.116:.047,i?.033:.016,c);return[1-d-l,d,l-h,h]}),this.group.add(this.rig.mesh)}species;rig;group=new ke;active=-1;pose(t,e){const i=this.species==="rabbit",n=t.mode==="startle"||t.mode==="still",a=j(t.speed*3),r=t.stride*Ht,o=Math.max(0,Math.sin(r))*(i?.052:.014)*a,c=(i?-.264:-1.06)+(n?.17:0)+Math.cos(r)*a*.067,l=i?F(0,.082,.031):F(0,.044,.031),h=i?F(0,.261,-.068):F(0,.168,-.022),d=ye(l,Jt(c).multiply(Je(1,1+.061*a*Math.cos(r),1))),u=d.clone().multiply(ye(h,Jt(-c*.86+(n?.09:-.28)+Math.sin(e*3.4)*.034,Math.sin(e*2)*.125))),f=u.clone().multiply(ye(F(0,i?.306:.184,i?-.092:-.022),Jt(-.63*a+.06*Math.sin(e*17))));this.rig.set(0,d),this.rig.set(1,Li(0,0,Math.sin(r)*a*(i?.042:.012))),this.rig.set(2,u),this.rig.set(3,f);const p=i?.66:this.species==="vole"?.674:.557;this.group.scale.set(p*(i?1:1.13),p*(i?.89:1),p),this.group.position.set(t.x,t.y+o,t.z),this.group.rotation.set(0,-t.heading,0)}}class gx{constructor(t,e,i){this.scene=t,this.a=e,this.mood=i,this.visitors=new hx(t,e,i),this.stores=new Tv(t,e),this.young=[new Ur(e,i,0),new Ur(e,i,1)],this.food=new Yv(t,e),t.add(...this.young.map(n=>n.mesh));for(const n of["vole","mouse","rabbit"])for(let a=0;a<7;a++){const r=new mx(n,e);this.pool.push(r),t.add(r.group)}}scene;a;mood;nursery;get mother(){return this.nursery?.mate}young;visitors;pool=[];food;stores;prepare(t,e){if(this.young.forEach(i=>i.pose(t)),t.feeding&&t.brood.recipient>=0){const i=this.young[t.brood.recipient],n=t.offering,a=b(.37,.506,n)*b(.715,.583,n);i.mesh.visible&&a>0&&(e.touch={point:i.beak,weight:a})}}update(t,e,i,n){(t.brood.attended||t.courtship?.found)&&!this.nursery&&(this.nursery=new ax(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery?.update(t,e,i,n),this.visitors.update(t,i);const a=t.air.time,r=t.bird;this.stores.update(t.brood,this.young[t.brood.recipient]?.beak,At(r,Ls)<22);const o=this.mood.disturbance.value;for(const f of o)f.set(0,-50,0,0);o[0].set(r.x,r.y-.15,r.z,.43+.35*r.beating);const c=t.life.animals.filter(f=>f.mode!=="hidden"&&At(f,r)<40).sort((f,p)=>At(f,r)-At(p,r));for(const f of this.pool)f.group.visible=!1,f.active=-1;let l=1;const h=t.hunter;h&&o[0].set(h.x,h.y,h.z,.85);const d=t.encounters.active;if(d?.kind==="fox"){const f=Dr(d),p=t.young[d.child];o[l++].set(f.x,f.y,f.z,.74),o[t.home?0:l++].set(p.x,p.y,p.z,.53)}if(t.practice){const f=yn(t.practice),p=t.young[t.practice.child];o[l++].set(f.x,f.y,f.z,1.25),o[t.site===t.practice.site?0:l++].set(p.x,p.y,p.z,.84)}for(const f of c){const p=this.pool.find(v=>v.species===f.species&&v.active===-1);p&&(p.group.visible=!0,p.active=f.id,p.pose(f,a+f.id),l<o.length&&o[l++].set(f.x,f.y,f.z,Oe[f.species].length*1.38+.062))}const u=t.practice;if(u&&u.time<xn){const f=this.pool.find(p=>p.species===u.kind&&p.active===-1);if(f){const p=yn(u);f.group.visible=!0,f.pose({...p,mode:"running",speed:u.time>.7?Oe[u.kind].run:0,stride:a*6.3,heading:Gt(p,yn(u,u.time+.02))},a)}}this.food.update(t,e,this.young,this.nursery)}}function vx(s){const t=Me(2881),e=[],i=[];for(let c=0;c<7900;c++){const l=t()*28,h=t()*22,d=t()*28;e.push(l,h,d,l,h,d),i.push(0,.086+t()*.255)}const n=new oi;n.setAttribute("position",new ze(e,3)),n.setAttribute("end",new ze(i,1));const a={value:0},r=new di({transparent:!0,depthWrite:!1,uniforms:{...s,amount:a},vertexShader:`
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
  `}),o=new ff(n,r);return o.frustumCulled=!1,{object:o,amount:a}}function xx(s){const t=Me(889),e=[];for(let r=0;r<940;r++)e.push(t()*22,t()*16,t()*22);const i=new oi;i.setAttribute("position",new ze(e,3));const n=new di({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   `}),a=new mf(i,n);return a.frustumCulled=!1,a}class yx{rain;dust;constructor(t,e){this.rain=vx(e),this.dust=xx(e),t.add(this.rain.object,this.dust)}update(t,e,i){this.rain.amount.value=t,this.rain.object.visible=t>.012,this.dust.visible=e<13&&t<.1&&i<.12}}const Ts=520,Jn=400;class _x{constructor(t,e,i){this.renderer=t,this.a=e;const n=F(-.55,.57,.6).normalize(),a={...i,night:{value:0},sun:{value:1},sunDir:{value:n},ambientLight:{value:new $t(.24,.255,.29)},keyLight:{value:new $t(.93,.79,.58)}};this.mood=a,this.birds=[new Ur(e,a,0),new Ur(e,a,1)];const r=new zs(16771265,2.16);r.position.copy(n);const o=new zs(16768689,3.24);o.position.set(.88,.62,-.73);const c=ce(Ce([F(-.55,-.057,-.036),F(-.161,-.05,0),F(.16,-.045,0),F(.46,-.029,-.03)],.061,.039,19),Pi(e.maps.bark,e.maps["bark-n"]));this.perch=c,this.scene.add(...this.birds.map(l=>l.mesh),c,r,o,new zr(14806271,13350289,1.66)),this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0)}renderer;a;scene=new wa;camera=new Vs(-.416,.416,.32,-.32,.1,4);birds;perch;nursery;mood;target=new wi(Ts,Jn,{samples:4,colorSpace:bi});cache=new Map;draw(t){const e=t.hatched!==void 0;if(this.perch.visible=!e,e&&!this.nursery&&(this.nursery=new du(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery&&(this.nursery.group.visible=e),e){const h=this.nursery;h.group.scale.setScalar(4.19/(1+t.ages[0]*.057)),h.pose(t.ages,t.hatched,3.51,0,-1,0),this.camera.position.set(.37,1.9,2.13),this.camera.lookAt(0,.092,.085)}else this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0);this.birds.forEach(h=>h.mesh.visible=!e),e||this.birds.forEach((h,d)=>h.portrait({age:t.ages[d],strength:t.strength[d],full:1,feeds:0,behind:0}));const i=this.renderer,n=i.getRenderTarget(),a=i.getClearColor(new $t),r=i.getClearAlpha(),o=new Uint8Array(Ts*Jn*4);try{i.setRenderTarget(this.target),i.setClearColor(0,0),i.clear(),i.render(this.scene,this.camera),i.readRenderTargetPixels(this.target,0,0,Ts,Jn,o)}finally{i.setRenderTarget(n),i.setClearColor(a,r)}const c=new ImageData(Ts,Jn),l=Ts*4;for(let h=0;h<Jn;h++)c.data.set(o.subarray(h*l,(h+1)*l),(Jn-1-h)*l);return c}show(t,e){const i=[e.hatched??-1,...e.ages,...e.strength].map(a=>a.toFixed(3)).join("/");let n=this.cache.get(i);n||(n=this.draw(e),this.cache.size>=6&&this.cache.delete(this.cache.keys().next().value),this.cache.set(i,n)),t.width=Ts,t.height=Jn,t.getContext("2d")?.putImageData(n,0,0)}}class Mx{constructor(t,e){this.renderer=t,this.a=e;const i=this.renderer,n=this.scene;i.shadowMap.enabled=!0,i.shadowMap.type=1,this.light=new lv(n,e);const a=this.light.mood;this.terrain=new bv(n,e,a,i),this.forest=new Pv(n,i,e,a),this.owl=new Fl(e,a),this.owl.group.traverse(r=>r.layers.enable(1)),n.add(this.owl.group),this.fauna=new gx(n,e,a),this.weather=new yx(n,a),this.lens=new hv(i)}renderer;a;scene=new wa;camera=new sv;owl;light;lens;terrain;forest;fauna;weather;quality="auto";scale=1;frame=0;mean=0;samples=0;adaptive=1;width=0;height=0;adapt=0;gallery;clearing;portrait(t,e){this.gallery??=new _x(this.renderer,this.a,this.light.mood),this.gallery.show(t,e)}resize(t,e,i=this.quality){this.width=Math.max(1,t),this.height=Math.max(1,e),this.quality!==i&&(this.adaptive=1),this.quality=i;const a=Math.min(devicePixelRatio,Math.sqrt((i==="high"?475e4:i==="low"?75e4:i==="balanced"?149e4:245e4)/(this.width*this.height)));this.scale=a*(i==="auto"?this.adaptive:1),this.camera.resize(this.width,this.height),this.lens.resize(Math.max(1,Math.round(this.width*this.scale)),Math.max(1,Math.round(this.height*this.scale)))}timing(t){if(this.quality!=="auto"||t<=0||t>.18||this.frame<40||(this.mean+=t,this.samples++,this.samples<90))return;const e=this.mean*1e3/this.samples;this.mean=this.samples=0;const i=this.adaptive;e>32&&(this.adaptive=j(this.adaptive-.16,.52,1)),e<18.8&&(this.adaptive=j(this.adaptive+.08,.52,1)),Math.abs(i-this.adaptive)>.001&&this.resize(this.width,this.height)}update(t,e,i){const n=t.bird,a=t.air,r=this.camera,o=i?.attention()??r.attention(t,e);this.fauna.prepare(t,o),this.owl.update(n,a,o,e),i||r.update(t,this.owl,e),this.adapt=oe(this.adapt,t.vision?1:0,t.vision?1.16:3.9,e);const c=t.ripple;this.light.mood.ripple.value.set(c.x,c.z,c.at),this.fauna.update(t,this.owl,e,i),i?.name==="loss"?(this.clearing||(this.clearing=new z1(this.a),this.scene.add(this.clearing.group)),this.clearing.group.visible=!0,this.clearing.update(i.time)):this.clearing&&(this.clearing.group.visible=!1),i&&i.frame(r,this.owl,this.fauna.mother),this.weather.update(a.rain,n.agl,a.night);const l=i?.name==="loss"&&i.time>5&&i.time<12.66?this.fauna.mother.group.position:this.owl.group.position;this.light.update(a,l,!n.flying&&!t.listening)}draw(t){const e=this.renderer,i=t.bird,n=this.camera,a=this.quality==="low"||this.adaptive<.76;this.owl.detail(n.lens,a),this.fauna.mother?.detail(n.lens,a),this.forest.update(i),this.terrain.update(i.x,i.z),(!a||this.frame%2===0)&&this.terrain.river.draw(e,this.scene,n.lens),e.shadowMap.autoUpdate=!a||this.frame%2===0,this.lens.draw(this.scene,n.lens,t.air,n.focus,n.aperture*(a?.63:1),this.adapt),this.frame++}}const yr=["fair","breeze","showers","mist"],Ul={fair:"Clear",breeze:"Rising wind",showers:"Rain",mist:"Ground mist"};class bx{hour=19.36;day=1;time=0;weather="fair";wind={x:0,z:0};drift={x:0,z:0};windSpeed=0;windFrom=0;rain=0;fog=0;wet=0;groundWet=0;solar=0;sunBearing=.27;sunlight=0;dusk=0;night=0;rate=1;advancing=0;get skipping(){return this.advancing>0}get phase(){return this.hour<5.2||this.hour>=21.1?"Night":this.hour<6.7?"First light":this.hour<18.45?"Daylight":this.hour<19.83?"Golden hour":"Twilight"}constructor(){this.update(0,{x:0,z:0})}advance(t=!1,e=!1){if(e){this.advancing=(this.hour<5.2?5.52:29.52)-this.hour;return}if(t){this.advancing=(this.hour>=19.24?43.32:19.32)-this.hour;return}const i=[5.52,9.2,19.32,20.24,22,29.52].find(n=>n>this.hour+.08);this.advancing=i-this.hour}stop(){this.advancing=0}change(){this.weather=yr[(yr.indexOf(this.weather)+1)%yr.length]}update(t,e){this.time+=t;const i=this.time;if(this.advancing>0){const l=Math.min(this.advancing,Math.max(.22,this.advancing*1.55)*t);this.advancing-=l,this.hour+=l}else this.hour+=t*this.rate/270;this.hour>=24&&(this.hour-=24,this.day++);const n=(this.hour-5.56)*Math.PI/14.35;this.solar=Math.sin(n)*.82,this.sunBearing=.275+(n-Math.PI)*.84,this.sunlight=b(-.04,.095,this.solar),this.dusk=1-b(.03,.36,Math.abs(this.solar)),this.night=b(-.015,-.235,this.solar);const a=this.weather==="showers";this.rain=oe(this.rain,a?.82:0,1.1,t),this.fog=oe(this.fog,this.weather==="mist"?1:a?.38:0,.72,t),this.wet=j(this.wet+(this.rain>.08?t*this.rain*.024:-t*.009)),this.groundWet=oe(this.groundWet,this.rain,this.rain>.08?.097:.004+this.sunlight*.014,t);const r=.34*Math.sin(i*.57+e.z*.012)+.24*Math.sin(i*.186-e.x*.042)+.12*Math.cos(i*1.63),o=a?3.35:this.weather==="breeze"?4.35:this.weather==="mist"?.48:1.24;this.windSpeed=t===0?o:oe(this.windSpeed,o*j(1+r*.56,.5,1.55),2.5,t),this.windFrom=(293+18*Math.sin(i*.043)+5*Math.sin(.45*i+e.x*.05))*A1;const c=$e(this.windFrom+Math.PI);this.wind.x=c.x*this.windSpeed,this.wind.z=c.z*this.windSpeed,this.drift.x+=t*this.wind.x,this.drift.z+=t*this.wind.z}vertical(t){return this.windSpeed*(Math.sin(t.x*.18+this.time*.25)*.047+Math.cos(t.z*.21-this.time*.63)*.027)}get moonlight(){return rt(.5,1,.5+.5*Math.cos((this.day-1)/29.5*Ht))}}const Sx=new Set(["pause","resume","guide","settings","map","notes","fullscreen","look","quiet","sound","instrument","view","night"]),wx=new Set(["home","perch","wait","dusk","weather","watch"]),Tx=3,Ex=7,Ax=.3,Rx=2.6;function Cx(s,t,e){for(let i=2;i<=e+5;i+=1.5)if(Fi(s.x+t.x*i,s.z+t.z*i)<.35)return!1;for(const i of Bd){const n=i.x-s.x,a=i.z-s.z,r=n*t.x+a*t.z;if(!(r<1.4||r>e+6)&&Math.abs(n*t.z-a*t.x)<i.radius+1.7)return!1}return!0}class Px{constructor(t){this.world=t}world;stage=null;held=!1;reason=null;attempts=0;prey=null;distance=0;moved=()=>{};ended=t=>{};perch=null;spot={x:0,z:0};waiting=null;taught=new Set;missAt=0;since=0;loud=0;clock=0;get active(){return this.stage!==null}get calm(){return this.world.air.windSpeed<Rx}get card(){return this.stage?this.stage==="retry"?this.reason:this.waiting?this.waiting:this.stage==="glide"||this.stage==="approach"?null:this.stage:null}begin(){const t=this.world,e=t.bird;if(this.stage)return!0;if(!e.perch)return t.say(e.flying?"Settle on a perch to begin the lesson":"Fly up to a perch to begin the lesson"),!1;if(t.carry)return t.say("Deliver or eat your catch before the lesson"),!1;if(!this.calm)return t.say("Too windy for the lesson · It works best in calm air"),!1;const i=this.choose(e.perch);if(!i)return t.say("This perch is too low for the lesson · The nest tree works well"),!1;this.perch=e.perch,this.spot=i;let n=1/0;for(const a of t.life.animals){if(a.species==="rabbit")continue;const r=At(a,this.spot)+(a.mode==="hidden"?30:0);r<n&&(n=r,this.prey=a)}return this.attempts=0,this.taught.clear(),this.missAt=t.missAt,t.air.stop(),t.abort(),t.listen(!1),this.settle(),this.stage="listen",!0}choose(t){const e=Gt(t,Sl(t)),i=this.world.air.wind;let n=null,a=1/0;for(let r=0;r<24;r++){const o=(r%2?1:-1)*Math.ceil(r/2)*.2618,c=t.angle+o;if(Math.abs(Yt(c-e))<.9)continue;const l=$e(c),h=t.y+as-De(t.x+l.x*10,t.z+l.z*10);if(h<Tx)continue;const d=i.x*l.x+i.z*l.z,u=j(1+d/Ex,.5,1.3);for(const f of[0,1.5,-1.5]){const p=j(Math.max(8+.5*h,2*h),9,22),v=j(p*u,7,Math.max(p,2.8*h))+f,g=Math.abs(o)+Math.abs(f)*.1+Math.max(0,-d)*Ax;g>=a||!Cx(t,l,v)||(a=g,n={x:t.x+l.x*v,z:t.z+l.z*v})}}return n}suits(t){return!!t&&!!this.choose(t)}settle(){const t=this.prey,e=this.spot,i=this.world.air.time;t.x=e.x,t.z=e.z,t.y=De(e.x,e.z),t.den={x:e.x,z:e.z},t.mode="still",t.until=i+.9,t.speed=t.alarm=t.steps=0,t.nextNoise=i+.25,t.heardAt=i,t.sound={x:e.x,z:e.z},t.volume=.9}tend(){const t=this.prey,e=this.world.air.time,i=At(t,this.spot);t.mode!=="forage"&&t.mode!=="still"?this.settle():i>4?this.settle():i>1.4&&(t.heading=Gt(t,this.spot)),t.alarm=t.steps=0,e-t.heardAt>2.4&&(t.nextNoise=Math.min(t.nextNoise,e))}fail(t){const e=t==="high"||t==="wide"||t==="adrift";this.reason=e&&this.loud>.5?"flapped":t,this.waiting=null,this.held=this.world.bird.flying,this.stage="retry"}hold(t){this.waiting=t,this.held=!0}release(){this.taught.add(this.waiting),this.waiting==="glide"&&(this.stage="approach"),this.waiting=null,this.held=!1,this.since=this.world.bird.airTime}launch(){const t=this.world,e=this.prey;e.heardAt=Math.max(e.heardAt,t.air.time-1),e.mode==="hidden"&&this.settle(),t.pursue(e),this.missAt=t.missAt,this.loud=this.clock=0,this.stage="glide"}again(){const t=this.world;this.attempts++,t.perchAt(this.perch),this.settle(),this.missAt=t.missAt,this.held=!1,this.reason=null,t.listen(!0),t.attend(this.prey),this.stage="find",this.moved()}stop(t=!1){this.stage&&(this.stage=this.waiting=this.prey=this.reason=null,this.held=!1,this.ended(t))}update(){const t=this.world,e=t.bird,i=this.prey;if(!(!this.stage||!i))switch(e.flying||(this.distance=At(e,i)),this.stage){case"listen":this.tend(),e.flying?this.fail("adrift"):t.listening&&(t.attend(i),this.stage="find");break;case"find":this.tend(),e.flying?this.fail("adrift"):t.listening?t.selected!==i&&t.attend(i):this.stage="listen";break;case"glide":case"approach":{if(i.steps=0,t.input.beat&&(this.loud+=e.airTime-this.clock),this.clock=e.airTime,t.carry){this.stage="caught",this.since=t.air.time;break}const n=t.missAt>this.missAt;if(!e.flying)this.fail(n?t.miss:"landed");else if(n)this.fail(t.miss);else if(t.guide||e.airTime>16||At(e,i)>60)this.fail("adrift");else if(this.waiting){const a=t.input;(this.waiting==="glide"?a.pitch<-.3||Math.abs(a.bank)>.3:a.feet)&&this.release()}else if(this.stage==="glide"){if(e.airTime<.38)break;this.taught.has("glide")?this.stage="approach":this.hold("glide")}else!this.taught.has("talons")&&At(e,i)<j(8.5+(e.agl-3)*1.1,8.5,13.5)&&e.airTime>this.since+.15&&this.hold("talons");break}case"caught":(!t.carry||e.flying||t.air.time-this.since>24)&&this.stop(!0);break}}act(t){if(!this.stage)return!1;const e=this.world;return t==="skip"?(this.stop(),!0):t==="confirm"?(this.stage==="retry"?this.again():this.waiting?(this.waiting==="talons"&&(e.strikeTime=5),this.release()):this.stage==="caught"?this.stop(!0):this.stage==="listen"?e.listen(!0):this.stage==="find"&&this.launch(),!0):Sx.has(t)?!1:this.held?!0:this.stage==="caught"?!1:t==="hunt"?(this.stage==="listen"?e.listen(!0):this.stage==="find"?this.launch():e.pursue(this.prey),!0):wx.has(t)}}const Lx={start:14.36,seconds:2.2,gain:1.1,notes:[[14,30,.45],[34,58,.68],[96,141,1],[151,179,.83]]},Dx={start:21.64,seconds:2.17,gain:-1,notes:[[20,32,.48],[34,85,.83],[109,149,1],[158,197,.75]]},Ix={start:44.8,seconds:2.24,gain:-1.7,notes:[[15,27,.44],[27,67,.88],[94,138,1],[154,189,.89]]},Fx={start:65.33,seconds:1.85,gain:.7,notes:[[12,23,.38],[34,88,1],[107,149,.82]]},Nx={start:80.26,seconds:2.28,gain:1.2,notes:[[15,33,.66],[37,79,.95],[106,154,1],[156,202,.81]]},Ux={start:102.32,seconds:2.35,gain:-3.1,notes:[[16,34,.48],[38,81,.83],[111,156,1],[167,203,.9]]},kx={start:123.16,seconds:2.38,gain:-2.5,notes:[[15,33,.61],[37,81,.94],[106,139,1],[163,198,.84]]},zx={start:154.77,seconds:2.52,gain:-1.9,notes:[[9,25,.52],[31,80,.86],[113,155,1],[174,207,.78]]},Bx={start:174.1,seconds:2.54,gain:-3.5,notes:[[14,29,.37],[38,90,.86],[123,166,1],[184,222,.88]]},Ox={start:204.12,seconds:2.77,gain:-.9,notes:[[9,26,.49],[33,49,.66],[49,77,.76],[112,156,1],[176,211,.88],[232,253,.4]]},Gx={start:227.06,seconds:2.71,gain:-2.2,notes:[[18,31,.46],[44,60,.6],[61,100,.78],[137,181,1],[201,235,.85]]},Hx={start:297.29,seconds:2.05,gain:-.1,notes:[[15,62,1],[82,120,.81],[137,160,.39]]},Vx={start:18.06,seconds:.74,gain:-1,notes:[[12,53,.79]]},Wx={start:54.32,seconds:1.04,gain:-6.2,notes:[[17,76,1]]},Xx={start:118.04,seconds:.8,gain:-2.1,notes:[[10,58,.79]]},qx={start:180.54,seconds:.8,gain:-3.7,notes:[[19,64,.89]]},Yx={start:193.6,seconds:.82,gain:-3.8,notes:[[15,62,.94]]},$x={start:279.4,seconds:.86,gain:-7.1,notes:[[17,61,1]]},Kx={cove:Lx,close:Dx,rise:Ix,short:Fx,hollow:Nx,carry:Ux,ridge:kx,drift:zx,far:Bx,extra:Ox,split:Gx,two:Hx,softCry:Vx,highCry:Wx,rasp:Xx,sharp:qx,lowCry:Yx,rough:$x},pu={call:{clip:"call",offset:0,seconds:2.78,notes:[[10,31,.73],[47,66,.87],[69,85,.89],[84,122,.94],[149,201,1],[215,247,.96]]},reply:{clip:"reply",offset:0,seconds:2.78,notes:[[12,31,.75],[46,65,.91],[66,81,.92],[80,114,1],[144,161,.84],[160,193,.93],[206,240,.88]]}};let Wh=0;for(const[s,t]of Object.entries(Kx))pu[s]={clip:"voices",offset:Wh/100,seconds:t.seconds,notes:t.notes},Wh+=Math.round(100*t.seconds);const Zx={valley:["call","drift","ridge","split","carry","hollow","far"],fork:["hollow","close","call","short","drift"],air:["two","ridge","short","hollow","cove"],nest:["drift","call","cove","short","carry"],guard:["extra","split","carry","call","far"],vigil:["far","short","drift","two","hollow","call"],opening:["cove"],loss:["ridge"]},jx={valley:["reply","rise","split","close","hollow"],fork:["rise","reply","cove","softCry","close"],air:["softCry","close","sharp","reply","short","rasp"],nest:["cove","reply","short","lowCry","rise"],guard:["highCry","sharp","rough"],vigil:[],opening:["split"],loss:["hollow"]},Jx=["carry","extra","ridge","far","drift"],Qx=["rough","highCry","sharp","lowCry","rasp"],ty={chitter:[[[0,10,.51],[14,24,.76],[29,40,.62],[44,53,.34]],[[0,11,.63],[16,26,.89],[32,45,.46]],[[0,9,.43],[12,22,.76],[25,36,.97],[39,51,.68],[53,64,.45]]],pip:[[[0,13,.89],[19,28,.42]],[[0,18,.77]],[[0,10,.61],[27,38,.95],[42,52,.4]],[[0,9,.57],[13,30,.82]]],hatchling:[[[0,22,.93],[54,69,.55]],[[0,26,.82]],[[0,15,.94],[22,41,.64]],[[0,17,.73],[34,48,.95],[61,73,.45]]],beg:[[[0,65,1]],[[0,42,.9],[57,87,.57]],[[0,76,.79]],[[0,28,.6],[33,98,1]]],begHigh:[[[0,41,1],[58,101,.76]],[[0,27,.74],[39,72,.96],[79,99,.54]],[[0,56,.86]],[[0,34,.94],[47,85,.77]]]};function ey(s,t){if(!s)return 0;const e=(t-s.at)*s.rate;if(e<0||e>s.seconds+.06)return 0;let i=0;for(const[n,a,r]of s.notes){const o=(e*100-n)/(a-n);o>-.09&&o<1.07&&(i=Math.max(i,r*b(-.09,.34,o)*b(1.07,.59,o)))}return j(i)}function Xh(s,t,e){if(s<3||t<s)return t%s;const i=Math.floor(t/s),n=o=>{const c=Array.from({length:s},(h,d)=>d);if(o===0)return c;const l=Me(Math.imul(o,2654435761)^e);for(let h=s-1;h>0;h--){const d=Math.floor(l()*(h+1)),u=c[h];c[h]=c[d],c[d]=u}return c},a=n(i);let r=t%s;return r<2&&a[0]===n(i-1)[s-1]&&(r=1-r),a[r]}class iy{sounding=new Map;repeats=new Map;pulse(t,e){return ey(this.sounding.get(t),e)}display(t,e){const i=this.sounding.get(t);if(!i||i.seconds<1.1)return 0;const n=(e-i.at)*i.rate,a=i.notes[i.notes.length-1][1]/100;return b(.018,.3,n)*b(a+.37,a-.12,n)}clear(){this.sounding.clear(),this.repeats.clear()}say(t,e,i,n){if(t==="answer"&&e==="vigil")return;const a=this.repeats.get(t)??0;this.repeats.set(t,a+1);const r=n??a,o=t.charCodeAt(0)*3137+e.length*71,c=Me(Math.imul(r+1,2654435761)+o),l=this.sounding.get(t);let h;if(t==="call"||t==="answer"||t==="rival"||t==="alarm"){const d=t==="call"?Zx[e]:t==="answer"?jx[e]:t==="rival"?Jx:Qx,u=Xh(d.length,r,o);let f=d[u];f===l?.name&&d.length>1&&(f=d[(u+1)%d.length]);const p=pu[f],g=p.seconds<1.1?.99:t==="rival"?.843:t==="answer"?1.092:f==="call"?.987:.932,m=e==="vigil"?r?.72:.94:e==="fork"?.87:e==="air"?.9:1;h={...p,name:f,at:i,rate:g*(.979+.042*c()),level:m*(.965+.07*c())}}else{const d=ty[t],u=Xh(d.length,r,o),f=d[u];h={notes:f,name:t+u,offset:0,seconds:f[f.length-1][1]*.01,at:i,rate:.948+c()*.106,level:.85+.21*c()}}return this.sounding.set(t,h),h}}const ko=1/120,ny=3.7,mu=19.3,kl=5.2,os=s=>s>=mu||s<kl,qh=(s,t,e)=>{const i=(e-s+24)%24;return i>0&&i<=t},al=s=>({side:.7+Oe[s].length*1.1,above:.75+Oe[s].length*.6}),zo={ahead:9,side:3.2},sy=.9,gu=7.8;function vu({elapsed:s,last:t}){return t===null?s>=23:s>=15.7&&s-t>=gu}class _n{air=new bx;bird=new Vr;brood=new j1;young=[new is(0),new is(1)];encounters=new iv;practice=null;hints=!0;dawnTime=-100;firstMeal=-100;aloneAt=-100;vigil=null;voices=new iy;get pending(){return this.brood.clutch?.pending??null}journey=null;get courtship(){return this.brood.clutch?null:this.journey}static solo(){const t=new _n;t.journey=new Gd,t.brood.empty=!0,t.brood.young.forEach(i=>i.age=0),t.young.forEach(i=>i.update(t,0)),t.lastPerch=Ro,t.visits.clear(),t.entries=[];const e=t.bird;return e.x=-108,e.y=22.7,e.z=36,t.air.hour=19.32,t.air.update(0,e),t.launch(Gt(e,Ro)),e.spread=1,e.feet=0,e.speed=10.9,e.gamma=-.138,e.beating=0,e.airTime=1.7,t.go(Ro),t.note("Alone above the west meadow"),t}nest(){this.air.stop(),this.air.hour=19.36,this.air.day+=32,this.air.update(0,this.bird),this.listen(!1),this.answerAt=1/0,this.brood.incubate(),this.brood.nextBeg=this.air.time+7.8,this.note("We stayed in the fork. Weeks later, two eggs lie in the hollow."),this.young.forEach(t=>t.update(this,0))}static fromEggs(){const t=new _n;return t.brood.incubate(),t.young.forEach(e=>e.update(t,0)),t}finishScene(t=!1){const e=this.brood.clutch;if(!e?.pending)return;const i=e.pending;if(e.pending=null,this.messageTime=0,i==="loss"){(!this.home||this.guide)&&(this.perchAt(Ot),this.bird.heading=Ot.angle,this.bird.spread=this.bird.airTime=0,this.bird.restTime=1,this.visits.add(Ot.name)),this.serveAt=1/0,e.aloneSince=this.nights,this.answerAt=1/0,this.voices.clear(),this.lastCall=-100,this.call=0,this.vigil={attempts:0,elapsed:0,last:null,sawCaption:t},this.aloneAt=-100,this.young=[new is(0),new is(1)];for(const n of this.young)n.update(this,0);this.note("A hunter shot my mate on her evening flight. Both owlets now depend on me.")}else i!=="opening"&&(i==="siblings"&&this.emit("family"),this.dawnTime=this.air.time,this.brood.nextBeg=this.air.time+2.5)}tendNest(){const t=this.vigil;if(!t)return;t.last!==null&&this.note("I called into the valley. She did not answer."),this.vigil=null;const e=t.last===null?0:Math.max(0,gu-(t.elapsed-t.last));this.aloneAt=this.air.time+e,this.brood.nextBeg=this.aloneAt+12}listenForMate(t){const e=this.vigil;e&&(e.elapsed+=t,vu(e)&&this.tendNest())}signalId=null;heardBeg=[-100,-100];lastBeg=1;fedAt=-100;get hunter(){return this.site<=0?null:this.young.find(t=>t.hunting&&this.brood.sites[t.i]===this.site)??null}get departing(){const t=this.site;return t<0?null:this.young.find(e=>e.leaving!==null&&e.leaving<12&&this.brood.sites[e.i]===t)??null}get handover(){return this.carry&&Number.isFinite(this.serveAt)?Math.max(0,this.serveAt-this.air.time):null}resumeHandover(t){this.serveAt=this.air.time+t}get canPractice(){const t=this.brood.waitingAt(this.site);return!!this.carry&&this.carry!=="rabbit"&&!this.practice&&!this.encounters.alert&&this.site>0&&t>=0&&this.brood.young[t].age>=Ma&&this.brood.young[t].full<=.91&&!this.young[t].enRoute}get site(){return this.bird.perch?se.indexOf(this.bird.perch):-1}get signal(){const t=this.signalId;if(t===null)return null;if(t===-2&&this.courtship)return{child:-2,point:this.courtship.wingmate,perch:Ot,label:"A higher hoot"};if(t<0){const e=this.encounters.alert;return e?{child:-1,point:Ir(e),perch:Ot,label:Wr[e.kind]}:null}return this.brood.young[t].age>=he?null:{child:t,point:this.young[t],perch:se[this.brood.sites[t]],label:t?"Younger calling":"Elder calling"}}get watchingMeal(){return this.feeding||(this.air.time-this.fedAt<9||this.air.time-this.firstMeal<13.6)&&this.site===this.brood.servingSite}life=new W1;input=El();guide=null;listening=!1;selected=null;intent=.096;look=-.16;guided=!0;slow=!0;vision=!1;mark=null;miss=null;missAt=-100;focus=0;carry=null;meal=null;lastPerch=Ot;visits=new Set([Ot.name]);seen=new Set;entries=[];caught=0;nights=0;nightsFed=0;hunts=0;calls=0;flights=0;message="";messageTime=0;sound=()=>{};startle=0;call=0;recovery=0;ripple={x:0,z:0,at:-30};strikeTime=0;bestTime=0;answerAt=1/0;lastSelection=-100;lastCall=-100;get sinceCall(){return this.air.time-this.lastCall}serveAt=1/0;rand=Me(859);turnFromEdge=!1;nextWild=0;retryLanding=0;remainder=0;lastGuide=null;retryCount=0;pass={closest:1/0,rise:0,feet:!1};flushed=!1;spooked=!1;loudAt=-100;fixed=null;reflex=null;reflexAge=0;constructor(){this.bird.heading=1.435,this.note("First evening at the nest");for(const t of this.young)t.update(this,0)}get feeding(){return this.brood.serving>0&&!!this.brood.servingPrey&&this.site===this.brood.servingSite}get offering(){return this.feeding?this.brood.mealProgress:0}get home(){return this.bird.perch===Ot}get approaching(){return this.guide?.to.kind==="perch"?this.guide.to.point:null}get quarry(){return this.guide?.to.kind==="hunt"?this.guide.to.point:this.selected??this.mark}get tempo(){return 1-.6*this.focus}spot(t){return t.mode!=="hidden"&&At(this.bird,t)<9?t:t.sound}track(t){this.mark=t,this.pass.closest=1/0,this.flushed=this.spooked=!1}touchdown(){const t=this.bird;if(!t.flying||t.vy>-.25)return null;const e=Ao(t);let i=0;for(let r=0;r<4;r++)i=Math.max(0,(e.y-De(e.x+t.vx*i,e.z+t.vz*i))/-t.vy);if(i>7)return null;const n=e.x+t.vx*i,a=e.z+t.vz*i;return{x:n,y:De(n,a),z:a}}perchAt(t){this.abort(),this.track(null),this.bird.setDown(t,t),this.lastPerch=t,this.intent=t.angle,this.strikeTime=this.recovery=this.startle=this.messageTime=0,this.listening=!1,this.selected=null,this.signalId=null}attend(t){this.listening&&this.faceSound(t)}get available(){return this.life.heard(this.bird,this.air,this.bird.flying?this.bird.heading:this.intent)}get situation(){return this.vigil?"vigil":this.encounters.alert?"guard":this.courtship?.inFlight&&!this.courtship.settled?"air":this.home&&this.courtship?.found?"fork":this.home&&this.brood.attended?"nest":"valley"}utterance(t,e=this.air.time,i){switch(t){case"feeding":return this.brood.attended&&this.brood.hatched?this.voices.say("chitter","nest",e):void 0;case"call":case"answer":case"rival":case"alarm":case"beg":case"begHigh":case"pip":case"hatchling":return this.voices.say(t,i??this.situation,e,!i&&t==="call"?Math.max(0,(this.vigil?.attempts??this.calls)-1):void 0)}}emit(t,e=this.bird,i=1,n){this.sound({kind:t,x:e.x,y:e.y,z:e.z,volume:i,species:n,utterance:this.utterance(t)})}note(t){const e=Hr(this.bird.x,this.bird.z);this.entries.unshift({day:this.air.day,hour:this.air.hour,note:t,place:e}),this.entries.length=Math.min(56,this.entries.length)}say(t,e=ny){this.message=t,this.messageTime=e}rest(t=!1){if(this.tendNest(),this.bird.flying){this.say("Settle on a perch to wait");return}if(this.air.skipping){this.air.stop();return}if(this.encounters.alert){this.hints&&this.say("Wait until the young are safe");return}if(this.practice||this.carry&&Number.isFinite(this.serveAt)){this.say("The young are still feeding");return}if(this.courtship?.settled&&this.home){this.carry&&this.feed(),this.nest();return}const e=this.courtship?.firstNight;if(e&&!this.bird.perch&&!t){this.go(this.perchAhead());return}const i=os(this.air.hour),n=!t&&(e||i&&!this.brood.mature&&this.brood.satisfied);this.listen(!1),this.fedAt=this.firstMeal=this.dawnTime=-100,this.messageTime=0,this.brood.attended&&(this.brood.serving=0),this.air.advance(t||!i&&this.air.phase==="First light",n)}callOut(){const t=this.air,e=t.time,i=this.vigil;return e-this.lastCall<4.2||i&&i.last!==null&&i.elapsed-i.last<4.2?!1:(i&&(i.last=i.elapsed,i.attempts++),this.lastCall=e,this.calls++,this.emit("call"),this.courtship?(this.courtship.call(this),this.answerAt=this.courtship.firstNight?1/0:e+(this.home||this.courtship.inFlight?2.7:3.58)+this.rand()*.41):this.encounters.alert?.kind==="rival"||this.brood.clutch&&!this.brood.attended?this.answerAt=1/0:this.brood.attended?this.answerAt=e+2.65+this.rand()*.7:(!this.bird.flying||this.rand()<.63)&&(this.answerAt=e+4.7+this.rand()*2.5),!0)}listen(t=!this.listening){this.listening=t,t?this.pickSound():(this.selected=null,this.signalId=null)}audibleBirds(){const t=[];if(this.vigil)return t;this.encounters.alert&&t.push(-1),this.courtship?.chapter==="reply"&&!this.home&&t.push(-2);for(let e=0;e<2;e++)this.brood.young[e].age>=he||this.brood.startled[e]||(this.carry&&this.brood.sites.some(Boolean)||this.brood.sites[e]&&this.air.time-this.heardBeg[e]<25)&&t.push(e);return t}faceFamily(t){this.signalId=t,this.selected=null,this.lastSelection=this.air.time,this.align(),t>=0&&this.air.time-this.heardBeg[t]>3&&!this.young[t].enRoute&&!this.encounters.alert&&(this.beg(t),this.brood.nextBeg=Math.max(this.brood.nextBeg,this.air.time+5))}beg(t){const e=this.young[t],i=this.brood.young[t];this.lastBeg=t,e.calling=1.16,this.emit(t?"begHigh":"beg",e,.34+.63*(1-i.full)),this.heardBeg[t]=this.air.time}align(){const t=this.signal,e=this.bird;t&&!e.flying&&(this.intent=Gt(e,t.point),this.look=Math.atan2(t.point.y+.13-e.y,At(e,t.point)))}pickSound(){const t=this.audibleBirds();if(t[0]<0)return this.faceFamily(t[0]);if(this.carry&&t.length){const i=t.sort((n,a)=>this.brood.tonight[n]-this.brood.tonight[a]||this.brood.young[n].full-this.brood.young[a].full)[0];return this.faceFamily(i)}const e=this.available;if(!e.length&&t.length)return this.faceFamily(t[0]);this.faceSound(e[0]??null)}faceSound(t){this.signalId=null,this.selected=t,this.lastSelection=this.air.time;const e=this.bird;t&&!e.flying&&(this.intent=Gt(e,t.sound),this.look=Math.atan2(De(t.sound.x,t.sound.z)-e.y,At(e,t.sound)))}nextSound(t=1){if(!this.listening)this.listen(!0);else{const e=this.bird,i=this.available.sort((h,d)=>Gt(e,h.sound)-Gt(e,d.sound)),n=this.audibleBirds(),a=this.carry&&n.length?n:[...i,...n],r=this.selected??this.signalId,o=r===null?-1:a.indexOf(r),c=o<0?0:(o+t+a.length)%a.length,l=a[c];typeof l=="number"?this.faceFamily(l):this.faceSound(l??null)}}launch(t=this.intent,e){this.tendNest();const i=this.bird;i.flying||(this.serveAt=1/0,this.air.stop(),this.brood.serving=0,this.flights++,this.meal=null,i.launch(t,e),this.emit("takeoff"),this.intent=t,this.listening=!1,this.selected=null,this.signalId=null,this.messageTime=0)}abort(){this.guide=null,this.courtship&&(this.courtship.assisted=!1),this.turnFromEdge=!1,this.retryLanding=0,this.retryCount=0}direct(t){const e=this.bird;this.abort(),this.guide=new mr(t,e,this.air);const i=this.guide.point;e.flying||this.launch(this.crab(Gt(e,i)),t.kind==="hunt"?Math.atan2(i.y-e.y,At(e,i)):void 0),this.listen(!1)}crab(t){const e=this.air.wind;return t-Math.asin(j((e.x*Math.cos(t)+e.z*Math.sin(t))/6.41,-.71,.71))}pursue(t=this.selected??this.available[0]){const e=this.bird,i=t&&t.mode!=="hidden"&&this.air.time-t.heardAt<7.1?t:null;if(e.flying)this.abort(),this.listen(!1),this.strikeTime=1.48,i&&!this.mark&&this.track(i);else{const n=i?.sound;if(n){const a=Math.atan2(De(n.x,n.z)-e.y,At(e,n));this.launch(this.crab(Gt(e,n)),a)}else this.launch();this.track(i)}return!0}hunt(t=this.selected??this.available[0]){this.tendNest();const e=this.signal;return e?(this.listen(!1),e.child<0&&(this.home||this.encounters.alert?.kind==="rival")?this.callOut():this.go(e.perch),!0):this.canPractice?(this.feed(),!0):this.courtship?.ready&&!this.listening&&!this.carry?(this.courtship.takeWing(this,!0)||this.go(Ot),!0):this.courtship?.chapter==="reply"&&!this.home&&!this.listening&&!this.carry?(this.go(Ot),!0):this.carry?this.courtship&&!this.bird.flying?(this.feed(),!0):(this.say("Carrying a "+Oe[this.carry].name.toLowerCase()+" · Return to the nest or feed here"),!1):this.guide?.to.kind==="hunt"?(this.abort(),this.strikeTime=1.4,!1):this.guided?!t||t.mode==="hidden"||this.air.time-t.heardAt>7.1?(this.listen(!0),this.say("Listening for movement in the grass",2.6),!1):At(this.bird,t)<1.8&&!this.bird.flying?(this.say("Too close for a stoop"),!1):(this.hunts++,this.direct({kind:"hunt",point:t}),!0):this.pursue(t)}perchAhead(t=xa){const e=this.bird,i=e.flying?e.heading:this.intent;let n=null,a=1/0;for(const r of t){if(r===e.perch)continue;const o=Math.abs(Yt(Gt(e,r)-i)),c=Qe(e,r)*(.77+o*o*.66);c<a&&(a=c,n=r)}return n}go(t){if(this.tendNest(),t===this.bird.perch){this.carry&&(t===Ot||this.brood.waitingAt(this.site)>=0)?this.feed():this.say(t===Ot?"At the nest tree":t.name);return}if(t===this.approaching){this.abort(),this.say("Free flight",1.4);return}this.lastGuide=t,this.direct({kind:"perch",point:t})}offer(){if(!this.canPractice){this.feed();return}const t=this.brood.waitingAt(this.site);this.practice={site:this.site,child:t,kind:this.carry,time:0},this.carry=null,this.bird.load=0,this.serveAt=1/0,this.air.stop(),this.listen(!1),this.messageTime=0}foraged(t,e){this.brood.forage(t,e.species),this.emit("flutter",e,.59,e.species),this.life.take(e,this.air.time);const i="The "+Ye[t]+" owlet caught a "+Oe[e.species].name.toLowerCase()+" on its own";this.note(i),this.hints&&this.site===this.brood.sites[t]&&this.say(i,4.4)}practiceStep(t){const e=this.practice,i=e.time;if(e.time+=t,i<.7&&e.time>=.7&&this.emit("rustle",yn(e),.85,e.kind),i<xn&&e.time>=xn){this.brood.catches[e.child]++,this.brood.feed(e.kind,e.site),this.brood.serving=0,this.emit("flutter",yn(e),.7,e.kind);const n="The "+Ye[e.child]+" owlet caught a "+Oe[e.kind].name.toLowerCase();this.note(n),this.say(n,4.8)}e.time>=Ll&&(this.practice=null)}feed(){if(this.tendNest(),this.bird.flying){this.strikeTime=1.3;return}const t=this.site;if(this.practice)return;if(this.encounters.alert&&this.home){this.hints&&this.say("The young are keeping under cover");return}const e=this.brood.waitingAt(t);if(this.carry&&t>0&&e>=0&&this.young[e].enRoute){this.serveAt=this.air.time,this.hints&&this.say("Waiting for the owlet to land");return}if(!this.brood.mature&&(this.home&&(this.carry||this.brood.cache)||e>=0&&this.carry)){const i=this.carry;if(this.serveAt=1/0,!this.brood.feed(i,t)){this.say(e<0?"No young are feeding here":"This owlet is full");return}if(this.carry=null,this.bird.load=0,this.journey&&i&&(this.journey.full=j(this.journey.full+.54)),this.fedAt=this.air.time,this.brood.attended){i&&this.brood.served===1&&(this.firstMeal=this.air.time),this.emit("feeding",hi),this.note(i?"Delivered a "+Oe[i].name.toLowerCase()+" to my mate":"Shared food from the nest"),this.say(this.brood.hatched?"She is feeding the young":"Your mate has eaten");return}i&&this.brood.meals===1&&this.brood.recipient>=0&&(this.firstMeal=this.air.time),this.emit("feeding",t===0?hi:this.bird);const n=this.brood.recipient<0;i&&this.note((n?"Cached a ":"Delivered a ")+Oe[i].name.toLowerCase());const a=Ye.filter((r,o)=>!this.brood.fed[o]);if(n)this.say("Stored in the nest");else if(!os(this.air.hour))this.say("Feeding the young");else if(a.length)this.say("Feeding the young · "+(a.length>1?"Both need more tonight":"The "+a[0]+" needs more tonight"),4.6);else{const r=this.brood.loneDependent;this.say(r<0?"Both young fed tonight":"The "+Ye[r]+" owlet is fed for tonight")}}else if(this.carry){if(t>=0&&this.brood.sites.some((i,n)=>i===t&&this.brood.startled[n])){this.say("The young need a moment to settle");return}this.note("Fed on a "+Oe[this.carry].name.toLowerCase()),this.meal={kind:this.carry,start:this.air.time},this.journey?.eat(this.carry),this.carry=null,this.bird.load=0,this.bird.stamina=j(this.bird.stamina+.5),this.emit("feeding"),this.say("Resting after a meal")}else this.home&&this.brood.cache>0&&this.brood.mature?(this.brood.cache--,this.bird.stamina=j(this.bird.stamina+.27),this.emit("feeding"),this.say("Fed from the cache")):this.say(this.home?"The nest is empty of food":"No prey in your talons")}settle(t,e){const i=this.bird,n=-i.vy,a=this.guide?.to;this.bestTime=Math.max(this.bestTime,i.airTime),this.guide=null,this.strikeTime=0,this.turnFromEdge=!1,this.track(null),i.setDown(e,t),this.intent=i.heading,t?(this.retryCount=0,this.lastPerch=t,this.intent=t.angle,this.visits.has(t.name)||(this.visits.add(t.name),this.note("Perched at "+t.name.toLowerCase())),this.emit("bough"),this.say(t.name,1.8),this.carry&&!this.brood.mature&&(this.brood.attended&&this.home||this.brood.waitingAt(this.site)>=0)&&(this.serveAt=this.air.time+(this.canPractice?7:1.24))):(this.emit("grip",i,j(.44+n*.085,.45,1)),a?.kind==="hunt"&&!this.carry?this.say("The rustle has gone quiet"):a?.kind==="perch"&&this.retryCount<2&&(this.lastGuide=a.point,this.retryLanding=.89,this.retryCount++),n>5.6&&!this.carry&&(i.stamina=j(i.stamina-.092),this.startle=.31,this.say("Hard landing · Flare earlier")))}intercept(){const t=this.bird,e=Ao(t),i=De(t.x,t.z),n=this.guide?.to,a=t.feet>.46&&t.airTime>.31;if(a&&!this.carry&&e.y-i<1.1)for(const r of this.life.animals){if(r.mode==="hidden"||Math.abs(r.x-e.x)>1.2||Math.abs(r.z-e.z)>1.2)continue;const o=al(r.species);if(At(e,r)>o.side||e.y-r.y>o.above||e.y-r.y<-.067)continue;const c=Zi(r.x,r.z);this.life.take(r,this.air.time),this.carry=r.species,t.load=Oe[r.species].mass,n?.kind!=="hunt"&&this.hunts++,this.caught++,this.seen.add(r.species),this.emit("flutter",e,.46,r.species),this.note("Caught a "+Oe[r.species].name.toLowerCase()),this.settle(null,c),this.say(Oe[r.species].name+" in talons");return}if((a||t.flare>.51)&&t.airTime>.35)for(const r of xa){if(n?.kind==="perch"&&n.point!==r||At(e,r)>(r.kind==="post"?.374:.495))continue;const o=e.y-r.y;if(!(o<-.31||o>.25||t.speed>10.25)){this.settle(r,r);return}}if(t.y<i+.136||e.y<i+.009&&t.vy<.14&&t.airTime>.24){Fi(t.x,t.z)<-.02?(this.ripple={x:t.x,z:t.z,at:this.air.time},this.emit("splash",t),t.stamina=j(t.stamina-.089),this.air.wet=j(this.air.wet+.29),t.y=i+.236,t.gamma=.37,t.speed=Math.max(5.8,t.speed*.74),this.recovery=1.27):this.settle(null,Zi(t.x,t.z));return}for(const r of _a(t)){if(t.y>r.tip+.16||t.y<r.base-.2)continue;const o=At(r,t),c=r.radius+.142;if(o>=c)continue;const l=(t.x-r.x)/(o||1),h=(t.z-r.z)/(o||1);t.x=r.x+l*(c+.024),t.z=r.z+h*(c+.024);const d=$e(t.heading);if(d.x*l+d.z*h<.19){const u=d.x*h-d.z*l>0?1:-1;t.heading=Yt(Math.atan2(l,-h)+u*.91),t.bank*=.4,t.speed=Math.max(5.8,t.speed*.69),t.stamina=j(t.stamina-.042),this.recovery=.76,this.startle=.23,this.emit("scrape")}break}n?.kind==="hunt"&&this.guide&&(this.guide.age>14||this.guide.closest<3&&At(t,this.guide.point)>this.guide.closest+1.12)&&(this.guide=null,this.say("Missed · Listen for another rustle"),this.recovery=.84)}follow(){const t=this.mark,e=this.bird;if(!t)return;if(!e.flying||this.carry){this.track(null);return}const i=(l,h)=>{this.miss=l,this.missAt=this.air.time,this.say(h,4.4)},n=Oe[t.species].name.toLowerCase();if(t.mode==="hidden"){this.spooked||i("cover","The "+n+(this.flushed?" reached cover":" slipped under cover")),this.track(null);return}const a=At(e,t);if(!this.flushed&&(t.mode==="startle"||t.mode==="running")){this.flushed=!0;const l=this.air.time-this.loudAt<1.2;(a>5.5||l&&a>3)&&(this.spooked=!0,i("flushed",l?"Your wingbeats flushed the "+n+" · Glide in silence":"The "+n+" saw you coming"))}const r=Ao(e),o=this.pass,c=At(r,t);if(c<o.closest)o.closest=c,o.rise=r.y-t.y,o.feet=e.feet>.46;else if(o.closest<4.2&&c>o.closest+2.6){const l=al(t.species);o.rise>14||(o.rise>3?i("high","Far above it · Glide down to the grass"):o.feet?o.rise>l.above&&o.closest<l.side*1.6?i("high","Too high · Skim just above the grass"):i("wide","Just wide · Line up earlier"):i("late","Passed over it · Talons out before you arrive")),o.closest=1/0}a>120&&this.track(null)}concentrate(t){const e=this.bird;let i=null;const n=this.mark;if(n&&this.guided&&!this.guide&&e.flying&&!this.input.beat&&At(e,n)<5.4&&(this.strikeTime=.4),e.flying&&!this.guide&&!this.carry&&(this.input.feet||this.strikeTime>0)&&e.agl<12){const a=$e(e.heading),r=j(zo.ahead+(e.agl-3)*1.1,zo.ahead,14);let o=1/0;for(const c of this.life.animals){if(c.mode==="hidden")continue;const l=c.x-e.x,h=c.z-e.z,d=l*a.x+h*a.z;if(d<-.5||d>r)continue;const u=Math.abs(l*a.z-h*a.x);if(u>zo.side)continue;const f=d+u*2-(c===this.mark?4:0);f<o&&(o=f,i=c)}}this.fixed=i,this.focus=oe(this.focus,i&&this.slow?1:0,i?12:6,t)}instinct(t,e){const i=this.fixed,n=this.bird;if(!i||!this.guided||!e.feet){this.reflex=null;return}this.reflex?.to.point!==i&&(this.reflex=new mr({kind:"hunt",point:i},n,this.air),this.reflexAge=0),this.reflexAge+=t;const a=this.reflex.guide(t,n,this.air),r=sy*b(0,.3,this.reflexAge);return{bank:rt(e.bank*.935,a.bank,r),path:rt(-.102+e.pitch*.515-(e.tuck?.9:0),a.path,r),beat:e.beat,flare:Math.max(e.brake?1:0,a.flare*r),tuck:e.tuck&&!e.brake?1-r:0,feet:!0,speed:a.speed}}dawn(){this.dawnTime=this.air.time;const t=this.brood.loneDependent,e=this.brood.firstLight(++this.nights);if(this.brood.attended){e[0]&&this.nightsFed++;const n=this.pending==="hatch"?"The first chick has hatched":this.pending==="siblings"?"The second chick has hatched":e[0]?"Both parents cared for the owlets":"My mate waited for a delivery";this.note(n),this.pending&&(this.air.stop(),this.air.hour=5.52);return}if(e.every(Boolean)){this.nightsFed++;const n=t<0?"Both young were fed":"The "+Ye[t]+" owlet was fed";this.note(n+" through the night"),this.say("First light · "+n,4.6);return}const i=e.some(Boolean)?"The "+Ye[e.indexOf(!1)]+" owlet":"Both young";this.note(i+" went hungry through the night"),this.say("First light · "+i+" went hungry",4.6)}step(t){const e=this.air,i=this.bird,n=e.hour,a=this.brood.young,r=a.map(g=>ba(g.age)),o=!this.brood.mature;e.update(t,i);const c=(e.hour-n+24)%24;if(this.meal&&(i.flying||e.skipping||e.time-this.meal.start>=B1(this.meal.kind))&&(this.meal=null),this.listenForMate(t),this.brood.step(c,t,!this.vigil&&!this.encounters.alert&&!(this.carry&&this.home)),this.journey?.step(this,t,c,(g,m,x)=>this.emit(g,m,x)),!this.courtship&&!this.vigil&&e.time-this.aloneAt>5&&this.encounters.step(this,t,n,c,(g,m,x)=>this.emit(g,m,x)),qh(n,c,kl)&&(this.courtship?.firstNight?(this.answerAt=1/0,this.courtship.firstLight(this)):o&&this.dawn()),this.brood.attended||a.forEach((g,m)=>{for(let x=r[m]+1;x<=ba(g.age);x++)this.note("The "+Ye[m]+" owlet "+Ds[x].event),m===0&&Ds[x].name==="First flight"&&this.emit("fledge"),x===Ds.length-1&&this.say("The "+Ye[m]+" owlet has dispersed",6)}),o&&this.brood.mature&&this.note("Both young have dispersed"+(this.nights?" · Fed on "+this.nightsFed+" of "+this.nights+" nights":"")),!this.courtship&&qh(n,c,mu)){if(this.brood.dusk(),this.pending==="loss")this.answerAt=1/0,e.stop(),e.hour=19.9,this.listen(!1);else if(this.brood.attended)this.say("Dusk · Bring food to your mate",4.5);else if(!this.brood.satisfied){const g=Ye.filter((m,x)=>!this.brood.fed[x]);this.say("Dusk · Feed "+(g.length===2?"both young":"the "+g[0]+" owlet")+" before first light",5)}}if(this.messageTime=Math.max(0,this.messageTime-t),this.startle=Math.max(0,this.startle-t),this.strikeTime=Math.max(0,this.strikeTime-t),this.recovery=Math.max(0,this.recovery-t),this.retryLanding>0&&(this.retryLanding-=t,this.retryLanding<=0&&!i.flying&&this.lastGuide)){const g=this.retryCount;this.go(this.lastGuide),this.retryCount=g}this.practice&&this.practiceStep(t);for(const g of this.young){const m=g.phase,x=g.enRoute,y=g.leaving;g.update(this,t),y!==null&&y<0&&g.leaving!==null&&g.leaving>=0&&this.emit("twig",g,.72),g.visible&&!e.skipping&&(g.phase<m||x&&!g.enRoute)&&At(g,i)<30&&(x&&!g.enRoute?this.emit("twig",g,.56):g.beat>.4&&this.emit("youngWing",g,.55*g.beat))}if(e.time>=this.serveAt&&this.carry&&i.perch&&!this.encounters.alert){const g=this.brood.waitingAt(this.site);(g<0||!this.young[g].enRoute)&&this.feed()}e.time>this.answerAt&&(this.answerAt=1/0,this.courtship?this.courtship.answer(this,(g,m,x)=>this.emit(g,m,x)):this.brood.attended?(this.emit("answer",hi,.78),this.calls===1&&this.note("My mate answered from the nest")):this.brood.clutch||(this.emit("answer",se[4]),this.calls===1&&this.note("A higher call answered from the west"))),this.call=this.voices.pulse("call",e.time);const l=e.time-this.aloneAt;if(l>0&&l<3&&!e.skipping&&!this.brood.satisfied&&!this.encounters.alert&&(l>=.35&&l-t<.35&&this.beg(1),l>=2.51&&l-t<2.51&&this.beg(0)),!this.vigil&&e.time>this.brood.nextBeg&&!this.brood.mature&&!e.skipping&&!this.practice&&!this.encounters.alert)if(this.brood.attended)this.emit(this.brood.hatched?"hatchling":"pip",hi,this.brood.hatched?.88:.55),this.brood.nextBeg=e.time+6.4+this.rand()*10;else{const g=[1-this.lastBeg,this.lastBeg].find(m=>a[m].age<he&&!this.brood.startled[m]&&a[m].full<.81&&this.brood.tonight[m]<1&&!this.young[m].enRoute);g!==void 0&&this.beg(g),this.brood.nextBeg=e.time+(g===void 0?3.4:(this.brood.sites[g]?5.6:9.1)+this.rand()*7+a[g].full*9)}if(this.life.step(t,e,i,g=>{(!this.vigil&&e.time-this.aloneAt>3.5||this.listening||i.flying)&&this.emit("rustle",g,g.volume,g.species)}),i.beating>.3&&(this.loudAt=e.time),this.follow(),this.concentrate(t),this.listening&&e.time>this.nextWild){this.nextWild=e.time+.15;const g=this.selected;this.signal?this.align():!g||g.mode==="hidden"||e.time-g.heardAt>6.4||this.life.audibility(i,g,e)<.016?this.pickSound():e.time-this.lastSelection>2.7&&Math.abs(Yt(Gt(i,g.sound)-this.intent))>.87&&this.pickSound(),this.selected&&At(this.selected,i)<12.5&&this.seen.add(this.selected.species)}if(!i.flying){i.step(t,this.input,e);return}const h=Math.hypot(i.x,i.z),d=(i.x*i.vx+i.z*i.vz)/Math.max(1,h);h>ha-Math.max(10,.92*d)&&d>0&&!this.turnFromEdge?(this.guide=new mr({kind:"return",point:{x:0,z:0,y:j(i.y,14,38)}},i,e),this.turnFromEdge=!0,this.say("Turning back from the edge of the territory",2.48)):this.turnFromEdge&&(h<ha-17||h<ha-6&&d<-5)&&this.abort();const u=this.guide;u&&(u.retries>4||u.age>74)&&(this.say("Approach broken off"),this.abort());const f=Math.abs(this.input.bank)+Math.abs(this.input.pitch)>.14||this.input.tuck||this.input.brake||this.input.beat;if(this.guide&&!this.turnFromEdge&&f&&this.guide.age>.21){const g=this.guide.to;this.abort(),g.kind==="hunt"&&(this.track(g.point),this.say("You have the stoop · Talons out to strike",2.6))}const p=this.guide?this.input:{...this.input,feet:this.input.feet||this.strikeTime>0},v=this.guide?this.guide.guide(t,i,e):this.courtship?.guide(this,f)??this.instinct(t,p);if(v&&this.approaching===Ot&&this.courtship?.wingmate.flying){const g=rt(1.148,.672,b(20,36,At(i,Ot)));v.bank=j(v.bank,-g,g)}if(this.recovery>0||i.y>78){const g=this.recovery>0,m={bank:v?.bank??this.input.bank*.68,path:g?.34:-.23,beat:g,feet:!1,flare:0,tuck:0,speed:8};i.step(t,p,e,m)&&this.emit("flap")}else i.step(t,p,e,v)&&this.emit("flap");this.intercept(),i.flying&&(this.intent=i.heading)}advance(t){if(!this.pending){for(this.remainder+=t;this.remainder>=ko-1e-10;)if(this.step(ko),this.remainder-=ko,this.pending){this.remainder=0;break}}}}const Yh="nightfall.great-horned-owl.v1";function rl(s=!1){return{fast:!0,encounters:!0,mornings:!0,volume:.66,muted:!1,music:!0,hints:!0,markers:!0,guided:!0,reduced:s,invert:!1,readout:!1,focus:!0,coach:!0,quality:"auto",view:"follow"}}function $h(s,t){const e=s.bird,i=s.air;return JSON.stringify({format:"nightfall",version:1,prefs:t,site:(e.perch??s.lastPerch).name,ground:e.mode==="earth"?{x:e.x,z:e.z,heading:e.heading}:null,day:i.day,hour:i.hour,weather:i.weather,wet:i.wet,groundWet:i.groundWet,vision:s.vision,young:s.brood.young,tonight:s.brood.tonight,sites:s.brood.sites,catches:s.brood.catches,wildMeals:s.brood.wildMeals,startled:s.brood.startled,dawns:s.brood.dawns,clutch:s.brood.clutch??void 0,vigil:s.vigil??void 0,journey:s.journey?{chapter:s.journey.chapter,full:s.journey.full,meals:s.journey.meals,followed:s.journey.followed,led:s.journey.led,shown:s.journey.shown,untilCrows:Math.max(0,s.journey.nextAttack-i.time)}:void 0,watch:s.encounters.last,incident:s.encounters.active,practice:s.practice,handover:s.handover,nights:s.nights,nightsFed:s.nightsFed,cache:s.brood.cache,served:s.brood.served,meals:s.brood.meals,stamina:e.stamina,high:e.high,travel:e.travel,bestTime:s.bestTime,caught:s.caught,hunts:s.hunts,calls:s.calls,flights:s.flights,carry:s.carry,visits:[...s.visits],seen:[...s.seen],entries:s.entries})}function Be(){throw new Error("Choose an intact Noctua field record.")}function de(s,t=0,e=1e12){return(typeof s!="number"||!Number.isFinite(s)||s<t||s>e)&&Be(),s}function Qi(s,t){return(typeof s!="string"||!t.includes(s))&&Be(),s}function Kh(s,t=180){return(typeof s!="string"||s.length>t)&&Be(),s}function Qn(s,t){return(!Array.isArray(s)||s.length!==2)&&Be(),s.map(t)}function Ei(s,t=1e12){const e=de(s,0,t);return Number.isInteger(e)||Be(),e}function sa(s,t){return typeof s=="boolean"?s:t}function ol(s){s.length>128e3&&Be();const t=JSON.parse(s);(!t||t.format!=="nightfall"||t.version!==1||typeof t.prefs!="object"||!t.prefs)&&Be();const e=new _n,i=e.air,n=e.bird,a=t.prefs,r=rl();for(const l of["fast","mornings","encounters","hints","markers","guided","muted","music","reduced","invert","readout","focus","coach"])r[l]=sa(a[l],r[l]);r.quality=Qi(a.quality,["auto","high","balanced","low"]),r.view=Qi(a.view,["eyes","wide","follow"]),r.volume=de(a.volume,0,1),e.guided=r.guided,e.hints=r.hints,e.brood.fast=r.fast,e.encounters.enabled=r.encounters,e.vision=sa(t.vision,!1);const o=xa.find(l=>l.name===t.site);if(o||Be(),e.lastPerch=o,t.ground){const l=Zi(de(t.ground.x,-300,300),de(t.ground.z,-300,300));(l.y<=0||Math.hypot(l.x,l.z)>250)&&Be(),n.setDown(l,null),n.heading=de(t.ground.heading,-10,10),e.intent=n.heading}else n.setDown(o,o),e.intent=o===Ot?.096:o.angle,n.heading=o===Ot?1.435:o.angle;i.day=Math.floor(de(t.day,1)),i.hour=de(t.hour,0,24),i.wet=de(t.wet,0,1),i.groundWet=de(t.groundWet??0,0,1),i.weather=Qi(t.weather,yr),i.update(0,n),n.stamina=de(t.stamina,0,1),n.high=de(t.high),n.travel=de(t.travel);for(const l of["caught","hunts","flights","bestTime"])e[l]=de(t[l]);if(e.calls=Ei(t.calls),(!Array.isArray(t.young)||t.young.length!==2)&&Be(),e.brood.young=t.young.map(l=>({age:de(l.age,0,he),full:de(l.full,0,1),feeds:Math.floor(de(l.feeds)),behind:de(l.behind??0),strength:de(l.strength??1,0,1)})),t.tonight===void 0?e.brood.dusk():!Array.isArray(t.tonight)||t.tonight.length!==2?Be():e.brood.tonight=t.tonight.map(l=>de(l,0,1)),e.nights=Math.floor(de(t.nights??0)),e.nightsFed=Math.floor(de(t.nightsFed??0,0,e.nights)),t.clutch!==void 0){const{hatched:l,aloneSince:h,pending:d}=t.clutch,u=e.brood.clutch={hatched:Ei(l,2),aloneSince:h===null?null:Ei(h,e.nights),pending:d===null?null:Qi(d,Z1)};(u.hatched!==Math.min(2,e.nights)||u.aloneSince!==null&&(u.aloneSince<4||u.pending!==null)||u.pending==="opening"&&e.nights!==0||u.pending==="hatch"&&e.nights!==1||u.pending==="siblings"&&e.nights!==2||u.pending==="loss"&&e.brood.young[1].age<16||u.aloneSince===null&&e.brood.young.some(f=>f.age>=30))&&Be()}if(t.vigil!==void 0){const l=e.brood.clutch;(!l||l.aloneSince!==e.nights||l.pending||t.incident||t.practice||!t.vigil)&&Be();const h=de(t.vigil.elapsed,0),d=t.vigil.last===null?null:de(t.vigil.last,0,h),u=Ei(t.vigil.attempts??+(d!==null),e.calls),f={elapsed:h,last:d,attempts:u,sawCaption:sa(t.vigil.sawCaption,!1)};(d!==null!=u>0||vu(f))&&Be(),e.vigil=f}if(t.journey!==void 0){const l=e.journey=new Gd,h=t.journey;l.chapter=Qi(h.chapter,V1),l.full=de(h.full,0,1),l.meals=Ei(h.meals),l.followed=de(h.followed,0,7.5),l.led=de(h.led,0,8.5),l.shown=sa(h.shown,!1),l.nextAttack=de(h.untilCrows,0,150),l.nextCall=4,e.brood.empty=!e.brood.clutch,(e.brood.empty?e.nights||e.brood.young.some(d=>d.age>0)||t.incident||t.practice||t.handover||t.served||t.cache||t.sites?.some(Boolean):l.chapter!=="paired")&&Be(),(l.chapter!=="solitary"&&!l.meals||l.chapter==="paired"&&l.led<8.5||l.chapter==="lead"&&l.followed<7.5)&&Be()}if(t.sites!==void 0){const l=Qn(t.sites,h=>Ei(h));l[0]&&l[0]===l[1]&&Be(),l.forEach((h,d)=>{h&&(!Qo.includes(h)||e.brood.young[d].age<Rl||e.brood.attended)&&Be()}),e.brood.sites=l}if(t.catches!==void 0&&(e.brood.catches=Qn(t.catches,l=>Ei(l))),t.wildMeals!==void 0&&(e.brood.wildMeals=Qn(t.wildMeals,l=>Ei(l))),t.startled!==void 0&&(e.brood.startled=Qn(t.startled,l=>de(l,0,22))),t.dawns!==void 0){(!Array.isArray(t.dawns)||t.dawns.length>160)&&Be();let l=0;e.brood.dawns=t.dawns.map(h=>{const d=Ei(h.night,e.nights);return d<=l&&Be(),l=d,{night:d,...h.hatched===void 0?{}:{hatched:Ei(h.hatched,2)},ages:Qn(h.ages,u=>de(u,0,he)),strength:Qn(h.strength,u=>de(u,0,1)),fed:Qn(h.fed,u=>typeof u=="boolean"?u:Be())}})}if(e.encounters.last=Ei(t.watch??0,e.nights+1),t.incident!=null&&r.encounters){const l=t.incident;e.encounters.active={kind:Qi(l.kind,J1),child:Ei(l.child,1),time:de(l.time,0,90),guard:de(l.guard,0,14),escape:de(l.escape,0,6.5),safe:sa(l.safe,!1)}}if(t.practice!=null){const l=t.practice,h=Ei(l.child,1),d=Ei(l.site);(!d||d!==e.brood.sites[h]||e.brood.young[h].age<Ma)&&Be(),e.practice={site:d,child:h,kind:Qi(l.kind,["vole","mouse"]),time:de(l.time,0,Ll)}}e.young=[new is(0),new is(1)];for(const l of e.young)l.update(e,0);for(const l of["cache","served","meals"])e.brood[l]=Math.floor(de(t[l]));(!Array.isArray(t.visits)||!Array.isArray(t.seen)||!Array.isArray(t.entries)||t.entries.length>56)&&Be();const c=Object.keys(Oe);return t.carry!==null&&(e.carry=Qi(t.carry,c),n.load=Oe[e.carry].mass,t.handover!=null&&((!n.perch||e.site<0||e.practice)&&Be(),e.resumeHandover(de(t.handover,0,7.01)))),e.visits=new Set(t.visits.map(l=>Qi(l,xa.map(h=>h.name)))),e.seen=new Set(t.seen.map(l=>Qi(l,c))),e.entries=t.entries.map(l=>({day:Math.round(de(l.day,1)),hour:de(l.hour,0,24),place:Kh(l.place,52),note:Kh(l.note)})),{world:e,prefs:r}}class xu{constructor(t,e=!1,i=!1){this.initial=t,this.testBuild=e,this.firstFlight=i}initial;testBuild;firstFlight;get key(){return this.testBuild?Yh+".test":Yh}get preview(){return this.firstFlight||this.initial!==void 0}local=!0;unreadable=!1;load(t=!1){if(this.firstFlight)return this.local=!1,{world:_n.solo(),prefs:rl(t)};if(this.initial!==void 0){this.local=!1;const i=ol(this.initial);return i.prefs.reduced=t,i}let e;try{e=localStorage.getItem(this.key)}catch{this.local=!1}if(e)try{return ol(e)}catch{this.unreadable=!0}return{world:_n.solo(),prefs:rl(t)}}store(t,e,i=!1){if(this.preview||this.unreadable&&!i)return!1;try{return localStorage.setItem(this.key,$h(t,e)),this.local=!0,this.unreadable=!1,!0}catch{return this.local=!1,!1}}download(t,e){const i=document.createElement("a"),n=URL.createObjectURL(new Blob([$h(t,e)],{type:"application/json"}));i.href=n,i.download="Noctua-day-"+t.air.day+".json",i.click(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}}const ay={bond:[[0,38,8.6,.042,-.19,!0],[.7,57,6.8,.052,.23],[1.73,62,6.2,.044,-.26],[2.31,52,6.5,.022,.3,!0],[3.62,64,5.5,.033,.21],[4.08,45,6.55,.026,-.34,!0],[5.92,59,5.72,.042,-.19],[7.91,54,5.42,.036,.18],[8.2,62,6.4,.024,-.15]],family:[[0,45,4.62,.021,-.21,!0],[.33,62,3.7,.028,-.2],[1.26,64,4.65,.02,.18],[2.49,57,4.13,.025,0]],fledge:[[0,38,5.6,.033,-.2,!0],[.58,57,4,.034,.2],[1.28,62,4.2,.037,-.21],[2.71,66,5.2,.029,.23],[3.64,69,4.6,.019,-.17]]};function yu(s,t,e,i){const n=s.currentTime+.035;for(const[a,r,o,c,l,h]of ay[e]){const d=s.createStereoPanner();d.pan.value=l,d.connect(t);const u=440*2**((r-69)/12),f=n+a,p=h?[.84,.43,.24,.121,.06,.043,.029]:[1,.34,.139,.071,.03,.017];for(const v of[-1,1])p.forEach((g,m)=>{const x=f+.003*(v+1)+m*66e-5,y=m+1,M=o/(1+m*(h?.034:.51)),w=s.createOscillator(),T=s.createGain(),_=u*y*(1+17e-5*m*m)*(1+v*(h?.0023:83e-5));if(w.frequency.setValueAtTime(_*(h?.993:1.004),x),w.frequency.exponentialRampToValueAtTime(_,x+(h?.49:.06)),h)for(let E=1;E<M-.4;E+=.172)w.frequency.linearRampToValueAtTime(_*(1+.0015*Math.sin(27*E+m*.18)),x+E);const S=g*c*i*.56,L=h?M*.28:.012+.007*m;T.gain.setValueAtTime(0,x),T.gain.linearRampToValueAtTime(S,x+L),h?T.gain.linearRampToValueAtTime(.77*S,x+M*.59):T.gain.exponentialRampToValueAtTime(.31*S,x+M*.24),T.gain.exponentialRampToValueAtTime(2e-6,x+M),w.connect(T),T.connect(d),w.start(x),w.stop(x+M+.003)})}}function ry(s){const t=s.courtship;return!t?.inFlight||!t.wingmate.flying||s.carry||s.vigil||!s.bird.flying&&!s.home?0:b(43,14,Qe(s.bird,t.wingmate))}class oy{performance;since=-1/0;together=-1/0;answering=-1/0;leading=-1/0;clip;loading=!1;async prepare(t,e){this.loading=!0;try{const i=await fetch(e),n=await t.decodeAudioData(await i.arrayBuffer());if(n.duration<96.5||n.numberOfChannels!==2)throw Error("Incomplete river score");this.clip=n}catch{this.clip=null}finally{this.loading=!1}}call(t){this.answering=Math.max(this.answering,t)}lead(t){this.leading=t}cut(t){this.performance?.source?.stop(t+.24),this.performance=void 0,this.since=this.together=this.answering=this.leading=-1/0}update(t,e,i,n,a){const r=t.currentTime,o=i.courtship;o?.found&&n&&!this.loading&&this.clip===void 0&&this.prepare(t,a());const c=ry(i);if(c>0)this.since===-1/0&&(this.since=r),this.together=r;else if(r-this.together>4.5)return this.since!==-1/0&&this.cut(r),!o&&!this.loading&&(this.clip=void 0),0;if(!this.performance){if(!n||this.clip===void 0||!c)return 0;const f=t.createGain();if(f.gain.value=0,f.connect(e),this.performance={gain:f,next:r},this.clip){const p=t.createBufferSource();p.buffer=this.clip,p.loop=!0,p.loopStart=(this.clip.duration-96)*.5,p.loopEnd=p.loopStart+96,p.connect(f),p.start(r,p.loopStart+(r-this.since)%96),this.performance.source=p}}const l=this.performance;!l.source&&r>=l.next&&c&&(yu(t,l.gain,"bond",1),l.next=r+10.87);const h=r<this.answering,d=.106*b(0,1.54,r-this.leading)*b(10.6,6.13,r-this.leading),u=(o?.chapter==="follow"?.67:.74)+d;return l.gain.gain.setTargetAtTime(c*u*(h?.57:i.listening?.36:1),r,h?.069:c?.37:.72),n?c*b(0,1.26,r-this.since):0}}const ly=["call","reply","voices","caw","crickets","shower","stream"],cy=()=>va("river-flight.mp3"),Ai=(s,t,e,i=.15)=>s.setTargetAtTime(t,e,i);function hy(s,t){const e=Math.floor(t.sampleRate*.64),i=s.createBuffer(1,t.length-e,t.sampleRate),n=t.getChannelData(0),a=i.getChannelData(0);a.set(n.subarray(e));for(let r=0;r<e;r++){const o=r/e*Math.PI/2;a[a.length-e+r]=n[a.length+r]*Math.cos(o)+n[r]*Math.sin(o)}return i}class dy{ctx=null;bus;events;score;flight=new oy;hush=-100;wet;sounds=new Map;beds=new Map;noise;random=Me(4155);quiet=!1;ready=Promise.resolve();unlocked=!1;angle=0;ear=0;last=0;next=0;decay=0;get available(){return!this.unlocked||!!this.ctx}get active(){return this.ctx?.state==="running"}async load(){const t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain();e.gain.value=0,this.cut();const i=t.createDynamicsCompressor();i.threshold.value=-11,i.ratio.value=5,i.knee.value=16,i.attack.value=.005,i.release.value=.148,e.connect(i),i.connect(t.destination);const n=t.createBuffer(2,t.sampleRate*.76,t.sampleRate);for(let c=0;c<2;c++){const l=n.getChannelData(c);for(let h=0;h<l.length;h++){const d=h/t.sampleRate;l[h]=d<.042?0:(this.random()-.5)*Math.exp(-8.4*d)}}const a=this.wet=t.createConvolver();a.buffer=n;const r=t.createGain();r.gain.value=.22,a.connect(r),r.connect(e),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);const o=this.noise.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=this.random()*2-1;this.loop("air",this.noise,134,"lowpass"),this.loop("branches",this.noise,1190,"bandpass"),await Promise.all(ly.map(async c=>{try{const h=await(await fetch(va(c+".mp3"))).arrayBuffer(),d=await t.decodeAudioData(h);if(this.sounds.set(c,d),c==="crickets"||c==="shower"||c==="stream"){const u=hy(t,d);this.loop(c,u,13500,"lowpass"),c!=="stream"&&this.loop(c+"R",u,11400,"lowpass",.963,1.86)}}catch{}}))}activate(){this.unlocked||(this.unlocked=!0,this.ready=this.load().catch(()=>{this.ctx=null})),this.ctx&&!this.active&&this.ctx.resume().catch(()=>{})}cut(){const t=this.ctx;t&&(this.events&&this.events.gain.setTargetAtTime(0,t.currentTime,.026),this.events=t.createGain(),this.events.connect(this.bus),this.score=t.createGain(),this.score.gain.value=0,this.score.connect(this.events),this.flight.cut(t.currentTime),this.hush=-100,this.last=-1)}pause(t){this.quiet=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.activate())}loop(t,e,i,n,a=1,r=0){const o=this.ctx,c=o.createBufferSource(),l=o.createStereoPanner(),h=o.createGain(),d=o.createBiquadFilter();c.buffer=e,c.loop=!0,c.playbackRate.value=a,d.frequency.value=i,d.type=n,d.Q.value=.53,h.gain.value=0,c.connect(d),d.connect(l),l.connect(h),h.connect(this.bus),c.start(0,r),this.beds.set(t,{pan:l,gain:h,filter:d,source:c})}layer(t,e,i=0,n){const a=this.beds.get(t);if(!a)return;const r=this.ctx.currentTime,o=r-this.hush;Ai(a.gain.gain,e*(.067+.933*b(2.2,6.1,o)),r,o<.31?.043:.29),Ai(a.pan.pan,i,r),n&&Ai(a.filter.frequency,n,r,.23)}spatial(t,e){const i=this.ctx;if(!i.listener.positionX)return e;const n=i.createPanner();return n.panningModel="HRTF",n.rolloffFactor=0,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.events),n}update(t,e,i,n){if(this.quiet||!this.ctx)return;const a=this.ctx.currentTime;if(a-this.last<.027)return;this.last=a;const r=t.air,o=t.bird;this.angle=i,this.ear=t.listening?1:0;const c=this.ctx.listener;if(c.positionX){const M=Math.sin(i),w=-Math.cos(i),T=Math.cos(n),_=Math.sin(n);Ai(c.positionX,o.x,a,.017),Ai(c.positionY,o.y+.12,a,.017),Ai(c.positionZ,o.z,a,.017),Ai(c.forwardX,M*T,a,.017),Ai(c.forwardY,_,a,.017),Ai(c.forwardZ,w*T,a,.017),Ai(c.upX,-M*_,a,.017),Ai(c.upY,T,a,.017),Ai(c.upZ,-w*_,a,.017)}const l=o.speed,h=b(4,19,l),d=b(0,7,r.windSpeed),u=zi(o.x,o.z),f=1-b(1,37,Math.hypot(u,o.agl*.86)),p=Math.tanh((bl(o.z)-o.x)*.51),v=t.vigil?1:1-b(2.65,7.1,t.air.time-t.aloneAt),g=Math.max(this.ear*.62,.48*v),m=(1-g)*(1-.51*r.rain),x=(.09+.82*Math.max(r.night,r.dusk))*m*(1-.87*v);Ai(this.bus.gain,e.muted?0:e.volume,a,.046),Ai(this.score.gain,e.music?1.18:0,a,.06);const y=1-.22*this.flight.update(this.ctx,this.score,t,e.music&&!e.muted,cy);if(this.layer("air",(.038+.132*d+.41*h)*(1-g)*y,Math.sin(r.windFrom-i)*.29,146+205*h+83*d),this.layer("branches",(.009+.023*d+.038*h)*(1-g)*y,-.13,470+750*d+1950*h),this.layer("crickets",.235*x,-.66),this.layer("cricketsR",.185*x,.72),this.layer("stream",.394*f*(1-g),.74*Math.cos(i)*p,1400+6900*f),this.layer("shower",r.rain*.46*(1-g*.78),-.69),this.layer("showerR",r.rain*.52*(1-g*.78),.64),v===0&&a-this.hush>13.2&&a>this.next&&r.night<.76&&r.rain<.35){const M=this.random()*1.7-.85,w=2350+this.random()*1750;for(let T=0;T<3+this.random()*2;T++)this.whistle(w+this.random()*166,w*(.814+this.random()*.39),.084,.0061*m,M,.18*T);this.next=a+4+this.random()*11}}emit(t,e){if(!this.ctx||this.quiet)return;const i=Qe(e.bird,t),n=Math.sin(Gt(e.bird,t)-this.angle),a=t.volume,r=this.random,o=t.utterance;switch(t.kind){case"bond":this.flight.lead(this.ctx.currentTime);break;case"family":case"fledge":yu(this.ctx,this.score,t.kind,a);break;case"pip":case"hatchling":{if(!o)break;const c=t.kind==="pip",l=a*o.level*2.31*b(24,1,i);if(l<.001)break;const h=(c?1870:2470)*(.92+r()*.17),d=this.spatial(t,n);for(const[u,f,p]of o.notes){const v=u/(100*o.rate),g=(f-u)/(100*o.rate),m=h*(1+v*.17)*(.976+r()*.071),x=l*p;this.chirp(m,g,x*(c?.011:.018),d,v,c),this.air(m*.92,g*.94,x*(c?.033:.086),d,v+.009,4.4)}break}case"shell":for(let c=0,l=1+Math.floor(a*4+r()*1.81);c<l;c++){const h=c*c*(.007+.007*r()),d=a/(1+c*.38);this.air(2150+r()*3120,.029+r()*.047,d*.423,-.15,h,2.1),this.air(693+r()*420,.043+r()*.023,d*.133,-.18,h+.006,1.4)}break;case"report":{this.hush=this.ctx.currentTime;for(const[c,l,h]of[[0,1,.19],[.187,.24,-.42],[.493,.136,.6],[.803,.065,-.32]])this.air(119,.48+c,1.54*a*l,h,c,.83),this.air(581,.19+c,.91*l*a,h,c,.97),this.air(2649,.062+c,.68*a*l,h,c,1.1),this.whistle(84,37,.57+c,.199*a*l,h,c);break}case"call":case"answer":{const c=t.kind==="answer";o&&this.flight.call(this.ctx.currentTime+o.seconds/o.rate+(c?i/343:0));const l=a*(c?.324*(.22+.78*b(218,24,i)):e.vigil?.46:.687),h=c?this.spatial(t,n*.78):0;o&&this.sing(o,l,h,c?i/343:0);break}case"rustle":{const c=Oe[t.species].earshot*(1-.34*e.air.rain),l=b(1.18,.06,i/c)*a;if(!l)break;const h=Gt(e.bird,t)-this.angle,d=l*(.18+this.ear*.76)*(.71+.29*Math.cos(h)),u=this.spatial(t,n*.94);for(let f=0;f<4;f++){const p=i/343+f*.041+r()*.029;this.air(1110+r()*2980,.044+r()*.069,(.13+r()*.36)*d,u,p,1.7)}this.air(379,.18,d*.37,u,i/343+.01,1.2);break}case"beg":case"begHigh":{const c=t.kind==="begHigh",l=this.spatial(t,n),h=a*(.44+.56*b(124,1,i))*b(314,190,i)*(1-.31*e.air.rain)*(1+.36*this.ear),d=e.brood.young[c?1:0].age,u=(c?2650:2320)*(1-.11*b(27,91,d))*(.967+r()*.066);if(o)for(const[f,p,v]of o.notes)this.begging(u*(1-.116*f/100)*(.967+.071*r()),(p-f)/(100*o.rate),h*v*o.level,l,i/343+f/(100*o.rate));break}case"youngWing":case"twig":{const c=a*b(23,0,i);if(c<.003)break;const l=this.spatial(t,n);t.kind==="twig"?(this.air(340,.17,c*.43,l,i/343,2.2),this.air(2390,.095,c*.13,l,i/343+.052,1.4)):(this.air(341+r()*91,.194,c*.21,l,i/343,.71),this.air(1280+r()*430,.101,c*.039,l,i/343+.051,1.44));break}case"claws":{const c=this.spatial(t,n),l=a*b(68,0,i);for(let h=0;h<5;h++){const d=(h<3?h*.094:.62+(h-3)*.09)+r()*.041+i/343;this.air(417+r()*85,.163,l*.43,c,d,1.67),this.air(2260,.097,l*.21,c,d+.011,2.7)}break}case"alarm":{const c=this.spatial(t,n),l=a*(.42+.58*b(164,0,i)),h=i/343,d=.55+.47*r();this.air(2580+760*r(),d,l*.215,c,h,2.13),this.air(1610+160*r(),.66*d,l*.098,c,.17+h,3.7),o&&o.name!=="sharp"&&this.sing(o,l*.44,c,h);let u=.17+r()*.24;for(let f=0,p=1+Math.floor(r()*3);f<p;f++){const v=u+.078+.056*r();for(const g of[u,v])this.air(1510+r()*920,.044+r()*.028,l*(.52+.28*r()),c,g+h,2.47),this.air(617+r()*124,.065,l*.486,c,g+.014+h,3.4);u=v+.096+.243*r()}break}case"rival":case"caw":{const c=this.spatial(t,n),l=t.kind==="rival",h=a*(l?.82:.59)*(.43+.57*b(174,3,i));if(l&&o)this.sing(o,h,c,i/343);else if(!l){const d=this.events;this.ready.then(()=>{if(this.events!==d)return;const u=.867+r()*.23,f=this.sounds.get("caw");if(f)this.sample(f,0,f.duration,u,h,c,i/343);else for(const p of[0,.42,.79])this.air(1287,.35,h*.48,c,p+i/343,6)})}break}case"flap":if(this.ctx.currentTime<this.decay)break;this.decay=this.ctx.currentTime+.14;for(const c of[-.58,.58])this.air(287+r()*48,.178,.108*a,c,.022*r(),.9);break;case"takeoff":this.air(420,.21,.185,0,.01,1.34),this.air(1277,.08,.046,-.16,0,1.1);break;case"splash":for(let c=0;c<7;c++)this.air(880+r()*2811,.37,.15*a,r()-.5,r()*.13,.79);break;case"feeding":case"flutter":o&&this.chitter(o,a*b(26,2,i),this.spatial(t,n));for(let c=0;c<6;c++)this.air(1290+r()*1320,.097,.071*a,n,r()*.51,1.16);break;case"scrape":case"grip":case"bough":this.air(147,.174,a*.56,0,0,1.45);for(let c=0;c<5;c++)this.air(530+r()*1800,.11,.11*a,r()*.47-.21,r()*.083,.88);t.kind==="bough"&&this.air(376,.47,.06,0,.05,5.4);break}}route(t,e,i){if(typeof e!="number"){t.connect(e),i&&e.connect(this.wet);return}const n=this.ctx.createStereoPanner();n.pan.value=j(e,-1,1),t.connect(n),n.connect(this.events),i&&n.connect(this.wet)}chitter(t,e,i){const n=this.sounds.get("reply");for(const[a,[r,o,c]]of t.notes.entries()){const l=r/(100*t.rate),h=(o-r)/(100*t.rate),d=e*t.level*c,u=.89+this.random()*.068;n?this.sample(n,[.497,.142,.681][a%3],h*u,u,.116*d,i,l):this.whistle(342*u,251,h,.013*d,i,l),this.air(842+this.random()*126,h,.029*d,i,l,2.6)}}sing(t,e,i,n){const a=this.events,r=this.ctx.currentTime+n;this.ready.then(()=>{if(!this.ctx||this.events!==a)return;const o=this.ctx.currentTime,c=Math.max(0,o-r);if(c>=t.seconds/t.rate)return;const l=e*t.level,h=t.clip&&this.sounds.get(t.clip);if(h){this.sample(h,t.offset+c*t.rate,t.seconds-c*t.rate,t.rate,l,i,Math.max(0,r-o));return}for(const[d,u,f]of t.notes){const p=r-o+d/(100*t.rate),v=(u-d)/(100*t.rate);if(p+v<.023)continue;const g=(t.seconds<1.1?446:334)*t.rate;this.whistle(g,g*.903,Math.min(v,v+p),l*f*.18,i,Math.max(0,p))}})}sample(t,e,i,n,a,r,o){if(!this.ctx||a<.001||i<.012)return;const c=this.ctx,l=c.createBufferSource(),h=c.createGain(),d=c.currentTime+o;l.buffer=t,l.playbackRate.value=n,h.gain.setValueAtTime(0,d),h.gain.linearRampToValueAtTime(a,d+Math.min(.009,i/n*.25)),h.gain.setValueAtTime(a,d+Math.max(i/n*.6,i/n-.019)),h.gain.linearRampToValueAtTime(0,d+i/n),l.connect(h),this.route(h,r,!0),l.start(d,e),l.stop(d+i/n)}chirp(t,e,i,n,a,r){const o=this.ctx,c=o.currentTime+a,l=new Float32Array(37),h=.061+.17*this.random(),d=.69+.27*this.random(),u=this.random()*6.28,f=.18+.24*this.random();for(let g=0;g<l.length;g++){const m=g/(l.length-1);l[g]=t*((.89+h*b(0,f,m))*(1-(1-d)*b(.45,1,m))+.017*Math.sin(19*m+u)+.009*Math.sin(52*m+.81*u))}const p=this.envelope(c,e,i,n,!0),v=r?[1,.031]:[1,.12];for(let g=0;g<2;g++){const m=o.createOscillator(),x=o.createGain();x.gain.value=v[g],m.frequency.setValueCurveAtTime(l.map(y=>y*(g?2.017:1)),c,e),m.connect(x).connect(p),m.start(c),m.stop(c+e)}}envelope(t,e,i,n,a=!1){const r=this.ctx.createGain();return r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(i,t+e*.19),r.gain.exponentialRampToValueAtTime(1e-5,t+e),this.route(r,n,a),r}air(t,e,i,n,a,r){if(i<1e-4)return;const o=this.ctx,c=o.currentTime+a,l=o.createBiquadFilter(),h=o.createBufferSource();l.type="bandpass",l.frequency.value=t,l.Q.value=r,h.buffer=this.noise,h.connect(l),l.connect(this.envelope(c,e,i,n)),h.start(c,this.random()*2.18,e)}begging(t,e,i,n,a){if(i<.001)return;const r=this.ctx,o=r.currentTime+a,c=r.createBufferSource(),l=r.createGain();c.buffer=this.noise;const h=new Float32Array(70);for(let d=0;d<h.length;d++){const u=d/(h.length-1);h[d]=i*.309*b(0,.25,u)*(1-b(.66,1,u))*(.76+.17*this.random()+.092*Math.sin(57*u))}l.gain.setValueCurveAtTime(h,o,e),this.route(l,n,!0);for(const[d,u,f]of[[1,7.4,1],[1.282,6.1,.83],[1.56,3.2,.29]]){const p=r.createBiquadFilter(),v=r.createGain();p.type="bandpass",p.Q.value=u,p.frequency.setValueAtTime(t*d*.835,o),p.frequency.linearRampToValueAtTime(t*d,o+e*.3),p.frequency.linearRampToValueAtTime(t*d*(1.02+this.random()*.055),o+e*.64),p.frequency.exponentialRampToValueAtTime(t*d*.78,o+e),v.gain.value=f,c.connect(p).connect(v).connect(l)}c.start(o,this.random()*2.17,e),this.whistle(t*.88,t*.96,e*.74,i*.017,n,a+.03)}whistle(t,e,i,n,a,r){if(n<1e-4)return;const o=this.ctx,c=o.currentTime+r,l=o.createOscillator();l.frequency.setValueAtTime(t,c),l.frequency.linearRampToValueAtTime(t*1.052,c+i*.3),l.frequency.exponentialRampToValueAtTime(e,c+i),l.connect(this.envelope(c,i,n,a,!0)),l.start(c),l.stop(c+i)}}const cr={KeyZ:"watch",KeyL:"listen",KeyF:"hunt",KeyH:"call",KeyN:"home",KeyR:"perch",KeyE:"use",KeyQ:"next",KeyI:"instrument",KeyV:"night",KeyC:"view",KeyG:"weather",KeyT:"wait",KeyU:"quiet",KeyM:"map",KeyJ:"notes",KeyP:"pause",Slash:"guide",Escape:"pause",KeyO:"sound",KeyB:"release",KeyK:"skip"},uy=new Set(["Space","ShiftLeft","ShiftRight","KeyW","KeyA","KeyS","KeyD","KeyX","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),Zh={1:"hunt",2:"listen",3:"view",4:"perch",5:"home",8:"map",9:"pause",11:"lesson",12:"next",13:"night",14:"call",15:"release"},jh={0:"accept",1:"back",4:"previous",5:"next"};function fy(s,t,e,i=navigator.userAgent){const n={swap:!1,triggers:!1};if(!/Linux/.test(i)||/Android/.test(i)||t!=="standard")return n;const a=Number(/Firefox\/(\d+)/.exec(i)?.[1]??0),r=/^([0-9a-f]{4})-([0-9a-f]{4})-/i.exec(s);if(!a||!r)return n;const o=r[1].toLowerCase()==="28de"&&r[2].toLowerCase()==="11ff",c=r[1].toLowerCase()==="045e";return{swap:o||c&&a<150,triggers:(o||c)&&a<151&&e>=6}}class py{constructor(t,e){this.sim=t,document.addEventListener("keydown",r=>{if(r.altKey||r.metaKey||r.ctrlKey)return;const o=r.code;if(t.paused){if(r.target instanceof HTMLInputElement||r.target instanceof HTMLSelectElement)return;const c=cr[o];["guide","notes","map","settings","pause"].includes(c)&&o!=="Escape"&&!r.repeat&&(r.preventDefault(),t.action(c));return}(o==="Space"||o==="Enter")&&r.target instanceof HTMLButtonElement&&r.target.matches(":focus-visible")||!uy.has(o)&&!cr[o]&&o!=="Enter"||(r.preventDefault(),!(r.repeat||this.held.has(o))&&(this.wake(!1),this.held.add(o),o==="Space"?t.world.bird.flying?t.action("release"):t.action("takeoff"):o==="Enter"?t.action("confirm"):o==="KeyT"&&r.shiftKey?t.action("dusk"):cr[o]&&t.action(o==="KeyQ"&&r.shiftKey?"previous":cr[o])))}),document.addEventListener("keyup",r=>{this.held.delete(r.code)}),e.addEventListener("pointerdown",r=>{if(t.paused)return;if(this.wake(r.pointerType==="touch"),r.button===2){r.preventDefault(),t.action("listen");return}if(r.button!==0)return;e.setPointerCapture(r.pointerId);const o=t.world.bird.flying&&!r.altKey&&(!t.touch||r.clientX<innerWidth*.57);if(this.contacts.set(r.pointerId,{x:r.clientX,y:r.clientY,sx:r.clientX,sy:r.clientY,role:o?"steer":"aim",far:!1,time:performance.now()}),this.contacts.size===2){for(const c of this.contacts.values())c.role="pinch",c.far=!0;this.pinch=this.span(),this.stickX=this.stickY=0}t.camera.dragging=!o}),e.addEventListener("pointermove",r=>{const o=this.contacts.get(r.pointerId);if(!o){!t.paused&&r.pointerType==="mouse"&&performance.now()-this.lastMoved>420&&(this.lastMoved=performance.now(),t.action("look"));return}const c=r.clientX-o.x,l=r.clientY-o.y;if(o.x=r.clientX,o.y=r.clientY,Math.hypot(o.x-o.sx,o.y-o.sy)>5&&(o.far=!0),o.role==="pinch"&&this.contacts.size===2){const h=this.span();t.camera.magnify(Math.log(h/this.pinch)),this.pinch=h}if(o.far){if(o.role==="steer"){const h=Math.min(163,innerHeight*.18);this.stickX=j((o.x-o.sx)/h,-1,1),this.stickY=j((o.sy-o.y)/h,-1,1)}else if(o.role==="aim"){const h=t.camera.firstPerson?.87:1;t.camera.pan(t.world,c*h*4.3/innerWidth,l*3.52/innerHeight)}}});const i=r=>{const o=this.contacts.get(r.pointerId);o&&(this.contacts.delete(r.pointerId),o.role==="steer"&&(this.stickX=this.stickY=0),this.contacts.size||(t.camera.dragging=!1),!(r.type!=="pointerup"||o.far||t.paused||performance.now()-o.time>440)&&(t.world.listening&&(t.world.selected||t.world.signal)?t.action("hunt"):t.touch&&performance.now()-this.lastTap<330?t.action(t.world.bird.flying?"view":"takeoff"):t.touch&&!t.world.bird.flying&&t.action("look"),this.lastTap=performance.now()))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{t.paused||(r.preventDefault(),t.camera.magnify(-r.deltaY*(r.deltaMode===1?.043:.00164)))},{passive:!1});const n=document.getElementById("strip");n.addEventListener("pointerdown",r=>{const o=r.target.closest("button");if(!o)return;this.wake(r.pointerType==="touch");const c=o.dataset.action;["flap","feet","tuck","flare","takeoff"].includes(c)&&(r.preventDefault(),n.setPointerCapture(r.pointerId),this.pressing.set(r.pointerId,c==="takeoff"?"flap":c),c==="takeoff"&&t.action("takeoff"),c==="flap"&&t.action("release"))});const a=r=>{this.pressing.delete(r.pointerId)};n.addEventListener("lostpointercapture",a),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("click",r=>{const o=r.target.closest("button");if(!o)return;o.blur();const c=o.dataset.action;(!r.detail||!["flap","feet","tuck","flare","takeoff"].includes(c))&&t.action(c)}),document.getElementById("menu").addEventListener("click",()=>t.action("pause")),window.addEventListener("gamepadconnected",()=>{this.activePad=!0}),window.addEventListener("blur",()=>this.clear())}sim;held=new Set;pressing=new Map;contacts=new Map;pad=new Set;mute=new Set;layout={id:"",swap:!1,triggers:!1};rested=[!1,!1];heading=null;repeatAt=0;settle=!1;stickX=0;stickY=0;pinch=0;activePad=!1;lastMoved=0;lastTap=0;span(){const[t,e]=this.contacts.values();return Math.max(4,Math.hypot(t.x-e.x,t.y-e.y))}wake(t,e=!1){this.sim.touch=t,this.sim.gamepad=e,this.sim.engage()}clear(){this.stickX=this.stickY=0,this.contacts.clear(),this.pressing.clear(),this.held.clear(),this.mute=new Set(this.pad),this.settle=!0,this.sim.camera.dragging=!1,this.sim.world.input=El()}trigger(t,e){return t<-.8&&(this.rested[e]=!0),t>(this.rested[e]?-.6:.5)}browse(t,e,i,n){const a=this.sim;for(const h of t)if(a.gamepad=!0,h===9?a.action("pause"):h===8?a.action("map"):jh[h]&&a.navigate(jh[h]),!a.paused)return;const r=i(0),o=i(1),c=e(12)?"up":e(13)?"down":e(14)?"left":e(15)?"right":Math.max(Math.abs(r),Math.abs(o))<.5?null:Math.abs(o)>=Math.abs(r)?o<0?"up":"down":r<0?"left":"right";if(this.settle){this.settle=!!c,this.heading=null;return}const l=performance.now();c!==this.heading?(this.heading=c,this.repeatAt=l+400,c&&(a.gamepad=!0,a.navigate(c))):c&&l>=this.repeatAt&&(this.repeatAt=l+110,a.navigate(c)),i(3)&&a.scroll(i(3)*n*1100)}poll(t){const e=this.sim,i=e.world,n=e.camera,a=(...f)=>f.some(p=>this.held.has(p)),r=f=>Array.from(this.pressing.values()).includes(f);let o=Number(a("ArrowRight","KeyD"))-Number(a("ArrowLeft","KeyA"))+this.stickX,c=Number(a("ArrowUp","KeyW"))-Number(a("ArrowDown","KeyS"))+this.stickY,l=a("Space")||r("flap"),h=a("ShiftLeft","ShiftRight")||r("tuck"),d=a("KeyE")||r("feet"),u=a("KeyX")||r("flare");if(!this.activePad&&e.gamepad&&(this.activePad=!0),this.activePad&&navigator.getGamepads){const f=Array.from(navigator.getGamepads()).find(p=>p?.connected);if(f){const p=w=>Math.sign(f.axes[w]||0)*j((Math.abs(f.axes[w]||0)-.14)/.86);this.layout.id!==f.id&&(this.layout={id:f.id,...fy(f.id,f.mapping,f.axes.length)},this.rested=[!1,!1]);const{swap:v,triggers:g}=this.layout,m=w=>f.buttons[w]?.pressed??!1,x=w=>v&&(w===2||w===3)?m(5-w):g&&(w===6||w===7)?m(w)||this.trigger(f.axes[w-2]??0,w-6):m(w),y=[];for(let w=0;w<16;w++)x(w)?this.pad.has(w)||(this.pad.add(w),y.push(w)):(this.pad.delete(w),this.mute.delete(w));const M=w=>this.pad.has(w)&&!this.mute.has(w);if(e.paused)this.browse(y,x,p,t);else{for(const w of y){this.wake(!1,!0);const T=e.lesson.held||e.lesson.stage==="retry";if(w===0?e.action(T?"confirm":i.bird.flying?"release":"takeoff"):!i.bird.flying&&!e.lesson.active&&w===7?e.action("use"):!i.bird.flying&&!e.lesson.active&&w===10?e.action("wait"):i.home&&!e.lesson.active&&w===6?e.action("watch"):Zh[w]&&e.action(Zh[w]),e.paused)break}o+=p(0),c-=p(1),l||=M(0),h||=M(6),d||=M(7),u||=M(10),(p(2)||p(3))&&n.pan(i,p(2)*t*2.56,p(3)*t*1.59)}}else this.activePad=!1,this.pad.clear(),this.mute.clear(),e.gamepad=!1}e.paused||(!i.bird.flying&&(c||o)&&(n.survey(i,o*t*1.48,-c*t*1.03),o=c=0),i.input.bank=j(o,-1,1),i.input.pitch=j(c,-1,1)*(e.prefs.invert?-1:1),e.touch&&i.bird.flying&&(h||=i.input.pitch<-.92&&!d,u||=i.input.pitch>.69&&d),i.input.beat=l,i.input.tuck=h,i.input.feet=d,i.input.brake=u)}}function my(s){const t=s.courtship,e=()=>s.home?"She’s perched in the fork. Call to her again.":"Follow her higher voice to the nest tree. Once there, answer her call.";switch(t.chapter){case"solitary":return t.firstNight?s.bird.perch?"The rest of the night is yours. Explore, hunt again or rest here until dawn.":"Find a branch for the night. You can keep exploring or rest there until dawn.":s.carry?"Eat your catch once you settle.":"Listen for a rustle. Glide silently toward it and eat your catch. A lean owl tires sooner.";case"calling":return"A low hoot comes from the ridge. Call and listen for a higher voice.";case"reply":return e();case"duet":return s.home?"She’s looking toward the river. Fly with her, or launch by hand and match her turn.":e();case"follow":return t.trade?"Call to her while you’re flying close. See if she will follow you.":"Stay within a few wingspans. Match her direction and pace until you hear her call again.";case"lead":return"She’s waiting for you to lead. Keep a steady course as she draws alongside.";case"paired":return s.home?t.close?"Rest here together to begin nesting.":"Wait for her to settle in the fork.":"You’ve flown together. Bring her back to the nest tree and rest there together."}}function gy(s){const t=s.courtship;if(!t.found||t.close&&s.home)return"";const e=Qe(s.bird,t.wingmate);return e>12?Aa(Gt(s.bird,t.wingmate))+" · "+Math.round(e)+" m":""}function _u(s){const t=s.courtship;if(s.carry)return s.bird.flying?"Find a perch":"Eat your catch";if(t.low&&!t.inFlight)return"Hunt for yourself";if(t.attack&&!t.attack.retreat)return"Bank away or call";switch(t.chapter){case"solitary":return t.firstNight?s.air.skipping?"Resting":s.bird.perch?"Rest until dawn":"Find a night roost":"Hunt for yourself";case"calling":return"Call into the valley";case"reply":return s.home?"Answer her":"Follow the higher call";case"duet":return s.home?"Fly with her":"Meet at the nest tree";case"follow":return s.bird.flying?t.trade?"Call her to your wing":"Stay on her course":"Join her in flight";case"lead":return s.bird.flying?"Take the lead":"Fly with her";case"paired":return s.home?t.close?"Rest together":"She’s coming in":"Return together"}}const hr=8,dr="Act I · Survival",Es="Act II · Courting",vy="Act III · Parenting solo";class Jh{banked=!1;flapped=!1;pitched=!1;manual=!1;time=0;free=0;done=!1;step="bank";get active(){return!this.done}finish(){this.done=!0}update(t,e){if((t.courtship?.chapter!=="solitary"||t.caught||t.hunts||t.bird.perch||t.visits.size)&&this.finish(),this.done)return;const i=t.bird;this.time+=e,t.approaching||(this.manual=!0),i.flying&&(Math.abs(t.input.bank)>.14&&(this.banked=!0),t.input.beat&&(this.flapped=!0),Math.abs(t.input.pitch)>.14&&(this.pitched=!0)),this.free=t.input.beat?0:this.free+e,t.approaching&&this.manual?this.step="approach":i.flying?this.manual&&(this.step==="perch"||i.agl<4.5||this.time>5.43)?this.step="perch":this.flapped&&this.free<.38?this.step="glide":this.flapped&&this.banked?this.step=this.pitched?"perch":"pitch":this.step=this.banked?"flap":"bank":this.step="perch"}}function xy(s,t){const e=s.world,i=e.courtship,n=s.touch?"touch":s.gamepad?"pad":"keys",a=(r,o,c)=>n==="touch"?c:n==="pad"?o:r;if(e.vigil||e.air.time<e.aloneAt||!i&&e.brood.mature||e.pending||e.practice||e.air.skipping)return null;if(i?.chapter==="solitary"){if(s.lesson.active||e.listening||e.quarry||e.carry)return null;if(i.firstNight)return e.meal||e.approaching||i.low?null:e.bird.perch?{id:"rest",act:dr,goal:"Rest until dawn",hint:a("Press T when you’re ready","Press L3 when you’re ready","Tap Rest until dawn when ready")}:{id:"roost",act:dr,goal:"Find a night roost",hint:a("Press R to fly to a branch","Press LB to fly to a branch","Tap Perch to fly to a branch")};if(t.active&&s.prefs.coach){const r={bank:a("Tap A or D to bank","Move the left stick to bank","Drag with your left thumb to bank"),flap:a("Hold Space to flap","Hold A to flap","Hold Flap for a few wingbeats"),glide:a("Release Space to glide","Release A to glide","Lift your thumb to glide"),pitch:a(s.prefs.invert?"S to climb, W to dive":"W to climb, S to dive","Tilt the left stick to climb or dive","Drag up or down to climb or dive"),perch:a("Press R to find a perch","Press LB to find a perch","Tap Perch to find a branch"),approach:"Let your wings carry you to the branch"};return{id:"fly",act:dr,goal:"Learn to fly",hint:r[t.step]}}return e.bird.perch&&!e.caught&&!e.hunts?{id:"hunt",act:dr,goal:"Learn to hunt",hint:s.offering?"Listen for movement in the grass":a("Press L to listen for movement","Press X to listen for movement","Tap Listen to hear the grass")}:null}if(i){if(i.chapter==="lead"||i.chapter==="paired"&&!e.home||i.chapter==="follow"||e.meal&&i.chapter==="calling")return null;const r=a("Press H to call","Press ← to call","Tap Call");return i.chapter==="paired"?i.close?{id:"paired",act:Es,goal:"Rest together",hint:a("Press T to settle in","Press L3 to settle in","Tap Rest together")}:null:i.chapter==="duet"&&e.home?{id:"courting",act:Es,goal:"Fly together",hint:a("Press F to join her","Press B to join her","Tap Fly with her")}:i.found?e.home?{id:"courting",act:Es,goal:"Answer her",hint:r}:{id:"courting",act:Es,goal:"Follow her voice",hint:e.approaching?"Meet her at the nest tree":a("Press N to fly to the nest","Press RB to fly to the nest","Tap Follow her")}:{id:"courting",act:Es,goal:"Listen for an answer",hint:r}}return e.brood.attended&&e.brood.hatched?null:e.brood.attended?{id:"nest",act:Es,goal:"Incubation",hint:"Bring food back to the nest"}:e.brood.clutch?{id:"solo",act:vy,goal:"Raise the owlets",hint:e.carry?"Bring your catch back to the nest":e.brood.satisfied?"Keep watch over the nest":"Feed both owlets before dawn"}:null}class yy{root=document.getElementById("act");number=this.root.querySelector("span");title=this.root.querySelector("h2");goal=this.root.querySelector("em");hint=this.root.querySelector("small");seen=new Set;current;world;age=0;opacity=0;instruction="";flight=new Jh;update(t,e){const i=t.world;i!==this.world&&(this.world=i,this.seen.clear(),this.flight=new Jh,this.current=void 0,this.opacity=0,this.root.hidden=!0),this.flight.update(i,e);const n=i.vigil||i.air.time<i.aloneAt||i.encounters.alert||!t.prefs.hints||t.lesson.active||!!i.pending,a=n?null:xy(t,this.flight);if(this.current&&this.current.id!==a?.id){if(this.opacity=n?0:Math.max(0,this.opacity-4*e),this.opacity>0){this.root.style.opacity=String(this.opacity);return}this.current=void 0}if(!a){this.root.hidden=!0;return}const r="fly-"+this.flight.step,o=a.id==="fly"&&!this.seen.has(r);if(!this.current){if(this.seen.has(a.id)&&!o){this.root.hidden=!0;return}const h=!this.seen.has(a.act)&&a.id!=="nest",[d,u]=a.act.split(" · ");this.number.textContent=h?d:a.act,this.title.textContent=h?u:a.goal,this.goal.hidden=!h,this.goal.textContent="",this.root.dataset.cue=a.id,this.seen.add(a.id),this.seen.add(a.act),this.instruction="",this.age=0,this.root.hidden=!1}this.current=a;const c=o&&this.age>hr-2.25,l=a.goal+a.hint;this.instruction!==l&&!c&&(a.id==="fly"&&this.seen.add(r),this.goal.hidden?this.title.textContent=a.goal:this.goal.textContent=a.goal,this.hint.textContent=a.hint,this.instruction&&!t.prefs.reduced&&this.hint.animate([{opacity:.12},{opacity:1}],{duration:310}),this.instruction=l),this.age+=e,this.opacity=b(0,.61,this.age)*b(hr,hr-.89,this.age),this.root.style.opacity=this.opacity.toFixed(3),this.age>=hr&&(this.root.hidden=!0,this.current=void 0)}}const _y={day:-2,label:"Eggs",shape:"M4 14C4 10 8 3 12 3S19 10 18 15C17 21 4 22 4 14ZM20 15C20 11 23 5 26 5S33 12 32 16C30 21 20 21 20 15ZM2 17Q17 24 34 17L29 22L9 23Z"},Mu=[{day:0,label:"Nest",shape:"M5 18Q3 15 7 12C4 10 6 4 11 4C16 4 18 8 16 12Q19 15 17 18H5M22 18C19 15 21 13 22 12C19 9 22 6 25 6Q31 6 30 12Q34 15 31 18ZM0 17L10 19L23 18L36 17L30 21L20 23L9 22Z"},{day:Os,label:"Branches",shape:"M9 20L14 13Q13 10 16 7L15 2L19 5Q23 4 25 5L28 2L27 8Q29 11 26 12Q26 18 22 19L22 21H20L19 19L17 21H15L16 18L9 21ZM1 21L12 21L7 17L8 16L15 21L36 20L27 22L15 23L5 23Z"},{day:Gs,label:"Flight",shape:"M17 12L14 9L15 7Q18 5 21 7L22 11L27 5L35 1L33 4L36 3L34 6L36 5L33 9L35 9L31 12L28 15L23 16L25 20L20 22L15 21L11 19L15 16L9 15L3 11L5 11L1 8L4 8L1 5L4 6L0 2L11 6Z"},{day:he,label:"Independence",shape:"M0 5L7 6L14 10L16 10Q18 7 21 10L24 9L30 5L36 4L32 7L36 6L33 9L35 9L31 12L27 12L23 15L21 15L23 18L18 19L13 18L15 15L11 14L8 12L3 11L6 10L2 9L5 8Z"}],My=[_y,...Mu];function bu(s,t){const e=t===void 0?Mu:My,i=s.map((c,l)=>{const h=t!==void 0&&l>=t?-2+t:c,d=Math.max(0,e.filter(p=>p.day<=h).length-1),u=e[d+1]?.day??he+1,f=j((h-e[d].day)/(u-e[d].day));return{stage:d,percent:100*(d+f)/(e.length-1)}}),n=Math.min(...i.map(c=>c.percent)),a=Math.max(...i.map(c=>c.percent)),r=Math.min(...i.map(c=>c.stage)),o=i.map(({stage:c},l)=>t!==void 0&&l>=t?l?"Second egg":"First egg":(l?"Younger":"Elder")+", "+Math.floor(s[l])+" days, "+e[c].label).join(". ");return`<div class="growth${t===void 0?"":" from-eggs"}" style="--along:${n.toFixed(2)}%;--ahead:${a.toFixed(2)}%" role="img" aria-label="Growth from ${t===void 0?"nest":"eggs"} to independence. ${o}.">
  ${e.map((c,l)=>`<div class="${l===r?"now":l<r?"past":""}"><svg viewBox="0 0 36 24" aria-hidden="true"><path fill="currentColor" d="${c.shape}"/></svg><b></b><span>${c.label}</span></div>`).join("")}</div>`}function Su(s,t){const{ages:e,fed:i}=s;if(s.hatched!==void 0)return s.hatched===1?{title:"The first hatchling",line:"One egg remains. Your mate will keep them warm through the day."}:s.night===2?{title:"Two owlets",line:"She shelters both under her breast and divides the food you bring."}:i[0]?e[0]>=9&&(!t||t.ages[0]<9)?{title:"Eyes opening",line:"The elder lifts its head at the sound of your return."}:{title:"Growing under her wings",line:"Their down thickens. Watch their heads rise as she offers a morsel."}:{title:"A lean night",line:"Hunt for the family at dusk. The owlets grow more slowly on little food."};const n=t?.ages??Pl;if(e.every(f=>f>=he))return{title:"Both owls are independent",line:"They can now hunt and live on their own. The valley is still yours to fly."};const a=e.findIndex((f,p)=>f>=he&&n[p]<he);if(a>=0){const f=1-a;return{title:"Independence",line:"The "+Ye[a]+" owlet has left the valley. "+(i[f]?"Keep bringing food to the "+Ye[f]+".":"The "+Ye[f]+" owlet still needs food.")}}const r=e.map((f,p)=>ba(f)-ba(n[p])),o=r[0]>0?0:r[1]>0||e[0]===he?1:0,c=Pr(e[o]),l=r[o]>0,h=l?"The "+Ye[o]+" owlet "+c.event+".":c.next,d=l?c.name:Math.floor(e[o])+" days old";if(!i.every(Boolean)){const f=i.some(Boolean)?"The "+Ye[i.indexOf(!1)]+" owlet needs more food.":"Both owlets need more food.";return{title:l?d:"A lean night",line:f+" "+h}}const u=e[1-o]>=he?"The "+Ye[o]+" owlet was fed. ":"Both were fed. ";return{title:d,line:l?h+" "+c.next:u+h}}function _r(s){return s.air.skipping?"Stop waiting":s.courtship?.firstNight&&s.bird.perch?"Rest until dawn":s.courtship?s.home&&s.courtship.settled?"Rest together":"":!os(s.air.hour)&&s.air.phase==="First light"?"Rest until dusk":os(s.air.hour)&&s.brood.satisfied&&!s.brood.mature?"Rest until dawn":""}const Bo=s=>document.getElementById(s);class by{constructor(t){this.sim=t}sim;note=Bo("season");warning=Bo("alarm");echo=Bo("echo");last="";prior="";point=new $;observe(){const t=this.sim,e=t.world,i=e.brood,n=e.air;if(t.lesson.active||e.bird.flying||n.skipping||e.listening||e.guide||e.encounters.active||e.practice)return"";const a=i.dawns.at(-1),r=n.time-e.firstMeal,o=t.prefs.mornings&&a&&n.time-e.dawnTime<16&&!os(n.hour);let c="",l="",h="",d=!1;if(e.courtship)return"";if(e.vigil)return!e.vigil.sawCaption&&e.vigil.elapsed<4.86?'<div class="observation"><p>Your mate was killed by a hunter.</p></div>':"";if(e.brood.clutch&&!e.brood.attended&&n.time-e.aloneAt>2.7&&n.time-e.aloneAt<16.7)c="Nest tree",l="Two voices remain",h="Both owlets depend on you for food each night. Listen for their calls.",d=!0;else if(i.attended&&!o&&(t.camera.watchingNest||t.prefs.hints&&r>3.42&&r<12.3&&e.watchingMeal))c="Nest watch",l=["Incubation","One egg remains","Under her wings"][i.hatched],h=i.hatched?"She divides your catch and shelters the young.":"Listen for a tap from inside the shell. Your mate keeps both eggs warm.",d=!!t.camera.watchingNest||r<12.3;else if(o){c="First light  ·  Night "+a.night+"  ·  "+(a.fed.every(Boolean)?a.hatched!==void 0?"Family fed":a.ages.some(f=>f>=he)?"Well fed":"Both fed":"Short of food");const u=Su(a,i.dawns.at(-2));l=u.title,h=u.line,d=!0}else if(t.prefs.hints&&r>3.42&&r<13.6&&e.watchingMeal)c="At the nest",l="A first meal",h="Feed both owlets each night until they can fly and hunt on their own.",d=!0;else if(t.camera.watchingNest&&!e.carry&&!e.feeding){const u=i.young.map(g=>g.age);c="Nest watch  ·  "+(i.mature?"Independent":u.map((g,m)=>(m?"Younger ":"Elder ")+Math.floor(g)+" d").join("  ·  "));const f=Math.max(...u.filter(g=>g<he)),p=Pr(i.mature?he:f),v=i.loneDependent;l=i.mature?"An empty nest":p.name,i.mature?h="Both young have left to hunt on their own.":v>=0&&!i.atNest?h="Listen for the "+Ye[v]+" owlet at "+se[i.sites[v]].name+".":i.atNest?v<0&&i.sites.some(Boolean)?h="One owlet is at the nest. Listen for the other in the trees.":h=p.next:h="The young are calling from other trees. Listen with a catch to find them.",d=!0}else e.canPractice&&t.prefs.hints?(c=se[e.site].name,l="A hunting lesson",h="Release your catch for the fledgling to chase, or wait to feed it here."):e.carry&&i.sites.some((u,f)=>u&&!i.fed[f])&&t.prefs.hints&&i.waitingAt(e.site)<0&&(c="Beyond the nest",l="Listen for the young",h="Follow a begging call to deliver this catch.");return l?`<div class="observation"><div class="stamp">${c}</div><h2>${l}</h2><p>${h}</p></div>${d?bu(i.young.map(u=>u.age),i.clutch?.hatched):""}`:""}update(){const t=this.sim,e=t.world,i=this.observe();if(i!==this.last){const f=!!i&&!this.last;this.last=i,this.note.innerHTML=i,this.note.hidden=!i,f&&!t.prefs.reduced&&this.note.animate([{opacity:0},{opacity:1}],{duration:440})}const n=e.encounters.alert;if(this.warning.hidden=!n,!n)return;const a=Ir(n),r=Qe(e.bird,Ot)<8,o=Math.round(At(e.bird,a)),c=r&&n.kind!=="rival"?"Nest tree":Aa(Gt(e.bird,a))+"  ·  "+o+" m",l=n.kind==="rival"?"Answer the territorial call.":r?n.kind==="fox"?"Stand guard as the owlet climbs.":n.kind==="raccoon"?"Call or stay until the raccoon retreats.":"Call or stay until the crows scatter.":"Return to guard the young.",h=`<div class="stamp" aria-live="off"></div><h2>${Wr[n.kind]}</h2>${t.prefs.hints?"<p>"+l+"</p>":""}<i></i>`;this.prior!==h&&(this.prior=h,this.warning.innerHTML=h);const d=this.warning.firstElementChild,u="Alarm  ·  "+c;d.textContent!==u&&(d.textContent=u),this.warning.style.setProperty("--guard",String(n.guard/Xr[n.kind]))}get showing(){return!this.note.hidden}marker(){const t=this.sim,e=t.world,i=e.encounters.alert,n=e.signal,a=t.camera.lens,r=!e.listening&&!e.guide?e.young.find(p=>p.calling>0&&p.visible):null,o=e.courtship,c=o&&o.found&&!e.listening&&!e.guide&&(e.air.time-o.heard<6||o.inFlight&&Qe(e.bird,o.wingmate)>14)?o.wingmate:null,l=n?.point??(i?Ir(i):c??r),h=this.echo;if(h.hidden=!0,!t.prefs.markers||!l||At(e.bird,l)<6||i&&e.home)return;const d=this.point.set(l.x,l.y+.32,l.z).project(a),u=d.z>1||d.z<0||Math.abs(d.x)>.89||Math.abs(d.y)>.68;d.z>1&&(d.x=2*(d.x<0?1:-1),d.y=-d.y);const f=Math.max(1,Math.abs(d.x)/.89,Math.abs(d.y)/.68);Number.isFinite(f)&&(h.style.left=(50+50*d.x/f).toFixed(2)+"%",h.style.top=(50-50*d.y/f).toFixed(2)+"%",h.style.setProperty("--dir",Math.atan2(-d.y,d.x)+"rad"),h.classList.toggle("outside",u),h.classList.toggle("warning",!!i),h.hidden=!1)}}const Ln=s=>document.getElementById(s),ci=["takeoff","Space","Fly","A"],ri=["listen","L","Listen","X"],Sy=["view","C","Owl’s view","Y"],Dn=["home","N","Return to nest","RB"],Oo=["guide","Esc","Field guide","Menu"],wy=["hunt","F","Stoop","B"],Qh=["next","Q","Next sound","↑"],td=["feet","E","Talons","RT"],tn=["flap","Space","Flap","A"],un=["perch","R","Perch","LB"],ts=["release","B","Free flight","→"];class Ty{constructor(t){this.sim=t,this.season=new by(t),this.brood.addEventListener("click",e=>{const i=e.target.closest("button");i&&t.action(i.dataset.family)})}sim;acts=new yy;get flyingLesson(){return this.acts.flight.active&&this.sim.prefs.coach&&this.sim.prefs.hints&&!this.sim.lesson.active&&!this.hidden}root=Ln("hud");strip=Ln("strip");result=Ln("outcome");marker=Ln("rustle");path=Ln("path");senses=Ln("senses");brood=Ln("brood");tonight="";label=Ln("bearing");last="";peek=0;changedAt=0;next=0;id=-1;previous="";point=new $;hidden=!1;season;show(t=4){this.peek=performance.now()+t*1e3}get sharedFlight(){const t=this.sim.world,e=t.courtship;if(!e?.assisted||e.low||t.guide||t.listening)return!1;if(e.chapter==="lead")return!0;const i=this.sim.prefs.reduced?2.9:10.58;return e.chapter==="paired"&&(t.air.time-e.paired<i||!this.sim.prefs.reduced&&t.air.time-e.joined<19.1)}list(){const t=this.sim,e=t.world,i=e.bird,n=t.camera.mode,a=["view","C",n==="eyes"?"Wide view":n==="wide"?"Close view":"Owl’s view","Y"],r=e.encounters.alert,o=["call","H",r?.kind==="rival"?"Answer":"Call","←"];if(e.vigil&&!e.listening&&!i.flying)return t.touch?[o,ci]:[o];const c=["notes","J","Field notes"],l=["listen","L","Release","X"],h=_r(e),d=["wait","T",h,"L3"];if(e.listening&&e.signal)return[["hunt","F",e.signal.child===-2?"Follow her":e.signal.child>=0?"Follow call":e.home||r?.kind==="rival"?"Answer":"Return to nest","B"],Qh,l,a];if(r&&!e.listening)return e.guide?[ts,o,a]:r.kind==="rival"?[o,ri,a]:e.home?[o,["night","V",e.vision?"Natural vision":"Night vision","↓"],ri,a]:[Dn,o,ri,a];if(e.listening){if(!e.selected)return[["listen","L","Stop listening","X"],a,Oo];const v=["hunt","F",i.flying?"Talons":"Launch","B"];return[e.guided?wy:v,Qh,["listen","L","Release","X"],a]}const u=e.courtship;if(this.flyingLesson&&t.touch&&u?.chapter==="solitary")return e.guide?[tn,ts,o,a]:i.flying?[tn,un,o,a]:[ci,un,ri,a];if(e.guide)return u?.attack?[ts,o,a]:[ts,a];if(u&&!e.air.skipping){const v=["hunt","F",u.inFlight?"Match flight":"Fly with her","B"],g=["call","H","Take the lead","←"];if(e.carry)return i.flying?[un,tn,a]:[["use","E","Eat","RT"],ci,un,a];if(u.chapter==="reply")return e.home?[o,ci,a,c]:[["home","N","Follow her","RB"],ri,o,a];if(u.chapter==="duet")return e.home?[v,ci,o,a]:[Dn,ri,o,a];if(u.inFlight)return u.settled&&e.home?[d,v,ri,c]:u.chapter==="paired"?e.home?[o,a,c]:[Dn,u.assisted?ts:v,tn,a]:i.flying?u.trade?[g,u.assisted?ts:v,tn,a]:[u.assisted?ts:v,tn,o,a]:[v,ci,ri,Dn];if(u.firstNight)return i.perch?[d,ci,ri,o]:[un,i.flying?tn:ci,ri,a];if(u.chapter==="calling")return[o,ri,i.flying?un:ci,a];if(!i.flying)return[ri,ci,o,Oo]}if(e.air.skipping)return[d,a];const f=e.brood.sites.some((v,g)=>v&&!e.brood.fed[g]),p=["listen","L","Find young","X"];if(e.carry&&e.canPractice)return[["use","E","Release prey","RT"],["hunt","F","Feed now","B"],a];if(e.practice&&!i.flying)return[a,c];if(e.carry&&f&&e.brood.waitingAt(e.site)<0)return[p,i.flying?tn:ci,Dn,a];if(i.flying)return e.carry?[Dn,tn,un,a]:t.touch?[tn,td,ri,un,a]:[["flap","Space","Flap","A"],["tuck","Shift","Tuck","LT"],["flare","X","Flare","Left stick"],td,un];if(e.carry){const v=e.brood.waitingAt(e.site)>=0;return[["use","E",e.home&&e.brood.attended?"Give to mate":v?"Feed young":e.home&&!e.brood.mature?"Cache":"Eat","RT"],...e.home?[]:[Dn],ci,a]}return h&&!t.lesson.active?[d,ci,ri,c]:t.camera.watchingNest?[["watch","Z","Look out","LT"],ri,c,ci]:e.home?t.touch?[ci,ri,["call","H","Call","←"],a]:[ci,ri,n==="follow"?Sy:a,Oo]:[ci,ri,Dn,a]}night(){const t=this.sim,e=t.world,i=e.brood.young,n=os(e.air.hour)&&!e.brood.mature,a=!e.bird.flying&&!t.lesson.active&&!e.listening&&!e.air.skipping&&!e.encounters.alert&&(t.prefs.hints||t.touch);if(e.vigil){this.brood.hidden=!0;return}const r=e.courtship;if(r){const x=this.sharedFlight&&e.air.time-r.joined>1.67;if(this.brood.hidden=x||t.lesson.active||e.listening,this.brood.hidden)return;const y=gy(e),w="<p>"+(t.prefs.hints?_u(e):"")+'</p><ul><li style="--fed:'+r.full.toFixed(2)+'">'+r.condition+(y?"<em>"+y+"</em>":"")+"</li></ul>"+(a&&!t.gamepad?'<button type="button" data-family="notes">'+(t.touch?"":"<kbd>J</kbd>")+"Field notes</button>":"");w!==this.tonight&&(this.tonight=w,this.brood.innerHTML=w);return}if(this.brood.hidden=!n&&!a&&!e.journey?.low,this.brood.hidden)return;const o=e.brood.tonight,c=(kl-e.air.hour+24)%24,l=e.brood.loneDependent,h=e.brood.attended,d=h?e.brood.satisfied?"Family fed":"Bring food to your mate":e.brood.satisfied?l<0?"Both young fed":"Fed for tonight":l<0?"Feed the young":"Feed the "+Ye[l]+" owlet",u=c<1?"first light soon":Math.ceil(c)+" h to first light",f=h?'<li style="--fed:'+o[0]+'">'+["Two eggs","One egg · one owlet","Two owlets"][e.brood.hatched]+"<span>Mate "+Lr(o[0])+"</span></li>":i.map((x,y)=>Cl(x.age)==="Independent"?"":`<li style="--fed:${o[y].toFixed(2)}">${y?"Younger":"Elder"}${e.brood.sites[y]&&!e.bird.flying&&!e.listening&&!e.encounters.alert?"<em>"+se[e.brood.sites[y]].name+"</em>":""}<span>${Lr(o[y])}</span></li>`).join(""),p=a&&e.home&&!t.camera.watchingNest&&e.brood.atNest,v=t.gamepad?p?"LT":"":p?"Z":"J",g=a&&(!t.gamepad||p)?`<button type="button" data-family="${p?"watch":"notes"}">${t.touch?"":"<kbd>"+v+"</kbd>"}${p?h?"Watch the nest":l<0?"Watch them grow":"Nest watch":"Field notes"}</button>`:"",m=(e.journey?.low?"<p>Hungry · Eat away from the nest</p>":"")+(n?`<p>${d} · ${u}</p><ul>${f}</ul>`:"")+g;m!==this.tonight&&(this.tonight=m,this.brood.innerHTML=m)}update(t=0){const e=this.sim,i=e.camera,n=e.world,a=n.bird,r=n.air,o=performance.now(),c=this.hidden&&!e.lesson.active||e.paused;if(this.root.hidden=c,c)return;this.acts.update(e,t);const l=n.vigil&&!a.flying&&!n.listening?n.vigil:null,h=[!!l,this.flyingLesson,n.courtship?.chapter,n.courtship?.firstNight,n.courtship?.assisted,n.courtship?.trade,n.courtship?.settled,!!n.courtship?.attack,n.brood.attended,a.mode,n.home,n.listening,!!n.selected,n.signal?.child,n.canPractice,!!n.practice,n.brood.waitingAt(n.site)>=0,n.brood.sites.some((y,M)=>y&&!n.brood.fed[M]),n.encounters.alert?.kind,n.vision,_r(n),i.watchingNest,e.lesson.active,n.guide?.to.kind,n.carry,i.mode,e.touch,e.gamepad,e.prefs.guided].join("/");if(this.last!==h){this.last=h,this.changedAt=o;const y=this.list();this.strip.innerHTML=y.map(([M,w,T,_])=>{const S=e.gamepad?_:w;return`<button type="button" data-action="${M}">${e.touch||!S?"":"<kbd>"+S+"</kbd>"}<span>${T}</span></button>`}).join("")}const d=o<this.peek,u=l?e.touch||e.prefs.hints&&l.elapsed>(l.sawCaption?1.6:3.6)&&(l.last===null||l.elapsed-l.last>5.35):e.touch||e.prefs.hints&&(n.listening||!!n.courtship&&(n.courtship.trade||!a.flying||n.courtship.chapter==="paired"&&!this.sharedFlight)||!!n.encounters.alert||!!_r(n)&&!a.flying||i.watchingNest||this.season.showing||d||o-this.changedAt<(a.flying?4600:9300)||!!n.carry);this.root.classList.toggle("vigil",!!l),this.root.classList.toggle("touch",e.touch),this.root.classList.toggle("peek",d||e.touch);const f=this.sharedFlight;this.root.classList.toggle("show-controls",!!u&&(!f||e.touch||d)),this.root.classList.toggle("in-flight",a.flying),this.strip.inert=!u||!!(f&&!e.touch&&!d),this.season.marker(),this.result.classList.toggle("on",n.messageTime>0&&!e.lesson.card&&!this.season.showing&&!n.encounters.alert),this.previous!==n.message&&(this.previous=n.message,this.result.textContent=n.message);const p=!n.listening&&a.flying&&!n.guide,v=n.listening?n.selected:p?n.mark:null;if(this.marker.hidden=this.path.hidden=!0,v&&(e.prefs.markers||e.lesson.active)){const y=p?n.spot(v):v.sound,M=y.x,w=y.z,T=p?n.touchdown():null,_=al(v.species).side,S=!!T&&At(T,y)<_*1.5;if(T){const C=this.point.set(T.x,T.y+.05,T.z).project(i.lens);C.z<1&&C.z>0&&Math.abs(C.x)<.98&&Math.abs(C.y)<.98&&(this.path.hidden=!1,this.path.style.left=((C.x+1)*50).toFixed(2)+"%",this.path.style.top=((1-C.y)*50).toFixed(2)+"%",this.path.classList.toggle("on",S))}const L=this.point.set(M,v.y+.167,w).distanceTo(i.lens.position),E=_*innerHeight/(2*L*Math.tan(i.lens.fov*Math.PI/360)),D=this.point.project(i.lens);D.z<1&&D.z>0&&Math.abs(D.x)<.97&&Math.abs(D.y)<.95&&(this.marker.hidden=!1,this.marker.classList.toggle("aim",p),this.marker.classList.toggle("on",S),this.marker.style.setProperty("--reach",Math.min(90,Math.max(11,E)).toFixed(1)+"px"),this.marker.style.left=((D.x+1)*50).toFixed(2)+"%",this.marker.style.top=((1-D.y)*50).toFixed(2)+"%",this.id!==v.heardAt&&(this.id=v.heardAt,this.marker.getAnimations({subtree:!0}).forEach(C=>{C.cancel(),C.play()})))}if(o<this.next)return;this.next=o+86,this.night(),this.season.update(),this.senses.hidden=!!l||!e.prefs.readout||!!n.encounters.alert;const g=Ul[r.weather],m=[["Airspeed",a.speed.toFixed(1)+" m/s"],["Above ground",Math.max(0,a.agl-.237).toFixed(1)+" m"],["Bearing",String(Cd(a.flying?a.heading:n.intent)).padStart(3,"0")+"°"],["Wind",Aa(r.windFrom)+"  "+r.windSpeed.toFixed(1)+" m/s"],["Reserves",Math.round(100*a.stamina)+"%"]];e.prefs.readout&&(this.senses.innerHTML=`<div>${Hr(a.x,a.z)} <span>${ca(r.hour)} &nbsp; ${g}</span></div>
   <dl>${m.map(([y,M])=>`<div><dt>${y}</dt><dd>${M}</dd></div>`).join("")}</dl>`);let x="";if(n.listening&&n.signal&&(e.prefs.hints||e.touch||e.prefs.markers))x=n.signal.child===-1?"":n.signal.label+"   /   "+Math.round(At(a,n.signal.point))+" m";else if(n.listening&&(e.prefs.hints||e.touch))x=v&&e.prefs.markers?"Rustle   /   "+Math.round(At(a,v.sound))+" m":"Listening";else if(p&&n.mark&&e.prefs.hints&&e.prefs.markers)x="Rustle   /   "+Math.round(At(a,n.mark))+" m";else if(n.guide&&e.prefs.hints){const y=n.guide.to;x=(y.kind==="hunt"?"Stoop":y.kind==="perch"?y.point.name:"Turning")+"   /   "+Math.round(At(a,y.point))+" m"}else r.skipping?x=r.phase+"   /   "+ca(r.hour):a.stall>.63&&e.prefs.hints&&(x="Losing lift");this.label.textContent=x,this.label.hidden=!x}}const Mr=ha*2+24,pa=s=>s/Mr+.5;let Go;function Ey(){const s=document.createElement("canvas"),t=s.width=s.height=568,e=s.getContext("2d"),i=e.createImageData(t,t),n=new Float32Array(t*t);for(let a=0;a<t*t;a++){const r=(a%t/t-.5)*Mr,o=(Math.floor(a/t)/t-.5)*Mr,c=n[a]=Fi(r,o),l=a%t?n[a-1]:c,h=a>=t?n[a-t]:c,d=Math.floor(c*.71)!==Math.floor(l*.71)||Math.floor(c*.71)!==Math.floor(h*.71),u=j((c-l+c-h)*1.28,-.52,.52),f=j(1.3-Math.hypot(r,o)/330,.53,1),p=Bn(r,o),v=Pe(r*.8,o*.8)*6+Pe(r*.08,o*.08)*4,g=(1+u-(d?.125:0))*f,m=c<0?[70,100,106]:[174-66*p+c*1.56,162-42*p+c*1.37,125-32*p+c*1.14];for(let x=0;x<3;x++)i.data[a*4+x]=m[x]*g+v;i.data[a*4+3]=255}e.putImageData(i,0,0),e.fillStyle="rgba(20,45,30,.33)";for(const a of Bs)e.beginPath(),e.arc(t*pa(a.x),t*pa(a.z),a.height*.185,0,Math.PI*2),e.fill();e.strokeStyle="rgba(32,40,32,.25)",e.lineWidth=.7;for(let a=-200;a<=200;a+=50){const r=pa(a)*t;e.beginPath(),e.moveTo(r,0),e.lineTo(r,t),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}return e.strokeStyle="rgba(255,239,197,.73)",e.setLineDash([5,5]),e.beginPath(),e.arc(t/2,t/2,t*ha/Mr,0,Math.PI*2),e.stroke(),s}function ed(s){return`left:${100*pa(s.x)}%;top:${100*pa(s.z)}%`}function Ay(s,t){const e=document.createElement("div");e.className="territory";const i=s.bird,n=se.map((f,p)=>s.brood.sites.flatMap((v,g)=>p===v&&p!==0&&s.brood.young[g].age<he?[g?"Younger":"Elder"]:[]).join("")),a=s.encounters.alert,r=se.map((f,p)=>`<button type="button" title="${f.name}" aria-label="${f.name}${n[p]?" · "+n[p]+" owlet":""}" data-place="${p}" class="landmark ${f===Ot?"nest":""}" style="${ed(f)}"><i></i>${n[p]?"<span>"+n[p]+"</span>":""}</button>`).join("");e.innerHTML=`<div class="plate">
 <canvas width="568" height="568" aria-label="Topographic map of the river and woodland"></canvas>
 <div class="north">N</div>
 <div class="scale">50 m</div>
 ${r}
 <i class="bird-map" style="${ed(i)};--face:${i.flying?i.heading:s.intent}rad"></i>
 </div>
 ${a?'<p class="map-alert">'+Wr[a.kind]+"</p>":""}
 <div class="coordinates">
 <div><label for="place">Approach</label>
 <select id="place">${se.map((f,p)=>`<option value="${p}">${f.name}${n[p]?" · "+n[p]:""}</option>`).join("")}</select>
 <small></small></div>
 <button type="button" class="primary" id="depart">Fly here</button></div>`,Go||(Go=Ey()),e.querySelector("canvas").getContext("2d").drawImage(Go,0,0);const o=e.querySelector("select"),c=e.querySelector("#depart"),l=f=>{const p=se[f];o.value=String(f),e.querySelectorAll("[data-place]").forEach((v,g)=>v.setAttribute("aria-pressed",String(f===g))),e.querySelector("small").textContent=p===i.perch?"Current perch":Math.round(At(i,p))+" m "+Aa(Gt(i,p))+" · "+(p===Ot?"Nest":p.kind==="post"?"Fence post":"Standing snag"),c.disabled=p===i.perch,c.textContent=p===s.approaching?"Cancel approach":"Fly here"};o.addEventListener("change",()=>l(Number(o.value))),c.addEventListener("click",()=>t(Number(o.value))),e.querySelectorAll("[data-place]").forEach((f,p)=>f.addEventListener("click",()=>l(p)));const h=se.indexOf(s.approaching??Ot),d=s.home?s.perchAhead(se):Ot,u=s.signal?.perch;return l(s.approaching&&h>=0?h:a&&!s.home?0:se.indexOf(u??d)),e}const Ry=me(Nd),Ri=(s,t,e)=>Ry.clone().add(F(s,t,e));class Cy{constructor(t,e){this.name=t;const i=this.world,n=i.brood;n.clutch.pending=null,n.clutch.hatched=t==="opening"?0:t==="hatch"?1:2;const a=t==="loss"?e??[18,16]:t==="siblings"?[2,0]:[0,0];if(n.young.forEach((r,o)=>r.age=a[o]),i.air.hour=t==="loss"?19.74:t==="opening"?19.38:5.94,i.air.update(0,i.bird),i.bird.heading=-1.53,i.bird.restTime=1,t==="loss"){const r=mn(12.645);i.ripple={x:r.x,z:r.z,at:12.645};for(const o of i.young){const c=tl(n.young[o.i],o.i);o.visible=!0,o.x=c.x,o.y=c.y,o.z=c.z+.051,o.heading=o.i?2.69:3.23}}}name;time=0;world=_n.fromEggs();sound=0;get length(){return D1[this.name]}get end(){return this.time>=this.length}get shade(){return 1-b(0,.72,this.time)*b(0,.78,this.length-this.time)}get title(){return this.name==="opening"?b(.37,1.31,this.time)*b(4.16,3.34,this.time):0}advance(t,e){this.time+=t;const i=this.world,n=this.time,a=I1[this.name];for(;this.sound<a.length&&a[this.sound][0]<=n;){const[r,o,c]=a[this.sound++],l=i.utterance(o,r,this.name==="loss"?"loss":this.name==="opening"?"opening":"nest"),h=o==="call"?i.bird:o==="answer"||o==="pip"||o==="hatchling"||o==="feeding"?hi:{x:1,y:i.bird.y,z:-2};e.emit({...h,kind:o,volume:c,utterance:l,species:"vole"},i)}if(i.air.update(t,i.bird),i.air.hour=this.name==="loss"?19.74+.16*b(5,18,n):this.name==="opening"?19.38:5.94,i.bird.restTime+=t,this.name==="loss")for(const r of i.young)r.crouch=.24}attention(){const t=this.time;if(this.name==="loss"){const e=b(4.8,6.2,t);return{bearing:-1.92+e*2.43+.22*b(17,17.3,t)-1.96*b(20.52,21.21,t),stance:-1.29+e*1.66,pitch:.1-.16*b(6.7,9.11,t)-.37*b(20.55,21.17,t),call:this.world.voices.pulse("call",t),display:this.world.voices.display("call",t),listening:!0}}return{bearing:-1.64-.78*b(1.06,1.43,t)-.46*b(13.2,13.7,t)-.83*b(14.56,14.87,t),stance:-1.74,display:this.world.voices.display("call",t),pitch:-.22+.19*b(.5,1.53,t)-.33*b(14.58,15,t),call:this.world.voices.pulse("call",t),listening:t>14.57}}frame(t,e,i){const n=t.lens,a=this.time,r=n.aspect,o=b(1.13,.49,r);function c(l,h,d,u=l.distanceTo(h),f=4.3){const p=Math.tan(d*Math.PI/360);n.position.copy(l),n.up.set(0,1,0),n.lookAt(h),n.near=u<.55?.006:.03,n.fov=Math.min(95,360/Math.PI*Math.atan(p*Math.max(1,1.21/r))),t.aperture=f,t.focus=u,n.updateProjectionMatrix(),n.updateMatrixWorld()}if(this.name==="opening")if(a<4.25){const l=b(-1.4,6.1,a),h=Ri(-1.26+1.57*l,.73-.26*l,4.53-2.38*l);c(h,Ri(.387,.267,.025),21.8,void 0,2.61)}else if(a<8.33){const l=(a-4.25)/4.08,h=Ri(.65-.27*l,.425+.095*l,1.34-.16*l),d=Ri(.012,.224-.027*l,.06);c(h,d,21.8,rt(h.distanceTo(i.eye),h.distanceTo(d),.34),4.4)}else if(a<13.04){const l=(a-8.33)/4.71;c(Ri(.182-.121*l,.183+.061*l,.391-.095*l),Ri(.005,.043,.024),18.3,void 0,7.3)}else{const l=(a-13.04)/4.56,h=F(.34+.42*l,e.group.position.y+.174,1.41-.24*l);c(h,e.group.position.clone().add(F(0,.138,.016)),15.4,h.distanceTo(e.eye),6.7)}else if(this.name==="hatch"||this.name==="siblings"){const l=this.name==="siblings",h=Ml(a,l),d=l?_l:R1;if(a<d){const u=b(0,d,a),f=b(5.24,9.18,h),p=b(7.74,9.34,h),v=l?-1:1,g=Ri(v*((l?.032:.031)+.008*f),.029-.01*p,(l?.025:.051)+.028*p),m=v*(.114-.63*u)+(l?-.12:0),x=(l?.194:.239)+.019*u,y=g.clone().add(F(Math.sin(m)*x,(l?.103:.116)+.034*f-(l?.071:.106)*p,Math.cos(m)*x));c(y,g,l?20.6:rt(13.23,15.44,f),y.distanceTo(g)-.016+.008*f-.005*p,39)}else{const u=(a-d)/(this.length-d);if(l){const f=b(.02,1,u),p=Ri(.254+.13*u,.211+.154*f,.509+.59*u),v=Ri(.003,.041+.082*f,.051);c(p,v,17.9+u*4.48,void 0,6.8)}else{const f=Ri(-.302+.124*u,.141+.14*u,.384+.259*u),p=Ri(.024,.044+.036*u,.073);c(f,p,20.13+u*3.31,void 0,7.3)}}}else if(a<3.61)c(Ri(1.74-.16*a,.68,2.02),Ri(.326,.273,-.048),22.8,void 0,2.7);else if(a<6.67){const l=b(4.71,6.22,a),h=me(mn(a)),d=Ri(1.53+.75*l,.59+.48*l,1.18-.91*l).lerp(h.clone().add(F(3.11,1.6,2.65)),l*.85);c(d,h.clone().add(F(.067,.04,-.074)),20.1+14*l,d.distanceTo(h),3.65)}else if(a<9.3){const l=me(mn(a)),h=(a-6.67)/2.63;c(l.clone().add(F(3.86-.19*h,-.88-.53*h,1.39-3.2*h)),l.clone().add(F(.061,0,-.097)),18.3,void 0,3.91)}else if(a<11.04){const l=me(mn(a)),h=j((a-9.3)/1.74),d=me(da).add(F(-1.22-.15*h,.92,1.26)),u=me(da).add(F(4.38,4.87,-1.29));c(d,u,40+o*5,rt(d.distanceTo(me(da).add(F(0,1.6,0))),d.distanceTo(l),b(10.09,10.66,a)),2.2)}else if(a<12.58){const l=me(mn(a)),h=j((a-11.04)/1.54),d=F(16.9,5.61,-51.87),u=l.clone().add(F(.029,.08+.071*h,-.02));c(d,u,12.8,void 0,3.34)}else if(a<16.48){const l=j((a-12.58)/3.9),h=Ud(a),d=h.clone().add(F(-.233+.18*l,.29-.074*l,.85-.16*l));d.y-=h.y*.51,c(d,h.clone().add(F(.008,-.012,0)),18.2,void 0,9.4)}else{const l=(a-16.48)/4.97,h=F(1.04-.79*l,e.group.position.y+.211,-1.47+.36*l);c(h,e.group.position.clone().add(F(-.014,.158,0)),14.9,h.distanceTo(e.eye),4.72)}}}class Py{name="river";world=_n.solo();time=0;step=0;landed=1/0;constructor(t){const e=this.world;e.perchAt(Ot),e.air.hour=19.54,e.air.update(0,e.bird),e.caught=1;const i=e.journey;i.meals=1,i.chapter="reply",i.full=.83,e.sound=n=>t(n,e)}get length(){return Math.min(68,this.landed+3.7)}get end(){return this.time>=this.length}get shade(){return 1-b(0,.82,this.time)*b(0,1.25,this.length-this.time)}advance(t){const e=this.world,i=e.journey;this.time+=t,this.step===0&&this.time>=1.01?(e.callOut(),this.step++):this.step===1&&i.ready&&this.time>=6.8?(e.hunt(),this.step++):this.step===2&&i.trade&&this.time>=17.12?(e.callOut(),this.step++):this.step===3&&i.chapter==="paired"&&this.time>=37.16?(e.go(Ot),this.step++):this.step===4&&e.home&&i.settled&&(this.landed=this.time,this.step++),e.advance(t)}}const ll={river:"Wing to wing",opening:"The nest",hatch:"First light",siblings:"Two owlets",loss:"The last call"};class Ly{constructor(t,e,i){this.sound=t,this.complete=e,this.muted=i;const n=this.box;n.id="screening",n.setAttribute("aria-label","Opening film"),n.hidden=!0,n.innerHTML=`<div class="iris"></div>
      <div class="titles"><h1>Noctua</h1><button class="begin-story"><svg width="14" height="15" viewBox="0 0 15 15" aria-hidden="true"><path fill="currentColor" d="M3 1L14 7.5L3 14Z"/></svg>Begin</button></div>
      <p class="scene-caption" role="status"></p>
      <button class="skip-story"></button>`,document.querySelector("#field").append(n),this.play=n.querySelector(".begin-story"),this.skip=n.querySelector(".skip-story"),this.words=n.querySelector(".scene-caption"),this.title=n.querySelector(".titles"),this.fade=n.querySelector(".iris"),this.skip.onclick=()=>{this.sound.activate(),this.end()},this.play.onclick=()=>this.begin(),n.addEventListener("pointerdown",()=>this.sound.activate()),window.addEventListener("keydown",a=>{!this.running||a.metaKey||a.ctrlKey||a.altKey||a.key==="Tab"||a.key==="Enter"&&a.target===this.skip||(a.preventDefault(),a.stopImmediatePropagation(),!a.repeat&&(this.held&&(a.key==="Enter"||a.code==="Space")?this.begin():(a.key==="Escape"||a.code==="Space"||a.key==="Enter")&&(this.sound.activate(),this.end())))},!0)}sound;complete;muted;box=document.createElement("section");title;play;skip;words;fade;running=null;held=!1;replay=!1;paired=!1;begin(){this.held=!1,this.play.hidden=!0,this.sound.activate(),this.box.classList.remove("awaiting"),this.skip.textContent="Skip",this.box.focus({preventScroll:!0})}start(t,e,i){this.sound.cut(),this.replay=e;const n=this.paired=!!i.journey,a=i.brood,r=t==="loss"?e?a.dawns.find(o=>o.night===a.clutch?.aloneSince)?.ages:a.young.map(o=>o.age):void 0;this.running=t==="river"?new Py((o,c)=>this.sound.emit(o,c)):new Cy(t,r),this.box.setAttribute("aria-label",ll[t]),this.box.tabIndex=-1,this.held=t==="opening"&&!e&&!n,this.box.classList.toggle("awaiting",this.held),this.play.hidden=!this.held,this.skip.textContent=this.held?"Skip opening":"Skip",this.words.textContent="",this.title.hidden=t!=="opening"||n,this.box.hidden=!1,this.paint()}end(){if(!this.running)return;const t=this.running.name==="loss"&&this.running.time>=19.83;this.sound.cut(),this.box.hidden=!0,this.running=null,this.held=!1,this.complete(this.replay,t)}paint(){const t=this.running,e=t.time;this.fade.style.opacity=String(this.held?0:t.name==="opening"?b(t.length-.78,t.length,e):t.shade),this.title.style.opacity=String(this.held?1:b(3.85,2.18,e));const i=t.name==="loss"&&(this.muted()||!this.sound.active)&&e>10.92&&e<12.72?"[A gunshot]":this.paired&&t.name==="opening"&&e<3.84?"Several weeks later":t.name==="loss"&&e>17.66?"Your mate was killed by a hunter.":t.name==="siblings"&&e<2.7?"The next morning":"";this.words.textContent!==i&&(this.words.textContent=i)}}const wu={guide:"Field guide",map:"Territory",notes:"Field notes",settings:"Settings"},Dy=Object.entries(wu).map(([s,t])=>`<button type="button" data-panel="${s}">${t}</button>`).join(""),Iy=[["Space","Launch or beat your wings. Release to glide."],["A / D","Bank left or right. On a perch, turn to choose a launch direction."],["W / S","Pitch up or down. Climbing costs airspeed."],["Shift","Fold the wings into a dive."],["X","Flare to trade speed for lift before landing."],["E","Extend talons in flight. While settled, eat, feed an owlet or release a small catch for a hunting lesson."],["L · Q","Listen for prey, alarm calls and begging. Cycle through sounds with Q."],["F","Fly with a companion, follow a begging call, feed a fledgling directly or stoop toward a rustle. With hunting guidance off, fly the stoop yourself."],["R · N","Approach a perch ahead, including unmarked dead branches, or return to the nest."],["B","Break off an approach. Steering also takes over."],["C · V","Change view or adapt your vision to darkness."],["H · Z","Call and listen for an answer, or turn to watch the young at the nest."],["T · G","T waits on a perch. After your first meal, or after feeding both owlets, T rests until dawn. G changes the weather."],["Shift T","Rest until dusk. Press T again to stop waiting."],["M · J","Open the map or field notes."],["I · U","Toggle flight readings or hide all overlays."],["O · Esc","Mute or open this guide."],["Enter · K","Continue or end the hunting lesson."]],id=[["Left stick","Bank and pitch. Press it in to flare before landing, or to wait while perched."],["Right stick","Look around. Press it in to begin or end the hunting lesson."],["A · B","Launch or flap with A. Follow a sound or feed a fledgling directly with B."],["X · Y","Listen or change your view."],["LT · RT","Tuck your wings or extend your talons. At home LT watches the nest. On a perch RT feeds the young or releases prey."],["LB · RB","Approach a perch or return home."],["D-pad","Up cycles sounds, down adapts vision, left calls, right breaks off an approach."],["View · Menu","Open the map, or pause and open this guide."],["In this guide","Move with the D-pad or left stick. A selects, B goes back, LB and RB change page."]],nd=[["Drag","Look around while perched. Pinch or scroll to zoom."],["Fly","Hold Fly or Flap to climb and release to glide."],["Steer","Drag on the left to steer in flight. Drag on the right to look."],["Listen","Tap Listen and cycle through calls and rustles. Tap the scene to follow a call or stoop."],["Dive","Drag all the way down on the left to tuck."],["Catch","Hold Talons as you reach the ring to catch prey. Steer upward with Talons held to flare."],["Nest","Return to feed the young. Tap Watch them grow for a closer look, or Field notes to compare mornings."]];function aa(s,t,e){return`<details ${e?"open":""}><summary>${s}</summary><dl class="keys">${t.map(([i,n])=>`<div><dt>${i}</dt><dd>${n}</dd></div>`).join("")}</dl></details>`}function Fy(s){const t=s.records.firstFlight;return`${s.records.preview&&!t?'<button class="text-btn" data-manage="scenes">Back to playable scenes</button>':s.records.testBuild?`<a class="text-btn" href="${t?"./":"./flight/"}">${t?"Resume test season":"Replay first flight"}</a> · <a class="text-btn" href="./scenes/">Try playable scenes</a>`:""}<p class="lead">Hunt at dusk, find a mate and raise two owlets until they can hunt on their own.</p>
 <button type="button" class="text-btn" data-invoke="lesson">${s.lesson.active?"End the hunting lesson":"Practice a hunt"}</button>
 <p>Bank gently with ${s.touch?"a sideways drag on the left":s.gamepad?"the left stick":"A or D"}. Hold ${s.touch?"Flap":s.gamepad?"A":"Space"} to beat your wings and release to glide. ${s.touch?"Tap Perch":s.gamepad?"Press LB":"Press R"} to find a branch for your first hunt.</p>
 <p>Wingbeats flush prey from ten metres away, so finish every approach in a glide. Once you launch toward a rustle, a ring as wide as your reach marks the animal and a small dot shows where your glide will touch down. Steer the dot onto the ring and hold your talons out as you arrive. Time slows while your feet are out near prey.</p>
 <p>Wind carries you sideways, and a steep bank costs lift. A silent drop from a branch reaches about three times its height. Farther than that, flap first and glide the last stretch.</p>
 ${s.touch?aa("Touch",nd,!0):""}
 ${s.gamepad?aa("Gamepad",id,!0):""}
 ${aa("Keyboard",Iy,!s.touch&&!s.gamepad)}
 <details><summary>Mouse</summary>
 <p>Drag to orbit the perched owl. Use the owl’s view or wide view to aim a launch. In flight, drag to steer or hold Alt and drag to look. Scroll to zoom. Right-click to listen. Click while listening to stoop toward the sound.</p>
 </details>
 ${s.touch?"":aa("Touch",nd,!1)}
 ${s.gamepad?"":aa("Gamepad",id,!1)}
 <details><summary>Finding a mate</summary>
 <p>Start with a hunt. Eat on the ground or on a perch. Spend your first night exploring, or find a branch and rest until dawn. Long flights and long rests cost energy. You can turn away from mobbing crows or call to scatter them.</p>
 <p>At first light, listen for a low hoot. Call into the valley. Listen for the higher voice. Follow it to the fork of the nest tree and call there again. Wait for her answer.</p>
 <p>Choose Fly with her (F, gamepad B) to match her course, or launch and steer by hand. Stay close and match her pace. When she calls again, answer in flight and take the lead. A steady course lets her come alongside. Choose Match flight to rejoin after a separation. Once you’re a pair, return to the nest tree and rest together.</p></details>
 <details><summary>Raising the young</summary>
 <p>Your mate warms the clutch. Bring her a catch each night and rest until dawn. The eggs hatch on successive mornings. Watch her divide your catch between the chicks. Later, you’ll feed the young directly.</p>
 <p>Fill both circles before first light. Each catch goes to the hungrier owlet first. A small catch may only fill part of a circle. Surplus food stays in the nest. Young owls need more food as their wings develop.</p>
 <p>Watch the nest to see the next milestone. Once both young have eaten their share, rest until dawn from any perch. Compare mornings in Field notes. A lean night slows growth, and steady feeding restores condition.</p>
 <p>The owlets climb out onto branches, exercise their wings and try short flights. After they leave the tree, carry a catch and listen. Follow a begging call to the right perch. Release a vole or mouse there for an older fledgling to chase. Wait a few seconds to feed it directly. Practice helps it hunt independently. Later, stay quietly on its branch to watch it hunt wild prey.</p>
 <p>The valley clock takes four and a half minutes per hour. With faster growth, a full night of care stands in for about six days of development. Switch it off in Settings for one day at a time.</p></details>
 <details><summary>Calls and nest alarms</summary>
 <p>A harsh call, claws on bark, caws or an unfamiliar hoot can interrupt a rest. Fly home and stand guard. Calling from the tree can drive off an intruder sooner. A rival owl can hear you from farther away. If an owlet falls, stay close while it climbs back up.</p>
 <p>Ignoring an alarm can cost cached food or leave an owlet shaken and slow to feed. Wildlife encounters can be turned off in Settings. Listening quiets the surroundings and brings sounds ahead into focus. Adapted vision brightens the shadows and reveals eyeshine.</p></details>`}function Ny(s){if(Cl(s.age)==="Independent")return"Dispersed";const t=Math.floor(s.behind);return[q1(s),s.strength>.75?"":Y1(s),t?t+(t===1?" day":" days")+" behind":"On schedule"].filter(Boolean).join(" · ")}function Uy(s){if(s.brood.attended)return s.brood.satisfied?"Family fed":"Your mate is waiting";const t=s.brood.tonight,e=s.brood.loneDependent;return e>=0?(e?"Younger ":"Elder ")+Lr(t[e]):t.every(i=>i>=1)?"Both fed":t.map((i,n)=>(n?"Younger ":"Elder ")+Lr(i)).join(" · ")}function ky(s,t){const e=s.world.brood,i=e.dawns,n={hatched:e.attended?e.hatched:void 0,ages:e.young.map(d=>d.age),strength:e.young.map(d=>d.strength)},a=[{hatched:e.clutch?0:void 0,ages:e.clutch?[0,0]:Pl,strength:[1,1]},...i,n],r=[e.clutch?"The clutch":"First evening",...i.map(d=>"Dawn "+d.night),"Today"],o=i.at(-1),c=o&&n.hatched===o.hatched&&n.ages.every((d,u)=>Math.abs(d-o.ages[u])<.035)?i.length:a.length-1,l=i.length?[e.mature?0:Math.max(0,c-1),c]:[c],h=document.createElement("div");h.className="album";for(const[d,u]of l.entries()){const f=document.createElement("figure");f.className="plate-study",f.innerHTML=`<canvas></canvas>
      <figcaption>${i.length?`<select aria-label="${d?"Right":"Left"} portrait">${r.map((x,y)=>`<option value="${y}">${x}</option>`).join("")}</select>`:"<b>Today</b>"}
      <span></span></figcaption>`;const p=f.querySelector("span"),v=f.querySelector("select"),g=f.querySelector("canvas"),m=x=>{const y=a[x],M=y.ages.map((w,T)=>(T?"Younger":"Elder")+" · "+(T>=(y.hatched??2)?"Egg":Math.floor(w)+" d"));p.textContent=M.join("   /   "),g.setAttribute("aria-label",r[x]+". "+M.join(". ")),s.portrait(g,y)};v&&(v.value=String(u),v.addEventListener("change",()=>m(Number(v.value)))),m(u),h.append(f)}t.append(h)}function zy(s,t){const e=s.bird,i=s.brood,n=s.courtship;if(n)return`<p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  <h3>${_u(s)}</h3><p>${my(s)}</p>
  <dl class="entries"><div><dt>Condition</dt><dd>${n.condition}</dd></div>
  <div><dt>Prey caught</dt><dd>${s.caught}</dd></div>
  <div><dt>Meals</dt><dd>${n.meals}</dd></div>
  <div><dt>Distance flown</dt><dd>${Math.round(e.travel)} m</dd></div>
  ${n.found?"<div><dt>Companion</dt><dd>"+(n.chapter==="paired"?"Your mate":"A female owl")+"</dd></div>":""}</dl>
  ${n.chapter==="paired"?'<h3>Replay</h3><div class="file-actions"><button type="button" data-film="river">'+ll.river+"</button></div>":""}
  <h3>Recent observations</h3><ol class="history"></ol>`;const a=i.dawns.at(-1),r=a?Su(a,i.dawns.at(-2)):null,o=i.young.map(u=>u.age),c=i.loneDependent,l=i.attended?"Hunt for your mate each night. She keeps the eggs warm and feeds each new chick.":i.mature?"Both owls now hunt on their own. The valley is still yours to fly.":(c<0?"Feed both owlets each night until they can hunt on their own. ":"Keep feeding the "+Ye[c]+" owlet each night. ")+Pr(Math.max(...o.filter(u=>u<he))).next,h=s.journey?["river"]:[];i.clutch&&(h.push("opening"),i.hatched>0&&h.push("hatch"),i.hatched>1&&h.push("siblings"),i.attended||h.push("loss"));const d=_r(s);return`<div class="family-heading"><p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  ${s.home?'<button type="button" class="text-btn" data-invoke="watch">'+(t?"Look out over the valley":"Watch the nest")+"</button>":""}</div>
  <div id="portraits"></div>
  ${bu(o,i.clutch?.hatched)}
  <p class="forecast">${r&&a&&(!i.mature||a.ages.every(u=>u>=he))?"<b>Dawn "+a.night+" · "+r.title+"</b> "+r.line:l}</p>
 <dl class="entries brood-record">${i.young.map((u,f)=>f>=i.hatched?`<div><dt>${f?"Second":"First"} egg<small>Nest tree</small></dt><dd>${f?"Incubating":"Pipping"}<small>Under your mate</small></dd></div>`:`<div><dt>${f?"Younger":"Elder"} · ${Cl(u.age)}<small>${u.age>=he?"Independent":se[i.sites[f]].name+" · "+Math.floor(u.age)+" days"}</small></dt><dd>${i.startled[f]?"Settling after an alarm":Ny(u)}<small>${Pr(u.age).name}${i.catches[f]?" · "+i.catches[f]+" practice "+(i.catches[f]===1?"catch":"catches"):""}${i.wildMeals[f]?" · "+i.wildMeals[f]+" unaided":""}</small></dd></div>`).join("")}
 ${os(s.air.hour)&&!i.mature?`<div><dt>Tonight</dt><dd>${Uy(s)}</dd></div>`:""}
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
 ${h.length?'<h3>Replay</h3><div class="file-actions">'+h.map(u=>'<button type="button" data-film="'+u+'">'+ll[u]+"</button>").join("")+"</div>":""}
 <h3>Recent observations</h3><ol class="history"></ol>`}const By=[["guided","Guide hunting approaches"],["focus","Slow time during a strike"],["markers","Show the source of rustles and calls"],["hints","Show control hints"],["readout","Show flight readings"],["reduced","Reduce camera motion"],["invert","Invert pitch controls"]];function Oy(s){const t=s.prefs,e={auto:"Automatic",high:"High detail",balanced:"Balanced",low:"Performance"},i=(a,r)=>Object.entries(a).map(([o,c])=>`<option value="${o}" ${r===o?"selected":""}>${c}</option>`).join(""),n=(a,r)=>`<label class="option">${r}<input type="checkbox" name="${a}" ${t[a]?"checked":""}></label>`;return`<h3>Sound</h3>
 <label class="option">Volume<input aria-label="Volume" type="range" min="0" max="100" value="${Math.round(t.volume*100)}" name="volume"></label>
 ${n("music","Music in courtship and at milestones")}
 ${n("muted","Mute")}
 <h3>Simulation</h3>
 <label class="option">Camera<select name="view">${i(Object.fromEntries(gr.map(a=>[a,$d[a]])),t.view)}</select></label>
 <label class="option">Rendering<select name="quality">${i(e,t.quality)}</select></label>
 ${By.map(([a,r])=>n(a,r)).join("")}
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
 <p id="error" role="status"></p>`}class Gy{constructor(t){this.s=t;const e=this.dialog;e.innerHTML=`<div class="spread">
    <div class="mast"><span id="site"></span><button class="resume" data-invoke="resume">Resume <svg width="20" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M1 8h19m-7-6 7 6-7 6" stroke="currentColor" stroke-width="1.4"/></svg></button></div>
    <nav>${Dy}</nav>
    <section class="page" tabindex="-1"></section>
    <div class="quick"><button data-invoke="call">Call</button><button data-invoke="wait">Wait</button><button data-invoke="weather">Weather</button><button data-invoke="night">Vision</button></div>
    <div class="pad-help" aria-hidden="true"><span><kbd>A</kbd>Select</span><span><kbd>B</kbd>Back</span><span><kbd>LB</kbd><kbd>RB</kbd>Page</span><span><kbd>Right stick</kbd>Scroll</span></div>
   </div>`,this.content=e.querySelector(".page");const i=()=>delete e.dataset.input;e.addEventListener("pointerdown",i),e.addEventListener("keydown",i),e.addEventListener("cancel",n=>{n.preventDefault(),this.s.action("resume")}),e.addEventListener("click",n=>{const a=n.target;if(a===e){this.s.action("resume");return}const r=a.closest("button")?.dataset;if(r)if(r.panel)this.show(r.panel);else if(r.film)t.replay(r.film);else if(r.invoke){const o=r.invoke;o==="resume"||o==="fullscreen"||t.action("resume"),t.action(o)}else r.manage==="export"?t.records.download(t.world,t.prefs):r.manage==="scenes"&&t.records.preview?location.reload():r.manage==="load"?this.file.click():r.manage==="new"?this.confirm({world:_n.solo(),prefs:t.prefs},!0):r.manage==="confirm"&&this.pending&&(t.restore(this.pending),this.pending=null,t.action("resume"))}),this.file.addEventListener("change",async()=>{const n=this.file.files?.[0];if(this.file.value="",!!n)try{if(n.size>128e3)throw Error();const a=ol(await n.text());e.open&&this.confirm(a,!1)}catch{const a=document.getElementById("error");a&&(a.textContent="Could not open this copy. Your current record is unchanged.")}}),e.addEventListener("input",n=>{const a=n.target;if(!(a instanceof HTMLInputElement||a instanceof HTMLSelectElement))return;const r=t.prefs;if(a.name==="volume")r.volume=Number(a.value)/100;else if(a.name==="quality")r.quality=a.value;else if(a.name==="view")r.view=a.value;else if(a instanceof HTMLInputElement&&a.type==="checkbox"&&a.name in r)Object.assign(r,{[a.name]:a.checked});else return;t.changed()}),document.addEventListener("fullscreenchange",()=>{this.dialog.open&&this.current==="settings"&&this.show("settings")})}s;dialog=document.querySelector("dialog");file=document.querySelector("#load");content;pending=null;current="guide";confirm(t,e){this.pending=t;const i=t.world;this.content.innerHTML=`<h2>${e?"Begin a new brood?":"Restore field record?"}</h2>
   <p>${e?"Start alone over the west meadow on the first evening.":"Day "+i.air.day+" · "+ca(i.air.hour)+" · "+i.brood.served+" deliveries."} This will replace your current field record.</p><div class="file-actions"><button data-panel="settings">Cancel</button><button data-manage="export">Export current</button><button data-manage="confirm">${e?"Begin":"Restore"}</button></div>`,this.content.querySelector("button")?.focus()}show(t){const e=this.s,i=e.world,n=i.air;this.current=t,this.pending=null;const a=this.dialog,r=this.content,o=!a.open;if(a.dataset.page=t,a.querySelector("#site").textContent=Hr(i.bird.x,i.bird.z)+" · "+ca(n.hour)+" · "+Ul[n.weather]+" · "+Aa(n.windFrom)+" "+n.windSpeed.toFixed(1)+" m/s",a.querySelectorAll("nav button").forEach(c=>c.setAttribute("aria-current",c.dataset.panel===t?"page":"false")),a.querySelector("[data-invoke=wait]").disabled=i.bird.flying,a.querySelector("[data-invoke=night]").textContent=i.vision?"Natural vision":"Night vision",r.innerHTML=t==="notes"?zy(i,e.camera.watchingNest):t==="guide"?Fy(e):t==="settings"?Oy(e):"",t==="map"&&r.append(Ay(i,c=>{e.action("resume"),e.world.go(se[c])})),t==="notes"){i.courtship||ky(e,r.querySelector("#portraits"));for(const c of i.entries){const l=document.createElement("li"),h=document.createElement("small");h.textContent="Day "+c.day+" · "+ca(c.hour)+" · "+c.place,l.append(h,document.createTextNode(c.note)),r.querySelector(".history").append(l)}}r.scrollTop=0,o&&(e.gamepad?a.dataset.input="pad":delete a.dataset.input,a.showModal(),a.querySelector(".resume").focus())}close(){this.dialog.close(),this.pending=null}items(){return Array.from(this.dialog.querySelectorAll("button, select, input, summary")).filter(t=>!t.matches(":disabled, .landmark")&&t.getClientRects().length>0)}regain(){if(!this.dialog.open)return;const t=document.activeElement;(!t||t===document.body||!this.dialog.contains(t))&&this.dialog.querySelector("nav [aria-current=page]")?.focus()}navigate(t){const e=this.dialog;if(!e.open)return;if(e.dataset.input="pad",t==="back"){this.pending?(this.show("settings"),this.regain()):this.s.action("resume");return}if(t==="previous"||t==="next"){const a=Object.keys(wu),r=a.indexOf(this.current);this.show(a[(r+(t==="next"?1:a.length-1))%a.length]),e.querySelector("nav [aria-current=page]").focus();return}const i=this.items(),n=document.activeElement;t==="up"||t==="down"?this.step(i,t==="down"?1:-1):!n||!i.includes(n)?this.regain():t==="accept"?(n instanceof HTMLSelectElement?this.adjust(n,i,1):n instanceof HTMLInputElement&&n.type==="range"||n.click(),this.regain()):this.adjust(n,i,t==="right"?1:-1)}adjust(t,e,i){const n=()=>{t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))};if(t instanceof HTMLSelectElement){const a=t.options.length;t.selectedIndex=(t.selectedIndex+i+a)%a,n()}else if(t instanceof HTMLInputElement&&t.type==="range"){const a=Number(t.min||0),r=Number(t.max||100);t.value=String(j(Number(t.value)+i*(r-a)/20,a,r)),n()}else{const a=t.parentElement?.closest("nav, .quick, .file-actions, .coordinates");if(!a)return;const r=e.filter(c=>a.contains(c)),o=r[r.indexOf(t)+i];if(!o)return;a.matches("nav")&&this.show(o.dataset.panel),o.focus()}}step(t,e){const i=this.content,n=i.getBoundingClientRect(),a=f=>i.contains(f),r=f=>{const p=f.getBoundingClientRect();return p.bottom>n.top+1&&p.top<n.bottom-1},o=f=>f.closest("nav, .quick, .file-actions"),c=document.activeElement;let l=c?t.indexOf(c):-1;l>=0&&a(t[l])&&!r(t[l])&&(l=-1);let h;if(l>=0){const f=o(t[l]);let p=l+e;for(;f&&t[p]&&o(t[p])===f;)p+=e;h=t[p]}else{const f=p=>!!(i.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING);h=(e>0?t:[...t].reverse()).find(p=>{if(!a(p))return f(p)===e>0;const v=p.getBoundingClientRect();return e>0?v.bottom>n.top+1:v.top<n.bottom-1})}const d=h&&o(h);d&&(h=d.matches("nav")?d.querySelector("[aria-current=page]"):t.find(f=>o(f)===d));const u=e>0?i.scrollHeight-i.clientHeight-i.scrollTop:i.scrollTop;if((l<0||a(t[l]))&&u>2){const f=h&&a(h)?h.getBoundingClientRect():null;if((f?e>0?f.bottom-n.bottom:n.top-f.top:1/0)>n.height*.55){this.scroll(e*Math.min(u,n.height*.55));return}}h&&(h.focus({preventScroll:!0}),h.scrollIntoView({block:"nearest"}))}drift=0;scroll(t){if(!this.dialog.open)return;this.dialog.dataset.input="pad";const e=this.content;this.drift+=t;const i=Math.trunc(this.drift);this.drift-=i,e.scrollTop+=i;const n=document.activeElement;if(n&&n!==e&&e.contains(n)){const a=n.getBoundingClientRect(),r=e.getBoundingClientRect();(a.bottom<=r.top+1||a.top>=r.bottom-1)&&e.focus({preventScroll:!0})}}}async function Hy(s){const t=[...s.querySelectorAll("button[data-record]")];let e=0,i=!1;const n=r=>{const o=t.indexOf(document.activeElement);t[(o+r+t.length)%t.length].focus()};s.addEventListener("cancel",r=>r.preventDefault()),s.addEventListener("keydown",r=>{const o=r.key==="ArrowUp"||r.key==="ArrowLeft"?-1:r.key==="ArrowDown"||r.key==="ArrowRight"?1:0;o&&(r.preventDefault(),n(o))}),s.showModal();const a=await new Promise(r=>{let o=!1,c=!1;const l=()=>{let h;try{h=Array.from(navigator.getGamepads()).find(d=>d?.connected)}catch{return}if(h){const[d,u]=h.axes,f=h.buttons[12]?.pressed||h.buttons[14]?.pressed||d<-.6||u<-.6?-1:h.buttons[13]?.pressed||h.buttons[15]?.pressed||d>.6||u>.6?1:0;if(f&&!o&&n(f),o=!!f,h.buttons[0]?.pressed)c=!0;else if(c){i=!0;const p=t.find(v=>v===document.activeElement);r((p??t[0]).dataset.record);return}}else c=o=!1;e=requestAnimationFrame(l)};for(const h of t)h.addEventListener("click",()=>r(h.dataset.record));e=requestAnimationFrame(l)});return cancelAnimationFrame(e),s.close(),s.remove(),{selected:a,gamepad:i}}const qi=s=>"<kbd>"+s+"</kbd>";function Vy(s){const t=s.prefs.invert;if(s.touch)return{flap:"Flap",aim:"Put it on the ring by dragging on the left side of the screen: "+(t?"up":"down")+" brings it nearer, "+(t?"down":"up")+" carries it farther.",talons:"Talons",nearer:"Drag "+(t?"up":"down"),farther:"drag "+(t?"down":"up"),turn:"short drags left and right",others:"lift your other thumb"};if(s.gamepad)return{flap:qi("A"),aim:"Put it on the ring with the left stick: "+(t?"push forward":"pull back")+" to bring it nearer, "+(t?"pull back":"push forward")+" to carry it farther.",talons:qi("RT"),nearer:(t?"Push":"Pull")+" the stick "+(t?"forward":"back"),farther:t?"pull it back":"push it forward",turn:"small movements of the stick",others:"centre the stick"};const e=qi(t?"W":"S"),i=qi(t?"S":"W");return{flap:qi("Space"),aim:"Put it on the ring: "+qi("A")+" and "+qi("D")+" turn, "+e+" brings it nearer, "+i+" carries it farther.",talons:qi("E"),nearer:"Hold "+e,farther:"tap "+i,turn:"short taps of "+qi("A")+" and "+qi("D"),others:"let go of the other keys"}}class Wy{constructor(t){this.sim=t,this.root.addEventListener("click",e=>{const i=e.target.closest("button");i&&(i.blur(),t.engage(),t.action(i.dataset.act))})}sim;root=document.getElementById("coach");shade=document.getElementById("focus");veil=document.getElementById("veil");last="";dim=-1;cut(){this.veil.animate([{opacity:1},{opacity:1,offset:.2},{opacity:0}],{duration:520,easing:"ease-out"})}copy(t){const e=this.sim,i=e.world,n=e.lesson,a=e.gamepad,r=Vy(e),o=n.prey?Oe[n.prey.species].name.toLowerCase():"vole",c=a?"A":"Enter",l=["skip",a?"R3":"K","End lesson",!0],h=[["confirm",c,"Try again"],l],d="First hunt · Try again";switch(t){case"offer":return{step:"",title:"First hunt",text:"Practice from this branch. Time pauses at each step.",acts:[a?["lesson","R3","Begin"]:["confirm","Enter","Begin"],["skip",a?"":"K","Not now",!0]]};case"listen":return{step:"First hunt · 1 of 4",title:"Listen",text:"You hunt by ear. Stay on the branch and listen for movement in the grass.",acts:[["listen",a?"X":"L","Listen"],l]};case"find":return{step:"First hunt · 2 of 4",title:"Find the rustle",text:"A "+o+" is feeding "+Math.round(n.distance)+" m out. The ring marks its last sound. Launch toward it.",acts:[["hunt",a?"B":"F","Launch"],l]};case"glide":return{step:"First hunt · 3 of 4",title:"Glide in silence",text:"Wingbeats are loud, so stay off "+r.flap+". The small dot shows where your glide will touch down. "+r.aim,acts:[["confirm",c,"Continue"],l]};case"talons":return{step:"First hunt · 4 of 4",title:"Talons",text:i.guided?"Hold "+r.talons+" and "+r.others+". With its feet out, the owl reaches for the ring itself"+(i.slow?", and time slows while it closes.":"."):"Hold "+r.talons+" and keep the dot on the ring. Your feet swing forward to reach"+(i.slow?", and time slows while they are out.":"."),acts:[["confirm",e.touch?"":a?"RT":"E","Talons out"],l]};case"caught":return i.courtship?{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.courtship.chapter==="solitary"?" in your talons. Eat here or take it to a branch. You can roost there until dawn.":" in your talons. Eat while you’re settled."),acts:[["use",a?"RT":"E","Eat"],["confirm","","Close",!0]]}:{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.brood.attended?" in your talons. Bring it to your mate at the nest.":" in your talons. Carry it home to feed the young. You can practice again from the field guide."),acts:[["home",a?"RB":"N","Return to nest"],["confirm","","Close",!0]]};case"flushed":return{step:d,title:"It heard you",text:"Wingbeats carry across the meadow. Once you launch, stay off "+r.flap+" and glide.",acts:h};case"late":return{step:d,title:"Talons came late",text:"You passed over it with your feet tucked. Hold "+r.talons+" before you arrive.",acts:h};case"high":return{step:d,title:"Too high",text:"Your feet passed above it. "+r.nearer+" until the dot sits on the ring before you arrive.",acts:h};case"wide":return{step:d,title:"Just wide",text:"You passed beside it. Line the dot up early with "+r.turn+".",acts:h};case"cover":return{step:d,title:"It slipped away",text:"It reached cover before you did. Launch soon after you hear it.",acts:h};case"flapped":return{step:d,title:"Too much wing",text:"Flapping carried you up and past it. Once you launch, stay off "+r.flap+" and let the glide bring you down.",acts:h};case"landed":return{step:d,title:"Down early",text:"You touched down before reaching it. Watch the dot: if it falls short of the ring, "+r.farther+" to stretch the glide.",acts:h};default:return{step:d,title:"Off the branch",text:"The practice starts from the perch, with a rustle to follow.",acts:h}}}update(){const t=this.sim,e=t.lesson,i=t.world,n=t.paused?null:e.card??(t.offering?"offer":null),a=t.paused?0:Math.max(i.focus*.85,e.held?.7:0);Math.abs(a-this.dim)>.004&&(this.dim=a,this.shade.style.opacity=a.toFixed(3));const r=n?[n,e.held,t.touch,t.gamepad,t.prefs.invert,i.guided,i.slow,e.prey?.species,n==="find"?Math.round(e.distance):0].join("/"):"";if(r===this.last||(this.last=r,this.root.hidden=!n,!n))return;const o=this.copy(n);this.root.classList.toggle("held",e.held),this.root.classList.toggle("offer",n==="offer"),this.root.innerHTML=`<p class="step">${o.step}${e.held?"<b>Time held</b>":""}</p><h2>${o.title}</h2><p class="text">${o.text}</p><div class="acts">${o.acts.map(([c,l,h,d])=>`<button type="button" data-act="${c}"${d?' class="quiet"':""}>${t.touch||!l?"":qi(l)}<span>${h}</span></button>`).join("")}</div>`,this.root.getAnimations().forEach(c=>c.cancel()),t.prefs.reduced||this.root.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:320,easing:"ease-out"})}}const fn=document.getElementById("world"),Ns=document.getElementById("opening"),ur=Ns.querySelector("#progress div"),Ho=()=>new Promise(s=>requestAnimationFrame(()=>s()));function zl(s){const t=document.getElementById("problem");document.getElementById("progress").hidden=!0,Ns.hidden=!1,Ns.classList.remove("ready"),t.hidden=!1,t.textContent=s;const e=document.createElement("button");e.textContent="Try again",e.onclick=()=>location.reload(),t.append(e)}class Xy{constructor(t,e=new xu){this.habitat=t,this.records=e;const i=this.records.load(matchMedia("(prefers-reduced-motion: reduce)").matches);this.world=i.world,this.prefs=i.prefs,this.audio=new dy,this.records.preview&&!this.records.firstFlight&&this.audio.activate(),this.lesson=this.teach(),this.attach(),this.hud=new Ty(this),this.coach=new Wy(this),this.controls=new py(this,fn),this.guide=new Gy(this),this.cinema=new Ly(this.audio,(n,a)=>{n||(this.world.finishScene(a),this.started=!0,this.save()),this.controls.clear(),this.camera.resetSession(),this.camera.mode=this.filmView,this.habitat.owl.resetPose(),this.last=0,this.hud.show(3),this.render(0),n?this.open("notes"):fn.focus({preventScroll:!0})},()=>this.prefs.muted||!this.prefs.volume),this.fit(),window.addEventListener("resize",()=>{cancelAnimationFrame(this.resizing),this.resizing=requestAnimationFrame(()=>{this.fit(),this.paused&&this.render(0)})}),document.addEventListener("visibilitychange",()=>{this.last=0,document.hidden?(this.cinema.running?this.audio.pause(!0):this.started&&!this.paused&&this.open("guide"),this.save()):this.cinema.running&&this.audio.pause(!1)}),window.addEventListener("pagehide",()=>this.save()),fn.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.save(),this.paused=!0,this.audio.pause(!0),zl("The graphics device disconnected. Reload to continue from your last perch.")}),fn.addEventListener("webglcontextrestored",()=>location.reload()),this.world.pending&&this.startFilm(this.world.pending),this.cinema.running?this.project(0):this.render(0)}habitat;records;world;prefs;lesson;coach;cinema;suited=new Map;controls;guide;hud;audio;last=0;written=0;resizing=0;warned=!1;started=!1;fps=0;elapsed=0;frames=0;paused=!1;touch=matchMedia("(pointer: coarse)").matches;gamepad=!1;portrait(t,e){this.habitat.portrait(t,e)}get camera(){return this.habitat.camera}filmView="follow";replay(t){this.resume(),this.startFilm(t,!0)}startFilm(t,e=!1){if(this.prefs.reduced&&!e){this.world.finishScene(),this.save();return}e||this.save(),this.controls.clear(),this.filmView=this.camera.mode,this.camera.mode="follow",this.camera.resetSession(),this.habitat.owl.resetPose(),this.cinema.start(t,e,this.world),this.last=0}project(t){const e=this.cinema.running;if(document.hidden)return;const i=this.cinema.held?0:Math.min(.1,t);this.cinema.held||e.advance(i,this.audio),this.habitat.update(e.world,i,e.name==="river"?void 0:e),this.habitat.draw(e.world),this.audio.update(e.world,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.cinema.paint(),e.end&&this.cinema.end()}teach(){const t=new Px(this.world);return t.moved=()=>{this.camera.resetSession(),this.habitat.owl.resetPose(),this.coach.cut()},t.ended=()=>{this.prefs.coach=!1,this.save()},t}get offering(){const t=this.world,e=t.bird.perch;if(!this.prefs.coach||this.hud?.hidden||this.lesson.active||t.caught>0||!e||t.listening||t.carry||t.guide||t.air.skipping||this.camera.watchingNest||t.encounters.alert||!this.lesson.calm)return!1;let i=this.suited.get(e);return i===void 0&&this.suited.set(e,i=this.lesson.suits(e)),i}attach(){const t=this.world;t.brood.fast=this.prefs.fast,t.hints=this.prefs.hints,t.encounters.enabled=this.prefs.encounters,t.guided=this.prefs.guided,t.slow=this.prefs.focus,t.sound=e=>this.audio.emit(e,t),this.camera.reduced=this.prefs.reduced,this.camera.set(this.prefs.view,t)}fit(){this.habitat.resize(fn.clientWidth,fn.clientHeight,this.prefs.quality)}save(t=!1){!this.started&&!t||(this.records.store(this.world,this.prefs,t),this.written=performance.now())}open(t){this.paused=!0,this.controls.clear(),this.audio.pause(!0),this.hud.update(),this.coach.update(),this.save(),this.guide.show(t)}resume(){this.paused&&(this.guide.close(),this.paused=!1,this.last=0,this.controls.clear(),this.audio.pause(!1),this.hud.show(2.8),fn.focus({preventScroll:!0}))}navigate(t){this.paused&&this.guide.navigate(t)}scroll(t){this.paused&&this.guide.scroll(t)}engage(){this.started=!0,this.paused||this.audio.activate(),this.hud.show(2.7)}changed(){const t=this.prefs;this.camera.reduced=t.reduced,this.camera.mode!==t.view&&this.camera.set(t.view,this.world),this.world.brood.fast=t.fast,this.world.hints=t.hints,this.world.encounters.enabled=t.encounters,this.world.guided=t.guided,this.world.slow=t.focus,!t.guided&&this.world.guide?.to.kind==="hunt"&&this.world.abort(),t.quality!==this.habitat.quality&&this.fit(),this.save()}restore(t){this.audio.cut(),this.world=t.world,this.prefs=t.prefs,this.lesson=this.teach(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.fit(),this.save(!0)}action(t){if(this.cinema?.running){(t==="confirm"||t==="takeoff"||t==="pause"||t==="skip")&&(this.audio.activate(),this.cinema.held&&t!=="pause"&&t!=="skip"?this.cinema.begin():this.cinema.end());return}if(t==="look"){this.hud.show(2.7);return}this.engage();const e=this.world,i=e.bird;if(t==="confirm"){if(this.paused||this.lesson.act(t))return;e.courtship&&e.carry&&!i.flying?t="use":e.courtship?.ready&&!e.listening?t="hunt":this.offering?t="lesson":t=e.listening?"hunt":"takeoff"}if(t==="skip"||t==="lesson"){if(this.paused)return;this.lesson.active?this.lesson.stop():t==="lesson"?this.lesson.begin():this.hud.flyingLesson?this.hud.acts.flight.finish():this.offering&&(this.prefs.coach=!1,this.save());return}if(t==="pause"||t==="resume"){this.paused?this.resume():t==="pause"&&this.open("guide");return}if(t==="guide"||t==="settings"||t==="map"||t==="notes"){this.paused&&t===this.guide.current?this.resume():this.open(t);return}if(t==="fullscreen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>e.say("Fullscreen is unavailable in this window"));return}if(!(this.paused||this.lesson.act(t)))switch(t){case"takeoff":case"flap":i.flying||e.courtship?.takeWing(e,!1)||(e.abort(),e.launch());break;case"release":(e.guide||e.courtship?.assisted)&&(e.abort(),e.say("Free flight",1.4));break;case"perch":{let n=e.perchAhead();if(this.hud.flyingLesson&&!e.approaching&&!this.lesson.suits(n)){const a=xa.filter(r=>this.lesson.suits(r));a.length&&(n=e.perchAhead(a))}e.go(n);break}case"home":e.go(Ot);break;case"feet":case"use":i.flying?e.strikeTime=.45:e.offer();break;case"hunt":e.hunt();break;case"listen":e.listen();break;case"next":case"previous":e.nextSound(t==="next"?1:-1);break;case"watch":e.home?(e.tendNest(),this.camera.watchNest(e),this.prefs.view=this.camera.mode):e.say("Return to the nest tree to watch the young");break;case"call":e.callOut();break;case"night":e.vision=!e.vision,e.say(e.vision?"Adapting to low light":"Natural vision",1.65);break;case"weather":e.air.change(),e.say(Ul[e.air.weather],2.1);break;case"wait":case"dusk":e.rest(t==="dusk");break;case"view":this.camera.cycle(e),this.prefs.view=this.camera.mode,e.say($d[this.camera.mode],1.5);break;case"instrument":this.prefs.readout=!this.prefs.readout;break;case"quiet":this.hud.hidden=!this.hud.hidden;break;case"sound":this.prefs.muted=!this.prefs.muted,e.say(this.prefs.muted?"Sound off":"Sound on",1.6);break}}render(t){const e=this.world;this.habitat.update(e,t),this.habitat.draw(e),this.audio.update(e,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.hud.update(t),this.coach.update()}start(){this.hud.show(.5),this.tick(performance.now())}tick=t=>{const e=this.last===0?0:Math.max(0,(t-this.last)*.001);if(this.last=t,this.controls.poll(Math.min(e,.1)),!this.paused&&!this.cinema.running&&this.world.pending&&this.startFilm(this.world.pending),this.cinema.running)this.project(e);else if(!this.paused){this.lesson.update();const i=this.lesson.held?0:Math.min(e,.12)*this.world.tempo;this.habitat.timing(e),this.world.advance(i),this.render(i),this.elapsed+=e,this.frames++,this.elapsed>=1&&(this.fps=this.frames/this.elapsed,this.elapsed=0,this.frames=0),this.started&&t-this.written>7400&&this.save(),!this.warned&&this.started&&!this.audio.available&&(this.world.say("Audio unavailable · Visual rustles enabled"),this.prefs.markers=!0,this.warned=!0)}requestAnimationFrame(this.tick)};inspect(){const t=this.world,e=t.bird,i=this.camera.lens;return{scene:this.cinema.running?.name??null,sceneTime:this.cinema.running?.time??null,vigil:!!t.vigil,chapter:t.courtship?.chapter??(t.brood.attended?"brooding":t.brood.mature?"independence":"raising"),fullness:t.journey?.full??null,selfMeals:t.journey?.meals??null,assisted:t.courtship?.assisted??!1,followed:t.courtship?.followed??null,led:t.courtship?.led??null,wingmate:t.courtship?.found?[t.courtship.wingmate.x,t.courtship.wingmate.y,t.courtship.wingmate.z]:null,eggs:t.brood.empty?0:2-t.brood.hatched,mate:t.brood.attended||t.courtship?.chapter==="paired",mode:e.mode,position:[e.x,e.y,e.z],heading:e.heading,airspeed:e.speed,agl:e.agl,stamina:e.stamina,phase:t.air.phase,hour:t.air.hour,weather:t.air.weather,perch:e.perch?.name??null,carry:t.carry,caught:t.caught,delivered:t.brood.served,age:t.brood.young.map(n=>n.age),meals:t.brood.tonight.slice(),young:t.young.map(n=>({position:[n.x,n.y,n.z],spread:n.spread,site:t.brood.sites[n.i]})),nights:t.nights,encounter:t.courtship?.attack?"crows":t.encounters.alert?.kind??null,voice:t.signal?.label??null,practice:t.practice?.time??null,wildMeals:t.brood.wildMeals.slice(),skipping:t.air.skipping,watching:this.camera.watchingNest,approach:t.guide?.to.kind??null,view:this.camera.mode,fov:i.fov,eyes:[i.position.x,i.position.y,i.position.z],hearing:t.listening,signal:t.selected?.id??null,adapted:t.vision,paused:this.paused,audio:this.audio.active,muted:this.prefs.muted,call:t.calls,storage:this.records.local,readout:this.prefs.readout,lesson:this.lesson.stage,card:this.lesson.card,held:this.lesson.held,offer:this.offering,tempo:t.tempo,mark:t.mark?.id??null,talons:t.input.feet,tucked:t.input.tuck,scale:this.habitat.scale,fps:Math.round(this.fps)}}}async function qy(){const s=fn.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!s){zl("Noctua needs WebGL 2. Enable graphics acceleration in your browser or try a different device.");return}const t=new S1({canvas:fn,context:s,antialias:!1,powerPreference:"high-performance"});ur.style.transform="scaleX(.08)";const e=await E1(h=>{ur.style.transform="scaleX("+(.08+.59*h)+")"});await Ho();const i=new Mx(t,e);ur.style.transform="scaleX(.84)",await Ho();const n=document.querySelector("#moments"),a=n?await Hy(n):null,r=document.documentElement.hasAttribute("data-test-build"),o=r&&!n&&document.documentElement.hasAttribute("data-first-flight"),c=new Xy(i,new xu(a?.selected,r,o));a?.gamepad&&(c.gamepad=!0,c.touch=!1),ur.style.transform="scaleX(1)",await Ho(),c.start();const l=Object.freeze({inspect:()=>c.inspect()});Object.defineProperty(window,"noctua",{value:l}),Object.defineProperty(window,"nightfall",{value:l}),Ns.classList.add("ready"),window.setTimeout(()=>{Ns.classList.contains("ready")&&(Ns.hidden=!0)},800)}qy().catch(s=>{console.error(s),zl("The valley could not load. For offline play, open the complete Noctua.html file.")});
