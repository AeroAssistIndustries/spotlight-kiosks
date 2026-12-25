var K3Stage=(()=>{var vl=Object.defineProperty;var Md=Object.getOwnPropertyDescriptor;var Sd=Object.getOwnPropertyNames;var bd=Object.prototype.hasOwnProperty;var wd=(s,t)=>{for(var e in t)vl(s,e,{get:t[e],enumerable:!0})},Ed=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Sd(t))!bd.call(s,i)&&i!==e&&vl(s,i,{get:()=>t[i],enumerable:!(n=Md(t,i))||n.enumerable});return s};var Td=s=>Ed(vl({},"__esModule",{value:!0}),s);var Ex={};wd(Ex,{start:()=>yd});var Gh=0,nc=1,Vh=2;var br=1,Wh=2,Bs=3,Ui=0,Xe=1,Be=2,ns=0,zs=1,Ge=2,ic=3,sc=4,ks=5;var is=100,Xh=101,qh=102,Yh=103,Kh=104,Zh=200,Hs=201,$h=202,Jh=203,rc=204,ss=205,jh=206,Qh=207,tu=208,eu=209,nu=210,iu=211,su=212,ru=213,au=214,wa=0,Ea=1,Ta=2,As=3,Aa=4,Ra=5,Ca=6,Pa=7,ac=0,ou=1,lu=2,ri=0,oc=1,lc=2,cc=3,hc=4,uc=5,dc=6,fc=7;var pc=300,yi=301,Fi=302,wr=303,Er=304,Ai=1e3,$n=1001,Ia=1002,Ne=1003,fo=1004;var mc=1005;var nn=1006,cu=1007;var rs=1008;var Sn=1009,gc=1010,xc=1011,Gs=1012,po=1013,Gn=1014,Dn=1015,pn=1016,mo=1017,go=1018,as=1020,vc=35902,_c=35899,yc=1021,Mc=1022,Vn=1023,Jn=1026,ai=1027,Sc=1028,xo=1029,Oi=1030,vo=1031;var _o=1033,Tr=33776,Ar=33777,Rr=33778,Cr=33779,yo=35840,Mo=35841,So=35842,bo=35843,wo=36196,Eo=37492,To=37496,Ao=37488,Ro=37489,Pr=37490,Co=37491,Po=37808,Io=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Ho=37819,Go=37820,Vo=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,Ko=36284,Ir=36285,Zo=36286;var ir=2300,La=2301,ya=2302,Yl=2303,Kl=2400,Zl=2401,$l=2402;var hu=3200;var $o=0,uu=1,Wn="",Je="srgb",mi="srgb-linear",sr="linear",xe="srgb";var Ma=7680;var du=519,fu=512,pu=513,mu=514,bc=515,gu=516,xu=517,wc=518,Ec=519,vu=35044,Lr=35048;var Tc="300 es",Pn=2e3,Rs=2001;function Ad(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Rd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rd.Float16Array=Float16Array);function Cd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Cs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _u(){let s=Cs("canvas");return s.style.display="block",s}var sh={},Ps=null;function Ac(...s){let t="THREE."+s.shift();Ps?Ps("log",t,...s):console.log(t,...s)}function yu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ht(...s){s=yu(s);let t="THREE."+s.shift();if(Ps)Ps("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Gt(...s){s=yu(s);let t="THREE."+s.shift();if(Ps)Ps("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function In(...s){let t=s.join(" ");t in sh||(sh[t]=!0,Ht(...s))}function Mu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Su={[wa]:wa,[Ta]:Ca,[Aa]:Aa,[As]:Ra,[Ea]:Ea,[Ca]:Ta,[Pa]:Pa,[Ra]:As},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sa=Math.PI/180,Da=180/Math.PI;function Dr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ee(s,t,e){return Math.max(t,Math.min(e,s))}function Pd(s,t){return(s%t+t)%t}function _l(s,t,e){return(1-e)*s+e*t}function Jo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Rc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ld(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Nc=class Nc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nc.prototype.isVector2=!0;var Ct=Nc,Qn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==x){let p=l*d+c*f+h*x+u*v;p<0&&(d=-d,f=-f,x=-x,v=-v,p=-p);let g=1-o;if(p<.9995){let M=Math.acos(p),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+x*o,u=u*g+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uc=class Uc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uc.prototype.isVector3=!0;var N=Uc,yl=new N,rh=new Qn,Fc=class Fc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],v=i[0],p=i[3],g=i[6],M=i[1],T=i[4],S=i[7],C=i[2],w=i[5],m=i[8];return r[0]=a*v+o*M+l*C,r[3]=a*p+o*T+l*w,r[6]=a*g+o*S+l*m,r[1]=c*v+h*M+u*C,r[4]=c*p+h*T+u*w,r[7]=c*g+h*S+u*m,r[2]=d*v+f*M+x*C,r[5]=d*p+f*T+x*w,r[8]=d*g+f*S+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fc.prototype.isMatrix3=!0;var Yt=Fc,Ml=new Yt,ah=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){let s={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?sr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[mi]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),s}var oe=Dd();function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ds,Na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ds===void 0&&(ds=Cs("canvas")),ds.width=t.width,ds.height=t.height;let i=ds.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nd=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sl(i[a].image)):r.push(Sl(i[a]))}else r=Sl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Na.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Ud=0,bl=new N,He=class s extends jn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=$n,i=$n,r=nn,a=rs,o=Vn,l=Sn,c=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Dr(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=pc;He.DEFAULT_ANISOTROPY=1;var Oc=class Oc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(f+1)/2,C=(g+1)/2,w=(h+d)/4,m=(u+v)/4,E=(x+p)/4;return T>S&&T>C?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=w/n,r=m/n):S>C?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=w/i,r=E/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=m/r,i=E/r),this.set(n,i,r,e),this}let M=Math.sqrt((p-x)*(p-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oc.prototype.isVector4=!0;var ue=Oc,Ua=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new He({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rr=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var uo=class uo{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,x,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,v,p)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=x,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new uo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,v=c*u;e[0]=d+v*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fd,t,Od)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),bi.crossVectors(n,wn),bi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),bi.crossVectors(n,wn)),bi.normalize(),Gr.crossVectors(wn,bi),i[0]=bi.x,i[4]=Gr.x,i[8]=wn.x,i[1]=bi.y,i[5]=Gr.y,i[9]=wn.y,i[2]=bi.z,i[6]=Gr.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],v=n[6],p=n[10],g=n[14],M=n[3],T=n[7],S=n[11],C=n[15],w=i[0],m=i[4],E=i[8],D=i[12],A=i[1],O=i[5],B=i[9],U=i[13],k=i[2],Y=i[6],j=i[10],H=i[14],tt=i[3],W=i[7],rt=i[11],ht=i[15];return r[0]=a*w+o*A+l*k+c*tt,r[4]=a*m+o*O+l*Y+c*W,r[8]=a*E+o*B+l*j+c*rt,r[12]=a*D+o*U+l*H+c*ht,r[1]=h*w+u*A+d*k+f*tt,r[5]=h*m+u*O+d*Y+f*W,r[9]=h*E+u*B+d*j+f*rt,r[13]=h*D+u*U+d*H+f*ht,r[2]=x*w+v*A+p*k+g*tt,r[6]=x*m+v*O+p*Y+g*W,r[10]=x*E+v*B+p*j+g*rt,r[14]=x*D+v*U+p*H+g*ht,r[3]=M*w+T*A+S*k+C*tt,r[7]=M*m+T*O+S*Y+C*W,r[11]=M*E+T*B+S*j+C*rt,r[15]=M*D+T*U+S*H+C*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],v=t[7],p=t[11],g=t[15],M=l*f-c*d,T=o*f-c*u,S=o*d-l*u,C=a*f-c*h,w=a*d-l*h,m=a*u-o*h;return e*(v*M-p*T+g*S)-n*(x*M-p*C+g*w)+i*(x*T-v*C+g*m)-r*(x*S-v*w+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],v=t[13],p=t[14],g=t[15],M=e*o-n*a,T=e*l-i*a,S=e*c-r*a,C=n*l-i*o,w=n*c-r*o,m=i*c-r*l,E=h*v-u*x,D=h*p-d*x,A=h*g-f*x,O=u*p-d*v,B=u*g-f*v,U=d*g-f*p,k=M*U-T*B+S*O+C*A-w*D+m*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/k;return t[0]=(o*U-l*B+c*O)*Y,t[1]=(i*B-n*U-r*O)*Y,t[2]=(v*m-p*w+g*C)*Y,t[3]=(d*w-u*m-f*C)*Y,t[4]=(l*A-a*U-c*D)*Y,t[5]=(e*U-i*A+r*D)*Y,t[6]=(p*S-x*m-g*T)*Y,t[7]=(h*m-d*S+f*T)*Y,t[8]=(a*B-o*A+c*E)*Y,t[9]=(n*A-e*B-r*E)*Y,t[10]=(x*w-v*S+g*M)*Y,t[11]=(u*S-h*w-f*M)*Y,t[12]=(o*D-a*O-l*E)*Y,t[13]=(e*O-n*D+i*E)*Y,t[14]=(v*T-x*C-p*M)*Y,t[15]=(h*C-u*T+d*M)*Y,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,v=a*h,p=a*u,g=o*u,M=l*c,T=l*h,S=l*u,C=n.x,w=n.y,m=n.z;return i[0]=(1-(v+g))*C,i[1]=(f+S)*C,i[2]=(x-T)*C,i[3]=0,i[4]=(f-S)*w,i[5]=(1-(d+g))*w,i[6]=(p+M)*w,i[7]=0,i[8]=(x+T)*m,i[9]=(p-M)*m,i[10]=(1-(d+v))*m,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=fs.set(i[0],i[1],i[2]).length(),o=fs.set(i[4],i[5],i[6]).length(),l=fs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),On.copy(this);let c=1/a,h=1/o,u=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Pn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Rs)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Pn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===Rs)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};uo.prototype.isMatrix4=!0;var he=uo,fs=new N,On=new he,Fd=new N(0,0,0),Od=new N(1,1,1),bi=new N,Gr=new N,wn=new N,lh=new he,ch=new Qn,gi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bd=0,hh=new N,ps=new Qn,ci=new he,Vr=new N,$s=new N,zd=new N,kd=new Qn,uh=new N(1,0,0),dh=new N(0,1,0),fh=new N(0,0,1),ph={type:"added"},Hd={type:"removed"},ms={type:"childadded",child:null},wl={type:"childremoved",child:null},El=!0,Tl=!0,sn=class s extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new gi,n=new Qn,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Yt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vr.copy(t):Vr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt($s,Vr,this.up):ci.lookAt(Vr,$s,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(ci),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),ms.child=t,this.dispatchEvent(ms),ms.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=t}};sn.DEFAULT_UP=new N(0,1,0);var we=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function Al(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Pd(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Al(a,r,t+1/3),this.g=Al(a,r,t),this.b=Al(a,r,t-1/3)}return oe.colorSpaceToWorking(this,i),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return oe.workingToColorSpace(dn.copy(this),t),Math.round(ee(dn.r*255,0,255))*65536+Math.round(ee(dn.g*255,0,255))*256+Math.round(ee(dn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(dn.copy(this),e);let n=dn.r,i=dn.g,r=dn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Je){oe.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,i=dn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Xi),Bn.s===0&&(Bn.h=Xi.h),Xi.s===0&&(Xi.h=Bn.h);let n=_l(Bn.h,Xi.h,e),i=_l(Bn.s,Xi.s,e),r=_l(Bn.l,Xi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Rt;Rt.NAMES=bu;var ti=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new N,hi=new N,Rl=new N,ui=new N,gs=new N,xs=new N,mh=new N,Cl=new N,Pl=new N,Il=new N,Ll=new ue,Dl=new ue,Nl=new ue,Ns=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),zn.subVectors(t,e),i.cross(zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){zn.subVectors(i,e),hi.subVectors(n,e),Rl.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(hi),l=zn.dot(Rl),c=hi.dot(hi),h=hi.dot(Rl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Nl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Dl,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(t,e,n,i){return zn.subVectors(n,e),hi.subVectors(t,e),zn.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;gs.subVectors(i,n),xs.subVectors(r,n),Cl.subVectors(t,n);let l=gs.dot(Cl),c=xs.dot(Cl);if(l<=0&&c<=0)return e.copy(n);Pl.subVectors(t,i);let h=gs.dot(Pl),u=xs.dot(Pl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(gs,a);Il.subVectors(t,r);let f=gs.dot(Il),x=xs.dot(Il);if(x>=0&&f<=x)return e.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(xs,o);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return mh.subVectors(r,i),o=(u-h)/(u-h+(f-x)),e.copy(i).addScaledVector(mh,o);let g=1/(p+v+d);return a=v*g,o=d*g,e.copy(n).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),Xr.subVectors(this.max,Js),vs.subVectors(t.a,Js),_s.subVectors(t.b,Js),ys.subVectors(t.c,Js),!Ul(Vd,vs,_s,ys,Xr)))return!1;wi.subVectors(_s,vs),Ei.subVectors(ys,_s),qi.subVectors(vs,ys);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-qi.y,qi.x,0];return Ul(e,vs,_s,ys,Xr)?(qr.crossVectors(wi,Ei),e=[qr.x,qr.y,qr.z],Ul(e,vs,_s,ys,Xr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},di=[new N,new N,new N,new N,new N,new N,new N,new N],kn=new N,Wr=new Ri,vs=new N,_s=new N,ys=new N,wi=new N,Ei=new N,qi=new N,Js=new N,Xr=new N,qr=new N,Yi=new N,Vd=[1,0,0,0,1,0,0,0,1];function Ul(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Yi.fromArray(s,r);let o=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new N,Yr=new Ct,Wd=0,me=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vu,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?Rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Id(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ld(t,this.array)}};var ar=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ve=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xd=new Ri,js=new N,Fl=new N,Ci=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Fl)),this.expandByPoint(js.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qd=0,Cn=new he,Ol=new sn,Ms=new N,En=new Ri,Qs=new Ri,Kn=new N,Kr=new N,Zr=new N,Pe=class s extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Kr.addVectors(this.boundingBox.min,En.min),Zr.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Kr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Kr.addVectors(En.min,Qs.min),Zr.addVectors(En.max,Qs.max),En.expandByPoint(Kr),En.expandByPoint(Zr)):(En.expandByPoint(Qs.min),En.expandByPoint(Qs.max))}En.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Kn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kn.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),Kn.add(Ms)),i=Math.max(i,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new N,l[D]=new N;let h=new N,u=new N,d=new N,f=new Ct,x=new Ct,v=new Ct,p=new N,g=new N;function M(D,A,O){c[D]=c[A]=c[O]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,D),x.fromBufferAttribute(r,A),v.fromBufferAttribute(r,O),u.sub(h),d.sub(h),x.sub(f),v.sub(f);let B=1/(x.x*v.y-v.x*x.y);isFinite(B)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(B),g.copy(d).multiplyScalar(x.x).addScaledVector(u,-v.x).multiplyScalar(B),o[D].add(p),o[A].add(p),o[O].add(p),l[D].add(g),l[A].add(g),l[O].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,A=T.length;D<A;++D){let O=T[D],B=O.start,U=O.count;for(let k=B,Y=Math.min(t.count,B+U);k<Y;k+=3)M(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new N,C=new N,w=new N,m=new N;function E(D){w.fromBufferAttribute(i,D),m.copy(w);let A=o[D];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),C.crossVectors(m,A);let B=C.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,B)}for(let D=0,A=n.count;D<A;++D)c[D]&&E(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[x++]=c[f++]}return new me(d,h,u)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=new N,Yd=new N,Kd=new Yt,Hn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Bl.subVectors(n,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Bl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kd.getNormalMatrix(t),i=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zd=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=zs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ss,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Hn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fi=new N,zl=new N,$r=new N,Jr=new N,$i=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zl.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=Jr.dot(this.direction),l=-Jr.dot($r),c=Jr.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(zl).addScaledVector($r,d),f}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=n.x-a.x,M=n.y-a.y,T=n.z-a.z,S=Math.abs(l),C=Math.abs(c),w=Math.abs(h),m,E,D,A,O,B,U,k,Y,j,H,tt;if(S>=C&&S>=w?(D=l,B=u,Y=x,tt=g,l>=0?(m=c,E=h,A=d,O=f,U=v,k=p,j=M,H=T):(m=h,E=c,A=f,O=d,U=p,k=v,j=T,H=M)):C>=w?(D=c,B=d,Y=v,tt=M,c>=0?(m=h,E=l,A=f,O=u,U=p,k=x,j=T,H=g):(m=l,E=h,A=u,O=f,U=x,k=p,j=g,H=T)):(D=h,B=f,Y=p,tt=T,h>=0?(m=l,E=c,A=u,O=d,U=x,k=v,j=g,H=M):(m=c,E=l,A=d,O=u,U=v,k=x,j=M,H=g)),D===0)return null;let W=m/D,rt=E/D,ht=1/D,wt=A-W*B,Kt=O-rt*B,et=U-W*Y,ut=k-rt*Y,z=j-W*tt,K=H-rt*tt,st=z*ut-K*et,At=wt*K-Kt*z,b=et*Kt-ut*wt;if(i){if(st<0||At<0||b<0)return null}else if((st<0||At<0||b<0)&&(st>0||At>0||b>0))return null;let Pt=st+At+b;if(Pt===0)return null;let Qt=ht*(st*B+At*Y+b*tt);return(Pt>0?Qt<0:Qt>0)?null:this.at(Qt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gh=new he,Ki=new $i,jr=new Ci,xh=new N,Qr=new N,ta=new N,ea=new N,vh=new N,_h=new N,yh=new N,na=new Ct,ia=new Ct,sa=new Ct,kl=new ue,ra=new ue,Mh=new N,aa=new N,Wt=class extends sn{constructor(t=new Pe,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ra.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(kl.fromBufferAttribute(a[c],e),o?ra.addScaledVector(kl,u):ra.addScaledVector(kl.sub(n),u))}n.add(ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(jr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(jr,xh)===null||Ki.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],g=a[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let w=o.getX(S),m=o.getX(S+1),E=o.getX(S+2);i=oa(this,g,t,n,c,h,u,w,m,E),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=x,g=v;p<g;p+=3){let M=o.getX(p),T=o.getX(p+1),S=o.getX(p+2);i=oa(this,a,t,n,c,h,u,M,T,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],g=a[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let w=S,m=S+1,E=S+2;i=oa(this,g,t,n,c,h,u,w,m,E),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=x,g=v;p<g;p+=3){let M=p,T=p+1,S=p+2;i=oa(this,a,t,n,c,h,u,M,T,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function $d(s,t,e,n,i,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ui,o),l===null)return null;aa.copy(o),aa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:s}}function oa(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Qr),s.getVertexAttribute("position",l,ta),s.getVertexAttribute("position",c,ea);let h=$d(s,t,e,n,Qr,ta,ea,Mh);if(h){let u=new N;Ns.getBarycoord(Mh,Qr,ta,ea,u),i&&(s.getVertexAttribute("uv",o,na),s.getVertexAttribute("uv",l,ia),s.getVertexAttribute("uv",c,sa),h.uv=new Ct().addScaledVector(na,u.x).addScaledVector(ia,u.y).addScaledVector(sa,u.z)),r&&(s.getVertexAttribute("uv1",o,na),s.getVertexAttribute("uv1",l,ia),s.getVertexAttribute("uv1",c,sa),h.uv1=new Ct().addScaledVector(na,u.x).addScaledVector(ia,u.y).addScaledVector(sa,u.z)),a&&(s.getVertexAttribute("normal",o,vh),s.getVertexAttribute("normal",l,_h),s.getVertexAttribute("normal",c,yh),h.normal=new N().addScaledVector(vh,u.x).addScaledVector(_h,u.y).addScaledVector(yh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Ns.getNormal(Qr,ta,ea,d.normal),h.face=d,h.barycoord=u}return h}var Oa=class extends He{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Ne,h=Ne,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class extends me{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zi=new Ci,Jd=new Ct(.5,.5),la=new N,si=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],v=r[9],p=r[10],g=r[11],M=r[12],T=r[13],S=r[14],C=r[15];if(i[0].setComponents(c-a,f-h,g-x,C-M).normalize(),i[1].setComponents(c+a,f+h,g+x,C+M).normalize(),i[2].setComponents(c+o,f+u,g+v,C+T).normalize(),i[3].setComponents(c-o,f-u,g-v,C-T).normalize(),n)i[4].setComponents(l,d,p,S).normalize(),i[5].setComponents(c-l,f-d,g-p,C-S).normalize();else if(i[4].setComponents(c-l,f-d,g-p,C-S).normalize(),e===Pn)i[5].setComponents(c+l,f+d,g+p,C+S).normalize();else if(e===Rs)i[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Jd.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(la.x=i.normal.x>0?t.max.x:t.min.x,la.y=i.normal.y>0?t.max.y:t.min.y,la.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sh=new he,Ba=class s{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new si),n[i].setFromProjectionMatrix(Sh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new si),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Us=class extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},za=new N,ka=new N,bh=new he,tr=new $i,ca=new Ci,Hl=new N,wh=new N,Ha=class extends sn{constructor(t=new Pe,e=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)za.fromBufferAttribute(e,i-1),ka.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=za.distanceTo(ka);t.setAttribute("lineDistance",new ve(n,1))}else Ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;bh.copy(i).invert(),tr.copy(t.ray).applyMatrix4(bh);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let v=f,p=x-1;v<p;v+=c){let g=h.getX(v),M=h.getX(v+1),T=ha(this,t,tr,l,g,M,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(x-1),p=h.getX(f),g=ha(this,t,tr,l,v,p,x-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=f,p=x-1;v<p;v+=c){let g=ha(this,t,tr,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=ha(this,t,tr,l,x-1,f,x-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ha(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(za.fromBufferAttribute(o,i),ka.fromBufferAttribute(o,r),e.distanceSqToSegment(za,ka,Hl,wh)>n)return;Hl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Hl);if(!(c<t.near||c>t.far))return{distance:c,point:wh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Eh=new N,Th=new N,Ji=class extends Ha{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Eh.fromBufferAttribute(e,i),Th.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Eh.distanceTo(Th);t.setAttribute("lineDistance",new ve(n,1))}else Ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ga=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ah=new he,Jl=new $i,ua=new Ci,da=new N,ji=class extends sn{constructor(t=new Pe,e=new Ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;Ah.copy(i).invert(),Jl.copy(t.ray).applyMatrix4(Ah);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,v=f;x<v;x++){let p=c.getX(x);da.fromBufferAttribute(u,p),Rh(da,p,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,v=f;x<v;x++)da.fromBufferAttribute(u,x),Rh(da,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rh(s,t,e,n,i,r,a){let o=Jl.distanceSqToPoint(s);if(o<e){let l=new N;Jl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var lr=class extends He{constructor(t=[],e=yi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cr=class extends He{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends He{constructor(t,e,n=Gn,i,r,a,o=Ne,l=Ne,c,h=Jn,u=1){if(h!==Jn&&h!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hr=class extends xi{constructor(t,e=Gn,n=yi,i,r,a=Ne,o=Ne,l,c=Jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ur=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class s extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function x(v,p,g,M,T,S,C,w,m,E,D){let A=S/m,O=C/E,B=S/2,U=C/2,k=w/2,Y=m+1,j=E+1,H=0,tt=0,W=new N;for(let rt=0;rt<j;rt++){let ht=rt*O-U;for(let wt=0;wt<Y;wt++){let Kt=wt*A-B;W[v]=Kt*M,W[p]=ht*T,W[g]=k,c.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[g]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(wt/m),u.push(1-rt/E),H+=1}}for(let rt=0;rt<E;rt++)for(let ht=0;ht<m;ht++){let wt=d+ht+Y*rt,Kt=d+ht+Y*(rt+1),et=d+(ht+1)+Y*(rt+1),ut=d+(ht+1)+Y*rt;l.push(wt,Kt,ut),l.push(Kt,et,ut),tt+=6}o.addGroup(f,tt,D),f+=tt,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qi=class s extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new Ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ts=class s extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,v=[],p=n/2,g=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function M(){let S=new N,C=new N,w=0,m=(e-t)/n;for(let E=0;E<=r;E++){let D=[],A=E/r,O=A*(e-t)+t;for(let B=0;B<=i;B++){let U=B/i,k=U*l+o,Y=Math.sin(k),j=Math.cos(k);C.x=O*Y,C.y=-A*n+p,C.z=O*j,u.push(C.x,C.y,C.z),S.set(Y,m,j).normalize(),d.push(S.x,S.y,S.z),f.push(U,1-A),D.push(x++)}v.push(D)}for(let E=0;E<i;E++)for(let D=0;D<r;D++){let A=v[D][E],O=v[D+1][E],B=v[D+1][E+1],U=v[D][E+1];(t>0||D!==0)&&(h.push(A,O,U),w+=3),(e>0||D!==r-1)&&(h.push(O,B,U),w+=3)}c.addGroup(g,w,0),g+=w}function T(S){let C=x,w=new Ct,m=new N,E=0,D=S===!0?t:e,A=S===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,p*A,0),d.push(0,A,0),f.push(.5,.5),x++;let O=x;for(let B=0;B<=i;B++){let k=B/i*l+o,Y=Math.cos(k),j=Math.sin(k);m.x=D*j,m.y=p*A,m.z=D*Y,u.push(m.x,m.y,m.z),d.push(0,A,0),w.x=Y*.5+.5,w.y=j*.5*A+.5,f.push(w.x,w.y),x++}for(let B=0;B<i;B++){let U=C+B,k=O+B;S===!0?h.push(k,k+1,U):h.push(k+1,k,U),E+=3}c.addGroup(g,E,S===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fa=new N,pa=new N,Gl=new N,ma=new Ns,dr=class extends Pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Sa*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:v,b:p,c:g}=ma;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ma.getNormal(Gl),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let T=(M+1)%3,S=u[M],C=u[T],w=ma[h[M]],m=ma[h[T]],E=`${S}_${C}`,D=`${C}_${S}`,A=d.get(D);A?(Gl.dot(A.normal)<=r&&(f.push(w.x,w.y,w.z),f.push(m.x,m.y,m.z)),d.set(D,null)):d.has(E)||d.set(E,{index0:c[M],index1:c[T],normal:Gl.clone()})}}for(let x of d.values())if(x){let{index0:v,index1:p}=x;fa.fromBufferAttribute(o,v),pa.fromBufferAttribute(o,p),f.push(fa.x,fa.y,fa.z),f.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new ve(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Ct:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],a=[],o=new N,l=new he;for(let f=0;f<=t;f++){let x=f/t;i[f]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ee(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ee(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Ln{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Va=class extends fr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Ch=new N,Ph=new N,Vl=new Cc,Wl=new Cc,Xl=new Cc,Fs=class extends Ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ph.subVectors(i[0],i[1]).add(i[0]),c=Ph);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ch.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ch),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),Vl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,v,p),Wl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,v,p),Xl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,v,p)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Vl.calc(l),Wl.calc(l),Xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ih(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function jd(s,t){let e=1-s;return e*e*t}function Qd(s,t){return 2*(1-s)*s*t}function tf(s,t){return s*s*t}function er(s,t,e,n){return jd(s,t)+Qd(s,e)+tf(s,n)}function ef(s,t){let e=1-s;return e*e*e*t}function nf(s,t){let e=1-s;return 3*e*e*s*t}function sf(s,t){return 3*(1-s)*s*s*t}function rf(s,t){return s*s*s*t}function nr(s,t,e,n,i){return ef(s,t)+nf(s,e)+sf(s,n)+rf(s,i)}var Wa=class extends Ln{constructor(t=new Ct,e=new Ct,n=new Ct,i=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,i.x,r.x,a.x,o.x),nr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xa=class extends Ln{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(t,i.x,r.x,a.x,o.x),nr(t,i.y,r.y,a.y,o.y),nr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Ln{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Ln{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends Ln{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(er(t,i.x,r.x,a.x),er(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pr=class extends Ln{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(er(t,i.x,r.x,a.x),er(t,i.y,r.y,a.y),er(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ih(o,l.x,c.x,h.x,u.x),Ih(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ct().fromArray(i))}return this}},af=Object.freeze({__proto__:null,ArcCurve:Va,CatmullRomCurve3:Fs,CubicBezierCurve:Wa,CubicBezierCurve3:Xa,EllipseCurve:fr,LineCurve:qa,LineCurve3:Ya,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:pr,SplineCurve:Za});var fn=class s extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],v=[],p=[];for(let g=0;g<h;g++){let M=g*d-a;for(let T=0;T<c;T++){let S=T*u-r;x.push(S,-M,0),v.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let T=M+c*g,S=M+c*(g+1),C=M+1+c*(g+1),w=M+1+c*g;f.push(T,S,w),f.push(S,C,w)}this.setIndex(f),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},mr=class s extends Pe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new N,x=new Ct;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<i;v++){let p=v*(n+1);for(let g=0;g<n;g++){let M=g+p,T=M,S=M+n+1,C=M+n+2,w=M+1;o.push(T,S,w),o.push(S,C,w)}}this.setIndex(o),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pi=class s extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],x=[],v=[],p=[];for(let g=0;g<=n;g++){let M=[],T=g/n,S=a+T*o,C=t*Math.cos(S),w=Math.sqrt(t*t-C*C),m=0;g===0&&a===0?m=.5/e:g===n&&l===Math.PI&&(m=-.5/e);for(let E=0;E<=e;E++){let D=E/e,A=i+D*r;u.x=-w*Math.cos(A),u.y=C,u.z=w*Math.sin(A),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(D+m,1-T),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let T=h[g][M+1],S=h[g][M],C=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&f.push(T,S,w),(g!==n-1||l<Math.PI)&&f.push(S,C,w)}this.setIndex(f),this.setAttribute("position",new ve(x,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gr=class s extends Pe{constructor(t=new pr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ct,h=new N,u=[],d=[],f=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function v(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),M(),g()}function p(T){h=t.getPointAt(T/e,h);let S=a.normals[T],C=a.binormals[T];for(let w=0;w<=i;w++){let m=w/i*Math.PI*2,E=Math.sin(m),D=-Math.cos(m);l.x=D*S.x+E*C.x,l.y=D*S.y+E*C.y,l.z=D*S.z+E*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=e;T++)for(let S=1;S<=i;S++){let C=(i+1)*(T-1)+(S-1),w=(i+1)*T+(S-1),m=(i+1)*T+S,E=(i+1)*(T-1)+S;x.push(C,w,E),x.push(w,m,E)}}function M(){for(let T=0;T<=e;T++)for(let S=0;S<=i;S++)c.x=T/e,c.y=S/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new af[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Lh(i))i.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Lh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function mn(s){let t={};for(let e=0;e<s.length;e++){let n=os(s[e]);for(let i in n)t[i]=n[i]}return t}function Lh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function of(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Pc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var wu={clone:os,merge:mn},lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lf,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ct().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new he().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends Jt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xr=class extends Ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){In('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ja=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ga(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Li=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Li{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,o=2*e-n;break;case $l:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:a=t,l=2*n-e;break;case $l:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),v=x*x,p=v*x,g=-d*p+2*d*v-d*x,M=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*x+1,T=(-1-f)*p+(1.5+f)*v+.5*x,S=f*p-f*v;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+M*a[c+C]+T*a[l+C]+S*a[u+C];return r}},to=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},eo=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},no=class extends Li{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(i-e),v=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let v=a[c+x],p=a[l+x],g=f*d+x*2,M=u[g],T=u[g+1],S=t*d+x*2,C=h[S],w=h[S+1],m=uf(n,e,M,C,i);r[x]=Eu(m,v,T,w,p)}return r}};function Eu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function hf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function uf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Eu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=hf(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ga(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new no(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ir:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case ya:e=this.InterpolantFactoryMethodSmooth;break;case Yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return ya;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ga(this.settings)&&(Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ga(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Cd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ya,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let v=e[u+x];if(v!==e[d+x]||v!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ga(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Dh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Nh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=La;var Di=class extends Tn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ir;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};io.prototype.ValueTypeName="color";var so=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="number";var ro=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Tn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ir;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};ao.prototype.ValueTypeName="vector";var ba={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Uh(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Uh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Uh(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var oo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tu=new oo,_r=class{constructor(t){this.manager=t!==void 0?t:Tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=new WeakMap,es=class extends _r{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ba.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=bs.get(a);u===void 0&&(u=[],bs.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=Cs("img");function l(){h(),e&&e(this);let u=bs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}bs.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),ba.remove(`image:${t}`);let d=bs.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}bs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ba.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var lo=class extends sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var ql=new he,Fh=new N,Oh=new N,co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new si,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),Oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xa=new N,va=new Qn,Zn=new N,yr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xa,va,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xa,va,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Zn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ti=new N,Bh=new Ct,zh=new Ct,_n=class extends yr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Bh,zh),e.subVectors(zh,Bh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vi=class extends yr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jl=class extends co{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new jl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _i=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ws=-90,Es=1,Os=class extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(ws,Es,t,e);i.layers=this.layers,this.add(i);let r=new _n(ws,Es,t,e);r.layers=this.layers,this.add(r);let a=new _n(ws,Es,t,e);a.layers=this.layers,this.add(a);let o=new _n(ws,Es,t,e);o.layers=this.layers,this.add(o);let l=new _n(ws,Es,t,e);l.layers=this.layers,this.add(l);let c=new _n(ws,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ho=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",df=new RegExp("["+Ic+"]","g"),Lc="[^"+Ic+"]",ff="[^"+Ic.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",Lc),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),vf=new RegExp("^"+pf+mf+gf+xf+"$"),_f=["material","materials","bones","map"],_a=["__proto__","constructor","prototype"],Ql=class{constructor(t,e,n){let i=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(df,"")}static parseTrackName(t){let e=vf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(_a.includes(n)||_a.includes(e.objectIndex)||_a.includes(i)||_a.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Ql;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);var kh=new he,Sr=class{constructor(t,e,n=0,i=1/0){this.ray=new $i(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Gt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kh),this}intersectObject(t,e=!0,n=[]){return tc(t,this,n,e),n.sort(Hh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)tc(t[i],this,n,e);return n.sort(Hh),n}};function Hh(s,t){return s.distance-t.distance}function tc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)tc(r[a],t,e,!0)}}var Bc=class Bc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Bc.prototype.isMatrix2=!0;var ec=Bc;function Dc(s,t,e,n){let i=yf(n);switch(e){case yc:return s*t;case Sc:return s*t/i.components*i.byteLength;case xo:return s*t/i.components*i.byteLength;case Oi:return s*t*2/i.components*i.byteLength;case vo:return s*t*2/i.components*i.byteLength;case Mc:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case _o:return s*t*4/i.components*i.byteLength;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mo:case bo:return Math.max(s,16)*Math.max(t,8)/4;case yo:case So:return Math.max(s,8)*Math.max(t,8)/2;case wo:case Eo:case Ao:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case To:case Pr:case Co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Yo:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ir:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(s){switch(s){case Sn:case gc:return{byteLength:1,components:1};case Gs:case xc:case pn:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Gn:case po:case Dn:return{byteLength:4,components:1};case vc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ku(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Sf(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=s.HALF_FLOAT;else if(h instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let x=1;x<d.length;x++){let v=d[f],p=d[x];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,v=d.length;x<v;x++){let p=d[x];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qf=`#define PI 3.141592653589793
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
} // validated`,Yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,pp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,om=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Em=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,Zm=`#define TOON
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
}`,$m=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:bf,alphahash_pars_fragment:wf,alphamap_fragment:Ef,alphamap_pars_fragment:Tf,alphatest_fragment:Af,alphatest_pars_fragment:Rf,aomap_fragment:Cf,aomap_pars_fragment:Pf,batching_pars_vertex:If,batching_vertex:Lf,begin_vertex:Df,beginnormal_vertex:Nf,bsdfs:Uf,iridescence_fragment:Ff,bumpmap_pars_fragment:Of,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:Hf,color_fragment:Gf,color_pars_fragment:Vf,color_pars_vertex:Wf,color_vertex:Xf,common:qf,defaultnormal_vertex:Yf,displacementmap_pars_vertex:Kf,displacementmap_vertex:Zf,emissivemap_fragment:$f,emissivemap_pars_fragment:Jf,colorspace_fragment:jf,colorspace_pars_fragment:Qf,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:dp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:vp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,lightprobes_pars_fragment:wp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Rp,map_fragment:Cp,map_pars_fragment:Pp,map_particle_fragment:Ip,map_particle_pars_fragment:Lp,metalnessmap_fragment:Dp,metalnessmap_pars_fragment:Np,morphinstance_vertex:Up,morphcolor_vertex:Fp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:zp,normal_fragment_begin:kp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:qp,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:Zp,opaque_fragment:$p,packing:Jp,premultiplied_alpha_fragment:jp,project_vertex:Qp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:am,shadowmask_pars_fragment:om,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:xm,uv_pars_fragment:vm,uv_pars_vertex:_m,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Em,cube_vert:Tm,cube_frag:Am,depth_vert:Rm,depth_frag:Cm,distance_vert:Pm,distance_frag:Im,equirect_vert:Lm,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:Um,meshbasic_vert:Fm,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:km,meshmatcap_frag:Hm,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:qm,meshphysical_frag:Ym,meshtoon_vert:Km,meshtoon_frag:Zm,points_vert:$m,points_frag:Jm,shadow_vert:jm,shadow_frag:Qm,sprite_vert:tg,sprite_frag:eg},Fr=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new lr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yn(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:ns});r.uniforms.tEquirect.value=e;let a=new Wt(i,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=nn),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Wt(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===yi||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Au(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(s,t,e){return new Fr(s,{minFilter:rs,generateMipmaps:t,type:pn,colorSpace:mi,depthBuffer:e})}function Ws(s,t,e){return new Jt({name:s,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Xe,blending:ns,depthTest:!1,depthWrite:!1})}function Au(s){return Ws(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(s){return Ws(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ng=256,Cu=256,ig=512,Hc=class{constructor(t){this._cubeMapGenerator=new tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Jo(6/r),16),ng),o=Math.min(2*a,Cu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=nn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=sg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===yi||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(i),Cu),ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function sg(){return Ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Et={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},li={basic:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:mn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:mn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:mn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Rt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:mn([Et.points,Et.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:mn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:mn([Et.common,Et.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:mn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:mn([Et.sprite,Et.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:mn([Et.common,Et.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:mn([Et.lights,Et.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};li.physical={uniforms:mn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var jo={r:0,b:0,g:0},rg=new he,Zu=new Yt;Zu.set(-1,0,0,0,1,0,0,0,1);function ag(s,t,e,n,i,r){let a=new Rt(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function v(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let m=w.mapping;(m===yi||m===Fi||m===wr||m===Er)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(C):w=t.get(w)}return w}function p(C){let w=C.background,m=f.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(C,m));let E=C.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==E){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new Hc(s)),m.renderTarget=x.fromTexture(w,E,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function g(C){let w=!1,m=v(C);m===null?T(a,o):m&&m.isColor&&(T(m,1),w=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(C,w){let m=v(w);m&&m.isCubeTexture?(c===void 0&&(c=new Wt(new yn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:os(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zu),c.material.toneMapped=oe.getTransfer(m.colorSpace)!==xe,(h!==m||u!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Wt(new fn(2,2),new Jt({name:"BackgroundMaterial",uniforms:os(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=oe.getTransfer(m.colorSpace)!==xe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,w){C.getRGB(jo,Pc(s)),e.buffers.color.setClear(jo.r,jo.g,jo.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,T(a,o)},render:g,addToRenderList:M,dispose:S}}function og(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(O,B,U,k,Y){let j=!1,H=u(O,k,U,B);r!==H&&(r=H,c(r.object)),j=f(O,k,U,Y),j&&x(O,k,U,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(O,B,U,k),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(O){return s.bindVertexArray(O)}function h(O){return s.deleteVertexArray(O)}function u(O,B,U,k){let Y=k.wireframe===!0,j=n[B.id];j===void 0&&(j={},n[B.id]=j);let H=O.isInstancedMesh===!0?O.id:0,tt=j[H];tt===void 0&&(tt={},j[H]=tt);let W=tt[U.id];W===void 0&&(W={},tt[U.id]=W);let rt=W[Y];return rt===void 0&&(rt=d(l()),W[Y]=rt),rt}function d(O){let B=[],U=[],k=[];for(let Y=0;Y<e;Y++)B[Y]=0,U[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:k,object:O,attributes:{},index:null}}function f(O,B,U,k){let Y=r.attributes,j=B.attributes,H=0,tt=U.getAttributes();for(let W in tt)if(tt[W].location>=0){let ht=Y[W],wt=j[W];if(wt===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(wt=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(wt=O.instanceColor)),ht===void 0||ht.attribute!==wt||wt&&ht.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function x(O,B,U,k){let Y={},j=B.attributes,H=0,tt=U.getAttributes();for(let W in tt)if(tt[W].location>=0){let ht=j[W];ht===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(ht=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(ht=O.instanceColor));let wt={};wt.attribute=ht,ht&&ht.data&&(wt.data=ht.data),Y[W]=wt,H++}r.attributes=Y,r.attributesNum=H,r.index=k}function v(){let O=r.newAttributes;for(let B=0,U=O.length;B<U;B++)O[B]=0}function p(O){g(O,0)}function g(O,B){let U=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;U[O]=1,k[O]===0&&(s.enableVertexAttribArray(O),k[O]=1),Y[O]!==B&&(s.vertexAttribDivisor(O,B),Y[O]=B)}function M(){let O=r.newAttributes,B=r.enabledAttributes;for(let U=0,k=B.length;U<k;U++)B[U]!==O[U]&&(s.disableVertexAttribArray(U),B[U]=0)}function T(O,B,U,k,Y,j,H){H===!0?s.vertexAttribIPointer(O,B,U,Y,j):s.vertexAttribPointer(O,B,U,k,Y,j)}function S(O,B,U,k){v();let Y=k.attributes,j=U.getAttributes(),H=B.defaultAttributeValues;for(let tt in j){let W=j[tt];if(W.location>=0){let rt=Y[tt];if(rt===void 0&&(tt==="instanceMatrix"&&O.instanceMatrix&&(rt=O.instanceMatrix),tt==="instanceColor"&&O.instanceColor&&(rt=O.instanceColor)),rt!==void 0){let ht=rt.normalized,wt=rt.itemSize,Kt=t.get(rt);if(Kt===void 0)continue;let et=Kt.buffer,ut=Kt.type,z=Kt.bytesPerElement,K=ut===s.INT||ut===s.UNSIGNED_INT||rt.gpuType===po;if(rt.isInterleavedBufferAttribute){let st=rt.data,At=st.isInterleavedBuffer===!0?st.stride:st.itemSize,b=rt.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)g(W.location+Pt,st.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Pt=0;Pt<W.locationSize;Pt++)T(W.location+Pt,wt/W.locationSize,ut,ht,At*z,(b+wt/W.locationSize*Pt)*z,K)}else{if(rt.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)g(W.location+st,rt.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let st=0;st<W.locationSize;st++)p(W.location+st);s.bindBuffer(s.ARRAY_BUFFER,et);for(let st=0;st<W.locationSize;st++)T(W.location+st,wt/W.locationSize,ut,ht,wt*z,wt/W.locationSize*st*z,K)}}else if(H!==void 0){let ht=H[tt];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(W.location,ht);break;case 3:s.vertexAttrib3fv(W.location,ht);break;case 4:s.vertexAttrib4fv(W.location,ht);break;default:s.vertexAttrib1fv(W.location,ht)}}}}M()}function C(){D();for(let O in n){let B=n[O];for(let U in B){let k=B[U];for(let Y in k){let j=k[Y];for(let H in j)h(j[H].object),delete j[H];delete k[Y]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let B=n[O.id];for(let U in B){let k=B[U];for(let Y in k){let j=k[Y];for(let H in j)h(j[H].object),delete j[H];delete k[Y]}}delete n[O.id]}function m(O){for(let B in n){let U=n[B];for(let k in U){let Y=U[k];if(Y[O.id]===void 0)continue;let j=Y[O.id];for(let H in j)h(j[H].object),delete j[H];delete Y[O.id]}}}function E(O){for(let B in n){let U=n[B],k=O.isInstancedMesh===!0?O.id:0,Y=U[k];if(Y!==void 0){for(let j in Y){let H=Y[j];for(let tt in H)h(H[tt].object),delete H[tt];delete Y[j]}delete U[k],Object.keys(U).length===0&&delete n[B]}}}function D(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function lg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function cg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==Vn&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Sn&&m!==Dn&&!E&&n.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:C,samples:w}}function hg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Hn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||x===null||x.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,T=M*4,S=g.clippingState||null;l.value=S,S=h(x,d,T,f);for(let C=0;C!==T;++C)S[C]=e[C];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,x!==!0||p===null){let g=f+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,S=f;T!==v;++T,S+=4)a.copy(u[T]).applyMatrix4(M,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Pu=256,ug=3,dg=20,$u=256,Ju=16,fg=3,pg=new N,mg=new Rt,Bi=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=pg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(mg));let p=new Os(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pu,Jo(t))}_fromTexture(t,e){t.mapping===yi||t.mapping===Fi?this._setSize(t.image.length===0?Pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=el(t,!1,!1),n=Math.log2(t)-ug;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gg(),this._integrationMaterial=xg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ju);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-fg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($u*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=vg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function gg(){return Ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$u}u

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
	`)}function xg(){return Ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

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
	`)}function vg(){return Ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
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
	`)}function _g(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===wr||f===Er)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new Fr(x.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===wr||f===Er,v=f===yi||f===Fi;if(x||v){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Bi(s)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return x&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Bi(s)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===wr?d.mapping=yi:f===Er&&(d.mapping=Fi),d}function l(d){let f=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function yg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&In("WebGLRenderer: "+n+" extension not supported."),i}}}function Mg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete i[x.id],a.unregister(x);let v=r.get(x);v&&(t.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(x){let v=x.attributes;for(let p in v)t.update(v[p],s.ARRAY_BUFFER)}function u(x){let v=x.index,p=x.attributes.position,g=0;if(p===void 0)return;let M=v!==null?v.count:p.count-1,T=p.count>=65535?or:ar,S=new T(Math.ceil(M/3)*6,1),C=S.array;if(v!==null){let m=v.array;g=v.version;for(let E=0,D=0;E<M;E+=3){let A=m[E+0],O=m[E+1],B=m[E+2];C[D++]=A,C[D++]=O,C[D++]=O,C[D++]=B,C[D++]=B,C[D++]=A}}else{g=p.version;for(let m=0,E=0;m<M;m+=3){let D=m+0,A=m+1,O=m+2;C[E++]=D,C[E++]=A,C[E++]=A,C[E++]=O,C[E++]=O,C[E++]=D}}S.version=g;let w=r.get(x);w&&t.remove(w),r.set(x,S)}function d(x){let v=r.get(x);if(v){let p=x.index;p!==null&&v.version<p.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in i){let v=i[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Sg(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function wg(s,t,e){let n=new WeakMap,i=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let S=o.attributes.position.count*T,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*C*4*u),m=new rr(w,S,C,u);m.type=Dn,m.needsUpdate=!0;let E=T*4;for(let A=0;A<u;A++){let O=p[A],B=g[A],U=M[A],k=S*C*4*A;for(let Y=0;Y<O.count;Y++){let j=Y*E;f===!0&&(i.fromBufferAttribute(O,Y),w[k+j+0]=i.x,w[k+j+1]=i.y,w[k+j+2]=i.z,w[k+j+3]=0),x===!0&&(i.fromBufferAttribute(B,Y),w[k+j+4]=i.x,w[k+j+5]=i.y,w[k+j+6]=i.z,w[k+j+7]=0),v===!0&&(i.fromBufferAttribute(U,Y),w[k+j+8]=i.x,w[k+j+9]=i.y,w[k+j+10]=i.z,w[k+j+11]=U.itemSize===4?i.w:1)}}d={count:u,texture:m,size:new Ct(S,C)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Eg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Tg={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[hc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function Ag(s,t,e,n,i,r){let a=new je(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pe;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let u=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Wt(h,u),f=new vi(-1,1,1,-1,0,1),x=null,v=null,p=!1,g,M=null,T=[],S=!1,C=performance.now();this.setSize=function(w,m){a.setSize(w,m),o!==null&&o.setSize(w,m),l!==null&&l.setSize(w,m);for(let E=0;E<T.length;E++){let D=T[E];D.setSize&&D.setSize(w,m)}},this.setEffects=function(w){T=w,S=T.length>0&&T[0].isRenderPass===!0;let m=a.width,E=a.height;T.length>0&&o===null&&(o=new je(m,E,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new je(m,E,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&T.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new xi(m,E),r===!0&&(c.format=ai,c.type=as)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<T.length;A++){let O=T[A];O.setSize&&O.setSize(m,E),D&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,m){if(p||w.toneMapping===ri&&T.length===0)return!1;if(M=m,m!==null){let E=m.width,D=m.height;(a.width!==E||a.height!==D)&&this.setSize(E,D)}return S===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=ri,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=g,p=!0;let m=performance.now(),E=(m-C)/1e3;C=m;let D=a,A=o;for(let O=0;O<T.length;O++){let B=T[O];B.enabled!==!1&&(B.render(w,A,D,E),B.needsSwap!==!1&&(D=A,A=A===o?l:o))}if(x!==w.outputColorSpace||v!==w.toneMapping){x=w.outputColorSpace,v=w.toneMapping,u.defines={},oe.getTransfer(x)===xe&&(u.defines.SRGB_TRANSFER="");let O=Tg[v];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(M),w.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ju=new He,Qu=new xi(1,1),td=new hr(1),ed=new rr,nd=new Fa,id=new lr,Iu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function Xs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Iu[i];if(r===void 0&&(r=new Float32Array(i),Iu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function il(s,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Rg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),Ye(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),Ye(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),Ye(e,t)}}function Lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Uu.set(n),s.uniformMatrix2fv(this.addr,!1,Uu),Ye(e,n)}}function Dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Nu.set(n),s.uniformMatrix3fv(this.addr,!1,Nu),Ye(e,n)}}function Ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Du.set(n),s.uniformMatrix4fv(this.addr,!1,Du),Ye(e,n)}}function Ug(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),Ye(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),Ye(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),Ye(e,t)}}function zg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),Ye(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),Ye(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),Ye(e,t)}}function sl(s){return s.version===0&&(s.compareFunction=Ec,s.needsUpdate=!0),s}function Vg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=sl(Qu):r=ju,e.setTexture2D(t||r,i)}function Wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nd,i)}function Xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sl(td):r=id,e.setTextureCube(t||r,i)}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ed,i)}function Yg(s){switch(s){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Ig;case 35674:return Lg;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}function Kg(s,t){s.uniform1fv(this.addr,t)}function Zg(s,t){let e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function $g(s,t){let e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function Jg(s,t){let e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function jg(s,t){let e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Qg(s,t){let e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function t0(s,t){let e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function e0(s,t){s.uniform1iv(this.addr,t)}function n0(s,t){s.uniform2iv(this.addr,t)}function i0(s,t){s.uniform3iv(this.addr,t)}function s0(s,t){s.uniform4iv(this.addr,t)}function r0(s,t){s.uniform1uiv(this.addr,t)}function a0(s,t){s.uniform2uiv(this.addr,t)}function o0(s,t){s.uniform3uiv(this.addr,t)}function l0(s,t){s.uniform4uiv(this.addr,t)}function c0(s,t,e){let n=this.cache,i=t.length,r=il(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=sl(Qu):a=ju;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function h0(s,t,e){let n=this.cache,i=t.length,r=il(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||nd,r[a])}function u0(s,t,e){let n=this.cache,i=t.length,r=il(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=sl(td):a=id;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function d0(s,t,e){let n=this.cache,i=t.length,r=il(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ed,r[a])}function f0(s){switch(s){case 5126:return Kg;case 35664:return Zg;case 35665:return $g;case 35666:return Jg;case 35674:return jg;case 35675:return Qg;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return a0;case 36295:return o0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return h0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return d0}}var Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yg(e.type)}},Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}},Wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Fu(s,t){s.seq.push(t),s.map[t.id]=t}function p0(s,t,e){let n=s.name,i=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),a=zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Fu(e,c===void 0?new Gc(o,s,t):new Vc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Wc(o),Fu(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);p0(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ou(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var m0=37297,g0=0;function x0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bu=new Yt;function v0(s){oe._getMatrix(Bu,oe.workingColorSpace,s);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case sr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+x0(s.getShaderSource(t),o)}else return r}function _0(s,t){let e=v0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y0={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[hc]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[uc]:"Custom"};function M0(s,t){let e=y0[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new N;function S0(){oe.getLuminanceCoefficients(Qo);let s=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function w0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ur(s){return s!==""}function ku(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(s){return s.replace(T0,A0)}function A0(s,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xc(e)}var R0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(s){return s.replace(R0,C0)}function C0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var P0={[br]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function I0(s){return P0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L0={[Fi]:"ENVMAP_MODE_REFRACTION"};function D0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":L0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var N0={[ac]:"ENVMAP_BLENDING_MULTIPLY",[ou]:"ENVMAP_BLENDING_MIX",[lu]:"ENVMAP_BLENDING_ADD"};function U0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":N0[s.combine]||"ENVMAP_BLENDING_NONE"}function F0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=I0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=D0(e),u=U0(e),d=b0(e),f=w0(r),x=i.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ur).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(v=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?te.tonemapping_pars_fragment:"",e.toneMapping!==ri?M0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),S0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),a=Xc(a),a=ku(a,e),a=Hu(a,e),o=Xc(o),o=ku(o,e),o=Hu(o,e),a=Gu(a),o=Gu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+v+a,T=g+p+o,S=Ou(i,i.VERTEX_SHADER,M),C=Ou(i,i.FRAGMENT_SHADER,T);i.attachShader(x,S),i.attachShader(x,C),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(A){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(S)||"",U=i.getShaderInfoLog(C)||"",k=O.trim(),Y=B.trim(),j=U.trim(),H=!0,tt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,C);else{let W=zu(i,S,"vertex"),rt=zu(i,C,"fragment");Gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+W+`
`+rt)}else k!==""?Ht("WebGLProgram: Program Info Log:",k):(Y===""||j==="")&&(tt=!1);tt&&(A.diagnostics={runnable:H,programLog:k,vertexShader:{log:Y,prefix:v},fragmentShader:{log:j,prefix:p}})}i.deleteShader(S),i.deleteShader(C),m=new Vs(i,x),E=E0(i,x)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(x,m0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=C,this}var O0=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=O0++,this.code=t,this.usedTimes=0}};function B0(s){return s===Oi||s===Pr||s===Ir}function z0(s,t,e,n,i,r){let a=new Ls,o=new qc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,E,D,A,O,B){let U=A.fog,k=O.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||Y,j),tt=d[m.type],W=n.precision;m.precision!==null&&(W=n.getMaxPrecision(m.precision),W!==m.precision&&Ht("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ht=rt!==void 0?rt.length:0,wt=0;k.morphAttributes.position!==void 0&&(wt=1),k.morphAttributes.normal!==void 0&&(wt=2),k.morphAttributes.color!==void 0&&(wt=3);let Kt,et,ut,z;if(tt){let bt=li[tt];Kt=bt.vertexShader,et=bt.fragmentShader}else{Kt=m.vertexShader,et=m.fragmentShader;let bt=o.getVertexShaderStage(m),qt=o.getFragmentShaderStage(m);o.update(m,bt,qt),ut=bt.id,z=qt.id}let K=s.getRenderTarget(),st=s.state.buffers.depth.getReversed(),At=O.isInstancedMesh===!0,b=O.isBatchedMesh===!0,Pt=!!m.map,Qt=!!m.matcap,le=!!H,$t=le&&H.isPMREMTexture===!0,Se=!!m.aoMap,_e=!!m.lightMap,Qe=!!m.bumpMap&&m.wireframe===!1,Ee=!!m.normalMap,on=!!m.displacementMap,ge=!!m.emissiveMap,tn=!!m.metalnessMap,en=!!m.roughnessMap,ln=m.anisotropy>0,F=m.clearcoat>0,ze=m.diffuseRoughness>0,de=m.dispersion>0,Me=m.retroreflectivity>0,xt=m.iridescence>0,Le=m.sheen>0,Ot=m.transmission>0,kt=ln&&!!m.anisotropyMap,R=F&&!!m.clearcoatMap,y=F&&!!m.clearcoatNormalMap,X=F&&!!m.clearcoatRoughnessMap,at=ze&&!!m.diffuseRoughnessMap,it=xt&&!!m.iridescenceMap,ft=xt&&!!m.iridescenceThicknessMap,vt=Le&&!!m.sheenColorMap,Q=Le&&!!m.sheenRoughnessMap,nt=!!m.specularMap,mt=!!m.specularColorMap,dt=!!m.specularIntensityMap,I=Ot&&!!m.transmissionMap,$=Ot&&!!m.thicknessMap,ot=!!m.gradientMap,ct=!!m.alphaMap,gt=m.alphaTest>0,Mt=!!m.alphaHash,Bt=!!m.extensions,lt=ri;m.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(lt=s.toneMapping);let Xt=$t?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,It={shaderID:tt,shaderType:m.type,shaderName:m.name,vertexShader:Kt,fragmentShader:et,defines:m.defines,customVertexShaderID:ut,customFragmentShaderID:z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:b,batchingColor:b&&O._colorsTexture!==null,instancing:At,instancingColor:At&&O.instanceColor!==null,instancingMorph:At&&O.morphTexture!==null,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Pt,matcap:Qt,envMap:le,envMapMode:le&&H.mapping,envMapPMREM:$t,envMapMaxLod:$t?Xt.length-1:null,envMapSize:$t?Xt[0].width:null,aoMap:Se,lightMap:_e,bumpMap:Qe,normalMap:Ee,displacementMap:on,emissiveMap:ge,normalMapObjectSpace:Ee&&m.normalMapType===uu,normalMapTangentSpace:Ee&&m.normalMapType===$o,packedNormalMap:Ee&&m.normalMapType===$o&&B0(m.normalMap.format),metalnessMap:tn,roughnessMap:en,anisotropy:ln,anisotropyMap:kt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:ze,diffuseRoughnessMap:at,dispersion:de,retroreflection:Me,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:Le,sheenColorMap:vt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:mt,specularIntensityMap:dt,transmission:Ot,transmissionMap:I,thicknessMap:$,gradientMap:ot,opaque:m.transparent===!1&&m.blending===zs&&m.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:Mt,combine:m.combine,mapUv:Pt&&f(m.map.channel),aoMapUv:Se&&f(m.aoMap.channel),lightMapUv:_e&&f(m.lightMap.channel),bumpMapUv:Qe&&f(m.bumpMap.channel),normalMapUv:Ee&&f(m.normalMap.channel),displacementMapUv:on&&f(m.displacementMap.channel),emissiveMapUv:ge&&f(m.emissiveMap.channel),metalnessMapUv:tn&&f(m.metalnessMap.channel),roughnessMapUv:en&&f(m.roughnessMap.channel),anisotropyMapUv:kt&&f(m.anisotropyMap.channel),clearcoatMapUv:R&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(m.sheenRoughnessMap.channel),specularMapUv:nt&&f(m.specularMap.channel),specularColorMapUv:mt&&f(m.specularColorMap.channel),specularIntensityMapUv:dt&&f(m.specularIntensityMap.channel),transmissionMapUv:I&&f(m.transmissionMap.channel),thicknessMapUv:$&&f(m.thicknessMap.channel),alphaMapUv:ct&&f(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ee||ln),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Pt||ct),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&Ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:wt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Pt&&m.map.isVideoTexture===!0&&oe.getTransfer(m.map.colorSpace)===xe,decodeVideoTextureEmissive:ge&&m.emissiveMap.isVideoTexture===!0&&oe.getTransfer(m.emissiveMap.colorSpace)===xe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Be,flipSided:m.side===Xe,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Bt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&m.extensions.multiDraw===!0||b)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)E.push(D),E.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(p(E,m),g(E,m)),E.push(m.customProgramCacheKey),E.join()}function p(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function g(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let E=d[m.type],D;if(E){let A=li[E];D=wu.clone(A.uniforms)}else D=m.uniforms;return D}function T(m,E){let D=h.get(E);return D!==void 0?++D.usedTimes:(D=new F0(s,E,m,i),c.push(D),h.set(E,D)),D}function S(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:w}}function k0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function H0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Wu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,v,p,g){let M=s[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},s[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=x,M.materialVariant=a(d),M.groupOrder=v,M.renderOrder=d.renderOrder,M.z=p,M.group=g),t++,M}function l(d,f,x,v,p,g,M){M.reversedDepth===!0&&(p=-p);let T=o(d,f,x,v,p,g);x.transmission>0?n.push(T):x.transparent===!0?i.push(T):e.push(T)}function c(d,f,x,v,p,g){let M=o(d,f,x,v,p,g);x.transmission>0?n.unshift(M):x.transparent===!0?i.unshift(M):e.unshift(M)}function h(d,f){e.length>1&&e.sort(d||H0),n.length>1&&n.sort(f||Wu),i.length>1&&i.sort(f||Wu)}function u(){for(let d=t,f=s.length;d<f;d++){let x=s[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function G0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Xu,s.set(n,[a])):i>=r.length?(a=new Xu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function V0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Rt};break;case"SpotLight":e={position:new N,direction:new N,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function W0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var X0=0;function q0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Y0(s){let t=new V0,e=W0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new he,a=new he;function o(c){let h=0,u=0,d=0,f=0,x=0,v=0,p=0,g=0,M=0,T=0,S=0,C=0,w=0,m=0,E=0,D=0;c.sort(q0);for(let O=0,B=c.length;O<B;O++){let U=c[O],k=U.color,Y=U.intensity,j=U.distance,H=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Oi?H=U.shadow.map.texture:H=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=k.r*Y,u+=k.g*Y,d+=k.b*Y;else if(U.isSunLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,rt=e.get(U);rt.shadowIntensity=W.intensity,rt.shadowBias=W.bias,rt.shadowNormalBias=W.normalBias,rt.shadowRadius=W.radius,rt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=rt,n.sunShadowMap[x]=H;let ht=W.getViewportCount();for(let wt=0;wt<ht;wt++)n.sunShadowMatrix[v+wt]=W.getMatrix(wt),n.sunShadowCascade[v+wt]=W._cascadeData[wt];v+=ht,x++}n.sun[f]=tt,f++}else if(U.isDirectionalLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let W=U.shadow,rt=e.get(U);rt.shadowIntensity=W.intensity,rt.shadowBias=W.bias,rt.shadowNormalBias=W.normalBias,rt.shadowRadius=W.radius,rt.shadowMapSize=W.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=U.shadow.matrix,C++}n.directional[p]=tt,p++}else if(U.isSpotLight){let tt=t.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(k).multiplyScalar(Y),tt.distance=j,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,n.spot[M]=tt;let W=U.shadow;if(U.map&&(n.spotLightMap[E]=U.map,E++,W.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[M]=W.matrix,U.castShadow){let rt=e.get(U);rt.shadowIntensity=W.intensity,rt.shadowBias=W.bias,rt.shadowNormalBias=W.normalBias,rt.shadowRadius=W.radius,rt.shadowMapSize=W.mapSize,n.spotShadow[M]=rt,n.spotShadowMap[M]=H,m++}M++}else if(U.isRectAreaLight){let tt=t.get(U);tt.color.copy(k).multiplyScalar(Y),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=tt,T++}else if(U.isPointLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let W=U.shadow,rt=e.get(U);rt.shadowIntensity=W.intensity,rt.shadowBias=W.bias,rt.shadowNormalBias=W.normalBias,rt.shadowRadius=W.radius,rt.shadowMapSize=W.mapSize,rt.shadowCameraNear=W.camera.near,rt.shadowCameraFar=W.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=U.shadow.matrix,w++}n.point[g]=tt,g++}else if(U.isHemisphereLight){let tt=t.get(U);tt.skyColor.copy(U.color).multiplyScalar(Y),tt.groundColor.copy(U.groundColor).multiplyScalar(Y),n.hemi[S]=tt,S++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==M||A.rectAreaLength!==T||A.hemiLength!==S||A.numSunShadows!==x||A.numDirectionalShadows!==C||A.numPointShadows!==w||A.numSpotShadows!==m||A.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-D,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=D,A.sunLength=f,A.directionalLength=p,A.pointLength=g,A.spotLength=M,A.rectAreaLength=T,A.hemiLength=S,A.numSunShadows=x,A.numDirectionalShadows=C,A.numPointShadows=w,A.numSpotShadows=m,A.numSpotMaps=E,n.version=X0++)}function l(c,h){let u=0,d=0,f=0,x=0,v=0,p=0,g=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),d++}else if(S.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function qu(s){let t=new Y0(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function K0(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new qu(s),t.set(i,[o])):r>=a.length?(o=new qu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,J0=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],j0=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Yu=new he,Nr=new N,kc=new N;function Q0(s,t,e){let n=new si,i=new Ct,r=new Ct,a=new ue,o=new Ja,l=new ja,c={},h=e.maxTextureSize,u={[Ui]:Xe,[Xe]:Ui,[Be]:Be},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Z0,fragmentShader:$0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Pe;x.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Wt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let g=this.type;this.render=function(w,m,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Wh&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let D=s.getRenderTarget(),A=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),B=s.state;B.setBlending(ns),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Y=>Y.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Y=w.length;k<Y;k++){let j=w[k],H=j.shadow;if(H===void 0){Ht("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let tt=H.getFrameExtents();i.multiply(tt),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/tt.x),i.x=r.x*tt.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/tt.y),i.y=r.y*tt.y,H.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Bs){if(j.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new je(i.x,i.y,{format:Oi,type:pn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new xi(i.x,i.y,Dn),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Jn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ne,H.map.depthTexture.magFilter=Ne}else j.isPointLight?(H.map=new Fr(i.x),H.map.depthTexture=new hr(i.x,Gn)):(H.map=new je(i.x,i.y),H.map.depthTexture=new xi(i.x,i.y,Gn)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Jn,this.type===br?(H.map.depthTexture.compareFunction=W?wc:bc,H.map.depthTexture.minFilter=nn,H.map.depthTexture.magFilter=nn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ne,H.map.depthTexture.magFilter=Ne);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let rt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,E);let ht=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:E.layers;for(let wt=0;wt<rt;wt++){let Kt=H.getCamera(wt);if(j.isPointLight){let et=H.camera,ut=H.matrix,z=j.distance||et.far;z!==et.far&&(et.far=z,et.updateProjectionMatrix()),Nr.setFromMatrixPosition(j.matrixWorld),et.position.copy(Nr),kc.copy(et.position),kc.add(J0[wt]),et.up.copy(j0[wt]),et.lookAt(kc),et.updateMatrixWorld(),ut.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Yu.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Yu,et.coordinateSystem,et.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,wt),s.clear();else{wt===0&&(s.setRenderTarget(H.map),s.clear());let et=H.getViewport(wt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),B.viewport(a)}n=H.getFrustum(wt),S(m,E,Kt,j,ht,this.type)}H.isPointLightShadow!==!0&&this.type===Bs&&M(H,E),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(D,A,O)};function M(w,m){let E=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new je(i.x,i.y,{format:Oi,type:pn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(m,null,E,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(m,null,E,f,v,null)}function T(w,m,E,D){let A=null,O=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)A=O;else if(A=E.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=A.uuid,U=m.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let Y=k[U];Y===void 0&&(Y=A.clone(),k[U]=Y,m.addEventListener("dispose",C)),A=Y}if(A.visible=m.visible,A.wireframe=m.wireframe,D===Bs?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:u[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=s.properties.get(A);B.light=E}return A}function S(w,m,E,D,A,O){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Bs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let k=t.update(w),Y=w.material;if(Array.isArray(Y)){let j=k.groups;for(let H=0,tt=j.length;H<tt;H++){let W=j[H],rt=Y[W.materialIndex];if(rt&&rt.visible){let ht=T(w,rt,D,O);w.onBeforeShadow(s,w,m,E,k,ht,W),s.renderBufferDirect(E,null,k,ht,w,W),w.onAfterShadow(s,w,m,E,k,ht,W)}}}else if(Y.visible){let j=T(w,Y,D,O);w.onBeforeShadow(s,w,m,E,k,j,null),s.renderBufferDirect(E,null,k,j,w,null),w.onAfterShadow(s,w,m,E,k,j,null)}}let U=w.children;for(let k=0,Y=U.length;k<Y;k++)S(U[k],m,E,D,A,O)}function C(w){w.target.removeEventListener("dispose",C);for(let E in c){let D=c[E],A=w.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function tx(s,t){function e(){let I=!1,$=new ue,ot=null,ct=new ue(0,0,0,0);return{setMask:function(gt){ot!==gt&&!I&&(s.colorMask(gt,gt,gt,gt),ot=gt)},setLocked:function(gt){I=gt},setClear:function(gt,Mt,Bt,lt,Xt){Xt===!0&&(gt*=lt,Mt*=lt,Bt*=lt),$.set(gt,Mt,Bt,lt),ct.equals($)===!1&&(s.clearColor(gt,Mt,Bt,lt),ct.copy($))},reset:function(){I=!1,ot=null,ct.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,ot=null,ct=null,gt=null;return{setReversed:function(Mt){if($!==Mt){let Bt=t.get("EXT_clip_control");Mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),$=Mt;let lt=gt;gt=null,this.setClear(lt)}},getReversed:function(){return $},setTest:function(Mt){Mt?st(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(Mt){ot!==Mt&&!I&&(s.depthMask(Mt),ot=Mt)},setFunc:function(Mt){if($&&(Mt=Su[Mt]),ct!==Mt){switch(Mt){case wa:s.depthFunc(s.NEVER);break;case Ea:s.depthFunc(s.ALWAYS);break;case Ta:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case Aa:s.depthFunc(s.EQUAL);break;case Ra:s.depthFunc(s.GEQUAL);break;case Ca:s.depthFunc(s.GREATER);break;case Pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Mt}},setLocked:function(Mt){I=Mt},setClear:function(Mt){gt!==Mt&&(gt=Mt,$&&(Mt=1-Mt),s.clearDepth(Mt))},reset:function(){I=!1,ot=null,ct=null,gt=null,$=!1}}}function i(){let I=!1,$=null,ot=null,ct=null,gt=null,Mt=null,Bt=null,lt=null,Xt=null;return{setTest:function(It){I||(It?st(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(It){$!==It&&!I&&(s.stencilMask(It),$=It)},setFunc:function(It,bt,qt){(ot!==It||ct!==bt||gt!==qt)&&(s.stencilFunc(It,bt,qt),ot=It,ct=bt,gt=qt)},setOp:function(It,bt,qt){(Mt!==It||Bt!==bt||lt!==qt)&&(s.stencilOp(It,bt,qt),Mt=It,Bt=bt,lt=qt)},setLocked:function(It){I=It},setClear:function(It){Xt!==It&&(s.clearStencil(It),Xt=It)},reset:function(){I=!1,$=null,ot=null,ct=null,gt=null,Mt=null,Bt=null,lt=null,Xt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],v=null,p=!1,g=null,M=null,T=null,S=null,C=null,w=null,m=null,E=new Rt(0,0,0),D=0,A=!1,O=null,B=null,U=null,k=null,Y=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=tt>=1):W.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=tt>=2);let rt=null,ht={},wt=s.getParameter(s.SCISSOR_BOX),Kt=s.getParameter(s.VIEWPORT),et=new ue().fromArray(wt),ut=new ue().fromArray(Kt);function z(I,$,ot,ct){let gt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(I,Mt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<ot;Bt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D($+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return Mt}let K={};K[s.TEXTURE_2D]=z(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=z(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=z(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=z(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(As),Ee(!1),on(nc),st(s.CULL_FACE),_e(ns);function st(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function At(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function b(I,$){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(s.bindFramebuffer(I,$),d[I]=$,!0)}function Pt(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function Qt(I,$){let ot=x,ct=!1;if(I){ot=f.get($),ot===void 0&&(ot=[],f.set($,ot));let gt=I.textures;if(ot.length!==gt.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Bt=gt.length;Mt<Bt;Mt++)ot[Mt]=s.COLOR_ATTACHMENT0+Mt;ot.length=gt.length,ct=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,ct=!0);ct&&s.drawBuffers(ot)}function le(I){return v!==I?(s.useProgram(I),v=I,!0):!1}let $t={[is]:s.FUNC_ADD,[Xh]:s.FUNC_SUBTRACT,[qh]:s.FUNC_REVERSE_SUBTRACT};$t[Yh]=s.MIN,$t[Kh]=s.MAX;let Se={[Zh]:s.ZERO,[Hs]:s.ONE,[$h]:s.SRC_COLOR,[rc]:s.SRC_ALPHA,[nu]:s.SRC_ALPHA_SATURATE,[tu]:s.DST_COLOR,[jh]:s.DST_ALPHA,[Jh]:s.ONE_MINUS_SRC_COLOR,[ss]:s.ONE_MINUS_SRC_ALPHA,[eu]:s.ONE_MINUS_DST_COLOR,[Qh]:s.ONE_MINUS_DST_ALPHA,[iu]:s.CONSTANT_COLOR,[su]:s.ONE_MINUS_CONSTANT_COLOR,[ru]:s.CONSTANT_ALPHA,[au]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(I,$,ot,ct,gt,Mt,Bt,lt,Xt,It){if(I===ns){p===!0&&(At(s.BLEND),p=!1);return}if(p===!1&&(st(s.BLEND),p=!0),I!==ks){if(I!==g||It!==A){if((M!==is||C!==is)&&(s.blendEquation(s.FUNC_ADD),M=is,C=is),It)switch(I){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ge:s.blendFunc(s.ONE,s.ONE);break;case ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ge:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ic:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}T=null,S=null,w=null,m=null,E.set(0,0,0),D=0,g=I,A=It}return}gt=gt||$,Mt=Mt||ot,Bt=Bt||ct,($!==M||gt!==C)&&(s.blendEquationSeparate($t[$],$t[gt]),M=$,C=gt),(ot!==T||ct!==S||Mt!==w||Bt!==m)&&(s.blendFuncSeparate(Se[ot],Se[ct],Se[Mt],Se[Bt]),T=ot,S=ct,w=Mt,m=Bt),(lt.equals(E)===!1||Xt!==D)&&(s.blendColor(lt.r,lt.g,lt.b,Xt),E.copy(lt),D=Xt),g=I,A=!1}function Qe(I,$){I.side===Be?At(s.CULL_FACE):st(s.CULL_FACE);let ot=I.side===Xe;$&&(ot=!ot),Ee(ot),I.blending===zs&&I.transparent===!1?_e(ns):_e(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),tn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(I){O!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),O=I)}function on(I){I!==Gh?(st(s.CULL_FACE),I!==B&&(I===nc?s.cullFace(s.BACK):I===Vh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),B=I}function ge(I){I!==U&&(H&&s.lineWidth(I),U=I)}function tn(I,$,ot){I?(st(s.POLYGON_OFFSET_FILL),(k!==$||Y!==ot)&&(k=$,Y=ot,a.getReversed()&&($=-$,ot=-ot),s.polygonOffset($,ot))):At(s.POLYGON_OFFSET_FILL)}function en(I){I?st(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function ln(I){I===void 0&&(I=s.TEXTURE0+j-1),rt!==I&&(s.activeTexture(I),rt=I)}function F(I,$,ot){ot===void 0&&(rt===null?ot=s.TEXTURE0+j-1:ot=rt);let ct=ht[ot];ct===void 0&&(ct={type:void 0,texture:void 0},ht[ot]=ct),(ct.type!==I||ct.texture!==$)&&(rt!==ot&&(s.activeTexture(ot),rt=ot),s.bindTexture(I,$||K[I]),ct.type=I,ct.texture=$)}function ze(){let I=ht[rt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function de(){try{s.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function xt(){try{s.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Le(){try{s.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Ot(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function kt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function R(){try{s.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function y(){try{s.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function X(){try{s.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function at(){try{s.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function it(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function ft(I,$){u[I]!==$&&(s.pixelStorei(I,$),u[I]=$)}function vt(I){et.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),et.copy(I))}function Q(I){ut.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ut.copy(I))}function nt(I,$){let ot=c.get($);ot===void 0&&(ot=new WeakMap,c.set($,ot));let ct=ot.get(I);ct===void 0&&(ct=s.getUniformBlockIndex($,I.name),s.uniformBlockBinding($,ct,ct),ot.set(I,ct))}function mt(I,$,ot){let gt=c.get($).get(I);l[gt]!==ot&&(s.bindBufferBase(s.UNIFORM_BUFFER,gt,ot),l[gt]=ot)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},rt=null,ht={},d={},l={},f=new WeakMap,x=[],v=null,p=!1,g=null,M=null,T=null,S=null,C=null,w=null,m=null,E=new Rt(0,0,0),D=0,A=!1,O=null,B=null,U=null,k=null,Y=null,et.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:At,bindFramebuffer:b,getBoundFramebuffer:Pt,drawBuffers:Qt,useProgram:le,setBlending:_e,setMaterial:Qe,setFlipSided:Ee,setCullFace:on,setLineWidth:ge,setPolygonOffset:tn,setScissorTest:en,activeTexture:ln,bindTexture:F,unbindTexture:ze,compressedTexImage2D:de,compressedTexImage3D:Me,texImage2D:X,texImage3D:at,pixelStorei:ft,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:y,texSubImage2D:xt,texSubImage3D:Le,compressedTexSubImage2D:Ot,compressedTexSubImage3D:kt,scissor:vt,viewport:Q,reset:dt}}function ex(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,v=new FinalizationRegistry(R=>x.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return p?new OffscreenCanvas(R,y):Cs("canvas")}function M(R,y,X){let at=1,it=kt(R);if((it.width>X||it.height>X)&&(at=X/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(at*it.width),vt=Math.floor(at*it.height);d===void 0&&(d=g(ft,vt));let Q=y?g(ft,vt):d;return Q.width=ft,Q.height=vt,Q.getContext("2d").drawImage(R,0,0,ft,vt),Ht("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+vt+")."),Q}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function T(R){return R.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){s.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,y,X,at,it,ft=!1){if(R!==null){if(s[R]!==void 0)return s[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let vt;at&&(vt=t.get("EXT_texture_norm16"),vt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8),X===s.UNSIGNED_SHORT&&vt&&(Q=vt.R16_EXT),X===s.SHORT&&vt&&(Q=vt.R16_SNORM_EXT)),y===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),y===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8),X===s.UNSIGNED_SHORT&&vt&&(Q=vt.RG16_EXT),X===s.SHORT&&vt&&(Q=vt.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),y===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),y===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),y===s.RGB&&(X===s.UNSIGNED_SHORT&&vt&&(Q=vt.RGB16_EXT),X===s.SHORT&&vt&&(Q=vt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),y===s.RGBA){let nt=ft?sr:oe.getTransfer(it);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=nt===xe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&vt&&(Q=vt.RGBA16_EXT),X===s.SHORT&&vt&&(Q=vt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function m(R,y){let X;return R?y===null||y===Gn||y===as?X=s.DEPTH24_STENCIL8:y===Dn?X=s.DEPTH32F_STENCIL8:y===Gs&&(X=s.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Gn||y===as?X=s.DEPTH_COMPONENT24:y===Dn?X=s.DEPTH_COMPONENT32F:y===Gs&&(X=s.DEPTH_COMPONENT16),X}function E(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ne&&R.minFilter!==nn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function D(R){let y=new WeakRef(R);n.get(R).__ref=y,x.add(y),v.register(R,y,y)}function A(R){let y=n.get(R).__ref;y!==void 0&&(x.delete(y),v.unregister(y))}function O(R){U(R.target)}function B(R){k(R.target)}function U(R){R.removeEventListener("dispose",O),A(R),j(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function k(R){R.removeEventListener("dispose",B),A(R),tt(R)}function Y(){for(let R of x){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):U(y))}x.clear(),u.clear()}function j(R){let y=n.get(R);if(y.__webglInit===void 0)return;let X=R.source,at=f.get(X);if(at){let it=at[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&H(R),Object.keys(at).length===0&&f.delete(X)}n.remove(R)}function H(R){let y=n.get(R);s.deleteTexture(y.__webglTexture);let X=R.source,at=f.get(X);delete at[y.__cacheKey],a.memory.textures--}function tt(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&U(X),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let ft=0;ft<y.__webglFramebuffer[it].length;ft++)s.deleteFramebuffer(y.__webglFramebuffer[it][ft]);else s.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)s.deleteFramebuffer(y.__webglFramebuffer[it]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let at=R.textures;for(let it=0,ft=at.length;it<ft;it++){let vt=n.get(at[it]);vt.__webglTexture&&(s.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(at[it])}n.remove(R)}let W=0;function rt(){W=0}function ht(){return W}function wt(R){W=R}function Kt(){let R=W;return R>=i.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,R}function et(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function ut(R,y){let X=n.get(R);if(R.isVideoTexture&&Le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let at=R.image;if(at===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(X,R,y);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+y)}function z(R,y){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){_e(X,R,y);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+y)}function K(R,y){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){_e(X,R,y);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+y)}function st(R,y){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Qe(X,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+y)}let At={[Ai]:s.REPEAT,[$n]:s.CLAMP_TO_EDGE,[Ia]:s.MIRRORED_REPEAT},b={[Ne]:s.NEAREST,[fo]:s.NEAREST_MIPMAP_NEAREST,[mc]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[cu]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Pt={[fu]:s.NEVER,[Ec]:s.ALWAYS,[pu]:s.LESS,[bc]:s.LEQUAL,[mu]:s.EQUAL,[wc]:s.GEQUAL,[gu]:s.GREATER,[xu]:s.NOTEQUAL};function Qt(R,y){let X=y.magFilter,at=y.minFilter;if(y.type===Dn&&y.format!==Jn&&y.format!==ai&&t.has("OES_texture_float_linear")===!1&&((X!==Ne||at!==Ne&&at!==fo)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ne,at=at!==Ne&&at!==nn&&y.mipmaps.length>0?fo:Ne),s.texParameteri(R,s.TEXTURE_WRAP_S,At[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,At[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,At[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,b[X]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,b[at]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ne||y.minFilter!==mc&&y.minFilter!==rs||y.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function le(R,y){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",O),D(y));let at=y.source,it=f.get(at);it===void 0&&(it={},f.set(at,it));let ft=et(y);if(ft!==R.__cacheKey){it[ft]===void 0&&(it[ft]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[ft].usedTimes++;let vt=it[R.__cacheKey];vt!==void 0&&(it[R.__cacheKey].usedTimes--,vt.usedTimes===0&&H(y)),R.__cacheKey=ft,R.__webglTexture=it[ft].texture}return X}function $t(R,y,X){return Math.floor(Math.floor(R/X)/y)}function Se(R,y,X,at){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,X,at,y.data);else{ft.sort((dt,I)=>dt.start-I.start);let vt=0;for(let dt=1;dt<ft.length;dt++){let I=ft[vt],$=ft[dt],ot=I.start+I.count,ct=$t($.start,y.width,4),gt=$t(I.start,y.width,4);$.start<=ot+1&&ct===gt&&$t($.start+$.count-1,y.width,4)===ct?I.count=Math.max(I.count,$.start+$.count-I.start):(++vt,ft[vt]=$)}ft.length=vt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let dt=0,I=ft.length;dt<I;dt++){let $=ft[dt],ot=Math.floor($.start/4),ct=Math.ceil($.count/4),gt=ot%y.width,Mt=Math.floor(ot/y.width),Bt=ct,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(s.TEXTURE_2D,0,gt,Mt,Bt,lt,X,at,y.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function _e(R,y,X){let at=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(at=s.TEXTURE_3D);let it=le(R,y),ft=y.source;e.bindTexture(at,R.__webglTexture,s.TEXTURE0+X);let vt=n.get(ft);if(ft.version!==vt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let lt=oe.getPrimaries(oe.workingColorSpace),Xt=y.colorSpace===Wn?null:oe.getPrimaries(y.colorSpace),It=y.colorSpace===Wn||lt===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let nt=M(y.image,!1,i.maxTextureSize);nt=Ot(y,nt);let mt=r.convert(y.format,y.colorSpace),dt=r.convert(y.type),I=w(y.internalFormat,mt,dt,y.normalized,y.colorSpace,y.isVideoTexture);Qt(at,y);let $,ot=y.mipmaps,ct=y.isVideoTexture!==!0,gt=vt.__version===void 0||it===!0,Mt=ft.dataReady,Bt=E(y,nt);if(y.isDepthTexture)I=m(y.format===ai,y.type),gt&&(ct?e.texStorage2D(s.TEXTURE_2D,1,I,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,I,nt.width,nt.height,0,mt,dt,null));else if(y.isDataTexture)if(ot.length>0){ct&&gt&&e.texStorage2D(s.TEXTURE_2D,Bt,I,ot[0].width,ot[0].height);for(let lt=0,Xt=ot.length;lt<Xt;lt++)$=ot[lt],ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,$.width,$.height,mt,dt,$.data):e.texImage2D(s.TEXTURE_2D,lt,I,$.width,$.height,0,mt,dt,$.data);y.generateMipmaps=!1}else ct?(gt&&e.texStorage2D(s.TEXTURE_2D,Bt,I,nt.width,nt.height),Mt&&Se(y,nt,mt,dt)):e.texImage2D(s.TEXTURE_2D,0,I,nt.width,nt.height,0,mt,dt,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ct&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,I,ot[0].width,ot[0].height,nt.depth);for(let lt=0,Xt=ot.length;lt<Xt;lt++)if($=ot[lt],y.format!==Vn)if(mt!==null)if(ct){if(Mt)if(y.layerUpdates.size>0){let It=Dc($.width,$.height,y.format,y.type);for(let bt of y.layerUpdates){let qt=$.data.subarray(bt*It/$.data.BYTES_PER_ELEMENT,(bt+1)*It/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,bt,$.width,$.height,1,mt,qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,$.width,$.height,nt.depth,mt,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,I,$.width,$.height,nt.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,$.width,$.height,nt.depth,mt,dt,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,I,$.width,$.height,nt.depth,0,mt,dt,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ct&&gt&&e.texStorage2D(s.TEXTURE_2D,Bt,I,ot[0].width,ot[0].height);for(let lt=0,Xt=ot.length;lt<Xt;lt++)$=ot[lt],y.format!==Vn?mt!==null?ct?Mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,I,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,$.width,$.height,mt,dt,$.data):e.texImage2D(s.TEXTURE_2D,lt,I,$.width,$.height,0,mt,dt,$.data)}else if(y.isDataArrayTexture)if(ct){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Bt,I,nt.width,nt.height,nt.depth),Mt)if(y.layerUpdates.size>0){let lt=Dc(nt.width,nt.height,y.format,y.type);for(let Xt of y.layerUpdates){let It=nt.data.subarray(Xt*lt/nt.data.BYTES_PER_ELEMENT,(Xt+1)*lt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xt,nt.width,nt.height,1,mt,dt,It)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,dt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,nt.width,nt.height,nt.depth,0,mt,dt,nt.data);else if(y.isData3DTexture)ct?(gt&&e.texStorage3D(s.TEXTURE_3D,Bt,I,nt.width,nt.height,nt.depth),Mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,dt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,I,nt.width,nt.height,nt.depth,0,mt,dt,nt.data);else if(y.isFramebufferTexture){if(gt)if(ct)e.texStorage2D(s.TEXTURE_2D,Bt,I,nt.width,nt.height);else{let lt=nt.width,Xt=nt.height;for(let It=0;It<Bt;It++)e.texImage2D(s.TEXTURE_2D,It,I,lt,Xt,0,mt,dt,null),lt>>=1,Xt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let lt=s.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==lt){lt.appendChild(nt),u.add(y),lt.onpaint=qt=>{let Fe=qt.changedElements;for(let xn of u)Fe.includes(xn.image)&&(xn.needsUpdate=!0)},lt.requestPaint();return}let Xt;try{Xt=lt.getElementImageDefaultSize(nt)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;lt.requestPaint();return}let It=Math.ceil(Xt.width),bt=Math.ceil(Xt.height);if(It===0||bt===0)return;(gt||R.__width!==It||R.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=It,R.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,nt,{width:It,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ct&&gt){let lt=kt(ot[0]);e.texStorage2D(s.TEXTURE_2D,Bt,I,lt.width,lt.height)}for(let lt=0,Xt=ot.length;lt<Xt;lt++)$=ot[lt],ct?Mt&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,mt,dt,$):e.texImage2D(s.TEXTURE_2D,lt,I,mt,dt,$);y.generateMipmaps=!1}else if(ct){if(gt){let lt=kt(nt);e.texStorage2D(s.TEXTURE_2D,Bt,I,lt.width,lt.height)}Mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,dt,nt)}else e.texImage2D(s.TEXTURE_2D,0,I,mt,dt,nt);T(y)&&y.mipmapsAutoUpdate===!0&&S(at),vt.__version=ft.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Qe(R,y,X){if(y.image.length!==6)return;let at=le(R,y),it=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);let ft=n.get(it);if(it.version!==ft.__version||at===!0){e.activeTexture(s.TEXTURE0+X);let vt=oe.getPrimaries(oe.workingColorSpace),Q=y.colorSpace===Wn?null:oe.getPrimaries(y.colorSpace),nt=y.colorSpace===Wn||vt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let mt=y.isCompressedTexture||y.image[0].isCompressedTexture,dt=y.image[0]&&y.image[0].isDataTexture,I=[];for(let bt=0;bt<6;bt++)!mt&&!dt?I[bt]=M(y.image[bt],!0,i.maxCubemapSize):I[bt]=dt?y.image[bt].image:y.image[bt],I[bt]=Ot(y,I[bt]);let $=I[0],ot=r.convert(y.format,y.colorSpace),ct=r.convert(y.type),gt=w(y.internalFormat,ot,ct,y.normalized,y.colorSpace),Mt=y.isVideoTexture!==!0,Bt=ft.__version===void 0||at===!0,lt=it.dataReady,Xt=E(y,$);Qt(s.TEXTURE_CUBE_MAP,y);let It;if(y.isDepthTexture){if(gt=m(y.format===ai,y.type),Bt)if(Mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,gt,$.width,$.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,$.width,$.height,0,ot,ct,null)}else if(mt){Mt&&Bt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,gt,$.width,$.height);for(let bt=0;bt<6;bt++){It=I[bt].mipmaps;for(let qt=0;qt<It.length;qt++){let Fe=It[qt];y.format!==Vn?ot!==null?Mt?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,0,0,Fe.width,Fe.height,ot,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,gt,Fe.width,Fe.height,0,Fe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,0,0,Fe.width,Fe.height,ot,ct,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt,gt,Fe.width,Fe.height,0,ot,ct,Fe.data)}}}else{if(It=y.mipmaps,Mt&&Bt){It.length>0&&Xt++;let bt=kt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,gt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(dt){Mt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,I[bt].width,I[bt].height,ot,ct,I[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,I[bt].width,I[bt].height,0,ot,ct,I[bt].data);for(let qt=0;qt<It.length;qt++){let xn=It[qt].image[bt].image;Mt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,0,0,xn.width,xn.height,ot,ct,xn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,gt,xn.width,xn.height,0,ot,ct,xn.data)}}else{Mt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,ot,ct,I[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,gt,ot,ct,I[bt]);for(let qt=0;qt<It.length;qt++){let Fe=It[qt];Mt?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,0,0,ot,ct,Fe.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,qt+1,gt,ot,ct,Fe.image[bt])}}}T(y)&&y.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),ft.__version=it.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ee(R,y,X,at,it,ft){let vt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),nt=w(X.internalFormat,vt,Q,X.normalized,X.colorSpace),mt=n.get(y),dt=n.get(X);if(dt.__renderTarget=y,!mt.__hasExternalTextures){let I=Math.max(1,y.width>>ft),$=Math.max(1,y.height>>ft);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,nt,I,$,y.depth,0,vt,Q,null):e.texImage2D(it,ft,nt,I,$,0,vt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),xt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,it,dt.__webglTexture,0,Me(y)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,it,dt.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function on(R,y,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){let at=y.depthTexture,it=at&&at.isDepthTexture?at.type:null,ft=m(y.stencilBuffer,it),vt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(y),ft,y.width,y.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(y),ft,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ft,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,vt,s.RENDERBUFFER,R)}else{let at=y.textures;for(let it=0;it<at.length;it++){let ft=at[it],vt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),nt=w(ft.internalFormat,vt,Q,ft.normalized,ft.colorSpace);xt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Me(y),nt,y.width,y.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Me(y),nt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,nt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ge(R,y,X){let at=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(y.depthTexture);it.__renderTarget=y;let ft=at?y.depthTexture.image[0]:y.depthTexture.image;(!it.__webglTexture||ft.width!==y.width||ft.height!==y.height)&&(ft.width=y.width,ft.height=y.height,y.depthTexture.needsUpdate=!0),at?st(y.depthTexture,0):ut(y.depthTexture,0);let vt=it.__webglTexture,Q=Me(y),nt=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,mt=y.depthTexture.format===ai?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Jn)xt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,nt,vt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,mt,nt,vt,0);else if(y.depthTexture.format===ai)xt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,nt,vt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,mt,nt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tn(R){let y=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),at){let it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=at}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let at=0;at<6;at++)ge(y.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?ge(y.__webglFramebuffer[0],R,0):ge(y.__webglFramebuffer,R,0);else if(X){y.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[at]),y.__webglDepthbuffer[at]===void 0)y.__webglDepthbuffer[at]=s.createRenderbuffer(),on(y.__webglDepthbuffer[at],R,!1);else{let it=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=y.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),on(y.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function en(R,y,X){let at=n.get(R);y!==void 0&&Ee(at.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&tn(R)}function ln(R){let y=R.texture,X=n.get(R),at=n.get(y);R.addEventListener("dispose",B),D(R);let it=R.textures,ft=R.isWebGLCubeRenderTarget===!0,vt=it.length>1;if(vt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=y.version,a.memory.textures++),ft){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let nt=0;nt<y.mipmaps.length;nt++)X.__webglFramebuffer[Q][nt]=s.createFramebuffer()}else X.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)X.__webglFramebuffer[Q]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(vt)for(let Q=0,nt=it.length;Q<nt;Q++){let mt=n.get(it[Q]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&xt(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let nt=it[Q];X.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let mt=r.convert(nt.format,nt.colorSpace),dt=r.convert(nt.type),I=w(nt.internalFormat,mt,dt,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),$=Me(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,I,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),on(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),Qt(s.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Ee(X.__webglFramebuffer[Q][nt],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else Ee(X.__webglFramebuffer[Q],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(y)?S(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Q=0,nt=it.length;Q<nt;Q++){let mt=it[Q],dt=n.get(mt),I=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,dt.__webglTexture),Qt(I,mt),Ee(X.__webglFramebuffer,R,mt,s.COLOR_ATTACHMENT0+Q,I,0),T(mt)&&S(I)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,at.__webglTexture),Qt(Q,y),y.mipmaps.length>0)for(let nt=0;nt<y.mipmaps.length;nt++)Ee(X.__webglFramebuffer[nt],R,y,s.COLOR_ATTACHMENT0,Q,nt);else Ee(X.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,Q,0);T(y)?S(Q):y.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&tn(R)}function F(R){let y=R.textures;for(let X=0,at=y.length;X<at;X++){let it=y[X];if(T(it)&&it.mipmapsAutoUpdate===!0){let ft=C(R),vt=n.get(it).__webglTexture;e.bindTexture(ft,vt),S(ft),e.unbindTexture()}}}let ze=[];function de(R){if(R.samples>0){if(xt(R)===!1){let y=R.textures,X=R.width,at=R.height,it=s.COLOR_BUFFER_BIT,ft=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=n.get(R),Q=y.length>1;if(Q)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let dt=n.get(y[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,X,at,0,0,X,at,it,s.NEAREST),l===!0&&(ze.length=0,ze.push(s.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ze.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let dt=n.get(y[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,vt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Me(R){return Math.min(i.maxSamples,R.samples)}function xt(R){let y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Ot(R,y){let X=R.colorSpace,at=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==mi&&X!==Wn&&(oe.getTransfer(X)===xe?(at!==Vn||it!==Sn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",X)),y}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=rt,this.getTextureUnits=ht,this.setTextureUnits=wt,this.setTexture2D=ut,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=st,this.rebindTextures=en,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=tn,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=xt,this.dispose=Y}function nx(s,t){function e(n,i=Wn){let r,a=oe.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===mo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===go)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return s.BYTE;if(n===xc)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===po)return s.INT;if(n===Gn)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===pn)return s.HALF_FLOAT;if(n===yc)return s.ALPHA;if(n===Mc)return s.RGB;if(n===Vn)return s.RGBA;if(n===Jn)return s.DEPTH_COMPONENT;if(n===ai)return s.DEPTH_STENCIL;if(n===Sc)return s.RED;if(n===xo)return s.RED_INTEGER;if(n===Oi)return s.RG;if(n===vo)return s.RG_INTEGER;if(n===_o)return s.RGBA_INTEGER;if(n===Tr||n===Ar||n===Rr||n===Cr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Pr||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===Eo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ao)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pr)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Go||n===Vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===Ko||n===Ir||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jt({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends jn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",p=new Kc,g={},M=e.getContextAttributes(),T=null,S=null,C=[],w=[],m=new Ct,E=null,D=null,A=new _n;A.viewport=new ue;let O=new _n;O.viewport=new ue;let B=[A,O],U=new ho,k=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ut=C[et];return ut===void 0&&(ut=new Ds,C[et]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(et){let ut=C[et];return ut===void 0&&(ut=new Ds,C[et]=ut),ut.getGripSpace()},this.getHand=function(et){let ut=C[et];return ut===void 0&&(ut=new Ds,C[et]=ut),ut.getHandSpace()};function j(et){let ut=w.indexOf(et.inputSource);if(ut===-1)return;let z=C[ut];z!==void 0&&(z.update(et.inputSource,et.frame,c||a),z.dispatchEvent({type:et.type,data:et.inputSource}))}function H(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",tt);for(let et=0;et<C.length;et++){let ut=w[et];ut!==null&&(w[et]=null,C[et].disconnect(ut))}k=null,Y=null,p.reset();for(let et in g)delete g[et];if(t.setRenderTarget(T),f=null,d=null,u=null,i=null,S=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(m.width,m.height,!1),D!==null){let et=D.camera;et.fov=D.fov,et.zoom=D.zoom,et.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",H),i.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,K=null,st=null;M.depth&&(st=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=M.stencil?ai:Jn,K=M.stencil?as:Gn);let At={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(At),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new je(d.textureWidth,d.textureHeight,{format:Vn,type:Sn,depthTexture:new xi(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,z),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new je(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(et){for(let ut=0;ut<et.removed.length;ut++){let z=et.removed[ut],K=w.indexOf(z);K>=0&&(w[K]=null,C[K].disconnect(z))}for(let ut=0;ut<et.added.length;ut++){let z=et.added[ut],K=w.indexOf(z);if(K===-1){for(let At=0;At<C.length;At++)if(At>=w.length){w.push(z),K=At;break}else if(w[At]===null){w[At]=z,K=At;break}if(K===-1)break}let st=C[K];st&&st.connect(z)}}function W(et,ut){ut===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ut.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let ut=et.near,z=et.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(z=p.depthFar)),U.near=O.near=A.near=ut,U.far=O.far=A.far=z,(k!==U.near||Y!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,Y=U.far),U.layers.mask=et.layers.mask|6,A.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let K=et.parent,st=U.cameras;W(U,K);for(let At=0;At<st.length;At++)W(st[At],K);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&et.isPerspectiveCamera&&(D={camera:et,fov:et.fov,zoom:et.zoom}),rt(et,U,K)};function rt(et,ut,z){z===null?et.matrix.copy(ut.matrixWorld):(et.matrix.copy(z.matrixWorld),et.matrix.invert(),et.matrix.multiply(ut.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ut.projectionMatrix),et.projectionMatrixInverse.copy(ut.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Da*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(et){return g[et]};let ht=null;function wt(et,ut){if(h=ut.getViewerPose(c||a),x=ut,h!==null){let z=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let K=!1;z.length!==U.cameras.length&&(U.cameras.length=0,K=!0);for(let Pt=0;Pt<z.length;Pt++){let Qt=z[Pt],le=null;if(f!==null)le=f.getViewport(Qt);else{let Se=u.getViewSubImage(d,Qt);le=Se.viewport,Pt===0&&(t.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(S))}let $t=B[Pt];$t===void 0&&($t=new _n,$t.layers.enable(Pt),$t.viewport=new ue,B[Pt]=$t),$t.matrix.fromArray(Qt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Qt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(le.x,le.y,le.width,le.height),Pt===0&&(U.matrix.copy($t.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),K===!0&&U.cameras.push($t)}let st=i.enabledFeatures;if(st&&st.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Pt=u.getDepthInformation(z[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,i.renderState)}if(st&&st.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<z.length;Pt++){let Qt=z[Pt].camera;if(Qt){let le=g[Qt];le||(le=new ur,g[Qt]=le);let $t=u.getCameraImage(Qt);le.sourceTexture=$t}}}}for(let z=0;z<C.length;z++){let K=w[z],st=C[z];K!==null&&st!==void 0&&st.update(K,ut,c||a)}ht&&ht(et,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let Kt=new Ku;Kt.setAnimationLoop(wt),this.setAnimationLoop=function(et){ht=et},this.dispose=function(){}}},rx=new he,sd=new Yt;sd.set(-1,0,0,0,1,0,0,0,1);function ax(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Pc(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,M,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),x(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,M,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Xe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Xe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=t.get(g),T=M.envMap,S=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let M=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ox(s,t,e,n){let i={},r={};function a(M,T){let S=T.program;n.uniformBlockBinding(M,S,i[M.id])}function o(M,T){let S=i[M.id];S===void 0&&(x(M),S=l(M),i[M.id]=S,M.addEventListener("dispose",p));let C=T.program;n.updateUBOMapping(M,C);let w=t.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let T=s.createBuffer(),S=M.__size,C=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,S,C),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(M){let T=i[M.id],S=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,m=S.length;w<m;w++){let E=S[w];if(Array.isArray(E))for(let D=0,A=E.length;D<A;D++)h(E[D],w,D,C);else h(E,w,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(M,T,S,C){if(d(M,T,S,C)===!0){let w=M.__offset,m=M.value;if(Array.isArray(m)){let E=0;for(let D=0;D<m.length;D++){let A=m[D],O=v(A,!0);u(A,M.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,M.__data)}}function u(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function d(M,T,S,C){let w=M.value,m=T+"_"+S;if(Array.isArray(w)){C[m]===void 0&&(C[m]=[]);let E=C[m],D=!1;for(let A=0;A<w.length;A++)f(w[A],E,A)===!0&&(D=!0);return D}return f(w,C,m)}function f(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let C=T[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function x(M){let T=M.uniforms,S=0,C=16;for(let m=0,E=T.length;m<E;m++){let D=Array.isArray(T[m])?T[m]:[T[m]];for(let A=0,O=D.length;A<O;A++){let B=D[A],U=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(T[m])||Array.isArray(B.value),Y=S;for(let H=0,tt=U.length;H<tt;H++){let W=U[H],rt=v(W,k),ht=S%C,wt=ht%rt.boundary,Kt=ht+wt;S+=wt,Kt!==0&&C-Kt<rt.storage&&(S+=C-Kt),H===0&&(Y=S),S+=rt.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((S-Y)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Y}}let w=S%C;return w>0&&(S+=C-w),M.__size=S,M.__cache={},this}function v(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(M){let T=M.target;T.removeEventListener("dispose",p),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function g(){for(let M in i)s.deleteBuffer(i[M]);i={},r={}}return{bind:a,update:o,dispose:g}}var lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function cx(){return oi===null&&(oi=new Oa(lx,16,16,Oi,pn),oi.name="DFG_LUT",oi.minFilter=nn,oi.magFilter=nn,oi.wrapS=$n,oi.wrapT=$n,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var nl=class{constructor(t={}){let{canvas:e=_u(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let v=f,p=new Set([_o,vo,xo]),g=new Set([Sn,Gn,Gs,as,mo,go]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,m=[],E=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,O=!1,B=null,U=null,k=null,Y=null;this._outputColorSpace=Je;let j=0,H=0,tt=null,W=-1,rt=null,ht=new ue,wt=new ue,Kt=null,et=new Rt(0),ut=0,z=e.width,K=e.height,st=1,At=null,b=null,Pt=new ue(0,0,z,K),Qt=new ue(0,0,z,K),le=!1,$t=new si,Se=new Ba,_e=!1,Qe=!1,Ee=new he,on=new N,ge=new ue,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function ln(){return tt===null?st:1}let F=n;function ze(_,L){return e.getContext(_,L)}let de,Me,xt,Le,Ot,kt,R,y,X,at,it,ft,vt,Q,nt,mt,dt,I,$,ot,ct,gt,Mt;try{let _={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let L="webgl2";if(F=ze(L,_),F===null)throw ze(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(_){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Gt("WebGLRenderer: "+_.message),_}function Bt(){de=new yg(F),de.init(),ct=new nx(F,de),Me=new cg(F,de,t,ct),xt=new tx(F,de),Me.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),U=F.createFramebuffer(),k=F.createFramebuffer(),Y=F.createFramebuffer(),Le=new bg(F),Ot=new k0,kt=new ex(F,de,xt,Ot,Me,ct,Le),R=new _g(A),y=new Sf(F),gt=new og(F,y),X=new Mg(F,y,Le,gt),at=new Eg(F,X,y,gt,Le),I=new wg(F,Me,kt),nt=new hg(Ot),it=new z0(A,R,de,Me,gt,nt),ft=new ax(A,Ot),vt=new G0,Q=new K0(de),dt=new ag(A,R,xt,at,x,l),mt=new Q0(A,at,Me),Mt=new ox(F,Le,Me,xt),$=new lg(F,de,Le),ot=new Sg(F,de,Le),Le.programs=it.programs,A.capabilities=Me,A.extensions=de,A.properties=Ot,A.renderLists=vt,A.shadowMap=mt,A.state=xt,A.info=Le}v!==Sn&&(D=new Ag(v,e.width,e.height,o,i,r));let lt=new Zc(A,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=de.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=de.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(_){_===void 0||_===st||(st=_,this.setSize(z,K,!1))},this.getSize=function(_){return _.set(z,K)},this.setSize=function(_,L,q=!0){if(lt.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}z=_,K=L,e.width=Math.floor(_*st),e.height=Math.floor(L*st),q===!0&&(e.style.width=_+"px",e.style.height=L+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(z*st,K*st).floor()},this.setDrawingBufferSize=function(_,L,q){z=_,K=L,st=q,e.width=Math.floor(_*q),e.height=Math.floor(L*q),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(v===Sn){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ht)},this.getViewport=function(_){return _.copy(Pt)},this.setViewport=function(_,L,q,V){_.isVector4?Pt.set(_.x,_.y,_.z,_.w):Pt.set(_,L,q,V),xt.viewport(ht.copy(Pt).multiplyScalar(ln()).round())},this.getScissor=function(_){return _.copy(Qt)},this.setScissor=function(_,L,q,V){_.isVector4?Qt.set(_.x,_.y,_.z,_.w):Qt.set(_,L,q,V),xt.scissor(wt.copy(Qt).multiplyScalar(ln()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(_){xt.setScissorTest(le=_)},this.setOpaqueSort=function(_){At=_},this.setTransparentSort=function(_){b=_},this.getClearColor=function(_){return _.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor(...arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,q=!0){let V=0;if(_){let G=!1;if(tt!==null){let _t=tt.texture.format;G=p.has(_t)}if(G){let _t=tt.texture.type,Dt=g.has(_t),yt=dt.getClearColor(),Tt=dt.getClearAlpha(),zt=yt.r,Vt=yt.g,ae=yt.b;Dt?(M[0]=zt,M[1]=Vt,M[2]=ae,M[3]=Tt,F.clearBufferuiv(F.COLOR,0,M)):(T[0]=zt,T[1]=Vt,T[2]=ae,T[3]=Tt,F.clearBufferiv(F.COLOR,0,T))}else V|=F.COLOR_BUFFER_BIT}L&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),B=_},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),D!==null&&D.dispose(),dt.dispose(),vt.dispose(),Q.dispose(),kt.dispose(),Ot.dispose(),R.dispose(),at.dispose(),X.dispose(),gt.dispose(),Mt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",us),lt.removeEventListener("sessionend",P),J.stop()};function Xt(_){_.preventDefault(),Ac("WebGLRenderer: Context Lost."),O=!0}function It(){Ac("WebGLRenderer: Context Restored."),O=!1;let _=Le.autoReset,L=mt.enabled,q=mt.autoUpdate,V=mt.needsUpdate,G=mt.type;Bt(),Le.autoReset=_,mt.enabled=L,mt.autoUpdate=q,mt.needsUpdate=V,mt.type=G}function bt(_){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function qt(_){let L=_.target;L.removeEventListener("dispose",qt),Fe(L)}function Fe(_){xn(_),Ot.remove(_)}function xn(_){let L=Ot.get(_).programs;L!==void 0&&(L.forEach(function(q){it.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&it.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,q,V,G,_t){L===null&&(L=tn);let Dt=G.isMesh&&G.matrixWorld.determinantAffine()<0,yt=Ve(_,L,q,V,G);xt.setMaterial(V,Dt);let Tt=q.index,zt=1;if(V.wireframe===!0){if(Tt=X.getWireframeAttribute(q),Tt===void 0)return;zt=2}let Vt=q.drawRange,ae=q.attributes.position,Ft=Vt.start*zt,se=(Vt.start+Vt.count)*zt;_t!==null&&(Ft=Math.max(Ft,_t.start*zt),se=Math.min(se,(_t.start+_t.count)*zt)),Tt!==null?(Ft=Math.max(Ft,0),se=Math.min(se,Tt.count)):ae!=null&&(Ft=Math.max(Ft,0),se=Math.min(se,ae.count));let Oe=se-Ft;if(Oe<0||Oe===1/0)return;gt.setup(G,V,yt,q,Tt);let Te,be=$;if(Tt!==null&&(Te=y.get(Tt),be=ot,be.setIndex(Te)),G.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*ln()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(G.isLine){let cn=V.linewidth;cn===void 0&&(cn=1),xt.setLineWidth(cn*ln()),G.isLineSegments?be.setMode(F.LINES):G.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else G.isPoints?be.setMode(F.POINTS):G.isSprite&&be.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(de.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let cn=G._multiDrawStarts,Nt=G._multiDrawCounts,vn=G._multiDrawCount,pe=Tt?y.get(Tt).bytesPerElement:1,Vi=Ot.get(V).currentProgram.getUniforms();for(let hn=0;hn<vn;hn++)Vi.setValue(F,"_gl_DrawID",hn),be.render(cn[hn]/pe,Nt[hn])}else if(G.isInstancedMesh)be.renderInstances(Ft,Oe,G.count);else if(q.isInstancedBufferGeometry){let cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Nt=Math.min(q.instanceCount,cn);be.renderInstances(Ft,Oe,Nt)}else be.render(Ft,Oe)};function Gi(_,L,q,V){B!==null&&_.isNodeMaterial&&B.setObject(V,_),_e===!0&&nt.setState(_,q,!1),_.transparent===!0&&_.side===Be&&_.forceSinglePass===!1?(_.side=Xe,_.needsUpdate=!0,Zt(_,L,V),_.side=Ui,_.needsUpdate=!0,Zt(_,L,V),_.side=Be):Zt(_,L,V)}this.compile=function(_,L,q=null){q===null&&(q=_),B!==null&&B.renderStart(_,L,q),w=Q.get(q),w.init(L),E.push(w),q.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),_!==q&&_.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Qe=this.localClippingEnabled,_e=nt.init(this.clippingPlanes,Qe),_e===!0&&nt.setGlobalState(this.clippingPlanes,L),B!==null&&mt.render(w.state.shadowsArray,q,L);let V=new Set;return _.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _t=G.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){let yt=_t[Dt];Gi(yt,q,L,G),V.add(yt)}else Gi(_t,q,L,G),V.add(_t)}),w=E.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(_,L,q=null){let V=this.compile(_,L,q);return new Promise(G=>{function _t(){if(V.forEach(function(Dt){let Tt=Ot.get(Dt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Dt)}),V.size===0){G(_);return}setTimeout(_t,10)}de.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let hs=null;function Mi(_){hs&&hs(_)}function us(){J.stop()}function P(){J.start()}let J=new Ku;J.setAnimationLoop(Mi),typeof self<"u"&&J.setContext(self),this.setAnimationLoop=function(_){hs=_,lt.setAnimationLoop(_),_===null?J.stop():J.start()},lt.addEventListener("sessionstart",us),lt.addEventListener("sessionend",P),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(_,L);let q=lt.enabled===!0&&lt.isPresenting===!0,V=D!==null&&(tt===null||q)&&D.begin(A,tt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(L),L=lt.getCamera()),_.isScene===!0&&_.onBeforeRender(A,_,L,tt),w=Q.get(_,E.length),w.init(L),w.state.textureUnits=kt.getTextureUnits(),E.push(w),Ee.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Se.setFromArrayCamera(L):$t.setFromProjectionMatrix(Ee,Pn,L.reversedDepth),Qe=this.localClippingEnabled,_e=nt.init(this.clippingPlanes,Qe),C=vt.get(_,m.length),C.init(),m.push(C),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&Z(Dt,L,-1/0,A.sortObjects)}Z(_,L,0,A.sortObjects),C.finish(),B!==null&&B.updateLights(w.state.lightsArray),A.sortObjects===!0&&C.sort(At,b),en=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,en&&dt.addToRenderList(C,_),this.info.autoReset===!0&&this.info.reset(),_e===!0&&nt.beginShadows();let G=w.state.shadowsArray;if(mt.render(G,_,L),_e===!0&&nt.endShadows(),(V&&D.hasRenderPass())===!1){let Dt=C.opaque,yt=C.transmissive;if(w.setupLights(),L.isArrayCamera){let Tt=L.cameras;if(yt.length>0)for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let ae=Tt[zt];St(Dt,yt,_,ae)}en&&dt.render(_);for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let ae=Tt[zt];pt(C,_,ae,ae.viewport)}}else yt.length>0&&St(Dt,yt,_,L),en&&dt.render(_),pt(C,_,L)}tt!==null&&H===0&&(kt.updateMultisampleRenderTarget(tt),kt.updateRenderTargetMipmap(tt)),V&&D.end(A),_.isScene===!0&&_.onAfterRender(A,_,L),gt.resetDefaultState(),W=-1,rt=null,E.pop(),E.length>0?(w=E[E.length-1],kt.setTextureUnits(w.state.textureUnits),_e===!0&&nt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,B!==null&&B.renderEnd()};function Z(_,L,q,V){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let Dt=L.isArrayCamera?Se:$t;if(!_.frustumCulled||_.intersectsFrustum(Dt)){V&&ge.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ee);let yt=at.update(_),Tt=_.material;Tt.visible&&C.push(_,yt,Tt,q,ge.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let Dt=L.isArrayCamera?Se:$t;if(!_.frustumCulled||_.intersectsFrustum(Dt)){let yt=at.update(_),Tt=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ge.copy(_.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ge.copy(yt.boundingSphere.center)),ge.applyMatrix4(_.matrixWorld).applyMatrix4(Ee)),Array.isArray(Tt)){let zt=yt.groups;for(let Vt=0,ae=zt.length;Vt<ae;Vt++){let Ft=zt[Vt],se=Tt[Ft.materialIndex];se&&se.visible&&C.push(_,yt,se,q,ge.z,Ft,L)}}else Tt.visible&&C.push(_,yt,Tt,q,ge.z,null,L)}}}let _t=_.children;for(let Dt=0,yt=_t.length;Dt<yt;Dt++)Z(_t[Dt],L,q,V)}function pt(_,L,q,V){let{opaque:G,transmissive:_t,transparent:Dt}=_;w.setupLightsView(q),_e===!0&&nt.setGlobalState(A.clippingPlanes,q),V&&xt.viewport(ht.copy(V)),G.length>0&&Ut(G,L,q),_t.length>0&&Ut(_t,L,q),Dt.length>0&&Ut(Dt,L,q),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function St(_,L,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Ft=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new je(1,1,{generateMipmaps:!0,type:Ft?pn:Sn,minFilter:rs,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let _t=w.state.transmissionRenderTarget[V.id],Dt=V.viewport||ht;_t.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),Tt=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(_t),A.getClearColor(et),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),en&&dt.render(q);let Vt=A.toneMapping;A.toneMapping=ri;let ae=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),_e===!0&&nt.setGlobalState(A.clippingPlanes,V),Ut(_,q,V),kt.updateMultisampleRenderTarget(_t),kt.updateRenderTargetMipmap(_t),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let se=0,Oe=L.length;se<Oe;se++){let Te=L[se],{object:be,geometry:cn,material:Nt,group:vn}=Te;if(Nt.side===Be&&be.layers.test(V.layers)){let pe=Nt.side;Nt.side=Xe,Nt.needsUpdate=!0,jt(be,q,V,cn,Nt,vn),Nt.side=pe,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(kt.updateMultisampleRenderTarget(_t),kt.updateRenderTargetMipmap(_t))}A.setRenderTarget(yt,Tt,zt),A.setClearColor(et,ut),ae!==void 0&&(V.viewport=ae),A.toneMapping=Vt}function Ut(_,L,q){let V=L.isScene===!0?L.overrideMaterial:null;for(let G=0,_t=_.length;G<_t;G++){let Dt=_[G],{object:yt,geometry:Tt,group:zt}=Dt,Vt=Dt.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),yt.layers.test(q.layers)&&jt(yt,L,q,Tt,Vt,zt)}}function jt(_,L,q,V,G,_t){B!==null&&G.isNodeMaterial&&B.setObject(_,G),_.onBeforeRender(A,L,q,V,G,_t),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),G.onBeforeRender(A,L,q,V,_,_t),G.transparent===!0&&G.side===Be&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,A.renderBufferDirect(q,L,V,G,_,_t),G.side=Ui,G.needsUpdate=!0,A.renderBufferDirect(q,L,V,G,_,_t),G.side=Be):A.renderBufferDirect(q,L,V,G,_,_t),_.onAfterRender(A,L,q,V,G,_t)}function ye(_){let L=0;for(let q of _)q.texture!==null&&L++;return L}function Zt(_,L,q){L.isScene!==!0&&(L=tn);let V=Ot.get(_),G=w.state.lights,_t=w.state.shadowsArray,Dt=G.state.version,yt=it.getParameters(_,G.state,_t,L,q,w.state.lightProbeGridArray),Tt=it.getProgramCacheKey(yt),zt=V.programs;V.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let Vt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;V.envMap=R.get(_.envMap||V.environment,Vt),V.envMapRotation=V.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,zt===void 0&&(_.addEventListener("dispose",qt),zt=new Map,V.programs=zt,V.programVariants=new Map);let ae=zt.get(Tt);if(ae!==void 0){if(V.currentProgram===ae&&V.lightsStateVersion===Dt)return Lt(_,yt),ae}else yt.uniforms=it.getUniforms(_),B!==null&&_.isNodeMaterial&&B.build(_,q,yt),_.onBeforeCompile(yt,A),ae=it.acquireProgram(yt,Tt),zt.set(Tt,ae),V.uniforms=yt.uniforms;let Ft=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Ft.clippingPlanes=nt.uniform),Lt(_,yt),V.needsLights=Ae(_),V.lightsStateVersion=Dt,V.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.sunLights.value=G.state.sun,Ft.sunLightShadows.value=G.state.sunShadow,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.sunShadowMatrix.value=G.state.sunShadowMatrix,Ft.sunShadowCascade.value=G.state.sunShadowCascade,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=ye(w.state.lightProbeGridArray),V.currentProgram=ae,V.uniformsList=null,ae}function Ie(_,L,q,V,G){let _t=Ot.get(_),Dt=_t.currentProgram.id+","+V+","+G,yt=_t.programVariants.get(Dt);return yt===void 0?(yt=Zt(_,L,q),_t.programVariants.set(Dt,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=V,_t.toneMapping=G),yt}function ie(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=Vs.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function Lt(_,L){let q=Ot.get(_);q.outputColorSpace=L.outputColorSpace,q.batching=L.batching,q.batchingColor=L.batchingColor,q.instancing=L.instancing,q.instancingColor=L.instancingColor,q.instancingMorph=L.instancingMorph,q.skinning=L.skinning,q.morphTargets=L.morphTargets,q.morphNormals=L.morphNormals,q.morphColors=L.morphColors,q.morphTargetsCount=L.morphTargetsCount,q.numClippingPlanes=L.numClippingPlanes,q.numIntersection=L.numClipIntersection,q.vertexAlphas=L.vertexAlphas,q.vertexTangents=L.vertexTangents,q.toneMapping=L.toneMapping}function Ve(_,L,q,V,G){L.isScene!==!0&&(L=tn),kt.resetTextureUnits();let _t=L.fog,Dt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,yt=tt===null?A.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:oe.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,zt=R.get(V.envMap||Dt,Tt),Vt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ft=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,Te=ri;V.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Te=A.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,cn=be!==void 0?be.length:0,Nt=Ot.get(V),vn=w.state.lights;if(_e===!0&&(Qe===!0||_!==rt)){let Re=_===rt&&V.id===W;nt.setState(V,_,Re)}let pe=!1,Vi=!1;V.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==vn.state.version||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==zt||V.fog===!0&&Nt.fog!==_t||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==Vt||Nt.vertexTangents!==ae||Nt.morphTargets!==Ft||Nt.morphNormals!==se||Nt.morphColors!==Oe||Nt.morphTargetsCount!==cn||Nt.numLightProbeGrids!==ye(w.state.lightProbeGridArray)?pe=!0:(Nt.outputColorSpace!==yt||Nt.toneMapping!==Te)&&(Vi=!0):(pe=!0,Nt.__version=V.version);let hn=Nt.currentProgram;(pe===!0||Vi===!0)&&(hn=Vi===!0?Ie(V,L,G,yt,Te):Zt(V,L,G),B&&V.isNodeMaterial&&B.onUpdateProgram(V,hn,Nt));let Hr=!1,Si=!1,Wi=!1,ce=hn.getUniforms(),$e=Nt.uniforms;if(xt.useProgram(hn.program)&&(Hr=!0,Si=!0,Wi=!0),V.id!==W&&(W=V.id,Si=!0),Hr||rt!==_){xt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ce.setValue(F,"projectionMatrix",_.projectionMatrix),ce.setValue(F,"viewMatrix",_.matrixWorldInverse);let We=ce.map.cameraPosition;We!==void 0&&We.setValue(F,on.setFromMatrixPosition(_.matrixWorld)),Me.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ce.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),rt!==_&&(rt=_,Si=!0,Wi=!0)}if(Nt.needsLights&&(vn.state.sunShadowMap.length>0&&ce.setValue(F,"sunShadowMap",vn.state.sunShadowMap,kt),vn.state.directionalShadowMap.length>0&&ce.setValue(F,"directionalShadowMap",vn.state.directionalShadowMap,kt),vn.state.spotShadowMap.length>0&&ce.setValue(F,"spotShadowMap",vn.state.spotShadowMap,kt),vn.state.pointShadowMap.length>0&&ce.setValue(F,"pointShadowMap",vn.state.pointShadowMap,kt)),G.isSkinnedMesh){ce.setOptional(F,G,"bindMatrix"),ce.setOptional(F,G,"bindMatrixInverse");let Re=G.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ce.setValue(F,"boneTexture",Re.boneTexture,kt))}G.isBatchedMesh&&(ce.setOptional(F,G,"batchingTexture"),ce.setValue(F,"batchingTexture",G._matricesTexture,kt),ce.setOptional(F,G,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",G._indirectTexture,kt),ce.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",G._colorsTexture,kt));let Fn=q.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&I.update(G,q,hn),(Si||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,ce.setValue(F,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&($e.envMapIntensity.value=L.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=cx()),Si){if(ce.setValue(F,"toneMappingExposure",A.toneMappingExposure),Nt.needsLights&&fe($e,Wi),_t&&V.fog===!0&&ft.refreshFogUniforms($e,_t),ft.refreshMaterialUniforms($e,V,st,K,w.state.transmissionRenderTarget[_.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Re=S,We=0;for(let Yn of w.state.lightProbeGridArray)Yn.texture!==null&&(Re.textures[We]=Yn.texture,Re.min[We]=Yn.boundingBox.min,Re.max[We]=Yn.boundingBox.max,Re.resolution[We]=Yn.resolution,Re.intensity[We]=Yn.intensity,We++);for(let Yn in Re)Re[Yn].length=We;$e.probesSH.value=Re.textures,$e.probesMin.value=Re.min,$e.probesMax.value=Re.max,$e.probesResolution.value=Re.resolution,$e.probesIntensity.value=Re.intensity}Vs.upload(F,ie(Nt),$e,kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Vs.upload(F,ie(Nt),$e,kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ce.setValue(F,"center",G.center),ce.setValue(F,"modelViewMatrix",G.modelViewMatrix),ce.setValue(F,"normalMatrix",G.normalMatrix),ce.setValue(F,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Re=V.uniformsGroups;for(let We=0,Yn=Re.length;We<Yn;We++){let ih=Re[We];Mt.update(ih,hn),Mt.bind(ih,hn)}}return hn}function fe(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function Ae(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(_,L,q){let V=Ot.get(_);V.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ot.get(_.texture).__webglTexture=L,Ot.get(_.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let q=Ot.get(_);q.__webglFramebuffer=L,q.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,q=0){tt=_,j=L,H=q;let V=null,G=!1,_t=!1;if(_){let yt=Ot.get(_);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(F.FRAMEBUFFER,yt.__webglFramebuffer),ht.copy(_.viewport),wt.copy(_.scissor),Kt=_.scissorTest,xt.viewport(ht),xt.scissor(wt),xt.setScissorTest(Kt),W=-1;return}else if(yt.__webglFramebuffer===void 0)kt.setupRenderTarget(_);else if(yt.__hasExternalTextures)kt.rebindTextures(_,Ot.get(_.texture).__webglTexture,Ot.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Vt=_.depthTexture;if(yt.__boundDepthTexture!==Vt){if(Vt!==null&&Ot.has(Vt)&&(_.width!==Vt.image.width||_.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(_)}}let Tt=_.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let zt=Ot.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(zt[L])?V=zt[L][q]:V=zt[L],G=!0):_.samples>0&&kt.useMultisampledRTT(_)===!1?V=Ot.get(_).__webglMultisampledFramebuffer:Array.isArray(zt)?V=zt[q]:V=zt,ht.copy(_.viewport),wt.copy(_.scissor),Kt=_.scissorTest}else ht.copy(Pt).multiplyScalar(st).round(),wt.copy(Qt).multiplyScalar(st).round(),Kt=le;if(q!==0&&(V=U),xt.bindFramebuffer(F.FRAMEBUFFER,V)&&xt.drawBuffers(_,V),xt.viewport(ht),xt.scissor(wt),xt.setScissorTest(Kt),G){let yt=Ot.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+L,yt.__webglTexture,q)}else if(_t){let yt=L;for(let Tt=0;Tt<_.textures.length;Tt++){let zt=Ot.get(_.textures[Tt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Tt,zt.__webglTexture,q,yt)}}else if(_!==null&&q!==0){let yt=Ot.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,q)}W=-1};function De(_){let L=Ot.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=Me.textureFormatReadable(_.format),L.__typeReadable=Me.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,q,V,G,_t,Dt,yt=0){if(!(_&&_.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ot.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let zt=xt.getBoundFramebuffer(F.READ_FRAMEBUFFER);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);try{let Vt=_.textures[yt],ae=Vt.format,Ft=Vt.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let se=De(Vt);if(se.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-V&&q>=0&&q<=_.height-G&&F.readPixels(L,q,V,G,ct.convert(ae),ct.convert(Ft),_t)}finally{xt.bindFramebuffer(F.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(_,L,q,V,G,_t,Dt,yt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ot.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Dt!==void 0&&(Tt=Tt[Dt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(L>=0&&L<=_.width-V&&q>=0&&q<=_.height-G){let zt=xt.getBoundFramebuffer(F.READ_FRAMEBUFFER);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Tt);let Vt=_.textures[yt],ae=Vt.format,Ft=Vt.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+yt);let se=De(Vt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(L,q,V,G,ct.convert(ae),ct.convert(Ft),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(F.READ_FRAMEBUFFER,zt);let Te=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Mu(F,Te,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Oe),F.deleteSync(Te),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,q=0){let V=Math.pow(2,-q),G=Math.floor(_.image.width*V),_t=Math.floor(_.image.height*V),Dt=L!==null?L.x:0,yt=L!==null?L.y:0;kt.setTexture2D(_,0),xt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Dt,yt,G,_t),xt.unbindTexture()},this.copyTextureToTexture=function(_,L,q=null,V=null,G=0,_t=0){let Dt,yt,Tt,zt,Vt,ae,Ft,se,Oe,Te=_.isCompressedTexture?_.mipmaps[_t]:_.image;if(q!==null)Dt=q.max.x-q.min.x,yt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Vt=q.min.y,ae=q.isBox3?q.min.z:0;else{let ce=Math.pow(2,-G);Dt=Math.floor(_.width*ce),yt=Math.floor(_.height*ce),_.isDataArrayTexture?Tt=Te.depth:_.isData3DTexture?Tt=Math.floor(Te.depth*ce):Tt=1,zt=0,Vt=0,ae=0}V!==null?(Ft=V.x,se=V.y,Oe=V.z):(Ft=0,se=0,Oe=0);let be=ct.convert(L.format),cn=ct.convert(L.type),Nt;L.isData3DTexture?(kt.setTexture3D(L,0),Nt=F.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),Nt=F.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),Nt=F.TEXTURE_2D),xt.activeTexture(F.TEXTURE0),xt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,L.flipY),xt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),xt.pixelStorei(F.UNPACK_ALIGNMENT,L.unpackAlignment);let vn=xt.getParameter(F.UNPACK_ROW_LENGTH),pe=xt.getParameter(F.UNPACK_IMAGE_HEIGHT),Vi=xt.getParameter(F.UNPACK_SKIP_PIXELS),hn=xt.getParameter(F.UNPACK_SKIP_ROWS),Hr=xt.getParameter(F.UNPACK_SKIP_IMAGES);xt.pixelStorei(F.UNPACK_ROW_LENGTH,Te.width),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Te.height),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,zt),xt.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,ae);let Si=_.isDataArrayTexture||_.isData3DTexture,Wi=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let ce=Ot.get(_),$e=Ot.get(L),Fn=Ot.get(ce.__renderTarget),Re=Ot.get($e.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,Fn.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let We=0;We<Tt;We++)Si&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(_).__webglTexture,G,ae+We),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,_t,Oe+We)),F.blitFramebuffer(zt,Vt,zt+Dt,Vt+yt,Ft,se,Ft+Dt,se+yt,F.DEPTH_BUFFER_BIT,F.NEAREST);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||_.isRenderTargetTexture||Ot.has(_)){let ce=Ot.get(_),$e=Ot.get(L);xt.bindFramebuffer(F.READ_FRAMEBUFFER,k),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Y);for(let Fn=0;Fn<Tt;Fn++)Si?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ce.__webglTexture,G,ae+Fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,G),Wi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,_t,Oe+Fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,_t),G!==0?F.blitFramebuffer(zt,Vt,zt+Dt,Vt+yt,Ft,se,Ft+Dt,se+yt,F.COLOR_BUFFER_BIT,F.NEAREST):Wi?F.copyTexSubImage3D(Nt,_t,Ft,se,Oe+Fn,zt,Vt,Dt,yt):F.copyTexSubImage2D(Nt,_t,Ft,se,zt,Vt,Dt,yt);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Wi?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(Nt,_t,Ft,se,Oe,Dt,yt,Tt,be,cn,Te.data):L.isCompressedArrayTexture?F.compressedTexSubImage3D(Nt,_t,Ft,se,Oe,Te.width,Te.height,Tt,be,Te.data):F.texSubImage3D(Nt,_t,Ft,se,Oe,Dt,yt,Tt,be,cn,Te):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Ft,se,Dt,yt,be,cn,Te.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Ft,se,Te.width,Te.height,be,Te.data):F.texSubImage2D(F.TEXTURE_2D,_t,Ft,se,Dt,yt,be,cn,Te);xt.pixelStorei(F.UNPACK_ROW_LENGTH,vn),xt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe),xt.pixelStorei(F.UNPACK_SKIP_PIXELS,Vi),xt.pixelStorei(F.UNPACK_SKIP_ROWS,hn),xt.pixelStorei(F.UNPACK_SKIP_IMAGES,Hr),_t===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&F.generateMipmap(Nt),xt.unbindTexture()},this.initRenderTarget=function(_){Ot.get(_).__webglFramebuffer===void 0&&kt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?kt.setTextureCube(_,0):_.isData3DTexture?kt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?kt.setTexture2DArray(_,0):kt.setTexture2D(_,0),xt.unbindTexture()},this.resetState=function(){j=0,H=0,tt=null,xt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ke=Math.PI*2,ne=(s,t,e)=>s<t?t:s>e?e:s,rn=(s,t,e)=>s+(t-s)*e,Ze=(s,t,e)=>{let n=ne((e-s)/(t-s),0,1);return n*n*(3-2*n)},rd=s=>1-Math.pow(1-ne(s,0,1),3),ad=s=>s>=1?1:1-Math.pow(2,-10*ne(s,0,1)),od=s=>(s=ne(s,0,1),s*s*s),rl=s=>(s=ne(s,0,1),s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2),re=(s,t,e,n)=>n>0?s+(t-s)*(1-Math.exp(-e*n)):t;function Or(s){let t=s;return()=>(t=t*16807%2147483647,t/2147483647)}function An(s,t){let e=document.createElement("canvas");return e.width=Math.round(s),e.height=Math.round(t),e}function Nn(s,t={}){let e=new cr(s);return e.colorSpace=t.linear?Wn:Je,e.anisotropy=t.aniso||8,t.repeat&&(e.wrapS=e.wrapT=Ai),e.generateMipmaps=t.mips!==!1,t.mips===!1&&(e.minFilter=nn),e}var Oy=new Rt("#22C7B6"),hx=matchMedia("(max-width:559px),(max-width:759px) and (min-height:521px),(max-width:1099px) and (max-aspect-ratio:20/23)"),gn=()=>hx.matches;var ux="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",al=(s,t,e={})=>new Jt({vertexShader:ux,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),ol=class{constructor(t){this.R=t,this.cam=new vi(-1,1,1,-1,0,1),this.scene=new ti,this.quad=new Wt(new fn(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.bloom=!0,this.samples=4,this.levels=3,this.rt=null,this.mips=[];let e={value:null},n={value:new Ct};this.first=al(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o * px).rgb; c = min(c, vec3(24.)); float l = max(c.r, max(c.g, c.b)); float k = max(l - 1.02, 0.); return c * (k / (k + 1.1)) / (1. + l * .10); }
      void main(){ gl_FragColor = vec4((s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .25, 1.); }`,{t:{value:null},px:{value:new Ct}}),this.down=al("uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + px * vec2(-1.,-1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,1.)).rgb; gl_FragColor = vec4(c / 8., 1.); }",{t:e,px:n}),this.up=al("uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv + px * vec2(-2.,0.)).rgb + texture2D(t, vUv + px * vec2(2.,0.)).rgb + texture2D(t, vUv + px * vec2(0.,2.)).rgb + texture2D(t, vUv + px * vec2(0.,-2.)).rgb + 2. * (texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,1.)).rgb + texture2D(t, vUv + px * vec2(-1.,-1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb); gl_FragColor = vec4(c / 12. * k + texture2D(b, vUv).rgb, 1.); }",{t:{value:null},b:{value:null},px:{value:new Ct},k:{value:1}}),this.final=al(`uniform sampler2D t, b; uniform float uBloom, uExp, uFade, uSeed, uAspect; uniform float uFx; uniform vec2 pb, pt; varying vec2 vUv;
      vec3 neutral(vec3 c){ const float s0 = .8 - .04, ds = .15; float x = min(c.r, min(c.g, c.b)); float o = x < .08 ? x - 6.25 * x * x : .04; c -= o * .55; float p = max(c.r, max(c.g, c.b)); if (p < s0) return c; const float d = 1. - s0; float np = 1. - d * d / (p + d - s0); c *= np / p; float g = 1. - 1. / (ds * (p - np) + 1.); return mix(c, vec3(np), g); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uSeed) * 43758.5453); }
      vec3 T(vec2 o){ vec3 c = texture2D(t, vUv + o * pt).rgb; return c / (1. + max(c.r, max(c.g, c.b))); } float Y(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
      // smooths stair-stepped edges on machines where drawing every edge four times costs too much
      vec3 edges(){ vec3 m = T(vec2(0.)); float a = Y(T(vec2(-1.))), b = Y(T(vec2(1., -1.))), d = Y(T(vec2(-1., 1.))), e = Y(T(vec2(1.))), y = Y(m), lo = min(y, min(min(a, b), min(d, e))), hi = max(y, max(max(a, b), max(d, e))); if (hi - lo > max(.012, hi * .07)) { vec2 g = vec2((d + e) - (a + b), (a + d) - (b + e)); g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a + b + d + e) * .03125, .0078)), -8., 8.); vec3 A = .5 * (T(g * -.1667) + T(g * .1667)), B = A * .5 + .25 * (T(g * -.5) + T(g * .5)); float q = Y(B); m = q < lo || q > hi ? A : B; } return m / max(1. - max(m.r, max(m.g, m.b)), .02); }
      void main(){ vec3 c = uFx > .5 ? edges() : texture2D(t, vUv).rgb; if (uBloom > 0.) c += (texture2D(b, vUv + pb * vec2(.5, .25)).rgb + texture2D(b, vUv + pb * vec2(-.25, .5)).rgb + texture2D(b, vUv + pb * vec2(-.5, -.25)).rgb + texture2D(b, vUv + pb * vec2(.25, -.5)).rgb) * .25 * uBloom; c *= uExp; vec2 q = (vUv - .5) * vec2(mix(1., uAspect, .35), 1.); c *= 1. - .34 * smoothstep(.32, .98, length(q)); c = neutral(max(c, 0.)) * uFade;
        c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (h(gl_FragCoord.xy) - .5) / 170.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},uBloom:{value:.92},pb:{value:new Ct},pt:{value:new Ct},uFx:{value:0},uExp:{value:1},uFade:{value:1},uSeed:{value:0},uAspect:{value:1}})}size(t,e){if(this.w===t&&this.h===e&&this.rt&&this.rt.samples===this.samples)return;this.w=t,this.h=e,this.dispose();let n={type:pn,depthBuffer:!0,samples:this.samples,colorSpace:mi};this.rt=new je(t,e,n);let i=t>>2,r=e>>2;this.mips=[];for(let a=0;a<=this.levels;a++)this.mips.push([0,1].map(()=>new je(Math.max(2,i),Math.max(2,r),{type:pn,depthBuffer:!1}))),i>>=1,r>>=1}warm(){let t=this.R,e=i=>{let r=new ti;return i.forEach(a=>{let o=new Wt(this.quad.geometry,a);o.frustumCulled=!1,r.add(o)}),r};t.setRenderTarget(this.mips[0][0]);let n=t.compileAsync(e([this.first,this.down,this.up]),this.cam);return t.setRenderTarget(null),Promise.all([n,t.compileAsync(e([this.final]),this.cam)])}dispose(){this.rt&&this.rt.dispose(),this.mips.forEach(t=>t.forEach(e=>e.dispose()))}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e,n){let i=this.R;i.setRenderTarget(this.rt),i.clear(),i.render(t,e);let r=this.final.uniforms;if(this.bloom){let o=this.mips;this.first.uniforms.t.value=this.rt.texture,this.first.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.first,o[0][0]);for(let c=1;c<o.length;c++)this.down.uniforms.t.value=o[c-1][0].texture,this.down.uniforms.px.value.set(1/o[c-1][0].width,1/o[c-1][0].height),this.pass(this.down,o[c][0]);let l=o[o.length-1][0];for(let c=o.length-2;c>=0;c--){let h=this.up.uniforms;h.t.value=l.texture,h.b.value=o[c][0].texture,h.px.value.set(1/l.width,1/l.height),h.k.value=1.05,this.pass(this.up,o[c][1]),l=o[c][1]}r.b.value=l.texture,r.pb.value.set(1/l.width,1/l.height)}r.t.value=this.rt.texture,r.pt.value.set(1/this.w,1/this.h),r.uFx.value=this.samples?0:1,r.uSeed.value=n||0,r.uAspect.value=this.w/this.h;let a=r.uBloom.value;this.bloom||(r.uBloom.value=0),this.pass(this.final,null),r.uBloom.value=a}};var $c=(s=16)=>new Promise(t=>setTimeout(t,s));async function ls(s){let t=s.getContext(),e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(e){t.flush();for(let n=0;n<900&&!t.isContextLost()&&t.getSyncParameter(e,t.SYNC_STATUS)!==t.SIGNALED;n++)await $c(n<40?1:14);t.deleteSync(e)}}function ld(s,t,e,n,i=null){let r=s.getRenderTarget();s.setRenderTarget(t);let a=s.compileAsync(e,n,i);return s.setRenderTarget(r),a}async function cd(s,t,e){let n=new Bi(s),i=n._cubeMapGenerator,r=[];i&&i.render&&(n._cubeMapGenerator={render:(o,l,c)=>r.push([o,l,c,Object.fromEntries(Object.entries(c.uniforms).map(([h,u])=>[h,u.value]))]),dispose(){}});let a=n.fromScene(t,0,.1,100,{size:e});if(await ls(s),r.length){let o=new Set,l=new vi;for(let[c,,h]of r)o.has(h)||(o.add(h),await ld(s,c,new Wt(new yn,h),l).catch(()=>0));for(let[c,h,u,d]of r){for(let f in d)u.uniforms[f].value=d[f];i.render(c,h,u),await ls(s)}n._cubeMapGenerator=i}return n.dispose(),a}async function hd(s,t,e,n,i=()=>{}){let r=new Set,a=[],o=[],l=[],c=30,h=n.layers.mask,u=sn.prototype.onBeforeRender;e.traverse(v=>{if(v.isLight&&l.push(v),!(!(v.isMesh||v.isPoints||v.isLine||v.isSprite)||!v.material))for(let p of[].concat(v.material)){let g=p.uuid+!!v.isInstancedMesh+!!v.isSkinnedMesh;r.has(g)||(r.add(g),a.push(v))}});let d=0,f=async()=>{for(;d<a.length;){let v=a[d++];await ld(s,t,{traverse:p=>p(v),traverseVisible(){}},n,e).catch(()=>0),i(d/a.length*.6),await $c()}};await Promise.all([f(),f(),f()]),await ls(s);for(let v of[...s.info.programs])v.getUniforms(),v.getAttributes(),await $c(0);e.traverseVisible(v=>{(v.isMesh||v.isPoints||v.isLine||v.isSprite)&&v.layers.mask&&v.onBeforeRender===u&&o.push(v)});let x=new je(4,4,{type:t?t.texture.type:pn,colorSpace:mi});for(let v of l)v.layers.enable(c);n.layers.set(c);try{for(let v=0;v<o.length;v+=4){let p=o.slice(v,v+4),g=p.map(M=>M.frustumCulled);for(let M of p)M.layers.enable(c),M.frustumCulled=!1;s.setRenderTarget(x),s.render(e,n),s.setRenderTarget(null),p.forEach((M,T)=>{M.layers.disable(c),M.frustumCulled=g[T]}),await ls(s),i(.6+v/o.length*.35)}}finally{for(let v of l)v.layers.disable(c);n.layers.mask=h,x.dispose()}}function ud(s,t={}){let e=new ti,n=new Wt(new Pi(60,48,24),new Jt({side:Xe,depthWrite:!1,vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec3 p; void main(){ float y = normalize(p).y; vec3 c = mix(vec3(.010,.020,.034), vec3(.022,.040,.064), smoothstep(-.1, .9, y)); c += vec3(.02,.30,.27) * exp(-abs(y + .10) * 9.) * .75; c += vec3(.42,.26,.13) * exp(-abs(y + .16) * 16.) * .30; c = mix(c, vec3(.004,.010,.016), 1. - smoothstep(-.5, -.14, y)); gl_FragColor = vec4(c, 1.); }"}));e.add(n);let i=(l,c,h,u,d,f=0,x=1)=>{let v=new Wt(new fn(l,c),new Jt({side:Be,transparent:!0,blending:Ge,depthWrite:!1,uniforms:{c:{value:new Rt(...u).multiplyScalar(d)},s:{value:x}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 c; uniform float s; varying vec2 u; void main(){ vec2 a = 1. - pow(abs(u), vec2(mix(10., 2., s))); gl_FragColor = vec4(c * a.x * a.y, 1.); }"}));return v.position.set(...h),v.lookAt(0,0,0),v.rotateZ(f),e.add(v),v};i(12,7,[0,12,3],[.9,.96,1],1.5),i(1.7,18,[-13,1.5,5],[1,.98,.95],17,0,.7),i(1.6,18,[13,1.5,4],[.82,.93,1],16,0,.7);for(let[l,c,h,u]of[[-22.5,2,.55,1.5],[-29,3,1.5,.85],[-47,3,1.1,1.6],[24,2,.55,1.4],[31,3,1.6,.8],[50,3,1.2,1.5]]){let d=l*Math.PI/180,f=c*Math.PI/180;i(h,11,[14*Math.sin(d)*Math.cos(f),14*Math.sin(f),14*Math.cos(d)*Math.cos(f)],[.88,.96,1],u,l<0?-.34:.34,.35)}i(5,12,[6.4,1.5,-12.5],[.1,.92,.82],2.9),i(3.2,12,[-7.4,2.5,-12],[.8,.92,1],1.5),i(3,9,[13,3,-6],[.7,.9,1],4),i(3,9,[-13,3,-6],[1,.92,.84],3.4),i(12,2.4,[0,-5.5,12],[.3,.95,.88],.55),i(.7,.7,[5,8,11],[1,1,1],34,0,.4),i(.6,.6,[-6,9,8],[1,.96,.9],30,0,.4);let r=()=>e.traverse(l=>{l.geometry&&l.geometry.dispose(),l.material&&l.material.dispose()});if(t.calm)return cd(s,e,t.size||512).then(l=>(r(),l.texture));let a=new Bi(s),o=a.fromScene(e,0,.1,100,{size:t.size||512});return a.dispose(),r(),o.texture}var Mn=5.6,qn=1.06,cs=Math.asin(qn/Mn),Br=-Mn*Math.cos(cs),Jc=.4,ll=12,Un=6,dx=new N(0,Br,0);function bn(s,t,e=0,n=new N){let i=cs+s/Mn,r=Mn+e;return n.set(r*Math.sin(i)*Math.sin(t),Br+r*Math.cos(i),-r*Math.sin(i)*Math.cos(t))}var Rn=s=>s<=30?.16+3.55*Math.sqrt(s/30):4.15+.55*Math.min(1,Math.log2(s/30)/3.6),jc=`precision highp float;
#define R ${Mn.toFixed(4)}
#define TH0 ${cs.toFixed(6)}
#define PITCH ${Jc.toFixed(3)}
#define AVE ${ll.toFixed(1)}
#define PI2 6.28318530718
uniform float uT, uOn, uFlat, uDay, uAlive, uCy; uniform vec4 uP[${Un}]; uniform vec3 uPc[${Un}]; uniform vec3 uSun, uSunV, uGlow, uAtmo;
float sq(float x){ return x * x; }
float h1(float p){ return fract(sin(p * 127.1 + 11.7) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`,dd="vec3 haze(vec3 c, vec3 up, vec3 V, float k){ float f = pow(max(1. - max(dot(up, V), 0.), 1e-5), 3.2); float sun = pow(max(dot(-V, normalize(uSunV + vec3(0., .12, 0.))), 0.), 5.); vec3 a = uAtmo * (.34 + .30 * uDay) + vec3(1.0, .50, .22) * sun * (.10 + 1.5 * uDay); return mix(c, a, clamp(f * k, 0., 1.)); }",fx="varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",px=jc+dd+`uniform float uRg, uRmax; uniform vec4 uRings; varying vec3 vW;
float line(float d, float w, float aa){ return (1. - smoothstep(w - aa * .5, w + aa, abs(d))) * min(1., w * 2.2 / max(aa, 1e-5)); }
void main(){
  vec3 q = vW - vec3(0., uCy, 0.), n = normalize(q); float th = acos(clamp(n.y, -1., 1.)), s = R * (th - TH0), phi = atan(n.x, -n.z), rad = R * sin(th);
  vec3 V = normalize(cameraPosition - vW); float px = length(vec2(dFdx(s), dFdy(s))) + 1e-5; float px2 = length(vec3(dFdx(q.x), dFdx(q.y), dFdx(q.z))) + 1e-5;
  float j = floor(s / PITCH + .5), ds = s - j * PITCH; float k = phi / PI2 * AVE, ka = floor(k + .5), da = (k - ka) / AVE * PI2 * rad;
  float rR = line(ds, .030, px) * step(-.5, j), rA = line(da, .042, px2), road = max(rR, rA);
  vec3 col = mix(vec3(.0085, .0155, .026), vec3(.0035, .0065, .011), road);
  col += vec3(.030, .115, .108) * exp(-abs(ds) * 34.) * .30 + vec3(.115, .082, .045) * exp(-abs(da) * 26.) * .34;
  // traffic: streaks of light on two lanes of every street
  { float lane = sign(ds), dl = abs(ds) - .012; float radj = R * sin(TH0 + j * PITCH / R), N = floor(radj * 7.); float u = phi / PI2 * N - uT * (.55 + .5 * h1(j + lane * 3.)) * lane, c = floor(u), f = fract(u); float on = step(.60, h2(vec2(mod(c, N), j * 7. + lane))); float car = on * smoothstep(0., .04, f) * (1. - smoothstep(.04, .42, f)); car *= line(dl, .0045, px); col += mix(vec3(.05, .95, .80), vec3(1.25, .86, .50), step(0., lane)) * car * 1.5 * rR; }
  { float lane = sign(da), dl = abs(da) - .017; float u = s * 5.2 - uT * (1.0 + .4 * h1(ka)) * lane, c = floor(u), f = fract(u); f = lane > 0. ? 1. - f : f; float on = step(.42, h2(vec2(c, ka * 5. + lane))); float car = on * smoothstep(0., .04, f) * (1. - smoothstep(.04, .5, f)); car *= line(dl, .0055, px2); col += mix(vec3(1.3, .80, .42), vec3(.07, .95, .82), step(0., lane)) * car * 2.0 * rA * step(0., s); }
  // walking-time rings for the neighbourhood view
  if (uRg > .001) { for (int i = 0; i < 4; i++) { float d = s - uRings[i]; float a = line(d, .0085, px); float dash = smoothstep(.30, .36, abs(fract(phi / PI2 * 160.) - .5)); col += vec3(.10, .90, .80) * a * (1. - .55 * dash) * uRg * 1.5 * (1. - smoothstep(uRmax - .4, uRmax, s)); } }
  float gl = exp(-max(s, 0.) * 1.9); col += uGlow * gl * .075;
  float hot = 0.; vec3 wave = vec3(0.);
  for (int i = 0; i < ${Un}; i++) { float d = s - uP[i].x, w = uP[i].z; float b = exp(-d * d / (w * w)); float tail = d < 0. ? exp(d * 1.5) : 0.; wave += uPc[i] * uP[i].y * (b * (.42 + 1.5 * road) + tail * .16 * (.4 + road)); hot += b * uP[i].y; }
  col += wave;
  float on = (1. - smoothstep(uOn - .8, uOn, s)); col *= mix(.10, 1., on); col += vec3(.10, 1.1, .95) * exp(-sq((s - uOn) / .22)) * step(.02, uOn) * step(uOn, 7.6);
  float nl = max(dot(n, uSun), 0.); col += (vec3(.060, .062, .066) * (1. - .35 * road)) * vec3(1.9, .98, .50) * nl * uDay * 2.6; col += vec3(.010, .016, .026) * max(dot(n, normalize(vec3(-.5, .8, .35))), 0.);
  vec3 plain = vec3(.0055, .010, .017) + vec3(.02, .22, .20) * line(ds, .004, px) * .35 + uGlow * gl * .12 + wave * .35; col = mix(col, plain, uFlat);
  gl_FragColor = vec4(haze(col, n, V, .62), 1.);
}`,mx=jc+`attribute vec4 aA, aB; varying vec3 vL, vN, vW, vU; flat varying vec4 vS; flat varying vec2 vD; varying vec3 vWave;
void main(){
  float s = aA.x, phi = aA.y; float grow = (1. - smoothstep(uOn - 1.0, uOn, s)); grow = grow * grow * (3. - 2. * grow) * (1. - uFlat); float bump = 0.; vWave = vec3(0.);
  for (int i = 0; i < ${Un}; i++) { float d = s - uP[i].x, w = uP[i].z * 1.35; float b = exp(-d * d / (w * w)) * uP[i].y; bump += b; vWave += uPc[i] * b; }
  float hh = aB.x * grow * (1. + bump * .55) * (1. + .035 * uAlive * sin(uT * 1.3 + aB.y * 40.)); vec3 l = vec3(position.x * aA.z, position.y * hh, position.z * aA.w);
  float th = TH0 + s / R, st = sin(th), ct = cos(th), sp = sin(phi), cp = cos(phi); vec3 up = vec3(st * sp, ct, -st * cp), e1 = vec3(cp, 0., sp), e2 = vec3(-ct * sp, st, ct * cp);
  vec3 w = vec3(0., uCy, 0.) + up * (R - .004 + l.y) + e1 * l.x + e2 * l.z; vL = vec3(l.x, position.y * aB.x, l.z); vN = up * normal.y + e1 * normal.x + e2 * normal.z; vU = up; vW = w; vS = vec4(aB.yz, abs(normal.x) > .5 ? 1. : 0., aB.w); vD = vec2(aA.z, aA.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (grow < .004) gl_Position = vec4(2., 2., 2., 1.);
}`,gx=jc+dd+`varying vec3 vL, vN, vW, vU; flat varying vec4 vS; flat varying vec2 vD; varying vec3 vWave;
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), up = normalize(vU); float seed = vS.x, tint = vS.y, H = vS.w; vec3 col; float day = max(dot(N, uSun), 0.) * uDay;
  float fres = pow(max(1. - max(dot(N, V), 0.), 1e-5), 4.);
  if (dot(N, up) < .5) {
    float wd = vS.z > .5 ? vD.y : vD.x, u = clamp(vS.z > .5 ? vL.z : vL.x, -wd * .5, wd * .5), y = clamp(vL.y, 0., H); // walls seen edge-on can hand over values from far outside themselves
    vec3 wv = clamp(vWave, 0., 4.); float nW = max(2., floor(wd / (.030 + .016 * seed))), ch = .038 + .014 * h1(seed * 91.);
    vec2 g = vec2((u / wd + .5) * nW, y / ch); vec2 fw = fwidth(g); float a = max(fw.x, fw.y); vec2 c = floor(g), f = fract(g); float e = min(.45, .06 + a * .6);
    float win = smoothstep(.12 - e * .4, .12 + e, f.x) * (1. - smoothstep(.88 - e, .88 + e * .4, f.x)) * smoothstep(.20 - e * .4, .20 + e, f.y) * (1. - smoothstep(.84 - e, .84 + e * .4, f.y));
    float r = h2(c + seed * 73.1 + vS.z * 17.), row = step(.90, h2(vec2(c.y, seed * 31.))), tw = h2(c + floor(uT * .11 + r * 9.) * .37 + seed); float occ = mix(.10, .62, h1(seed * 47.)); float lit = max(step(1. - occ * .74, r), row * step(.25, r)) * step(.08, tw); float br = .26 + 1.5 * pow(h2(c.yx + seed * 5.3), 3.);
    vec3 warm = mix(vec3(1.0, .70, .40), vec3(1.0, .84, .62), h1(seed * 7.)), cool = vec3(.62, .86, 1.0), teal = vec3(.18, .92, .80); vec3 wc = mix(warm, cool, step(.70, fract(tint * 7.3))); wc = mix(wc, teal, step(.955, r));
    // windows a few pixels wide would sparkle: as they get small their light goes over into an even glow, livelier by groups of rooms than by single ones
    float gr = h2(floor(c / vec2(3., 4.)) + seed * 19.7), even = occ * (.115 + .19 * gr * gr); float pat = mix(win * lit * br, even, smoothstep(.20, .60, a));
    vec3 body = vec3(.0062, .0115, .0200) * (.50 + .9 * y / max(H, .01)); body += vec3(.020, .040, .058) * max(dot(N, normalize(vec3(-.55, .35, .60))), 0.) * .60; body += vec3(.06, .15, .20) * fres * .26;
    col = body + wc * pat * .95 * (1. - .35 * uDay) + mix(vec3(.10, .44, .40), vec3(.55, .34, .17), step(.5, h1(seed * 3.))) * exp(-y * 27.) * .24;
    float fy = fwidth(vL.y) + 1e-5, crown = smoothstep(H - .0088 - fy * 1.5, H - .0070 - fy * .3, y) * step(.86, h1(seed * 13.)); vec3 cc = mix(vec3(.10, 1.0, .86), mix(vec3(1.2, .80, .38), vec3(.95, .98, 1.), step(.6, h1(seed * 29.))), step(.5, h1(seed * 17.))); col += cc * crown * .95 * min(1., .0062 / fy);
    col += wv * (.10 + win * .95 + smoothstep(.0, 1., y / max(H, .01)) * .28); col += vec3(.115, .108, .104) * vec3(2.1, 1.02, .50) * day * 3.0 * (.45 + .55 * smoothstep(0., .8, y / max(H, .01))) * (1. - .5 * win) + vec3(2.4, 1.15, .52) * win * day * .75;
  } else {
    float e = min(vD.x * .5 - abs(vL.x), vD.y * .5 - abs(vL.z)), pw = fwidth(e) + 1e-5; float ed = (1. - smoothstep(.0035, .0035 + pw * 1.6, e)) * min(1., .0045 / pw);
    col = vec3(.0072, .0128, .0205) + vec3(.02, .04, .055) * fres * .5; col += mix(vec3(.05, .52, .46), vec3(.10, .15, .20), step(.36, tint)) * ed * .55 + clamp(vWave, 0., 4.) * (.20 + ed * 1.5); col += vec3(.115, .108, .104) * vec3(2.1, 1.02, .50) * day * 2.2;
    float bc = step(.93, seed) * (1. - smoothstep(.004, .010, length(vL.xz))) * step(.25, H); col += vec3(2.6, .30, .16) * bc * (.35 + .65 * step(.5, fract(uT * .6 + seed * 9.)));
  }
  float s0 = length(vW.xz); col += uGlow * (uCy > -7. ? 1. : 0.) * exp(-max(s0 - ${qn.toFixed(2)}, 0.) * 1.7) * max(dot(N, normalize(vec3(-vW.x, .55, -vW.z))), 0.) * .13;
  gl_FragColor = vec4(haze(col, up, V, mix(.30, .10, clamp(vL.y * 3., 0., 1.)) + .06 * uDay), 1.);
}`,xx=`precision highp float; uniform vec3 uSunV, uAtmo; uniform float uDay, uRise, uCy, uWarm, uNeb; varying vec3 vD;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
void main(){ vec3 rd = normalize(vD), oc = cameraPosition - vec3(0., uCy, 0.); float b = dot(oc, rd), cl = b < 0. ? sqrt(max(dot(oc, oc) - b * b, 0.)) : length(oc); float alt = max(cl - ${Mn.toFixed(3)}, 0.); float sun = max(dot(rd, uSunV), 0.);
  vec3 col = mix(vec3(.0016, .0034, .0074), vec3(.0036, .0092, .0170), exp(-alt * .55)); float az = pow(max(dot(normalize(rd.xz + 1e-4), normalize(uSunV.xz + 1e-4)), 0.), 5.);
  col += uAtmo * (exp(-alt * 9.) * (.85 + .5 * uDay) + exp(-alt * 2.4) * (.10 + .12 * uDay)); col += vec3(1.05, .50, .24) * (exp(-alt * mix(13., 4.2, uDay)) * (.42 * uWarm + .95 * uDay) + exp(-alt * mix(2.6, 1.5, uDay)) * (.012 * uWarm + .085 * uDay)) * az * uRise; col += vec3(1., .80, .55) * (pow(sun, 2600.) * (10. * uWarm + 13. * uDay) + pow(sun, 260.) * .42 * uDay + pow(sun, 34.) * (.16 * uWarm + .34 * uDay)) * uRise * smoothstep(-.02, .06, cl - ${Mn.toFixed(3)});
  if (uNeb > 0.) { // a faint band of far light across the night sky
    float d = dot(rd, vec3(.397, -.859, -.323)); vec2 q = vec2(dot(rd, vec3(.787, .5, -.361)), d * 2.) * 3.6; float n = vn(q * 1.3 + 3.1) * .62 + vn(q * 3.4 - 1.7) * .38, m = vn(q * .7 + 9.4);
    float band = exp(-d * d * 17.) * smoothstep(.30, .86, n) * (.55 + .45 * m) + exp(-d * d * 3.2) * .07; col += mix(vec3(.008, .030, .046), vec3(.022, .018, .052), smoothstep(.40, .85, m)) * band * .8 * uNeb * (1. - uDay) * smoothstep(.04, .8, alt); }
  gl_FragColor = vec4(col, 1.); }`,cl=class{constructor(t,e={}){let n=!!e.small;this.root=new we,t.add(this.root);let i=this.U={uT:{value:0},uOn:{value:0},uFlat:{value:0},uDay:{value:0},uAlive:{value:1},uSun:{value:new N(.7,-.12,-.7).normalize()},uSunV:{value:new N(-.2,-.12,-.97).normalize()},uWarm:{value:1},uNeb:{value:1},uGlow:{value:new Rt(.35,.75,.85)},uAtmo:{value:new Rt(.03,.205,.235)},uP:{value:Array.from({length:Un},()=>new ue(-9,0,.3,0))},uPc:{value:Array.from({length:Un},()=>new Rt(.1,1,.85))},uRg:{value:0},uRmax:{value:9},uRise:{value:1},uCy:{value:Br},uRings:{value:new ue(Rn(5),Rn(10),Rn(20),Rn(30))}};this.pulses=Array.from({length:Un},()=>({t:-99,v:2.4,k:0,w:.3})),this.pi=0,this.time=0;let r=new Pi(Mn,n?120:176,n?60:84,0,Ke,cs,2.25-cs);this.ground=new Wt(r,new Jt({vertexShader:fx,fragmentShader:px,uniforms:i})),this.ground.position.copy(dx),this.ground.renderOrder=2,this.root.add(this.ground),this.buildings(n);let a=this.sky=new Wt(new Pi(60,40,24),new Jt({side:Xe,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:xx}));a.frustumCulled=!1,a.renderOrder=3,t.add(a),this.stars(t,n?700:1300),this.still=!!e.still,this.meteor(t)}buildings(t){let e=Or(20261224),n=[],i=[],r=t?13:15;for(let u=0;u<r;u++){let d=u*Jc+.045,f=Jc-.09,x=d+f/2,v=Mn*Math.sin(cs+x/Mn),p=Ke/ll*v-.11,g=Math.max(1,Math.round(p/.42)),M=p/g;for(let T=0;T<ll;T++)for(let S=0;S<g;S++){let C=e(),w=C<.3?1:C<.82?2:3,m=e()<.34?1:2,E=(M-.035)/w,D=f/m;for(let A=0;A<w;A++)for(let O=0;O<m;O++){if(e()<(x<.5?.1:.055))continue;let B=d+D*(O+.5),U=-p/2+M*(S+.5)+(A-(w-1)/2)*E,k=(T+.5)/ll*Ke+U/v,Y=Ze(.1,2.5,B),j=1-.3*Ze(3.4,5.6,B),H=(.062+.3*Y*j)*(.45+1.05*Math.pow(e(),1.6));e()<.055*Y&&(H*=1.75+e()*.5),H=Math.min(H,.88);let tt=E*(.8+.14*e()),W=D*(.8+.14*e()),rt=e(),ht=e();if(n.push(B,k,tt,W),i.push(H,rt,ht,H),H>.24&&e()<.55){let wt=.56+e()*.2,Kt=H*(1.12+e()*.16);n.push(B,k,tt*wt,W*wt),i.push(Kt,rt*7.3%1,ht,Kt)}}}}let a=new yn(1,1,1);a.translate(0,.5,0);let o=new _i,l=[];for(let u=0;u<36;u++)u>=18&&u<24||l.push(a.index.array[u]);o.setIndex(l),o.setAttribute("position",a.attributes.position),o.setAttribute("normal",a.attributes.normal);let c=this.total=n.length/4;this.sA=new Float32Array(n),this.sB=new Float32Array(i),this.at=new Float32Array(c*3);for(let u=0;u<c;u++){let d=cs+n[u*4]/Mn,f=n[u*4+1],x=Mn+i[u*4]*.5;this.at.set([Math.sin(d)*Math.sin(f)*x,Math.cos(d)*x,-Math.sin(d)*Math.cos(f)*x],u*3)}this.dist=new Float32Array(c);let h=u=>{let d=new ii(new Float32Array(u),4);return d.setUsage(Lr),d};o.setAttribute("aA",h(n)),o.setAttribute("aB",h(i)),o.instanceCount=c,this.towers=new Wt(o,new Jt({vertexShader:mx,fragmentShader:gx,uniforms:this.U})),this.towers.frustumCulled=!1,this.towers.renderOrder=1,this.root.add(this.towers),this.count=o.instanceCount}view(t,e){this.cam=t;let n=t.position,i=this.U.uCy.value,r=t.matrixWorld.elements,a=this.last||(this.last={x:9e9}),o=Math.abs(n.x-a.x)+Math.abs(n.y-a.y)+Math.abs(n.z-a.z)+Math.abs(i-a.cy)+6*(Math.abs(r[8]-a.a)+Math.abs(r[9]-a.b)+Math.abs(r[10]-a.c))+Math.abs(t.fov-a.f)*.1+Math.abs(t.projectionMatrix.elements[8]-a.o)*2;if(!e&&o<.22)return;Object.assign(a,{x:n.x,y:n.y,z:n.z,cy:i,a:r[8],b:r[9],c:r[10],f:t.fov,o:t.projectionMatrix.elements[8]});let l=this.fr||(this.fr=new si),c=this.mx||(this.mx=new he);l.setFromProjectionMatrix(c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let h=l.planes,u=this.total,d=this.at,f=this.dist,x=[],v=n.x,p=n.y-i,g=n.z,M=Math.hypot(v,p,g),T=Math.max(-1,Math.min(1,Mn/M)),S=Math.acos(T);for(let D=0;D<u;D++){let A=d[D*3],O=d[D*3+1],B=d[D*3+2],U=Math.hypot(A,O,B),k=this.sB[D*4];if(Math.acos(Math.max(-1,Math.min(1,(A*v+O*p+B*g)/(U*M))))>S+Math.acos(Mn/(Mn+k*1.7))+.06)continue;let Y=!0,j=O+i;for(let H=0;H<4&&Y;H++){let tt=h[H];Y=tt.normal.x*A+tt.normal.y*j+tt.normal.z*B+tt.constant>-(k+.55)}Y&&(f[D]=(A-v)*(A-v)+(O-p)*(O-p)+(B-g)*(B-g),x.push(D))}x.sort((D,A)=>f[D]-f[A]);let C=this.towers.geometry,w=C.attributes.aA,m=C.attributes.aB,E=x.length;for(let D=0;D<E;D++){let A=x[D]*4,O=D*4;for(let B=0;B<4;B++)w.array[O+B]=this.sA[A+B],m.array[O+B]=this.sB[A+B]}for(let D of[w,m])D.clearUpdateRanges(),D.addUpdateRange(0,Math.max(4,E*4)),D.needsUpdate=!0;C.instanceCount=E,this.count=E}stars(t,e){let n=Or(77),i=new Float32Array(e*3),r=new Float32Array(e*2);for(let o=0;o<e;o++){let l=n()*1.5-.5,c=n()*Ke,h=Math.sqrt(Math.max(0,1-Math.min(1,l*l)));i.set([h*Math.cos(c)*50,l*50,h*Math.sin(c)*50],o*3),r.set([Math.pow(n(),5),n()],o*2)}let a=new Pe;a.setAttribute("position",new me(i,3)),a.setAttribute("k",new me(r,2)),this.uStar={uT:this.U.uT,uPx:{value:1},uK:{value:1}},this.star=new ji(a,new Jt({transparent:!0,depthWrite:!1,blending:Ge,uniforms:this.uStar,vertexShader:"attribute vec2 k; uniform float uT, uPx; varying float b; varying vec3 c; void main(){ float h = fract(k.y * 17.31); c = h > .86 ? vec3(1., .84, .66) : h < .2 ? vec3(.66, .80, 1.) : vec3(.82, .92, 1.); vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; float tw = .72 + .28 * sin(uT * (.6 + k.y * 2.2) + k.y * 60.); b = (.10 + .95 * k.x) * tw; gl_PointSize = (1.05 + 2.1 * k.x) * uPx; }",fragmentShader:"uniform float uK; varying float b; varying vec3 c; void main(){ float d = length(gl_PointCoord - .5); float a = (1. - smoothstep(.08, .5, d)); gl_FragColor = vec4(c * a * b * uK, 1.); }"})),this.star.frustumCulled=!1,this.star.renderOrder=-9,t.add(this.star)}meteor(t){let e=new Pe;this.metP=new Float32Array(9),e.setAttribute("position",new me(this.metP,3)),e.setAttribute("a",new me(new Float32Array([1,1,0]),1)),this.uMet={uK:{value:0}},this.met=new Wt(e,new Jt({transparent:!0,depthWrite:!1,side:Be,blending:Ge,uniforms:this.uMet,vertexShader:"attribute float a; varying float v; void main(){ v = a; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:"uniform float uK; varying float v; void main(){ gl_FragColor = vec4(vec3(.80, .95, 1.) * v * v * v * uK, 1.); }"})),this.met.frustumCulled=!1,this.met.renderOrder=-8,this.met.visible=!1,t.add(this.met),this.metT=-1,this.metWait=5+Math.random()*5,this.metA=new N,this.metD=new N}meteorStep(t){let e=this.cam;if(!this.met||!e||this.still)return;if(this.metT<0){if(this.metWait-=t,this.metWait>0||this.U.uDay.value>.3)return;this.metWait=7+Math.random()*11;let c=e.matrixWorld.elements,h=new N(c[0],c[1],c[2]),u=new N(c[4],c[5],c[6]),d=new N(-c[8],-c[9],-c[10]),f=Math.random()<.5?-1:1,x=Math.tan(e.fov*Math.PI/360);this.metA.copy(d).addScaledVector(h,-f*x*e.aspect*(.15+Math.random()*.6)).addScaledVector(u,x*(.3+Math.random()*.55)).normalize(),this.metD.copy(h).multiplyScalar(f).addScaledVector(u,-.22-Math.random()*.3).normalize(),this.metL=x*(.55+Math.random()*.5),this.metT=0,this.met.visible=!0}this.metT+=t/.85;let n=this.metT;if(n>=1){this.metT=-1,this.met.visible=!1;return}let i=50,r=this.metA.clone().addScaledVector(this.metD,this.metL*n).normalize(),a=this.metA.clone().addScaledVector(this.metD,this.metL*Math.max(0,n-.34)).normalize(),o=new N().crossVectors(r,this.metD).normalize().multiplyScalar(.045),l=this.metP;l[0]=r.x*i+o.x,l[1]=r.y*i+o.y,l[2]=r.z*i+o.z,l[3]=r.x*i-o.x,l[4]=r.y*i-o.y,l[5]=r.z*i-o.z,l[6]=a.x*i,l[7]=a.y*i,l[8]=a.z*i,this.met.geometry.attributes.position.needsUpdate=!0,this.uMet.uK.value=3.2*Math.sin(Math.PI*Math.min(1,n))*(1-this.U.uDay.value)}drop(t){this.dropY=t,this.ground.position.y=Br-t,this.U.uCy.value=Br-t}pulse(t={}){let e=this.pi=(this.pi+1)%Un,n=this.pulses[e];n.t=this.time-(t.delay?-t.delay:0),n.v=t.v||2.5,n.k=t.k||1,n.w=t.w||.3,n.s0=t.s0||-.55,this.U.uPc.value[e].copy(t.color||new Rt(.1,1,.85))}update(t){this.time+=t,this.U.uT.value=this.time,this.meteorStep(t),this.pulses.forEach((e,n)=>{let i=this.time-e.t,r=this.U.uP.value[n];if(i<0||i>4.2||e.k<=0){r.y=0,r.x=-9;return}r.x=e.s0+e.v*i,r.y=e.k*Math.pow(1-i/4.2,1.35)*Ze(0,.12,i),r.z=e.w*(1+i*.28)})}};function fd(s){let t={uT:s.uT,uP:s.uP,uPc:s.uPc,uGlow:s.uGlow,uDay:s.uDay,uOnk:{value:0},uScr:{value:new Rt(.5,.62,.75)},uTint:{value:.7},uMark:{value:1}},e=new Wt(new Qi(qn+.004,160),new Jt({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:t,vertexShader:"varying vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; uniform float uT, uOnk, uTint, uDay, uMark; uniform vec4 uP[${Un}]; uniform vec3 uPc[${Un}]; uniform vec3 uGlow, uScr; varying vec3 vP, vW;
      float sq(float x){ return x * x; } float p6(float x){ x = x * x; return x * x * x; }
      float arc(vec2 p, float r, float w, float a0){ float a = atan(p.y, p.x); float d = abs(length(p) - r); if (abs(a) < a0) { vec2 e = r * vec2(cos(a0), sin(a0)); d = length(vec2(p.x, abs(p.y)) - e); } return d - w; }
      void main(){ vec2 p = vP.xy; float r = length(p), z = -vP.y; vec3 V = normalize(cameraPosition - vW); float fr = pow(max(1. - max(V.y, 0.), 1e-5), 4.);
        float aa = fwidth(r) * 1.2 + 1e-5; vec3 e = vec3(0.); float k1 = 0., k2 = 0.;
        for (int i = 0; i < ${Un}; i++) { float d = (r - ${qn.toFixed(3)}) - uP[i].x; float b = exp(-d * d / .018) * uP[i].y; e += uPc[i] * b * .42; k1 += exp(-sq((.560 - ${qn.toFixed(3)} - uP[i].x) / .16)) * uP[i].y; k2 += exp(-sq((.880 - ${qn.toFixed(3)} - uP[i].x) / .16)) * uP[i].y; }
        float d1 = arc(p, .560, .0125, .663), d2 = arc(p, .880, .0125, .663); float a1 = 1. - smoothstep(-aa, aa, d1), a2 = 1. - smoothstep(-aa, aa, d2);
        vec3 teal = vec3(.050, .90, .74); float br = .88 + .12 * sin(uT * 1.6); e += teal * uMark * uOnk * (a1 * (1.55 * br + 3.2 * k1) + a2 * (1.15 * br + 3.2 * k2) + exp(-max(d1, 0.) * 26.) * (.075 + .22 * k1) + exp(-max(d2, 0.) * 26.) * (.060 + .22 * k2));
        float edge = 1. - smoothstep(.0045, .0045 + aa, abs(r - ${(qn-.012).toFixed(3)})); e += teal * edge * .55 * uOnk;
        e += uScr * exp(-(p.x * p.x / .20 + sq(max(z - .18, 0.)) / .34)) * step(0., z + .02) * .085 * uOnk; e += teal * exp(-(p.x * p.x / .11 + z * z / .045)) * .20 * uOnk;
        float sh = exp(-(p6(p.x / .36) + p6(z / .215))); e *= 1. - .85 * sh; float al = mix(uTint, .94, smoothstep(.25, 1., r / ${qn.toFixed(3)})) * (1. - .22 * fr); al = mix(al, .97, sh * .6);
        vec3 base = vec3(.0048, .0088, .0145) + vec3(.05, .046, .040) * uDay; gl_FragColor = vec4(base * al + e, al); }`}));return e.rotation.x=-Math.PI/2,e.renderOrder=-1,e.u=t,e}async function pd(s){let t=await(typeof s=="string"?fetch(s).then(o=>{if(!o.ok)throw new Error("model "+o.status);return o.text()}):s()),e=Uint8Array.from(atob(t.trim()),o=>o.charCodeAt(0)),n=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=new Uint32Array(n,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),a=4+i;for(let o of Object.values(r.kinds))for(let l of o.meshes){let c=new Pe,h=new Uint16Array(n,a+l.o[0],l.v*3),u=new Float32Array(l.v*3);for(let f=0;f<u.length;f++)u[f]=l.lo[f%3]+h[f]/65535*l.sz[f%3];c.setAttribute("position",new me(u,3)),c.setAttribute("normal",new me(new Int8Array(n,a+l.o[1],l.v*3),3,!0)),c.setIndex(new me(l.b?new Uint32Array(n,a+l.o[2],l.i):new Uint16Array(n,a+l.o[2],l.i),1));let d=new Float32Array(l.v*2);for(let f=0;f<l.v;f++)d[f*2]=(u[f*3]+u[f*3+2])*1.6,d[f*2+1]=l.p==="base"?u[f*3+2]*7:u[f*3+1]*7;c.setAttribute("uv",new me(d,2)),l.g=c}return r.kinds}var hl={black:{metal:[.082,.09,.104],rough:.38,letter:[.95,.98,1],polish:[.72,.74,.78]},silver:{metal:[.6,.615,.64],rough:.3,letter:[.01,.012,.016],polish:[.05,.055,.065]}};function md(s){let t=An(256,256),e=t.getContext("2d"),n=Or(9);e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let c=0;c<1500;c++){let h=n()*256,u=n(),d=40+n()*216,f=n()*256;e.fillStyle=`rgba(${u>.5?"255,255,255":"0,0,0"},${.03+n()*.1})`,e.fillRect(f,h,d,.6+n()),e.fillRect(f-256,h,d,.6+n())}let i=Nn(t,{linear:!0,repeat:!0,aniso:16}),r=(c,h,u,d={})=>new Ii({color:new Rt(...c),roughness:h,metalness:u,envMap:s,envMapIntensity:1,...d}),a=(c,h=1)=>{let u=new ni({toneMapped:!1});return u.color.setRGB(c[0]*h,c[1]*h,c[2]*h),u.userData.base=u.color.clone(),u},o=[.03,.8,.66],l={metal:r(hl.black.metal,.4,1,{roughnessMap:i,bumpMap:i,bumpScale:.22}),polish:r(hl.black.polish,.14,1),letter:a(hl.black.letter),dark:r([.012,.013,.016],.42,.3),hole:r([.0015,.0015,.002],.9,0,{envMapIntensity:.2}),seam:r([.02,.022,.026],.22,1),black:r([.0022,.0026,.0032],.4,0),screen:new ni({color:198155,toneMapped:!1}),led:a(o,3.1),ledsoft:a(o,1.7),steel:r([.27,.285,.31],.34,1),lining:r([.045,.052,.062],.46,.8),alu:r([.58,.595,.62],.34,1),pcb:r([.004,.075,.062],.32,.1),chip:r([.014,.014,.017],.34,.1),flex:r([.48,.235,.045],.36,.7),light:a([.9,.96,1],.82),lens:a([1,.97,.92],1.7),gold:r([.85,.57,.18],.2,1),blade:r([.022,.024,.029],.28,0),rubber:r([.014,.014,.016],.6,0),cone:r([.034,.036,.041],.44,.1),cable:r([.6,.62,.66],.38,0),cableT:r([.018,.47,.4],.38,0),glass:new xr({color:0,roughness:.035,metalness:0,envMap:s,envMapIntensity:1.15,specularIntensity:1,ior:1.52,transparent:!0,blending:Ge,depthWrite:!1}),touch:new Jt({transparent:!0,depthWrite:!1,side:Be,uniforms:{uT:{value:0},uK:{value:0},uY:{value:1.4}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float uT, uK, uY; varying vec3 p; float ln(float v){ float f = abs(fract(v) - .5), a = fwidth(v); return (1. - smoothstep(.035, .035 + a * 1.2, f)) * min(1., .09 / max(a, 1e-4)); } void main(){ vec2 q = p.xy * 58.; float g = max(ln(q.x + q.y), ln(q.x - q.y)); float sw = (p.y - uY + .55 - fract(uT * .16) * 1.1) / .06; float sweep = exp(-sw * sw); gl_FragColor = vec4(vec3(.05, .85, .72) * (g * (.55 + 2.2 * sweep) + .035), (.10 + g * .35) * uK); }"})};l.halo=new Jt({transparent:!0,depthWrite:!1,side:Be,blending:Ge,uniforms:{k:{value:1}},vertexShader:"attribute vec2 hs; varying vec2 p, h; void main(){ p = position.xy; h = hs; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float k; varying vec2 p, h; void main(){ vec2 a = max(fwidth(p), vec2(1e-6)); float hy = max(h.y, a.y * .95); float c = (1. - smoothstep(hy - a.y * .5, hy + a.y * .5, abs(p.y))) * (1. - smoothstep(h.x - a.x, h.x, abs(p.x))); float d = length(max(abs(p) - h, 0.)), e = 1. - smoothstep(.05, .085, d); gl_FragColor = vec4(vec3(.036, .86, .72) * (c * 1.12 + (exp(-d / .0075) * .34 + exp(-d / .030) * .10) * e) * k, 1.); }"}),l.uPx={value:1400};for(let c of[l.led,l.ledsoft])c.onBeforeCompile=h=>{h.uniforms.uPx=l.uPx,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uPx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float d = -(modelViewMatrix * vec4(transformed, 1.)).z; transformed += normal * min(.004, d / uPx * .55); }`)};return l.setFinish=(c,h)=>{l.fin=hl[c],l.finK=c,h&&l.blend(1)},l.blend=c=>{let h=l.fin;if(!h)return;let u=(d,f)=>{d.r+=(f[0]-d.r)*c,d.g+=(f[1]-d.g)*c,d.b+=(f[2]-d.b)*c};u(l.metal.color,h.metal),u(l.polish.color,h.polish),u(l.letter.color,h.letter),l.metal.roughness+=(h.rough-l.metal.roughness)*c},l.env=c=>{for(let h of Object.values(l))h&&h.isMeshStandardMaterial&&(h.userData.e0===void 0&&(h.userData.e0=h.envMapIntensity),h.envMapIntensity=h.userData.e0*c)},l.hi=[],l.lo=[],l.plain=!1,l.simple=c=>{l.plain=c,l.hi.forEach(h=>{h.visible=!c}),l.lo.forEach(h=>{h.visible=c})},l.name=new ni({transparent:!0,depthWrite:!1,toneMapped:!1}),l.name.color=l.letter.color,l.setFinish("black",!0),l}var Qc={glass:.98,frit:.98,touch:.78,display:.58,screen:.58,backlight:.38,line:.56,panel:.56,chassis:.17,speakers:.24,frame:0,base:0,computer:-.24,network:-.24,power:-.24,fans:-.24,blades0:-.24,blades1:-.24,wiring:-.24,door:-.52};function zr(s,t,e,n={}){let i=new we,r={},a=t.info;for(let o of t.meshes){if(n.skip&&n.skip.includes(o.p))continue;let l=r[o.p]||(r[o.p]=new we);l.parent||(l.name=o.p,i.add(l));let c=new Wt(o.g,o.p==="door"&&o.m==="hole"?e.lining:e[o.m]||e.dark);if(c.name=o.p+":"+o.m,o.m==="glass"&&(c.renderOrder=2),o.m==="touch"&&(c.renderOrder=4),l.add(c),o.p==="panel"&&(o.m==="letter"||o.m==="hole")&&(e.hi.push(c),c.visible=!e.plain,o.m==="letter")){let h=new Wt(new fn(o.sz[0],o.sz[1]),e.name);h.position.set(o.lo[0]+o.sz[0]/2,o.lo[1]+o.sz[1]/2,o.lo[2]+o.sz[2]*.7),h.renderOrder=2,h.visible=e.plain,e.lo.push(h),l.add(h)}}for(let o of t.meshes)if(o.m==="led"&&(o.p==="line"||o.p==="base")&&r[o.p]){let l=o.sz[0],c=o.sz[1],h=new fn(l+.17,c+.17),u=new Wt(h,e.halo);h.setAttribute("hs",new me(new Float32Array([l/2,c/2,l/2,c/2,l/2,c/2,l/2,c/2]),2)),u.position.set(o.lo[0]+l/2,o.lo[1]+c/2,Math.max(o.lo[2]+o.sz[2],a.zf)+9e-4),u.renderOrder=3,u.name="halo",r[o.p].add(u)}for(let o of["blades0","blades1"])if(r[o]){let l=new N(o==="blades0"?.075:.175,a.scy-.1,0),c=r[o].children[0];(c.geometry=c.geometry.clone()).translate(-l.x,-l.y,0),c.position.set(l.x,l.y,0)}return{root:i,parts:r,info:a,kind:s}}var th=["touch","display","backlight","chassis","speakers","computer","network","power","fans","blades0","blades1","wiring"];function gd(s,t,e=1){for(let n in s.parts){let i=Qc[n];if(i===void 0)continue;let r=i<0,a=Math.abs(i),o=Math.max(0,Math.min(1,r?t*1.25-.25*(1-a/.52):t*1.35-.35*(1-a/.98)));s.parts[n].position.z=i*e*(o*o*(3-2*o)),th.includes(n)&&(s.parts[n].visible=t>.002)}}var eh=-Math.PI/2,zi={eat:"#FFC25C",coffee:"#FF9A5A",todo:"#4FF0DA",essentials:"#7FA4FF",getting:"#B99BFF",hotel:"#FFFFFF"},ul=class{constructor(t,e,n){this.list=Object.entries(e).map(([u,d])=>({id:u,...d,a:d.a+eh,s:Rn(d.m),on:0,onT:0,sel:0,selT:0,delay:0,h:.52+.2*((d.a*7.3%1+1)%1)})),this.by={},this.list.forEach(u=>{this.by[u.id]=u});for(let u=0;u<40;u++)for(let d of this.list)for(let f of this.list){if(d===f)continue;let x=bn(d.s,d.a),v=bn(f.s,f.a),p=x.distanceTo(v);if(p<.17&&p>1e-6){let g=(.17-p)*.25,M=d.a-f.a;Math.abs(M)>Math.PI&&(M-=Math.sign(M)*Ke),d.a+=Math.sign(M||.1)*g/(1+d.s),d.s=Math.max(.12,d.s+Math.sign(d.s-f.s||.1)*g*.4)}}let i=this.list.length,r=new ts(1,1,1,10,1,!0);r.translate(0,.5,0);let a=new _i;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("uv",r.attributes.uv),a.setAttribute("normal",r.attributes.normal),this.aP=new ii(new Float32Array(i*3),3),this.aN=new ii(new Float32Array(i*3),3),this.aC=new ii(new Float32Array(i*3),3),this.aK=new ii(new Float32Array(i*3),3),this.aK.setUsage(Lr),this.list.forEach((u,d)=>{let f=bn(u.s,u.a,0),x=f.clone().sub(new N(0,bn(0,0).y-0,0)),v=bn(u.s,u.a,1).sub(f).normalize();this.aP.setXYZ(d,f.x,f.y,f.z),this.aN.setXYZ(d,v.x,v.y,v.z);let p=new Rt(zi[u.c]);this.aC.setXYZ(d,p.r,p.g,p.b),u.top=bn(u.s,u.a,u.h)});for(let[u,d]of[["iP",this.aP],["iN",this.aN],["iC",this.aC],["iK",this.aK]])a.setAttribute(u,d);a.instanceCount=i,this.u={uT:n.uT},this.beam=new Wt(a,new Jt({transparent:!0,depthWrite:!1,blending:Ge,side:Be,uniforms:this.u,vertexShader:"attribute vec3 iP, iN, iC, iK; varying vec2 vUv; varying vec3 vC; varying float vK, vF; void main(){ vUv = uv; vK = iK.x; vec3 a = normalize(cross(iN, vec3(.123, .05, .99))), b = cross(iN, a); float w = (.0085 + .008 * iK.z) * (1. - .45 * uv.y); vec3 r = a * position.x + b * position.z; vec3 p = iP + r * w + iN * position.y * iK.y; vC = iC * (1. + iK.z * 1.3); vec4 mv = viewMatrix * vec4(p, 1.); vF = abs(dot(normalize(mat3(viewMatrix) * r), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float uT; varying vec2 vUv; varying vec3 vC; varying float vK, vF; void main(){ float up = pow(max(1. - vUv.y, 1e-4), 1.3) * .75 + .25; float run = exp(-(fract(vUv.y * .8 - uT * .45) - .5) * (fract(vUv.y * .8 - uT * .45) - .5) * 90.); gl_FragColor = vec4(vC * vK * vF * (up * 1.25 + run * .9), 1.); }"})),this.beam.frustumCulled=!1,this.beam.renderOrder=3,t.add(this.beam);let o=new fn(1,1),l=new _i;l.index=o.index,l.setAttribute("position",o.attributes.position),l.setAttribute("uv",o.attributes.uv);for(let[u,d]of[["iP",this.aP],["iN",this.aN],["iC",this.aC],["iK",this.aK]])l.setAttribute(u,d);l.instanceCount=i,this.orb=new Wt(l,new Jt({transparent:!0,depthWrite:!1,blending:Ge,uniforms:this.u,vertexShader:"attribute vec3 iP, iN, iC, iK; varying vec2 vUv; varying vec3 vC; varying float vK; void main(){ vUv = uv * 2. - 1.; vK = iK.x; vC = iC; vec4 mv = viewMatrix * vec4(iP + iN * iK.y, 1.); mv.xy += position.xy * (.150 + .13 * iK.z) * (.4 + .6 * iK.x); gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec2 vUv; varying vec3 vC; varying float vK; void main(){ float d = length(vUv); float core = 1. - smoothstep(.17, .24, d), ring = 1. - smoothstep(.0, .045, abs(d - .40)); float halo = pow(max(1. - d, 0.), 3.); gl_FragColor = vec4((mix(vC, vec3(1.), .55) * core * 2.4 + vC * (halo * 1.1 + ring * .55)) * vK, 1.); }"})),this.orb.frustumCulled=!1,this.orb.renderOrder=4,t.add(this.orb);let c=new mr(.35,1,40,1),h=new _i;h.index=c.index,h.setAttribute("position",c.attributes.position);for(let[u,d]of[["iP",this.aP],["iN",this.aN],["iC",this.aC],["iK",this.aK]])h.setAttribute(u,d);h.instanceCount=i,this.foot=new Wt(h,new Jt({transparent:!0,depthWrite:!1,depthTest:!0,blending:Ge,side:Be,uniforms:this.u,vertexShader:"attribute vec3 iP, iN, iC, iK; uniform float uT; varying float vR, vK; varying vec3 vC; void main(){ vec3 a = normalize(cross(iN, vec3(.123, .05, .99))), b = cross(iN, a); vR = length(position.xy); vK = iK.x; vC = iC; vec3 p = iP + iN * .010 + (a * position.x + b * position.y) * .13; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:"uniform float uT; varying float vR, vK; varying vec3 vC; void main(){ float w = fract(uT * .55); float r = (vR - .35) / .65; gl_FragColor = vec4(vC * vK * (exp(-(r - w) * (r - w) / .0256) * (1. - w) + .25 * (1. - r)) * .8, 1.); }"})),this.foot.frustumCulled=!1,this.foot.renderOrder=3,t.add(this.foot),this.route=null,this.scene=t,this.uR={uT:n.uT,uK:{value:0},uD:{value:0}},this.rK=0,this.rT=0}show(t,e=.045){let n=new Set(t),i=0;[...this.list].sort((r,a)=>r.s-a.s).forEach(r=>{let a=n.has(r.id)?1:0;a&&!r.onT&&(r.delay=.12+e*i++),r.onT=a,a||(r.delay=0)})}select(t){this.list.forEach(e=>{e.selT=e.id===t?1:0})}cat(t){return this.list.filter(e=>e.c===t).map(e=>e.id)}setRoute(t){if(this.route&&(this.scene.remove(this.route),this.route.geometry.dispose(),this.route=null),!t||!t.length){this.rT=0;return}let e=[],n=[{s:-.35,a:this.by[t[0]].a},...t.map(i=>this.by[i]),{s:-.35,a:this.by[t[t.length-1]].a-.5}];for(let i=0;i<n.length-1;i++){let r=n[i],a=n[i+1],o=bn(r.s,r.a,0),l=bn(a.s,a.a,0),c=o.distanceTo(l),h=Math.max(10,Math.round(c*26));for(let u=i?1:0;u<=h;u++){let d=u/h,f=o.clone().lerp(l,d),x=bn(0,0).setX(0).setZ(0),v=new N(0,bn(0,0).y,0),p=new N(0,-5.6*Math.cos(Math.asin(1.06/5.6)),0),g=f.clone().sub(p).normalize();e.push(p.clone().add(g.multiplyScalar(5.6+.05+Math.sin(Math.PI*d)*Math.min(.75,.14+c*.3))))}}this.route=new Wt(new gr(new Fs(e),e.length*2,.0115,6,!1),new Jt({transparent:!0,depthWrite:!1,blending:Ge,uniforms:this.uR,vertexShader:"varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float uT, uK, uD; varying float u; void main(){ float d = step(u, uD); float f = fract(u * 7. - uT * .55); float run = smoothstep(.0, .75, f) * (1. - smoothstep(.75, 1., f)); float head = exp(-(u - uD) * (u - uD) * 2116.) * step(uD, .995); gl_FragColor = vec4((vec3(1.0, .74, .34) * (.42 + 1.9 * run) + vec3(2.) * head) * d * uK, 1.); }"})),this.route.renderOrder=5,this.route.frustumCulled=!1,this.scene.add(this.route),this.uR.uD.value=0,this.rT=1}update(t,e){this.list.forEach((i,r)=>{i.delay>0&&t?i.delay-=t:i.on=re(i.on,i.onT,i.onT?5:7,t),i.sel=re(i.sel,i.selT,8,t),this.aK.setXYZ(r,i.on,Math.max(.001,i.h*i.on*(1+i.sel*.25)),i.sel)}),this.aK.needsUpdate=!0;let n=this.list.some(i=>i.on>.004);this.beam.visible=this.orb.visible=this.foot.visible=n,this.rK=re(this.rK,this.rT,4,t),this.uR.uK.value=this.rK,this.rT&&(this.uR.uD.value=Math.min(1,this.uR.uD.value+t*.42)),this.route&&(this.route.visible=this.rK>.01)}};var Ue=1080,ki=1920,qs=s=>s-Ue/2,Ys=s=>ki/2-s,dl='"CP Inter","Inter",-apple-system,"Helvetica Neue",Arial,sans-serif',an={uPow:{value:0},uGain:{value:1.1},uT:{value:0}},vx=(()=>{let s=new yn(1,1,1);return s.translate(0,0,.5),s})(),Ks=new fn(1,1),ml="varying vec3 vP, vN; varying vec3 vW; void main(){ vP = position + vec3(.5, .5, 0.); vN = normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",_x=(s,t,e)=>new Jt({transparent:!0,uniforms:{t:{value:s},r:{value:new ue(...t)},c:{value:e},a:{value:1},hot:{value:0},sh:{value:-1},uPow:an.uPow,uGain:an.uGain},vertexShader:ml,fragmentShader:"uniform sampler2D t; uniform vec4 r; uniform vec3 c; uniform float a, hot, sh, uPow, uGain; varying vec3 vP, vN, vW; void main(){ vec3 o; if (vN.z > .5) { o = texture2D(t, vec2(r.x + vP.x * r.z, 1. - (r.y + (1. - vP.y) * r.w))).rgb * uGain; o += c * hot * .16; float s = vP.x * .8 + vP.y * .35; o += vec3(.85, .95, 1.) * exp(-(s - sh) * (s - sh) / .0049) * .20; } else if (vN.z < -.5) o = c * .12; else { float up = vN.y > .5 ? 1.35 : vN.y < -.5 ? .45 : .85; o = c * (.22 + .95 * vP.z) * up * (1. + hot * .8); vec3 fc = texture2D(t, vec2(r.x + clamp(vP.x, .004, .996) * r.z, 1. - (r.y + (1. - clamp(vP.y, .004, .996)) * r.w))).rgb * uGain; o = mix(fc, o, smoothstep(1., 2.6, 1. / max(fwidth(vP.z), 1e-4))); } gl_FragColor = vec4(o * uPow, a * min(1., uPow * 5.)); }"}),fl=(s,t={})=>new Jt({transparent:!0,depthWrite:!1,uniforms:{t:{value:s},a:{value:1},r:{value:new ue(0,0,1,1)},uPow:an.uPow,uGain:an.uGain},vertexShader:ml,fragmentShader:"uniform sampler2D t; uniform float a, uPow, uGain; uniform vec4 r; varying vec3 vP; void main(){ vec4 s = texture2D(t, vec2(r.x + vP.x * r.z, 1. - (r.y + (1. - vP.y) * r.w))); if (s.a * a < .004) discard; gl_FragColor = vec4(s.rgb * uGain * uPow, s.a * a * min(1., uPow * 5.)); }",...t}),yx=s=>new Jt({transparent:!0,depthWrite:!1,blending:ks,blendSrc:Hs,blendDst:ss,uniforms:{c:{value:s},k:{value:0},b:{value:20},s:{value:new Ct(1,1)},uPow:an.uPow},vertexShader:ml,fragmentShader:"uniform vec3 c; uniform vec2 s; uniform float k, b, uPow; varying vec3 vP; void main(){ vec2 p = (vP.xy - .5) * (s + 4. * b); vec2 d = abs(p) - s * .5; float q = length(max(d, 0.)) + min(max(d.x, d.y), 0.); float f = 1. - smoothstep(-b, b * 1.9, q); gl_FragColor = vec4(c * f * k * .11 * uPow, f * f * k * .82); }"});var Hi=class{constructor(t,e){Object.assign(this,{act:e.act||"",id:e.id||"",label:e.label||"",rect:e.rect,order:e.order||0,on:e.on});let[n,i,r,a]=e.rect;this.w=r,this.h=a,this.depth=e.depth||9,this.edge=e.edge||new Rt(.1,.3,.34),this.hinge=-Ue/2,this.pivot=new we,this.inner=new we,this.pivot.add(this.inner),this.cx=qs(n+r/2),this.cy=Ys(i+a/2),this.body=new Wt(vx,_x(e.map,e.uv,this.edge)),this.body.scale.set(r,a,this.depth),this.inner.add(this.body),this.layers=[],this.shade=new Wt(Ks,yx(this.edge)),this.shade.renderOrder=1,this.shade.position.set(this.cx,this.cy,1.5),this.shade.material.uniforms.s.value.set(r,a),this.lift=0,this.liftT=e.lift||0,this.base=e.lift||0,this.hot=0,this.hotT=0,this.press=0,this.tx=this.ty=0,this.txT=this.tyT=0,this.p=0,this.alpha=1,this.ph=(n*1.7+i*.9)%Ke,this.z0=2,this.dy=0,this.sc=1,this.sheen=-1}layer(t,e,n=12,i){let r=new Wt(Ks,fl(t));r.material.uniforms.r.value.set(...e),r.renderOrder=3;let a=i||this.rect;return r.scale.set(a[2],a[3],1),r.position.set(qs(a[0]+a[2]/2)-this.cx,Ys(a[1]+a[3]/2)-this.cy,0),r.z=n,this.inner.add(r),this.layers.push(r),r}place(t,e,n){this.lift=re(this.lift,this.liftT,9,n),this.hot=re(this.hot,this.hotT,10,n),this.press=re(this.press,0,7,n),this.tx=re(this.tx,this.txT,10,n),this.ty=re(this.ty,this.tyT,10,n),this.sheen>-1&&(this.sheen+=n*2.2,this.sheen>1.6&&(this.sheen=-1));let i=Math.sin(t*.9+this.ph)*5*e,r=this.z0+Math.max(0,this.lift*e+i*(this.lift>1?1:0)+this.hot*26-this.press*22);this.pivot.position.set(this.hinge,0,0),this.pivot.rotation.y=this.ang||0,this.inner.position.set(this.cx-this.hinge,this.cy+this.dy,r),this.inner.rotation.set(this.tx,this.ty,0),this.inner.scale.setScalar(this.sc),this.body.visible=this.alpha>.004&&an.uPow.value>.03;let a=this.body.material.uniforms;a.a.value=this.alpha,a.hot.value=this.hot+this.press,a.sh.value=this.sheen;let o=Math.min(1,r/26);this.layers.forEach(h=>{h.position.z=this.depth+.8+h.z*o*(.35+.65*e),h.material.uniforms.a.value=this.alpha});let l=this.shade,c=7+r*.55;if(l.visible=r>6&&this.alpha>.05,l.visible){let h=l.material.uniforms;h.b.value=c,h.k.value=Math.min(1,r/34)*this.alpha*(this.dim===void 0?1:this.dim)*(1-Math.min(1,Math.abs(this.ang||0)*1.6)),l.scale.set(this.w+4*c,this.h+4*c,1),l.position.y=this.cy+this.dy-r*.1}this.z=r}},pl=class{constructor(t,e,n={}){this.d=t,this.base=e,this.o=n,this.g=new we,this.cache=new Map,this.loader=new es,this.views=[],this.stack=[],this.id=this.now_="attract",this.L=.55,this.LT=.55,this.t=0,this.on={},this.hover=null,this.ex=0,this.exT=0,this.adK=0,this.adT=0,this.still=!!n.still,this.ad={name:"Your business",kind:"Your ad here",tag:"Seen by every guest who taps the screen, all year.",web:"citypulsekiosks.com",logo:null},this.shell=new we,this.g.add(this.shell),this.vy=t.view[0],this.vh=t.view[1],this.busyUntil=0}img(t){if(this.cache.has(t))return this.cache.get(t);let e=new Promise((n,i)=>this.loader.load(this.base+t+(this.o.v?"?v="+this.o.v:""),r=>{let a=()=>n(r);r.decode?r.decode().then(a,a):a()},void 0,i));return this.cache.set(t,e),e.catch(()=>this.cache.delete(t)),e}tex(t,e){let n=new He(t);return n.colorSpace=Je,n.anisotropy=8,n.needsUpdate=!0,n}avg(t,e,n,i){let r=this.ac||(this.ac=An(108,134)),a=r.getContext("2d",{willReadFrequently:!0});this.acI!==t&&(a.drawImage(t,0,0,108,134),this.acI=t);let o=ne(Math.round(e[0]/10),0,106),l=ne(Math.round((e[1]-n)/i*134),0,132),c=ne(Math.round(e[2]/10),1,108-o),h=ne(Math.round(e[3]/i*134),1,134-l),u=a.getImageData(o,l,c,h).data,d=0,f=0,x=0,v=0;for(let S=0;S<u.length;S+=4)d+=u[S],f+=u[S+1],x+=u[S+2],v++;let p=new Rt().setRGB(d/v/255,f/v/255,x/v/255,Je),g=Math.max(p.r,p.g,p.b,.02),M=ne(.42/g,1,7);p.multiplyScalar(M);let T=(p.r+p.g+p.b)/3;return Math.max(p.r,p.g,p.b)-Math.min(p.r,p.g,p.b)<T*.55&&p.lerp(new Rt(.1,.42,.46),.55),p}ahead(t){let e=navigator.connection;e&&e.saveData||t.reduce((n,i)=>n.then(()=>this.img(i+".webp")).catch(()=>0),Promise.resolve())}warm(t){this.homeA=this.homeA||this.tex(this.im["home-tiles"]),this.homeB=this.homeB||this.tex(this.im["home-text"]),[this.homeA,this.homeB,...Object.values(this.dockT),this.adTex,this.topT,this.backT,this.ckT,this.wcT].forEach(e=>{e&&e.image&&e.image.width&&t.initTexture(e)})}uv(t,e,n){return[t[0]/Ue,(t[1]-e)/n,t[2]/Ue,t[3]/n]}async init(){let t=this.d,e=t.shell,n=["bg.webp","home-tiles.webp","home-text.webp","dock-home.webp","dock-none.webp","dock-ask.webp","ad-base.webp","ad-qr.png","logo-text.webp","attract-bg.webp","attract-text.webp"],i={};await Promise.all(n.map(async c=>{i[c.split(".")[0]]=await this.img(c)})),this.im=i,document.fonts&&document.fonts.load&&await Promise.race([Promise.all(["200","400","600","700"].map(c=>document.fonts.load(c+' 40px "CP Inter"'))).catch(()=>0),new Promise(c=>setTimeout(c,1500))]);let r=(c,h,u,d,f,x,v)=>{let p=new Wt(Ks,fl(c));return p.scale.set(d,f,1),p.position.set(qs(h+d/2),Ys(u+f/2),x),p.renderOrder=v||0,p};this.bg=r(this.tex(i.bg),0,0,Ue,ki,0,-3),this.bg.material.depthWrite=!0,this.shell.add(this.bg),this.abg=r(this.tex(i["attract-bg"]),0,0,Ue,ki,.4,-2.8),this.shell.add(this.abg),this.logo=r(this.tex(i["logo-text"]),...e.logo,10,3),this.shell.add(this.logo),this.dockT={home:this.tex(i["dock-home"]),none:this.tex(i["dock-none"]),ask:this.tex(i["dock-ask"])};let[a,o]=e.dockClip;this.dockBg=r(this.dockT.none,0,a,Ue,o,.8,0),this.dockBg.material.uniforms.r.value.set(0,0,1,1),this.dock=e.dock.map((c,h)=>{let u=new Hi(this,{act:c[4],rect:c.slice(0,4),uv:this.uv(c,a,o),map:this.dockT.none,edge:new Rt(.05,.34,.34),lift:12,order:h,depth:8,label:c[4]});return this.shell.add(u.shade,u.pivot),u}),this.adC=An(e.ads[2]*1.5,e.ads[3]*1.5),this.adTex=Nn(this.adC),this.adS=new Hi(this,{act:"ad",rect:e.ads,uv:[0,0,1,1],map:this.adTex,edge:new Rt(.95,.62,.2),lift:22,depth:10,label:"ad"}),this.shell.add(this.adS.shade,this.adS.pivot),this.drawAd(),this.topC=An(Ue,212),this.topT=Nn(this.topC),this.top=r(this.topT,0,0,Ue,212,6,3),this.shell.add(this.top),this.topA=0,this.back=new Hi(this,{act:"back",rect:e.back,uv:[0,0,1,1],map:this.backT=Nn(this.backC=An(e.back[2]*2,e.back[3]*2)),edge:new Rt(.08,.3,.32),lift:12,depth:8,label:"back"}),this.shell.add(this.back.shade,this.back.pivot),this.ck=An(t.screens.home.r[0][2]*1.25,t.screens.home.r[0][3]*1.25),this.ckT=Nn(this.ck),this.wxR=t.screens.home.r.find(c=>!c[4]&&c[1]<300&&c[0]>300),this.wc=An(this.wxR[2]*1.5,this.wxR[3]*1.5),this.wcT=Nn(this.wc),this.drawClock(!0),this.drawWx();let l=t.panel[0];return this.sheet=new Hi(this,{act:"sheet",rect:l.slice(0,4),uv:[l[0]/Ue,l[1]/ki,l[2]/Ue,l[3]/ki],map:new He,edge:new Rt(.1,.55,.52),lift:80,depth:10,label:"sheet"}),this.sheet.pivot.visible=this.sheet.shade.visible=!1,this.sheetK=this.sheetT=0,this.shell.add(this.sheet.shade,this.sheet.pivot),this.rip=new Wt(Ks,new Jt({transparent:!0,depthWrite:!1,depthTest:!1,blending:Ge,uniforms:{k:{value:9},uPow:an.uPow},vertexShader:ml,fragmentShader:"uniform float k, uPow; varying vec3 vP; void main(){ float d = length(vP.xy - .5) * 2.; float a = max(0., 1. - k); float r = exp(-(d - k * .95) * (d - k * .95) / .003) + .55 * exp(-(d - k * .62) * (d - k * .62) / .0025); gl_FragColor = vec4(vec3(.16, 1., .86) * (r * a * 1.25 + exp(-d * 9.) * a * a * 1.6) * uPow, 1.); }"})),this.rip.scale.set(760,760,1),this.rip.renderOrder=7,this.rip.visible=!1,this.g.add(this.rip),await this.show("attract","cut"),this.weather(),this}text(t,e,n,i,r,a,o,l=0,c){if(t.font=`${a} ${r}px ${dl}`,t.fillStyle=o,t.textBaseline="alphabetic",t.textAlign="left",!l){let u=t.measureText(e).width;return t.fillText(e,c==="center"?n-u/2:c==="right"?n-u:n,i),u}let h=n;for(let u of e)t.fillText(u,h,i),h+=t.measureText(u).width+l;return h-n}icon(t,e,n,i,r,a,o){t.save(),t.translate(n,i),t.scale(r/24,r/24),t.strokeStyle=o,t.lineWidth=a,t.lineCap=t.lineJoin="round";for(let l of e.matchAll(/<path[^>]* d="([^"]+)"/g))t.stroke(new Path2D(l[1]));for(let l of e.matchAll(/<circle([^>]*)>/g)){let c=h=>+(new RegExp(h+'="([^"]+)"').exec(l[1])||[0,0])[1];t.beginPath(),t.arc(c("cx"),c("cy"),c("r"),0,Ke),t.stroke()}t.restore()}now(){return new Date}part(t){return new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",...t}).format(this.now())}hour(){return+this.part({hour:"numeric",hourCycle:"h23"}).replace(/\D/g,"")||0}drawClock(t){let e=this.part({hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," ");if(e===this.ckS&&!t)return;this.ckS=e;let n=this.d.shell.clock,i=this.d.screens.home.r[0],r=this.ck.getContext("2d"),a=this.hour();r.setTransform(1.25,0,0,1.25,-i[0]*1.25,-i[1]*1.25),r.clearRect(i[0],i[1],i[2],i[3]);let[o,l]=e.split(" "),c=a<4?"LATE NIGHT IN NOHO":a<12?"GOOD MORNING":a<17?"GOOD AFTERNOON":"GOOD EVENING";this.text(r,c,n[0].x,n[0].y,n[0].f,n[0].g,n[0].c,n[0].l);let h=this.text(r,o,n[1].x,n[1].y,n[1].f,n[1].g,n[1].c,n[1].l);this.text(r,l||"",n[1].x+h+14,n[2].y,n[2].f,n[2].g,n[2].c,n[2].l),this.text(r,this.part({weekday:"long"}),n[3].x,n[3].y,n[3].f,n[3].g,n[3].c),this.text(r,this.part({month:"long",day:"numeric"}),n[4].x,n[4].y,n[4].f,n[4].g,n[4].c),this.ckT.needsUpdate=!0,this.drawTop()}wxIcon(t,e){let n={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',partly:'<circle cx="8" cy="8" r="3"/><path d="M8 2.5v1M2.5 8h1M4.1 4.1l.7.7M12 4.1l-.7.7"/><path d="M9 19h8.5a3.5 3.5 0 0 0 .3-7 4.8 4.8 0 0 0-9.2 1.2A2.9 2.9 0 0 0 9 19z"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 9.5 4.25 4.25 0 0 0 7 18z"/>',rain:'<path d="M7 15h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 6.5 4.25 4.25 0 0 0 7 15z"/><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/>'};return t=(t||"").toLowerCase(),n[/rain|shower|storm|drizzle/.test(t)?"rain":/partly|mostly sunny|mostly clear|few/.test(t)?e?"moon":"partly":/cloud|overcast|fog/.test(t)?"cloud":e?"moon":"sun"]}drawWx(){let t=this.wx||(()=>{let l=this.hour(),c=l<6||l>17;return{t:74,s:c?"Clear":"Sunny",night:c,days:[[74,55,"Sunny"],[76,56,"Sunny"],[73,55,"Partly Sunny"],[71,54,"Partly Sunny"],[72,54,"Sunny"],[75,56,"Sunny"],[77,57,"Sunny"]]}})();this.wxNow=t;let e=this.wxR,n=this.d.shell.wx,i=n.filter(l=>l.t!==void 0),r=n.filter(l=>l.svg),a=this.wc.getContext("2d");a.setTransform(1.5,0,0,1.5,-e[0]*1.5,-e[1]*1.5),a.clearRect(e[0],e[1],e[2],e[3]);let o=r[0];this.icon(a,this.wxIcon(t.s,t.night),o.x,o.y,o.w,o.s,o.c),this.text(a,t.t+"\xB0",i[0].x,i[0].y,i[0].f,i[0].g,i[0].c,i[0].l),this.text(a,t.s,i[1].x,i[1].y,i[1].f,i[1].g,i[1].c),this.text(a,`High ${t.days[0][0]}\xB0 \xB7 Low ${t.days[0][1]}\xB0`,i[2].x,i[2].y,i[2].f,i[2].g,i[2].c),a.fillStyle="rgba(255,255,255,.14)",a.fillRect(e[0]+22,i[3].y-27,e[2]-44,1);for(let l=0;l<7;l++){let c=i[3+l*3],h=i[4+l*3],u=i[5+l*3],d=r[1+l];if(!c||!h||!u||!t.days[l])break;let f=h.x+h.w/2,x=new Date(this.now().getTime()+l*864e5);this.text(a,new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"America/Los_Angeles"}).format(x),f,c.y,c.f,c.g,c.c,0,"center"),d&&this.icon(a,this.wxIcon(t.days[l][2]),f-d.w/2,d.y,d.w,d.s,d.c),this.text(a,t.days[l][0]+"\xB0",f,h.y,h.f,h.g,h.c,0,"center"),this.text(a,t.days[l][1]+"\xB0",f,u.y,u.f,u.g,u.c,0,"center")}this.wcT.needsUpdate=!0,this.drawTop()}async weather(){if(this.o.live)try{let t=c=>fetch(c).then(h=>{if(!h.ok)throw 0;return h.json()}),e=await t("https://api.weather.gov/points/34.1669,-118.3788"),[n,i]=await Promise.all([t(e.properties.forecastHourly),t(e.properties.forecast)]),r=n.properties.periods[0],a=[],o=c=>c.split(" then ")[0].replace(/^Slight Chance /,"Chance ").slice(0,18),l=null;for(let c of i.properties.periods)c.isDaytime||!l?(l=[c.temperature,c.temperature,o(c.shortForecast)],a.push(l),c.isDaytime||(l=null)):(l[1]=c.temperature,l=null);a.length>6&&(this.wx={t:r.temperature,s:o(r.shortForecast),night:!r.isDaytime,days:a.slice(0,7)},this.drawWx())}catch{}}drawTop(){if(!this.topC)return;let t=this.d.shell.top,e=t.filter(c=>c.t!==void 0),n=t.filter(c=>c.svg),i=this.topC.getContext("2d"),r=this.wxNow;i.clearRect(0,0,Ue,212),r&&e[2]&&(this.icon(i,this.wxIcon(r.s,r.night),n[1].x,n[1].y,n[1].w,n[1].s,n[1].c),this.text(i,r.t+"\xB0",e[2].x,e[2].y,e[2].f,e[2].g,e[2].c),this.text(i,r.s,e[3].x,e[3].y,e[3].f,e[3].g,e[3].c));let a=e[4],o=e[5],l=o.x+o.w;this.text(i,this.ckS||"",l,a.y,a.f,a.g,a.c,0,"right"),this.text(i,this.part({weekday:"short",month:"short",day:"numeric"}),l,o.y,o.f,o.g,o.c,0,"right"),this.topT.needsUpdate=!0}drawBack(t){let e=[...this.d.shell.back],n=this.d.shell.top,i=n.filter(c=>c.t!==void 0),r=n.filter(c=>c.svg),a=this.backC.getContext("2d");a.font=`${i[1].g} ${i[1].f}px ${dl}`,e[2]=Math.min(330,Math.max(e[2],i[1].x-e[0]+a.measureText(t).width+24));let o=this.back;Math.abs(e[2]-o.w)>.5&&(this.backC.width=Math.round(e[2]*2),this.backT.dispose(),o.rect=e,o.w=e[2],o.cx=qs(e[0]+e[2]/2),o.body.scale.x=e[2],o.shade.position.x=o.cx,o.shade.material.uniforms.s.value.x=e[2]),a=this.backC.getContext("2d"),a.setTransform(2,0,0,2,-e[0]*2,-e[1]*2);let l=a.createLinearGradient(e[0],e[1],e[0]+e[2],e[1]+e[3]);l.addColorStop(0,"#22303f"),l.addColorStop(1,"#131e2b"),a.fillStyle=l,a.fillRect(e[0],e[1],e[2],e[3]),a.strokeStyle="rgba(255,255,255,.2)",a.strokeRect(e[0]+.5,e[1]+.5,e[2]-1,e[3]-1),this.icon(a,r[0].svg,r[0].x,r[0].y,r[0].w,r[0].s,r[0].c),this.text(a,"Back",i[0].x,i[0].y,i[0].f,650,i[0].c),a.save(),a.beginPath(),a.rect(e[0],e[1],e[2]-10,e[3]),a.clip(),this.text(a,t,i[1].x,i[1].y,i[1].f,i[1].g,i[1].c),a.restore(),this.backT.needsUpdate=!0}setAd(t){Object.assign(this.ad,t),this.drawAd(),this.adS.sheen=-.9,this.onAd&&this.onAd()}drawAd(){let t=this.d.shell,e=t.ads,[n]=t.adClip,i=this.adC.getContext("2d"),r=t.ad,a=1.5,o=this.ad;i.setTransform(a,0,0,a,-e[0]*a,-e[1]*a),i.drawImage(this.im["ad-base"],0,n,Ue,t.adClip[1]);let l=(u,d,f,x,v,p,g,M,T)=>{let S=x;for(i.font=`${v} ${S}px ${dl}`;i.measureText(u).width>M&&S>T;)S-=.5,i.font=`${v} ${S}px ${dl}`;if(i.measureText(u).width>M){for(;u.length>3&&i.measureText(u+"\u2026").width>M;)u=u.slice(0,-1);u+="\u2026"}this.text(i,u,d,f,S,v,p,g)},c=t.adBox[".cpk-ad-logo"];if(o.logo){let u=o.logo,d=Math.min((c[2]-14)/u.width,(c[3]-14)/u.height);i.fillStyle="#fff",i.fillRect(...c),i.drawImage(u,c[0]+(c[2]-u.width*d)/2,c[1]+(c[3]-u.height*d)/2,u.width*d,u.height*d)}else{let u=(o.name||"YB").replace(/^The /,"").split(/[\s.&]+/).filter(Boolean).slice(0,2).map(d=>d[0]).join("").toUpperCase();this.text(i,u,c[0]+c[2]/2,r[0].y,r[0].f,r[0].g,r[0].c,0,"center")}this.text(i,o.own?"FEATURED NEARBY":"ADVERTISE HERE",r[1].x,r[1].y,r[1].f,r[1].g,r[1].c,r[1].l),l(o.name||"Your business",r[2].x,r[2].y,r[2].f,r[2].g,r[2].c,0,575,21),l(o.kind,r[3].x,r[3].y,r[3].f,r[3].g,r[3].c,0,575,15),l(o.tag,r[4].x,r[4].y,r[4].f,r[4].g,r[4].c,0,585,15),l(o.web,r[5].x,r[5].y,r[5].f,r[5].g,r[5].c,0,575,15);let h=t.adBox[".cpk-ad-qr svg"];i.imageSmoothingEnabled=!1,i.drawImage(this.im["ad-qr"],h[0],h[1],h[2],h[3]),i.imageSmoothingEnabled=!0,this.text(i,r[6].t,h[0]+h[2]/2,r[6].y,r[6].f,r[6].g,r[6].c,0,"center"),i.fillStyle="#D9B76E",i.fillRect(e[0]+1,e[1]+e[3]-4,e[2]-2,3),this.adTex.needsUpdate=!0}async flat(){let t=this.fc||(this.fc=An(720,1280)),e=t.getContext("2d"),n=720/Ue,i=this.im,r=this.d.shell,a=this.vy*n,o=this.vh*n;e.drawImage(i.bg,0,0,720,1280),e.drawImage(i["home-tiles"],0,a,720,o),e.drawImage(i["home-text"],0,a,720,o);let l=this.d.screens.home.r[0],c=this.wxR;e.drawImage(this.ck,l[0]*n,l[1]*n,l[2]*n,l[3]*n),e.drawImage(this.wc,c[0]*n,c[1]*n,c[2]*n,c[3]*n),e.drawImage(i["logo-text"],r.logo[0]*n,r.logo[1]*n,r.logo[2]*n,r.logo[3]*n),e.drawImage(i["dock-home"],0,r.dockClip[0]*n,720,r.dockClip[1]*n);let h=this.d.screens.home.r.find(d=>d[4]==="near");this.d.homePts.filter(d=>d.y>h[1]&&d.y<h[1]+h[3]*.76).forEach(d=>{e.fillStyle=d.i==="home"?"#fff":zi[(this.d.places[d.i]||{}).c]||"#fff",e.beginPath(),e.arc(d.x*n,d.y*n,d.i==="home"?6:3.6,0,Ke),e.fill()});let u=this.d.shell.ads;return e.drawImage(this.adC,u[0]*n,u[1]*n,u[2]*n,u[3]*n),this.ft||(this.ft=Nn(t)),this.ft.needsUpdate=!0,this.ft}async build(t){let e={id:t,root:new we,slabs:[],tex:[],t:0,state:"wait",extra:[]},n=this.d;if(t==="attract"){let i=this.tex(this.im["attract-text"]);e.tex.push(i);let r=new Wt(Ks,fl(i));return r.scale.set(Ue,ki,1),r.renderOrder=3,e.words=r,e.root.add(r),e.hits=n.attract,e}if(t==="home"){let i=this.homeA||(this.homeA=this.tex(this.im["home-tiles"])),r=this.homeB||(this.homeB=this.tex(this.im["home-text"]));n.screens.home.r.forEach((a,o)=>{let l=a.slice(0,4),c=new Hi(this,{act:a[4],id:a[5],label:a[6],rect:l,uv:this.uv(l,this.vy,this.vh),map:i,edge:this.avg(this.im["home-tiles"],l,this.vy,this.vh),lift:20+20*((o*.618+.2)%1),order:(l[1]-200)/1300*5+l[0]/1080*2});c.layer(r,c.body.material.uniforms.r.value.toArray(),15),o===0&&c.layer(this.ckT,[0,0,1,1],17),a===this.wxR&&c.layer(this.wcT,[0,0,1,1],15),a[4]==="near"&&(e.map=this.points(n.homePts.filter(h=>h.y>l[1]&&h.y<l[1]+l[3]*.76),c,1)),e.slabs.push(c)})}else{let i=await this.img(t+".webp"),r=this.tex(i),a=An(Ue,Math.round(this.vh)),o=a.getContext("2d");o.drawImage(i,0,0,a.width,a.height);let l=n.screens[t].r;l.forEach(h=>{o.drawImage(this.im.bg,(h[0]-1)/Ue*this.im.bg.width,(h[1]-1)/ki*this.im.bg.height,(h[2]+2)/Ue*this.im.bg.width,(h[3]+2)/ki*this.im.bg.height,h[0]-1,h[1]-1-this.vy,h[2]+2,h[3]+2)});let c=Nn(a);if(e.tex.push(r,c),e.baseM=new Wt(Ks,fl(c)),e.baseM.scale.set(Ue,this.vh,1),e.baseM.position.set(0,Ys(this.vy+this.vh/2),.7),e.baseM.renderOrder=-2.5,e.root.add(e.baseM),l.forEach((h,u)=>{let d=h.slice(0,4);e.slabs.push(new Hi(this,{act:h[4],id:h[5],label:h[6],on:h[7],rect:d,uv:this.uv(d,this.vy,this.vh),map:r,edge:h[7]?new Rt(.12,.75,.66):this.avg(i,d,this.vy,this.vh).lerp(new Rt(.1,.4,.44),.35),lift:h[4]?18:9,order:(d[1]-this.vy)/1330*7+d[0]/1080*1.4}))}),t.startsWith("near-")){let h=t.slice(5);e.map=this.points(n.map.pts.filter(u=>u.i==="home"||h==="all"||n.places[u.i]&&n.places[u.i].c===h),null,2.1),e.root.add(e.map.root)}}return e.slabs.forEach(i=>{e.root.add(i.shade,i.pivot)}),e}points(t,e,n){let i=t.length,r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Float32Array(i),l=new we,c=e?e.cx:0,h=e?e.cy:0;t.forEach((T,S)=>{r.set([qs(T.x)-c,Ys(T.y)-h,0],S*3);let C=new Rt(T.i==="home"?"#ffffff":this.d.places[T.i]?zi[this.d.places[T.i].c]:T.c||"#fff");a.set([C.r,C.g,C.b],S*3),o[S]=T.i==="home"?1.7:.75+.5*(S*.618%1)});let u=new Pe;u.setAttribute("position",new me(r,3)),u.setAttribute("c",new me(a,3)),u.setAttribute("k",new me(o,1));let d={z:{value:0},s:{value:n*34},a:{value:1},uPx:this.uPx||(this.uPx={value:800}),uT:an.uT,uPow:an.uPow},f=new ji(u,new Jt({transparent:!0,depthWrite:!1,blending:Ge,uniforms:d,vertexShader:"attribute vec3 c; attribute float k; uniform float z, s, uPx, uT; varying vec3 vC; varying float vT; void main(){ vC = c; vec3 q = position + vec3(0., 0., 6. + z * k); vec4 mv = modelViewMatrix * vec4(q, 1.); float sc = length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; vT = .85 + .15 * sin(uT * 2. + position.x); gl_PointSize = max(2., s * (k > 1.5 ? 1.7 : 1.) * sc * uPx / -mv.z); }",fragmentShader:"uniform float a, uPow; varying vec3 vC; varying float vT; void main(){ float d = length(gl_PointCoord - .5) * 2.; float core = 1. - smoothstep(.28, .36, d); float h = pow(max(0., 1. - d), 2.4); gl_FragColor = vec4((mix(vC, vec3(1.), .25) * core * 1.15 + vC * h * .55) * vT * a * uPow, 1.); }"}));f.renderOrder=4,f.frustumCulled=!1,l.add(f);let x=new Float32Array(i*6),v=new Float32Array(i*6),p=new Float32Array(i*2);for(let T=0;T<i;T++)x.set([r[T*3],r[T*3+1],0,r[T*3],r[T*3+1],1],T*6),v.set([a[T*3],a[T*3+1],a[T*3+2],a[T*3],a[T*3+1],a[T*3+2]],T*6),p.set([o[T],o[T]],T*2);let g=new Pe;g.setAttribute("position",new me(x,3)),g.setAttribute("c",new me(v,3)),g.setAttribute("k",new me(p,1));let M=new Ji(g,new Jt({transparent:!0,depthWrite:!1,blending:Ge,uniforms:d,vertexShader:"attribute vec3 c; attribute float k; uniform float z; varying vec3 vC; varying float h; void main(){ vC = c; h = position.z; vec3 q = vec3(position.xy, 4. + position.z * (z * k + 2.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }",fragmentShader:"uniform float a, uPow; varying vec3 vC; varying float h; void main(){ gl_FragColor = vec4(vC * (.10 + .55 * h) * a * uPow, 1.); }"}));return M.renderOrder=4,M.frustumCulled=!1,l.add(M),e&&e.inner.add(l),{root:l,u:d,pts:t,slab:e,z:0}}free(t){this.g.remove(t.root),t.tex.forEach(e=>e.dispose()),t.slabs.forEach(e=>{e.body.material.dispose(),e.shade.material.dispose(),e.layers.forEach(n=>n.material.dispose())}),t.baseM&&t.baseM.material.dispose(),t.map&&t.map.root.children.forEach(e=>{e.geometry.dispose(),e.material.dispose()})}async show(t,e="fwd"){this.still&&e!=="cut"&&(e="fade");let n=this.tok=(this.tok||0)+1,i=this.id;this.id=t;let r;try{r=await this.build(t)}catch{return this.id=i,!1}if(n!==this.tok)return this.free(r),!1;this.now_=t;for(let l of this.views)if(l.state!=="out"){l.state="out",l.t=0,l.dir=e;let c=l.slabs.length?Math.max(...l.slabs.map(h=>h.order)):1;l.slabs.forEach(h=>{h.d=e==="fwd"||e==="back"?h.order/(c||1)*.13:0,h.p0=0}),l.tapped&&(l.tapped.d=.16)}r.state=e==="cut"?"idle":"in",r.dir=e,r.t=e==="cut"?9:this.views.length?-.15:0;let a=r.slabs.length?Math.max(...r.slabs.map(l=>l.order)):1;r.slabs.forEach(l=>{l.d=l.order/(a||1)*.32,l.hinge=e==="back"?Ue/2:-Ue/2,l.alpha=e==="cut"?1:0,l.lift=0}),this.g.add(r.root),this.views.push(r),this.cur=r,this.sheetT&&(this.sheetT=0);let o=t==="home"?"home":t==="ask"||t.startsWith("answer")?"ask":"none";return this.dock.forEach(l=>{l.body.material.uniforms.t.value=this.dockT[o]}),this.dockT.on=o,t!=="home"&&t!=="attract"&&this.drawBack(this.name(this.stack[this.stack.length-1]||"home")),this.onShow&&this.onShow(t,i),!0}name(t){let e=this.d;return!t||t==="home"?"Home":t.startsWith("cat-")?e.cats[t.slice(4)]:t.startsWith("item-")?(e.places[t.slice(5)]||{n:"Hotel"}).n:t.startsWith("near")?"Neighborhood":t.startsWith("plan")?"Plan":t==="take"?"Take this guide":"Concierge"}go(t,e="fwd"){if(t!==this.id)return e==="fwd"&&(!((i,r)=>i.split("-")[0]===r.split("-")[0]&&/^(near|plan)/.test(i))(this.id,t)&&this.id!=="attract"&&this.stack.push(this.id),this.stack.length>12&&this.stack.shift()),this.show(t,e)}goBack(){let t=this.stack.pop()||"home";if(t!==this.id)return this.show(t,"back")}goHome(){if(this.stack=[],this.id!=="home")return this.show("home",this.id==="attract"?"fwd":"back")}at(t,e){if(this.id==="attract"){let o=(this.d.attract||[]).find(l=>l[4]==="quick"&&t>l[0]&&t<l[0]+l[2]&&e>l[1]&&e<l[1]+l[3]);return{act:o?"quick":"start",id:o?o[5]:""}}let n=o=>t>=o[0]&&t<=o[0]+o[2]&&e>=o[1]&&e<=o[1]+o[3];if(this.sheetT&&n(this.sheet.rect))return{slab:this.sheet,act:"sheet"};let i=o=>t>=o.rect[0]&&t<=o.rect[0]+o.rect[2]&&e>=o.rect[1]&&e<=o.rect[1]+o.rect[3];for(let o of[...this.dock,this.adS])if(i(o))return{slab:o,act:o.act,id:o.id};if(this.id!=="home"&&i(this.back))return{slab:this.back,act:"back"};let r=this.cur;if(!r)return null;if(r.map&&!r.map.slab){let o=null,l=34;if(r.map.pts.forEach(c=>{let h=Math.hypot(c.x-t,c.y-e);h<l&&c.i!=="home"&&(l=h,o=c)}),o)return{act:"item",id:o.i}}let a=r.slabs.find(o=>o.act&&i(o));return a?{slab:a,act:a.act,id:a.id}:{act:""}}point(t,e){let n=t===null?null:this.at(t,e),i=n&&n.slab&&n.act?n.slab:null;if(this.hover!==i&&(this.hover&&(this.hover.hotT=0,this.hover.txT=this.hover.tyT=0),this.hover=i,i&&(i.hotT=1)),i){let r=i.rect;i.txT=ne((e-r[1])/r[3]-.5,-.5,.5)*.16,i.tyT=ne((t-r[0])/r[2]-.5,-.5,.5)*.16*Math.min(1,420/r[2])}return n}tap(t,e){let n=this.at(t,e);if(this.ripple(t,e,n&&n.slab?n.slab.z:10),!n)return null;n.slab&&(n.slab.press=1,n.slab.sheen=-.4,this.cur&&(this.cur.tapped=n.slab));let i=/^plan-(\w+)-/.exec(this.id);switch(n.act){case"start":this.stack=[],this.show("home","fwd");break;case"quick":this.stack=["home"],this.show(n.id==="ask"?"ask":"cat-"+n.id,"fwd");break;case"home":this.goHome();break;case"back":this.id!=="home"&&this.goBack();break;case"ask":case"askabout":case"newchat":this.go("ask");break;case"cat":this.go("cat-"+n.id);break;case"item":this.go("item-"+n.id);break;case"q":this.go("answer-"+n.id);break;case"near":this.go("near-all");break;case"mapcat":this.go("near-"+n.id);break;case"plan":this.go("plan-evening-0");break;case"planday":this.go(`plan-${n.id}-0`);break;case"planmood":this.go(`plan-${i?i[1]:"evening"}-${n.id}`);break;case"take":this.go("take");break;case"panel":this.openSheet(!this.sheetT);break;case"sheet":this.openSheet(!1);break}return n}async openSheet(t){if(t&&!this.sheetReady){let e=await this.img("panel-full.webp");this.sheet.body.material.uniforms.t.value=this.tex(e),this.sheetReady=!0}this.sheetT=t?1:0}ripple(t,e,n){this.rip.position.set(qs(t),Ys(e),(n||8)+14),this.ripT=0,this.rip.visible=!0}update(t){this.t+=t;let e=this.t;an.uT.value=e,this.L=re(this.L,this.LT,4,t),this.ex=re(this.ex,this.exT,4,t),this.adK=re(this.adK,this.adT,5,t),(this.ckN=(this.ckN||0)+t)>2&&(this.ckN=0,this.drawClock()),this.rip.visible&&(this.ripT+=t/.85,this.rip.material.uniforms.k.value=this.ripT,this.ripT>=1&&(this.rip.visible=!1));let n=this.now_==="attract";this.atK=re(this.atK===void 0?1:this.atK,n?1:0,6,t),this.abg.material.uniforms.a.value=this.atK*(1-this.ex),this.abg.visible=this.atK>.01,this.logo.position.z=8+22*this.L,this.bg.material.uniforms.a.value=1-this.ex,this.bg.visible=this.ex<.98;let i=!n&&this.now_!=="home";this.topA=re(this.topA,i?1:0,7,t),this.top.material.uniforms.a.value=this.topA,this.top.visible=this.topA>.01,this.top.position.z=6+16*this.L,this.back.alpha=this.topA,this.back.pivot.visible=this.topA>.02,this.back.dy=0,this.back.place(e,this.L,t),this.dock.forEach((a,o)=>{a.alpha=ne(1-this.atK*1.6,0,1),a.dy=-this.atK*90,a.pivot.visible=a.alpha>.02,a.liftT=12+this.ex*60,a.act==="back"&&this.dockT.on==="home"&&(a.liftT=0),a.place(e,rn(this.L,1,this.ex),t)}),this.sheetK=re(this.sheetK,this.sheetT,8,t);{let a=this.sheet,o=this.sheetK;a.alpha=ne(o*1.5,0,1),a.dy=-(1-o)*260,a.pivot.visible=o>.02,a.liftT=80,a.place(e,Math.max(1,this.L),t),o<=.02&&(a.shade.visible=!1)}let r=this.adS;r.dy=-this.atK*128,r.dim=1-.8*this.ex,r.liftT=24+this.adK*190+this.ex*250,r.sc=1+this.adK*.16,r.place(e,rn(this.L,1,Math.max(this.adK,this.ex)),t),r.body.material.uniforms.hot.value+=this.adK*.25;for(let a of[...this.views]){a.t+=t;let o=a.state==="out",l=a.dir==="fade"||a.dir==="cut";if(a.words){let c=o?1-ne(a.t/.28,0,1):ne(a.t/.5,0,1);a.words.material.uniforms.a.value=c*(1-this.ex),a.words.position.z=5+26*this.L+(o?a.t*260:0)}if(a.baseM&&(a.baseM.material.uniforms.a.value=(o?1-ne(a.t/.16,0,1):Ze(.12,.42,a.t))*(1-this.ex)),a.slabs.forEach((c,h)=>{if(l)c.ang=0,c.alpha=o?1-ne(a.t/.2,0,1):ne(a.t/.25,0,1);else if(o){let u=ne((a.t-c.d)/.26,0,1),d=a.dir==="back"?1:-1;c.hinge=a.dir==="back"?Ue/2:-Ue/2,c.ang=d*1.05*od(u),c.alpha=1-Ze(.45,1,u)}else{let u=(a.t-c.d)/.62,d=ad(ne(u,0,1)),f=a.dir==="back"?1:-1;c.ang=u>=1?0:f*1.15*(1-d),c.alpha=ne((a.t-c.d)/.1,0,1)}c.liftT=c.base+this.ex*(70+26*(h%7)),c.dim=1-.8*this.ex,c.pivot.visible=c.alpha>.01,c.place(e,rn(this.L,1,this.ex),t)}),a.map){let c=o?0:1;a.map.z=re(a.map.z,c*(a.map.slab?46:95)*(.25+.75*this.L)*(1+this.ex),3,t),a.map.u.z.value=a.map.z,a.map.u.a.value=a.map.slab?a.map.slab.alpha:o?1-ne(a.t/.2,0,1):Ze(.25,.8,a.t)}a.state==="in"&&a.t>1.2&&(a.state="idle"),o&&a.t>.62&&(this.free(a),this.views.splice(this.views.indexOf(a),1))}}};var kr=.15,gl=1.66,xl=class{constructor(t){this.font=t,this.k=0,this.kT=0,this.u={t:{value:null},uRep:{value:1},uOff:{value:0},uK:{value:0},uCol:{value:new Rt(1,.86,.58)},uDraw:{value:1.1},uT:{value:0},uFlash:{value:0}};let e=new ts(gl,gl,kr*1.12,220,1,!0);this.mesh=new Wt(e,new Jt({side:Be,transparent:!0,depthWrite:!1,blending:ks,blendSrc:Hs,blendDst:ss,uniforms:this.u,vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main(){ vUv = vec2(uv.x, uv.y * 1.12 - .06); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; uniform sampler2D t; uniform float uRep, uOff, uK, uDraw, uT, uFlash; uniform vec3 uCol; varying vec2 vUv; varying vec3 vN, vW;
        void main(){ float front = gl_FrontFacing ? 1. : 0.; float C = ${(Ke*gl).toFixed(5)}, p = ${(kr/15).toFixed(6)}; float x = (front > .5 ? vUv.x : 1. - vUv.x) * C, y = vUv.y * ${kr.toFixed(3)}; float a0 = front > .5 ? vUv.x : 1. - vUv.x;
          vec2 cell = vec2(floor(x / p), floor(y / p)), f = fract(vec2(x, y) / p) - .5; float px = length(vec2(dFdx(vW.x), dFdx(vW.z))) + length(vec2(dFdy(vW.y), 0.)) * .0; float det = 1. - smoothstep(.30, .75, px / p);
          vec2 uvc = mix(vec2(x, y), (cell + .5) * p, det); float u = uvc.x / C * uRep - uOff * (front > .5 ? 1. : -1.); vec4 s = texture2D(t, vec2(u, uvc.y / ${kr.toFixed(3)})); float dotm = mix(.62, 1. - smoothstep(.30, .46, length(f)), det);
          vec3 V = normalize(cameraPosition - vW); float face = abs(dot(normalize(vN), V)); float drawn = 1. - smoothstep(uDraw - .06, uDraw, abs(a0 - .5) * 2.);
          vec3 e = s.rgb * dotm * 2.15 * (.35 + .65 * face) * (front > .5 ? 1. : .42) * (1. + uFlash * 1.4); e += vec3(.010, .030, .036) * dotm * det * .8; float fy = max(fwidth(vUv.y), 1e-5), th = max(.013, fy * .75), rd = min(abs(vUv.y - .014), abs(vUv.y - .986)); float rim = (1. - smoothstep(th - fy * .5, th + fy * .5, rd)) * min(1., .020 / th + .35); float ins = smoothstep(-fy * .5, fy * .5, vUv.y) * (1. - smoothstep(1. - fy * .5, 1. + fy * .5, vUv.y)); e *= ins; e += vec3(.05, .80, .68) * rim * .62;
          float al = (front > .5 ? .50 : .22) * uK * drawn * ins; gl_FragColor = vec4(e * uK * drawn, al); }`})),this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,this.root=new we,this.root.add(this.mesh),this.root.position.y=.5,this.root.rotation.x=.07,this.set("YOUR BUSINESS HERE")}set(t){if(t=(t||"YOUR BUSINESS HERE").toUpperCase().slice(0,40),t===this.name)return;this.name=t;let e=96,n=An(8,e),i=n.getContext("2d"),r=`800 ${e*.74}px ${this.font}`;i.font=r;let a=e*1.15,o=i.measureText(t).width+a*2,l=Ke*gl/kr*e,c=Math.max(1,Math.round(l/o));n.width=Math.min(4096,Math.ceil(o));let h=n.width/o;i=n.getContext("2d"),i.fillStyle="#000",i.fillRect(0,0,n.width,e),i.scale(h,1),i.font=r,i.textBaseline="alphabetic",i.fillStyle="#ffe2ae",i.fillText(t,a*.5,e*.765),i.fillStyle="#19e0c4",i.beginPath(),i.arc(o-a*.78,e*.5,e*.125,0,Ke),i.fill(),this.tex&&this.tex.dispose(),this.tex=Nn(n,{aniso:8}),this.tex.wrapS=Ai,this.u.t.value=this.tex,this.u.uRep.value=c,this.u.uFlash.value=1}update(t,e){this.k=re(this.k,this.kT,3.2,t),this.u.uK.value=this.k,this.u.uT.value=e,this.u.uOff.value=e*.03*this.u.uRep.value/6%1,this.u.uFlash.value*=Math.exp(-t*2.4),this.mesh.visible=this.k>.01}};var Mx='"CP Inter","Inter",Arial,sans-serif',nh=()=>gn()||innerWidth<1100&&innerWidth/innerHeight<1.4,xd={c21:[-1.8,0],w27:[-1.03,0],f32:[-.3,0],t43:[.5,0],x55:[1.46,0]},vd={c21:[-.52,.74],f32:[.52,.8],w27:[-.98,-.44],t43:[0,-.3],x55:[.98,-.56]},Zs={c21:["21.5\u2033","Countertop"],w27:["27\u2033","Wall mount"],f32:["32\u2033","Floor stand"],t43:["43\u2033","Totem"],x55:["55\u2033","Tower"]},Sx=[["tiles","The interface","ui"],["glass","Glass front","glass"],["touch","Touch layer","touch"],["display","Display","display"],["backlight","Backlight","backlight"],["chassis","Steel chassis","chassis"],["speakers","Speakers","speakers"],["computer","Computer","computer"],["network","Network","network"],["door","Service door","door"]];async function _d(s,t={}){let e=s.querySelector("canvas"),n=t.assets||"k3d/",i=matchMedia("(prefers-reduced-motion:reduce)").matches&&!t.motion,r=gn,a=new nl({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1});a.autoClear=!1,a.setClearColor(198413,1),a.info.autoReset=!1;let o=new ti,l=new _n(30,1,.08,90),c=new ol(a),h=r(),u=Math.min(devicePixelRatio||1,t.maxDpr||(h?2:1.75));c.samples=u>=1.75?2:4,t.samples!==void 0&&(c.samples=t.samples);let d=t.font===!1?null:new FontFace("CP Inter",`url(${t.fontUrl||n+"inter.woff2"})`,{weight:"100 900"});d&&d.load().then(P=>document.fonts.add(P)).catch(()=>0);let[f,x]=await Promise.all([fetch(n+"ui.json"+(t.v?"?v="+t.v:"")).then(P=>P.json()),pd(n+"kiosk.txt"+(t.v?"?v="+t.v:"")),d?Promise.race([d.loaded.catch(()=>0),new Promise(P=>setTimeout(P,1800))]):0]),v=!!t.calm,p=t.tell||(()=>{});p(.1);let g=await ud(a,{size:h||v?256:512,calm:v});p(.25);let M=md(g),T=new cl(o,{small:h,still:i}),S=T.U,C=fd(S);o.add(C),new es().load(n+"ui/logo-kiosk.webp"+(t.v?"?v="+t.v:""),P=>{let J=new He(P);J.anisotropy=8,J.needsUpdate=!0,M.name.alphaMap=J,M.name.needsUpdate=!0});let w=zr("t43",x.t43,M),m=w.info;o.add(w.root);let E=m.sw/1080,D=m.zf-3e-4,A=new pl(f,n+"ui/",{live:!!t.live,still:i,v:t.v});A.g.scale.setScalar(E),A.g.position.set(0,m.scy,D),w.root.add(A.g),await A.init();let O=await A.flat(),B=new ni({map:O,toneMapped:!1}),U=(P,J)=>{let Z=P.geometry,pt=Z.attributes.position,St=new Float32Array(pt.count*2);for(let Ut=0;Ut<pt.count;Ut++)St[Ut*2]=pt.getX(Ut)/J.sw+.5,St[Ut*2+1]=(pt.getY(Ut)-J.sy0)/J.sh;Z.setAttribute("uv",new me(St,2)),P.material=B},k=zr("t43",x.t43,M,{skip:[...th,"door"]});k.root.scale.y=-1,o.add(k.root);let Y=k.parts.screen.children[0];Y.geometry=Y.geometry.clone(),U(Y,m);let j=w.parts.screen.children[0];j.geometry=j.geometry.clone();let H=j.clone();U(H,m),w.parts.screen.add(H),H.position.z=4e-4,H.visible=!1;let tt=new Mr(16756838,0);o.add(tt,tt.target);let W=new xl(Mx);o.add(W.root);let rt=new we;o.add(rt);let ht=new ul(rt,f.places,S);S.uRings.value.set(Rn(5),Rn(10),Rn(20),Rn(30));let wt=new we;o.add(wt),wt.visible=!1;let Kt=new we;wt.add(Kt);let et={},ut=new Ii({color:1317926,roughness:.36,metalness:.55,envMap:g,envMapIntensity:1}),z=new Us({color:1871750,transparent:!0,opacity:.55}),K=!1,st=new Wt(new Qi(1,160),new Jt({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:{k:{value:0},uT:S.uT},vertexShader:"varying vec2 p; varying vec3 vW; void main(){ p = position.xy; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float k, uT; varying vec2 p; varying vec3 vW; void main(){ float r = length(p), aa = fwidth(r) * 1.2; vec3 e = vec3(.05, .90, .74) * ((1. - smoothstep(.0035, .0035 + aa, abs(r - .985))) * 1.5 + (1. - smoothstep(.0012, .0012 + aa, abs(r - .72))) * .35 + (1. - smoothstep(.0012, .0012 + aa, abs(r - .46))) * .35 + smoothstep(.80, 1., r) * .035); vec3 V = normalize(cameraPosition - vW); float al = mix(.74, .93, smoothstep(.2, 1., r)) * (1. - .2 * pow(max(1. - V.y, 1e-5), 4.)); gl_FragColor = vec4((vec3(.005, .0095, .0155) * al + e) * k, al * k); }"}));st.rotation.x=-Math.PI/2,st.position.y=-8e-4,st.renderOrder=-2,o.add(st),st.visible=!1;function At(){if(K)return;K=!0;let P=(J,Z)=>{let pt=zr(J,x[J],M,{skip:["door"]}),St=pt.parts.screen.children[0];St.geometry=St.geometry.clone(),U(St,x[J].info),St.material=B.clone();let Ut=new we;Ut.add(pt.root);let jt=zr(J,x[J],M,{skip:["door"]});jt.parts.screen.children[0].geometry=St.geometry,jt.parts.screen.children[0].material=St.material;let ye=new we;if(ye.add(jt.root),ye.scale.y=-1,Kt.add(Ut,ye),et[J]={g:Ut,mg:ye,b:pt,k:0,i:Z},J==="c21"||J==="w27"){let Zt=new Wt(J==="c21"?new yn(.52,.92,.42):new yn(.56,2.06,.05),ut),Ie=Zt.clone();J==="c21"?(Zt.position.y=Ie.position.y=.46,pt.root.position.y=jt.root.position.y=.92):(Zt.position.set(0,1.03,-.085),Ie.position.copy(Zt.position));let ie=new dr(Zt.geometry),Lt=new Ji(ie,z);Lt.position.copy(Zt.position),Ut.add(Zt,Lt),ye.add(Ie)}};["c21","w27","f32","x55"].forEach(P)}let b={mode:"orbit",yaw:.95,pitch:.16,dist:9,P:new N(0,1.1,0),ox:0,oy:0,fov:30,uy:0,up:0,vy:0,mx:0,my:0,smx:0,smy:0,e:0,eT:0,day:0,dayT:0,lift:0,liftT:0,size:"t43",sizeK:0,sizeT:0,intro:i||t.skipIntro?99:0,t:0,seen:!0,drag:!1,w:0,h:0,fin:"black",cat:null,sel:null,auto:0,idle:0},Pt=[],Qt=s.querySelector(".k3-labels"),le=t.inset||(()=>({l:0,t:0,r:0,b:0}));function $t(){let P=gn(),J=b.h/b.w;switch(b.mode){case"touch":return{P:[0,m.scy,m.zf],b:[m.sw*1.05,m.sh*1.035],y:0,p:0,f:23};case"city":return{P:[0,.3,0],b:P?[4.1,3.9]:[7.4,3.75],y:(P?-.2:.32)+Math.sin(b.auto*.16)*.3,p:P?.7:.6,f:32};case"ad":return{P:[0,m.scy-m.sh*(P?.3:.27),m.zf],b:P?[m.sw*1.16,m.sh*.3]:[m.sw*1.42,m.sh*.6],y:P?.16:.24,p:.03,f:26};case"parts":{let Z=Se(),pt=Ze(0,1,b.eT);return{P:[0,.99,rn(0,.27*Z,pt)],b:[rn(1,P?1.32:2.15,pt),rn(2.1,P?2.58:b.h<520?3:2.42,pt)],y:rn(.42,P?.78:.92,pt),p:.13,f:27}}case"sizes":{let Z=nh(),pt=(Z?vd:xd)[b.size];return b.sizePick?{P:[pt[0]*.82,b.size==="c21"?1.12:1.05,pt[1]*.5],b:Z?[1.7,2.6]:[3.2,2.5],y:0,p:.05,f:28}:{P:[Z?0:-.12,1.08,0],b:Z?P?[2.72,2.75]:[3.05,2.9]:[4.75,b.h<520?3.05:2.55],y:0,p:Z?P?.15:.2:.05,f:28}}default:return{P:[0,.99,0],b:P?[1.32,2.16]:[1.5,2.2],y:.43+(i?0:Math.sin(b.t*.21)*.1),p:.105,f:30}}}let Se=()=>gn()?.62:1;function _e(){if(b.dirty||!b.w){let pt=s.querySelector(".k3-tog"),St=s.getBoundingClientRect(),Ut=pt&&pt.getBoundingClientRect();b.tog=Ut&&Ut.width?[Ut.left-St.left-6,Ut.top-St.top-6,Ut.right-St.left+6,Ut.bottom-St.top+6]:null}let P=s.getBoundingClientRect(),J=Math.max(2,Math.round(e.clientWidth||P.width)),Z=Math.max(2,Math.round(e.clientHeight||P.height));J===b.w&&Z===b.h&&!b.dirty||(s.classList.toggle("k3-two",nh()),Pt.forEach(pt=>{pt.w=pt.h=0}),b.dirty=!1,b.w=J,b.h=Z,a.setPixelRatio(u),a.setSize(J,Z,!1),c.size(Math.max(2,Math.floor(J*u)),Math.max(2,Math.floor(Z*u))),l.aspect=J/Z,an.dpr=u)}let Qe={};function Ee(P,J,Z,pt,St){if(St<0)return Qe[P]=0,Z;if(!St)return J;let Ut=2/pt,jt=Ut*St,ye=1/(1+jt+.48*jt*jt+.235*jt*jt*jt),Zt=J-Z,Ie=((Qe[P]||0)+Ut*Zt)*St;return Qe[P]=((Qe[P]||0)-Ut*Ie)*ye,Z+(Zt+Ie)*ye}function on(P,J){let Z=b.free||$t(),pt=b.free?{}:le(b.mode,b)||{},St=Math.max(80,b.w-(pt.l||0)-(pt.r||0)),Ut=Math.max(80,b.h-(pt.t||0)-(pt.b||0)),jt=Math.tan(Z.f*Math.PI/360),ye=Math.max(Z.b[0]*b.h/2/(jt*St),Z.b[1]*b.h/2/(jt*Ut)),Zt=(pt.l||0)+St/2-b.w/2,Ie=(pt.t||0)+Ut/2-b.h/2,ie=b.intro<4.6?1.15:.6,Lt=(q,V,G)=>Ee(q,V,G,ie,J?-1:P),Ve=b.intro<5?1-Ze(0,4.4,b.intro):0;b.P.set(Lt("x",b.P.x,Z.P[0]),Lt("y",b.P.y,Z.P[1]),Lt("z",b.P.z,Z.P[2])),b.fov=Lt("f",b.fov,Z.f),b.dist=Lt("d",b.dist,ye),b.ox=Lt("ox",b.ox,Zt),b.oy=Lt("oy",b.oy,Ie),b.byaw=Lt("w",b.byaw===void 0?Z.y+.5:b.byaw,Z.y),b.bp=Lt("p",b.bp===void 0?Z.p+.05:b.bp,Z.p),b.drag||(b.uy+=b.vy*P,b.vy*=Math.exp(-P*2.6),b.mode==="touch"?(b.uy=re(b.uy,0,2.2,P),b.up=re(b.up,0,2.2,P)):b.up=re(b.up,ne(b.up,-.16,.55),5,P)),b.smx=re(b.smx,b.mx,4,P),b.smy=re(b.smy,b.my,4,P),b.tk=J?+(b.mode==="touch"):re(b.tk||0,b.mode==="touch"?1:0,3,P);let fe=rn(.06,.13,b.tk),Ae=i?0:Math.sin(b.t*.5)*.035*b.tk,De=b.byaw+b.uy+b.smx*fe+Ae,_=ne(b.bp+b.up+b.smy*fe*.45+(i?0:Math.sin(b.t*.37)*.014*b.tk),-.05,1.25),L=b.dist*(1+Ve*.55);l.position.set(b.P.x+L*Math.sin(De)*Math.cos(_),Math.max(.12,b.P.y+L*Math.sin(_)),b.P.z+L*Math.cos(De)*Math.cos(_)),l.lookAt(b.P),l.fov=b.fov,l.aspect=b.w/b.h,l.setViewOffset(b.w,b.h,-b.ox,-b.oy,b.w,b.h),l.updateProjectionMatrix(),l.updateMatrixWorld(),b.y=De}let ge=new N;function tn(P){Qt.textContent="",Pt=[];let J=Z=>{let pt=document.createElement(Z.tap?"button":"div");Z.tap&&(pt.type="button",pt.addEventListener("click",Z.tap)),pt.className="k3-l "+P+(Z.cls?" "+Z.cls:"");let St=document.createElement("div"),Ut=document.createElement("b");if(Ut.textContent=Z.t,St.appendChild(Ut),Z.s){let jt=document.createElement("span");jt.textContent=Z.s,St.appendChild(jt)}pt.appendChild(St),Z.c&&pt.style.setProperty("--c",Z.c),Qt.appendChild(pt),Z.b=pt,Z.k=0,Pt.push(Z)};P==="city"&&(ht.list.filter(Z=>Z.onT).sort((Z,pt)=>Z.m-pt.m).forEach(Z=>J({id:Z.id,t:Z.n.replace(/ \(.*\)$/,""),s:Z.m<=30?Math.max(1,Math.round(Z.m))+" min walk":(Z.mi<10?Z.mi:Math.round(Z.mi))+" mi",c:zi[Z.c],pos:pt=>pt.set(Z.top.x,Z.top.y+.05-(T.dropY||0),Z.top.z),place:Z,tap:()=>dt.place(Z.id)})),J({ring:1,cls:"ring",t:"N",pos:Z=>{bn(Rn(30)+.22,eh,.01,Z),Z.y-=T.dropY||0}}),[5,10,20,30].forEach((Z,pt)=>J({ring:1,cls:"ring",t:Z+" min",pos:St=>{let Ut=-b.y-(gn()?.55:.95),jt=bn(Rn(Z),Ut,.01,St);jt.y-=T.dropY||0}}))),P==="parts"&&Sx.filter(Z=>b.h<520?!/chassis|network|backlight|touch|display/.test(Z[0]):!(gn()||b.w<1100)||!/chassis|network|backlight/.test(Z[0])).forEach(([Z,pt,St],Ut)=>J({id:Z,t:pt,i:Ut,pos:jt=>{if(St==="ui")return jt.set(0,m.sy1+.02,A.g.position.z+.16);let ye=w.parts[St].position.z,Zt=St==="speakers"?m.y0+.3:St==="computer"?m.scy+.23:St==="network"?m.scy+.26:St==="chassis"?m.sy1+.02:St==="glass"||St==="door"?m.H:m.sy1+.01,Ie=St==="computer"?-.105:St==="network"?.125:St==="speakers"?.115:0;return jt.set(Ie,Zt,ye+(St==="door"?-.04:.02))}})),P==="sizes"&&Object.keys(Zs).forEach(Z=>J({id:Z,t:Zs[Z][0],s:Zs[Z][1],tap:()=>dt.size(Z),pos:pt=>{let St=en(Z),Ut=x[Z].info;return pt.set(St[0],Z==="w27"?2.12:(Z==="c21"?.92:0)+Ut.H+.07,St[1])}}))}let en=P=>(nh()?vd:xd)[P];function ln(P){if(!Pt.length)return;let J=b.mode,Z=[],pt=gn(),St=le(b.mode,b)||{},Ut={l:J==="city"&&!pt?(St.l||0)/.74:6,r:b.w-6,t:(St.t||0)*(St.strict?1:.6)+4,b:b.h-(St.b||0)+(St.strict?0:14)};if(J==="city"){let ie=1e9,Lt=-1e9,Ve=1e9,fe=-1e9;for(let[De,_]of[[-.31,1.93],[.31,1.93],[-.31,.15],[.31,.15]]){ge.set(De,_,0).project(l);let L=(ge.x*.5+.5)*b.w,q=(-ge.y*.5+.5)*b.h;ie=Math.min(ie,L),Lt=Math.max(Lt,L),Ve=Math.min(Ve,q),fe=Math.max(fe,q)}Z.push([ie,Ve,Lt,fe]);let Ae=b.tog;Ae&&Z.push(Ae)}let jt=Pt.map(ie=>{ie.pos(ge);let Lt=ge.clone().applyMatrix4(l.matrixWorldInverse).z,Ve=Lt<0;if(J==="city"){let fe=ge.clone().sub(new N(0,S.uCy.value,0)).normalize(),Ae=l.position.clone().sub(ge).normalize();Ve=Ve&&fe.dot(Ae)>(ie.ring?.16:-.1)}return ge.project(l),{o:ie,x:(ge.x*.5+.5)*b.w,y:(-ge.y*.5+.5)*b.h,vis:Ve,z:Lt}}),ye=J==="parts"?Ze(.72,.95,b.e):J==="sizes"?Ze(.6,.95,b.sizeK):1;if(J==="parts"){let ie=[],Lt=jt.sort((fe,Ae)=>fe.x-Ae.x),Ve=Math.min(...Lt.map(fe=>fe.y));Lt.forEach((fe,Ae)=>{let De=fe.o.w||(fe.o.w=fe.o.b.offsetWidth)||80,_=0;for(;ie[_]!==void 0&&fe.x-De/2<ie[_]+8;)_++;ie[_]=fe.x+De/2;let L=ne(Ve-(b.h<520?12:18)-_*(b.h<520?16:pt?20:27),Ut.t,9999);fe.o.b.style.setProperty("--len",Math.max(4,fe.y-L-4).toFixed(0)+"px"),fe.o.b.style.transform=`translate(${ne(fe.x,De/2+4,b.w-De/2-4).toFixed(1)}px,${L.toFixed(1)}px)`,fe.o.b.style.opacity=ye,fe.o.b.style.visibility=ye>.02?"visible":"hidden"});return}jt.sort((ie,Lt)=>(Lt.o.id===b.sel)-(ie.o.id===b.sel)||(ie.o.ring||0)-(Lt.o.ring||0)||Lt.z-ie.z);let Zt=0,Ie=pt?7:16;jt.forEach(ie=>{let Lt=ie.o,Ve=Lt.w||(Lt.w=Lt.b.offsetWidth)||80,fe=Lt.h||(Lt.h=Lt.b.offsetHeight)||30,Ae,De=!1,_=0;for(let V of J==="city"&&!Lt.ring?[0,30,60,90,124]:[0]){{let G=J==="city"?fe*.18:0;Ae=[ie.x-Ve/2-5,ie.y-V-fe-6-G,ie.x+Ve/2+5,ie.y-V+1-G]}if(De=ie.vis&&Ae[0]>Ut.l&&Ae[2]<Ut.r&&Ae[1]>Ut.t&&Ae[3]<Ut.b&&(J!=="city"||Zt<Ie||Lt.ring)&&!(J==="city"&&Z.some(G=>Ae[0]<G[2]&&Ae[2]>G[0]&&Ae[1]<G[3]&&Ae[3]>G[1])),De){_=V;break}}Lt.up=Lt.k<.05?_:re(Lt.up||0,_,8,P),De&&(Z.push(Ae),Lt.ring||Zt++);let L=Lt.id&&(Lt.id===b.sel||J==="sizes"&&Lt.id===b.size&&b.sizePick),q=De?ye:0;Lt.place&&(q*=ne(Lt.place.on*1.4-.3,0,1)),Lt.ring&&(q*=S.uRg.value),Lt.k=re(Lt.k,q,9,P),Lt.b.classList.toggle("on",!!L),Lt.b.style.opacity=Lt.k.toFixed(3),Lt.b.style.visibility=Lt.k>.02?"visible":"hidden",Lt.b.style.transform=`translate(${ie.x.toFixed(1)}px,${(ie.y-(Lt.up||0)).toFixed(1)}px)`,J==="city"&&Lt.b.style.setProperty("--len",Math.max(0,Lt.up-4).toFixed(0)+"px")})}let F=new Rt(.1,1,.85);function ze(P,J=1){T.pulse({color:P||F,k:J,v:2.7,w:.3}),b.flash=1}A.onShow=P=>{let J=[],Z=null,pt=null,St=f;P.startsWith("cat-")?pt=P.slice(4):P.startsWith("near-")&&(pt=P.slice(5)),pt==="all"?J=ht.list.filter(jt=>jt.m<=30).map(jt=>jt.id):pt&&(J=ht.cat(pt));let Ut=null;P.startsWith("item-")&&f.places[P.slice(5)]&&(Ut=P.slice(5),J=[Ut]),P.startsWith("plan-")&&(Z=St.screens[P].stops,J=Z),P.startsWith("answer-")&&(J=(St.faq[+P.slice(7)].items||[]).filter(jt=>f.places[jt])),b.cat=pt,b.sel=Ut,ht.show(J),ht.select(Ut),ht.setRoute(Z),b.mode==="city"&&tn("city"),t.onScreen&&t.onScreen(P,{cat:pt,sel:Ut,route:Z,ids:J})};let de=P=>{let J=P&&(P.act==="cat"||P.act==="mapcat")?zi[P.id]:P&&P.act==="item"&&f.places[P.id]?zi[f.places[P.id].c]:P&&P.act==="ad"||P&&/plan/.test(P.act||"")?"#FFC25C":null;return J?new Rt(J).multiplyScalar(1.15):F},Me=new Sr,xt=new Ct,Le=new he,Ot=new N,kt=new N,R=0,y=0,X=0,at=null,it=0;function ft(P,J){let Z=e.getBoundingClientRect();if(xt.set((P-Z.left)/Z.width*2-1,-((J-Z.top)/Z.height)*2+1),Me.setFromCamera(xt,l),A.g.updateMatrixWorld(),Le.copy(A.g.matrixWorld).invert(),Ot.copy(Me.ray.origin).applyMatrix4(Le),kt.copy(Me.ray.direction).transformDirection(Le),Ot.z<=0||kt.z>=0)return null;let pt=(22*A.L-Ot.z)/kt.z,St=Ot.x+kt.x*pt+540,Ut=960-(Ot.y+kt.y*pt);return St>=0&&St<=1080&&Ut>=0&&Ut<=1920?[St,Ut]:null}let vt=()=>b.mode==="orbit"||b.mode==="touch"||b.mode==="city"||b.mode==="ad";e.addEventListener("pointerdown",P=>{P.button||(at=P.pointerId,R=P.clientX,y=P.clientY,X=0,it=performance.now(),b.drag=!0,b.vy=0,dt.touched())});let Q=new AbortController,nt={signal:Q.signal};addEventListener("pointermove",P=>{if(b.drag&&P.pointerId===at){let Z=P.clientX-R,pt=P.clientY-y;if(R=P.clientX,y=P.clientY,X+=Math.abs(Z)+Math.abs(pt),X>7){let St=b.mode==="touch"?.0035:.0072;b.uy-=Z*St,b.vy=-Z*St*30,b.mode==="touch"&&(b.uy=ne(b.uy,-.75,.75)),b.mode==="sizes"&&(b.uy=ne(b.uy,-.9,.9)),P.pointerType!=="touch"&&(b.up+=pt*.0032)}return}if(P.pointerType!=="mouse")return;let J=e.getBoundingClientRect();if(!(J.bottom<0||J.top>innerHeight))if(b.mx=ne(((P.clientX-J.left)/J.width-.5)*2,-1,1),b.my=ne(((P.clientY-J.top)/J.height-.5)*2,-1,1),P.target===e&&vt()){let Z=ft(P.clientX,P.clientY),pt=Z?A.point(Z[0],Z[1]):A.point(null);e.style.cursor=pt&&pt.act?"pointer":"grab"}else A.point(null),e.style.cursor="grab"},{passive:!0,signal:Q.signal});let mt=P=>{if(!(!b.drag||P.pointerId!==at)&&(b.drag=!1,X<9&&P.type==="pointerup"&&performance.now()-it<700)){if(vt()){let J=ft(P.clientX,P.clientY);if(J){dt.tap(J[0],J[1]);return}}if(b.mode==="sizes"){let J=Object.keys(Zs).map(Z=>{let pt=en(Z);ge.set(pt[0],1,pt[1]).project(l);let St=e.getBoundingClientRect();return[Z,Math.abs((ge.x*.5+.5)*St.width-(P.clientX-St.left))]}).sort((Z,pt)=>Z[1]-pt[1])[0];J[1]<90&&dt.size(J[0])}}};addEventListener("pointerup",mt,nt),addEventListener("pointercancel",mt,nt),e.addEventListener("pointerleave",()=>A.point(null));let dt={st:b,S:A,city:T,places:ht,tick:W,ui:f,cam:l,R:a,post:c,M,K:w,kinds:x,get mode(){return b.mode},touched(){b.idle=0,t.onTouch&&t.onTouch()},set(P){if(dt.wake&&dt.wake(),P===b.mode)return;let J=b.mode;b.mode=P,b.uy=((b.uy+Math.PI)%Ke+Ke)%Ke-Math.PI,b.vy=0,b.up=0,P!=="city"&&(b.auto=0),(Math.abs(b.uy)>.001&&P!=="orbit"||P==="orbit")&&(b.byaw+=b.uy,b.uy=0),b.eT=P==="parts"?1:0,b.liftT=P==="parts"||P==="sizes"?1:0,b.sizeT=P==="sizes"?1:0,b.sizePick=!1,A.adT=P==="ad"?1:0,A.LT=P==="touch"?1:P==="orbit"?2:P==="ad"?1:.5,b.riseT=P==="touch"&&!gn()?.84:0,W.kT=0,P==="sizes"&&(At(),A.flat()),P==="city"?ht.list.some(pt=>pt.onT)||(A.id==="attract"||A.id==="home"?A.go("near-all"):ht.show(ht.list.filter(pt=>pt.m<=30).map(pt=>pt.id))):(P==="orbit"||P==="ad"||P==="parts"||P==="sizes")&&A.id!=="home"&&A.goHome(),tn(P),J!==P&&P!=="parts"&&P!=="sizes"&&ze(P==="ad"?de({act:"ad"}):null,.8),t.onMode&&t.onMode(P,J)},tap(P,J){let Z=A.tap(P,J);if(ze(de(Z),Z&&Z.act?1:.6),!!Z){if(Z.act==="ad"){dt.set("ad");return}if(Z.act==="near"||Z.act==="plan"){b.mode!=="city"&&(clearTimeout(b.toCity),b.toCity=setTimeout(()=>{/^(near|plan)/.test(A.id)&&dt.set("city")},i?0:1150));return}return Z.act&&b.mode==="orbit"&&dt.set("touch"),Z.act==="home"&&b.mode==="city"&&dt.set("touch"),Z.act==="panel"&&t.onPanel&&t.onPanel(),Z}},cat(P){A.go("near-"+P),ze(de({act:"cat",id:P}))},place(P){b.sel=b.sel===P?null:P,ht.select(b.sel),b.sel&&ze(de({act:"item",id:P}),.8),t.onPlace&&t.onPlace(b.sel?{id:P,...f.places[P]}:null)},open(P){A.go("item-"+P),dt.set("touch")},plan(P,J){A.go(`plan-${P}-${J}`),ze(de({act:"plan"}))},apart(P){b.eT=ne(P,0,1)},day(P){return b.dayT=P===void 0?b.dayT>.5?0:1:P?1:0,b.dayT>.5},finish(P){return b.fin=P,M.setFinish(P),ze(null,.7),P},size(P){b.size=P,b.sizePick=!0,t.onSize&&t.onSize(P,x[P].info)},ad(P){A.setAd(P),W.set(P.name&&P.own?P.name:""),ze(de({act:"ad"}),.8),A.flat()},pulse:ze,frame(P=0,J){ot(P,!0)},step(P,J=20){for(let Z=0;Z<Math.round(P*J);Z++)I(1/J)},draw(){$(),ln(0)},snap(){on(0,!0)},shot(P="image/png",J){return $(),e.toDataURL(P,J)},info:()=>({calls:a.info.render.calls,tris:a.info.render.triangles,tex:a.info.memory.textures,geo:a.info.memory.geometries,towers:T.count}),resize(){b.dirty=!0,_e()},setPr(P){u=P,b.dirty=!0,_e()},stop(){Mi(!1)},start(){Mi(!0)}};function I(P){b.t+=P,b.intro+=P,b.mode==="city"&&!b.drag&&!i&&(b.auto+=P);let J=b.intro,Z=J>90?1:Ze(.35,1,J)*(J<1.15?.75+.25*Math.sin(J*60):1);an.uPow.value=Z,C.u.uOnk.value=J>90?1:Ze(.7,1.7,J),J>90&&!b.begun&&(b.begun=!0,S.uOn.value=9,A.show("home","cut"),W.kT=0,A.LT=2,A.atK=0),J<=90&&(J>.9&&!b.p1&&(b.p1=1,T.pulse({k:1.3,v:2.5,w:.34})),J>2.5&&!b.p2&&(b.p2=1,A.id==="attract"&&(A.ripple(540,1062,10),T.pulse({k:1,v:2.7}),A.show("home","fwd")),A.LT=b.mode==="orbit"?2:1,W.kT=0,b.begun=!0),S.uOn.value=ne((J-.85)*2.6,0,9)),!i&&b.begun&&(b.bt=(b.bt||0)+P)>4.6&&(b.bt=0,(b.mode==="orbit"||b.mode==="city")&&T.pulse({k:.62,v:2.2,w:.26}));let pt=b.sizeK;b.e=re(b.e,b.eT,b.eT>b.e?2.1:3.4,P),b.day=re(b.day,b.dayT,1.5,P),b.lift=re(b.lift,b.liftT,2,P),b.sizeK=re(b.sizeK,b.sizeT,2.6,P),M.blend(1-Math.exp(-P*5));let St=rl(b.day);S.uDay.value=St,S.uSun.value.set(.66,rn(-.16,.145,St),-.74).normalize();{let _=(b.byaw||0)-(gn()?.105:.225);S.uSunV.value.set(-Math.sin(_),rn(-.29,-.052,St),-Math.cos(_)).normalize(),S.uWarm.value=J>90?.16:1-.84*Ze(1.4,5,J)}S.uAtmo.value.setRGB(rn(.03,.052,St),rn(.205,.215,St),rn(.235,.27,St)),T.uStar.uK.value=1-.55*St,M.env(1+.25*St),tt.intensity=5.2*St,tt.position.copy(S.uSun.value).multiplyScalar(10),c.final.uniforms.uExp.value=1.06,C.u.uMark.value=1-.25*St,b.rise=re(b.rise||0,b.riseT||0,2.4,P);let Ut=rl(ne(b.lift*1.02,0,1)),jt=Ut*4.4-b.rise;S.uRise.value=1-.85*Ut,S.uWarm.value*=1-Ut,T.drop(jt),rt.position.y=-jt;let ye=b.e,Zt=rl(ne(b.sizeK*1.02,0,1));gd(w,ye,Se()),H.visible=ye>.02,j.visible=!H.visible,A.ex=ye,A.exT=b.eT,A.g.position.z=D+ye*(Qc.glass+.11)*Se(),k.root.visible=ye<.25&&b.sizeK<.02,C.u.uTint.value=rn(.7,.965,Ze(0,.25,ye)),w.parts.blades0.children[0].rotation.z=b.t*7,w.parts.blades1.children[0].rotation.z=-b.t*7,M.touch.uniforms.uT.value=b.t,M.touch.uniforms.uK.value=Ze(.1,.5,ye);let Ie=en("t43"),ie=Ie[0]*Zt,Lt=Ie[1]*Zt;w.root.position.set(ie,0,Lt),k.root.position.set(ie,0,Lt),C.position.set(0,0,0),wt.visible=Zt>.004,st.visible=Zt>.004,C.visible=Zt<.9,C.u.uOnk.value*=1-Zt;let Ve=rn(qn,gn()?1.95:2.75,Zt);st.scale.set(Ve,Ve,1),st.material.uniforms.k.value=Ze(0,.5,Zt),K&&Object.entries(et).forEach(([_,L])=>{let q=en(_),V=rd(ne((Zt-.15-L.i*.07)/.55,0,1));L.g.position.set(q[0],0,q[1]),L.mg.position.set(q[0],0,q[1]);let G=Math.max(1e-4,V);L.g.scale.set(G,G,G),L.mg.scale.set(G,-G,G),L.g.visible=V>.001,L.mg.visible=!1});let fe=b.mode==="city"?1:0;S.uRg.value=re(S.uRg.value,fe,3,P),S.uRmax.value=9,b.flash=re(b.flash||0,0,3.2,P);let Ae=b.mode==="sizes"&&b.sizePick?.3:1;for(let _ in et){let L=et[_].b.parts.screen.children[0].material,q=_===b.size?1:Ae;L.color.setScalar(re(L.color.r,q,5,P))}b.dimK=re(b.dimK===void 0?1:b.dimK,b.size==="t43"?1:Ae,5,P),an.uPow.value*=b.dimK;let De=Z*(3+4.5*b.flash+(i?0:.35*Math.sin(b.t*1.6)));M.led.color.setRGB(.012*De,.3*De,.25*De),M.halo.uniforms.k.value=De/3,S.uGlow.value.setRGB(.3+.1*b.flash,.72+.9*b.flash,.8+.7*b.flash).multiplyScalar(Z),T.update(P),ht.update(P,b.t),W.update(P,b.t),W.root.position.y=.5-Zt*.2,M.uPx.value=c.h/(2*Math.tan(l.fov*Math.PI/360)),A.uPx&&(A.uPx.value=c.h/(2*Math.tan(l.fov*Math.PI/360))),T.uStar.uPx.value=u*(gn()?1.15:1.25),A.update(P),on(P)}function $(){a.info.reset(),T.view(l),c.render(o,l,i?0:b.t*13.7%97)}function ot(P){_e(),I(P),$(),ln(P),t.onFrame&&t.onFrame(b,P)}let ct=dt.slow={n:0,ema:.016,lvl:0,run:0},gt=0,Mt=0,Bt=!1,lt=u,Xt=c.samples;function It(P){ct.lvl=P,c.samples=P===0?Xt:P===1?Math.min(Xt,2):0,u=P<3?lt:Math.max(.7,lt*(P===3?.8:.66)),c.levels=P<3?3:2,c.bloom=P<4,M.simple(P>1),b.dirty=!0,_e()}function bt(){let P=a.getContext(),J=new Uint8Array(4),Z=S.uOn.value,pt=W.k,St=W.mesh.visible,Ut=an.uPow.value;S.uOn.value=9,an.uPow.value=1;let jt=[],ye=Zt=>{let Ie=1e9;for(let ie=0;ie<Zt;ie++){let Lt=performance.now();$(),P.readPixels(0,0,1,1,P.RGBA,P.UNSIGNED_BYTE,J),ie>1&&(Ie=Math.min(Ie,performance.now()-Lt))}return Ie};for(let Zt=0;Zt<3;Zt++){if(Zt===1&&Xt<=2)continue;if(It(Zt),Zt===2)break;let Ie=ye(Zt?6:9);if(jt.push(+Ie.toFixed(1)),Ie<12)break}dt.trial=jt,S.uOn.value=Z,W.u.uK.value=pt,W.mesh.visible=St,an.uPow.value=Ut}let qt=-1;function Fe(){Mi(!1),!(ct.lvl<2||qt>=0)&&(qt=ct.lvl,c.samples=Math.min(Xt,2),u=lt,c.levels=3,c.bloom=!0,b.dirty=!0,_e(),$(),ln(0))}let xn=0,Gi=()=>{xn=performance.now(),v&&!Bt&&dt.ready&&(qt>=0&&(It(qt),qt=-1,$()),Mi(!0))};if(v)for(let P of["pointerdown","pointermove","keydown","input","click","touchstart"])s.addEventListener(P,Gi,{passive:!0});v&&(addEventListener("resize",Gi),document.addEventListener("visibilitychange",Gi));function hs(P){if(Mt=requestAnimationFrame(hs),document.hidden||!b.seen){gt=P;return}if(v){if(P-gt<30)return;if(b.intro>6&&!b.drag&&P-xn>6500&&Math.abs(b.vy)<.002){Fe();return}}let J=Math.max(0,(P-gt)/1e3||0);gt=P,ct.run=J>.1?ct.run+1:0,J>0&&J<.5&&(J<=.1||ct.run>30)&&(ct.n++,ct.ema+=(J-ct.ema)*.05,ct.n>150&&ct.ema>(v?.052:.0245)&&ct.lvl<4&&!t.fixed&&(ct.n=0,ct.ema=.017,It(ct.lvl+1))),ot(Math.min(.05,J))}function Mi(P){P&&!Bt?(Bt=!0,gt=performance.now(),Mt=requestAnimationFrame(hs)):!P&&Bt&&(Bt=!1,cancelAnimationFrame(Mt))}let us=[];if("IntersectionObserver"in window){let P=new IntersectionObserver(J=>{b.seen=J[J.length-1].isIntersecting},{threshold:.01});P.observe(e),us.push(P)}if("ResizeObserver"in window){let P=new ResizeObserver(()=>{b.dirty=!0,Pt.forEach(J=>{J.w=J.h=0})});P.observe(e),us.push(P)}dt.wake=Gi,dt.detail=P=>It(P),dt.dispose=()=>{Mi(!1),Q.abort(),us.forEach(P=>P.disconnect());try{a.dispose()}catch{}},e.addEventListener("webglcontextlost",P=>{P.preventDefault(),dt.dispose(),t.onLost&&t.onLost()}),_e(),tn("orbit"),b.byaw=void 0,A.LT=.4;{let P=$t();b.P.set(...P.P)}if(on(0,!0),b.intro>90&&on(0,!0),I(0),v){await hd(a,c.rt,o,l,J=>p(.3+J*.6)),await c.warm().catch(()=>0),A.warm(a),W.tex&&a.initTexture(W.tex),await ls(a),It(2);let P=0;for(let J=0;J<4;J++){let Z=performance.now();$(),await ls(a),J>1&&(P+=(performance.now()-Z)/2)}P>30&&It(P>52?4:3),dt.trial=[Math.round(P)],p(1)}else{let P=performance.now();a.setRenderTarget(c.rt);let J=a.compileAsync(o,l);a.setRenderTarget(null),await Promise.race([Promise.all([J,c.warm()]).catch(()=>0),new Promise(Z=>setTimeout(Z,25e3))]),A.warm(a),W.tex&&a.initTexture(W.tex),!t.fixed&&!t.manual&&bt(),dt.warmMs=Math.round(performance.now()-P)}return ot(0),dt.ready=!0,xn=performance.now(),t.manual||Mi(!0),s.classList.add("k3-live"),dt}var bx={c21:["Front desks, check-in counters and side tables in waiting rooms.","About 2 ft tall on its stand",21.5],w27:["Elevator landings, hallways and lobbies short on floor space.","Mounted flat to the wall at eye level",27],f32:["Hotel lobbies, medical offices and service lounges.","About 5 ft 4 in tall",32],t43:["Busy lobbies, showrooms and dealership floors.","About 6 ft 4 in tall",43],x55:["Large lobbies, resorts and main entrances. The big one.","About 7 ft 2 in tall",55]},wx=s=>{let t=s/Math.hypot(16,9),e=n=>(Math.round(n*10)/10).toString();return`${e(9*t*.9185)}\u2033 \xD7 ${e(16*t*.1208)}\u2033`};async function yd(s,t={}){let e=(z,K=s)=>K.querySelector(z),n=(z,K=s)=>[...K.querySelectorAll(z)],i=e(".k3-copy"),r=e(".k3-bar"),a=z=>e(`[data-m="${z}"]`,i),o=matchMedia("(prefers-reduced-motion:reduce)").matches,l=!!t.film,c={},h=null,u=()=>{let z=s.getBoundingClientRect(),K=r.getBoundingClientRect(),st=gn(),At=e(".k3-tog");if(l){let b=a("orbit").getBoundingClientRect(),Pt=e(".k3-cta").getBoundingClientRect(),Qt=[...a("orbit").children].filter(Se=>!Se.classList.contains("k3-cta")&&!Se.classList.contains("k3-call")&&Se.getClientRects().length).pop().getBoundingClientRect(),le=st?{t:Qt.bottom-z.top+4,b:z.bottom-Pt.top+8,l:0,r:0,strict:1}:{l:b.right-z.left-6,r:0,t:26,b:22};for(let Se of["orbit","touch","city","ad","parts","sizes"])c[Se]=le;let $t=e(".k3-scrim");$t&&($t.style.height=st?Math.round(z.bottom-Pt.top+56)+"px":"");return}for(let b of["orbit","touch","city","ad","parts","sizes"]){let Pt=a(b).getBoundingClientRect(),Qt=z.bottom-K.top;if(st)c[b]=b==="orbit"?{t:Pt.bottom-z.top+6,b:Qt+4,l:0,r:0}:b==="touch"?{t:64,b:Qt+8,l:0,r:0}:{t:b==="parts"?134:b==="sizes"?92:60,b:z.bottom-Pt.top+(b==="city"?-8:10),l:0,r:0};else{let le=Pt.right-z.left;c[b]={l:b==="city"?le*.74:b==="touch"?le*.92:le-6,r:b==="orbit"?0:b==="city"?-60:b==="touch"?Math.max(18,(At?At.getBoundingClientRect().width:0)+24):18,t:b==="touch"?12:b==="parts"||b==="sizes"?84:26,b:b==="touch"?Qt+8:b==="city"?Qt-30:Qt+6}}}};u(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(u);let d=e(".k3-scrim");addEventListener("resize",u),"ResizeObserver"in window&&new ResizeObserver(u).observe(s),n(".k3-sizes button",s).forEach(z=>{let K=z.lastChild;K&&K.nodeType===3&&K.nodeValue.trim()==="Countertop"&&(K.nodeValue="Counter")});let f=z=>{if(l){s.dataset.mode=z;return}n("[data-m]",i).forEach(At=>{let b=At.dataset.m===z;At.classList.toggle("on",b),At.inert=!b}),n("[data-mode]",r).forEach(At=>{let b=At.dataset.mode===z;At.classList.toggle("on",b),At.setAttribute("aria-pressed",b)}),s.dataset.mode=z;let K=e(".k3-scrim"),st=s.getBoundingClientRect();K&&gn()&&(K.style.height=(z==="orbit"||z==="touch"?0:st.bottom-a(z).getBoundingClientRect().top+64)+"px")};f("orbit");let x=e("#k3-apart"),v=z=>{x.value=z,x.style.setProperty("--v",z+"%")},p=()=>{s.classList.remove("k3-live"),s.classList.add("k3-off");let z=e(".k3-poster"),K=s.querySelector("picture source");K&&K.dataset.full&&(K.srcset=K.dataset.full),z&&z.dataset.full&&(z.src=z.dataset.full)},g=0,M=()=>{ut(!1);let z=e("canvas");if(s.classList.remove("k3-live"),z.replaceWith(z.cloneNode(!1)),++g>3)return p();let K=h.mode,st=async()=>{if(!document.hidden){document.removeEventListener("visibilitychange",st);try{h=await T(!0),K!=="orbit"&&h.set(K),D.value&&k()}catch{p()}}};document.addEventListener("visibilitychange",st),setTimeout(st,500)},T=z=>_d(s,{...t,skipIntro:z||t.skipIntro,onLost:M,inset:K=>c[K]||{},onTouch:()=>ut(!1),onMode:K=>{f(K),K==="parts"&&v(0),K!=="sizes"&&n(".k3-sizes button").forEach(st=>st.classList.remove("on"))},onScreen:K=>{let st=K.startsWith("near-")?K.slice(5):K.startsWith("cat-")?K.slice(4):K.startsWith("plan")?"plan":"";n(".k3-chips button").forEach(At=>{let b=At.dataset.cat===st;At.classList.toggle("on",b),At.setAttribute("aria-pressed",b),b&&gn()&&At.parentNode.scrollWidth>At.parentNode.clientWidth&&At.parentNode.scrollTo({left:At.offsetLeft-60,behavior:o?"auto":"smooth"})}),n(".k3-list button").forEach(At=>At.classList.toggle("on",At.dataset.go===K||(At.dataset.go||"").split("-")[0]===K.split("-")[0]&&/^(near|plan)/.test(K)))},onSize:K=>{n(".k3-sizes button").forEach(Pt=>Pt.classList.toggle("on",Pt.dataset.size===K));let st=bx[K],At=e(".k3-spec");At.textContent="";let b=document.createElement("b");b.textContent=`${Zs[K][1]}. `,b.style.color="#fff",At.append(b,`${st[0]} ${st[1]}. Your ad is ${wx(st[2])} at this size.`),u()},onFrame:K=>{K.mode==="parts"&&document.activeElement!==x&&Math.abs(K.eT*100-x.value)>.5&&v(Math.round(K.eT*100)),t.onFrame&&t.onFrame(K)}}),S=t.want||"";S&&f(S);let C=z=>{let K=z.target.closest&&z.target.closest("[data-mode]");K&&(S=K.dataset.mode,f(S))};s.addEventListener("click",C);try{h=await T(),s.removeEventListener("click",C)}catch(z){return s.removeEventListener("click",C),f("orbit"),p(),console.warn("3D stage unavailable:",z&&z.message),null}u(),setTimeout(u,600);let w=(z,K=!0)=>{if(K&&ut(!1),z===h.mode&&z!=="orbit"){h.set("orbit");return}h.set(z)};n("[data-mode]").forEach(z=>z.addEventListener("click",()=>w(z.dataset.mode))),n(".k3-list button").forEach(z=>z.addEventListener("click",()=>{ut(!1);let K=z.dataset.go;if(K==="ad"){h.set("ad");return}h.S.stack=["home"],h.S.show(K,"fwd"),h.pulse(),/^(near|plan)/.test(K)&&setTimeout(()=>h.set("city"),o?0:1e3)})),n(".k3-chips button").forEach(z=>z.addEventListener("click",()=>{ut(!1);let K=z.dataset.cat;K==="plan"?h.plan("evening",0):h.cat(K)})),n(".k3-sizes button").forEach(z=>z.addEventListener("click",()=>{ut(!1),h.size(z.dataset.size)})),x.addEventListener("input",()=>{ut(!1),v(x.value),h.apart(x.value/100)});let m=e("#k3-day"),E=e("#k3-fin");m.addEventListener("click",()=>{let z=h.day();m.setAttribute("aria-pressed",z);let K=e("span",m);K&&(K.textContent=z?"Night":"Sunrise")}),E.addEventListener("click",()=>{let z=h.st.fin==="black"?"silver":"black";h.finish(z),E.setAttribute("aria-pressed",z==="silver");let K=e("span",E);K&&(K.textContent=z==="silver"?"Black":"Silver")});let D=e("#k3-name"),A=e("#k3-kind"),O=e("#k3-logo"),B=new URLSearchParams(location.search),U=0,k=()=>{let z=D.value.trim().slice(0,60),K=A.value.trim().slice(0,60);try{sessionStorage.setItem("k3-ad",JSON.stringify([z,K]))}catch{}h.ad({name:z||"Your business",kind:K||(z?"Featured nearby":"Your ad here"),own:!!z,tag:"Seen by every guest who taps the screen, all year.",web:z?z.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"").slice(0,26)+".com":"citypulsekiosks.com"})};[D,A].forEach(z=>z.addEventListener("input",()=>{ut(!1),clearTimeout(U),U=setTimeout(k,140)})),e(".k3-form").addEventListener("submit",z=>{z.preventDefault(),k(),D.blur(),A.blur()}),O.addEventListener("change",()=>{let z=O.files&&O.files[0];if(!z||!/^image\//.test(z.type))return;let K=URL.createObjectURL(z),st=new Image;st.onload=()=>{h.ad({logo:st}),URL.revokeObjectURL(K)},st.src=K});let Y=(z,K)=>{let st=setInterval(()=>{h.st.intro>=z&&(clearInterval(st),K())},120)};if(Y(5.2,()=>h.S.ahead(["near-all","cat-coffee","ask","answer-0","plan-evening-0","cat-eat","near-coffee","near-eat"])),t.first&&t.first!=="orbit"&&!B.get("b")&&!S&&Y(o?0:3.4,()=>{h.mode==="orbit"&&h.set(t.first)}),!B.get("b"))try{let z=JSON.parse(sessionStorage.getItem("k3-ad")||"[]");(z[0]||z[1])&&(D.value=z[0]||"",A.value=z[1]||"",k())}catch{}B.get("b")&&(D.value=B.get("b").slice(0,60),A.value=(B.get("k")||"").slice(0,60),k(),Y(o?0:5,()=>{h.mode==="orbit"&&h.set("ad")}));let j=e(".k3-play"),H=null,tt=0,W=z=>new Promise((K,st)=>{H.no=st,H.id=setTimeout(K,z)}),rt=z=>e(`[data-mode="${z}"] i`,r),ht=(z,K)=>{let st=rt(z);st&&(st.style.transition="none",st.style.transform="scaleX(0)",st.offsetWidth,st.style.transition=`transform ${K}ms linear`,st.style.transform="scaleX(1)")},wt=(z,K)=>h.S.id&&h.tap(z,K);async function Kt(){try{let z=h.S;for(let K=0;K<400;K++)await W(K?8e3:2600),h.set("touch"),await W(2800),wt(164,980),await W(3400),z.goBack(),await W(2600),h.set("city"),await W(7600),h.set("orbit")}catch{}}async function et(){if(l)return Kt();try{let z=h.S;for(let K=0;K<40;K++)h.set("touch"),ht("touch",9e3),await W(2600),wt(164,980),await W(3300),z.goBack(),await W(3100),h.set("city"),ht("city",1e4),await W(4600),h.cat("eat"),await W(5400),h.set("ad"),ht("ad",6500),await W(6500),h.set("parts"),ht("parts",10500),await W(8200),h.apart(0),await W(2300),h.set("sizes"),ht("sizes",8500),await W(3600),h.size("x55"),await W(4900),h.set("orbit"),await W(6500)}catch{}}function ut(z){if(tt=performance.now(),z&&!H)H={},j.setAttribute("aria-pressed",!0),et();else if(!z&&H){clearTimeout(H.id);let K=H.no;H=null,K&&K(),j.setAttribute("aria-pressed",!1),n(".k3-bar i").forEach(st=>{st.style.transition="none",st.style.transform="scaleX(0)"})}}if(j.addEventListener("click",()=>{ut(!H)}),!t.manual){if(l&&!o&&!B.get("b"))setInterval(()=>{let z=document.hidden||!h.st.seen;if(H){z&&ut(!1);return}if(z||h.st.drag||h.st.intro<5.2){z&&(tt=Math.min(tt,performance.now()-9e3));return}performance.now()-tt>1e4&&(h.S.id!=="home"&&h.S.goHome(),h.mode!=="orbit"&&h.set("orbit"),ut(!0))},500);else if(!o&&!t.calm&&t.autoplay!==!1&&!B.get("b")){let z=performance.now(),K=setInterval(()=>{if(!(H||h.mode!=="orbit"||h.st.touchedOnce)){if(document.hidden||!h.st.seen||h.st.intro<5){tt=performance.now();return}performance.now()-Math.max(z+4600,tt)>5200&&(clearInterval(K),ut(!0))}},400);s.addEventListener("pointerdown",()=>{h.st.touchedOnce=!0},{once:!0})}}return S&&S!=="orbit"&&(ut(!1),h.st.touchedOnce=!0,h.set(S)),h.tour=ut,h.measure=u,h}return Td(Ex);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
