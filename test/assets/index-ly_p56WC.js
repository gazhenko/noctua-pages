const yc="attached",Zu="detached";const wi="srgb",Nr="srgb-linear",Ur="linear",Ae="srgb";const _c="300 es";function ju(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ra(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ju(){const s=Ra("canvas");return s.style.display="block",s}const bc={};function Mc(...s){const t="THREE."+s.shift();console.log(t,...s)}function Ed(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=Ed(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ye(...s){s=Ed(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Tr(...s){const t=s.join(" ");t in bc||(bc[t]=!0,Yt(...s))}function Qu(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}const tf={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};class gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uo=Math.PI/180,al=180/Math.PI;function Qs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[s&255]+mi[s>>8&255]+mi[s>>16&255]+mi[s>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function ge(s,t,e){return Math.max(t,Math.min(e,s))}function ef(s,t){return(s%t+t)%t}function fo(s,t,e){return(1-e)*s+e*t}function nf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Rl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(s,t){if(t.constructor===Float32Array)return s;const e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function af(s,t){if(t.constructor===Float32Array)return s;const e=Rl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}const sc=class sc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sc.prototype.isVector2=!0;let ee=sc;class De{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=a[r+0],f=a[r+1],m=a[r+2],v=a[r+3];if(d!==v||c!==u||l!==f||h!==m){let g=c*u+l*f+h*m+d*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),y=Math.sin(x);p=Math.sin(p*x)/y,o=Math.sin(o*x)/y,c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+v*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+m*o,d=d*p+v*o;const x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=a[r],u=a[r+1],f=a[r+2],m=a[r+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(a/2),u=c(i/2),f=c(n/2),m=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-l)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-n)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+r*o+n*l-a*c,this._y=n*h+r*c+a*o-i*l,this._z=a*h+r*l+i*c-n*o,this._w=r*h-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,a=-a,r=-r,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+a*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ac=class ac{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*n-o*i),h=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+c*l+r*d-o*h,this.y=i+c*h+o*l-a*d,this.z=n+c*d+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-a*o,this.y=a*r-i*c,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return po.copy(this).projectOnVector(t),this.sub(po)}reflect(t){return this.sub(po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ac.prototype.isVector3=!0;let Z=ac;const po=new Z,Sc=new De,rc=class rc{constructor(t,e,i,n,a,r,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l)}set(t,e,i,n,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=i,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],v=n[0],g=n[3],p=n[6],x=n[1],y=n[4],M=n[7],S=n[2],T=n[5],_=n[8];return a[0]=r*v+o*x+c*S,a[3]=r*g+o*y+c*T,a[6]=r*p+o*M+c*_,a[1]=l*v+h*x+d*S,a[4]=l*g+h*y+d*T,a[7]=l*p+h*M+d*_,a[2]=u*v+f*x+m*S,a[5]=u*g+f*y+m*T,a[8]=u*p+f*M+m*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-i*a*h+i*o*c+n*a*l-n*r*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*r-o*l,u=o*c-h*a,f=l*a-r*c,m=e*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(n*l-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(h*e-n*c)*v,t[5]=(n*a-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*r+l*o)+r+t,-n*l,n*c,-n*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(t,e)),this}rotate(t){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rc.prototype.isMatrix3=!0;let jt=rc;const mo=new jt,wc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){const s={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Ae&&(n.r=Sn(n.r),n.g=Sn(n.g),n.b=Sn(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ae&&(n.r=Os(n.r),n.g=Os(n.g),n.b=Os(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?Ur:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Nr]:{primaries:t,whitePoint:i,transfer:Ur,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:wc,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),s}const me=rf();function Sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vs;class of{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vs===void 0&&(vs=Ra("canvas")),vs.width=t.width,vs.height=t.height;const n=vs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ra("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=Sn(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Sn(e[i]/255)*255):e[i]=Sn(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lf=0;class Cl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(go(n[r].image)):a.push(go(n[r]))}else a=go(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function go(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?of.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}let cf=0;const vo=new Z;class di extends gs{constructor(t=di.DEFAULT_IMAGE,e=di.DEFAULT_MAPPING,i=1001,n=1001,a=1006,r=1008,o=1023,c=1009,l=di.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Qs(),this.name="",this.source=new Cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=300;di.DEFAULT_ANISOTROPY=1;const oc=class oc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(f+1)/2,S=(p+1)/2,T=(h+u)/4,_=(d+v)/4,w=(m+g)/4;return y>M&&y>S?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=T/i,a=_/i):M>S?M<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(M),i=T/n,a=w/n):S<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(S),i=_/a,n=w/a),this.set(i,n,a,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oc.prototype.isVector4=!0;let be=oc;class hf extends gs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];const n=i.count;for(let a=0;a<n;a++)this.textures[a]=new di({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Cl(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends hf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ad extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const jr=class jr{constructor(t,e,i,n,a,r,o,c,l,h,d,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,c,l,h,d,u,f,m,v,g)}set(t,e,i,n,a,r,o,c,l,h,d,u,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jr().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,i=t.elements,n=1/xs.setFromMatrixColumn(t,0).length(),a=1/xs.setFromMatrixColumn(t,1).length(),r=1/xs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,m=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-v*l,e[9]=-o*c,e[2]=v-u*l,e[6]=m+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u+v*o,e[4]=m*o-f,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-m,e[6]=v+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,v=l*d;e[0]=u-v*o,e[4]=-r*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=r*h,e[9]=v-u*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,f=r*d,m=o*h,v=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,m=o*c,v=o*l;e[0]=c*h,e[4]=v-u*d,e[8]=m*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*c,f=r*l,m=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=r*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,ff)}lookAt(t,e,i){const n=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),Pn.crossVectors(i,Li),Pn.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),Pn.crossVectors(i,Li)),Pn.normalize(),Wa.crossVectors(Li,Pn),n[0]=Pn.x,n[4]=Wa.x,n[8]=Li.x,n[1]=Pn.y,n[5]=Wa.y,n[9]=Li.y,n[2]=Pn.z,n[6]=Wa.z,n[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],y=i[7],M=i[11],S=i[15],T=n[0],_=n[4],w=n[8],A=n[12],E=n[1],I=n[5],N=n[9],z=n[13],R=n[2],F=n[6],G=n[10],O=n[14],L=n[3],k=n[7],B=n[11],W=n[15];return a[0]=r*T+o*E+c*R+l*L,a[4]=r*_+o*I+c*F+l*k,a[8]=r*w+o*N+c*G+l*B,a[12]=r*A+o*z+c*O+l*W,a[1]=h*T+d*E+u*R+f*L,a[5]=h*_+d*I+u*F+f*k,a[9]=h*w+d*N+u*G+f*B,a[13]=h*A+d*z+u*O+f*W,a[2]=m*T+v*E+g*R+p*L,a[6]=m*_+v*I+g*F+p*k,a[10]=m*w+v*N+g*G+p*B,a[14]=m*A+v*z+g*O+p*W,a[3]=x*T+y*E+M*R+S*L,a[7]=x*_+y*I+M*F+S*k,a[11]=x*w+y*N+M*G+S*B,a[15]=x*A+y*z+M*O+S*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15],x=c*f-l*u,y=o*f-l*d,M=o*u-c*d,S=r*f-l*h,T=r*u-c*h,_=r*d-o*h;return e*(v*x-g*y+p*M)-i*(m*x-g*S+p*T)+n*(m*y-v*S+p*_)-a*(m*M-v*T+g*_)}determinantAffine(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[1],r=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(r*h-o*l)-i*(a*h-o*c)+n*(a*l-r*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],x=e*o-i*r,y=e*c-n*r,M=e*l-a*r,S=i*c-n*o,T=i*l-a*o,_=n*l-a*c,w=h*v-d*m,A=h*g-u*m,E=h*p-f*m,I=d*g-u*v,N=d*p-f*v,z=u*p-f*g,R=x*z-y*N+M*I+S*E-T*A+_*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/R;return t[0]=(o*z-c*N+l*I)*F,t[1]=(n*N-i*z-a*I)*F,t[2]=(v*_-g*T+p*S)*F,t[3]=(u*T-d*_-f*S)*F,t[4]=(c*E-r*z-l*A)*F,t[5]=(e*z-n*E+a*A)*F,t[6]=(g*M-m*_-p*y)*F,t[7]=(h*_-u*M+f*y)*F,t[8]=(r*N-o*E+l*w)*F,t[9]=(i*E-e*N-a*w)*F,t[10]=(m*T-v*M+p*x)*F,t[11]=(d*M-h*T-f*x)*F,t[12]=(o*A-r*I-c*w)*F,t[13]=(e*I-i*A+n*w)*F,t[14]=(v*y-m*S-g*x)*F,t[15]=(h*S-d*y+u*x)*F,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*r,0,l*c-n*o,h*c+n*r,a*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,d=o+o,u=a*l,f=a*h,m=a*d,v=r*h,g=r*d,p=o*d,x=c*l,y=c*h,M=c*d,S=i.x,T=i.y,_=i.z;return n[0]=(1-(v+p))*S,n[1]=(f+M)*S,n[2]=(m-y)*S,n[3]=0,n[4]=(f-M)*T,n[5]=(1-(u+p))*T,n[6]=(g+x)*T,n[7]=0,n[8]=(m+y)*_,n[9]=(g-x)*_,n[10]=(1-(u+v))*_,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let r=xs.set(n[0],n[1],n[2]).length();const o=xs.set(n[4],n[5],n[6]).length(),c=xs.set(n[8],n[9],n[10]).length();a<0&&(r=-r),Vi.copy(this);const l=1/r,h=1/o,d=1/c;return Vi.elements[0]*=l,Vi.elements[1]*=l,Vi.elements[2]*=l,Vi.elements[4]*=h,Vi.elements[5]*=h,Vi.elements[6]*=h,Vi.elements[8]*=d,Vi.elements[9]*=d,Vi.elements[10]*=d,e.setFromRotationMatrix(Vi),i.x=r,i.y=o,i.z=c,this}makePerspective(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,h=2*a/(e-t),d=2*a/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let m,v;if(c)m=a/(r-a),v=r*a/(r-a);else if(o===2e3)m=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(o===2001)m=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=2e3,c=!1){const l=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n);let m,v;if(c)m=1/(r-a),v=r/(r-a);else if(o===2e3)m=-2/(r-a),v=-(r+a)/(r-a);else if(o===2001)m=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};jr.prototype.isMatrix4=!0;let Gt=jr;const xs=new Z,Vi=new Gt,uf=new Z(0,0,0),ff=new Z(1,1,1),Pn=new Z,Wa=new Z,Li=new Z,Ec=new Gt,Ac=new De;class Ai{constructor(t=0,e=0,i=0,n=Ai.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ai.DEFAULT_ORDER="XYZ";class Pl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let pf=0;const Rc=new Z,ys=new De,hn=new Gt,Xa=new Z,na=new Z,mf=new Z,gf=new De,Cc=new Z(1,0,0),Pc=new Z(0,1,0),Lc=new Z(0,0,1),Dc={type:"added"},vf={type:"removed"},_s={type:"childadded",child:null},xo={type:"childremoved",child:null};class Qe extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qe.DEFAULT_UP.clone();const t=new Z,e=new Ai,i=new De,n=new Z(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new jt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Qe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Cc,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cc,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xa.copy(t):Xa.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(na,Xa,this.up):hn.lookAt(Xa,na,this.up),this.quaternion.setFromRotationMatrix(hn),n&&(hn.extractRotation(n.matrixWorld),ys.setFromRotationMatrix(hn),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),_s.child=t,this.dispatchEvent(_s),_s.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vf),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,i=t.y,n=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*n,a[13]+=i-a[1]*e-a[5]*i-a[9]*n,a[14]+=n-a[2]*e-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Qe.DEFAULT_UP=new Z(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ze extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xf={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xf)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},qa={h:0,s:0,l:0};function _o(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=me.workingColorSpace){if(t=ef(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=_o(r,a,t+1/3),this.g=_o(r,a,t),this.b=_o(r,a,t-1/3)}return me.colorSpaceToWorking(this,n),this}setStyle(t,e=wi){function i(a){a!==void 0&&parseFloat(a)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){const i=Rd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return me.workingToColorSpace(gi.copy(this),t),Math.round(ge(gi.r*255,0,255))*65536+Math.round(ge(gi.g*255,0,255))*256+Math.round(ge(gi.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(gi.copy(this),e);const i=gi.r,n=gi.g,a=gi.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case i:c=(n-a)/d+(n<a?6:0);break;case n:c=(a-i)/d+2;break;case a:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=wi){me.workingToColorSpace(gi.copy(this),t);const e=gi.r,i=gi.g,n=gi.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(qa);const i=fo(Ln.h,qa.h,e),n=fo(Ln.s,qa.s,e),a=fo(Ln.l,qa.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gi=new Zt;Zt.NAMES=Rd;class Ll{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new Ll(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ka extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Wi=new Z,dn=new Z,bo=new Z,un=new Z,bs=new Z,Ms=new Z,Ic=new Z,Mo=new Z,So=new Z,wo=new Z,To=new be,Eo=new be,Ao=new be;class Oi{constructor(t=new Z,e=new Z,i=new Z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Wi.subVectors(t,e),n.cross(Wi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){Wi.subVectors(n,e),dn.subVectors(i,e),bo.subVectors(t,e);const r=Wi.dot(Wi),o=Wi.dot(dn),c=Wi.dot(bo),l=dn.dot(dn),h=dn.dot(bo),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(r*h-o*c)*u;return a.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,i,n,a,r,o,c){return this.getBarycoord(t,e,i,n,un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,un.x),c.addScaledVector(r,un.y),c.addScaledVector(o,un.z),c)}static getInterpolatedAttribute(t,e,i,n,a,r){return To.setScalar(0),Eo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,i),Ao.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(To,a.x),r.addScaledVector(Eo,a.y),r.addScaledVector(Ao,a.z),r}static isFrontFacing(t,e,i,n){return Wi.subVectors(i,e),dn.subVectors(t,e),Wi.cross(dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Wi.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Oi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return Oi.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return Oi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;bs.subVectors(n,i),Ms.subVectors(a,i),Mo.subVectors(t,i);const c=bs.dot(Mo),l=Ms.dot(Mo);if(c<=0&&l<=0)return e.copy(i);So.subVectors(t,n);const h=bs.dot(So),d=Ms.dot(So);if(h>=0&&d<=h)return e.copy(n);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return r=c/(c-h),e.copy(i).addScaledVector(bs,r);wo.subVectors(t,a);const f=bs.dot(wo),m=Ms.dot(wo);if(m>=0&&f<=m)return e.copy(a);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(Ms,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Ic.subVectors(a,n),o=(d-h)/(d-h+(f-m)),e.copy(n).addScaledVector(Ic,o);const p=1/(g+v+u);return r=v*p,o=u*p,e.copy(i).addScaledVector(bs,r).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Zn{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Xi):Xi.fromBufferAttribute(a,r),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ya.copy(i.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),$a.subVectors(this.max,sa),Ss.subVectors(t.a,sa),ws.subVectors(t.b,sa),Ts.subVectors(t.c,sa),Dn.subVectors(ws,Ss),In.subVectors(Ts,ws),is.subVectors(Ss,Ts);let e=[0,-Dn.z,Dn.y,0,-In.z,In.y,0,-is.z,is.y,Dn.z,0,-Dn.x,In.z,0,-In.x,is.z,0,-is.x,-Dn.y,Dn.x,0,-In.y,In.x,0,-is.y,is.x,0];return!Ro(e,Ss,ws,Ts,$a)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,Ss,ws,Ts,$a))?!1:(Ka.crossVectors(Dn,In),e=[Ka.x,Ka.y,Ka.z],Ro(e,Ss,ws,Ts,$a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Xi=new Z,Ya=new Zn,Ss=new Z,ws=new Z,Ts=new Z,Dn=new Z,In=new Z,is=new Z,sa=new Z,$a=new Z,Ka=new Z,ns=new Z;function Ro(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){ns.fromArray(s,a);const o=n.x*Math.abs(ns.x)+n.y*Math.abs(ns.y)+n.z*Math.abs(ns.z),c=t.dot(ns),l=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ze=new Z,Za=new ee;let yf=0;class Be extends gs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Rl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}}class Cd extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Pd extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Oe extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}}const _f=new Zn,aa=new Z,Co=new Z;class En{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):_f.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);const e=aa.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(aa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Co)),this.expandByPoint(aa.copy(t.center).sub(Co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let bf=0;const Ui=new Gt,Po=new Qe,Es=new Z,Di=new Zn,ra=new Zn,ri=new Z;class li extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ju(t)?Pd:Cd)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new jt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Oe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Di.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){const i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(ri.addVectors(Di.min,ra.min),Di.expandByPoint(ri),ri.addVectors(Di.max,ra.max),Di.expandByPoint(ri)):(Di.expandByPoint(ra.min),Di.expandByPoint(ra.max))}Di.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)ri.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(ri));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ri.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(t,l),ri.add(Es)),n=Math.max(n,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Be(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],c=[],l=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new Z,c[A]=new Z;const h=new Z,d=new Z,u=new Z,f=new ee,m=new ee,v=new ee,g=new Z,p=new Z;function x(A,E,I){l[A]=l[E]=l[I]=1,h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,I),f.fromBufferAttribute(a,A),m.fromBufferAttribute(a,E),v.fromBufferAttribute(a,I),d.sub(h),u.sub(h),m.sub(f),v.sub(f);const N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(N),o[A].add(g),o[E].add(g),o[I].add(g),c[A].add(p),c[E].add(p),c[I].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,E=y.length;A<E;++A){const I=y[A],N=I.start,z=I.count;for(let R=N,F=N+z;R<F;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const M=new Z,S=new Z,T=new Z,_=new Z;function w(A){T.fromBufferAttribute(n,A),_.copy(T);const E=o[A];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),S.crossVectors(_,E);const N=S.dot(c[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,N)}for(let A=0,E=i.count;A<E;++A)l[A]&&w(A);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new Z,a=new Z,r=new Z,o=new Z,c=new Z,l=new Z,h=new Z,d=new Z;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(n,a),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new Be(u,h,d)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new li,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=t(c,i);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],d=a[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lo=new Z,Mf=new Z,Sf=new jt;class On{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Lo.subVectors(i,e).cross(Mf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){const n=t.delta(Lo),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Sf.getNormalMatrix(t),n=this.coplanarPoint(Lo).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let wf=0;class jn extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new On().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const pn=new Z,Do=new Z,ja=new Z,Ja=new Z;class za{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Do.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(Do);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ja),o=Ja.dot(this.direction),c=-Ja.dot(ja),l=Ja.lengthSq(),h=Math.abs(1-r*r);let d,u,f,m;if(h>0)if(d=r*c-o,u=r*o-c,m=a*h,d>=0)if(u>=-m)if(u<=m){const v=1/h;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Do).addScaledVector(ja,u),f}intersectSphere(t,e){if(t.radius<0)return null;pn.subVectors(t.center,this.origin);const i=pn.dot(this.direction),n=pn.dot(pn)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,c=i+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,n,a){const r=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-r.x,u=t.y-r.y,f=t.z-r.z,m=e.x-r.x,v=e.y-r.y,g=e.z-r.z,p=i.x-r.x,x=i.y-r.y,y=i.z-r.z,M=Math.abs(c),S=Math.abs(l),T=Math.abs(h);let _,w,A,E,I,N,z,R,F,G,O,L;if(M>=S&&M>=T?(A=c,N=d,F=m,L=p,c>=0?(_=l,w=h,E=u,I=f,z=v,R=g,G=x,O=y):(_=h,w=l,E=f,I=u,z=g,R=v,G=y,O=x)):S>=T?(A=l,N=u,F=v,L=x,l>=0?(_=h,w=c,E=f,I=d,z=g,R=m,G=y,O=p):(_=c,w=h,E=d,I=f,z=m,R=g,G=p,O=y)):(A=h,N=f,F=g,L=y,h>=0?(_=c,w=l,E=d,I=u,z=m,R=v,G=p,O=x):(_=l,w=c,E=u,I=d,z=v,R=m,G=x,O=p)),A===0)return null;const k=_/A,B=w/A,W=1/A,Y=E-k*N,et=I-B*N,V=z-k*F,tt=R-B*F,dt=G-k*L,ut=O-B*L,rt=dt*tt-ut*V,ot=Y*ut-et*dt,pt=V*et-tt*Y;if(n){if(rt<0||ot<0||pt<0)return null}else if((rt<0||ot<0||pt<0)&&(rt>0||ot>0||pt>0))return null;const ct=rt+ot+pt;if(ct===0)return null;const Et=W*(rt*N+ot*F+pt*L);return(ct>0?Et<0:Et>0)?null:this.at(Et/ct,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dl extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fc=new Gt,ss=new za,Qa=new En,Nc=new Z,tr=new Z,er=new Z,ir=new Z,Io=new Z,nr=new Z,Uc=new Z,sr=new Z;class Fe extends Qe{constructor(t=new li,e=new Dl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){nr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(Io.fromBufferAttribute(d,t),r?nr.addScaledVector(Io,h):nr.addScaledVector(Io.sub(e),h))}e.add(nr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(a),ss.copy(t.ray).recast(t.near),!(Qa.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Qa,Nc)===null||ss.origin.distanceToSquared(Nc)>(t.far-t.near)**2))&&(Fc.copy(a).invert(),ss.copy(t.ray).applyMatrix4(Fc),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,S=y;M<S;M+=3){const T=o.getX(M),_=o.getX(M+1),w=o.getX(M+2);n=ar(this,p,t,i,l,h,d,T,_,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);n=ar(this,r,t,i,l,h,d,x,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,v=u.length;m<v;m++){const g=u[m],p=r[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,S=y;M<S;M+=3){const T=M,_=M+1,w=M+2;n=ar(this,p,t,i,l,h,d,T,_,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const x=g,y=g+1,M=g+2;n=ar(this,r,t,i,l,h,d,x,y,M),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}}function Tf(s,t,e,i,n,a,r,o){let c;if(t.side===1?c=i.intersectTriangle(r,a,n,!0,o):c=i.intersectTriangle(n,a,r,t.side===0,o),c===null)return null;sr.copy(o),sr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(sr);return l<e.near||l>e.far?null:{distance:l,point:sr.clone(),object:s}}function ar(s,t,e,i,n,a,r,o,c,l){s.getVertexPosition(o,tr),s.getVertexPosition(c,er),s.getVertexPosition(l,ir);const h=Tf(s,t,e,i,tr,er,ir,Uc);if(h){const d=new Z;Oi.getBarycoord(Uc,tr,er,ir,d),n&&(h.uv=Oi.getInterpolatedAttribute(n,o,c,l,d,new ee)),a&&(h.uv1=Oi.getInterpolatedAttribute(a,o,c,l,d,new ee)),r&&(h.normal=Oi.getInterpolatedAttribute(r,o,c,l,d,new Z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new Z,materialIndex:0};Oi.getNormal(tr,er,ir,u.normal),h.face=u,h.barycoord=d}return h}const oa=new be,kc=new be,zc=new be,Ef=new be,Bc=new Gt,rr=new Z,Fo=new En,Oc=new Gt,No=new za;class Af extends Fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yc,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,rr),this.boundingSphere.expandByPoint(rr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),t.ray.intersectsSphere(Fo)!==!1&&(Oc.copy(n).invert(),No.copy(t.ray).applyMatrix4(Oc),!(this.boundingBox!==null&&No.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,No)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new be,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;kc.fromBufferAttribute(n.attributes.skinIndex,t),zc.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(oa.copy(e),e.set(0,0,0,0)):(oa.set(e.x,e.y,e.z,1),e.set(0,0,0)),oa.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const r=zc.getComponent(a);if(r!==0){const o=kc.getComponent(a);Bc.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Ef.copy(oa).applyMatrix4(Bc),r)}}return e.isVector4&&(e.w=oa.w),e.applyMatrix4(this.bindMatrixInverse)}}class Ld extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $s extends di{constructor(t=null,e=1,i=1,n,a,r,o,c,l=1003,h=1003,d,u){super(null,r,o,c,l,h,n,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gc=new Gt,Rf=new Gt;class Il{constructor(t=[],e=[]){this.uuid=Qs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Yt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:Rf;Gc.multiplyMatrices(o,e[a]),Gc.toArray(i,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new Il(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new $s(e,t,t,1023,1015);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const a=t.bones[i];let r=e[a];r===void 0&&(Yt("Skeleton: No bone found with UUID:",a),r=new Ld),this.bones.push(r),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,a=e.length;n<a;n++){const r=e[n];t.bones.push(r.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class kr extends Be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const As=new Gt,Hc=new Gt,or=[],Vc=new Zn,Cf=new Gt,la=new Fe,ca=new En;class Gs extends Fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Cf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),Vc.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(Vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),ca.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,As),Hc.multiplyMatrices(i,As),la.matrixWorld=Hc,la.raycast(t,or);for(let r=0,o=or.length;r<o;r++){const c=or[r];c.instanceId=a,c.object=this,e.push(c)}or.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(n*this.count),n,this.count,1028,1015));const a=this.morphTexture.source.data.data;let r=0;for(let l=0;l<i.length;l++)r+=i[l];const o=this.geometry.morphTargetsRelative?1:1-r,c=n*t;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new En,Pf=new ee(.5,.5),lr=new Z;class Ca{constructor(t=new On,e=new On,i=new On,n=new On,a=new On,r=new On){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=2e3,i=!1){const n=this.planes,a=t.elements,r=a[0],o=a[1],c=a[2],l=a[3],h=a[4],d=a[5],u=a[6],f=a[7],m=a[8],v=a[9],g=a[10],p=a[11],x=a[12],y=a[13],M=a[14],S=a[15];if(n[0].setComponents(l-r,f-h,p-m,S-x).normalize(),n[1].setComponents(l+r,f+h,p+m,S+x).normalize(),n[2].setComponents(l+o,f+d,p+v,S+y).normalize(),n[3].setComponents(l-o,f-d,p-v,S-y).normalize(),i)n[4].setComponents(c,u,g,M).normalize(),n[5].setComponents(l-c,f-u,p-g,S-M).normalize();else if(n[4].setComponents(l-c,f-u,p-g,S-M).normalize(),e===2e3)n[5].setComponents(l+c,f+u,p+g,S+M).normalize();else if(e===2001)n[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);const e=Pf.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(lr.x=n.normal.x>0?t.max.x:t.min.x,lr.y=n.normal.y>0?t.max.y:t.min.y,lr.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Wc=new Gt;class Fl{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){const a=e[n];Wc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ca),i[n].setFromProjectionMatrix(Wc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ca),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new Fl().copy(this)}}class Lf extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const zr=new Z,Br=new Z,Xc=new Gt,ha=new za,cr=new En,Uo=new Z,qc=new Z;class Df extends Qe{constructor(t=new li,e=new Lf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)zr.fromBufferAttribute(e,n-1),Br.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=zr.distanceTo(Br);t.setAttribute("lineDistance",new Oe(i,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(n),cr.radius+=a,t.ray.intersectsSphere(cr)===!1)return;Xc.copy(n).invert(),ha.copy(t.ray).applyMatrix4(Xc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=h.getX(v),x=h.getX(v+1),y=hr(this,t,ha,c,p,x,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=hr(this,t,ha,c,v,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let v=f,g=m-1;v<g;v+=l){const p=hr(this,t,ha,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=hr(this,t,ha,c,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function hr(s,t,e,i,n,a,r){const o=s.geometry.attributes.position;if(zr.fromBufferAttribute(o,n),Br.fromBufferAttribute(o,a),e.distanceSqToSegment(zr,Br,Uo,qc)>i)return;Uo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Uo);if(!(l<t.near||l>t.far))return{distance:l,point:qc.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Yc=new Z,$c=new Z;class If extends Df{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Yc.fromBufferAttribute(e,n),$c.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Yc.distanceTo($c);t.setAttribute("lineDistance",new Oe(i,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ff extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kc=new Gt,rl=new za,dr=new En,ur=new Z;class Nf extends Qe{constructor(t=new li,e=new Ff){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),dr.copy(i.boundingSphere),dr.applyMatrix4(n),dr.radius+=a,t.ray.intersectsSphere(dr)===!1)return;Kc.copy(n).invert(),rl.copy(t.ray).applyMatrix4(Kc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=u,v=f;m<v;m++){const g=l.getX(m);ur.fromBufferAttribute(d,g),Zc(ur,g,c,n,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=u,v=f;m<v;m++)ur.fromBufferAttribute(d,m),Zc(ur,m,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Zc(s,t,e,i,n,a,r){const o=rl.distanceSqToPoint(s);if(o<e){const c=new Z;rl.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Dd extends di{constructor(t=[],e=301,i,n,a,r,o,c,l,h){super(t,e,i,n,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class us extends di{constructor(t,e,i=1014,n,a,r,o=1003,c=1003,l,h=1026,d=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,n,a,r,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Id extends us{constructor(t,e=1014,i=301,n,a,r=1003,o=1003,c,l=1026){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,a,r,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Fd extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class fs extends li{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,i,e,t,r,a,0),m("z","y","x",1,-1,i,e,-t,r,a,1),m("x","z","y",1,1,t,i,e,n,r,2),m("x","z","y",1,-1,t,i,-e,n,r,3),m("x","y","z",1,-1,t,e,i,n,a,4),m("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2));function m(v,g,p,x,y,M,S,T,_,w,A){const E=M/_,I=S/w,N=M/2,z=S/2,R=T/2,F=_+1,G=w+1;let O=0,L=0;const k=new Z;for(let B=0;B<G;B++){const W=B*I-z;for(let Y=0;Y<F;Y++){const et=Y*E-N;k[v]=et*x,k[g]=W*y,k[p]=R,l.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[p]=T>0?1:-1,h.push(k.x,k.y,k.z),d.push(Y/_),d.push(1-B/w),O+=1}}for(let B=0;B<w;B++)for(let W=0;W<_;W++){const Y=u+W+F*B,et=u+W+F*(B+1),V=u+(W+1)+F*(B+1),tt=u+(W+1)+F*B;c.push(Y,et,tt),c.push(et,V,tt),L+=6}o.addGroup(f,L,A),f+=L,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Nl extends li{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),l(i),h(),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(a.slice(),3)),this.setAttribute("uv",new Oe(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new Z,M=new Z,S=new Z;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],M),f(e[T+2],S),c(y,M,S,x)}function c(x,y,M,S){const T=S+1,_=[];for(let w=0;w<=T;w++){_[w]=[];const A=x.clone().lerp(M,w/T),E=y.clone().lerp(M,w/T),I=T-w;for(let N=0;N<=I;N++)N===0&&w===T?_[w][N]=A:_[w][N]=A.clone().lerp(E,N/I)}for(let w=0;w<T;w++)for(let A=0;A<2*(T-w)-1;A++){const E=Math.floor(A/2);A%2===0?(u(_[w][E+1]),u(_[w+1][E]),u(_[w][E])):(u(_[w][E+1]),u(_[w+1][E+1]),u(_[w+1][E]))}}function l(x){const y=new Z;for(let M=0;M<a.length;M+=3)y.x=a[M+0],y.y=a[M+1],y.z=a[M+2],y.normalize().multiplyScalar(x),a[M+0]=y.x,a[M+1]=y.y,a[M+2]=y.z}function h(){const x=new Z;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const M=g(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;r.push(M,1-S)}m(),d()}function d(){for(let x=0;x<r.length;x+=6){const y=r[x+0],M=r[x+2],S=r[x+4],T=Math.max(y,M,S),_=Math.min(y,M,S);T>.9&&_<.1&&(y<.2&&(r[x+0]+=1),M<.2&&(r[x+2]+=1),S<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){const x=new Z,y=new Z,M=new Z,S=new Z,T=new ee,_=new ee,w=new ee;for(let A=0,E=0;A<a.length;A+=9,E+=6){x.set(a[A+0],a[A+1],a[A+2]),y.set(a[A+3],a[A+4],a[A+5]),M.set(a[A+6],a[A+7],a[A+8]),T.set(r[E+0],r[E+1]),_.set(r[E+2],r[E+3]),w.set(r[E+4],r[E+5]),S.copy(x).add(y).add(M).divideScalar(3);const I=g(S);v(T,E+0,x,I),v(_,E+2,y,I),v(w,E+4,M,I)}}function v(x,y,M,S){S<0&&x.x===1&&(r[y]=x.x-1),M.x===0&&M.z===0&&(r[y]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.vertices,t.indices,t.radius,t.detail)}}class Ul extends Nl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ul(t.radius,t.detail)}}class An extends li{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const x=p*u-r;for(let y=0;y<l;y++){const M=y*d-a;m.push(M,-x,0),v.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const y=x+l*p,M=x+l*(p+1),S=x+1+l*(p+1),T=x+1+l*p;f.push(y,M,T),f.push(M,S,T)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.width,t.height,t.widthSegments,t.heightSegments)}}class Jn extends li{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new Z,u=new Z,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const x=[],y=p/i,M=r+y*o,S=t*Math.cos(M),T=Math.sqrt(t*t-S*S);let _=0;p===0&&r===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const A=w/e,E=n+A*a;d.x=-T*Math.cos(E),d.y=S,d.z=T*Math.sin(E),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(A+_,1-y),x.push(l++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const y=h[p][x+1],M=h[p][x],S=h[p+1][x],T=h[p+1][x+1];(p!==0||r>0)&&f.push(y,M,T),(p!==i-1||c<Math.PI)&&f.push(M,S,T)}this.setIndex(f),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(v,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Ks(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];if(jc(n))n.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(jc(n[0])){const a=[];for(let r=0,o=n.length;r<o;r++)a[r]=n[r].clone();t[e][i]=a}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Si(s){const t={};for(let e=0;e<s.length;e++){const i=Ks(s[e]);for(const n in i)t[n]=i[n]}return t}function jc(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Uf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Nd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Ud={clone:Ks,merge:Si};var kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const i in t.uniforms){const n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(n.value);break;case"v3":this.uniforms[i].value=new Z().fromArray(n.value);break;case"v4":this.uniforms[i].value=new be().fromArray(n.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Bf extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gn extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kl extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Of extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cs={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Jc(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Jc(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Jc(s){try{const t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Gf{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Hf=new Gf;class Jr{constructor(t){this.manager=t!==void 0?t:Hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Rs=new WeakMap;class Vf extends Jr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=cs.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);else{let d=Rs.get(r);d===void 0&&(d=[],Rs.set(r,d)),d.push({onLoad:e,onError:n})}return r}const o=Ra("img");function c(){h(),e&&e(this);const d=Rs.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Rs.delete(this),a.manager.itemEnd(t)}function l(d){h(),n&&n(d),cs.remove(`image:${t}`);const u=Rs.get(this)||[];for(let f=0;f<u.length;f++){const m=u[f];m.onError&&m.onError(d)}Rs.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),cs.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Wf extends Jr{constructor(t){super(t)}load(t,e,i,n){const a=new di,r=new Vf(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class kd extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Qr extends kd{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const ko=new Gt,Qc=new Z,th=new Z;class Xf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qc),th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(th),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){ko.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ko,t.coordinateSystem,t.reversedDepth);const a=this._frameExtents,r=n?n.z/a.x:1,o=n?n.w/a.y:1,c=n?n.x/a.x:0,l=n?n.y/a.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const fr=new Z,pr=new De,en=new Z;let zd=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fr,pr,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,en.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(fr,pr,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fr,pr,en.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Fn=new Z,eh=new ee,ih=new ee;class Bi extends zd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,eh,ih),e.subVectors(ih,eh)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(uo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*n/c,e-=r.offsetY*i/l,n*=r.width/c,i*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ta extends zd{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qf extends Xf{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zs extends kd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new qf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Yf extends li{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const zo=new WeakMap;class $f extends Jr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Yt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Yt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=cs.get(`image-bitmap:${t}`);if(r!==void 0){if(a.manager.itemStart(t),r.then){r.then(l=>{zo.has(r)===!0?(n&&n(zo.get(r)),a.manager.itemError(t),a.manager.itemEnd(t)):(e&&e(l),a.manager.itemEnd(t))});return}setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return cs.add(`image-bitmap:${t}`,l),e&&e(l),a.manager.itemEnd(t),l}).catch(function(l){n&&n(l),zo.set(c,l),cs.remove(`image-bitmap:${t}`),a.manager.itemError(t),a.manager.itemEnd(t)});cs.add(`image-bitmap:${t}`,c),a.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Cs=-90,Ps=1;class ol extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Bi(Cs,Ps,t,e);n.layers=this.layers,this.add(n);const a=new Bi(Cs,Ps,t,e);a.layers=this.layers,this.add(a);const r=new Bi(Cs,Ps,t,e);r.layers=this.layers,this.add(r);const o=new Bi(Cs,Ps,t,e);o.layers=this.layers,this.add(o);const c=new Bi(Cs,Ps,t,e);c.layers=this.layers,this.add(c);const l=new Bi(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Kf extends Bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class zl{constructor(t){this.value=t}clone(){return new zl(this.value.clone===void 0?this.value:this.value.clone())}}const nh=new Gt;class Zf{constructor(t,e,i=0,n=1/0){this.ray=new za(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(t,e=!0,i=[]){return ll(t,this,i,e),i.sort(sh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)ll(t[n],this,i,e);return i.sort(sh),i}}function sh(s,t){return s.distance-t.distance}function ll(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)ll(a[r],t,e,!0)}}function ah(s,t,e,i){const n=jf(i);switch(e){case 1021:return s*t;case 1028:return s*t/n.components*n.byteLength;case 1029:return s*t/n.components*n.byteLength;case 1030:return s*t*2/n.components*n.byteLength;case 1031:return s*t*2/n.components*n.byteLength;case 1022:return s*t*3/n.components*n.byteLength;case 1023:return s*t*4/n.components*n.byteLength;case 1033:return s*t*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jf(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bd(){let s=null,t=!1,e=null,i=null;function n(a,r){i=s.requestAnimationFrame(n),e(a,r)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Jf(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const v=d[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:r}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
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
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u0=`#ifdef USE_IRIDESCENCE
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
#endif`,f0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B0=`#ifdef USE_GRADIENTMAP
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
}`,O0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,j0=`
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
#endif`,J0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,up=`#if defined( USE_MORPHCOLORS )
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
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,Mp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ep=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform float backgroundBlurriness;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Qf,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:i0,alphatest_fragment:n0,alphatest_pars_fragment:s0,aomap_fragment:a0,aomap_pars_fragment:r0,batching_pars_vertex:o0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:u0,bumpmap_pars_fragment:f0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:v0,color_fragment:x0,color_pars_fragment:y0,color_pars_vertex:_0,color_vertex:b0,common:M0,defaultnormal_vertex:S0,displacementmap_pars_vertex:w0,displacementmap_vertex:T0,emissivemap_fragment:E0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:W0,envmap_vertex:F0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:k0,fog_pars_fragment:z0,gradientmap_pars_fragment:B0,lightmap_pars_fragment:O0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:H0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:Z0,lights_fragment_begin:j0,lights_fragment_maps:J0,lights_fragment_end:Q0,lightprobes_pars_fragment:tp,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:np,logdepthbuf_vertex:sp,map_fragment:ap,map_pars_fragment:rp,map_particle_fragment:op,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:hp,morphinstance_vertex:dp,morphcolor_vertex:up,morphnormal_vertex:fp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:vp,normal_pars_fragment:xp,normal_pars_vertex:yp,normal_vertex:_p,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:Mp,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Tp,opaque_fragment:Ep,packing:Ap,premultiplied_alpha_fragment:Rp,project_vertex:Cp,dithering_fragment:Pp,dithering_pars_fragment:Lp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Np,shadowmap_vertex:Up,shadowmask_pars_fragment:kp,skinbase_vertex:zp,skinning_pars_vertex:Bp,skinning_vertex:Op,skinnormal_vertex:Gp,specularmap_fragment:Hp,specularmap_pars_fragment:Vp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Yp,uv_pars_fragment:$p,uv_pars_vertex:Kp,uv_vertex:Zp,worldpos_vertex:jp,background_vert:Jp,background_frag:Qp,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:im,cube_frag:nm,depth_vert:sm,depth_frag:am,distance_vert:rm,distance_frag:om,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:dm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:vm,meshnormal_vert:xm,meshnormal_frag:ym,meshphong_vert:_m,meshphong_frag:bm,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:wm,meshtoon_frag:Tm,points_vert:Em,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Pm,sprite_frag:Lm},At={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},on={basic:{uniforms:Si([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Si([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Si([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Si([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Si([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Zt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Si([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Si([At.points,At.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Si([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Si([At.common,At.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Si([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Si([At.sprite,At.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Si([At.common,At.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Si([At.lights,At.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};on.physical={uniforms:Si([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const mr={r:0,b:0,g:0},Dm=new Gt,Od=new jt;Od.set(-1,0,0,0,1,0,0,0,1);function Im(s,t,e,i,n,a){const r=new Zt(0);let o=n===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const M=x.backgroundBlurriness>0;y=t.get(y,M)}return y}function m(x){let y=!1;const M=f(x);M===null?g(r,o):M&&M.isColor&&(g(M,1),y=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,y){const M=f(y);M&&M.isCubeTexture?(l===void 0&&(l=new Fe(new fs(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Ks(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Od),l.material.toneMapped=me.getTransfer(M.colorSpace)!==Ae,(h!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Fe(new An(2,2),new ui({name:"BackgroundMaterial",uniforms:Ks(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=me.getTransfer(M.colorSpace)!==Ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,y){x.getRGB(mr,Nd(s)),e.buffers.color.setClear(mr.r,mr.g,mr.b,y,a)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,y=1){r.set(x),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(r,o)},render:m,addToRenderList:v,dispose:p}}function Fm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(I,N,z,R,F){let G=!1;const O=d(I,R,z,N);a!==O&&(a=O,l(a.object)),G=f(I,R,z,F),G&&m(I,R,z,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,M(I,N,z,R),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,N,z,R){const F=R.wireframe===!0;let G=i[N.id];G===void 0&&(G={},i[N.id]=G);const O=I.isInstancedMesh===!0?I.id:0;let L=G[O];L===void 0&&(L={},G[O]=L);let k=L[z.id];k===void 0&&(k={},L[z.id]=k);let B=k[F];return B===void 0&&(B=u(c()),k[F]=B),B}function u(I){const N=[],z=[],R=[];for(let F=0;F<e;F++)N[F]=0,z[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:R,object:I,attributes:{},index:null}}function f(I,N,z,R){const F=a.attributes,G=N.attributes;let O=0;const L=z.getAttributes();for(const k in L)if(L[k].location>=0){const W=F[k];let Y=G[k];if(Y===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;O++}return a.attributesNum!==O||a.index!==R}function m(I,N,z,R){const F={},G=N.attributes;let O=0;const L=z.getAttributes();for(const k in L)if(L[k].location>=0){let W=G[k];W===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));const Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),F[k]=Y,O++}a.attributes=F,a.attributesNum=O,a.index=R}function v(){const I=a.newAttributes;for(let N=0,z=I.length;N<z;N++)I[N]=0}function g(I){p(I,0)}function p(I,N){const z=a.newAttributes,R=a.enabledAttributes,F=a.attributeDivisors;z[I]=1,R[I]===0&&(s.enableVertexAttribArray(I),R[I]=1),F[I]!==N&&(s.vertexAttribDivisor(I,N),F[I]=N)}function x(){const I=a.newAttributes,N=a.enabledAttributes;for(let z=0,R=N.length;z<R;z++)N[z]!==I[z]&&(s.disableVertexAttribArray(z),N[z]=0)}function y(I,N,z,R,F,G,O){O===!0?s.vertexAttribIPointer(I,N,z,F,G):s.vertexAttribPointer(I,N,z,R,F,G)}function M(I,N,z,R){v();const F=R.attributes,G=z.getAttributes(),O=N.defaultAttributeValues;for(const L in G){const k=G[L];if(k.location>=0){let B=F[L];if(B===void 0&&(L==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),L==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),B!==void 0){const W=B.normalized,Y=B.itemSize,et=t.get(B);if(et===void 0)continue;const V=et.buffer,tt=et.type,dt=et.bytesPerElement,ut=tt===s.INT||tt===s.UNSIGNED_INT||B.gpuType===1013;if(B.isInterleavedBufferAttribute){const rt=B.data,ot=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,pt=B.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct,rt.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct);s.bindBuffer(s.ARRAY_BUFFER,V);for(let ct=0;ct<k.locationSize;ct++)y(k.location+ct,Y/k.locationSize,tt,W,ot*dt,(pt+Y/k.locationSize*ct)*dt,ut)}else{if(B.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)p(k.location+rt,B.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt);s.bindBuffer(s.ARRAY_BUFFER,V);for(let rt=0;rt<k.locationSize;rt++)y(k.location+rt,Y/k.locationSize,tt,W,Y*dt,Y/k.locationSize*rt*dt,ut)}}else if(O!==void 0){const W=O[L];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(k.location,W);break;case 3:s.vertexAttrib3fv(k.location,W);break;case 4:s.vertexAttrib4fv(k.location,W);break;default:s.vertexAttrib1fv(k.location,W)}}}}x()}function S(){A();for(const I in i){const N=i[I];for(const z in N){const R=N[z];for(const F in R){const G=R[F];for(const O in G)h(G[O].object),delete G[O];delete R[F]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;const N=i[I.id];for(const z in N){const R=N[z];for(const F in R){const G=R[F];for(const O in G)h(G[O].object),delete G[O];delete R[F]}}delete i[I.id]}function _(I){for(const N in i){const z=i[N];for(const R in z){const F=z[R];if(F[I.id]===void 0)continue;const G=F[I.id];for(const O in G)h(G[O].object),delete G[O];delete F[I.id]}}}function w(I){for(const N in i){const z=i[N],R=I.isInstancedMesh===!0?I.id:0,F=z[R];if(F!==void 0){for(const G in F){const O=F[G];for(const L in O)h(O[L].object),delete O[L];delete F[G]}delete z[R],Object.keys(z).length===0&&delete i[N]}}}function A(){E(),r=!0,a!==n&&(a=n,l(a.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Nm(s,t,e){let i;function n(c){i=c}function a(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function r(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];e.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Um(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(_){return!(_!==1023&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==1009&&_!==1015&&!w&&i.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Yt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:T}}function km(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new On,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!n||m===null||m.length===0||a&&!g)a?h(null):l();else{const x=a?0:i,y=x*4;let M=p.clippingState||null;c.value=M,M=h(m,u,y,f);for(let S=0;S!==y;++S)M[S]=e[S];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=f;y!==v;++y,M+=4)r.copy(d[y]).applyMatrix4(x,o),r.normal.toArray(g,M),g[M+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}class Bl extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Dd(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new fs(5,5,5),a=new ui({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=e;const r=new Fe(n,a),o=e.minFilter;return e.minFilter===1008&&(e.minFilter=1006),new ol(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const rh=256,zm=3,Bm=20,Gd=256,Hd=16,Om=3,Gm=new Z,Hm=new Zt;class Or{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ol(1,10,null),this._boxMesh=new Fe(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=Gm}=a,c=this._renderer;this._setSize(r);const l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Hm));const g=new ol(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rh,nf(t))}_fromTexture(t,e){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?rh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,e=oh(t,!1,!1),i=Math.log2(t)-zm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=oh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){const n=this._boxMesh,a=this._cubeCamera;n.material=i,a.renderTarget=t,a.activeMipmapLevel=e;const r=t.width>>e;t.viewport.set(0,0,r,r),a.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vm(),this._integrationMaterial=Wm());const e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Hd);for(let r=0;r<=i;r++){const o=Or.lodToRoughness(r,i);if(r>i-Om)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const c=o>0?Math.log2(e)+.5*Math.log2(6/(Gd*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xm());const i=this._blurMaterial,n=i.uniforms,a=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=a.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(a,0,i)}}function oh(s,t,e){return new Bl(s,{minFilter:1008,generateMipmaps:t,type:1016,colorSpace:Nr,depthBuffer:e})}function Ba(s,t,e){return new ui({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Vm(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function Wm(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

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
	`)}function Xm(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bm}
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
	`)}function lh(){return Ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ch(){return Ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qm(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?r(u):a(u)}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===303||f===304)if(t.has(u)){const m=t.get(u).texture;return o(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const v=new Bl(m.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,m=f===303||f===304,v=f===301||f===302;if(m||v){let g=e.get(u);const p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Or(s)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return m&&x&&x.height>0||v&&x&&c(x)?(i===null&&(i=new Or(s)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===303?u.mapping=301:f===304&&(u.mapping=302),u}function c(u){let f=0;const m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function l(u){const f=u.target;f.removeEventListener("dispose",l);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Ym(s){const t={};function e(i){if(t[i]!==void 0)return t[i];const n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Tr("WebGLRenderer: "+i+" extension not supported."),n}}}function $m(s,t,e,i){const n={},a=new WeakMap,r=new FinalizationRegistry(m=>delete n[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete n[m.id],r.unregister(m);const v=a.get(m);v&&(t.remove(v),a.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),r.register(v,v.id,v),e.memory.geometries++),v}function h(m){const v=m.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function d(m){const v=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const x=v!==null?v.array.length:g.array.length/3-1,y=g.count>=65535?Pd:Cd,M=new y(Math.ceil(x/3)*6,1),S=M.array;if(v!==null){const _=v.array;p=v.version;for(let w=0,A=0;w<x;w+=3){const E=_[w+0],I=_[w+1],N=_[w+2];S[A++]=E,S[A++]=I,S[A++]=I,S[A++]=N,S[A++]=N,S[A++]=E}}else{p=g.version;for(let _=0,w=0;_<x;_+=3){const A=_+0,E=_+1,I=_+2;S[w++]=A,S[w++]=E,S[w++]=E,S[w++]=I,S[w++]=I,S[w++]=A}}M.version=p;const T=a.get(m);T&&t.remove(T),a.set(m,M)}function u(m){const v=a.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&d(m)}else d(m);return a.get(m)}function f(){for(const m in n){const v=n[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Km(s,t,e){let i;function n(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,u){s.drawElements(i,u,a,d*r),e.update(u,i,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,a,d*r,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Zm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:ye("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function jm(s,t,e){const i=new WeakMap,n=new be;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let E=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var f=E;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const _=new Float32Array(S*T*4*d),w=new Ad(_,S,T,d);w.type=1015,w.needsUpdate=!0;const A=M*4;for(let I=0;I<d;I++){const N=p[I],z=x[I],R=y[I],F=S*T*4*I;for(let G=0;G<N.count;G++){const O=G*A;m===!0&&(n.fromBufferAttribute(N,G),_[F+O+0]=n.x,_[F+O+1]=n.y,_[F+O+2]=n.z,_[F+O+3]=0),v===!0&&(n.fromBufferAttribute(z,G),_[F+O+4]=n.x,_[F+O+5]=n.y,_[F+O+6]=n.z,_[F+O+7]=0),g===!0&&(n.fromBufferAttribute(R,G),_[F+O+8]=n.x,_[F+O+9]=n.y,_[F+O+10]=n.z,_[F+O+11]=R.itemSize===4?n.w:1)}}u={count:d,texture:w,size:new ee(S,T)},i.set(o,u),o.addEventListener("dispose",E)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Jm(s,t,e,i,n){let a=new WeakMap;function r(l){const h=n.render.frame,d=l.geometry,u=t.get(l,d);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return u}function o(){a=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Qm={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function tg(s,t,e,i,n,a){const r=new Ei(t,e,{type:s,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new li;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));const d=new Bf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Fe(h,d),f=new ta(-1,1,1,-1,0,1);let m=null,v=null,g=!1,p,x=null,y=[],M=!1;this.setSize=function(S,T){r.setSize(S,T),o!==null&&o.setSize(S,T),c!==null&&c.setSize(S,T);for(let _=0;_<y.length;_++){const w=y[_];w.setSize&&w.setSize(S,T)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;const T=r.width,_=r.height;y.length>0&&o===null&&(o=new Ei(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}),c=new Ei(T,_,{type:1016,depthBuffer:!1,stencilBuffer:!1}));const w=n===!0&&y.some(A=>A.needsDepthTexture===!0);w!==(r.depthTexture!==null)&&(w===!0&&l===null&&(l=new us(T,_),a===!0&&(l.format=1027,l.type=1020)),r.dispose(),r.depthTexture=w?l:null,r.resolveDepthBuffer=w,r.storeMultisampledDepthBuffer=w);for(let A=0;A<y.length;A++){const E=y[A];E.setSize&&E.setSize(T,_),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,T){if(g||S.toneMapping===0&&y.length===0)return!1;if(x=T,T!==null){const _=T.width,w=T.height;(r.width!==_||r.height!==w)&&this.setSize(_,w)}return M===!1&&S.setRenderTarget(r),p=S.toneMapping,S.toneMapping=0,!0},this.hasRenderPass=function(){return M},this.end=function(S,T){S.toneMapping=p,g=!0;let _=r,w=o;for(let A=0;A<y.length;A++){const E=y[A];E.enabled!==!1&&(E.render(S,w,_,T),E.needsSwap!==!1&&(_=w,w=w===o?c:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,d.defines={},me.getTransfer(m)===Ae&&(d.defines.SRGB_TRANSFER="");const A=Qm[v];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(x),S.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Vd=new di,Wd=new us(1,1),Xd=new Id(1),qd=new Ad,Yd=new df,$d=new Dd,hh=[],dh=[],uh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function ea(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=hh[n];if(a===void 0&&(a=new Float32Array(n),hh[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function ei(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ii(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function to(s,t){let e=dh[t];e===void 0&&(e=new Int32Array(t),dh[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function eg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2fv(this.addr,t),ii(e,t)}}function ng(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;s.uniform3fv(this.addr,t),ii(e,t)}}function sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4fv(this.addr,t),ii(e,t)}}function ag(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;ph.set(i),s.uniformMatrix2fv(this.addr,!1,ph),ii(e,i)}}function rg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;fh.set(i),s.uniformMatrix3fv(this.addr,!1,fh),ii(e,i)}}function og(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;uh.set(i),s.uniformMatrix4fv(this.addr,!1,uh),ii(e,i)}}function lg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function cg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2iv(this.addr,t),ii(e,t)}}function hg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;s.uniform3iv(this.addr,t),ii(e,t)}}function dg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4iv(this.addr,t),ii(e,t)}}function ug(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function fg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2uiv(this.addr,t),ii(e,t)}}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;s.uniform3uiv(this.addr,t),ii(e,t)}}function mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4uiv(this.addr,t),ii(e,t)}}function eo(s){return s.version===0&&(s.compareFunction=519,s.needsUpdate=!0),s}function gg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?a=eo(Wd):a=Vd,e.setTexture2D(t||a,n)}function vg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Yd,n)}function xg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=eo(Xd):a=$d,e.setTextureCube(t||a,n)}function yg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||qd,n)}function _g(s){switch(s){case 5126:return eg;case 35664:return ig;case 35665:return ng;case 35666:return sg;case 35674:return ag;case 35675:return rg;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return ug;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return yg}}function bg(s,t){s.uniform1fv(this.addr,t)}function Mg(s,t){const e=ea(t,this.size,2);s.uniform2fv(this.addr,e)}function Sg(s,t){const e=ea(t,this.size,3);s.uniform3fv(this.addr,e)}function wg(s,t){const e=ea(t,this.size,4);s.uniform4fv(this.addr,e)}function Tg(s,t){const e=ea(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Eg(s,t){const e=ea(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ag(s,t){const e=ea(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Rg(s,t){s.uniform1iv(this.addr,t)}function Cg(s,t){s.uniform2iv(this.addr,t)}function Pg(s,t){s.uniform3iv(this.addr,t)}function Lg(s,t){s.uniform4iv(this.addr,t)}function Dg(s,t){s.uniform1uiv(this.addr,t)}function Ig(s,t){s.uniform2uiv(this.addr,t)}function Fg(s,t){s.uniform3uiv(this.addr,t)}function Ng(s,t){s.uniform4uiv(this.addr,t)}function Ug(s,t,e){const i=this.cache,n=t.length,a=to(e,n);ei(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));let r;this.type===s.SAMPLER_2D_SHADOW?r=eo(Wd):r=Vd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,a[o])}function kg(s,t,e){const i=this.cache,n=t.length,a=to(e,n);ei(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Yd,a[r])}function zg(s,t,e){const i=this.cache,n=t.length,a=to(e,n);ei(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));let r;this.type===s.SAMPLER_CUBE_SHADOW?r=eo(Xd):r=$d;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,a[o])}function Bg(s,t,e){const i=this.cache,n=t.length,a=to(e,n);ei(i,a)||(s.uniform1iv(this.addr,a),ii(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||qd,a[r])}function Og(s){switch(s){case 5126:return bg;case 35664:return Mg;case 35665:return Sg;case 35666:return wg;case 35674:return Tg;case 35675:return Eg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ig;case 36295:return Fg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Bg}}class Gg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}}class Hg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Og(e.type)}}class Vg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Bo=/(\w+)(\])?(\[|\.)?/g;function mh(s,t){s.seq.push(t),s.map[t.id]=t}function Wg(s,t,e){const i=s.name,n=i.length;for(Bo.lastIndex=0;;){const a=Bo.exec(i),r=Bo.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===n){mh(e,l===void 0?new Gg(o,s,t):new Hg(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Vg(o),mh(e,d)),e=d}}}class Er{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);Wg(o,c,this)}const n=[],a=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):a.push(r);n.length>0&&(this.seq=n.concat(a))}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function gh(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Xg=37297;let qg=0;function Yg(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const vh=new jt;function $g(s){me._getMatrix(vh,me.workingColorSpace,s);const t=`mat3( ${vh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Ur:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xh(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+a+`

`+Yg(s.getShaderSource(t),o)}else return a}function Kg(s,t){const e=$g(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Zg={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function jg(s,t){const e=Zg[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const gr=new Z;function Jg(){me.getLuminanceCoefficients(gr);const s=gr.x.toFixed(4),t=gr.y.toFixed(4),e=gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function t1(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e1(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ga(s){return s!==""}function yh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _h(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const i1=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(s){return s.replace(i1,n1)}function n1(s,t){const e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cl(e)}const s1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(s){return s.replace(s1,a1)}function a1(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Mh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const r1={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function o1(s){return r1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const l1={302:"ENVMAP_MODE_REFRACTION"};function c1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":l1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h1={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function d1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":h1[s.combine]||"ENVMAP_BLENDING_NONE"}function u1(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=o1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c1(e),d=d1(e),u=Qg(e),f=t1(a),m=n.createProgram();let v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ga).join(`
`),g.length>0&&(g+=`
`)):(v=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),g=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==0?"#define TONE_MAPPING":"",e.toneMapping!==0?le.tonemapping_pars_fragment:"",e.toneMapping!==0?jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Kg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),r=cl(r),r=yh(r,e),r=_h(r,e),o=cl(o),o=yh(o,e),o=_h(o,e),r=bh(r),o=bh(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+v+r,y=p+g+o,M=gh(n,n.VERTEX_SHADER,x),S=gh(n,n.FRAGMENT_SHADER,y);n.attachShader(m,M),n.attachShader(m,S),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function T(E){if(s.debug.checkShaderErrors){const I=n.getProgramInfoLog(m)||"",N=n.getShaderInfoLog(M)||"",z=n.getShaderInfoLog(S)||"",R=I.trim(),F=N.trim(),G=z.trim();let O=!0,L=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,M,S);else{const k=xh(n,M,"vertex"),B=xh(n,S,"fragment");ye("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+k+`
`+B)}else R!==""?Yt("WebGLProgram: Program Info Log:",R):(F===""||G==="")&&(L=!1);L&&(E.diagnostics={runnable:O,programLog:R,vertexShader:{log:F,prefix:v},fragmentShader:{log:G,prefix:g}})}n.deleteShader(M),n.deleteShader(S),_=new Er(n,m),w=e1(n,m)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(m,Xg)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}let f1=0;class p1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){const n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new m1(t),e.set(t,i)),i}}class m1{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}}function g1(s){return s===1030||s===37490||s===36285}function v1(s,t,e,i,n,a){const r=new Pl,o=new p1,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,w,A,E,I,N){const z=E.fog,R=I.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||F,G),L=u[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Yt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const B=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,W=B!==void 0?B.length:0;let Y=0;R.morphAttributes.position!==void 0&&(Y=1),R.morphAttributes.normal!==void 0&&(Y=2),R.morphAttributes.color!==void 0&&(Y=3);let et,V,tt,dt;if(L){const wt=on[L];et=wt.vertexShader,V=wt.fragmentShader}else{et=_.vertexShader,V=_.fragmentShader;const wt=o.getVertexShaderStage(_),Ee=o.getFragmentShaderStage(_);o.update(_,wt,Ee),tt=wt.id,dt=Ee.id}const ut=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),ot=I.isInstancedMesh===!0,pt=I.isBatchedMesh===!0,ct=!!_.map,Et=!!_.matcap,Pt=!!O,Lt=Pt&&O.isPMREMTexture===!0,Dt=!!_.aoMap,zt=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,se=!!_.normalMap,ie=!!_.displacementMap,ae=!!_.emissiveMap,Ye=!!_.metalnessMap,Ne=!!_.roughnessMap,Te=_.anisotropy>0,q=_.clearcoat>0,ni=_.diffuseRoughness>0,Re=_.dispersion>0,Ce=_.retroreflectivity>0,xt=_.iridescence>0,Ve=_.sheen>0,Xt=_.transmission>0,Kt=Te&&!!_.anisotropyMap,U=q&&!!_.clearcoatMap,C=q&&!!_.clearcoatNormalMap,j=q&&!!_.clearcoatRoughnessMap,vt=ni&&!!_.diffuseRoughnessMap,ht=xt&&!!_.iridescenceMap,_t=xt&&!!_.iridescenceThicknessMap,Mt=Ve&&!!_.sheenColorMap,st=Ve&&!!_.sheenRoughnessMap,at=!!_.specularMap,bt=!!_.specularColorMap,H=!!_.specularIntensityMap,lt=Xt&&!!_.transmissionMap,$=Xt&&!!_.thicknessMap,ft=!!_.gradientMap,mt=!!_.alphaMap,yt=_.alphaTest>0,Nt=!!_.alphaHash,Qt=!!_.extensions;let gt=0;_.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(gt=s.toneMapping);const Ht=Lt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,te={shaderID:L,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:V,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:dt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:pt,batchingColor:pt&&I._colorsTexture!==null,instancing:ot,instancingColor:ot&&I.instanceColor!==null,instancingMorph:ot&&I.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ct,matcap:Et,envMap:Pt,envMapMode:Pt&&O.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?Ht.length-1:null,envMapSize:Lt?Ht[0].width:null,aoMap:Dt,lightMap:zt,bumpMap:Vt,normalMap:se,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:se&&_.normalMapType===1,normalMapTangentSpace:se&&_.normalMapType===0,packedNormalMap:se&&_.normalMapType===0&&g1(_.normalMap.format),metalnessMap:Ye,roughnessMap:Ne,anisotropy:Te,anisotropyMap:Kt,clearcoat:q,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:ni,diffuseRoughnessMap:vt,dispersion:Re,retroreflection:Ce,iridescence:xt,iridescenceMap:ht,iridescenceThicknessMap:_t,sheen:Ve,sheenColorMap:Mt,sheenRoughnessMap:st,specularMap:at,specularColorMap:bt,specularIntensityMap:H,transmission:Xt,transmissionMap:lt,thicknessMap:$,gradientMap:ft,opaque:_.transparent===!1&&_.blending===1&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:yt,alphaHash:Nt,combine:_.combine,mapUv:ct&&f(_.map.channel),aoMapUv:Dt&&f(_.aoMap.channel),lightMapUv:zt&&f(_.lightMap.channel),bumpMapUv:Vt&&f(_.bumpMap.channel),normalMapUv:se&&f(_.normalMap.channel),displacementMapUv:ie&&f(_.displacementMap.channel),emissiveMapUv:ae&&f(_.emissiveMap.channel),metalnessMapUv:Ye&&f(_.metalnessMap.channel),roughnessMapUv:Ne&&f(_.roughnessMap.channel),anisotropyMapUv:Kt&&f(_.anisotropyMap.channel),clearcoatMapUv:U&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(_.sheenRoughnessMap.channel),specularMapUv:at&&f(_.specularMap.channel),specularColorMapUv:bt&&f(_.specularColorMap.channel),specularIntensityMapUv:H&&f(_.specularIntensityMap.channel),transmissionMapUv:lt&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:mt&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(se||Te),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(ct||mt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Y,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(wt=>wt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:gt,decodeVideoTexture:ct&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===Ae,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===Ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===2,flipSided:_.side===1,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const A in _.defines)w.push(A),w.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(w,_),p(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function p(_,w){r.disableAll(),w.instancing&&r.enable(0),w.instancingColor&&r.enable(1),w.instancingMorph&&r.enable(2),w.matcap&&r.enable(3),w.envMap&&r.enable(4),w.normalMapObjectSpace&&r.enable(5),w.normalMapTangentSpace&&r.enable(6),w.clearcoat&&r.enable(7),w.iridescence&&r.enable(8),w.alphaTest&&r.enable(9),w.vertexColors&&r.enable(10),w.vertexAlphas&&r.enable(11),w.vertexUv1s&&r.enable(12),w.vertexUv2s&&r.enable(13),w.vertexUv3s&&r.enable(14),w.vertexTangents&&r.enable(15),w.anisotropy&&r.enable(16),w.alphaHash&&r.enable(17),w.batching&&r.enable(18),w.dispersion&&r.enable(19),w.retroreflection&&r.enable(24),w.diffuseRoughness&&r.enable(25),w.batchingColor&&r.enable(20),w.gradientMap&&r.enable(21),w.packedNormalMap&&r.enable(22),w.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.reversedDepthBuffer&&r.enable(4),w.skinning&&r.enable(5),w.morphTargets&&r.enable(6),w.morphNormals&&r.enable(7),w.morphColors&&r.enable(8),w.premultipliedAlpha&&r.enable(9),w.shadowMapEnabled&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.decodeVideoTextureEmissive&&r.enable(20),w.alphaToCoverage&&r.enable(21),w.numLightProbeGrids>0&&r.enable(22),w.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function x(_){const w=u[_.type];let A;if(w){const E=on[w];A=Ud.clone(E.uniforms)}else A=_.uniforms;return A}function y(_,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new u1(s,w,_,n),l.push(A),h.set(w,A)),A}function M(_){if(--_.usedTimes===0){const w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:l,dispose:T}}function x1(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,c){s.get(r)[o]=c}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function y1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Sh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wh(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,g,p){let x=s[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:m,materialVariant:r(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},s[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=m,x.materialVariant=r(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=g,x.group=p),t++,x}function c(u,f,m,v,g,p,x){x.reversedDepth===!0&&(g=-g);const y=o(u,f,m,v,g,p);m.transmission>0?i.push(y):m.transparent===!0?n.push(y):e.push(y)}function l(u,f,m,v,g,p){const x=o(u,f,m,v,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?n.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||y1),i.length>1&&i.sort(f||Sh),n.length>1&&n.sort(f||Sh)}function d(){for(let u=t,f=s.length;u<f;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:d,sort:h}}function _1(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new wh,s.set(i,[r])):n>=a.length?(r=new wh,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function b1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Zt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[t.id]=e,e}}}function M1(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let S1=0;function w1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function T1(s){const t=new b1,e=M1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Z);const n=new Z,a=new Gt,r=new Gt;function o(l){let h=0,d=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,x=0,y=0,M=0,S=0,T=0,_=0,w=0,A=0,E=0;l.sort(w1);for(let N=0,z=l.length;N<z;N++){const R=l[N],F=R.color,G=R.intensity,O=R.distance;let L=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===1030?L=R.shadow.map.texture:L=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*G,d+=F.g*G,u+=F.b*G;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],G);E++}else if(R.isSunLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=L;const Y=B.getViewportCount();for(let et=0;et<Y;et++)i.sunShadowMatrix[v+et]=B.getMatrix(et),i.sunShadowCascade[v+et]=B._cascadeData[et];v+=Y,m++}i.sun[f]=k,f++}else if(R.isDirectionalLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=R.shadow.matrix,S++}i.directional[g]=k,g++}else if(R.isSpotLight){const k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(F).multiplyScalar(G),k.distance=O,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[x]=k;const B=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,B.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[x]=B.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=L,_++}x++}else if(R.isRectAreaLight){const k=t.get(R);k.color.copy(F).multiplyScalar(G),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[y]=k,y++}else if(R.isPointLight){const k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){const B=R.shadow,W=e.get(R);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=R.shadow.matrix,T++}i.point[p]=k,p++}else if(R.isHemisphereLight){const k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(G),k.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[M]=k,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const I=i.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==y||I.hemiLength!==M||I.numSunShadows!==m||I.numDirectionalShadows!==S||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=y,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=x,I.rectAreaLength=y,I.hemiLength=M,I.numSunShadows=m,I.numDirectionalShadows=S,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=E,i.version=S1++)}function c(l,h){let d=0,u=0,f=0,m=0,v=0,g=0;const p=h.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){const M=l[x];if(M.isSunLight){const S=i.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),d++}else if(M.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(p),u++}else if(M.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),r.identity(),a.copy(M.matrixWorld),a.premultiply(p),r.extractRotation(a),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(r),S.halfHeight.applyMatrix4(r),v++}else if(M.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function Th(s){const t=new T1(s),e=[],i=[],n=[];function a(d){h.camera=d,e.length=0,i.length=0,n.length=0}function r(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:o}}function E1(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new Th(s),t.set(n,[o])):a>=r.length?(o=new Th(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const A1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`,C1=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],P1=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Eh=new Gt,da=new Z,Oo=new Z;function L1(s,t,e){let i=new Ca;const n=new ee,a=new ee,r=new be,o=new kl,c=new Of,l={},h=e.maxTextureSize,d={0:1,1:0,2:2},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:A1,fragmentShader:R1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new li;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Fe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(T,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===2&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);const A=s.getRenderTarget(),E=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(0),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=p!==this.type;z&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=T.length;R<F;R++){const G=T[R],O=G.shadow;if(O===void 0){Yt("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);const L=O.getFrameExtents();n.multiply(L),a.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/L.x),n.x=a.x*L.x,O.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/L.y),n.y=a.y*L.y,O.mapSize.y=a.y));const k=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===3){if(G.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ei(n.x,n.y,{format:1030,type:1016,minFilter:1006,magFilter:1006,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new us(n.x,n.y,1015),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=1026,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=1003,O.map.depthTexture.magFilter=1003}else G.isPointLight?(O.map=new Bl(n.x),O.map.depthTexture=new Id(n.x,1014)):(O.map=new Ei(n.x,n.y),O.map.depthTexture=new us(n.x,n.y,1014)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=1026,this.type===1?(O.map.depthTexture.compareFunction=k?518:515,O.map.depthTexture.minFilter=1006,O.map.depthTexture.magFilter=1006):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=1003,O.map.depthTexture.magFilter=1003);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);const B=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,w);const W=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let Y=0;Y<B;Y++){const et=O.getCamera(Y);if(G.isPointLight){const V=O.camera,tt=O.matrix,dt=G.distance||V.far;dt!==V.far&&(V.far=dt,V.updateProjectionMatrix()),da.setFromMatrixPosition(G.matrixWorld),V.position.copy(da),Oo.copy(V.position),Oo.add(C1[Y]),V.up.copy(P1[Y]),V.lookAt(Oo),V.updateMatrixWorld(),tt.makeTranslation(-da.x,-da.y,-da.z),Eh.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Eh,V.coordinateSystem,V.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,Y),s.clear();else{Y===0&&(s.setRenderTarget(O.map),s.clear());const V=O.getViewport(Y);r.set(a.x*V.x,a.y*V.y,a.x*V.z,a.y*V.w),N.viewport(r)}i=O.getFrustum(Y),M(_,w,et,G,W,this.type)}O.isPointLightShadow!==!0&&this.type===3&&x(O,w),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(A,E,I)};function x(T,_){const w=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ei(n.x,n.y,{format:1030,type:1016}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(_,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(_,null,w,f,v,null)}function y(T,_,w,A){let E=null;const I=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)E=I;else if(E=w.isPointLight===!0?c:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=E.uuid,z=_.uuid;let R=l[N];R===void 0&&(R={},l[N]=R);let F=R[z];F===void 0&&(F=E.clone(),R[z]=F,_.addEventListener("dispose",S)),E=F}if(E.visible=_.visible,E.wireframe=_.wireframe,A===3?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=s.properties.get(E);N.light=w}return E}function M(T,_,w,A,E,I){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===3)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const R=t.update(T),F=T.material;if(Array.isArray(F)){const G=R.groups;for(let O=0,L=G.length;O<L;O++){const k=G[O],B=F[k.materialIndex];if(B&&B.visible){const W=y(T,B,A,I);T.onBeforeShadow(s,T,_,w,R,W,k),s.renderBufferDirect(w,null,R,W,T,k),T.onAfterShadow(s,T,_,w,R,W,k)}}}else if(F.visible){const G=y(T,F,A,I);T.onBeforeShadow(s,T,_,w,R,G,null),s.renderBufferDirect(w,null,R,G,T,null),T.onAfterShadow(s,T,_,w,R,G,null)}}const z=T.children;for(let R=0,F=z.length;R<F;R++)M(z[R],_,w,A,E,I)}function S(T){T.target.removeEventListener("dispose",S);for(const w in l){const A=l[w],E=T.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function D1(s,t){function e(){let H=!1;const lt=new be;let $=null;const ft=new be(0,0,0,0);return{setMask:function(mt){$!==mt&&!H&&(s.colorMask(mt,mt,mt,mt),$=mt)},setLocked:function(mt){H=mt},setClear:function(mt,yt,Nt,Qt,gt){gt===!0&&(mt*=Qt,yt*=Qt,Nt*=Qt),lt.set(mt,yt,Nt,Qt),ft.equals(lt)===!1&&(s.clearColor(mt,yt,Nt,Qt),ft.copy(lt))},reset:function(){H=!1,$=null,ft.set(-1,0,0,0)}}}function i(){let H=!1,lt=!1,$=null,ft=null,mt=null;return{setReversed:function(yt){if(lt!==yt){const Nt=t.get("EXT_clip_control");yt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),lt=yt;const Qt=mt;mt=null,this.setClear(Qt)}},getReversed:function(){return lt},setTest:function(yt){yt?rt(s.DEPTH_TEST):ot(s.DEPTH_TEST)},setMask:function(yt){$!==yt&&!H&&(s.depthMask(yt),$=yt)},setFunc:function(yt){if(lt&&(yt=tf[yt]),ft!==yt){switch(yt){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=yt}},setLocked:function(yt){H=yt},setClear:function(yt){mt!==yt&&(mt=yt,lt&&(yt=1-yt),s.clearDepth(yt))},reset:function(){H=!1,$=null,ft=null,mt=null,lt=!1}}}function n(){let H=!1,lt=null,$=null,ft=null,mt=null,yt=null,Nt=null,Qt=null,gt=null;return{setTest:function(Ht){H||(Ht?rt(s.STENCIL_TEST):ot(s.STENCIL_TEST))},setMask:function(Ht){lt!==Ht&&!H&&(s.stencilMask(Ht),lt=Ht)},setFunc:function(Ht,te,wt){($!==Ht||ft!==te||mt!==wt)&&(s.stencilFunc(Ht,te,wt),$=Ht,ft=te,mt=wt)},setOp:function(Ht,te,wt){(yt!==Ht||Nt!==te||Qt!==wt)&&(s.stencilOp(Ht,te,wt),yt=Ht,Nt=te,Qt=wt)},setLocked:function(Ht){H=Ht},setClear:function(Ht){gt!==Ht&&(s.clearStencil(Ht),gt=Ht)},reset:function(){H=!1,lt=null,$=null,ft=null,mt=null,yt=null,Nt=null,Qt=null,gt=null}}}const a=new e,r=new i,o=new n;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,y=null,M=null,S=null,T=null,_=null,w=new Zt(0,0,0),A=0,E=!1,I=null,N=null,z=null,R=null,F=null;const G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,L=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=L>=1):k.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=L>=2);let B=null,W={};const Y=s.getParameter(s.SCISSOR_BOX),et=s.getParameter(s.VIEWPORT),V=new be().fromArray(Y),tt=new be().fromArray(et);function dt(H,lt,$,ft){const mt=new Uint8Array(4),yt=s.createTexture();s.bindTexture(H,yt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<$;Nt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(lt+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return yt}const ut={};ut[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),r.setFunc(3),Vt(!1),se(1),rt(s.CULL_FACE),Dt(0);function rt(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function ot(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function pt(H,lt){return u[H]!==lt?(s.bindFramebuffer(H,lt),u[H]=lt,H===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),H===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function ct(H,lt){let $=m,ft=!1;if(H){$=f.get(lt),$===void 0&&($=[],f.set(lt,$));const mt=H.textures;if($.length!==mt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Nt=mt.length;yt<Nt;yt++)$[yt]=s.COLOR_ATTACHMENT0+yt;$.length=mt.length,ft=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,ft=!0);ft&&s.drawBuffers($)}function Et(H){return v!==H?(s.useProgram(H),v=H,!0):!1}const Pt={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};Pt[103]=s.MIN,Pt[104]=s.MAX;const Lt={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function Dt(H,lt,$,ft,mt,yt,Nt,Qt,gt,Ht){if(H===0){g===!0&&(ot(s.BLEND),g=!1);return}if(g===!1&&(rt(s.BLEND),g=!0),H!==5){if(H!==p||Ht!==E){if((x!==100||S!==100)&&(s.blendEquation(s.FUNC_ADD),x=100,S=100),Ht)switch(H){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ye("WebGLState: Invalid blending: ",H);break}else switch(H){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case 3:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",H);break}y=null,M=null,T=null,_=null,w.set(0,0,0),A=0,p=H,E=Ht}return}mt=mt||lt,yt=yt||$,Nt=Nt||ft,(lt!==x||mt!==S)&&(s.blendEquationSeparate(Pt[lt],Pt[mt]),x=lt,S=mt),($!==y||ft!==M||yt!==T||Nt!==_)&&(s.blendFuncSeparate(Lt[$],Lt[ft],Lt[yt],Lt[Nt]),y=$,M=ft,T=yt,_=Nt),(Qt.equals(w)===!1||gt!==A)&&(s.blendColor(Qt.r,Qt.g,Qt.b,gt),w.copy(Qt),A=gt),p=H,E=!1}function zt(H,lt){H.side===2?ot(s.CULL_FACE):rt(s.CULL_FACE);let $=H.side===1;lt&&($=!$),Vt($),H.blending===1&&H.transparent===!1?Dt(0):Dt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),r.setFunc(H.depthFunc),r.setTest(H.depthTest),r.setMask(H.depthWrite),a.setMask(H.colorWrite);const ft=H.stencilWrite;o.setTest(ft),ft&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ae(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(H){I!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),I=H)}function se(H){H!==0?(rt(s.CULL_FACE),H!==N&&(H===1?s.cullFace(s.BACK):H===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ot(s.CULL_FACE),N=H}function ie(H){H!==z&&(O&&s.lineWidth(H),z=H)}function ae(H,lt,$){H?(rt(s.POLYGON_OFFSET_FILL),(R!==lt||F!==$)&&(R=lt,F=$,r.getReversed()&&(lt=-lt,$=-$),s.polygonOffset(lt,$))):ot(s.POLYGON_OFFSET_FILL)}function Ye(H){H?rt(s.SCISSOR_TEST):ot(s.SCISSOR_TEST)}function Ne(H){H===void 0&&(H=s.TEXTURE0+G-1),B!==H&&(s.activeTexture(H),B=H)}function Te(H,lt,$){$===void 0&&(B===null?$=s.TEXTURE0+G-1:$=B);let ft=W[$];ft===void 0&&(ft={type:void 0,texture:void 0},W[$]=ft),(ft.type!==H||ft.texture!==lt)&&(B!==$&&(s.activeTexture($),B=$),s.bindTexture(H,lt||ut[H]),ft.type=H,ft.texture=lt)}function q(){const H=W[B];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ni(){try{s.compressedTexImage2D(...arguments)}catch(H){ye("WebGLState:",H)}}function Re(){try{s.compressedTexImage3D(...arguments)}catch(H){ye("WebGLState:",H)}}function Ce(){try{s.texSubImage2D(...arguments)}catch(H){ye("WebGLState:",H)}}function xt(){try{s.texSubImage3D(...arguments)}catch(H){ye("WebGLState:",H)}}function Ve(){try{s.compressedTexSubImage2D(...arguments)}catch(H){ye("WebGLState:",H)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(H){ye("WebGLState:",H)}}function Kt(){try{s.texStorage2D(...arguments)}catch(H){ye("WebGLState:",H)}}function U(){try{s.texStorage3D(...arguments)}catch(H){ye("WebGLState:",H)}}function C(){try{s.texImage2D(...arguments)}catch(H){ye("WebGLState:",H)}}function j(){try{s.texImage3D(...arguments)}catch(H){ye("WebGLState:",H)}}function vt(H){return d[H]!==void 0?d[H]:s.getParameter(H)}function ht(H,lt){d[H]!==lt&&(s.pixelStorei(H,lt),d[H]=lt)}function _t(H){V.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),V.copy(H))}function Mt(H){tt.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),tt.copy(H))}function st(H,lt){let $=l.get(lt);$===void 0&&($=new WeakMap,l.set(lt,$));let ft=$.get(H);ft===void 0&&(ft=s.getUniformBlockIndex(lt,H.name),s.uniformBlockBinding(lt,ft,ft),$.set(H,ft))}function at(H,lt,$){const mt=l.get(lt).get(H);c[mt]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,$),c[mt]=$)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,W={},u={},c={},f=new WeakMap,m=[],v=null,g=!1,p=null,x=null,y=null,M=null,S=null,T=null,_=null,w=new Zt(0,0,0),A=0,E=!1,I=null,N=null,z=null,R=null,F=null,V.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:rt,disable:ot,bindFramebuffer:pt,drawBuffers:ct,useProgram:Et,setBlending:Dt,setMaterial:zt,setFlipSided:Vt,setCullFace:se,setLineWidth:ie,setPolygonOffset:ae,setScissorTest:Ye,activeTexture:Ne,bindTexture:Te,unbindTexture:q,compressedTexImage2D:ni,compressedTexImage3D:Re,texImage2D:C,texImage3D:j,pixelStorei:ht,getParameter:vt,updateUBOMapping:st,uniformBlockBinding:at,texStorage2D:Kt,texStorage3D:U,texSubImage2D:Ce,texSubImage3D:xt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Xt,scissor:_t,viewport:Mt,reset:bt}}function I1(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ee,h=new WeakMap,d=new Set;let u;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(U=>m.delete(U));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(U,C){return g?new OffscreenCanvas(U,C):Ra("canvas")}function x(U,C,j){let vt=1;const ht=Kt(U);if((ht.width>j||ht.height>j)&&(vt=j/Math.max(ht.width,ht.height)),vt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const _t=Math.floor(vt*ht.width),Mt=Math.floor(vt*ht.height);u===void 0&&(u=p(_t,Mt));const st=C?p(_t,Mt):u;return st.width=_t,st.height=Mt,st.getContext("2d").drawImage(U,0,0,_t,Mt),Yt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+_t+"x"+Mt+")."),st}else return"data"in U&&Yt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),U;return U}function y(U){return U.generateMipmaps}function M(U){s.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(U,C,j,vt,ht,_t=!1){if(U!==null){if(s[U]!==void 0)return s[U];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Mt;vt&&(Mt=t.get("EXT_texture_norm16"),Mt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=C;if(C===s.RED&&(j===s.FLOAT&&(st=s.R32F),j===s.HALF_FLOAT&&(st=s.R16F),j===s.UNSIGNED_BYTE&&(st=s.R8),j===s.UNSIGNED_SHORT&&Mt&&(st=Mt.R16_EXT),j===s.SHORT&&Mt&&(st=Mt.R16_SNORM_EXT)),C===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.R8UI),j===s.UNSIGNED_SHORT&&(st=s.R16UI),j===s.UNSIGNED_INT&&(st=s.R32UI),j===s.BYTE&&(st=s.R8I),j===s.SHORT&&(st=s.R16I),j===s.INT&&(st=s.R32I)),C===s.RG&&(j===s.FLOAT&&(st=s.RG32F),j===s.HALF_FLOAT&&(st=s.RG16F),j===s.UNSIGNED_BYTE&&(st=s.RG8),j===s.UNSIGNED_SHORT&&Mt&&(st=Mt.RG16_EXT),j===s.SHORT&&Mt&&(st=Mt.RG16_SNORM_EXT)),C===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RG8UI),j===s.UNSIGNED_SHORT&&(st=s.RG16UI),j===s.UNSIGNED_INT&&(st=s.RG32UI),j===s.BYTE&&(st=s.RG8I),j===s.SHORT&&(st=s.RG16I),j===s.INT&&(st=s.RG32I)),C===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RGB8UI),j===s.UNSIGNED_SHORT&&(st=s.RGB16UI),j===s.UNSIGNED_INT&&(st=s.RGB32UI),j===s.BYTE&&(st=s.RGB8I),j===s.SHORT&&(st=s.RGB16I),j===s.INT&&(st=s.RGB32I)),C===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),j===s.UNSIGNED_INT&&(st=s.RGBA32UI),j===s.BYTE&&(st=s.RGBA8I),j===s.SHORT&&(st=s.RGBA16I),j===s.INT&&(st=s.RGBA32I)),C===s.RGB&&(j===s.UNSIGNED_SHORT&&Mt&&(st=Mt.RGB16_EXT),j===s.SHORT&&Mt&&(st=Mt.RGB16_SNORM_EXT),j===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),j===s.UNSIGNED_INT_10F_11F_11F_REV&&(st=s.R11F_G11F_B10F)),C===s.RGBA){const at=_t?Ur:me.getTransfer(ht);j===s.FLOAT&&(st=s.RGBA32F),j===s.HALF_FLOAT&&(st=s.RGBA16F),j===s.UNSIGNED_BYTE&&(st=at===Ae?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT&&Mt&&(st=Mt.RGBA16_EXT),j===s.SHORT&&Mt&&(st=Mt.RGBA16_SNORM_EXT),j===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(U,C){let j;return U?C===null||C===1014||C===1020?j=s.DEPTH24_STENCIL8:C===1015?j=s.DEPTH32F_STENCIL8:C===1012&&(j=s.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===1014||C===1020?j=s.DEPTH_COMPONENT24:C===1015?j=s.DEPTH_COMPONENT32F:C===1012&&(j=s.DEPTH_COMPONENT16),j}function w(U,C){return y(U)===!0||U.isFramebufferTexture&&U.minFilter!==1003&&U.minFilter!==1006?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function A(U){const C=new WeakRef(U);i.get(U).__ref=C,m.add(C),v.register(U,C,C)}function E(U){const C=i.get(U).__ref;C!==void 0&&(m.delete(C),v.unregister(C))}function I(U){z(U.target)}function N(U){R(U.target)}function z(U){U.removeEventListener("dispose",I),E(U),G(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&d.delete(U)}function R(U){U.removeEventListener("dispose",N),E(U),L(U)}function F(){for(const U of m){const C=U.deref();C!==void 0&&(C.isRenderTarget===!0?R(C):z(C))}m.clear(),d.clear()}function G(U){const C=i.get(U);if(C.__webglInit===void 0)return;const j=U.source,vt=f.get(j);if(vt){const ht=vt[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&O(U),Object.keys(vt).length===0&&f.delete(j)}i.remove(U)}function O(U){const C=i.get(U);s.deleteTexture(C.__webglTexture);const j=U.source,vt=f.get(j);delete vt[C.__cacheKey],r.memory.textures--}function L(U){const C=i.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();const j=U.depthTexture;if(j&&j.renderTarget===U&&z(j),U.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(C.__webglFramebuffer[ht]))for(let _t=0;_t<C.__webglFramebuffer[ht].length;_t++)s.deleteFramebuffer(C.__webglFramebuffer[ht][_t]);else s.deleteFramebuffer(C.__webglFramebuffer[ht]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let ht=0;ht<C.__webglFramebuffer.length;ht++)s.deleteFramebuffer(C.__webglFramebuffer[ht]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ht=0;ht<C.__webglColorRenderbuffer.length;ht++)C.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[ht]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const vt=U.textures;for(let ht=0,_t=vt.length;ht<_t;ht++){const Mt=i.get(vt[ht]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),r.memory.textures--),i.remove(vt[ht])}i.remove(U)}let k=0;function B(){k=0}function W(){return k}function Y(U){k=U}function et(){const U=k;return U>=n.maxTextures&&Yt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,U}function V(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function tt(U,C){const j=i.get(U);if(U.isVideoTexture&&Ve(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&j.__version!==U.version){const vt=U.image;if(vt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(j,U,C);return}}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+C)}function dt(U,C){const j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){zt(j,U,C);return}else U.isExternalTexture&&(j.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+C)}function ut(U,C){const j=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&j.__version!==U.version){zt(j,U,C);return}e.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+C)}function rt(U,C){const j=i.get(U);if(U.version>0&&j.__version!==U.version){Vt(j,U,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+C)}const ot={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},pt={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},ct={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Et(U,C){if(C.type===1015&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===1006||C.magFilter===1007||C.magFilter===1005||C.magFilter===1008||C.minFilter===1006||C.minFilter===1007||C.minFilter===1005||C.minFilter===1008)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,ot[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,ot[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,ot[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,pt[C.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,pt[C.minFilter]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,ct[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===1003||C.minFilter!==1005&&C.minFilter!==1008||C.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Pt(U,C){let j=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",I),A(C));const vt=C.source;let ht=f.get(vt);ht===void 0&&(ht={},f.set(vt,ht));const _t=V(C);if(_t!==U.__cacheKey){ht[_t]===void 0&&(ht[_t]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,j=!0),ht[_t].usedTimes++;const Mt=ht[U.__cacheKey];Mt!==void 0&&(ht[U.__cacheKey].usedTimes--,Mt.usedTimes===0&&O(C)),U.__cacheKey=_t,U.__webglTexture=ht[_t].texture}return j}function Lt(U,C,j){return Math.floor(Math.floor(U/j)/C)}function Dt(U,C,j,vt){const _t=U.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,C.width,C.height,j,vt,C.data);else{_t.sort((H,lt)=>H.start-lt.start);let Mt=0;for(let H=1;H<_t.length;H++){const lt=_t[Mt],$=_t[H],ft=lt.start+lt.count,mt=Lt($.start,C.width,4),yt=Lt(lt.start,C.width,4);$.start<=ft+1&&mt===yt&&Lt($.start+$.count-1,C.width,4)===mt?lt.count=Math.max(lt.count,$.start+$.count-lt.start):(++Mt,_t[Mt]=$)}_t.length=Mt+1;const st=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),bt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,C.width);for(let H=0,lt=_t.length;H<lt;H++){const $=_t[H],ft=Math.floor($.start/4),mt=Math.ceil($.count/4),yt=ft%C.width,Nt=Math.floor(ft/C.width),Qt=mt,gt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,yt,Nt,Qt,gt,j,vt,C.data)}U.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,st),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt)}}function zt(U,C,j){let vt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(vt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(vt=s.TEXTURE_3D);const ht=Pt(U,C),_t=C.source;e.bindTexture(vt,U.__webglTexture,s.TEXTURE0+j);const Mt=i.get(_t);if(_t.version!==Mt.__version||ht===!0){if(e.activeTexture(s.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const gt=me.getPrimaries(me.workingColorSpace),Ht=C.colorSpace===""?null:me.getPrimaries(C.colorSpace),te=C.colorSpace===""||gt===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment);let at=x(C.image,!1,n.maxTextureSize);at=Xt(C,at);const bt=a.convert(C.format,C.colorSpace),H=a.convert(C.type);let lt=T(C.internalFormat,bt,H,C.normalized,C.colorSpace,C.isVideoTexture);Et(vt,C);let $;const ft=C.mipmaps,mt=C.isVideoTexture!==!0,yt=Mt.__version===void 0||ht===!0,Nt=_t.dataReady,Qt=w(C,at);if(C.isDepthTexture)lt=_(C.format===1027,C.type),yt&&(mt?e.texStorage2D(s.TEXTURE_2D,1,lt,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,lt,at.width,at.height,0,bt,H,null));else if(C.isDataTexture)if(ft.length>0){mt&&yt&&e.texStorage2D(s.TEXTURE_2D,Qt,lt,ft[0].width,ft[0].height);for(let gt=0,Ht=ft.length;gt<Ht;gt++)$=ft[gt],mt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,$.width,$.height,bt,H,$.data):e.texImage2D(s.TEXTURE_2D,gt,lt,$.width,$.height,0,bt,H,$.data);C.generateMipmaps=!1}else mt?(yt&&e.texStorage2D(s.TEXTURE_2D,Qt,lt,at.width,at.height),Nt&&Dt(C,at,bt,H)):e.texImage2D(s.TEXTURE_2D,0,lt,at.width,at.height,0,bt,H,at.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){mt&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,lt,ft[0].width,ft[0].height,at.depth);for(let gt=0,Ht=ft.length;gt<Ht;gt++)if($=ft[gt],C.format!==1023)if(bt!==null)if(mt){if(Nt)if(C.layerUpdates.size>0){const te=ah($.width,$.height,C.format,C.type);for(const wt of C.layerUpdates){const Ee=$.data.subarray(wt*te/$.data.BYTES_PER_ELEMENT,(wt+1)*te/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,wt,$.width,$.height,1,bt,Ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,$.width,$.height,at.depth,bt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,gt,lt,$.width,$.height,at.depth,0,$.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,gt,0,0,0,$.width,$.height,at.depth,bt,H,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,gt,lt,$.width,$.height,at.depth,0,bt,H,$.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{mt&&yt&&e.texStorage2D(s.TEXTURE_2D,Qt,lt,ft[0].width,ft[0].height);for(let gt=0,Ht=ft.length;gt<Ht;gt++)$=ft[gt],C.format!==1023?bt!==null?mt?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,gt,0,0,$.width,$.height,bt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,gt,lt,$.width,$.height,0,$.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,$.width,$.height,bt,H,$.data):e.texImage2D(s.TEXTURE_2D,gt,lt,$.width,$.height,0,bt,H,$.data)}else if(C.isDataArrayTexture)if(mt){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,lt,at.width,at.height,at.depth),Nt)if(C.layerUpdates.size>0){const gt=ah(at.width,at.height,C.format,C.type);for(const Ht of C.layerUpdates){const te=at.data.subarray(Ht*gt/at.data.BYTES_PER_ELEMENT,(Ht+1)*gt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ht,at.width,at.height,1,bt,H,te)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,H,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,lt,at.width,at.height,at.depth,0,bt,H,at.data);else if(C.isData3DTexture)mt?(yt&&e.texStorage3D(s.TEXTURE_3D,Qt,lt,at.width,at.height,at.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,H,at.data)):e.texImage3D(s.TEXTURE_3D,0,lt,at.width,at.height,at.depth,0,bt,H,at.data);else if(C.isFramebufferTexture){if(yt)if(mt)e.texStorage2D(s.TEXTURE_2D,Qt,lt,at.width,at.height);else{let gt=at.width,Ht=at.height;for(let te=0;te<Qt;te++)e.texImage2D(s.TEXTURE_2D,te,lt,gt,Ht,0,bt,H,null),gt>>=1,Ht>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in s){const gt=s.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),at.parentNode!==gt){gt.appendChild(at),d.add(C),gt.onpaint=Ht=>{const te=Ht.changedElements;for(const wt of d)te.includes(wt.image)&&(wt.needsUpdate=!0)},gt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,at);else{const te=s.RGBA,wt=s.RGBA,Ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,te,wt,Ee,at)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(mt&&yt){const gt=Kt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Qt,lt,gt.width,gt.height)}for(let gt=0,Ht=ft.length;gt<Ht;gt++)$=ft[gt],mt?Nt&&e.texSubImage2D(s.TEXTURE_2D,gt,0,0,bt,H,$):e.texImage2D(s.TEXTURE_2D,gt,lt,bt,H,$);C.generateMipmaps=!1}else if(mt){if(yt){const gt=Kt(at);e.texStorage2D(s.TEXTURE_2D,Qt,lt,gt.width,gt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,bt,H,at)}else e.texImage2D(s.TEXTURE_2D,0,lt,bt,H,at);y(C)&&C.mipmapsAutoUpdate===!0&&M(vt),Mt.__version=_t.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Vt(U,C,j){if(C.image.length!==6)return;const vt=Pt(U,C),ht=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+j);const _t=i.get(ht);if(ht.version!==_t.__version||vt===!0){e.activeTexture(s.TEXTURE0+j);const Mt=me.getPrimaries(me.workingColorSpace),st=C.colorSpace===""?null:me.getPrimaries(C.colorSpace),at=C.colorSpace===""||Mt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const bt=C.isCompressedTexture||C.image[0].isCompressedTexture,H=C.image[0]&&C.image[0].isDataTexture,lt=[];for(let wt=0;wt<6;wt++)!bt&&!H?lt[wt]=x(C.image[wt],!0,n.maxCubemapSize):lt[wt]=H?C.image[wt].image:C.image[wt],lt[wt]=Xt(C,lt[wt]);const $=lt[0],ft=a.convert(C.format,C.colorSpace),mt=a.convert(C.type);let yt=T(C.internalFormat,ft,mt,C.normalized,C.colorSpace);const Nt=C.isVideoTexture!==!0,Qt=_t.__version===void 0||vt===!0,gt=ht.dataReady;let Ht=w(C,$);Et(s.TEXTURE_CUBE_MAP,C);let te;if(C.isDepthTexture){if(yt=_(C.format===1027,C.type),Qt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,yt,$.width,$.height,0,ft,mt,null)}else if(bt){Nt&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,yt,$.width,$.height);for(let wt=0;wt<6;wt++){te=lt[wt].mipmaps;for(let Ee=0;Ee<te.length;Ee++){const si=te[Ee];C.format!==1023?ft!==null?Nt?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,0,0,si.width,si.height,ft,si.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,yt,si.width,si.height,0,si.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,0,0,si.width,si.height,ft,mt,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee,yt,si.width,si.height,0,ft,mt,si.data)}}}else{if(te=C.mipmaps,Nt&&Qt){te.length>0&&Ht++;const wt=Kt(lt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,yt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(H){Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt[wt].width,lt[wt].height,ft,mt,lt[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,yt,lt[wt].width,lt[wt].height,0,ft,mt,lt[wt].data);for(let Ee=0;Ee<te.length;Ee++){const Rn=te[Ee].image[wt].image;Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,0,0,Rn.width,Rn.height,ft,mt,Rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,yt,Rn.width,Rn.height,0,ft,mt,Rn.data)}}else{Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ft,mt,lt[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,yt,ft,mt,lt[wt]);for(let Ee=0;Ee<te.length;Ee++){const si=te[Ee];Nt?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,0,0,ft,mt,si.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ee+1,yt,ft,mt,si.image[wt])}}}y(C)&&C.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),_t.__version=ht.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function se(U,C,j,vt,ht,_t){const Mt=a.convert(j.format,j.colorSpace),st=a.convert(j.type),at=T(j.internalFormat,Mt,st,j.normalized,j.colorSpace),bt=i.get(C),H=i.get(j);if(H.__renderTarget=C,!bt.__hasExternalTextures){const lt=Math.max(1,C.width>>_t),$=Math.max(1,C.height>>_t);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,_t,at,lt,$,C.depth,0,Mt,st,null):e.texImage2D(ht,_t,at,lt,$,0,Mt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),xt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,ht,H.__webglTexture,0,Ce(C)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,vt,ht,H.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(U,C,j){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){const vt=C.depthTexture,ht=vt&&vt.isDepthTexture?vt.type:null,_t=_(C.stencilBuffer,ht),Mt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(C),_t,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(C),_t,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,_t,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,U)}else{const vt=C.textures;for(let ht=0;ht<vt.length;ht++){const _t=vt[ht],Mt=a.convert(_t.format,_t.colorSpace),st=a.convert(_t.type),at=T(_t.internalFormat,Mt,st,_t.normalized,_t.colorSpace);xt(C)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(C),at,C.width,C.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(C),at,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,at,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ae(U,C,j){const vt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ht=i.get(C.depthTexture);ht.__renderTarget=C;const _t=vt?C.depthTexture.image[0]:C.depthTexture.image;(!ht.__webglTexture||_t.width!==C.width||_t.height!==C.height)&&(_t.width=C.width,_t.height=C.height,C.depthTexture.needsUpdate=!0),vt?rt(C.depthTexture,0):tt(C.depthTexture,0);const Mt=ht.__webglTexture,st=Ce(C),at=vt?s.TEXTURE_CUBE_MAP_POSITIVE_X+j:s.TEXTURE_2D,bt=C.depthTexture.format===1027?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(C.depthTexture.format===1026)xt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,at,Mt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,bt,at,Mt,0);else if(C.depthTexture.format===1027)xt(C)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,bt,at,Mt,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,bt,at,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(U){const C=i.get(U),j=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const vt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),vt){const ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,vt.removeEventListener("dispose",ht)};vt.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=vt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let vt=0;vt<6;vt++)ae(C.__webglFramebuffer[vt],U,vt);else U.texture.mipmaps.length>0?ae(C.__webglFramebuffer[0],U,0):ae(C.__webglFramebuffer,U,0);else if(j){C.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[vt]),C.__webglDepthbuffer[vt]===void 0)C.__webglDepthbuffer[vt]=s.createRenderbuffer(),ie(C.__webglDepthbuffer[vt],U,!1);else{const ht=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=C.__webglDepthbuffer[vt];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,_t)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ie(C.__webglDepthbuffer,U,!1);else{const ht=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(U,C,j){const vt=i.get(U);C!==void 0&&se(vt.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Ye(U)}function Te(U){const C=U.texture,j=i.get(U),vt=i.get(C);U.addEventListener("dispose",N),A(U);const ht=U.textures,_t=U.isWebGLCubeRenderTarget===!0,Mt=ht.length>1;if(Mt||(vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture()),vt.__version=C.version,r.memory.textures++),_t){j.__webglFramebuffer=[];for(let st=0;st<6;st++)if(C.mipmaps.length>0){j.__webglFramebuffer[st]=[];for(let at=0;at<C.mipmaps.length;at++)j.__webglFramebuffer[st][at]=s.createFramebuffer()}else j.__webglFramebuffer[st]=s.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let st=0;st<C.mipmaps.length;st++)j.__webglFramebuffer[st]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let st=0,at=ht.length;st<at;st++){const bt=i.get(ht[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=s.createTexture(),r.memory.textures++)}if(U.samples>0&&xt(U)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){const at=ht[st];j.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[st]);const bt=a.convert(at.format,at.colorSpace),H=a.convert(at.type),lt=T(at.internalFormat,bt,H,at.normalized,at.colorSpace,U.isXRRenderTarget===!0),$=Ce(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,lt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,j.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(j.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,vt.__webglTexture),Et(s.TEXTURE_CUBE_MAP,C);for(let st=0;st<6;st++)if(C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)se(j.__webglFramebuffer[st][at],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,at);else se(j.__webglFramebuffer[st],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);y(C)?M(s.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let st=0,at=ht.length;st<at;st++){const bt=ht[st],H=i.get(bt);let lt=s.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(lt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,H.__webglTexture),Et(lt,bt),se(j.__webglFramebuffer,U,bt,s.COLOR_ATTACHMENT0+st,lt,0),y(bt)&&M(lt)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(st=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,vt.__webglTexture),Et(st,C),C.mipmaps.length>0)for(let at=0;at<C.mipmaps.length;at++)se(j.__webglFramebuffer[at],U,C,s.COLOR_ATTACHMENT0,st,at);else se(j.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,st,0);y(C)?M(st):C.mipmaps.length>0&&s.texParameteri(st,s.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Ye(U)}function q(U){const C=U.textures;for(let j=0,vt=C.length;j<vt;j++){const ht=C[j];if(y(ht)&&ht.mipmapsAutoUpdate===!0){const _t=S(U),Mt=i.get(ht).__webglTexture;e.bindTexture(_t,Mt),M(_t),e.unbindTexture()}}}const ni=[];function Re(U){if(U.samples>0){if(xt(U)===!1){const C=U.textures,j=U.width,vt=U.height;let ht=s.COLOR_BUFFER_BIT;const _t=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=i.get(U),st=C.length>1;if(st)for(let bt=0;bt<C.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let bt=0;bt<C.length;bt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[bt]);const H=i.get(C[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,H,0)}s.blitFramebuffer(0,0,j,vt,0,0,j,vt,ht,s.NEAREST),c===!0&&(ni.length=0,ni.push(s.COLOR_ATTACHMENT0+bt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&ni.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ni))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<C.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[bt]);const H=i.get(C[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,H,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){const C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ce(U){return Math.min(n.maxSamples,U.samples)}function xt(U){const C=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ve(U){const C=r.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function Xt(U,C){const j=U.colorSpace,vt=U.format,ht=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||j!==Nr&&j!==""&&(me.getTransfer(j)===Ae?(vt!==1023||ht!==1009)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",j)),C}function Kt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=B,this.getTextureUnits=W,this.setTextureUnits=Y,this.setTexture2D=tt,this.setTexture2DArray=dt,this.setTexture3D=ut,this.setTextureCube=rt,this.rebindTextures=Ne,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=se,this.useMultisampledRTT=xt,this.dispose=F}function F1(s,t){function e(i,n=""){let a;const r=me.getTransfer(n);if(i===1009)return s.UNSIGNED_BYTE;if(i===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return s.BYTE;if(i===1011)return s.SHORT;if(i===1012)return s.UNSIGNED_SHORT;if(i===1013)return s.INT;if(i===1014)return s.UNSIGNED_INT;if(i===1015)return s.FLOAT;if(i===1016)return s.HALF_FLOAT;if(i===1021)return s.ALPHA;if(i===1022)return s.RGB;if(i===1023)return s.RGBA;if(i===1026)return s.DEPTH_COMPONENT;if(i===1027)return s.DEPTH_STENCIL;if(i===1028)return s.RED;if(i===1029)return s.RED_INTEGER;if(i===1030)return s.RG;if(i===1031)return s.RG_INTEGER;if(i===1033)return s.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(r===Ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===36196||i===37492)return r===Ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===37808)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return r===Ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===36492)return r===Ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U1=`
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

}`;class k1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Fd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ui({vertexShader:N1,fragmentShader:U1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z1 extends gs{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",g=new k1,p={},x=e.getContextAttributes();let y=null,M=null;const S=[],T=[],_=new ee;let w=null,A=null;const E=new Bi;E.viewport=new be;const I=new Bi;I.viewport=new be;const N=[E,I],z=new Kf;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let tt=S[V];return tt===void 0&&(tt=new yo,S[V]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(V){let tt=S[V];return tt===void 0&&(tt=new yo,S[V]=tt),tt.getGripSpace()},this.getHand=function(V){let tt=S[V];return tt===void 0&&(tt=new yo,S[V]=tt),tt.getHandSpace()};function G(V){const tt=T.indexOf(V.inputSource);if(tt===-1)return;const dt=S[tt];dt!==void 0&&(dt.update(V.inputSource,V.frame,l||r),dt.dispatchEvent({type:V.type,data:V.inputSource}))}function O(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",L);for(let V=0;V<S.length;V++){const tt=T[V];tt!==null&&(T[V]=null,S[V].disconnect(tt))}R=null,F=null,g.reset();for(const V in p)delete p[V];if(t.setRenderTarget(y),f=null,u=null,d=null,n=null,M=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),A!==null){const V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){a=V,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",O),n.addEventListener("inputsourceschange",L),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,ut=null,rt=null;x.depth&&(rt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=x.stencil?1027:1026,ut=x.stencil?1020:1014);const ot={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:a};d=this.getBinding(),u=d.createProjectionLayer(ot),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ei(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new us(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,dt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ei(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await n.requestReferenceSpace(o),et.setContext(n),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(V){for(let tt=0;tt<V.removed.length;tt++){const dt=V.removed[tt],ut=T.indexOf(dt);ut>=0&&(T[ut]=null,S[ut].disconnect(dt))}for(let tt=0;tt<V.added.length;tt++){const dt=V.added[tt];let ut=T.indexOf(dt);if(ut===-1){for(let ot=0;ot<S.length;ot++)if(ot>=T.length){T.push(dt),ut=ot;break}else if(T[ot]===null){T[ot]=dt,ut=ot;break}if(ut===-1)break}const rt=S[ut];rt&&rt.connect(dt)}}function k(V,tt){tt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(tt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let tt=V.near,dt=V.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),z.near=I.near=E.near=tt,z.far=I.far=E.far=dt,(R!==z.near||F!==z.far)&&(n.updateRenderState({depthNear:z.near,depthFar:z.far}),R=z.near,F=z.far),z.layers.mask=V.layers.mask|6,E.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;const ut=V.parent,rt=z.cameras;k(z,ut);for(let ot=0;ot<rt.length;ot++)k(rt[ot],ut);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),B(V,z,ut)};function B(V,tt,dt){dt===null?V.matrix.copy(tt.matrixWorld):(V.matrix.copy(dt.matrixWorld),V.matrix.invert(),V.matrix.multiply(tt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(tt.projectionMatrix),V.projectionMatrixInverse.copy(tt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=al*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(V){return p[V]};let W=null;function Y(V,tt){if(h=tt.getViewerPose(l||r),m=tt,h!==null){const dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;dt.length!==z.cameras.length&&(z.cameras.length=0,ut=!0);for(let ct=0;ct<dt.length;ct++){const Et=dt[ct];let Pt=null;if(f!==null)Pt=f.getViewport(Et);else{const Dt=d.getViewSubImage(u,Et);Pt=Dt.viewport,ct===0&&(t.setRenderTargetTextures(M,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(M))}let Lt=N[ct];Lt===void 0&&(Lt=new Bi,Lt.layers.enable(ct),Lt.viewport=new be,N[ct]=Lt),Lt.matrix.fromArray(Et.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Et.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),ct===0&&(z.matrix.copy(Lt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ut===!0&&z.cameras.push(Lt)}const rt=n.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const ct=d.getDepthInformation(dt[0]);ct&&ct.isValid&&ct.texture&&g.init(ct,n.renderState)}if(rt&&rt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let ct=0;ct<dt.length;ct++){const Et=dt[ct].camera;if(Et){let Pt=p[Et];Pt||(Pt=new Fd,p[Et]=Pt);const Lt=d.getCameraImage(Et);Pt.sourceTexture=Lt}}}}for(let dt=0;dt<S.length;dt++){const ut=T[dt],rt=S[dt];ut!==null&&rt!==void 0&&rt.update(ut,tt,l||r)}W&&W(V,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}const et=new Bd;et.setAnimationLoop(Y),this.setAnimationLoop=function(V){W=V},this.dispose=function(){}}}const B1=new Gt,Kd=new jt;Kd.set(-1,0,0,0,1,0,0,0,1);function O1(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Nd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,x,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(g,p):p.isMeshLambertMaterial?(a(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(g,p),d(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,M=x.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function G1(s,t,e,i){let n={},a={};function r(x,y){const M=y.program;i.uniformBlockBinding(x,M,n[x.id])}function o(x,y){let M=n[x.id];M===void 0&&(m(x),M=c(x),n[x.id]=M,x.addEventListener("dispose",g));const S=y.program;i.updateUBOMapping(x,S);const T=t.render.frame;a[x.id]!==T&&(l(x),a[x.id]=T)}function c(x){const y=s.createBuffer(),M=x.__size,S=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(x){const y=n[x.id],M=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,_=M.length;T<_;T++){const w=M[T];if(Array.isArray(w))for(let A=0,E=w.length;A<E;A++)h(w[A],T,A,S);else h(w,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,y,M,S){if(u(x,y,M,S)===!0){const T=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let A=0;A<_.length;A++){const E=_[A],I=v(E,!0);d(E,x.__data,w),w+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function d(x,y,M){typeof x=="number"||typeof x=="boolean"?y[M]=x:x.isMatrix3?(y[M]=x.elements[0],y[M+1]=x.elements[1],y[M+2]=x.elements[2],y[M+3]=0,y[M+4]=x.elements[3],y[M+5]=x.elements[4],y[M+6]=x.elements[5],y[M+7]=0,y[M+8]=x.elements[6],y[M+9]=x.elements[7],y[M+10]=x.elements[8],y[M+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-M),M):x.toArray(y,M)}function u(x,y,M,S){const T=x.value,_=y+"_"+M;if(Array.isArray(T)){S[_]===void 0&&(S[_]=[]);const w=S[_];let A=!1;for(let E=0;E<T.length;E++)f(T[E],w,E)===!0&&(A=!0);return A}return f(T,S,_)}function f(x,y,M){if(y[M]===void 0)return typeof x=="number"||typeof x=="boolean"?y[M]=x:ArrayBuffer.isView(x)?y[M]=x.slice():y[M]=x.clone(),!0;{const S=y[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){const y=x.uniforms;let M=0;const S=16;for(let _=0,w=y.length;_<w;_++){const A=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,I=A.length;E<I;E++){const N=A[E],z=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(y[_])||Array.isArray(N.value);let F=M;for(let O=0,L=z.length;O<L;O++){const k=z[O],B=v(k,R),W=M%S,Y=W%B.boundary,et=W+Y;M+=Y,et!==0&&S-et<B.storage&&(M+=S-et),O===0&&(F=M),M+=B.storage}const G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((M-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}const T=M%S;return T>0&&(M+=S-T),x.__size=M,x.__cache={},this}function v(x,y){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const y=x.target;y.removeEventListener("dispose",g),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function p(){for(const x in n)s.deleteBuffer(n[x]);n={},a={}}return{bind:r,update:o,dispose:p}}const H1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let nn=null;function V1(){return nn===null&&(nn=new $s(H1,16,16,1030,1016),nn.name="DFG_LUT",nn.minFilter=1006,nn.magFilter=1006,nn.wrapS=1001,nn.wrapT=1001,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}class W1{constructor(t={}){const{canvas:e=Ju(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=1009}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=r;const v=f,g=new Set([1033,1031,1029]),p=new Set([1009,1014,1012,1020,1017,1018]),x=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const _=[],w=[];let A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let I=!1,N=null,z=null,R=null,F=null;this._outputColorSpace=wi;let G=0,O=0,L=null,k=-1,B=null;const W=new be,Y=new be;let et=null;const V=new Zt(0);let tt=0,dt=e.width,ut=e.height,rt=1,ot=null,pt=null;const ct=new be(0,0,dt,ut),Et=new be(0,0,dt,ut);let Pt=!1;const Lt=new Ca,Dt=new Fl;let zt=!1,Vt=!1;const se=new Gt,ie=new Z,ae=new be,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function Te(){return L===null?rt:1}let q=i;function ni(P,X){return e.getContext(P,X)}let Re,Ce,xt,Ve,Xt,Kt,U,C,j,vt,ht,_t,Mt,st,at,bt,H,lt,$,ft,mt,yt,Nt;try{const P={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r187"),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",wt,!1),q===null){const X="webgl2";if(q=ni(X,P),q===null)throw ni(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(P){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),ye("WebGLRenderer: "+P.message),P}function Qt(){Re=new Ym(q),Re.init(),mt=new F1(q,Re),Ce=new Um(q,Re,t,mt),xt=new D1(q,Re),Ce.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),z=q.createFramebuffer(),R=q.createFramebuffer(),F=q.createFramebuffer(),Ve=new Zm(q),Xt=new x1,Kt=new I1(q,Re,xt,Xt,Ce,mt,Ve),U=new qm(E),C=new Jf(q),yt=new Fm(q,C),j=new $m(q,C,Ve,yt),vt=new Jm(q,j,C,yt,Ve),lt=new jm(q,Ce,Kt),at=new km(Xt),ht=new v1(E,U,Re,Ce,yt,at),_t=new O1(E,Xt),Mt=new _1,st=new E1(Re),H=new Im(E,U,xt,vt,m,c),bt=new L1(E,vt,Ce),Nt=new G1(q,Ve,Ce,xt),$=new Nm(q,Re,Ve),ft=new Km(q,Re,Ve),Ve.programs=ht.programs,E.capabilities=Ce,E.extensions=Re,E.properties=Xt,E.renderLists=Mt,E.shadowMap=bt,E.state=xt,E.info=Ve}v!==1009&&(A=new tg(v,e.width,e.height,o,n,a));const gt=new z1(E,q);this.xr=gt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const P=Re.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Re.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(P){P!==void 0&&(rt=P,this.setSize(dt,ut,!1))},this.getSize=function(P){return P.set(dt,ut)},this.setSize=function(P,X,it=!0){if(gt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=P,ut=X,e.width=Math.floor(P*rt),e.height=Math.floor(X*rt),it===!0&&(e.style.width=P+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(dt*rt,ut*rt).floor()},this.setDrawingBufferSize=function(P,X,it){dt=P,ut=X,rt=it,e.width=Math.floor(P*it),e.height=Math.floor(X*it),this.setViewport(0,0,P,X)},this.setEffects=function(P){if(v===1009){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let X=0;X<P.length;X++)if(P[X].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(W)},this.getViewport=function(P){return P.copy(ct)},this.setViewport=function(P,X,it,J){P.isVector4?ct.set(P.x,P.y,P.z,P.w):ct.set(P,X,it,J),xt.viewport(W.copy(ct).multiplyScalar(Te()).round())},this.getScissor=function(P){return P.copy(Et)},this.setScissor=function(P,X,it,J){P.isVector4?Et.set(P.x,P.y,P.z,P.w):Et.set(P,X,it,J),xt.scissor(Y.copy(Et).multiplyScalar(Te()).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(P){xt.setScissorTest(Pt=P)},this.setOpaqueSort=function(P){ot=P},this.setTransparentSort=function(P){pt=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,it=!0){let J=0;if(P){let Q=!1;if(L!==null){const Tt=L.texture.format;Q=g.has(Tt)}if(Q){const Tt=L.texture.type,It=p.has(Tt),St=H.getClearColor(),Ct=H.getClearAlpha(),Ot=St.r,ne=St.g,fe=St.b;It?(x[0]=Ot,x[1]=ne,x[2]=fe,x[3]=Ct,q.clearBufferuiv(q.COLOR,0,x)):(y[0]=Ot,y[1]=ne,y[2]=fe,y[3]=Ct,q.clearBufferiv(q.COLOR,0,y))}else J|=q.COLOR_BUFFER_BIT}X&&(J|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(J|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&q.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),N=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),H.dispose(),Mt.dispose(),st.dispose(),Kt.dispose(),Xt.dispose(),U.dispose(),vt.dispose(),j.dispose(),yt.dispose(),Nt.dispose(),ht.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",cc),gt.removeEventListener("sessionend",hc),Qn.stop()};function Ht(P){P.preventDefault(),Mc("WebGLRenderer: Context Lost."),I=!0}function te(){Mc("WebGLRenderer: Context Restored."),I=!1;const P=Ve.autoReset,X=bt.enabled,it=bt.autoUpdate,J=bt.needsUpdate,Q=bt.type;Qt(),Ve.autoReset=P,bt.enabled=X,bt.autoUpdate=it,bt.needsUpdate=J,bt.type=Q}function wt(P){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ee(P){const X=P.target;X.removeEventListener("dispose",Ee),si(X)}function si(P){Rn(P),Xt.remove(P)}function Rn(P){const X=Xt.get(P).programs;X!==void 0&&(X.forEach(function(it){ht.releaseProgram(it)}),P.isShaderMaterial&&ht.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,it,J,Q,Tt){X===null&&(X=Ye);const It=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,St=Yu(P,X,it,J,Q);xt.setMaterial(J,It);let Ct=it.index,Ot=1;if(J.wireframe===!0){if(Ct=j.getWireframeAttribute(it),Ct===void 0)return;Ot=2}const ne=it.drawRange,fe=it.attributes.position;let Ut=ne.start*Ot,pe=(ne.start+ne.count)*Ot;Tt!==null&&(Ut=Math.max(Ut,Tt.start*Ot),pe=Math.min(pe,(Tt.start+Tt.count)*Ot)),Ct!==null?(Ut=Math.max(Ut,0),pe=Math.min(pe,Ct.count)):fe!=null&&(Ut=Math.max(Ut,0),pe=Math.min(pe,fe.count));const Ke=pe-Ut;if(Ke<0||Ke===1/0)return;yt.setup(Q,J,St,it,Ct);let Ue,Le=$;if(Ct!==null&&(Ue=C.get(Ct),Le=ft,Le.setIndex(Ue)),Q.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*Te()),Le.setMode(q.LINES)):Le.setMode(q.TRIANGLES);else if(Q.isLine){let fi=J.linewidth;fi===void 0&&(fi=1),xt.setLineWidth(fi*Te()),Q.isLineSegments?Le.setMode(q.LINES):Q.isLineLoop?Le.setMode(q.LINE_LOOP):Le.setMode(q.LINE_STRIP)}else Q.isPoints?Le.setMode(q.POINTS):Q.isSprite&&Le.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Le.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const fi=Q._multiDrawStarts,kt=Q._multiDrawCounts,yi=Q._multiDrawCount,Me=Ct?C.get(Ct).bytesPerElement:1,ts=Xt.get(J).currentProgram.getUniforms();for(let pi=0;pi<yi;pi++)ts.setValue(q,"_gl_DrawID",pi),Le.render(fi[pi]/Me,kt[pi])}else if(Q.isInstancedMesh)Le.renderInstances(Ut,Ke,Q.count);else if(it.isInstancedBufferGeometry){const fi=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,kt=Math.min(it.instanceCount,fi);Le.renderInstances(Ut,Ke,kt)}else Le.render(Ut,Ke)};function lc(P,X,it,J){N!==null&&P.isNodeMaterial&&N.setObject(J,P),zt===!0&&at.setState(P,it,!1),P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,ia(P,X,J),P.side=0,P.needsUpdate=!0,ia(P,X,J),P.side=2):ia(P,X,J)}this.compile=function(P,X,it=null){it===null&&(it=P),N!==null&&N.renderStart(P,X,it),T=st.get(it),T.init(X),w.push(T),it.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),P!==it&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(X.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Vt=this.localClippingEnabled,zt=at.init(this.clippingPlanes,Vt),zt===!0&&at.setGlobalState(this.clippingPlanes,X),N!==null&&bt.render(T.state.shadowsArray,it,X);const J=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Tt=Q.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){const St=Tt[It];lc(St,it,X,Q),J.add(St)}else lc(Tt,it,X,Q),J.add(Tt)}),T=w.pop(),N!==null&&N.renderEnd(),J},this.compileAsync=function(P,X,it=null){const J=this.compile(P,X,it);return new Promise(Q=>{function Tt(){if(J.forEach(function(It){const Ct=Xt.get(It).currentProgram;(Ct===void 0||Ct.isReady())&&J.delete(It)}),J.size===0){Q(P);return}setTimeout(Tt,10)}Re.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let co=null;function Xu(P){co&&co(P)}function cc(){Qn.stop()}function hc(){Qn.start()}const Qn=new Bd;Qn.setAnimationLoop(Xu),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(P){co=P,gt.setAnimationLoop(P),P===null?Qn.stop():Qn.start()},gt.addEventListener("sessionstart",cc),gt.addEventListener("sessionend",hc),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(P,X);const it=gt.enabled===!0&&gt.isPresenting===!0,J=A!==null&&(L===null||it)&&A.begin(E,L);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(X),X=gt.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,X,L),T=st.get(P,w.length),T.init(X),T.state.textureUnits=Kt.getTextureUnits(),w.push(T),se.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Dt.setFromArrayCamera(X):Lt.setFromProjectionMatrix(se,2e3,X.reversedDepth),Vt=this.localClippingEnabled,zt=at.init(this.clippingPlanes,Vt),S=Mt.get(P,_.length),S.init(),_.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){const It=E.xr.getDepthSensingMesh();It!==null&&ho(It,X,-1/0,E.sortObjects)}ho(P,X,0,E.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),E.sortObjects===!0&&S.sort(ot,pt),Ne=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Ne&&H.addToRenderList(S,P),this.info.autoReset===!0&&this.info.reset(),zt===!0&&at.beginShadows();const Q=T.state.shadowsArray;if(bt.render(Q,P,X),zt===!0&&at.endShadows(),(J&&A.hasRenderPass())===!1){const It=S.opaque,St=S.transmissive;if(T.setupLights(),X.isArrayCamera){const Ct=X.cameras;if(St.length>0)for(let Ot=0,ne=Ct.length;Ot<ne;Ot++){const fe=Ct[Ot];uc(It,St,P,fe)}Ne&&H.render(P);for(let Ot=0,ne=Ct.length;Ot<ne;Ot++){const fe=Ct[Ot];dc(S,P,fe,fe.viewport)}}else St.length>0&&uc(It,St,P,X),Ne&&H.render(P),dc(S,P,X)}L!==null&&O===0&&(Kt.updateMultisampleRenderTarget(L),Kt.updateRenderTargetMipmap(L)),J&&A.end(E),P.isScene===!0&&P.onAfterRender(E,P,X),yt.resetDefaultState(),k=-1,B=null,w.pop(),w.length>0?(T=w[w.length-1],Kt.setTextureUnits(T.state.textureUnits),zt===!0&&at.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function ho(P,X,it,J){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)it=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)T.pushLight(P),P.castShadow&&T.pushShadow(P);else if(P.isSprite){const It=X.isArrayCamera?Dt:Lt;if(!P.frustumCulled||P.intersectsFrustum(It)){J&&ae.setFromMatrixPosition(P.matrixWorld).applyMatrix4(se);const St=vt.update(P),Ct=P.material;Ct.visible&&S.push(P,St,Ct,it,ae.z,null,X)}}else if(P.isMesh||P.isLine||P.isPoints){const It=X.isArrayCamera?Dt:Lt;if(!P.frustumCulled||P.intersectsFrustum(It)){const St=vt.update(P),Ct=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ae.copy(P.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ae.copy(St.boundingSphere.center)),ae.applyMatrix4(P.matrixWorld).applyMatrix4(se)),Array.isArray(Ct)){const Ot=St.groups;for(let ne=0,fe=Ot.length;ne<fe;ne++){const Ut=Ot[ne],pe=Ct[Ut.materialIndex];pe&&pe.visible&&S.push(P,St,pe,it,ae.z,Ut,X)}}else Ct.visible&&S.push(P,St,Ct,it,ae.z,null,X)}}}const Tt=P.children;for(let It=0,St=Tt.length;It<St;It++)ho(Tt[It],X,it,J)}function dc(P,X,it,J){const{opaque:Q,transmissive:Tt,transparent:It}=P;T.setupLightsView(it),zt===!0&&at.setGlobalState(E.clippingPlanes,it),J&&xt.viewport(W.copy(J)),Q.length>0&&Ha(Q,X,it),Tt.length>0&&Ha(Tt,X,it),It.length>0&&Ha(It,X,it),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function uc(P,X,it,J){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[J.id]===void 0){const Ut=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[J.id]=new Ei(1,1,{generateMipmaps:!0,type:Ut?1016:1009,minFilter:1008,samples:Math.max(4,Ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}const Tt=T.state.transmissionRenderTarget[J.id],It=J.viewport||W;Tt.setSize(It.z*E.transmissionResolutionScale,It.w*E.transmissionResolutionScale);const St=E.getRenderTarget(),Ct=E.getActiveCubeFace(),Ot=E.getActiveMipmapLevel();E.setRenderTarget(Tt),E.getClearColor(V),tt=E.getClearAlpha(),tt<1&&E.setClearColor(16777215,.5),E.clear(),Ne&&H.render(it);const ne=E.toneMapping;E.toneMapping=0;const fe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),T.setupLightsView(J),zt===!0&&at.setGlobalState(E.clippingPlanes,J),Ha(P,it,J),Kt.updateMultisampleRenderTarget(Tt),Kt.updateRenderTargetMipmap(Tt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let pe=0,Ke=X.length;pe<Ke;pe++){const Ue=X[pe],{object:Le,geometry:fi,material:kt,group:yi}=Ue;if(kt.side===2&&Le.layers.test(J.layers)){const Me=kt.side;kt.side=1,kt.needsUpdate=!0,fc(Le,it,J,fi,kt,yi),kt.side=Me,kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Kt.updateMultisampleRenderTarget(Tt),Kt.updateRenderTargetMipmap(Tt))}E.setRenderTarget(St,Ct,Ot),E.setClearColor(V,tt),fe!==void 0&&(J.viewport=fe),E.toneMapping=ne}function Ha(P,X,it){const J=X.isScene===!0?X.overrideMaterial:null;for(let Q=0,Tt=P.length;Q<Tt;Q++){const It=P[Q],{object:St,geometry:Ct,group:Ot}=It;let ne=It.material;ne.allowOverride===!0&&J!==null&&(ne=J),St.layers.test(it.layers)&&fc(St,X,it,Ct,ne,Ot)}}function fc(P,X,it,J,Q,Tt){N!==null&&Q.isNodeMaterial&&N.setObject(P,Q),P.onBeforeRender(E,X,it,J,Q,Tt),P.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(E,X,it,J,P,Tt),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=1,Q.needsUpdate=!0,E.renderBufferDirect(it,X,J,Q,P,Tt),Q.side=0,Q.needsUpdate=!0,E.renderBufferDirect(it,X,J,Q,P,Tt),Q.side=2):E.renderBufferDirect(it,X,J,Q,P,Tt),P.onAfterRender(E,X,it,J,Q,Tt)}function pc(P){let X=0;for(const it of P)it.texture!==null&&X++;return X}function ia(P,X,it){X.isScene!==!0&&(X=Ye);const J=Xt.get(P),Q=T.state.lights,Tt=T.state.shadowsArray,It=Q.state.version,St=ht.getParameters(P,Q.state,Tt,X,it,T.state.lightProbeGridArray),Ct=ht.getProgramCacheKey(St);let Ot=J.programs;J.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;const ne=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;J.envMap=U.get(P.envMap||J.environment,ne),J.envMapRotation=J.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Ot===void 0&&(P.addEventListener("dispose",Ee),Ot=new Map,J.programs=Ot,J.programVariants=new Map);let fe=Ot.get(Ct);if(fe!==void 0){if(J.currentProgram===fe&&J.lightsStateVersion===It)return gc(P,St),fe}else St.uniforms=ht.getUniforms(P),N!==null&&P.isNodeMaterial&&N.build(P,it,St),P.onBeforeCompile(St,E),fe=ht.acquireProgram(St,Ct),Ot.set(Ct,fe),J.uniforms=St.uniforms;const Ut=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ut.clippingPlanes=at.uniform),gc(P,St),J.needsLights=Ku(P),J.lightsStateVersion=It,J.needsLights&&(Ut.ambientLightColor.value=Q.state.ambient,Ut.lightProbe.value=Q.state.probe,Ut.sunLights.value=Q.state.sun,Ut.sunLightShadows.value=Q.state.sunShadow,Ut.directionalLights.value=Q.state.directional,Ut.directionalLightShadows.value=Q.state.directionalShadow,Ut.spotLights.value=Q.state.spot,Ut.spotLightShadows.value=Q.state.spotShadow,Ut.rectAreaLights.value=Q.state.rectArea,Ut.ltc_1.value=Q.state.rectAreaLTC1,Ut.ltc_2.value=Q.state.rectAreaLTC2,Ut.pointLights.value=Q.state.point,Ut.pointLightShadows.value=Q.state.pointShadow,Ut.hemisphereLights.value=Q.state.hemi,Ut.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ut.sunShadowCascade.value=Q.state.sunShadowCascade,Ut.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ut.spotLightMatrix.value=Q.state.spotLightMatrix,Ut.spotLightMap.value=Q.state.spotLightMap,Ut.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=pc(T.state.lightProbeGridArray),J.currentProgram=fe,J.uniformsList=null,fe}function qu(P,X,it,J,Q){const Tt=Xt.get(P),It=Tt.currentProgram.id+","+J+","+Q;let St=Tt.programVariants.get(It);return St===void 0?(St=ia(P,X,it),Tt.programVariants.set(It,St)):(Tt.currentProgram=St,Tt.uniformsList=null,Tt.outputColorSpace=J,Tt.toneMapping=Q),St}function mc(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=Er.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function gc(P,X){const it=Xt.get(P);it.outputColorSpace=X.outputColorSpace,it.batching=X.batching,it.batchingColor=X.batchingColor,it.instancing=X.instancing,it.instancingColor=X.instancingColor,it.instancingMorph=X.instancingMorph,it.skinning=X.skinning,it.morphTargets=X.morphTargets,it.morphNormals=X.morphNormals,it.morphColors=X.morphColors,it.morphTargetsCount=X.morphTargetsCount,it.numClippingPlanes=X.numClippingPlanes,it.numIntersection=X.numClipIntersection,it.vertexAlphas=X.vertexAlphas,it.vertexTangents=X.vertexTangents,it.toneMapping=X.toneMapping}function Yu(P,X,it,J,Q){X.isScene!==!0&&(X=Ye),Kt.resetTextureUnits();const Tt=X.fog,It=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,St=L===null?E.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:me.workingColorSpace,Ct=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ot=U.get(J.envMap||It,Ct),ne=J.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,fe=!!it.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ut=!!it.morphAttributes.position,pe=!!it.morphAttributes.normal,Ke=!!it.morphAttributes.color;let Ue=0;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ue=E.toneMapping);const Le=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,fi=Le!==void 0?Le.length:0,kt=Xt.get(J),yi=T.state.lights;if(zt===!0&&(Vt===!0||P!==B)){const We=P===B&&J.id===k;at.setState(J,P,We)}let Me=!1,ts=!1;J.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==yi.state.version||Q.isBatchedMesh&&kt.batching===!1||!Q.isBatchedMesh&&kt.batching===!0||Q.isBatchedMesh&&kt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&kt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&kt.instancing===!1||!Q.isInstancedMesh&&kt.instancing===!0||Q.isSkinnedMesh&&kt.skinning===!1||!Q.isSkinnedMesh&&kt.skinning===!0||Q.isInstancedMesh&&kt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&kt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&kt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&kt.instancingMorph===!1&&Q.morphTexture!==null||kt.envMap!==Ot||J.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==at.numPlanes||kt.numIntersection!==at.numIntersection)||kt.vertexAlphas!==ne||kt.vertexTangents!==fe||kt.morphTargets!==Ut||kt.morphNormals!==pe||kt.morphColors!==Ke||kt.morphTargetsCount!==fi||kt.numLightProbeGrids!==pc(T.state.lightProbeGridArray)?Me=!0:(kt.outputColorSpace!==St||kt.toneMapping!==Ue)&&(ts=!0):(Me=!0,kt.__version=J.version);let pi=kt.currentProgram;(Me===!0||ts===!0)&&(pi=ts===!0?qu(J,X,Q,St,Ue):ia(J,X,Q),N&&J.isNodeMaterial&&N.onUpdateProgram(J,pi,kt));let Va=!1,Cn=!1,es=!1;const ve=pi.getUniforms(),ci=kt.uniforms;if(xt.useProgram(pi.program)&&(Va=!0,Cn=!0,es=!0),J.id!==k&&(k=J.id,Cn=!0),Va||B!==P){xt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ve.setValue(q,"projectionMatrix",P.projectionMatrix),ve.setValue(q,"viewMatrix",P.matrixWorldInverse);const ai=ve.map.cameraPosition;ai!==void 0&&ai.setValue(q,ie.setFromMatrixPosition(P.matrixWorld)),Ce.logarithmicDepthBuffer&&ve.setValue(q,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ve.setValue(q,"isOrthographic",P.isOrthographicCamera===!0),B!==P&&(B=P,Cn=!0,es=!0)}if(kt.needsLights&&(yi.state.sunShadowMap.length>0&&ve.setValue(q,"sunShadowMap",yi.state.sunShadowMap,Kt),yi.state.directionalShadowMap.length>0&&ve.setValue(q,"directionalShadowMap",yi.state.directionalShadowMap,Kt),yi.state.spotShadowMap.length>0&&ve.setValue(q,"spotShadowMap",yi.state.spotShadowMap,Kt),yi.state.pointShadowMap.length>0&&ve.setValue(q,"pointShadowMap",yi.state.pointShadowMap,Kt)),Q.isSkinnedMesh){ve.setOptional(q,Q,"bindMatrix"),ve.setOptional(q,Q,"bindMatrixInverse");const We=Q.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ve.setValue(q,"boneTexture",We.boneTexture,Kt))}Q.isBatchedMesh&&(ve.setOptional(q,Q,"batchingTexture"),ve.setValue(q,"batchingTexture",Q._matricesTexture,Kt),ve.setOptional(q,Q,"batchingIdTexture"),ve.setValue(q,"batchingIdTexture",Q._indirectTexture,Kt),ve.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ve.setValue(q,"batchingColorTexture",Q._colorsTexture,Kt));const Hi=it.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&lt.update(Q,it,pi),(Cn||kt.receiveShadow!==Q.receiveShadow)&&(kt.receiveShadow=Q.receiveShadow,ve.setValue(q,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(ci.envMapIntensity.value=X.environmentIntensity),ci.dfgLUT!==void 0&&(ci.dfgLUT.value=V1()),Cn){if(ve.setValue(q,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&$u(ci,es),Tt&&J.fog===!0&&_t.refreshFogUniforms(ci,Tt),_t.refreshMaterialUniforms(ci,J,rt,ut,T.state.transmissionRenderTarget[P.id]),kt.needsLights&&kt.numLightProbeGrids>0){const We=M;let ai=0;for(const cn of T.state.lightProbeGridArray)cn.texture!==null&&(We.textures[ai]=cn.texture,We.min[ai]=cn.boundingBox.min,We.max[ai]=cn.boundingBox.max,We.resolution[ai]=cn.resolution,ai++);for(const cn in We)We[cn].length=ai;ci.probesSH.value=We.textures,ci.probesMin.value=We.min,ci.probesMax.value=We.max,ci.probesResolution.value=We.resolution}Er.upload(q,mc(kt),ci,Kt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Er.upload(q,mc(kt),ci,Kt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ve.setValue(q,"center",Q.center),ve.setValue(q,"modelViewMatrix",Q.modelViewMatrix),ve.setValue(q,"normalMatrix",Q.normalMatrix),ve.setValue(q,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const We=J.uniformsGroups;for(let ai=0,cn=We.length;ai<cn;ai++){const xc=We[ai];Nt.update(xc,pi),Nt.bind(xc,pi)}}return pi}function $u(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.sunLights.needsUpdate=X,P.sunLightShadows.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Ku(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,X,it){const J=Xt.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Xt.get(P.texture).__webglTexture=X,Xt.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:it,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){const it=Xt.get(P);it.__webglFramebuffer=X,it.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(P,X=0,it=0){L=P,G=X,O=it;let J=null,Q=!1,Tt=!1;if(P){const St=Xt.get(P);if(St.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(q.FRAMEBUFFER,St.__webglFramebuffer),W.copy(P.viewport),Y.copy(P.scissor),et=P.scissorTest,xt.viewport(W),xt.scissor(Y),xt.setScissorTest(et),k=-1;return}else if(St.__webglFramebuffer===void 0)Kt.setupRenderTarget(P);else if(St.__hasExternalTextures)Kt.rebindTextures(P,Xt.get(P.texture).__webglTexture,Xt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ne=P.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&Xt.has(ne)&&(P.width!==ne.image.width||P.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(P)}}const Ct=P.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(Tt=!0);const Ot=Xt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ot[X])?J=Ot[X][it]:J=Ot[X],Q=!0):P.samples>0&&Kt.useMultisampledRTT(P)===!1?J=Xt.get(P).__webglMultisampledFramebuffer:Array.isArray(Ot)?J=Ot[it]:J=Ot,W.copy(P.viewport),Y.copy(P.scissor),et=P.scissorTest}else W.copy(ct).multiplyScalar(rt).floor(),Y.copy(Et).multiplyScalar(rt).floor(),et=Pt;if(it!==0&&(J=z),xt.bindFramebuffer(q.FRAMEBUFFER,J)&&xt.drawBuffers(P,J),xt.viewport(W),xt.scissor(Y),xt.setScissorTest(et),Q){const St=Xt.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,St.__webglTexture,it)}else if(Tt){const St=X;for(let Ct=0;Ct<P.textures.length;Ct++){const Ot=Xt.get(P.textures[Ct]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ct,Ot.__webglTexture,it,St)}}else if(P!==null&&it!==0){const St=Xt.get(P.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,St.__webglTexture,it)}k=-1};function vc(P){const X=Xt.get(P);return(X.__readFormat!==P.format||X.__readType!==P.type)&&(X.__readFormat=P.format,X.__readType=P.type,X.__formatReadable=Ce.textureFormatReadable(P.format),X.__typeReadable=Ce.textureTypeReadable(P.type)),X}this.readRenderTargetPixels=function(P,X,it,J,Q,Tt,It,St=0){if(!(P&&P.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Ct=Ct[It],Array.isArray(Ct)&&(Ct=Ct[0])),Ct){xt.bindFramebuffer(q.FRAMEBUFFER,Ct);try{const Ot=P.textures[St],ne=Ot.format,fe=Ot.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+St);const Ut=vc(Ot);if(Ut.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ut.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-J&&it>=0&&it<=P.height-Q&&q.readPixels(X,it,J,Q,mt.convert(ne),mt.convert(fe),Tt)}finally{const Ot=L!==null?Xt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(q.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(P,X,it,J,Q,Tt,It,St=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&It!==void 0&&(Ct=Ct[It],Array.isArray(Ct)&&(Ct=Ct[0])),Ct)if(X>=0&&X<=P.width-J&&it>=0&&it<=P.height-Q){xt.bindFramebuffer(q.FRAMEBUFFER,Ct);const Ot=P.textures[St],ne=Ot.format,fe=Ot.type;P.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+St);const Ut=vc(Ot);if(Ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,pe),q.bufferData(q.PIXEL_PACK_BUFFER,Tt.byteLength,q.STREAM_READ),q.readPixels(X,it,J,Q,mt.convert(ne),mt.convert(fe),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Ke=L!==null?Xt.get(L).__webglFramebuffer:null;xt.bindFramebuffer(q.FRAMEBUFFER,Ke);const Ue=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Qu(q,Ue,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,pe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Tt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(pe),q.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,it=0){const J=Math.pow(2,-it),Q=Math.floor(P.image.width*J),Tt=Math.floor(P.image.height*J),It=X!==null?X.x:0,St=X!==null?X.y:0;Kt.setTexture2D(P,0),q.copyTexSubImage2D(q.TEXTURE_2D,it,0,0,It,St,Q,Tt),xt.unbindTexture()},this.copyTextureToTexture=function(P,X,it=null,J=null,Q=0,Tt=0){let It,St,Ct,Ot,ne,fe,Ut,pe,Ke;const Ue=P.isCompressedTexture?P.mipmaps[Tt]:P.image;if(it!==null)It=it.max.x-it.min.x,St=it.max.y-it.min.y,Ct=it.isBox3?it.max.z-it.min.z:1,Ot=it.min.x,ne=it.min.y,fe=it.isBox3?it.min.z:0;else{const ve=Math.pow(2,-Q);It=Math.floor(Ue.width*ve),St=Math.floor(Ue.height*ve),P.isDataArrayTexture?Ct=Ue.depth:P.isData3DTexture?Ct=Math.floor(Ue.depth*ve):Ct=1,Ot=0,ne=0,fe=0}J!==null?(Ut=J.x,pe=J.y,Ke=J.z):(Ut=0,pe=0,Ke=0);const Le=mt.convert(X.format),fi=mt.convert(X.type);let kt;X.isData3DTexture?(Kt.setTexture3D(X,0),kt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Kt.setTexture2DArray(X,0),kt=q.TEXTURE_2D_ARRAY):(Kt.setTexture2D(X,0),kt=q.TEXTURE_2D),xt.activeTexture(q.TEXTURE0),xt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),xt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),xt.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);const yi=xt.getParameter(q.UNPACK_ROW_LENGTH),Me=xt.getParameter(q.UNPACK_IMAGE_HEIGHT),ts=xt.getParameter(q.UNPACK_SKIP_PIXELS),pi=xt.getParameter(q.UNPACK_SKIP_ROWS),Va=xt.getParameter(q.UNPACK_SKIP_IMAGES);xt.pixelStorei(q.UNPACK_ROW_LENGTH,Ue.width),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ue.height),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,Ot),xt.pixelStorei(q.UNPACK_SKIP_ROWS,ne),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,fe);const Cn=P.isDataArrayTexture||P.isData3DTexture,es=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){const ve=Xt.get(P),ci=Xt.get(X),Hi=Xt.get(ve.__renderTarget),We=Xt.get(ci.__renderTarget);xt.bindFramebuffer(q.READ_FRAMEBUFFER,Hi.__webglFramebuffer),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let ai=0;ai<Ct;ai++)Cn&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Xt.get(P).__webglTexture,Q,fe+ai),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Xt.get(X).__webglTexture,Tt,Ke+ai)),q.blitFramebuffer(Ot,ne,Ot+It,ne+St,Ut,pe,Ut+It,pe+St,q.DEPTH_BUFFER_BIT,q.NEAREST);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||Xt.has(P)){const ve=Xt.get(P),ci=Xt.get(X);xt.bindFramebuffer(q.READ_FRAMEBUFFER,R),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,F);for(let Hi=0;Hi<Ct;Hi++)Cn?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ve.__webglTexture,Q,fe+Hi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ve.__webglTexture,Q),es?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ci.__webglTexture,Tt,Ke+Hi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ci.__webglTexture,Tt),Q!==0?q.blitFramebuffer(Ot,ne,Ot+It,ne+St,Ut,pe,Ut+It,pe+St,q.COLOR_BUFFER_BIT,q.NEAREST):es?q.copyTexSubImage3D(kt,Tt,Ut,pe,Ke+Hi,Ot,ne,It,St):q.copyTexSubImage2D(kt,Tt,Ut,pe,Ot,ne,It,St);xt.bindFramebuffer(q.READ_FRAMEBUFFER,null),xt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else es?P.isDataTexture||P.isData3DTexture?q.texSubImage3D(kt,Tt,Ut,pe,Ke,It,St,Ct,Le,fi,Ue.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(kt,Tt,Ut,pe,Ke,It,St,Ct,Le,Ue.data):q.texSubImage3D(kt,Tt,Ut,pe,Ke,It,St,Ct,Le,fi,Ue):P.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Tt,Ut,pe,It,St,Le,fi,Ue.data):P.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Tt,Ut,pe,Ue.width,Ue.height,Le,Ue.data):q.texSubImage2D(q.TEXTURE_2D,Tt,Ut,pe,It,St,Le,fi,Ue);xt.pixelStorei(q.UNPACK_ROW_LENGTH,yi),xt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Me),xt.pixelStorei(q.UNPACK_SKIP_PIXELS,ts),xt.pixelStorei(q.UNPACK_SKIP_ROWS,pi),xt.pixelStorei(q.UNPACK_SKIP_IMAGES,Va),Tt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(kt),xt.unbindTexture()},this.initRenderTarget=function(P){Xt.get(P).__webglFramebuffer===void 0&&Kt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Kt.setTextureCube(P,0):P.isData3DTexture?Kt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Kt.setTexture2DArray(P,0):Kt.setTexture2D(P,0),xt.unbindTexture()},this.resetState=function(){G=0,O=0,L=null,xt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const Ah=["spruce","aspen"],Rh=["spruce","aspen","stump","raccoon-n","fox-n","raccoon","fox","crow","rat","rabbit","mantle","mantle-n","branch","branch-n","bark","bark-n","stone","stone-n","sky","fir","sedge","prairie","moss","soil","cedar","feathers","down","willow","weed","fern"],Ch=["spruce","aspen","bole","stump","raccoon","fox","crow","rat","rabbit","juvenile","owl","stone","branch","willow","weed","fern"],Pa=s=>window.fieldFiles?.[s]??"./field/"+s;async function X1(s){return q1(await(await fetch(Pa(s+".bin"))).arrayBuffer())}function q1(s){const t=new DataView(s),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=t.getFloat32(8,!0),a=new Float32Array(e*3),r=new Float32Array(e*3),o=new Float32Array(e*2);for(let d=0;d<e;d++){const u=12+d*14;for(let f=0;f<3;f++)a[d*3+f]=t.getInt16(u+f*2,!0)*n/32767,r[d*3+f]=t.getInt8(u+6+f)/127;for(let f=0;f<2;f++)o[d*2+f]=t.getUint16(u+10+f*2,!0)/65535}const c=12+14*e,l=e>65535?new Uint32Array(s.slice(c),0,i):new Uint16Array(s,c,i),h=new li;return h.setAttribute("position",new Be(a,3)),h.setAttribute("normal",new Be(r,3)),h.setAttribute("uv",new Be(o,2)),h.setIndex(new Be(l,1)),h}async function Y1(s){const t={},e={},i={},n=new Wf,a=typeof createImageBitmap=="function"?new $f:null;let r=0;const o=()=>s(++r/(Rh.length+Ch.length+Ah.length));return await Promise.all([...Ah.map(async c=>{const l=await fetch(Pa(c+"-tips.bin"));t[c]=new Float32Array(await l.arrayBuffer()),o()}),...Rh.map(async c=>{const l=Pa(c+".webp"),h=c.startsWith("raccoon")||c.startsWith("fox"),d=a&&!h?await a.loadAsync(l).catch(()=>null):null,u=d?new di(d):await n.loadAsync(l);d&&(u.needsUpdate=!0),u.flipY=!1,u.wrapS=1e3,c!=="sky"&&(u.wrapT=1e3),!c.endsWith("-n")&&c!=="sky"&&c!=="down"&&(u.colorSpace=wi),u.anisotropy=c==="mantle"?8:4,e[c]=u,o()}),...Ch.map(async c=>{i[c]=await X1(c),o()})]),{maps:e,meshes:i,tips:t}}const Wt=Math.PI*2,$1=Math.PI/180,K=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),nt=(s,t,e)=>s+(t-s)*e,hl=s=>s*s*(3-2*s),b=(s,t,e)=>hl(K((e-s)/(t-s))),oe=(s,t,e,i)=>nt(s,t,1-Math.exp(-e*i)),$t=s=>s-Wt*Math.floor((s+Math.PI)/Wt),Zd=s=>Math.round(360+s*180/Math.PI)%360,Oa=s=>["N","NE","E","SE","S","SW","W","NW"][Math.round(Zd(s)/45)%8],$e=s=>({x:Math.sin(s),z:-Math.cos(s)}),Bt=(s,t)=>Math.atan2(t.x-s.x,s.z-t.z),Rt=(s,t)=>Math.hypot(t.x-s.x,t.z-s.z),Je=(s,t)=>Math.hypot(s.x-t.x,s.y-t.y,s.z-t.z);function xe(s){let t=s;return()=>(t=Math.imul(t,1664525)+1013904223|0,(t>>>0)/4294967296)}function Pe(s,t){const e=Math.floor(s),i=Math.floor(t),n=(r,o)=>{let c=Math.imul(r,1588635695)^Math.imul(o,1117695901);return c=Math.imul(c^c>>>15,2246822519),((c^c>>>13)>>>0)/2147483648-1},a=hl(s-e);return nt(nt(n(e,i),n(e+1,i),a),nt(n(e,i+1),n(e+1,i+1),a),hl(t-i))}const ya=s=>{const t=Math.floor((s+24)%24*60+1e-4);return String(Math.floor(t/60)%24).padStart(2,"0")+":"+String(t%60).padStart(2,"0")},K1=13.34,Ol=8.64,Z1=17.76,jd=13.65,Jd=7.48,qt=(s,t,e,i,n)=>b(t,e,s)*(1-b(i,n,s));function Gl(s,t=!1){return t?4.78+s-.49*b(.1,1.72,s)+.53*b(2.23,3.86,s):s}function Go(s){let t=0,e=jd;for(let i=0;i<22;i++){const n=(t+e)/2;Gl(n,!0)<s?t=n:e=n}return(t+e)/2}const Bn=[[-1,1,-1],[-3,-1,.79],[1,3,1.83],[3,6,2.13],[-6,-3,3.29],[6,10,3.48],[10,14,4.33],[14,18,4.52],[18,22,4.67],[-10,-6,5.88],[-14,-10,7.45]],Ph=[[Bn[1][2],.33],[Bn[2][2],.41],[Bn[3][2],.39],[Bn[4][2],.49],[Bn[7][2],.71],[Bn[9][2],.57],[6.21,.38],[Bn[10][2],.88]];function Qd(s,t=!1){const e=qt(s,.45,.73,.82,1.18)+.61*qt(s,1.54,1.81,1.85,2.01)+.82*qt(s,1.97,2.11,2.16,2.59),i=qt(s,2.93,3.32,3.46,4.03),n=qt(s,4.16,4.56,4.69,5.35),a=qt(s,5.47,5.94,6.01,6.16)+.77*qt(s,6.08,6.29,6.37,6.94),r=qt(s,7.02,7.61,7.83,8.36),o=.12*e+.36*i+.51*n+.73*a+r,c=b(7.44,8.91,s),l=qt(s,8.33,8.79,8.88,9.61)+.63*qt(s,9.83,10.14,10.24,10.76),h=b(8.48,9.37,s),d=b(9.92,10.96,s),u=qt(s,11.17,11.49,11.61,11.91)+.47*qt(s,11.88,12.06,12.12,12.52)+.76*qt(s,14.55,14.84,14.93,15.34),f=qt(s,11.07,11.54,11.71,12.39)+.44*qt(s,14.44,14.91,15.02,15.87),m=Math.sin((t?4.73:4.18)*s+.37*Math.sin(2.32*s))+.22*Math.cos(9.1*s+.34),v=(Math.sin(33*s+.6)+.41*Math.sin(52*s))*(o+.71*l+.22*f),g=.13*b(.55,.81,s)+.14*b(1.76,2.16,s)+.18*b(3.12,3.36,s)+.19*b(4.35,4.58,s)+.21*b(5.76,6.21,s)+.15*b(7.14,7.53,s),p=.032*b(3.12,3.51,s)+.059*b(4.26,4.73,s)+.15*b(5.61,6.44,s)+.188*b(7.06,7.52,s),x=.051*i+.109*n+.179*a+.297*r,y=p+x+.008*v*b(2.86,3.38,s),M=b(Jd,8.48,s);return{t:s,tick:e,breach:g,shoulder:i,brace:n,strain:a,thrust:r,effort:o,roll:c,scramble:l,rest:h,settle:d,peep:u,tryLift:f,breath:m,quiver:v,open:y,release:M}}const _a=216;function Hl(s){return 45+Math.sin(s*.035+.42)*18+Math.sin(s*.088-.73)*4+Math.sin(s*.016)*12}function Gi(s,t){const e=Hl(t),i=6.4+2.9*Math.cos(t*.06)+30*Math.exp(-((t+102)**2)/1440)+8*Math.exp(-((t-85)**2)/1511);return Math.abs(s-e)-i+Pe(s*.1,t*.1)*1.65+Pe(s*.34,t*.34)*.31}function Fi(s,t){const e=Math.sqrt(s*s+t*t),i=Gi(s,t),n=Pe(s*.024+7,t*.024+9),a=2.7+1.9*Pe(s*.012+12,t*.012-2)+.86*n+.21*Pe(s*.056,t*.056)+.04*Pe(s*.19,t*.19),r=Math.max(.57,a)+b(58,231,e)*(6+6*Pe(s*.009,t*.009+34)),o=3.4*Math.exp(-(s*s/790+(t-5)**2/340)),c=1-.71*Math.exp(-(((s+.162*t)/97)**2)),l=b(203,451,e)*(55+37*Pe(s*.005,t*.005)+17*n+6*Pe(s*.055,t*.055))*c;return nt(Math.max(-2.4,i*.16),r+o,b(.4,26,i))+l}const Ie=(s,t)=>Math.max(0,Fi(s,t)),tn=(s,t,e=0)=>({x:s,y:Ie(s,t)+e,z:t}),xi=(s,t,e,i,n,a="post")=>({...tn(s,t,e),name:i,angle:n,kind:a}),Ft=xi(0,0,5.8,"Nest tree",0,"nest"),re=[Ft,xi(-14,-30,1.77,"North fence",.42),xi(13,-46,2.9,"River snag",.72,"snag"),xi(-56,-16,3.55,"Old pine",1.42,"snag"),xi(-53,14,1.72,"South fence",1.55),xi(-12,42,2.95,"Grove edge",2.63,"snag"),xi(25,29,1.82,"Marsh post",-2.47),xi(76,-15,4.2,"East bank",-1.07,"snag"),xi(102,-93,3.8,"Oxbow",-1,"snag"),xi(-41,-90,4.3,"Aspen rise",.41,"snag"),xi(-93,-67,1.9,"West gate",1.12),xi(-105,84,3.59,"Upper meadow",2.71,"snag"),xi(73,104,2.93,"Sand bar",-.73,"snag"),xi(-31,134,2.59,"South saddle",2.33,"snag"),xi(125,27,1.91,"High pass",-.8),xi(-4,-152,3.7,"North ridge",.24,"snag")],hi={x:-.815,z:.088,y:Ft.y+.17},yn={x:-.61,z:.289,y:hi.y-.041},Lh=[yn,{x:yn.x+.049,y:yn.y+.005,z:yn.z-.074},{x:yn.x+.026,y:yn.y+.023,z:yn.z-.031}],ds=s=>Lh[Math.min(s,Lh.length-1)],dl={x:-1.37,y:Ft.y+.543,z:.467},io=[[{x:-.681,y:Ft.y+.215,z:-.234},{x:-1.19,y:Ft.y+1.59,z:-1.93}],[{x:-.957,y:Ft.y+.174,z:.456},{x:-.59,y:Ft.y+1.16,z:-1.37}]],Gr=[{x:-.272,y:Ft.y+.126,z:-.598},{x:-.343,y:Ft.y+.083,z:.628}],Vl=s=>({x:s.x-Math.cos(s.angle)*1.33,z:s.z-Math.sin(s.angle)*1.33});function no(s,t){return Rt({x:s,z:t},Ft)<16?"Nest tree":Math.abs(Gi(s,t))<8?"Reed beds":Gi(s,t)<0?t<-52?"Oxbow":"River bend":t<-112?"North ridge":t>84?"Upper meadow":s>50?"East bank":s<-64?"Pine hollow":"West meadow"}function Yn(s,t){const e=Pe(15+s*.018,t*.018)+.34*Pe(s*.05,t*.05-55),i=b(14,93,Math.hypot(s,t));return K(b(-.15,.57,e)*i+.78*b(137,200,Math.hypot(s,t))+.22*b(19,1,Math.abs(Gi(s,t)))*i)}function Wl(s,t){return(.19+.24*b(-.6,.8,Pe(s*.14,t*.14))+.11*Pe(s*.46,t*.46))*(1-.54*Yn(s,t))}function j1(){const s=xe(9411),t=[],e=(i,n,a,r=!0)=>{t.push({...tn(i,n,-.23),height:a,radius:a*.0125,seed:Math.floor(s()*1e8),live:r})};for(let i=0;i<4900;i++){const n=(s()-.5)*492,a=(s()-.5)*492;Gi(n,a)<.7||s()>.012+Yn(n,a)*.57||Math.abs(n)<15&&a<12&&a>-73||Math.hypot(n,a)<16||re.some(r=>Rt({x:n,z:a},r)<7)||t.some(r=>Rt(r,{x:n,z:a})<3.05)||e(n,a,4.5+s()*11+Yn(n,a)*5.4,s()>.05)}for(const[i,n,a]of[[-5,5,14],[6,9,17],[9,12,14],[-9,-8,12],[-16,-13,16],[-12,-10,9],[16,-13,8],[18,-15,14],[22,-19,9],[-21,-4,11],[25,-4,12],[-5,12,19],[3,14,10]])e(i,n,a);return t}const js=j1();function J1(){const s=[],t=new Map;for(const e of js){if(e.live||e.height<7||Math.hypot(e.x,e.z)>180)continue;const i=Math.atan2(-e.z,-e.x),n=js.filter(l=>l!==e&&Rt(l,e)<12);let a=-1,r=i;for(let l=0;l<12;l++){const h=i+l*Math.PI/6,d=Math.cos(h),u=Math.sin(h),f={x:e.x+d*2.4,z:e.z+u*2.4},v=n.reduce((g,p)=>Math.min(g,Rt(p,f)-p.radius),5)+.44*Math.cos(i-h);v>a&&(a=v,r=h)}const o=no(e.x,e.z),c=(t.get(o)??0)+1;t.set(o,c),s.push({x:e.x+1.33*Math.cos(r),z:e.z+1.33*Math.sin(r),y:e.y+e.height*(.532+e.seed%9*.005),angle:Math.atan2(Math.sin(r),Math.cos(r)),name:o+" · dead limb "+c,kind:"branch"})}return s}const tu=J1(),La=[...re,...tu],Q1={opening:17.6,hatch:Z1,siblings:jd,loss:21.45},tv={opening:[[1.17,"call",.81],[4.13,"answer",.77],[6.54,"twig",.4],[8.43,"pip",.81],[9.35,"shell",.37],[11.74,"pip",1],[14.57,"rustle",1.1]],hatch:[[.63,"pip",.69],...Ph.map(([s,t])=>[s,"shell",t]),[8.19,"twig",.19],[9.26,"rustle",.23],[11.42,"hatchling",.58],[14.79,"hatchling",.52]],siblings:[[.31,"pip",.42],...Ph.slice(-3).map(([s,t])=>[Go(s),"shell",t*.91]),[Go(8.37),"twig",.21],[Go(11.42),"hatchling",.59],[9.16,"hatchling",.72],[12.13,"feeding",.38]],loss:[[.41,"call",.69],[2.78,"answer",.78],[5.02,"takeoff",.9],[5.29,"flap",.9],[5.63,"flap",.79],[5.95,"flap",.62],[6.27,"flap",.48],[8.32,"flap",.35],[8.65,"flap",.29],[10.92,"report",1],[12.65,"splash",.23]]},eu=5.14,Xl=10.92;function bn(s){const t=io[0][0],e=Math.max(0,s-eu),i=Math.max(0,s-Xl),n=8.83*e-1.92*(1-Math.exp(-e*2.52))-.83*i*i,a=.604-.118*b(1.6,4.22,e),r=$e(.59),o=4.73*b(1.17,6.98,e),c=1.06*Math.sin(e*.86),l=3.13*e-.265*Math.sin(e*1.77)+.754,h=(1-b(1.35,1.96,e)+b(2.58,3.06,e)-b(3.53,4.1,e))*(1-b(0,.23,i)),d=.287*(1-Math.exp(-e*8))-.69*Math.sin(Math.min(Math.PI,e*1.84))+.4*b(1,3.45,e)+.095*c,u=4.21*i*i;return{x:t.x+r.x*n-o,y:t.y+.25+d-.033*h*Math.cos(Wt*l)*b(0,.22,e)-u,z:t.z+r.z*n-.61*o,heading:a,phase:l,beat:h}}function ev(s,t,e=0){const i=bn(t),n=t-eu,a=t-Xl,r=b(-.15,.22,n),o=b(0,.69,a),c=b(-.72,-.21,n)*(1-b(-.21,.11,n));return s.mode=n>=0?"air":"perch",s.x=i.x,s.z=i.z,s.y=i.y-.022*c,s.heading=i.heading,s.pitch=-.347*Math.sin(Math.PI*K(n/1.75))-1.24*o+.13*r,s.bank=r*.17*Math.sin(n*1.53)-1.98*b(.1,1.16,a),s.spread=r*(1-.405*o),s.feet=1-b(.04,.56,n),s.beating=i.beat*(1-b(0,.2,a)),s.phase=i.phase%1,{bearing:i.heading-.23*(1-r),stance:i.heading,pitch:nt(-.24,-.12,r)-.94*o,call:e,listening:!1,settle:.42*c,bow:.32*c,eyelids:b(.11,.38,a),looseWing:o}}const ba=(()=>{const s=bn(Xl),t=s.x-10,e=s.z+5.3;return{x:t,y:Ie(t,e),z:e}})(),iu={...hi,y:hi.y-.057};function iv(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,c=new li;c.morphTargetsRelative=o;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.morphAttributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in a){const d=Dh(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][u]);const m=Dh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Dh(s){let t,e,i,n=-1,a=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const r=new t(a),o=new Be(r,e,i);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){const v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else r.set(h.array,c);c+=h.count*e}return n!==void 0&&(o.gpuType=n),o}const D=(s=0,t=0,e=0)=>new Z(s,t,e),ce=s=>D(s.x,s.y,s.z);function Ni(s){const t=iv(s);if(!t)throw Error("Incompatible vertex layouts");for(const e of s)e.dispose();return t}function de(s,t,e=!0){const i=new Fe(s,t);return i.castShadow=e,i.receiveShadow=!0,i}function Ii(s,t,e=.6,i=16777215){const n=new He({map:s,color:i,roughness:.88});return t&&(n.normalMap=t,n.normalScale.setScalar(e)),n}class we{pos=[];uv=[];faces=[];col=[];normals=[];add(t,e,i,n,a){return this.pos.push(t,e,i),this.uv.push(n,a),this.pos.length/3-1}quad(t,e,i,n,a=!1){a?this.faces.push(t,i,e,t,n,i):this.faces.push(t,e,i,t,i,n)}finish(){const t=new li;return t.setAttribute("position",new Oe(this.pos,3)),this.uv.length&&t.setAttribute("uv",new Oe(this.uv,2)),this.col.length&&t.setAttribute("color",new Oe(this.col,3)),t.setIndex(this.faces),this.normals.length?t.setAttribute("normal",new Oe(this.normals,3)):t.computeVertexNormals(),t.computeBoundingSphere(),t}}function Se(s,t,e,i=7,n=1,a=.065){const r=new we;let o=D(0,0,1),c=0;for(let l=0;l<s.length;l++){const h=s[l];l&&(c+=h.distanceTo(s[l-1]));const d=s[Math.min(l+1,s.length-1)].clone().sub(s[Math.max(0,l-1)]).normalize();Math.abs(o.dot(d))>.995&&(o=D(1,0,0));const u=d.clone().cross(o).normalize();o=u.clone().cross(d).normalize();const f=nt(t,e,l/(s.length-1));for(let m=0;m<=i;m++){const v=Wt*m/i,g=f*(1+a*(Math.sin(v*3+l*.4)+.5*Math.cos(v*5+l*2))),p=h.clone().addScaledVector(o,g*Math.cos(v)).addScaledVector(u,g*Math.sin(v)),x=r.add(p.x,p.y,p.z,m/i*n,c/(Wt*t)*n);l&&m&&r.quad(x-i-2,x-i-1,x,x-1)}}return r.finish()}function Hr(s,t,e,i=!1){const n=new Gs(s,t,e.length);return e.forEach((a,r)=>n.setMatrixAt(r,a)),n.castShadow=i,n.receiveShadow=!0,n.computeBoundingSphere(),n}const Da=(s,t=0,e=1,i=e,n=e)=>new Gt().makeRotationY(t).scale(D(e,i,n)).setPosition(s.x,s.y,s.z);function rs(s,t,e=0){const i=new we;for(const[n,[a,r,o,c=0]]of s.entries())for(let l=0;l<=48;l++){const h=l/48,d=Wt*h,u=e*(.58*Math.sin(d*12+a*16)+.21*Math.sin(d*7-a*28)+.21*Math.sin(d*21+a*33)),f=e*Math.sin(5*d+a*31)*.58,m=i.add((r+u)*Math.sin(d),a+f,c+(o+u)*Math.cos(d),h,a);n&&l&&i.quad(m-50,m-49,m,m-1)}return de(i.finish(),t,!1)}function Ls(s,t=!1){const e=new He({color:s,roughness:.891,side:2});return e.onBeforeCompile=i=>{i.vertexShader=`varying vec3 fabric;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
fabric=position;`),i.fragmentShader=`varying vec3 fabric;
`+i.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=fabric.xy+fabric.z*vec2(.6,.25);
    float weave=.032*sin(720.*p.x)*sin(620.*p.y)+.035*sin(850.*p.y);
    float fibre=fract(sin(dot(floor(p*490.),vec2(19.73,39.871)))*8344.044);
    diffuseColor.rgb*=.77+.25*fibre+weave+.065*sin(128.*p.y+2.1*sin(36.*p.x));
    `)},t&&(e.roughness=.74),e}function qi(s,t,e,i,n){const a=de(new Jn(1,34,24).scale(e,i,n),s,!1);return a.position.copy(t),a}function nv(){const s=new ze,t=new ze,e=Ls(4604720),i=Ls(2498325),n=Ls(14505753,!0),a=Ls(3484707),r=Ls(2631195),o=Ls(10052419);for(const u of[-1,1]){const f=rs([[.106,.093,.073],[.26,.078,.082],[.41,.076,.087],[.53,.097,.093,-.033],[.63,.092,.094,-.029],[.79,.112,.118],[1,.113,.133]],e,.008);f.position.x=u*.118,f.rotation.z=u*.043,f.position.z=u*.067,s.add(f,qi(a,D(u*.132,.079,u*.067-.054),.094,.077,.155));const m=rs([[0,.061,.069],[.06,.077,.077],[.17,.072,.083],[.28,.083,.086],[.34,.072,.077],[.44,.085,.092],[.56,.091,.106],[.608,.072,.087],[.631,.031,.041]],e,.009);m.rotation.set(-.251,.2*u,.087*u),m.position.set(.279*u,.854,-.025),s.add(m,qi(a,D(u*.279,.79,-.038),.056,.124,.073));const v=qi(i,D(.143*u,1.073,.134),.088,.069,.024);v.rotation.y=.47*u,s.add(v)}s.add(rs([[.88,.208,.132],[.956,.22,.13],[1.09,.21,.145],[1.25,.224,.142],[1.37,.238,.148],[1.435,.23,.122],[1.488,.16,.116],[1.499,.117,.097]],n,.0058)),s.add(rs([[1.41,.2,.137,.019],[1.446,.181,.145,.021],[1.503,.145,.134,.016],[1.565,.141,.112,.016],[1.567,.084,.092]],r,.0059)),s.add(rs([[1.465,.213,.139],[1.493,.169,.144],[1.511,.15,.124]],e,.006));for(const u of[-1,1]){const f=[D(.09*u,.96,.135),D(.112*u,1.16,.132),D(.153*u,1.298,.116),D(.144*u,1.428,.097),D(.136*u,1.488,.04)];s.add(de(Se(f,.021,.027,10),i,!1)),s.add(qi(e,D(.207*u,1.39,-.008),.092,.105,.132))}t.position.set(-.014,1.527,-.036),t.add(qi(o,D(0,.102,0),.092,.133,.107),qi(r,D(0,.123,.035),.093,.117,.087),qi(i,D(0,.039,-.058),.088,.074,.068));for(const u of[-1,1])t.add(qi(o,D(.091*u,.093,.012),.016,.034,.019));const c=rs([[.145,.104,.119],[.168,.106,.126],[.209,.104,.122],[.235,.079,.105],[.253,.037,.058],[.254,.001,.002]],n,.0011),l=qi(i,D(0,.154,-.125),.102,.008,.088),h=qi(n,D(0,.159,-.124),.101,.0066,.087),d=rs([[.134,.103,.121],[.145,.108,.123],[.16,.106,.121]],i);t.add(c,l,h,d,qi(n,D(0,.255,0),.009,.005,.009));for(const u of[-1,1])t.add(de(Se([D(.086*u,.153,.068),D(.08*u,.208,.069),D(.064*u,.235,.059),D(.019*u,.252,.022),D(0,.253,0)],.0016,.0014,6),a,!1));return s.add(t),{body:s,head:t}}function sv(s){const t=new ze,e=new we,i=a=>D(.243*(a-.5),.0039+.021*(a-.56)**2,.009*Math.sin(Math.PI*a));for(let a=0;a<=122;a++)for(let r=0;r<=8;r++){const o=a/122,c=r/4-1,l=.002+.998*Math.sqrt(1-b(.79,1,o)),h=b(.08,.33,o),d=c*(c>0?.018:.027)*l*h,u=Math.pow(.5+.5*Math.sin(71*o+Math.cos(o*53)),31)*.007,f=i(o),m=Math.abs(c)**4*u,v=e.add(f.x+Math.abs(d)*.77,f.y-c*c*.002+d*.07,f.z+d-Math.sign(c)*m,.25*(1.013+.974*r/8),.25*(.008+o*.984));a&&r&&e.quad(v-10,v-9,v,v-1)}t.add(de(e.finish(),new He({map:s.maps.feathers,color:14140068,roughness:.51,side:2}),!1));const n=de(Se(Array.from({length:14},(a,r)=>i(r/13).add(D(0,1e-4,0))),.00166,25e-5,10),new He({color:11899746}),!1);return t.add(n),t}const Ih=bn(12.645);function nu(s){const t=K((s-12.58)/3.9);return D(Ih.x+.052*Math.sin(2.5*t),.0015+.0013*Math.cos(7.8*s)+.37*(1-b(12.79,13.86,s))**1.37,Ih.z+t*.452)}class av{person=nv();feather;group=new ze;constructor(t){this.feather=sv(t),this.group.add(this.person.body,this.feather),this.person.body.position.copy(ce(ba))}update(t){const{body:e,head:i}=this.person;if(e.visible=t>=9.3&&t<11.04,this.feather.visible=t>=12.58&&t<16.48,e.visible){const n=Bt(ba,bn(t));e.rotation.y=-1.44-.31*(n-1.44),i.rotation.set(.39+.047*Math.sin(t*2.14),-n-e.rotation.y,.088,"YXZ"),e.scale.y=1+.0026*Math.sin(t*2.6)}if(this.feather.visible){const n=1-b(12.81,13.86,t);this.feather.position.copy(nu(t)),this.feather.rotation.set(-.018+.074*Math.sin(4.37*t)+.65*n,nt(.15,.37,b(13.48,16.74,t))+.03*Math.cos(4.31*t)+n*.53,.011*Math.sin(5.2*t)+.41*n*Math.cos(8.51*t),"YXZ")}}}const rv=(s,t=!1)=>(s==="rabbit"?6.42:2.92)+(t?2.07:0);function vi(s,t,e,i,n){return b(t,e,s)*b(n,i,s)}function su({kind:s,start:t,fromCache:e},i){const n=i-t-(e?1.06:0);if(s==="rabbit"){const c=n>=4.25?2:n>=1.91?1:0,l=(n-[0,1.91,4.25][c])*[1.07,.91,1.01][c],h=vi(l,0,.44,.71,1.02),d=vi(l,.48,.73,.76,.96),u=vi(l,1.122,1.28,1.334,1.61);return{dip:h,pull:d,gulp:u,contact:vi(l,.27,.455,.657,.858),lift:vi(l,.79,1.13,1.35,1.79),gape:vi(l,.255,.467,.48,.614)+.53*vi(l,1,1.12,1.19,1.37),hold:(1-.36*(c+b(.68,1.19,l))/3)*(1-b(5.79,6.34,n)),portion:vi(l,.55,.64,1.2,1.31),swallow:b(1.034,1.264,l),release:b(5.4,6.08,n),eaten:(c+b(.68,1.19,l))/3,take:c}}const a=n*(s==="mouse"?1.08:1),r=vi(a,.92,1.14,1.178,1.39),o=vi(a,1.51,1.726,1.83,2.18);return{dip:vi(a,0,.474,.563,.979),pull:0,contact:vi(a,.29,.448,.59,.754),lift:vi(a,.717,1.061,1.882,2.595),gulp:.84*r+o,gape:vi(a,.334,.458,.561,.657)+.76*vi(a,.869,1.018,1.11,1.272)+.62*vi(a,1.411,1.621,1.76,1.94),hold:1-b(.519,.685,a),portion:0,swallow:0,release:0,eaten:.49*b(.915,1.293,a)+.125*b(1.234,1.572,a)+.385*b(1.53,1.958,a),take:0}}const Ga={mouse:.032,vole:.043,rabbit:.082},so=()=>({bank:0,pitch:0,beat:!1,tuck:!1,feet:!1,brake:!1}),$n=.237,ov=1.37,ql=8.6,vr=9.81,lv=.318,cv=1.21;class Js{x=Ft.x;y=Ft.y+$n;z=Ft.z;perch=Ft;mode="perch";heading=0;bank=0;gamma=0;pitch=0;speed=0;vx=0;vy=0;vz=0;stamina=1;phase=.38;beating=0;flare=0;feet=1;spread=0;tuck=0;airTime=0;restTime=0;stall=0;dive=0;load=0;travel=0;high=0;lift=0;drag=0;alpha=0;launchBeat=0;get flying(){return this.mode==="air"}get agl(){return Math.max(0,this.y-Ie(this.x,this.z))}get groundSpeed(){return Math.hypot(this.vx,this.vz)}setDown(t,e){this.x=t.x,this.z=t.z,this.y=t.y+$n,this.mode=e?"perch":"earth",this.perch=e,this.restTime=0,this.speed=this.vx=this.vy=this.vz=this.alpha=this.stall=this.drag=this.lift=0,this.bank=this.pitch=this.gamma=this.dive=0,this.feet=1,this.tuck=0,this.beating=0,this.flare=0}launch(t=this.heading,e){if(this.flying)return;this.heading=t;const i=!!this.perch&&e!==void 0&&e<-.3;this.speed=i?5.86:this.perch?6.58:5.32,this.gamma=i?K(e*.53,-.44,-.12):this.perch?.105:.53,this.vy=this.speed*Math.sin(this.gamma),this.phase=.69,this.stamina=Math.max(.075,this.stamina-.022),this.beating=i?0:1,this.launchBeat=i?0:this.perch?.54:1.36,this.airTime=0,this.mode="air",this.perch=null}step(t,e,i,n){if(!this.flying)return this.restTime+=t,this.spread=oe(this.spread,0,ql,t),this.stamina=K(this.stamina+t*.048),!1;this.airTime+=t,this.launchBeat=Math.max(0,this.launchBeat-t);const a=this.launchBeat>0,r=n?.flare??(e.brake?1:0),o=n?.tuck??(e.tuck&&!e.brake?1:0),c=(n?.beat??e.beat)||a,l=e.pitch,h=this.speed,d=ov+this.load+i.wet*.11,u=1-b(.24,1.6,this.agl),f=K(.59+.45*b(.045,.33,this.stamina)-.12*i.wet);this.tuck=oe(this.tuck,o,6.9,t),this.feet=oe(this.feet,(n?.feet??e.feet)||r>.58?1:0,14,t),this.flare=oe(this.flare,r,10,t),this.spread=oe(this.spread,1-this.tuck*.45,12,t);const m=c&&this.tuck<.45?f:0;this.beating=oe(this.beating,m,11,t);const v=this.phase;this.phase=(this.phase+t*(3.42+this.beating*.69+.43*this.flare))%1;const g=this.beating>.19&&v>.8&&this.phase<.2,p=(n?1.148:.935)-.32*this.flare,x=K(n?.bank??e.bank*p,-p,p);this.bank=oe(this.bank,x,this.tuck>.5?3.4:4.5,t);const y=Math.sin(this.bank),M=Math.cos(this.bank),S=.5+.5*Math.cos(this.phase*Wt),T=lv*(1-.53*this.tuck+.09*this.flare),_=.5*cv*h*h*T,w=n?.path??-.102+l*.515+.31*this.beating-.9*this.tuck+.28*this.flare,A=a?Math.max(w,this.airTime<.17?.24:.035):w,E=K(A-this.gamma,-.95,.87),I=d*(vr*Math.cos(this.gamma)+h*E*2.38)/Math.max(.51,M),N=d*this.beating*(4.12+S*2.85+2.8*this.flare),z=K((I-N)/Math.max(.25,_),-.32,1.63+.36*this.flare),R=K((I-N-_*1.7)/(d*vr));this.stall=oe(this.stall,R,6,t),this.alpha=oe(this.alpha,z*.184-.048,11,t),this.lift=_*z+N;const F=(.071+.016*this.tuck)*(1-.31*u),G=.048-.017*this.tuck+.014*i.wet+.017*this.feet;this.drag=_*(G+F*z**2+this.flare*(.46+.33*this.feet));const O=n?K(1-(h-n.speed)*.33,.12,1):1-.48*b(10,17,h),k=(d*this.beating*(3.48+S*2.16+1.96*K((7-h)/3))*(1-.85*this.flare)*O-this.drag)/d-vr*Math.sin(this.gamma),B=(this.lift*M/d-vr*Math.cos(this.gamma))/Math.max(h,3.2),W=this.lift*y/(d*Math.max(h,3.9)*Math.max(.46,Math.cos(this.gamma)));this.gamma=K(this.gamma+B*t,-1.29,.89),this.heading=$t(this.heading+W*t),this.speed=K(this.speed+k*t,2.3,26);const Y=this.speed*Math.cos(this.gamma),et=$e(this.heading);return this.vx=et.x*Y+i.wind.x,this.vz=et.z*Y+i.wind.z,this.vy=this.speed*Math.sin(this.gamma)+i.vertical(this),this.pitch=oe(this.pitch,this.gamma+this.alpha*.56+.58*this.flare,10,t),this.dive=oe(this.dive,b(-.38,-1.07,this.gamma),9,t),this.x+=this.vx*t,this.z+=this.vz*t,this.y+=this.vy*t,this.travel+=t*Math.hypot(this.vx,this.vy,this.vz),this.high=Math.max(this.high,this.agl),this.stamina=K(this.stamina+t*nt(.006,-.018-this.load*.02,this.beating)),g}}function au(s,t,e){const i=s.feet,n=e*(1-.39*s.flare),a=i*e,r=n*(1-i),o=-.132*(1+.12*n),c=-.021*(1-.306*n);return{y:o*Math.cos(t)-c*Math.sin(t)+.041*r-.023*a,z:o*Math.sin(t)+c*Math.cos(t)-.055*a,angle:-1.19*r+.68*a,length:1-.58*r,width:1-.32*r,depth:1-.64*r}}function Ho(s){const t=b(.04,.96,s.spread+.36*s.tuck),e=au(s,-1.26*t*(1-.39*s.flare),t),i=e.y-.105*e.length*Math.cos(e.angle)+.016*e.depth*Math.sin(e.angle),n=e.z-.105*e.length*Math.sin(e.angle)-.016*e.depth*Math.cos(e.angle),a=Math.sin(s.bank)*i,r=i*Math.cos(s.bank),o=n*Math.cos(s.pitch)+r*Math.sin(s.pitch);return{x:s.x+a*Math.cos(s.heading)-o*Math.sin(s.heading),y:s.y+r*Math.cos(s.pitch)-n*Math.sin(s.pitch),z:s.z+o*Math.cos(s.heading)+a*Math.sin(s.heading)}}const ru=[...js.map(s=>({x:s.x,z:s.z,base:s.y,tip:s.y+s.height,radius:s.radius})),...re.filter(s=>s.kind!=="post").map(s=>{const t=Vl(s);return{...t,base:Ie(t.x,t.z),tip:s.y+(s===Ft?4.67:1.72),radius:s===Ft?.39:.225}})],ul=new Map,fl=(s,t)=>s+t*1e3;for(const s of ru){const t=fl(Math.floor(s.x/12),Math.floor(s.z/12)),e=ul.get(t)??[];e.push(s),ul.set(t,e)}const Fh=new Map;function Ia(s){const t=Math.floor(s.x/12),e=Math.floor(s.z/12),i=fl(t,e);let n=Fh.get(i);if(!n){n=[];for(let a=-1;a<=1;a++)for(let r=-1;r<=1;r++){const o=ul.get(fl(t+a,e+r));o&&n.push(...o)}Fh.set(i,n)}return n}class Ar{constructor(t,e,i){this.to=t;const n=t.kind==="hunt"?t.point.sound:t.point;this.target={x:n.x,y:t.kind==="hunt"?Ie(n.x,n.z):t.point.y,z:n.z};const a=t.point,r=Rt(a,e),o=Math.abs($t(Bt(e,a)-e.heading)),c=e.flying?Math.max(5,e.speed*.94+o*e.speed*.53):3.7,l=a.y+$n-e.y,h=l>0?l*(1.83+i.windSpeed*.14):Math.abs(l)*1.23;t.kind==="perch"&&(r<Math.max(c,h)||o>1.43&&e.flying&&r<23)&&this.circle(e,i)}to;age=0;closest=1/0;retries=0;waypoint=null;committed=!1;target;last=1/0;climb=!1;behind=0;get point(){return this.waypoint??this.target}circle(t,e){const i=this.to.point,a=(t.flying&&t.speed>9?t.heading:e.windFrom+Math.PI)+(this.retries%2===0?.37:-.46),r=$e(a),o=K(19+Math.max(0,t.y-i.y)*1.19+t.speed*.46,21,65),c=i.x+r.x*o,l=i.z+r.z*o;this.waypoint={x:c,z:l,y:Math.max(i.y+4,Ie(c,l)+8)},this.last=1/0,this.committed=!1,this.behind=0}guide(t,e,i){this.age+=t;const n=this.to,a=n.point,r=n.kind==="hunt",o=n.kind==="perch",c=Rt(e,a);if(r){const ie=n.point,ae=ie.mode!=="hidden"&&c<8.7;if(ae||i.time-ie.heardAt<.6){const Ye=$e(ie.heading),Ne=K(c/Math.max(4,e.groundSpeed),.025,.78),Te=ae?ie.speed*Ne*.88:0;this.target.x=(ae?ie.x:ie.sound.x)+Ye.x*Te,this.target.z=(ae?ie.z:ie.sound.z)+Ye.z*Te,this.target.y=Ie(this.target.x,this.target.z)}}if(this.waypoint){const ie=Rt(e,this.waypoint);ie<6.7||ie>this.last+.018&&this.last<14?(this.waypoint=null,this.closest=1/0,this.last=1/0,this.behind=0):this.last=Math.min(this.last,ie)}const l=this.point,h=Rt(e,l),d=Bt(e,l),u=$e(d),f=e.vx*u.x+e.vz*u.z,m=!this.waypoint&&n.kind!=="return",v=m&&h<12,g=i.wind.x*Math.cos(d)+i.wind.z*Math.sin(d),p=u.x*i.wind.x+u.z*i.wind.z,x=Math.asin(K(g/Math.max(e.speed*Math.cos(e.gamma),4),-.87,.87));let y=d-x;if(m){this.closest=Math.min(this.closest,h),this.behind=f<-.13?this.behind+t:0;const ie=this.behind>1.9+3.6*b(17,34,this.closest);o&&(h>this.closest+1.38&&this.closest<7||ie)&&this.age>1.4&&(this.retries++,this.circle(e,i))}const M=m&&h<(r?5.5:6.4);M&&(this.committed=!0);let S=13,T=0;for(const ie of Ia(e)){if(e.y>ie.tip+.45||ie.base>e.y+3)continue;const ae=ie.x-e.x,Ye=ie.z-e.z,Ne=u.x*ae+u.z*Ye;if(Ne<=0||Ne>=S||Ne>h-.76)continue;const Te=ae*u.z-Ye*u.x,q=ie.radius+.98;if(Math.abs(Te)>q)continue;T=(Te>=0?1:-1)*Math.atan2(q-Math.abs(Te)+.43,Math.max(1,Ne-1.4)),S=Ne}y+=T;const _=$t(y-e.heading),w=K(_*(h<5?5.26:3.38),-2.1,2.1),A=Math.atan2(w*Math.max(e.speed,4)*Math.max(.51,Math.cos(e.gamma)),9.81)+.18*_,E=Math.abs(_),I=b(.35,1.58,E),N=l.y+$n,z=e.agl,R=Math.min(h,Math.max(3,Math.min(11,e.speed*1.15))),G=Ie(e.x+u.x*R,e.z+u.z*R)+Math.min(5.2,Math.max(0,h-R)*.31),O=m?N+b(11,56,h)*6.4:N+2,L=Math.max(G,O),B=(v?N:Math.max(N,L))-e.y,W=K(Math.max(2,f,e.speed*.44+p*.57),1.7,23),Y=Math.max(.16,h/W),et=B/Y,V=K((et-e.vy)*.38/Math.max(Y,.32),-3.9,3.9),tt=i.vertical(e),dt=et+V-tt;let ut=Math.asin(K(dt/Math.max(3,e.speed),-.89,.69));if(!v){const ie=K((G-e.y)/Math.max(R,3),-.94,.63);ut=Math.max(ut,ie)}I>.01&&!M&&(ut=nt(ut,K((Math.max(N+2,G)-e.y)*.15,-.18,.5),I));const rt=B>1.1&&ut>.18,ot=Math.hypot(Math.max(0,2.54-p),g),pt=o?K(ot,5.2,8.87):5.92,ct=K(9.35+Math.max(0,-p)*.63,8.5,13.3),Et=m?nt(pt,ct,b(.7,r?8:14,h)):ct+1,Pt=K((e.speed-Et)*.116),Lt=o?b(7.2,1.25,h):b(4.8,.25,h),Dt=m&&h<(r?4.35:4.04),zt=o?.54-.34*b(5.2,7.1,ot)*b(4.4,1.85,f):.38,Vt=K(Pt*(1-.64*I)+Lt*zt,0,.89);this.climb?this.climb=e.speed<Et+.27||ut>.04:this.climb=e.speed<Et-1.3&&ut>-.31||ut>.161;const se=(this.climb||rt||e.stall>.18||z<1.4&&!M||I>.48&&e.speed<9.8)&&!(r&&ut<-.09&&e.speed>5.28);return{bank:A,path:K(ut,-1.05,.75),beat:se,flare:m?Vt:Pt*.6,tuck:ut<-.72&&h>9?.46:0,feet:Dt,speed:Et}}}const hv=["solitary","calling","reply","duet","follow","lead","paired"],an={...Ft,...io[0][0],name:"Upper fork"},Vo=re[3],Nh=7.5,Uh=8.5,kh={x:47,z:-69},xr=so();function Yl(s,t,e,i,n,a=0){const r=t.wind.x*Math.cos(e)+t.wind.z*Math.sin(e),o=Math.asin(K(r/Math.max(6.7,s.speed),-.61,.61)),c=$t(e-o-s.heading),l=Math.atan(Math.max(6,s.speed)/9.81*(a+1.91*c)),h=K((i-s.y)*.109,-.37,.268),d=s.speed<n+(s.beating>.39?.76:-.63)+.83*h||s.agl<2.26;return{bank:K(l,-.993,.993),path:h,speed:n,beat:d,flare:K((s.speed-n-1.42)*.08,0,.28),feet:!1,tuck:0}}function va(s,t,e){const i=Rt(s,kh),n=Math.PI/2-Math.atan((i-32)/20),a=Bt(s,kh)-nt(Math.asin(Math.min(1,32/Math.max(32,i))),n,b(65,35,i)),r=13.4+1.87*Math.sin(s.z*.056)+1.24*Math.sin(s.x*.061);return Yl(s,t,a,r,e,b(62,33,i)*s.groundSpeed/32)}function pl(s,t,e,i,n,a){const r=t.groundSpeed>3?Math.atan2(t.vx,-t.vz):t.heading,o=$e(r),c=$e(r+Math.PI/2),l=t.x-s.x,h=t.z-s.z,d=l*o.x+h*o.z-n,u=l*c.x+h*c.z+i,f=Math.tan(t.bank)*9.81/Math.max(7,t.speed),m=Math.hypot(l,h),v=f*t.speed*Math.cos(r-t.heading)/Math.max(t.groundSpeed,3),g=(t.vx-s.vx)*c.x+(t.vz-s.vz)*c.z-v*(d+n),p=K(g*.31,-2,2)*b(8,3,m),x=r+Math.atan2(u+p+.21*f*d,Math.max(4.7,d+.4)),y=Bt(s,{x:t.x+t.vx*1.04,z:t.z+t.vz*1.04}),M=b(22,6.4,m),S=y+$t(x-y)*M,T=nt(13.52,K(t.speed-f*i+.96*d,7.33,14.03),M),_=Math.max(Ie(s.x,s.z)+2.69,t.y+a+t.vy*.86+(1-M)*2.6+b(2.4,.98,m)*1.4);return Yl(s,e,S,_,T,f*M)}function Vr(s,t,e=s.t){const i=e-2.72-1.14*t,a=(t===1?-1:1)*(i*7.78+1.18),r=$e(s.h),o=$e(s.h+Math.PI/2),c=Math.max(0,e-4),l=2.16-1.17*i+.61*Math.sin(2*i)-c*c,h=s.retreat>0?b(0,2.78,s.retreat):0,d=s.start.x+s.vx*e+r.x*l+o.x*a,u=s.start.z+s.vz*e+r.z*l+o.z*a;return{x:d,z:u,y:Math.max(Ie(d,u)+1.21,s.start.y+s.vy*Math.min(e,4.5)+.58-(s.vy<-.4?.112:0)*Math.min(22,e*e)+Math.min(14,i*i*1.33)+h*9)}}class ou{chapter="solitary";full=.32;meals=0;heard=-100;followed=0;led=0;launched=-100;paired=-100;joined=-100;shown=!1;wingmate=new Js;assisted=!1;attack=null;nextAttack=1.4;nextCall=1/0;nextVisitor=79;homeward=null;lastPass=0;loop=!1;lastReply=-100;landed=-100;followAt=1/0;constructor(){this.wingmate.setDown(an,an),this.wingmate.heading=1.62}get firstNight(){return this.chapter==="solitary"&&this.meals>0}get found(){return this.chapter!=="solitary"&&this.chapter!=="calling"}get ready(){return this.chapter==="duet"||this.inFlight}get inFlight(){return this.chapter==="follow"||this.chapter==="lead"||this.chapter==="paired"}get trade(){return this.chapter==="follow"&&this.followed>=Nh}get close(){return this.wingmate.perch===an}get settled(){return this.chapter==="paired"&&this.close}get low(){return this.full<.23}get condition(){return this.full<.11?"Weak":this.full<.39?"Hungry":this.full<.66?"Resting":"Fed"}eat(t){this.meals++,this.full=K(this.full+{mouse:.53,vole:.71,rabbit:.94}[t])}firstLight(t){this.firstNight&&(this.chapter="calling",this.nextCall=t.air.time+4.2,t.note("First light after my first hunt"))}answer(t,e){const i=t.air.time;if(this.chapter==="solitary"){this.firstNight||e("rival",re[9],.56);return}this.heard=i,e("answer",this.wingmate,1.21),this.found?this.chapter==="reply"&&t.home&&(this.chapter="duet",e("progress",t.bird,.55),t.note("We called to each other from the same tree"),t.say("She turns toward the river",3.28)):(this.chapter="reply",e("progress",t.bird,.55),t.note("A higher voice answered from the fork of the nest tree"),t.say(t.home?"A female in the fork above":"A higher voice answers from the nest tree",4.15))}call(t){if(this.chapter==="calling"&&(this.nextCall=t.air.time+27),this.attack&&(this.attack.retreat=.001),this.trade&&t.bird.flying&&this.wingmate.flying&&Je(t.bird,this.wingmate)<17){this.chapter="lead",this.joined=t.air.time,t.note("She came alongside when I called");return}}takeWing(t,e){if(!this.ready||!t.home&&this.chapter==="duet"||t.carry)return!1;t.abort(),t.listen(!1),this.chapter==="duet"&&(this.chapter="follow");const i=this.wingmate;return this.followAt=e&&t.home&&!i.flying?t.air.time+.354:1/0,!t.bird.flying&&this.followAt===1/0&&t.launch(t.home?.49:Bt(t.bird,i)),i.flying||(this.chapter==="lead"&&(this.joined=t.air.time),i.launch(.056),i.phase=.34,this.launched=t.air.time,this.homeward=null),this.assisted=e,!0}guide(t,e){if(!this.assisted||!this.wingmate.flying)return;const i=t.bird;if(t.guide||e&&i.airTime>.32){this.assisted=!1;return}return this.chapter==="follow"?pl(i,this.wingmate,t.air,2.65,2.96,.27):va(i,t.air,10.51)}land(t,e,i){const n=this.wingmate;this.homeward??=new Ar({kind:"perch",point:an},n,t.air);const a=this.homeward.guide(e,n,t.air);if(t.bird.flying&&t.approaching===Ft){const r=Rt(n,an)-Rt(t.bird,Ft),o=K(t.bird.speed+(r-4.25)*.67,5.91,10.1);a.speed=Math.min(a.speed,o),n.speed>o-.16&&(a.beat=!1),a.flare=Math.max(a.flare,K(.16+(n.speed-o)*.19,0,.62))}n.step(e,xr,t.air,a)&&i("youngWing",n,.72),Rt(n,an)<.62&&Math.abs(n.y-an.y-$n)<.45&&n.speed<10.81&&(n.setDown(an,an),this.homeward=null,this.landed=t.air.time,this.assisted=!1,i("bough",n,.44),this.chapter==="paired"&&t.note("We settled together in the fork"))}fly(t,e,i){const n=this.wingmate,a=t.bird,r=t.air.time;if(this.followAt!==1/0){if(this.assisted&&t.home&&r<this.followAt){n.step(e,xr,t.air,va(n,t.air,10.72))&&i("youngWing",n,.91);return}this.followAt=1/0,this.assisted&&t.home&&t.launch(.49)}if(!n.flying){n.step(e,xr,t.air),t.home&&this.settled&&r-this.landed>1.2&&r-this.landed<1.2+e&&i("answer",n,.62);return}if(a.flying||(this.assisted=!1),t.home||t.approaching===Ft&&(Rt(a,Ft)<21||Rt(n,Ft)<23)){this.land(t,e,i);return}this.homeward=null;const c=Je(n,a),l=Math.abs($t(n.heading-a.heading));(c>28||!a.flying)&&(this.loop=!0),c<11&&a.flying&&(this.loop=!1);const h=r-this.launched,d=this.chapter!=="follow",u=b(0,2.87,r-this.joined),f=t.approaching===Ft,m=f?1.09+2.86*b(63,22,Rt(a,Ft)):nt(-2.92,.26,u)+.78*Math.sin(h*.57),v=f?1.24+2.07*b(.26,.77,Math.abs(a.bank))+1.3*b(3.26,1.75,c):nt(-.3,.34,u)+.47*Math.sin(h*.88),g=a.flying?d||this.loop||f?pl(n,a,t.air,-2.59-.38*Math.sin(r*.84),m,v):va(n,t.air,h<1.76?10.72:10.07+.62*Math.sin(.43*h)):va(n,t.air,9.8);if(n.step(e,xr,t.air,g)&&i("youngWing",n,.68),a.flying&&!t.guide&&c>1.37&&c<12&&l<.67&&Math.abs(n.speed-a.speed)<4.71&&h>.86){if(this.chapter==="follow"&&!this.trade)this.followed=Math.min(Nh,this.followed+e),this.trade&&(t.note("I held her course across the river bend"),this.heard=r,i("answer",n,.71));else if(this.chapter==="lead"&&c<8.5){const x=this.led;this.led=Math.min(Uh,this.led+e),x<4.59&&this.led>=4.59&&i("bond",a,1),this.led>=Uh&&(this.chapter="paired",this.paired=r,t.note("We flew wing to wing above the valley"))}}c>19&&r-this.lastReply>11&&r-this.heard>8&&(this.lastReply=this.heard=r,i("answer",n,.84))}visitors(t,e,i){const n=t.air,a=t.bird,r=n.time;if(!t.encounters.enabled||this.ready||n.skipping){this.attack=null;return}!this.attack&&r>=this.nextAttack&&a.flying&&a.agl>3&&!t.carry&&!t.listening&&t.guide?.to.kind!=="hunt"&&n.night<.54&&(this.attack={t:0,h:a.heading,start:{x:a.x,y:a.y,z:a.z},vx:a.vx,vy:K(a.vy,-1.95,1.5),vz:a.vz,retreat:0},this.lastPass=0,this.nextAttack=r+132,t.note("Crows mobbed me over the meadow"),t.say("Crows overhead",2.26));const o=this.attack;if(o){if(o.t+=e,o.retreat&&(o.retreat+=e),o.t>7.8||o.retreat>3.1){this.attack=null;return}this.lastPass<3&&o.t>.54+this.lastPass*1.14&&(i("caw",Vr(o,this.lastPass),.62),this.lastPass++);for(let c=0;c<3;c++){const l=2.72+c*1.14;o.t>=l&&o.t<l+e&&Je(Vr(o,c),a)<5.9&&(i("flutter",a,.51),a.stamina=K(a.stamina-.061),t.startle=.37)}}r>this.nextVisitor&&a.flying&&!t.guide&&!this.attack&&(i("rival",re[9],.58),this.nextVisitor=r+107)}step(t,e,i,n){const a=t.bird,r=t.air.time,o=this.low;this.full=K(this.full-i*.021-e*(a.flying?39e-5+.00127*a.beating:19e-5)),!o&&this.low&&t.say("Hunger is wearing you down",3),this.low&&(a.stamina=Math.min(a.stamina,.24+this.full*3.31)),!t.brood.clutch&&(this.visitors(t,e,n),this.chapter==="calling"&&r>this.nextCall&&!t.air.skipping&&!t.listening&&!t.guide&&(this.nextCall=r+27,n("rival",re[9],.55),this.shown||(t.note("A low hoot carries from the ridge"),t.say("A distant owl is calling",3.2),this.shown=!0)),this.found&&this.fly(t,e,n))}}const Ge={vole:{name:"Meadow vole",mass:.048,length:.137,earshot:29,run:1.72},mouse:{name:"Deer mouse",mass:.023,length:.094,earshot:23,run:2.06},rabbit:{name:"Young cottontail",mass:.284,length:.281,earshot:44,run:3.95}};function Wo(s,t){return Fi(s,t)>.14&&Math.hypot(s,t)<208&&re.every(e=>Rt({x:s,z:t},e)>2.9)}class dv{animals=[];rand=xe(682991);tick=0;constructor(){this.add("vole",1.94,-19.8,.2),this.add("mouse",-11.2,-11.1,1.4),this.add("rabbit",16.2,-23.8,3.4),this.add("vole",10.7,-6.3,5.2),this.add("vole",-3.4,17,2.6),this.add("mouse",-7.8,-34.5,4.2);for(const t of re.slice(1))for(let e=0;e<4;e++){const i=this.rand()*Wt,n=8+this.rand()*15,a=t.x+Math.sin(i)*n,r=t.z+Math.cos(i)*n;Wo(a,r)&&this.add(this.choose(a,r),a,r,.5+this.rand()*7)}for(let t=0;t<185;t++){const e=this.rand()*392-196,i=this.rand()*392-196;!Wo(e,i)||Math.hypot(e,i)<31||this.animals.some(n=>Rt(n,{x:e,z:i})<5)||this.add(this.choose(e,i),e,i,.4+this.rand()*7)}}choose(t,e){const i=this.rand();return i<.18?"rabbit":i<.43+.34*Yn(t,e)?"mouse":"vole"}add(t,e,i,n){const a=Wt*this.rand(),r=2.85+this.rand()*3.3;let o={x:e+Math.sin(a)*r,z:i+Math.cos(a)*r};Wo(o.x,o.z)||(o={x:e,z:i});const c={...tn(e,i),id:this.animals.length,species:t,den:o,mode:"forage",heading:this.rand()*Wt,speed:0,until:.5+this.rand(),stride:this.rand(),nextNoise:n,heardAt:-100,sound:{x:e,z:i},volume:0,alarm:0,steps:0};this.animals.push(c)}take(t,e){t.mode="hidden",t.until=e+54+this.rand()*68,t.heardAt=-100,t.alarm=0,t.x=t.den.x,t.z=t.den.z,t.y=Ie(t.x,t.z)}scatter(t,e,i){t.mode="startle",t.until=i+(t.species==="rabbit"?.19:.27)+this.rand()*.21,t.heading=Bt(e,t)+.84*(this.rand()-.5),t.speed=0}step(t,e,i,n){const a=e.time;this.tick++;for(const r of this.animals){const o=r.x-i.x,c=r.z-i.z,l=o*o+c*c<3364;if(!l&&this.tick%18!==r.id%18)continue;const h=l?t:t*18,d=Ge[r.species],u=r.species==="rabbit",f=Math.hypot(o,c);if(r.mode==="hidden"){a>r.until&&f>3.3&&(r.mode="forage",r.until=a+.65+this.rand(),r.nextNoise=a+.23);continue}if(l&&f<16&&r.mode!=="running"&&r.mode!=="startle"){const g=Math.hypot(f,i.y-r.y),p=i.beating*(1-.44*e.rain),x=(u?1.29:1)*(.88+.28*e.sunlight),y=(i.flying?2.64+p*8.6+.053*i.speed:i.perch?2.25:5.1)*x,M=b(y,y*.25,g);r.alarm=K(r.alarm+h*(M*(3.1+p*3.4)-(1-M)*.84)),r.alarm>.56&&this.scatter(r,i,a)}if(a>=r.until)if(r.mode==="startle")r.mode="running",r.until=a+1.07+this.rand()*1.48,r.nextNoise=a;else if(r.mode==="running"){r.mode="hidden",r.until=a+5.4+this.rand()*8.4,r.alarm=0,r.speed=0,r.heardAt=-100;continue}else r.mode==="forage"?(r.mode="still",r.until=a+.36+this.rand()*(2.7+e.rain*2),r.steps>8&&this.rand()<.19+.06*e.rain+.11*(1-e.night-e.dusk)&&(r.mode="hidden",r.until=a+3+this.rand()*12,r.steps=0,r.heardAt=-100)):(r.mode="forage",r.until=a+.32+this.rand()*1.12,r.heading=Rt(r,r.den)>7.2?Bt(r,r.den):r.heading+(this.rand()-.5)*3.87,r.steps++);const m=r.mode==="running",v=m?d.run:r.mode==="forage"?u?.47:.252:0;if(r.speed+=(v-r.speed)*(1-Math.exp(-h*(m?13:7))),r.speed>.007){const g=$e(r.heading),p=r.speed*h,x=r.x+g.x*p,y=r.z+g.z*p,M=Fi(x,y);M<.12||x*x+y*y>44521?(r.heading=$t(r.heading+2.07),r.speed*=.31):(r.x=x,r.z=y,r.y=M,r.stride=(r.stride+p/(u?.61:.19))%1)}r.mode!=="hidden"&&a>r.nextNoise&&(r.speed>.04||r.mode==="still")&&(r.nextNoise=a+(m?.25+.21*this.rand():1.46+this.rand()*3.85),l&&(r.heardAt=a,r.sound={x:r.x,z:r.z},r.volume=K((m?1.36:r.mode==="still"?.48:.96)*(.83+.44*Wl(r.x,r.z)),.31,1.3),this.audibility(i,r,e)>.018&&n({x:r.x,y:r.y,z:r.z,volume:r.volume,species:r.species})))}}audibility(t,e,i){if(e.mode==="hidden")return 0;const n=Ge[e.species].earshot*(1-.37*i.rain)*(1-.034*i.windSpeed),a=Math.hypot(Rt(t,e),t.y-e.y);return b(n*1.24,n*.15,a)*e.volume*(1-.41*t.beating)}heard(t,e,i){const n=[];for(const a of this.animals){const r=e.time-a.heardAt;if(r>6.6)continue;const o=this.audibility(t,a,e);if(o<.016)continue;const c=Math.abs($t(Bt(t,a.sound)-i)),l=o*(.21+.79*b(2.7,.15,c))*(1-.52*r/6.6);n.push({p:a,score:l})}return n.sort((a,r)=>r.score-a.score).map(a=>a.p)}}const Hs=4.42,Xn=34,lu=41,cu=49,Qi=61,Fa=68,qn=80,Ma=96,he=126,uv=.67,ua=.91,hu=.05,qe=["elder","younger"],hs=[{day:0,name:"Pale down",event:"is covered in pale down",next:"Small tufts will show above the eyes."},{day:23,name:"Ear tufts",event:"has two small tufts above the eyes",next:"Look for a dark rim around the face."},{day:26,name:"Facial disc",event:"has a darker outline around the face",next:"Soon the young will stand at the nest rim."},{day:30,name:"Nest rim",event:"can stand at the rim of the nest",next:"The next step is out onto a branch."},{day:Xn,name:"Branching",event:"can climb onto the nearest branch",next:"Watch for the first wing exercises."},{day:lu,name:"Wingbeats",event:"is ready to exercise its wings",next:"Short hops will become practice pounces."},{day:cu,name:"Practice pounces",event:"can pounce on a loose stick",next:"The first flight will only cross the fork."},{day:Qi,name:"First flight",event:"can fly between branches",next:"Watch the upper fork of the nest tree."},{day:Fa,name:"Following",event:"can follow you to other trees",next:"Listen for begging calls when you have a catch."},{day:qn,name:"Learning to hunt",event:"is ready to chase live prey",next:"Practice helps the young find their own food."},{day:Ma,name:"Hunting alone",event:"is ready to hunt without help",next:"Stay on its branch and watch for a dive into the grass."},{day:113,name:"Longer flights",event:"can travel farther from home",next:"Soon the young will leave the valley."},{day:he,name:"Independence",event:"has left the valley",next:"This owl now hunts on its own."}];function Na(s){let t=hs.length-1;for(;t&&s<hs[t].day;)t--;return t}const Wr=s=>hs[Na(s)],$l=s=>s<Xn?"Nestling":s<Qi?"Brancher":s<he?"Fledgling":"Independent",fv=s=>s.full>uv?"Fed":s.full>.27?"Resting":s.full>hu?"Hungry":"Starving",Xr=s=>s>=1?"fed":s>0?"partly fed":"not yet fed",pv=s=>s.strength>.75?"Strong":s.strength>.4?"Thin":"Weak",mv=s=>K((s.full-hu)/.3)*(.4+.6*s.strength),zh=s=>nt(.092,.143,b(27,62,s.age)),gv=(s,t)=>K((s.age-qn)/(he-qn)*(1+Math.min(4,t)*.08)),Xo=(s,t=0)=>24*.029*(1-gv(s,t)),vv=["opening","hatch","siblings","loss"],Kl=[22,20];class xv{empty=!1;clutch=null;get attended(){return this.clutch?.aloneSince===null}get hatched(){return this.empty?0:this.clutch?.hatched??2}incubate(){this.empty=!1,this.clutch={hatched:0,aloneSince:null,pending:"opening"},this.young.forEach(t=>{t.age=0,t.full=.46})}young=Kl.map((t,e)=>({age:t,full:e?.37:.29,feeds:0,behind:0,strength:1}));tonight=[0,0];sites=[0,0];landings=[0,0];catches=[0,0];wildMeals=[0,0];startled=[0,0];dawns=[];fast=!0;cache=0;served=0;meals=0;recipient=-1;serving=0;servingPrey=null;cachedBefore=0;servingSite=0;shared=!1;nextBeg=8.2;get hunger(){return 1-Math.min(...this.young.map(t=>t.full))}get mealProgress(){return this.serving>0?1-this.serving/Hs:0}get sharing(){return this.shared&&this.recipient>=0&&!!this.servingPrey}get divided(){return this.recipient>=0&&!!this.servingPrey&&(this.shared||this.servingPrey==="rabbit"||this.young[this.recipient].age<30)}get passingTo(){return this.sharing&&this.mealProgress>.609?1-this.recipient:this.recipient}get mature(){return this.empty||this.young.every(t=>t.age>=he)}get loneDependent(){const t=this.young[0].age<he,e=this.young[1].age<he;return t===e?-1:t?0:1}get atNest(){return!this.empty&&this.young.some((t,e)=>!this.sites[e]&&t.age<he)}get fed(){return this.tonight.map(t=>t>=1)}get satisfied(){return this.tonight.every(t=>t>=1)}firstLight(t){const e=this.fed;if(this.clutch&&this.attended){const i=this.clutch;if(i.hatched<2)i.hatched===1&&(this.young[0].age=this.fast?2:1),i.hatched++,i.pending=i.hatched===1?"hatch":"siblings";else for(const n of this.young){const a=this.fast?e[0]?8:6:1;n.age+=a,n.strength=K(n.strength+(e[0]?.12:-.065)),this.fast&&(n.behind+=8-a)}}else this.fast&&this.young.forEach((i,n)=>{if(i.age>=he)return;const a=5*this.tonight[n]*(.4+.6*i.strength);i.age=Math.min(he,i.age+a),i.behind+=5-a,i.age===he&&this.leave(n)});return this.dawns.push({night:t,fed:e,ages:this.young.map(i=>i.age),strength:this.young.map(i=>i.strength),...this.attended?{hatched:this.hatched}:{}}),this.dawns.length>160&&this.dawns.splice(1,1),e}leave(t){this.young[t].full=1,this.tonight[t]=1,this.startled[t]=0}step(t,e,i=!0){if(!this.empty){this.serving=Math.max(0,this.serving-e);for(let n=0;n<2;n++)this.startled[n]=Math.max(0,this.startled[n]-e);for(let n=t;n>0;n-=.25)this.grow(Math.min(.25,n),i)}}grow(t,e){if(this.attended){for(let i=0;i<this.hatched;i++){const n=this.young[i];n.full=K(n.full-t*.023)}return}if(this.young.forEach((i,n)=>{if(i.age>=he)return this.leave(n);i.full=K(i.full-t/24*Xo(i,this.catches[n]));const a=mv(i);i.age=Math.min(he,i.age+t/24*a),i.behind+=t/24*(1-a),i.strength=K(i.strength+t*(i.full<.1?-.022:i.full>.5?.012:0)),i.age===he?this.leave(n):i.full>ua&&(this.tonight[n]=1)}),e&&this.cache>0&&!this.serving){const i=this.waitingAt(0);i>=0&&this.young[i].full<.32&&this.feed(null)}}dusk(){if(this.attended){this.tonight=[0,0],this.clutch&&this.young[1].age>=16&&(this.clutch.pending="loss");return}this.tonight=this.young.map((t,e)=>t.age>=he||t.full>ua||!Xo(t,this.catches[e])?1:0)}waitingAt(t){if(this.empty||this.attended)return-1;let e=-1;for(let i=0;i<2;i++){const n=this.young[i];this.sites[i]!==t||n.age>=he||this.startled[i]||(e<0||n.full<this.young[e].full)&&(e=i)}return e}eat(t,e){const i=this.young[t],n=Math.min(1-i.full,e/zh(i));i.full=K(i.full+n),i.feeds++;const a=Xo(i,this.catches[t]);return this.tonight[t]=i.full>ua||!a?1:Math.min(1,this.tonight[t]+n/a),e-n*zh(i)}forage(t,e){this.wildMeals[t]++,this.eat(t,Ge[e].mass)}feed(t,e=0){if(!t&&(!this.cache||e!==0))return!1;if(this.attended){if(e!==0)return!1;this.servingSite=0,this.cachedBefore=this.cache,this.recipient=-1,this.servingPrey=t,this.serving=Hs,this.shared=this.hatched===2,t?this.served++:this.cache--,this.satisfied&&t&&this.cache++,t==="rabbit"&&this.cache++,this.hatched&&this.meals++;for(let c=0;c<this.hatched;c++)this.young[c].full=1,this.young[c].feeds++;return this.tonight=[1,1],!0}const i=this.waitingAt(e),n=i<0||this.young[i].full>ua;if(n&&(e!==0||!t))return!1;const a=t?Ge[t].mass:.042;if(this.cachedBefore=this.cache,t?this.served++:this.cache--,this.recipient=n?-1:i,this.servingPrey=t,this.servingSite=e,this.serving=Hs,this.shared=!1,n)return this.cache+=Math.max(1,Math.round(a/.053)),!0;let r=this.eat(i,a);this.meals++;const o=1-i;return r>.009&&this.sites[o]===e&&this.young[o].age<he&&!this.startled[o]&&this.young[o].full<=ua&&(r=this.eat(o,r),this.shared=!0),e===0&&(this.cache+=Math.max(0,Math.round(r/.052))),!0}}const yv=["raccoon","crows","fox","rival"],ao={raccoon:"Claws on the nest tree",crows:"Crows over the nest",fox:"An owlet on the ground",rival:"An unfamiliar hoot"},Hn=tn(-1.24,.713),zs=tn(.98,2.38),Vs=re[1],ro={raccoon:11,crows:9,fox:14,rival:12},oo={raccoon:67,crows:49,fox:76,rival:63};function _v(s){return s.escape>0||s.guard>=ro[s.kind]}const bv=s=>K(Math.max(s.guard/ro.fox,s.time/oo.fox));function du(s){const t=K((s.time-s.escape)/oo.raccoon),e=.21+.27*b(0,.16,t)+.52*t,n=(e-.006*Math.sin(e*Wt*16))*(1-b(0,6.4,s.escape)),a=1-n;return{x:-1.241-.113*a,y:nt(Hn.y+.42,Ft.y-.08,n)+.018*Math.sin(63*n),z:.351+.284*a}}function qr(s){const t=K((s.time-s.escape)/oo.fox),e=b(0,.076,t)*.57+t*.43,i=b(0,5,s.escape),n=nt(4.72,.95,e)+i*15;return tn(n,1.48+.38*Math.sin(e*5.63)+4.3*i)}function ml(s,t=0){const e=s.time*(1.47+t*.088)+t*Wt/3,i=3.51+t*.51+1.03*Math.sin(e*.58+t),n=b(0,5.8,s.escape);return{x:.39+Math.sin(e)*i+(t-1.3)*n*18,z:-.48+Math.cos(e)*i-n*26,y:Ft.y+2.44+.83*Math.sin(e+.3)-.99*Math.cos(e*2)+n*11}}function Ws(s){if(s.kind==="raccoon")return du(s);if(s.kind==="fox")return qr(s);if(s.kind==="crows")return ml(s);const t=b(0,6,s.escape);return{x:Vs.x+t*27,z:Vs.z-t*36,y:Vs.y+.24+t*12}}function Yr(s){return s.kind==="fox"?zs:s.kind==="crows"?hi:Ws(s)}function Mv(s,t,e){if(t.attended)return s===3&&e!==s?{kind:"raccoon",child:0,hour:20.17}:null;const i=t.clutch?.aloneSince??0;if(s-=i,e=Math.max(0,e-i),s<2||s-e<2||t.mature||!t.served)return null;const n=xe(62347+s*7927),a=t.young.findIndex((h,d)=>h.age<he&&!t.sites[d]),r=[1,0].find(h=>t.young[h].age>=Xn&&t.young[h].age<Qi&&!t.sites[h])??-1,o=r>=0?.68:a>=0?.36:.19;if(s!==2&&!(r>=0&&(s===4||s===6))&&s-e<(a>=0?4:6)&&n()>=o)return null;const c=a<0?"rival":s===2?"raccoon":r>=0&&s!==6&&(s===4||n()<.44)?"fox":s===6||n()<.57?"crows":n()<.67?"raccoon":"rival",l=c==="crows"?5.01:19.68+n()*1.83;return{kind:c,child:c==="fox"?r:Math.max(0,a),hour:l}}class Sv{active=null;enabled=!0;last=0;nextNoise=0;checked=-1;due=null;get alert(){return this.active&&!this.active.escape?this.active:null}begin(t,e,i){this.last=t.nights+1,this.nextNoise=0,this.active={kind:e,child:i,time:0,guard:0,escape:0,safe:!1},t.air.stop(),t.note(ao[e])}end(t,e){const i=this.active;i.safe=e,i.escape=.001;const n=t.brood,a=n.young[i.child];let r="";if(e)r={raccoon:"The raccoon backed down the trunk",crows:"The crows broke away",fox:"The "+qe[i.child]+" owlet climbed back to safety",rival:"The other owl turned away"}[i.kind];else if(i.kind==="raccoon"&&n.cache){const o=Math.min(2,n.cache);n.cache-=o,r="The raccoon took "+(o===1?"one cached portion":"two cached portions")}else a.strength=K(a.strength-(i.kind==="fox"?.17:.1)),n.startled[i.child]=22,r="The "+qe[i.child]+" owlet is shaken and needs time to settle";t.note(r),t.hints&&t.say(r,4.6)}step(t,e,i,n,a){if(!this.enabled){this.active=null;return}const r=t.air,o=t.nights+1;if(!this.active&&this.last!==o&&t.brood.served&&!t.brood.mature){this.checked!==o&&(this.checked=o,this.due=Mv(o,t.brood,this.last));const f=this.due;if(f){const m=(f.hour-i+24)%24;m>0&&m<=n&&!t.practice&&(f.kind==="rival"||!t.brood.sites[f.child])&&this.begin(t,f.kind,f.child)}}const c=this.active;if(!c)return;if(c.time+=e,c.escape){c.escape+=e,c.escape>6.5&&(this.active=null);return}r.stop();const l=Je(t.bird,Ft)<8,h=t.brood.attended||l||c.kind==="rival"&&Je(t.bird,Vs)<14,d=t.sinceCall>=.09&&t.sinceCall<1.894&&(h||c.kind==="rival"),u=c.kind==="fox"?1:d?9:1;if(c.guard=K(c.guard+e*(h||d?u:c.kind==="fox"?0:-.45),0,ro[c.kind]),c.time>=this.nextNoise){const f=Ws(c);a({raccoon:"claws",crows:"caw",fox:"alarm",rival:"rival"}[c.kind],c.kind==="fox"?zs:f,1),(c.kind==="raccoon"||c.kind==="crows")&&a("alarm",hi,.96),this.nextNoise=c.time+(c.kind==="rival"?6.2:c.kind==="crows"?1.42:3.7)+Math.sin(4.92*c.time)*.32}_v(c)||t.brood.mature?this.end(t,!0):c.time>=oo[c.kind]&&this.end(t,!1)}}class uu{points=[];lengths=[0];length=0;constructor(t,e,i,n=!1){const a=Rt(t,e),r=$e(Bt(t,e)),o=Math.ceil(a/.14),c=i*Math.min(5.6,a*.078),l=Array.from({length:o+1},(f,m)=>Math.sin(Math.PI*m/o)*c),h=n?Math.min(.84,.045*a):Math.min(17,3+a*.11),d=f=>{const m=f/o;return{x:nt(t.x,e.x,m)-r.z*l[f],z:nt(t.z,e.z,m)+r.x*l[f],y:nt(t.y,e.y,m)+h*Math.sin(m*Math.PI)}},u=new Set;for(let f=0;f<=o;f+=31)for(const m of Ia(d(f)))u.add(m);for(const f of u){const m=f.x-t.x,v=f.z-t.z,g=m*r.x+v*r.z,p=v*r.x-m*r.z,x=Math.min(g,a-g),y=f.radius+nt(.287,1.42,b(.7,9,x)),M=Math.max(1,Math.floor((g-y)*o/a)),S=Math.min(o-1,Math.ceil((g+y)*o/a));if(M>S||Math.abs(p)>Math.abs(c)+y+2)continue;const T=3.4+2.5*y,_=K(g,.74,a-.74),w=N=>b(1,0,Math.abs(N-_)/T)*(1-K(1-N/Math.min(_,T))**2)*(1-K(1-(a-N)/Math.min(a-_,T))**2);let A=0,E=0;for(let N=M;N<=S;N++){const z=a*N/o;if(Math.abs(z-g)>y||d(N).y>f.tip+.48)continue;const R=Math.sqrt(Math.max(0,y**2-(z-g)**2)),F=w(z);A=Math.max(A,(p+R-l[N])/F),E=Math.max(E,(l[N]-p+R)/F)}if(!E||!A)continue;const I=E<A?-E:A;for(let N=Math.max(1,Math.floor((_-T)*o/a));N<Math.min(o,(_+T)*o/a);N++)l[N]+=I*w(a*N/o)}for(let f=0;f<=o;f++){const m=d(f);m.y=Math.max(m.y,Ie(m.x,m.z)+Math.min(1.36,f*a/o*(n?.38:1),(o-f)*a/o*(n?.22:1))),this.points.push(m),f&&(this.length+=Je(this.points[f-1],m),this.lengths.push(this.length))}}at(t){if(t<=0)return this.points[0];let e=0,i=this.points.length-1;if(t>=this.length)return this.points[i];for(;i-e>1;){const o=i+e>>1;this.lengths[o]<t?e=o:i=o}const n=this.points[e],a=this.points[i],r=(t-this.lengths[e])/(this.lengths[i]-this.lengths[e]);return{x:nt(n.x,a.x,r),y:nt(n.y,a.y,r),z:nt(n.z,a.z,r)}}sample(t){const e=this.length*t,i=this.at(e),n=this.at(e-.63),a=this.at(e+.63),r=$t(Bt(i,this.at(e+2.84))-Bt(this.at(e-1.16),i));return{p:i,heading:Bt(n,a),pitch:Math.atan2(a.y-n.y,Rt(n,a)),bank:K(r*1.7,-.69,.69)}}}const gl=[2,5,3,7,9,11,8,13,15];function Vn(s){return{x:s.x-.52*Math.cos(s.angle),y:s.y-.035,z:s.z-.52*Math.sin(s.angle)}}const fu=(s,t)=>(.515-t*.021+.227*b(18,39,s.age)+.194*b(39,66,s.age)+.044*b(65,103,s.age))*(.93+.07*s.strength);function vl(s,t){const e=t?-1:1,i=fu(s,t);return{x:hi.x+e*(.058+i*.095),y:hi.y-.078,z:hi.z-e*(.04+i*.048)}}const ln=2.56,Zl=5.76;function wn(s,t=s.time){const e=re[s.site],i=s.child?1:-1,n=$e(e.angle+i*.15),a=K((t-.7)/(ln-.7)),r=.37+Ge[s.kind].run*1.2*(a*.7+.3*a*a),o=i*(.15+.18*Math.sin(a*4.5)),c=tn(e.x+n.x*r-n.z*o,e.z+n.z*r+n.x*o);if(t<.7){const l=K(t/.7);c.x=nt(e.x,c.x,l),c.z=nt(e.z,c.z,l),c.y=nt(e.y+.065,c.y,l*l)}return c}function Ds(s,t,e,i,n=!1){const a=Je(s,t),r=e!=="hop",o=n||Rt(s,t)>5?new uu(s,t,i,n):null,c=r?.35:.074,l=o?(n?.55:1.16)+o.length/7.41:r?.58+a*.321:.32+a*.66;return{from:{x:s.x,y:s.y,z:s.z},to:t,time:0,length:l,high:c,bend:i*a*.078,mode:e,route:o}}class Ki{constructor(t){this.i=t,this.nextPractice=t*4.8}i;x=0;y=0;z=0;heading=2.2;bank=0;pitch=0;spread=0;beat=0;flare=0;phase=0;jump=0;step=0;cling=0;scamper=0;stride=0;crouch=0;reaching=0;peck=0;calling=0;alert=!1;visible=!0;journey=null;station="cup";lastSite=-1;since=0;lastOut=-1e3;fallen=!1;departure=!1;summoned=-100;takingStep=0;alighted=-100;replied=!1;get approachingParent(){return this.summoned>-100||this.station==="near"}canAnswer(t){const e=this.i,i=t.brood.young[e];return t.home&&!t.brood.sites[e]&&!t.brood.attended&&!t.brood.empty&&!t.air.skipping&&!t.vigil&&!t.encounters.alert&&!t.carry&&!t.feeding&&i.age>=Xn&&i.age<Fa&&!t.brood.startled[e]&&t.air.time>this.alighted+8}invite(t){return!this.canAnswer(t)||this.approachingParent?!1:(this.summoned=t.air.time,this.replied=!1,!0)}nextHunt=0;hunting=null;lastPractice=-1e3;nextPractice=0;exercised=!1;place(t){this.x=t.x,this.y=t.y,this.z=t.z}roost(t,e){const i=vl(t.brood.young[this.i],this.i);return e==="near"?Gr[this.i]:e==="cup"?i:e==="feeding"?{x:-.701,y:i.y+.009,z:this.i?.197:.031}:e==="waiting"?{x:-.918,y:i.y+.012,z:this.i?.217:-.099}:e==="shelter"?dl:e==="rim"?{...i,z:i.z+(this.i?.155:.14),y:i.y+.066}:io[this.i][e==="fork"?1:0]}turn(t,e,i=9){this.heading=$t(this.heading+$t(t-this.heading)*(1-Math.exp(-e*i)))}travel(t){const e=this.journey;if(e.time+=t,e.mode==="bound")return this.bound(e,t);if(e.time<0){this.turn(Bt(e.from,e.to),t,5),this.crouch=.81*b(-.47,-.09,e.time),this.spread=.14*b(-.23,0,e.time);return}const i=K(e.time/e.length),n=e.mode!=="hop",a=Math.sin(i*Math.PI),r=Bt(e.from,e.to),o=e.length>2?nt(i,b(0,1,i),.22)*b(-.12,.35,e.time):b(.08,.94,i),c=e.route?Math.min(.18,.57/e.length):.25,l=b(0,c,i)*(1-b(1-c,1,i)),h=e.route?.sample(o);if(h?(this.place(h.p),this.turn(h.heading,t,14)):(this.x=nt(e.from.x,e.to.x,o)+Math.cos(r)*a*e.bend,this.z=nt(e.from.z,e.to.z,o)+Math.sin(r)*a*e.bend,this.y=nt(e.from.y,e.to.y,o)+Math.sin(Math.PI*o)*e.high,this.turn(r+.22*Math.cos(Math.PI*i)*Math.sign(e.bend),t,12)),this.crouch=(e.mode==="depart"?.81:b(0,.32*c,i))*(1-b(.32*c,.9*c,i))+.74*b(1-.76*c,1-.24*c,i)*(1-b(1-.24*c,1,i)),this.jump=l,this.step=n?0:Math.sin(2*Math.PI*i)*a,n){this.flare=b(1-1.48*c,1-.36*c,i)*(1-b(1-.17*c,1,i)),this.pitch=K(h?.pitch??Math.atan2(e.to.y-e.from.y+Math.PI*e.high*Math.cos(Math.PI*o),Rt(e.to,e.from)),-.58,.58)*l,this.bank=(h?.bank??-.22*Math.sign(e.bend))*l,this.spread=nt(e.mode==="depart"?.14:0,1,b(0,Math.min(.2,.26/e.length),i))*(1-b(1-Math.min(.24,.35/e.length),1,i));const d=h?b(.24,-.18,this.pitch)*b(-.81,.33,Math.sin(2.12*e.time+2.79*this.i)):0;this.beat=this.spread*(1-.98*l*d),this.y+=.014*this.beat*Math.cos(Wt*this.phase)}else this.spread=a*.26,this.beat=a*.24;i>=1&&(this.journey=null,e.mode==="depart"&&(this.visible=!1),this.since=0)}bound(t,e){const i=t.time,n=K(i/t.length),a=Math.sin(Math.PI*n),r=b(-.127,.068,i)*b(t.length+.226,t.length-.043,i),o=b(-.36,-.109,i)*b(.036,-.076,i),c=b(t.length-.04,t.length+.053,i)*b(t.length+.285,t.length+.056,i);this.turn(Bt(t.from,t.to),e,12),this.crouch=.94*o+.75*c,this.jump=.63*a,this.step=.59*a*Math.cos(Math.PI*n),this.spread=r*(.54+this.i*.125+.152*a),this.beat=.54*this.spread,this.flare=r*b(.44,.97,n)*.61,this.pitch=a*(.21-.36*n),this.bank=(this.i?-1:1)*(.063*a+.093*Math.sin(15*(i-t.length))*c),this.x=nt(t.from.x,t.to.x,n),this.z=nt(t.from.z,t.to.z,n),this.y=nt(t.from.y,t.to.y,n)+4.905*t.length*t.length*n*(1-n),i>t.length+.295&&(this.since=0,this.journey=null)}answer(t,e){const i=t.air.time,n=this.i,a=t.brood.young[n];if(this.summoned<0)return!1;if(!this.canAnswer(t))return this.summoned=-100,!1;const r=i-this.summoned,o=t.brood.landings[n]>0,c=n?o?3.56:4.28:1.89,l=c+(n?.92:.41),h=Gr[n];if(this.turn(Bt(this,h),e,5.76),n&&!o&&(this.crouch=.59*b(2.38,2.81,r)*b(3.32,2.88,r),this.spread=.28*this.crouch,this.step=.54*Math.sin(8.2*r)*this.crouch),!this.replied&&r>=c&&(this.replied=!0,t.beg(n,.69)),r<l)return!0;const d=this.station==="fork"&&a.age>=Qi;return this.takingStep=d?2:1,this.journey=Ds(this,h,d?"fly":"bound",n?-1:1),d?(this.journey.time=-.29,this.journey.length=.97+n*.17,this.journey.high=.129):(this.journey.time=-.371,this.journey.length=K(Je(this,h)/2.03,.272,.374)),this.station="near",!0}follow(t,e){const i=this.i,n=t.bird,a=t.brood.young[i],r=t.air.time;if(a.age<Fa||t.practice||t.encounters.alert||t.feeding||t.air.skipping||t.approaching===re[e]||t.signal?.child===i||n.perch===re[e]&&e!==0)return;const o=t.brood.sites[1-i],c=gl.slice(0,a.age<85?3:a.age<113?5:gl.length);let l=e;if(!e&&this.since>2.5+i*2.4)l=c[(i+t.nights)%3],l===o&&(l=c[(i+t.nights+1)%3]);else if(e&&r-this.lastOut>48&&!t.carry&&n.perch&&n.restTime>6+i*3){const h=re.indexOf(n.perch);c.includes(h)&&o!==h&&(l=h)}l!==e&&(this.lastSite=t.brood.sites[i]=l,this.lastOut=r,this.journey=Ds(this,Vn(re[l]),"fly",i?1:-1),t.note("The "+qe[i]+" owlet flew to "+re[l].name.toLowerCase()),t.brood.nextBeg=Math.min(t.brood.nextBeg,r+this.journey.length+.3))}findFood(t,e){const i=t.bird,n=t.air.time;if(!e||t.site!==e||t.brood.young[this.i].age<Ma||i.restTime<14||n<this.nextHunt||t.carry||this.alert||t.feeding||t.listening||t.air.skipping||t.practice||t.brood.fed[this.i])return;this.nextHunt=n+4.5;let a=20,r=null;for(const o of t.life.animals){if(o.species==="rabbit"||o.mode!=="forage"&&o.mode!=="still"||o===t.quarry||n-o.heardAt>4.5)continue;const c=Rt(this,o),l=c+(o.mode==="still"?0:1.5);c>3.6&&l<a&&(a=l,r=o)}r&&(this.hunting={target:r,heading:Bt(this,r),stage:"watch",age:0},this.nextHunt=n+39)}solo(t,e,i){const n=this.hunting,a=n.target;if(n.age+=i,n.stage==="watch"){if(this.turn(Bt(this,a),i),this.crouch=.75*b(0,1.14,n.age),a.mode==="hidden"||t.listening||t.carry||this.alert||t.air.skipping){this.hunting=null;return}if(n.age>1.14){const r=$e(a.heading),o=a.speed*.7;this.journey=Ds(this,tn(a.x+o*r.x,a.z+o*r.z),"fly",this.i?1:-1,!0),n.stage="down",n.age=0}return}if(n.stage==="eat"){this.crouch=.6,this.peck=b(0,.28,n.age)*(1-b(.78,1.1,n.age)),this.turn(Bt(this,re[e]),i,5),n.age>1.22&&(this.journey=Ds(this,Vn(re[e]),"fly",this.i?-1:1,!0),n.stage="up",n.age=0);return}if(this.travel(i),this.journey){n.stage==="down"&&(this.beat*=.14);return}if(n.stage==="up"){this.hunting=null;return}a!==t.quarry&&a.mode!=="hidden"&&Je(a,this)<.32&&(n.caught={x:a.x,y:a.y,z:a.z},t.foraged(this.i,a)),n.stage="eat",n.age=0}chase(t,e){const i=re[t.site],n=wn(t,ln),a=Vn(i),r=t.time,o=K((r-1.48)/(ln-1.48)),c=K((r-3.5)/(Zl-3.5)),l=b(0,1,o),h=b(0,1,c),d=l-h;this.x=nt(a.x,n.x,d),this.z=nt(a.z,n.z,d),this.y=nt(a.y,n.y,d)+.22*Math.sin(l*Math.PI)+.56*Math.sin(h*Math.PI),this.turn(r<3.1?Bt(a,n):Bt(n,a),e),this.crouch=b(.71,1.46,r)*(1-b(1.48,1.73,r))+b(2.44,2.61,r)*(1-b(2.95,3.54,r)),this.spread=b(0,.19,o)*(1-b(2.55,2.99,r))+b(0,.18,c)*(1-b(.82,1,c)),this.beat=c>0?this.spread:.23*this.spread,this.pitch=-.7*Math.sin(Math.PI*o)+.42*Math.sin(Math.PI*c),this.jump=Math.sin(Math.PI*o)+Math.sin(Math.PI*c),this.flare=b(.55,.91,o)*(1-b(2.52,2.87,r))+b(.65,.9,c)*(1-b(.9,1,c)),this.peck=b(2.58,2.85,r)*(1-b(3.04,3.4,r))}get enRoute(){return!!this.journey||!!this.hunting}get leaving(){return this.journey?.mode==="depart"?this.journey.time:null}update(t,e){const i=this.i,n=t.brood,a=n.young[i],r=n.sites[i],o=t.air,c=o.time,l=i?-1:1,h=t.encounters.active;if(this.since+=e,this.calling=Math.max(0,this.calling-e),this.phase=(this.phase+e*(4.39+.18*i+.44*(1-this.beat)))%1,this.spread=this.beat=this.jump=this.flare=this.pitch=this.bank=this.step=this.crouch=this.peck=this.reaching=0,this.cling=this.scamper=this.stride=0,this.alert=!!t.encounters.alert&&(!r||h?.child===i)||n.startled[i]>0,this.lastSite!==r&&(this.lastSite=r,this.nextPractice=c+i*4.8,this.visible=a.age<he,this.station=a.age>=Qi?"fork":a.age>=Xn?"branch":"cup",this.place(r?Vn(re[r]):this.roost(t,this.station)),this.heading=r?re[r].angle+1.15:2.57-l*.25,this.since=0),n.attended||n.empty){this.visible=!1,this.place(vl(a,i));return}if(!this.visible||(a.age>=he&&!this.departure&&(this.hunting=null,this.departure=!0,this.journey=Ds(this,{x:this.x+l*92,y:this.y+40,z:this.z-182},"depart",l),this.journey.time=-.79-i*.42),this.departure&&o.skipping&&this.journey&&this.journey.time<0))return;if(h?.kind==="fox"&&h.child===i&&!r&&!this.departure){const p=bv(h),x=b(0,.56,h.time),y=K((h.time-.44)/1.21),M=b(.09,.364,p),S=b(.36,.96,p),T=S-.0046*Math.sin(S*Wt*25),_=b(.34,.41,p)*(1-b(.866,.966,p)),w=this.roost(t,"branch"),A=dl;this.journey=null,this.summoned=-100,this.takingStep=0,this.fallen=!0,this.station="shelter",this.x=nt(nt(w.x,-.523,x),nt(zs.x,Hn.x,M),y),this.z=nt(nt(w.z,.517,x),nt(zs.z,Hn.z,M),y),this.y=nt(w.y+.19*Math.sin(x*Math.PI),Ie(this.x,this.z),y**1.83);const E=.36-.39*T,I=.636-.181*T;this.x=nt(nt(this.x,A.x,T),-1.46+.13*T+I*Math.sin(E),_),this.z=nt(nt(this.z,A.z,T),.11*(1-T)+I*Math.cos(E),_),this.cling=_,this.scamper=y*b(0,.1,M)*(1-b(.91,1,M));const N=M*Rt(zs,Hn)/.223;this.y=nt(this.y,A.y,T)+.024*Math.abs(Math.sin(Wt*N))*this.scamper,this.turn(y<1?2.42:p>.9?2.28:_>0?-E:Bt(zs,Hn),e),this.stride=_?(this.y-Hn.y)/.237:N,this.step=Math.sin(Wt*this.stride)*Math.max(_,this.scamper),this.spread=.53*Math.sin(x*Math.PI)+Math.sin(y*Math.PI)*.84+_*(.64+.22*Math.sin(Wt*S*7))+.19*this.scamper,this.beat=this.spread,this.crouch=.53*(1-T)*y+.21*_*(1+Math.sin(this.stride*Wt*2));return}if(this.fallen&&(this.fallen=!1,this.since=0),t.practice?.child===i){this.chase(t.practice,e);return}if(!this.journey&&!this.departure&&!this.hunting&&this.findFood(t,r),this.hunting){this.solo(t,r,e);return}if(this.journey){this.travel(e),!this.journey&&this.takingStep&&(t.home&&t.brood.landings[i]<this.takingStep&&(t.brood.landings[i]=this.takingStep,t.note("The "+qe[i]+" owlet "+(this.takingStep===2?"flew down from the fork":"hopped across the gap")+" to my call")),this.summoned=-100,this.alighted=c,this.takingStep=0);return}if(this.answer(t,e)||(this.follow(t,r),this.journey))return;const d=Je(this,t.bird)<10,u=t.carry&&(t.bird.perch===re[r]||t.approaching===re[r]&&d)||n.serving>0&&n.servingSite===r,f=n.serving>0&&n.servingSite===r&&(n.recipient===i||n.shared),m=(c+11.7*i)%26;if(!r){const p=n.serving>0&&n.servingSite===r?n.sharing?i:n.recipient:n.waitingAt(r),x=u&&p>=0?p===i?"feeding":"waiting":this.station==="near"&&c-this.alighted<4.6&&!this.alert?"near":a.age>=Qi&&m<17.5?"fork":a.age>=Xn?"branch":a.age>=30&&m<16?"rim":"cup";if(x!==this.station&&this.since>(u?.03:this.station==="shelter"?2.6:.74)){const y=this.station==="fork"||x==="fork",M=y?this.station==="branch"?"fork":"branch":x,S=this.roost(t,M);if(Je(this,S)>.042){const T=y||this.station==="shelter",_=this.station==="near"&&M==="branch";this.journey=Ds(this,S,_?"bound":T?"fly":"hop",l),_&&(this.journey.time=-.36,this.journey.length=.337)}if(this.station=M,this.journey)return}}this.place(r?Vn(re[r]):this.roost(t,this.station));const v=2.58-.29*l,g=f&&!n.servingPrey;if(this.turn(g?Bt(this,yn):u||this.station==="near"?Bt(this,t.bird):r?re[r].angle+1.08:v,e,u?6:3.8),!r&&this.station==="branch"&&!this.alert&&a.age>=lu&&this.since>.25){this.exercised||(this.exercised=!0,this.nextPractice=c+i*4.8),c>=this.nextPractice&&(this.lastPractice=c,this.nextPractice=c+8.4+3.7*i+2.43*Math.sin(c*.41));const p=c-this.lastPractice,x=b(0,.46,p)*(1-b(1.55,2.17,p));if(this.beat=x*.91,this.spread=x*.91,this.crouch=.22*x*(1+Math.sin(Wt*this.phase)),a.age>=cu){const y=K((p-2.38)/.49);this.jump=Math.sin(Math.PI*y),this.y+=.097*this.jump,this.x+=l*.019*this.jump,this.peck=b(2.78,2.94,p)*(1-b(3.22,3.57,p)),this.crouch=b(2.06,2.34,p)*(1-b(2.36,2.56,p))+this.peck*.64,this.spread+=this.jump*.49}}if(g){const p=n.mealProgress;this.peck=b(.24,.49,p)*(1-b(.69,.94,p)),this.crouch=this.peck*.91}else if(f){const p=n.mealProgress-(n.sharing?n.recipient===i?-.026:.148:n.recipient!==i?.124:0);this.reaching=b(.26,.49,p)*(1-b(.71,.9,p)),this.peck=b(.56,.68,p)*(1-b(.75,.87,p))}if(t.vigil||t.air.time-t.aloneAt<3.4){const p=t.vigil?-1:t.air.time-t.aloneAt,x=i?.35:2.51;this.crouch+=.36*(1-b(x-.27,x+.42,p))}this.alert&&(this.crouch=.42),!u&&!this.alert&&a.age<30&&(this.crouch+=.15)}}const pu={follow:"Close follow",eyes:"Owl’s view",wide:"Wide follow"},Rr=["follow","eyes","wide"],Bh=(s,t,e,i)=>$t(s+oe(0,$t(t-s),e,i));class wv{lens=new Bi(35,1,.022,1480);mode="follow";reduced=!1;focus=1.32;aperture=3.2;zoom=1;yaw=0;pitch=0;dragging=!1;hold=0;first=!0;pivot=D();offset=D();aim=D();yawTrail=.08;roll=0;airborne=!1;zero=D();observed="follow";tracking=!1;nestShot=!1;restLook=0;roosting=0;lookingHome=!1;surveying=!1;orbitingHome=!1;get manualView(){return this.surveying||this.orbitingHome}lastGaze=0;lastTilt=0;orbitX=0;orbitY=0;lastSound=-1;pairArc=0;pairRoom=0;pairLift=0;watchingBelow=!1;get firstPerson(){return this.mode==="eyes"}get isPortrait(){return!this.firstPerson&&this.mode==="follow"&&!this.tracking}resize(t,e){this.lens.aspect=t/e,this.lens.updateProjectionMatrix()}resetSession(){this.first=!0,this.airborne=!1,this.surveying=this.lookingHome=this.orbitingHome=!1,this.watchingBelow=!1,this.lastSound=-1,this.roosting=0,this.roll=0,this.resetDrag()}cycle(t){this.set(Rr[(Rr.indexOf(this.mode)+1)%Rr.length],t)}set(t,e){!this.first&&!e.bird.flying&&!e.listening&&this.isPortrait&&t!=="follow"&&this.startSurvey(e),this.mode=t,e.home&&t==="wide"&&!e.listening&&(this.surveying=!0),this.lookingHome=!1,this.resetDrag(),!e.bird.flying&&!e.listening&&!this.surveying&&(e.look=e.bird.perch?-.19:-.03)}watchNest(t){if(!t.home)return;t.listen(!1);const e=!this.lookingHome;this.surveying=!1,this.set("follow",t),this.lookingHome=e,this.surveying=!e}get watchingNest(){return this.lookingHome}resetDrag(){this.orbitingHome=!1,this.pitch=this.yaw=this.hold=this.orbitX=this.orbitY=0,this.zoom=1}startSurvey(t){this.surveying||((this.isPortrait||this.firstPerson)&&!this.first&&(t.intent=$t(this.lastGaze),t.look=this.lastTilt),this.surveying=!0,this.lookingHome=!1)}survey(t,e,i){if(t.bird.flying||t.listening){this.pan(t,e,i);return}this.startSurvey(t),t.intent=$t(t.intent+e),t.look=K(t.look-i,-1.26,.9),this.mode==="wide"&&(this.orbitY=K(this.orbitY-i,-1.3,.82))}pan(t,e,i){const n=t.bird;!n.flying&&this.firstPerson?(t.listening||this.startSurvey(t),t.intent=$t(t.intent+e),t.look=K(t.look-i,-1.45,1.24)):n.flying?(this.yaw=$t(this.yaw+e),this.pitch=K(this.pitch-i,-1.21,1.09)):(this.mode==="wide"&&!t.listening&&this.startSurvey(t),t.home&&!t.listening&&(this.orbitingHome=!0,this.lookingHome=!1),this.orbitX=$t(this.orbitX+e),this.orbitY=K(this.orbitY-i,-1.3,.82),(this.mode==="wide"||t.listening)&&(t.intent=$t(t.intent+e))),this.hold=3.4}magnify(t){this.zoom=K(this.zoom*Math.exp(t),.62,3.35)}attention(t,e){const i=t.bird,n=t.air.time;this.hold=Math.max(0,this.hold-e);const a=t.quarry,r=t.signal;let o=t.intent,c=t.look,l=0;const h=t.listening&&a,d=t.home;(!d||t.listening)&&(this.lookingHome=!1),i.flying&&(this.surveying=!1),d||(this.orbitingHome=!1);const u=d&&!this.lookingHome&&!t.carry&&!t.brood.attended&&!t.courtship?.found&&!t.watchingMeal&&!t.encounters.alert&&n-t.dawnTime>15&&(t.flights===0||i.restTime>=5.6);this.tracking=i.flying||t.listening||this.mode==="wide",this.nestShot=d&&!this.manualView&&(!u||t.teaching||t.canEncourage||!!t.vigil||n-t.aloneAt<16.7||!!t.encounters.active);const f=t.feeding||!this.surveying&&(t.watchingMeal||t.carry&&(d||t.brood.waitingAt(t.site)>=0)||this.lookingHome||this.nestShot);if(this.first&&(this.restLook=i.perch?.angle??i.heading),i.flying!==this.airborne&&(this.airborne=i.flying,this.resetDrag(),i.flying?this.yawTrail=i.heading:this.restLook=i.perch?.angle??i.heading),!this.dragging&&this.hold===0&&i.flying&&(this.yaw=Bh(this.yaw,0,4.6,e),this.pitch=oe(this.pitch,0,4.6,e)),i.flying){o=i.heading+K(this.yaw,-2.09,2.09)+i.bank*.29,c=i.gamma*.66+this.pitch-.065;const A=t.guide?.point;if(A&&!this.dragging&&!this.hold){const E=Rt(i,A);E>.8&&(o=i.heading+K($t(Bt(i,A)-i.heading),-1.3,1.3),c=K(Math.atan2(A.y-i.y,E),-1.19,.66))}}else if(t.homecoming?.gathered&&d&&!this.surveying&&!t.listening){const A=t.homecoming,E=A.voice>=0?t.young[A.voice]:A.phase==="ready"?t.young[1]:null,I=b(1.55,2.83,A.time);o=E?Bt(i,E):nt(2.56,.54,I),c=E?K(Math.atan2(E.y+.17-i.y,Rt(i,E)),-.44,.62):nt(-.16,.11,I)}else if(t.vigil&&d&&!this.surveying&&!t.listening){const A=t.vigil,E=A.elapsed-(A.last??0),I=A.last===null?2.24:1.74,N=b(I,I+.38,E)*(1-b(5.43,5.82,E)),z=b(9.16,9.47,E)*(1-b(12.42,12.78,E)),R=Bt(i,an);o=R+$t(.54-R)*N+.78*z+.035*Math.sin(1.59*A.elapsed),c=nt(.16,-.072,N)-.11*z+.019*Math.sin(A.elapsed*2.04)}else if(t.courtship?.found&&d&&!t.listening&&!this.surveying){const A=t.courtship.wingmate;if(o=Bt(i,A),c=K(Math.atan2(A.y-i.y,Rt(i,A)),-.75,.51),t.courtship.chapter==="duet"&&t.courtship.close){const E=b(2.32,2.79,n-t.courtship.heard);o+=$t(.32-o)*E,c=nt(c,-.17,E)}}else if(r||t.encounters.alert&&d&&!t.listening&&!this.surveying){const A=r?.point??Ws(t.encounters.alert);o=Bt(i,A),c=K(Math.atan2(A.y-i.y,Rt(A,i)),-1.19,.69)}else if(t.teaching&&!this.surveying&&!t.listening){const A=t.young.find(E=>E.calling>0)??t.young.find(E=>E.approachingParent&&E.enRoute)??t.young[1];o=Bt(i,A),c=K(Math.atan2(A.y-i.y+.1,Rt(i,A)),-.46,.68)}else if((t.hunter||t.departing)&&!t.listening&&!this.surveying){const A=t.hunter??t.departing;o=Bt(i,A),c=Math.atan2(A.y+.18-i.y,Rt(i,A))}else if(t.practice&&t.site===t.practice.site&&!this.surveying){const A=wn(t.practice);o=Bt(i,A),c=Math.atan2(A.y-i.y,Rt(A,i))}else if(!t.listening&&f){const A=t.brood.passingTo,E=t.feeding&&A>=0?t.young[A]:d?hi:Vn(i.perch),I=t.offering,N=d?.38*b(.24,.52,I)*(1-b(.787,1,I)):0;o=Bt({x:i.x-N,z:i.z+N*.11},E),c=(d?-.149:.015)-.05*Math.sin(4.6*t.brood.serving)}else if(h&&!this.firstPerson){const A=a.sound;o=Bt(i,A),c=Math.atan2(a.y-i.y,Rt(i,A)),this.lastSound!==a.id&&(this.orbitX=0,this.orbitY=0),o+=this.orbitX,c+=this.orbitY}else if(this.isPortrait&&!this.surveying){const A=(i.restTime+1)%23.7,E=A<6.1?1.12:A<9.76?.59:A<10.78?.33:A<12.14?.08:A<17.72?.89:1.22,I=u?1.437:this.restLook;if(o=I+E+.009*Math.sin(n*.65),c=(A>9.76&&A<12.14?-.44:-.06)+.008*Math.sin(n*.91),!t.carry&&!this.dragging&&this.hold===0){const N=i.restTime%(48.31-22*t.air.wet);l=b(16.1,16.57,N)*(1-b(18.94,19.46,N))*(1-t.call),o+=l*(I+1.94-o+.122*Math.sin(n*8.3)),c+=l*(-1.04+.13*Math.cos(n*9.4))}}let m;!t.listening&&(f||!this.surveying&&t.practice)?m=o-.133:this.isPortrait&&!this.surveying&&(m=u?1.435:this.restLook),t.vigil&&d&&!this.surveying&&!t.listening&&(m=-1.18);const v=t.meal&&!i.flying?su(t.meal,n):null,g=v?.dip??0,p=t.courtship?.firstNight&&t.air.skipping&&i.perch&&!t.carry&&!t.listening&&!t.call&&!this.surveying?b(.08,.72,t.air.night):0;this.roosting=oe(this.roosting,p,p>this.roosting?3.9:7.2,e);const x=this.roosting*(i.flying||t.listening||t.carry||t.call||v||this.surveying?0:1);x>0&&(o+=x*$t(i.heading+.48-o),c=nt(c,-.45,x),l*=1-x);const y=t.offering,M=t.carry??t.meal?.kind??(t.feeding?t.brood.servingPrey:null),S=v?.contact??b(.067,.115,y)*b(.201,.142,y),T=t.brood.sharing?b(.432,.503,y)*b(.583,.533,y)+b(.641,.685,y)*b(.777,.721,y):b(.464,.516,y)*b(.661,.574,y),_=v&&t.meal?.fromCache?ds(t.brood.cache):void 0,w=M&&!_?{depth:Ga[M],hold:v?.hold??1-b(.134,.186,y),pick:S,tug:v?.pull??0}:void 0;return v&&(m=o=_?Bt(i,_):i.heading,c=-.12-.953*g+.69*v.lift+.11*v.pull,l=0),this.lastSound=t.selected?.id??-1,{bearing:o,touch:_?{point:ce(_),weight:S}:void 0,walk:_&&t.meal?b(0,1.06,n-t.meal.start)*b(4.982,3.83,n-t.meal.start):void 0,bow:g+.106*x,settle:g*.36+.235*x,eyelids:Math.max(g*.56+.34*(v?.gulp??0),b(.06,.87,x)),gulp:v?.gulp,gape:v?.gape??Math.max(S,T)*.46,prey:w,stance:m,pitch:c,call:t.call,display:t.voices.display("call",n),listening:t.listening||!!t.vigil,offering:t.offering,sharing:t.feeding&&t.brood.sharing,small:t.feeding&&t.brood.recipient>=0?1-b(23,43,t.brood.young[t.brood.passingTo].age):0,outlying:!d,preen:l,startle:t.startle}}framePair(t,e,i,n,a,r,o){let c=0;const l=i.x-n.x,h=i.z-n.z,d=l*l+h*h;if(d>.01)for(const M of Ia(t)){const S=M.x-t.x-n.x,T=M.z-t.z-n.z,_=K((S*l+T*h)/d),w=M.tip+.85-t.y-nt(n.y,i.y,_);if(_===0||w<=0)continue;const A=Math.hypot(S-_*l,T-_*h)-M.radius,E=b(0,.43,_)*b(3.5,.64,A);c=Math.max(c,E*Math.min(4.2,w/Math.max(_,.33)))}this.pairLift=oe(this.pairLift,c,c>this.pairLift?6:2.4,r),i.y+=this.pairLift;const u=n.clone().sub(i),f=u.length();u.normalize();const m=D(-u.z,0,u.x).normalize(),v=m.clone().cross(u),g=Math.tan(a*Math.PI/360),p=(o?1.28:.95)+.14*b(.51,.37,this.lens.aspect),x=M=>{const S=(Math.abs(M.dot(m))+p)/(g*this.lens.aspect),T=(Math.abs(M.dot(v))+.88)/g;return Math.max(S,T)-M.dot(u)},y=K(Math.max(x(n.clone().negate()),x(e.clone().sub(n)),o?x(o.clone().sub(n)):0)-f,0,o?14:5);this.pairRoom=oe(this.pairRoom,y,y>this.pairRoom?9.5:1.7,r),i.addScaledVector(u,-this.pairRoom)}update(t,e,i){this.lastGaze=e.gazeBearing,this.lastTilt=e.tilt;const n=t.bird,a=this.lens,r=t.air.time;let o=this.first||this.observed!==this.mode;(o||!n.flying||!t.courtship?.wingmate.flying&&!t.homecoming?.airborne)&&(this.pairArc=this.pairRoom=this.pairLift=0);const c=ce(n),l=e.landing;l?c.add(l.offset):e.takingOff&&c.copy(e.takingOff);const h=l?i*b(0,.16,l.time+.5*i):i,d=D(),u=D();let f=1,m=0,v=-1,g=0,p=35;const x=this.mode==="wide",y=K(1.34-a.aspect,0,1),M=this.reduced?0:1,S=t.encounters.active,T=S&&t.home&&(!t.listening||t.signal?.child===-1)&&!this.manualView&&!x&&S.escape<2&&(!this.reduced||this.lookingHome||t.listening),_=!!T&&(S.kind==="fox"||S.kind==="raccoon");this.watchingBelow!==_&&t.home&&!this.manualView&&!t.listening&&!this.reduced&&!x&&(o=!0),this.watchingBelow=_;const w=t.practice?.site===t.site?t.practice:null,A=t.hunter,E=!x&&!this.reduced&&!t.listening&&!this.manualView?t.departing:null,I=!!(A||w)&&!x&&!this.reduced&&!t.listening&&!this.manualView;if(a.near=this.firstPerson?.044:.022,this.firstPerson){a.position.copy(e.eye);const N=e.gazeBearing,z=e.tilt;a.rotation.set(z,-N,M*(-n.bank*.1-e.tilt*.005),"YXZ"),p=(t.listening?55:74)+y*11,v=t.selected?Rt(n,t.selected):11,f=t.listening?.5:0}else{if(n.flying){this.yawTrail=Bh(this.yawTrail,n.heading,this.reduced?5.5:8.7,i);const R=this.yawTrail+this.yaw,F=$e(R),G=(x?3.85:2.14)+Math.min(1.08,n.speed*.049)+y*1.11,O=t.guide?.to.kind==="hunt",L=K(n.gamma*(O?.83:.63)+this.pitch-.294-(O?.112:0),-1.26,1.05),k=G*Math.cos(L);d.set(-F.x*k,-G*Math.sin(L),-F.z*k);const B=x?.88:.46;u.set(F.x*B,.105+B*Math.sin(L)*.61,F.z*B),p=(x?62:49)+y*7+M*b(7,19,n.speed)*7,g=-n.bank*(this.reduced?.028:.178),f=O?.59:.34;const W=t.courtship,Y=t.homecoming;if(Y?.airborne){const et=Y.time,V=b(35.6,48.5,et),tt=M*b(5.2,14.14,et)*b(25.13,15.7,et),dt=b(5.46,.56,et),ut=R+.956*Math.PI*tt-dt*1.235,rt=$e(ut),ot=t.young.map(se=>ce(se).add(D(0,.21,0)).sub(c)),pt=ot[0].clone().add(ot[1]).multiplyScalar(.32),ct=pt.clone().add(D(F.x*.32,.023,F.z*.32)),Et=b(0,.52,et);ct.lerp(D(-.165,.084,-.07),1-Et);const Pt=(x?9.6:6.2)+y*2.75+V*42+(2.9+y*4.7)*b(4.16,1.28,et),Lt=1.02+2.44*Math.sin(Math.PI*tt)-1.59*tt-V*13.9,Dt=pt.clone().add(D(-rt.x*Pt,Lt-this.pitch*Pt,-rt.z*Pt)),zt=(x?48:38)+y*42+V*6,Vt=1-(1-K(et/.92))**2;this.framePair(c,ot[0],Dt,ct,zt,i,ot[1]),m=1,d.set(2+.34*y,.73,.99+y*.67),u.set(-.165,.084,-.07),d.lerp(Dt,Vt),u.copy(ct),p=nt(36.78+y*42.6,zt,Vt),g*=(1-.87*Vt)*(1-V),f=.46,v=d.distanceTo(u)}if(W?.attack&&!x&&!O&&!this.dragging&&!this.hold){const et=W.attack,V=b(.08,1.2,et.t)*(1-b(3.93,5.61,et.t))*(1-b(0,1.47,et.retreat));d.lerp(D(-F.x*3.27,.44,-F.z*3.27),V),u.y+=V*.51,p+=V*6.4}if(W?.wingmate.flying&&!t.listening&&!x&&!O){const et=W.wingmate,V=ce(et).sub(c),tt=V.length(),dt=b(14,8.5,tt)*b(.22,1.34,n.airTime)*(1-b(.27,.86,Math.abs(this.yaw)))*(1-b(.62,1.25,Math.abs(n.gamma))),ut=r-W.joined,ot=W.assisted&&!this.dragging&&!this.hold&&!this.reduced?b(.8,9.47,ut)*(1-b(12.49,19.38,ut)):0,pt=t.approaching===Ft?.46:1.27,ct=this.pairArc+=K(ot-this.pairArc,-pt*i,1.27*i),Et=ct*Math.PI*.96,Pt=$e(R+Et),Lt=V.clone().multiplyScalar(.47),Dt=.77*b(.51,.37,a.aspect),zt=5.26+.96*b(2.2,5,tt)+1.96*y+Dt,Vt=.78+1.85*Math.sin(Et)-1.29*ct-this.pitch*zt,se=Lt.clone().add(D(-Pt.x*zt,Vt,-Pt.z*zt)),ie=Lt.clone().add(D(F.x*.24,.047,F.z*.24)),ae=32+y*44+b(3.52,7,tt)*16;m=dt,this.framePair(c,V,se,ie,ae,i),d.lerp(se,dt),u.lerp(ie,dt),p=nt(p,ae,dt),g*=1-.81*dt,v=nt(G,d.distanceTo(u),dt),f=1.25}}else if(T&&S&&S.kind==="rival"){const R=Ws(S);u.copy(ce(R)).sub(c),d.set(.36,.52,.23),v=d.distanceTo(u),f=.65,p=12+y*6}else if(T&&S){const R=S.kind==="fox"?t.young[S.child]:Yr(S),F=S.kind==="crows",G=S.kind==="fox",O=G?R.y-Ie(R.x,R.z):0,L=b(.19,1.49,O),k=(F?.34:G?.07+L*1.16-.66*b(4.45,5.97,O):1.207)+this.orbitX,B=F?7.85:G?nt(4.54,2.08,L):1.973;u.copy(ce(R)).sub(c),F&&(u.y+=1.55,u.z-=.4),G?(u.lerp(ce(Ws(S)).sub(c),.48*(1-L)*(1-b(0,.92,S.escape))),u.y+=.29):F||(u.z+=.136,u.y+=.056),d.copy(u).add(D(Math.sin(k)*B,(F?-1.14:G?1.03-.59*L:.747)-this.orbitY*B,Math.cos(k)*B)),p=(F?43:G?39-9*L:29)+y*(G?46:26),v=d.distanceTo(u),f=F?.71:1.41}else if(E){const R=(E.i?-1:1)*Math.atan2(92,182),F=Math.cos(n.perch.angle-R),G=R-Math.sign(F)*.68+this.orbitX,O=.42+1.28*b(.56,.08,Math.abs(F));d.set(-Math.sin(G)*1.97,O-this.orbitY*1.8,Math.cos(G)*1.97),u.copy(ce(E)).sub(c),u.y+=.23,v=u.distanceTo(d),u.sub(d).setLength(2.65).add(d),p=43-29*b(3,32,v)+y*17,f=.6}else if(A?.hunting&&I){const R=Vn(n.perch),F=A.hunting.stage==="watch"?A.hunting.target:A,G=A.hunting.heading+this.orbitX,O=Rt(R,F),L=$e(G),k=b(0,.92,A.hunting.age),B=A.hunting.stage==="watch"?k:b(0,1.2,O);u.copy(ce(A)).sub(c),u.y+=.21,d.copy(u).add(D(-L.z*2.4-L.x*1.58,1.16-this.orbitY*2.7,L.x*2.4-L.z*1.58)),p=29+B*9+y*25,v=d.distanceTo(u),f=1.32}else if(w&&I){const R=t.young[w.child],F=wn(w),G=(n.perch?.angle??0)+this.orbitX+.33,O=b(0,1.3,w.time)*(1-b(4.6,5.73,w.time));u.copy(ce(R)).lerp(ce(F),.174*(1-b(1.5,2.38,w.time))).sub(c),u.y+=.19;const L=b(1.42,2.46,w.time)*(1-b(3.68,4.87,w.time)),k=3.53-L*1.61;d.set(Math.cos(G)*k,1.3+L*.31-this.orbitY*k,Math.sin(G)*k),d.addScaledVector(u,.84*O),v=d.distanceTo(u),p=44-12*L+y*23,f=1.07}else if(t.listening||x){const R=t.signal,F=R?{sound:R.point,y:R.point.y}:t.listening?t.selected:null,G=F?Bt(n,F.sound)+this.orbitX:t.intent,O=$e(G),L=F?1.44:x?2.75:1.67,k=F?.41:.54,B=F?Math.atan2(F.y-n.y-k,Rt(n,F.sound)+L):-.27,W=K(B+this.orbitY,-1.35,.85),Y=F?.34*(1-y*.72):0;if(d.set(-O.x*L-O.z*Y,k-Math.sin(W)*L,-O.z*L+O.x*Y),F){const et=Rt(n,F.sound);u.set(O.x*et,F.y-n.y+.14+Math.tan(this.orbitY)*et,O.z*et),v=d.distanceTo(u),u.sub(d).setLength(2.35).add(d)}else u.set(O.x*.97,.1+Math.tan(W),O.z*.97);p=R?22:F?30:x?59:43,f=F?1.28:.85}else if(t.home&&!this.manualView&&!this.lookingHome&&!t.carry&&(t.vigil||r-t.aloneAt<10.5)){const R=r-t.aloneAt,F=t.vigil?0:M*b(.52,4.17,R)*(1-b(7.23,10.5,R)),G=this.orbitX-.193+.34*F,O=2.1-.98*F,L=.24+.092*F-this.orbitY*O;u.set(nt(-.34,-.818,F),nt(.123,-.034,F),nt(-.11,.071,F)),d.copy(u).add(D(Math.sin(G)*O,L,Math.cos(G)*O)),p=nt(26+y*35,25+y*22,F),v=d.distanceTo(u),f=2.89+1.2*F}else if(t.home&&t.courtship?.found&&!this.manualView){const R=this.orbitX-.193+.372*M*b(-.24,1.65,r-t.courtship.heard)*(1-b(3.62,6.9,r-t.courtship.heard)),F=this.lookingHome?1.71:2.1;u.set(-.34,.123,-.11),d.copy(u).add(D(Math.sin(R)*F,.24-this.orbitY*F,Math.cos(R)*F)),p=26+y*35,v=d.distanceTo(u),f=2.89}else if(t.homecoming&&t.homecoming.phase!=="dawn"&&t.home&&!this.manualView&&!t.listening){const R=t.homecoming,F=R.phase==="ready"?1:R.phase==="listening"?b(11.83,15.2,R.time):0,G=R.phase==="listening"?M*b(1.66,6.48,R.time)*(1-F):0,O=this.reduced?1:F;d.set(1.12+.88*O-1.5*G+y*.34,.49+.24*O+.175*G,1.51-.52*O+.88*G+y*.67),u.set(-.294+.129*(O+G),.084,-.07),p=29+7.78*(O+G)+y*(35+7.6*(O+G)),v=d.distanceTo(u),f=2.28-1.32*(O+G)}else if(t.teaching&&!this.manualView&&!t.listening){const R=b(59,61,Math.max(...t.brood.young.map(F=>F.age)));d.set(1.11+.58*y,.75+.11*R,1.82+.49*y),u.set(-.48-.16*R,.057+.47*R,-.038-.45*R),p=33+11*R+y*(33+6*R),v=d.distanceTo(u),f=1.46}else if(t.home&&t.brood.attended&&!this.manualView){const R=t.feeding||!!t.carry,F=!R&&(this.lookingHome||t.watchingMeal),G=1-b(1,17,t.brood.young[0].age),O=F?1:0,L=this.orbitX+(R?.09:F?.29:.21),k=R?1.74:F?1.21-.59*G:2.1,B=(F?.32+.036*G:.44)-this.orbitY*k;u.set(F?-.816:-.47,F?-.018-.056*G:.083,F?.119:.037),d.copy(u).add(D(Math.sin(L)*k,B,Math.cos(L)*k)),p=F?22+y*19:27+y*37,f=2.4+O*2.35,v=d.distanceTo(u)}else if(t.site>0&&t.brood.sites.some((R,F)=>R===t.site&&t.young[F].visible&&t.young[F].leaving===null)&&n.perch&&!this.surveying){const R=n.perch,F=R.angle-this.orbitX,G=ce(Vn(R)).sub(c);u.copy(G).multiplyScalar(.53),u.y=.02,d.copy(u).add(D(-Math.sin(F)*1.58,.257-this.orbitY*1.6,Math.cos(F)*1.58)),p=32+y*35,v=d.distanceTo(u),f=2.45}else{const R=t.home&&!this.nestShot,F=this.nestShot,G=t.brood.young,O=Math.max(...G.map((Et,Pt)=>t.brood.sites[Pt]||Et.age>=he?0:Et.age)),L=F&&!t.feeding&&!t.carry?b(54,61,O):0,k=F&&(t.feeding||!!t.carry),B=F&&!k&&t.brood.atNest&&(this.lookingHome||t.watchingMeal),W=b(28,33.2,O),Y=B?1-L:0,et=W*Y*b(.84,1.51,a.aspect),V=W*Y*b(.86,.48,a.aspect),tt=F?(k?-.318:.08)-.13*Y-.19*et-.27*V:R?.245:this.restLook-1.17,dt=F?1.71+L*.475+.23*et+.49*V:R?1.317:1.49,ut=tt+this.orbitX+M*.018*Math.sin(r*.286),rt=(F?.27-L*.095+Y*.043:R?-.012:.11)-this.orbitY,ot=F?nt(k?-.473-.056*y:-.378-L*.153,-.816-y*.013,Y)+.241*et-.035*V:R?(this.manualView?.018:.284)*(1-y*1.23):.081*(1-y);d.set(Math.sin(ut)*dt*Math.cos(rt),Math.sin(rt)*dt,Math.cos(ut)*dt*Math.cos(rt)),u.set(ot*Math.cos(this.orbitX),F?nt(.016+L*.43,-.044+.209*W,Y):.026+Math.min(.12,(this.zoom-1)*.078),-ot*Math.sin(this.orbitX)),t.home||(d.applyAxisAngle(D(0,1,0),-2*this.restLook+Math.PI),u.applyAxisAngle(D(0,1,0),-this.restLook)),R&&(u.x/=Math.max(1,this.zoom),u.z/=Math.max(1,this.zoom));const pt=n.mode==="earth";pt&&(d.y+=.325,u.y-=.022,u.x-=.056*y,d.multiplyScalar(1+.155*y));const ct=F||pt?0:b(1.07,2.93,this.zoom);if(ct){const Et=e.eye.clone().sub(c);u.x=nt(u.x,Et.x,.75*ct),u.z=nt(u.z,Et.z,.75*ct),u.y=nt(u.y,Et.y-.012,.72*ct)}f=F?2.38-L*1.4:3.19+9.33*ct,p=(F?35+10*L:34.7)+y*(F?32:9),B?(p=nt(p,17.9+10.8*W+y*(21+8*W),Y)+6.4*et+4*V,f=2.29-L*1.32):k&&(p=30+40*y),v=F?d.distanceTo(u):d.distanceTo(e.eye.clone().sub(c))}const N=o?1:1-Math.exp(-h*(n.flying?12.7:E?9:t.listening?6.3:this.dragging?18:4.31));if(!o&&I){const R=this.offset.sub(this.aim),F=d.sub(u),G=Math.atan2(R.x,R.z),O=$t(Math.atan2(F.x,F.z)-G),L=G+K(O*N,-i*3.9,i*3.9),k=oe(Math.hypot(R.x,R.z),Math.hypot(F.x,F.z),9,i);this.aim.lerp(u,1-Math.exp(-i*22)),this.offset.set(k*Math.sin(L),oe(R.y,F.y,10,i),k*Math.cos(L)).add(this.aim)}else if(!o&&(!n.flying||this.offset.dot(d)<0)&&this.offset.lengthSq()>.01){const R=Math.hypot(d.x,d.z),F=Math.atan2(this.offset.x,this.offset.z),G=Math.atan2(d.x,d.z),O=n.flying?24:this.dragging?7.5:this.reduced||t.teaching?2.5:4.3,L=F+K($t(G-F)*N,-O*h,O*h),k=oe(Math.hypot(this.offset.x,this.offset.z),R,8,h);this.offset.set(k*Math.sin(L),oe(this.offset.y,d.y,8,h),k*Math.cos(L))}else this.offset.lerp(d,N);!I&&this.offset.lengthSq()<.397&&this.offset.setLength(.63),(o||!I)&&this.aim.lerp(u,N),this.roll=o?g:oe(this.roll,g,9,i),this.pivot.copy(c).add(this.aim),a.position.copy(c).add(this.offset);const z=this.clip(I?this.pivot:c,a.position,!n.flying,m);!n.flying&&z<1&&(p+=Math.min(23,(1-z)*p*.85),v>0&&!t.listening&&(v=a.position.distanceTo(I?this.pivot:e.eye))),a.up.set(0,1,0),a.lookAt(this.pivot),a.rotateZ(this.roll),v<0&&(v=Math.max(.14,a.position.distanceTo(c)))}a.fov=o?p/this.zoom:oe(a.fov,p/this.zoom,11.4,h),a.fov=K(a.fov,11,94),this.focus=o?v:oe(this.focus,v,9,i),this.aperture=o?f:oe(this.aperture,f,7.6,i),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.first=!1,this.observed=this.mode}clip(t,e,i,n){const a=this.zero.copy(e).sub(t),r=a.x**2+a.z**2;let o=1;if(r>.001)for(const c of Ia(t)){const l=c.x-t.x,h=c.z-t.z,d=K((l*a.x+h*a.z)/r);if(t.y+a.y*d>c.tip+.13)continue;const f=c.radius+.14,m=(a.x*d-l)**2+(a.z*d-h)**2;if(i){const g=Math.hypot(l,h),p=(g-f)/Math.sqrt(r);if(p<=0||p>=1)continue;const x=b(f,Math.min(f+.74,g),Math.sqrt(m));o=Math.min(o,nt(p,1,x));continue}if(m>f*f)continue;const v=d-Math.sqrt((f*f-m)/r);v>.15&&(o=Math.min(o,v))}return o=nt(o,1,n),e.copy(t).addScaledVector(a,o),e.y=Math.max(e.y,Ie(e.x,e.z)+.28),o}}const Tv=`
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
`,Ev=`
varying vec3 vDir;
void main() {
 vDir=position;
 vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=p.xyww;
}
`,Av=Tv+`
varying vec3 vDir;
void main(){gl_FragColor=vec4(firmament(normalize(vDir)),1.);}
`;class Rv{sun=new Zs;ambient=new Qr;bounce=new Zs;key=new Z;target=new Z;mood={ripple:{value:new Z(0,0,-30)},disturbance:{value:Array.from({length:8},()=>new be(0,-40,0,0))},clouds:{value:null},hazeColor:{value:new Zt},sunDir:{value:new Z},moonDir:{value:new Z},sun:{value:1},dusk:{value:1},night:{value:0},overcast:{value:0},moon:{value:0},seconds:{value:0},keyLight:{value:new Zt},ambientLight:{value:new Zt},haze:{value:.004},drift:{value:new ee},wind:{value:new ee},wet:{value:0}};fog=new Ll("#9d9e99",.005);constructor(t,e){this.mood.clouds.value=e.maps.sky;const i=new Fe(new Jn(1300,48,24),new ui({uniforms:this.mood,vertexShader:Ev,fragmentShader:Av,depthWrite:!1,side:1}));i.frustumCulled=!1,i.renderOrder=800;for(const r of[i,this.sun,this.ambient,this.bounce])r.layers.enable(1);const n=this.sun;n.castShadow=!0;const a=n.shadow;a.mapSize.set(2048,2048),a.camera.near=.1,a.camera.far=146,a.radius=2.3,a.bias=-18e-5,a.normalBias=.013,t.fog=this.fog,t.add(i,n,n.target,this.ambient,this.bounce)}update(t,e,i){const n=this.mood,a=t.sunBearing,r=t.solar,o=n.sunDir.value.set(Math.sin(a)*Math.cos(r),Math.sin(r),-Math.cos(a)*Math.cos(r)),c=n.moonDir.value.set(-.224,.243+t.night*.187,-.94).normalize(),l=t.rain+.42*t.fog,h=t.sunlight,d=t.night,u=t.dusk;n.dusk.value=u,n.moon.value=t.moonlight,n.night.value=d,n.sun.value=h,n.overcast.value=K(l),n.seconds.value=t.time,n.wind.value.set(t.wind.x,t.wind.z),n.drift.value.set(t.drift.x,t.drift.z),n.wet.value=t.groundWet;const f=n.hazeColor.value.setRGB(.497,.637,.731);f.lerp(Nn.setRGB(nt(.054,.269,h),nt(.061,.231,h),nt(.096,.211,h)),u),f.lerp(Nn.setRGB(.25,.334,.413),K(l)),f.lerp(Nn.setRGB(.035,.065,.099),d),this.fog.color.copy(f),this.fog.density=n.haze.value=.0039+t.fog*.018+t.rain*.003+d*.0011,this.key.copy(o).lerp(c,b(.16,.68,d)).normalize(),this.key.y=Math.max(.15,this.key.y),this.key.normalize();const m=this.sun.shadow,v=i?6.8:24;Object.assign(m.camera,{left:-v,right:v,bottom:-v,top:v}),m.camera.updateProjectionMatrix(),m.normalBias=i?.0022:.012,this.sun.position.copy(e).addScaledVector(this.key,65),this.sun.target.position.copy(e),this.sun.target.updateMatrixWorld(),this.sun.color.setRGB(1,.904,.79).lerp(Nn.setRGB(1,.555,.271),u),this.sun.color.lerp(Nn.setRGB(.476,.684,1),d),this.sun.intensity=(h*nt(3.48,5.15,u)+d*.57*t.moonlight)*(1-l*.78),this.ambient.color.setRGB(.645,.792,1).lerp(Nn.setRGB(.34,.565,.85),d),this.ambient.groundColor.setRGB(.373,.291,.204).lerp(Nn.setRGB(.077,.11,.161),d),this.ambient.intensity=nt(nt(1.18,1.85,h),.49,d)*(1-l*.18),this.bounce.position.set(-3,1.7,4),this.bounce.intensity=(.53+.32*h)*(1-d*.82),this.bounce.color.setRGB(.83,.84,1).lerp(Nn.setRGB(1,.82,.68),u*h),n.keyLight.value.copy(this.sun.color).multiplyScalar(this.sun.intensity/Math.PI),n.ambientLight.value.copy(this.ambient.color).multiplyScalar(this.ambient.intensity/Math.PI)}}const Nn=new Zt,mu=`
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
`;function gu(s){return s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float")?1016:1009}const Cv=`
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
`;class Pv{constructor(t){this.gl=t;const e=t.extensions.has("EXT_color_buffer_float")?Math.min(2,t.capabilities.maxSamples):0;this.rt=new Ei(8,8,{type:gu(t),depthTexture:new us(8,8,1014),samples:e}),this.material=new ui({uniforms:{frame:{value:this.rt.texture},depthTex:{value:this.rt.depthTexture},resolution:{value:new ee(8,8)},focus:{value:1},aperture:{value:0},night:{value:0},adapt:{value:0},nearPlane:{value:0},farPlane:{value:0},grain:{value:0},exposure:{value:1}},vertexShader:"varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Cv,depthTest:!1,depthWrite:!1}),this.scene.add(new Fe(new An(2,2),this.material))}gl;rt;scene=new ka;screen=new ta(-1,1,1,-1,0,1);material;prepare(t,e){const i=this.gl.getRenderTarget();this.gl.setRenderTarget(this.rt),this.gl.compile(t,e),this.gl.setRenderTarget(i)}resize(t,e){this.rt.setSize(t,e),this.material.uniforms.resolution.value.set(t,e),this.gl.setSize(t,e,!1)}draw(t,e,i,n,a,r=0){const o=this.material.uniforms;o.focus.value=n,o.aperture.value=a,o.nearPlane.value=e.near,o.farPlane.value=e.far,o.night.value=i.night,o.adapt.value=r,o.exposure.value=1.07+.64*i.night+.28*i.rain+r*(.24+i.night*1.96),o.grain.value=K(Math.floor(i.time*17)%127,0,127),this.gl.setRenderTarget(this.rt),this.gl.render(t,e),this.gl.setRenderTarget(null),this.gl.render(this.scene,this.screen)}dispose(){this.material.dispose(),this.rt.dispose()}}const _i=1024,Is=512;class Lv{shade=new Uint8Array(_i*_i*4);constructor(){const t=Is/_i;for(let e=0;e<_i;e++){const i=(e+.5)*t-Is/2;for(let n=_i/2-110;n<_i/2+269;n++){const a=(n+.5)*t-Is/2,r=K(-Gi(a,i)*.16+.012,0,2);this.shade[(e*_i+n)*4+3]=Math.round(r*127.5)}}for(const e of js)this.paint(e.x,e.z,e.height*.18,e.height,1);for(const e of re)e.kind!=="post"&&this.paint(e.x-1.35,e.z,1.1,3,.64)}paint(t,e,i,n,a){const r=(t/Is+.5)*_i,o=(e/Is+.5)*_i,c=Math.max(1.4,i*1.44*_i/Is);for(let l=Math.max(0,Math.floor(o-c));l<Math.min(_i,o+c);l++)for(let h=Math.max(0,Math.floor(r-c));h<Math.min(_i,r+c);h++){const d=((l-o)**2+(h-r)**2)/(c*c);if(d>1)continue;const u=4*(l*_i+h),f=(1-d)*a*255;n>=3.5&&(this.shade[u]=Math.max(this.shade[u],f),this.shade[u+2]=Math.max(this.shade[u+2],Math.min(255,n*10*(1-d*.78)))),this.shade[u+1]=Math.max(this.shade[u+1],f*(n>3.5?.71:1))}}texture(){const t=new $s(this.shade,_i,_i);return t.magFilter=1006,t.minFilter=1008,t.generateMipmaps=!0,t.needsUpdate=!0,t}}const Dv=`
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
`;function Iv(s,t,e){const i=new ka,n=new ta(-1.14,1.14,1.84,-.08,.1,8),a=new Zs(16772554,1.42);a.position.set(2,4,3),i.add(new Qr(14938111,10454098,2.65),a,new Fe(t,e)),n.position.set(-.15,0,3);const r=new Ei(384,320,{samples:4,generateMipmaps:!0,minFilter:1008}),o=s.getRenderTarget();return s.setClearColor(0,0),s.setRenderTarget(r),s.render(i,n),s.setRenderTarget(o),r}class Fv{rows=[];x=-1024;z=-1024;shade=new Lv;constructor(t,e,i,n){const a=xe(7058),r={willow:[],stone:[],fern:[],weed:[]},o=(c,l,h,d)=>{const u=Fi(l,h);if(u<(c==="stone"?-.18:.025)||re.some(g=>Rt(g,{x:l,z:h})<2.32))return;const f=c==="stone",m=f?u-d*.33:u-.054,v=d*(f?.49+a()*.74:.78+a()*.5);r[c].push({x:l,z:h,matrix:Da({x:l,y:m,z:h},a()*Wt,d,v,d*(.77+a()*.55))}),(f||c==="willow")&&this.shade.paint(l,h,d*(f?.99:.78),d*(f?.69:1.61),.89)};for(let c=0;c<17400;c++){const l=a()*431-213,h=a()*431-213,d=Gi(l,h);if(d<-.25)continue;const u=b(9,1,d),f=Yn(l,h),m=Pe(l*.079+26,h*.079);if((m>.07||u>.6)&&a()<.072+f*.21+u*.69){const v=.45+a()**2*1.33;for(let g=0;g<2+a()*3;g++)o("willow",l+a()*4-2,h+a()*4-2,v*(.59+.51*a()))}else if(a()<.23+f*.4+u*.24){const v=a()>.29+f*.57?"weed":"fern";for(let g=0;g<3;g++)o(v,l+a()*2,h+a()*2,.67+a()*.97)}if(a()<u*.57+b(.48,.84,m)*.28){const v=.36+a()**3*1.46;for(let g=0;g<4;g++)o("stone",l+a()*2.4,h+a()*2.4,v*(.14+a()**2))}}for(let c=0;c<77;c++){const l=a()*Wt,h=2+a()*20;o(c%4===2?"fern":"weed",Math.sin(l)*h,Math.cos(l)*h,.64+a()*.8)}for(const c of["willow","fern","weed","stone"]){const l=r[c],h=c==="stone"?Ii(e.maps.stone,e.maps["stone-n"],.74,11316895):new Gn({side:2,map:e.maps[c],color:c==="willow"?11712913:10855552,alphaTest:.34});c!=="stone"&&(h.onBeforeCompile=v=>{v.uniforms.disturbance=n.disturbance,v.uniforms.seconds=n.seconds,v.uniforms.wind=n.wind,v.vertexShader=`uniform vec4 disturbance[8];uniform vec2 wind;uniform float seconds;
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
      `)});const d={stone:180,willow:180,fern:120,weed:160}[c],u=new Gs(e.meshes[c],h,d),f={stone:37,willow:35,fern:18,weed:16}[c];u.receiveShadow=!0,u.frustumCulled=!1,t.add(u);const m={kind:c,items:l,object:u,radius:f};if(c==="willow"){const v=Iv(i,e.meshes.willow,h),g=new Gs(new An(2.28,1.92).translate(0,.88,0),new Gn({map:v.texture,side:2,alphaTest:.23,color:14013893}),l.length*3);g.frustumCulled=!1,g.layers.enable(1),t.add(g),m.far=g}this.rows.push(m)}}update(t,e){if(Math.abs(t-this.x)+Math.abs(e-this.z)<3)return;this.x=t,this.z=e;const i=new Gt,n=new Gt,a=new Gt;for(const r of this.rows){let o=0,c=0;const l=r.radius,h=r.object,d=r.far,u=[],f=p=>(p.x-t)**2+(p.z-e)**2;for(const p of r.items)f(p)<l*l&&u.push(p);const m=h.instanceMatrix.count;u.length>m&&u.sort((p,x)=>f(p)-f(x));const v=u.length>m?Math.sqrt(f(u[m])):l,g=d?r.items:u;for(const p of g){const x=(p.x-t)**2+(p.z-e)**2;let y=0;if(x<v*v&&o<m&&(y=K((v-Math.sqrt(x))*.27),a.copy(p.matrix),d||a.multiply(i.makeScale(1,y,1)),h.setMatrixAt(o++,a)),d&&y<1&&x<36100)for(let M=0;M<3;M++)a.copy(p.matrix).multiply(n.makeRotationY(M*1.046)),a.multiply(i.makeScale(1,(1-y)*(1-.1*M),1)),d.setMatrixAt(c++,a)}h.count=o,h.instanceMatrix.needsUpdate=!0,d&&(d.count=c,d.instanceMatrix.needsUpdate=!0)}}}function Nv(s,t){let e=Hl(s),i=e+t*53;for(let n=0;n<11;n++){const a=(e+i)*.5;Gi(a,s)>0?i=a:e=a}return(e+i)*.5}function Uv(s,t,e,i){const n=xe(24865),a=[],r=[];for(const m of[-1,1])for(let v=-231;v<231;v+=.65+n()*.41){const g=Nv(v,m),p=Pe(g*.088,v*.081+9),x=Pe(g*.21,v*.073);if(p>.04&&n()<.29+.42*p){const S=.17+.73*n()**2;for(let T=0;T<4+n()*5;T++){const _=g+(n()*2-.81)*2.6*m,w=v+(n()-.5)*4,A=Fi(_,w),E=S*(.17+n()**2*1.2);A<-.51*E||(a.push(Da({x:_,y:A-.11*E,z:w},Wt*n(),E,E*(.25+n()*.48),E*(.77+n()*.87))),i.paint(_,w,E*1.23,1,.71))}}if(x<-.34||p>.61||n()<.21)continue;const y=.71+n()*2.62,M=.58+.64*n()+.34*x;for(let S=0;S<6+n()*9;S++){const T=g+(n()-.56)*y*m,_=v+(n()-.5)*2.46,w=Fi(T,_);if(w<-.42||w>.34)continue;const A=M*(.55+n()*.58);r.push(Da({x:T,y:w-.038,z:_},n()*Wt,.63+n()*.48,A,.67+n()*.53))}}const o=new Jn(1,14,10),c=o.getAttribute("position");for(let m=0;m<c.count;m++){const v=c.getX(m),g=c.getZ(m),p=c.getY(m),x=1+.18*Pe(v*3+p,g*2);c.setXYZ(m,(v+.21*p)*x,(p-.13*g)*x,g*x)}o.computeVertexNormals();const l=Ii(t.maps.moss,void 0,0,12369859);l.roughness=.65,l.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float grain = dot(diffuseColor.rgb, vec3(.25, .6, .15));
      diffuseColor.rgb = mix(vec3(.97, 1., 1.05) * grain, diffuseColor.rgb, .36);
    `)};const h=Hr(o,l,a);h.layers.enable(1);const d=new we;for(let m=0;m<17;m++){const v=m*2.4+n()*.34,g=Math.cos(v),p=Math.sin(v),x=.19*n(),y=.009+n()*.016,M=.45+n()*.73,S=n()*.39+.047,T=d.add(g*x-y*p,0,p*x+y*g,0,0);d.add(g*x+y*p,0,p*x-y*g,1,0),d.add(g*(x+S*.21)+y*p*.62,M*.68,p*(x+S*.21)-y*g*.62,.86,.64),d.add(g*(x+S*.21)-y*p*.62,M*.68,p*(x+S*.21)+y*g*.62,.14,.64),d.add(g*(x+S),M,p*(x+S),.5,1),d.quad(T,T+1,T+2,T+3),d.faces.push(T+3,T+2,T+4);const _=n(),w=.165+.175*_,A=.252+.116*_,E=.069+.067*_;for(const I of[.19,.24,.68,.74,1.38])d.col.push(w*I,A*I,E*I)}const u=new Gn({vertexColors:!0,side:2,color:12301723});u.onBeforeCompile=m=>{m.uniforms.wind=e.wind,m.uniforms.seconds=e.seconds,m.vertexShader=`uniform vec2 wind;uniform float seconds;
`+m.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 base=instanceMatrix[3].xz;
    float bend=sin(dot(base,vec2(.59,.22))+seconds*2.)*.056+.079;
    vec2 delta=bend*wind*position.y*position.y;
    transformed.xz+=delta.x*instanceMatrix[0].xz+delta.y*instanceMatrix[2].xz;
   `)};const f=Hr(d.finish(),u,r);f.layers.enable(1),s.add(h,f)}class kv{mirror=new Bi;target;projection=new Gt;dir=D();origin=D();mesh;constructor(t,e,i,n){this.target=new Ei(864,512,{type:gu(e)}),this.mirror.layers.set(1),this.mesh=new Fe(new An(920,1e3),new ui({uniforms:{...t,shore:{value:i},bed:{value:n},bank:{value:this.target.texture},reflection:{value:this.projection}},vertexShader:`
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
   `})),this.mesh.rotation.x=-Math.PI/2}draw(t,e,i){const n=this.mirror;i.getWorldPosition(this.origin),i.getWorldDirection(this.dir),this.origin.y*=-1,this.dir.y*=-1,n.position.copy(this.origin),n.up.set(0,1,0).applyQuaternion(i.quaternion),n.up.y*=-1,n.lookAt(this.origin.add(this.dir)),n.aspect=i.aspect,n.fov=i.fov*1.07,n.near=.04,n.far=i.far,n.updateProjectionMatrix(),n.updateMatrixWorld(),this.projection.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse);const a=t.getRenderTarget(),r=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.target),t.render(e,n),t.setRenderTarget(a),t.shadowMap.autoUpdate=r}}const zv=`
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
`,Bv=mu+Dv+`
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
`;function Oh(s=1){const t=new we,e=[],i=[];for(let r=-362;r<=362;r+=s)i.push(Math.sign(r)*(Math.abs(r)*.82+.044*Math.max(0,Math.abs(r)-230)**2));const n=i.length;for(let r=0;r<n;r++)for(let o=0;o<n;o++){const c=i[o],l=i[r],h=t.add(c,Fi(c,l)-.012,l,c,l);e.push(Gi(c,l),Yn(c,l),Wl(c,l)),o&&r&&t.quad(h-n-1,h-n,h,h-1,!0)}const a=t.finish();return a.setAttribute("habitat",new Oe(e,3)),a}const Ov=`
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
`,Gv=mu+`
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
`;class Gh{constructor(t,e,i,n){this.reed=n;const a=new Yf,r=new we,o=xe(86);if(n)for(let h=0;h<2;h++){const d=h*.53*Math.PI,u=Math.cos(d)*1.05,f=Math.sin(d)*1.05;r.add(-u,0,-f,0,0),r.add(u,0,f,1,0),r.add(u-.21,1,f,1,1),r.add(-u-.21,1,-f,0,1),r.quad(h*4,h*4+1,h*4+2,h*4+3)}else for(let h=0;h<6;h++){const d=o()*Wt,u=Math.cos(d),f=Math.sin(d),m=.69+o()*.56,v=.012+.011*o(),g=.04+o()*.22,p=.1+.23*o(),x=r.add(u*g-f*v,0,f*g+u*v,0,0);r.add(u*g+f*v,0,f*g-u*v,1,0),r.add(u*(g+p*.34)+f*v*.62,m*.64,f*(g+p*.34)-u*v*.62,1,.61),r.add(u*(g+p*.34)-f*v*.62,m*.64,f*(g+p*.34)+u*v*.62,0,.61),r.add(u*(g+p),m,f*(g+p),.5,1),r.quad(x,x+1,x+2,x+3),r.faces.push(x+3,x+2,x+4)}const c=r.finish();a.setAttribute("position",c.attributes.position),a.setAttribute("uv",c.attributes.uv),a.setIndex(c.index);const l=n?71e3:41500;this.places=new kr(new Float32Array(l*4),4).setUsage(35048),this.blades=new kr(new Float32Array(l*2),2).setUsage(35048),a.setAttribute("place",this.places),a.setAttribute("blade",this.blades),this.object=new Fe(a,new ui({side:2,uniforms:{...t,canopy:{value:i},sedge:{value:e.maps.sedge}},defines:n?{REEDS:1}:{},vertexShader:Ov,fragmentShader:Gv})),this.object.frustumCulled=!1}reed;object;places;blades;lastX=-1024;lastZ=-1024;cache=new Map;update(t,e){const i=this.reed?10:3.6,n=Math.floor(t/i),a=Math.floor(e/i);if(this.lastX===n&&this.lastZ===a)return;this.lastX=n,this.lastZ=a;const r=new Set;let o=0;for(let c=-5;c<=5;c++)for(let l=-5;l<=5;l++){if(c*c+l*l>32)continue;const h=n+c,d=a+l,u=h+","+d;r.add(u);let f=this.cache.get(u);if(!f){const m=xe((Math.imul(h,7347352)^Math.imul(d,72559))+(this.reed?55:777)),v=[];for(let g=0;g<(this.reed?655:395);g++){const p=(h+m())*i,x=(d+m())*i,y=Fi(p,x);if(y<.03||Yn(p,x)*.44>m())continue;const M=m()*Wt,S=this.reed&&Gi(p,x)<2.1,T=Wl(p,x)*(.62+m()*.71)*(S?2.58:this.reed?1.34:.99);v.push(p,y-.036,x,T,Math.cos(M),Math.sin(M))}f=new Float32Array(v),this.cache.set(u,f)}for(let m=0;m<f.length;m+=6)this.places.setXYZW(o,f[m],f[m+1],f[m+2],f[m+3]),this.blades.setXY(o,f[m+4],f[m+5]),o++}for(const c of this.cache.keys())r.has(c)||this.cache.delete(c);this.places.needsUpdate=this.blades.needsUpdate=!0,this.object.geometry.instanceCount=o}}class Hv{river;brush;clumps;blades;constructor(t,e,i,n){this.brush=new Fv(t,e,n,i),Uv(t,e,i,this.brush.shade);const a=this.brush.shade.texture(),r=new Fe(Oh(),new ui({lights:!0,uniforms:{...Ud.clone(At.lights),...i,canopy:{value:a},prairie:{value:e.maps.prairie},soil:{value:e.maps.soil},moss:{value:e.maps.moss}},vertexShader:zv,fragmentShader:Bv}));r.receiveShadow=!0;const o=new Fe(Oh(4),r.material);o.layers.set(1),t.add(r,o),this.river=new kv(i,n,a,e.maps.soil),t.add(this.river.mesh),this.clumps=new Gh(i,e,a,!0),this.blades=new Gh(i,e,a,!1),t.add(this.clumps.object,this.blades.object),this.update(Ft.x,Ft.z)}update(t,e){this.brush.update(t,e),this.clumps.update(t,e),this.blades.update(t,e)}}class ps{mesh;joints;constructor(t,e,i,n){if(!t.hasAttribute("skinIndex")){const r=t.getAttribute("position"),o=new Uint16Array(r.count*4),c=new Float32Array(r.count*4);for(let l=0;l<r.count;l++){const h=n(r.getX(l),r.getY(l),r.getZ(l),l);let d=0,u=0;for(let f=0;f<h.length;f++)if(h[f]>1e-5){if(d>=4)throw Error("Too many joint influences");o[4*l+d]=f,c[4*l+d]=h[f],u+=h[f],d++}if(!u)throw Error("Unbound vertex");for(let f=0;f<d;f++)c[4*l+f]/=u}t.setAttribute("skinIndex",new Be(o,4)),t.setAttribute("skinWeight",new Be(c,4))}const a=this.mesh=new Af(t,e);this.joints=Array.from({length:i},()=>new Ld);for(const r of this.joints)r.matrixAutoUpdate=!1,a.add(r);a.bind(new Il(this.joints,this.joints.map(()=>new Gt)),new Gt),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0}set(t,e){const i=this.joints[t];i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0}}const Pi=(s=0,t=0,e=0)=>new Gt().makeTranslation(s,t,e),Jt=(s=0,t=0,e=0,i="YXZ")=>new Gt().makeRotationFromEuler(new Ai(s,t,e,i));function _e(s,t,e=s){return Pi(e.x,e.y,e.z).multiply(t).multiply(Pi(-s.x,-s.y,-s.z))}const je=(s,t,e)=>new Gt().makeScale(s,t,e);function vu(s){const t=s.kind==="nest",e=t?.43:.24,i=t?4.62:1.72,n=Vl(s),a=Ie(n.x,n.z)-s.y-.37,r=[D(-1.49,a),D(-1.46,a+.49,.11),D(-1.36,-1.65,.04),D(-1.33,-.095,0),D(-1.52,1.12,-.12),D(-1.44,i-.32,-.19),D(-1.34,i,-.17)];return{trunk:r,w:e,height:i,bottom:a,geometry:Se(r,e*1.44,e*.31,24,2.3)}}const xl=.24,ls=D(Math.sin(xl),0,Math.cos(xl)),Hh=D(ls.z,0,-ls.x),Vh=.271;class Vv{tree=new Fe(vu(Ft).geometry,new Dl({side:2}));ray=new Zf;constructor(){this.tree.position.copy(Ft),this.tree.rotation.y=-Ft.angle,this.tree.updateMatrixWorld(),this.ray.ray.direction.copy(ls).negate()}surface(t,e=0){const i=K((t-Hn.y-.42)/(Ft.y-Hn.y-.5)),n=D(-1.354+.113*i,t,.635-.284*i).addScaledVector(Hh,e);return this.ray.ray.origin.copy(n).addScaledVector(ls,.81),this.ray.intersectObject(this.tree,!1)[0]?.point??n}pose(t,e){t.position.copy(this.surface(e)).addScaledVector(ls,.01),t.rotation.set(Math.PI/2,xl,0,"YXZ")}grip(t,e){const i=e<2,n=e%2?1:-1,a=D(n*(i?.071:.069),i?.006:.011,i?-.278:-.003),r=t.y/Vh+e%2*.5+(i?0:.31),o=r-Math.floor(r),c=b(.61,1,o),l=Math.sin(Math.PI*c),h=(o-c-.305)*Vh,d=t.y-a.z-h,u=n*((i?.128:.105)+l*.021),f=this.surface(d,u).addScaledVector(ls,a.y+l*(i?.064:.047)),m=f.clone().sub(t),v=D(m.dot(Hh),m.dot(ls),-m.y),g=_e(a,Jt(.32*l,-.12*n*l,-.22*n),v),p=Pi(n*(.023+.019*l),.39*(v.y-a.y)+.009*l,h*.49);return{toe:a,wrist:g,elbow:p,lift:l,point:f}}}function Wv(s,t){const e=t==="rabbit",i=e?13240:t==="mouse"?3530:4180,n=xe(e?803:342),a=s.getAttribute("position"),r=s.getAttribute("normal"),o=s.getAttribute("uv"),c=new we,l=[],h=D(),d=D(),u=D(),f=D(),m=D();for(let v=0;v<i;v++){const g=Math.floor(a.count*n());h.fromBufferAttribute(a,g),d.fromBufferAttribute(r,g).normalize();const{y:p,z:x}=h,y=e&&x>.106,M=e&&p>.328;if(e?!y&&p<.052||p>.241&&p<.332&&x<-.113:p<.058||p>.159&&x<-.019)continue;const S=M?b(.329,.361,p):0,T=(.0027+Math.pow(n(),1.41)*.0069)*(e?y?1.4:1-.47*S:.59);if(u.set((n()-.5)*.48,M?1:y?.12:-.94,M?.039:.49+n()*.39),u.addScaledVector(d,-u.dot(d)).normalize(),m.crossVectors(u,d),m.lengthSq()<.6)continue;m.multiplyScalar((e?51e-5:28e-5)*(.27+.75*n())),h.addScaledVector(d,-T*.082),f.copy(h).addScaledVector(d,T*(.3+.38*n())).addScaledVector(u,T*.81);const _=o.getX(g),w=o.getY(g),A=c.add(h.x-m.x,h.y-m.y,h.z-m.z,_,w);c.add(h.x+m.x,h.y+m.y,h.z+m.z,_,w),c.add(f.x,f.y,f.z,_,w),c.faces.push(A,A+1,A+2);for(let E=0;E<3;E++)c.normals.push(d.x,d.y,d.z);l.push(g)}return{geometry:Ni([s,c.finish()]),anchors:l,points:a.count,base:s.index.count}}class Xv{end=D();velocity=D();start=D();aim=D();axis=D();pivot=D();last=D();direction=D();travel=D();rotation=new De;ready=!1;moving=!1;reset(){this.ready=!1}advance(t,e,i,n,a,r,o){const c=e.length(),l=this.axis.copy(e).divideScalar(c),h=this.velocity;(!this.ready||n<0||n>.16||this.start.distanceToSquared(t)>1.69)&&(this.ready=!0,this.moving=!1,this.start.copy(t),this.aim.copy(l),h.set(0,0,0),this.end.copy(t).add(e),n=0);const d=Math.max(1,Math.ceil(n*240-1e-7)),u=n/d,f=Math.exp(-a*1.11*u),m=Math.cos(r),v=Math.sin(r),g=this.travel.subVectors(t,this.start),p=this.end.sub(this.start);n>0&&(g.divideScalar(n),this.moving?h.sub(g):h.set(0,0,0),this.moving=!0);const x=this.pivot,y=this.direction;for(let M=1;M<=d;M++){const S=M/d,T=this.start,_=T.y+(t.y-T.y)*S;x.lerpVectors(this.aim,l,S).normalize(),this.last.copy(p),u>0&&(y.copy(x).multiplyScalar(c).sub(p),h.multiplyScalar(f).addScaledVector(i,u).addScaledVector(y,a*a*u),p.addScaledVector(h,u)),y.copy(p),y.lengthSq()<1e-15?y.copy(x):y.normalize();const w=y.dot(x);w<m&&(y.addScaledVector(x,-w),y.lengthSq()<1e-13?y.copy(x):y.setLength(v).addScaledVector(x,m));const A=(o-_)/c,E=y.y<A;if(E){const I=Math.min(A,1),N=Math.sqrt(1-I*I);y.y=0,y.lengthSq()<1e-13&&y.set(1,0,0),y.setLength(N),y.y=I}if(p.copy(y).multiplyScalar(c),u>0&&(h.subVectors(p,this.last).divideScalar(u),E)){const I=Math.exp(-38*u);h.x*=I,h.z*=I,h.y=Math.max(0,h.y)}}return n>0&&h.add(g),this.end.add(t),this.start.copy(t),this.aim.copy(l),this.rotation.setFromUnitVectors(l,y)}}function xu(s,t){s.uniforms.restPlane=t,s.vertexShader=`uniform float restPlane;
`+s.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
    float gap=transformed.y-restPlane;
    float contact=clamp(0.5-gap/.012,0.,1.);
    transformed.y=mix(transformed.y,restPlane,contact)+.006*contact*(1.-contact);`)}function yu(s,t,e){const i=Ii(t==="rabbit"?s.maps.rabbit:s.maps.rat,void 0,0,t==="rabbit"?12696753:t==="vole"?10001821:12631733),n=t==="vole"?.78:t==="mouse"?.57:.165;return i.onBeforeCompile=a=>{e&&xu(a,e),a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    float coatValue = dot(diffuseColor.rgb,vec3(.233,.699,.068));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(coatValue),${n});`)},i.customProgramCacheKey=()=>t+(e?"-held":""),i}const fa=1,Xs=2,zi=3,Sa=5,qs=7,Bs=9,yl=14,$r=9,wa=11,Ta=13,Zi=[[4,44,42],[7,28,57],[10,13,71],[17,7,81],[31,4,92],[43,4,97],[53,4,94],[64,4,87],[72,3,77],[78,3,59],[79,3,49],[75,2,35],[69,1,21],[60,1,3],[56,0,-11]].map(([s,t,e])=>D(s*.001,t*.001,e*.001)),Wn=[0];for(let s=1;s<Zi.length;s++)Wn.push(Wn[s-1]+Zi[s].distanceTo(Zi[s-1]));function qv(s,t,e){const i=D(),n=D();let a=1/0,r=0,o=0;for(let m=1;m<Zi.length;m++){i.subVectors(Zi[m],Zi[m-1]);const v=K(n.subVectors(s,Zi[m-1]).dot(i)/i.lengthSq()),g=n.addScaledVector(i,-v).lengthSq();g<a&&(a=g,o=m,r=v)}const c=nt(Wn[o-1],Wn[o],r);i.subVectors(Zi[o],Zi[o-1]).normalize(),n.subVectors(s,Zi[o-1]).addScaledVector(i,-r*(Wn[o]-Wn[o-1]));const l=D(i.z,0,-i.x).normalize(),h=n.dot(l),d=D().crossVectors(i,l),u=n.dot(d),f=b(0,.019,c);return t.lerp(D(t.dot(l),-t.dot(i),t.dot(d)),f).normalize(),s.lerp(D(.004+h,.044-c*(e?.26:1),.042+u),f),c}function Yv(s){const t=s.getAttribute("position"),e=s.getIndex(),i=Int32Array.from({length:t.count},(l,h)=>h),n=l=>{for(;i[l]!==l;)i[l]=i[i[l]],l=i[l];return l},a=(l,h)=>{i[n(l)]=n(h)},r=l=>t.getY(l)<.068,o=new Map;for(let l=0;l<t.count;l++){if(!r(l))continue;const h=t.getX(l)+","+t.getY(l)+","+t.getZ(l),d=o.get(h);d!==void 0?a(l,d):o.set(h,l)}for(let l=0;l<e.count;l+=3){const h=e.getX(l),d=e.getX(l+1),u=e.getX(l+2);r(h)&&r(d)&&r(u)&&(a(h,d),a(d,u))}const c=new Set;for(let l=0;l<t.count;l++)r(l)&&t.getZ(l)<-.121&&c.add(n(l));return Uint8Array.from(i,(l,h)=>Number(c.has(n(h))))}function $v(s,t){const e=t==="rabbit",i=e?.628:t==="vole"?.615:.487,n=e?s.meshes.rabbit.clone():s.meshes.rat.clone().translate(-.019,0,-.022);n.rotateY(Math.PI);const a=e?Yv(n):null,{geometry:r,anchors:o,points:c,base:l}=Wv(n,t),h=e?D(0,.19,-.054):D(0,.121,.002),d=Jt(e?.64:.11),u=D(i*(e?.91:t==="vole"?1.12:1),i,i*(e?.862:1)),f=new jt().getNormalMatrix(je(u.x,u.y,u.z).multiply(d)),m=L=>L.sub(h).applyMatrix4(d).multiply(u),v=(L,k,B)=>m(D(L,k,B)),g=e?v(0,.247,-.095):v(0,.164,-.013),p=e?v(0,.124,.025):v(0,.077,.008),x=m(Zi[0].clone()),y=Wn.at(-1)/5*i*(t==="vole"?.26:1),M=e?.095:.083*i,S=[],T=(L,k,B,W,Y,et,V)=>{S[L]={parent:k,root:B,end:W,spring:Y,limit:et,radius:V,swing:new Xv}},_=Ga[t]/2;T(0,-1,D(),D(0,-_*.89,-_*.62),e?22:27,.62,_*.14),T(fa,0,p,e?v(0,.05,.085):v(0,.035,.021),e?25:26,e?.57:.76,_*(e?.95:1.016)),T(Xs,0,g,e?v(0,.286,-.171):v(0,.208,-.054),e?23:28,e?.87:1.13,_*.48);for(let L=0;L<2;L++){const k=L?1:-1;T(zi+L,Xs,e?v(k*.026,.33,-.092):v(k*.016,.186,-.006),e?v(k*.066,.445,-.078):v(k*.021,.216,.004),e?21+L*2:45,e?.64:1.14,.0028),T(Sa+L,0,e?v(k*.026,.124,-.094):v(k*.024,.137,-.019),e?v(k*.029,.014,-.136):v(k*.024,.134,-.049),e?18+L:24,e?.67:1.26,e?.007:.0026),T(qs+L,fa,e?v(k*.057,.108,-.013):v(k*.028,.035,.003),e?v(k*.055,.022,.042):v(k*.032,.008,-.028),e?21+L:23+L,e?.54:1.24,e?.016:.0052),e&&(T($r+L,qs+L,v(k*.055,.022,.042),v(k*.056,.008,-.091),20+L*2,.53,.0056),T(wa+L,Sa+L,v(k*.026,.04,-.101),v(k*.026,.012,-.14),27+L,.485,.0044),T(Ta+L,zi+L,v(k*.053,.392,-.081),v(k*.066,.445,-.078),28+L*2,.416,.0017))}if(!e)for(let L=0;L<5;L++){const k=x.clone().add(D(0,-y*L,0));T(Bs+L,L?Bs+L-1:fa,k,k.clone().add(D(0,-y,0)),t==="vole"?43:27-L*1.3,.94,.0018)}const w=r.getAttribute("position"),A=r.getAttribute("normal"),E=[];for(let L=0;L<w.count;L++){const k=D().fromBufferAttribute(w,L),B=D().fromBufferAttribute(A,L);if(L>=c){m(k),B.applyNormalMatrix(f),A.setXYZ(L,B.x,B.y,B.z),w.setXYZ(L,k.x,k.y,k.z),E.push(E[o[Math.floor((L-c)/3)]]);continue}const{x:W,y:Y,z:et}=k,V=W>0?1:0,tt=[],dt=!e&&Y<.056&&(et>.044+.47*(Y-.044)||W>.05)?qv(k,B,t==="vole"):0,ut=b(0,.018,dt);if(ut){const rt=K(dt/Wn.at(-1)*5-.49,0,4),ot=Math.floor(rt);tt[fa]=1-ut,tt[Bs+ot]=(1-rt+ot)*ut,ot<4&&(tt[Bs+ot+1]=(rt-ot)*ut)}else{const rt=a?nt(a[L],b(.06,.039,Math.abs(W)-.09*Y)*b(-.051,-.081,et),b(.045,.068,Y)):0,ot=e?b(.16,.086,Y)*rt:b(.149,.135,Y)*b(.115,.127,Y)*b(-.023,-.037,et),pt=(1-ot)*(e?b(.116,.034,Y)*b(.11,.051,et)*b(.004,.038,Math.abs(W)):b(.045,.013,Y)),ct=(1-ot-pt)*(e?Math.max(b(.112,.076,Y),b(.182,.081,Y+.5*(-et-.03))):b(.107,.047,Y)),Et=e?b(.222,.276,Y):b(.149,.181,Y),Pt=Et*(e?b(.312,.365,Y):b(.19,.218,Y)*b(-.016,0,et)),Lt=e?ot*b(.041,.018,Y)*b(-.088,-.122,et):0,Dt=e?pt*b(.076,.016,Y)*b(.053,-.019,et):0;tt[Sa+V]=ot-Lt,tt[qs+V]=pt-Dt,e&&(tt[wa+V]=Lt,tt[$r+V]=Dt),tt[Xs]=Et-Pt;const zt=e?Pt*b(.373,.423,Y):0;if(e&&Pt>0&&Y<.373){const Vt=nt(b(-.012,.012,W),V,b(.353,.373,Y));tt[zi]=Pt*(1-Vt),tt[zi+1]=Pt*Vt}else tt[zi+V]=Pt-zt;e&&(tt[Ta+V]=zt),tt[fa]=ct,tt[0]=Math.max(0,1-ot-pt-ct-Et)}m(k),B.applyNormalMatrix(f),A.setXYZ(L,B.x,B.y,B.z),w.setXYZ(L,k.x,k.y,k.z),E.push(tt)}const I=new zl(-1),N=yu(s,t,I),z=new ps(r,N,yl+1,(L,k,B,W)=>E[W]),R=new kl({depthPacking:3201});R.onBeforeCompile=L=>xu(L,I),R.customProgramCacheKey=()=>"held-depth",z.mesh.customDepthMaterial=R;const F=r.getAttribute("skinIndex"),G=r.getAttribute("skinWeight");if(!e)for(let L=0;L<G.count;L++){if(G.getW(L)>1e-6)throw Error("No free mouth influence");F.setW(L,yl)}!e&&G instanceof Be&&G.setUsage(35048),!e&&w instanceof Be&&w.setUsage(35048);const O=e?-.143:x.y-5*y;return{rig:z,base:l,plane:I,weights:G,original:G.array.slice(),points:w,bind:w.array.slice(),links:S,up:M,end:O,tailRoot:x}}class Cr{constructor(t,e){this.kind=e,this.model=$v(t,e),this.mesh=this.model.rig.mesh,this.pose=this.model.links.map(()=>new Gt),this.mesh.visible=!1}kind;model;mesh;pressure=0;pose;force=D();orientation=new De;axis=D();root=D();end=D();rest=D();lastRoot=D();correction=new De;previous=0;detail(t,e){if(!this.mesh.visible)return;const n=t.position.distanceTo(this.mesh.position)*Math.tan(t.fov*Math.PI/360)<(this.kind==="rabbit"?1.68:.86)*(e?.43:1);this.mesh.geometry.setDrawRange(0,n?1/0:this.model.base)}reset(){for(const t of this.model.links)t.swing.reset();this.pressure=0}swallow(t,e,i){if(this.kind==="rabbit")return;const{bind:n,points:a,weights:r,original:o,rig:c,tailRoot:l}=this.model;if(t>0&&c.set(yl,new Gt().makeScale(.012,.012,.012).setPosition(i)),t===this.previous)return;this.previous=t;const h=b(.01,.24,t);for(let d=0;d<a.count;d++){const u=n[3*d],f=n[3*d+1],m=n[3*d+2],v=t===0?0:t===1?1:b(e-.021,e+.006,f),g=h*b(e-.065,e+.004,f),p=b(l.y*.73,l.y-.008,f);a.setXYZ(d,nt(u,l.x*p,.61*g),f,nt(m,l.z*p,.49*g));const x=1-v;r.setXYZW(d,x*o[d*4],x*o[d*4+1],x*o[d*4+2],v)}r.needsUpdate=a.needsUpdate=!0}update(t,e){const{point:i,heading:n,bill:a,airborne:r,velocity:o,floor:c,eaten:l,inside:h,tug:d}=t,{links:u,rig:f,up:m,end:v,tailRoot:g}=this.model,p=this.kind==="rabbit",x=t.removed??0;if((!this.mesh.visible||this.lastRoot.distanceToSquared(i)>1.69||e<0||e>.16)&&(this.reset(),this.pressure=r,e=0),this.mesh.visible=p||l<1,!this.mesh.visible)return;this.lastRoot.copy(i),this.mesh.position.copy(i),this.model.plane.value=c-i.y-.0023,this.pressure=nt(this.pressure,r,1-Math.exp(-e*14));const y=this.pressure,M=Ga[this.kind]/2,S=.5*1.208*.86*Math.PI*M*M/Ge[this.kind].mass;this.force.copy(o).multiplyScalar(-Math.min(1.52,S*o.length())*y),this.force.y-=9.81;const T=nt(-1.573+(p?-.119:.155)*y,.139+.412*b(.08,.53,l),a),_=-n+nt(1.04-(p?1.03:.91)*y,.13,a),w=nt(p?-1.43:-1.24,p?-.047:-.24,Math.max(y,a));this.orientation.setFromEuler(new Ai(T,_,0,"YXZ")).multiply(new De().setFromAxisAngle(this.axis.set(0,1,0),w));const A=g.y*.76,E=p?.037:l<.605?nt(m+.006,A,l/.605):nt(A,v-.023,(l-.605)/.395),I=p?0:b(A*.79,g.y-.012,E),N=this.rest.set(g.x*I*a,nt(M*(p?-.19:.19)*y,E,a),nt(M*(p?.574:.63)*y,g.z*I,a)),z=p?0:b(0,.8,l),R=(1-y)*(1-a),F=1-x*(p?.36:.46),G=i.y+(c-i.y)/F;for(let L=0;L<u.length;L++){const k=u[L],{parent:B,root:W,end:Y,spring:et,limit:V,swing:tt}=k,dt=L?W:N,ut=this.pose[L];L?(this.root.copy(W).applyMatrix4(this.pose[B]),this.correction.setFromRotationMatrix(this.pose[B])):(this.root.set(0,0,0),this.correction.copy(this.orientation));let rt=0;p&&L===Xs&&(this.root.y-=.023*y),L===Xs&&(rt=nt(-.07-(p?.09:.39)*y,.63,a)+.22*d),(L===zi||L===zi+1)&&(rt=p?1.91+.12*(L-zi)+.434*y:0),L>=Sa&&L<qs&&(rt=p?-.16+.49*y+.12*(L-Sa):-.43),L>=qs&&L<Bs&&(rt=p?.022+.102*y+.053*(L-qs):-.48),p&&L>=$r&&L<wa&&(rt=-.134-.689*y+.104*(L-$r)),p&&L>=wa&&L<Ta&&(rt=-.196-.319*y+.12*(L-wa)),p&&L>=Ta&&(rt=.124*y+.06*(L-Ta)),rt&&this.correction.multiply(new De().setFromAxisAngle(this.axis.set(1,0,0),rt)),p&&(L===zi||L===zi+1)&&this.correction.multiply(new De().setFromAxisAngle(this.axis.set(0,0,1),(L===zi?1:-1)*.416*y)),this.axis.subVectors(Y,W).applyQuaternion(this.correction),this.end.copy(this.root).add(i);const ot=p||L<Bs?z:b(W.y+.034,W.y-.003,E),pt=Math.max(L===Xs?a:L===0?Math.max(z,a*.83):ot,R*(L===0?.87:L<zi?.56:.22)),ct=tt.advance(this.end,this.axis,this.force,e,et+pt*52,V*(1-.87*pt),G+k.radius);this.correction.premultiply(ct),ut.makeRotationFromQuaternion(this.correction),this.end.copy(dt).applyMatrix4(ut),ut.setPosition(this.root.sub(this.end))}const O=x?je(1+.042*x,F,1):null;for(let L=0;L<u.length;L++)f.set(L,O?this.pose[L].premultiply(O):this.pose[L]);this.swallow(l,E,this.end.copy(h).sub(i))}}function Kv(s,t){const e=new ze,i=xe(54951);e.position.copy(t);const n=new we,a=new we;for(let r=0;r<2140;r++){const o=i()*Wt,c=r%13===0,l=Math.sqrt(i())*.372,h=(.36+i()*.7)*(i()<.5?1:-1),d=-.088+i()*.017+.091*Math.pow(l/.375,2.74),u=.051+i()*.168,f=(c?.0059:.00181)*(.36+.75*i()),m=(i()-.47)*.058,v=o+i()*.94-.47,g=c?[.63,.392,.19]:[1.28,1.006,.624],p=(.23+i()*.84)*(.69+Math.min(.34,l));for(let x=0;x<=6;x++){const y=x/6,M=y-.5,S=o+M*h,T=l*Math.sin(S)+Math.cos(v)*u*M,_=l*Math.cos(S)-Math.sin(v)*u*M,w=f*(1-.92*y*y)*(.89+.28*Math.sin(x*.69+o*8)),A=d+m*M+Math.sin(y*Math.PI*1.5)*.007;for(const E of[-1,1]){const I=n.add(T+w*E*Math.sin(S),A+w*(.32+.47*Math.sin(y*5+o))*E,_+w*E*Math.cos(S),.64*y+o*.053,.42+l+E*(c?.0082:.0029));n.col.push(...g.map(N=>N*p*(.83+.17*E))),E>0&&x&&n.quad(I-3,I-2,I,I-1)}}}e.add(de(n.finish(),new He({map:s.maps.cedar,roughness:.97,vertexColors:!0,side:2})));for(let r=0;r<39;r++){const o=i()*Wt,c=.125+.22*i(),l=-.064+.095*(c/.36)**2.75,h=o+i()-.5,d=.041+i()*.086,u=r%4,f=.44+i()*.86;for(let m=0;m<=9;m++){const v=m/9,g=d*.119*(.15+.85*Math.sin(v*Math.PI)**.51);for(const p of[-1,1]){const x=c*Math.sin(o)+Math.cos(h)*d*(v-.5),y=c*Math.cos(o)-Math.sin(h)*d*(v-.5),M=a.add(x+p*g*Math.sin(h),l+.011*Math.sin(v*Math.PI)+.01*g*p,y+p*g*Math.cos(h),(u+.5+.48*p)/4,nt(.52,.747,v));a.col.push(f,f*.96,f*.89),p>0&&m&&a.quad(M-3,M-2,M,M-1)}}}return e.add(de(a.finish(),new He({map:s.maps.feathers,alphaTest:.44,vertexColors:!0,side:2,roughness:.93}))),e}class Zv{pieces=[];still=D();point=D();constructor(t,e){for(let i=0;i<3;i++){const n=new Cr(e,"vole");this.pieces.push(n),t.add(n.mesh)}}detail(t,e){for(const i of this.pieces)i.detail(t,e)}update(t,e,i,n,a){const r=t.mealProgress,o=t.serving>0&&!t.servingPrey&&e,c=Math.min(t.cache,this.pieces.length-1);for(const[l,h]of this.pieces.entries()){const d=l===c&&o;if(!i||!d&&l>=n){h.mesh.visible=!1;continue}const u=ds(l),f=this.point.copy(ce(u)),m=d?b(.385,.537,r):0;d&&f.lerp(d.beak,m);const v=.46-.24*l+(l===1?Math.PI:0);h.update({point:f,heading:v,bill:m,inside:d?d.inside:f,airborne:0,velocity:this.still,eaten:d?b(.523,.782,r):0,tug:0,removed:.17*(1-m),floor:u.y-.017},a)}}}function xa(s,t,e,i,n){const a=e.clone().sub(t).normalize(),r=D(a.z,0,-a.x).normalize().applyAxisAngle(a,n).multiplyScalar(i),o=s.add(t.x-r.x,t.y-r.y,t.z-r.z,0,1);s.add(t.x+r.x,t.y+r.y,t.z+r.z,1,1),s.add(e.x+r.x,e.y+r.y,e.z+r.z,1,0),s.add(e.x-r.x,e.y-r.y,e.z-r.z,0,0),s.quad(o,o+1,o+2,o+3)}function jv(s,t){const e=xe(s),i=[],n=new we,a=(e()-.5)*.047,r=.66+e()*.78;i.push(Se([D(0,-.02,0),D(0,.09,0),D(a*.22,.42),D(a,.98,0)],.014,.0018,9));for(let o=0;o<128;o++){const c=o*2.4+e()*.57,l=.085+.905*o/128;if(t&&l>.49&&l<.65)continue;const h=Math.cos(c),d=Math.sin(c),u=!t&&l>.054+e()*.33,f=Math.pow(1-l,.65)*r*(u?.125+.116*e():.027+.125*e()),m=D(l*a,l,0),v=m.clone().add(D(h*f,f*(l*.62-.54+e()*.25),d*f)),g=m.clone().lerp(v,.59);if(g.y-=f*.12,i.push(Se([m,g,v],.0014+f*.011,35e-5,4,1,.12)),!u)continue;const p=v.clone().add(D(h*.021,.009,d*.021)),x=4+Math.floor(e()*5);for(let y=0;y<x;y++){const M=y%2===0?1:-1,S=.14+y/x*.8,T=m.clone().lerp(p,S);T.y-=Math.sin(S*Math.PI)*f*.12;const _=(.04+e()*.044)*(.078+Math.pow(1-l,.53))*(1-S*.36),w=c+M*(.47+.32*e()),A=e()*.8-.54+l*.22,E=T.clone().add(D(Math.cos(w)*_,_*A,Math.sin(w)*_));xa(n,T,E,_*.5,M*(.3+e()*.92)),y<3&&xa(n,T,E,_*.44,-M*(.5+e()*.51))}xa(n,g,p,.032*(1.1-l),.3),xa(n,g,p,.04*(1.1-l),-1.03)}return{trunk:Ni(i),leaves:t?null:n.finish()}}function Jv(s,t,e){const i=xe(e),n=t==="aspen",a=s.tips[t],r=new we,o=D(),c=D(),l=D();for(let u=0;u<a.length;u+=4){const f=a[u],m=a[u+1],v=a[u+2],g=a[u+3],p=Math.atan2(v-(n?.196*m:0),f),x=i()<g*.53?3:n&&i()<.38?1:2;for(let y=0;y<x;y++){const M=p+i()*2.4-1.2,S=(n?.058:.064)*(.6+.68*i())*(.91+.34*g),T=n?i()*1.78-.91:.05+i()*.76-.32*(1-m);o.set(Math.cos(M),T,Math.sin(M)).normalize(),c.set(f,m,v).addScaledVector(o,-.46*S),l.copy(c).addScaledVector(o,S),xa(r,c,l,S*(n?.29:.496),y*1.46+i()-.57)}}const h=s.meshes[t].clone();if(n)return{trunk:Ni([h,s.meshes.bole.clone()]),leaves:r.finish()};const d=Se([D(0,-.02),D(0,.04),D(.001,.118,.001),D(0,.26)],.011,.0039,8);return{trunk:Ni([h,d]),leaves:r.finish()}}function Qv(s){return s.live?s.height<11.6&&(s.seed%13===3||Gi(s.x,s.z)<15&&s.seed%4!==1)?7:s.height<15.1&&s.seed%9<4?6:s.seed%5:5}function tx(s,t,e,i,n=!1){const a=new ka,r=new Zs(16776172,1.8);r.position.set(-3,5,2),a.add(new Qr(14018558,9273182,2.4),r,de(t.trunk,e)),t.leaves&&a.add(de(t.leaves,i));const o=n?.53:.32,c=new ta(-o,o,.53,-.53,.05,6);c.position.set(0,.5,2);const l=new Ei(n?640:384,640,{generateMipmaps:!0,minFilter:1008,samples:4}),h=s.getRenderTarget();return s.setRenderTarget(l),s.setClearColor(0,0),s.render(a,c),s.setRenderTarget(h),l}function qo(s,t,e){const i=s.onBeforeCompile.bind(s);s.customProgramCacheKey=()=>"canopy-"+e,s.onBeforeCompile=(n,a)=>{i(n,a);const r=n;r.uniforms.wind=t.wind,r.uniforms.seconds=t.seconds,r.uniforms.traveler={value:t.disturbance.value[0]};const o=`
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
  `)}}class ex{stands=[];x=1e3;z=0;constructor(t,e,i,n){const a=Ii(i.maps.bark,i.maps["bark-n"],.42,12367791),r=new Gn({map:i.maps.bark,color:11644328}),o=new Gn({map:i.maps.fir,alphaTest:.24,color:8426617,side:2}),c=new Gn({map:i.maps.spruce,side:2,color:12371897,alphaTest:.22}),l=new Gn({map:i.maps.aspen,side:2,color:12170898,alphaTest:.45});qo(r,n,"stem");for(const m of[o,c,l])qo(m,n,"tips");const h=xe(617),d=js.slice();for(let m=0;m<7200;m++){const v=h()*Wt,g=192+h()*318,p=Math.sin(v)*g,x=Math.cos(v)*g;Math.max(Math.abs(p),Math.abs(x))<228||d.push({x:p,z:x,y:Fi(p,x)-.58,height:5+h()*18,seed:m*23,radius:.13,live:!0})}const u=Array.from({length:8},()=>[]);for(const m of d)u[Qv(m)].push(m);for(let m=0;m<8;m++){const v=u[m],g=m===7?l:m===6?c:o,p=m<6?jv(651+m*211,m===5):Jv(i,m===7?"aspen":"spruce",m*213),x=tx(e,p,a,g,m===7),y=new Gn({map:x.texture,side:2,alphaTest:.38,color:12960696});y.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <beginnormal_vertex>",`
       vec3 offset=cameraPosition-instanceMatrix[3].xyz;
       vec3 objectNormal=normalize(vec3(offset.x,length(offset.xz)*.61,offset.z));
      `).replace("#include <begin_vertex>",`
        vec3 transformed=vec3(position.x*objectNormal.z,position.y,-position.x*objectNormal.x);
      `)},qo(y,n,"far");const M=new Gs(new An(m===7?1.15:.72,1.06).translate(0,.5,0),y,v.length),S=new Gs(p.trunk,r,175),T=p.leaves?new Gs(p.leaves,g,175):null;for(const _ of[S,M,T])_&&(_.frustumCulled=!1,_!==M&&(_.receiveShadow=_.castShadow=!0),t.add(_),_.layers.enable(1));this.stands.push({near:S,needles:T,far:M,trees:v,map:x})}const f=[];for(let m=0;m<97;m++){const v=h()*Wt,g=12+h()*161,p=Math.sin(v)*g,x=Math.cos(v)*g;Fi(p,x)<.17||f.push(Da({x:p,y:Ie(p,x)-.055,z:x},h()*Wt,.45+h()*.88))}t.add(Hr(i.meshes.stump,Ii(i.maps.stump),f)),this.update(Ft),this.perches(t,i,a)}update(t){if(Math.abs(t.x-this.x)+Math.abs(t.z-this.z)<3.5)return;this.x=t.x,this.z=t.z;const e=new Gt,i=D();for(const n of this.stands){let a=0,r=0;for(const o of n.trees){const c=(t.x-o.x)**2+(t.z-o.z)**2,l=c<47**2&&a<n.near.instanceMatrix.count,h=o.height*(.63+o.seed%82*.0099);i.set(h,o.height,h),l&&(e.makeRotationY(o.seed).scale(i).setPosition(o.x,o.y,o.z),n.near.setMatrixAt(a,e),n.needles?.setMatrixAt(a,e),a++),(!l||c>25**2)&&(e.identity().scale(i).setPosition(o.x,o.y,o.z),n.far.setMatrixAt(r++,e))}for(const o of[n.near,n.needles,n.far])o&&(o.count=o===n.far?r:a,o.instanceMatrix.needsUpdate=!0)}}perches(t,e,i){const n=Ii(e.maps.branch,e.maps["branch-n"],.94),a=xe(36),r=[],o=Ii(e.maps.cedar),c=[];for(const l of re){const h=new ze;h.position.set(l.x,l.y,l.z),h.rotation.y=-l.angle;const d=Ie(l.x,l.z)-l.y-.25;if(l.kind==="post"){const f=de(new fs(.243,-d,.243),o);f.position.y=d/2,h.add(f);const m=a()-.5;for(const v of[-2,-1,1,2]){const g=v*3.25,p=l.x+g*Math.cos(l.angle),x=l.z+g*Math.sin(l.angle),y=1.1+a()*.47;c.push(Da({x:p,y:Ie(p,x)+y*.44,z:x},m*.29,.115,y,.12))}}else{const u=de(e.meshes.branch,n);u.scale.set(1.08,.74,1.26),u.position.set(-.28,-.117,.022),h.add(u);const f=l.kind==="nest",{w:m,height:v,bottom:g,trunk:p,geometry:x}=vu(l);h.add(de(x,i));for(let y=0;y<9;y++){const M=y*2.4,S=D(-1.43+Math.sin(M)*1.28,g,Math.cos(M)*1.3);h.add(de(Se([p[1],S],m*.51,m*.12,7),i))}for(let y=0;y<14;y++){const M=y*2.41+1.41,S=a()*v*.91,T=(.8+a()*.86)*(f?1.44:1),_=Math.sin(M)*T,w=Math.cos(M)*T;if(_>0&&S<2)continue;const A=D(-1.45,S,-.1),E=A.clone().add(D(_,T*(.14+a()*.77),w)),I=A.clone().lerp(E,.6);I.y-=.17,h.add(de(Se([A,I,E],.056+a()*.037,.013,7),i));for(let N=0;N<6;N++){const z=I.clone().lerp(E,N/6),R=z.clone().add(D(a()-.52,a()*.6,a()-.49));h.add(de(Se([z,R],.013,.0019,4),i))}}if(f){const y=[],M=ce(hi).sub(ce(l));for(const A of[-1,1]){const E=[D(-1.39,-.33,A*.05),D(-.995,-.16,A*.24),D(-.755,-.044,A*.29),D(-.49,-.065,A*.26)];y.push(Se(E,.072,.023,8))}const S=ce(dl).sub(ce(l));S.y-=.035,y.push(Se([D(-1.45,.204,.043),D(-1.565,.414,.344),S.clone().add(D(-.114,.006,.018)),S,S.clone().add(D(.132,-.008,-.052)),S.clone().add(D(.227,.041,-.104))],.064,.014,9));for(const A of Gr){const E=Math.sign(A.z),I=ce(A).sub(ce(l));I.y-=.032;const N=D(.124,0,.055*E),z=I.clone().sub(N),R=I.clone().add(N);y.push(Se([D(-.87,-.124,0),D(-.55,-.059,E*.318),z,I,R,R.clone().add(D(.137,.041,.077*E))],.059,.016,9),Se([z,z.clone().add(D(-.026,.053,E*.118)),z.clone().add(D(-.052,.101,E*.167))],.009,.0019,5))}for(const[A,E]of io.entries())for(const[I,N]of E.entries()){const z=ce(N).sub(ce(l));z.y-=.036;const R=D(-1.42,z.y-(I?.69:.41),-.1),F=A?D(I?.138:.101,.001,I?-.049:-.023):D(.083,.001,-.133),G=z.clone().sub(F),O=z.clone().add(F),L=O.clone().addScaledVector(F,.55);L.y+=I?.025:-.019;const k=R.clone().lerp(G,.66);if(k.y-=I?.102:.035,y.push(Se([R,k,G,z,O,L],I?.078:.069,.014,10)),!I){const B=z.clone().add(D(-.042,.038,.024)),W=B.clone().add(D(.101,-.002,-.025));y.push(Se([B,W,W.clone().add(D(.037,.012,-.016))],.0048,.0024,5)),y.push(Se([W,W.clone().add(D(.019,.023,.019))],.0034,.0017,5))}if(I){const B=k.clone().add(D(-.17,.38,-.31));y.push(Se([k,B,B.clone().add(D(.058,.21,-.16))],.021,.006,6))}}for(let A=0;A<435;A++){const E=a()*Wt,I=D(Math.sin(E),0,Math.cos(E)),N=D(Math.cos(E),0,-Math.sin(E)),z=.113+a()*.223,R=.119+a()*.179,F=M.clone().addScaledVector(I,z);F.y-=.149+a()*.106-(z-.15)*.36;const G=a()*.06-.026,O=F.clone().addScaledVector(N,-R).addScaledVector(I,a()*.09-.034),L=F.clone().addScaledVector(N,R).addScaledVector(I,a()*.037);O.y+=G+.084*(z-.15),L.y-=G-.019;const k=.0026+a()**2*.01;y.push(Se([O,F,L],k,k*.44,5))}for(let A=0;A<325;A++){const E=A*2.39,I=.146+a()*.269,N=a()*.36+.16,z=M.y+(I-.226)*.53-.067-a()*.082,R=L=>D(M.x+Math.sin(E+L)*I,z+a()*.027,M.z+Math.cos(E+L)*I*.91),F=R(-N),G=R(0),O=R(N);G.y-=.018,y.push(Se([F,G,O],.0029+a()**2*.01,.0012,6))}h.add(de(Ni(y),i));const T=new Jn(1,38,17),_=T.getAttribute("position");for(let A=0;A<_.count;A++){const E=_.getX(A),I=_.getZ(A),N=a()*.108+.935;_.setXYZ(A,E*N,_.getY(A)*N+.29*(E*E+I*I),I*N)}T.computeVertexNormals();const w=de(T,Ii(e.maps.soil,void 0,.5,7828850));w.scale.set(.292,.044,.249),w.position.copy(ce(hi).sub(ce(l))),w.position.y-=.117,h.add(w,Kv(e,M))}}h.updateMatrixWorld();for(const u of[...h.children])u instanceof Fe&&u.material===i&&(r.push(u.geometry.applyMatrix4(u.matrixWorld)),h.remove(u));t.add(h)}for(const l of tu){const h=(m,v,g=0)=>D(l.x+m*Math.cos(l.angle)-g*Math.sin(l.angle),l.y+v,l.z+m*Math.sin(l.angle)+g*Math.cos(l.angle)),d=h(-.83,-.18,.035),u=h(.71,.067,.02);r.push(Se([h(-1.51,-.31),d,h(-.23,-.098),h(.19,-.079),u,h(.95,.126,-.075)],.155,.024,14));const f=h(-.31,.169,.27);r.push(Se([d,f,h(-.092,.275,.48)],.06,.009,8));for(let m=0;m<5;m++){const v=u.clone().lerp(d,a()*.2);r.push(Se([v,h(.74+a()*.39,.17+a()*.42,a()-.5)],.012,.002,5))}}t.add(de(Ni(r),i),Hr(new fs,o,c,!0))}}function _u(){const s=new we,t=40;for(let e=0;e<=11;e++)for(let i=0;i<=t;i++){const n=i*2*Math.PI/t,a=Math.max(.001,e/11),r=a*Math.cos(n),o=a*Math.sin(n),c=.0057*(1-a*a)+29e-5,l=s.add(.0136*r,.01295*o,c,r,o);e&&i&&s.quad(l-t-2,l-1,l,l-t-1)}return s.finish()}const bu=`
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
`,Mu=`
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
`;function ix(s,t){const e=new ui({uniforms:{...s,blink:t,radius:{value:.696},hatch:{value:1}},vertexShader:bu,fragmentShader:Mu}),i=new Fe(_u(),e);return i.scale.set(209,198,227),i.position.z=.416,i}class Su{group=new ze;blink={value:0};radius={value:.48};constructor(t,e){const i=_u(),n=new ui({uniforms:{...t,blink:this.blink,radius:this.radius,hatch:{value:0}},vertexShader:bu,fragmentShader:Mu});for(const a of[-1,1]){const r=new Fe(i,n);a<0?r.position.set(.00364,.4435,.11355):r.position.set(.0673,.44225,.11208),r.rotation.y=a*.272,r.applyMatrix4(e),this.group.add(r)}}update(t,e){this.radius.value=K(.435+.313*t,.43,.78),this.blink.value=e}}function Wh(s,t){const e=$t(s);return Math.abs(e)>Math.PI-.32&&e*t<0&&Math.abs(t)>.3?e-Math.sign(e)*Math.PI*2:e}class Ua{velocity=0;reset(){this.velocity=0}update(t,e,i,n,a){const r=Math.ceil(a*120);for(let o=0;o<r;o++){const c=a/r,l=Math.exp(-i*c),h=t-e,d=this.velocity+i*h,u=e+(h+d*c)*l;this.velocity=K((this.velocity-d*i*c)*l,-n,n),t+=K(u-t,-n*c,n*c)}return t}}class wu{bearing=0;gaze=0;shift=0;dip=0;left={bearing:0,lift:0};right={bearing:0,lift:0};pivot=null;sight=new Ua;reset(t,e){this.bearing=this.left.bearing=this.right.bearing=$t(t),this.gaze=e,this.sight.reset(),this.left.lift=this.right.lift=this.shift=this.dip=0,this.pivot=null}update(t,e,i){const n=Math.ceil(i*120);for(let a=0;a<n;a++)this.advance(t,e,i/n)}advance(t,e,i){const n=this.bearing;if(!this.pivot){const o=Wh((e??t)-this.bearing,this.gaze),c=e!==void 0;if(Math.abs(o)>(c?.045:1.34)){const l=Math.sign(o)*Math.min(.82,Math.abs(o)-(c?0:.53));this.pivot={from:this.bearing,arc:l,elapsed:0,duration:.26+.17*Math.abs(l)-.11*b(1.45,2.4,Math.abs(o))}}}if(this.pivot){const o=this.pivot;o.elapsed+=i;const c=K(o.elapsed/o.duration),l=Math.sign(o.arc),h=l>0?this.right:this.left,d=l>0?this.left:this.right,u=b(.08,.47,c),f=b(.53,.92,c),m=b(0,.6,Math.abs(o.arc)),v=.008+.016*m;h.bearing=$t(o.from+o.arc*u),d.bearing=$t(o.from+o.arc*f),h.lift=v*4*u*(1-u),d.lift=v*4*f*(1-f),this.bearing=$t(o.from+o.arc*b(.03,.97,c));const g=b(0,.18,c)-2*b(.33,.67,c)+b(.82,1,c);this.shift=-l*g*(.005+.009*m),this.dip=(.003+.003*m)*Math.sin(2*Math.PI*c)**2,c===1&&(this.pivot=null)}const a=this.gaze-$t(this.bearing-n),r=K(Wh(t-this.bearing,a),-2.04,2.04);this.gaze=K(this.sight.update(a,r,32,8.15,i),-2.04,2.04)}}const Tu=[[.409,.162],[.457,.158],[.505,.145],[.552,.133],[.592,.11],[.632,.075],[.658,.033],[.677,-.016],[.653,-.073],[.605,-.132]],jl=s=>[.309+s*.119/9,-.092-.048*s/9],nx=Tu.map(([s,t],e)=>{const[i,n]=jl(e),a=Math.hypot(s-i,t-n);return{x:(s-i)/a,z:(t-n)/a}});function Xh(s,t=!1,e=!1){const i=[],n=[],a=new we,r=xe(s<0?7892:201),o=(l,h)=>{const d=K((h+.167)/.33);return .027-.026*d+.037*Math.sin(d*Math.PI)-.012*b(.45,.67,l)};function c(l,h,d,u,f,m=0,v=0,g=-1){const p=Math.floor(r()*4),x=h[0]-l[0],y=h[1]-l[1],M=Math.hypot(x,y),S=u<2?17:8,T=u<2?6:4,_=(.83+.46*r())*(u===3?1.49:u===2?1.23:1.11),w=(r()-.5)*.004+v;for(let A=0;A<=S;A++){const E=Math.sin(.5*Math.PI*A/S),I=Math.sin(E*Math.PI),N=Math.sqrt(Math.max(9e-4,1-K((E-(u<2?.852:.753))/(u<2?.148:.247))**2))*nt(.38,1,b(0,.34,E)),z=m*I;for(let R=0;R<=T;R++){const F=2*R/T-1,G=F*d*N*(F>0&&u===0?.72:1),O=l[0]+x*E+(G+z)*y/M,L=l[1]+y*E-(G+z)*x/M,k=t?.029-.036*b(.095,.37,L):o(O,L),B=u===3?-.017*(1-b(0,.31,E))+.003*I:0,Y=(g===-2?-.064*(1-b(0,.94,E)):0)+k+f+w*E+d*(.135*(1-F*F)+F*.085)*N+.0028*I+B,et=a.add(s*O,Y,L,(p+.014+.972*R/T)*.25,(u+.006+.986*E)*.25);i.push(g),n.push(b(.075,1,E));const V=nt(u===3?.86:.46,1.15,b(.04,.88,E))*(1-.185*F*F);a.col.push(...[1.03,.97,.94].map(tt=>tt*_*V)),A&&R&&a.quad(et-T-2,et-T-1,et,et-1,s>0)}}}if(t)for(let l=0;l<12;l++){const h=(l-5.5)/5.5;c([h*.037,.092],[h*.107,.362-h*h*.043],.023,1,.012*(1-h*h),h*.009,0,l)}else{for(let l=0;l<21;l++){const h=l/20,d=.039+h*.453,u=Math.min(-.115,-.124-.042*b(.12,.361,d))+.034*b(.386,.5,d);c([d,u],[d+.032,.092+.04*(1-h)],.036,1,-.008,.008)}for(let l=0;l<14;l++){const h=l/13,d=.056+.266*h,u=-.076+.018*Math.sin(h*Math.PI)-.043*h*h;c([d,u],[d+.012+.047*h,.167+.021*Math.sin(h*Math.PI)],.028,1,.001,-.004,-.001)}for(let l=0;l<10;l++){const h=l/9;c(jl(l),Tu[l],.034+.004*Math.sin(h*3.14),0,.001+.004*h,.005+.012*h,-.008*h,l)}for(let l=0;l<3;l++){const h=21+l*3;for(let d=0;d<=h;d++){const u=d/h,f=.042+.36*u,m=-.104-.071*b(.1,.385,f),v=.024*Math.sin(Math.PI*u),g=[.222,.157,.11][l],p=b(.58,1,u),x=m+v+r()*.011,y=f+p*(.16-l*.035)+.013,M=x+g*(1-p*.64+r()*.048);c([f,x],[y,M],.023+.008*p,l===0?2:3,.008+l*.0045,.004)}}for(let l=0;l<9;l++){const h=.022+l*.013;c([h,-.089-l*.004],[h+.055,.069+.032*r()],.018+r()*.007,3,.026-.001*l,-.024,-.002*l)}if(e)for(let l=0;l<14;l++){const h=Math.sin(l*Math.PI/13),d=-.119+l*.012,u=.114+.039*h+.018*r();c([.037+h*.012,d],[u,d+.065+r()*.027],.0137,3,-.009-.004*r(),-.009,0,-2)}for(let l=0;l<4;l++)c([.305+.015*l,-.14],[.419+l*.017,-.096-.013*l],.021,2,.021,-.009,.001*l,10)}return{g:a.finish(),slot:i,bendWeight:n}}class Jl{group=new ze;pair=[];tail;constructor(t,e={value:0},i=!1){const n=new He({map:t.maps.feathers,roughness:.89,alphaTest:.4,side:2,vertexColors:!0});n.onBeforeCompile=r=>{r.uniforms.plumageWet=e,r.uniforms.corvid={value:i},r.fragmentShader=`uniform bool corvid; uniform float plumageWet;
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
    `)};for(const r of[-1,1]){const o=Xh(r,!1,!i),c=new ps(o.g,n,15,(l,h,d,u)=>{if(o.slot[u]===-2){const g=o.bendWeight[u],p=[g];return p[14]=1-g,p}const f=b(.129,.256,Math.abs(l)),m=b(.307,.43,Math.abs(l)),v=[1-f,f-m,m];if(o.slot[u]>=0){const g=m*o.bendWeight[u];v[2]-=g,v[3+o.slot[u]]=g}return v});this.group.add(c.mesh),this.pair.push(c)}const a=Xh(1,!0);this.tail=new ps(a.g,n,12,(r,o,c,l)=>{const h=[];return h[a.slot[l]]=1,h}),this.group.add(this.tail.mesh)}update(t,e,i=0,n,a,r){const o=b(.045,.96,t.spread);if(this.group.visible=o>.01,!this.group.visible)return;const c=t.phase*Wt,l=Math.cos(c),h=.5-.5*l,d=t.beating*(1-t.tuck)*b(0,.74,t.spread),u=1-o,f=a!==void 0,m=b(f?.045:.078,.77,t.spread+.52*t.tuck),v=f?b(0,.09,a)*4*u*o:0,g=f?0:b(.04,.37,t.spread)*(1-b(.38,.89,t.spread))*t.beating*(1-t.tuck),p=t.flare,x=d*Math.cos(c-.57),y=d*h;for(const[N,z]of this.pair.entries()){const R=N?1:-1,F=v*(.86+R*(.039+.088*t.bank)),G=D(.339*R,.056,-.121),O=D(.192*R,.053,-.058),L=D(.059*R,.049,-.077),k=.023*Math.sin(e*4.2+R*.61)+.008*Math.sin(e*11.7),B=R*t.bank*(.077+.021*l),W=-d*(.76*Math.sin(c+.12)+.064*Math.sin(c*2+.3)),Y=.105+F*(.246+.023*R)+k+p*.29-B+W+.866*g+i*(.32+R*.39),et=.91*u+.476*F+.18*y-.11*p-.062*g+i*(.27-R*.12),V=.202*F+.154*d*l+.295*p,tt=Jt(V,-R*et,R*Y),dt=L.clone(),ut=f?b(0,.147,a):0;if(m<1||ut>0){const Dt=D(R*.052,.04,-.005),zt=Jt(0,.12*R,-1.43*R);n&&(Dt.applyMatrix4(n),zt.premultiply(new Gt().extractRotation(n))),dt.lerp(Dt,1-m*(1-ut));const Vt=new De().setFromRotationMatrix(zt);Vt.slerp(new De().setFromRotationMatrix(tt),m),tt.makeRotationFromQuaternion(Vt)}const rt=je(1-.632*u,1-.576*u,1-.644*u+.206*g),ot=new De().setFromRotationMatrix(tt).slerp(new De().setFromRotationMatrix(Jt(.51*p,0,R*.12*Y)),m*(1-ut));z.set(14,_e(L,new Gt().makeRotationFromQuaternion(ot).multiply(rt),dt));const pt=_e(L,tt.multiply(rt),dt);z.set(0,pt);const ct=-.081+.39*F+.38*g+.41*y+.159*d*Math.cos(c+.46),Et=pt.clone().multiply(_e(O,Jt(-.1*y,R*(.065+.827*F+.54*y-.17*u),R*ct)));z.set(1,Et);const Pt=.009-.62*F-.42*g+.362*d*Math.cos(c-.37)-.639*y-.116*p+i*(.26+R*.08),Lt=Et.clone().multiply(_e(G,Jt(.106*p-.407*y,-R*(.062+1.22*F+.557*y+u*.51),R*Pt)));z.set(2,Lt);for(let Dt=0;Dt<10;Dt++){const zt=Dt/9,Vt=nx[Dt],[se,ie]=jl(Dt),ae=D(se*R,.043,ie),Ye=D(-Vt.z,0,Vt.x*R),Ne=D(Vt.x*R,0,Vt.z),Te=(.069+.112*zt)*d*Math.cos(c-.53-.31*zt)+k*zt*.49+.069*F*zt-.025*p+.016*Math.sin(31*e+Dt*.47)*zt*y,q=(.012*p-.071*F+.005*y+.002*d)*(Dt-4.5),ni=new Gt().makeRotationAxis(Ye,Te).multiply(Jt(0,R*q)).multiply(new Gt().makeRotationAxis(Ne,R*(.23+.31*zt)*(y+.33*F)));z.set(3+Dt,Lt.clone().multiply(_e(ae,ni)))}z.set(13,Lt.clone().multiply(_e(G,Jt(0,.102*p*R,R*(.22*p+.097*y)))))}const M=.51+.93*p+.245*Math.abs(t.bank)+.11*d-.22*t.tuck,S=.65*t.alpha-.129*t.dive+.29*p+.061*x,T=Jt(S,-t.bank*.164,-t.bank*.115),_=f?Math.min(t.spread,Math.exp(-ql*a)):t.spread,w=n?b(1.17,.16,Math.atan2(-n.elements[6],n.elements[5])):0,A=Math.max(w,1-b(.03,.65,_+.51*t.tuck)),E=D(0,0,.098);if(A>0){const N=D(0,-.078,.012);n&&N.applyMatrix4(n),E.lerp(N,A);const z=Jt(1.28);n&&z.premultiply(new Gt().extractRotation(n));const R=new De().setFromRotationMatrix(T);T.makeRotationFromQuaternion(R.slerp(new De().setFromRotationMatrix(z),A))}if(r){const N=b(.036,.81,_+.51*t.tuck),z=D(0,-.121,.117).applyMatrix4(r);E.lerp(z,N);const R=D(0,-.247,.182).applyMatrix4(r),F=new De().setFromRotationMatrix(Jt(Math.atan2(z.y-R.y,R.z-z.z))),G=new De().setFromRotationMatrix(T);T.makeRotationFromQuaternion(G.slerp(F,4*N*(1-N)))}const I=_e(D(0,r?.028:0,.098),T.multiply(je(1-.55*A,1-.38*A,1-.55*A)),E);for(let N=0;N<12;N++){const z=(N-5.5)/5.5,R=.27-.043*z*z,F=Math.atan2(z*(.107*M-.037),R)-Math.atan2(z*.07,R);this.tail.set(N,I.clone().multiply(_e(D(.037*z,.026,.092),Jt(.049*z*z*p+.021*z*t.bank,F,.012*z))))}}}function _l(s,t,e){const i=s.getAttribute("position"),n=s.getAttribute("uv"),a=s.getAttribute("normal"),r=s.getIndex(),o=new we,c=new Int32Array(i.count),l=D();function h(u){c.fill(-1);const f=u?.053:.085;for(let m=0;m<i.count;m++){const v=i.getX(m),g=i.getY(m),p=i.getZ(m),x=g+e,y=(u?.383-x:x-.329)/f;if(y>1.02)continue;l.fromBufferAttribute(a,m);let M=1;if(y>0){M=Math.sqrt(Math.max(1e-4,1-y*y));const S=(u?1:-1)*y/(M*f);l.y=l.y*M-S*((v-t.x)*l.x+(p-t.z)*l.z),l.normalize()}c[m]=o.add(t.x+(v-t.x)*M,g,t.z+(p-t.z)*M,n.getX(m),n.getY(m)),o.normals.push(l.x,l.y,l.z)}for(let m=0;m<r.count;m+=3){const v=c[r.getX(m)],g=c[r.getX(m+1)],p=c[r.getX(m+2)];v>=0&&g>=0&&p>=0&&o.faces.push(v,g,p)}}h(!1);const d=o.pos.length/3;return h(!0),s.dispose(),{full:o.finish(),firstHead:d}}const ji=[.271,.312,.351,.396];function Eu(s){const t=b(ji[0],ji[1],s),e=b(ji[1],ji[2],s),i=b(ji[2],ji[3],s);return[1-t,t-e,e-i,i]}class Au{turn=0;nod=0;delayedTurn=0;delayedNod=0;speed=0;ready=!1;reset(){this.ready=!1}follow(t,e,i){this.ready||(this.turn=this.delayedTurn=t,this.nod=this.delayedNod=e,this.speed=0,this.ready=!0);const n=1-Math.exp(-27*i),a=1-Math.exp(-12*i);return this.turn=nt(this.turn,t,n),this.nod=nt(this.nod,e,n),this.delayedTurn=nt(this.delayedTurn,this.turn,a),this.delayedNod=nt(this.delayedNod,this.nod,a),this.speed=nt(this.speed,K(Math.hypot(t-this.turn,e-this.nod)*6),n),{turn:K(t-this.turn,-.31,.31),nod:K(e-this.nod,-.25,.25),motion:this.speed}}pose(t,e,i,n,a,r,o,c,l=0,h=.256){const u=D(i.x,ji[0]-h,i.z+.032).clone().applyMatrix4(n),f=i.clone().applyMatrix4(n),m=f.clone().sub(u).normalize(),v=a.clone().sub(u).normalize(),g=new De().setFromUnitVectors(m,v),p=a.clone().sub(f),x=new De,y=D();n.decompose(D(),x,y);const M=K(this.delayedTurn,-1.95,1.95),S=K(this.delayedNod,-1.13,.73);for(let T=0;T<3;T++){const _=ji[T+1],w=(_-ji[0])/(ji[3]-ji[0]),A=4*w*(1-w),E=D(i.x,_-h,i.z+.032*(1-w)**2),I=E.clone().applyMatrix4(n).addScaledVector(p,w*(1-.67*l));I.x+=A*(.006*Math.sin(M)+.007*(this.turn-this.delayedTurn)),I.y+=A*(.003*c+.005*r),I.z-=A*(.007*r+.006*o);const N=[.29,.72,.9][T]*(1-.84*l),z=new De().slerp(g,N).multiply(x),R=K(this.turn-this.delayedTurn,-.41,.41)*.12,F=S*w*.18*(1-r)*(1-l),G=new Gt().makeRotationFromQuaternion(z).multiply(Jt(F,-M*[.052,.15,.295][T],-R*w)),O=1+.035*A*this.speed+.034*A*c-.041*w*(1-r);G.multiply(je(nt(y.x,1-.049*r,w)*O,y.y,nt(y.z,1-.07*r,Math.min(1,w*1.56))*(1+.022*A*c-.19*l*w))),t.set(e+T,_e(E,G,I))}}}function sx(s,t,e,i){const n=[];let a=s[s.length-1],r=t*a.s+e*a.t-i;for(const o of s){const c=t*o.s+e*o.t-i;if(c<0!=r<0){const l=r/(r-c);n.push({s:nt(a.s,o.s,l),t:nt(a.t,o.t,l),a:nt(a.a,o.a,l),b:nt(a.b,o.b,l)})}c<0&&n.push(o),r=c,a=o}return n}const ax=[[0,-1,0],[0,1,1],[1,0,1],[-1,0,1],[1,-1.16,.49],[-1,-1.16,.49],[1,1.14,1.81],[-1,1.14,1.81],[1,4.4,4.76],[-1,4.4,4.76]],qh=(s,t,e)=>(e+32)*4096+(t+32)*64+(s+32),mn=s=>Math.floor(s/.023);function rx(s,t,e,i){const n=s.getAttribute("position"),a=s.getAttribute("normal"),r=s.getAttribute("uv"),o=s.getIndex(),c=new we,l=xe(94218),h=D(),d=D(),u=D(),f=D(),m=D(),v=D(),g=D(),p=D(),x=[],y=[],M=D(0,0,1).applyAxisAngle(D(0,1,0),-.59),S=new Map,T=[],_=(B,W)=>{const Y=S.get(B);Y?Y.push(W):S.set(B,[W])};for(let B=0;B<o.count;B+=3){const W=o.getX(B),Y=W>=t,et=n.getY(W)+.256;if(Y?et<.317||et>.492:et<.165||et>.395)continue;h.fromBufferAttribute(n,W),d.fromBufferAttribute(n,o.getX(B+1)).sub(h),u.fromBufferAttribute(n,o.getX(B+2)).sub(h);const V=p.crossVectors(d,u).length();if(V<25e-8||Math.abs(p.normalize().dot(f.fromBufferAttribute(a,W)))<.72||(p.copy(h).addScaledVector(d,1/3).addScaledVector(u,1/3),_(qh(mn(p.x),mn(p.y),mn(p.z)),B),Y?et<.36||et>.478:et<.22||et>.354))continue;const tt=Math.floor(V*(Y?8050:3260)+l());for(let dt=0;dt<tt;dt++)T.push(B)}function w(B,W,Y){return p.fromBufferAttribute(n,B).sub(m),{s:p.dot(g)/E,t:p.dot(v)/A,a:W,b:Y}}let A=0,E=0,I=0,N=0,z=0;function R(B,W){const Y=o.getX(B),et=o.getX(B+1),V=o.getX(B+2);if(Y>=t!==W||p.fromBufferAttribute(a,Y).dot(f)<.58)return;const tt=p.fromBufferAttribute(n,Y).sub(m);if(Math.abs(tt.dot(f))>.019||Math.abs(tt.dot(g))>E+.012||Math.abs(tt.dot(v)-.5*A)>.5*A+.012)return;let dt=[w(Y,1,0),w(et,0,1),w(V,0,0)];for(const[ot,pt,ct]of ax)if(dt=sx(dt,ot,pt,ct),dt.length<3)return;const ut=c.pos.length/3,rt=(ot,pt)=>p.fromBufferAttribute(ot,Y).multiplyScalar(pt.a).addScaledVector(h.fromBufferAttribute(ot,et),pt.b).addScaledVector(d.fromBufferAttribute(ot,V),1-pt.a-pt.b);for(const ot of dt){const{s:pt,t:ct}=ot;rt(a,ot).normalize(),p.addScaledVector(g,pt*.085).addScaledVector(v,.083*(ct-.5)).normalize(),c.normals.push(p.x,p.y,p.z),rt(n,ot);const Et=I*(1-(1-ct)**1.4)-.0011*(1-ct)**2-51e-5*pt*pt*ct;p.addScaledVector(f,Et).addScaledVector(g,N*ct*ct).addScaledVector(v,.0012*ct*ct);const Pt=r.getX(Y)*ot.a+r.getX(et)*ot.b+r.getX(V)*(1-ot.a-ot.b),Lt=r.getY(Y)*ot.a+r.getY(et)*ot.b+r.getY(V)*(1-ot.a-ot.b),Dt=c.add(p.x,p.y,p.z,Pt,Lt);Dt>=ut+2&&c.faces.push(ut,Dt-1,Dt),x.push(pt,ct,z),y.push(Number(W))}}for(const B of T){const W=o.getX(B),Y=o.getX(B+1),et=o.getX(B+2),V=W>=t,tt=Math.sqrt(l()),dt=tt*l();m.fromBufferAttribute(n,W).multiplyScalar(1-tt).addScaledVector(d.fromBufferAttribute(n,Y),tt-dt).addScaledVector(u.fromBufferAttribute(n,et),dt),f.fromBufferAttribute(a,W).multiplyScalar(1-tt).addScaledVector(d.fromBufferAttribute(a,Y),tt-dt).addScaledVector(u.fromBufferAttribute(a,et),dt).normalize();const ut=p.copy(m).sub(e).dot(M),rt=m.y+.256;if(Math.abs(f.y)>.77||V&&(ut<-.035||ut<.001&&rt>.398))continue;const ot=(V?.28:.42)+l()*.14;if(v.set(V?M.x*ot:0,-1,V?M.z*ot:ot),v.addScaledVector(f,-f.dot(v)).normalize(),v.lengthSq()<.8)continue;v.applyAxisAngle(f,(l()-.5)*.32+.086*Math.cos(66*m.x+28*m.z)),g.crossVectors(v,f).normalize(),A=(.014+.014*l())*(V?.86:1.19)*(1-.38*b(.417,.48,rt)),E=A*(.15+.109*l()),I=A*(.058+.065*l()),N=A*(l()-.5)*.108,z=.03+.96*l();const pt=A*.55+.012,ct=m.clone().addScaledVector(v,.5*A);for(let Et=mn(ct.x-pt);Et<=mn(ct.x+pt);Et++)for(let Pt=mn(ct.y-pt);Pt<=mn(ct.y+pt);Pt++)for(let Lt=mn(ct.z-pt);Lt<=mn(ct.z+pt);Lt++){const Dt=S.get(qh(Et,Pt,Lt));if(Dt)for(const zt of Dt)R(zt,V)}}const F=D(),G=D();for(let B=0;B<o.count;B+=3){const W=o.getX(B),Y=o.getX(B+1),et=o.getX(B+2),V=W<t,tt=n.getY(W)+.256;if(V?tt<.294||tt>.356:tt<.353||tt>.408)continue;m.fromBufferAttribute(n,W);const dt=p.copy(m).sub(e).dot(M),ut=!V&&dt<-.038&&tt<.376;if((V?Math.hypot(m.x-.006,tt-.325)>.063||m.z>-.096:!ut&&(tt<.36||dt<-.073))||(f.fromBufferAttribute(a,W).normalize(),f.y<(ut?-.996:-.89)||f.y>(V?.91:.64)))continue;d.fromBufferAttribute(n,Y).sub(m),u.fromBufferAttribute(n,et).sub(m);const rt=Math.floor(p.crossVectors(d,u).length()*(V?139e3:ut?336e3:119e3)+l());F.set(f.z,0,-f.x).normalize();for(let ot=0;ot<rt;ot++){const pt=Math.sqrt(l()),ct=pt*l(),Et=r.getX(W)*(1-pt)+r.getX(Y)*(pt-ct)+r.getX(et)*ct,Pt=r.getY(W)*(1-pt)+r.getY(Y)*(pt-ct)+r.getY(et)*ct;G.copy(m).addScaledVector(d,pt-ct).addScaledVector(u,ct).addScaledVector(f,-74e-5);const Lt=V?.006+.016*l()**1.6:ut?(.0067+.0105*l()**1.86)*(1-.53*b(.366,.377,tt)):(.004+.01*l()**1.7)*(1-.46*b(.382,.408,tt)),Dt=l()-.5,zt=(104e-6+l()**1.6*476e-6)*(ut?1.27:1),Vt=c.pos.length/3;for(const se of[0,.37,.724,1])for(const ie of se===1?[0]:[-1,1]){const ae=zt*(1.03-.86*se)*ie+Lt*Dt*(.31*se*se+.216*Math.sin(se*4));p.copy(G).addScaledVector(F,ae),c.add(p.x,p.y-68e-5*se,p.z,Et+ae*.82,Pt+.0016*se),c.normals.push(f.x,f.y,f.z),x.push(Dt+ie*2,se,V?-Lt-.04:-Lt),y.push(+!V)}c.quad(Vt,Vt+2,Vt+3,Vt+1),c.quad(Vt+2,Vt+4,Vt+5,Vt+3),c.faces.push(Vt+4,Vt+6,Vt+5)}}const O=n.count,L=Ni([s,c.finish()]),k=new Float32Array(L.getAttribute("position").count*3);return k.set(x,O*3),L.setAttribute("vane",new Be(k,3)),{full:L,hood:B=>B<O?B>=t:!!y[B-O]}}const Ji=.59,Kn=Pi(-.004,-.256,0).multiply(Jt(0,Math.PI-Ji)),Ti=D(.0315,.397,.05).applyMatrix4(Kn),ox=D(.035,.443,.127).applyMatrix4(Kn),Yo=D(.035,.3931,.1481).applyMatrix4(Kn),gn=D(-.005,-.237,-.037),lx=D(.035,.403,.124).applyMatrix4(Kn);function cx(){const s=new we;for(let e=0;e<=9;e++){const i=e/9;for(let n=0;n<=12;n++){const a=n*Math.PI/6,r=.011*Math.sqrt(1-.986*i*i),o=s.add(r*Math.cos(a),r*.46*Math.sin(a)-.002*Math.sin(i*Math.PI),.027*i,0,0),c=.032+.017*Math.sin(a);n<=6?s.col.push(.098,.034,.031):s.col.push(c,c*.97,c*1.14),n&&e&&s.quad(o-14,o-13,o,o-1)}}const t=new Fe(s.finish(),new He({roughness:.58,vertexColors:!0,side:2}));return t.position.copy(D(.035,.399,.117).applyMatrix4(Kn)),t.visible=!1,t}const Yh=D(0,.048,-.022);function hx(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=s.getAttribute("uv"),n=new we,a=xe(314),r=D(),o=D(),c=D(),l=D(),h=D();for(let d=0;d<24400;d++){const u=Math.floor(a()*t.count);r.fromBufferAttribute(t,u),o.fromBufferAttribute(e,u);const f=r.y+.256,m=(r.z-Ti.z)*Math.cos(Ji)-(r.x-Ti.x)*Math.sin(Ji),v=f>.367&&f<.425&&m>-.061;if(f<.072||f>.35&&m<-.04&&f<.494&&!v||o.y<-.7)continue;const g=f>.491&&Math.abs(r.x)>.037,p=17e-5+68e-5*a(),x=.0025+a()**2*(g?.01:v?.008:.007);c.copy(r).addScaledVector(o,-72e-5),l.set(o.z,0,-o.x).normalize().multiplyScalar(p),h.copy(c).addScaledVector(o,x*(.22+.42*a())),h.y+=x*(g?.65:-1),g&&(h.x+=Math.sign(r.x)*x*.65),h.z+=x*(g||v?.23:.51),v&&(h.x-=x*.23);const y=i.getX(u),M=i.getY(u),S=n.add(c.x-l.x,c.y,c.z-l.z,y-7e-4,M);n.add(c.x+l.x,c.y,c.z+l.z,y+7e-4,M),n.add(h.x,h.y,h.z,y,M+.0027),g?n.faces.push(S,S+1,S+2):n.faces.push(S,S+2,S+1);for(let T=0;T<3;T++)n.normals.push(o.x,o.y,o.z)}return n.finish()}function dx(s){const t=s.meshes.owl.clone().applyMatrix4(Kn),e=_l(hx(t),Ti,.256),{full:i,firstHead:n}=_l(t,Ti,.256),a=i.getIndex().count,r=rx(i,n,Ti),o=r.full.getAttribute("position").count;return e.full.setAttribute("vane",new Be(new Float32Array(e.full.getAttribute("position").count*3),3)),{full:Ni([r.full,e.full]),hood:h=>h<o?r.hood(h):h-o>=e.firstHead,base:a}}const $h=new WeakMap;function ux(s,t,e,i){const n=t+.256;if(i){const h=(s-Ti.x)*Math.cos(Ji)+(e-Ti.z)*Math.sin(Ji),d=(e-Ti.z)*Math.cos(Ji)-(s-Ti.x)*Math.sin(Ji),u=b(.466,.514,n)*b(.016,.046,Math.abs(h)),f=b(.386,.349,n)*b(-.104,-.093,d)*(.47+.53*b(.042,-.027,d));return f>0?[0,1-f,0,0,0,0,0,0,0,0,0,f]:[0,1-u,0,0,0,h<0?u:0,0,h>=0?u:0]}const a=b(.156,.093,n)*b(.074,.036,e),r=b(.19,.071,n)*b(.059,.13,e),o=(1-a)*(1-r)*Math.max(b(.056,.118,Math.abs(s)),b(.014,.126,e));if(n>.271){const[h,d,u,f]=Eu(n);return[h*(1-o),0,0,0,h*o,0,0,0,d,u,f]}const c=a*b(.052,.025,n)*b(-.039,-.084,e),l=[Math.max(0,1-a-r-o),0,s<0?a-c:0,r,o,0,s<0?0:a-c];return c&&(l[s<0?12:13]=c),l}class Ql{constructor(t,e,i=!1){this.female=i;let n=$h.get(t);n||(n=dx(t),$h.set(t,n));const{full:a,hood:r,base:o}=n,c=Ii(t.maps.mantle,t.maps["mantle-n"],.56);i&&(this.random=xe(9183),this.nextBlink=1.43,this.group.scale.set(1.104,1.061,1.079),c.color.setRGB(.968,.882,.825)),c.onBeforeCompile=l=>{l.uniforms.eyePoint={value:this.eye},l.uniforms.plumageWet=this.wet,l.uniforms.puff=this.throat,l.uniforms.pressure=this.pressure,l.uniforms.entrained=this.drag,l.uniforms.skull=this.skull,l.fragmentShader=`uniform float plumageWet;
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
   `)},this.body=new ps(a,c,14,(l,h,d,u)=>ux(l,h,d,r(u))),this.full=a,this.distant.setIndex(a.getIndex());for(const[l,h]of Object.entries(a.attributes))this.distant.setAttribute(l,h);this.distant.setDrawRange(0,o),this.wings=new Jl(t,this.wet),this.eyes=new Su(e,Kn),this.body.joints[1].add(this.eyes.group,this.jaw),this.group.add(this.body.mesh,this.wings.group)}female;group=new ze;gaze=0;tilt=0;eye=D();claws=D();bill=D();inside=D();catchPoint=D();jaw=cx();body;wings;eyes;age=0;nextBlink=3.48;random=xe(2258);roll=0;preen=0;wet={value:0};hinge=0;display=0;throat={value:0};initialized=!1;bearing=0;perch=new wu;neck=new Au;azimuth=new Ua;elevation=new Ua;impact=1;listenFor=0;stroke=null;pressure={value:new be};drag={value:new be};skull={value:D()};full;distant=new li;aloft=!1;landingOffset=D();push;get takingOff(){return this.push?this.group.position:void 0}pitch=0;bank=0;get landing(){return this.aloft||this.impact>=.48?void 0:{time:this.impact,offset:this.landingOffset}}get gazeBearing(){return this.bearing+this.gaze}detail(t,e){const i=t.position.distanceTo(this.eye)*Math.tan(t.fov*Math.PI/360);this.body.mesh.geometry=i<(e?1.24:2.8)?this.full:this.distant}resetPose(){this.initialized=this.aloft=!1,this.age=0,this.nextBlink=this.female?1.43:3.48,this.random=xe(this.female?9183:2258),this.display=this.throat.value=0,this.perch.reset(0,0),this.neck.reset(),this.azimuth.reset(),this.elevation.reset(),this.impact=1,this.push=void 0,this.listenFor=0,this.stroke=null,this.landingOffset.set(0,0,0),this.preen=this.pitch=this.roll=this.bank=0}update(t,e,i,n){const a=e.time;this.age+=n,t.flying?!this.aloft&&this.initialized&&i.looseWing===void 0&&t.spread<.86&&(this.push={from:this.group.position.clone(),feet:[2,6].map($=>gn.clone().applyMatrix4(this.body.joints[$].matrix).applyMatrix4(this.group.matrix)),time:0},this.landingOffset.set(0,0,0)):this.push=void 0,this.push&&(this.push.time+=n)>=.146&&(this.push=void 0);const r=this.push,o=r?b(0,.032,r.time)*b(.126,.036,r.time):0;if(t.flying){const{phase:$,beating:ft,bank:mt,spread:yt,flare:Nt,alpha:Qt,dive:gt,tuck:Ht}=t,te=Math.max(yt,(this.stroke?.spread??0)*Math.exp(-12*n));this.stroke={phase:$,beating:ft,bank:mt,spread:te,flare:Nt,alpha:Qt,dive:gt,tuck:Ht}}else if(this.stroke&&this.stroke.spread>.035){const $=this.stroke,ft=Math.exp(-13*n);$.phase=($.phase+n*3.68*Math.exp(-13*(this.aloft?0:this.impact)))%1,$.beating*=ft,$.flare*=Math.exp(-7.1*n),$.tuck*=ft,$.bank*=ft,$.dive*=ft,$.alpha*=ft;const mt=ql*n;$.spread=Math.min($.spread,$.spread*Math.exp(-mt)+t.spread*mt)}else this.stroke=null;const c=this.stroke??t;this.wet.value=e.wet;const l=this.preen=oe(this.preen,i.preen??0,9,n),h=b(.04,.96,t.spread+.36*c.tuck),d=h*(1-.39*c.flare),u=i.listening?1:0;this.listenFor=u?this.listenFor+n:0;const f=i.gulp??0,m=i.gape??0;this.jaw.visible=m>.003,this.jaw.rotation.set(.16+.69*m,Math.PI-Ji,0,"YXZ");const v=i.call,g=i.settle??0,p=i.bow??0,x=t.flying?0:i.display??+(v>.055),y=this.display=oe(this.display,x,x?13.3:t.flying?17:3.5,n);this.throat.value=oe(this.throat.value,.73*v+.27*y+.83*f,32,n);const M=y*(this.female?.45:1)*(1-g)*(1-p),S=i.offering??0,T=b(0,.127,S)*(1-b(.174,.288,S)),_=i.walk??b(.24,.52,S)*(1-b(.787,1,S)),w=i.sharing?b(.396,.492,S)*b(.831,.742,S):b(.423,.531,S)*(1-b(.696,.796,S)),A=Math.sin(_*Math.PI*3),E=i.outlying?.102:.389,I=i.walk!==void 0?-.393:i.outlying?t.perch?.angle??0:i.sharing?-.213:-.108,N=this.female?a*.93+.721:a,z=Math.sin(N*2.18)+.28*Math.sin(N*4.5+.48),R=.0045*z*(1-d),F=c.beating*(1-c.tuck)*h,G=F*(.008*Math.sin(c.phase*Wt-.42)+.0013*Math.sin(c.phase*Wt*2-.81)),O=this.bearing,L=this.perch;if(t.flying){const $=$t(t.heading-this.bearing);!this.initialized||Math.abs($)<.035?this.bearing=t.heading:this.bearing=$t(this.bearing+oe(0,$,18,n)),this.aloft||L.reset(this.bearing,0)}else this.initialized?this.aloft&&L.reset(this.bearing,this.gaze):L.reset(t.heading,K($t(i.bearing-t.heading),-2.04,2.04)),L.update(i.bearing,h>.5?L.bearing:i.stance,n),t.heading=this.bearing=L.bearing;const k=-this.bearing;this.impact+=n,this.aloft&&!t.flying&&(this.impact=0,this.azimuth.reset(),this.landingOffset.copy(this.group.position).sub(D(t.x,t.y,t.z)).clampLength(0,.67));const B=b(0,.097,this.impact)*(1-b(.097,.351,this.impact))*(t.flying?0:1);this.aloft=t.flying,this.bank=t.flying?t.bank:oe(this.bank,0,16,n),this.pitch=t.flying?t.pitch:oe(this.pitch,0,16,n),this.group.rotation.set(this.pitch,k,-this.bank,"YXZ"),this.landingOffset.multiplyScalar(Math.exp(-17*n)),this.group.position.set(t.x-_*E*Math.cos(I),t.y+G+Math.abs(A)*.017,t.z-_*E*Math.sin(I)).add(this.landingOffset),r&&(this.group.position.lerp(r.from,b(.146,.008,r.time)),this.group.position.y-=.029*o),this.hinge=oe(this.hinge,-1.26*d-.865*o-.017*F*Math.cos(c.phase*Wt-.21)-Math.min(1.24,1.023*g+.87*p)-.89*T-(.33+.209*(i.small??0))*w-.067*B-.039*v-.604*M-.108*u*(1-d)-.078*l-R,20+15*o,n),this.initialized||(this.hinge=-1.26*d-Math.min(1.24,1.023*g+.87*p));const W=b(.51,1,g)*(1-b(.04,.62,p)),Y=Pi(L.shift,-.043*T-L.dip-.122*g-.006*W-.031*B,.045*T+.027*g-.106*W).multiply(Jt(this.hinge,0,.006*Math.sin(a*.75)*(1-d)-L.shift*1.2)).multiply(je(1-.104*d+.126*g,1+.12*d+R,1-.306*d+R+v*.065+.12*g));this.body.set(0,Y);const et=b(.07,.61,c.spread+c.tuck*.4),V=Y.clone().multiply(_e(Yh,je(1-.245*et+l*(.069+.02*Math.sin(a*8.3)),1-.219*et,1-.652*et),Yh.clone().add(D(0,0,.072*et))));V.premultiply(Pi(0,-.012*F*Math.sin(c.phase*Wt+.12),.005*F*Math.cos(c.phase*Wt))),this.body.set(4,V);const tt=K($t(i.bearing-this.bearing),-2.31,2.31),dt=h>.5?24:u?30:23;if(this.initialized||(this.gaze=tt,this.tilt=i.pitch,this.initialized=!0),t.flying){const $=this.gaze-$t(this.bearing-O);this.gaze=this.azimuth.update(K($,-2.31,2.31),tt,dt,7.6,n)}else this.gaze=L.gaze;this.tilt=this.elevation.update(this.tilt,K(i.pitch,-1.24,.85),dt,6.4,n);const ut=(.012+.111*u)*(1-d),rt=this.tilt+.097*f-1.36*T-.481*w+.011*Math.sin(a*1.4)+.036*v+.037*y,ot=this.neck.follow(this.gaze,rt,n),pt=this.listenFor%4.71,ct=u?b(.085,.31,pt)-1.78*b(.77,1.02,pt)+.78*b(1.42,1.76,pt):.47*Math.sin(a*.94+.24)+.37*Math.sin(1.66*a+.13);this.roll=oe(this.roll,ut*ct-.028*t.bank-.138*ot.turn,12,n);const Et=D(0,-.132,-.021),Pt=au(t,this.hinge*h,h),Lt=D(0,Pt.y-.076*g,Pt.z+.011*g),Dt=je(Pt.width,Pt.length-.723*g,Pt.depth),zt=r?b(.087,.044,r.time):0;zt&&this.group.updateMatrix();const Vt=Math.max(0,A),se=Math.max(0,-A),ie=($,ft)=>{if(t.flying)return $;const mt=Jt(0,this.bearing-ft.bearing);return ft.lift>0&&mt.multiply(_e(gn,Jt(ft.lift*5),gn.clone().add(D(0,ft.lift,0)))),mt.multiply($)},ae=i.prey,Ye=ae?.hold??0,Ne=ae?.depth??0,Te=Ne>.06,q=($,ft)=>{const mt=ft>0||Te?Ye:0,yt=h*(1-t.feet);if(mt){const Qt=Ne*.82*mt*(1-h),gt=yt*mt;if(gt>0){const Ht=je(.92,Te?1.21:1.09,.935),te=_e(Et,Jt(.32).multiply(Ht),Lt);for(let wt=0;wt<16;wt++)$.elements[wt]+=(te.elements[wt]-$.elements[wt])*gt}$.premultiply(Pi(-ft*(Te?.014+.0066*h:.009)*mt,Qt,-.026*mt*(1-h)))}if(r&&zt){const gt=r.feet[ft<0?0:1].clone().applyMatrix4(this.group.matrix.clone().invert()).sub(gn.clone().applyMatrix4($)).multiplyScalar(zt);$.premultiply(Pi(gt.x,gt.y,gt.z))}const Nt=-mt*(.24+.61*h);return this.body.set(ft<0?12:13,$.clone().multiply(_e(D(0,-.228,-.054),Jt(Nt)))),$},ni=q(ie(_e(Et,Jt(Pt.angle).multiply(Dt),Lt.clone().add(D(0,Vt*.012,-A*.027))),L.left),-1);this.body.set(2,ni);const Re=T*(ae?.pick?1-ae.pick:1),Ce=q(ie(_e(Et,Jt(Pt.angle+.68*Re).multiply(Dt),Lt.add(D(0,se*.012+Re*.057,A*.027-.028*Re))),L.right),1);this.body.set(6,Ce),this.catchPoint.set(.047,gn.y,gn.z-.016).applyMatrix4(Ce),Te&&this.catchPoint.lerp(D(-.047,gn.y,gn.z-.016).applyMatrix4(ni),.5),this.catchPoint.y-=Ne*(Te?.35-.044*h:.35);const xt=Ti.clone().applyMatrix4(Y),Ve=b(-.07,-1.14,rt)*(1-d)*(1-l)*(1-g)*(1-T),Xt=(.012*Math.sin(this.gaze)+.039*ot.turn)*(1-d*.61),Kt=.094*Ve+.006*ot.motion;xt.y+=-.022*d-.023*T+.00147*z*(1-d)-v*.006-.006*ot.motion+.024*Ve-.87*G,xt.x+=Xt+Kt*Math.sin(this.gaze),xt.x+=.017*u*ct+.044*l,xt.y-=(i.small??0)*w*.027+l*(.047-.008*Math.cos(a*9.4)),xt.z-=.014*d-.036*T+.01*u+Kt*Math.cos(this.gaze),xt.z+=.012*(1-Math.cos(this.gaze))*(1-d);const C=Jt(-this.pitch,0,this.bank,"ZXY").multiply(Jt(rt-.058*d,-this.gaze,this.roll)).multiply(Jt(0,Ji));if(ae?.pick){const $=this.catchPoint.clone().add(D(Te?-.012:-.026,.38*ae.depth+.014*ae.tug,Te?-.043:-.015)),ft=Yo.clone().sub(Ti).applyMatrix4(C);xt.lerp($.sub(ft),ae.pick)}if(i.touch){this.group.updateMatrix();const $=i.touch.point.clone().applyMatrix4(this.group.matrix.clone().invert()),ft=Yo.clone().sub(Ti).applyMatrix4(C);xt.lerp($.sub(ft),i.touch.weight)}const j=_e(Ti,C,xt);this.body.set(1,j);const vt=F*Math.max(0,-Math.sin(c.phase*Wt+.23));this.pressure.value.set(this.gaze,rt,d,vt),this.drag.value.set(ot.turn,ot.nod,ot.motion,a),this.skull.value.copy(xt),this.neck.pose(this.body,8,Ti,Y,xt,d,y,vt,Ve);const ht=d*(.79+.15*t.tuck+.06*F),_t=K(ot.turn*.73+.085*this.gaze,-.32,.32),Mt=Jt(-.35*ht-.31*y-.69*rt-.36*ot.nod,_t,-.069*this.gaze-.026*ct*u).multiply(C).multiply(je(.854,.86,.854));this.body.set(11,_e(Ti,Mt,xt.clone().add(D(-.008*_t,.002*ht+.004*ot.motion,.024*ht+.021*y))));for(const $ of[-1,1]){const ft=D(.034-.052*$,.473,.072).applyMatrix4(Kn),mt=.179+.21*g+.255*y+.044*z+$*(.19*ot.turn+.065*ct*u)-.071*u+.19*ot.motion,yt=(1-d)*mt+d*(1.29+.092*F*Math.cos(c.phase*Wt-.37)),Nt=Jt(yt,$*(.07-.22*d),-$*(.046+.09*d+.164*y)+.2*ot.turn).multiply(je(1,1-.28*d-.083*g-.112*y,1));this.body.set($<0?5:7,j.clone().multiply(_e(ft,Jt(0,-Ji).multiply(Nt).multiply(Jt(0,Ji)))))}const st=!t.flying&&this.stroke?this.impact:void 0,at=st===void 0?d:Math.max(d,b(.03,.65,t.spread)*(1-.39*c.flare)),bt=Pi(L.shift,-.026*at-.031*T-L.dip-.104*g,.036*T+.045*g-.106*W).multiply(Jt(-1.21*at-.78*T-.26*w-1.08*g-.61*p-.88*M)).multiply(je(1-.36*at,1-.34*at,1-.37*at));this.body.set(3,bt),this.age>this.nextBlink+.18&&(this.nextBlink=this.age+2.93+this.random()*12);const H=this.age-this.nextBlink,lt=b(-.066,-.006,H)*(1-b(.011,.107,H));this.eyes.update(1-e.sunlight+.31*e.dusk+.15*u,Math.max(lt,.43*ot.motion*(1-t.beating),i.eyelids??0,.69*l,b(0,.18,i.startle??0))),this.wings.update(c,a,i.looseWing,Y,st,bt),this.group.updateMatrix(),this.claws.copy(gn).applyMatrix4(Ce).applyMatrix4(this.group.matrix),this.bill.copy(Yo).applyMatrix4(j).applyMatrix4(this.group.matrix),this.inside.copy(lx).applyMatrix4(j).applyMatrix4(this.group.matrix),this.catchPoint.applyMatrix4(this.group.matrix),this.eye.copy(ox).applyMatrix4(j).applyMatrix4(this.group.matrix)}}let $o;function fx(){if($o)return $o;const s=xe(71903),t=new we;for(let e=0;e<3490;e++){const i=e>=1560,n=(i?132:158)*Math.sqrt(s()),a=s()*Wt,r=n*Math.sin(a),o=n*Math.cos(a)+16,c=a+(s()-.5)*(n>113?1.53:6.24),l=s()*Wt,h=3.76*(s()-.5),d=s(),u=s()**3,f=i?-1.5+d*4.1:-5.4+d*6.9,m=i?6.5+s()*32:13+s()*58,v=i?.055+.37*s()**1.7:.39+s()**2*1.62,g=(.23+s()*.6+u*2.5)*(s()<.5?-1:1),p=(i?5:8)+Math.round(6*u),x=.069+s()*.046,y=i&&s()<.06,M=new Zt().setHSL(x,y?.098:.21+s()*.23,(i?.28:.22)+s()*.23+.095*d+(y?.118:0)),S=s()*.54,T=s()*.97;let _=r-Math.cos(c)*m*.43,w=o-Math.sin(c)*m*.43;for(let A=0;A<=p;A++){const E=A/p,I=c+g*(E-.5)+.29*Math.sin(l+4.6*E),N=.68*Math.sin(l+h*E)+.29*Math.sin(6.1*E+l),z=Math.sin(I),R=Math.cos(I);A&&(_+=R*m/p,w+=z*m/p);const F=b(93,179,Math.hypot(_,w)),G=f+F*11+(.84+1.78*u)*Math.sin(l+5.51*E)+u*1.63*E*E,O=v*(.82+.21*Math.sin(l+6*E))*(1-.89*E**5);for(const L of[-1,0,1]){const k=L*O,B=k*Math.cos(N),W=k*Math.sin(N)+(L===0?.29*O:0),Y=t.add(_-z*B,G+W,w+R*B,S+E*.43,T+L*.0021),et=(.49+.64*d)*(.87+.13*Math.sin(Math.PI*E))*(L===0?1.17:L===1?.95:.79);t.col.push(M.r*et,M.g*et,M.b*et),A&&L>-1&&t.quad(Y-4,Y-3,Y,Y-1)}}}return $o=t.finish()}class px{contacts=Array.from({length:8},()=>new be);p=D();index=0;object;constructor(t){const e=new He({side:2,roughness:.94,vertexColors:!0});e.onBeforeCompile=i=>{i.uniforms.pressure={value:this.contacts},i.uniforms.bast={value:t.maps.cedar};const n=`centroid varying float lightGap; centroid varying vec2 layer;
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
#include <opaque_fragment>`)},this.object=de(fx(),e,!1),this.object.scale.setScalar(.001)}clear(){this.index=0;for(const t of this.contacts)t.w=0}load(t,e,i,n){this.p.copy(e).applyMatrix4(t.matrix).multiplyScalar(1e3);const a=Math.abs(t.scale.x)*1e3,r=Math.max(0,this.p.y-n*a),o=1-b(0,37*a,r);this.contacts[this.index++].set(this.p.x,this.p.z,1/(i*a+.34*r),o)}}function bl(){const s=new Ul(.008,4),t=s.getAttribute("position"),e=new Be(new Float32Array(t.count*3),3);for(let n=0;n<t.count;n++){const a=t.getX(n)/.008,r=t.getY(n)/.008,o=t.getZ(n)/.008,c=Math.sin(11*a+5.8*o+1.64*r+Math.sin(6*r)),l=Math.sin(39*a+16*o-5*r)*Math.sin(14*r-24*o),h=.73+.31*r+.093*c,d=.11*l-.235*c*c;t.setXYZ(n,.008*(a*h+.27*r*r+.126*Math.sin(3*r+o)),.008*r*(1.75+d*(1-r)*.93),.0069*(o*(.91-.28*r)+.121*c+.07*l));const u=.71+.24*c+.11*l,f=b(-.37,-.95,r)*(.78+.185*l);e.setXYZ(n,u*nt(.227,.275,f),u*nt(.081,.19,f),u*nt(.057,.164,f))}s.setAttribute("color",e),s.computeVertexNormals();const i=de(s,new He({vertexColors:!0,roughness:.73}));return i.visible=!1,i}const mx=D(0,1,0),gx=D();class vx{catches;pieces=[bl(),bl()];pinned=D();bearing=0;remains;previous;lastTime=-1;event=-1;visibleStores=0;constructor(t,e){this.catches={mouse:new Cr(e,"mouse"),vole:new Cr(e,"vole"),rabbit:new Cr(e,"rabbit")},t.add(...this.pieces,...Object.values(this.catches).map(i=>i.mesh))}bite(t,e,i,n,a,r){if(n>=1)return;const o=this.pieces[t];o.visible=!0,o.position.copy(e).lerp(i,n),o.scale.setScalar(a),o.rotation.set(-.32+.44*n,-r,.13-.26*n)}handoff(t,e,i,n){const a=t.offering,r=t.brood,o=r.sharing;for(let c=0;c<=(o?1:0);c++){const l=i[c?1-r.recipient:r.recipient],h=a-(o?c?.148:-.026:0);if(!l.mesh.visible||a<=.128||h>=.699)continue;const d=b(.509,.566,h),u=e.bill.clone();o&&u.addScaledVector(D(Math.cos(t.bird.heading),-.13,Math.sin(t.bird.heading)),(c?1:-1)*.0042*(1-d)),u.lerp(l.beak,d),this.bite(c,u,l.inside,b(.56,.682,h),n==="rabbit"?1.04:.79,t.bird.heading)}}detail(t,e){for(const i of Object.values(this.catches))i.detail(t,e)}rest(t,e){const i=this.catches[t.kind],{point:n,heading:a,base:r,removed:o}=t;i.update({point:n,heading:a,airborne:0,velocity:gx,eaten:0,bill:0,inside:n,tug:0,floor:r,removed:o},e)}update(t,e,i,n){const a=t.air.time,r=t.bird,o=t.offering,c=t.brood,l=t===this.previous?a-this.lastTime:-1;(l<0||t.air.skipping)&&(this.event=-1,this.remains=void 0),this.previous=t,this.lastTime=a;const h=n?.delivery,d=t.practice,u=d&&d.time>=ln&&d.time<3.49?d:null,f=t.young.find(L=>L.hunting?.stage==="eat"&&L.hunting.caught),m=f?.hunting,v=t.carry??t.meal?.kind??u?.kind??m?.target.species??(t.feeding?c.servingPrey:null)??h?.kind,g=this.remains,p=g&&!v&&!c.serving&&!t.air.skipping&&ce(r).distanceToSquared(g.point)<100?g:void 0,x=c.serving>0&&!!c.servingPrey&&c.cache>c.cachedBefore;this.visibleStores=p?.cached??(x?c.cachedBefore:c.cache);const y=t.air.skipping?null:v??p?.kind;this.pieces.forEach(L=>L.visible=!1);for(const L of Object.values(this.catches))L.kind!==y&&(L.mesh.visible=!1);if(!v||t.air.skipping){p?this.rest(p,l):this.remains=void 0;return}this.remains=void 0;const M=e.catchPoint.clone(),S=e.inside.clone(),T=Ga[v],_=D(r.vx-t.air.wind.x,r.vy,r.vz-t.air.wind.z);let w=r.heading,A=r.flying?b(.046,.165,r.airTime):0,E=r.flying?Ie(M.x,M.z):r.y-$n,I=0,N=0,z=0,R=0,F=!1;const G=(L,k)=>{M.lerp(L,k),I=Math.max(I,k)},O=L=>{(l<0||Math.abs(L-this.event)>.02||a-L<.11)&&(this.pinned.copy(M),this.bearing=w,this.event=L),M.copy(this.pinned),w=this.bearing};if(t.meal){const L=su(t.meal,a);t.meal.fromCache&&(M.copy(ce(ds(c.cache))),E=M.y-T*.43),z=L.pull,v==="rabbit"?(O(t.meal.start),R=L.eaten,M.addScaledVector(D(.138,0,.018).applyAxisAngle(mx,-w),L.release),F=!0,L.portion>0&&this.bite(0,e.bill,S,L.swallow,1.14,w)):(N=L.eaten,G(e.bill,1-L.hold))}else if(!t.carry&&(u||m?.caught)){const L=u?u.child:t.young.indexOf(f),k=i[L],B=u?u.time-ln:m.age*.82,W=u?wn(u,ln):m.caught;E=W.y,w=t.young[L].heading,A=0,M.copy(ce(W)).add(D(0,T*.51,0)),G(k.beak,b(.12,.326,B)),S.copy(k.inside),N=b(.375,.879,B)}else if(!t.carry&&(t.feeding||h)){const L=i[c.recipient];if(c.divided)O(a-o*Hs),z=b(.092,.136,o)*b(.195,.144,o),this.handoff(t,e,i,v),R=b(.129,.36,o),F=!0;else if(h?.fromCache||G(e.bill,b(.122,.173,o)),h&&n){const k=n.mate,B=h.age;if(h.fromCache){M.copy(ce(ds(c.cache))),E=M.y-T*.43,A=0,w=2.2;const Y=h.drop;if(Y){const et=K(.097+.34*Y.from.distanceTo(M),.16,.39),V=K((a-Y.at)/et);M.lerp(Y.from,1-V),M.y+=4.905*et*et*V*(1-V),E=Math.min(E,M.y-T*.42),w=nt(Y.heading,w,V),I=Y.held*(1-b(0,.76,V))}}const W=h.fromCache?b(1.48,1.84,B):t.feeding?b(2.34,2.64,B):1;if(G(k.bill,W),S.lerp(k.inside,W),w=nt(w,2.2,W),A*=1-W,!c.hatched&&v!=="rabbit")N=b(2.83,4.18,B);else{const Y=b(3.061,3.325,B);M.lerp(h.spot,Y),I*=1-Y,E=nt(E,h.spot.y-.46*T,Y),z=h.pull,R=c.hatched>1?.5*b(3.72,4.44,B)+.5*b(5.85,6.6,B):b(3.72,4.66,B),F=!0}}else if(L){const k=b(.514,.576,o);M.lerp(L.beak,k),S.lerp(L.inside,k),N=b(.581,.861,o)}else{const k=b(.52,.574,o),B=ds(c.cachedBefore);M.lerp(ce(B),k),E=nt(E,B.y-T*.42,k),I*=1-k,R=b(.551,.737,o)*.32,F=!0}}if(R>0||z>0){const L=b(0,.24,R);M.y=nt(M.y,E+T*(.47-.168*R),L)+T*.064*z}if(F&&R>.24){const L=!t.meal&&!h&&c.recipient<0?c.cachedBefore:void 0;this.remains={kind:v,point:M.clone(),heading:w,base:E,removed:R,cached:L}}this.catches[v].update({point:M,heading:w,bill:I,airborne:A,floor:E,velocity:_,eaten:N,inside:S,tug:z,removed:R},K(l,-1,1))}}const Kh=new Map;function xx(s){const t=Kh.get(s);if(t)return t;const e=xe(5151+s),i=256,n=128,a=new Uint8Array(i*n*4),r=new Uint8Array(i*n*16);for(let h=0;h<i*n;h++){const d=h%i/i,u=Math.floor(h/i)/n,f=Math.cos(d*Wt)*Math.cos((u-.5)*Math.PI),m=Math.sin(d*Wt)*Math.cos((u-.5)*Math.PI),v=Math.sin((u-.5)*Math.PI),g=Pe(f*3+s+4*v,m*3-1.7*v),p=b(.57,1.06,g*.78+.36*Pe(f*32+v*35,m*38+v*12)+e()*.22),x=e(),y=x>.999?.24*e():0,M=238+g*7+7*(x-.5)+Pe(f*36+v*29,m*32+v*11)*2,S=(p*.21+y+b(.15,.86,-f)*.048)*(.48+.52*e());a.set([M-S*126,M-4-S*187,M-12-S*202,255],4*h)}for(let h=0;h<r.length;h++){const d=e(),u=d<.012?69:0;r[h]=93+d*88-u}const o=new $s(a,i,n);o.colorSpace=wi;const c=new $s(r,4*i,4*n,1028);for(const h of[o,c])h.wrapS=1e3,h.magFilter=1006,h.generateMipmaps=!0,h.minFilter=1008,h.needsUpdate=!0;const l=new He({map:o,bumpMap:c,bumpScale:45e-6,roughness:.79,vertexColors:!0,side:2});return Kh.set(s,l),l}function yx(s,t){const e=new ui({transparent:!0,depthWrite:!1,side:2,vertexShader:"varying vec2 coord;void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 coord;void main(){float r=dot(coord,coord);gl_FragColor=vec4(.012,.006,.002,.73*(1.-smoothstep(.02,1.,r)));}"}),i=de(new An(s,t),e,!1);return i.rotation.x=-Math.PI/2,i}const tc=23.2,Ru=28.8,Mn=160,Ci=27,_n=s=>Wt*s/Mn;function Us(s,t,e=0){const i=(tc-e)*Math.cos(t)*(1+.061*Math.sin(t));return D((Ru-e)*Math.sin(t),Math.cos(s)*i,Math.sin(s)*i)}function _x(s){const t=xe(487+s),e=[],i=[0];for(;i.at(-1)<Mn;)i.push(Math.min(Mn,i.at(-1)+1+Math.floor(5*t())));const n=i.map(()=>.248+.127*(t()-.5));n[n.length-1]=n[0];let a=0;for(let r=0;r<Mn;r++){r>=i[a+1]&&a++;const o=_n(r),c=Math.cos(o),h=nt(n[a],n[a+1],(r-i[a])/(i[a+1]-i[a]))+.058*Math.sin(o*3+s)+.029*c+.034*(t()-.5),d=1-b(3,13,Math.abs(r-43));e[r]=nt(.243,h,b(.4,5,Math.abs(r-Ci)))-.238*d}return e}function bx(s,t){const e=s-Ci,i=1-b(e>0?17:9,e>0?22:14,Math.abs(e)),n=t?.079+.038*Math.sin(e*1.1+.8):.071+.046*Math.cos(e*.83+.1);return i*(n+.012*(1-b(0,3,Math.abs(e)))+.041*b(7,12,e))}const Pr=D(.79,0,.613).normalize();function Mx(s,t,e,i){const n=s.getAttribute("position"),a=D(),r=i?D(32.6,0,41.18):D(30.46,0,42.54);let o=0;const c=1.16;for(let l=0;l<n.count;l++){a.fromBufferAttribute(n,l).applyQuaternion(e).add(t).sub(r);const h=a.dot(Pr),d=a.x*Pr.z-a.z*Pr.x;h<-5.81||Math.abs(d)>=c||(o=Math.max(o,Math.sqrt(c*c-d*d)-h))}return o}function Sx(s){const t=xe(3113+s),e=_x(s),i=(v,g)=>e[v%Mn]+(g?1:-1)*bx(v,g),n=xx(s),a=new He({color:16772566,roughness:.46,bumpMap:n.bumpMap,bumpScale:26e-6,vertexColors:!0,side:2}),r=new He({color:16774885,roughness:.91,side:2}),o=new He({color:5258028,roughness:.99,side:2});function c(v,g,p,x,y,M=!1){const S=_n(g),T=v.add(x.x-(y?.x??0),x.y-(y?.y??0),x.z-(y?.z??0),g/Mn,.5+p/Math.PI),_=D((Math.sin(p)-.061*Math.cos(p*2))*.806,Math.cos(S)*Math.cos(p),Math.sin(S)*Math.cos(p)).normalize(),w=Pe(x.x*.31+s,x.z*.28+x.y*.12),A=M?.45:.34+.68*b(-.98,.52,_.y)+.044*w;return v.col.push(A,A*(M?.91:1),A*(M?.74:.987)),M&&_.negate(),v.normals.push(_.x,_.y,_.z),{n:T,normal:_,stain:w}}const l=new we;for(let v=0;v<=Mn;v++)for(let g=0;g<=64;g++){const p=(g/64-.5)*Math.PI,{n:x}=c(l,v,p,Us(_n(v),p));v&&g&&l.quad(x-66,x-1,x,x-65)}const h=de(l.finish(),n);function d(v){const g=new we,p=new we,x=new we,y=[];for(let w=0;w<=Mn;w++){const A=_n(w);for(let E=0;E<=36;E++){const I=nt(i(w,v),(v?1:-1)*1.57078,E/36),N=Us(A,I),{n:z,normal:R,stain:F}=c(g,w,I,N),G=w/Mn,O=.5+I/Math.PI,L=N.clone().addScaledVector(R,-.39),k=Pe(N.x*.77,N.z*.64+N.y*.42),B=Math.pow(.5+.5*Math.sin(35*A+3.27*F+I*2.57),4)*b(0,2,E)*(1-b(7,26,E));L.addScaledVector(R,-.19*B),p.add(L.x,L.y,L.z,G,O);const W=.235+.53*(1-E/36)**1.52+.13*F+.091*k-.098*B;if(p.col.push(W,W*(.83+.096*F),W*(.71+.081*k)),w&&E&&(g.quad(z-38,z-1,z,z-37,!v),p.quad(z-38,z-1,z,z-37,v)),!E){y.push(L);const Y=x.add(N.x,N.y,N.z,0,0);x.add(L.x,L.y,L.z,0,0),w&&x.quad(Y-2,Y,Y+1,Y-1)}}}const M=new ze;M.add(de(g.finish(),n),de(p.finish(),a),de(x.finish(),r));const S=new we,T=[];for(let w=0;w<17;w++){const A=(w%2?-1:1)*Math.floor(w*1.43);let E=_n(Ci+A),I=i(Ci+A,v);const N=(t()-.5)*.077,z=3+Math.floor(5*t());for(let R=0;R<=z;R++){const F=(.001+.004*(1-R/z))*t();for(const G of[-1,1]){const O=Us(E+G*F,I,-.042),L=S.add(O.x,O.y,O.z,0,0);G===1&&R&&S.quad(L-3,L-1,L,L-2)}I+=(v?1:-1)*(.007+.042*t()),E+=N+(t()-.5)*.069}T.push({at:w<3?0:.056*w,end:S.faces.length})}const _=de(S.finish(),o,!1);return M.add(_),{part:M,border:y,crack:_,marks:T}}const u=d(!1),f=d(!0),m=Bn.map(([v,g,p],x)=>{const y=new we,M=Us(_n(Ci+(v+g)*.5),e[Ci+v]),S=6,T=2*(S+1);for(let z=Ci+v;z<=Ci+g;z++)for(let R=0;R<=S;R++){const F=nt(i(z,!1)-.0012,i(z,!0)+.0012,R/S);for(const G of[!1,!0]){const O=Us(_n(z),F,G?.36:0),{n:L}=c(y,z,F,O,M,G);z>Ci+v&&R&&y.quad(L-T-2,L-2,L,L-T,G),z>Ci+v&&G&&(R===0||R===S)&&y.quad(L-T-1,L-T,L,L-1,R===S),(z===Ci+v||z===Ci+g)&&R&&G&&y.quad(L-3,L-2,L,L-1,z===Ci+g)}}const _=de(y.finish(),n),w=x%2?-1:1,A=D(4+w*(25+t()*14),.99+t()*.75,29+t()*17),E=(.51+t()*1.4)*w,I=new De().setFromUnitVectors(M.clone().normalize(),D(.31*E,.86,t()-.5).normalize()),N=lo(Qd(p)).base;return{shard:_,center:M,end:A,at:p,spin:E,flat:I,start:N,push:Mx(_.geometry,A,I,s)}});return{base:u,cap:f,flakes:m,whole:h}}function Zh(s,t,e,i){const n=new De().setFromEuler(s),a=D(0,-1,0).applyQuaternion(n.clone().invert()),r=Ru*a.x,o=tc*Math.hypot(a.y,a.z);let c=Math.atan2(r,o);for(let h=0;h<3;h++){const d=r*Math.cos(c)-o*Math.sin(c)+.061*o*Math.cos(2*c),u=r*Math.sin(c)+o*Math.cos(c)+.122*o*Math.sin(2*c);c+=d/Math.max(1,u)}c=i?Math.max(.173,c):Math.min(.285,c);const l=r*Math.sin(c)+o*Math.cos(c)*(1+.061*Math.sin(c));return{position:D(t,l+.84,e),rotation:n}}function lo(s,t=0,e=0){const i=s?.t??0,n=s?.open??0,a=s?.release??0,r=s?.effort??0,o=s?.tick??e,c=.024+.38*t+.052*o+.057*r+.028*(s?.quiver??0),l=.017+.071*t+.014*o-.041*r,h=s?.scramble??0,d=s?.settle??0,u=.072*h-.051*d,f=Zh(new Ai(c-.091*a,.11*a,l+.223*n+.24*a+u,"YXZ"),-5.2*n-5.3*a-2.3*h-1.6*d,7.1*t-2.4*a,!1),m=Math.max(0,i-Jd),v=b(.035,.617,m),g=m<=.5?0:.22*Math.sin((m-.5)*14)*Math.exp(-4.8*(m-.5)),p=nt(n,1.237,v)+.27*qt(m,.19,.493,.53,.796)+g,x=a*.352+.052*n,y=Zh(new Ai(c+.32*a,x,l-p,"YXZ"),tc*Math.sin(p)+6.95*(1-Math.cos(p))+2.44*n+21.4*a,7.1*t-2.7*n-15.1*a,!0),M=Us(_n(Ci),.243).applyQuaternion(f.rotation).add(f.position);return p<.18&&(y.position.y=nt(f.position.y,y.position.y,b(0,.18,p))),{base:f,cap:y,tooth:M}}function wx(s,t,e,i,n){const r=new we;for(let g=0;g<=8;g++)for(const p of[0,1]){const x=r.add(g,p,0,g/8,p),y=g/8,M=.86-.27*Math.sin(Math.PI*y);r.col.push(M,M*.83,M*.67),g&&p&&r.quad(x-3,x-2,x,x-1)}const o=r.finish(),c=de(o,new He({vertexColors:!0,side:2,roughness:.35,transparent:!0,opacity:.67,depthWrite:!1}),!1);c.frustumCulled=!1;const l=o.getAttribute("position"),h=D(0,-Math.cos(e),-Math.sin(e)),d=D().crossVectors(h,D(1,0,0)),u=D(),f=D(),m=D();return{film:c,update:(g,p,x)=>{const y=b(i,i+.128,g.t);u.copy(s).applyQuaternion(p.rotation).add(p.position),f.copy(t).applyQuaternion(x.rotation).add(x.position);const M=u.clone().addScaledVector(h,3.1).add(D(.8,-.97,.64));f.lerp(M,y);for(let S=0;S<=8;S++){const T=S/8,_=4*T*(1-T),w=Math.min(1,u.distanceTo(f)/16),A=n*(1-(.53+.32*w)*_)*(1-.81*y*T);for(const E of[0,1])m.lerpVectors(u,f,T).addScaledVector(h,(2.2-1.8*w)*_).addScaledVector(d,A*(E-.5)+_*.28*Math.sin(5*T+e)),m.y-=.53*_,l.setXYZ(S*2+E,m.x,m.y,m.z)}l.needsUpdate=!0,o.computeVertexNormals()}}}class jh{constructor(t){this.i=t,this.root.scale.setScalar(.001);const{base:e,cap:i,flakes:n}=this.parts=Sx(t);this.threads=[[9,4.62,2.19],[22,5.986,.41],[36,6.26,.72],[44,7.47,1.29],[58,7.75,.38],[138,7.56,2.73]].map(([a,r,o])=>wx(e.border[a],i.border[a],_n(a),r,o)),this.root.add(this.parts.whole,e.part,i.part,...n.map(a=>a.shard),...this.threads.map(a=>a.film))}i;root=new ze;parts;threads;pose(t,e,i=!1,n=0){const{base:a,cap:r,flakes:o}=this.parts,c=i?qt(t%6.35,1.8,1.87,1.9,2.21)+qt(t%6.35,2.27,2.38,2.45,2.88):0,l=lo(e,n,c),h=e?.open??0,{whole:d}=this.parts;d.visible=!e&&!i,d.position.copy(l.base.position),d.quaternion.copy(l.base.rotation);for(const u of[a,r]){const f=u===a?l.base:l.cap;u.part.visible=!d.visible,u.part.position.copy(f.position),u.part.quaternion.copy(f.rotation);const m=e?.breach??0;let v=0;for(const g of u.marks)m>=g.at&&(v=g.end);u.crack.visible=!!e||i,u.crack.geometry.setDrawRange(0,v)}for(const u of this.threads)u.film.visible=!!e&&h>.006,u.film.visible&&u.update(e,l.base,l.cap);for(const[u,f]of o.entries()){const{shard:m,at:v,center:g,end:p,spin:x}=f;if(m.visible=!d.visible&&u>0,!m.visible)continue;const y=e?e.t-v:-1,M=Math.max(0,y),S=y<0?l.base:f.start;m.position.copy(g).applyQuaternion(S.rotation).add(S.position),m.quaternion.copy(S.rotation);const T=K(M/(.144+.024*(u%4))),_=m.position.y;m.position.lerp(p,1-(1-T)**1.38),m.position.y=nt(_,p.y,T*T)+4.3*T*(1-T);const w=Math.max(0,M-(.144+.024*(u%4))),A=Math.sin(Math.min(Math.PI,w*36))*Math.exp(-w*16);if(m.position.y+=1.2*A,m.quaternion.slerp(f.flat,T),m.rotateX(Math.sin(T*Math.PI)*x+.35*A),m.rotateZ(x*T*(1-T)*1.43),e&&f.push&&e.settle>0){const E=Math.max(0,f.push-6.51*(1-e.settle)),I=E/f.push;m.position.addScaledVector(Pr,E),m.position.y+=.43*Math.sin(I*Math.PI),m.rotateY(.18*I*x)}}return l}}const Jh=`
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
`,Qh=`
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
`,Tx=D(1,1,1);class Ex{fromWorld={value:new Gt};toCup={value:new Gt};toCap={value:new Gt};closed={value:D()};wet={value:0};bind(t){const e=new Map;t.traverse(i=>{if(!(i instanceof Fe)||!(i.material instanceof He))return;const n=i.material,a=e.get(n);if(a){i.customDepthMaterial=a;return}const r={fromWorld:this.fromWorld,toCup:this.toCup,toCap:this.toCap,closed:this.closed},o=n.onBeforeCompile,c=n.customProgramCacheKey();n.customProgramCacheKey=()=>c+"-inShell",n.onBeforeCompile=(d,u)=>{o.call(n,d,u),Object.assign(d.uniforms,r),d.vertexShader=Jh+d.vertexShader.replace("#include <project_vertex>",Qh),d.fragmentShader=`varying float shelter;
`+d.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=shelter;
#include <opaque_fragment>`)};const l=new kl({depthPacking:3201,side:n.side}),h=i.geometry.hasAttribute("loosen");l.customProgramCacheKey=()=>h?"down-wet":"down-bare",l.onBeforeCompile=d=>{Object.assign(d.uniforms,r,{dampDown:this.wet}),d.vertexShader=Jh+d.vertexShader.replace("#include <project_vertex>",Qh),h&&(d.vertexShader=`attribute vec3 loosen;uniform float dampDown;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed-=loosen*dampDown;`))},i.customDepthMaterial=l,e.set(n,l)})}update(t,e,i){if(this.wet.value=e,this.closed.value.x=i?1:0,!i)return;t.updateWorldMatrix(!0,!1),this.fromWorld.value.copy(t.matrixWorld).invert();const{base:n,cap:a}=lo(i),r=(o,c)=>o.compose(c.position,c.rotation,Tx).invert();r(this.toCup.value,n),r(this.toCap.value,a),this.closed.value.y=1-b(1.84,3.44,i.t),this.closed.value.z=1-b(7.73,8.26,i.t)}}const td=new Map;function Ax(s,t){const e=s==="head",i=s==="wing",n=(e?2:i?4:0)+t,a=td.get(n);if(a)return a;const r=xe(19+t*233+(e?922:0)),o=new we,c=g=>{const p=e?1-.114*g.z*g.z+.064*g.y:1-.096*g.z;if(i){const y=1.02-.31*g.z,M=g.clone().multiply(D(3.88*y,6.1*y,10.35));return M.y+=.83*g.z+.83*Math.cos(g.z*3.2)-2.17*b(.12,.95,g.z),M.x+=(t?-.9:.9)*Math.sin(g.z*3.52),M}const x=g.clone().multiply(e?D(13.4*p,12.7,13.1):D(15.2*p,14.1*p,21.5));if(e){x.z+=.85*g.y,x.y-=1.53*Math.max(0,g.z);const y=Math.hypot((Math.abs(g.x)-.58)*1.04,(g.y-.087)*1.37);x.addScaledVector(g,.77*(1-b(.044,.43,y))*b(.42,.73,g.z))}else x.y+=2.57*g.z+.62*Math.sin(g.x*4);return x},l=g=>{const p=e?Math.hypot((Math.abs(g.x)-.58)*1.2,(g.y-.08)*1.22)+b(.69,.15,g.z):1,x=b(.189,.488,p),y=e?b(.12,.46,Math.abs(g.x)+Math.abs(g.y+.16)*.58+b(.9,.7,g.z)):1;return Math.min(x,y)};function h(g,p,x,y,M=0){const S=o.add(g.x,g.y,g.z,x,M);return o.normals.push(p.x,p.y,p.z),o.col.push(y,y,y),S}const d=(g,p)=>D(Math.sin(g)*Math.cos(p),Math.sin(p),Math.cos(g)*Math.cos(p));for(let g=0;g<=44;g++)for(let p=0;p<=64;p++){const x=d(p*Wt/64,(g/44-.5)*Math.PI),y=c(x),M=h(y,x,l(x),.94+.12*r());g&&p&&o.quad(M-66,M-65,M,M-1)}const u=o.pos.length,f=[];for(let g=0;g<(e?4500:i?804:4900);g++){const p=d(Wt*r(),Math.asin(2*r()-1)),x=c(p),y=l(p);if(y<.05||p.y<-.89||r()>y*.97)continue;const M=D(p.z,.07,-p.x).normalize(),S=D().crossVectors(p,M).normalize(),T=.52+.47*r(),_=r()>.89,w=(e?4.75:i?2.62:5.5)*(.31+.68*r()+.15*Pe(p.x*10,p.y*10))*y*(_?1.45:1),A=D(-p.x*.33,-.82,-.46-.67*p.y).addScaledVector(p,p.x*p.x*.33+.82*p.y+p.z*(.46+.67*p.y)).normalize(),E=Pe(4*p.x+3.7*p.z+t,4.1*p.y-2.4*p.x)-.5,I=.61*Math.sin(26*p.x+7*p.y+19*p.z+E*12)+E,N=b(.16,.75,T+E*.68),z=(r()-.5)*.68-.35*p.x,R=(.25+.51*r())*(e?.91:1.1);for(let F=0;F<(_?2:3);F++){const G=(r()-.5)*.64,O=(_?.057:.202)*(.46+.63*r()),L=x.clone().addScaledVector(M,G).addScaledVector(p,-.15);for(let k=0;k<=3;k++){const B=k/3,W=B*(1.15-.62*B),Y=L.clone().addScaledVector(p,w*W);Y.y-=B*B*w*(.65-.49*Math.max(0,p.y)),Y.z-=B*B*w*(.29+Math.max(0,p.z)*.34),Y.addScaledVector(M,(z*w+.18*G)*B*B),Y.addScaledVector(S,-B*.63*w*Math.max(0,p.y));const et=p.clone().addScaledVector(A,(i?.193:.158)*w*B).addScaledVector(M,(.63*z*w*B*B+I*(1.29*B+.47*Math.sin(B*4.4))+.39*Math.sin(4*B+z*7)+.47*Pe(p.x*3+4*B,p.z*6)+G*(1-B))*(i?.1:.077)).normalize(),V=c(et).addScaledVector(et,-.139+(.15+.23*N)*B+w*(.023+.13*N)*Math.sin(B*2.69));V.addScaledVector(M,G*.46*(1-B));const tt=Y.clone().addScaledVector(p,B*.43*w).addScaledVector(M,G*B*R*2.4),dt=p.clone().multiplyScalar(.88).addScaledVector(M,z*B*.78).normalize(),ut=O*(1.09-.95*B);for(const rt of[-1,1]){const ot=tt.clone().addScaledVector(M,ut*rt),pt=h(ot,dt,y,T*(.67+.43*B),.5+.5*B),ct=V.clone().addScaledVector(M,ut*rt*(1.045-.62*B));f.push(ot.x-ct.x,ot.y-ct.y,ot.z-ct.z),rt===1&&k&&o.quad(pt-3,pt-1,pt,pt-2)}}}}const m=o.finish(),v=new Float32Array(o.pos.length);return v.set(f,u),m.setAttribute("loosen",new Be(v,3)),i&&Rx(m),td.set(n,m),m}function Rx(s){const t=s.getAttribute("position"),e=s.getAttribute("normal"),i=D(0,.63,.92),n=D(),a=D(),r=new De;s.morphTargetsRelative=!0,s.morphAttributes.position=[],s.morphAttributes.normal=[];for(const o of[.51,-.31]){const c=new Float32Array(t.count*3),l=new Float32Array(t.count*3);for(let h=0;h<t.count;h++){a.fromBufferAttribute(t,h);const d=b(-.81,6.78,a.z)*o;d&&(r.setFromEuler(new Ai(d,-.19*d,-.31*d)),a.sub(i),n.copy(a).applyQuaternion(r).sub(a).toArray(c,h*3),a.fromBufferAttribute(e,h),n.copy(a).applyQuaternion(r).sub(a).toArray(l,h*3))}s.morphAttributes.position.push(new Be(c,3)),s.morphAttributes.normal.push(new Be(l,3))}}function Ko(s,t,e,i,n){const a=Ax(t,e),r=new He({vertexColors:!0,roughness:.94,side:2});return t==="wing"&&r.color.setRGB(.87,.799,.74),r.onBeforeCompile=o=>{Object.assign(o.uniforms,{moisture:i,ageDays:n,fuzz:{value:s.maps.down},face:{value:t==="head"?1:0}});const c=`varying vec3 p0; varying vec2 fur;uniform float moisture,ageDays;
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
    `)},de(a,r)}function ed(s){const t=new we,e=s?68:24,i=s?51:24,n=r=>2.51*Math.sin(r*2.72)-4.24*r**3,a=r=>.042+Math.pow(1-r,.57);for(let r=0;r<=i;r++){const o=r/i,c=(s?3.87:3.22)*a(o),l=K((6.01*Math.min(.74,o)-.15)/7.31),h=n(l)-.84*3.87*a(l),d=s?n(o):nt(-.94*o-.46,h+.51+.42*(1-o)+.15*b(.72,1,o),b(.12,.39,o));for(let u=0;u<=e;u++){const f=Wt*u/e-Math.PI/2,m=Math.sin(f),v=Math.hypot((o-.394)/.1,(m-.247+.27*(o-.34))/.154),g=s?1-b(.52,1.14,v):0,p=s?Math.exp(-13*(v-1.18)**2):0,x=s?(1-b(.22,.58,o))*b(-.86,.08,m):0,y=c-.61*g+.13*p+.23*x,M=d+m*y*(s?.84:.35),S=t.add(y*Math.cos(f),M,(s?7.31:6.01)*o,o,u/e),_=(.031+.072*o**2+.081*(1-b(.05,.53,o))+.098*x+.049*p)*(1-.98*g)*(.89+.19*Pe(o*62,m*13)),w=s?0:b(.27,.69,m)*(1-b(.69,.89,o));t.col.push(nt(_*(.936+.16*x+.15*o),.227,w),nt(_,.061,w),nt(_*(1.101-.26*o),.045,w)),r&&u&&t.quad(S-e-2,S-e-1,S,S-1)}}return de(t.finish(),new He({vertexColors:!0,side:2,roughness:.37}))}class id{constructor(t,e,i){this.i=i;const n=new He({color:12945012,roughness:.54}),a=new He({color:14139801,roughness:.55});this.torso.add(Ko(t,"body",i,this.wet,this.days)),this.skull.add(Ko(t,"head",i,this.wet,this.days));const r=ed(!0);r.position.set(0,-4.2,10.5),this.gape.position.set(0,-4.4,10.35),this.tooth=de(Se([D(0,0,-.395),D(-.012,.07,-.16),D(-.029,.16,.17),D(-.064,.224,.52)],.584,.022,15,1,.074).scale(1.05,1.49,1),a),this.tooth.position.set(.06,-3.88,16.85),this.skull.add(r,this.gape,this.tooth);const o=Ko(t,"wing",i,this.wet,this.days);for(const c of[-1,1]){const l=new ze,h=.645*c;l.rotation.y=h,l.position.set(c*7.37,.04,10.36);const d=ix(e,this.closed);this.eyes.push(d),l.add(d),this.skull.add(l);const u=c<0?o:o.clone();u.position.set(c*13.2,.9,0),this.stubs.push(u),this.torso.add(u);const f=new ze;f.position.set(c*8.21,-6.02,-5.7),f.add(de(Se([D(),D(c*3,-3.7,-1.2),D(c*5.3,-5.3,5.51)],2.63,1.56,10),n));for(let m=0;m<4;m++){const v=(m-1.51)*2.81,g=D(c*(6+v),-6,10.38-Math.abs(v)*.46),p=D(c*5.3,-5.3,5.51);f.add(de(Se([p,D(c*(5.4+v*.42),-6.6,8.15),g],.86,.53,7),n)),f.add(de(Se([g,g.clone().add(D(0,-.09,.95)),g.clone().add(D(0,-.71,1.43))],.51,.06,7),a))}this.torso.add(f),this.legs.push(f)}this.root.add(this.torso,this.skull),this.cradle.bind(this.root)}i;root=new ze;torso=new ze;cradle=new Ex;skull=new ze;legs=[];stubs=[];eyes=[];closed={value:1};gape=ed(!1);tooth;wet={value:0};days={value:0};beak=D();inside=D();emerge(t){const{t:e,roll:i,brace:n,thrust:a,strain:r,effort:o,breath:c,quiver:l,shoulder:h,rest:d,scramble:u,settle:f,peep:m,tryLift:v}=t,g=this.i===1,p=lo(t),x=.46*u+.78*a,y=.29*h+.43*n+.72*r,M=b(5.89,8.57,e),S=b(7.64,9.44,e),T=qt(e,8.41,8.81,8.91,9.4),_=.085*Math.sin(4.63*e+.56)*u;this.torso.position.set(-6.51+1.18*o+2.2*M+4.27*S+7.37*b(8.36,9.27,e)+4.74*f,21.37+.39*c+1.64*y+1.43*a-2.89*S-4.11*f+1.04*T,-1.61+1.2*y+3.84*M+6.65*S+5.62*f+.41*c*d),this.torso.rotation.set(-.065+.24*y-.13*a+.32*T-.13*d,1.41-.13*y-.38*M-.27*S-.16*f+_,-.046-.18*r-.26*a-.16*i+.29*d+.17*u+.044*c*d,"YXZ"),this.torso.scale.set(.921+.079*S+.009*c,.924+.057*S+.022*c+.035*o,.783+.082*M+.135*f);const w=this.skull,A=b(2.04,3.6,e),E=b(5.87,7.85,e),I=b(7.84,8.55,e),N=b(8.49,9.18,e),z=qt(e,8.87,9.17,9.26,9.62),R=(g?1:-1)*.09,F=.034*c+.029*l;w.scale.set(.93,.911,.94),w.rotation.set(-.592+.34*A+.23*E-.092*a+.17*I+.21*N+.052*z-.28*v+F,-.151-.55*A+.57*E+.54*I+.36*N+R*N+.057*u,.071+.79*A+.25*n-.23*r-.92*E-.48*N+.09*f+.13*v+.14*qt(e,14.39,14.78,15.18,15.74)+_,"YXZ");const G=p.tooth.clone(),O=G.clone().sub(p.base.position).normalize();G.addScaledVector(O,-1.26+2.19*t.tick+1.07*h+.27*c);const L=this.tooth.position.clone().multiply(w.scale).applyQuaternion(w.quaternion);w.position.copy(G).sub(L);const k=D(10.12+1.51*y+1.07*a+3.81*E+4.82*I+5.3*f+1.26*u,26.37+1.51*y+1.35*a-1.38*E-4.94*I-7.57*N-.88*z+4.91*v+1.53*u+.31*c+.24*l,3.2+1.38*y+2.12*a+6.8*E+11.35*I+4.37*i+4.4*f+.42*d*c);w.position.lerp(k,A),this.torso.updateMatrix();for(const B of[0,1]){const W=B?1:-1,Y=B?qt(e,7.24,7.71,7.92,8.39)+.54*T:qt(e,8.11,8.67,8.73,9.32)+.82*qt(e,9.65,10.09,10.21,10.67),et=this.legs[B];et.position.set(W*(4.1+2.04*S),-5.6,-5.77-2.1*Y),et.rotation.set(.43-.31*S-.33*Y+.081*l,W*(.038+.19*Y),W*(-.47+.28*S+.22*Y-.148*o));const V=this.stubs[B],tt=b(4.23,4.89,e)*(1-b(8.14,9.66,e)),dt=tt*(.74+.249*r+.092*n+.166*a),ut=B===0?dt:0,rt=B?.33+.42*Y-.24*u:.26+.32*tt+.23*d-.92*n-1.34*r-1.24*a+.23*qt(e,6.37,6.78,7.19,7.48)+.31*qt(e,7.81,8.23,8.42,8.96)-.73*u;if(this.flexWing(B,rt+.047*l),V.position.set(W*(12.14+2.14*i+1.67*ut),.61+2.26*y+.67*Y-1.94*d,.57+8.42*ut+3.93*i),V.rotation.set(-.17+.52*ut+.18*Y-.21*d,W*(.08+.86*ut+.49*x-.47*d),W*(-.23-.28*ut+.13*u+.076*l),"YXZ"),V.scale.set(1,1,1),!B){const ot=b(3.74,4.44,e)*(1-b(8.41,10.18,e)),pt=b(4.11,4.77,e)+.46*r+.52*a,ct=D(1.67+1.2*y+2.68*E+4.72*i,22.04+1.37*y-1.11*pt-5.61*i+.42*l,11.34+7.13*pt+1.26*E+2.76*i-1.11*qt(e,4.84,5.16,5.51,5.88)),Et=new De().setFromEuler(new Ai(.18+.16*n-.61*r+.28*M,-.35-.32*r-.45*a+.17*i,-.24-.42*M+.067*l,"YXZ"));V.position.lerp(ct.applyMatrix4(this.torso.matrix.clone().invert()),ot),V.quaternion.slerp(this.torso.quaternion.clone().invert().multiply(Et),ot),V.scale.set(1-.23*ot,1-.31*ot,1+.044*ot)}}return .05*o+.097*u+.5*m+.123*t.tick}flexWing(t,e){const i=this.stubs[t].morphTargetInfluences;i[0]=K(e),i[1]=K(-e)}restOn(t){t.load(this.root,this.torso.position,26,14),t.load(this.root,this.skull.position,21,12)}pose(t,e,i=0,n,a=0){const r=this.i,o=e+r*2.15;this.days.value=t,this.wet.value=n?.997-.062*n.settle:0;const c=(.001+t*125e-6+b(0,7,t)*47e-5)*(1-r*.028);this.root.scale.setScalar(n?.t!==void 0?.001:c);let l;if(n)l=Math.max(this.emerge(n),a*.52),r&&(this.root.scale.x*=-1);else{const d=b(1.5,12.4,t),u=b(4,17,t),f=o%6.7,m=Math.sin(o*5.04+.4*Math.sin(o*2.1)),v=qt(f,.21,.58,.75,1.72)+.42*qt(f,4.03,4.27,4.58,5.21),g=qt(f,1.98,2.09,2.12,2.39),p=Math.max(v*.48,i,a*.52);this.torso.position.set(.57*m,13.58+1.2*d+.45*m+1.67*p,-5.15+1.2*p),this.torso.rotation.set(-.098-.25*d-.15*p,-.08+.08*v,(.06*m+.15*g)*(r?-1:1),"YXZ"),this.torso.scale.set(1+.015*m,1+.028*m+.14*d,1);const x=6.9+d*3.2,y=1-b(0,7,t);this.skull.scale.set(1-.077*y,1-.114*y,1-.059*y),this.skull.position.set((r?1:-1)*(1.81-1.5*d)+.83*Math.sin(o*3.53)*p,16.6+u*11.5+x*p+.49*m+3.8*d,12.78-4.83*d+p*2.37);const M=(r?1:-1)*(.143+.31*v)+.037*Math.sin(o*3.24)+.31*g;this.skull.rotation.set(.29-.15*d-.49*p-.46*i+.037*m,M,(r?1:-1)*(.22-.161*d)+.18*v+.05*Math.sin(o*4.52),"YXZ"),l=Math.max(i,.28*v+.13*g,.63*a);for(const S of[0,1]){const T=S?1:-1;this.legs[S].position.set(T*(8.21-2.88*y),-6.02,-5.7),this.legs[S].rotation.set(.07+.14*g,.13*T,-T*(.107*g+.28*y)),this.flexWing(S,.28+.22*d-.43*p-.52*g),this.stubs[S].scale.setScalar(1),this.stubs[S].position.set(T*13.2,.9,0),this.stubs[S].rotation.set(-.18,.06*T,T*(-.16-.25*p-.106*g),"YXZ")}}this.gape.rotation.x=(n?.012:.061)+.96*l,this.tooth.visible=t<6;const h=1-qt(o%(r?5.8:7.13),2.66,2.73,2.81,2.91);this.closed.value=1-h*b(8.2,12,t);for(const d of[0,1])this.eyes[d].visible=t>8.2;return this.skull.updateMatrix(),this.root.updateMatrix(),this.cradle.update(this.root,this.wet.value,n),this.beak.set(0,-4.3-l,17).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),this.inside.set(0,-4.6,7.4).applyMatrix4(this.skull.matrix).applyMatrix4(this.root.matrix),K(l)}}const ki=ce(iu),Cu=s=>D(s?-.028:.026,0,s?.02:.047),Pu=s=>s?.name==="hatch"?s.time:s?.name==="siblings"?Gl(s.time,!0):-1;class Lu{group=new ze;chicks;eggs;bedding;constructor(t,e){this.eggs=[new jh(0),new jh(1)],this.chicks=[new id(t,e,0),new id(t,e,1)],this.bedding=new px(t),this.group.add(this.bedding.object,...this.eggs.map(i=>i.root),...this.chicks.map(i=>i.root))}pose(t,e,i,n,a,r,o,c=0){this.bedding.clear();const l=Pu(o);for(const h of[0,1]){const d=this.eggs[h],u=this.chicks[h],f=l>=0&&(o?.name==="hatch"?h===0:h===1),m=o?.name==="siblings"&&o.time>=Ol,v=f&&!m,g=h?-1:1,p=Cu(h),x=b(0,16,t[h]),y=v?Qd(l,!!h):void 0;if(d.root.visible=h>=e||v,d.root.visible){d.root.position.copy(p),d.root.rotation.y=h?.27:-.154,d.root.scale.x=.001*g;const{base:M,cap:S}=d.pose(i,y,v||h===e,h===0?r:0);d.root.updateMatrix(),this.bedding.load(d.root,M.position,35,24),this.bedding.load(d.root,S.position,31,25)}u.root.visible=h<e||v,u.root.visible&&(v?(u.root.position.copy(p),u.root.rotation.copy(d.root.rotation)):(u.root.position.set(g*(.028+x*.056),.0015,.033+g*.011+x*.017),u.root.rotation.set(0,g*(.38-.74*b(2,8,t[h]))+.24*Math.sin(i*.31+h),0)),u.pose(t[h],i,h===a?n:0,y,h===Math.max(0,e-1)?c:0),u.restOn(this.bedding))}}}class Cx{constructor(t,e){this.a=t,this.m=e,this.mate=new Ql(t,e,!0),this.shadow.position.copy(ki).add(D(-.068,.004,-.085)),this.portion=bl(),this.group.add(this.mate.group,this.shadow,this.portion)}a;m;group=new ze;mate;brood;adult=new Js;portion;delivery;drop;held=D();grip=0;heading=0;shadow=yx(.38,.35);last=null;meal=-50;share=0;received=!1;update(t,e,i,n){const a=t.air.time,r=t.brood;this.delivery=void 0;const o=t.courtship;if(this.group.visible=!!o?.found||r.attended&&(!!n||Rt(t.bird,hi)<88),!this.group.visible)return;if(t!==this.last&&(this.mate.resetPose(),this.last=t,this.received=!1,this.drop=void 0,this.meal=-50),this.brood&&(this.brood.group.visible=r.attended&&n?.name!=="loss"),o){const pt=o.wingmate,ct=Bt(pt,t.bird);this.portion.visible=this.shadow.visible=!1,this.mate.group.visible=!0;const Et=t.voices.pulse("answer",a),Pt=b(.34,.72,a-o.heard)*(1-b(1.46,1.79,a-o.heard)),Lt=Math.max(Pt,qt((a-o.launched)%8.61,3.08,3.51,4.08,4.52)),Dt=pt.flying?pt.heading+K($t(ct-pt.heading),-1.6,1.6)*Lt:ct,zt=o.chapter==="duet"?b(1.23,1.67,a-o.heard):0,Vt=!pt.flying&&t.home?.32*qt(a-o.heard,1.74,2.43,2.72,3.17):0;this.mate.update(pt,t.air,{bearing:nt(Dt,.19,zt),stance:nt(ct,1.04,zt),pitch:pt.flying?pt.gamma*.75-.074-.14*Lt:t.home?-.26-.31*Vt:-.12,call:Et,display:t.voices.display("answer",a),bow:Vt,listening:!pt.flying&&a-o.heard<1.75,eyelids:Vt*.81},i);return}const l=this.adult,h=this.mate,d=r.young.map(pt=>pt.age);t.air.skipping&&(this.meal=-50);const u=!t.air.skipping&&r.serving>0;u&&(!this.received||Math.abs(a-r.mealProgress*Hs-this.meal)>.08)&&(this.meal=a-r.mealProgress*Hs,this.share=(r.served+1)%Math.max(1,r.hatched),this.drop=void 0),t.feeding?(this.grip=b(.122,.173,t.offering),this.held.copy(e.catchPoint).lerp(e.bill,this.grip),this.heading=t.bird.heading):this.received&&r.servingPrey&&a-this.meal<2.35&&(this.drop={from:this.held.clone(),at:a,held:this.grip,heading:this.heading},this.meal=a-.72),this.received=u;const f=a-this.meal,m=f>5.51&&r.hatched===2?1:0,v=f-m*2.13,g=!r.servingPrey||!!this.drop,p=g?qt(f,.73,1.48,1.86,2.76):0,x=t.feeding?qt(f,1.21,2.34,2.67,3.52):0,y=r.hatched?qt(v,3.74,4.49,4.84,5.47):0,M=m?1-this.share:this.share,S=n?.name==="opening",T=n?.name==="loss",_=Pu(n),w=n?.name==="hatch"?qt(a,13.07,14.67,15.14,17.11):0,A=n?.name==="siblings"?b(Ol+.33,13.25,a):0,E=r.hatched===0?qt(S?a:a%21,8.08,9.61,10.17,11.55):0,I=t.encounters.alert?1:0,N=S?qt(a,4.9,7.47,12.44,15.63):_>=0?1-.79*A:Math.max(qt(a%17,1.65,3.59,8.75,10.75),qt(f,.39,2.25,7.32,9.03)),z=r.hatched?0:qt(S?a:a%21,9.43,10.21,11.17,14.97);if(this.portion.visible=!!r.hatched&&v>=3.794&&v<4.91,T){this.shadow.visible=!1,h.group.visible=a<12.58;const pt=ev(l,a,t.voices.pulse("answer",a));a<4.81&&(l.heading=.61,pt.bearing=2.03-.72*b(.2,.66,a)-.44*b(4.16,4.7,a),pt.pitch=-.31+.26*b(1.2,1.56,a)),h.update(l,t.air,{...pt,display:t.voices.display("answer",a)},i);return}this.brood||(this.brood=new Lu(this.a,this.m),this.brood.group.position.copy(ki),this.group.add(this.brood.group)),this.brood.pose(d,r.hatched,a,y,M,z,n,t.voices.pulse("hatchling",a)),this.shadow.visible=!0,h.group.visible=!0;const R=Math.max(t.voices.pulse("answer",a),t.voices.pulse("alarm",a),.37*t.voices.pulse("chitter",a)),F=Math.max(d[0],d[1]),G=b(3,16,F),O=K(1-.59*N-.37*G-.31*I-.12*R+.22*t.air.rain),L=2.31;l.x=ki.x-.088-.014*G+.065*p,l.z=ki.z-.127-.039*G+.068*p-(n?.name==="siblings"?.052*(1-A):0),l.y=ki.y+.251,l.heading=L,l.mode="perch",l.bank=l.pitch=l.beating=l.spread=0,l.spread=I*.35*(.91+.07*Math.sin(a*8));const k=qt(a%12,2.15,2.41,4.21,4.6),B=qt(a%12,6.53,6.91,8.41,9.06);let W=2.69-.91*k+.53*B,Y=-.16-.44*B+.046*Math.sin(a*1.4);S&&(W=2.38-.76*b(1.05,1.54,a)+.84*b(5.39,5.87,a)+.45*b(12.21,12.63,a),Y=-.19+.24*b(1.15,1.47,a)-.53*b(5.8,6.42,a)),_>=0&&(W=2.43-.26*b(8.12,8.8,_),Y=-.87+.28*qt(_,11.39,11.91,12.88,13.8)),A&&(W+=.63*A,Y+=.66*A),I&&(W=-2.7,Y=-.48);const et=r.hatched?qt(v,3.35,3.72,3.92,4.34):0,V=r.servingPrey??"vole";if(f>=0&&f<7.8){const pt=ki.clone().add(D(.054,.008+Ga[V]*.41,.105));this.delivery={kind:V,spot:pt,pull:et,age:f,fromCache:g,drop:this.drop}}const tt=r.hatched||V==="rabbit"?qt(f,2.692,3.041,3.349,3.731):0,dt=Math.max(E,y,et,w,p,tt*.58),ut=E>0?ki.clone().add(Cu(0)).add(D(-.006,.0466,.001+z*.007)):ki.clone().add(this.brood.chicks[M].beak).add(D(0,.003,0));et>0&&ut.lerp(this.delivery?.spot??ki.clone().add(D(.036,.025,-.032)),et),w>0&&ut.copy(ki).add(D(.0427,.0261+81e-5*Math.cos(a*14),.0796)),p>0&&ut.lerp(ce(ds(r.cache)),p),tt>0&&this.delivery&&ut.lerp(this.delivery.spot.clone().add(D(0,V==="rabbit"?.126:.072,0)),tt),x>0&&ut.lerp(e.bill,x);const rt=Math.max(dt,x,tt),ot=Math.atan2(ut.x-l.x,l.z-ut.z);if(W+=$t(ot-W)*rt,Y=nt(Y,-1.19,dt),Y=nt(Y,-.32,x),h.update(l,t.air,{bearing:W,stance:L,pitch:Y,call:R,display:t.voices.display("answer",a),listening:!1,settle:nt(O,.75,dt),bow:.72*dt+.46*x,touch:{point:ut,weight:rt},gape:.54*Math.max(x,y,et,p),gulp:r.hatched?0:qt(f,3.04,3.43,3.67,4.14),eyelids:.62*E+.45*et+.94*w},i),this.portion.visible){this.portion.position.copy(h.bill);const pt=this.brood.chicks[M],ct=b(4.59,4.91,v);this.portion.position.lerp(ki.clone().add(pt.beak),b(4.51,4.64,v)),this.portion.position.lerp(ki.clone().add(pt.inside),ct),this.portion.rotation.set(.48+.69*ct,0,.28),this.portion.scale.setScalar(.49)}}}const Xe=new Oi,yr=new Z,nd=new ee,sd=new ee,ad=new ee;class Px{constructor(t){this.geometry=t.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(t){return this.weightAttribute=t?this.geometry.getAttribute(t):null,this}build(){const t=this.indexAttribute,e=this.positionAttribute,i=this.weightAttribute,n=t?t.count/3:e.count/3,a=new Float32Array(n);for(let c=0;c<n;c++){let l=1,h=3*c,d=3*c+1,u=3*c+2;t&&(h=t.getX(h),d=t.getX(d),u=t.getX(u)),i&&(l=i.getX(h)+i.getX(d)+i.getX(u)),Xe.a.fromBufferAttribute(e,h),Xe.b.fromBufferAttribute(e,d),Xe.c.fromBufferAttribute(e,u),l*=Xe.getArea(),a[c]=l}const r=new Float32Array(n);let o=0;for(let c=0;c<n;c++)o+=a[c],r[c]=o;return this.distribution=r,this}setRandomGenerator(t){return this.randomFunction=t,this}sample(t,e,i,n){const a=this._sampleFaceIndex();return this._sampleFace(a,t,e,i,n)}_sampleFaceIndex(){const t=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*t)}_binarySearch(t){const e=this.distribution;let i=0,n=e.length-1,a=-1;for(;i<=n;){const r=Math.ceil((i+n)/2);if(r===0||e[r-1]<=t&&e[r]>t){a=r;break}else t<e[r]?n=r-1:i=r+1}return a}_sampleFace(t,e,i,n,a){let r=this.randomFunction(),o=this.randomFunction();r+o>1&&(r=1-r,o=1-o);const c=this.indexAttribute;let l=t*3,h=t*3+1,d=t*3+2;return c&&(l=c.getX(l),h=c.getX(h),d=c.getX(d)),Xe.a.fromBufferAttribute(this.positionAttribute,l),Xe.b.fromBufferAttribute(this.positionAttribute,h),Xe.c.fromBufferAttribute(this.positionAttribute,d),e.set(0,0,0).addScaledVector(Xe.a,r).addScaledVector(Xe.b,o).addScaledVector(Xe.c,1-(r+o)),i!==void 0&&(this.normalAttribute!==void 0?(Xe.a.fromBufferAttribute(this.normalAttribute,l),Xe.b.fromBufferAttribute(this.normalAttribute,h),Xe.c.fromBufferAttribute(this.normalAttribute,d),i.set(0,0,0).addScaledVector(Xe.a,r).addScaledVector(Xe.b,o).addScaledVector(Xe.c,1-(r+o)).normalize()):Xe.getNormal(i)),n!==void 0&&this.colorAttribute!==void 0&&(Xe.a.fromBufferAttribute(this.colorAttribute,l),Xe.b.fromBufferAttribute(this.colorAttribute,h),Xe.c.fromBufferAttribute(this.colorAttribute,d),yr.set(0,0,0).addScaledVector(Xe.a,r).addScaledVector(Xe.b,o).addScaledVector(Xe.c,1-(r+o)),n.r=yr.x,n.g=yr.y,n.b=yr.z),a!==void 0&&this.uvAttribute!==void 0&&(nd.fromBufferAttribute(this.uvAttribute,l),sd.fromBufferAttribute(this.uvAttribute,h),ad.fromBufferAttribute(this.uvAttribute,d),a.set(0,0).addScaledVector(nd,r).addScaledVector(sd,o).addScaledVector(ad,1-(r+o))),this}}function Lx(s,t){const e=new we,i=xe(t?4561:3942),n=new Fe(s,new Dl),a=new Px(n).setRandomGenerator(i).build(),r=D(),o=D(),c=D(),l=D(),h=D(),d=new ee,u=[];for(let v=0;v<(t?31600:39e3);v++){if(a.sample(r,o,void 0,d),r.y<(t?.07:.048)||r.z<(t?-.337:-.399))continue;const g=b(t?.23:.14,t?.34:.205,r.z),p=b(t?-.24:-.235,t?-.34:-.364,r.z),x=i(),y=b(.046,.134,r.y),M=(.007+(.018+.014*g)*x*x)*(1-p*.75)*(.52+.48*y);r.addScaledVector(o,-85e-5),l.set((i()-.5)*.36,-.55+.31*o.y+.28*g,.69+.24*g),l.addScaledVector(o,-o.dot(l)).normalize(),c.copy(r).addScaledVector(o,M*(.34+.32*g+.22*x)).addScaledVector(l,M*.87),h.crossVectors(o,l).normalize(),h.addScaledVector(o,(i()-.5)*.64).multiplyScalar((43e-5+i()*88e-5)*(1-p*.36));const S=d.x,T=d.y,_=e.add(r.x-h.x,r.y-h.y,r.z-h.z,S-22e-5,T);e.add(r.x+h.x,r.y+h.y,r.z+h.z,S+22e-5,T),e.add(c.x,c.y,c.z,S,T+34e-5),e.faces.push(_,_+1,_+2);for(let A=0;A<3;A++)e.normals.push(o.x,o.y,o.z);const w=i();u.push(.52,.61,.53+w*w*1.85)}n.material.dispose();const f=Ni([s,e.finish()]),m=new Float32Array(f.getAttribute("position").count).fill(1);return m.set(u,m.length-u.length),f.setAttribute("ticking",new Be(m,1)),f}function Dx(s){const t=xe(8422),e=[];for(const n of[-1,1])for(let a=0;a<10;a++){const r=D(n*.022,.229+a*.002,-.407+t()*.013),o=r.clone().add(D(n*.038,.006+.002*(a-5),-.013+t()*.026)),c=o.clone().add(D(n*(.028+t()*.026),-.014+.003*(a-5),.016+t()*.016));e.push(Se([r,o,c],46e-5,9e-5,4))}s.joints[1].add(de(Ni(e),new He({color:9866364,roughness:.63}),!1));const i=new He({color:5586995,roughness:.53});for(let n=0;n<4;n++){const a=n%2?1:-1,r=n<2,c=(r?[-.295,-.301,-.302,-.295,-.275]:[-.026,-.034,-.032,-.031,-.027]).map((l,h)=>{const d=a*(.052+.0097*h),u=r?.008:.016;return Se([D(d,u,l+.006),D(d,u+.001,l-.003),D(d+a*(h-2)*.0014,u-.007,l-.009)],.002,33e-5,5)});s.joints[4+n].add(de(Ni(c),i))}}const Du=_e(D(.014,.455,-.298),Jt(0,.87));function Ix(s){const t=s.getAttribute("position"),e=D(),i=D();for(let n=0;n<t.count;n++){e.fromBufferAttribute(t,n);const a=Math.max(b(.31,.46,e.y)*b(-.132,-.346,e.z),b(-.355,-.431,e.z));e.lerp(i.copy(e).applyMatrix4(Du),a),t.setXYZ(n,e.x,e.y,e.z)}return s.computeVertexNormals(),s}class rd{constructor(t,e){this.fox=e;const i=e?t.meshes.fox.clone().rotateY(-.924).translate(-.145,-.003,0).scale(.83,.82,.84):t.meshes.raccoon.clone().translate(0,.47,0).scale(.449,.402,.45);i.rotateY(Math.PI);const n=Lx(e?Ix(i):i,e),a=e?"fox":"raccoon",r=Ii(t.maps[a],t.maps[e?"fox-n":"raccoon-n"],.58,e?14206135:16777215);e||r.color.multiplyScalar(1.58),r.side=2,r.onBeforeCompile=c=>{c.uniforms.coatMap={value:t.maps.down},c.uniforms.redFox={value:e};const l=`varying float coatLevel; varying vec3 skin,grain;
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
      `)},e||(this.climb=new Vv),this.rig=new ps(n,r,e?8:12,(c,l,h)=>{const d=b(e?.21:.132,e?.322:.203,h),u=e?Math.max(b(.32,.465,l)*b(-.173,-.369,h),b(-.352,-.429,h)):b(.181,.252,l)*b(-.205,-.274,h),f=u*b(e?.563:.314,e?.633:.352,l),m=b(e?.346:.17,e?.161:.068,l)*(1-d),v=(h<(e?0:-.074)?0:2)+(c<0?0:1),g=e?0:m*b(.026,.099,l);return[1-u-m-d,u-f,f,d,...[0,1,2,3].map(p=>p===v?m-g:0),...e?[]:[0,1,2,3].map(p=>p===v?g:0)]}),e||Dx(this.rig);const o=new Jn(e?.0064:.0073,14,10);for(const c of[-1,1]){const l=new Fe(o,this.glint);e?l.position.copy(c===1?D(.161,.511,-.396):D(.125,.512,-.441)).applyMatrix4(Du):l.position.set(c*.0405,.265,-.3798),this.rig.joints[1].add(l)}}fox;climb;rig;glint=new He({color:1052427,roughness:.13,emissive:16768918});update(t,e){const i=e.time,n=this.fox,a=e.escape,r=this.rig.mesh,o=n?qr(e):du(e);r.position.copy(ce(o));const c=n?4.72-o.x+30*b(0,5,a):o.y,l=n?.595:.271,h=c/l,d=b(.09,.91,a);let u=1;if(n){const A=qr({...e,time:i+.04,escape:a?a+.04:0});u=b(.007,.23,Rt(o,A)/.04);const E=Bt(o,{x:.24,z:1.57}),I=$t(1.86-E)*b(0,.65,a);r.rotation.set(-.035,-E-I,0,"YXZ"),this.rig.mesh.position.y+=d*.028*(1+Math.cos(Wt*h))}else this.climb.pose(r,o.y);this.glint.emissiveIntensity=(t.vision?2.13:.055)*(.75+.25*Math.cos(2.6*i));const f=Math.cos(Wt*h)*u,m=(.005+.006*d)*u*Math.cos(Wt*h*2)+.0019*Math.sin(i*4.4),v=t.sinceCall,g=n?0:(1-b(7,21,Rt(o,t.bird)))*b(.115,.49,v)*(1-b(1.46,2.72,v)),p=b(.067,.166,v)*(1-b(.24,.42,v)),x=Pi(f*(n?.005:.015),m+.013*g,.015*g).multiply(Jt(.021*f+.084*g,n?0:-.091*f,(n?.038:.072)*f));this.rig.set(0,x);const y=t.young[e.child],M=Math.sin(1.25*i)+.22*Math.sin(6*i),S=n?-.14+.085*M+.51*b(.51,2,y.y-o.y):.17+.065*M+.051*f+.43*g+.67*d,T=n?(1-d)*K(-$t(Bt(o,y)+r.rotation.y),-.68,.68)+.09*Math.sin(2.18*i):-.31+.115*Math.cos(i*.7)+.052*f-.52*g-.53*d,_=n?D(.014,.455,-.298):D(0,.234,-.249),w=x.clone().multiply(_e(_,Jt(S-.22*d,T,-.048*Math.cos(1.8*i))));this.rig.set(1,w),this.rig.set(2,w.clone().multiply(_e(n?D(.009,.563,-.394):D(0,.322,-.295),Jt(-.21*d-.24*p+.17*Math.max(0,Math.sin(i*3.78))**14)))),this.rig.set(3,x.clone().multiply(_e(n?D(0,.39,.256):D(0,.176,.164),Jt(n?-.12-.44*d:-.13+.064*Math.cos(i*1.6)-.17*g,(n?.21:.068)*Math.sin(2.37*i)+f*(n?.14:.237)))));for(let A=0;A<4;A++){if(this.climb){const{wrist:F,elbow:G}=this.climb.grip(r.position,A);this.rig.set(4+A,F),this.rig.set(8+A,G);continue}const E=h+A%2*.5+(A<2?0:.38),I=E-Math.floor(E),N=b(.51,1,I),z=Math.sin(Math.PI*N)*u,R=(I-N-.254)*l*u;this.rig.set(4+A,Pi(0,z*.079,R))}}}class Zo{group=new ze;wings;constructor(t){const e=t.meshes.crow.clone().translate(0,-.27,-.042),i=e.getAttribute("position"),n=D();for(let r=0;r<i.count;r++){n.fromBufferAttribute(i,r);const o=b(-.117,-.198,n.y)*b(-.107,-.043,n.z),c=b(.049,.113,n.y)*b(-.003,.062,n.z);if(o>0&&(n.z-=o*.106,n.y+=o*.116),c>0){const l=D(0,.092,.084);n.lerp(n.clone().sub(l).applyAxisAngle(D(0,1),1.19).applyAxisAngle(D(1),-.46).add(l),c)}i.setXYZ(r,n.x*.79,n.y,n.z)}e.rotateX(.669).rotateY(Math.PI).scale(.86,.86,.86),e.computeVertexNormals();const a=new Fe(e,Ii(t.maps.crow));a.castShadow=a.receiveShadow=!0,this.wings=new Jl(t,void 0,!0),this.wings.group.scale.set(.713,.675,.514),this.group.add(a,this.wings.group)}update(t,e){const i="retreat"in t?t:null,n="time"in t?t:null,a=i?Vr(i,e):ml(n,e),r=i?i.t:n.time,o=i?Vr(i,e,r+.026):ml({...n,time:r+.026,escape:n.escape?n.escape+.026:0},e),c=i?.29*Math.sin((r-e*1.14)*1.62):(.52+.29*Math.sin(r*3.08+e))*(1-b(0,2,n.escape)),l=Math.atan2(o.y-a.y,Rt(a,o)),h=(r*(4.53+e*.138)+e*.57)%1,d=nt(.86,.04,b(-.4,.05,-l)*(1-b(0,1,n?.escape??0)));this.group.position.copy(ce(a)),this.group.position.y+=d*.019*Math.cos(Wt*h),this.group.rotation.set(l,-Bt(a,o),c,"YXZ"),this.wings.update({spread:1,phase:h,beating:d,tuck:0,flare:0,bank:c,alpha:0,dive:0},r)}}class Fx{constructor(t,e,i){this.a=e,this.mood=i,t.add(this.group)}a;mood;raccoon;fox;crows=[];rival;bird=new Js;group=new ze;update(t,e){const i=t.encounters.active,n=t.courtship?.attack;if(this.group.visible=!!(i||n),!(!i&&!n)){for(const a of this.group.children)a.visible=!1;if(n||i?.kind==="crows")this.crows.length||(this.crows=[new Zo(this.a),new Zo(this.a),new Zo(this.a)],this.group.add(...this.crows.map(a=>a.group))),this.crows.forEach((a,r)=>{a.group.visible=!0,a.update(n??i,r)});else if(i)if(i.kind==="rival"){this.rival||(this.rival=new Ql(this.a,this.mood),this.group.add(this.rival.group));const a=this.bird;a.setDown(Vs,Vs),a.heading=Bt(a,Ft);const r=i.escape;a.spread=b(0,.27,r),r&&(Object.assign(a,Ws(i)),a.mode="air",a.perch=null,a.heading=.64,a.feet=1-b(.16,.51,r),a.beating=a.spread*(1-b(2,4.2,r)),a.phase=r*3.58%1,a.pitch=.23,a.airTime=r),this.rival.group.visible=!0,this.rival.update(a,t.air,{bearing:a.heading+.18*Math.sin(i.time),pitch:.124,listening:!1,call:t.voices.pulse("rival",t.air.time),display:t.voices.display("rival",t.air.time)},e)}else{const r=i.kind==="fox"?this.fox??=new rd(this.a,!0):this.raccoon??=new rd(this.a,!1);r.rig.mesh.parent||this.group.add(r.rig.mesh),r.rig.mesh.visible=!0,r.update(t,i)}else return}}}const Lr=D(-.032,.397,-.05),_r=D(0,.23,0),Nx=D(-.035,.381,-.15),Iu=Jt(0,Math.PI);function Ux(){const s=new we;for(let e=0;e<=10;e++){const i=e/10,n=.012*(1-.68*i*i);for(let a=0;a<=12;a++){const r=a*Math.PI/6,o=Math.sin(r)*(.0049-.002*i),c=s.add(Math.cos(r)*n,o-.008*i*(.76+.24*i),-.0194*i,0,0);a<6?s.col.push(.082,.021,.016):s.col.push(.024,.019,.015),e&&a&&s.quad(c-14,c-13,c,c-1)}}const t=de(s.finish(),new He({vertexColors:!0,roughness:.59,side:2}));return t.position.set(-.035,.394,-.131),t.visible=!1,t}function kx(s){const{full:t,firstHead:e}=_l(s.meshes.juvenile.clone().applyMatrix4(Iu),Lr,0),i=new Jn(1,52,29),n=i.getAttribute("position");for(let N=0;N<n.count;N++){const z=n.getX(N),R=n.getY(N),F=n.getZ(N),G=b(.13,.52,R),O=.004*Math.cos(17*z+6*R)+.0024*Math.sin(31*z-9*R),L=.051+.04*G+.011*b(.33,.77,Math.abs(z))+O*G,k=1+.016*Math.sin(21*z+8*R)*Math.cos(11*F+6*z)+.008*Math.sin(39*z+41*R)*Math.cos(41*F-17*R);n.setXYZ(N,-.034+z*.099*k,.42+R*.111*k,-.047+F*(F<0?L:.094)*k),i.getAttribute("uv").setX(N,-2)}i.computeVertexNormals();const a=Ni([t,i]),r=a.getAttribute("position"),o=a.getAttribute("normal"),c=a.getAttribute("uv"),l=a.getIndex(),h=new we,d=xe(32654),u=new Float32Array(l.count/3),f=D(),m=D(),v=D(),g=D(),p=D(),x=D(),y=D(),M=D(),S=D();let T=0;for(let N=0;N<l.count;N+=3)y.fromBufferAttribute(r,l.getX(N)),M.fromBufferAttribute(r,l.getX(N+1)).sub(y),S.fromBufferAttribute(r,l.getX(N+2)).sub(y),u[N/3]=T+=M.cross(S).length();const _=[],w=[];for(let N=0;N<17600;N++){const z=T*d();let R=0,F=u.length-1;for(;R<F;){const Et=R+F>>1;u[Et]<z?R=Et+1:F=Et}const G=l.getX(R*3),O=l.getX(R*3+1),L=l.getX(R*3+2),k=Math.sqrt(d()),B=k*d(),W=1-k,Y=(Et,Pt)=>Et.fromBufferAttribute(Pt,G).multiplyScalar(W).addScaledVector(M.fromBufferAttribute(Pt,O),k-B).addScaledVector(S.fromBufferAttribute(Pt,L),B);Y(f,r),Y(m,o).normalize();const et=f.x+.035,V=f.y,tt=f.z;if(V<.07||V>.544||m.y<-.81)continue;const dt=tt<-.106&&Math.abs(et)<.062&&V>.453&&V<.492;if(!dt&&tt<-.09&&Math.abs(et)<.061&&V>.373&&V<.472)continue;const ut=V>.463,rt=m.z+.2*m.y,ot=(.006+d()**1.45*.019)*(V<.17?.48:1),pt=c.getX(G)*W+c.getX(O)*(k-B)+c.getX(L)*B,ct=c.getY(G)*W+c.getY(O)*(k-B)+c.getY(L)*B;g.copy(f).addScaledVector(m,-.0022);for(let Et=0;Et<(dt?6:2);Et++){const Pt=33e-5+d()*94e-5,Lt=Et*1.35+d()*.57;v.set(rt,.12*d(),-m.x).normalize().applyAxisAngle(m,Lt).multiplyScalar(Pt);const Dt=ot*(.48+d()*.58);p.copy(f).addScaledVector(m,Dt*.51),p.y+=Dt*(ut?.22:-.82),p.z+=Dt*(.51+d()*.35),p.x+=Dt*(.77*d()-.385+.25*Math.sin(44*tt+18*V)),dt&&(p.z=f.z-Dt*.52,p.x=f.x+Dt*(-et*3+(d()-.5)*.7),p.y=f.y-Dt*(.36+.37*d())*b(.453,.47,V)),x.lerpVectors(g,p,.52).addScaledVector(m,Dt*.25),x.x+=Dt*.096*Math.sin(130*V+52*et);const zt=h.add(g.x-v.x,g.y-v.y,g.z-v.z,pt-46e-5,ct);h.add(g.x+v.x,g.y+v.y,g.z+v.z,pt+46e-5,ct),v.multiplyScalar(.54),h.add(x.x-v.x,x.y-v.y,x.z-v.z,pt-25e-5,ct+54e-5),h.add(x.x+v.x,x.y+v.y,x.z+v.z,pt+25e-5,ct+54e-5),h.add(p.x,p.y,p.z,pt,ct+.0011),h.faces.push(zt,zt+2,zt+1,zt+1,zt+2,zt+3,zt+2,zt+4,zt+3);for(let Vt=0;Vt<5;Vt++)_.push(+(G>=e)),h.normals.push(m.x,m.y,m.z),Vt===4?w.push(p.x-g.x,p.y-g.y,p.z-g.z):Vt>1?w.push(x.x-g.x,x.y-g.y,x.z-g.z):w.push(0,0,0)}}const A=r.count,E=Ni([a,h.finish()]),I=new Float32Array(E.getAttribute("position").count*3);return I.set(w,A*3),E.setAttribute("strand",new Be(I,3)),{shape:E,head:N=>N<A?N>=e:!!_[N-A]}}const od=new WeakMap;function zx(s,t,e,i,n){const a=Ii(s.maps.mantle,s.maps["mantle-n"],.48);return a.onBeforeCompile=r=>{Object.assign(r.uniforms,{ageDays:e,downMap:{value:s.maps.down},rainOnDown:i,warmth:{value:n?0:1},edgeLight:t.keyLight,solarDir:t.sunDir});const o=`varying vec3 raw,coatNormal; varying float hood; uniform float ageDays,rainOnDown;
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
    `)},a}class Kr{constructor(t,e,i){this.i=i;let n=od.get(t);n||(n=kx(t),od.set(t,n));const a=n.shape.getAttribute("uv");this.rig=new ps(n.shape,zx(t,e,this.age,this.wet,i),11,(r,o,c,l)=>{if(a.getX(l)<-1)return[0,0,0,0,0,0,1];if(n.head(l)){const g=b(.468,.516,o);return[0,1-g,g]}const h=Math.abs(.887*r-.462*c),d=.462*r+.887*c,u=Math.max(b(.056,.118,h),b(.014,.126,d));if(o>.271){const[g,p,x,y]=Eu(o);return[g*(1-u),0,0,0,0,0,0,p,x,y,g*u]}const f=b(.198,.09,o)*b(.023,.096,c),m=b(.146,.071,o)*(1-f),v=1-m-f;return[v*(1-u),0,0,r<0?m:0,r<0?0:m,f,0,0,0,0,v*u]}),this.eyes=new Su(e,Iu),this.rig.joints[1].add(this.eyes.group,this.lower),this.wings=new Jl(t,this.wet),this.wings.group.visible=!1,this.mesh.add(this.wings.group)}i;eyes;lower=Ux();rig;age={value:0};wet={value:0};wings;displayAge=0;azimuth=new Ua;elevation=new Ua;extension=0;gathering=0;gaze=0;roll=0;tilt=0;last=-1;stance=new wu;neck=new Au;previous=null;beak=D();inside=D();get mesh(){return this.rig.mesh}pose(t){const e=this.i,i=t.young[e],n=t.brood.young[e];if(this.mesh.visible=i.visible&&(i.leaving!==null||Je(i,t.bird)<97),!this.mesh.visible)return;const a=t.air.time,r=K(a-this.last,0,.12),o=this.previous!==i||a-this.last>.3;this.previous=i,this.last=a,this.wet.value=t.air.wet;const c=Je(i,t.bird),l=K($t(Bt(i,t.bird)-i.heading),-1.58,1.58),h=(1-b(4,12,c))*(1-i.jump),d=(a+e*5.7)%(e?13.8:16.1),u=d<2.1?-.38:d<4.76?.44:d<6.1?.08:d<9.3?-.67:d<11.8?.46:.03,f=t.voices.pulse(e?"begHigh":"beg",a),m=h*(i.alert||t.carry||i.reaching||i.calling||i.approachingParent?1:d<4.76?.12:e?.87:.62),v=i.hunting?0:(nt(u*(1-i.jump),l,m)+.025*Math.cos(a*1.6+e))*(1-i.cling)*(1-i.scamper)*(1-i.peck),g=e&&i.approachingParent&&!i.enRoute&&!i.calling?i.crouch:0,p=((d<2.1?.135:d<4.76?-.074:.008)*(e?1.17:.81)+.255*g)*(1-i.jump)-.06*f,x=i.hunting,y=t.practice?.child===e?t.practice.time-ln:x?.stage==="eat"&&x.caught?x.age*.82:-1,M=t.brood.serving>0&&!t.brood.servingPrey&&t.brood.recipient===e?t.brood.mealProgress:-1,S=Math.max(qt(y,.342,.573,.703,.944),qt(M,.527,.669,.71,.888)),T=x?.stage==="watch"?Math.atan2(x.target.y-i.y-.23,Je(x.target,i)):x?.stage==="down"?-.31:(d<2.1?-.22:.027)+.36*f+.32*i.reaching-.62*i.peck-.27*Number(i.alert);o&&(this.azimuth.reset(),this.elevation.reset(),this.extension=i.spread,this.gathering=0),this.gaze=o?v:this.azimuth.update(this.gaze,v,24,7.26,r),this.roll=o?p:oe(this.roll,p,7,r);const _=nt(T+.73*S-.51*g,.42+.086*i.step,i.cling);this.tilt=o?_:this.elevation.update(this.tilt,_,21,5.97,r);const w=1-b(.008,.092,Math.abs((a+e*2.1)%(e?5.61:7.68)-3.82));this.eyes.update(1-t.air.sunlight+.21*t.air.dusk+.89*(1-b(21,47,n.age)),Math.max(w,.82*i.peck));const A=this.stance;o||i.jump>.08||i.enRoute||i.cling||i.scamper?A.reset(i.heading,0):A.update(i.heading+this.gaze,i.heading,r),this.displayAge=o?n.age:oe(this.displayAge,n.age,3.78,r),o&&this.neck.reset();const E=Math.max(qt(y,.055,.183,.308,.396),.72*qt(y,.427,.594,.697,.862),.78*qt(M,.319,.465,.631,.753));this.draw({...n,age:this.displayAge},i,a,f,r,E)}portrait(t){const e=new Ki(this.i);e.heading=Math.PI+(this.i?.3:-.24),e.x=this.i?.165:-.165,e.crouch=.12*(1-b(24,39,t.age)),this.stance.reset(e.heading,0),this.roll=this.i?-.081:.04,this.tilt=-.03,this.gaze=Math.PI-e.heading,this.eyes.update(.26+.84*(1-b(21,47,t.age)),0),this.mesh.visible=!0,this.neck.reset(),this.extension=this.gathering=0,this.draw(t,e,0,0,0)}draw(t,e,i,n,a,r=0){const o=this.i,c=this.age.value=t.age,l=b(21,63,c),h=b(25,37,c),d=.03+.4*b(22,25,c)+.19*b(34,49,c)+.38*b(55,95,c),u=this.stance,f=e.jump,m=f*e.spread,v=.0052*Math.sin(i*(o?3.54:3.13)+o*2.47)*(1-f),g=.058*e.crouch+u.dip+.058*(1-h)*(1-f),p=-(1.06+.113*l)*m*(1-.41*e.flare)-.23*e.peck-.096*e.reaching-.112*e.crouch+.14*e.cling-.17*e.scamper,x=Pi(u.shift,v-g+.012*n,0).multiply(_e(_r,Jt(p,-.48,-u.shift))).multiply(je(1.18-.21*l-.14*m,.71+.29*l+.07*m,1.165-.18*l-.22*m+v));this.rig.set(0,x);const y=b(.1,.68,e.spread)*(.57+.43*l);if(y){const N=Jt(0,.48).multiply(je(1-.215*y,1-.19*y,1-.58*y)).multiply(Jt(0,-.48)),z=_r.clone().add(D(.026*y,0,.051*y));this.rig.set(10,x.clone().multiply(_e(_r,N,z)))}else this.rig.set(10,x);const M=this.neck.follow(this.gaze,this.tilt,a),S=Lr.clone().applyMatrix4(x);S.x+=(.008*Math.sin(this.gaze)+.022*M.turn+.003*Math.sin(i*1.43+o))*(1-f);const T=e.enRoute?(.006+.005*l)*e.beat*m*Math.cos(Wt*e.phase):0;S.y+=.011+.018*n+.019*e.reaching-.022*e.peck-.021*m-T,S.z-=.047*e.reaching+.011*m+.034*e.peck;const _=_e(Lr,Jt(this.tilt-e.pitch*.69,-this.gaze+$t(u.bearing-e.heading),this.roll+e.bank*.68).multiply(je(1.21-.19*l,1.065-.06*l,1.14-.12*l)),S);this.rig.set(1,_),this.neck.pose(this.rig,7,Lr,x,S,m,n,e.beat*m,e.peck,0);const w=Math.max(n,r,e.reaching*.75*(1-e.peck));this.lower.visible=w>.03,this.lower.rotation.x=-w*.62,this.lower.scale.y=.72+.28*w,this.rig.set(2,_.clone().multiply(_e(D(-.034,.48,-.058),Jt(1.09*m+.41*Number(e.alert)+.086*M.motion,.34*M.turn).multiply(je(.66+.34*d,d*(1-.44*m),.71+.29*d)))));const A=1-.21*b(23,29,c)-.79*b(34,64,c);this.rig.set(6,_.clone().multiply(_e(D(-.034,.421,-.047),je(.64+.36*A,.53+.47*A,.62+.38*A))));const E=fu(t,o);for(let N=0;N<2;N++){const z=N?1:-1,R=N?u.right:u.left,F=(e.stride+.5*N)%1,G=b(.5,1,F),O=Math.sin(G*Math.PI),L=(F-G-.25)/E,k=1-e.scamper-e.cling,B=Math.max(0,z*e.step)*.019*k+R.lift+.036*O*e.scamper+e.cling*(.038-.237*L),W=e.step*.022*z*k+.223*e.scamper*L-e.cling*(.078-.062*O),Y=Pi(0,B+.111*m*(1-e.flare)+.008*(1-h),W+.09*m-.192*e.flare*m).multiply(Jt(-.54*m+.87*e.flare+e.cling*(.78-.49*O),$t(u.bearing-R.bearing)-.48)).multiply(je(1,.46+.54*h,1));this.rig.set(3+N,Y)}this.rig.set(5,_e(_r,Jt(-1.18*m-.28*e.crouch,-.48)).multiply(je(.89,.82+.18*l,.75+.25*l))),this.mesh.scale.setScalar(E),this.mesh.position.set(e.x,e.y,e.z),this.mesh.rotation.set(e.pitch,-u.bearing,-e.bank,"YXZ"),this.mesh.updateMatrix(),this.beak.copy(Nx).applyMatrix4(_).applyMatrix4(this.mesh.matrix),this.inside.set(-.035,.401,-.122).applyMatrix4(_).applyMatrix4(this.mesh.matrix);const I=.51+.49*b(35,64,c);this.wings.group.position.set(u.shift,.184+.049*l-g+v,0),this.wings.group.scale.set(I,I,.83+.17*I),e.spread<this.extension-1e-4?(this.extension=oe(this.extension,e.spread,15,a),this.gathering+=a):(this.extension=e.spread,this.gathering=0),this.wings.update({spread:this.extension,phase:e.phase,beating:e.beat,tuck:0,flare:e.flare,bank:e.bank,alpha:.09,dive:0},i,0,void 0,this.gathering||void 0)}}class Bx{constructor(t,e){this.species=t;const i=t==="rabbit",n=t==="vole",a=i?e.meshes.rabbit.clone():e.meshes.rat.clone().translate(-.019,0,-.022);if(a.rotateY(Math.PI),n){const o=a.getAttribute("position");for(let c=0;c<o.count;c++){const l=o.getY(c),h=o.getZ(c),d=b(.032,.083,h)*b(.064,.023,l);o.setX(c,o.getX(c)*(1-.67*d-.13*b(.173,.215,l))),o.setY(c,l-.017*b(.174,.219,l)),o.setZ(c,h*(1-.52*d))}a.computeVertexNormals()}const r=yu(e,t);this.rig=new ps(a,r,4,(o,c)=>{const l=b(i?.206:.133,i?.277:.178,c),h=l*b(i?.318:.189,i?.379:.22,c),d=b(i?.116:.047,i?.033:.016,c);return[1-d-l,d,l-h,h]}),this.group.add(this.rig.mesh)}species;rig;group=new ze;active=-1;pose(t,e){const i=this.species==="rabbit",n=t.mode==="startle"||t.mode==="still",a=K(t.speed*3),r=t.stride*Wt,o=Math.max(0,Math.sin(r))*(i?.052:.014)*a,c=(i?-.264:-1.06)+(n?.17:0)+Math.cos(r)*a*.067,l=i?D(0,.082,.031):D(0,.044,.031),h=i?D(0,.261,-.068):D(0,.168,-.022),d=_e(l,Jt(c).multiply(je(1,1+.061*a*Math.cos(r),1))),u=d.clone().multiply(_e(h,Jt(-c*.86+(n?.09:-.28)+Math.sin(e*3.4)*.034,Math.sin(e*2)*.125))),f=u.clone().multiply(_e(D(0,i?.306:.184,i?-.092:-.022),Jt(-.63*a+.06*Math.sin(e*17))));this.rig.set(0,d),this.rig.set(1,Pi(0,0,Math.sin(r)*a*(i?.042:.012))),this.rig.set(2,u),this.rig.set(3,f);const m=i?.66:this.species==="vole"?.674:.557;this.group.scale.set(m*(i?1:1.13),m*(i?.89:1),m),this.group.position.set(t.x,t.y+o,t.z),this.group.rotation.set(0,-t.heading,0)}}class Ox{constructor(t,e,i){this.scene=t,this.a=e,this.mood=i,this.visitors=new Fx(t,e,i),this.stores=new Zv(t,e),this.young=[new Kr(e,i,0),new Kr(e,i,1)],this.food=new vx(t,e),t.add(...this.young.map(n=>n.mesh));for(const n of["vole","mouse","rabbit"])for(let a=0;a<7;a++){const r=new Bx(n,e);this.pool.push(r),t.add(r.group)}}scene;a;mood;nursery;get mother(){return this.nursery?.mate}young;visitors;pool=[];food;stores;detail(t,e){this.stores.detail(t,e),this.food.detail(t,e)}prepare(t,e){if(this.young.forEach(i=>i.pose(t)),t.feeding&&!t.brood.attended&&t.brood.recipient<0){const i=t.offering,n=D().copy(ds(t.brood.cachedBefore));n.y+=t.brood.servingPrey==="rabbit"?.123:.073,e.touch={point:n,weight:b(.391,.504,i)*b(.734,.578,i)}}if(t.feeding&&t.brood.recipient>=0){const i=this.young[t.brood.recipient],n=t.offering,a=this.young[1-t.brood.recipient],r=t.brood.sharing&&a.mesh.visible,o=r?b(.363,.492,n)*b(.831,.722,n):b(.37,.506,n)*b(.715,.583,n);if(i.mesh.visible&&o>0){const c=i.beak.clone();if(r){const l=b(.544,.674,n);c.lerp(a.beak,l),c.y+=.037*Math.sin(Math.PI*l)}e.touch={point:c,weight:o}}}}update(t,e,i,n){(t.brood.attended||t.courtship?.found)&&!this.nursery&&(this.nursery=new Cx(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery?.update(t,e,i,n),this.visitors.update(t,i);const a=t.air.time,r=t.bird,o=this.mood.disturbance.value;for(const f of o)f.set(0,-50,0,0);o[0].set(r.x,r.y-.15,r.z,.43+.35*r.beating);const c=t.life.animals.filter(f=>f.mode!=="hidden"&&Rt(f,r)<40).sort((f,m)=>Rt(f,r)-Rt(m,r));for(const f of this.pool)f.group.visible=!1,f.active=-1;let l=1;const h=t.hunter;h&&o[0].set(h.x,h.y,h.z,.85);const d=t.encounters.active;if(d?.kind==="fox"){const f=qr(d),m=t.young[d.child];o[l++].set(f.x,f.y,f.z,.74),o[t.home?0:l++].set(m.x,m.y,m.z,.53)}if(t.practice){const f=wn(t.practice),m=t.young[t.practice.child];o[l++].set(f.x,f.y,f.z,1.25),o[t.site===t.practice.site?0:l++].set(m.x,m.y,m.z,.84)}for(const f of c){const m=this.pool.find(v=>v.species===f.species&&v.active===-1);m&&(m.group.visible=!0,m.active=f.id,m.pose(f,a+f.id),l<o.length&&o[l++].set(f.x,f.y,f.z,Ge[f.species].length*1.38+.062))}const u=t.practice;if(u&&u.time<ln){const f=this.pool.find(m=>m.species===u.kind&&m.active===-1);if(f){const m=wn(u);f.group.visible=!0,f.pose({...m,mode:"running",speed:u.time>.7?Ge[u.kind].run:0,stride:a*6.3,heading:Bt(m,wn(u,u.time+.02))},a)}}this.food.update(t,e,this.young,this.nursery),this.stores.update(t.brood,this.young[t.brood.recipient],Rt(r,yn)<22,this.food.visibleStores,i)}}function Gx(s){const t=xe(2881),e=[],i=[];for(let c=0;c<7900;c++){const l=t()*28,h=t()*22,d=t()*28;e.push(l,h,d,l,h,d),i.push(0,.086+t()*.255)}const n=new li;n.setAttribute("position",new Oe(e,3)),n.setAttribute("end",new Oe(i,1));const a={value:0},r=new ui({transparent:!0,depthWrite:!1,uniforms:{...s,amount:a},vertexShader:`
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
  `}),o=new If(n,r);return o.frustumCulled=!1,{object:o,amount:a}}function Hx(s){const t=xe(889),e=[];for(let r=0;r<940;r++)e.push(t()*22,t()*16,t()*22);const i=new li;i.setAttribute("position",new Oe(e,3));const n=new ui({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   `}),a=new Nf(i,n);return a.frustumCulled=!1,a}class Vx{rain;dust;constructor(t,e){this.rain=Gx(e),this.dust=Hx(e),t.add(this.rain.object,this.dust)}update(t,e,i){this.rain.amount.value=t,this.rain.object.visible=t>.012,this.dust.visible=e<13&&t<.1&&i<.12}}const Fs=520,os=400;class Wx{constructor(t,e,i){this.renderer=t,this.a=e;const n=D(-.55,.57,.6).normalize(),a={...i,night:{value:0},sun:{value:1},sunDir:{value:n},ambientLight:{value:new Zt(.24,.255,.29)},keyLight:{value:new Zt(.93,.79,.58)}};this.mood=a,this.birds=[new Kr(e,a,0),new Kr(e,a,1)];const r=new Zs(16771265,2.16);r.position.copy(n);const o=new Zs(16768689,3.24);o.position.set(.88,.62,-.73);const c=de(Se([D(-.55,-.057,-.036),D(-.161,-.05,0),D(.16,-.045,0),D(.46,-.029,-.03)],.061,.039,19),Ii(e.maps.bark,e.maps["bark-n"]));this.perch=c,this.scene.add(...this.birds.map(l=>l.mesh),c,r,o,new Qr(14806271,13350289,1.66)),this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0)}renderer;a;scene=new ka;camera=new ta(-.416,.416,.32,-.32,.1,4);birds;perch;nursery;mood;target=new Ei(Fs,os,{samples:4,colorSpace:wi});cache=new Map;draw(t){const e=t.hatched!==void 0;if(this.perch.visible=!e,e&&!this.nursery&&(this.nursery=new Lu(this.a,this.mood),this.scene.add(this.nursery.group)),this.nursery&&(this.nursery.group.visible=e),e){const h=this.nursery;h.group.scale.setScalar(4.19/(1+t.ages[0]*.057)),h.pose(t.ages,t.hatched,3.51,0,-1,0),this.camera.position.set(.37,1.9,2.13),this.camera.lookAt(0,.092,.085)}else this.camera.position.set(0,.337,2.7),this.camera.lookAt(0,.258,0);this.birds.forEach(h=>h.mesh.visible=!e),e||this.birds.forEach((h,d)=>h.portrait({age:t.ages[d],strength:t.strength[d],full:1,feeds:0,behind:0}));const i=this.renderer,n=i.getRenderTarget(),a=i.getClearColor(new Zt),r=i.getClearAlpha(),o=new Uint8Array(Fs*os*4);try{i.setRenderTarget(this.target),i.setClearColor(0,0),i.clear(),i.render(this.scene,this.camera),i.readRenderTargetPixels(this.target,0,0,Fs,os,o)}finally{i.setRenderTarget(n),i.setClearColor(a,r)}const c=new ImageData(Fs,os),l=Fs*4;for(let h=0;h<os;h++)c.data.set(o.subarray(h*l,(h+1)*l),(os-1-h)*l);return c}show(t,e){const i=[e.hatched??-1,...e.ages,...e.strength].map(a=>a.toFixed(3)).join("/");let n=this.cache.get(i);n||(n=this.draw(e),this.cache.size>=6&&this.cache.delete(this.cache.keys().next().value),this.cache.set(i,n)),t.width=Fs,t.height=os,t.getContext("2d")?.putImageData(n,0,0)}}class Xx{constructor(t,e){this.renderer=t,this.a=e;const i=this.renderer,n=this.scene;i.shadowMap.enabled=!0,i.shadowMap.type=1,this.light=new Rv(n,e);const a=this.light.mood;this.terrain=new Hv(n,e,a,i),this.forest=new ex(n,i,e,a),this.owl=new Ql(e,a),this.owl.group.traverse(r=>r.layers.enable(1)),n.add(this.owl.group),this.fauna=new Ox(n,e,a),this.weather=new Vx(n,a),this.lens=new Pv(i),this.lens.prepare(n,this.camera.lens),i.initTexture(e.maps.feathers)}renderer;a;scene=new ka;camera=new wv;owl;light;lens;terrain;forest;fauna;weather;quality="auto";scale=1;frame=0;mean=0;samples=0;adaptive=1;width=0;height=0;adapt=0;gallery;clearing;portrait(t,e){this.gallery??=new Wx(this.renderer,this.a,this.light.mood),this.gallery.show(t,e)}resize(t,e,i=this.quality){this.width=Math.max(1,t),this.height=Math.max(1,e),this.quality!==i&&(this.adaptive=1),this.quality=i;const a=Math.min(devicePixelRatio,Math.sqrt((i==="high"?475e4:i==="low"?75e4:i==="balanced"?149e4:245e4)/(this.width*this.height)));this.scale=a*(i==="auto"?this.adaptive:1),this.camera.resize(this.width,this.height),this.lens.resize(Math.max(1,Math.round(this.width*this.scale)),Math.max(1,Math.round(this.height*this.scale)))}timing(t){if(this.quality!=="auto"||t<=0||t>.18||this.frame<40||(this.mean+=t,this.samples++,this.samples<90))return;const e=this.mean*1e3/this.samples;this.mean=this.samples=0;const i=this.adaptive;e>32&&(this.adaptive=K(this.adaptive-.16,.52,1)),e<18.8&&(this.adaptive=K(this.adaptive+.08,.52,1)),Math.abs(i-this.adaptive)>.001&&this.resize(this.width,this.height)}update(t,e,i){const n=t.bird,a=t.air,r=this.camera,o=i?.attention()??r.attention(t,e);this.fauna.prepare(t,o),this.owl.update(n,a,o,e),i||r.update(t,this.owl,e),this.adapt=oe(this.adapt,t.vision?1:0,t.vision?1.16:3.9,e);const c=t.ripple;this.light.mood.ripple.value.set(c.x,c.z,c.at),this.fauna.update(t,this.owl,e,i),i?.name==="loss"?(this.clearing||(this.clearing=new av(this.a),this.scene.add(this.clearing.group)),this.clearing.group.visible=!0,this.clearing.update(i.time)):this.clearing&&(this.clearing.group.visible=!1),i&&i.frame(r,this.owl,this.fauna.mother),this.weather.update(a.rain,n.agl,a.night);const l=i?.name==="loss"&&i.time>5&&i.time<12.66?this.fauna.mother.group.position:this.owl.group.position;this.light.update(a,l,!n.flying&&!t.listening)}draw(t){const e=this.renderer,i=t.bird,n=this.camera,a=this.quality==="low"||this.adaptive<.76;this.owl.detail(n.lens,a),this.fauna.detail(n.lens,a),this.fauna.mother?.detail(n.lens,a),this.forest.update(i),this.terrain.update(i.x,i.z),(!a||this.frame%2===0)&&this.terrain.river.draw(e,this.scene,n.lens),e.shadowMap.autoUpdate=!a||this.frame%2===0,this.lens.draw(this.scene,n.lens,t.air,n.focus,n.aperture*(a?.63:1),this.adapt),this.frame++}}const Dr=["fair","breeze","showers","mist"],ec={fair:"Clear",breeze:"Rising wind",showers:"Rain",mist:"Ground mist"};class qx{hour=19.36;day=1;time=0;weather="fair";wind={x:0,z:0};drift={x:0,z:0};windSpeed=0;windFrom=0;rain=0;fog=0;wet=0;groundWet=0;solar=0;sunBearing=.27;sunlight=0;dusk=0;night=0;rate=1;advancing=0;get skipping(){return this.advancing>0}get phase(){return this.hour<5.2||this.hour>=21.1?"Night":this.hour<6.7?"First light":this.hour<18.45?"Daylight":this.hour<19.83?"Golden hour":"Twilight"}constructor(){this.update(0,{x:0,z:0})}advance(t=!1,e=!1){if(e){this.advancing=(this.hour<5.2?5.52:29.52)-this.hour;return}if(t){this.advancing=(this.hour>=19.24?43.32:19.32)-this.hour;return}const i=[5.52,9.2,19.32,20.24,22,29.52].find(n=>n>this.hour+.08);this.advancing=i-this.hour}stop(){this.advancing=0}change(){this.weather=Dr[(Dr.indexOf(this.weather)+1)%Dr.length]}update(t,e){this.time+=t;const i=this.time;if(this.advancing>0){const l=Math.min(this.advancing,Math.max(.22,this.advancing*1.55)*t);this.advancing-=l,this.hour+=l}else this.hour+=t*this.rate/270;this.hour>=24&&(this.hour-=24,this.day++);const n=(this.hour-5.56)*Math.PI/14.35;this.solar=Math.sin(n)*.82,this.sunBearing=.275+(n-Math.PI)*.84,this.sunlight=b(-.04,.095,this.solar),this.dusk=1-b(.03,.36,Math.abs(this.solar)),this.night=b(-.015,-.235,this.solar);const a=this.weather==="showers";this.rain=oe(this.rain,a?.82:0,1.1,t),this.fog=oe(this.fog,this.weather==="mist"?1:a?.38:0,.72,t),this.wet=K(this.wet+(this.rain>.08?t*this.rain*.024:-t*.009)),this.groundWet=oe(this.groundWet,this.rain,this.rain>.08?.097:.004+this.sunlight*.014,t);const r=.34*Math.sin(i*.57+e.z*.012)+.24*Math.sin(i*.186-e.x*.042)+.12*Math.cos(i*1.63),o=a?3.35:this.weather==="breeze"?4.35:this.weather==="mist"?.48:1.24;this.windSpeed=t===0?o:oe(this.windSpeed,o*K(1+r*.56,.5,1.55),2.5,t),this.windFrom=(293+18*Math.sin(i*.043)+5*Math.sin(.45*i+e.x*.05))*$1;const c=$e(this.windFrom+Math.PI);this.wind.x=c.x*this.windSpeed,this.wind.z=c.z*this.windSpeed,this.drift.x+=t*this.wind.x,this.drift.z+=t*this.wind.z}vertical(t){return this.windSpeed*(Math.sin(t.x*.18+this.time*.25)*.047+Math.cos(t.z*.21-this.time*.63)*.027)}get moonlight(){return nt(.5,1,.5+.5*Math.cos((this.day-1)/29.5*Wt))}}const Yx=new Set(["pause","resume","guide","settings","map","notes","fullscreen","look","quiet","sound","instrument","view","night"]),$x=new Set(["home","perch","wait","dusk","weather","watch"]),Kx=3,Zx=7,jx=.3,Jx=2.6;function Qx(s,t,e){for(let i=2;i<=e+5;i+=1.5)if(Fi(s.x+t.x*i,s.z+t.z*i)<.35)return!1;for(const i of ru){const n=i.x-s.x,a=i.z-s.z,r=n*t.x+a*t.z;if(!(r<1.4||r>e+6)&&Math.abs(n*t.z-a*t.x)<i.radius+1.7)return!1}return!0}class ty{constructor(t){this.world=t}world;stage=null;held=!1;reason=null;attempts=0;prey=null;distance=0;moved=()=>{};ended=t=>{};perch=null;spot={x:0,z:0};waiting=null;taught=new Set;missAt=0;since=0;loud=0;clock=0;get active(){return this.stage!==null}get calm(){return this.world.air.windSpeed<Jx}get card(){return this.stage?this.stage==="retry"?this.reason:this.waiting?this.waiting:this.stage==="glide"||this.stage==="approach"?null:this.stage:null}begin(){const t=this.world,e=t.bird;if(this.stage)return!0;if(!e.perch)return t.say(e.flying?"Settle on a perch to begin the lesson":"Fly up to a perch to begin the lesson"),!1;if(t.carry)return t.say("Deliver or eat your catch before the lesson"),!1;if(!this.calm)return t.say("Too windy for the lesson · It works best in calm air"),!1;const i=this.choose(e.perch);if(!i)return t.say("This perch is too low for the lesson · The nest tree works well"),!1;this.perch=e.perch,this.spot=i;let n=1/0;for(const a of t.life.animals){if(a.species==="rabbit")continue;const r=Rt(a,this.spot)+(a.mode==="hidden"?30:0);r<n&&(n=r,this.prey=a)}return this.attempts=0,this.taught.clear(),this.missAt=t.missAt,t.air.stop(),t.abort(),t.listen(!1),this.settle(),this.stage="listen",!0}choose(t){const e=Bt(t,Vl(t)),i=this.world.air.wind;let n=null,a=1/0;for(let r=0;r<24;r++){const o=(r%2?1:-1)*Math.ceil(r/2)*.2618,c=t.angle+o;if(Math.abs($t(c-e))<.9)continue;const l=$e(c),h=t.y+$n-Ie(t.x+l.x*10,t.z+l.z*10);if(h<Kx)continue;const d=i.x*l.x+i.z*l.z,u=K(1+d/Zx,.5,1.3);for(const f of[0,1.5,-1.5]){const m=K(Math.max(8+.5*h,2*h),9,22),v=K(m*u,7,Math.max(m,2.8*h))+f,g=Math.abs(o)+Math.abs(f)*.1+Math.max(0,-d)*jx;g>=a||!Qx(t,l,v)||(a=g,n={x:t.x+l.x*v,z:t.z+l.z*v})}}return n}suits(t){return!!t&&!!this.choose(t)}settle(){const t=this.prey,e=this.spot,i=this.world.air.time;t.x=e.x,t.z=e.z,t.y=Ie(e.x,e.z),t.den={x:e.x,z:e.z},t.mode="still",t.until=i+.9,t.speed=t.alarm=t.steps=0,t.nextNoise=i+.25,t.heardAt=i,t.sound={x:e.x,z:e.z},t.volume=.9}tend(){const t=this.prey,e=this.world.air.time,i=Rt(t,this.spot);t.mode!=="forage"&&t.mode!=="still"?this.settle():i>4?this.settle():i>1.4&&(t.heading=Bt(t,this.spot)),t.alarm=t.steps=0,e-t.heardAt>2.4&&(t.nextNoise=Math.min(t.nextNoise,e))}fail(t){const e=t==="high"||t==="wide"||t==="adrift";this.reason=e&&this.loud>.5?"flapped":t,this.waiting=null,this.held=this.world.bird.flying,this.stage="retry"}hold(t){this.waiting=t,this.held=!0}learned(t){this.taught.has(t)||(this.taught.add(t),this.world.progress("step"))}release(){this.learned(this.waiting),this.waiting==="glide"&&(this.stage="approach"),this.waiting=null,this.held=!1,this.since=this.world.bird.airTime}launch(){const t=this.world,e=this.prey;e.heardAt=Math.max(e.heardAt,t.air.time-1),e.mode==="hidden"&&this.settle(),t.pursue(e),this.missAt=t.missAt,this.loud=this.clock=0,this.learned("launch"),this.stage="glide"}again(){const t=this.world;this.attempts++,t.perchAt(this.perch),this.settle(),this.missAt=t.missAt,this.held=!1,this.reason=null,t.listen(!0),t.attend(this.prey),this.stage="find",this.moved()}stop(t=!1){this.stage&&(this.stage=this.waiting=this.prey=this.reason=null,this.held=!1,this.ended(t))}update(){const t=this.world,e=t.bird,i=this.prey;if(!(!this.stage||!i))switch(e.flying||(this.distance=Rt(e,i)),this.stage){case"listen":this.tend(),e.flying?this.fail("adrift"):t.listening&&(t.attend(i),this.learned("listen"),this.stage="find");break;case"find":this.tend(),e.flying?this.fail("adrift"):t.listening?t.selected!==i&&t.attend(i):this.stage="listen";break;case"glide":case"approach":{if(i.steps=0,t.input.beat&&(this.loud+=e.airTime-this.clock),this.clock=e.airTime,t.carry){this.stage="caught",t.caught>1&&t.progress(),this.since=t.air.time;break}const n=t.missAt>this.missAt;if(!e.flying)this.fail(n?t.miss:"landed");else if(n)this.fail(t.miss);else if(t.guide||e.airTime>16||Rt(e,i)>60)this.fail("adrift");else if(this.waiting){const a=t.input;(this.waiting==="glide"?a.pitch<-.3||Math.abs(a.bank)>.3:a.feet)&&this.release()}else if(this.stage==="glide"){if(e.airTime<.38)break;this.taught.has("glide")?this.stage="approach":this.hold("glide")}else!this.taught.has("talons")&&Rt(e,i)<K(8.5+(e.agl-3)*1.1,8.5,13.5)&&e.airTime>this.since+.15&&this.hold("talons");break}case"caught":(!t.carry||e.flying||t.air.time-this.since>24)&&this.stop(!0);break}}act(t){if(!this.stage)return!1;const e=this.world;return t==="skip"?(this.stop(),!0):t==="confirm"?(this.stage==="retry"?this.again():this.waiting?(this.waiting==="talons"&&(e.strikeTime=5),this.release()):this.stage==="caught"?this.stop(!0):this.stage==="listen"?e.listen(!0):this.stage==="find"&&this.launch(),!0):Yx.has(t)?!1:this.held?!0:this.stage==="caught"?!1:t==="hunt"?(this.stage==="listen"?e.listen(!0):this.stage==="find"?this.launch():e.pursue(this.prey),!0):$x.has(t)}}const ey={start:14.36,seconds:2.2,gain:1.1,notes:[[14,30,.45],[34,58,.68],[96,141,1],[151,179,.83]]},iy={start:21.64,seconds:2.17,gain:-1,notes:[[20,32,.48],[34,85,.83],[109,149,1],[158,197,.75]]},ny={start:44.8,seconds:2.24,gain:-1.7,notes:[[15,27,.44],[27,67,.88],[94,138,1],[154,189,.89]]},sy={start:65.33,seconds:1.85,gain:.7,notes:[[12,23,.38],[34,88,1],[107,149,.82]]},ay={start:80.26,seconds:2.28,gain:1.2,notes:[[15,33,.66],[37,79,.95],[106,154,1],[156,202,.81]]},ry={start:102.32,seconds:2.35,gain:-3.1,notes:[[16,34,.48],[38,81,.83],[111,156,1],[167,203,.9]]},oy={start:123.16,seconds:2.38,gain:-2.5,notes:[[15,33,.61],[37,81,.94],[106,139,1],[163,198,.84]]},ly={start:154.77,seconds:2.52,gain:-1.9,notes:[[9,25,.52],[31,80,.86],[113,155,1],[174,207,.78]]},cy={start:174.1,seconds:2.54,gain:-3.5,notes:[[14,29,.37],[38,90,.86],[123,166,1],[184,222,.88]]},hy={start:204.12,seconds:2.77,gain:-.9,notes:[[9,26,.49],[33,49,.66],[49,77,.76],[112,156,1],[176,211,.88],[232,253,.4]]},dy={start:227.06,seconds:2.71,gain:-2.2,notes:[[18,31,.46],[44,60,.6],[61,100,.78],[137,181,1],[201,235,.85]]},uy={start:297.29,seconds:2.05,gain:-.1,notes:[[15,62,1],[82,120,.81],[137,160,.39]]},fy={start:18.06,seconds:.74,gain:-1,notes:[[12,53,.79]]},py={start:54.32,seconds:1.04,gain:-6.2,notes:[[17,76,1]]},my={start:118.04,seconds:.8,gain:-2.1,notes:[[10,58,.79]]},gy={start:180.54,seconds:.8,gain:-3.7,notes:[[19,64,.89]]},vy={start:193.6,seconds:.82,gain:-3.8,notes:[[15,62,.94]]},xy={start:279.4,seconds:.86,gain:-7.1,notes:[[17,61,1]]},yy={cove:ey,close:iy,rise:ny,short:sy,hollow:ay,carry:ry,ridge:oy,drift:ly,far:cy,extra:hy,split:dy,two:uy,softCry:fy,highCry:py,rasp:my,sharp:gy,lowCry:vy,rough:xy},Fu={call:{clip:"call",offset:0,seconds:2.78,notes:[[10,31,.73],[47,66,.87],[69,85,.89],[84,122,.94],[149,201,1],[215,247,.96]]},reply:{clip:"reply",offset:0,seconds:2.78,notes:[[12,31,.75],[46,65,.91],[66,81,.92],[80,114,1],[144,161,.84],[160,193,.93],[206,240,.88]]}};let ld=0;for(const[s,t]of Object.entries(yy))Fu[s]={clip:"voices",offset:ld/100,seconds:t.seconds,notes:t.notes},ld+=Math.round(100*t.seconds);const _y={valley:["call","drift","ridge","split","carry","hollow","far"],fork:["hollow","close","call","short","drift"],air:["two","ridge","short","hollow","cove"],nest:["drift","call","cove","short","carry"],guard:["extra","split","carry","call","far"],vigil:["far","short","drift","two","hollow","call"],opening:["cove"],loss:["ridge"]},by={valley:["reply","rise","split","close","hollow"],fork:["rise","reply","cove","softCry","close"],air:["softCry","close","sharp","reply","short","rasp"],nest:["cove","reply","short","lowCry","rise"],guard:["highCry","sharp","rough"],vigil:[],opening:["split"],loss:["hollow"]},My=["carry","extra","ridge","far","drift"],Sy=["rough","highCry","sharp","lowCry","rasp"],wy={chitter:[[[0,10,.51],[14,24,.76],[29,40,.62],[44,53,.34]],[[0,11,.63],[16,26,.89],[32,45,.46]],[[0,9,.43],[12,22,.76],[25,36,.97],[39,51,.68],[53,64,.45]]],pip:[[[0,13,.89],[19,28,.42]],[[0,18,.77]],[[0,10,.61],[27,38,.95],[42,52,.4]],[[0,9,.57],[13,30,.82]]],hatchling:[[[0,22,.93],[54,69,.55]],[[0,26,.82]],[[0,15,.94],[22,41,.64]],[[0,17,.73],[34,48,.95],[61,73,.45]]],beg:[[[0,65,1]],[[0,42,.9],[57,87,.57]],[[0,76,.79]],[[0,28,.6],[33,98,1]]],begHigh:[[[0,41,1],[58,101,.76]],[[0,27,.74],[39,72,.96],[79,99,.54]],[[0,56,.86]],[[0,34,.94],[47,85,.77]]]};function Ty(s,t){if(!s)return 0;const e=(t-s.at)*s.rate;if(e<0||e>s.seconds+.06)return 0;let i=0;for(const[n,a,r]of s.notes){const o=(e*100-n)/(a-n);o>-.09&&o<1.07&&(i=Math.max(i,r*b(-.09,.34,o)*b(1.07,.59,o)))}return K(i)}function cd(s,t,e){if(s<3||t<s)return t%s;const i=Math.floor(t/s),n=o=>{const c=Array.from({length:s},(h,d)=>d);if(o===0)return c;const l=xe(Math.imul(o,2654435761)^e);for(let h=s-1;h>0;h--){const d=Math.floor(l()*(h+1)),u=c[h];c[h]=c[d],c[d]=u}return c},a=n(i);let r=t%s;return r<2&&a[0]===n(i-1)[s-1]&&(r=1-r),a[r]}class Ey{sounding=new Map;repeats=new Map;ends(t){const e=this.sounding.get(t);return e?e.at+e.seconds/e.rate:-1/0}pulse(t,e){return Ty(this.sounding.get(t),e)}display(t,e){const i=this.sounding.get(t);if(!i||i.seconds<1.1)return 0;const n=(e-i.at)*i.rate,a=i.notes[i.notes.length-1][1]/100;return b(.018,.3,n)*b(a+.37,a-.12,n)}clear(){this.sounding.clear(),this.repeats.clear()}say(t,e,i,n){if(t==="answer"&&e==="vigil")return;const a=this.repeats.get(t)??0;this.repeats.set(t,a+1);const r=n??a,o=t.charCodeAt(0)*3137+e.length*71,c=xe(Math.imul(r+1,2654435761)+o),l=this.sounding.get(t);let h;if(t==="call"||t==="answer"||t==="rival"||t==="alarm"){const d=t==="call"?_y[e]:t==="answer"?by[e]:t==="rival"?My:Sy,u=cd(d.length,r,o);let f=d[u];f===l?.name&&d.length>1&&(f=d[(u+1)%d.length]);const m=Fu[f],g=m.seconds<1.1?.99:t==="rival"?.843:t==="answer"?1.092:f==="call"?.987:.932,p=e==="vigil"?r?.72:.94:e==="fork"?.87:e==="air"?.9:1;h={...m,name:f,at:i,rate:g*(.979+.042*c()),level:p*(.965+.07*c())}}else{const d=wy[t],u=cd(d.length,r,o),f=d[u];h={notes:f,name:t+u,offset:0,seconds:f[f.length-1][1]*.01,at:i,rate:.948+c()*.106,level:.85+.21*c()}}return this.sounding.set(t,h),h}}const ic=7.8,br=39.62,Ea=46.8,hd=so(),jo=Gr.map(s=>({...Ft,...s})),dd=[{x:31,y:Ft.y+6.2,z:-17},{x:26,y:Ft.y+4.3,z:15}];class Ml{phase="dawn";time=0;birds=[new Js,new Js];paths=[];steer=0;rise=0;outbound=0;flySince=0;heard=0;get airborne(){return this.phase==="flight"||this.phase==="credits"}get gathered(){return this.phase==="listening"||this.phase==="ready"}get quiet(){return this.phase==="listening"||this.airborne}get shade(){return this.airborne?b(Ea-3.37,Ea,this.time):0}get leading(){return this.airborne?b(16,29,this.time):0}get voice(){return this.phase==="listening"&&this.heard>0?this.heard-1:-1}firstLight(t){this.phase==="dawn"&&(t.air.stop(),t.air.hour=5.854,t.air.weather="fair",t.air.update(0,t.bird),t.messageTime=0,this.phase="call",this.time=0)}call(t){if(!(this.phase!=="call"||!t.home||t.carry)){t.listen(!1),this.phase="listening",this.time=0,this.heard=0,this.paths=dd.map((e,i)=>new uu(e,jo[i],i?-1:1,!0)),t.messageTime=0;for(const e of t.young)Object.assign(e,dd[e.i]),e.visible=!1,e.calling=0,e.peck=e.reaching=e.scamper=e.cling=e.step=0,e.alert=!1}}launch(t){if(this.phase==="listening"){this.phase="call",this.time=0;for(const e of t.young)e.visible=!1}else if(this.phase==="ready")return this.phase="flight",this.time=0,this.flySince=0,this.birds.forEach((e,i)=>e.setDown(jo[i],jo[i])),t.abort(),t.listen(!1),!0;return!1}returnToFork(t,e,i,n){const a=t.young[e],r=this.paths[e],o=this.time-ic-e*2.32;if(o<0)return!1;const c=r.length/(e?8.38:9.74)+.31,l=c-o,h=.9,d=K((l>h?o:c-h/2-Math.max(0,l)**2/(2*h))/(c-h/2)),u=r.sample(d),f=b(-.235,.065,-l),m=b(-.03,.31,-l),v=b(.17,1.14,-l),g=b(.78,.22,l),p=1-m;return a.visible=!0,Object.assign(a,u.p),a.heading=u.heading+$t(Bt(a,t.bird)-u.heading)*v,a.jump=1-f,a.bank=u.bank*(1-g),a.pitch=nt(u.pitch,.3,g)*a.jump,a.flare=g*p,a.spread=(1-.13*f)*p,a.beat=(.08+.87*Math.max(b(.84,.16,o),g))*p,a.phase=(a.phase+i*(4.38+e*.17))%1,a.crouch=.712*b(-.07,.086,-l)*b(.417,.109,-l),a.calling=Math.max(0,a.calling-i),this.heard<=e&&(this.heard=e+1,t.beg(e,1)),l<=0&&l>-i&&n("twig",a,.71),l<-1.15}fly(t,e,i){const n=this.time,a=t.bird,r=t.air,o=t.input,c=b(.7,2.1,n)*b(26,18,n);this.steer=oe(this.steer,c*o.bank,2.48,e),this.rise=oe(this.rise,c*o.pitch,1.86,e);const l=va(a,r,10.48+.39*Math.sin(n*.61));if(l.bank=K(l.bank+.3*this.steer,-.93,.93),l.path=K(l.path+.204*this.rise,-.32,.31),c>.24&&o.beat&&(l.beat=!0),n>=br){this.flySince||(this.flySince=n,this.outbound=a.heading);const h=b(br,br+2.4,n),d=Yl(a,r,this.outbound,23.4+.77*(n-br),10.97);l.bank=nt(l.bank,d.bank,h),l.path=nt(l.path,d.path,h),h>.35&&(l.beat=d.beat)}a.step(e,hd,r,l)&&i("flap",a,.76),t.intent=a.heading;for(const h of t.young){const d=h.i,u=this.birds[d],f=d?1:-1,m=d?1.18:.68;if(n<m){h.heading+=$t(.175+f*.45-h.heading)*(1-Math.exp(-e*6.9)),h.crouch=b(m-.42,m-.086,n)*.96;continue}u.flying||(u.phase=h.phase,u.launch(.175+f*.45),i("youngWing",h,.82));const v=b(d?20.5:15.1,d?28.6:22.4,n),g=f*(2.74+.39*Math.sin(.51*n+2.8*d)+.84*v),p=nt(2.43+1.2*d,-5.8+1.1*d,v)+.52*Math.sin(.53*n+d),x=.54*Math.sin(.71*n+4.167*d)+.25+.65*v,y=pl(u,a,r,g,p,x);u.step(e,hd,r,y)&&i("youngWing",u,.54),h.x=u.x,h.y=u.y-$n,h.z=u.z,h.heading=u.heading,h.pitch=u.pitch,h.bank=u.bank,h.jump=b(0,.19,u.airTime),h.spread=u.spread,h.beat=u.beating,h.flare=u.flare,h.phase=u.phase,h.crouch=.96*(1-b(0,.116,u.airTime))}n>=Ea-1e-8&&(this.phase="credits",t.note("At first light we flew together over the river"))}update(t,e,i){if(this.time+=e,this.phase==="listening"){const n=this.returnToFork(t,0,e,i),a=this.returnToFork(t,1,e,i);n&&a&&(this.phase="ready",this.time=0)}else this.phase==="flight"&&this.fly(t,e,i)}}const Jo=1/120,Ay=3.7,Nu=19.3,Zr=5.2,ms=s=>s>=Nu||s<Zr,Qo=(s,t,e)=>{const i=(e-s+24)%24;return i>0&&i<=t},Sl=s=>({side:.7+Ge[s].length*1.1,above:.75+Ge[s].length*.6}),tl={ahead:9,side:3.2},Ry=.9;function Uu({elapsed:s,last:t}){return t===null?s>=23:s>=15.7&&s-t>=ic}class Tn{air=new qx;bird=new Js;brood=new xv;young=[new Ki(0),new Ki(1)];encounters=new Sv;practice=null;hints=!0;dawnTime=-100;firstMeal=-100;aloneAt=-100;vigil=null;voices=new Ey;get pending(){return this.brood.clutch?.pending??null}journey=null;homecoming=null;endFlight(t=!1){if(this.homecoming?.phase==="credits"){this.perchAt(Ft),this.young=[new Ki(0),new Ki(1)];for(const i of this.young)i.update(this,0);this.homecoming=t?new Ml:null,this.homecoming?.firstLight(this)}}get courtship(){return this.brood.clutch?null:this.journey}static solo(){const t=new Tn;t.journey=new ou,t.brood.empty=!0,t.brood.young.forEach(i=>i.age=0),t.young.forEach(i=>i.update(t,0)),t.lastPerch=Vo,t.visits.clear(),t.entries=[];const e=t.bird;return e.x=-108,e.y=22.7,e.z=36,t.air.hour=19.32,t.air.update(0,e),t.launch(Bt(e,Vo)),e.spread=1,e.feet=0,e.speed=10.9,e.gamma=-.138,e.beating=0,e.airTime=1.7,t.go(Vo),t.note("Alone above the west meadow"),t}nest(){this.air.stop(),this.air.hour=19.36,this.air.day+=32,this.air.update(0,this.bird),this.listen(!1),this.answerAt=1/0,this.brood.incubate(),this.brood.nextBeg=this.air.time+7.8,this.note("We stayed in the fork. Weeks later, two eggs lie in the hollow."),this.young.forEach(t=>t.update(this,0))}static fromEggs(){const t=new Tn;return t.brood.incubate(),t.young.forEach(e=>e.update(t,0)),t}finishScene(t=!1){const e=this.brood.clutch;if(!e?.pending)return;const i=e.pending;if(e.pending=null,this.messageTime=0,i==="loss"){(!this.home||this.guide)&&(this.perchAt(Ft),this.bird.heading=Ft.angle,this.bird.spread=this.bird.airTime=0,this.bird.restTime=1,this.visits.add(Ft.name)),this.serveAt=1/0,e.aloneSince=this.nights,this.answerAt=1/0,this.voices.clear(),this.lastCall=this.callReadyAt=-100,this.call=0,this.vigil={attempts:0,elapsed:0,last:null,sawCaption:t},this.aloneAt=-100,this.young=[new Ki(0),new Ki(1)];for(const n of this.young)n.update(this,0);this.note("A hunter shot my mate on her evening flight. Both owlets now depend on me.")}else i==="opening"?this.progress():(i==="hatch"&&this.progress(),i==="siblings"&&this.emit("family"),this.dawnTime=this.air.time,this.brood.nextBeg=this.air.time+2.5)}tendNest(){const t=this.vigil;if(!t)return;t.last!==null&&this.note("I called into the valley. She did not answer."),this.vigil=null;const e=t.last===null?0:Math.max(0,ic-(t.elapsed-t.last));this.aloneAt=this.air.time+e,this.brood.nextBeg=this.aloneAt+12}listenForMate(t){const e=this.vigil;e&&(e.elapsed+=t,Uu(e)&&this.tendNest())}signalId=null;heardBeg=[-100,-100];lastBeg=1;fedAt=-100;get hunter(){return this.site<=0?null:this.young.find(t=>t.hunting&&this.brood.sites[t.i]===this.site)??null}get departing(){const t=this.site;return t<0?null:this.young.find(e=>e.leaving!==null&&e.leaving<12&&this.brood.sites[e.i]===t)??null}get handover(){return this.carry&&Number.isFinite(this.serveAt)?Math.max(0,this.serveAt-this.air.time):null}resumeHandover(t){this.serveAt=this.air.time+t}get teaching(){return this.home&&!this.carry&&!this.feeding&&!this.encounters.alert&&this.young.some(t=>t.approachingParent)}get canEncourage(){return this.young.some(t=>t.canAnswer(this))}get canPractice(){const t=this.brood.waitingAt(this.site);return!!this.carry&&this.carry!=="rabbit"&&!this.practice&&!this.encounters.alert&&this.site>0&&t>=0&&this.brood.young[t].age>=qn&&this.brood.young[t].full<=.91&&!this.young[t].enRoute}get site(){return this.bird.perch?re.indexOf(this.bird.perch):-1}get signal(){const t=this.signalId;if(t===null)return null;if(t===-2&&this.courtship)return{child:-2,point:this.courtship.wingmate,perch:Ft,label:"A higher hoot"};if(t<0){const e=this.encounters.alert;return e?{child:-1,point:Yr(e),perch:Ft,label:ao[e.kind]}:null}return this.brood.young[t].age>=he?null:{child:t,point:this.young[t],perch:re[this.brood.sites[t]],label:t?"Younger calling":"Elder calling"}}get watchingMeal(){return this.feeding||(this.air.time-this.fedAt<9||this.air.time-this.firstMeal<13.6)&&this.site===this.brood.servingSite}life=new dv;input=so();guide=null;listening=!1;selected=null;intent=.096;look=-.16;guided=!0;slow=!0;vision=!1;mark=null;miss=null;missAt=-100;focus=0;carry=null;meal=null;lastPerch=Ft;visits=new Set([Ft.name]);seen=new Set;entries=[];caught=0;nights=0;nightsFed=0;hunts=0;calls=0;flights=0;message="";messageTime=0;sound=()=>{};startle=0;call=0;recovery=0;ripple={x:0,z:0,at:-30};strikeTime=0;bestTime=0;answerAt=1/0;lastSelection=-100;lastCall=-100;callReadyAt=-100;get canCall(){const t=this.vigil;return this.homecoming?.quiet||this.homecoming?.phase==="ready"?!1:this.air.time>=this.callReadyAt&&(!t||t.last===null||t.elapsed-t.last>=4.2)}get awaitingReply(){return Number.isFinite(this.answerAt)}get sinceCall(){return this.air.time-this.lastCall}serveAt=1/0;rand=xe(859);turnFromEdge=!1;nextWild=0;retryLanding=0;remainder=0;lastGuide=null;retryCount=0;pass={closest:1/0,rise:0,feet:!1};flushed=!1;spooked=!1;loudAt=-100;fixed=null;reflex=null;reflexAge=0;constructor(){this.bird.heading=1.435,this.note("First evening at the nest");for(const t of this.young)t.update(this,0)}get feeding(){return this.brood.serving>0&&!!this.brood.servingPrey&&this.site===this.brood.servingSite}get offering(){return this.feeding?this.brood.mealProgress:0}get home(){return this.bird.perch===Ft}get approaching(){return this.guide?.to.kind==="perch"?this.guide.to.point:null}get quarry(){return this.guide?.to.kind==="hunt"?this.guide.to.point:this.selected??this.mark}get tempo(){return 1-.6*this.focus}spot(t){return t.mode!=="hidden"&&Rt(this.bird,t)<9?t:t.sound}track(t){this.mark=t,this.pass.closest=1/0,this.flushed=this.spooked=!1}touchdown(){const t=this.bird;if(!t.flying||t.vy>-.25)return null;const e=Ho(t);let i=0;for(let r=0;r<4;r++)i=Math.max(0,(e.y-Ie(e.x+t.vx*i,e.z+t.vz*i))/-t.vy);if(i>7)return null;const n=e.x+t.vx*i,a=e.z+t.vz*i;return{x:n,y:Ie(n,a),z:a}}perchAt(t){this.abort(),this.track(null),this.bird.setDown(t,t),this.lastPerch=t,this.intent=t.angle,this.strikeTime=this.recovery=this.startle=this.messageTime=0,this.listening=!1,this.selected=null,this.signalId=null}attend(t){this.listening&&this.faceSound(t)}get available(){return this.life.heard(this.bird,this.air,this.bird.flying?this.bird.heading:this.intent)}get situation(){return this.vigil?"vigil":this.encounters.alert?"guard":this.courtship?.inFlight&&!this.courtship.settled?"air":this.home&&this.courtship?.found?"fork":this.home&&this.brood.attended?"nest":"valley"}utterance(t,e=this.air.time,i){switch(t){case"feeding":return this.brood.attended&&this.brood.hatched?this.voices.say("chitter","nest",e):void 0;case"call":case"answer":case"rival":case"alarm":case"beg":case"begHigh":case"pip":case"hatchling":return this.voices.say(t,i??this.situation,e,!i&&t==="call"?Math.max(0,(this.vigil?.attempts??this.calls)-1):void 0)}}emit(t,e=this.bird,i=1,n){this.sound({kind:t,x:e.x,y:e.y,z:e.z,volume:i,species:n,utterance:this.utterance(t)})}progress(t="progress"){!this.vigil&&this.air.time>=this.aloneAt&&this.emit(t)}note(t){const e=no(this.bird.x,this.bird.z);this.entries.unshift({day:this.air.day,hour:this.air.hour,note:t,place:e}),this.entries.length=Math.min(56,this.entries.length)}say(t,e=Ay){this.message=t,this.messageTime=e}rest(t=!1){if(this.tendNest(),this.bird.flying){this.say("Settle on a perch to wait");return}if(this.air.skipping){this.air.stop();return}if(this.homecoming){this.homecoming.phase==="dawn"&&this.air.advance(!1,!0);return}if(this.encounters.alert){this.hints&&this.say("Wait until the young are safe");return}if(this.practice||this.carry&&Number.isFinite(this.serveAt)){this.say("The young are still feeding");return}if(this.courtship?.settled&&this.home){this.carry&&this.feed(),this.nest();return}const e=this.courtship?.firstNight;if(e&&!this.bird.perch&&!t){this.go(this.perchAhead());return}const i=ms(this.air.hour),n=!t&&(e||i&&!this.brood.mature&&this.brood.satisfied);this.listen(!1),this.fedAt=this.firstMeal=this.dawnTime=-100,this.messageTime=0,this.brood.attended&&(this.brood.serving=0),this.air.advance(t||!i&&this.air.phase==="First light",n)}callOut(){const t=this.air,e=t.time,i=this.vigil;if(!this.canCall)return!1;if(i&&(i.last=i.elapsed,i.attempts++),this.lastCall=e,this.callReadyAt=e+4.2,this.calls++,this.emit("call"),this.homecoming){if(this.home&&this.homecoming.phase==="call"&&!this.carry){this.young=[new Ki(0),new Ki(1)];for(const n of this.young)n.update(this,0)}this.homecoming.call(this),this.answerAt=1/0}else if(this.canEncourage){for(const n of this.young)n.invite(this);this.brood.nextBeg=e+10,this.answerAt=1/0}else this.courtship?(this.courtship.call(this),this.answerAt=this.courtship.firstNight?1/0:e+(this.home||this.courtship.inFlight?2.7:3.58)+this.rand()*.41):this.encounters.alert?.kind==="rival"||this.brood.clutch&&!this.brood.attended?this.answerAt=1/0:this.brood.attended?this.answerAt=e+2.65+this.rand()*.7:(!this.bird.flying||this.rand()<.63)&&(this.answerAt=e+4.7+this.rand()*2.5);return!0}listen(t=!this.listening){this.listening=t,t?this.pickSound():(this.selected=null,this.signalId=null)}audibleBirds(){const t=[];if(this.vigil)return t;this.encounters.alert&&t.push(-1),this.courtship?.chapter==="reply"&&!this.home&&t.push(-2);for(let e=0;e<2;e++)this.brood.young[e].age>=he||this.brood.startled[e]||(this.carry&&this.brood.sites.some(Boolean)||this.brood.sites[e]&&this.air.time-this.heardBeg[e]<25)&&t.push(e);return t}faceFamily(t){this.signalId=t,this.selected=null,this.lastSelection=this.air.time,this.align(),t>=0&&this.air.time-this.heardBeg[t]>3&&!this.young[t].enRoute&&!this.encounters.alert&&(this.beg(t),this.brood.nextBeg=Math.max(this.brood.nextBeg,this.air.time+5))}beg(t,e){const i=this.young[t],n=this.brood.young[t];this.lastBeg=t,i.calling=1.16,this.emit(t?"begHigh":"beg",i,e??.34+.63*(1-n.full)),this.heardBeg[t]=this.air.time}align(){const t=this.signal,e=this.bird;t&&!e.flying&&(this.intent=Bt(e,t.point),this.look=Math.atan2(t.point.y+.13-e.y,Rt(e,t.point)))}pickSound(){const t=this.audibleBirds();if(t[0]<0)return this.faceFamily(t[0]);if(this.carry&&t.length){const i=t.sort((n,a)=>this.brood.tonight[n]-this.brood.tonight[a]||this.brood.young[n].full-this.brood.young[a].full)[0];return this.faceFamily(i)}const e=this.available;if(!e.length&&t.length)return this.faceFamily(t[0]);this.faceSound(e[0]??null)}faceSound(t){this.signalId=null,this.selected=t,this.lastSelection=this.air.time;const e=this.bird;t&&!e.flying&&(this.intent=Bt(e,t.sound),this.look=Math.atan2(Ie(t.sound.x,t.sound.z)-e.y,Rt(e,t.sound)))}nextSound(t=1){if(!this.listening)this.listen(!0);else{const e=this.bird,i=this.available.sort((h,d)=>Bt(e,h.sound)-Bt(e,d.sound)),n=this.audibleBirds(),a=this.carry&&n.length?n:[...i,...n],r=this.selected??this.signalId,o=r===null?-1:a.indexOf(r),c=o<0?0:(o+t+a.length)%a.length,l=a[c];typeof l=="number"?this.faceFamily(l):this.faceSound(l??null)}}launch(t=this.intent,e){this.tendNest();const i=this.bird;i.flying||(this.serveAt=1/0,this.air.stop(),this.brood.serving=0,this.flights++,this.meal=null,this.homecoming?.launch(this)&&(t=.28,e=void 0),i.launch(t,e),this.emit("takeoff"),this.intent=t,this.listening=!1,this.selected=null,this.signalId=null,this.messageTime=0)}abort(){this.guide=null,this.courtship&&(this.courtship.assisted=!1),this.turnFromEdge=!1,this.retryLanding=0,this.retryCount=0}direct(t){const e=this.bird;this.abort(),this.guide=new Ar(t,e,this.air);const i=this.guide.point;e.flying||this.launch(this.crab(Bt(e,i)),t.kind==="hunt"?Math.atan2(i.y-e.y,Rt(e,i)):void 0),this.listen(!1)}crab(t){const e=this.air.wind;return t-Math.asin(K((e.x*Math.cos(t)+e.z*Math.sin(t))/6.41,-.71,.71))}pursue(t=this.selected??this.available[0]){const e=this.bird,i=t&&t.mode!=="hidden"&&this.air.time-t.heardAt<7.1?t:null;if(e.flying)this.abort(),this.listen(!1),this.strikeTime=1.48,i&&!this.mark&&this.track(i);else{const n=i?.sound;if(n){const a=Math.atan2(Ie(n.x,n.z)-e.y,Rt(e,n));this.launch(this.crab(Bt(e,n)),a)}else this.launch();this.track(i)}return!0}hunt(t=this.selected??this.available[0]){if(this.tendNest(),this.homecoming?.phase==="ready")return this.launch(),!0;const e=this.signal;return e?(this.listen(!1),e.child<0&&(this.home||this.encounters.alert?.kind==="rival")?this.callOut():this.go(e.perch),!0):this.canPractice?(this.feed(),!0):this.courtship?.ready&&!this.listening&&!this.carry?(this.courtship.takeWing(this,!0)||this.go(Ft),!0):this.courtship?.chapter==="reply"&&!this.home&&!this.listening&&!this.carry?(this.go(Ft),!0):this.carry?this.courtship&&!this.bird.flying?(this.feed(),!0):(this.say("Carrying a "+Ge[this.carry].name.toLowerCase()+" · Return to the nest or feed here"),!1):this.guide?.to.kind==="hunt"?(this.abort(),this.strikeTime=1.4,!1):this.guided?!t||t.mode==="hidden"||this.air.time-t.heardAt>7.1?(this.listen(!0),this.say("Listening for movement in the grass",2.6),!1):Rt(this.bird,t)<1.8&&!this.bird.flying?(this.say("Too close for a stoop"),!1):(this.hunts++,this.direct({kind:"hunt",point:t}),!0):this.pursue(t)}perchAhead(t=La){const e=this.bird,i=e.flying?e.heading:this.intent;let n=null,a=1/0;for(const r of t){if(r===e.perch)continue;const o=Math.abs($t(Bt(e,r)-i)),c=Je(e,r)*(.77+o*o*.66);c<a&&(a=c,n=r)}return n}go(t){if(this.tendNest(),t===this.bird.perch){this.carry&&(t===Ft||this.brood.waitingAt(this.site)>=0)?this.feed():this.say(t===Ft?"At the nest tree":t.name);return}if(t===this.approaching){this.abort(),this.say("Free flight",1.4);return}this.lastGuide=t,this.direct({kind:"perch",point:t})}offer(){if(!this.canPractice){this.feed();return}const t=this.brood.waitingAt(this.site);this.practice={site:this.site,child:t,kind:this.carry,time:0},this.carry=null,this.bird.load=0,this.serveAt=1/0,this.air.stop(),this.listen(!1),this.messageTime=0}foraged(t,e){this.brood.forage(t,e.species),this.emit("flutter",e,.59,e.species),this.life.take(e,this.air.time);const i="The "+qe[t]+" owlet caught a "+Ge[e.species].name.toLowerCase()+" on its own";this.note(i),this.hints&&this.site===this.brood.sites[t]&&this.say(i,4.4)}practiceStep(t){const e=this.practice,i=e.time;if(e.time+=t,i<.7&&e.time>=.7&&this.emit("rustle",wn(e),.85,e.kind),i<ln&&e.time>=ln){this.brood.catches[e.child]++,this.brood.catches[e.child]===1&&this.progress(),this.brood.feed(e.kind,e.site),this.brood.serving=0,this.emit("flutter",wn(e),.7,e.kind);const n="The "+qe[e.child]+" owlet caught a "+Ge[e.kind].name.toLowerCase();this.note(n),this.say(n,4.8)}e.time>=Zl&&(this.practice=null)}feed(){if(this.tendNest(),this.bird.flying){this.strikeTime=1.3;return}const t=this.site;if(this.practice||!this.carry&&(this.meal||this.brood.serving>0))return;if(this.encounters.alert&&this.home){this.hints&&this.say("The young are keeping under cover");return}const e=this.brood.waitingAt(t);if(this.carry&&t>0&&e>=0&&this.young[e].enRoute){this.serveAt=this.air.time,this.hints&&this.say("Waiting for the owlet to land");return}if(!this.brood.mature&&(this.home&&(this.carry||this.brood.cache)||e>=0&&this.carry)){const i=this.carry;this.serveAt=1/0;const n=this.brood.satisfied;if(!this.brood.feed(i,t)){this.say(e<0?"No young are feeding here":"This owlet is full");return}if(this.carry=null,this.bird.load=0,this.journey&&i&&(this.journey.full=K(this.journey.full+.54)),this.fedAt=this.air.time,this.brood.attended){i&&this.brood.served===1&&(this.firstMeal=this.air.time,this.progress()),this.emit("feeding",hi),this.note(i?"Delivered a "+Ge[i].name.toLowerCase()+" to my mate":"Shared food from the nest"),this.say(this.brood.hatched?"She is feeding the young":"Your mate has eaten");return}i&&this.brood.meals===1&&this.brood.recipient>=0&&(this.firstMeal=this.air.time),this.emit("feeding",t===0?hi:this.bird),!n&&this.brood.satisfied&&this.progress();const a=this.brood.recipient<0;i&&this.note((a?"Cached a ":"Delivered a ")+Ge[i].name.toLowerCase());const r=qe.filter((o,c)=>!this.brood.fed[c]);if(a)this.say("Stored in the nest");else if(!ms(this.air.hour))this.say("Feeding the young");else if(r.length)this.say("Feeding the young · "+(r.length>1?"Both need more tonight":"The "+r[0]+" needs more tonight"),4.6);else{const o=this.brood.loneDependent;this.say(o<0?"Both young fed tonight":"The "+qe[o]+" owlet is fed for tonight")}}else if(this.carry){if(t>=0&&this.brood.sites.some((i,n)=>i===t&&this.brood.startled[n])){this.say("The young need a moment to settle");return}this.note("Fed on a "+Ge[this.carry].name.toLowerCase()),this.meal={kind:this.carry,start:this.air.time},this.journey?.eat(this.carry),this.courtship?.meals===1&&this.progress(),this.carry=null,this.bird.load=0,this.bird.stamina=K(this.bird.stamina+.5),this.emit("feeding"),this.say("Resting after a meal")}else this.home&&this.brood.cache>0&&this.brood.mature?(this.brood.cache--,this.meal={kind:"vole",start:this.air.time,fromCache:!0},this.bird.stamina=K(this.bird.stamina+.27),this.emit("feeding"),this.say("Fed from the cache")):this.say(this.home?"The nest is empty of food":"No prey in your talons")}settle(t,e){const i=this.bird,n=-i.vy,a=this.guide?.to;this.bestTime=Math.max(this.bestTime,i.airTime),this.guide=null,this.strikeTime=0,this.turnFromEdge=!1,this.track(null),i.setDown(e,t),this.intent=i.heading,t?(this.retryCount=0,this.lastPerch=t,this.intent=t.angle,this.visits.has(t.name)||(this.visits.add(t.name),this.note("Perched at "+t.name.toLowerCase())),this.emit("bough"),this.say(t.name,1.8),this.carry&&!this.brood.mature&&(this.brood.attended&&this.home||this.brood.waitingAt(this.site)>=0)&&(this.serveAt=this.air.time+(this.canPractice?7:1.24))):(this.emit("grip",i,K(.44+n*.085,.45,1)),a?.kind==="hunt"&&!this.carry?this.say("The rustle has gone quiet"):a?.kind==="perch"&&this.retryCount<2&&(this.lastGuide=a.point,this.retryLanding=.89,this.retryCount++),n>5.6&&!this.carry&&(i.stamina=K(i.stamina-.092),this.startle=.31,this.say("Hard landing · Flare earlier")))}intercept(){const t=this.bird,e=Ho(t),i=Ie(t.x,t.z),n=this.guide?.to,a=t.feet>.46&&t.airTime>.31;if(a&&!this.carry&&e.y-i<1.1)for(const r of this.life.animals){if(r.mode==="hidden"||Math.abs(r.x-e.x)>1.2||Math.abs(r.z-e.z)>1.2)continue;const o=Sl(r.species);if(Rt(e,r)>o.side||e.y-r.y>o.above||e.y-r.y<-.067)continue;const c=tn(r.x,r.z);this.life.take(r,this.air.time),this.carry=r.species,t.load=Ge[r.species].mass,n?.kind!=="hunt"&&this.hunts++,this.caught++,this.caught===1&&this.progress(),this.seen.add(r.species),this.emit("flutter",e,.46,r.species),this.note("Caught a "+Ge[r.species].name.toLowerCase()),this.settle(null,c),this.say(Ge[r.species].name+" in talons");return}if((a||t.flare>.51)&&t.airTime>.35)for(const r of La){if(n?.kind==="perch"&&n.point!==r||Rt(e,r)>(r.kind==="post"?.374:.495))continue;const o=e.y-r.y;if(!(o<-.31||o>.25||t.speed>10.25)){this.settle(r,r);return}}if(t.y<i+.136||e.y<i+.009&&t.vy<.14&&t.airTime>.24){Fi(t.x,t.z)<-.02?(this.ripple={x:t.x,z:t.z,at:this.air.time},this.emit("splash",t),t.stamina=K(t.stamina-.089),this.air.wet=K(this.air.wet+.29),t.y=i+.236,t.gamma=.37,t.speed=Math.max(5.8,t.speed*.74),this.recovery=1.27):this.settle(null,tn(t.x,t.z));return}for(const r of Ia(t)){if(t.y>r.tip+.16||t.y<r.base-.2)continue;const o=Rt(r,t),c=r.radius+.142;if(o>=c)continue;const l=(t.x-r.x)/(o||1),h=(t.z-r.z)/(o||1);t.x=r.x+l*(c+.024),t.z=r.z+h*(c+.024);const d=$e(t.heading);if(d.x*l+d.z*h<.19){const u=d.x*h-d.z*l>0?1:-1;t.heading=$t(Math.atan2(l,-h)+u*.91),t.bank*=.4,t.speed=Math.max(5.8,t.speed*.69),t.stamina=K(t.stamina-.042),this.recovery=.76,this.startle=.23,this.emit("scrape")}break}n?.kind==="hunt"&&this.guide&&(this.guide.age>14||this.guide.closest<3&&Rt(t,this.guide.point)>this.guide.closest+1.12)&&(this.guide=null,this.say("Missed · Listen for another rustle"),this.recovery=.84)}follow(){const t=this.mark,e=this.bird;if(!t)return;if(!e.flying||this.carry){this.track(null);return}const i=(l,h)=>{this.miss=l,this.missAt=this.air.time,this.say(h,4.4)},n=Ge[t.species].name.toLowerCase();if(t.mode==="hidden"){this.spooked||i("cover","The "+n+(this.flushed?" reached cover":" slipped under cover")),this.track(null);return}const a=Rt(e,t);if(!this.flushed&&(t.mode==="startle"||t.mode==="running")){this.flushed=!0;const l=this.air.time-this.loudAt<1.2;(a>5.5||l&&a>3)&&(this.spooked=!0,i("flushed",l?"Your wingbeats flushed the "+n+" · Glide in silence":"The "+n+" saw you coming"))}const r=Ho(e),o=this.pass,c=Rt(r,t);if(c<o.closest)o.closest=c,o.rise=r.y-t.y,o.feet=e.feet>.46;else if(o.closest<4.2&&c>o.closest+2.6){const l=Sl(t.species);o.rise>14||(o.rise>3?i("high","Far above it · Glide down to the grass"):o.feet?o.rise>l.above&&o.closest<l.side*1.6?i("high","Too high · Skim just above the grass"):i("wide","Just wide · Line up earlier"):i("late","Passed over it · Talons out before you arrive")),o.closest=1/0}a>120&&this.track(null)}concentrate(t){const e=this.bird;let i=null;const n=this.mark;if(n&&this.guided&&!this.guide&&e.flying&&!this.input.beat&&Rt(e,n)<5.4&&(this.strikeTime=.4),e.flying&&!this.guide&&!this.carry&&(this.input.feet||this.strikeTime>0)&&e.agl<12){const a=$e(e.heading),r=K(tl.ahead+(e.agl-3)*1.1,tl.ahead,14);let o=1/0;for(const c of this.life.animals){if(c.mode==="hidden")continue;const l=c.x-e.x,h=c.z-e.z,d=l*a.x+h*a.z;if(d<-.5||d>r)continue;const u=Math.abs(l*a.z-h*a.x);if(u>tl.side)continue;const f=d+u*2-(c===this.mark?4:0);f<o&&(o=f,i=c)}}this.fixed=i,this.focus=oe(this.focus,i&&this.slow?1:0,i?12:6,t)}instinct(t,e){const i=this.fixed,n=this.bird;if(!i||!this.guided||!e.feet){this.reflex=null;return}this.reflex?.to.point!==i&&(this.reflex=new Ar({kind:"hunt",point:i},n,this.air),this.reflexAge=0),this.reflexAge+=t;const a=this.reflex.guide(t,n,this.air),r=Ry*b(0,.3,this.reflexAge);return{bank:nt(e.bank*.935,a.bank,r),path:nt(-.102+e.pitch*.515-(e.tuck?.9:0),a.path,r),beat:e.beat,flare:Math.max(e.brake?1:0,a.flare*r),tuck:e.tuck&&!e.brake?1-r:0,feet:!0,speed:a.speed}}dawn(){this.dawnTime=this.air.time;const t=this.brood.loneDependent,e=this.brood.firstLight(++this.nights);if(this.brood.attended){e[0]&&this.nightsFed++;const n=this.pending==="hatch"?"The first chick has hatched":this.pending==="siblings"?"The second chick has hatched":e[0]?"Both parents cared for the owlets":"My mate waited for a delivery";this.note(n),this.pending&&(this.air.stop(),this.air.hour=5.52);return}if(e.every(Boolean)){this.nightsFed++;const n=t<0?"Both young were fed":"The "+qe[t]+" owlet was fed";this.note(n+" through the night"),this.say("First light · "+n,4.6);return}const i=e.some(Boolean)?"The "+qe[e.indexOf(!1)]+" owlet":"Both young";this.note(i+" went hungry through the night"),this.say("First light · "+i+" went hungry",4.6)}step(t){const e=this.air,i=this.bird,n=e.hour,a=this.brood.young,r=a.map(g=>Na(g.age)),o=!this.brood.mature;if(this.homecoming?.phase==="credits"){this.homecoming.update(this,t,()=>{});return}if(e.update(t,i),this.homecoming&&(this.homecoming.update(this,t,(g,p,x)=>this.emit(g,p,x)),this.homecoming.airborne)){this.life.step(t,e,i,()=>{});return}const c=(e.hour-n+24)%24;if(this.meal&&(i.flying||e.skipping||e.time-this.meal.start>=rv(this.meal.kind,this.meal.fromCache))&&(this.meal=null),this.listenForMate(t),this.brood.step(c,t,!this.vigil&&!this.encounters.alert&&!(this.carry&&this.home)),this.journey?.step(this,t,c,(g,p,x)=>this.emit(g,p,x)),!this.courtship&&!this.vigil&&e.time-this.aloneAt>5&&this.encounters.step(this,t,n,c,(g,p,x)=>this.emit(g,p,x)),Qo(n,c,Zr)&&(this.courtship?.firstNight?(this.answerAt=1/0,this.callReadyAt=Math.min(this.callReadyAt,this.voices.ends("call")+.18),this.courtship.firstLight(this),this.progress()):o&&this.dawn()),this.brood.attended||a.forEach((g,p)=>{const x=Na(g.age);p===0&&x>r[p]&&(hs[r[p]].day<Qi&&g.age>=Qi?this.emit("fledge"):g.age<he&&this.progress());for(let y=r[p]+1;y<=x;y++){if(y===hs.length-1&&this.brood.clutch){this.note("The "+qe[p]+" owlet now hunts on its own");continue}this.note("The "+qe[p]+" owlet "+hs[y].event),y===hs.length-1&&this.say("The "+qe[p]+" owlet has dispersed",6)}}),o&&this.brood.mature&&this.brood.clutch?(this.homecoming=new Ml,this.answerAt=1/0,this.note("Both young can hunt for themselves. At first light I will return to the fork.")):o&&this.brood.mature&&(this.progress(),this.note("Both young have dispersed"+(this.nights?" · Fed on "+this.nightsFed+" of "+this.nights+" nights":""))),this.homecoming?.phase==="dawn"&&(Qo(n,c,Zr)||e.phase==="First light")&&(this.homecoming.firstLight(this),this.callReadyAt=Math.min(this.callReadyAt,this.voices.ends("call")+.18)),!this.courtship&&Qo(n,c,Nu)){if(this.brood.dusk(),this.pending==="loss")this.answerAt=1/0,e.stop(),e.hour=19.9,this.listen(!1);else if(this.brood.attended)this.say("Dusk · Bring food to your mate",4.5);else if(!this.brood.satisfied){const g=qe.filter((p,x)=>!this.brood.fed[x]);this.say("Dusk · Feed "+(g.length===2?"both young":"the "+g[0]+" owlet")+" before first light",5)}}if(this.messageTime=Math.max(0,this.messageTime-t),this.startle=Math.max(0,this.startle-t),this.strikeTime=Math.max(0,this.strikeTime-t),this.recovery=Math.max(0,this.recovery-t),this.retryLanding>0&&(this.retryLanding-=t,this.retryLanding<=0&&!i.flying&&this.lastGuide)){const g=this.retryCount;this.go(this.lastGuide),this.retryCount=g}if(this.practice&&this.practiceStep(t),!this.homecoming?.gathered)for(const g of this.young){const p=g.phase,x=g.enRoute,y=g.leaving;g.update(this,t),y!==null&&y<0&&g.leaving!==null&&g.leaving>=0&&this.emit("twig",g,.72),g.visible&&!e.skipping&&(g.phase<p||x&&!g.enRoute)&&Rt(g,i)<30&&(x&&!g.enRoute?this.emit("twig",g,.56):g.beat>.4&&this.emit("youngWing",g,.55*g.beat))}if(e.time>=this.serveAt&&this.carry&&i.perch&&!this.encounters.alert){const g=this.brood.waitingAt(this.site);(g<0||!this.young[g].enRoute)&&this.feed()}e.time>this.answerAt&&(this.answerAt=1/0,this.courtship?this.courtship.answer(this,(g,p,x)=>this.emit(g,p,x)):this.brood.attended?(this.emit("answer",hi,.78),this.calls===1&&this.note("My mate answered from the nest")):this.brood.clutch||(this.emit("answer",re[4]),this.calls===1&&this.note("A higher call answered from the west"))),this.call=this.voices.pulse("call",e.time);const l=e.time-this.aloneAt;if(l>0&&l<3&&!e.skipping&&!this.brood.satisfied&&!this.encounters.alert&&(l>=.35&&l-t<.35&&this.beg(1),l>=2.51&&l-t<2.51&&this.beg(0)),!this.vigil&&e.time>this.brood.nextBeg&&!this.brood.mature&&!e.skipping&&!this.practice&&!this.encounters.alert)if(this.brood.attended)this.emit(this.brood.hatched?"hatchling":"pip",hi,this.brood.hatched?.88:.55),this.brood.nextBeg=e.time+6.4+this.rand()*10;else{const g=[1-this.lastBeg,this.lastBeg].find(p=>a[p].age<he&&!this.brood.startled[p]&&a[p].full<.81&&this.brood.tonight[p]<1&&!this.young[p].enRoute);g!==void 0&&this.beg(g),this.brood.nextBeg=e.time+(g===void 0?3.4:(this.brood.sites[g]?5.6:9.1)+this.rand()*7+a[g].full*9)}if(this.life.step(t,e,i,g=>{(!this.vigil&&e.time-this.aloneAt>3.5||this.listening||i.flying)&&this.emit("rustle",g,g.volume,g.species)}),i.beating>.3&&(this.loudAt=e.time),this.follow(),this.concentrate(t),this.listening&&e.time>this.nextWild){this.nextWild=e.time+.15;const g=this.selected;this.signal?this.align():!g||g.mode==="hidden"||e.time-g.heardAt>6.4||this.life.audibility(i,g,e)<.016?this.pickSound():e.time-this.lastSelection>2.7&&Math.abs($t(Bt(i,g.sound)-this.intent))>.87&&this.pickSound(),this.selected&&Rt(this.selected,i)<12.5&&this.seen.add(this.selected.species)}if(!i.flying){i.step(t,this.input,e);return}const h=Math.hypot(i.x,i.z),d=(i.x*i.vx+i.z*i.vz)/Math.max(1,h);h>_a-Math.max(10,.92*d)&&d>0&&!this.turnFromEdge?(this.guide=new Ar({kind:"return",point:{x:0,z:0,y:K(i.y,14,38)}},i,e),this.turnFromEdge=!0,this.say("Turning back from the edge of the territory",2.48)):this.turnFromEdge&&(h<_a-17||h<_a-6&&d<-5)&&this.abort();const u=this.guide;u&&(u.retries>4||u.age>74)&&(this.say("Approach broken off"),this.abort());const f=Math.abs(this.input.bank)+Math.abs(this.input.pitch)>.14||this.input.tuck||this.input.brake||this.input.beat;if(this.guide&&!this.turnFromEdge&&f&&this.guide.age>.21){const g=this.guide.to;this.abort(),g.kind==="hunt"&&(this.track(g.point),this.say("You have the stoop · Talons out to strike",2.6))}const m=this.guide?this.input:{...this.input,feet:this.input.feet||this.strikeTime>0},v=this.guide?this.guide.guide(t,i,e):this.courtship?.guide(this,f)??this.instinct(t,m);if(v&&this.approaching===Ft&&this.courtship?.wingmate.flying){const g=nt(1.148,.672,b(20,36,Rt(i,Ft)));v.bank=K(v.bank,-g,g)}if(this.recovery>0||i.y>78){const g=this.recovery>0,p={bank:v?.bank??this.input.bank*.68,path:g?.34:-.23,beat:g,feet:!1,flare:0,tuck:0,speed:8};i.step(t,m,e,p)&&this.emit("flap")}else i.step(t,m,e,v)&&this.emit("flap");this.intercept(),i.flying&&(this.intent=i.heading)}advance(t){if(!this.pending){for(this.remainder+=t;this.remainder>=Jo-1e-10;)if(this.step(Jo),this.remainder-=Jo,this.pending){this.remainder=0;break}}}}const ud="nightfall.great-horned-owl.v1";function wl(s=!1){return{fast:!0,encounters:!0,mornings:!0,volume:.66,muted:!1,music:!0,hints:!0,markers:!0,guided:!0,reduced:s,invert:!1,readout:!1,focus:!0,coach:!0,quality:"auto",view:"follow"}}function fd(s,t){const e=s.bird,i=s.air;return JSON.stringify({format:"nightfall",version:1,prefs:t,site:(e.perch??s.lastPerch).name,ground:e.mode==="earth"?{x:e.x,z:e.z,heading:e.heading}:null,day:i.day,hour:i.hour,weather:i.weather,wet:i.wet,groundWet:i.groundWet,vision:s.vision,young:s.brood.young,tonight:s.brood.tonight,sites:s.brood.sites,landings:s.brood.landings,homecoming:s.homecoming?s.homecoming.phase==="credits"?"credits":s.homecoming.phase==="dawn"?"dawn":"call":void 0,catches:s.brood.catches,wildMeals:s.brood.wildMeals,startled:s.brood.startled,dawns:s.brood.dawns,clutch:s.brood.clutch??void 0,vigil:s.vigil??void 0,journey:s.journey?{chapter:s.journey.chapter,full:s.journey.full,meals:s.journey.meals,followed:s.journey.followed,led:s.journey.led,shown:s.journey.shown,untilCrows:Math.max(0,s.journey.nextAttack-i.time)}:void 0,watch:s.encounters.last,incident:s.encounters.active,practice:s.practice,handover:s.handover,nights:s.nights,nightsFed:s.nightsFed,cache:s.brood.cache,served:s.brood.served,meals:s.brood.meals,stamina:e.stamina,high:e.high,travel:e.travel,bestTime:s.bestTime,caught:s.caught,hunts:s.hunts,calls:s.calls,flights:s.flights,carry:s.carry,visits:[...s.visits],seen:[...s.seen],entries:s.entries})}function ke(){throw new Error("Choose an intact Noctua field record.")}function ue(s,t=0,e=1e12){return(typeof s!="number"||!Number.isFinite(s)||s<t||s>e)&&ke(),s}function Yi(s,t){return(typeof s!="string"||!t.includes(s))&&ke(),s}function pd(s,t=180){return(typeof s!="string"||s.length>t)&&ke(),s}function Un(s,t){return(!Array.isArray(s)||s.length!==2)&&ke(),s.map(t)}function bi(s,t=1e12){const e=ue(s,0,t);return Number.isInteger(e)||ke(),e}function pa(s,t){return typeof s=="boolean"?s:t}function Tl(s){s.length>128e3&&ke();const t=JSON.parse(s);(!t||t.format!=="nightfall"||t.version!==1||typeof t.prefs!="object"||!t.prefs)&&ke();const e=new Tn,i=e.air,n=e.bird,a=t.prefs,r=wl();for(const l of["fast","mornings","encounters","hints","markers","guided","muted","music","reduced","invert","readout","focus","coach"])r[l]=pa(a[l],r[l]);r.quality=Yi(a.quality,["auto","high","balanced","low"]),r.view=Yi(a.view,["eyes","wide","follow"]),r.volume=ue(a.volume,0,1),e.guided=r.guided,e.hints=r.hints,e.brood.fast=r.fast,e.encounters.enabled=r.encounters,e.vision=pa(t.vision,!1);const o=La.find(l=>l.name===t.site);if(o||ke(),e.lastPerch=o,t.ground){const l=tn(ue(t.ground.x,-300,300),ue(t.ground.z,-300,300));(l.y<=0||Math.hypot(l.x,l.z)>250)&&ke(),n.setDown(l,null),n.heading=ue(t.ground.heading,-10,10),e.intent=n.heading}else n.setDown(o,o),e.intent=o===Ft?.096:o.angle,n.heading=o===Ft?1.435:o.angle;i.day=Math.floor(ue(t.day,1)),i.hour=ue(t.hour,0,24),i.wet=ue(t.wet,0,1),i.groundWet=ue(t.groundWet??0,0,1),i.weather=Yi(t.weather,Dr),i.update(0,n),n.stamina=ue(t.stamina,0,1),n.high=ue(t.high),n.travel=ue(t.travel);for(const l of["caught","hunts","flights","bestTime"])e[l]=ue(t[l]);if(e.calls=bi(t.calls),(!Array.isArray(t.young)||t.young.length!==2)&&ke(),e.brood.young=t.young.map(l=>({age:ue(l.age,0,he),full:ue(l.full,0,1),feeds:Math.floor(ue(l.feeds)),behind:ue(l.behind??0),strength:ue(l.strength??1,0,1)})),t.tonight===void 0?e.brood.dusk():!Array.isArray(t.tonight)||t.tonight.length!==2?ke():e.brood.tonight=t.tonight.map(l=>ue(l,0,1)),e.nights=Math.floor(ue(t.nights??0)),e.nightsFed=Math.floor(ue(t.nightsFed??0,0,e.nights)),t.clutch!==void 0){const{hatched:l,aloneSince:h,pending:d}=t.clutch,u=e.brood.clutch={hatched:bi(l,2),aloneSince:h===null?null:bi(h,e.nights),pending:d===null?null:Yi(d,vv)};(u.hatched!==Math.min(2,e.nights)||u.aloneSince!==null&&(u.aloneSince<4||u.pending!==null)||u.pending==="opening"&&e.nights!==0||u.pending==="hatch"&&e.nights!==1||u.pending==="siblings"&&e.nights!==2||u.pending==="loss"&&e.brood.young[1].age<16||u.aloneSince===null&&e.brood.young.some(f=>f.age>=30))&&ke()}if(t.vigil!==void 0){const l=e.brood.clutch;(!l||l.aloneSince!==e.nights||l.pending||t.incident||t.practice||!t.vigil)&&ke();const h=ue(t.vigil.elapsed,0),d=t.vigil.last===null?null:ue(t.vigil.last,0,h),u=bi(t.vigil.attempts??+(d!==null),e.calls),f={elapsed:h,last:d,attempts:u,sawCaption:pa(t.vigil.sawCaption,!1)};(d!==null!=u>0||Uu(f))&&ke(),e.vigil=f}if(t.journey!==void 0){const l=e.journey=new ou,h=t.journey;l.chapter=Yi(h.chapter,hv),l.full=ue(h.full,0,1),l.meals=bi(h.meals),l.followed=ue(h.followed,0,7.5),l.led=ue(h.led,0,8.5),l.shown=pa(h.shown,!1),l.nextAttack=ue(h.untilCrows,0,150),l.nextCall=4,e.brood.empty=!e.brood.clutch,(e.brood.empty?e.nights||e.brood.young.some(d=>d.age>0)||t.incident||t.practice||t.handover||t.served||t.cache||t.sites?.some(Boolean):l.chapter!=="paired")&&ke(),(l.chapter!=="solitary"&&!l.meals||l.chapter==="paired"&&l.led<8.5||l.chapter==="lead"&&l.followed<7.5)&&ke()}if(t.sites!==void 0){const l=Un(t.sites,h=>bi(h));l[0]&&l[0]===l[1]&&ke(),l.forEach((h,d)=>{h&&(!gl.includes(h)||e.brood.young[d].age<Fa||e.brood.attended)&&ke()}),e.brood.sites=l}if(t.landings!==void 0&&(e.brood.landings=Un(t.landings,l=>bi(l,2))),t.catches!==void 0&&(e.brood.catches=Un(t.catches,l=>bi(l))),t.wildMeals!==void 0&&(e.brood.wildMeals=Un(t.wildMeals,l=>bi(l))),t.startled!==void 0&&(e.brood.startled=Un(t.startled,l=>ue(l,0,22))),t.dawns!==void 0){(!Array.isArray(t.dawns)||t.dawns.length>160)&&ke();let l=0;e.brood.dawns=t.dawns.map(h=>{const d=bi(h.night,e.nights);return d<=l&&ke(),l=d,{night:d,...h.hatched===void 0?{}:{hatched:bi(h.hatched,2)},ages:Un(h.ages,u=>ue(u,0,he)),strength:Un(h.strength,u=>ue(u,0,1)),fed:Un(h.fed,u=>typeof u=="boolean"?u:ke())}})}if(e.encounters.last=bi(t.watch??0,e.nights+1),t.incident!=null&&r.encounters){const l=t.incident;e.encounters.active={kind:Yi(l.kind,yv),child:bi(l.child,1),time:ue(l.time,0,90),guard:ue(l.guard,0,14),escape:ue(l.escape,0,6.5),safe:pa(l.safe,!1)}}if(t.practice!=null){const l=t.practice,h=bi(l.child,1),d=bi(l.site);(!d||d!==e.brood.sites[h]||e.brood.young[h].age<qn)&&ke(),e.practice={site:d,child:h,kind:Yi(l.kind,["vole","mouse"]),time:ue(l.time,0,Zl)}}e.young=[new Ki(0),new Ki(1)];for(const l of e.young)l.update(e,0);for(const l of["cache","served","meals"])e.brood[l]=Math.floor(ue(t[l]));(!Array.isArray(t.visits)||!Array.isArray(t.seen)||!Array.isArray(t.entries)||t.entries.length>56)&&ke();const c=Object.keys(Ge);if(t.carry!==null&&(e.carry=Yi(t.carry,c),n.load=Ge[e.carry].mass,t.handover!=null&&((!n.perch||e.site<0||e.practice)&&ke(),e.resumeHandover(ue(t.handover,0,7.01)))),e.visits=new Set(t.visits.map(l=>Yi(l,La.map(h=>h.name)))),e.seen=new Set(t.seen.map(l=>Yi(l,c))),e.entries=t.entries.map(l=>({day:Math.round(ue(l.day,1)),hour:ue(l.hour,0,24),place:pd(l.place,52),note:pd(l.note)})),t.homecoming!==void 0){const l=Yi(t.homecoming,["dawn","call","credits"]);(!e.brood.clutch||!e.brood.mature||e.brood.attended||e.pending||e.vigil||e.practice||t.incident)&&ke();const h=e.homecoming=new Ml;h.phase=l,l==="credits"&&(h.time=Ea)}return{world:e,prefs:r}}class ku{constructor(t,e=!1,i=!1){this.initial=t,this.testBuild=e,this.firstFlight=i}initial;testBuild;firstFlight;get key(){return this.testBuild?ud+".test":ud}get preview(){return this.firstFlight||this.initial!==void 0}local=!0;unreadable=!1;load(t=!1){if(this.firstFlight)return this.local=!1,{world:Tn.solo(),prefs:wl(t)};if(this.initial!==void 0){this.local=!1;const i=Tl(this.initial);return i.prefs.reduced=t,i}let e;try{e=localStorage.getItem(this.key)}catch{this.local=!1}if(e)try{return Tl(e)}catch{this.unreadable=!0}return{world:Tn.solo(),prefs:wl(t)}}store(t,e,i=!1){if(this.preview||this.unreadable&&!i)return!1;try{return localStorage.setItem(this.key,fd(t,e)),this.local=!0,this.unreadable=!1,!0}catch{return this.local=!1,!1}}download(t,e){const i=document.createElement("a"),n=URL.createObjectURL(new Blob([fd(t,e)],{type:"application/json"}));i.href=n,i.download="Noctua-day-"+t.air.day+".json",i.click(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}}const Cy={step:[[0,57,.65,.042,0],[.18,62,.83,.05,.05]],progress:[[0,38,1.95,.03,.2,!0],[0,57,1.53,.046,0],[.32,62,1.63,.05,.05],[.72,64,1.41,.032,-.2],[1.03,69,1.29,.028,-.2]],bond:[[0,38,8.6,.042,-.19,!0],[.7,57,6.8,.052,.23],[1.73,62,6.2,.044,-.26],[2.31,52,6.5,.022,.3,!0],[3.62,64,5.5,.033,.21],[4.08,45,6.55,.026,-.34,!0],[5.92,59,5.72,.042,-.19],[7.91,54,5.42,.036,.18],[8.2,62,6.4,.024,-.15]],family:[[0,45,4.62,.021,-.21,!0],[.33,62,3.7,.028,-.2],[1.26,64,4.65,.02,.18],[2.49,57,4.13,.025,0]],fledge:[[0,38,5.6,.033,-.2,!0],[.58,57,4,.034,.2],[1.28,62,4.2,.037,-.21],[2.71,66,5.2,.029,.23],[3.64,69,4.6,.019,-.17]]};function El(s,t,e,i){const n=s.currentTime+.035;for(const[a,r,o,c,l,h]of Cy[e]){const d=s.createStereoPanner();d.pan.value=l,d.connect(t);const u=440*2**((r-69)/12),f=n+a,m=h?[.84,.43,.24,.121,.06,.043,.029]:[1,.34,.139,.071,.03,.017];for(const v of[-1,1])m.forEach((g,p)=>{const x=f+.003*(v+1)+p*66e-5,y=p+1,M=o/(1+p*(h?.034:.51)),S=s.createOscillator(),T=s.createGain(),_=u*y*(1+17e-5*p*p)*(1+v*(h?.0023:83e-5));if(S.frequency.setValueAtTime(_*(h?.993:1.004),x),S.frequency.exponentialRampToValueAtTime(_,x+(h?.49:.06)),h)for(let E=1;E<M-.4;E+=.172)S.frequency.linearRampToValueAtTime(_*(1+.0015*Math.sin(27*E+p*.18)),x+E);const w=g*c*i*.56,A=h?M*.28:.012+.007*p;T.gain.setValueAtTime(0,x),T.gain.linearRampToValueAtTime(w,x+A),h?T.gain.linearRampToValueAtTime(.77*w,x+M*.59):T.gain.exponentialRampToValueAtTime(.31*w,x+M*.24),T.gain.exponentialRampToValueAtTime(2e-6,x+M),S.connect(T),T.connect(d),S.start(x),S.stop(x+M+.003)})}}function Py(s){const t=s.homecoming;if(t?.airborne)return 1-b(42.4,48.4,t.time);const e=s.courtship;return!e?.inFlight||!e.wingmate.flying||s.carry||s.vigil||!s.bird.flying&&!s.home?0:b(43,14,Je(s.bird,e.wingmate))}class Ly{performance;since=-1/0;together=-1/0;answering=-1/0;leading=-1/0;clip;loading=!1;async prepare(t,e){this.loading=!0;try{const i=await fetch(e),n=await t.decodeAudioData(await i.arrayBuffer());if(n.duration<96.5||n.numberOfChannels!==2)throw Error("Incomplete river score");this.clip=n}catch{this.clip=null}finally{this.loading=!1}}call(t){this.answering=Math.max(this.answering,t)}lead(t){this.leading=t}cut(t){this.performance?.source?.stop(t+.24),this.performance=void 0,this.since=this.together=this.answering=this.leading=-1/0}update(t,e,i,n,a){const r=t.currentTime,o=i.courtship,c=i.homecoming;(o?.found||c?.gathered||c?.airborne)&&n&&!this.loading&&this.clip===void 0&&this.prepare(t,a());const l=Py(i);if(l>0)this.since===-1/0&&(this.since=r),this.together=r;else if(r-this.together>4.5)return this.since!==-1/0&&this.cut(r),!o&&!c?.gathered&&!c?.airborne&&!this.loading&&(this.clip=void 0),0;if(!this.performance){if(!n||this.clip===void 0||!l)return 0;const m=t.createGain();if(m.gain.value=0,m.connect(e),this.performance={gain:m,next:r},this.clip){const v=t.createBufferSource();v.buffer=this.clip,v.loop=!0,v.loopStart=(this.clip.duration-96)*.5,v.loopEnd=v.loopStart+96,v.connect(m),v.start(r,v.loopStart+(r-this.since)%96),this.performance.source=v}}const h=this.performance;!h.source&&r>=h.next&&l&&(El(t,h.gain,"bond",1),h.next=r+10.87);const d=r<this.answering,u=.106*b(0,1.54,r-this.leading)*b(10.6,6.13,r-this.leading),f=(o?.chapter==="follow"?.67:.74)+u;return h.gain.gain.setTargetAtTime(l*f*(d?.57:i.listening?.36:1),r,d?.069:l?.37:.72),n?l*b(0,1.26,r-this.since):0}}const Dy=["step","progress","call","reply","voices","caw","crickets","shower","stream"],Iy=()=>Pa("river-flight.mp3"),Mi=(s,t,e,i=.15)=>s.setTargetAtTime(t,e,i);function Fy(s,t){const e=Math.floor(t.sampleRate*.64),i=s.createBuffer(1,t.length-e,t.sampleRate),n=t.getChannelData(0),a=i.getChannelData(0);a.set(n.subarray(e));for(let r=0;r<e;r++){const o=r/e*Math.PI/2;a[a.length-e+r]=n[a.length+r]*Math.cos(o)+n[r]*Math.sin(o)}return i}class Ny{ctx=null;bus;events;score;flight=new Ly;cadence;hush=-100;wet;sounds=new Map;beds=new Map;noise;random=xe(4155);quiet=!1;ready=Promise.resolve();unlocked=!1;angle=0;ear=0;last=0;next=0;decay=0;get available(){return!this.unlocked||!!this.ctx}get active(){return this.ctx?.state==="running"}async load(){const t=this.ctx=new AudioContext({latencyHint:"interactive"}),e=this.bus=t.createGain();e.gain.value=0,this.cut();const i=t.createDynamicsCompressor();i.threshold.value=-11,i.ratio.value=5,i.knee.value=16,i.attack.value=.005,i.release.value=.148,e.connect(i),i.connect(t.destination);const n=t.createBuffer(2,t.sampleRate*.76,t.sampleRate);for(let c=0;c<2;c++){const l=n.getChannelData(c);for(let h=0;h<l.length;h++){const d=h/t.sampleRate;l[h]=d<.042?0:(this.random()-.5)*Math.exp(-8.4*d)}}const a=this.wet=t.createConvolver();a.buffer=n;const r=t.createGain();r.gain.value=.22,a.connect(r),r.connect(e),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);const o=this.noise.getChannelData(0);for(let c=0;c<o.length;c++)o[c]=this.random()*2-1;this.loop("air",this.noise,134,"lowpass"),this.loop("branches",this.noise,1190,"bandpass"),await Promise.all(Dy.map(async c=>{try{const h=await(await fetch(Pa(c+".mp3"))).arrayBuffer(),d=await t.decodeAudioData(h);if(this.sounds.set(c,d),c==="crickets"||c==="shower"||c==="stream"){const u=Fy(t,d);this.loop(c,u,13500,"lowpass"),c!=="stream"&&this.loop(c+"R",u,11400,"lowpass",.963,1.86)}}catch{}}))}activate(){this.unlocked||(this.unlocked=!0,this.ready=this.load().catch(()=>{this.ctx=null})),this.ctx&&!this.active&&this.ctx.resume().catch(()=>{})}cut(){const t=this.ctx;t&&(this.events&&this.events.gain.setTargetAtTime(0,t.currentTime,.026),this.events=t.createGain(),this.events.connect(this.bus),this.score=t.createGain(),this.score.gain.value=0,this.score.connect(this.events),this.cadence=void 0,this.flight.cut(t.currentTime),this.hush=-100,this.last=-1)}pause(t){this.quiet=t,this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.activate())}loop(t,e,i,n,a=1,r=0){const o=this.ctx,c=o.createBufferSource(),l=o.createStereoPanner(),h=o.createGain(),d=o.createBiquadFilter();c.buffer=e,c.loop=!0,c.playbackRate.value=a,d.frequency.value=i,d.type=n,d.Q.value=.53,h.gain.value=0,c.connect(d),d.connect(l),l.connect(h),h.connect(this.bus),c.start(0,r),this.beds.set(t,{pan:l,gain:h,filter:d,source:c})}layer(t,e,i=0,n){const a=this.beds.get(t);if(!a)return;const r=this.ctx.currentTime,o=r-this.hush;Mi(a.gain.gain,e*(.067+.933*b(2.2,6.1,o)),r,o<.31?.043:.29),Mi(a.pan.pan,i,r),n&&Mi(a.filter.frequency,n,r,.23)}spatial(t,e){const i=this.ctx;if(!i.listener.positionX)return e;const n=i.createPanner();return n.panningModel="HRTF",n.rolloffFactor=0,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.events),n}update(t,e,i,n){if(this.quiet||!this.ctx)return;const a=this.ctx.currentTime;if(a-this.last<.027)return;this.last=a;const r=t.air,o=t.bird;this.angle=i,this.ear=t.listening?1:0;const c=this.ctx.listener;if(c.positionX){const S=Math.sin(i),T=-Math.cos(i),_=Math.cos(n),w=Math.sin(n);Mi(c.positionX,o.x,a,.017),Mi(c.positionY,o.y+.12,a,.017),Mi(c.positionZ,o.z,a,.017),Mi(c.forwardX,S*_,a,.017),Mi(c.forwardY,w,a,.017),Mi(c.forwardZ,T*_,a,.017),Mi(c.upX,-S*w,a,.017),Mi(c.upY,_,a,.017),Mi(c.upZ,-T*w,a,.017)}const l=o.speed,h=b(4,19,l),d=b(0,7,r.windSpeed),u=Gi(o.x,o.z),f=1-b(1,37,Math.hypot(u,o.agl*.86)),m=Math.tanh((Hl(o.z)-o.x)*.51),v=t.homecoming,g=t.vigil?1:v?.phase==="listening"?1-b(7.8,13.4,v.time):1-b(2.65,7.1,t.air.time-t.aloneAt),p=Math.max(this.ear*.62,.48*g),x=(1-p)*(1-.51*r.rain),y=(.09+.82*Math.max(r.night,r.dusk))*x*(1-.87*g);Mi(this.bus.gain,e.muted?0:e.volume*(v?.airborne?1-b(44,50.2,v.time):1),a,.046),Mi(this.score.gain,e.music?1.18:0,a,.06);const M=1-.22*this.flight.update(this.ctx,this.score,t,e.music&&!e.muted,Iy);if(this.layer("air",(.038+.132*d+.41*h)*(1-p)*M,Math.sin(r.windFrom-i)*.29,146+205*h+83*d),this.layer("branches",(.009+.023*d+.038*h)*(1-p)*M,-.13,470+750*d+1950*h),this.layer("crickets",.235*y,-.66),this.layer("cricketsR",.185*y,.72),this.layer("stream",.394*f*(1-p),.74*Math.cos(i)*m,1400+6900*f),this.layer("shower",r.rain*.46*(1-p*.78),-.69),this.layer("showerR",r.rain*.52*(1-p*.78),.64),g===0&&a-this.hush>13.2&&a>this.next&&r.night<.76&&r.rain<.35){const S=this.random()*1.7-.85,T=2350+this.random()*1750;for(let _=0;_<3+this.random()*2;_++)this.whistle(T+this.random()*166,T*(.814+this.random()*.39),.084,.0061*x,S,.18*_);this.next=a+4+this.random()*11}}emit(t,e){if(!this.ctx||this.quiet)return;const i=Je(e.bird,t),n=Math.sin(Bt(e.bird,t)-this.angle),a=t.volume,r=this.random,o=t.utterance;switch(t.kind){case"step":case"progress":{const c=this.ctx,l=c.currentTime;if(this.cadence){if(t.kind==="step"&&l-this.cadence.at<.32)return;Mi(this.cadence.gain.gain,0,l,.055)}const h=c.createGain();h.gain.value=a,h.connect(this.score),this.cadence={gain:h,at:l};const d=this.sounds.get(t.kind);if(d){const u=c.createBufferSource();u.buffer=d,u.connect(h),u.start()}else El(c,h,t.kind,1);break}case"bond":this.flight.lead(this.ctx.currentTime);break;case"family":case"fledge":El(this.ctx,this.score,t.kind,a);break;case"pip":case"hatchling":{if(!o)break;const c=t.kind==="pip",l=a*o.level*2.31*b(24,1,i);if(l<.001)break;const h=(c?1870:2470)*(.92+r()*.17),d=this.spatial(t,n);for(const[u,f,m]of o.notes){const v=u/(100*o.rate),g=(f-u)/(100*o.rate),p=h*(1+v*.17)*(.976+r()*.071),x=l*m;this.chirp(p,g,x*(c?.011:.018),d,v,c),this.air(p*.92,g*.94,x*(c?.033:.086),d,v+.009,4.4)}break}case"shell":for(let c=0,l=1+Math.floor(a*4+r()*1.81);c<l;c++){const h=c*c*(.007+.007*r()),d=a/(1+c*.38);this.air(2150+r()*3120,.029+r()*.047,d*.423,-.15,h,2.1),this.air(693+r()*420,.043+r()*.023,d*.133,-.18,h+.006,1.4)}break;case"report":{this.hush=this.ctx.currentTime;for(const[c,l,h]of[[0,1,.19],[.187,.24,-.42],[.493,.136,.6],[.803,.065,-.32]])this.air(119,.48+c,1.54*a*l,h,c,.83),this.air(581,.19+c,.91*l*a,h,c,.97),this.air(2649,.062+c,.68*a*l,h,c,1.1),this.whistle(84,37,.57+c,.199*a*l,h,c);break}case"call":case"answer":{const c=t.kind==="answer";o&&this.flight.call(this.ctx.currentTime+o.seconds/o.rate+(c?i/343:0));const l=a*(c?.324*(.22+.78*b(218,24,i)):e.vigil?.46:.687),h=c?this.spatial(t,n*.78):0;o&&this.sing(o,l,h,c?i/343:0);break}case"rustle":{const c=Ge[t.species].earshot*(1-.34*e.air.rain),l=b(1.18,.06,i/c)*a;if(!l)break;const h=Bt(e.bird,t)-this.angle,d=l*(.18+this.ear*.76)*(.71+.29*Math.cos(h)),u=this.spatial(t,n*.94);for(let f=0;f<4;f++){const m=i/343+f*.041+r()*.029;this.air(1110+r()*2980,.044+r()*.069,(.13+r()*.36)*d,u,m,1.7)}this.air(379,.18,d*.37,u,i/343+.01,1.2);break}case"beg":case"begHigh":{const c=t.kind==="begHigh",l=this.spatial(t,n),h=a*(.44+.56*b(124,1,i))*b(314,190,i)*(1-.31*e.air.rain)*(1+.36*this.ear),d=e.brood.young[c?1:0].age,u=(c?2650:2320)*(1-.11*b(27,91,d))*(.967+r()*.066);if(o)for(const[f,m,v]of o.notes)this.begging(u*(1-.116*f/100)*(.967+.071*r()),(m-f)/(100*o.rate),h*v*o.level,l,i/343+f/(100*o.rate));break}case"youngWing":case"twig":{const c=a*b(23,0,i);if(c<.003)break;const l=this.spatial(t,n);t.kind==="twig"?(this.air(340,.17,c*.43,l,i/343,2.2),this.air(2390,.095,c*.13,l,i/343+.052,1.4)):(this.air(341+r()*91,.194,c*.21,l,i/343,.71),this.air(1280+r()*430,.101,c*.039,l,i/343+.051,1.44));break}case"claws":{const c=this.spatial(t,n),l=a*b(68,0,i);for(let h=0;h<5;h++){const d=(h<3?h*.094:.62+(h-3)*.09)+r()*.041+i/343;this.air(417+r()*85,.163,l*.43,c,d,1.67),this.air(2260,.097,l*.21,c,d+.011,2.7)}break}case"alarm":{const c=this.spatial(t,n),l=a*(.42+.58*b(164,0,i)),h=i/343,d=.55+.47*r();this.air(2580+760*r(),d,l*.215,c,h,2.13),this.air(1610+160*r(),.66*d,l*.098,c,.17+h,3.7),o&&o.name!=="sharp"&&this.sing(o,l*.44,c,h);let u=.17+r()*.24;for(let f=0,m=1+Math.floor(r()*3);f<m;f++){const v=u+.078+.056*r();for(const g of[u,v])this.air(1510+r()*920,.044+r()*.028,l*(.52+.28*r()),c,g+h,2.47),this.air(617+r()*124,.065,l*.486,c,g+.014+h,3.4);u=v+.096+.243*r()}break}case"rival":case"caw":{const c=this.spatial(t,n),l=t.kind==="rival",h=a*(l?.82:.59)*(.43+.57*b(174,3,i));if(l&&o)this.sing(o,h,c,i/343);else if(!l){const d=this.events;this.ready.then(()=>{if(this.events!==d)return;const u=.867+r()*.23,f=this.sounds.get("caw");if(f)this.sample(f,0,f.duration,u,h,c,i/343);else for(const m of[0,.42,.79])this.air(1287,.35,h*.48,c,m+i/343,6)})}break}case"flap":if(this.ctx.currentTime<this.decay)break;this.decay=this.ctx.currentTime+.14;for(const c of[-.58,.58])this.air(287+r()*48,.178,.108*a,c,.022*r(),.9);break;case"takeoff":this.air(420,.21,.185,0,.01,1.34),this.air(1277,.08,.046,-.16,0,1.1);break;case"splash":for(let c=0;c<7;c++)this.air(880+r()*2811,.37,.15*a,r()-.5,r()*.13,.79);break;case"feeding":case"flutter":o&&this.chitter(o,a*b(26,2,i),this.spatial(t,n));for(let c=0;c<6;c++)this.air(1290+r()*1320,.097,.071*a,n,r()*.51,1.16);break;case"scrape":case"grip":case"bough":this.air(147,.174,a*.56,0,0,1.45);for(let c=0;c<5;c++)this.air(530+r()*1800,.11,.11*a,r()*.47-.21,r()*.083,.88);t.kind==="bough"&&this.air(376,.47,.06,0,.05,5.4);break}}route(t,e,i){if(typeof e!="number"){t.connect(e),i&&e.connect(this.wet);return}const n=this.ctx.createStereoPanner();n.pan.value=K(e,-1,1),t.connect(n),n.connect(this.events),i&&n.connect(this.wet)}chitter(t,e,i){const n=this.sounds.get("reply");for(const[a,[r,o,c]]of t.notes.entries()){const l=r/(100*t.rate),h=(o-r)/(100*t.rate),d=e*t.level*c,u=.89+this.random()*.068;n?this.sample(n,[.497,.142,.681][a%3],h*u,u,.116*d,i,l):this.whistle(342*u,251,h,.013*d,i,l),this.air(842+this.random()*126,h,.029*d,i,l,2.6)}}sing(t,e,i,n){const a=this.events,r=this.ctx.currentTime+n;this.ready.then(()=>{if(!this.ctx||this.events!==a)return;const o=this.ctx.currentTime,c=Math.max(0,o-r);if(c>=t.seconds/t.rate)return;const l=e*t.level,h=t.clip&&this.sounds.get(t.clip);if(h){this.sample(h,t.offset+c*t.rate,t.seconds-c*t.rate,t.rate,l,i,Math.max(0,r-o));return}for(const[d,u,f]of t.notes){const m=r-o+d/(100*t.rate),v=(u-d)/(100*t.rate);if(m+v<.023)continue;const g=(t.seconds<1.1?446:334)*t.rate;this.whistle(g,g*.903,Math.min(v,v+m),l*f*.18,i,Math.max(0,m))}})}sample(t,e,i,n,a,r,o){if(!this.ctx||a<.001||i<.012)return;const c=this.ctx,l=c.createBufferSource(),h=c.createGain(),d=c.currentTime+o;l.buffer=t,l.playbackRate.value=n,h.gain.setValueAtTime(0,d),h.gain.linearRampToValueAtTime(a,d+Math.min(.009,i/n*.25)),h.gain.setValueAtTime(a,d+Math.max(i/n*.6,i/n-.019)),h.gain.linearRampToValueAtTime(0,d+i/n),l.connect(h),this.route(h,r,!0),l.start(d,e),l.stop(d+i/n)}chirp(t,e,i,n,a,r){const o=this.ctx,c=o.currentTime+a,l=new Float32Array(37),h=.061+.17*this.random(),d=.69+.27*this.random(),u=this.random()*6.28,f=.18+.24*this.random();for(let g=0;g<l.length;g++){const p=g/(l.length-1);l[g]=t*((.89+h*b(0,f,p))*(1-(1-d)*b(.45,1,p))+.017*Math.sin(19*p+u)+.009*Math.sin(52*p+.81*u))}const m=this.envelope(c,e,i,n,!0),v=r?[1,.031]:[1,.12];for(let g=0;g<2;g++){const p=o.createOscillator(),x=o.createGain();x.gain.value=v[g],p.frequency.setValueCurveAtTime(l.map(y=>y*(g?2.017:1)),c,e),p.connect(x).connect(m),p.start(c),p.stop(c+e)}}envelope(t,e,i,n,a=!1){const r=this.ctx.createGain();return r.gain.setValueAtTime(0,t),r.gain.linearRampToValueAtTime(i,t+e*.19),r.gain.exponentialRampToValueAtTime(1e-5,t+e),this.route(r,n,a),r}air(t,e,i,n,a,r){if(i<1e-4)return;const o=this.ctx,c=o.currentTime+a,l=o.createBiquadFilter(),h=o.createBufferSource();l.type="bandpass",l.frequency.value=t,l.Q.value=r,h.buffer=this.noise,h.connect(l),l.connect(this.envelope(c,e,i,n)),h.start(c,this.random()*2.18,e)}begging(t,e,i,n,a){if(i<.001)return;const r=this.ctx,o=r.currentTime+a,c=r.createBufferSource(),l=r.createGain();c.buffer=this.noise;const h=new Float32Array(70);for(let d=0;d<h.length;d++){const u=d/(h.length-1);h[d]=i*.309*b(0,.25,u)*(1-b(.66,1,u))*(.76+.17*this.random()+.092*Math.sin(57*u))}l.gain.setValueCurveAtTime(h,o,e),this.route(l,n,!0);for(const[d,u,f]of[[1,7.4,1],[1.282,6.1,.83],[1.56,3.2,.29]]){const m=r.createBiquadFilter(),v=r.createGain();m.type="bandpass",m.Q.value=u,m.frequency.setValueAtTime(t*d*.835,o),m.frequency.linearRampToValueAtTime(t*d,o+e*.3),m.frequency.linearRampToValueAtTime(t*d*(1.02+this.random()*.055),o+e*.64),m.frequency.exponentialRampToValueAtTime(t*d*.78,o+e),v.gain.value=f,c.connect(m).connect(v).connect(l)}c.start(o,this.random()*2.17,e),this.whistle(t*.88,t*.96,e*.74,i*.017,n,a+.03)}whistle(t,e,i,n,a,r){if(n<1e-4)return;const o=this.ctx,c=o.currentTime+r,l=o.createOscillator();l.frequency.setValueAtTime(t,c),l.frequency.linearRampToValueAtTime(t*1.052,c+i*.3),l.frequency.exponentialRampToValueAtTime(e,c+i),l.connect(this.envelope(c,i,n,a,!0)),l.start(c),l.stop(c+i)}}const Mr={KeyZ:"watch",KeyL:"listen",KeyF:"hunt",KeyH:"call",KeyN:"home",KeyR:"perch",KeyE:"use",KeyQ:"next",KeyI:"instrument",KeyV:"night",KeyC:"view",KeyG:"weather",KeyT:"wait",KeyU:"quiet",KeyM:"map",KeyJ:"notes",KeyP:"pause",Slash:"guide",Escape:"pause",KeyO:"sound",KeyB:"release",KeyK:"skip"},Uy=new Set(["Space","ShiftLeft","ShiftRight","KeyW","KeyA","KeyS","KeyD","KeyX","KeyE","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),md={1:"hunt",2:"listen",3:"view",4:"perch",5:"home",8:"map",9:"pause",11:"lesson",12:"next",13:"night",14:"call",15:"release"},gd={0:"accept",1:"back",4:"previous",5:"next"};function ky(s,t,e,i=navigator.userAgent){const n={swap:!1,triggers:!1};if(!/Linux/.test(i)||/Android/.test(i)||t!=="standard")return n;const a=Number(/Firefox\/(\d+)/.exec(i)?.[1]??0),r=/^([0-9a-f]{4})-([0-9a-f]{4})-/i.exec(s);if(!a||!r)return n;const o=r[1].toLowerCase()==="28de"&&r[2].toLowerCase()==="11ff",c=r[1].toLowerCase()==="045e";return{swap:o||c&&a<150,triggers:(o||c)&&a<151&&e>=6}}class zy{constructor(t,e){this.sim=t,document.addEventListener("keydown",r=>{if(r.altKey||r.metaKey||r.ctrlKey)return;const o=r.code;if(t.paused){if(r.target instanceof HTMLInputElement||r.target instanceof HTMLSelectElement)return;const c=Mr[o];["guide","notes","map","settings","pause"].includes(c)&&o!=="Escape"&&!r.repeat&&(r.preventDefault(),t.action(c));return}(o==="Space"||o==="Enter")&&r.target instanceof HTMLButtonElement&&r.target.matches(":focus-visible")||!Uy.has(o)&&!Mr[o]&&o!=="Enter"||(r.preventDefault(),!(r.repeat||this.held.has(o))&&(this.wake(!1),this.held.add(o),o==="Space"?t.world.bird.flying?t.action("release"):t.action("takeoff"):o==="Enter"?t.action("confirm"):o==="KeyT"&&r.shiftKey?t.action("dusk"):Mr[o]&&t.action(o==="KeyQ"&&r.shiftKey?"previous":Mr[o])))}),document.addEventListener("keyup",r=>{this.held.delete(r.code)}),e.addEventListener("pointerdown",r=>{if(t.paused)return;if(this.wake(r.pointerType==="touch"),r.button===2){r.preventDefault(),t.action("listen");return}if(r.button!==0)return;e.setPointerCapture(r.pointerId);const o=t.world.bird.flying&&!r.altKey&&(!t.touch||r.clientX<innerWidth*.57);if(this.contacts.set(r.pointerId,{x:r.clientX,y:r.clientY,sx:r.clientX,sy:r.clientY,role:o?"steer":"aim",far:!1,time:performance.now()}),this.contacts.size===2){for(const c of this.contacts.values())c.role="pinch",c.far=!0;this.pinch=this.span(),this.stickX=this.stickY=0}t.camera.dragging=!o}),e.addEventListener("pointermove",r=>{const o=this.contacts.get(r.pointerId);if(!o){!t.paused&&r.pointerType==="mouse"&&performance.now()-this.lastMoved>420&&(this.lastMoved=performance.now(),t.action("look"));return}const c=r.clientX-o.x,l=r.clientY-o.y;if(o.x=r.clientX,o.y=r.clientY,Math.hypot(o.x-o.sx,o.y-o.sy)>5&&(o.far=!0),o.role==="pinch"&&this.contacts.size===2){const h=this.span();t.camera.magnify(Math.log(h/this.pinch)),this.pinch=h}if(o.far){if(o.role==="steer"){const h=Math.min(163,innerHeight*.18);this.stickX=K((o.x-o.sx)/h,-1,1),this.stickY=K((o.sy-o.y)/h,-1,1)}else if(o.role==="aim"){const h=t.camera.firstPerson?.87:1;t.camera.pan(t.world,c*h*4.3/innerWidth,l*3.52/innerHeight)}}});const i=r=>{const o=this.contacts.get(r.pointerId);o&&(this.contacts.delete(r.pointerId),o.role==="steer"&&(this.stickX=this.stickY=0),this.contacts.size||(t.camera.dragging=!1),!(r.type!=="pointerup"||o.far||t.paused||performance.now()-o.time>440)&&(t.world.listening&&(t.world.selected||t.world.signal)?t.action("hunt"):t.touch&&performance.now()-this.lastTap<330?t.action(t.world.bird.flying?"view":"takeoff"):t.touch&&!t.world.bird.flying&&t.action("look"),this.lastTap=performance.now()))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("wheel",r=>{t.paused||(r.preventDefault(),t.camera.magnify(-r.deltaY*(r.deltaMode===1?.043:.00164)))},{passive:!1});const n=document.getElementById("strip");n.addEventListener("pointerdown",r=>{const o=r.target.closest("button");if(!o)return;this.wake(r.pointerType==="touch");const c=o.dataset.action;["flap","feet","tuck","flare","takeoff"].includes(c)&&(r.preventDefault(),n.setPointerCapture(r.pointerId),this.pressing.set(r.pointerId,c==="takeoff"?"flap":c),c==="takeoff"&&t.action("takeoff"),c==="flap"&&t.action("release"))});const a=r=>{this.pressing.delete(r.pointerId)};n.addEventListener("lostpointercapture",a),n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("click",r=>{const o=r.target.closest("button");if(!o)return;o.blur();const c=o.dataset.action;(!r.detail||!["flap","feet","tuck","flare","takeoff"].includes(c))&&t.action(c)}),document.getElementById("menu").addEventListener("click",()=>t.action("pause")),window.addEventListener("gamepadconnected",()=>{this.activePad=!0}),window.addEventListener("blur",()=>this.clear())}sim;held=new Set;pressing=new Map;contacts=new Map;pad=new Set;mute=new Set;layout={id:"",swap:!1,triggers:!1};rested=[!1,!1];heading=null;repeatAt=0;settle=!1;stickX=0;stickY=0;pinch=0;activePad=!1;lastMoved=0;lastTap=0;span(){const[t,e]=this.contacts.values();return Math.max(4,Math.hypot(t.x-e.x,t.y-e.y))}wake(t,e=!1){this.sim.touch=t,this.sim.gamepad=e,this.sim.engage()}clear(){this.stickX=this.stickY=0,this.contacts.clear(),this.pressing.clear(),this.held.clear(),this.mute=new Set(this.pad),this.settle=!0,this.sim.camera.dragging=!1,this.sim.world.input=so()}trigger(t,e){return t<-.8&&(this.rested[e]=!0),t>(this.rested[e]?-.6:.5)}browse(t,e,i,n){const a=this.sim;for(const h of t)if(a.gamepad=!0,h===9?a.action("pause"):h===8?a.action("map"):gd[h]&&a.navigate(gd[h]),!a.paused&&a.world.homecoming?.phase!=="credits")return;const r=i(0),o=i(1),c=e(12)?"up":e(13)?"down":e(14)?"left":e(15)?"right":Math.max(Math.abs(r),Math.abs(o))<.5?null:Math.abs(o)>=Math.abs(r)?o<0?"up":"down":r<0?"left":"right";if(this.settle){this.settle=!!c,this.heading=null;return}const l=performance.now();c!==this.heading?(this.heading=c,this.repeatAt=l+400,c&&(a.gamepad=!0,a.navigate(c))):c&&l>=this.repeatAt&&(this.repeatAt=l+110,a.navigate(c)),i(3)&&a.scroll(i(3)*n*1100)}poll(t){const e=this.sim,i=e.world,n=e.camera,a=(...f)=>f.some(m=>this.held.has(m)),r=f=>Array.from(this.pressing.values()).includes(f);let o=Number(a("ArrowRight","KeyD"))-Number(a("ArrowLeft","KeyA"))+this.stickX,c=Number(a("ArrowUp","KeyW"))-Number(a("ArrowDown","KeyS"))+this.stickY,l=a("Space")||r("flap"),h=a("ShiftLeft","ShiftRight")||r("tuck"),d=a("KeyE")||r("feet"),u=a("KeyX")||r("flare");if(!this.activePad&&e.gamepad&&(this.activePad=!0),this.activePad&&navigator.getGamepads){const f=Array.from(navigator.getGamepads()).find(m=>m?.connected);if(f){const m=S=>Math.sign(f.axes[S]||0)*K((Math.abs(f.axes[S]||0)-.14)/.86);this.layout.id!==f.id&&(this.layout={id:f.id,...ky(f.id,f.mapping,f.axes.length)},this.rested=[!1,!1]);const{swap:v,triggers:g}=this.layout,p=S=>f.buttons[S]?.pressed??!1,x=S=>v&&(S===2||S===3)?p(5-S):g&&(S===6||S===7)?p(S)||this.trigger(f.axes[S-2]??0,S-6):p(S),y=[];for(let S=0;S<16;S++)x(S)?this.pad.has(S)||(this.pad.add(S),y.push(S)):(this.pad.delete(S),this.mute.delete(S));const M=S=>this.pad.has(S)&&!this.mute.has(S);if(e.paused||e.world.homecoming?.phase==="credits")this.browse(y,x,m,t);else{for(const S of y){this.wake(!1,!0);const T=e.lesson.held||e.lesson.stage==="retry";if(S===0?e.action(T?"confirm":i.bird.flying?"release":"takeoff"):!i.bird.flying&&!e.lesson.active&&S===7?e.action("use"):!i.bird.flying&&!e.lesson.active&&S===10?e.action("wait"):i.home&&!e.lesson.active&&S===6?e.action("watch"):md[S]&&e.action(md[S]),e.paused)break}o+=m(0),c-=m(1),l||=M(0),h||=M(6),d||=M(7),u||=M(10),(m(2)||m(3))&&n.pan(i,m(2)*t*2.56,m(3)*t*1.59)}}else this.activePad=!1,this.pad.clear(),this.mute.clear(),e.gamepad=!1}e.paused||(!i.bird.flying&&(c||o)&&(n.survey(i,o*t*1.48,-c*t*1.03),o=c=0),i.input.bank=K(o,-1,1),i.input.pitch=K(c,-1,1)*(e.prefs.invert?-1:1),e.touch&&i.bird.flying&&(h||=i.input.pitch<-.92&&!d,u||=i.input.pitch>.69&&d),i.input.beat=l,i.input.tuck=h,i.input.feet=d,i.input.brake=u)}}function By(s){const t=s.courtship,e=()=>s.home?"She’s perched in the fork. Call to her again.":"Follow her higher voice to the nest tree. Once there, answer her call.";switch(t.chapter){case"solitary":return t.firstNight?s.bird.perch?"The rest of the night is yours. Explore, hunt again or rest here until dawn.":"Find a branch for the night. You can keep exploring or rest there until dawn.":s.carry?"Eat your catch once you settle.":"Listen for a rustle. Glide silently toward it and eat your catch. A lean owl tires sooner.";case"calling":return"A low hoot comes from the ridge. Call and listen for a higher voice.";case"reply":return e();case"duet":return s.home?"She’s looking toward the river. Fly with her, or launch by hand and match her turn.":e();case"follow":return t.trade?"Call to her while you’re flying close. See if she will follow you.":"Stay within a few wingspans. Match her direction and pace until you hear her call again.";case"lead":return"She’s waiting for you to lead. Keep a steady course as she draws alongside.";case"paired":return s.home?t.close?"Rest here together to begin nesting.":"Wait for her to settle in the fork.":"You’ve flown together. Bring her back to the nest tree and rest there together."}}function Oy(s){const t=s.courtship;if(!t.found||t.close&&s.home)return"";const e=Je(s.bird,t.wingmate);return e>12?Oa(Bt(s.bird,t.wingmate))+" · "+Math.round(e)+" m":""}function zu(s){const t=s.courtship;if(s.carry)return s.bird.flying?"Find a perch":"Eat your catch";if(t.low&&!t.inFlight)return"Hunt for yourself";if(t.attack&&!t.attack.retreat)return"Bank away or call";switch(t.chapter){case"solitary":return t.firstNight?s.air.skipping?"Resting":s.bird.perch?"Rest until dawn":"Find a night roost":"Hunt for yourself";case"calling":return s.canCall?"Call into the valley":"Listen for an answer";case"reply":return s.home?s.canCall?"Answer her":"Listen to her call":"Follow the higher call";case"duet":return s.home?"Fly with her":"Meet at the nest tree";case"follow":return s.bird.flying?t.trade?"Call her to your wing":"Stay on her course":"Join her in flight";case"lead":return s.bird.flying?"Take the lead":"Fly with her";case"paired":return s.home?t.close?"Rest together":"She’s coming in":"Return together"}}const ks=8,Sr="Act I · Survival",Ns="Act II · Courting",Gy="Act III · Alone",vd="Act IV · Under Your Wing";class xd{learned=new Set;manual=!1;idle=0;free=0;done=!1;step="bank";get active(){return!this.done}finish(){this.done=!0}update(t,e,i=!0){if(this.done||(i&&this.manual&&t.bird.perch&&!t.caught&&!t.hunts&&t.progress(),(t.courtship?.chapter!=="solitary"||t.caught||t.hunts||t.bird.perch||t.visits.size)&&this.finish(),this.done))return;const n=t.bird,a=this.step;t.approaching||(this.manual=!0,this.idle+=e);const r=this.learned.size;this.free=t.input.beat?0:this.free+e,n.flying&&(Math.abs(t.input.bank)>.14&&this.learned.add("bank"),t.input.beat&&this.learned.add("flap"),Math.abs(t.input.pitch)>.14&&this.learned.add("pitch"),this.learned.has("flap")&&!t.approaching&&this.free>=.38&&this.learned.add("glide")),i&&this.learned.size>r&&t.progress("step"),t.approaching&&this.manual?this.step="approach":n.flying?this.manual&&(this.step==="perch"||n.agl<4.5||this.idle>=ks)?this.step="perch":this.learned.has("flap")&&this.free<.38?this.step="glide":this.learned.has("flap")&&this.learned.has("bank")?this.step=this.learned.has("pitch")?"perch":"pitch":this.step=this.learned.has("bank")?"flap":"bank":this.step="perch",this.step!==a&&(this.idle=0)}}function Hy(s,t){const e=s.world,i=e.courtship,n=s.touch?"touch":s.gamepad?"pad":"keys",a=(c,l,h)=>n==="touch"?h:n==="pad"?l:c,r=e.homecoming;if(r&&!e.air.skipping&&!e.listening){const c="Act V · Together";return r.quiet?null:e.home?r.phase==="dawn"?{id:"morning",act:c,goal:"Wait for first light",hint:a("T   Rest until dawn","L3   Rest until dawn","Tap Rest until dawn")}:e.carry?{id:"put-away",act:c,goal:"Finish your catch",hint:a("E   Eat","RT   Eat","Tap Eat")}:r.phase==="ready"?{id:"together",act:c,goal:"Over the river",hint:a("Space   Fly together","A   Fly together","Tap Fly together")}:{id:"final-call",act:c,goal:"Call from the fork",hint:a("H   Call","←   Call","Tap Call")}:{id:"return",act:c,goal:"Back to the empty fork",hint:a("N   Return to the nest tree","RB   Return to the nest tree","Tap Return to nest")}}if(e.vigil||e.air.time<e.aloneAt||!i&&e.brood.mature||e.pending||e.practice||e.air.skipping)return null;if(i?.chapter==="solitary"){if(s.lesson.active||e.listening||e.quarry||e.carry)return null;if(i.firstNight)return e.meal||e.approaching||i.low?null:e.bird.perch?{id:"rest",act:Sr,goal:"Rest until dawn",hint:a("Press T when you’re ready","Press L3 when you’re ready","Tap Rest until dawn when ready")}:{id:"roost",act:Sr,goal:"Find a night roost",hint:a("Press R to fly to a branch","Press LB to fly to a branch","Tap Perch to fly to a branch")};if(t.active&&s.prefs.coach){const c={bank:a("Tap A or D to bank","Move the left stick to bank","Drag with your left thumb to bank"),flap:a("Hold Space to flap","Hold A to flap","Hold Flap for a few wingbeats"),glide:a("Release Space to glide","Release A to glide","Lift your thumb to glide"),pitch:a(s.prefs.invert?"S to climb, W to dive":"W to climb, S to dive","Tilt the left stick to climb or dive","Drag up or down to climb or dive"),perch:a("Press R to find a perch","Press LB to find a perch","Tap Perch to find a branch"),approach:"Let your wings carry you to the branch"};return{id:"fly",act:Sr,goal:"Learn to fly",hint:c[t.step]}}return e.bird.perch&&!e.caught&&!e.hunts?{id:"hunt",act:Sr,goal:"Learn to hunt",hint:s.offering?"Listen for movement in the grass":a("Press L to listen for movement","Press X to listen for movement","Tap Listen to hear the grass")}:null}if(i){if(i.chapter==="lead"||i.chapter==="paired"&&!e.home||i.chapter==="follow"||i.chapter==="calling"&&(e.meal||!e.canCall&&!e.awaitingReply))return null;const c=e.canCall?a("Press H to call","Press ← to call","Tap Call"):"Listen for a higher voice";return i.chapter==="paired"?i.close?{id:"paired",act:Ns,goal:"Rest together",hint:a("Press T to settle in","Press L3 to settle in","Tap Rest together")}:null:i.chapter==="duet"&&e.home?{id:"courting",act:Ns,goal:"Fly together",hint:a("Press F to join her","Press B to join her","Tap Fly with her")}:i.found?e.home?{id:"courting",act:Ns,goal:"Answer her",hint:c}:{id:"courting",act:Ns,goal:"Follow her voice",hint:e.approaching?"Meet her at the nest tree":a("Press N to fly to the nest","Press RB to fly to the nest","Tap Follow her")}:{id:"courting",act:Ns,goal:"Listen for an answer",hint:c}}if(e.brood.attended&&e.brood.hatched)return null;if(e.brood.attended)return{id:"nest",act:Ns,goal:"Incubation",hint:"Bring food back to the nest"};const o=Math.max(...e.brood.young.map(c=>c.age));return o>=Xn?e.teaching||e.listening||e.carry||e.feeding?null:e.canEncourage?{id:o>=Qi?"fork":"branch",act:vd,goal:o>=Qi?"Their first flight":"A gap between branches",hint:a("Press H to call them over","Press ← to call them over","Tap Call them over")}:o<Fa?null:{id:o>=Ma?"forage":o>=qn?"chase":"follow",act:vd,goal:o>=Ma?"Their first hunt":o>=qn?"Teach them to hunt":"Beyond the nest",hint:o>=Ma?"Stay on their branch and listen":o>=qn?"Bring a mouse or vole to their tree":"Listen for their calls in the trees"}:e.brood.clutch?{id:"solo",act:Gy,goal:"Raise the owlets",hint:e.carry?"Bring your catch back to the nest":e.brood.satisfied?"Keep watch over the nest":"Feed both owlets before dawn"}:null}class Vy{root=document.getElementById("act");number=this.root.querySelector("span");title=this.root.querySelector("h2");goal=this.root.querySelector("em");hint=this.root.querySelector("small");seen=new Set;current;world;age=0;opacity=0;instruction="";flight=new xd;update(t,e){const i=t.world;i!==this.world&&(this.world=i,this.seen.clear(),this.flight=new xd,this.current=void 0,this.opacity=0,this.root.hidden=!0),this.flight.update(i,e,t.prefs.coach&&t.prefs.hints&&!t.lesson.active);const n=i.homecoming?.quiet||i.vigil||i.air.time<i.aloneAt||i.encounters.alert||!t.prefs.hints||t.lesson.active||!!i.pending,a=n?null:Hy(t,this.flight);if(this.current&&this.current.id!==a?.id){if(this.opacity=n?0:Math.max(0,this.opacity-4*e),this.opacity>0){this.root.style.opacity=String(this.opacity);return}this.current=void 0}if(!a){this.root.hidden=!0;return}const r="fly-"+this.flight.step,o=a.id==="fly"&&!this.seen.has(r);if(!this.current){if(this.seen.has(a.id)&&!o){this.root.hidden=!0;return}const l=!this.seen.has(a.act)&&a.id!=="nest",[h,d]=a.act.split(" · ");this.number.textContent=l?h:a.act,this.title.textContent=l?d:a.goal,this.goal.hidden=!l,this.goal.textContent="",this.root.dataset.cue=a.id,this.seen.add(a.id),this.seen.add(a.act),this.instruction="",this.age=0,this.root.hidden=!1}this.current=a;const c=a.goal+a.hint;this.instruction!==c&&o&&this.age>ks-.89?(this.hint.textContent="",this.instruction=""):this.instruction!==c&&(a.id==="fly"&&this.age<=ks-2.25&&this.seen.add(r),this.goal.hidden?this.title.textContent=a.goal:this.goal.textContent=a.goal,this.hint.textContent=a.hint,this.instruction&&!t.prefs.reduced&&this.hint.animate([{opacity:.12},{opacity:1}],{duration:310}),this.instruction=c),this.age+=e,this.opacity=b(0,.61,this.age)*b(ks,ks-.89,this.age),this.root.style.opacity=this.opacity.toFixed(3),this.age>=ks&&(this.root.hidden=!0,this.current=void 0)}}const Wy={day:-2,label:"Eggs",shape:"M4 14C4 10 8 3 12 3S19 10 18 15C17 21 4 22 4 14ZM20 15C20 11 23 5 26 5S33 12 32 16C30 21 20 21 20 15ZM2 17Q17 24 34 17L29 22L9 23Z"},Bu=[{day:0,label:"Nest",shape:"M5 18Q3 15 7 12C4 10 6 4 11 4C16 4 18 8 16 12Q19 15 17 18H5M22 18C19 15 21 13 22 12C19 9 22 6 25 6Q31 6 30 12Q34 15 31 18ZM0 17L10 19L23 18L36 17L30 21L20 23L9 22Z"},{day:Xn,label:"Branches",shape:"M9 20L14 13Q13 10 16 7L15 2L19 5Q23 4 25 5L28 2L27 8Q29 11 26 12Q26 18 22 19L22 21H20L19 19L17 21H15L16 18L9 21ZM1 21L12 21L7 17L8 16L15 21L36 20L27 22L15 23L5 23Z"},{day:Qi,label:"Flight",shape:"M17 12L14 9L15 7Q18 5 21 7L22 11L27 5L35 1L33 4L36 3L34 6L36 5L33 9L35 9L31 12L28 15L23 16L25 20L20 22L15 21L11 19L15 16L9 15L3 11L5 11L1 8L4 8L1 5L4 6L0 2L11 6Z"},{day:he,label:"Independence",shape:"M0 5L7 6L14 10L16 10Q18 7 21 10L24 9L30 5L36 4L32 7L36 6L33 9L35 9L31 12L27 12L23 15L21 15L23 18L18 19L13 18L15 15L11 14L8 12L3 11L6 10L2 9L5 8Z"}],Xy=[Wy,...Bu];function Ou(s,t){const e=t===void 0?Bu:Xy,i=s.map((c,l)=>{const h=t!==void 0&&l>=t?-2+t:c,d=Math.max(0,e.filter(m=>m.day<=h).length-1),u=e[d+1]?.day??he+1,f=K((h-e[d].day)/(u-e[d].day));return{stage:d,percent:100*(d+f)/(e.length-1)}}),n=Math.min(...i.map(c=>c.percent)),a=Math.max(...i.map(c=>c.percent)),r=Math.min(...i.map(c=>c.stage)),o=i.map(({stage:c},l)=>t!==void 0&&l>=t?l?"Second egg":"First egg":(l?"Younger":"Elder")+", "+Math.floor(s[l])+" days, "+e[c].label).join(". ");return`<div class="growth${t===void 0?"":" from-eggs"}" style="--along:${n.toFixed(2)}%;--ahead:${a.toFixed(2)}%" role="img" aria-label="Growth from ${t===void 0?"nest":"eggs"} to independence. ${o}.">
  ${e.map((c,l)=>`<div class="${l===r?"now":l<r?"past":""}"><svg viewBox="0 0 36 24" aria-hidden="true"><path fill="currentColor" d="${c.shape}"/></svg><b></b><span>${c.label}</span></div>`).join("")}</div>`}function Gu(s,t){const{ages:e,fed:i}=s;if(s.hatched!==void 0)return s.hatched===1?{title:"The first hatchling",line:"One egg remains. Your mate will keep them warm through the day."}:s.night===2?{title:"Two owlets",line:"She shelters both under her breast and divides the food you bring."}:i[0]?e[0]>=9&&(!t||t.ages[0]<9)?{title:"Eyes opening",line:"The elder lifts its head at the sound of your return."}:{title:"Growing under her wings",line:"Their down thickens. Watch their heads rise as she offers a morsel."}:{title:"A lean night",line:"Hunt for the family at dusk. The owlets grow more slowly on little food."};const n=t?.ages??Kl;if(e.every(f=>f>=he))return{title:"Both owls are independent",line:"They can now hunt and live on their own. The valley is still yours to fly."};const a=e.findIndex((f,m)=>f>=he&&n[m]<he);if(a>=0){const f=1-a;return{title:"Independence",line:"The "+qe[a]+" owlet has left the valley. "+(i[f]?"Keep bringing food to the "+qe[f]+".":"The "+qe[f]+" owlet still needs food.")}}const r=e.map((f,m)=>Na(f)-Na(n[m])),o=r[0]>0?0:r[1]>0||e[0]===he?1:0,c=Wr(e[o]),l=r[o]>0,h=l?"The "+qe[o]+" owlet "+c.event+".":c.next,d=l?c.name:Math.floor(e[o])+" days old";if(!i.every(Boolean)){const f=i.some(Boolean)?"The "+qe[i.indexOf(!1)]+" owlet needs more food.":"Both owlets need more food.";return{title:l?d:"A lean night",line:f+" "+h}}const u=e[1-o]>=he?"The "+qe[o]+" owlet was fed. ":"Both were fed. ";return{title:d,line:l?h+" "+c.next:u+h}}function Ir(s){return s.air.skipping?"Stop waiting":s.homecoming?s.homecoming.phase==="dawn"?"Rest until dawn":"":s.courtship?.firstNight&&s.bird.perch?"Rest until dawn":s.courtship?s.home&&s.courtship.settled?"Rest together":"":!ms(s.air.hour)&&s.air.phase==="First light"?"Rest until dusk":ms(s.air.hour)&&s.brood.satisfied&&!s.brood.mature?"Rest until dawn":""}const el=s=>document.getElementById(s);class qy{constructor(t){this.sim=t}sim;note=el("season");warning=el("alarm");echo=el("echo");last="";prior="";point=new Z;observe(){const t=this.sim,e=t.world,i=e.brood,n=e.air;if(t.lesson.active||e.bird.flying||n.skipping||e.listening||e.guide||e.encounters.active||e.homecoming||e.teaching||e.practice)return"";const a=i.dawns.at(-1),r=n.time-e.firstMeal,o=t.prefs.mornings&&a&&n.time-e.dawnTime<16&&!ms(n.hour);let c="",l="",h="",d=!1;if(e.courtship)return"";if(e.vigil)return!e.vigil.sawCaption&&e.vigil.elapsed<4.86?'<div class="observation"><p>Your mate was killed by a hunter.</p></div>':"";if(e.brood.clutch&&!e.brood.attended&&n.time-e.aloneAt>2.7&&n.time-e.aloneAt<16.7)c="Nest tree",l="Two voices remain",h="Both owlets depend on you for food each night. Listen for their calls.",d=!0;else if(i.attended&&!o&&(t.camera.watchingNest||t.prefs.hints&&r>3.42&&r<12.3&&e.watchingMeal))c="Nest watch",l=["Incubation","One egg remains","Under her wings"][i.hatched],h=i.hatched?"She divides your catch and shelters the young.":"Listen for a tap from inside the shell. Your mate keeps both eggs warm.",d=!!t.camera.watchingNest||r<12.3;else if(o){c="First light  ·  Night "+a.night+"  ·  "+(a.fed.every(Boolean)?a.hatched!==void 0?"Family fed":a.ages.some(f=>f>=he)?"Well fed":"Both fed":"Short of food");const u=Gu(a,i.dawns.at(-2));l=u.title,h=u.line,d=!0}else if(t.prefs.hints&&r>3.42&&r<13.6&&e.watchingMeal)c="At the nest",l="A first meal",h="Feed both owlets each night until they can fly and hunt on their own.",d=!0;else if(t.camera.watchingNest&&!e.carry&&!e.feeding){const u=i.young.map(g=>g.age);c="Nest watch  ·  "+(i.mature?"Independent":u.map((g,p)=>(p?"Younger ":"Elder ")+Math.floor(g)+" d").join("  ·  "));const f=Math.max(...u.filter(g=>g<he)),m=Wr(i.mature?he:f),v=i.loneDependent;l=i.mature?"An empty nest":m.name,i.mature?h="Both young have left to hunt on their own.":v>=0&&!i.atNest?h="Listen for the "+qe[v]+" owlet at "+re[i.sites[v]].name+".":i.atNest?v<0&&i.sites.some(Boolean)?h="One owlet is at the nest. Listen for the other in the trees.":h=m.next:h="The young are calling from other trees. Listen with a catch to find them.",d=!0}else e.canPractice&&t.prefs.hints?(c=re[e.site].name,l="A hunting lesson",h="Release your catch for the fledgling to chase, or wait to feed it here."):e.carry&&i.sites.some((u,f)=>u&&!i.fed[f])&&t.prefs.hints&&i.waitingAt(e.site)<0&&(c="Beyond the nest",l="Listen for the young",h="Follow a begging call to deliver this catch.");return l?`<div class="observation"><div class="stamp">${c}</div><h2>${l}</h2><p>${h}</p></div>${d?Ou(i.young.map(u=>u.age),i.clutch?.hatched):""}`:""}update(){const t=this.sim,e=t.world,i=this.observe();if(i!==this.last){const f=!!i&&!this.last;this.last=i,this.note.innerHTML=i,this.note.hidden=!i,f&&!t.prefs.reduced&&this.note.animate([{opacity:0},{opacity:1}],{duration:440})}const n=e.encounters.alert;if(this.warning.hidden=!n,!n)return;const a=Yr(n),r=Je(e.bird,Ft)<8,o=Math.round(Rt(e.bird,a)),c=r&&n.kind!=="rival"?"Nest tree":Oa(Bt(e.bird,a))+"  ·  "+o+" m",l=n.kind==="rival"?"Answer the territorial call.":r?n.kind==="fox"?"Stand guard as the owlet climbs.":n.kind==="raccoon"?"Call or stay until the raccoon retreats.":"Call or stay until the crows scatter.":"Return to guard the young.",h=`<div class="stamp" aria-live="off"></div><h2>${ao[n.kind]}</h2>${t.prefs.hints?"<p>"+l+"</p>":""}<i></i>`;this.prior!==h&&(this.prior=h,this.warning.innerHTML=h);const d=this.warning.firstElementChild,u="Alarm  ·  "+c;d.textContent!==u&&(d.textContent=u),this.warning.style.setProperty("--guard",String(n.guard/ro[n.kind]))}get showing(){return!this.note.hidden}marker(){const t=this.sim,e=t.world,i=e.encounters.alert,n=e.signal,a=t.camera.lens,r=!e.listening&&!e.guide?e.young.find(m=>m.calling>0&&m.visible):null,o=e.courtship,c=o&&o.found&&!e.listening&&!e.guide&&(e.air.time-o.heard<6||o.inFlight&&Je(e.bird,o.wingmate)>14)?o.wingmate:null,l=n?.point??(i?Yr(i):c??r),h=this.echo;if(h.hidden=!0,!t.prefs.markers||!l||Rt(e.bird,l)<6||i&&e.home)return;const d=this.point.set(l.x,l.y+.32,l.z).project(a),u=d.z>1||d.z<0||Math.abs(d.x)>.89||Math.abs(d.y)>.68;d.z>1&&(d.x=2*(d.x<0?1:-1),d.y=-d.y);const f=Math.max(1,Math.abs(d.x)/.89,Math.abs(d.y)/.68);Number.isFinite(f)&&(h.style.left=(50+50*d.x/f).toFixed(2)+"%",h.style.top=(50-50*d.y/f).toFixed(2)+"%",h.style.setProperty("--dir",Math.atan2(-d.y,d.x)+"rad"),h.classList.toggle("outside",u),h.classList.toggle("warning",!!i),h.hidden=!1)}}const kn=s=>document.getElementById(s),oi=["takeoff","Space","Fly","A"],ti=["listen","L","Listen","X"],yd=["view","C","Owl’s view","Y"],vn=["home","N","Return to nest","RB"],il=["guide","Esc","Field guide","Menu"],Yy=["hunt","F","Stoop","B"],_d=["next","Q","Next sound","↑"],bd=["feet","E","Talons","RT"],sn=["flap","Space","Flap","A"],xn=["perch","R","Perch","LB"],zn=["release","B","Free flight","→"];class $y{constructor(t){this.sim=t,this.season=new qy(t),this.brood.addEventListener("click",e=>{const i=e.target.closest("button");i&&t.action(i.dataset.family)})}sim;acts=new Vy;get flyingLesson(){return this.acts.flight.active&&this.sim.prefs.coach&&this.sim.prefs.hints&&!this.sim.lesson.active&&!this.hidden}root=kn("hud");strip=kn("strip");result=kn("outcome");marker=kn("rustle");path=kn("path");senses=kn("senses");brood=kn("brood");tonight="";label=kn("bearing");last="";peek=0;changedAt=0;next=0;id=-1;previous="";point=new Z;hidden=!1;season;show(t=4){this.peek=performance.now()+t*1e3}get sharedFlight(){const t=this.sim.world,e=t.courtship;if(!e?.assisted||e.low||t.guide||t.listening)return!1;if(e.chapter==="lead")return!0;const i=this.sim.prefs.reduced?2.9:10.58;return e.chapter==="paired"&&(t.air.time-e.paired<i||!this.sim.prefs.reduced&&t.air.time-e.joined<19.1)}list(){const t=this.sim,e=t.world,i=e.bird,n=t.camera.mode,a=["view","C",n==="eyes"?"Wide view":n==="wide"?"Close view":"Owl’s view","Y"],r=e.encounters.alert,o=["call","H",r?.kind==="rival"?"Answer":"Call","←"];if(e.vigil&&!e.listening&&!i.flying)return t.touch?[o,oi]:[o];const c=["notes","J","Field notes"],l=["listen","L","Release","X"],h=Ir(e),d=["wait","T",h,"L3"],u=e.homecoming;if(u&&!e.listening)return u.quiet?[]:e.home?u.phase==="dawn"?[d,a]:e.carry?[["use","E","Eat","RT"],a]:u.phase==="ready"?[["takeoff","Space","Fly together","A"]]:[o,a]:e.guide?[zn,a]:[vn,a];if(e.listening&&e.signal)return[["hunt","F",e.signal.child===-2?"Follow her":e.signal.child>=0?"Follow call":e.home||r?.kind==="rival"?"Answer":"Return to nest","B"],_d,l,a];if(r&&!e.listening)return e.guide?[zn,o,a]:r.kind==="rival"?[o,ti,a]:e.home?[o,["night","V",e.vision?"Natural vision":"Night vision","↓"],ti,a]:[vn,o,ti,a];if(e.listening){if(!e.selected)return[["listen","L","Stop listening","X"],a,il];const g=["hunt","F",i.flying?"Talons":"Launch","B"];return[e.guided?Yy:g,_d,["listen","L","Release","X"],a]}const f=e.courtship;if(this.flyingLesson&&t.touch&&f?.chapter==="solitary")return e.guide?[sn,zn,o,a]:i.flying?[sn,xn,o,a]:[oi,xn,ti,a];if(e.guide)return f?.attack?[zn,o,a]:[zn,a];if(f&&!e.air.skipping){const g=["hunt","F",f.inFlight?"Match flight":"Fly with her","B"],p=["call","H","Take the lead","←"];if(e.carry)return i.flying?[xn,sn,a]:[["use","E","Eat","RT"],oi,xn,a];if(f.chapter==="reply")return e.home?[o,oi,a,c]:[["home","N","Follow her","RB"],ti,o,a];if(f.chapter==="duet")return e.home?[g,oi,o,a]:[vn,ti,o,a];if(f.inFlight)return f.settled&&e.home?[d,g,ti,c]:f.chapter==="paired"?e.home?[o,a,c]:[vn,f.assisted?zn:g,sn,a]:i.flying?f.trade?[p,f.assisted?zn:g,sn,a]:[f.assisted?zn:g,sn,o,a]:[g,oi,ti,vn];if(f.firstNight)return i.perch?[d,oi,ti,o]:[xn,i.flying?sn:oi,ti,a];if(f.chapter==="calling")return[o,ti,i.flying?xn:oi,a];if(!i.flying)return[ti,oi,o,il]}if(e.air.skipping)return[d,a];if(e.canEncourage||e.teaching)return[["call","H","Call them over","←"],...h?[d]:[yd],ti,oi];const m=e.brood.sites.some((g,p)=>g&&!e.brood.fed[p]),v=["listen","L","Find young","X"];if(e.carry&&e.canPractice)return[["use","E","Release prey","RT"],["hunt","F","Feed now","B"],a];if(e.practice&&!i.flying)return[a,c];if(e.carry&&m&&e.brood.waitingAt(e.site)<0)return[v,i.flying?sn:oi,vn,a];if(i.flying)return e.carry?[vn,sn,xn,a]:t.touch?[sn,bd,ti,xn,a]:[["flap","Space","Flap","A"],["tuck","Shift","Tuck","LT"],["flare","X","Flare","Left stick"],bd,xn];if(e.carry){const g=e.brood.waitingAt(e.site)>=0;return[["use","E",e.home&&e.brood.attended?"Give to mate":g?"Feed young":e.home&&!e.brood.mature?"Cache":"Eat","RT"],...e.home?[]:[vn],oi,a]}return h&&!t.lesson.active?[d,oi,ti,c]:t.camera.watchingNest?[["watch","Z","Look out","LT"],ti,c,oi]:e.home?t.touch?[oi,ti,["call","H","Call","←"],a]:[oi,ti,n==="follow"?yd:a,il]:[oi,ti,vn,a]}night(){const t=this.sim,e=t.world,i=e.brood.young,n=ms(e.air.hour)&&!e.brood.mature,a=!e.bird.flying&&!t.lesson.active&&!e.listening&&!e.air.skipping&&!e.encounters.alert&&(t.prefs.hints||t.touch);if(e.vigil||e.homecoming){this.brood.hidden=!0;return}const r=e.courtship;if(r){const x=this.sharedFlight&&e.air.time-r.joined>1.67;if(this.brood.hidden=x||t.lesson.active||e.listening,this.brood.hidden)return;const y=Oy(e),S="<p>"+(t.prefs.hints?zu(e):"")+'</p><ul><li style="--fed:'+r.full.toFixed(2)+'">'+r.condition+(y?"<em>"+y+"</em>":"")+"</li></ul>"+(a&&!t.gamepad?'<button type="button" data-family="notes">'+(t.touch?"":"<kbd>J</kbd>")+"Field notes</button>":"");S!==this.tonight&&(this.tonight=S,this.brood.innerHTML=S);return}if(this.brood.hidden=!n&&!a&&!e.journey?.low,this.brood.hidden)return;const o=e.brood.tonight,c=(Zr-e.air.hour+24)%24,l=e.brood.loneDependent,h=e.brood.attended,d=h?e.brood.satisfied?"Family fed":"Bring food to your mate":e.brood.satisfied?l<0?"Both young fed":"Fed for tonight":l<0?"Feed the young":"Feed the "+qe[l]+" owlet",u=c<1?"first light soon":Math.ceil(c)+" h to first light",f=h?'<li style="--fed:'+o[0]+'">'+["Two eggs","One egg · one owlet","Two owlets"][e.brood.hatched]+"<span>Mate "+Xr(o[0])+"</span></li>":i.map((x,y)=>$l(x.age)==="Independent"?"":`<li style="--fed:${o[y].toFixed(2)}">${y?"Younger":"Elder"}${e.brood.sites[y]&&!e.bird.flying&&!e.listening&&!e.encounters.alert?"<em>"+re[e.brood.sites[y]].name+"</em>":""}<span>${Xr(o[y])}</span></li>`).join(""),m=a&&e.home&&!t.camera.watchingNest&&e.brood.atNest,v=t.gamepad?m?"LT":"":m?"Z":"J",g=a&&(!t.gamepad||m)?`<button type="button" data-family="${m?"watch":"notes"}">${t.touch?"":"<kbd>"+v+"</kbd>"}${m?h?"Watch the nest":l<0?"Watch them grow":"Nest watch":"Field notes"}</button>`:"",p=(e.journey?.low?"<p>Hungry · Eat away from the nest</p>":"")+(n?`<p>${d} · ${u}</p><ul>${f}</ul>`:"")+g;p!==this.tonight&&(this.tonight=p,this.brood.innerHTML=p)}update(t=0){const e=this.sim,i=e.camera,n=e.world,a=n.bird,r=n.air,o=performance.now(),c=this.hidden&&!e.lesson.active||e.paused||!!n.homecoming?.quiet;if(this.root.hidden=c,c)return;this.acts.update(e,t);const l=n.vigil&&!a.flying&&!n.listening?n.vigil:null,h=[!!l,n.homecoming?.phase,this.flyingLesson,n.courtship?.chapter,n.courtship?.firstNight,n.courtship?.assisted,n.courtship?.trade,n.courtship?.settled,!!n.courtship?.attack,n.brood.attended,n.canEncourage||n.teaching,a.mode,n.home,n.listening,!!n.selected,n.signal?.child,n.canPractice,!!n.practice,n.brood.waitingAt(n.site)>=0,n.brood.sites.some((y,M)=>y&&!n.brood.fed[M]),n.encounters.alert?.kind,n.vision,Ir(n),i.watchingNest,e.lesson.active,n.guide?.to.kind,n.carry,i.mode,e.touch,e.gamepad,e.prefs.guided].join("/");if(this.last!==h){this.last=h,this.changedAt=o;const y=this.list();this.strip.innerHTML=y.map(([M,S,T,_])=>{const w=e.gamepad?_:S;return`<button type="button" data-action="${M}">${e.touch||!w?"":"<kbd>"+w+"</kbd>"}<span>${T}</span></button>`}).join("")}const d=o<this.peek,u=l?e.touch||e.prefs.hints&&l.elapsed>(l.sawCaption?1.6:3.6)&&(l.last===null||l.elapsed-l.last>5.35):e.touch||e.prefs.hints&&(n.listening||!!n.homecoming||!!n.courtship&&(n.courtship.trade||!a.flying||n.courtship.chapter==="paired"&&!this.sharedFlight)||!!n.encounters.alert||!!Ir(n)&&!a.flying||i.watchingNest||this.season.showing||d||o-this.changedAt<(a.flying?4600:9300)||!!n.carry);this.root.classList.toggle("vigil",!!l),this.root.classList.toggle("touch",e.touch),this.root.classList.toggle("peek",d||e.touch);const f=this.sharedFlight;this.root.classList.toggle("show-controls",!!u&&(!f||e.touch||d)),this.root.classList.toggle("in-flight",a.flying),this.strip.inert=!u||!!(f&&!e.touch&&!d),this.season.marker(),this.result.classList.toggle("on",n.messageTime>0&&!e.lesson.card&&!this.season.showing&&!n.encounters.alert),this.previous!==n.message&&(this.previous=n.message,this.result.textContent=n.message);const m=!n.listening&&a.flying&&!n.guide,v=n.listening?n.selected:m?n.mark:null;if(this.marker.hidden=this.path.hidden=!0,v&&(e.prefs.markers||e.lesson.active)){const y=m?n.spot(v):v.sound,M=y.x,S=y.z,T=m?n.touchdown():null,_=Sl(v.species).side,w=!!T&&Rt(T,y)<_*1.5;if(T){const N=this.point.set(T.x,T.y+.05,T.z).project(i.lens);N.z<1&&N.z>0&&Math.abs(N.x)<.98&&Math.abs(N.y)<.98&&(this.path.hidden=!1,this.path.style.left=((N.x+1)*50).toFixed(2)+"%",this.path.style.top=((1-N.y)*50).toFixed(2)+"%",this.path.classList.toggle("on",w))}const A=this.point.set(M,v.y+.167,S).distanceTo(i.lens.position),E=_*innerHeight/(2*A*Math.tan(i.lens.fov*Math.PI/360)),I=this.point.project(i.lens);I.z<1&&I.z>0&&Math.abs(I.x)<.97&&Math.abs(I.y)<.95&&(this.marker.hidden=!1,this.marker.classList.toggle("aim",m),this.marker.classList.toggle("on",w),this.marker.style.setProperty("--reach",Math.min(90,Math.max(11,E)).toFixed(1)+"px"),this.marker.style.left=((I.x+1)*50).toFixed(2)+"%",this.marker.style.top=((1-I.y)*50).toFixed(2)+"%",this.id!==v.heardAt&&(this.id=v.heardAt,this.marker.getAnimations({subtree:!0}).forEach(N=>{N.cancel(),N.play()})))}if(o<this.next)return;this.next=o+86,this.night(),this.season.update(),this.senses.hidden=!!l||!e.prefs.readout||!!n.encounters.alert;const g=ec[r.weather],p=[["Airspeed",a.speed.toFixed(1)+" m/s"],["Above ground",Math.max(0,a.agl-.237).toFixed(1)+" m"],["Bearing",String(Zd(a.flying?a.heading:n.intent)).padStart(3,"0")+"°"],["Wind",Oa(r.windFrom)+"  "+r.windSpeed.toFixed(1)+" m/s"],["Reserves",Math.round(100*a.stamina)+"%"]];e.prefs.readout&&(this.senses.innerHTML=`<div>${no(a.x,a.z)} <span>${ya(r.hour)} &nbsp; ${g}</span></div>
   <dl>${p.map(([y,M])=>`<div><dt>${y}</dt><dd>${M}</dd></div>`).join("")}</dl>`);let x="";if(n.listening&&n.signal&&(e.prefs.hints||e.touch||e.prefs.markers))x=n.signal.child===-1?"":n.signal.label+"   /   "+Math.round(Rt(a,n.signal.point))+" m";else if(n.listening&&(e.prefs.hints||e.touch))x=v&&e.prefs.markers?"Rustle   /   "+Math.round(Rt(a,v.sound))+" m":"Listening";else if(m&&n.mark&&e.prefs.hints&&e.prefs.markers)x="Rustle   /   "+Math.round(Rt(a,n.mark))+" m";else if(n.guide&&e.prefs.hints){const y=n.guide.to;x=(y.kind==="hunt"?"Stoop":y.kind==="perch"?y.point.name:"Turning")+"   /   "+Math.round(Rt(a,y.point))+" m"}else r.skipping?x=r.phase+"   /   "+ya(r.hour):a.stall>.63&&e.prefs.hints&&(x="Losing lift");this.label.textContent=x,this.label.hidden=!x}}const Fr=_a*2+24,Aa=s=>s/Fr+.5;let nl;function Ky(){const s=document.createElement("canvas"),t=s.width=s.height=568,e=s.getContext("2d"),i=e.createImageData(t,t),n=new Float32Array(t*t);for(let a=0;a<t*t;a++){const r=(a%t/t-.5)*Fr,o=(Math.floor(a/t)/t-.5)*Fr,c=n[a]=Fi(r,o),l=a%t?n[a-1]:c,h=a>=t?n[a-t]:c,d=Math.floor(c*.71)!==Math.floor(l*.71)||Math.floor(c*.71)!==Math.floor(h*.71),u=K((c-l+c-h)*1.28,-.52,.52),f=K(1.3-Math.hypot(r,o)/330,.53,1),m=Yn(r,o),v=Pe(r*.8,o*.8)*6+Pe(r*.08,o*.08)*4,g=(1+u-(d?.125:0))*f,p=c<0?[70,100,106]:[174-66*m+c*1.56,162-42*m+c*1.37,125-32*m+c*1.14];for(let x=0;x<3;x++)i.data[a*4+x]=p[x]*g+v;i.data[a*4+3]=255}e.putImageData(i,0,0),e.fillStyle="rgba(20,45,30,.33)";for(const a of js)e.beginPath(),e.arc(t*Aa(a.x),t*Aa(a.z),a.height*.185,0,Math.PI*2),e.fill();e.strokeStyle="rgba(32,40,32,.25)",e.lineWidth=.7;for(let a=-200;a<=200;a+=50){const r=Aa(a)*t;e.beginPath(),e.moveTo(r,0),e.lineTo(r,t),e.moveTo(0,r),e.lineTo(t,r),e.stroke()}return e.strokeStyle="rgba(255,239,197,.73)",e.setLineDash([5,5]),e.beginPath(),e.arc(t/2,t/2,t*_a/Fr,0,Math.PI*2),e.stroke(),s}function Md(s){return`left:${100*Aa(s.x)}%;top:${100*Aa(s.z)}%`}function Zy(s,t){const e=document.createElement("div");e.className="territory";const i=s.bird,n=re.map((f,m)=>s.brood.sites.flatMap((v,g)=>m===v&&m!==0&&s.brood.young[g].age<he?[g?"Younger":"Elder"]:[]).join("")),a=s.encounters.alert,r=re.map((f,m)=>`<button type="button" title="${f.name}" aria-label="${f.name}${n[m]?" · "+n[m]+" owlet":""}" data-place="${m}" class="landmark ${f===Ft?"nest":""}" style="${Md(f)}"><i></i>${n[m]?"<span>"+n[m]+"</span>":""}</button>`).join("");e.innerHTML=`<div class="plate">
 <canvas width="568" height="568" aria-label="Topographic map of the river and woodland"></canvas>
 <div class="north">N</div>
 <div class="scale">50 m</div>
 ${r}
 <i class="bird-map" style="${Md(i)};--face:${i.flying?i.heading:s.intent}rad"></i>
 </div>
 ${a?'<p class="map-alert">'+ao[a.kind]+"</p>":""}
 <div class="coordinates">
 <div><label for="place">Approach</label>
 <select id="place">${re.map((f,m)=>`<option value="${m}">${f.name}${n[m]?" · "+n[m]:""}</option>`).join("")}</select>
 <small></small></div>
 <button type="button" class="primary" id="depart">Fly here</button></div>`,nl||(nl=Ky()),e.querySelector("canvas").getContext("2d").drawImage(nl,0,0);const o=e.querySelector("select"),c=e.querySelector("#depart"),l=f=>{const m=re[f];o.value=String(f),e.querySelectorAll("[data-place]").forEach((v,g)=>v.setAttribute("aria-pressed",String(f===g))),e.querySelector("small").textContent=m===i.perch?"Current perch":Math.round(Rt(i,m))+" m "+Oa(Bt(i,m))+" · "+(m===Ft?"Nest":m.kind==="post"?"Fence post":"Standing snag"),c.disabled=m===i.perch,c.textContent=m===s.approaching?"Cancel approach":"Fly here"};o.addEventListener("change",()=>l(Number(o.value))),c.addEventListener("click",()=>t(Number(o.value))),e.querySelectorAll("[data-place]").forEach((f,m)=>f.addEventListener("click",()=>l(m)));const h=re.indexOf(s.approaching??Ft),d=s.home?s.perchAhead(re):Ft,u=s.signal?.perch;return l(s.approaching&&h>=0?h:a&&!s.home?0:re.indexOf(u??d)),e}const jy=ce(iu),Ri=(s,t,e)=>jy.clone().add(D(s,t,e));class Jy{constructor(t,e){this.name=t;const i=this.world,n=i.brood;n.clutch.pending=null,n.clutch.hatched=t==="opening"?0:t==="hatch"?1:2;const a=t==="loss"?e??[18,16]:t==="siblings"?[2,0]:[0,0];if(n.young.forEach((r,o)=>r.age=a[o]),i.air.hour=t==="loss"?19.74:t==="opening"?19.38:5.94,i.air.update(0,i.bird),i.bird.heading=-1.53,i.bird.restTime=1,t==="loss"){const r=bn(12.645);i.ripple={x:r.x,z:r.z,at:12.645};for(const o of i.young){const c=vl(n.young[o.i],o.i);o.visible=!0,o.x=c.x,o.y=c.y,o.z=c.z+.051,o.heading=o.i?2.69:3.23}}}name;time=0;world=Tn.fromEggs();sound=0;get length(){return Q1[this.name]}get end(){return this.time>=this.length}get shade(){return 1-b(0,.72,this.time)*b(0,.78,this.length-this.time)}get title(){return this.name==="opening"?b(.37,1.31,this.time)*b(4.16,3.34,this.time):0}advance(t,e){this.time+=t;const i=this.world,n=this.time,a=tv[this.name];for(;this.sound<a.length&&a[this.sound][0]<=n;){const[r,o,c]=a[this.sound++],l=i.utterance(o,r,this.name==="loss"?"loss":this.name==="opening"?"opening":"nest"),h=o==="call"?i.bird:o==="answer"||o==="pip"||o==="hatchling"||o==="feeding"?hi:{x:1,y:i.bird.y,z:-2};e.emit({...h,kind:o,volume:c,utterance:l,species:"vole"},i)}if(i.air.update(t,i.bird),i.air.hour=this.name==="loss"?19.74+.16*b(5,18,n):this.name==="opening"?19.38:5.94,i.bird.restTime+=t,this.name==="loss")for(const r of i.young)r.crouch=.24}attention(){const t=this.time;if(this.name==="loss"){const e=b(4.8,6.2,t);return{bearing:-1.92+e*2.43+.22*b(17,17.3,t)-1.96*b(20.52,21.21,t),stance:-1.29+e*1.66,pitch:.1-.16*b(6.7,9.11,t)-.37*b(20.55,21.17,t),call:this.world.voices.pulse("call",t),display:this.world.voices.display("call",t),listening:!0}}return{bearing:-1.64-.78*b(1.06,1.43,t)-.46*b(13.2,13.7,t)-.83*b(14.56,14.87,t),stance:-1.74,display:this.world.voices.display("call",t),pitch:-.22+.19*b(.5,1.53,t)-.33*b(14.58,15,t),call:this.world.voices.pulse("call",t),listening:t>14.57}}frame(t,e,i){const n=t.lens,a=this.time,r=n.aspect,o=b(1.13,.49,r);function c(l,h,d,u=l.distanceTo(h),f=4.3){const m=Math.tan(d*Math.PI/360);n.position.copy(l),n.up.set(0,1,0),n.lookAt(h),n.near=u<.55?.006:.03,n.fov=Math.min(95,360/Math.PI*Math.atan(m*Math.max(1,1.21/r))),t.aperture=f,t.focus=u,n.updateProjectionMatrix(),n.updateMatrixWorld()}if(this.name==="opening")if(a<4.25){const l=b(-1.4,6.1,a),h=Ri(-1.26+1.57*l,.73-.26*l,4.53-2.38*l);c(h,Ri(.387,.267,.025),21.8,void 0,2.61)}else if(a<8.33){const l=(a-4.25)/4.08,h=Ri(.65-.27*l,.425+.095*l,1.34-.16*l),d=Ri(.012,.224-.027*l,.06);c(h,d,21.8,nt(h.distanceTo(i.eye),h.distanceTo(d),.34),4.4)}else if(a<13.04){const l=(a-8.33)/4.71;c(Ri(.182-.121*l,.183+.061*l,.391-.095*l),Ri(.005,.043,.024),18.3,void 0,7.3)}else{const l=(a-13.04)/4.56,h=D(.34+.42*l,e.group.position.y+.174,1.41-.24*l);c(h,e.group.position.clone().add(D(0,.138,.016)),15.4,h.distanceTo(e.eye),6.7)}else if(this.name==="hatch"||this.name==="siblings"){const l=this.name==="siblings",h=Gl(a,l),d=l?Ol:K1;if(a<d){const u=b(0,d,a),f=b(5.24,9.18,h),m=b(7.74,9.34,h),v=l?-1:1,g=Ri(v*((l?.032:.031)+.008*f),.029-.01*m,(l?.025:.051)+.028*m),p=v*(.114-.63*u)+(l?-.12:0),x=(l?.194:.239)+.019*u,y=g.clone().add(D(Math.sin(p)*x,(l?.103:.116)+.034*f-(l?.071:.106)*m,Math.cos(p)*x));c(y,g,l?20.6:nt(13.23,15.44,f),y.distanceTo(g)-.016+.008*f-.005*m,39)}else{const u=(a-d)/(this.length-d);if(l){const f=b(.02,1,u),m=Ri(.254+.13*u,.211+.154*f,.509+.59*u),v=Ri(.003,.041+.082*f,.051);c(m,v,17.9+u*4.48,void 0,6.8)}else{const f=Ri(-.302+.124*u,.141+.14*u,.384+.259*u),m=Ri(.024,.044+.036*u,.073);c(f,m,20.13+u*3.31,void 0,7.3)}}}else if(a<3.61)c(Ri(1.74-.16*a,.68,2.02),Ri(.326,.273,-.048),22.8,void 0,2.7);else if(a<6.67){const l=b(4.71,6.22,a),h=ce(bn(a)),d=Ri(1.53+.75*l,.59+.48*l,1.18-.91*l).lerp(h.clone().add(D(3.11,1.6,2.65)),l*.85);c(d,h.clone().add(D(.067,.04,-.074)),20.1+14*l,d.distanceTo(h),3.65)}else if(a<9.3){const l=ce(bn(a)),h=(a-6.67)/2.63;c(l.clone().add(D(3.86-.19*h,-.88-.53*h,1.39-3.2*h)),l.clone().add(D(.061,0,-.097)),18.3,void 0,3.91)}else if(a<11.04){const l=ce(bn(a)),h=K((a-9.3)/1.74),d=ce(ba).add(D(-1.22-.15*h,.92,1.26)),u=ce(ba).add(D(4.38,4.87,-1.29));c(d,u,40+o*5,nt(d.distanceTo(ce(ba).add(D(0,1.6,0))),d.distanceTo(l),b(10.09,10.66,a)),2.2)}else if(a<12.58){const l=ce(bn(a)),h=K((a-11.04)/1.54),d=D(16.9,5.61,-51.87),u=l.clone().add(D(.029,.08+.071*h,-.02));c(d,u,12.8,void 0,3.34)}else if(a<16.48){const l=K((a-12.58)/3.9),h=nu(a),d=h.clone().add(D(-.233+.18*l,.29-.074*l,.85-.16*l));d.y-=h.y*.51,c(d,h.clone().add(D(.008,-.012,0)),18.2,void 0,9.4)}else{const l=(a-16.48)/4.97,h=D(1.04-.79*l,e.group.position.y+.211,-1.47+.36*l);c(h,e.group.position.clone().add(D(-.014,.158,0)),14.9,h.distanceTo(e.eye),4.72)}}}class Qy{name="river";world=Tn.solo();time=0;step=0;landed=1/0;constructor(t){const e=this.world;e.perchAt(Ft),e.air.hour=5.854,e.air.day=2,e.air.update(0,e.bird),e.caught=1;const i=e.journey;i.meals=1,i.chapter="reply",i.full=.83,e.sound=n=>{n.kind!=="progress"&&t(n,e)}}get length(){return Math.min(68,this.landed+3.7)}get end(){return this.time>=this.length}get shade(){return 1-b(0,.82,this.time)*b(0,1.25,this.length-this.time)}advance(t){const e=this.world,i=e.journey;this.time+=t,this.step===0&&this.time>=1.01?(e.callOut(),this.step++):this.step===1&&i.ready&&this.time>=6.8?(e.hunt(),this.step++):this.step===2&&i.trade&&this.time>=17.12?(e.callOut(),this.step++):this.step===3&&i.chapter==="paired"&&this.time>=37.16?(e.go(Ft),this.step++):this.step===4&&e.home&&i.settled&&(this.landed=this.time,this.step++),e.advance(t)}}const Al={river:"Wing to wing",opening:"The nest",hatch:"First light",siblings:"Two owlets",loss:"The last call"};class t2{constructor(t,e,i){this.sound=t,this.complete=e,this.muted=i;const n=this.box;n.id="screening",n.setAttribute("aria-label","Opening film"),n.hidden=!0,n.innerHTML=`<div class="iris"></div>
      <div class="titles"><h1>Noctua</h1><button class="begin-story"><svg width="14" height="15" viewBox="0 0 15 15" aria-hidden="true"><path fill="currentColor" d="M3 1L14 7.5L3 14Z"/></svg>Begin</button></div>
      <p class="scene-caption" role="status"></p>
      <button class="skip-story"></button>`,document.querySelector("#field").append(n),this.play=n.querySelector(".begin-story"),this.skip=n.querySelector(".skip-story"),this.words=n.querySelector(".scene-caption"),this.title=n.querySelector(".titles"),this.fade=n.querySelector(".iris"),this.skip.onclick=()=>{this.sound.activate(),this.end()},this.play.onclick=()=>this.begin(),n.addEventListener("pointerdown",()=>this.sound.activate()),window.addEventListener("keydown",a=>{!this.running||a.metaKey||a.ctrlKey||a.altKey||a.key==="Tab"||a.key==="Enter"&&a.target===this.skip||(a.preventDefault(),a.stopImmediatePropagation(),!a.repeat&&(this.held&&(a.key==="Enter"||a.code==="Space")?this.begin():(a.key==="Escape"||a.code==="Space"||a.key==="Enter")&&(this.sound.activate(),this.end())))},!0)}sound;complete;muted;box=document.createElement("section");title;play;skip;words;fade;running=null;held=!1;replay=!1;paired=!1;begin(){this.held=!1,this.play.hidden=!0,this.sound.activate(),this.box.classList.remove("awaiting"),this.skip.textContent="Skip",this.box.focus({preventScroll:!0})}start(t,e,i){this.sound.cut(),this.replay=e;const n=this.paired=!!i.journey,a=i.brood,r=t==="loss"?e?a.dawns.find(o=>o.night===a.clutch?.aloneSince)?.ages:a.young.map(o=>o.age):void 0;this.running=t==="river"?new Qy((o,c)=>this.sound.emit(o,c)):new Jy(t,r),this.box.setAttribute("aria-label",Al[t]),this.box.tabIndex=-1,this.held=t==="opening"&&!e&&!n,this.box.classList.toggle("awaiting",this.held),this.play.hidden=!this.held,this.skip.textContent=this.held?"Skip opening":"Skip",this.words.textContent="",this.title.hidden=t!=="opening"||n,this.box.hidden=!1,this.paint()}end(){if(!this.running)return;const t=this.running.name==="loss"&&this.running.time>=19.83;this.sound.cut(),this.box.hidden=!0,this.running=null,this.held=!1,this.complete(this.replay,t)}paint(){const t=this.running,e=t.time;this.fade.style.opacity=String(this.held?0:t.name==="opening"?b(t.length-.78,t.length,e):t.shade),this.title.style.opacity=String(this.held?1:b(3.85,2.18,e));const i=t.name==="loss"&&(this.muted()||!this.sound.active)&&e>10.92&&e<12.72?"[A gunshot]":this.paired&&t.name==="opening"&&e<3.84?"Several weeks later":t.name==="loss"&&e>17.66?"Your mate was killed by a hunter.":t.name==="siblings"&&e<2.7?"The next morning":"";this.words.textContent!==i&&(this.words.textContent=i)}}const Hu={guide:"Field guide",map:"Territory",notes:"Field notes",settings:"Settings"},e2=Object.entries(Hu).map(([s,t])=>`<button type="button" data-panel="${s}">${t}</button>`).join(""),i2=[["Space","Launch or beat your wings. Release to glide."],["A / D","Bank left or right. On a perch, turn to choose a launch direction."],["W / S","Pitch up or down. Climbing costs airspeed."],["Shift","Fold the wings into a dive."],["X","Flare to trade speed for lift before landing."],["E","Extend talons in flight. While settled, eat, feed an owlet or release a small catch for a hunting lesson."],["L · Q","Listen for prey, alarm calls and begging. Cycle through sounds with Q."],["F","Fly with a companion, follow a begging call, feed a fledgling directly or stoop toward a rustle. With hunting guidance off, fly the stoop yourself."],["R · N","Approach a perch ahead, including unmarked dead branches, or return to the nest."],["B","Break off an approach. Steering also takes over."],["C · V","Change view or adapt your vision to darkness."],["H · Z","Call and listen for an answer, or turn to watch the young at the nest."],["T · G","T waits on a perch. After your first meal, or after feeding both owlets, T rests until dawn. G changes the weather."],["Shift T","Rest until dusk. Press T again to stop waiting."],["M · J","Open the map or field notes."],["I · U","Toggle flight readings or hide all overlays."],["O · Esc","Mute or open this guide."],["Enter · K","Continue or end the hunting lesson."]],Sd=[["Left stick","Bank and pitch. Press it in to flare before landing, or to wait while perched."],["Right stick","Look around. Press it in to begin or end the hunting lesson."],["A · B","Launch or flap with A. Follow a sound or feed a fledgling directly with B."],["X · Y","Listen or change your view."],["LT · RT","Tuck your wings or extend your talons. At home LT watches the nest. On a perch RT feeds the young or releases prey."],["LB · RB","Approach a perch or return home."],["D-pad","Up cycles sounds, down adapts vision, left calls, right breaks off an approach."],["View · Menu","Open the map, or pause and open this guide."],["In this guide","Move with the D-pad or left stick. A selects, B goes back, LB and RB change page."]],wd=[["Drag","Look around while perched. Pinch or scroll to zoom."],["Fly","Hold Fly or Flap to climb and release to glide."],["Steer","Drag on the left to steer in flight. Drag on the right to look."],["Listen","Tap Listen and cycle through calls and rustles. Tap the scene to follow a call or stoop."],["Dive","Drag all the way down on the left to tuck."],["Catch","Hold Talons as you reach the ring to catch prey. Steer upward with Talons held to flare."],["Nest","Return to feed the young. Tap Watch them grow for a closer look, or Field notes to compare mornings."]];function ma(s,t,e){return`<details ${e?"open":""}><summary>${s}</summary><dl class="keys">${t.map(([i,n])=>`<div><dt>${i}</dt><dd>${n}</dd></div>`).join("")}</dl></details>`}function n2(s){const t=s.records.firstFlight,e=s.records.preview&&!t?'<button class="text-btn" data-manage="scenes">Back to playable scenes</button>':s.records.testBuild?`<a class="text-btn" href="${t?"./":"./flight/"}">${t?"Resume test season":"Replay first flight"}</a> · <a class="text-btn" href="./scenes/">Try playable scenes</a>`:"",i=s.records.testBuild&&document.getElementById("changes"),n=i?`<details><summary>What’s new</summary><ul class="changes" role="list">${i.innerHTML}</ul></details>`:"";return`${e}${n}<p class="lead">Hunt at dusk, find a mate and raise two owlets until they can hunt on their own.</p>
 <button type="button" class="text-btn" data-invoke="lesson">${s.lesson.active?"End the hunting lesson":"Practice a hunt"}</button>
 <p>Bank gently with ${s.touch?"a sideways drag on the left":s.gamepad?"the left stick":"A or D"}. Hold ${s.touch?"Flap":s.gamepad?"A":"Space"} to beat your wings and release to glide. ${s.touch?"Tap Perch":s.gamepad?"Press LB":"Press R"} to find a branch for your first hunt.</p>
 <p>Wingbeats flush prey from ten metres away, so finish every approach in a glide. Once you launch toward a rustle, a ring as wide as your reach marks the animal and a small dot shows where your glide will touch down. Steer the dot onto the ring and hold your talons out as you arrive. Time slows while your feet are out near prey.</p>
 <p>Wind carries you sideways, and a steep bank costs lift. A silent drop from a branch reaches about three times its height. Farther than that, flap first and glide the last stretch.</p>
 ${s.touch?ma("Touch",wd,!0):""}
 ${s.gamepad?ma("Gamepad",Sd,!0):""}
 ${ma("Keyboard",i2,!s.touch&&!s.gamepad)}
 <details><summary>Mouse</summary>
 <p>Drag to orbit the perched owl. Use the owl’s view or wide view to aim a launch. In flight, drag to steer or hold Alt and drag to look. Scroll to zoom. Right-click to listen. Click while listening to stoop toward the sound.</p>
 </details>
 ${s.touch?"":ma("Touch",wd,!1)}
 ${s.gamepad?"":ma("Gamepad",Sd,!1)}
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
 <p>Ignoring an alarm can cost cached food or leave an owlet shaken and slow to feed. Wildlife encounters can be turned off in Settings. Listening quiets the surroundings and brings sounds ahead into focus. Adapted vision brightens the shadows and reveals eyeshine.</p></details>`}function s2(s){if($l(s.age)==="Independent")return"Dispersed";const t=Math.floor(s.behind);return[fv(s),s.strength>.75?"":pv(s),t?t+(t===1?" day":" days")+" behind":"On schedule"].filter(Boolean).join(" · ")}function a2(s){if(s.brood.attended)return s.brood.satisfied?"Family fed":"Your mate is waiting";const t=s.brood.tonight,e=s.brood.loneDependent;return e>=0?(e?"Younger ":"Elder ")+Xr(t[e]):t.every(i=>i>=1)?"Both fed":t.map((i,n)=>(n?"Younger ":"Elder ")+Xr(i)).join(" · ")}function r2(s,t){const e=s.world.brood,i=e.dawns,n={hatched:e.attended?e.hatched:void 0,ages:e.young.map(d=>d.age),strength:e.young.map(d=>d.strength)},a=[{hatched:e.clutch?0:void 0,ages:e.clutch?[0,0]:Kl,strength:[1,1]},...i,n],r=[e.clutch?"The clutch":"First evening",...i.map(d=>"Dawn "+d.night),"Today"],o=i.at(-1),c=o&&n.hatched===o.hatched&&n.ages.every((d,u)=>Math.abs(d-o.ages[u])<.035)?i.length:a.length-1,l=i.length?[e.mature?0:Math.max(0,c-1),c]:[c],h=document.createElement("div");h.className="album";for(const[d,u]of l.entries()){const f=document.createElement("figure");f.className="plate-study",f.innerHTML=`<canvas></canvas>
      <figcaption>${i.length?`<select aria-label="${d?"Right":"Left"} portrait">${r.map((x,y)=>`<option value="${y}">${x}</option>`).join("")}</select>`:"<b>Today</b>"}
      <span></span></figcaption>`;const m=f.querySelector("span"),v=f.querySelector("select"),g=f.querySelector("canvas"),p=x=>{const y=a[x],M=y.ages.map((S,T)=>(T?"Younger":"Elder")+" · "+(T>=(y.hatched??2)?"Egg":Math.floor(S)+" d"));m.textContent=M.join("   /   "),g.setAttribute("aria-label",r[x]+". "+M.join(". ")),s.portrait(g,y)};v&&(v.value=String(u),v.addEventListener("change",()=>p(Number(v.value)))),p(u),h.append(f)}t.append(h)}function o2(s,t){const e=s.bird,i=s.brood,n=s.courtship;if(n)return`<p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  <h3>${zu(s)}</h3><p>${By(s)}</p>
  <dl class="entries"><div><dt>Condition</dt><dd>${n.condition}</dd></div>
  <div><dt>Prey caught</dt><dd>${s.caught}</dd></div>
  <div><dt>Meals</dt><dd>${n.meals}</dd></div>
  <div><dt>Distance flown</dt><dd>${Math.round(e.travel)} m</dd></div>
  ${n.found?"<div><dt>Companion</dt><dd>"+(n.chapter==="paired"?"Your mate":"A female owl")+"</dd></div>":""}</dl>
  ${n.chapter==="paired"?'<h3>Replay</h3><div class="file-actions"><button type="button" data-film="river">'+Al.river+"</button></div>":""}
  <h3>Recent observations</h3><ol class="history"></ol>`;const a=i.dawns.at(-1),r=a?Gu(a,i.dawns.at(-2)):null,o=i.young.map(u=>u.age),c=i.loneDependent,l=i.attended?"Hunt for your mate each night. She keeps the eggs warm and feeds each new chick.":i.mature?"Both owls now hunt on their own. The valley is still yours to fly.":(c<0?"Feed both owlets each night until they can hunt on their own. ":"Keep feeding the "+qe[c]+" owlet each night. ")+Wr(Math.max(...o.filter(u=>u<he))).next,h=s.journey?["river"]:[];i.clutch&&(h.push("opening"),i.hatched>0&&h.push("hatch"),i.hatched>1&&h.push("siblings"),i.attended||h.push("loss"));const d=Ir(s);return`<div class="family-heading"><p class="lead">Great horned owl <i>Bubo virginianus</i></p>
  ${s.home?'<button type="button" class="text-btn" data-invoke="watch">'+(t?"Look out over the valley":"Watch the nest")+"</button>":""}</div>
  <div id="portraits"></div>
  ${Ou(o,i.clutch?.hatched)}
  <p class="forecast">${r&&a&&(!i.mature||a.ages.every(u=>u>=he))?"<b>Dawn "+a.night+" · "+r.title+"</b> "+r.line:l}</p>
 <dl class="entries brood-record">${i.young.map((u,f)=>f>=i.hatched?`<div><dt>${f?"Second":"First"} egg<small>Nest tree</small></dt><dd>${f?"Incubating":"Pipping"}<small>Under your mate</small></dd></div>`:`<div><dt>${f?"Younger":"Elder"} · ${$l(u.age)}<small>${u.age>=he?"Independent":re[i.sites[f]].name+" · "+Math.floor(u.age)+" days"}</small></dt><dd>${i.startled[f]?"Settling after an alarm":s2(u)}<small>${Wr(u.age).name}${i.catches[f]?" · "+i.catches[f]+" practice "+(i.catches[f]===1?"catch":"catches"):""}${i.wildMeals[f]?" · "+i.wildMeals[f]+" unaided":""}</small></dd></div>`).join("")}
 ${ms(s.air.hour)&&!i.mature?`<div><dt>Tonight</dt><dd>${a2(s)}</dd></div>`:""}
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
 ${h.length?'<h3>Replay</h3><div class="file-actions">'+h.map(u=>'<button type="button" data-film="'+u+'">'+Al[u]+"</button>").join("")+"</div>":""}
 <h3>Recent observations</h3><ol class="history"></ol>`}const l2=[["guided","Guide hunting approaches"],["focus","Slow time during a strike"],["markers","Show the source of rustles and calls"],["hints","Show control hints"],["readout","Show flight readings"],["reduced","Reduce camera motion"],["invert","Invert pitch controls"]];function c2(s){const t=s.prefs,e={auto:"Automatic",high:"High detail",balanced:"Balanced",low:"Performance"},i=(a,r)=>Object.entries(a).map(([o,c])=>`<option value="${o}" ${r===o?"selected":""}>${c}</option>`).join(""),n=(a,r)=>`<label class="option">${r}<input type="checkbox" name="${a}" ${t[a]?"checked":""}></label>`;return`<h3>Sound</h3>
 <label class="option">Volume<input aria-label="Volume" type="range" min="0" max="100" value="${Math.round(t.volume*100)}" name="volume"></label>
 ${n("music","Music in courtship and at milestones")}
 ${n("muted","Mute")}
 <h3>Simulation</h3>
 <label class="option">Camera<select name="view">${i(Object.fromEntries(Rr.map(a=>[a,pu[a]])),t.view)}</select></label>
 <label class="option">Rendering<select name="quality">${i(e,t.quality)}</select></label>
 ${l2.map(([a,r])=>n(a,r)).join("")}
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
 <p id="error" role="status"></p>`}class h2{constructor(t){this.s=t;const e=this.dialog;e.innerHTML=`<div class="spread">
    <div class="mast"><span id="site"></span><button class="resume" data-invoke="resume">Resume <svg width="20" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true"><path d="M1 8h19m-7-6 7 6-7 6" stroke="currentColor" stroke-width="1.4"/></svg></button></div>
    <nav>${e2}</nav>
    <section class="page" tabindex="-1"></section>
    <div class="quick"><button data-invoke="call">Call</button><button data-invoke="wait">Wait</button><button data-invoke="weather">Weather</button><button data-invoke="night">Vision</button></div>
    <div class="pad-help" aria-hidden="true"><span><kbd>A</kbd>Select</span><span><kbd>B</kbd>Back</span><span><kbd>LB</kbd><kbd>RB</kbd>Page</span><span><kbd>Right stick</kbd>Scroll</span></div>
   </div>`,this.content=e.querySelector(".page");const i=()=>delete e.dataset.input;e.addEventListener("pointerdown",i),e.addEventListener("keydown",i),e.addEventListener("cancel",n=>{n.preventDefault(),this.s.action("resume")}),e.addEventListener("click",n=>{const a=n.target;if(a===e){this.s.action("resume");return}const r=a.closest("button")?.dataset;if(r)if(r.panel)this.show(r.panel);else if(r.film)t.replay(r.film);else if(r.invoke){const o=r.invoke;o==="resume"||o==="fullscreen"||t.action("resume"),t.action(o)}else r.manage==="export"?t.records.download(t.world,t.prefs):r.manage==="scenes"&&t.records.preview?location.reload():r.manage==="load"?this.file.click():r.manage==="new"?this.confirm({world:Tn.solo(),prefs:t.prefs},!0):r.manage==="confirm"&&this.pending&&(t.restore(this.pending),this.pending=null,t.action("resume"))}),this.file.addEventListener("change",async()=>{const n=this.file.files?.[0];if(this.file.value="",!!n)try{if(n.size>128e3)throw Error();const a=Tl(await n.text());e.open&&this.confirm(a,!1)}catch{const a=document.getElementById("error");a&&(a.textContent="Could not open this copy. Your current record is unchanged.")}}),e.addEventListener("input",n=>{const a=n.target;if(!(a instanceof HTMLInputElement||a instanceof HTMLSelectElement))return;const r=t.prefs;if(a.name==="volume")r.volume=Number(a.value)/100;else if(a.name==="quality")r.quality=a.value;else if(a.name==="view")r.view=a.value;else if(a instanceof HTMLInputElement&&a.type==="checkbox"&&a.name in r)Object.assign(r,{[a.name]:a.checked});else return;t.changed()}),document.addEventListener("fullscreenchange",()=>{this.dialog.open&&this.current==="settings"&&this.show("settings")})}s;dialog=document.querySelector("#pause");file=document.querySelector("#load");content;pending=null;current="guide";confirm(t,e){this.pending=t;const i=t.world;this.content.innerHTML=`<h2>${e?"Begin a new brood?":"Restore field record?"}</h2>
   <p>${e?"Start alone over the west meadow on the first evening.":"Day "+i.air.day+" · "+ya(i.air.hour)+" · "+i.brood.served+" deliveries."} This will replace your current field record.</p><div class="file-actions"><button data-panel="settings">Cancel</button><button data-manage="export">Export current</button><button data-manage="confirm">${e?"Begin":"Restore"}</button></div>`,this.content.querySelector("button")?.focus()}show(t){const e=this.s,i=e.world,n=i.air;this.current=t,this.pending=null;const a=this.dialog,r=this.content,o=!a.open;if(a.dataset.page=t,a.querySelector("#site").textContent=no(i.bird.x,i.bird.z)+" · "+ya(n.hour)+" · "+ec[n.weather]+" · "+Oa(n.windFrom)+" "+n.windSpeed.toFixed(1)+" m/s",a.querySelectorAll("nav button").forEach(c=>c.setAttribute("aria-current",c.dataset.panel===t?"page":"false")),a.querySelector("[data-invoke=wait]").disabled=i.bird.flying,a.querySelector("[data-invoke=night]").textContent=i.vision?"Natural vision":"Night vision",r.innerHTML=t==="notes"?o2(i,e.camera.watchingNest):t==="guide"?n2(e):t==="settings"?c2(e):"",t==="map"&&r.append(Zy(i,c=>{e.action("resume"),e.world.go(re[c])})),t==="notes"){i.courtship||r2(e,r.querySelector("#portraits"));for(const c of i.entries){const l=document.createElement("li"),h=document.createElement("small");h.textContent="Day "+c.day+" · "+ya(c.hour)+" · "+c.place,l.append(h,document.createTextNode(c.note)),r.querySelector(".history").append(l)}}r.scrollTop=0,o&&(e.gamepad?a.dataset.input="pad":delete a.dataset.input,a.showModal(),a.querySelector(".resume").focus())}close(){this.dialog.close(),this.pending=null}items(){return Array.from(this.dialog.querySelectorAll("button, select, input, summary")).filter(t=>!t.matches(":disabled, .landmark")&&t.getClientRects().length>0)}regain(){if(!this.dialog.open)return;const t=document.activeElement;(!t||t===document.body||!this.dialog.contains(t))&&this.dialog.querySelector("nav [aria-current=page]")?.focus()}navigate(t){const e=this.dialog;if(!e.open)return;if(e.dataset.input="pad",t==="back"){this.pending?(this.show("settings"),this.regain()):this.s.action("resume");return}if(t==="previous"||t==="next"){const a=Object.keys(Hu),r=a.indexOf(this.current);this.show(a[(r+(t==="next"?1:a.length-1))%a.length]),e.querySelector("nav [aria-current=page]").focus();return}const i=this.items(),n=document.activeElement;t==="up"||t==="down"?this.step(i,t==="down"?1:-1):!n||!i.includes(n)?this.regain():t==="accept"?(n instanceof HTMLSelectElement?this.adjust(n,i,1):n instanceof HTMLInputElement&&n.type==="range"||n.click(),this.regain()):this.adjust(n,i,t==="right"?1:-1)}adjust(t,e,i){const n=()=>{t.dispatchEvent(new Event("input",{bubbles:!0})),t.dispatchEvent(new Event("change",{bubbles:!0}))};if(t instanceof HTMLSelectElement){const a=t.options.length;t.selectedIndex=(t.selectedIndex+i+a)%a,n()}else if(t instanceof HTMLInputElement&&t.type==="range"){const a=Number(t.min||0),r=Number(t.max||100);t.value=String(K(Number(t.value)+i*(r-a)/20,a,r)),n()}else{const a=t.parentElement?.closest("nav, .quick, .file-actions, .coordinates");if(!a)return;const r=e.filter(c=>a.contains(c)),o=r[r.indexOf(t)+i];if(!o)return;a.matches("nav")&&this.show(o.dataset.panel),o.focus()}}step(t,e){const i=this.content,n=i.getBoundingClientRect(),a=f=>i.contains(f),r=f=>{const m=f.getBoundingClientRect();return m.bottom>n.top+1&&m.top<n.bottom-1},o=f=>f.closest("nav, .quick, .file-actions"),c=document.activeElement;let l=c?t.indexOf(c):-1;l>=0&&a(t[l])&&!r(t[l])&&(l=-1);let h;if(l>=0){const f=o(t[l]);let m=l+e;for(;f&&t[m]&&o(t[m])===f;)m+=e;h=t[m]}else{const f=m=>!!(i.compareDocumentPosition(m)&Node.DOCUMENT_POSITION_FOLLOWING);h=(e>0?t:[...t].reverse()).find(m=>{if(!a(m))return f(m)===e>0;const v=m.getBoundingClientRect();return e>0?v.bottom>n.top+1:v.top<n.bottom-1})}const d=h&&o(h);d&&(h=d.matches("nav")?d.querySelector("[aria-current=page]"):t.find(f=>o(f)===d));const u=e>0?i.scrollHeight-i.clientHeight-i.scrollTop:i.scrollTop;if((l<0||a(t[l]))&&u>2){const f=h&&a(h)?h.getBoundingClientRect():null;if((f?e>0?f.bottom-n.bottom:n.top-f.top:1/0)>n.height*.55){this.scroll(e*Math.min(u,n.height*.55));return}}h&&(h.focus({preventScroll:!0}),h.scrollIntoView({block:"nearest"}))}drift=0;scroll(t){if(!this.dialog.open)return;this.dialog.dataset.input="pad";const e=this.content;this.drift+=t;const i=Math.trunc(this.drift);this.drift-=i,e.scrollTop+=i;const n=document.activeElement;if(n&&n!==e&&e.contains(n)){const a=n.getBoundingClientRect(),r=e.getBoundingClientRect();(a.bottom<=r.top+1||a.top>=r.bottom-1)&&e.focus({preventScroll:!0})}}}async function d2(s){const t=[...s.querySelectorAll("button[data-record]")];let e=0,i=!1;const n=r=>{const o=t.indexOf(document.activeElement);t[(o+r+t.length)%t.length].focus()};s.addEventListener("cancel",r=>r.preventDefault()),s.addEventListener("keydown",r=>{const o=r.key==="ArrowUp"||r.key==="ArrowLeft"?-1:r.key==="ArrowDown"||r.key==="ArrowRight"?1:0;o&&(r.preventDefault(),n(o))}),s.showModal();const a=await new Promise(r=>{let o=!1,c=!1;const l=()=>{let h;try{h=Array.from(navigator.getGamepads()).find(d=>d?.connected)}catch{return}if(h){const[d,u]=h.axes,f=h.buttons[12]?.pressed||h.buttons[14]?.pressed||d<-.6||u<-.6?-1:h.buttons[13]?.pressed||h.buttons[15]?.pressed||d>.6||u>.6?1:0;if(f&&!o&&n(f),o=!!f,h.buttons[0]?.pressed)c=!0;else if(c){i=!0;const m=t.find(v=>v===document.activeElement);r((m??t[0]).dataset.record);return}}else c=o=!1;e=requestAnimationFrame(l)};for(const h of t)h.addEventListener("click",()=>r(h.dataset.record));e=requestAnimationFrame(l)});return cancelAnimationFrame(e),s.close(),s.remove(),{selected:a,gamepad:i}}const Vu="noctua.test.changes.seen";function Td(s){try{const t=Number(window[s].getItem(Vu));return Number.isSafeInteger(t)&&t>0?t:0}catch{return 0}}function Wu(){return Math.max(Td("localStorage"),Td("sessionStorage"))}function u2(s){if(!(Wu()>=s))for(const t of["localStorage","sessionStorage"])try{window[t].setItem(Vu,String(s));return}catch{}}function f2(s){const t=s.querySelector("#changes"),e=[...t.querySelectorAll("[data-release]")],i=Number(e[0]?.dataset.release),n=Wu();if(!(!i||n>=i)){for(const[a,r]of e.entries())r.hidden=n?Number(r.dataset.release)<=n:a>=4;return new Promise(a=>{let r=0,o=!1,c=!1;const l=()=>{let h;try{h=Array.from(navigator.getGamepads()).find(d=>d?.connected)}catch{return}if(h){const d=h.axes[3]??0;if(Math.abs(d)>.24&&(t.scrollTop+=9*d),h.buttons[0]?.pressed||h.buttons[1]?.pressed)o=!0;else if(o){c=!0,s.close();return}}else o=!1;r=requestAnimationFrame(l)};s.addEventListener("close",()=>{cancelAnimationFrame(r),u2(i);for(const h of e)h.hidden=!1;a(c)},{once:!0}),s.showModal(),r=requestAnimationFrame(l)})}}class p2{root=document.createElement("section");word;credits;exit;choices;shown=!1;constructor(t){const e=this.root;e.id="ending",e.hidden=!0,e.setAttribute("aria-label","End credits"),e.innerHTML=`<h1>Noctua</h1>
    <div class="makers">
      <p><span>Owl recordings</span>Craig Smith &amp; CHallSmith</p>
      <p><span>Sounds of the valley</span>National Park Service &amp; TheKingOfGeeks360</p>
      <p><span>Wildlife &amp; landscape</span>Grab3D · Mint · Poly Haven</p>
    </div>
    <nav aria-label="After the flight" hidden>
      <button type="button">Free flight</button>
      <button type="button">Replay the finale</button>
    </nav>`,this.word=e.querySelector("h1"),this.credits=e.querySelector(".makers"),this.exit=e.querySelector("nav"),this.choices=Array.from(this.exit.querySelectorAll("button")),this.choices.forEach((i,n)=>i.addEventListener("click",()=>t(n===1))),document.getElementById("field").appendChild(e)}navigate(t){if(!this.shown)return;const e=this.choices.findIndex(i=>i===document.activeElement);t==="accept"?this.choices[Math.max(0,e)].click():t!=="back"&&this.choices[e===0?1:0].focus()}update(t){const e=this.root;e.hidden=!t||!t.shade;const i=t?t.time-Ea:-100,n=i>6.54;!e.hidden&&t&&(e.style.opacity=String(t.shade),this.word.style.opacity=String(b(.46,2.3,i)),this.credits.style.opacity=String(b(3.34,5.7,i)),this.exit.style.opacity=String(b(6.54,7.37,i))),n!==this.shown&&(this.exit.hidden=!n,this.shown=n,n&&this.choices[0].focus({preventScroll:!0}))}}const $i=s=>"<kbd>"+s+"</kbd>";function m2(s){const t=s.prefs.invert;if(s.touch)return{flap:"Flap",aim:"Put it on the ring by dragging on the left side of the screen: "+(t?"up":"down")+" brings it nearer, "+(t?"down":"up")+" carries it farther.",talons:"Talons",nearer:"Drag "+(t?"up":"down"),farther:"drag "+(t?"down":"up"),turn:"short drags left and right",others:"lift your other thumb"};if(s.gamepad)return{flap:$i("A"),aim:"Put it on the ring with the left stick: "+(t?"push forward":"pull back")+" to bring it nearer, "+(t?"pull back":"push forward")+" to carry it farther.",talons:$i("RT"),nearer:(t?"Push":"Pull")+" the stick "+(t?"forward":"back"),farther:t?"pull it back":"push it forward",turn:"small movements of the stick",others:"centre the stick"};const e=$i(t?"W":"S"),i=$i(t?"S":"W");return{flap:$i("Space"),aim:"Put it on the ring: "+$i("A")+" and "+$i("D")+" turn, "+e+" brings it nearer, "+i+" carries it farther.",talons:$i("E"),nearer:"Hold "+e,farther:"tap "+i,turn:"short taps of "+$i("A")+" and "+$i("D"),others:"let go of the other keys"}}class g2{constructor(t){this.sim=t,this.root.addEventListener("click",e=>{const i=e.target.closest("button");i&&(i.blur(),t.engage(),t.action(i.dataset.act))})}sim;root=document.getElementById("coach");shade=document.getElementById("focus");veil=document.getElementById("veil");last="";dim=-1;cut(){this.veil.animate([{opacity:1},{opacity:1,offset:.2},{opacity:0}],{duration:520,easing:"ease-out"})}copy(t){const e=this.sim,i=e.world,n=e.lesson,a=e.gamepad,r=m2(e),o=n.prey?Ge[n.prey.species].name.toLowerCase():"vole",c=a?"A":"Enter",l=["skip",a?"R3":"K","End lesson",!0],h=[["confirm",c,"Try again"],l],d="First hunt · Try again";switch(t){case"offer":return{step:"",title:"First hunt",text:"Practice from this branch. Time pauses at each step.",acts:[a?["lesson","R3","Begin"]:["confirm","Enter","Begin"],["skip",a?"":"K","Not now",!0]]};case"listen":return{step:"First hunt · 1 of 4",title:"Listen",text:"You hunt by ear. Stay on the branch and listen for movement in the grass.",acts:[["listen",a?"X":"L","Listen"],l]};case"find":return{step:"First hunt · 2 of 4",title:"Find the rustle",text:"A "+o+" is feeding "+Math.round(n.distance)+" m out. The ring marks its last sound. Launch toward it.",acts:[["hunt",a?"B":"F","Launch"],l]};case"glide":return{step:"First hunt · 3 of 4",title:"Glide in silence",text:"Wingbeats are loud, so stay off "+r.flap+". The small dot shows where your glide will touch down. "+r.aim,acts:[["confirm",c,"Continue"],l]};case"talons":return{step:"First hunt · 4 of 4",title:"Talons",text:i.guided?"Hold "+r.talons+" and "+r.others+". With its feet out, the owl reaches for the ring itself"+(i.slow?", and time slows while it closes.":"."):"Hold "+r.talons+" and keep the dot on the ring. Your feet swing forward to reach"+(i.slow?", and time slows while they are out.":"."),acts:[["confirm",e.touch?"":a?"RT":"E","Talons out"],l]};case"caught":return i.courtship?{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.courtship.chapter==="solitary"?" in your talons. Eat here or take it to a branch. You can roost there until dawn.":" in your talons. Eat while you’re settled."),acts:[["use",a?"RT":"E","Eat"],["confirm","","Close",!0]]}:{step:"First hunt · Complete",title:"Caught",text:"A "+o+(i.brood.attended?" in your talons. Bring it to your mate at the nest.":" in your talons. Carry it home to feed the young. You can practice again from the field guide."),acts:[["home",a?"RB":"N","Return to nest"],["confirm","","Close",!0]]};case"flushed":return{step:d,title:"It heard you",text:"Wingbeats carry across the meadow. Once you launch, stay off "+r.flap+" and glide.",acts:h};case"late":return{step:d,title:"Talons came late",text:"You passed over it with your feet tucked. Hold "+r.talons+" before you arrive.",acts:h};case"high":return{step:d,title:"Too high",text:"Your feet passed above it. "+r.nearer+" until the dot sits on the ring before you arrive.",acts:h};case"wide":return{step:d,title:"Just wide",text:"You passed beside it. Line the dot up early with "+r.turn+".",acts:h};case"cover":return{step:d,title:"It slipped away",text:"It reached cover before you did. Launch soon after you hear it.",acts:h};case"flapped":return{step:d,title:"Too much wing",text:"Flapping carried you up and past it. Once you launch, stay off "+r.flap+" and let the glide bring you down.",acts:h};case"landed":return{step:d,title:"Down early",text:"You touched down before reaching it. Watch the dot: if it falls short of the ring, "+r.farther+" to stretch the glide.",acts:h};default:return{step:d,title:"Off the branch",text:"The practice starts from the perch, with a rustle to follow.",acts:h}}}update(){const t=this.sim,e=t.lesson,i=t.world,n=t.paused?null:e.card??(t.offering?"offer":null),a=t.paused?0:Math.max(i.focus*.85,e.held?.7:0);Math.abs(a-this.dim)>.004&&(this.dim=a,this.shade.style.opacity=a.toFixed(3));const r=n?[n,e.held,t.touch,t.gamepad,t.prefs.invert,i.guided,i.slow,e.prey?.species,n==="find"?Math.round(e.distance):0].join("/"):"";if(r===this.last||(this.last=r,this.root.hidden=!n,!n))return;const o=this.copy(n);this.root.classList.toggle("held",e.held),this.root.classList.toggle("offer",n==="offer"),this.root.innerHTML=`<p class="step">${o.step}${e.held?"<b>Time held</b>":""}</p><h2>${o.title}</h2><p class="text">${o.text}</p><div class="acts">${o.acts.map(([c,l,h,d])=>`<button type="button" data-act="${c}"${d?' class="quiet"':""}>${t.touch||!l?"":$i(l)}<span>${h}</span></button>`).join("")}</div>`,this.root.getAnimations().forEach(c=>c.cancel()),t.prefs.reduced||this.root.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:320,easing:"ease-out"})}}const rn=document.getElementById("world"),Ys=document.getElementById("opening"),wr=Ys.querySelector("#progress div"),sl=()=>new Promise(s=>requestAnimationFrame(()=>s()));function nc(s){const t=document.getElementById("problem");document.getElementById("progress").hidden=!0,Ys.hidden=!1,Ys.classList.remove("ready"),t.hidden=!1,t.textContent=s;const e=document.createElement("button");e.textContent="Try again",e.onclick=()=>location.reload(),t.append(e)}class v2{constructor(t,e,i=new ku){this.habitat=t,this.audio=e,this.records=i;const n=this.records.load(matchMedia("(prefers-reduced-motion: reduce)").matches);this.world=n.world,this.prefs=n.prefs,this.records.preview&&!this.records.firstFlight&&this.audio.activate(),this.lesson=this.teach(),this.attach(),this.hud=new $y(this),this.coach=new g2(this),this.controls=new zy(this,rn),this.guide=new h2(this),this.ending=new p2(a=>{this.world.homecoming?.phase==="credits"&&(this.world.endFlight(a),this.audio.cut(),this.controls.clear(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.hud.show(3),this.save(),this.render(0),rn.focus({preventScroll:!0}))}),this.cinema=new t2(this.audio,(a,r)=>{a||(this.world.finishScene(r),this.started=!0,this.save()),this.controls.clear(),this.camera.resetSession(),this.camera.mode=this.filmView,this.habitat.owl.resetPose(),this.last=0,this.hud.show(3),this.render(0),a?this.open("notes"):rn.focus({preventScroll:!0})},()=>this.prefs.muted||!this.prefs.volume),this.fit(),window.addEventListener("resize",()=>{cancelAnimationFrame(this.resizing),this.resizing=requestAnimationFrame(()=>{this.fit(),this.paused&&this.render(0)})}),document.addEventListener("visibilitychange",()=>{this.last=0,document.hidden?(this.cinema.running?this.audio.pause(!0):this.started&&!this.paused&&this.open("guide"),this.save()):this.cinema.running&&this.audio.pause(!1)}),window.addEventListener("pagehide",()=>this.save()),rn.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.save(),this.paused=!0,this.audio.pause(!0),nc("The graphics device disconnected. Reload to continue from your last perch.")}),rn.addEventListener("webglcontextrestored",()=>location.reload()),this.world.pending&&this.startFilm(this.world.pending),this.cinema.running?this.project(0):this.render(0)}habitat;audio;records;world;prefs;lesson;coach;cinema;ending;suited=new Map;controls;guide;hud;last=0;written=0;resizing=0;warned=!1;started=!1;fps=0;elapsed=0;frames=0;paused=!1;touch=matchMedia("(pointer: coarse)").matches;gamepad=!1;portrait(t,e){this.habitat.portrait(t,e)}get camera(){return this.habitat.camera}filmView="follow";replay(t){this.resume(),this.startFilm(t,!0)}startFilm(t,e=!1){if(this.prefs.reduced&&!e){this.world.finishScene(),this.save();return}e||this.save(),this.controls.clear(),this.filmView=this.camera.mode,this.camera.mode="follow",this.camera.resetSession(),this.habitat.owl.resetPose(),this.cinema.start(t,e,this.world),this.last=0}project(t){const e=this.cinema.running;if(document.hidden)return;const i=this.cinema.held?0:Math.min(.1,t);this.cinema.held||e.advance(i,this.audio),this.habitat.update(e.world,i,e.name==="river"?void 0:e),this.habitat.draw(e.world),this.audio.update(e.world,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.cinema.paint(),e.end&&this.cinema.end()}teach(){const t=new ty(this.world);return t.moved=()=>{this.camera.resetSession(),this.habitat.owl.resetPose(),this.coach.cut()},t.ended=()=>{this.prefs.coach=!1,this.save()},t}get offering(){const t=this.world,e=t.bird.perch;if(t.homecoming||!this.prefs.coach||this.hud?.hidden||this.lesson.active||t.caught>0||!e||t.listening||t.carry||t.guide||t.air.skipping||this.camera.watchingNest||t.encounters.alert||!this.lesson.calm)return!1;let i=this.suited.get(e);return i===void 0&&this.suited.set(e,i=this.lesson.suits(e)),i}attach(){const t=this.world;t.brood.fast=this.prefs.fast,t.hints=this.prefs.hints,t.encounters.enabled=this.prefs.encounters,t.guided=this.prefs.guided,t.slow=this.prefs.focus,t.sound=e=>this.audio.emit(e,t),this.camera.reduced=this.prefs.reduced,this.camera.set(this.prefs.view,t)}fit(){this.habitat.resize(rn.clientWidth,rn.clientHeight,this.prefs.quality)}save(t=!1){!this.started&&!t||(this.records.store(this.world,this.prefs,t),this.written=performance.now())}open(t){this.paused=!0,this.controls.clear(),this.audio.pause(!0),this.hud.update(),this.coach.update(),this.save(),this.guide.show(t)}resume(){this.paused&&(this.guide.close(),this.paused=!1,this.last=0,this.controls.clear(),this.audio.pause(!1),this.hud.show(2.8),rn.focus({preventScroll:!0}))}navigate(t){this.paused?this.guide.navigate(t):this.world.homecoming?.phase==="credits"&&this.ending.navigate(t)}scroll(t){this.paused&&this.guide.scroll(t)}engage(){this.started=!0,this.paused||this.audio.activate(),this.hud.show(2.7)}changed(){const t=this.prefs;this.camera.reduced=t.reduced,this.camera.mode!==t.view&&this.camera.set(t.view,this.world),this.world.brood.fast=t.fast,this.world.hints=t.hints,this.world.encounters.enabled=t.encounters,this.world.guided=t.guided,this.world.slow=t.focus,!t.guided&&this.world.guide?.to.kind==="hunt"&&this.world.abort(),t.quality!==this.habitat.quality&&this.fit(),this.save()}restore(t){this.audio.cut(),this.world=t.world,this.prefs=t.prefs,this.lesson=this.teach(),this.camera.resetSession(),this.habitat.owl.resetPose(),this.hud.hidden=!1,this.attach(),this.fit(),this.save(!0)}action(t){if(this.cinema?.running){(t==="confirm"||t==="takeoff"||t==="pause"||t==="skip")&&(this.audio.activate(),this.cinema.held&&t!=="pause"&&t!=="skip"?this.cinema.begin():this.cinema.end());return}if(t==="look"){this.hud.show(2.7);return}this.engage();const e=this.world,i=e.bird;if(!(e.homecoming?.quiet&&!this.paused&&!["pause","guide","settings","mute","fullscreen","view"].includes(t))){if(t==="confirm"){if(this.paused||this.lesson.act(t))return;e.courtship&&e.carry&&!i.flying?t="use":e.courtship?.ready&&!e.listening?t="hunt":this.offering?t="lesson":t=e.listening?"hunt":"takeoff"}if(t==="skip"||t==="lesson"){if(this.paused)return;this.lesson.active?this.lesson.stop():t==="lesson"?this.lesson.begin():this.hud.flyingLesson?this.hud.acts.flight.finish():this.offering&&(this.prefs.coach=!1,this.save());return}if(t==="pause"||t==="resume"){this.paused?this.resume():t==="pause"&&this.open("guide");return}if(t==="guide"||t==="settings"||t==="map"||t==="notes"){this.paused&&t===this.guide.current?this.resume():this.open(t);return}if(t==="fullscreen"){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>e.say("Fullscreen is unavailable in this window"));return}if(!(this.paused||this.lesson.act(t)))switch(t){case"takeoff":case"flap":i.flying||e.courtship?.takeWing(e,!1)||(e.abort(),e.launch());break;case"release":(e.guide||e.courtship?.assisted)&&(e.abort(),e.say("Free flight",1.4));break;case"perch":{let n=e.perchAhead();if(this.hud.flyingLesson&&!e.approaching&&!this.lesson.suits(n)){const a=La.filter(r=>this.lesson.suits(r));a.length&&(n=e.perchAhead(a))}e.go(n);break}case"home":e.go(Ft);break;case"feet":case"use":i.flying?e.strikeTime=.45:e.offer();break;case"hunt":e.hunt();break;case"listen":e.listen();break;case"next":case"previous":e.nextSound(t==="next"?1:-1);break;case"watch":e.home?(e.tendNest(),this.camera.watchNest(e),this.prefs.view=this.camera.mode):e.say("Return to the nest tree to watch the young");break;case"call":e.callOut();break;case"night":e.vision=!e.vision,e.say(e.vision?"Adapting to low light":"Natural vision",1.65);break;case"weather":e.air.change(),e.say(ec[e.air.weather],2.1);break;case"wait":case"dusk":e.rest(t==="dusk");break;case"view":this.camera.cycle(e),this.prefs.view=this.camera.mode,e.say(pu[this.camera.mode],1.5);break;case"instrument":this.prefs.readout=!this.prefs.readout;break;case"quiet":this.hud.hidden=!this.hud.hidden;break;case"sound":this.prefs.muted=!this.prefs.muted,e.say(this.prefs.muted?"Sound off":"Sound on",1.6);break}}}render(t){const e=this.world;this.ending.update(e.homecoming),e.homecoming?.phase!=="credits"&&(this.habitat.update(e,t),this.habitat.draw(e)),this.audio.update(e,this.prefs,this.habitat.owl.gazeBearing,this.habitat.owl.tilt),this.hud.update(t),this.coach.update()}start(){this.hud.show(.5),this.tick(performance.now())}tick=t=>{const e=this.last===0?0:Math.max(0,(t-this.last)*.001);if(this.last=t,this.controls.poll(Math.min(e,.1)),!this.paused&&!this.cinema.running&&this.world.pending&&this.startFilm(this.world.pending),this.cinema.running)this.project(e);else if(!this.paused){this.lesson.update();const i=this.lesson.held?0:Math.min(e,.12)*this.world.tempo;this.habitat.timing(e);const n=this.world.homecoming?.phase;this.world.advance(i),n!==this.world.homecoming?.phase&&this.world.homecoming&&this.save(),this.render(i),this.elapsed+=e,this.frames++,this.elapsed>=1&&(this.fps=this.frames/this.elapsed,this.elapsed=0,this.frames=0),this.started&&t-this.written>7400&&this.save(),!this.warned&&this.started&&!this.audio.available&&(this.world.say("Audio unavailable · Visual rustles enabled"),this.prefs.markers=!0,this.warned=!0)}requestAnimationFrame(this.tick)};inspect(){const t=this.world,e=t.bird,i=this.camera.lens;return{scene:this.cinema.running?.name??null,sceneTime:this.cinema.running?.time??null,vigil:!!t.vigil,ending:t.homecoming?.phase??null,endingTime:t.homecoming?.time??null,chapter:t.courtship?.chapter??(t.brood.attended?"brooding":t.brood.mature?"independence":"raising"),fullness:t.journey?.full??null,selfMeals:t.journey?.meals??null,assisted:t.courtship?.assisted??!1,followed:t.courtship?.followed??null,led:t.courtship?.led??null,wingmate:t.courtship?.found?[t.courtship.wingmate.x,t.courtship.wingmate.y,t.courtship.wingmate.z]:null,eggs:t.brood.empty?0:2-t.brood.hatched,mate:t.brood.attended||t.courtship?.chapter==="paired",mode:e.mode,position:[e.x,e.y,e.z],heading:e.heading,airspeed:e.speed,agl:e.agl,stamina:e.stamina,phase:t.air.phase,hour:t.air.hour,weather:t.air.weather,perch:e.perch?.name??null,carry:t.carry,caught:t.caught,delivered:t.brood.served,age:t.brood.young.map(n=>n.age),meals:t.brood.tonight.slice(),young:t.young.map(n=>({position:[n.x,n.y,n.z],spread:n.spread,site:t.brood.sites[n.i]})),nights:t.nights,encounter:t.courtship?.attack?"crows":t.encounters.alert?.kind??null,voice:t.signal?.label??null,practice:t.practice?.time??null,landings:t.brood.landings.slice(),teaching:t.teaching,wildMeals:t.brood.wildMeals.slice(),skipping:t.air.skipping,watching:this.camera.watchingNest,approach:t.guide?.to.kind??null,view:this.camera.mode,fov:i.fov,eyes:[i.position.x,i.position.y,i.position.z],hearing:t.listening,signal:t.selected?.id??null,adapted:t.vision,paused:this.paused,audio:this.audio.active,muted:this.prefs.muted,call:t.calls,storage:this.records.local,readout:this.prefs.readout,lesson:this.lesson.stage,card:this.lesson.card,held:this.lesson.held,offer:this.offering,tempo:t.tempo,mark:t.mark?.id??null,talons:t.input.feet,tucked:t.input.tuck,scale:this.habitat.scale,fps:Math.round(this.fps)}}}async function x2(){const s=rn.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!s){nc("Noctua needs WebGL 2. Enable graphics acceleration in your browser or try a different device.");return}const t=new W1({canvas:rn,context:s,antialias:!1,powerPreference:"high-performance"}),e=document.documentElement.hasAttribute("data-test-build"),i=new Ny,n=document.querySelector("#moments"),a=e&&document.querySelector("#updates");a&&!n&&a.addEventListener("submit",()=>i.activate(),{once:!0});const r=a?f2(a):void 0;wr.style.transform="scaleX(.08)";const o=await Y1(m=>{wr.style.transform="scaleX("+(.08+.59*m)+")"});await sl();const c=new Xx(t,o);wr.style.transform="scaleX(.84)",await sl();const l=await r,h=n?await d2(n):null,d=e&&!n&&document.documentElement.hasAttribute("data-first-flight"),u=new v2(c,i,new ku(h?.selected,e,d));(h?.gamepad??l)&&(u.gamepad=!0,u.touch=!1),wr.style.transform="scaleX(1)",await sl(),u.start();const f=Object.freeze({inspect:()=>u.inspect()});Object.defineProperty(window,"noctua",{value:f}),Object.defineProperty(window,"nightfall",{value:f}),Ys.classList.add("ready"),window.setTimeout(()=>{Ys.classList.contains("ready")&&(Ys.hidden=!0)},800)}x2().catch(s=>{console.error(s),nc("The valley could not load. For offline play, open the complete Noctua.html file.")});
