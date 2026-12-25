(()=>{var Bh=0,Ql=1,zh=2;var Mr=1,kh=2,Us=3,Ui=0,Xe=1,Ve=2,ns=0,Fs=1,qe=2,tc=3,ec=4,Os=5;var is=100,Hh=101,Gh=102,Vh=103,Wh=104,Xh=200,Bs=201,qh=202,Yh=203,nc=204,ss=205,$h=206,Kh=207,Zh=208,Jh=209,jh=210,Qh=211,tu=212,eu=213,nu=214,Sa=0,ba=1,wa=2,ws=3,Ea=4,Ta=5,Aa=6,Ra=7,ic=0,iu=1,su=2,oi=0,sc=1,rc=2,ac=3,oc=4,lc=5,cc=6,hc=7;var uc=300,Mi=301,Fi=302,Sr=303,br=304,Ai=1e3,jn=1001,Ca=1002,De=1003,ho=1004;var dc=1005;var en=1006,ru=1007;var rs=1008;var Sn=1009,fc=1010,pc=1011,zs=1012,uo=1013,Wn=1014,Un=1015,bn=1016,fo=1017,po=1018,as=1020,mc=35902,gc=35899,xc=1021,vc=1022,Xn=1023,Qn=1026,li=1027,_c=1028,mo=1029,Oi=1030,go=1031;var xo=1033,wr=33776,Er=33777,Tr=33778,Ar=33779,vo=35840,_o=35841,yo=35842,Mo=35843,So=36196,bo=37492,wo=37496,Eo=37488,To=37489,Rr=37490,Ao=37491,Ro=37808,Co=37809,Po=37810,Io=37811,Lo=37812,Do=37813,No=37814,Uo=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,ko=37820,Ho=37821,Go=36492,Vo=36494,Wo=36495,Xo=36283,qo=36284,Cr=36285,Yo=36286;var er=2300,Pa=2301,va=2302,Wl=2303,Xl=2400,ql=2401,Yl=2402;var au=3200;var $o=0,ou=1,qn="",je="srgb",$i="srgb-linear",nr="linear",pe="srgb";var _a=7680;var lu=519,cu=512,hu=513,uu=514,yc=515,du=516,fu=517,Mc=518,Sc=519,pu=35044,Pr=35048;var bc="300 es",Ln=2e3,Es=2001;function md(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function xd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function mu(){let s=Ts("canvas");return s.style.display="block",s}var th={},As=null;function wc(...s){let t="THREE."+s.shift();As?As("log",t,...s):console.log(t,...s)}function gu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=gu(s);let t="THREE."+s.shift();if(As)As("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=gu(s);let t="THREE."+s.shift();if(As)As("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Dn(...s){let t=s.join(" ");t in th||(th[t]=!0,kt(...s))}function xu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vu={[Sa]:Sa,[wa]:Aa,[Ea]:Ea,[ws]:Ta,[ba]:ba,[Aa]:wa,[Ra]:Ra,[Ta]:ws},ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ya=Math.PI/180,Ia=180/Math.PI;function Ir(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function vd(s,t){return(s%t+t)%t}function gl(s,t,e){return(1-e)*s+e*t}function Ko(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ec(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function yd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ec(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ic=class Ic{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ic.prototype.isVector2=!0;var Tt=Ic,ei=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],x=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==f||h!==x){let p=l*d+c*f+h*x+u*M;p<0&&(d=-d,f=-f,x=-x,M=-M,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),A=Math.sin(b);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A,l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+M*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lc=class Lc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lc.prototype.isVector3=!0;var N=Lc,xl=new N,eh=new ei,Dc=class Dc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],M=i[0],p=i[3],m=i[6],b=i[1],A=i[4],w=i[7],R=i[2],E=i[5],g=i[8];return r[0]=a*M+o*b+l*R,r[3]=a*p+o*A+l*E,r[6]=a*m+o*w+l*g,r[1]=c*M+h*b+u*R,r[4]=c*p+h*A+u*E,r[7]=c*m+h*w+u*g,r[2]=d*M+f*b+x*R,r[5]=d*p+f*A+x*E,r[8]=d*m+f*w+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=u*M,t[1]=(i*c-h*n)*M,t[2]=(o*n-i*a)*M,t[3]=d*M,t[4]=(h*e-i*l)*M,t[5]=(i*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dc.prototype.isMatrix3=!0;var Wt=Dc,vl=new Wt,nh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let s={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?nr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$i]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),s}var ae=Md();function xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cs,La=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=Ts("canvas")),cs.width=t.width,cs.height=t.height;let i=cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sd=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(_l(i[a].image)):r.push(_l(i[a]))}else r=_l(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function _l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?La.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var bd=0,yl=new N,Ge=class s extends ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=jn,i=jn,r=en,a=rs,o=Xn,l=Sn,c=s.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ir(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ai:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ai:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=uc;Ge.DEFAULT_ANISOTROPY=1;var Nc=class Nc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(f+1)/2,R=(m+1)/2,E=(h+d)/4,g=(u+M)/4,y=(x+p)/4;return A>w&&A>R?A<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(A),i=E/n,r=g/n):w>R?w<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(w),n=E/i,r=y/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=g/r,i=y/r),this.set(n,i,r,e),this}let b=Math.sqrt((p-x)*(p-x)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-x)/b,this.y=(u-M)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nc.prototype.isVector4=!0;var ue=Nc,Da=class extends ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ge({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ir=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Ge{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var co=class co{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,x,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,M,p)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,x,M,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,M=c*u;e[0]=d+M*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,M=c*u;e[0]=d-M*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,M=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Ed)}lookAt(t,e,n){let i=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),bi.crossVectors(n,En),bi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),bi.crossVectors(n,En)),bi.normalize(),kr.crossVectors(En,bi),i[0]=bi.x,i[4]=kr.x,i[8]=En.x,i[1]=bi.y,i[5]=kr.y,i[9]=En.y,i[2]=bi.z,i[6]=kr.z,i[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],M=n[6],p=n[10],m=n[14],b=n[3],A=n[7],w=n[11],R=n[15],E=i[0],g=i[4],y=i[8],D=i[12],P=i[1],B=i[5],z=i[9],F=i[13],H=i[2],q=i[6],J=i[10],k=i[14],Q=i[3],Y=i[7],nt=i[11],vt=i[15];return r[0]=a*E+o*P+l*H+c*Q,r[4]=a*g+o*B+l*q+c*Y,r[8]=a*y+o*z+l*J+c*nt,r[12]=a*D+o*F+l*k+c*vt,r[1]=h*E+u*P+d*H+f*Q,r[5]=h*g+u*B+d*q+f*Y,r[9]=h*y+u*z+d*J+f*nt,r[13]=h*D+u*F+d*k+f*vt,r[2]=x*E+M*P+p*H+m*Q,r[6]=x*g+M*B+p*q+m*Y,r[10]=x*y+M*z+p*J+m*nt,r[14]=x*D+M*F+p*k+m*vt,r[3]=b*E+A*P+w*H+R*Q,r[7]=b*g+A*B+w*q+R*Y,r[11]=b*y+A*z+w*J+R*nt,r[15]=b*D+A*F+w*k+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],M=t[7],p=t[11],m=t[15],b=l*f-c*d,A=o*f-c*u,w=o*d-l*u,R=a*f-c*h,E=a*d-l*h,g=a*u-o*h;return e*(M*b-p*A+m*w)-n*(x*b-p*R+m*E)+i*(x*A-M*R+m*g)-r*(x*w-M*E+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],M=t[13],p=t[14],m=t[15],b=e*o-n*a,A=e*l-i*a,w=e*c-r*a,R=n*l-i*o,E=n*c-r*o,g=i*c-r*l,y=h*M-u*x,D=h*p-d*x,P=h*m-f*x,B=u*p-d*M,z=u*m-f*M,F=d*m-f*p,H=b*F-A*z+w*B+R*P-E*D+g*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return t[0]=(o*F-l*z+c*B)*q,t[1]=(i*z-n*F-r*B)*q,t[2]=(M*g-p*E+m*R)*q,t[3]=(d*E-u*g-f*R)*q,t[4]=(l*P-a*F-c*D)*q,t[5]=(e*F-i*P+r*D)*q,t[6]=(p*w-x*g-m*A)*q,t[7]=(h*g-d*w+f*A)*q,t[8]=(a*z-o*P+c*y)*q,t[9]=(n*P-e*z-r*y)*q,t[10]=(x*E-M*w+m*b)*q,t[11]=(u*w-h*E-f*b)*q,t[12]=(o*D-a*B-l*y)*q,t[13]=(e*B-n*D+i*y)*q,t[14]=(M*A-x*R-p*b)*q,t[15]=(h*R-u*A+d*b)*q,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,M=a*h,p=a*u,m=o*u,b=l*c,A=l*h,w=l*u,R=n.x,E=n.y,g=n.z;return i[0]=(1-(M+m))*R,i[1]=(f+w)*R,i[2]=(x-A)*R,i[3]=0,i[4]=(f-w)*E,i[5]=(1-(d+m))*E,i[6]=(p+b)*E,i[7]=0,i[8]=(x+A)*g,i[9]=(p-b)*g,i[10]=(1-(d+M))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hs.set(i[0],i[1],i[2]).length(),o=hs.set(i[4],i[5],i[6]).length(),l=hs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,u=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===Ln)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Es)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===Ln)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Es)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};co.prototype.isMatrix4=!0;var he=co,hs=new N,zn=new he,wd=new N(0,0,0),Ed=new N(1,1,1),bi=new N,kr=new N,En=new N,sh=new he,rh=new ei,vi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,ah=new N,us=new ei,di=new he,Hr=new N,$s=new N,Ad=new N,Rd=new ei,oh=new N(1,0,0),lh=new N(0,1,0),ch=new N(0,0,1),hh={type:"added"},Cd={type:"removed"},ds={type:"childadded",child:null},Ml={type:"childremoved",child:null},Sl=!0,bl=!0,yn=class s extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new vi,n=new ei,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new he},normalMatrix:{value:new Wt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt($s,Hr,this.up):di.lookAt(Hr,$s,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),us.setFromRotationMatrix(di),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),ds.child=t,this.dispatchEvent(ds),ds.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=t}};yn.DEFAULT_UP=new N(0,1,0);var be=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pd={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Vi={h:0,s:0,l:0};function wl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=vd(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wl(a,r,t+1/3),this.g=wl(a,r,t),this.b=wl(a,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=_u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ae.workingToColorSpace(hn.copy(this),t),Math.round(Qt(hn.r*255,0,255))*65536+Math.round(Qt(hn.g*255,0,255))*256+Math.round(Qt(hn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(hn.copy(this),e);let n=hn.r,i=hn.g,r=hn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=je){ae.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,i=hn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Vi),kn.s===0&&(kn.h=Vi.h),Vi.s===0&&(Vi.h=kn.h);let n=gl(kn.h,Vi.h,e),i=gl(kn.s,Vi.s,e),r=gl(kn.l,Vi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Et;Et.NAMES=_u;var ni=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hn=new N,fi=new N,El=new N,pi=new N,fs=new N,ps=new N,uh=new N,Tl=new N,Al=new N,Rl=new N,Cl=new ue,Pl=new ue,Il=new ue,Is=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Hn.subVectors(t,e),i.cross(Hn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Hn.subVectors(i,e),fi.subVectors(n,e),El.subVectors(t,e);let a=Hn.dot(Hn),o=Hn.dot(fi),l=Hn.dot(El),c=fi.dot(fi),h=fi.dot(El),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,n,i){return Hn.subVectors(n,e),fi.subVectors(t,e),Hn.cross(fi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Hn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;fs.subVectors(i,n),ps.subVectors(r,n),Tl.subVectors(t,n);let l=fs.dot(Tl),c=ps.dot(Tl);if(l<=0&&c<=0)return e.copy(n);Al.subVectors(t,i);let h=fs.dot(Al),u=ps.dot(Al);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(fs,a);Rl.subVectors(t,r);let f=fs.dot(Rl),x=ps.dot(Rl);if(x>=0&&f<=x)return e.copy(r);let M=f*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ps,o);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return uh.subVectors(r,i),o=(u-h)/(u-h+(f-x)),e.copy(i).addScaledVector(uh,o);let m=1/(p+M+d);return a=M*m,o=d*m,e.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ks),Vr.subVectors(this.max,Ks),ms.subVectors(t.a,Ks),gs.subVectors(t.b,Ks),xs.subVectors(t.c,Ks),!Ll(Id,ms,gs,xs,Vr)))return!1;wi.subVectors(gs,ms),Ei.subVectors(xs,gs),Wi.subVectors(ms,xs);let e=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Wi.z,Wi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Wi.z,0,-Wi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Wi.y,Wi.x,0];return Ll(e,ms,gs,xs,Vr)?(Wr.crossVectors(wi,Ei),e=[Wr.x,Wr.y,Wr.z],Ll(e,ms,gs,xs,Vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new N,new N,new N,new N,new N,new N,new N,new N],Gn=new N,Gr=new Ri,ms=new N,gs=new N,xs=new N,wi=new N,Ei=new N,Wi=new N,Ks=new N,Vr=new N,Wr=new N,Xi=new N,Id=[1,0,0,0,1,0,0,0,1];function Ll(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Xi.fromArray(s,r);let o=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new N,Xr=new Tt,Ld=0,ve=class extends ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Ec(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var sr=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dd=new Ri,Zs=new N,Dl=new N,Ci=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(Dl)),this.expandByPoint(Zs.copy(t.center).sub(Dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nd=0,In=new he,Nl=new yn,vs=new N,Tn=new Ri,Js=new Ri,Zn=new N,qr=new N,Yr=new N,Le=class s extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(qr.addVectors(this.boundingBox.min,Tn.min),Yr.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Yr)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(qr.addVectors(Tn.min,Js.min),Yr.addVectors(Tn.max,Js.max),Tn.expandByPoint(qr),Tn.expandByPoint(Yr)):(Tn.expandByPoint(Js.min),Tn.expandByPoint(Js.max))}Tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),Zn.add(vs)),i=Math.max(i,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new N,l[D]=new N;let h=new N,u=new N,d=new N,f=new Tt,x=new Tt,M=new Tt,p=new N,m=new N;function b(D,P,B){c[D]=c[P]=c[B]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,B),f.fromBufferAttribute(r,D),x.fromBufferAttribute(r,P),M.fromBufferAttribute(r,B),u.sub(h),d.sub(h),x.sub(f),M.sub(f);let z=1/(x.x*M.y-M.x*x.y);isFinite(z)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(d,-x.y).multiplyScalar(z),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-M.x).multiplyScalar(z),o[D].add(p),o[P].add(p),o[B].add(p),l[D].add(m),l[P].add(m),l[B].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,P=A.length;D<P;++D){let B=A[D],z=B.start,F=B.count;for(let H=z,q=Math.min(t.count,z+F);H<q;H+=3)b(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let w=new N,R=new N,E=new N,g=new N;function y(D){E.fromBufferAttribute(i,D),g.copy(E);let P=o[D];w.copy(P),w.sub(E.multiplyScalar(E.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),R.crossVectors(g,P);let z=R.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,z)}for(let D=0,P=n.count;D<P;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ul=new N,Ud=new N,Fd=new Wt,Vn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ul.subVectors(n,e).cross(Ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ul),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fd.getNormalMatrix(t),i=this.coplanarPoint(Ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Od=0,ii=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Fs,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ss,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gi=new N,Fl=new N,$r=new N,Kr=new N,Ki=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fl.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=Kr.dot(this.direction),l=-Kr.dot($r),c=Kr.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Fl).addScaledVector($r,d),f}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);let n=gi.dot(this.direction),i=gi.dot(gi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,M=e.y-a.y,p=e.z-a.z,m=n.x-a.x,b=n.y-a.y,A=n.z-a.z,w=Math.abs(l),R=Math.abs(c),E=Math.abs(h),g,y,D,P,B,z,F,H,q,J,k,Q;if(w>=R&&w>=E?(D=l,z=u,q=x,Q=m,l>=0?(g=c,y=h,P=d,B=f,F=M,H=p,J=b,k=A):(g=h,y=c,P=f,B=d,F=p,H=M,J=A,k=b)):R>=E?(D=c,z=d,q=M,Q=b,c>=0?(g=h,y=l,P=f,B=u,F=p,H=x,J=A,k=m):(g=l,y=h,P=u,B=f,F=x,H=p,J=m,k=A)):(D=h,z=f,q=p,Q=A,h>=0?(g=l,y=c,P=u,B=d,F=x,H=M,J=m,k=b):(g=c,y=l,P=d,B=u,F=M,H=x,J=b,k=m)),D===0)return null;let Y=g/D,nt=y/D,vt=1/D,bt=P-Y*z,Ft=B-nt*z,L=F-Y*q,W=H-nt*q,st=J-Y*Q,_t=k-nt*Q,_=st*W-_t*L,Nt=bt*_t-Ft*st,ge=L*Ft-W*bt;if(i){if(_<0||Nt<0||ge<0)return null}else if((_<0||Nt<0||ge<0)&&(_>0||Nt>0||ge>0))return null;let Ut=_+Nt+ge;if(Ut===0)return null;let ce=vt*(_*z+Nt*q+ge*Q);return(Ut>0?ce<0:ce>0)?null:this.at(ce/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new he,qi=new Ki,Zr=new Ci,fh=new N,Jr=new N,jr=new N,Qr=new N,ph=new N,mh=new N,gh=new N,ta=new Tt,ea=new Tt,na=new Tt,Ol=new ue,ia=new ue,xh=new N,sa=new N,qt=class extends yn{constructor(t=new Le,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Ol.fromBufferAttribute(a[c],e),o?ia.addScaledVector(Ol,u):ia.addScaledVector(Ol.sub(n),u))}n.add(ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Zr.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Zr,fh)===null||qi.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(dh.copy(r).invert(),qi.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=d.length;x<M;x++){let p=d[x],m=a[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=b,R=A;w<R;w+=3){let E=o.getX(w),g=o.getX(w+1),y=o.getX(w+2);i=ra(this,m,t,n,c,h,u,E,g,y),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=x,m=M;p<m;p+=3){let b=o.getX(p),A=o.getX(p+1),w=o.getX(p+2);i=ra(this,a,t,n,c,h,u,b,A,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=d.length;x<M;x++){let p=d[x],m=a[p.materialIndex],b=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=b,R=A;w<R;w+=3){let E=w,g=w+1,y=w+2;i=ra(this,m,t,n,c,h,u,E,g,y),i&&(i.faceIndex=Math.floor(w/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=x,m=M;p<m;p+=3){let b=p,A=p+1,w=p+2;i=ra(this,a,t,n,c,h,u,b,A,w),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Bd(s,t,e,n,i,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ui,o),l===null)return null;sa.copy(o),sa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:s}}function ra(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Jr),s.getVertexAttribute("position",l,jr),s.getVertexAttribute("position",c,Qr);let h=Bd(s,t,e,n,Jr,jr,Qr,xh);if(h){let u=new N;Is.getBarycoord(xh,Jr,jr,Qr,u),i&&(s.getVertexAttribute("uv",o,ta),s.getVertexAttribute("uv",l,ea),s.getVertexAttribute("uv",c,na),h.uv=new Tt().addScaledVector(ta,u.x).addScaledVector(ea,u.y).addScaledVector(na,u.z)),r&&(s.getVertexAttribute("uv1",o,ta),s.getVertexAttribute("uv1",l,ea),s.getVertexAttribute("uv1",c,na),h.uv1=new Tt().addScaledVector(ta,u.x).addScaledVector(ea,u.y).addScaledVector(na,u.z)),a&&(s.getVertexAttribute("normal",o,ph),s.getVertexAttribute("normal",l,mh),s.getVertexAttribute("normal",c,gh),h.normal=new N().addScaledVector(ph,u.x).addScaledVector(mh,u.y).addScaledVector(gh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Is.getNormal(Jr,jr,Qr,d.normal),h.face=d,h.barycoord=u}return h}var Ua=class extends Ge{constructor(t=null,e=1,n=1,i,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Yi=new Ci,zd=new Tt(.5,.5),aa=new N,ai=class{constructor(t=new Vn,e=new Vn,n=new Vn,i=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],M=r[9],p=r[10],m=r[11],b=r[12],A=r[13],w=r[14],R=r[15];if(i[0].setComponents(c-a,f-h,m-x,R-b).normalize(),i[1].setComponents(c+a,f+h,m+x,R+b).normalize(),i[2].setComponents(c+o,f+u,m+M,R+A).normalize(),i[3].setComponents(c-o,f-u,m-M,R-A).normalize(),n)i[4].setComponents(l,d,p,w).normalize(),i[5].setComponents(c-l,f-d,m-p,R-w).normalize();else if(i[4].setComponents(c-l,f-d,m-p,R-w).normalize(),e===Ln)i[5].setComponents(c+l,f+d,m+p,R+w).normalize();else if(e===Es)i[5].setComponents(l,d,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=zd.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(aa.x=i.normal.x>0?t.max.x:t.min.x,aa.y=i.normal.y>0?t.max.y:t.min.y,aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vh=new he,Fa=class s{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ai),n[i].setFromProjectionMatrix(vh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ai),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ls=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oa=new N,Ba=new N,_h=new he,js=new Ki,oa=new Ci,Bl=new N,yh=new N,za=class extends yn{constructor(t=new Le,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Oa.fromBufferAttribute(e,i-1),Ba.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Oa.distanceTo(Ba);t.setAttribute("lineDistance",new me(n,1))}else kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;_h.copy(i).invert(),js.copy(t.ray).applyMatrix4(_h);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let M=f,p=x-1;M<p;M+=c){let m=h.getX(M),b=h.getX(M+1),A=la(this,t,js,l,m,b,M);A&&e.push(A)}if(this.isLineLoop){let M=h.getX(x-1),p=h.getX(f),m=la(this,t,js,l,M,p,x-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let M=f,p=x-1;M<p;M+=c){let m=la(this,t,js,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=la(this,t,js,l,x-1,f,x-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function la(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Oa.fromBufferAttribute(o,i),Ba.fromBufferAttribute(o,r),e.distanceSqToSegment(Oa,Ba,Bl,yh)>n)return;Bl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Bl);if(!(c<t.near||c>t.far))return{distance:c,point:yh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Mh=new N,Sh=new N,Zi=class extends za{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Mh.fromBufferAttribute(e,i),Sh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Mh.distanceTo(Sh);t.setAttribute("lineDistance",new me(n,1))}else kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ka=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bh=new he,$l=new Ki,ca=new Ci,ha=new N,Ji=class extends yn{constructor(t=new Le,e=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;bh.copy(i).invert(),$l.copy(t.ray).applyMatrix4(bh);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,M=f;x<M;x++){let p=c.getX(x);ha.fromBufferAttribute(u,p),wh(ha,p,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,M=f;x<M;x++)ha.fromBufferAttribute(u,x),wh(ha,x,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wh(s,t,e,n,i,r,a){let o=$l.distanceSqToPoint(s);if(o<e){let l=new N;$l.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ar=class extends Ge{constructor(t=[],e=Mi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},or=class extends Ge{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends Ge{constructor(t,e,n=Wn,i,r,a,o=De,l=De,c,h=Qn,u=1){if(h!==Qn&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lr=class extends _i{constructor(t,e=Wn,n=Mi,i,r,a=De,o=De,l,c=Qn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cr=class extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},An=class s extends Le{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function x(M,p,m,b,A,w,R,E,g,y,D){let P=w/g,B=R/y,z=w/2,F=R/2,H=E/2,q=g+1,J=y+1,k=0,Q=0,Y=new N;for(let nt=0;nt<J;nt++){let vt=nt*B-F;for(let bt=0;bt<q;bt++){let Ft=bt*P-z;Y[M]=Ft*b,Y[p]=vt*A,Y[m]=H,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[p]=0,Y[m]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(bt/g),u.push(1-nt/y),k+=1}}for(let nt=0;nt<y;nt++)for(let vt=0;vt<g;vt++){let bt=d+vt+q*nt,Ft=d+vt+q*(nt+1),L=d+(vt+1)+q*(nt+1),W=d+(vt+1)+q*nt;l.push(bt,Ft,W),l.push(Ft,L,W),Q+=6}o.addGroup(f,Q,D),f+=Q,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ji=class s extends Le{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qi=class s extends Le{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,M=[],p=n/2,m=0;b(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function b(){let w=new N,R=new N,E=0,g=(e-t)/n;for(let y=0;y<=r;y++){let D=[],P=y/r,B=P*(e-t)+t;for(let z=0;z<=i;z++){let F=z/i,H=F*l+o,q=Math.sin(H),J=Math.cos(H);R.x=B*q,R.y=-P*n+p,R.z=B*J,u.push(R.x,R.y,R.z),w.set(q,g,J).normalize(),d.push(w.x,w.y,w.z),f.push(F,1-P),D.push(x++)}M.push(D)}for(let y=0;y<i;y++)for(let D=0;D<r;D++){let P=M[D][y],B=M[D+1][y],z=M[D+1][y+1],F=M[D][y+1];(t>0||D!==0)&&(h.push(P,B,F),E+=3),(e>0||D!==r-1)&&(h.push(B,z,F),E+=3)}c.addGroup(m,E,0),m+=E}function A(w){let R=x,E=new Tt,g=new N,y=0,D=w===!0?t:e,P=w===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,p*P,0),d.push(0,P,0),f.push(.5,.5),x++;let B=x;for(let z=0;z<=i;z++){let H=z/i*l+o,q=Math.cos(H),J=Math.sin(H);g.x=D*J,g.y=p*P,g.z=D*q,u.push(g.x,g.y,g.z),d.push(0,P,0),E.x=q*.5+.5,E.y=J*.5*P+.5,f.push(E.x,E.y),x++}for(let z=0;z<i;z++){let F=R+z,H=B+z;w===!0?h.push(H,H+1,F):h.push(H+1,H,F),y+=3}c.addGroup(m,y,w===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ua=new N,da=new N,zl=new N,fa=new Is,hr=class extends Le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(ya*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:M,b:p,c:m}=fa;if(M.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),fa.getNormal(zl),u[0]=`${Math.round(M.x*i)},${Math.round(M.y*i)},${Math.round(M.z*i)}`,u[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let A=(b+1)%3,w=u[b],R=u[A],E=fa[h[b]],g=fa[h[A]],y=`${w}_${R}`,D=`${R}_${w}`,P=d.get(D);P?(zl.dot(P.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(g.x,g.y,g.z)),d.set(D,null)):d.has(y)||d.set(y,{index0:c[b],index1:c[A],normal:zl.clone()})}}for(let x of d.values())if(x){let{index0:M,index1:p}=x;ua.fromBufferAttribute(o,M),da.fromBufferAttribute(o,p),f.push(ua.x,ua.y,ua.z),f.push(da.x,da.y,da.z)}this.setAttribute("position",new me(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],a=[],o=new N,l=new he;for(let f=0;f<=t;f++){let x=f/t;i[f]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(i[x],f*x)),a[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends Nn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ha=class extends ur{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Eh=new N,Th=new N,kl=new Tc,Hl=new Tc,Gl=new Tc,Ds=class extends Nn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Th.subVectors(i[0],i[1]).add(i[0]),c=Th);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Eh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),x<1e-4&&(x=M),p<1e-4&&(p=M),kl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,M,p),Hl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,M,p),Gl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,M,p)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Hl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(kl.calc(l),Hl.calc(l),Gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ah(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function kd(s,t){let e=1-s;return e*e*t}function Hd(s,t){return 2*(1-s)*s*t}function Gd(s,t){return s*s*t}function Qs(s,t,e,n){return kd(s,t)+Hd(s,e)+Gd(s,n)}function Vd(s,t){let e=1-s;return e*e*e*t}function Wd(s,t){let e=1-s;return 3*e*e*s*t}function Xd(s,t){return 3*(1-s)*s*s*t}function qd(s,t){return s*s*s*t}function tr(s,t,e,n,i){return Vd(s,t)+Wd(s,e)+Xd(s,n)+qd(s,i)}var Ga=class extends Nn{constructor(t=new Tt,e=new Tt,n=new Tt,i=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,i.x,r.x,a.x,o.x),tr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends Nn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(tr(t,i.x,r.x,a.x,o.x),tr(t,i.y,r.y,a.y,o.y),tr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Nn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Nn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Nn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,i.x,r.x,a.x),Qs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends Nn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,i.x,r.x,a.x),Qs(t,i.y,r.y,a.y),Qs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ah(o,l.x,c.x,h.x,u.x),Ah(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Tt().fromArray(i))}return this}},Yd=Object.freeze({__proto__:null,ArcCurve:Ha,CatmullRomCurve3:Ds,CubicBezierCurve:Ga,CubicBezierCurve3:Va,EllipseCurve:ur,LineCurve:Wa,LineCurve3:Xa,QuadraticBezierCurve:qa,QuadraticBezierCurve3:dr,SplineCurve:Ya});var dn=class s extends Le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],M=[],p=[];for(let m=0;m<h;m++){let b=m*d-a;for(let A=0;A<c;A++){let w=A*u-r;x.push(w,-b,0),M.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let A=b+c*m,w=b+c*(m+1),R=b+1+c*(m+1),E=b+1+c*m;f.push(A,w,E),f.push(w,R,E)}this.setIndex(f),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(M,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fr=class s extends Le{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new N,x=new Tt;for(let M=0;M<=i;M++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let M=0;M<i;M++){let p=M*(n+1);for(let m=0;m<n;m++){let b=m+p,A=b,w=b+n+1,R=b+n+2,E=b+1;o.push(A,w,E),o.push(w,R,E)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pi=class s extends Le{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],x=[],M=[],p=[];for(let m=0;m<=n;m++){let b=[],A=m/n,w=a+A*o,R=t*Math.cos(w),E=Math.sqrt(t*t-R*R),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let D=y/e,P=i+D*r;u.x=-E*Math.cos(P),u.y=R,u.z=E*Math.sin(P),x.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(D+g,1-A),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let A=h[m][b+1],w=h[m][b],R=h[m+1][b],E=h[m+1][b+1];(m!==0||a>0)&&f.push(A,w,E),(m!==n-1||l<Math.PI)&&f.push(w,R,E)}this.setIndex(f),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(M,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class s extends Le{constructor(t=new dr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Tt,h=new N,u=[],d=[],f=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function M(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),b(),m()}function p(A){h=t.getPointAt(A/e,h);let w=a.normals[A],R=a.binormals[A];for(let E=0;E<=i;E++){let g=E/i*Math.PI*2,y=Math.sin(g),D=-Math.cos(g);l.x=D*w.x+y*R.x,l.y=D*w.y+y*R.y,l.z=D*w.z+y*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let w=1;w<=i;w++){let R=(i+1)*(A-1)+(w-1),E=(i+1)*A+(w-1),g=(i+1)*A+w,y=(i+1)*(A-1)+w;x.push(R,E,y),x.push(E,g,y)}}function b(){for(let A=0;A<=e;A++)for(let w=0;w<=i;w++)c.x=A/e,c.y=w/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Yd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Rh(i))i.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Rh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function fn(s){let t={};for(let e=0;e<s.length;e++){let n=os(s[e]);for(let i in n)t[i]=n[i]}return t}function Rh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function $d(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ac(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var yu={clone:os,merge:fn},Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Et().setHex(i.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new he().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends Jt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mr=class extends Ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Dn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ka=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _s(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Li=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends Li{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-n;break;case Yl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,l=2*n-e;break;case Yl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),M=x*x,p=M*x,m=-d*p+2*d*M-d*x,b=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*x+1,A=(-1-f)*p+(1.5+f)*M+.5*x,w=f*p-f*M;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+A*a[l+R]+w*a[u+R];return r}},ja=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Qa=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},to=class extends Li{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(i-e),M=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let M=a[c+x],p=a[l+x],m=f*d+x*2,b=u[m],A=u[m+1],w=t*d+x*2,R=h[w],E=h[w+1],g=jd(n,e,b,R,i);r[x]=Mu(g,M,A,E,p)}return r}};function Mu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Jd(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function jd(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Mu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Jd(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pa(t.settings)&&(n.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new to(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Pa:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case Wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Pa;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pa(this.settings)&&(Ch(this.settings.inTangents,t),Ch(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pa(this.settings)&&(Ph(this.settings.inTangents,t),Ph(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&xd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let M=e[u+x];if(M!==e[d+x]||M!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ch(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Ph(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Pa;var Di=class extends Rn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=er;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};eo.prototype.ValueTypeName="color";var no=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};no.prototype.ValueTypeName="number";var io=class extends Li{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},gr=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new io(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Rn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=er;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Rn{constructor(t,e,n,i){super(t,e,n,i)}};so.prototype.ValueTypeName="vector";var Ma={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Ih(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Ih(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ih(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ro=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Su=new ro,xr=class{constructor(t){this.manager=t!==void 0?t:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=new WeakMap,ts=class extends xr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ma.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=ys.get(a);u===void 0&&(u=[],ys.set(a,u)),u.push({onLoad:e,onError:i})}return a}let o=Ts("img");function l(){h(),e&&e(this);let u=ys.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ys.delete(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),Ma.remove(`image:${t}`);let d=ys.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ma.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ao=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Vl=new he,Lh=new N,Dh=new N,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new N,ga=new ei,Jn=new N,vr=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ma,ga,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Jn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ti=new N,Nh=new Tt,Uh=new Tt,_n=class extends vr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Uh),e.subVectors(Uh,Nh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var es=class extends vr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kl=class extends oo{constructor(){super(new es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_r=class extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yi=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ms=-90,Ss=1,Ns=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _n(Ms,Ss,t,e);i.layers=this.layers,this.add(i);let r=new _n(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let a=new _n(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let o=new _n(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let l=new _n(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new _n(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},lo=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rc="\\[\\]\\.:\\/",Qd=new RegExp("["+Rc+"]","g"),Cc="[^"+Rc+"]",tf="[^"+Rc.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",Cc),nf=/(WCOD+)?/.source.replace("WCOD",tf),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cc),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cc),af=new RegExp("^"+ef+nf+sf+rf+"$"),of=["material","materials","bones","map"],xa=["__proto__","constructor","prototype"],Zl=class{constructor(t,e,n){let i=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qd,"")}static parseTrackName(t){let e=af.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);of.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(xa.includes(n)||xa.includes(e.objectIndex)||xa.includes(i)||xa.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Zl;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var px=new Float32Array(1);var Fh=new he,yr=class{constructor(t,e,n=0,i=1/0){this.ray=new Ki(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ht("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fh),this}intersectObject(t,e=!0,n=[]){return Jl(t,this,n,e),n.sort(Oh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Jl(t[i],this,n,e);return n.sort(Oh),n}};function Oh(s,t){return s.distance-t.distance}function Jl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Jl(r[a],t,e,!0)}}var Uc=class Uc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Uc.prototype.isMatrix2=!0;var jl=Uc;function Pc(s,t,e,n){let i=lf(n);switch(e){case xc:return s*t;case _c:return s*t/i.components*i.byteLength;case mo:return s*t/i.components*i.byteLength;case Oi:return s*t*2/i.components*i.byteLength;case go:return s*t*2/i.components*i.byteLength;case vc:return s*t*3/i.components*i.byteLength;case Xn:return s*t*4/i.components*i.byteLength;case xo:return s*t*4/i.components*i.byteLength;case wr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Ar:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _o:case Mo:return Math.max(s,16)*Math.max(t,8)/4;case vo:case yo:return Math.max(s,8)*Math.max(t,8)/2;case So:case bo:case Eo:case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wo:case Rr:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Do:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Go:case Vo:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xo:case qo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Cr:case Yo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lf(s){switch(s){case Sn:case fc:return{byteLength:1,components:1};case zs:case pc:case bn:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Wn:case uo:case Un:return{byteLength:4,components:1};case mc:case gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function hf(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=s.HALF_FLOAT;else if(h instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let x=1;x<d.length;x++){let M=d[f],p=d[x];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,M=d.length;x<M;x++){let p=d[x];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_f=`#ifdef USE_BATCHING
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
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nf=`#define PI 3.141592653589793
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
} // validated`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,np=`#ifdef USE_ANISOTROPY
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
#endif`,ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,lp=`uniform sampler2D dfgLUT;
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ep=`#ifdef USE_MORPHNORMALS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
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
#endif`,Np=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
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
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nm=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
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
}`,fm=`uniform float backgroundBlurriness;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,Hm=`uniform vec3 color;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:xf,aomap_pars_fragment:vf,batching_pars_vertex:_f,batching_vertex:yf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:wf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Cf,color_fragment:Pf,color_pars_fragment:If,color_pars_vertex:Lf,color_vertex:Df,common:Nf,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Ff,displacementmap_vertex:Of,emissivemap_fragment:Bf,emissivemap_pars_fragment:zf,colorspace_fragment:kf,colorspace_pars_fragment:Hf,envmap_fragment:Gf,envmap_common_pars_fragment:Vf,envmap_pars_fragment:Wf,envmap_pars_vertex:Xf,envmap_physical_pars_fragment:np,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:$f,fog_fragment:Kf,fog_pars_fragment:Zf,gradientmap_pars_fragment:Jf,lightmap_pars_fragment:jf,lights_lambert_fragment:Qf,lights_lambert_pars_fragment:tp,lights_pars_begin:ep,lights_toon_fragment:ip,lights_toon_pars_fragment:sp,lights_phong_fragment:rp,lights_phong_pars_fragment:ap,lights_physical_fragment:op,lights_physical_pars_fragment:lp,lights_fragment_begin:cp,lights_fragment_maps:hp,lights_fragment_end:up,lightprobes_pars_fragment:dp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:xp,map_pars_fragment:vp,map_particle_fragment:_p,map_particle_pars_fragment:yp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:wp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Tp,morphtarget_vertex:Ap,normal_fragment_begin:Rp,normal_fragment_maps:Cp,normal_pars_fragment:Pp,normal_pars_vertex:Ip,normal_vertex:Lp,normalmap_pars_fragment:Dp,clearcoat_normal_fragment_begin:Np,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:Op,opaque_fragment:Bp,packing:zp,premultiplied_alpha_fragment:kp,project_vertex:Hp,dithering_fragment:Gp,dithering_pars_fragment:Vp,roughnessmap_fragment:Wp,roughnessmap_pars_fragment:Xp,shadowmap_pars_fragment:qp,shadowmap_pars_vertex:Yp,shadowmap_vertex:$p,shadowmask_pars_fragment:Kp,skinbase_vertex:Zp,skinning_pars_vertex:Jp,skinning_vertex:jp,skinnormal_vertex:Qp,specularmap_fragment:tm,specularmap_pars_fragment:em,tonemapping_fragment:nm,tonemapping_pars_fragment:im,transmission_fragment:sm,transmission_pars_fragment:rm,uv_pars_fragment:am,uv_pars_vertex:om,uv_vertex:lm,worldpos_vertex:cm,background_vert:hm,background_frag:um,backgroundCube_vert:dm,backgroundCube_frag:fm,cube_vert:pm,cube_frag:mm,depth_vert:gm,depth_frag:xm,distance_vert:vm,distance_frag:_m,equirect_vert:ym,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:bm,meshbasic_vert:wm,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:Rm,meshmatcap_frag:Cm,meshnormal_vert:Pm,meshnormal_frag:Im,meshphong_vert:Lm,meshphong_frag:Dm,meshphysical_vert:Nm,meshphysical_frag:Um,meshtoon_vert:Fm,meshtoon_frag:Om,points_vert:Bm,points_frag:zm,shadow_vert:km,shadow_frag:Hm,sprite_vert:Gm,sprite_frag:Vm},Nr=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ar(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:ns});r.uniforms.tEquirect.value=e;let a=new qt(i,r),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=en),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new qt(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Mi||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Qo(s,t,e){return new Nr(s,{minFilter:rs,generateMipmaps:t,type:bn,colorSpace:$i,depthBuffer:e})}function Gs(s,t,e){return new Jt({name:s,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:Xe,blending:ns,depthTest:!1,depthWrite:!1})}function bu(s){return Gs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wu(s){return Gs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wm=256,Eu=256,Xm=512,Bc=class{constructor(t){this._cubeMapGenerator=new jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Ko(6/r),16),Wm),o=Math.min(2*a,Eu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Qo(a,!1,!1),n.texture.minFilter=en);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Mi||t.mapping===Fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ko(i),Eu),Xm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qm(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},hi={basic:{uniforms:fn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:fn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:fn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:fn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:fn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Et(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:fn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:fn([St.points,St.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:fn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:fn([St.common,St.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:fn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:fn([St.sprite,St.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:fn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:fn([St.lights,St.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};hi.physical={uniforms:fn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Zo={r:0,b:0,g:0},Ym=new he,Xu=new Wt;Xu.set(-1,0,0,0,1,0,0,0,1);function $m(s,t,e,n,i,r){let a=new Et(0),o=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function M(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let g=E.mapping;(g===Mi||g===Fi||g===Sr||g===br)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(R):E=t.get(E)}return E}function p(R){let E=R.background,g=f.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g));let y=R.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==y){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new Bc(s)),g.renderTarget=x.fromTexture(E,y,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function m(R){let E=!1,g=M(R);g===null?A(a,o):g&&g.isColor&&(A(g,1),E=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(R,E){let g=M(E);g&&g.isCubeTexture?(c===void 0&&(c=new qt(new An(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:os(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xu),c.material.toneMapped=ae.getTransfer(g.colorSpace)!==pe,(h!==g||u!==g.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new qt(new dn(2,2),new Jt({name:"BackgroundMaterial",uniforms:os(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ae.getTransfer(g.colorSpace)!==pe,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,E){R.getRGB(Zo,Ac(s)),e.buffers.color.setClear(Zo.r,Zo.g,Zo.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:m,addToRenderList:b,dispose:w}}function Km(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(B,z,F,H,q){let J=!1,k=u(B,H,F,z);r!==k&&(r=k,c(r.object)),J=f(B,H,F,q),J&&x(B,H,F,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,w(B,z,F,H),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return s.createVertexArray()}function c(B){return s.bindVertexArray(B)}function h(B){return s.deleteVertexArray(B)}function u(B,z,F,H){let q=H.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let k=B.isInstancedMesh===!0?B.id:0,Q=J[k];Q===void 0&&(Q={},J[k]=Q);let Y=Q[F.id];Y===void 0&&(Y={},Q[F.id]=Y);let nt=Y[q];return nt===void 0&&(nt=d(l()),Y[q]=nt),nt}function d(B){let z=[],F=[],H=[];for(let q=0;q<e;q++)z[q]=0,F[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:H,object:B,attributes:{},index:null}}function f(B,z,F,H){let q=r.attributes,J=z.attributes,k=0,Q=F.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let vt=q[Y],bt=J[Y];if(bt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(bt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(bt=B.instanceColor)),vt===void 0||vt.attribute!==bt||bt&&vt.data!==bt.data)return!0;k++}return r.attributesNum!==k||r.index!==H}function x(B,z,F,H){let q={},J=z.attributes,k=0,Q=F.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let vt=J[Y];vt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor));let bt={};bt.attribute=vt,vt&&vt.data&&(bt.data=vt.data),q[Y]=bt,k++}r.attributes=q,r.attributesNum=k,r.index=H}function M(){let B=r.newAttributes;for(let z=0,F=B.length;z<F;z++)B[z]=0}function p(B){m(B,0)}function m(B,z){let F=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;F[B]=1,H[B]===0&&(s.enableVertexAttribArray(B),H[B]=1),q[B]!==z&&(s.vertexAttribDivisor(B,z),q[B]=z)}function b(){let B=r.newAttributes,z=r.enabledAttributes;for(let F=0,H=z.length;F<H;F++)z[F]!==B[F]&&(s.disableVertexAttribArray(F),z[F]=0)}function A(B,z,F,H,q,J,k){k===!0?s.vertexAttribIPointer(B,z,F,q,J):s.vertexAttribPointer(B,z,F,H,q,J)}function w(B,z,F,H){M();let q=H.attributes,J=F.getAttributes(),k=z.defaultAttributeValues;for(let Q in J){let Y=J[Q];if(Y.location>=0){let nt=q[Q];if(nt===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(nt=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(nt=B.instanceColor)),nt!==void 0){let vt=nt.normalized,bt=nt.itemSize,Ft=t.get(nt);if(Ft===void 0)continue;let L=Ft.buffer,W=Ft.type,st=Ft.bytesPerElement,_t=W===s.INT||W===s.UNSIGNED_INT||nt.gpuType===uo;if(nt.isInterleavedBufferAttribute){let _=nt.data,Nt=_.isInterleavedBuffer===!0?_.stride:_.itemSize,ge=nt.offset;if(_.isInstancedInterleavedBuffer||_.isInstancedBufferAttribute){for(let Ut=0;Ut<Y.locationSize;Ut++)m(Y.location+Ut,_.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=_.meshPerAttribute*_.count)}else for(let Ut=0;Ut<Y.locationSize;Ut++)p(Y.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,L);for(let Ut=0;Ut<Y.locationSize;Ut++)A(Y.location+Ut,bt/Y.locationSize,W,vt,Nt*st,(ge+bt/Y.locationSize*Ut)*st,_t)}else{if(nt.isInstancedBufferAttribute){for(let _=0;_<Y.locationSize;_++)m(Y.location+_,nt.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let _=0;_<Y.locationSize;_++)p(Y.location+_);s.bindBuffer(s.ARRAY_BUFFER,L);for(let _=0;_<Y.locationSize;_++)A(Y.location+_,bt/Y.locationSize,W,vt,bt*st,bt/Y.locationSize*_*st,_t)}}else if(k!==void 0){let vt=k[Q];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(Y.location,vt);break;case 3:s.vertexAttrib3fv(Y.location,vt);break;case 4:s.vertexAttrib4fv(Y.location,vt);break;default:s.vertexAttrib1fv(Y.location,vt)}}}}b()}function R(){D();for(let B in n){let z=n[B];for(let F in z){let H=z[F];for(let q in H){let J=H[q];for(let k in J)h(J[k].object),delete J[k];delete H[q]}}delete n[B]}}function E(B){if(n[B.id]===void 0)return;let z=n[B.id];for(let F in z){let H=z[F];for(let q in H){let J=H[q];for(let k in J)h(J[k].object),delete J[k];delete H[q]}}delete n[B.id]}function g(B){for(let z in n){let F=n[z];for(let H in F){let q=F[H];if(q[B.id]===void 0)continue;let J=q[B.id];for(let k in J)h(J[k].object),delete J[k];delete q[B.id]}}}function y(B){for(let z in n){let F=n[z],H=B.isInstancedMesh===!0?B.id:0,q=F[H];if(q!==void 0){for(let J in q){let k=q[J];for(let Q in k)h(k[Q].object),delete k[Q];delete q[J]}delete F[H],Object.keys(F).length===0&&delete n[z]}}}function D(){P(),a=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:p,disableUnusedAttributes:b}}function Zm(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==Xn&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Sn&&g!==Un&&!y&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:E}}function jm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Vn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||x===null||x.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,A=b*4,w=m.clippingState||null;l.value=w,w=h(x,d,A,f);for(let R=0;R!==A;++R)w[R]=e[R];m.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,x!==!0||p===null){let m=f+M*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,w=f;A!==M;++A,w+=4)a.copy(u[A]).applyMatrix4(b,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Tu=256,Qm=3,tg=20,qu=256,Yu=16,eg=3,ng=new N,ig=new Et,Hs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=ng}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(ig));let p=new Ns(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tu,Ko(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Fi?this._setSize(t.image.length===0?Tu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qo(t,!1,!1),n=Math.log2(t)-Qm;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sg(),this._integrationMaterial=rg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yu);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-eg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ag());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function sg(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function rg(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function ag(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tg}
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
	`)}function og(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sr||f===br)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let M=new Nr(x.height);return M.fromEquirectangularTexture(s,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Sr||f===br,M=f===Mi||f===Fi;if(x||M){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Hs(s)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let b=d.image;return x&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new Hs(s)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Sr?d.mapping=Mi:f===br&&(d.mapping=Fi),d}function l(d){let f=0,x=6;for(let M=0;M<x;M++)d[M]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function lg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Dn("WebGLRenderer: "+n+" extension not supported."),i}}}function cg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete i[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return i[M.id]!==void 0||(M.addEventListener("dispose",o),i[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let p in M)t.update(M[p],s.ARRAY_BUFFER)}function u(x){let M=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let b=M!==null?M.count:p.count-1,A=p.count>=65535?rr:sr,w=new A(Math.ceil(b/3)*6,1),R=w.array;if(M!==null){let g=M.array;m=M.version;for(let y=0,D=0;y<b;y+=3){let P=g[y+0],B=g[y+1],z=g[y+2];R[D++]=P,R[D++]=B,R[D++]=B,R[D++]=z,R[D++]=z,R[D++]=P}}else{m=p.version;for(let g=0,y=0;g<b;g+=3){let D=g+0,P=g+1,B=g+2;R[y++]=D,R[y++]=P,R[y++]=P,R[y++]=B,R[y++]=B,R[y++]=D}}w.version=m;let E=r.get(x);E&&t.remove(E),r.set(x,w)}function d(x){let M=r.get(x);if(M){let p=x.index;p!==null&&M.version<p.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in i){let M=i[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function hg(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ug(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dg(s,t,e){let n=new WeakMap,i=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),M===!0&&(A=3);let w=o.attributes.position.count*A,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*R*4*u),g=new ir(E,w,R,u);g.type=Un,g.needsUpdate=!0;let y=A*4;for(let P=0;P<u;P++){let B=p[P],z=m[P],F=b[P],H=w*R*4*P;for(let q=0;q<B.count;q++){let J=q*y;f===!0&&(i.fromBufferAttribute(B,q),E[H+J+0]=i.x,E[H+J+1]=i.y,E[H+J+2]=i.z,E[H+J+3]=0),x===!0&&(i.fromBufferAttribute(z,q),E[H+J+4]=i.x,E[H+J+5]=i.y,E[H+J+6]=i.z,E[H+J+7]=0),M===!0&&(i.fromBufferAttribute(F,q),E[H+J+8]=i.x,E[H+J+9]=i.y,E[H+J+10]=i.z,E[H+J+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Tt(w,R)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var pg={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[oc]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function mg(s,t,e,n,i,r){let a=new un(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Le;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let u=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,u),f=new es(-1,1,1,-1,0,1),x=null,M=null,p=!1,m,b=null,A=[],w=!1,R=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let y=0;y<A.length;y++){let D=A[y];D.setSize&&D.setSize(E,g)}},this.setEffects=function(E){A=E,w=A.length>0&&A[0].isRenderPass===!0;let g=a.width,y=a.height;A.length>0&&o===null&&(o=new un(g,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new un(g,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let D=i===!0&&A.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new _i(g,y),r===!0&&(c.format=li,c.type=as)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<A.length;P++){let B=A[P];B.setSize&&B.setSize(g,y),D&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(E,g){if(p||E.toneMapping===oi&&A.length===0)return!1;if(b=g,g!==null){let y=g.width,D=g.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return w===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=oi,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=m,p=!0;let g=performance.now(),y=(g-R)/1e3;R=g;let D=a,P=o;for(let B=0;B<A.length;B++){let z=A[B];z.enabled!==!1&&(z.render(E,P,D,y),z.needsSwap!==!1&&(D=P,P=P===o?l:o))}if(x!==E.outputColorSpace||M!==E.toneMapping){x=E.outputColorSpace,M=E.toneMapping,u.defines={},ae.getTransfer(x)===pe&&(u.defines.SRGB_TRANSFER="");let B=pg[M];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(b),E.render(d,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var $u=new Ge,Ku=new _i(1,1),Zu=new lr(1),Ju=new ir,ju=new Na,Qu=new ar,Au=[],Ru=[],Cu=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Vs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Au[i];if(r===void 0&&(r=new Float32Array(i),Au[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function el(s,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function yg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Iu.set(n),s.uniformMatrix2fv(this.addr,!1,Iu),$e(e,n)}}function Mg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Pu.set(n),s.uniformMatrix3fv(this.addr,!1,Pu),$e(e,n)}}function Sg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Ye(e,n))return;Cu.set(n),s.uniformMatrix4fv(this.addr,!1,Cu),$e(e,n)}}function bg(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function Ag(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function nl(s){return s.version===0&&(s.compareFunction=Sc,s.needsUpdate=!0),s}function Ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=nl(Ku):r=$u,e.setTexture2D(t||r,i)}function Lg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ju,i)}function Dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=nl(Zu):r=Qu,e.setTextureCube(t||r,i)}function Ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ju,i)}function Ug(s){switch(s){case 5126:return gg;case 35664:return xg;case 35665:return vg;case 35666:return _g;case 35674:return yg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return wg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Fg(s,t){s.uniform1fv(this.addr,t)}function Og(s,t){let e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function Bg(s,t){let e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function zg(s,t){let e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function kg(s,t){let e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Hg(s,t){let e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gg(s,t){let e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Vg(s,t){s.uniform1iv(this.addr,t)}function Wg(s,t){s.uniform2iv(this.addr,t)}function Xg(s,t){s.uniform3iv(this.addr,t)}function qg(s,t){s.uniform4iv(this.addr,t)}function Yg(s,t){s.uniform1uiv(this.addr,t)}function $g(s,t){s.uniform2uiv(this.addr,t)}function Kg(s,t){s.uniform3uiv(this.addr,t)}function Zg(s,t){s.uniform4uiv(this.addr,t)}function Jg(s,t,e){let n=this.cache,i=t.length,r=el(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=nl(Ku):a=$u;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function jg(s,t,e){let n=this.cache,i=t.length,r=el(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||ju,r[a])}function Qg(s,t,e){let n=this.cache,i=t.length,r=el(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=nl(Zu):a=Qu;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function t0(s,t,e){let n=this.cache,i=t.length,r=el(e,i);Ye(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ju,r[a])}function e0(s){switch(s){case 5126:return Fg;case 35664:return Og;case 35665:return Bg;case 35666:return zg;case 35674:return kg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return $g;case 36295:return Kg;case 36296:return Zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Jg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return t0}}var zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}},kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e0(e.type)}},Hc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Fc=/(\w+)(\])?(\[|\.)?/g;function Lu(s,t){s.seq.push(t),s.map[t.id]=t}function n0(s,t,e){let n=s.name,i=n.length;for(Fc.lastIndex=0;;){let r=Fc.exec(n),a=Fc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Lu(e,c===void 0?new zc(o,s,t):new kc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Hc(o),Lu(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);n0(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Du(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var i0=37297,s0=0;function r0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nu=new Wt;function a0(s){ae._getMatrix(Nu,ae.workingColorSpace,s);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case nr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Uu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+r0(s.getShaderSource(t),o)}else return r}function o0(s,t){let e=a0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l0={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[oc]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function c0(s,t){let e=l0[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new N;function h0(){ae.getLuminanceCoefficients(Jo);let s=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function d0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Dr(s){return s!==""}function Fu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ou(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var p0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(s){return s.replace(p0,m0)}function m0(s,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gc(e)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(s){return s.replace(g0,x0)}function x0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var v0={[Mr]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function _0(s){return v0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y0={[Fi]:"ENVMAP_MODE_REFRACTION"};function M0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":y0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S0={[ic]:"ENVMAP_BLENDING_MULTIPLY",[iu]:"ENVMAP_BLENDING_MIX",[su]:"ENVMAP_BLENDING_ADD"};function b0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":S0[s.combine]||"ENVMAP_BLENDING_NONE"}function w0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M0(e),u=b0(e),d=u0(e),f=d0(r),x=i.createProgram(),M,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Dr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(M=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?jt.tonemapping_pars_fragment:"",e.toneMapping!==oi?c0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,o0("linearToOutputTexel",e.outputColorSpace),h0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Gc(a),a=Fu(a,e),a=Ou(a,e),o=Gc(o),o=Fu(o,e),o=Ou(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+M+a,A=m+p+o,w=Du(i,i.VERTEX_SHADER,b),R=Du(i,i.FRAGMENT_SHADER,A);i.attachShader(x,w),i.attachShader(x,R),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(P){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(x)||"",z=i.getShaderInfoLog(w)||"",F=i.getShaderInfoLog(R)||"",H=B.trim(),q=z.trim(),J=F.trim(),k=!0,Q=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,R);else{let Y=Uu(i,w,"vertex"),nt=Uu(i,R,"fragment");Ht("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+Y+`
`+nt)}else H!==""?kt("WebGLProgram: Program Info Log:",H):(q===""||J==="")&&(Q=!1);Q&&(P.diagnostics={runnable:k,programLog:H,vertexShader:{log:q,prefix:M},fragmentShader:{log:J,prefix:p}})}i.deleteShader(w),i.deleteShader(R),g=new ks(i,x),y=f0(i,x)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(x,i0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=R,this}var E0=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wc(t),e.set(t,n)),n}},Wc=class{constructor(t){this.id=E0++,this.code=t,this.usedTimes=0}};function T0(s){return s===Oi||s===Rr||s===Cr}function A0(s,t,e,n,i,r){let a=new Cs,o=new Vc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,D,P,B,z){let F=P.fog,H=B.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||q,J),Q=d[g.type],Y=n.precision;g.precision!==null&&(Y=n.getMaxPrecision(g.precision),Y!==g.precision&&kt("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vt=nt!==void 0?nt.length:0,bt=0;H.morphAttributes.position!==void 0&&(bt=1),H.morphAttributes.normal!==void 0&&(bt=2),H.morphAttributes.color!==void 0&&(bt=3);let Ft,L,W,st;if(Q){let mt=hi[Q];Ft=mt.vertexShader,L=mt.fragmentShader}else{Ft=g.vertexShader,L=g.fragmentShader;let mt=o.getVertexShaderStage(g),Xt=o.getFragmentShaderStage(g);o.update(g,mt,Xt),W=mt.id,st=Xt.id}let _t=s.getRenderTarget(),_=s.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,ge=B.isBatchedMesh===!0,Ut=!!g.map,ce=!!g.matcap,_e=!!k,$t=_e&&k.isPMREMTexture===!0,Ue=!!g.aoMap,Ie=!!g.lightMap,Qe=!!g.bumpMap&&g.wireframe===!1,ie=!!g.normalMap,mn=!!g.displacementMap,Fe=!!g.emissiveMap,rn=!!g.metalnessMap,gn=!!g.roughnessMap,ze=g.anisotropy>0,O=g.clearcoat>0,an=g.diffuseRoughness>0,Me=g.dispersion>0,ye=g.retroreflectivity>0,ht=g.iridescence>0,Te=g.sheen>0,Bt=g.transmission>0,Gt=ze&&!!g.anisotropyMap,T=O&&!!g.clearcoatMap,v=O&&!!g.clearcoatNormalMap,G=O&&!!g.clearcoatRoughnessMap,ot=an&&!!g.diffuseRoughnessMap,it=ht&&!!g.iridescenceMap,ct=ht&&!!g.iridescenceThicknessMap,dt=Te&&!!g.sheenColorMap,et=Te&&!!g.sheenRoughnessMap,Z=!!g.specularMap,ut=!!g.specularColorMap,At=!!g.specularIntensityMap,I=Bt&&!!g.transmissionMap,$=Bt&&!!g.thicknessMap,rt=!!g.gradientMap,lt=!!g.alphaMap,ft=g.alphaTest>0,yt=!!g.alphaHash,zt=!!g.extensions,at=oi;g.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(at=s.toneMapping);let Yt=$t?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,It={shaderID:Q,shaderType:g.type,shaderName:g.name,vertexShader:Ft,fragmentShader:L,defines:g.defines,customVertexShaderID:W,customFragmentShaderID:st,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:ge,batchingColor:ge&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ut,matcap:ce,envMap:_e,envMapMode:_e&&k.mapping,envMapPMREM:$t,envMapMaxLod:$t?Yt.length-1:null,envMapSize:$t?Yt[0].width:null,aoMap:Ue,lightMap:Ie,bumpMap:Qe,normalMap:ie,displacementMap:mn,emissiveMap:Fe,normalMapObjectSpace:ie&&g.normalMapType===ou,normalMapTangentSpace:ie&&g.normalMapType===$o,packedNormalMap:ie&&g.normalMapType===$o&&T0(g.normalMap.format),metalnessMap:rn,roughnessMap:gn,anisotropy:ze,anisotropyMap:Gt,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:an,diffuseRoughnessMap:ot,dispersion:Me,retroreflection:ye,iridescence:ht,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:Te,sheenColorMap:dt,sheenRoughnessMap:et,specularMap:Z,specularColorMap:ut,specularIntensityMap:At,transmission:Bt,transmissionMap:I,thicknessMap:$,gradientMap:rt,opaque:g.transparent===!1&&g.blending===Fs&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:ft,alphaHash:yt,combine:g.combine,mapUv:Ut&&f(g.map.channel),aoMapUv:Ue&&f(g.aoMap.channel),lightMapUv:Ie&&f(g.lightMap.channel),bumpMapUv:Qe&&f(g.bumpMap.channel),normalMapUv:ie&&f(g.normalMap.channel),displacementMapUv:mn&&f(g.displacementMap.channel),emissiveMapUv:Fe&&f(g.emissiveMap.channel),metalnessMapUv:rn&&f(g.metalnessMap.channel),roughnessMapUv:gn&&f(g.roughnessMap.channel),anisotropyMapUv:Gt&&f(g.anisotropyMap.channel),clearcoatMapUv:T&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(g.sheenRoughnessMap.channel),specularMapUv:Z&&f(g.specularMap.channel),specularColorMapUv:ut&&f(g.specularColorMap.channel),specularIntensityMapUv:At&&f(g.specularIntensityMap.channel),transmissionMapUv:I&&f(g.transmissionMap.channel),thicknessMapUv:$&&f(g.thicknessMap.channel),alphaMapUv:lt&&f(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ie||ze),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Ut||lt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&ie===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:bt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Ut&&g.map.isVideoTexture===!0&&ae.getTransfer(g.map.colorSpace)===pe,decodeVideoTextureEmissive:Fe&&g.emissiveMap.isVideoTexture===!0&&ae.getTransfer(g.emissiveMap.colorSpace)===pe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ve,flipSided:g.side===Xe,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:zt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&g.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function M(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)y.push(D),y.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(p(y,g),m(y,g)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let y=d[g.type],D;if(y){let P=hi[y];D=yu.clone(P.uniforms)}else D=g.uniforms;return D}function A(g,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new w0(s,y,g,i),c.push(D),h.set(y,D)),D}function w(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:E}}function R0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function C0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ku(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,M,p,m){let b=s[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},s[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=x,b.materialVariant=a(d),b.groupOrder=M,b.renderOrder=d.renderOrder,b.z=p,b.group=m),t++,b}function l(d,f,x,M,p,m,b){b.reversedDepth===!0&&(p=-p);let A=o(d,f,x,M,p,m);x.transmission>0?n.push(A):x.transparent===!0?i.push(A):e.push(A)}function c(d,f,x,M,p,m){let b=o(d,f,x,M,p,m);x.transmission>0?n.unshift(b):x.transparent===!0?i.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||C0),n.length>1&&n.sort(f||ku),i.length>1&&i.sort(f||ku)}function u(){for(let d=t,f=s.length;d<f;d++){let x=s[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function P0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Hu,s.set(n,[a])):i>=r.length?(a=new Hu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function I0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Et};break;case"SpotLight":e={position:new N,direction:new N,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function L0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var D0=0;function N0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function U0(s){let t=new I0,e=L0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new he,a=new he;function o(c){let h=0,u=0,d=0,f=0,x=0,M=0,p=0,m=0,b=0,A=0,w=0,R=0,E=0,g=0,y=0,D=0;c.sort(N0);for(let B=0,z=c.length;B<z;B++){let F=c[B],H=F.color,q=F.intensity,J=F.distance,k=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Oi?k=F.shadow.map.texture:k=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=H.r*q,u+=H.g*q,d+=H.b*q;else if(F.isSunLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,nt=e.get(F);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[x]=nt,n.sunShadowMap[x]=k;let vt=Y.getViewportCount();for(let bt=0;bt<vt;bt++)n.sunShadowMatrix[M+bt]=Y.getMatrix(bt),n.sunShadowCascade[M+bt]=Y._cascadeData[bt];M+=vt,x++}n.sun[f]=Q,f++}else if(F.isDirectionalLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,nt=e.get(F);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,n.directionalShadow[p]=nt,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=F.shadow.matrix,R++}n.directional[p]=Q,p++}else if(F.isSpotLight){let Q=t.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(H).multiplyScalar(q),Q.distance=J,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,n.spot[b]=Q;let Y=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,Y.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[b]=Y.matrix,F.castShadow){let nt=e.get(F);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,n.spotShadow[b]=nt,n.spotShadowMap[b]=k,g++}b++}else if(F.isRectAreaLight){let Q=t.get(F);Q.color.copy(H).multiplyScalar(q),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),n.rectArea[A]=Q,A++}else if(F.isPointLight){let Q=t.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){let Y=F.shadow,nt=e.get(F);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,nt.shadowCameraNear=Y.camera.near,nt.shadowCameraFar=Y.camera.far,n.pointShadow[m]=nt,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=F.shadow.matrix,E++}n.point[m]=Q,m++}else if(F.isHemisphereLight){let Q=t.get(F);Q.skyColor.copy(F.color).multiplyScalar(q),Q.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[w]=Q,w++}}A>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==b||P.rectAreaLength!==A||P.hemiLength!==w||P.numSunShadows!==x||P.numDirectionalShadows!==R||P.numPointShadows!==E||P.numSpotShadows!==g||P.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=A,n.point.length=m,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,P.sunLength=f,P.directionalLength=p,P.pointLength=m,P.spotLength=b,P.rectAreaLength=A,P.hemiLength=w,P.numSunShadows=x,P.numDirectionalShadows=R,P.numPointShadows=E,P.numSpotShadows=g,P.numSpotMaps=y,n.version=D0++)}function l(c,h){let u=0,d=0,f=0,x=0,M=0,p=0,m=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let w=c[b];if(w.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(m),d++}else if(w.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(m),x++}else if(w.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Gu(s){let t=new U0(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function F0(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Gu(s),t.set(i,[o])):r>=a.length?(o=new Gu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var O0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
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
}`,z0=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],k0=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Vu=new he,Lr=new N,Oc=new N;function H0(s,t,e){let n=new ai,i=new Tt,r=new Tt,a=new ue,o=new Ka,l=new Za,c={},h=e.maxTextureSize,u={[Ui]:Xe,[Xe]:Ui,[Ve]:Ve},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:O0,fragmentShader:B0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Le;x.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new qt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let m=this.type;this.render=function(E,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===kh&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let D=s.getRenderTarget(),P=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),z=s.state;z.setBlending(ns),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=m!==this.type;F&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=E.length;H<q;H++){let J=E[H],k=J.shadow;if(k===void 0){kt("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let Q=k.getFrameExtents();i.multiply(Q),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,k.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Y,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Us){if(J.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new un(i.x,i.y,{format:Oi,type:bn,minFilter:en,magFilter:en,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new _i(i.x,i.y,Un),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De}else J.isPointLight?(k.map=new Nr(i.x),k.map.depthTexture=new lr(i.x,Wn)):(k.map=new un(i.x,i.y),k.map.depthTexture=new _i(i.x,i.y,Wn)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===Mr?(k.map.depthTexture.compareFunction=Y?Mc:yc,k.map.depthTexture.minFilter=en,k.map.depthTexture.magFilter=en):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=De,k.map.depthTexture.magFilter=De);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let nt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,y);let vt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let bt=0;bt<nt;bt++){let Ft=k.getCamera(bt);if(J.isPointLight){let L=k.camera,W=k.matrix,st=J.distance||L.far;st!==L.far&&(L.far=st,L.updateProjectionMatrix()),Lr.setFromMatrixPosition(J.matrixWorld),L.position.copy(Lr),Oc.copy(L.position),Oc.add(z0[bt]),L.up.copy(k0[bt]),L.lookAt(Oc),L.updateMatrixWorld(),W.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Vu.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vu,L.coordinateSystem,L.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(k.map),s.clear());let L=k.getViewport(bt);a.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),z.viewport(a)}n=k.getFrustum(bt),w(g,y,Ft,J,vt,this.type)}k.isPointLightShadow!==!0&&this.type===Us&&b(k,y),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(D,P,B)};function b(E,g){let y=t.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new un(i.x,i.y,{format:Oi,type:bn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(g,null,y,d,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(g,null,y,f,M,null)}function A(E,g,y,D){let P=null,B=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)P=B;else if(P=y.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=P.uuid,F=g.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let q=H[F];q===void 0&&(q=P.clone(),H[F]=q,g.addEventListener("dispose",R)),P=q}if(P.visible=g.visible,P.wireframe=g.wireframe,D===Us?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:u[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=s.properties.get(P);z.light=y}return P}function w(E,g,y,D,P,B){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===Us)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let H=t.update(E),q=E.material;if(Array.isArray(q)){let J=H.groups;for(let k=0,Q=J.length;k<Q;k++){let Y=J[k],nt=q[Y.materialIndex];if(nt&&nt.visible){let vt=A(E,nt,D,B);E.onBeforeShadow(s,E,g,y,H,vt,Y),s.renderBufferDirect(y,null,H,vt,E,Y),E.onAfterShadow(s,E,g,y,H,vt,Y)}}}else if(q.visible){let J=A(E,q,D,B);E.onBeforeShadow(s,E,g,y,H,J,null),s.renderBufferDirect(y,null,H,J,E,null),E.onAfterShadow(s,E,g,y,H,J,null)}}let F=E.children;for(let H=0,q=F.length;H<q;H++)w(F[H],g,y,D,P,B)}function R(E){E.target.removeEventListener("dispose",R);for(let y in c){let D=c[y],P=E.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function G0(s,t){function e(){let I=!1,$=new ue,rt=null,lt=new ue(0,0,0,0);return{setMask:function(ft){rt!==ft&&!I&&(s.colorMask(ft,ft,ft,ft),rt=ft)},setLocked:function(ft){I=ft},setClear:function(ft,yt,zt,at,Yt){Yt===!0&&(ft*=at,yt*=at,zt*=at),$.set(ft,yt,zt,at),lt.equals($)===!1&&(s.clearColor(ft,yt,zt,at),lt.copy($))},reset:function(){I=!1,rt=null,lt.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,rt=null,lt=null,ft=null;return{setReversed:function(yt){if($!==yt){let zt=t.get("EXT_clip_control");yt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),$=yt;let at=ft;ft=null,this.setClear(at)}},getReversed:function(){return $},setTest:function(yt){yt?_(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(yt){rt!==yt&&!I&&(s.depthMask(yt),rt=yt)},setFunc:function(yt){if($&&(yt=vu[yt]),lt!==yt){switch(yt){case Sa:s.depthFunc(s.NEVER);break;case ba:s.depthFunc(s.ALWAYS);break;case wa:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case Ea:s.depthFunc(s.EQUAL);break;case Ta:s.depthFunc(s.GEQUAL);break;case Aa:s.depthFunc(s.GREATER);break;case Ra:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=yt}},setLocked:function(yt){I=yt},setClear:function(yt){ft!==yt&&(ft=yt,$&&(yt=1-yt),s.clearDepth(yt))},reset:function(){I=!1,rt=null,lt=null,ft=null,$=!1}}}function i(){let I=!1,$=null,rt=null,lt=null,ft=null,yt=null,zt=null,at=null,Yt=null;return{setTest:function(It){I||(It?_(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(It){$!==It&&!I&&(s.stencilMask(It),$=It)},setFunc:function(It,mt,Xt){(rt!==It||lt!==mt||ft!==Xt)&&(s.stencilFunc(It,mt,Xt),rt=It,lt=mt,ft=Xt)},setOp:function(It,mt,Xt){(yt!==It||zt!==mt||at!==Xt)&&(s.stencilOp(It,mt,Xt),yt=It,zt=mt,at=Xt)},setLocked:function(It){I=It},setClear:function(It){Yt!==It&&(s.clearStencil(It),Yt=It)},reset:function(){I=!1,$=null,rt=null,lt=null,ft=null,yt=null,zt=null,at=null,Yt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],M=null,p=!1,m=null,b=null,A=null,w=null,R=null,E=null,g=null,y=new Et(0,0,0),D=0,P=!1,B=null,z=null,F=null,H=null,q=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=Q>=2);let nt=null,vt={},bt=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),L=new ue().fromArray(bt),W=new ue().fromArray(Ft);function st(I,$,rt,lt){let ft=new Uint8Array(4),yt=s.createTexture();s.bindTexture(I,yt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<rt;zt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D($+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return yt}let _t={};_t[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_(s.DEPTH_TEST),a.setFunc(ws),ie(!1),mn(Ql),_(s.CULL_FACE),Ie(ns);function _(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Nt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function ge(I,$){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[I]===$?!1:(s.bindFramebuffer(I,$),d[I]=$,!0)}function Ut(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function ce(I,$){let rt=x,lt=!1;if(I){rt=f.get($),rt===void 0&&(rt=[],f.set($,rt));let ft=I.textures;if(rt.length!==ft.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,zt=ft.length;yt<zt;yt++)rt[yt]=s.COLOR_ATTACHMENT0+yt;rt.length=ft.length,lt=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,lt=!0);lt&&s.drawBuffers(rt)}function _e(I){return M!==I?(s.useProgram(I),M=I,!0):!1}let $t={[is]:s.FUNC_ADD,[Hh]:s.FUNC_SUBTRACT,[Gh]:s.FUNC_REVERSE_SUBTRACT};$t[Vh]=s.MIN,$t[Wh]=s.MAX;let Ue={[Xh]:s.ZERO,[Bs]:s.ONE,[qh]:s.SRC_COLOR,[nc]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Zh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[Yh]:s.ONE_MINUS_SRC_COLOR,[ss]:s.ONE_MINUS_SRC_ALPHA,[Jh]:s.ONE_MINUS_DST_COLOR,[Kh]:s.ONE_MINUS_DST_ALPHA,[Qh]:s.CONSTANT_COLOR,[tu]:s.ONE_MINUS_CONSTANT_COLOR,[eu]:s.CONSTANT_ALPHA,[nu]:s.ONE_MINUS_CONSTANT_ALPHA};function Ie(I,$,rt,lt,ft,yt,zt,at,Yt,It){if(I===ns){p===!0&&(Nt(s.BLEND),p=!1);return}if(p===!1&&(_(s.BLEND),p=!0),I!==Os){if(I!==m||It!==P){if((b!==is||R!==is)&&(s.blendEquation(s.FUNC_ADD),b=is,R=is),It)switch(I){case Fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qe:s.blendFunc(s.ONE,s.ONE);break;case tc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ec:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case Fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qe:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case tc:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}A=null,w=null,E=null,g=null,y.set(0,0,0),D=0,m=I,P=It}return}ft=ft||$,yt=yt||rt,zt=zt||lt,($!==b||ft!==R)&&(s.blendEquationSeparate($t[$],$t[ft]),b=$,R=ft),(rt!==A||lt!==w||yt!==E||zt!==g)&&(s.blendFuncSeparate(Ue[rt],Ue[lt],Ue[yt],Ue[zt]),A=rt,w=lt,E=yt,g=zt),(at.equals(y)===!1||Yt!==D)&&(s.blendColor(at.r,at.g,at.b,Yt),y.copy(at),D=Yt),m=I,P=!1}function Qe(I,$){I.side===Ve?Nt(s.CULL_FACE):_(s.CULL_FACE);let rt=I.side===Xe;$&&(rt=!rt),ie(rt),I.blending===Fs&&I.transparent===!1?Ie(ns):Ie(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let lt=I.stencilWrite;o.setTest(lt),lt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),rn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?_(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ie(I){B!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),B=I)}function mn(I){I!==Bh?(_(s.CULL_FACE),I!==z&&(I===Ql?s.cullFace(s.BACK):I===zh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),z=I}function Fe(I){I!==F&&(k&&s.lineWidth(I),F=I)}function rn(I,$,rt){I?(_(s.POLYGON_OFFSET_FILL),(H!==$||q!==rt)&&(H=$,q=rt,a.getReversed()&&($=-$,rt=-rt),s.polygonOffset($,rt))):Nt(s.POLYGON_OFFSET_FILL)}function gn(I){I?_(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function ze(I){I===void 0&&(I=s.TEXTURE0+J-1),nt!==I&&(s.activeTexture(I),nt=I)}function O(I,$,rt){rt===void 0&&(nt===null?rt=s.TEXTURE0+J-1:rt=nt);let lt=vt[rt];lt===void 0&&(lt={type:void 0,texture:void 0},vt[rt]=lt),(lt.type!==I||lt.texture!==$)&&(nt!==rt&&(s.activeTexture(rt),nt=rt),s.bindTexture(I,$||_t[I]),lt.type=I,lt.texture=$)}function an(){let I=vt[nt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Me(){try{s.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ye(){try{s.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ht(){try{s.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Te(){try{s.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function T(){try{s.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function v(){try{s.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function G(){try{s.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function ot(){try{s.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function it(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function ct(I,$){u[I]!==$&&(s.pixelStorei(I,$),u[I]=$)}function dt(I){L.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),L.copy(I))}function et(I){W.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),W.copy(I))}function Z(I,$){let rt=c.get($);rt===void 0&&(rt=new WeakMap,c.set($,rt));let lt=rt.get(I);lt===void 0&&(lt=s.getUniformBlockIndex($,I.name),s.uniformBlockBinding($,lt,lt),rt.set(I,lt))}function ut(I,$,rt){let ft=c.get($).get(I);l[ft]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,rt),l[ft]=rt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,vt={},d={},l={},f=new WeakMap,x=[],M=null,p=!1,m=null,b=null,A=null,w=null,R=null,E=null,g=null,y=new Et(0,0,0),D=0,P=!1,B=null,z=null,F=null,H=null,q=null,L.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_,disable:Nt,bindFramebuffer:ge,getBoundFramebuffer:Ut,drawBuffers:ce,useProgram:_e,setBlending:Ie,setMaterial:Qe,setFlipSided:ie,setCullFace:mn,setLineWidth:Fe,setPolygonOffset:rn,setScissorTest:gn,activeTexture:ze,bindTexture:O,unbindTexture:an,compressedTexImage2D:Me,compressedTexImage3D:ye,texImage2D:G,texImage3D:ot,pixelStorei:ct,getParameter:it,updateUBOMapping:Z,uniformBlockBinding:ut,texStorage2D:T,texStorage3D:v,texSubImage2D:ht,texSubImage3D:Te,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Gt,scissor:dt,viewport:et,reset:At}}function V0(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,M=new FinalizationRegistry(T=>x.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return p?new OffscreenCanvas(T,v):Ts("canvas")}function b(T,v,G){let ot=1,it=Gt(T);if((it.width>G||it.height>G)&&(ot=G/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ct=Math.floor(ot*it.width),dt=Math.floor(ot*it.height);d===void 0&&(d=m(ct,dt));let et=v?m(ct,dt):d;return et.width=ct,et.height=dt,et.getContext("2d").drawImage(T,0,0,ct,dt),kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ct+"x"+dt+")."),et}else return"data"in T&&kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function A(T){return T.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){s.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(T,v,G,ot,it,ct=!1){if(T!==null){if(s[T]!==void 0)return s[T];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let dt;ot&&(dt=t.get("EXT_texture_norm16"),dt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=v;if(v===s.RED&&(G===s.FLOAT&&(et=s.R32F),G===s.HALF_FLOAT&&(et=s.R16F),G===s.UNSIGNED_BYTE&&(et=s.R8),G===s.UNSIGNED_SHORT&&dt&&(et=dt.R16_EXT),G===s.SHORT&&dt&&(et=dt.R16_SNORM_EXT)),v===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.R8UI),G===s.UNSIGNED_SHORT&&(et=s.R16UI),G===s.UNSIGNED_INT&&(et=s.R32UI),G===s.BYTE&&(et=s.R8I),G===s.SHORT&&(et=s.R16I),G===s.INT&&(et=s.R32I)),v===s.RG&&(G===s.FLOAT&&(et=s.RG32F),G===s.HALF_FLOAT&&(et=s.RG16F),G===s.UNSIGNED_BYTE&&(et=s.RG8),G===s.UNSIGNED_SHORT&&dt&&(et=dt.RG16_EXT),G===s.SHORT&&dt&&(et=dt.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RG8UI),G===s.UNSIGNED_SHORT&&(et=s.RG16UI),G===s.UNSIGNED_INT&&(et=s.RG32UI),G===s.BYTE&&(et=s.RG8I),G===s.SHORT&&(et=s.RG16I),G===s.INT&&(et=s.RG32I)),v===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGB8UI),G===s.UNSIGNED_SHORT&&(et=s.RGB16UI),G===s.UNSIGNED_INT&&(et=s.RGB32UI),G===s.BYTE&&(et=s.RGB8I),G===s.SHORT&&(et=s.RGB16I),G===s.INT&&(et=s.RGB32I)),v===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),G===s.UNSIGNED_INT&&(et=s.RGBA32UI),G===s.BYTE&&(et=s.RGBA8I),G===s.SHORT&&(et=s.RGBA16I),G===s.INT&&(et=s.RGBA32I)),v===s.RGB&&(G===s.UNSIGNED_SHORT&&dt&&(et=dt.RGB16_EXT),G===s.SHORT&&dt&&(et=dt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),v===s.RGBA){let Z=ct?nr:ae.getTransfer(it);G===s.FLOAT&&(et=s.RGBA32F),G===s.HALF_FLOAT&&(et=s.RGBA16F),G===s.UNSIGNED_BYTE&&(et=Z===pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&dt&&(et=dt.RGBA16_EXT),G===s.SHORT&&dt&&(et=dt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function g(T,v){let G;return T?v===null||v===Wn||v===as?G=s.DEPTH24_STENCIL8:v===Un?G=s.DEPTH32F_STENCIL8:v===zs&&(G=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Wn||v===as?G=s.DEPTH_COMPONENT24:v===Un?G=s.DEPTH_COMPONENT32F:v===zs&&(G=s.DEPTH_COMPONENT16),G}function y(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==De&&T.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function D(T){let v=new WeakRef(T);n.get(T).__ref=v,x.add(v),M.register(T,v,v)}function P(T){let v=n.get(T).__ref;v!==void 0&&(x.delete(v),M.unregister(v))}function B(T){F(T.target)}function z(T){H(T.target)}function F(T){T.removeEventListener("dispose",B),P(T),J(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function H(T){T.removeEventListener("dispose",z),P(T),Q(T)}function q(){for(let T of x){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?H(v):F(v))}x.clear(),u.clear()}function J(T){let v=n.get(T);if(v.__webglInit===void 0)return;let G=T.source,ot=f.get(G);if(ot){let it=ot[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(T),Object.keys(ot).length===0&&f.delete(G)}n.remove(T)}function k(T){let v=n.get(T);s.deleteTexture(v.__webglTexture);let G=T.source,ot=f.get(G);delete ot[v.__cacheKey],a.memory.textures--}function Q(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let G=T.depthTexture;if(G&&G.renderTarget===T&&F(G),T.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(v.__webglFramebuffer[it]))for(let ct=0;ct<v.__webglFramebuffer[it].length;ct++)s.deleteFramebuffer(v.__webglFramebuffer[it][ct]);else s.deleteFramebuffer(v.__webglFramebuffer[it]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[it])}else{if(Array.isArray(v.__webglFramebuffer))for(let it=0;it<v.__webglFramebuffer.length;it++)s.deleteFramebuffer(v.__webglFramebuffer[it]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let it=0;it<v.__webglColorRenderbuffer.length;it++)v.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[it]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ot=T.textures;for(let it=0,ct=ot.length;it<ct;it++){let dt=n.get(ot[it]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(T)}let Y=0;function nt(){Y=0}function vt(){return Y}function bt(T){Y=T}function Ft(){let T=Y;return T>=i.maxTextures&&kt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,T}function L(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function W(T,v){let G=n.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let ot=T.image;if(ot===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(G,T,v);return}}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+v)}function st(T,v){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Ie(G,T,v);return}else T.isExternalTexture&&(G.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+v)}function _t(T,v){let G=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Ie(G,T,v);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+v)}function _(T,v){let G=n.get(T);if(T.version>0&&G.__version!==T.version){Qe(G,T,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+v)}let Nt={[Ai]:s.REPEAT,[jn]:s.CLAMP_TO_EDGE,[Ca]:s.MIRRORED_REPEAT},ge={[De]:s.NEAREST,[ho]:s.NEAREST_MIPMAP_NEAREST,[dc]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[ru]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Ut={[cu]:s.NEVER,[Sc]:s.ALWAYS,[hu]:s.LESS,[yc]:s.LEQUAL,[uu]:s.EQUAL,[Mc]:s.GEQUAL,[du]:s.GREATER,[fu]:s.NOTEQUAL};function ce(T,v){let G=v.magFilter,ot=v.minFilter;if(v.type===Un&&v.format!==Qn&&v.format!==li&&t.has("OES_texture_float_linear")===!1&&((G!==De||ot!==De&&ot!==ho)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=De,ot=ot!==De&&ot!==en&&v.mipmaps.length>0?ho:De),s.texParameteri(T,s.TEXTURE_WRAP_S,Nt[v.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Nt[v.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Nt[v.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ge[G]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ge[ot]),v.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,Ut[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===De||v.minFilter!==dc&&v.minFilter!==rs||v.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function _e(T,v){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",B),D(v));let ot=v.source,it=f.get(ot);it===void 0&&(it={},f.set(ot,it));let ct=L(v);if(ct!==T.__cacheKey){it[ct]===void 0&&(it[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[ct].usedTimes++;let dt=it[T.__cacheKey];dt!==void 0&&(it[T.__cacheKey].usedTimes--,dt.usedTimes===0&&k(v)),T.__cacheKey=ct,T.__webglTexture=it[ct].texture}return G}function $t(T,v,G){return Math.floor(Math.floor(T/G)/v)}function Ue(T,v,G,ot){let ct=T.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,G,ot,v.data);else{ct.sort((At,I)=>At.start-I.start);let dt=0;for(let At=1;At<ct.length;At++){let I=ct[dt],$=ct[At],rt=I.start+I.count,lt=$t($.start,v.width,4),ft=$t(I.start,v.width,4);$.start<=rt+1&&lt===ft&&$t($.start+$.count-1,v.width,4)===lt?I.count=Math.max(I.count,$.start+$.count-I.start):(++dt,ct[dt]=$)}ct.length=dt+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let At=0,I=ct.length;At<I;At++){let $=ct[At],rt=Math.floor($.start/4),lt=Math.ceil($.count/4),ft=rt%v.width,yt=Math.floor(rt/v.width),zt=lt,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(s.TEXTURE_2D,0,ft,yt,zt,at,G,ot,v.data)}T.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function Ie(T,v,G){let ot=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ot=s.TEXTURE_3D);let it=_e(T,v),ct=v.source;e.bindTexture(ot,T.__webglTexture,s.TEXTURE0+G);let dt=n.get(ct);if(ct.version!==dt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let at=ae.getPrimaries(ae.workingColorSpace),Yt=v.colorSpace===qn?null:ae.getPrimaries(v.colorSpace),It=v.colorSpace===qn||at===Yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=b(v.image,!1,i.maxTextureSize);Z=Bt(v,Z);let ut=r.convert(v.format,v.colorSpace),At=r.convert(v.type),I=E(v.internalFormat,ut,At,v.normalized,v.colorSpace,v.isVideoTexture);ce(ot,v);let $,rt=v.mipmaps,lt=v.isVideoTexture!==!0,ft=dt.__version===void 0||it===!0,yt=ct.dataReady,zt=y(v,Z);if(v.isDepthTexture)I=g(v.format===li,v.type),ft&&(lt?e.texStorage2D(s.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,ut,At,null));else if(v.isDataTexture)if(rt.length>0){lt&&ft&&e.texStorage2D(s.TEXTURE_2D,zt,I,rt[0].width,rt[0].height);for(let at=0,Yt=rt.length;at<Yt;at++)$=rt[at],lt?yt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,ut,At,$.data):e.texImage2D(s.TEXTURE_2D,at,I,$.width,$.height,0,ut,At,$.data);v.generateMipmaps=!1}else lt?(ft&&e.texStorage2D(s.TEXTURE_2D,zt,I,Z.width,Z.height),yt&&Ue(v,Z,ut,At)):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,ut,At,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,I,rt[0].width,rt[0].height,Z.depth);for(let at=0,Yt=rt.length;at<Yt;at++)if($=rt[at],v.format!==Xn)if(ut!==null)if(lt){if(yt)if(v.layerUpdates.size>0){let It=Pc($.width,$.height,v.format,v.type);for(let mt of v.layerUpdates){let Xt=$.data.subarray(mt*It/$.data.BYTES_PER_ELEMENT,(mt+1)*It/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,mt,$.width,$.height,1,ut,Xt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Z.depth,ut,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,I,$.width,$.height,Z.depth,0,$.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?yt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,$.width,$.height,Z.depth,ut,At,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,I,$.width,$.height,Z.depth,0,ut,At,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{lt&&ft&&e.texStorage2D(s.TEXTURE_2D,zt,I,rt[0].width,rt[0].height);for(let at=0,Yt=rt.length;at<Yt;at++)$=rt[at],v.format!==Xn?ut!==null?lt?yt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(s.TEXTURE_2D,at,I,$.width,$.height,0,$.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?yt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,$.width,$.height,ut,At,$.data):e.texImage2D(s.TEXTURE_2D,at,I,$.width,$.height,0,ut,At,$.data)}else if(v.isDataArrayTexture)if(lt){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,zt,I,Z.width,Z.height,Z.depth),yt)if(v.layerUpdates.size>0){let at=Pc(Z.width,Z.height,v.format,v.type);for(let Yt of v.layerUpdates){let It=Z.data.subarray(Yt*at/Z.data.BYTES_PER_ELEMENT,(Yt+1)*at/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Yt,Z.width,Z.height,1,ut,At,It)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ut,At,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,ut,At,Z.data);else if(v.isData3DTexture)lt?(ft&&e.texStorage3D(s.TEXTURE_3D,zt,I,Z.width,Z.height,Z.depth),yt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ut,At,Z.data)):e.texImage3D(s.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,ut,At,Z.data);else if(v.isFramebufferTexture){if(ft)if(lt)e.texStorage2D(s.TEXTURE_2D,zt,I,Z.width,Z.height);else{let at=Z.width,Yt=Z.height;for(let It=0;It<zt;It++)e.texImage2D(s.TEXTURE_2D,It,I,at,Yt,0,ut,At,null),at>>=1,Yt>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==at){at.appendChild(Z),u.add(v),at.onpaint=Xt=>{let C=Xt.changedElements;for(let tt of u)C.includes(tt.image)&&(tt.needsUpdate=!0)},at.requestPaint();return}let Yt;try{Yt=at.getElementImageDefaultSize(Z)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;at.requestPaint();return}let It=Math.ceil(Yt.width),mt=Math.ceil(Yt.height);if(It===0||mt===0)return;(ft||T.__width!==It||T.__height!==mt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,mt,0,s.RGBA,s.UNSIGNED_BYTE,null),T.__width=It,T.__height=mt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:It,height:mt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(lt&&ft){let at=Gt(rt[0]);e.texStorage2D(s.TEXTURE_2D,zt,I,at.width,at.height)}for(let at=0,Yt=rt.length;at<Yt;at++)$=rt[at],lt?yt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ut,At,$):e.texImage2D(s.TEXTURE_2D,at,I,ut,At,$);v.generateMipmaps=!1}else if(lt){if(ft){let at=Gt(Z);e.texStorage2D(s.TEXTURE_2D,zt,I,at.width,at.height)}yt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,At,Z)}else e.texImage2D(s.TEXTURE_2D,0,I,ut,At,Z);A(v)&&v.mipmapsAutoUpdate===!0&&w(ot),dt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Qe(T,v,G){if(v.image.length!==6)return;let ot=_e(T,v),it=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+G);let ct=n.get(it);if(it.version!==ct.__version||ot===!0){e.activeTexture(s.TEXTURE0+G);let dt=ae.getPrimaries(ae.workingColorSpace),et=v.colorSpace===qn?null:ae.getPrimaries(v.colorSpace),Z=v.colorSpace===qn||dt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ut=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,I=[];for(let mt=0;mt<6;mt++)!ut&&!At?I[mt]=b(v.image[mt],!0,i.maxCubemapSize):I[mt]=At?v.image[mt].image:v.image[mt],I[mt]=Bt(v,I[mt]);let $=I[0],rt=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),ft=E(v.internalFormat,rt,lt,v.normalized,v.colorSpace),yt=v.isVideoTexture!==!0,zt=ct.__version===void 0||ot===!0,at=it.dataReady,Yt=y(v,$);ce(s.TEXTURE_CUBE_MAP,v);let It;if(v.isDepthTexture){if(ft=g(v.format===li,v.type),zt)if(yt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,$.width,$.height,0,rt,lt,null)}else if(ut){yt&&zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,ft,$.width,$.height);for(let mt=0;mt<6;mt++){It=I[mt].mipmaps;for(let Xt=0;Xt<It.length;Xt++){let C=It[Xt];v.format!==Xn?rt!==null?yt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,0,0,C.width,C.height,rt,C.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,ft,C.width,C.height,0,C.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,0,0,C.width,C.height,rt,lt,C.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt,ft,C.width,C.height,0,rt,lt,C.data)}}}else{if(It=v.mipmaps,yt&&zt){It.length>0&&Yt++;let mt=Gt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(At){yt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,I[mt].width,I[mt].height,rt,lt,I[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,I[mt].width,I[mt].height,0,rt,lt,I[mt].data);for(let Xt=0;Xt<It.length;Xt++){let tt=It[Xt].image[mt].image;yt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,0,0,tt.width,tt.height,rt,lt,tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,ft,tt.width,tt.height,0,rt,lt,tt.data)}}else{yt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,rt,lt,I[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,rt,lt,I[mt]);for(let Xt=0;Xt<It.length;Xt++){let C=It[Xt];yt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,0,0,rt,lt,C.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Xt+1,ft,rt,lt,C.image[mt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),ct.__version=it.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ie(T,v,G,ot,it,ct){let dt=r.convert(G.format,G.colorSpace),et=r.convert(G.type),Z=E(G.internalFormat,dt,et,G.normalized,G.colorSpace),ut=n.get(v),At=n.get(G);if(At.__renderTarget=v,!ut.__hasExternalTextures){let I=Math.max(1,v.width>>ct),$=Math.max(1,v.height>>ct);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ct,Z,I,$,v.depth,0,dt,et,null):e.texImage2D(it,ct,Z,I,$,0,dt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ht(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,it,At.__webglTexture,0,ye(v)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,it,At.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mn(T,v,G){if(s.bindRenderbuffer(s.RENDERBUFFER,T),v.depthBuffer){let ot=v.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ct=g(v.stencilBuffer,it),dt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(v),ct,v.width,v.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(v),ct,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ct,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,T)}else{let ot=v.textures;for(let it=0;it<ot.length;it++){let ct=ot[it],dt=r.convert(ct.format,ct.colorSpace),et=r.convert(ct.type),Z=E(ct.internalFormat,dt,et,ct.normalized,ct.colorSpace);ht(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(v),Z,v.width,v.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(v),Z,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Z,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(T,v,G){let ot=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(v.depthTexture);it.__renderTarget=v;let ct=ot?v.depthTexture.image[0]:v.depthTexture.image;(!it.__webglTexture||ct.width!==v.width||ct.height!==v.height)&&(ct.width=v.width,ct.height=v.height,v.depthTexture.needsUpdate=!0),ot?_(v.depthTexture,0):W(v.depthTexture,0);let dt=it.__webglTexture,et=ye(v),Z=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ut=v.depthTexture.format===li?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Qn)ht(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,Z,dt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,ut,Z,dt,0);else if(v.depthTexture.format===li)ht(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,Z,dt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,ut,Z,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rn(T){let v=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ot=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ot){let it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=ot}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Fe(v.__webglFramebuffer[ot],T,ot);else T.texture.mipmaps.length>0?Fe(v.__webglFramebuffer[0],T,0):Fe(v.__webglFramebuffer,T,0);else if(G){v.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[ot]),v.__webglDepthbuffer[ot]===void 0)v.__webglDepthbuffer[ot]=s.createRenderbuffer(),mn(v.__webglDepthbuffer[ot],T,!1);else{let it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),mn(v.__webglDepthbuffer,T,!1);else{let it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function gn(T,v,G){let ot=n.get(T);v!==void 0&&ie(ot.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&rn(T)}function ze(T){let v=T.texture,G=n.get(T),ot=n.get(v);T.addEventListener("dispose",z),D(T);let it=T.textures,ct=T.isWebGLCubeRenderTarget===!0,dt=it.length>1;if(dt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=v.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(v.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let Z=0;Z<v.mipmaps.length;Z++)G.__webglFramebuffer[et][Z]=s.createFramebuffer()}else G.__webglFramebuffer[et]=s.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<v.mipmaps.length;et++)G.__webglFramebuffer[et]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(dt)for(let et=0,Z=it.length;et<Z;et++){let ut=n.get(it[et]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ht(T)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let Z=it[et];G.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let ut=r.convert(Z.format,Z.colorSpace),At=r.convert(Z.type),I=E(Z.internalFormat,ut,At,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),$=ye(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,I,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,G.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),mn(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),ce(s.TEXTURE_CUBE_MAP,v);for(let et=0;et<6;et++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ie(G.__webglFramebuffer[et][Z],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,Z);else ie(G.__webglFramebuffer[et],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);A(v)?w(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let et=0,Z=it.length;et<Z;et++){let ut=it[et],At=n.get(ut),I=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,At.__webglTexture),ce(I,ut),ie(G.__webglFramebuffer,T,ut,s.COLOR_ATTACHMENT0+et,I,0),A(ut)&&w(I)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(et=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),ce(et,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ie(G.__webglFramebuffer[Z],T,v,s.COLOR_ATTACHMENT0,et,Z);else ie(G.__webglFramebuffer,T,v,s.COLOR_ATTACHMENT0,et,0);A(v)?w(et):v.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&rn(T)}function O(T){let v=T.textures;for(let G=0,ot=v.length;G<ot;G++){let it=v[G];if(A(it)&&it.mipmapsAutoUpdate===!0){let ct=R(T),dt=n.get(it).__webglTexture;e.bindTexture(ct,dt),w(ct),e.unbindTexture()}}}let an=[];function Me(T){if(T.samples>0){if(ht(T)===!1){let v=T.textures,G=T.width,ot=T.height,it=s.COLOR_BUFFER_BIT,ct=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(T),et=v.length>1;if(et)for(let ut=0;ut<v.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ut=0;ut<v.length;ut++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let At=n.get(v[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,G,ot,0,0,G,ot,it,s.NEAREST),l===!0&&(an.length=0,an.push(s.COLOR_ATTACHMENT0+ut),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&an.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let ut=0;ut<v.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ut]);let At=n.get(v[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function ye(T){return Math.min(i.maxSamples,T.samples)}function ht(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Te(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Bt(T,v){let G=T.colorSpace,ot=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==$i&&G!==qn&&(ae.getTransfer(G)===pe?(ot!==Xn||it!==Sn)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",G)),v}function Gt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=nt,this.getTextureUnits=vt,this.setTextureUnits=bt,this.setTexture2D=W,this.setTexture2DArray=st,this.setTexture3D=_t,this.setTextureCube=_,this.rebindTextures=gn,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=rn,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ht,this.dispose=q}function W0(s,t){function e(n,i=qn){let r,a=ae.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===fo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===po)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return s.BYTE;if(n===pc)return s.SHORT;if(n===zs)return s.UNSIGNED_SHORT;if(n===uo)return s.INT;if(n===Wn)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===bn)return s.HALF_FLOAT;if(n===xc)return s.ALPHA;if(n===vc)return s.RGB;if(n===Xn)return s.RGBA;if(n===Qn)return s.DEPTH_COMPONENT;if(n===li)return s.DEPTH_STENCIL;if(n===_c)return s.RED;if(n===mo)return s.RED_INTEGER;if(n===Oi)return s.RG;if(n===go)return s.RG_INTEGER;if(n===xo)return s.RGBA_INTEGER;if(n===wr||n===Er||n===Tr||n===Ar)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===_o||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===wo||n===Eo||n===To||n===Rr||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===To)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ro)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Vo||n===Wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===qo||n===Cr||n===Yo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var X0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q0=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Jt({vertexShader:X0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends ti{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,M=typeof XRWebGLBinding<"u",p=new Xc,m={},b=e.getContextAttributes(),A=null,w=null,R=[],E=[],g=new Tt,y=null,D=null,P=new _n;P.viewport=new ue;let B=new _n;B.viewport=new ue;let z=[P,B],F=new lo,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let W=R[L];return W===void 0&&(W=new Ps,R[L]=W),W.getTargetRaySpace()},this.getControllerGrip=function(L){let W=R[L];return W===void 0&&(W=new Ps,R[L]=W),W.getGripSpace()},this.getHand=function(L){let W=R[L];return W===void 0&&(W=new Ps,R[L]=W),W.getHandSpace()};function J(L){let W=E.indexOf(L.inputSource);if(W===-1)return;let st=R[W];st!==void 0&&(st.update(L.inputSource,L.frame,c||a),st.dispatchEvent({type:L.type,data:L.inputSource}))}function k(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",Q);for(let L=0;L<R.length;L++){let W=E[L];W!==null&&(E[L]=null,R[L].disconnect(W))}H=null,q=null,p.reset();for(let L in m)delete m[L];if(t.setRenderTarget(A),f=null,d=null,u=null,i=null,w=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),D!==null){let L=D.camera;L.fov=D.fov,L.zoom=D.zoom,L.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(A=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",k),i.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,_t=null,_=null;b.depth&&(_=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=b.stencil?li:Qn,_t=b.stencil?as:Wn);let Nt={colorFormat:e.RGBA8,depthFormat:_,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new un(d.textureWidth,d.textureHeight,{format:Xn,type:Sn,depthTexture:new _i(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new un(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(L){for(let W=0;W<L.removed.length;W++){let st=L.removed[W],_t=E.indexOf(st);_t>=0&&(E[_t]=null,R[_t].disconnect(st))}for(let W=0;W<L.added.length;W++){let st=L.added[W],_t=E.indexOf(st);if(_t===-1){for(let Nt=0;Nt<R.length;Nt++)if(Nt>=E.length){E.push(st),_t=Nt;break}else if(E[Nt]===null){E[Nt]=st,_t=Nt;break}if(_t===-1)break}let _=R[_t];_&&_.connect(st)}}function Y(L,W){W===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(W.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let W=L.near,st=L.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(st=p.depthFar)),F.near=B.near=P.near=W,F.far=B.far=P.far=st,(H!==F.near||q!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,q=F.far),F.layers.mask=L.layers.mask|6,P.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;let _t=L.parent,_=F.cameras;Y(F,_t);for(let Nt=0;Nt<_.length;Nt++)Y(_[Nt],_t);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&L.isPerspectiveCamera&&(D={camera:L,fov:L.fov,zoom:L.zoom}),nt(L,F,_t)};function nt(L,W,st){st===null?L.matrix.copy(W.matrixWorld):(L.matrix.copy(st.matrixWorld),L.matrix.invert(),L.matrix.multiply(W.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(W.projectionMatrix),L.projectionMatrixInverse.copy(W.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Ia*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(L){l=L,d!==null&&(d.fixedFoveation=L),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=L)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(L){return m[L]};let vt=null;function bt(L,W){if(h=W.getViewerPose(c||a),x=W,h!==null){let st=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let _t=!1;st.length!==F.cameras.length&&(F.cameras.length=0,_t=!0);for(let Ut=0;Ut<st.length;Ut++){let ce=st[Ut],_e=null;if(f!==null)_e=f.getViewport(ce);else{let Ue=u.getViewSubImage(d,ce);_e=Ue.viewport,Ut===0&&(t.setRenderTargetTextures(w,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(w))}let $t=z[Ut];$t===void 0&&($t=new _n,$t.layers.enable(Ut),$t.viewport=new ue,z[Ut]=$t),$t.matrix.fromArray(ce.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ce.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(_e.x,_e.y,_e.width,_e.height),Ut===0&&(F.matrix.copy($t.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_t===!0&&F.cameras.push($t)}let _=i.enabledFeatures;if(_&&_.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let Ut=u.getDepthInformation(st[0]);Ut&&Ut.isValid&&Ut.texture&&p.init(Ut,i.renderState)}if(_&&_.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<st.length;Ut++){let ce=st[Ut].camera;if(ce){let _e=m[ce];_e||(_e=new cr,m[ce]=_e);let $t=u.getCameraImage(ce);_e.sourceTexture=$t}}}}for(let st=0;st<R.length;st++){let _t=E[st],_=R[st];_t!==null&&_!==void 0&&_.update(_t,W,c||a)}vt&&vt(L,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let Ft=new Wu;Ft.setAnimationLoop(bt),this.setAnimationLoop=function(L){vt=L},this.dispose=function(){}}},Y0=new he,td=new Wt;td.set(-1,0,0,0,1,0,0,0,1);function $0(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ac(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,b,A,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),A=b.envMap,w=b.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(td),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K0(s,t,e,n){let i={},r={};function a(b,A){let w=A.program;n.uniformBlockBinding(b,w,i[b.id])}function o(b,A){let w=i[b.id];w===void 0&&(x(b),w=l(b),i[b.id]=w,b.addEventListener("dispose",p));let R=A.program;n.updateUBOMapping(b,R);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let A=s.createBuffer(),w=b.__size,R=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,w,R),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function c(b){let A=i[b.id],w=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let E=0,g=w.length;E<g;E++){let y=w[E];if(Array.isArray(y))for(let D=0,P=y.length;D<P;D++)h(y[D],E,D,R);else h(y,E,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,A,w,R){if(d(b,A,w,R)===!0){let E=b.__offset,g=b.value;if(Array.isArray(g)){let y=0;for(let D=0;D<g.length;D++){let P=g[D],B=M(P,!0);u(P,b.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,b.__data)}}function u(b,A,w){typeof b=="number"||typeof b=="boolean"?A[w]=b:b.isMatrix3?(A[w]=b.elements[0],A[w+1]=b.elements[1],A[w+2]=b.elements[2],A[w+3]=0,A[w+4]=b.elements[3],A[w+5]=b.elements[4],A[w+6]=b.elements[5],A[w+7]=0,A[w+8]=b.elements[6],A[w+9]=b.elements[7],A[w+10]=b.elements[8],A[w+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-w),w):b.toArray(A,w)}function d(b,A,w,R){let E=b.value,g=A+"_"+w;if(Array.isArray(E)){R[g]===void 0&&(R[g]=[]);let y=R[g],D=!1;for(let P=0;P<E.length;P++)f(E[P],y,P)===!0&&(D=!0);return D}return f(E,R,g)}function f(b,A,w){if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:ArrayBuffer.isView(b)?A[w]=b.slice():A[w]=b.clone(),!0;{let R=A[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return A[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function x(b){let A=b.uniforms,w=0,R=16;for(let g=0,y=A.length;g<y;g++){let D=Array.isArray(A[g])?A[g]:[A[g]];for(let P=0,B=D.length;P<B;P++){let z=D[P],F=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(A[g])||Array.isArray(z.value),q=w;for(let k=0,Q=F.length;k<Q;k++){let Y=F[k],nt=M(Y,H),vt=w%R,bt=vt%nt.boundary,Ft=vt+bt;w+=bt,Ft!==0&&R-Ft<nt.storage&&(w+=R-Ft),k===0&&(q=w),w+=nt.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((w-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let E=w%R;return E>0&&(w+=R-E),b.__size=w,b.__cache={},this}function M(b,A){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(b){let A=b.target;A.removeEventListener("dispose",p),s.deleteBuffer(i[A.id]),delete i[A.id],delete r[A.id]}function m(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:m}}var Z0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function J0(){return ci===null&&(ci=new Ua(Z0,16,16,Oi,bn),ci.name="DFG_LUT",ci.minFilter=en,ci.magFilter=en,ci.wrapS=jn,ci.wrapT=jn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var tl=class{constructor(t={}){let{canvas:e=mu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=f,p=new Set([xo,go,mo]),m=new Set([Sn,Wn,zs,as,fo,po]),b=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,g=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,B=!1,z=null,F=null,H=null,q=null;this._outputColorSpace=je;let J=0,k=0,Q=null,Y=-1,nt=null,vt=new ue,bt=new ue,Ft=null,L=new Et(0),W=0,st=e.width,_t=e.height,_=1,Nt=null,ge=null,Ut=new ue(0,0,st,_t),ce=new ue(0,0,st,_t),_e=!1,$t=new ai,Ue=new Fa,Ie=!1,Qe=!1,ie=new he,mn=new N,Fe=new ue,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function ze(){return Q===null?_:1}let O=n;function an(S,U){return e.getContext(S,U)}let Me,ye,ht,Te,Bt,Gt,T,v,G,ot,it,ct,dt,et,Z,ut,At,I,$,rt,lt,ft,yt;try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){let U="webgl2";if(O=an(U,S),O===null)throw an(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(S){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ht("WebGLRenderer: "+S.message),S}function zt(){Me=new lg(O),Me.init(),lt=new W0(O,Me),ye=new Jm(O,Me,t,lt),ht=new G0(O,Me),ye.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),F=O.createFramebuffer(),H=O.createFramebuffer(),q=O.createFramebuffer(),Te=new ug(O),Bt=new R0,Gt=new V0(O,Me,ht,Bt,ye,lt,Te),T=new og(P),v=new hf(O),ft=new Km(O,v),G=new cg(O,v,Te,ft),ot=new fg(O,G,v,ft,Te),I=new dg(O,ye,Gt),Z=new jm(Bt),it=new A0(P,T,Me,ye,ft,Z),ct=new $0(P,Bt),dt=new P0,et=new F0(Me),At=new $m(P,T,ht,ot,x,l),ut=new H0(P,ot,ye),yt=new K0(O,Te,ye,ht),$=new Zm(O,Me,Te),rt=new hg(O,Me,Te),Te.programs=it.programs,P.capabilities=ye,P.extensions=Me,P.properties=Bt,P.renderLists=dt,P.shadowMap=ut,P.state=ht,P.info=Te}M!==Sn&&(D=new mg(M,e.width,e.height,o,i,r));let at=new qc(P,O);this.xr=at,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=Me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return _},this.setPixelRatio=function(S){S===void 0||S===_||(_=S,this.setSize(st,_t,!1))},this.getSize=function(S){return S.set(st,_t)},this.setSize=function(S,U,K=!0){if(at.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=S,_t=U,e.width=Math.floor(S*_),e.height=Math.floor(U*_),K===!0&&(e.style.width=S+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(st*_,_t*_).floor()},this.setDrawingBufferSize=function(S,U,K){st=S,_t=U,_=K,e.width=Math.floor(S*K),e.height=Math.floor(U*K),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(M===Sn){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(Ut)},this.setViewport=function(S,U,K,V){S.isVector4?Ut.set(S.x,S.y,S.z,S.w):Ut.set(S,U,K,V),ht.viewport(vt.copy(Ut).multiplyScalar(ze()).round())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,U,K,V){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,U,K,V),ht.scissor(bt.copy(ce).multiplyScalar(ze()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){ht.setScissorTest(_e=S)},this.setOpaqueSort=function(S){Nt=S},this.setTransparentSort=function(S){ge=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,K=!0){let V=0;if(S){let X=!1;if(Q!==null){let gt=Q.texture.format;X=p.has(gt)}if(X){let gt=Q.texture.type,Ct=m.has(gt),xt=At.getClearColor(),wt=At.getClearAlpha(),Ot=xt.r,Vt=xt.g,re=xt.b;Ct?(b[0]=Ot,b[1]=Vt,b[2]=re,b[3]=wt,O.clearBufferuiv(O.COLOR,0,b)):(A[0]=Ot,A[1]=Vt,A[2]=re,A[3]=wt,O.clearBufferiv(O.COLOR,0,A))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),D!==null&&D.dispose(),At.dispose(),dt.dispose(),et.dispose(),Gt.dispose(),Bt.dispose(),T.dispose(),ot.dispose(),G.dispose(),ft.dispose(),yt.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",Dt),at.removeEventListener("sessionend",Kt),oe.stop()};function Yt(S){S.preventDefault(),wc("WebGLRenderer: Context Lost."),B=!0}function It(){wc("WebGLRenderer: Context Restored."),B=!1;let S=Te.autoReset,U=ut.enabled,K=ut.autoUpdate,V=ut.needsUpdate,X=ut.type;zt(),Te.autoReset=S,ut.enabled=U,ut.autoUpdate=K,ut.needsUpdate=V,ut.type=X}function mt(S){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let U=S.target;U.removeEventListener("dispose",Xt),C(U)}function C(S){tt(S),Bt.remove(S)}function tt(S){let U=Bt.get(S).programs;U!==void 0&&(U.forEach(function(K){it.releaseProgram(K)}),(S.isShaderMaterial||S.isNodeMaterial)&&it.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,K,V,X,gt){U===null&&(U=rn);let Ct=X.isMesh&&X.matrixWorld.determinantAffine()<0,xt=tn(S,U,K,V,X);ht.setMaterial(V,Ct);let wt=K.index,Ot=1;if(V.wireframe===!0){if(wt=G.getWireframeAttribute(K),wt===void 0)return;Ot=2}let Vt=K.drawRange,re=K.attributes.position,Lt=Vt.start*Ot,ne=(Vt.start+Vt.count)*Ot;gt!==null&&(Lt=Math.max(Lt,gt.start*Ot),ne=Math.min(ne,(gt.start+gt.count)*Ot)),wt!==null?(Lt=Math.max(Lt,0),ne=Math.min(ne,wt.count)):re!=null&&(Lt=Math.max(Lt,0),ne=Math.min(ne,re.count));let Be=ne-Lt;if(Be<0||Be===1/0)return;ft.setup(X,V,xt,K,wt);let Ee,Se=$;if(wt!==null&&(Ee=v.get(wt),Se=rt,Se.setIndex(Ee)),X.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*ze()),Se.setMode(O.LINES)):Se.setMode(O.TRIANGLES);else if(X.isLine){let on=V.linewidth;on===void 0&&(on=1),ht.setLineWidth(on*ze()),X.isLineSegments?Se.setMode(O.LINES):X.isLineLoop?Se.setMode(O.LINE_LOOP):Se.setMode(O.LINE_STRIP)}else X.isPoints?Se.setMode(O.POINTS):X.isSprite&&Se.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Se.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let on=X._multiDrawStarts,Pt=X._multiDrawCounts,vn=X._multiDrawCount,fe=wt?v.get(wt).bytesPerElement:1,Hi=Bt.get(V).currentProgram.getUniforms();for(let ln=0;ln<vn;ln++)Hi.setValue(O,"_gl_DrawID",ln),Se.render(on[ln]/fe,Pt[ln])}else if(X.isInstancedMesh)Se.renderInstances(Lt,Be,X.count);else if(K.isInstancedBufferGeometry){let on=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pt=Math.min(K.instanceCount,on);Se.renderInstances(Lt,Be,Pt)}else Se.render(Lt,Be)};function j(S,U,K,V){z!==null&&S.isNodeMaterial&&z.setObject(V,S),Ie===!0&&Z.setState(S,K,!1),S.transparent===!0&&S.side===Ve&&S.forceSinglePass===!1?(S.side=Xe,S.needsUpdate=!0,xe(S,U,V),S.side=Ui,S.needsUpdate=!0,xe(S,U,V),S.side=Ve):xe(S,U,V)}this.compile=function(S,U,K=null){K===null&&(K=S),z!==null&&z.renderStart(S,U,K),E=et.get(K),E.init(U),y.push(E),K.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),S!==K&&S.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),Qe=this.localClippingEnabled,Ie=Z.init(this.clippingPlanes,Qe),Ie===!0&&Z.setGlobalState(this.clippingPlanes,U),z!==null&&ut.render(E.state.shadowsArray,K,U);let V=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let Ct=0;Ct<gt.length;Ct++){let xt=gt[Ct];j(xt,K,U,X),V.add(xt)}else j(gt,K,U,X),V.add(gt)}),E=y.pop(),z!==null&&z.renderEnd(),V},this.compileAsync=function(S,U,K=null){let V=this.compile(S,U,K);return new Promise(X=>{function gt(){if(V.forEach(function(Ct){let wt=Bt.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&V.delete(Ct)}),V.size===0){X(S);return}setTimeout(gt,10)}Me.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let pt=null;function Mt(S){pt&&pt(S)}function Dt(){oe.stop()}function Kt(){oe.start()}let oe=new Wu;oe.setAnimationLoop(Mt),typeof self<"u"&&oe.setContext(self),this.setAnimationLoop=function(S){pt=S,at.setAnimationLoop(S),S===null?oe.stop():oe.start()},at.addEventListener("sessionstart",Dt),at.addEventListener("sessionend",Kt),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;z!==null&&z.renderStart(S,U);let K=at.enabled===!0&&at.isPresenting===!0,V=D!==null&&(Q===null||K)&&D.begin(P,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,U,Q),E=et.get(S,y.length),E.init(U),E.state.textureUnits=Gt.getTextureUnits(),y.push(E),ie.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ue.setFromArrayCamera(U):$t.setFromProjectionMatrix(ie,Ln,U.reversedDepth),Qe=this.localClippingEnabled,Ie=Z.init(this.clippingPlanes,Qe),R=dt.get(S,g.length),R.init(),g.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=P.xr.getDepthSensingMesh();Ct!==null&&Zt(Ct,U,-1/0,P.sortObjects)}Zt(S,U,0,P.sortObjects),R.finish(),z!==null&&z.updateLights(E.state.lightsArray),P.sortObjects===!0&&R.sort(Nt,ge),gn=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,gn&&At.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&Z.beginShadows();let X=E.state.shadowsArray;if(ut.render(X,S,U),Ie===!0&&Z.endShadows(),(V&&D.hasRenderPass())===!1){let Ct=R.opaque,xt=R.transmissive;if(E.setupLights(),U.isArrayCamera){let wt=U.cameras;if(xt.length>0)for(let Ot=0,Vt=wt.length;Ot<Vt;Ot++){let re=wt[Ot];ee(Ct,xt,S,re)}gn&&At.render(S);for(let Ot=0,Vt=wt.length;Ot<Vt;Ot++){let re=wt[Ot];Ae(R,S,re,re.viewport)}}else xt.length>0&&ee(Ct,xt,S,U),gn&&At.render(S),Ae(R,S,U)}Q!==null&&k===0&&(Gt.updateMultisampleRenderTarget(Q),Gt.updateRenderTargetMipmap(Q)),V&&D.end(P),S.isScene===!0&&S.onAfterRender(P,S,U),ft.resetDefaultState(),Y=-1,nt=null,y.pop(),y.length>0?(E=y[y.length-1],Gt.setTextureUnits(E.state.textureUnits),Ie===!0&&Z.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,z!==null&&z.renderEnd()};function Zt(S,U,K,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Ct=U.isArrayCamera?Ue:$t;if(!S.frustumCulled||S.intersectsFrustum(Ct)){V&&Fe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ie);let xt=ot.update(S),wt=S.material;wt.visible&&R.push(S,xt,wt,K,Fe.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Ct=U.isArrayCamera?Ue:$t;if(!S.frustumCulled||S.intersectsFrustum(Ct)){let xt=ot.update(S),wt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Fe.copy(S.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Fe.copy(xt.boundingSphere.center)),Fe.applyMatrix4(S.matrixWorld).applyMatrix4(ie)),Array.isArray(wt)){let Ot=xt.groups;for(let Vt=0,re=Ot.length;Vt<re;Vt++){let Lt=Ot[Vt],ne=wt[Lt.materialIndex];ne&&ne.visible&&R.push(S,xt,ne,K,Fe.z,Lt,U)}}else wt.visible&&R.push(S,xt,wt,K,Fe.z,null,U)}}}let gt=S.children;for(let Ct=0,xt=gt.length;Ct<xt;Ct++)Zt(gt[Ct],U,K,V)}function Ae(S,U,K,V){let{opaque:X,transmissive:gt,transparent:Ct}=S;E.setupLightsView(K),Ie===!0&&Z.setGlobalState(P.clippingPlanes,K),V&&ht.viewport(vt.copy(V)),X.length>0&&Rt(X,U,K),gt.length>0&&Rt(gt,U,K),Ct.length>0&&Rt(Ct,U,K),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ee(S,U,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let Lt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new un(1,1,{generateMipmaps:!0,type:Lt?bn:Sn,minFilter:rs,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let gt=E.state.transmissionRenderTarget[V.id],Ct=V.viewport||vt;gt.setSize(Ct.z*P.transmissionResolutionScale,Ct.w*P.transmissionResolutionScale);let xt=P.getRenderTarget(),wt=P.getActiveCubeFace(),Ot=P.getActiveMipmapLevel();P.setRenderTarget(gt),P.getClearColor(L),W=P.getClearAlpha(),W<1&&P.setClearColor(16777215,.5),P.clear(),gn&&At.render(K);let Vt=P.toneMapping;P.toneMapping=oi;let re=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),Ie===!0&&Z.setGlobalState(P.clippingPlanes,V),Rt(S,K,V),Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ne=0,Be=U.length;ne<Be;ne++){let Ee=U[ne],{object:Se,geometry:on,material:Pt,group:vn}=Ee;if(Pt.side===Ve&&Se.layers.test(V.layers)){let fe=Pt.side;Pt.side=Xe,Pt.needsUpdate=!0,ke(Se,K,V,on,Pt,vn),Pt.side=fe,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&(Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt))}P.setRenderTarget(xt,wt,Ot),P.setClearColor(L,W),re!==void 0&&(V.viewport=re),P.toneMapping=Vt}function Rt(S,U,K){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,gt=S.length;X<gt;X++){let Ct=S[X],{object:xt,geometry:wt,group:Ot}=Ct,Vt=Ct.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),xt.layers.test(K.layers)&&ke(xt,U,K,wt,Vt,Ot)}}function ke(S,U,K,V,X,gt){z!==null&&X.isNodeMaterial&&z.setObject(S,X),S.onBeforeRender(P,U,K,V,X,gt),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(P,U,K,V,S,gt),X.transparent===!0&&X.side===Ve&&X.forceSinglePass===!1?(X.side=Xe,X.needsUpdate=!0,P.renderBufferDirect(K,U,V,X,S,gt),X.side=Ui,X.needsUpdate=!0,P.renderBufferDirect(K,U,V,X,S,gt),X.side=Ve):P.renderBufferDirect(K,U,V,X,S,gt),S.onAfterRender(P,U,K,V,X,gt)}function de(S){let U=0;for(let K of S)K.texture!==null&&U++;return U}function xe(S,U,K){U.isScene!==!0&&(U=rn);let V=Bt.get(S),X=E.state.lights,gt=E.state.shadowsArray,Ct=X.state.version,xt=it.getParameters(S,X.state,gt,U,K,E.state.lightProbeGridArray),wt=it.getProgramCacheKey(xt),Ot=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Vt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=T.get(S.envMap||V.environment,Vt),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",Xt),Ot=new Map,V.programs=Ot,V.programVariants=new Map);let re=Ot.get(wt);if(re!==void 0){if(V.currentProgram===re&&V.lightsStateVersion===Ct)return Re(S,xt),re}else xt.uniforms=it.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,K,xt),S.onBeforeCompile(xt,P),re=it.acquireProgram(xt,wt),Ot.set(wt,re),V.uniforms=xt.uniforms;let Lt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=Z.uniform),Re(S,xt),V.needsLights=xn(S),V.lightsStateVersion=Ct,V.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=de(E.state.lightProbeGridArray),V.currentProgram=re,V.uniformsList=null,re}function Oe(S,U,K,V,X){let gt=Bt.get(S),Ct=gt.currentProgram.id+","+V+","+X,xt=gt.programVariants.get(Ct);return xt===void 0?(xt=xe(S,U,K),gt.programVariants.set(Ct,xt)):(gt.currentProgram=xt,gt.uniformsList=null,gt.outputColorSpace=V,gt.toneMapping=X),xt}function we(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=ks.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Re(S,U){let K=Bt.get(S);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function tn(S,U,K,V,X){U.isScene!==!0&&(U=rn),Gt.resetTextureUnits();let gt=U.fog,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,xt=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ae.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ot=T.get(V.envMap||Ct,wt),Vt=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,re=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!K.morphAttributes.position,ne=!!K.morphAttributes.normal,Be=!!K.morphAttributes.color,Ee=oi;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ee=P.toneMapping);let Se=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,on=Se!==void 0?Se.length:0,Pt=Bt.get(V),vn=E.state.lights;if(Ie===!0&&(Qe===!0||S!==nt)){let Ce=S===nt&&V.id===Y;Z.setState(V,S,Ce)}let fe=!1,Hi=!1;V.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==vn.state.version||X.isBatchedMesh&&Pt.batching===!1||!X.isBatchedMesh&&Pt.batching===!0||X.isBatchedMesh&&Pt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Pt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Pt.instancing===!1||!X.isInstancedMesh&&Pt.instancing===!0||X.isSkinnedMesh&&Pt.skinning===!1||!X.isSkinnedMesh&&Pt.skinning===!0||X.isInstancedMesh&&Pt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Pt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Pt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Pt.instancingMorph===!1&&X.morphTexture!==null||Pt.envMap!==Ot||V.fog===!0&&Pt.fog!==gt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Z.numPlanes||Pt.numIntersection!==Z.numIntersection)||Pt.vertexAlphas!==Vt||Pt.vertexTangents!==re||Pt.morphTargets!==Lt||Pt.morphNormals!==ne||Pt.morphColors!==Be||Pt.morphTargetsCount!==on||Pt.numLightProbeGrids!==de(E.state.lightProbeGridArray)?fe=!0:(Pt.outputColorSpace!==xt||Pt.toneMapping!==Ee)&&(Hi=!0):(fe=!0,Pt.__version=V.version);let ln=Pt.currentProgram;(fe===!0||Hi===!0)&&(ln=Hi===!0?Oe(V,U,X,xt,Ee):xe(V,U,X),z&&V.isNodeMaterial&&z.onUpdateProgram(V,ln,Pt));let zr=!1,Si=!1,Gi=!1,le=ln.getUniforms(),Je=Pt.uniforms;if(ht.useProgram(ln.program)&&(zr=!0,Si=!0,Gi=!0),V.id!==Y&&(Y=V.id,Si=!0),zr||nt!==S){ht.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),le.setValue(O,"projectionMatrix",S.projectionMatrix),le.setValue(O,"viewMatrix",S.matrixWorldInverse);let We=le.map.cameraPosition;We!==void 0&&We.setValue(O,mn.setFromMatrixPosition(S.matrixWorld)),ye.logarithmicDepthBuffer&&le.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&le.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),nt!==S&&(nt=S,Si=!0,Gi=!0)}if(Pt.needsLights&&(vn.state.sunShadowMap.length>0&&le.setValue(O,"sunShadowMap",vn.state.sunShadowMap,Gt),vn.state.directionalShadowMap.length>0&&le.setValue(O,"directionalShadowMap",vn.state.directionalShadowMap,Gt),vn.state.spotShadowMap.length>0&&le.setValue(O,"spotShadowMap",vn.state.spotShadowMap,Gt),vn.state.pointShadowMap.length>0&&le.setValue(O,"pointShadowMap",vn.state.pointShadowMap,Gt)),X.isSkinnedMesh){le.setOptional(O,X,"bindMatrix"),le.setOptional(O,X,"bindMatrixInverse");let Ce=X.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),le.setValue(O,"boneTexture",Ce.boneTexture,Gt))}X.isBatchedMesh&&(le.setOptional(O,X,"batchingTexture"),le.setValue(O,"batchingTexture",X._matricesTexture,Gt),le.setOptional(O,X,"batchingIdTexture"),le.setValue(O,"batchingIdTexture",X._indirectTexture,Gt),le.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&le.setValue(O,"batchingColorTexture",X._colorsTexture,Gt));let Bn=K.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&I.update(X,K,ln),(Si||Pt.receiveShadow!==X.receiveShadow)&&(Pt.receiveShadow=X.receiveShadow,le.setValue(O,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Je.envMapIntensity.value=U.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=J0()),Si){if(le.setValue(O,"toneMappingExposure",P.toneMappingExposure),Pt.needsLights&&$n(Je,Gi),gt&&V.fog===!0&&ct.refreshFogUniforms(Je,gt),ct.refreshMaterialUniforms(Je,V,_,_t,E.state.transmissionRenderTarget[S.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Ce=w,We=0;for(let Kn of E.state.lightProbeGridArray)Kn.texture!==null&&(Ce.textures[We]=Kn.texture,Ce.min[We]=Kn.boundingBox.min,Ce.max[We]=Kn.boundingBox.max,Ce.resolution[We]=Kn.resolution,Ce.intensity[We]=Kn.intensity,We++);for(let Kn in Ce)Ce[Kn].length=We;Je.probesSH.value=Ce.textures,Je.probesMin.value=Ce.min,Je.probesMax.value=Ce.max,Je.probesResolution.value=Ce.resolution,Je.probesIntensity.value=Ce.intensity}ks.upload(O,we(Pt),Je,Gt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ks.upload(O,we(Pt),Je,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&le.setValue(O,"center",X.center),le.setValue(O,"modelViewMatrix",X.modelViewMatrix),le.setValue(O,"normalMatrix",X.normalMatrix),le.setValue(O,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Ce=V.uniformsGroups;for(let We=0,Kn=Ce.length;We<Kn;We++){let Qc=Ce[We];yt.update(Qc,ln),yt.bind(Qc,ln)}}return ln}function $n(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function xn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,U,K){let V=Bt.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Bt.get(S.texture).__webglTexture=U,Bt.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let K=Bt.get(S);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,K=0){Q=S,J=U,k=K;let V=null,X=!1,gt=!1;if(S){let xt=Bt.get(S);if(xt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,xt.__webglFramebuffer),vt.copy(S.viewport),bt.copy(S.scissor),Ft=S.scissorTest,ht.viewport(vt),ht.scissor(bt),ht.setScissorTest(Ft),Y=-1;return}else if(xt.__webglFramebuffer===void 0)Gt.setupRenderTarget(S);else if(xt.__hasExternalTextures)Gt.rebindTextures(S,Bt.get(S.texture).__webglTexture,Bt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Vt=S.depthTexture;if(xt.__boundDepthTexture!==Vt){if(Vt!==null&&Bt.has(Vt)&&(S.width!==Vt.image.width||S.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(S)}}let wt=S.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(gt=!0);let Ot=Bt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?V=Ot[U][K]:V=Ot[U],X=!0):S.samples>0&&Gt.useMultisampledRTT(S)===!1?V=Bt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?V=Ot[K]:V=Ot,vt.copy(S.viewport),bt.copy(S.scissor),Ft=S.scissorTest}else vt.copy(Ut).multiplyScalar(_).round(),bt.copy(ce).multiplyScalar(_).round(),Ft=_e;if(K!==0&&(V=F),ht.bindFramebuffer(O.FRAMEBUFFER,V)&&ht.drawBuffers(S,V),ht.viewport(vt),ht.scissor(bt),ht.setScissorTest(Ft),X){let xt=Bt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,K)}else if(gt){let xt=U;for(let wt=0;wt<S.textures.length;wt++){let Ot=Bt.get(S.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Ot.__webglTexture,K,xt)}}else if(S!==null&&K!==0){let xt=Bt.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,K)}Y=-1};function jc(S){let U=Bt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=ye.textureFormatReadable(S.format),U.__typeReadable=ye.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,K,V,X,gt,Ct,xt=0){if(!(S&&S.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ot=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,wt);try{let Vt=S.textures[xt],re=Vt.format,Lt=Vt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let ne=jc(Vt);if(ne.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&K>=0&&K<=S.height-X&&O.readPixels(U,K,V,X,lt.convert(re),lt.convert(Lt),gt)}finally{ht.bindFramebuffer(O.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(S,U,K,V,X,gt,Ct,xt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Bt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt)if(U>=0&&U<=S.width-V&&K>=0&&K<=S.height-X){let Ot=ht.getBoundFramebuffer(O.READ_FRAMEBUFFER);ht.bindFramebuffer(O.READ_FRAMEBUFFER,wt);let Vt=S.textures[xt],re=Vt.format,Lt=Vt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xt);let ne=jc(Vt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,gt.byteLength,O.STREAM_READ),O.readPixels(U,K,V,X,lt.convert(re),lt.convert(Lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(O.READ_FRAMEBUFFER,Ot);let Ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await xu(O,Ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,gt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Be),O.deleteSync(Ee),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,K=0){let V=Math.pow(2,-K),X=Math.floor(S.image.width*V),gt=Math.floor(S.image.height*V),Ct=U!==null?U.x:0,xt=U!==null?U.y:0;Gt.setTexture2D(S,0),ht.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Ct,xt,X,gt),ht.unbindTexture()},this.copyTextureToTexture=function(S,U,K=null,V=null,X=0,gt=0){let Ct,xt,wt,Ot,Vt,re,Lt,ne,Be,Ee=S.isCompressedTexture?S.mipmaps[gt]:S.image;if(K!==null)Ct=K.max.x-K.min.x,xt=K.max.y-K.min.y,wt=K.isBox3?K.max.z-K.min.z:1,Ot=K.min.x,Vt=K.min.y,re=K.isBox3?K.min.z:0;else{let le=Math.pow(2,-X);Ct=Math.floor(S.width*le),xt=Math.floor(S.height*le),S.isDataArrayTexture?wt=Ee.depth:S.isData3DTexture?wt=Math.floor(Ee.depth*le):wt=1,Ot=0,Vt=0,re=0}V!==null?(Lt=V.x,ne=V.y,Be=V.z):(Lt=0,ne=0,Be=0);let Se=lt.convert(U.format),on=lt.convert(U.type),Pt;U.isData3DTexture?(Gt.setTexture3D(U,0),Pt=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Gt.setTexture2DArray(U,0),Pt=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(U,0),Pt=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let vn=ht.getParameter(O.UNPACK_ROW_LENGTH),fe=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),Hi=ht.getParameter(O.UNPACK_SKIP_PIXELS),ln=ht.getParameter(O.UNPACK_SKIP_ROWS),zr=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Ee.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ee.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Ot),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Vt),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,re);let Si=S.isDataArrayTexture||S.isData3DTexture,Gi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let le=Bt.get(S),Je=Bt.get(U),Bn=Bt.get(le.__renderTarget),Ce=Bt.get(Je.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let We=0;We<wt;We++)Si&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(S).__webglTexture,X,re+We),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(U).__webglTexture,gt,Be+We)),O.blitFramebuffer(Ot,Vt,Ot+Ct,Vt+xt,Lt,ne,Lt+Ct,ne+xt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Bt.has(S)){let le=Bt.get(S),Je=Bt.get(U);ht.bindFramebuffer(O.READ_FRAMEBUFFER,H),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let Bn=0;Bn<wt;Bn++)Si?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,X,re+Bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,le.__webglTexture,X),Gi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Je.__webglTexture,gt,Be+Bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Je.__webglTexture,gt),X!==0?O.blitFramebuffer(Ot,Vt,Ot+Ct,Vt+xt,Lt,ne,Lt+Ct,ne+xt,O.COLOR_BUFFER_BIT,O.NEAREST):Gi?O.copyTexSubImage3D(Pt,gt,Lt,ne,Be+Bn,Ot,Vt,Ct,xt):O.copyTexSubImage2D(Pt,gt,Lt,ne,Ot,Vt,Ct,xt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gi?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Pt,gt,Lt,ne,Be,Ct,xt,wt,Se,on,Ee.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Pt,gt,Lt,ne,Be,Ee.width,Ee.height,wt,Se,Ee.data):O.texSubImage3D(Pt,gt,Lt,ne,Be,Ct,xt,wt,Se,on,Ee):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,gt,Lt,ne,Ct,xt,Se,on,Ee.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,gt,Lt,ne,Ee.width,Ee.height,Se,Ee.data):O.texSubImage2D(O.TEXTURE_2D,gt,Lt,ne,Ct,xt,Se,on,Ee);ht.pixelStorei(O.UNPACK_ROW_LENGTH,vn),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Hi),ht.pixelStorei(O.UNPACK_SKIP_ROWS,ln),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,zr),gt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Pt),ht.unbindTexture()},this.initRenderTarget=function(S){Bt.get(S).__webglFramebuffer===void 0&&Gt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Gt.setTextureCube(S,0):S.isData3DTexture?Gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Gt.setTexture2DArray(S,0):Gt.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){J=0,k=0,Q=null,ht.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Ke=Math.PI*2,te=(s,t,e)=>s<t?t:s>e?e:s,nn=(s,t,e)=>s+(t-s)*e,Ze=(s,t,e)=>{let n=te((e-s)/(t-s),0,1);return n*n*(3-2*n)},ed=s=>1-Math.pow(1-te(s,0,1),3),nd=s=>s>=1?1:1-Math.pow(2,-10*te(s,0,1)),id=s=>(s=te(s,0,1),s*s*s),il=s=>(s=te(s,0,1),s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2),se=(s,t,e,n)=>n>0?s+(t-s)*(1-Math.exp(-e*n)):t;function Ur(s){let t=s;return()=>(t=t*16807%2147483647,t/2147483647)}function Cn(s,t){let e=document.createElement("canvas");return e.width=Math.round(s),e.height=Math.round(t),e}function Fn(s,t={}){let e=new or(s);return e.colorSpace=t.linear?qn:je,e.anisotropy=t.aniso||8,t.repeat&&(e.wrapS=e.wrapT=Ai),e.generateMipmaps=t.mips!==!1,t.mips===!1&&(e.minFilter=en),e}var wy=new Et("#22C7B6"),j0=matchMedia("(max-width:559px),(max-width:759px) and (min-height:521px),(max-width:1099px) and (max-aspect-ratio:20/23)"),pn=()=>j0.matches;var Q0="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",sl=(s,t,e={})=>new Jt({vertexShader:Q0,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),rl=class{constructor(t){this.R=t,this.cam=new es(-1,1,1,-1,0,1),this.scene=new ni,this.quad=new qt(new dn(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad),this.bloom=!0,this.samples=4,this.levels=3,this.rt=null,this.mips=[];let e={value:null},n={value:new Tt};this.first=sl(`uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
      vec3 s(vec2 o){ vec3 c = texture2D(t, vUv + o * px).rgb; c = min(c, vec3(24.)); float l = max(c.r, max(c.g, c.b)); float k = max(l - 1.02, 0.); return c * (k / (k + 1.1)) / (1. + l * .10); }
      void main(){ gl_FragColor = vec4((s(vec2(-1.,-1.)) + s(vec2(1.,-1.)) + s(vec2(-1.,1.)) + s(vec2(1.,1.))) * .25, 1.); }`,{t:{value:null},px:{value:new Tt}}),this.down=sl("uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv).rgb * 4.; c += texture2D(t, vUv + px * vec2(-1.,-1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb + texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,1.)).rgb; gl_FragColor = vec4(c / 8., 1.); }",{t:e,px:n}),this.up=sl("uniform sampler2D t, b; uniform vec2 px; uniform float k; varying vec2 vUv; void main(){ vec3 c = texture2D(t, vUv + px * vec2(-2.,0.)).rgb + texture2D(t, vUv + px * vec2(2.,0.)).rgb + texture2D(t, vUv + px * vec2(0.,2.)).rgb + texture2D(t, vUv + px * vec2(0.,-2.)).rgb + 2. * (texture2D(t, vUv + px * vec2(-1.,1.)).rgb + texture2D(t, vUv + px * vec2(1.,1.)).rgb + texture2D(t, vUv + px * vec2(-1.,-1.)).rgb + texture2D(t, vUv + px * vec2(1.,-1.)).rgb); gl_FragColor = vec4(c / 12. * k + texture2D(b, vUv).rgb, 1.); }",{t:{value:null},b:{value:null},px:{value:new Tt},k:{value:1}}),this.final=sl(`uniform sampler2D t, b; uniform float uBloom, uExp, uFade, uSeed, uAspect; uniform float uFx; uniform vec2 pb, pt; varying vec2 vUv;
      vec3 neutral(vec3 c){ const float s0 = .8 - .04, ds = .15; float x = min(c.r, min(c.g, c.b)); float o = x < .08 ? x - 6.25 * x * x : .04; c -= o * .55; float p = max(c.r, max(c.g, c.b)); if (p < s0) return c; const float d = 1. - s0; float np = 1. - d * d / (p + d - s0); c *= np / p; float g = 1. - 1. / (ds * (p - np) + 1.); return mix(c, vec3(np), g); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uSeed) * 43758.5453); }
      vec3 T(vec2 o){ vec3 c = texture2D(t, vUv + o * pt).rgb; return c / (1. + max(c.r, max(c.g, c.b))); } float Y(vec3 c){ return dot(c, vec3(.3, .59, .11)); }
      // smooths stair-stepped edges on machines where drawing every edge four times costs too much
      vec3 edges(){ vec3 m = T(vec2(0.)); float a = Y(T(vec2(-1.))), b = Y(T(vec2(1., -1.))), d = Y(T(vec2(-1., 1.))), e = Y(T(vec2(1.))), y = Y(m), lo = min(y, min(min(a, b), min(d, e))), hi = max(y, max(max(a, b), max(d, e))); if (hi - lo > max(.012, hi * .07)) { vec2 g = vec2((d + e) - (a + b), (a + d) - (b + e)); g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a + b + d + e) * .03125, .0078)), -8., 8.); vec3 A = .5 * (T(g * -.1667) + T(g * .1667)), B = A * .5 + .25 * (T(g * -.5) + T(g * .5)); float q = Y(B); m = q < lo || q > hi ? A : B; } return m / max(1. - max(m.r, max(m.g, m.b)), .02); }
      void main(){ vec3 c = uFx > .5 ? edges() : texture2D(t, vUv).rgb; if (uBloom > 0.) c += (texture2D(b, vUv + pb * vec2(.5, .25)).rgb + texture2D(b, vUv + pb * vec2(-.25, .5)).rgb + texture2D(b, vUv + pb * vec2(-.5, -.25)).rgb + texture2D(b, vUv + pb * vec2(.25, -.5)).rgb) * .25 * uBloom; c *= uExp; vec2 q = (vUv - .5) * vec2(mix(1., uAspect, .35), 1.); c *= 1. - .34 * smoothstep(.32, .98, length(q)); c = neutral(max(c, 0.)) * uFade;
        c = mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); c += (h(gl_FragCoord.xy) - .5) / 170.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},uBloom:{value:.92},pb:{value:new Tt},pt:{value:new Tt},uFx:{value:0},uExp:{value:1},uFade:{value:1},uSeed:{value:0},uAspect:{value:1}})}size(t,e){if(this.w===t&&this.h===e&&this.rt&&this.rt.samples===this.samples)return;this.w=t,this.h=e,this.dispose();let n={type:bn,depthBuffer:!0,samples:this.samples,colorSpace:$i};this.rt=new un(t,e,n);let i=t>>2,r=e>>2;this.mips=[];for(let a=0;a<=this.levels;a++)this.mips.push([0,1].map(()=>new un(Math.max(2,i),Math.max(2,r),{type:bn,depthBuffer:!1}))),i>>=1,r>>=1}warm(){let t=this.R,e=i=>{let r=new ni;return i.forEach(a=>{let o=new qt(this.quad.geometry,a);o.frustumCulled=!1,r.add(o)}),r};t.setRenderTarget(this.mips[0][0]);let n=t.compileAsync(e([this.first,this.down,this.up]),this.cam);return t.setRenderTarget(null),Promise.all([n,t.compileAsync(e([this.final]),this.cam)])}dispose(){this.rt&&this.rt.dispose(),this.mips.forEach(t=>t.forEach(e=>e.dispose()))}pass(t,e){this.quad.material=t,this.R.setRenderTarget(e),this.R.render(this.scene,this.cam)}render(t,e,n){let i=this.R;i.setRenderTarget(this.rt),i.clear(),i.render(t,e);let r=this.final.uniforms;if(this.bloom){let o=this.mips;this.first.uniforms.t.value=this.rt.texture,this.first.uniforms.px.value.set(1/this.w,1/this.h),this.pass(this.first,o[0][0]);for(let c=1;c<o.length;c++)this.down.uniforms.t.value=o[c-1][0].texture,this.down.uniforms.px.value.set(1/o[c-1][0].width,1/o[c-1][0].height),this.pass(this.down,o[c][0]);let l=o[o.length-1][0];for(let c=o.length-2;c>=0;c--){let h=this.up.uniforms;h.t.value=l.texture,h.b.value=o[c][0].texture,h.px.value.set(1/l.width,1/l.height),h.k.value=1.05,this.pass(this.up,o[c][1]),l=o[c][1]}r.b.value=l.texture,r.pb.value.set(1/l.width,1/l.height)}r.t.value=this.rt.texture,r.pt.value.set(1/this.w,1/this.h),r.uFx.value=this.samples?0:1,r.uSeed.value=n||0,r.uAspect.value=this.w/this.h;let a=r.uBloom.value;this.bloom||(r.uBloom.value=0),this.pass(this.final,null),r.uBloom.value=a}};function sd(s,t={}){let e=new ni,n=new qt(new Pi(60,48,24),new Jt({side:Xe,depthWrite:!1,vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec3 p; void main(){ float y = normalize(p).y; vec3 c = mix(vec3(.010,.020,.034), vec3(.022,.040,.064), smoothstep(-.1, .9, y)); c += vec3(.02,.30,.27) * exp(-abs(y + .10) * 9.) * .75; c += vec3(.42,.26,.13) * exp(-abs(y + .16) * 16.) * .30; c = mix(c, vec3(.004,.010,.016), 1. - smoothstep(-.5, -.14, y)); gl_FragColor = vec4(c, 1.); }"}));e.add(n);let i=(o,l,c,h,u,d=0,f=1)=>{let x=new qt(new dn(o,l),new Jt({side:Ve,transparent:!0,blending:qe,depthWrite:!1,uniforms:{c:{value:new Et(...h).multiplyScalar(u)},s:{value:f}},vertexShader:"varying vec2 u; void main(){ u = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 c; uniform float s; varying vec2 u; void main(){ vec2 a = 1. - pow(abs(u), vec2(mix(10., 2., s))); gl_FragColor = vec4(c * a.x * a.y, 1.); }"}));return x.position.set(...c),x.lookAt(0,0,0),x.rotateZ(d),e.add(x),x};i(12,7,[0,12,3],[.9,.96,1],1.5),i(1.7,18,[-13,1.5,5],[1,.98,.95],17,0,.7),i(1.6,18,[13,1.5,4],[.82,.93,1],16,0,.7);for(let[o,l,c,h]of[[-22.5,2,.55,1.5],[-29,3,1.5,.85],[-47,3,1.1,1.6],[24,2,.55,1.4],[31,3,1.6,.8],[50,3,1.2,1.5]]){let u=o*Math.PI/180,d=l*Math.PI/180;i(c,11,[14*Math.sin(u)*Math.cos(d),14*Math.sin(d),14*Math.cos(u)*Math.cos(d)],[.88,.96,1],h,o<0?-.34:.34,.35)}i(5,12,[6.4,1.5,-12.5],[.1,.92,.82],2.9),i(3.2,12,[-7.4,2.5,-12],[.8,.92,1],1.5),i(3,9,[13,3,-6],[.7,.9,1],4),i(3,9,[-13,3,-6],[1,.92,.84],3.4),i(12,2.4,[0,-5.5,12],[.3,.95,.88],.55),i(.7,.7,[5,8,11],[1,1,1],34,0,.4),i(.6,.6,[-6,9,8],[1,.96,.9],30,0,.4);let r=new Hs(s),a=r.fromScene(e,0,.1,100,{size:t.size||512});return r.dispose(),e.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.texture}var Mn=5.6,Yn=1.06,ls=Math.asin(Yn/Mn),Fr=-Mn*Math.cos(ls),Yc=.4,al=12,On=6,tx=new N(0,Fr,0);function wn(s,t,e=0,n=new N){let i=ls+s/Mn,r=Mn+e;return n.set(r*Math.sin(i)*Math.sin(t),Fr+r*Math.cos(i),-r*Math.sin(i)*Math.cos(t))}var Pn=s=>s<=30?.16+3.55*Math.sqrt(s/30):4.15+.55*Math.min(1,Math.log2(s/30)/3.6),$c=`precision highp float;
#define R ${Mn.toFixed(4)}
#define TH0 ${ls.toFixed(6)}
#define PITCH ${Yc.toFixed(3)}
#define AVE ${al.toFixed(1)}
#define PI2 6.28318530718
uniform float uT, uOn, uFlat, uDay, uAlive, uCy; uniform vec4 uP[${On}]; uniform vec3 uPc[${On}]; uniform vec3 uSun, uSunV, uGlow, uAtmo;
float sq(float x){ return x * x; }
float h1(float p){ return fract(sin(p * 127.1 + 11.7) * 43758.5453); }
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`,rd="vec3 haze(vec3 c, vec3 up, vec3 V, float k){ float f = pow(max(1. - max(dot(up, V), 0.), 1e-5), 3.2); float sun = pow(max(dot(-V, normalize(uSunV + vec3(0., .12, 0.))), 0.), 5.); vec3 a = uAtmo * (.34 + .30 * uDay) + vec3(1.0, .50, .22) * sun * (.10 + 1.5 * uDay); return mix(c, a, clamp(f * k, 0., 1.)); }",ex="varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",nx=$c+rd+`uniform float uRg, uRmax; uniform vec4 uRings; varying vec3 vW;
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
  for (int i = 0; i < ${On}; i++) { float d = s - uP[i].x, w = uP[i].z; float b = exp(-d * d / (w * w)); float tail = d < 0. ? exp(d * 1.5) : 0.; wave += uPc[i] * uP[i].y * (b * (.42 + 1.5 * road) + tail * .16 * (.4 + road)); hot += b * uP[i].y; }
  col += wave;
  float on = (1. - smoothstep(uOn - .8, uOn, s)); col *= mix(.10, 1., on); col += vec3(.10, 1.1, .95) * exp(-sq((s - uOn) / .22)) * step(.02, uOn) * step(uOn, 7.6);
  float nl = max(dot(n, uSun), 0.); col += (vec3(.060, .062, .066) * (1. - .35 * road)) * vec3(1.9, .98, .50) * nl * uDay * 2.6; col += vec3(.010, .016, .026) * max(dot(n, normalize(vec3(-.5, .8, .35))), 0.);
  vec3 plain = vec3(.0055, .010, .017) + vec3(.02, .22, .20) * line(ds, .004, px) * .35 + uGlow * gl * .12 + wave * .35; col = mix(col, plain, uFlat);
  gl_FragColor = vec4(haze(col, n, V, .62), 1.);
}`,ix=$c+`attribute vec4 aA, aB; varying vec3 vL, vN, vW, vU; varying vec4 vS; varying vec2 vD; varying vec3 vWave;
void main(){
  float s = aA.x, phi = aA.y; float grow = (1. - smoothstep(uOn - 1.0, uOn, s)); grow = grow * grow * (3. - 2. * grow) * (1. - uFlat); float bump = 0.; vWave = vec3(0.);
  for (int i = 0; i < ${On}; i++) { float d = s - uP[i].x, w = uP[i].z * 1.35; float b = exp(-d * d / (w * w)) * uP[i].y; bump += b; vWave += uPc[i] * b; }
  float hh = aB.x * grow * (1. + bump * .55) * (1. + .035 * uAlive * sin(uT * 1.3 + aB.y * 40.)); vec3 l = vec3(position.x * aA.z, position.y * hh, position.z * aA.w);
  float th = TH0 + s / R, st = sin(th), ct = cos(th), sp = sin(phi), cp = cos(phi); vec3 up = vec3(st * sp, ct, -st * cp), e1 = vec3(cp, 0., sp), e2 = vec3(-ct * sp, st, ct * cp);
  vec3 w = vec3(0., uCy, 0.) + up * (R - .004 + l.y) + e1 * l.x + e2 * l.z; vL = vec3(l.x, position.y * aB.x, l.z); vN = up * normal.y + e1 * normal.x + e2 * normal.z; vU = up; vW = w; vS = vec4(aB.yz, abs(normal.x) > .5 ? 1. : 0., aB.w); vD = vec2(aA.z, aA.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (grow < .004) gl_Position = vec4(2., 2., 2., 1.);
}`,sx=$c+rd+`varying vec3 vL, vN, vW, vU; varying vec4 vS; varying vec2 vD; varying vec3 vWave;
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
    float pat = mix(win * lit * br, occ * .21, smoothstep(.30, .85, a));
    vec3 body = vec3(.0062, .0115, .0200) * (.50 + .9 * y / max(H, .01)); body += vec3(.020, .040, .058) * max(dot(N, normalize(vec3(-.55, .35, .60))), 0.) * .60; body += vec3(.06, .15, .20) * fres * .26;
    col = body + wc * pat * .95 * (1. - .35 * uDay) + mix(vec3(.10, .44, .40), vec3(.55, .34, .17), step(.5, h1(seed * 3.))) * exp(-y * 27.) * .24;
    float crown = smoothstep(H - .0095, H - .0070, y) * step(.80, h1(seed * 13.)); vec3 cc = mix(vec3(.10, 1.0, .86), mix(vec3(1.2, .80, .38), vec3(.95, .98, 1.), step(.6, h1(seed * 29.))), step(.5, h1(seed * 17.))); col += cc * crown * 1.15 * min(1., .012 / max(fwidth(y), 1e-5));
    col += wv * (.10 + win * .95 + smoothstep(.0, 1., y / max(H, .01)) * .28); col += vec3(.115, .108, .104) * vec3(2.1, 1.02, .50) * day * 3.0 * (.45 + .55 * smoothstep(0., .8, y / max(H, .01))) * (1. - .5 * win) + vec3(2.4, 1.15, .52) * win * day * .75;
  } else {
    float e = min(vD.x * .5 - abs(vL.x), vD.y * .5 - abs(vL.z)), pw = fwidth(e) + 1e-5; float ed = (1. - smoothstep(.0035, .0035 + pw * 1.2, e)) * min(1., .006 / pw);
    col = vec3(.0072, .0128, .0205) + vec3(.02, .04, .055) * fres * .5; col += mix(vec3(.05, .52, .46), vec3(.10, .15, .20), step(.36, tint)) * ed * .55 + clamp(vWave, 0., 4.) * (.20 + ed * 1.5); col += vec3(.115, .108, .104) * vec3(2.1, 1.02, .50) * day * 2.2;
    float bc = step(.93, seed) * (1. - smoothstep(.004, .010, length(vL.xz))) * step(.25, H); col += vec3(2.6, .30, .16) * bc * (.35 + .65 * step(.5, fract(uT * .6 + seed * 9.)));
  }
  float s0 = length(vW.xz); col += uGlow * (uCy > -7. ? 1. : 0.) * exp(-max(s0 - ${Yn.toFixed(2)}, 0.) * 1.7) * max(dot(N, normalize(vec3(-vW.x, .55, -vW.z))), 0.) * .13;
  gl_FragColor = vec4(haze(col, up, V, mix(.30, .10, clamp(vL.y * 3., 0., 1.)) + .06 * uDay), 1.);
}`,rx=`precision highp float; uniform vec3 uSunV, uAtmo; uniform float uDay, uRise, uCy, uWarm; varying vec3 vD;
void main(){ vec3 rd = normalize(vD), oc = cameraPosition - vec3(0., uCy, 0.); float b = dot(oc, rd), cl = b < 0. ? sqrt(max(dot(oc, oc) - b * b, 0.)) : length(oc); float alt = max(cl - ${Mn.toFixed(3)}, 0.); float sun = max(dot(rd, uSunV), 0.);
  vec3 col = mix(vec3(.0016, .0034, .0074), vec3(.0036, .0092, .0170), exp(-alt * .55)); float az = pow(max(dot(normalize(rd.xz + 1e-4), normalize(uSunV.xz + 1e-4)), 0.), 5.);
  col += uAtmo * (exp(-alt * 9.) * (.85 + .5 * uDay) + exp(-alt * 2.4) * (.10 + .12 * uDay)); col += vec3(1.05, .50, .24) * (exp(-alt * mix(13., 4.2, uDay)) * (.42 * uWarm + .95 * uDay) + exp(-alt * mix(2.6, 1.5, uDay)) * (.012 * uWarm + .085 * uDay)) * az * uRise; col += vec3(1., .80, .55) * (pow(sun, 2600.) * (10. * uWarm + 13. * uDay) + pow(sun, 260.) * .42 * uDay + pow(sun, 34.) * (.16 * uWarm + .34 * uDay)) * uRise * smoothstep(-.02, .06, cl - ${Mn.toFixed(3)});
  gl_FragColor = vec4(col, 1.); }`,ol=class{constructor(t,e={}){let n=!!e.small;this.root=new be,t.add(this.root);let i=this.U={uT:{value:0},uOn:{value:0},uFlat:{value:0},uDay:{value:0},uAlive:{value:1},uSun:{value:new N(.7,-.12,-.7).normalize()},uSunV:{value:new N(-.2,-.12,-.97).normalize()},uWarm:{value:1},uGlow:{value:new Et(.35,.75,.85)},uAtmo:{value:new Et(.03,.205,.235)},uP:{value:Array.from({length:On},()=>new ue(-9,0,.3,0))},uPc:{value:Array.from({length:On},()=>new Et(.1,1,.85))},uRg:{value:0},uRmax:{value:9},uRise:{value:1},uCy:{value:Fr},uRings:{value:new ue(Pn(5),Pn(10),Pn(20),Pn(30))}};this.pulses=Array.from({length:On},()=>({t:-99,v:2.4,k:0,w:.3})),this.pi=0,this.time=0;let r=new Pi(Mn,n?120:176,n?60:84,0,Ke,ls,2.25-ls);this.ground=new qt(r,new Jt({vertexShader:ex,fragmentShader:nx,uniforms:i})),this.ground.position.copy(tx),this.ground.renderOrder=2,this.root.add(this.ground),this.buildings(n);let a=this.sky=new qt(new Pi(60,40,24),new Jt({side:Xe,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }",fragmentShader:rx}));a.frustumCulled=!1,a.renderOrder=3,t.add(a),this.stars(t,n?700:1300)}buildings(t){let e=Ur(20261224),n=[],i=[],r=t?13:15;for(let u=0;u<r;u++){let d=u*Yc+.045,f=Yc-.09,x=d+f/2,M=Mn*Math.sin(ls+x/Mn),p=Ke/al*M-.11,m=Math.max(1,Math.round(p/.42)),b=p/m;for(let A=0;A<al;A++)for(let w=0;w<m;w++){let R=e(),E=R<.3?1:R<.82?2:3,g=e()<.34?1:2,y=(b-.035)/E,D=f/g;for(let P=0;P<E;P++)for(let B=0;B<g;B++){if(e()<(x<.5?.1:.055))continue;let z=d+D*(B+.5),F=-p/2+b*(w+.5)+(P-(E-1)/2)*y,H=(A+.5)/al*Ke+F/M,q=Ze(.1,2.5,z),J=1-.3*Ze(3.4,5.6,z),k=(.062+.3*q*J)*(.45+1.05*Math.pow(e(),1.6));e()<.055*q&&(k*=1.75+e()*.5),k=Math.min(k,.88);let Q=y*(.8+.14*e()),Y=D*(.8+.14*e()),nt=e(),vt=e();if(n.push(z,H,Q,Y),i.push(k,nt,vt,k),k>.24&&e()<.55){let bt=.56+e()*.2,Ft=k*(1.12+e()*.16);n.push(z,H,Q*bt,Y*bt),i.push(Ft,nt*7.3%1,vt,Ft)}}}}let a=new An(1,1,1);a.translate(0,.5,0);let o=new yi,l=[];for(let u=0;u<36;u++)u>=18&&u<24||l.push(a.index.array[u]);o.setIndex(l),o.setAttribute("position",a.attributes.position),o.setAttribute("normal",a.attributes.normal);let c=this.total=n.length/4;this.sA=new Float32Array(n),this.sB=new Float32Array(i),this.at=new Float32Array(c*3);for(let u=0;u<c;u++){let d=ls+n[u*4]/Mn,f=n[u*4+1],x=Mn+i[u*4]*.5;this.at.set([Math.sin(d)*Math.sin(f)*x,Math.cos(d)*x,-Math.sin(d)*Math.cos(f)*x],u*3)}this.dist=new Float32Array(c);let h=u=>{let d=new ri(new Float32Array(u),4);return d.setUsage(Pr),d};o.setAttribute("aA",h(n)),o.setAttribute("aB",h(i)),o.instanceCount=c,this.towers=new qt(o,new Jt({vertexShader:ix,fragmentShader:sx,uniforms:this.U})),this.towers.frustumCulled=!1,this.towers.renderOrder=1,this.root.add(this.towers),this.count=o.instanceCount}view(t,e){let n=t.position,i=this.U.uCy.value,r=t.matrixWorld.elements,a=this.last||(this.last={x:9e9}),o=Math.abs(n.x-a.x)+Math.abs(n.y-a.y)+Math.abs(n.z-a.z)+Math.abs(i-a.cy)+6*(Math.abs(r[8]-a.a)+Math.abs(r[9]-a.b)+Math.abs(r[10]-a.c))+Math.abs(t.fov-a.f)*.1+Math.abs(t.projectionMatrix.elements[8]-a.o)*2;if(!e&&o<.22)return;Object.assign(a,{x:n.x,y:n.y,z:n.z,cy:i,a:r[8],b:r[9],c:r[10],f:t.fov,o:t.projectionMatrix.elements[8]});let l=this.fr||(this.fr=new ai),c=this.mx||(this.mx=new he);l.setFromProjectionMatrix(c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let h=l.planes,u=this.total,d=this.at,f=this.dist,x=[],M=n.x,p=n.y-i,m=n.z,b=Math.hypot(M,p,m),A=Math.max(-1,Math.min(1,Mn/b)),w=Math.acos(A);for(let D=0;D<u;D++){let P=d[D*3],B=d[D*3+1],z=d[D*3+2],F=Math.hypot(P,B,z),H=this.sB[D*4];if(Math.acos(Math.max(-1,Math.min(1,(P*M+B*p+z*m)/(F*b))))>w+Math.acos(Mn/(Mn+H*1.7))+.06)continue;let q=!0,J=B+i;for(let k=0;k<4&&q;k++){let Q=h[k];q=Q.normal.x*P+Q.normal.y*J+Q.normal.z*z+Q.constant>-(H+.55)}q&&(f[D]=(P-M)*(P-M)+(B-p)*(B-p)+(z-m)*(z-m),x.push(D))}x.sort((D,P)=>f[D]-f[P]);let R=this.towers.geometry,E=R.attributes.aA,g=R.attributes.aB,y=x.length;for(let D=0;D<y;D++){let P=x[D]*4,B=D*4;for(let z=0;z<4;z++)E.array[B+z]=this.sA[P+z],g.array[B+z]=this.sB[P+z]}for(let D of[E,g])D.clearUpdateRanges(),D.addUpdateRange(0,Math.max(4,y*4)),D.needsUpdate=!0;R.instanceCount=y,this.count=y}stars(t,e){let n=Ur(77),i=new Float32Array(e*3),r=new Float32Array(e*2);for(let o=0;o<e;o++){let l=n()*1.5-.5,c=n()*Ke,h=Math.sqrt(Math.max(0,1-Math.min(1,l*l)));i.set([h*Math.cos(c)*50,l*50,h*Math.sin(c)*50],o*3),r.set([Math.pow(n(),5),n()],o*2)}let a=new Le;a.setAttribute("position",new ve(i,3)),a.setAttribute("k",new ve(r,2)),this.uStar={uT:this.U.uT,uPx:{value:1},uK:{value:1}},this.star=new Ji(a,new Jt({transparent:!0,depthWrite:!1,blending:qe,uniforms:this.uStar,vertexShader:"attribute vec2 k; uniform float uT, uPx; varying float b; void main(){ vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; float tw = .72 + .28 * sin(uT * (.6 + k.y * 2.2) + k.y * 60.); b = (.10 + .95 * k.x) * tw; gl_PointSize = (1.05 + 2.1 * k.x) * uPx; }",fragmentShader:"uniform float uK; varying float b; void main(){ float d = length(gl_PointCoord - .5); float a = (1. - smoothstep(.08, .5, d)); gl_FragColor = vec4(vec3(.82, .92, 1.) * a * b * uK, 1.); }"})),this.star.frustumCulled=!1,this.star.renderOrder=-9,t.add(this.star)}drop(t){this.dropY=t,this.ground.position.y=Fr-t,this.U.uCy.value=Fr-t}pulse(t={}){let e=this.pi=(this.pi+1)%On,n=this.pulses[e];n.t=this.time-(t.delay?-t.delay:0),n.v=t.v||2.5,n.k=t.k||1,n.w=t.w||.3,n.s0=t.s0||-.55,this.U.uPc.value[e].copy(t.color||new Et(.1,1,.85))}update(t){this.time+=t,this.U.uT.value=this.time,this.pulses.forEach((e,n)=>{let i=this.time-e.t,r=this.U.uP.value[n];if(i<0||i>4.2||e.k<=0){r.y=0,r.x=-9;return}r.x=e.s0+e.v*i,r.y=e.k*Math.pow(1-i/4.2,1.35)*Ze(0,.12,i),r.z=e.w*(1+i*.28)})}};function ad(s){let t={uT:s.uT,uP:s.uP,uPc:s.uPc,uGlow:s.uGlow,uDay:s.uDay,uOnk:{value:0},uScr:{value:new Et(.5,.62,.75)},uTint:{value:.7},uMark:{value:1}},e=new qt(new ji(Yn+.004,160),new Jt({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:t,vertexShader:"varying vec3 vP, vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; uniform float uT, uOnk, uTint, uDay, uMark; uniform vec4 uP[${On}]; uniform vec3 uPc[${On}]; uniform vec3 uGlow, uScr; varying vec3 vP, vW;
      float sq(float x){ return x * x; } float p6(float x){ x = x * x; return x * x * x; }
      float arc(vec2 p, float r, float w, float a0){ float a = atan(p.y, p.x); float d = abs(length(p) - r); if (abs(a) < a0) { vec2 e = r * vec2(cos(a0), sin(a0)); d = length(vec2(p.x, abs(p.y)) - e); } return d - w; }
      void main(){ vec2 p = vP.xy; float r = length(p), z = -vP.y; vec3 V = normalize(cameraPosition - vW); float fr = pow(max(1. - max(V.y, 0.), 1e-5), 4.);
        float aa = fwidth(r) * 1.2 + 1e-5; vec3 e = vec3(0.); float k1 = 0., k2 = 0.;
        for (int i = 0; i < ${On}; i++) { float d = (r - ${Yn.toFixed(3)}) - uP[i].x; float b = exp(-d * d / .018) * uP[i].y; e += uPc[i] * b * .42; k1 += exp(-sq((.560 - ${Yn.toFixed(3)} - uP[i].x) / .16)) * uP[i].y; k2 += exp(-sq((.880 - ${Yn.toFixed(3)} - uP[i].x) / .16)) * uP[i].y; }
        float d1 = arc(p, .560, .0125, .663), d2 = arc(p, .880, .0125, .663); float a1 = 1. - smoothstep(-aa, aa, d1), a2 = 1. - smoothstep(-aa, aa, d2);
        vec3 teal = vec3(.050, .90, .74); float br = .88 + .12 * sin(uT * 1.6); e += teal * uMark * uOnk * (a1 * (1.55 * br + 3.2 * k1) + a2 * (1.15 * br + 3.2 * k2) + exp(-max(d1, 0.) * 26.) * (.075 + .22 * k1) + exp(-max(d2, 0.) * 26.) * (.060 + .22 * k2));
        float edge = 1. - smoothstep(.0045, .0045 + aa, abs(r - ${(Yn-.012).toFixed(3)})); e += teal * edge * .55 * uOnk;
        e += uScr * exp(-(p.x * p.x / .20 + sq(max(z - .18, 0.)) / .34)) * step(0., z + .02) * .085 * uOnk; e += teal * exp(-(p.x * p.x / .11 + z * z / .045)) * .20 * uOnk;
        float sh = exp(-(p6(p.x / .36) + p6(z / .215))); e *= 1. - .85 * sh; float al = mix(uTint, .94, smoothstep(.25, 1., r / ${Yn.toFixed(3)})) * (1. - .22 * fr); al = mix(al, .97, sh * .6);
        vec3 base = vec3(.0048, .0088, .0145) + vec3(.05, .046, .040) * uDay; gl_FragColor = vec4(base * al + e, al); }`}));return e.rotation.x=-Math.PI/2,e.renderOrder=-1,e.u=t,e}async function od(s){let t=await(typeof s=="string"?fetch(s).then(o=>{if(!o.ok)throw new Error("model "+o.status);return o.text()}):s()),e=Uint8Array.from(atob(t.trim()),o=>o.charCodeAt(0)),n=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=new Uint32Array(n,0,1)[0],r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,i))),a=4+i;for(let o of Object.values(r.kinds))for(let l of o.meshes){let c=new Le,h=new Uint16Array(n,a+l.o[0],l.v*3),u=new Float32Array(l.v*3);for(let f=0;f<u.length;f++)u[f]=l.lo[f%3]+h[f]/65535*l.sz[f%3];c.setAttribute("position",new ve(u,3)),c.setAttribute("normal",new ve(new Int8Array(n,a+l.o[1],l.v*3),3,!0)),c.setIndex(new ve(l.b?new Uint32Array(n,a+l.o[2],l.i):new Uint16Array(n,a+l.o[2],l.i),1));let d=new Float32Array(l.v*2);for(let f=0;f<l.v;f++)d[f*2]=(u[f*3]+u[f*3+2])*1.6,d[f*2+1]=l.p==="base"?u[f*3+2]*7:u[f*3+1]*7;c.setAttribute("uv",new ve(d,2)),l.g=c}return r.kinds}var ll={black:{metal:[.082,.09,.104],rough:.38,letter:[.95,.98,1],polish:[.72,.74,.78]},silver:{metal:[.6,.615,.64],rough:.3,letter:[.01,.012,.016],polish:[.05,.055,.065]}};function ld(s){let t=Cn(256,256),e=t.getContext("2d"),n=Ur(9);e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let c=0;c<1500;c++){let h=n()*256,u=n(),d=40+n()*216,f=n()*256;e.fillStyle=`rgba(${u>.5?"255,255,255":"0,0,0"},${.03+n()*.1})`,e.fillRect(f,h,d,.6+n()),e.fillRect(f-256,h,d,.6+n())}let i=Fn(t,{linear:!0,repeat:!0,aniso:16}),r=(c,h,u,d={})=>new Ii({color:new Et(...c),roughness:h,metalness:u,envMap:s,envMapIntensity:1,...d}),a=(c,h=1)=>{let u=new si({toneMapped:!1});return u.color.setRGB(c[0]*h,c[1]*h,c[2]*h),u.userData.base=u.color.clone(),u},o=[.03,.8,.66],l={metal:r(ll.black.metal,.4,1,{roughnessMap:i,bumpMap:i,bumpScale:.22}),polish:r(ll.black.polish,.14,1),letter:a(ll.black.letter),dark:r([.012,.013,.016],.42,.3),hole:r([.0015,.0015,.002],.9,0,{envMapIntensity:.2}),seam:r([.02,.022,.026],.22,1),black:r([.0022,.0026,.0032],.4,0),screen:new si({color:198155,toneMapped:!1}),led:a(o,3.1),ledsoft:a(o,1.7),steel:r([.27,.285,.31],.34,1),lining:r([.045,.052,.062],.46,.8),alu:r([.58,.595,.62],.34,1),pcb:r([.004,.075,.062],.32,.1),chip:r([.014,.014,.017],.34,.1),flex:r([.48,.235,.045],.36,.7),light:a([.9,.96,1],.82),lens:a([1,.97,.92],1.7),gold:r([.85,.57,.18],.2,1),blade:r([.022,.024,.029],.28,0),rubber:r([.014,.014,.016],.6,0),cone:r([.034,.036,.041],.44,.1),cable:r([.6,.62,.66],.38,0),cableT:r([.018,.47,.4],.38,0),glass:new mr({color:0,roughness:.035,metalness:0,envMap:s,envMapIntensity:1.15,specularIntensity:1,ior:1.52,transparent:!0,blending:qe,depthWrite:!1}),touch:new Jt({transparent:!0,depthWrite:!1,side:Ve,uniforms:{uT:{value:0},uK:{value:0},uY:{value:1.4}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float uT, uK, uY; varying vec3 p; float ln(float v){ float f = abs(fract(v) - .5), a = fwidth(v); return (1. - smoothstep(.035, .035 + a * 1.2, f)) * min(1., .09 / max(a, 1e-4)); } void main(){ vec2 q = p.xy * 58.; float g = max(ln(q.x + q.y), ln(q.x - q.y)); float sw = (p.y - uY + .55 - fract(uT * .16) * 1.1) / .06; float sweep = exp(-sw * sw); gl_FragColor = vec4(vec3(.05, .85, .72) * (g * (.55 + 2.2 * sweep) + .035), (.10 + g * .35) * uK); }"})};l.halo=new Jt({transparent:!0,depthWrite:!1,side:Ve,blending:qe,uniforms:{k:{value:1}},vertexShader:"attribute vec2 hs; varying vec2 p, h; void main(){ p = position.xy; h = hs; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float k; varying vec2 p, h; void main(){ vec2 a = max(fwidth(p), vec2(1e-6)); float hy = max(h.y, a.y * .95); float c = (1. - smoothstep(hy - a.y * .5, hy + a.y * .5, abs(p.y))) * (1. - smoothstep(h.x - a.x, h.x, abs(p.x))); float d = length(max(abs(p) - h, 0.)), e = 1. - smoothstep(.05, .085, d); gl_FragColor = vec4(vec3(.036, .86, .72) * (c * 1.12 + (exp(-d / .0075) * .34 + exp(-d / .030) * .10) * e) * k, 1.); }"}),l.uPx={value:1400};for(let c of[l.led,l.ledsoft])c.onBeforeCompile=h=>{h.uniforms.uPx=l.uPx,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
uniform float uPx;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{ float d = -(modelViewMatrix * vec4(transformed, 1.)).z; transformed += normal * min(.004, d / uPx * .55); }`)};return l.setFinish=(c,h)=>{l.fin=ll[c],l.finK=c,h&&l.blend(1)},l.blend=c=>{let h=l.fin;if(!h)return;let u=(d,f)=>{d.r+=(f[0]-d.r)*c,d.g+=(f[1]-d.g)*c,d.b+=(f[2]-d.b)*c};u(l.metal.color,h.metal),u(l.polish.color,h.polish),u(l.letter.color,h.letter),l.metal.roughness+=(h.rough-l.metal.roughness)*c},l.env=c=>{for(let h of Object.values(l))h&&h.isMeshStandardMaterial&&(h.userData.e0===void 0&&(h.userData.e0=h.envMapIntensity),h.envMapIntensity=h.userData.e0*c)},l.hi=[],l.lo=[],l.plain=!1,l.simple=c=>{l.plain=c,l.hi.forEach(h=>{h.visible=!c}),l.lo.forEach(h=>{h.visible=c})},l.name=new si({transparent:!0,depthWrite:!1,toneMapped:!1}),l.name.color=l.letter.color,l.setFinish("black",!0),l}var Kc={glass:.98,frit:.98,touch:.78,display:.58,screen:.58,backlight:.38,line:.56,panel:.56,chassis:.17,speakers:.24,frame:0,base:0,computer:-.24,network:-.24,power:-.24,fans:-.24,blades0:-.24,blades1:-.24,wiring:-.24,door:-.52};function Or(s,t,e,n={}){let i=new be,r={},a=t.info;for(let o of t.meshes){if(n.skip&&n.skip.includes(o.p))continue;let l=r[o.p]||(r[o.p]=new be);l.parent||(l.name=o.p,i.add(l));let c=new qt(o.g,o.p==="door"&&o.m==="hole"?e.lining:e[o.m]||e.dark);if(c.name=o.p+":"+o.m,o.m==="glass"&&(c.renderOrder=2),o.m==="touch"&&(c.renderOrder=4),l.add(c),o.p==="panel"&&(o.m==="letter"||o.m==="hole")&&(e.hi.push(c),c.visible=!e.plain,o.m==="letter")){let h=new qt(new dn(o.sz[0],o.sz[1]),e.name);h.position.set(o.lo[0]+o.sz[0]/2,o.lo[1]+o.sz[1]/2,o.lo[2]+o.sz[2]*.7),h.renderOrder=2,h.visible=e.plain,e.lo.push(h),l.add(h)}}for(let o of t.meshes)if(o.m==="led"&&(o.p==="line"||o.p==="base")&&r[o.p]){let l=o.sz[0],c=o.sz[1],h=new dn(l+.17,c+.17),u=new qt(h,e.halo);h.setAttribute("hs",new ve(new Float32Array([l/2,c/2,l/2,c/2,l/2,c/2,l/2,c/2]),2)),u.position.set(o.lo[0]+l/2,o.lo[1]+c/2,Math.max(o.lo[2]+o.sz[2],a.zf)+9e-4),u.renderOrder=3,u.name="halo",r[o.p].add(u)}for(let o of["blades0","blades1"])if(r[o]){let l=new N(o==="blades0"?.075:.175,a.scy-.1,0),c=r[o].children[0];(c.geometry=c.geometry.clone()).translate(-l.x,-l.y,0),c.position.set(l.x,l.y,0)}return{root:i,parts:r,info:a,kind:s}}var Zc=["touch","display","backlight","chassis","speakers","computer","network","power","fans","blades0","blades1","wiring"];function cd(s,t,e=1){for(let n in s.parts){let i=Kc[n];if(i===void 0)continue;let r=i<0,a=Math.abs(i),o=Math.max(0,Math.min(1,r?t*1.25-.25*(1-a/.52):t*1.35-.35*(1-a/.98)));s.parts[n].position.z=i*e*(o*o*(3-2*o)),Zc.includes(n)&&(s.parts[n].visible=t>.002)}}var Jc=-Math.PI/2,Bi={eat:"#FFC25C",coffee:"#FF9A5A",todo:"#4FF0DA",essentials:"#7FA4FF",getting:"#B99BFF",hotel:"#FFFFFF"},cl=class{constructor(t,e,n){this.list=Object.entries(e).map(([u,d])=>({id:u,...d,a:d.a+Jc,s:Pn(d.m),on:0,onT:0,sel:0,selT:0,delay:0,h:.52+.2*((d.a*7.3%1+1)%1)})),this.by={},this.list.forEach(u=>{this.by[u.id]=u});for(let u=0;u<40;u++)for(let d of this.list)for(let f of this.list){if(d===f)continue;let x=wn(d.s,d.a),M=wn(f.s,f.a),p=x.distanceTo(M);if(p<.17&&p>1e-6){let m=(.17-p)*.25,b=d.a-f.a;Math.abs(b)>Math.PI&&(b-=Math.sign(b)*Ke),d.a+=Math.sign(b||.1)*m/(1+d.s),d.s=Math.max(.12,d.s+Math.sign(d.s-f.s||.1)*m*.4)}}let i=this.list.length,r=new Qi(1,1,1,10,1,!0);r.translate(0,.5,0);let a=new yi;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("uv",r.attributes.uv),a.setAttribute("normal",r.attributes.normal),this.aP=new ri(new Float32Array(i*3),3),this.aN=new ri(new Float32Array(i*3),3),this.aC=new ri(new Float32Array(i*3),3),this.aK=new ri(new Float32Array(i*3),3),this.aK.setUsage(Pr),this.list.forEach((u,d)=>{let f=wn(u.s,u.a,0),x=f.clone().sub(new N(0,wn(0,0).y-0,0)),M=wn(u.s,u.a,1).sub(f).normalize();this.aP.setXYZ(d,f.x,f.y,f.z),this.aN.setXYZ(d,M.x,M.y,M.z);let p=new Et(Bi[u.c]);this.aC.setXYZ(d,p.r,p.g,p.b),u.top=wn(u.s,u.a,u.h)});for(let[u,d]of[["iP",this.aP],["iN",this.aN],["iC",this.aC],["iK",this.aK]])a.setAttribute(u,d);a.instanceCount=i,this.u={uT:n.uT},this.beam=new qt(a,new Jt({transparent:!0,depthWrite:!1,blending:qe,side:Ve,uniforms:this.u,vertexShader:"attribute vec3 iP, iN, iC, iK; varying vec2 vUv; varying vec3 vC; varying float vK, vF; void main(){ vUv = uv; vK = iK.x; vec3 a = normalize(cross(iN, vec3(.123, .05, .99))), b = cross(iN, a); float w = (.0085 + .008 * iK.z) * (1. - .45 * uv.y); vec3 r = a * position.x + b * position.z; vec3 p = iP + r * w + iN * position.y * iK.y; vC = iC * (1. + iK.z * 1.3); vec4 mv = viewMatrix * vec4(p, 1.); vF = abs(dot(normalize(mat3(viewMatrix) * r), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform float uT; varying vec2 vUv; varying vec3 vC; varying float vK, vF; void main(){ float up = pow(max(1. - vUv.y, 1e-4), 1.3) * .75 + .25; float run = exp(-(fract(vUv.y * .8 - uT * .45) - .5) * (fract(vUv.y * .8 - uT * .45) - .5) * 90.); gl_FragColor = vec4(vC * vK * vF * (up * 1.25 + run * .9), 1.); }"})),this.beam.frustumCulled=!1,this.beam.renderOrder=3,t.add(this.beam);let o=new dn(1,1),l=new yi;l.index=o.index,l.setAttribute("position",o.attributes.position),l.setAttribute("uv",o.attributes.uv);for(let[u,d]of[["iP",this.aP],["iN",this.aN],["iC",this.aC],["iK",this.aK]])l.setAttribute(u,d);l.instanceCount=i,this.orb=new qt(l,new Jt({transparent:!0,depthWrite:!1,blending:qe,uniforms:this.u,vertexShader:"attribute vec3 iP, iN, iC, iK; varying vec2 vUv; varying vec3 vC; varying float vK; void main(){ vUv = uv * 2. - 1.; vK = iK.x; vC = iC; vec4 mv = viewMatrix * vec4(iP + iN * iK.y, 1.); mv.xy += position.xy * (.150 + .13 * iK.z) * (.4 + .6 * iK.x); gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec2 vUv; varying vec3 vC; varying float vK; void main(){ float d = length(vUv); float core = 1. - smoothstep(.17, .24, d), ring = 1. - smoothstep(.0, .045, abs(d - .40)); float halo = pow(max(1. - d, 0.), 3.); gl_FragColor = vec4((mix(vC, vec3(1.), .55) * core * 2.4 + vC * (halo * 1.1 + ring * .55)) * vK, 1.); }"})),this.orb.frustumCulled=!1,this.orb.renderOrder=4,t.add(this.orb);let c=new fr(.35,1,40,1),h=new yi;h.index=c.index,h.setAttribute("position",c.attributes.position);for(let[u,d]of[["iP",this.aP],["iN",this.aN],["iC",this.aC],["iK",this.aK]])h.setAttribute(u,d);h.instanceCount=i,this.foot=new qt(h,new Jt({transparent:!0,depthWrite:!1,depthTest:!0,blending:qe,side:Ve,uniforms:this.u,vertexShader:"attribute vec3 iP, iN, iC, iK; uniform float uT; varying float vR, vK; varying vec3 vC; void main(){ vec3 a = normalize(cross(iN, vec3(.123, .05, .99))), b = cross(iN, a); vR = length(position.xy); vK = iK.x; vC = iC; vec3 p = iP + iN * .010 + (a * position.x + b * position.y) * .13; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:"uniform float uT; varying float vR, vK; varying vec3 vC; void main(){ float w = fract(uT * .55); float r = (vR - .35) / .65; gl_FragColor = vec4(vC * vK * (exp(-(r - w) * (r - w) / .0256) * (1. - w) + .25 * (1. - r)) * .8, 1.); }"})),this.foot.frustumCulled=!1,this.foot.renderOrder=3,t.add(this.foot),this.route=null,this.scene=t,this.uR={uT:n.uT,uK:{value:0},uD:{value:0}},this.rK=0,this.rT=0}show(t,e=.045){let n=new Set(t),i=0;[...this.list].sort((r,a)=>r.s-a.s).forEach(r=>{let a=n.has(r.id)?1:0;a&&!r.onT&&(r.delay=.12+e*i++),r.onT=a,a||(r.delay=0)})}select(t){this.list.forEach(e=>{e.selT=e.id===t?1:0})}cat(t){return this.list.filter(e=>e.c===t).map(e=>e.id)}setRoute(t){if(this.route&&(this.scene.remove(this.route),this.route.geometry.dispose(),this.route=null),!t||!t.length){this.rT=0;return}let e=[],n=[{s:-.35,a:this.by[t[0]].a},...t.map(i=>this.by[i]),{s:-.35,a:this.by[t[t.length-1]].a-.5}];for(let i=0;i<n.length-1;i++){let r=n[i],a=n[i+1],o=wn(r.s,r.a,0),l=wn(a.s,a.a,0),c=o.distanceTo(l),h=Math.max(10,Math.round(c*26));for(let u=i?1:0;u<=h;u++){let d=u/h,f=o.clone().lerp(l,d),x=wn(0,0).setX(0).setZ(0),M=new N(0,wn(0,0).y,0),p=new N(0,-5.6*Math.cos(Math.asin(1.06/5.6)),0),m=f.clone().sub(p).normalize();e.push(p.clone().add(m.multiplyScalar(5.6+.05+Math.sin(Math.PI*d)*Math.min(.75,.14+c*.3))))}}this.route=new qt(new pr(new Ds(e),e.length*2,.0115,6,!1),new Jt({transparent:!0,depthWrite:!1,blending:qe,uniforms:this.uR,vertexShader:"varying float u; void main(){ u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform float uT, uK, uD; varying float u; void main(){ float d = step(u, uD); float f = fract(u * 7. - uT * .55); float run = smoothstep(.0, .75, f) * (1. - smoothstep(.75, 1., f)); float head = exp(-(u - uD) * (u - uD) * 2116.) * step(uD, .995); gl_FragColor = vec4((vec3(1.0, .74, .34) * (.42 + 1.9 * run) + vec3(2.) * head) * d * uK, 1.); }"})),this.route.renderOrder=5,this.route.frustumCulled=!1,this.scene.add(this.route),this.uR.uD.value=0,this.rT=1}update(t,e){this.list.forEach((i,r)=>{i.delay>0&&t?i.delay-=t:i.on=se(i.on,i.onT,i.onT?5:7,t),i.sel=se(i.sel,i.selT,8,t),this.aK.setXYZ(r,i.on,Math.max(.001,i.h*i.on*(1+i.sel*.25)),i.sel)}),this.aK.needsUpdate=!0;let n=this.list.some(i=>i.on>.004);this.beam.visible=this.orb.visible=this.foot.visible=n,this.rK=se(this.rK,this.rT,4,t),this.uR.uK.value=this.rK,this.rT&&(this.uR.uD.value=Math.min(1,this.uR.uD.value+t*.42)),this.route&&(this.route.visible=this.rK>.01)}};var Ne=1080,zi=1920,Ws=s=>s-Ne/2,Xs=s=>zi/2-s,hl='"CP Inter","Inter",-apple-system,"Helvetica Neue",Arial,sans-serif',sn={uPow:{value:0},uGain:{value:1.1},uT:{value:0}},ax=(()=>{let s=new An(1,1,1);return s.translate(0,0,.5),s})(),qs=new dn(1,1),fl="varying vec3 vP, vN; varying vec3 vW; void main(){ vP = position + vec3(.5, .5, 0.); vN = normal; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",ox=(s,t,e)=>new Jt({transparent:!0,uniforms:{t:{value:s},r:{value:new ue(...t)},c:{value:e},a:{value:1},hot:{value:0},sh:{value:-1},uPow:sn.uPow,uGain:sn.uGain},vertexShader:fl,fragmentShader:"uniform sampler2D t; uniform vec4 r; uniform vec3 c; uniform float a, hot, sh, uPow, uGain; varying vec3 vP, vN, vW; void main(){ vec3 o; if (vN.z > .5) { o = texture2D(t, vec2(r.x + vP.x * r.z, 1. - (r.y + (1. - vP.y) * r.w))).rgb * uGain; o += c * hot * .16; float s = vP.x * .8 + vP.y * .35; o += vec3(.85, .95, 1.) * exp(-(s - sh) * (s - sh) / .0049) * .20; } else if (vN.z < -.5) o = c * .12; else { float up = vN.y > .5 ? 1.35 : vN.y < -.5 ? .45 : .85; o = c * (.22 + .95 * vP.z) * up * (1. + hot * .8); vec3 fc = texture2D(t, vec2(r.x + clamp(vP.x, .004, .996) * r.z, 1. - (r.y + (1. - clamp(vP.y, .004, .996)) * r.w))).rgb * uGain; o = mix(fc, o, smoothstep(1., 2.6, 1. / max(fwidth(vP.z), 1e-4))); } gl_FragColor = vec4(o * uPow, a * min(1., uPow * 5.)); }"}),ul=(s,t={})=>new Jt({transparent:!0,depthWrite:!1,uniforms:{t:{value:s},a:{value:1},r:{value:new ue(0,0,1,1)},uPow:sn.uPow,uGain:sn.uGain},vertexShader:fl,fragmentShader:"uniform sampler2D t; uniform float a, uPow, uGain; uniform vec4 r; varying vec3 vP; void main(){ vec4 s = texture2D(t, vec2(r.x + vP.x * r.z, 1. - (r.y + (1. - vP.y) * r.w))); if (s.a * a < .004) discard; gl_FragColor = vec4(s.rgb * uGain * uPow, s.a * a * min(1., uPow * 5.)); }",...t}),lx=s=>new Jt({transparent:!0,depthWrite:!1,blending:Os,blendSrc:Bs,blendDst:ss,uniforms:{c:{value:s},k:{value:0},b:{value:20},s:{value:new Tt(1,1)},uPow:sn.uPow},vertexShader:fl,fragmentShader:"uniform vec3 c; uniform vec2 s; uniform float k, b, uPow; varying vec3 vP; void main(){ vec2 p = (vP.xy - .5) * (s + 4. * b); vec2 d = abs(p) - s * .5; float q = length(max(d, 0.)) + min(max(d.x, d.y), 0.); float f = 1. - smoothstep(-b, b * 1.9, q); gl_FragColor = vec4(c * f * k * .11 * uPow, f * f * k * .82); }"});var ki=class{constructor(t,e){Object.assign(this,{act:e.act||"",id:e.id||"",label:e.label||"",rect:e.rect,order:e.order||0,on:e.on});let[n,i,r,a]=e.rect;this.w=r,this.h=a,this.depth=e.depth||9,this.edge=e.edge||new Et(.1,.3,.34),this.hinge=-Ne/2,this.pivot=new be,this.inner=new be,this.pivot.add(this.inner),this.cx=Ws(n+r/2),this.cy=Xs(i+a/2),this.body=new qt(ax,ox(e.map,e.uv,this.edge)),this.body.scale.set(r,a,this.depth),this.inner.add(this.body),this.layers=[],this.shade=new qt(qs,lx(this.edge)),this.shade.renderOrder=1,this.shade.position.set(this.cx,this.cy,1.5),this.shade.material.uniforms.s.value.set(r,a),this.lift=0,this.liftT=e.lift||0,this.base=e.lift||0,this.hot=0,this.hotT=0,this.press=0,this.tx=this.ty=0,this.txT=this.tyT=0,this.p=0,this.alpha=1,this.ph=(n*1.7+i*.9)%Ke,this.z0=2,this.dy=0,this.sc=1,this.sheen=-1}layer(t,e,n=12,i){let r=new qt(qs,ul(t));r.material.uniforms.r.value.set(...e),r.renderOrder=3;let a=i||this.rect;return r.scale.set(a[2],a[3],1),r.position.set(Ws(a[0]+a[2]/2)-this.cx,Xs(a[1]+a[3]/2)-this.cy,0),r.z=n,this.inner.add(r),this.layers.push(r),r}place(t,e,n){this.lift=se(this.lift,this.liftT,9,n),this.hot=se(this.hot,this.hotT,10,n),this.press=se(this.press,0,7,n),this.tx=se(this.tx,this.txT,10,n),this.ty=se(this.ty,this.tyT,10,n),this.sheen>-1&&(this.sheen+=n*2.2,this.sheen>1.6&&(this.sheen=-1));let i=Math.sin(t*.9+this.ph)*5*e,r=this.z0+Math.max(0,this.lift*e+i*(this.lift>1?1:0)+this.hot*26-this.press*22);this.pivot.position.set(this.hinge,0,0),this.pivot.rotation.y=this.ang||0,this.inner.position.set(this.cx-this.hinge,this.cy+this.dy,r),this.inner.rotation.set(this.tx,this.ty,0),this.inner.scale.setScalar(this.sc),this.body.visible=this.alpha>.004&&sn.uPow.value>.03;let a=this.body.material.uniforms;a.a.value=this.alpha,a.hot.value=this.hot+this.press,a.sh.value=this.sheen;let o=Math.min(1,r/26);this.layers.forEach(h=>{h.position.z=this.depth+.8+h.z*o*(.35+.65*e),h.material.uniforms.a.value=this.alpha});let l=this.shade,c=7+r*.55;if(l.visible=r>6&&this.alpha>.05,l.visible){let h=l.material.uniforms;h.b.value=c,h.k.value=Math.min(1,r/34)*this.alpha*(this.dim===void 0?1:this.dim)*(1-Math.min(1,Math.abs(this.ang||0)*1.6)),l.scale.set(this.w+4*c,this.h+4*c,1),l.position.y=this.cy+this.dy-r*.1}this.z=r}},dl=class{constructor(t,e,n={}){this.d=t,this.base=e,this.o=n,this.g=new be,this.cache=new Map,this.loader=new ts,this.views=[],this.stack=[],this.id=this.now_="attract",this.L=.55,this.LT=.55,this.t=0,this.on={},this.hover=null,this.ex=0,this.exT=0,this.adK=0,this.adT=0,this.still=!!n.still,this.ad={name:"Your business",kind:"Your ad here",tag:"Seen by every guest who taps the screen, all year.",web:"citypulsekiosks.com",logo:null},this.shell=new be,this.g.add(this.shell),this.vy=t.view[0],this.vh=t.view[1],this.busyUntil=0}img(t){if(this.cache.has(t))return this.cache.get(t);let e=new Promise((n,i)=>this.loader.load(this.base+t+(this.o.v?"?v="+this.o.v:""),r=>{let a=()=>n(r);r.decode?r.decode().then(a,a):a()},void 0,i));return this.cache.set(t,e),e.catch(()=>this.cache.delete(t)),e}tex(t,e){let n=new Ge(t);return n.colorSpace=je,n.anisotropy=8,n.needsUpdate=!0,n}avg(t,e,n,i){let r=this.ac||(this.ac=Cn(108,134)),a=r.getContext("2d",{willReadFrequently:!0});this.acI!==t&&(a.drawImage(t,0,0,108,134),this.acI=t);let o=te(Math.round(e[0]/10),0,106),l=te(Math.round((e[1]-n)/i*134),0,132),c=te(Math.round(e[2]/10),1,108-o),h=te(Math.round(e[3]/i*134),1,134-l),u=a.getImageData(o,l,c,h).data,d=0,f=0,x=0,M=0;for(let w=0;w<u.length;w+=4)d+=u[w],f+=u[w+1],x+=u[w+2],M++;let p=new Et().setRGB(d/M/255,f/M/255,x/M/255,je),m=Math.max(p.r,p.g,p.b,.02),b=te(.42/m,1,7);p.multiplyScalar(b);let A=(p.r+p.g+p.b)/3;return Math.max(p.r,p.g,p.b)-Math.min(p.r,p.g,p.b)<A*.55&&p.lerp(new Et(.1,.42,.46),.55),p}ahead(t){let e=navigator.connection;e&&e.saveData||t.reduce((n,i)=>n.then(()=>this.img(i+".webp")).catch(()=>0),Promise.resolve())}warm(t){this.homeA=this.homeA||this.tex(this.im["home-tiles"]),this.homeB=this.homeB||this.tex(this.im["home-text"]),[this.homeA,this.homeB,...Object.values(this.dockT),this.adTex,this.topT,this.backT,this.ckT,this.wcT].forEach(e=>{e&&e.image&&e.image.width&&t.initTexture(e)})}uv(t,e,n){return[t[0]/Ne,(t[1]-e)/n,t[2]/Ne,t[3]/n]}async init(){let t=this.d,e=t.shell,n=["bg.webp","home-tiles.webp","home-text.webp","dock-home.webp","dock-none.webp","dock-ask.webp","ad-base.webp","ad-qr.png","logo-text.webp","attract-bg.webp","attract-text.webp"],i={};await Promise.all(n.map(async c=>{i[c.split(".")[0]]=await this.img(c)})),this.im=i,document.fonts&&document.fonts.load&&await Promise.race([Promise.all(["200","400","600","700"].map(c=>document.fonts.load(c+' 40px "CP Inter"'))).catch(()=>0),new Promise(c=>setTimeout(c,1500))]);let r=(c,h,u,d,f,x,M)=>{let p=new qt(qs,ul(c));return p.scale.set(d,f,1),p.position.set(Ws(h+d/2),Xs(u+f/2),x),p.renderOrder=M||0,p};this.bg=r(this.tex(i.bg),0,0,Ne,zi,0,-3),this.bg.material.depthWrite=!0,this.shell.add(this.bg),this.abg=r(this.tex(i["attract-bg"]),0,0,Ne,zi,.4,-2.8),this.shell.add(this.abg),this.logo=r(this.tex(i["logo-text"]),...e.logo,10,3),this.shell.add(this.logo),this.dockT={home:this.tex(i["dock-home"]),none:this.tex(i["dock-none"]),ask:this.tex(i["dock-ask"])};let[a,o]=e.dockClip;this.dockBg=r(this.dockT.none,0,a,Ne,o,.8,0),this.dockBg.material.uniforms.r.value.set(0,0,1,1),this.dock=e.dock.map((c,h)=>{let u=new ki(this,{act:c[4],rect:c.slice(0,4),uv:this.uv(c,a,o),map:this.dockT.none,edge:new Et(.05,.34,.34),lift:12,order:h,depth:8,label:c[4]});return this.shell.add(u.shade,u.pivot),u}),this.adC=Cn(e.ads[2]*1.5,e.ads[3]*1.5),this.adTex=Fn(this.adC),this.adS=new ki(this,{act:"ad",rect:e.ads,uv:[0,0,1,1],map:this.adTex,edge:new Et(.95,.62,.2),lift:22,depth:10,label:"ad"}),this.shell.add(this.adS.shade,this.adS.pivot),this.drawAd(),this.topC=Cn(Ne,212),this.topT=Fn(this.topC),this.top=r(this.topT,0,0,Ne,212,6,3),this.shell.add(this.top),this.topA=0,this.back=new ki(this,{act:"back",rect:e.back,uv:[0,0,1,1],map:this.backT=Fn(this.backC=Cn(e.back[2]*2,e.back[3]*2)),edge:new Et(.08,.3,.32),lift:12,depth:8,label:"back"}),this.shell.add(this.back.shade,this.back.pivot),this.ck=Cn(t.screens.home.r[0][2]*1.25,t.screens.home.r[0][3]*1.25),this.ckT=Fn(this.ck),this.wxR=t.screens.home.r.find(c=>!c[4]&&c[1]<300&&c[0]>300),this.wc=Cn(this.wxR[2]*1.5,this.wxR[3]*1.5),this.wcT=Fn(this.wc),this.drawClock(!0),this.drawWx();let l=t.panel[0];return this.sheet=new ki(this,{act:"sheet",rect:l.slice(0,4),uv:[l[0]/Ne,l[1]/zi,l[2]/Ne,l[3]/zi],map:new Ge,edge:new Et(.1,.55,.52),lift:80,depth:10,label:"sheet"}),this.sheet.pivot.visible=this.sheet.shade.visible=!1,this.sheetK=this.sheetT=0,this.shell.add(this.sheet.shade,this.sheet.pivot),this.rip=new qt(qs,new Jt({transparent:!0,depthWrite:!1,depthTest:!1,blending:qe,uniforms:{k:{value:9},uPow:sn.uPow},vertexShader:fl,fragmentShader:"uniform float k, uPow; varying vec3 vP; void main(){ float d = length(vP.xy - .5) * 2.; float a = max(0., 1. - k); float r = exp(-(d - k * .95) * (d - k * .95) / .003) + .55 * exp(-(d - k * .62) * (d - k * .62) / .0025); gl_FragColor = vec4(vec3(.16, 1., .86) * (r * a * 1.25 + exp(-d * 9.) * a * a * 1.6) * uPow, 1.); }"})),this.rip.scale.set(760,760,1),this.rip.renderOrder=7,this.rip.visible=!1,this.g.add(this.rip),await this.show("attract","cut"),this.weather(),this}text(t,e,n,i,r,a,o,l=0,c){if(t.font=`${a} ${r}px ${hl}`,t.fillStyle=o,t.textBaseline="alphabetic",t.textAlign="left",!l){let u=t.measureText(e).width;return t.fillText(e,c==="center"?n-u/2:c==="right"?n-u:n,i),u}let h=n;for(let u of e)t.fillText(u,h,i),h+=t.measureText(u).width+l;return h-n}icon(t,e,n,i,r,a,o){t.save(),t.translate(n,i),t.scale(r/24,r/24),t.strokeStyle=o,t.lineWidth=a,t.lineCap=t.lineJoin="round";for(let l of e.matchAll(/<path[^>]* d="([^"]+)"/g))t.stroke(new Path2D(l[1]));for(let l of e.matchAll(/<circle([^>]*)>/g)){let c=h=>+(new RegExp(h+'="([^"]+)"').exec(l[1])||[0,0])[1];t.beginPath(),t.arc(c("cx"),c("cy"),c("r"),0,Ke),t.stroke()}t.restore()}now(){return new Date}part(t){return new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",...t}).format(this.now())}hour(){return+this.part({hour:"numeric",hourCycle:"h23"}).replace(/\D/g,"")||0}drawClock(t){let e=this.part({hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," ");if(e===this.ckS&&!t)return;this.ckS=e;let n=this.d.shell.clock,i=this.d.screens.home.r[0],r=this.ck.getContext("2d"),a=this.hour();r.setTransform(1.25,0,0,1.25,-i[0]*1.25,-i[1]*1.25),r.clearRect(i[0],i[1],i[2],i[3]);let[o,l]=e.split(" "),c=a<4?"LATE NIGHT IN NOHO":a<12?"GOOD MORNING":a<17?"GOOD AFTERNOON":"GOOD EVENING";this.text(r,c,n[0].x,n[0].y,n[0].f,n[0].g,n[0].c,n[0].l);let h=this.text(r,o,n[1].x,n[1].y,n[1].f,n[1].g,n[1].c,n[1].l);this.text(r,l||"",n[1].x+h+14,n[2].y,n[2].f,n[2].g,n[2].c,n[2].l),this.text(r,this.part({weekday:"long"}),n[3].x,n[3].y,n[3].f,n[3].g,n[3].c),this.text(r,this.part({month:"long",day:"numeric"}),n[4].x,n[4].y,n[4].f,n[4].g,n[4].c),this.ckT.needsUpdate=!0,this.drawTop()}wxIcon(t,e){let n={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',partly:'<circle cx="8" cy="8" r="3"/><path d="M8 2.5v1M2.5 8h1M4.1 4.1l.7.7M12 4.1l-.7.7"/><path d="M9 19h8.5a3.5 3.5 0 0 0 .3-7 4.8 4.8 0 0 0-9.2 1.2A2.9 2.9 0 0 0 9 19z"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 9.5 4.25 4.25 0 0 0 7 18z"/>',rain:'<path d="M7 15h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7 6.5 4.25 4.25 0 0 0 7 15z"/><path d="M8 18l-1 2.5M12 18l-1 2.5M16 18l-1 2.5"/>'};return t=(t||"").toLowerCase(),n[/rain|shower|storm|drizzle/.test(t)?"rain":/partly|mostly sunny|mostly clear|few/.test(t)?e?"moon":"partly":/cloud|overcast|fog/.test(t)?"cloud":e?"moon":"sun"]}drawWx(){let t=this.wx||(()=>{let l=this.hour(),c=l<6||l>17;return{t:74,s:c?"Clear":"Sunny",night:c,days:[[74,55,"Sunny"],[76,56,"Sunny"],[73,55,"Partly Sunny"],[71,54,"Partly Sunny"],[72,54,"Sunny"],[75,56,"Sunny"],[77,57,"Sunny"]]}})();this.wxNow=t;let e=this.wxR,n=this.d.shell.wx,i=n.filter(l=>l.t!==void 0),r=n.filter(l=>l.svg),a=this.wc.getContext("2d");a.setTransform(1.5,0,0,1.5,-e[0]*1.5,-e[1]*1.5),a.clearRect(e[0],e[1],e[2],e[3]);let o=r[0];this.icon(a,this.wxIcon(t.s,t.night),o.x,o.y,o.w,o.s,o.c),this.text(a,t.t+"\xB0",i[0].x,i[0].y,i[0].f,i[0].g,i[0].c,i[0].l),this.text(a,t.s,i[1].x,i[1].y,i[1].f,i[1].g,i[1].c),this.text(a,`High ${t.days[0][0]}\xB0 \xB7 Low ${t.days[0][1]}\xB0`,i[2].x,i[2].y,i[2].f,i[2].g,i[2].c),a.fillStyle="rgba(255,255,255,.14)",a.fillRect(e[0]+22,i[3].y-27,e[2]-44,1);for(let l=0;l<7;l++){let c=i[3+l*3],h=i[4+l*3],u=i[5+l*3],d=r[1+l];if(!c||!h||!u||!t.days[l])break;let f=h.x+h.w/2,x=new Date(this.now().getTime()+l*864e5);this.text(a,new Intl.DateTimeFormat("en-US",{weekday:"short",timeZone:"America/Los_Angeles"}).format(x),f,c.y,c.f,c.g,c.c,0,"center"),d&&this.icon(a,this.wxIcon(t.days[l][2]),f-d.w/2,d.y,d.w,d.s,d.c),this.text(a,t.days[l][0]+"\xB0",f,h.y,h.f,h.g,h.c,0,"center"),this.text(a,t.days[l][1]+"\xB0",f,u.y,u.f,u.g,u.c,0,"center")}this.wcT.needsUpdate=!0,this.drawTop()}async weather(){if(this.o.live)try{let t=c=>fetch(c).then(h=>{if(!h.ok)throw 0;return h.json()}),e=await t("https://api.weather.gov/points/34.1669,-118.3788"),[n,i]=await Promise.all([t(e.properties.forecastHourly),t(e.properties.forecast)]),r=n.properties.periods[0],a=[],o=c=>c.split(" then ")[0].replace(/^Slight Chance /,"Chance ").slice(0,18),l=null;for(let c of i.properties.periods)c.isDaytime||!l?(l=[c.temperature,c.temperature,o(c.shortForecast)],a.push(l),c.isDaytime||(l=null)):(l[1]=c.temperature,l=null);a.length>6&&(this.wx={t:r.temperature,s:o(r.shortForecast),night:!r.isDaytime,days:a.slice(0,7)},this.drawWx())}catch{}}drawTop(){if(!this.topC)return;let t=this.d.shell.top,e=t.filter(c=>c.t!==void 0),n=t.filter(c=>c.svg),i=this.topC.getContext("2d"),r=this.wxNow;i.clearRect(0,0,Ne,212),r&&e[2]&&(this.icon(i,this.wxIcon(r.s,r.night),n[1].x,n[1].y,n[1].w,n[1].s,n[1].c),this.text(i,r.t+"\xB0",e[2].x,e[2].y,e[2].f,e[2].g,e[2].c),this.text(i,r.s,e[3].x,e[3].y,e[3].f,e[3].g,e[3].c));let a=e[4],o=e[5],l=o.x+o.w;this.text(i,this.ckS||"",l,a.y,a.f,a.g,a.c,0,"right"),this.text(i,this.part({weekday:"short",month:"short",day:"numeric"}),l,o.y,o.f,o.g,o.c,0,"right"),this.topT.needsUpdate=!0}drawBack(t){let e=[...this.d.shell.back],n=this.d.shell.top,i=n.filter(c=>c.t!==void 0),r=n.filter(c=>c.svg),a=this.backC.getContext("2d");a.font=`${i[1].g} ${i[1].f}px ${hl}`,e[2]=Math.min(330,Math.max(e[2],i[1].x-e[0]+a.measureText(t).width+24));let o=this.back;Math.abs(e[2]-o.w)>.5&&(this.backC.width=Math.round(e[2]*2),this.backT.dispose(),o.rect=e,o.w=e[2],o.cx=Ws(e[0]+e[2]/2),o.body.scale.x=e[2],o.shade.position.x=o.cx,o.shade.material.uniforms.s.value.x=e[2]),a=this.backC.getContext("2d"),a.setTransform(2,0,0,2,-e[0]*2,-e[1]*2);let l=a.createLinearGradient(e[0],e[1],e[0]+e[2],e[1]+e[3]);l.addColorStop(0,"#22303f"),l.addColorStop(1,"#131e2b"),a.fillStyle=l,a.fillRect(e[0],e[1],e[2],e[3]),a.strokeStyle="rgba(255,255,255,.2)",a.strokeRect(e[0]+.5,e[1]+.5,e[2]-1,e[3]-1),this.icon(a,r[0].svg,r[0].x,r[0].y,r[0].w,r[0].s,r[0].c),this.text(a,"Back",i[0].x,i[0].y,i[0].f,650,i[0].c),a.save(),a.beginPath(),a.rect(e[0],e[1],e[2]-10,e[3]),a.clip(),this.text(a,t,i[1].x,i[1].y,i[1].f,i[1].g,i[1].c),a.restore(),this.backT.needsUpdate=!0}setAd(t){Object.assign(this.ad,t),this.drawAd(),this.adS.sheen=-.9,this.onAd&&this.onAd()}drawAd(){let t=this.d.shell,e=t.ads,[n]=t.adClip,i=this.adC.getContext("2d"),r=t.ad,a=1.5,o=this.ad;i.setTransform(a,0,0,a,-e[0]*a,-e[1]*a),i.drawImage(this.im["ad-base"],0,n,Ne,t.adClip[1]);let l=(u,d,f,x,M,p,m,b,A)=>{let w=x;for(i.font=`${M} ${w}px ${hl}`;i.measureText(u).width>b&&w>A;)w-=.5,i.font=`${M} ${w}px ${hl}`;if(i.measureText(u).width>b){for(;u.length>3&&i.measureText(u+"\u2026").width>b;)u=u.slice(0,-1);u+="\u2026"}this.text(i,u,d,f,w,M,p,m)},c=t.adBox[".cpk-ad-logo"];if(o.logo){let u=o.logo,d=Math.min((c[2]-14)/u.width,(c[3]-14)/u.height);i.fillStyle="#fff",i.fillRect(...c),i.drawImage(u,c[0]+(c[2]-u.width*d)/2,c[1]+(c[3]-u.height*d)/2,u.width*d,u.height*d)}else{let u=(o.name||"YB").replace(/^The /,"").split(/[\s.&]+/).filter(Boolean).slice(0,2).map(d=>d[0]).join("").toUpperCase();this.text(i,u,c[0]+c[2]/2,r[0].y,r[0].f,r[0].g,r[0].c,0,"center")}this.text(i,o.own?"FEATURED NEARBY":"ADVERTISE HERE",r[1].x,r[1].y,r[1].f,r[1].g,r[1].c,r[1].l),l(o.name||"Your business",r[2].x,r[2].y,r[2].f,r[2].g,r[2].c,0,575,21),l(o.kind,r[3].x,r[3].y,r[3].f,r[3].g,r[3].c,0,575,15),l(o.tag,r[4].x,r[4].y,r[4].f,r[4].g,r[4].c,0,585,15),l(o.web,r[5].x,r[5].y,r[5].f,r[5].g,r[5].c,0,575,15);let h=t.adBox[".cpk-ad-qr svg"];i.imageSmoothingEnabled=!1,i.drawImage(this.im["ad-qr"],h[0],h[1],h[2],h[3]),i.imageSmoothingEnabled=!0,this.text(i,r[6].t,h[0]+h[2]/2,r[6].y,r[6].f,r[6].g,r[6].c,0,"center"),i.fillStyle="#D9B76E",i.fillRect(e[0]+1,e[1]+e[3]-4,e[2]-2,3),this.adTex.needsUpdate=!0}async flat(){let t=this.fc||(this.fc=Cn(720,1280)),e=t.getContext("2d"),n=720/Ne,i=this.im,r=this.d.shell,a=this.vy*n,o=this.vh*n;e.drawImage(i.bg,0,0,720,1280),e.drawImage(i["home-tiles"],0,a,720,o),e.drawImage(i["home-text"],0,a,720,o);let l=this.d.screens.home.r[0],c=this.wxR;e.drawImage(this.ck,l[0]*n,l[1]*n,l[2]*n,l[3]*n),e.drawImage(this.wc,c[0]*n,c[1]*n,c[2]*n,c[3]*n),e.drawImage(i["logo-text"],r.logo[0]*n,r.logo[1]*n,r.logo[2]*n,r.logo[3]*n),e.drawImage(i["dock-home"],0,r.dockClip[0]*n,720,r.dockClip[1]*n);let h=this.d.screens.home.r.find(d=>d[4]==="near");this.d.homePts.filter(d=>d.y>h[1]&&d.y<h[1]+h[3]*.76).forEach(d=>{e.fillStyle=d.i==="home"?"#fff":Bi[(this.d.places[d.i]||{}).c]||"#fff",e.beginPath(),e.arc(d.x*n,d.y*n,d.i==="home"?6:3.6,0,Ke),e.fill()});let u=this.d.shell.ads;return e.drawImage(this.adC,u[0]*n,u[1]*n,u[2]*n,u[3]*n),this.ft||(this.ft=Fn(t)),this.ft.needsUpdate=!0,this.ft}async build(t){let e={id:t,root:new be,slabs:[],tex:[],t:0,state:"wait",extra:[]},n=this.d;if(t==="attract"){let i=this.tex(this.im["attract-text"]);e.tex.push(i);let r=new qt(qs,ul(i));return r.scale.set(Ne,zi,1),r.renderOrder=3,e.words=r,e.root.add(r),e.hits=n.attract,e}if(t==="home"){let i=this.homeA||(this.homeA=this.tex(this.im["home-tiles"])),r=this.homeB||(this.homeB=this.tex(this.im["home-text"]));n.screens.home.r.forEach((a,o)=>{let l=a.slice(0,4),c=new ki(this,{act:a[4],id:a[5],label:a[6],rect:l,uv:this.uv(l,this.vy,this.vh),map:i,edge:this.avg(this.im["home-tiles"],l,this.vy,this.vh),lift:20+20*((o*.618+.2)%1),order:(l[1]-200)/1300*5+l[0]/1080*2});c.layer(r,c.body.material.uniforms.r.value.toArray(),15),o===0&&c.layer(this.ckT,[0,0,1,1],17),a===this.wxR&&c.layer(this.wcT,[0,0,1,1],15),a[4]==="near"&&(e.map=this.points(n.homePts.filter(h=>h.y>l[1]&&h.y<l[1]+l[3]*.76),c,1)),e.slabs.push(c)})}else{let i=await this.img(t+".webp"),r=this.tex(i),a=Cn(Ne,Math.round(this.vh)),o=a.getContext("2d");o.drawImage(i,0,0,a.width,a.height);let l=n.screens[t].r;l.forEach(h=>{o.drawImage(this.im.bg,(h[0]-1)/Ne*this.im.bg.width,(h[1]-1)/zi*this.im.bg.height,(h[2]+2)/Ne*this.im.bg.width,(h[3]+2)/zi*this.im.bg.height,h[0]-1,h[1]-1-this.vy,h[2]+2,h[3]+2)});let c=Fn(a);if(e.tex.push(r,c),e.baseM=new qt(qs,ul(c)),e.baseM.scale.set(Ne,this.vh,1),e.baseM.position.set(0,Xs(this.vy+this.vh/2),.7),e.baseM.renderOrder=-2.5,e.root.add(e.baseM),l.forEach((h,u)=>{let d=h.slice(0,4);e.slabs.push(new ki(this,{act:h[4],id:h[5],label:h[6],on:h[7],rect:d,uv:this.uv(d,this.vy,this.vh),map:r,edge:h[7]?new Et(.12,.75,.66):this.avg(i,d,this.vy,this.vh).lerp(new Et(.1,.4,.44),.35),lift:h[4]?18:9,order:(d[1]-this.vy)/1330*7+d[0]/1080*1.4}))}),t.startsWith("near-")){let h=t.slice(5);e.map=this.points(n.map.pts.filter(u=>u.i==="home"||h==="all"||n.places[u.i]&&n.places[u.i].c===h),null,2.1),e.root.add(e.map.root)}}return e.slabs.forEach(i=>{e.root.add(i.shade,i.pivot)}),e}points(t,e,n){let i=t.length,r=new Float32Array(i*3),a=new Float32Array(i*3),o=new Float32Array(i),l=new be,c=e?e.cx:0,h=e?e.cy:0;t.forEach((A,w)=>{r.set([Ws(A.x)-c,Xs(A.y)-h,0],w*3);let R=new Et(A.i==="home"?"#ffffff":this.d.places[A.i]?Bi[this.d.places[A.i].c]:A.c||"#fff");a.set([R.r,R.g,R.b],w*3),o[w]=A.i==="home"?1.7:.75+.5*(w*.618%1)});let u=new Le;u.setAttribute("position",new ve(r,3)),u.setAttribute("c",new ve(a,3)),u.setAttribute("k",new ve(o,1));let d={z:{value:0},s:{value:n*34},a:{value:1},uPx:this.uPx||(this.uPx={value:800}),uT:sn.uT,uPow:sn.uPow},f=new Ji(u,new Jt({transparent:!0,depthWrite:!1,blending:qe,uniforms:d,vertexShader:"attribute vec3 c; attribute float k; uniform float z, s, uPx, uT; varying vec3 vC; varying float vT; void main(){ vC = c; vec3 q = position + vec3(0., 0., 6. + z * k); vec4 mv = modelViewMatrix * vec4(q, 1.); float sc = length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; vT = .85 + .15 * sin(uT * 2. + position.x); gl_PointSize = max(2., s * (k > 1.5 ? 1.7 : 1.) * sc * uPx / -mv.z); }",fragmentShader:"uniform float a, uPow; varying vec3 vC; varying float vT; void main(){ float d = length(gl_PointCoord - .5) * 2.; float core = 1. - smoothstep(.28, .36, d); float h = pow(max(0., 1. - d), 2.4); gl_FragColor = vec4((mix(vC, vec3(1.), .25) * core * 1.15 + vC * h * .55) * vT * a * uPow, 1.); }"}));f.renderOrder=4,f.frustumCulled=!1,l.add(f);let x=new Float32Array(i*6),M=new Float32Array(i*6),p=new Float32Array(i*2);for(let A=0;A<i;A++)x.set([r[A*3],r[A*3+1],0,r[A*3],r[A*3+1],1],A*6),M.set([a[A*3],a[A*3+1],a[A*3+2],a[A*3],a[A*3+1],a[A*3+2]],A*6),p.set([o[A],o[A]],A*2);let m=new Le;m.setAttribute("position",new ve(x,3)),m.setAttribute("c",new ve(M,3)),m.setAttribute("k",new ve(p,1));let b=new Zi(m,new Jt({transparent:!0,depthWrite:!1,blending:qe,uniforms:d,vertexShader:"attribute vec3 c; attribute float k; uniform float z; varying vec3 vC; varying float h; void main(){ vC = c; h = position.z; vec3 q = vec3(position.xy, 4. + position.z * (z * k + 2.)); gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }",fragmentShader:"uniform float a, uPow; varying vec3 vC; varying float h; void main(){ gl_FragColor = vec4(vC * (.10 + .55 * h) * a * uPow, 1.); }"}));return b.renderOrder=4,b.frustumCulled=!1,l.add(b),e&&e.inner.add(l),{root:l,u:d,pts:t,slab:e,z:0}}free(t){this.g.remove(t.root),t.tex.forEach(e=>e.dispose()),t.slabs.forEach(e=>{e.body.material.dispose(),e.shade.material.dispose(),e.layers.forEach(n=>n.material.dispose())}),t.baseM&&t.baseM.material.dispose(),t.map&&t.map.root.children.forEach(e=>{e.geometry.dispose(),e.material.dispose()})}async show(t,e="fwd"){this.still&&e!=="cut"&&(e="fade");let n=this.tok=(this.tok||0)+1,i=this.id;this.id=t;let r;try{r=await this.build(t)}catch{return this.id=i,!1}if(n!==this.tok)return this.free(r),!1;this.now_=t;for(let l of this.views)if(l.state!=="out"){l.state="out",l.t=0,l.dir=e;let c=l.slabs.length?Math.max(...l.slabs.map(h=>h.order)):1;l.slabs.forEach(h=>{h.d=e==="fwd"||e==="back"?h.order/(c||1)*.13:0,h.p0=0}),l.tapped&&(l.tapped.d=.16)}r.state=e==="cut"?"idle":"in",r.dir=e,r.t=e==="cut"?9:this.views.length?-.15:0;let a=r.slabs.length?Math.max(...r.slabs.map(l=>l.order)):1;r.slabs.forEach(l=>{l.d=l.order/(a||1)*.32,l.hinge=e==="back"?Ne/2:-Ne/2,l.alpha=e==="cut"?1:0,l.lift=0}),this.g.add(r.root),this.views.push(r),this.cur=r,this.sheetT&&(this.sheetT=0);let o=t==="home"?"home":t==="ask"||t.startsWith("answer")?"ask":"none";return this.dock.forEach(l=>{l.body.material.uniforms.t.value=this.dockT[o]}),this.dockT.on=o,t!=="home"&&t!=="attract"&&this.drawBack(this.name(this.stack[this.stack.length-1]||"home")),this.onShow&&this.onShow(t,i),!0}name(t){let e=this.d;return!t||t==="home"?"Home":t.startsWith("cat-")?e.cats[t.slice(4)]:t.startsWith("item-")?(e.places[t.slice(5)]||{n:"Hotel"}).n:t.startsWith("near")?"Neighborhood":t.startsWith("plan")?"Plan":t==="take"?"Take this guide":"Concierge"}go(t,e="fwd"){if(t!==this.id)return e==="fwd"&&(!((i,r)=>i.split("-")[0]===r.split("-")[0]&&/^(near|plan)/.test(i))(this.id,t)&&this.id!=="attract"&&this.stack.push(this.id),this.stack.length>12&&this.stack.shift()),this.show(t,e)}goBack(){let t=this.stack.pop()||"home";if(t!==this.id)return this.show(t,"back")}goHome(){if(this.stack=[],this.id!=="home")return this.show("home",this.id==="attract"?"fwd":"back")}at(t,e){if(this.id==="attract"){let o=(this.d.attract||[]).find(l=>l[4]==="quick"&&t>l[0]&&t<l[0]+l[2]&&e>l[1]&&e<l[1]+l[3]);return{act:o?"quick":"start",id:o?o[5]:""}}let n=o=>t>=o[0]&&t<=o[0]+o[2]&&e>=o[1]&&e<=o[1]+o[3];if(this.sheetT&&n(this.sheet.rect))return{slab:this.sheet,act:"sheet"};let i=o=>t>=o.rect[0]&&t<=o.rect[0]+o.rect[2]&&e>=o.rect[1]&&e<=o.rect[1]+o.rect[3];for(let o of[...this.dock,this.adS])if(i(o))return{slab:o,act:o.act,id:o.id};if(this.id!=="home"&&i(this.back))return{slab:this.back,act:"back"};let r=this.cur;if(!r)return null;if(r.map&&!r.map.slab){let o=null,l=34;if(r.map.pts.forEach(c=>{let h=Math.hypot(c.x-t,c.y-e);h<l&&c.i!=="home"&&(l=h,o=c)}),o)return{act:"item",id:o.i}}let a=r.slabs.find(o=>o.act&&i(o));return a?{slab:a,act:a.act,id:a.id}:{act:""}}point(t,e){let n=t===null?null:this.at(t,e),i=n&&n.slab&&n.act?n.slab:null;if(this.hover!==i&&(this.hover&&(this.hover.hotT=0,this.hover.txT=this.hover.tyT=0),this.hover=i,i&&(i.hotT=1)),i){let r=i.rect;i.txT=te((e-r[1])/r[3]-.5,-.5,.5)*.16,i.tyT=te((t-r[0])/r[2]-.5,-.5,.5)*.16*Math.min(1,420/r[2])}return n}tap(t,e){let n=this.at(t,e);if(this.ripple(t,e,n&&n.slab?n.slab.z:10),!n)return null;n.slab&&(n.slab.press=1,n.slab.sheen=-.4,this.cur&&(this.cur.tapped=n.slab));let i=/^plan-(\w+)-/.exec(this.id);switch(n.act){case"start":this.stack=[],this.show("home","fwd");break;case"quick":this.stack=["home"],this.show(n.id==="ask"?"ask":"cat-"+n.id,"fwd");break;case"home":this.goHome();break;case"back":this.id!=="home"&&this.goBack();break;case"ask":case"askabout":case"newchat":this.go("ask");break;case"cat":this.go("cat-"+n.id);break;case"item":this.go("item-"+n.id);break;case"q":this.go("answer-"+n.id);break;case"near":this.go("near-all");break;case"mapcat":this.go("near-"+n.id);break;case"plan":this.go("plan-evening-0");break;case"planday":this.go(`plan-${n.id}-0`);break;case"planmood":this.go(`plan-${i?i[1]:"evening"}-${n.id}`);break;case"take":this.go("take");break;case"panel":this.openSheet(!this.sheetT);break;case"sheet":this.openSheet(!1);break}return n}async openSheet(t){if(t&&!this.sheetReady){let e=await this.img("panel-full.webp");this.sheet.body.material.uniforms.t.value=this.tex(e),this.sheetReady=!0}this.sheetT=t?1:0}ripple(t,e,n){this.rip.position.set(Ws(t),Xs(e),(n||8)+14),this.ripT=0,this.rip.visible=!0}update(t){this.t+=t;let e=this.t;sn.uT.value=e,this.L=se(this.L,this.LT,4,t),this.ex=se(this.ex,this.exT,4,t),this.adK=se(this.adK,this.adT,5,t),(this.ckN=(this.ckN||0)+t)>2&&(this.ckN=0,this.drawClock()),this.rip.visible&&(this.ripT+=t/.85,this.rip.material.uniforms.k.value=this.ripT,this.ripT>=1&&(this.rip.visible=!1));let n=this.now_==="attract";this.atK=se(this.atK===void 0?1:this.atK,n?1:0,6,t),this.abg.material.uniforms.a.value=this.atK*(1-this.ex),this.abg.visible=this.atK>.01,this.logo.position.z=8+22*this.L,this.bg.material.uniforms.a.value=1-this.ex,this.bg.visible=this.ex<.98;let i=!n&&this.now_!=="home";this.topA=se(this.topA,i?1:0,7,t),this.top.material.uniforms.a.value=this.topA,this.top.visible=this.topA>.01,this.top.position.z=6+16*this.L,this.back.alpha=this.topA,this.back.pivot.visible=this.topA>.02,this.back.dy=0,this.back.place(e,this.L,t),this.dock.forEach((a,o)=>{a.alpha=te(1-this.atK*1.6,0,1),a.dy=-this.atK*90,a.pivot.visible=a.alpha>.02,a.liftT=12+this.ex*60,a.act==="back"&&this.dockT.on==="home"&&(a.liftT=0),a.place(e,nn(this.L,1,this.ex),t)}),this.sheetK=se(this.sheetK,this.sheetT,8,t);{let a=this.sheet,o=this.sheetK;a.alpha=te(o*1.5,0,1),a.dy=-(1-o)*260,a.pivot.visible=o>.02,a.liftT=80,a.place(e,Math.max(1,this.L),t),o<=.02&&(a.shade.visible=!1)}let r=this.adS;r.dy=-this.atK*128,r.dim=1-.8*this.ex,r.liftT=24+this.adK*190+this.ex*250,r.sc=1+this.adK*.16,r.place(e,nn(this.L,1,Math.max(this.adK,this.ex)),t),r.body.material.uniforms.hot.value+=this.adK*.25;for(let a of[...this.views]){a.t+=t;let o=a.state==="out",l=a.dir==="fade"||a.dir==="cut";if(a.words){let c=o?1-te(a.t/.28,0,1):te(a.t/.5,0,1);a.words.material.uniforms.a.value=c*(1-this.ex),a.words.position.z=5+26*this.L+(o?a.t*260:0)}if(a.baseM&&(a.baseM.material.uniforms.a.value=(o?1-te(a.t/.16,0,1):Ze(.12,.42,a.t))*(1-this.ex)),a.slabs.forEach((c,h)=>{if(l)c.ang=0,c.alpha=o?1-te(a.t/.2,0,1):te(a.t/.25,0,1);else if(o){let u=te((a.t-c.d)/.26,0,1),d=a.dir==="back"?1:-1;c.hinge=a.dir==="back"?Ne/2:-Ne/2,c.ang=d*1.05*id(u),c.alpha=1-Ze(.45,1,u)}else{let u=(a.t-c.d)/.62,d=nd(te(u,0,1)),f=a.dir==="back"?1:-1;c.ang=u>=1?0:f*1.15*(1-d),c.alpha=te((a.t-c.d)/.1,0,1)}c.liftT=c.base+this.ex*(70+26*(h%7)),c.dim=1-.8*this.ex,c.pivot.visible=c.alpha>.01,c.place(e,nn(this.L,1,this.ex),t)}),a.map){let c=o?0:1;a.map.z=se(a.map.z,c*(a.map.slab?46:95)*(.25+.75*this.L)*(1+this.ex),3,t),a.map.u.z.value=a.map.z,a.map.u.a.value=a.map.slab?a.map.slab.alpha:o?1-te(a.t/.2,0,1):Ze(.25,.8,a.t)}a.state==="in"&&a.t>1.2&&(a.state="idle"),o&&a.t>.62&&(this.free(a),this.views.splice(this.views.indexOf(a),1))}}};var Br=.15,pl=1.66,ml=class{constructor(t){this.font=t,this.k=0,this.kT=0,this.u={t:{value:null},uRep:{value:1},uOff:{value:0},uK:{value:0},uCol:{value:new Et(1,.86,.58)},uDraw:{value:1.1},uT:{value:0},uFlash:{value:0}};let e=new Qi(pl,pl,Br*1.12,220,1,!0);this.mesh=new qt(e,new Jt({side:Ve,transparent:!0,depthWrite:!1,blending:Os,blendSrc:Bs,blendDst:ss,uniforms:this.u,vertexShader:"varying vec2 vUv; varying vec3 vN, vW; void main(){ vUv = vec2(uv.x, uv.y * 1.12 - .06); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`precision highp float; uniform sampler2D t; uniform float uRep, uOff, uK, uDraw, uT, uFlash; uniform vec3 uCol; varying vec2 vUv; varying vec3 vN, vW;
        void main(){ float front = gl_FrontFacing ? 1. : 0.; float C = ${(Ke*pl).toFixed(5)}, p = ${(Br/15).toFixed(6)}; float x = (front > .5 ? vUv.x : 1. - vUv.x) * C, y = vUv.y * ${Br.toFixed(3)}; float a0 = front > .5 ? vUv.x : 1. - vUv.x;
          vec2 cell = vec2(floor(x / p), floor(y / p)), f = fract(vec2(x, y) / p) - .5; float px = length(vec2(dFdx(vW.x), dFdx(vW.z))) + length(vec2(dFdy(vW.y), 0.)) * .0; float det = 1. - smoothstep(.30, .75, px / p);
          vec2 uvc = mix(vec2(x, y), (cell + .5) * p, det); float u = uvc.x / C * uRep - uOff * (front > .5 ? 1. : -1.); vec4 s = texture2D(t, vec2(u, uvc.y / ${Br.toFixed(3)})); float dotm = mix(.62, 1. - smoothstep(.30, .46, length(f)), det);
          vec3 V = normalize(cameraPosition - vW); float face = abs(dot(normalize(vN), V)); float drawn = 1. - smoothstep(uDraw - .06, uDraw, abs(a0 - .5) * 2.);
          vec3 e = s.rgb * dotm * 2.15 * (.35 + .65 * face) * (front > .5 ? 1. : .42) * (1. + uFlash * 1.4); e += vec3(.010, .030, .036) * dotm * det * .8; float fy = max(fwidth(vUv.y), 1e-5), th = max(.013, fy * .75), rd = min(abs(vUv.y - .014), abs(vUv.y - .986)); float rim = (1. - smoothstep(th - fy * .5, th + fy * .5, rd)) * min(1., .020 / th + .35); float ins = smoothstep(-fy * .5, fy * .5, vUv.y) * (1. - smoothstep(1. - fy * .5, 1. + fy * .5, vUv.y)); e *= ins; e += vec3(.05, .80, .68) * rim * .62;
          float al = (front > .5 ? .50 : .22) * uK * drawn * ins; gl_FragColor = vec4(e * uK * drawn, al); }`})),this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,this.root=new be,this.root.add(this.mesh),this.root.position.y=.5,this.root.rotation.x=.07,this.set("YOUR BUSINESS HERE")}set(t){if(t=(t||"YOUR BUSINESS HERE").toUpperCase().slice(0,40),t===this.name)return;this.name=t;let e=96,n=Cn(8,e),i=n.getContext("2d"),r=`800 ${e*.74}px ${this.font}`;i.font=r;let a=e*1.15,o=i.measureText(t).width+a*2,l=Ke*pl/Br*e,c=Math.max(1,Math.round(l/o));n.width=Math.min(4096,Math.ceil(o));let h=n.width/o;i=n.getContext("2d"),i.fillStyle="#000",i.fillRect(0,0,n.width,e),i.scale(h,1),i.font=r,i.textBaseline="alphabetic",i.fillStyle="#ffe2ae",i.fillText(t,a*.5,e*.765),i.fillStyle="#19e0c4",i.beginPath(),i.arc(o-a*.78,e*.5,e*.125,0,Ke),i.fill(),this.tex&&this.tex.dispose(),this.tex=Fn(n,{aniso:8}),this.tex.wrapS=Ai,this.u.t.value=this.tex,this.u.uRep.value=c,this.u.uFlash.value=1}update(t,e){this.k=se(this.k,this.kT,3.2,t),this.u.uK.value=this.k,this.u.uT.value=e,this.u.uOff.value=e*.03*this.u.uRep.value/6%1,this.u.uFlash.value*=Math.exp(-t*2.4),this.mesh.visible=this.k>.01}};var cx='"CP Inter","Inter",Arial,sans-serif',hd={c21:[-1.8,0],w27:[-1.03,0],f32:[-.3,0],t43:[.5,0],x55:[1.46,0]},ud={c21:[-.92,.58],w27:[1,.22],f32:[-.06,.82],t43:[-.5,-.5],x55:[.42,-.72]},Ys={c21:["21.5\u2033","Countertop"],w27:["27\u2033","Wall mount"],f32:["32\u2033","Floor stand"],t43:["43\u2033","Totem"],x55:["55\u2033","Tower"]},hx=[["tiles","The interface","ui"],["glass","Glass front","glass"],["touch","Touch layer","touch"],["display","Display","display"],["backlight","Backlight","backlight"],["chassis","Steel chassis","chassis"],["speakers","Speakers","speakers"],["computer","Computer","computer"],["network","Network","network"],["door","Service door","door"]];async function dd(s,t={}){let e=s.querySelector("canvas"),n=t.assets||"k3d/",i=matchMedia("(prefers-reduced-motion:reduce)").matches&&!t.motion,r=pn,a=new tl({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1});a.autoClear=!1,a.setClearColor(198413,1),a.info.autoReset=!1;let o=new ni,l=new _n(30,1,.08,90),c=new rl(a),h=r(),u=Math.min(devicePixelRatio||1,t.maxDpr||(h?2:1.75));c.samples=u>=1.75?2:4,t.samples!==void 0&&(c.samples=t.samples);let d=t.font===!1?null:new FontFace("CP Inter",`url(${t.fontUrl||n+"inter.woff2"})`,{weight:"100 900"});d&&d.load().then(C=>document.fonts.add(C)).catch(()=>0);let[f,x]=await Promise.all([fetch(n+"ui.json"+(t.v?"?v="+t.v:"")).then(C=>C.json()),od(n+"kiosk.txt"+(t.v?"?v="+t.v:"")),d?Promise.race([d.loaded.catch(()=>0),new Promise(C=>setTimeout(C,1800))]):0]),M=sd(a,{size:h?256:512}),p=ld(M),m=new ol(o,{small:h}),b=m.U,A=ad(b);o.add(A),new ts().load(n+"ui/logo-kiosk.webp"+(t.v?"?v="+t.v:""),C=>{let tt=new Ge(C);tt.anisotropy=8,tt.needsUpdate=!0,p.name.alphaMap=tt,p.name.needsUpdate=!0});let w=Or("t43",x.t43,p),R=w.info;o.add(w.root);let E=R.sw/1080,g=R.zf-3e-4,y=new dl(f,n+"ui/",{live:!!t.live,still:i,v:t.v});y.g.scale.setScalar(E),y.g.position.set(0,R.scy,g),w.root.add(y.g),await y.init();let D=await y.flat(),P=new si({map:D,toneMapped:!1}),B=(C,tt)=>{let j=C.geometry,pt=j.attributes.position,Mt=new Float32Array(pt.count*2);for(let Dt=0;Dt<pt.count;Dt++)Mt[Dt*2]=pt.getX(Dt)/tt.sw+.5,Mt[Dt*2+1]=(pt.getY(Dt)-tt.sy0)/tt.sh;j.setAttribute("uv",new ve(Mt,2)),C.material=P},z=Or("t43",x.t43,p,{skip:[...Zc,"door"]});z.root.scale.y=-1,o.add(z.root);let F=z.parts.screen.children[0];F.geometry=F.geometry.clone(),B(F,R);let H=w.parts.screen.children[0];H.geometry=H.geometry.clone();let q=H.clone();B(q,R),w.parts.screen.add(q),q.position.z=4e-4,q.visible=!1;let J=new _r(16756838,0);o.add(J,J.target);let k=new ml(cx);o.add(k.root);let Q=new be;o.add(Q);let Y=new cl(Q,f.places,b);b.uRings.value.set(Pn(5),Pn(10),Pn(20),Pn(30));let nt=new be;o.add(nt),nt.visible=!1;let vt=new be;nt.add(vt);let bt={},Ft=new Ii({color:1317926,roughness:.36,metalness:.55,envMap:M,envMapIntensity:1}),L=new Ls({color:1871750,transparent:!0,opacity:.55}),W=!1,st=new qt(new ji(1,160),new Jt({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:{k:{value:0},uT:b.uT},vertexShader:"varying vec2 p; varying vec3 vW; void main(){ p = position.xy; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform float k, uT; varying vec2 p; varying vec3 vW; void main(){ float r = length(p), aa = fwidth(r) * 1.2; vec3 e = vec3(.05, .90, .74) * ((1. - smoothstep(.0035, .0035 + aa, abs(r - .985))) * 1.5 + (1. - smoothstep(.0012, .0012 + aa, abs(r - .72))) * .35 + (1. - smoothstep(.0012, .0012 + aa, abs(r - .46))) * .35 + smoothstep(.80, 1., r) * .035); vec3 V = normalize(cameraPosition - vW); float al = mix(.74, .93, smoothstep(.2, 1., r)) * (1. - .2 * pow(max(1. - V.y, 1e-5), 4.)); gl_FragColor = vec4((vec3(.005, .0095, .0155) * al + e) * k, al * k); }"}));st.rotation.x=-Math.PI/2,st.position.y=-8e-4,st.renderOrder=-2,o.add(st),st.visible=!1;function _t(){if(W)return;W=!0;let C=(tt,j)=>{let pt=Or(tt,x[tt],p,{skip:["door"]}),Mt=pt.parts.screen.children[0];Mt.geometry=Mt.geometry.clone(),B(Mt,x[tt].info),Mt.material=P.clone();let Dt=new be;Dt.add(pt.root);let Kt=Or(tt,x[tt],p,{skip:["door"]});Kt.parts.screen.children[0].geometry=Mt.geometry,Kt.parts.screen.children[0].material=Mt.material;let oe=new be;if(oe.add(Kt.root),oe.scale.y=-1,vt.add(Dt,oe),bt[tt]={g:Dt,mg:oe,b:pt,k:0,i:j},tt==="c21"||tt==="w27"){let Zt=new qt(tt==="c21"?new An(.52,.92,.42):new An(.56,2.06,.05),Ft),Ae=Zt.clone();tt==="c21"?(Zt.position.y=Ae.position.y=.46,pt.root.position.y=Kt.root.position.y=.92):(Zt.position.set(0,1.03,-.085),Ae.position.copy(Zt.position));let ee=new hr(Zt.geometry),Rt=new Zi(ee,L);Rt.position.copy(Zt.position),Dt.add(Zt,Rt),oe.add(Ae)}};["c21","w27","f32","x55"].forEach(C)}let _={mode:"orbit",yaw:.95,pitch:.16,dist:9,P:new N(0,1.1,0),ox:0,oy:0,fov:30,uy:0,up:0,vy:0,mx:0,my:0,smx:0,smy:0,e:0,eT:0,day:0,dayT:0,lift:0,liftT:0,size:"t43",sizeK:0,sizeT:0,intro:i||t.skipIntro?99:0,t:0,seen:!0,drag:!1,w:0,h:0,fin:"black",cat:null,sel:null,auto:0,idle:0},Nt=[],ge=s.querySelector(".k3-labels"),Ut=t.inset||(()=>({l:0,t:0,r:0,b:0}));function ce(){let C=pn(),tt=_.h/_.w;switch(_.mode){case"touch":return{P:[0,R.scy,R.zf],b:[R.sw*1.05,R.sh*1.035],y:0,p:0,f:23};case"city":return{P:[0,.3,0],b:C?[4.1,3.9]:[7.4,3.75],y:(C?-.2:.32)+Math.sin(_.auto*.16)*.3,p:C?.7:.6,f:32};case"ad":return{P:C?[0,.97,.1]:[.02,.9,.1],b:C?[1.1,1.42]:[2.55,1.86],y:.3,p:.085,f:30};case"parts":{let j=_e(),pt=Ze(0,1,_.eT);return{P:[0,.99,nn(0,.27*j,pt)],b:[nn(1,C?1.32:2.15,pt),nn(2.1,C?2.55:2.42,pt)],y:nn(.42,C?.78:.92,pt),p:.13,f:27}}case"sizes":{let j=(C?ud:hd)[_.size];return _.sizePick?{P:[j[0]*.82,_.size==="c21"?1.12:1.05,j[1]*.5],b:C?[1.7,2.6]:[3.2,2.5],y:0,p:.05,f:28}:{P:[C?0:-.12,1.08,0],b:C?[2.62,2.75]:[4.75,2.55],y:0,p:C?.085:.05,f:28}}default:return{P:[0,.99,0],b:C?[1.32,2.16]:[1.5,2.2],y:.43+(i?0:Math.sin(_.t*.21)*.1),p:.105,f:30}}}let _e=()=>pn()?.62:1;function $t(){if(_.dirty||!_.w){let pt=s.querySelector(".k3-tog"),Mt=s.getBoundingClientRect(),Dt=pt&&pt.getBoundingClientRect();_.tog=Dt&&Dt.width?[Dt.left-Mt.left-6,Dt.top-Mt.top-6,Dt.right-Mt.left+6,Dt.bottom-Mt.top+6]:null}let C=s.getBoundingClientRect(),tt=Math.max(2,Math.round(e.clientWidth||C.width)),j=Math.max(2,Math.round(e.clientHeight||C.height));tt===_.w&&j===_.h&&!_.dirty||(_.dirty=!1,_.w=tt,_.h=j,a.setPixelRatio(u),a.setSize(tt,j,!1),c.size(Math.max(2,Math.floor(tt*u)),Math.max(2,Math.floor(j*u))),l.aspect=tt/j,sn.dpr=u)}let Ue={};function Ie(C,tt,j,pt,Mt){if(Mt<0)return Ue[C]=0,j;if(!Mt)return tt;let Dt=2/pt,Kt=Dt*Mt,oe=1/(1+Kt+.48*Kt*Kt+.235*Kt*Kt*Kt),Zt=tt-j,Ae=((Ue[C]||0)+Dt*Zt)*Mt;return Ue[C]=((Ue[C]||0)-Dt*Ae)*oe,j+(Zt+Ae)*oe}function Qe(C,tt){let j=_.free||ce(),pt=_.free?{}:Ut(_.mode,_)||{},Mt=Math.max(80,_.w-(pt.l||0)-(pt.r||0)),Dt=Math.max(80,_.h-(pt.t||0)-(pt.b||0)),Kt=Math.tan(j.f*Math.PI/360),oe=Math.max(j.b[0]*_.h/2/(Kt*Mt),j.b[1]*_.h/2/(Kt*Dt)),Zt=(pt.l||0)+Mt/2-_.w/2,Ae=(pt.t||0)+Dt/2-_.h/2,ee=_.intro<4.6?1.15:.6,Rt=(tn,$n,xn)=>Ie(tn,$n,xn,ee,tt?-1:C),ke=_.intro<5?1-Ze(0,4.4,_.intro):0;_.P.set(Rt("x",_.P.x,j.P[0]),Rt("y",_.P.y,j.P[1]),Rt("z",_.P.z,j.P[2])),_.fov=Rt("f",_.fov,j.f),_.dist=Rt("d",_.dist,oe),_.ox=Rt("ox",_.ox,Zt),_.oy=Rt("oy",_.oy,Ae),_.byaw=Rt("w",_.byaw===void 0?j.y+.5:_.byaw,j.y),_.bp=Rt("p",_.bp===void 0?j.p+.05:_.bp,j.p),_.drag||(_.uy+=_.vy*C,_.vy*=Math.exp(-C*2.6),_.mode==="touch"?(_.uy=se(_.uy,0,2.2,C),_.up=se(_.up,0,2.2,C)):_.up=se(_.up,te(_.up,-.16,.55),5,C)),_.smx=se(_.smx,_.mx,4,C),_.smy=se(_.smy,_.my,4,C),_.tk=tt?+(_.mode==="touch"):se(_.tk||0,_.mode==="touch"?1:0,3,C);let de=nn(.06,.13,_.tk),xe=i?0:Math.sin(_.t*.5)*.035*_.tk,Oe=_.byaw+_.uy+_.smx*de+xe,we=te(_.bp+_.up+_.smy*de*.45+(i?0:Math.sin(_.t*.37)*.014*_.tk),-.05,1.25),Re=_.dist*(1+ke*.55);l.position.set(_.P.x+Re*Math.sin(Oe)*Math.cos(we),Math.max(.12,_.P.y+Re*Math.sin(we)),_.P.z+Re*Math.cos(Oe)*Math.cos(we)),l.lookAt(_.P),l.fov=_.fov,l.aspect=_.w/_.h,l.setViewOffset(_.w,_.h,-_.ox,-_.oy,_.w,_.h),l.updateProjectionMatrix(),l.updateMatrixWorld(),_.y=Oe}let ie=new N;function mn(C){ge.textContent="",Nt=[];let tt=j=>{let pt=document.createElement(j.tap?"button":"div");j.tap&&(pt.type="button",pt.addEventListener("click",j.tap)),pt.className="k3-l "+C+(j.cls?" "+j.cls:"");let Mt=document.createElement("div"),Dt=document.createElement("b");if(Dt.textContent=j.t,Mt.appendChild(Dt),j.s){let Kt=document.createElement("span");Kt.textContent=j.s,Mt.appendChild(Kt)}pt.appendChild(Mt),j.c&&pt.style.setProperty("--c",j.c),ge.appendChild(pt),j.b=pt,j.k=0,Nt.push(j)};C==="city"&&(Y.list.filter(j=>j.onT).sort((j,pt)=>j.m-pt.m).forEach(j=>tt({id:j.id,t:j.n.replace(/ \(.*\)$/,""),s:j.m<=30?Math.max(1,Math.round(j.m))+" min walk":(j.mi<10?j.mi:Math.round(j.mi))+" mi",c:Bi[j.c],pos:pt=>pt.set(j.top.x,j.top.y+.05-(m.dropY||0),j.top.z),place:j,tap:()=>Z.place(j.id)})),tt({ring:1,cls:"ring",t:"N",pos:j=>{wn(Pn(30)+.22,Jc,.01,j),j.y-=m.dropY||0}}),[5,10,20,30].forEach((j,pt)=>tt({ring:1,cls:"ring",t:j+" min",pos:Mt=>{let Dt=-_.y-(pn()?.55:.95),Kt=wn(Pn(j),Dt,.01,Mt);Kt.y-=m.dropY||0}}))),C==="parts"&&hx.filter(j=>!pn()||!/chassis|network/.test(j[0])).forEach(([j,pt,Mt],Dt)=>tt({id:j,t:pt,i:Dt,pos:Kt=>{if(Mt==="ui")return Kt.set(0,R.sy1+.02,y.g.position.z+.16);let oe=w.parts[Mt].position.z,Zt=Mt==="speakers"?R.y0+.3:Mt==="computer"?R.scy+.23:Mt==="network"?R.scy+.26:Mt==="chassis"?R.sy1+.02:Mt==="glass"||Mt==="door"?R.H:R.sy1+.01,Ae=Mt==="computer"?-.105:Mt==="network"?.125:Mt==="speakers"?.115:0;return Kt.set(Ae,Zt,oe+(Mt==="door"?-.04:.02))}})),C==="sizes"&&Object.keys(Ys).forEach(j=>tt({id:j,t:Ys[j][0],s:Ys[j][1],tap:()=>Z.size(j),pos:pt=>{let Mt=Fe(j),Dt=x[j].info;return pt.set(Mt[0],j==="w27"?2.12:(j==="c21"?.92:0)+Dt.H+.07,Mt[1])}}))}let Fe=C=>(pn()?ud:hd)[C];function rn(C){if(!Nt.length)return;let tt=_.mode,j=[],pt=pn(),Mt=Ut(_.mode,_)||{},Dt={l:tt==="city"&&!pt?(Mt.l||0)/.74:6,r:_.w-6,t:(Mt.t||0)*.6+4,b:_.h-(Mt.b||0)+14};if(tt==="city"){let ee=1e9,Rt=-1e9,ke=1e9,de=-1e9;for(let[Oe,we]of[[-.31,1.93],[.31,1.93],[-.31,.15],[.31,.15]]){ie.set(Oe,we,0).project(l);let Re=(ie.x*.5+.5)*_.w,tn=(-ie.y*.5+.5)*_.h;ee=Math.min(ee,Re),Rt=Math.max(Rt,Re),ke=Math.min(ke,tn),de=Math.max(de,tn)}j.push([ee,ke,Rt,de]);let xe=_.tog;xe&&j.push(xe)}let Kt=Nt.map(ee=>{ee.pos(ie);let Rt=ie.clone().applyMatrix4(l.matrixWorldInverse).z,ke=Rt<0;if(tt==="city"){let de=ie.clone().sub(new N(0,b.uCy.value,0)).normalize(),xe=l.position.clone().sub(ie).normalize();ke=ke&&de.dot(xe)>(ee.ring?.16:-.1)}return ie.project(l),{o:ee,x:(ie.x*.5+.5)*_.w,y:(-ie.y*.5+.5)*_.h,vis:ke,z:Rt}}),oe=tt==="parts"?Ze(.72,.95,_.e):tt==="sizes"?Ze(.6,.95,_.sizeK):1;if(tt==="parts"){let ee=[],Rt=Kt.sort((de,xe)=>de.x-xe.x),ke=Math.min(...Rt.map(de=>de.y));Rt.forEach((de,xe)=>{let Oe=de.o.w||(de.o.w=de.o.b.offsetWidth)||80,we=0;for(;ee[we]!==void 0&&de.x-Oe/2<ee[we]+8;)we++;ee[we]=de.x+Oe/2;let Re=te(ke-18-we*(pt?21:27),Dt.t,9999);de.o.b.style.setProperty("--len",Math.max(4,de.y-Re-4).toFixed(0)+"px"),de.o.b.style.transform=`translate(${te(de.x,Oe/2+4,_.w-Oe/2-4).toFixed(1)}px,${Re.toFixed(1)}px)`,de.o.b.style.opacity=oe,de.o.b.style.visibility=oe>.02?"visible":"hidden"});return}Kt.sort((ee,Rt)=>(Rt.o.id===_.sel)-(ee.o.id===_.sel)||(ee.o.ring||0)-(Rt.o.ring||0)||Rt.z-ee.z);let Zt=0,Ae=pt?7:16;Kt.forEach(ee=>{let Rt=ee.o,ke=Rt.w||(Rt.w=Rt.b.offsetWidth)||80,de=Rt.h||(Rt.h=Rt.b.offsetHeight)||30,xe,Oe=!1,we=0;for(let $n of tt==="city"&&!Rt.ring?[0,30,60,90,124]:[0])if(xe=[ee.x-ke/2-4,ee.y-$n-de-6,ee.x+ke/2+4,ee.y-$n+1],Oe=ee.vis&&xe[0]>Dt.l&&xe[2]<Dt.r&&xe[1]>Dt.t&&xe[3]<Dt.b&&(tt!=="city"||Zt<Ae||Rt.ring)&&!(tt==="city"&&j.some(xn=>xe[0]<xn[2]&&xe[2]>xn[0]&&xe[1]<xn[3]&&xe[3]>xn[1])),Oe){we=$n;break}Rt.up=Rt.k<.05?we:se(Rt.up||0,we,8,C),Oe&&(j.push(xe),Rt.ring||Zt++);let Re=Rt.id&&(Rt.id===_.sel||tt==="sizes"&&Rt.id===_.size&&_.sizePick),tn=Oe?oe:0;Rt.place&&(tn*=te(Rt.place.on*1.4-.3,0,1)),Rt.ring&&(tn*=b.uRg.value),Rt.k=se(Rt.k,tn,9,C),Rt.b.classList.toggle("on",!!Re),Rt.b.style.opacity=Rt.k.toFixed(3),Rt.b.style.visibility=Rt.k>.02?"visible":"hidden",Rt.b.style.transform=`translate(${ee.x.toFixed(1)}px,${(ee.y-(Rt.up||0)).toFixed(1)}px)`,tt==="city"&&Rt.b.style.setProperty("--len",Math.max(0,Rt.up-4).toFixed(0)+"px")})}let gn=new Et(.1,1,.85);function ze(C,tt=1){m.pulse({color:C||gn,k:tt,v:2.7,w:.3}),_.flash=1}y.onShow=C=>{let tt=[],j=null,pt=null,Mt=f;C.startsWith("cat-")?pt=C.slice(4):C.startsWith("near-")&&(pt=C.slice(5)),pt==="all"?tt=Y.list.filter(Kt=>Kt.m<=30).map(Kt=>Kt.id):pt&&(tt=Y.cat(pt));let Dt=null;C.startsWith("item-")&&f.places[C.slice(5)]&&(Dt=C.slice(5),tt=[Dt]),C.startsWith("plan-")&&(j=Mt.screens[C].stops,tt=j),C.startsWith("answer-")&&(tt=(Mt.faq[+C.slice(7)].items||[]).filter(Kt=>f.places[Kt])),_.cat=pt,_.sel=Dt,Y.show(tt),Y.select(Dt),Y.setRoute(j),_.mode==="city"&&mn("city"),t.onScreen&&t.onScreen(C,{cat:pt,sel:Dt,route:j,ids:tt})};let O=C=>{let tt=C&&(C.act==="cat"||C.act==="mapcat")?Bi[C.id]:C&&C.act==="item"&&f.places[C.id]?Bi[f.places[C.id].c]:C&&C.act==="ad"||C&&/plan/.test(C.act||"")?"#FFC25C":null;return tt?new Et(tt).multiplyScalar(1.15):gn},an=new yr,Me=new Tt,ye=new he,ht=new N,Te=new N,Bt=0,Gt=0,T=0,v=null,G=0;function ot(C,tt){let j=e.getBoundingClientRect();if(Me.set((C-j.left)/j.width*2-1,-((tt-j.top)/j.height)*2+1),an.setFromCamera(Me,l),y.g.updateMatrixWorld(),ye.copy(y.g.matrixWorld).invert(),ht.copy(an.ray.origin).applyMatrix4(ye),Te.copy(an.ray.direction).transformDirection(ye),ht.z<=0||Te.z>=0)return null;let pt=(22*y.L-ht.z)/Te.z,Mt=ht.x+Te.x*pt+540,Dt=960-(ht.y+Te.y*pt);return Mt>=0&&Mt<=1080&&Dt>=0&&Dt<=1920?[Mt,Dt]:null}let it=()=>_.mode==="orbit"||_.mode==="touch"||_.mode==="city"||_.mode==="ad";e.addEventListener("pointerdown",C=>{C.button||(v=C.pointerId,Bt=C.clientX,Gt=C.clientY,T=0,G=performance.now(),_.drag=!0,_.vy=0,Z.touched())});let ct=new AbortController,dt={signal:ct.signal};addEventListener("pointermove",C=>{if(_.drag&&C.pointerId===v){let j=C.clientX-Bt,pt=C.clientY-Gt;if(Bt=C.clientX,Gt=C.clientY,T+=Math.abs(j)+Math.abs(pt),T>7){let Mt=_.mode==="touch"?.0035:.0072;_.uy-=j*Mt,_.vy=-j*Mt*30,_.mode==="touch"&&(_.uy=te(_.uy,-.75,.75)),_.mode==="sizes"&&(_.uy=te(_.uy,-.9,.9)),C.pointerType!=="touch"&&(_.up+=pt*.0032)}return}if(C.pointerType!=="mouse")return;let tt=e.getBoundingClientRect();if(!(tt.bottom<0||tt.top>innerHeight))if(_.mx=te(((C.clientX-tt.left)/tt.width-.5)*2,-1,1),_.my=te(((C.clientY-tt.top)/tt.height-.5)*2,-1,1),C.target===e&&it()){let j=ot(C.clientX,C.clientY),pt=j?y.point(j[0],j[1]):y.point(null);e.style.cursor=pt&&pt.act?"pointer":"grab"}else y.point(null),e.style.cursor="grab"},{passive:!0,signal:ct.signal});let et=C=>{if(!(!_.drag||C.pointerId!==v)&&(_.drag=!1,T<9&&C.type==="pointerup"&&performance.now()-G<700)){if(it()){let tt=ot(C.clientX,C.clientY);if(tt){Z.tap(tt[0],tt[1]);return}}if(_.mode==="sizes"){let tt=Object.keys(Ys).map(j=>{let pt=Fe(j);ie.set(pt[0],1,pt[1]).project(l);let Mt=e.getBoundingClientRect();return[j,Math.abs((ie.x*.5+.5)*Mt.width-(C.clientX-Mt.left))]}).sort((j,pt)=>j[1]-pt[1])[0];tt[1]<90&&Z.size(tt[0])}}};addEventListener("pointerup",et,dt),addEventListener("pointercancel",et,dt),e.addEventListener("pointerleave",()=>y.point(null));let Z={st:_,S:y,city:m,places:Y,tick:k,ui:f,cam:l,R:a,post:c,M:p,K:w,kinds:x,get mode(){return _.mode},touched(){_.idle=0,t.onTouch&&t.onTouch()},set(C){if(C===_.mode)return;let tt=_.mode;_.mode=C,_.uy=((_.uy+Math.PI)%Ke+Ke)%Ke-Math.PI,_.vy=0,_.up=0,C!=="city"&&(_.auto=0),(Math.abs(_.uy)>.001&&C!=="orbit"||C==="orbit")&&(_.byaw+=_.uy,_.uy=0),_.eT=C==="parts"?1:0,_.liftT=C==="parts"||C==="sizes"?1:0,_.sizeT=C==="sizes"?1:0,_.sizePick=!1,y.adT=C==="ad"?1:0,y.LT=C==="touch"?1:C==="orbit"?2:C==="ad"?1:.5,_.riseT=C==="touch"&&!pn()?.84:0,k.kT=C==="ad"?1:C==="orbit"?.92:0,C==="sizes"&&(_t(),y.flat()),C==="city"?Y.list.some(pt=>pt.onT)||(y.id==="attract"||y.id==="home"?y.go("near-all"):Y.show(Y.list.filter(pt=>pt.m<=30).map(pt=>pt.id))):(C==="orbit"||C==="ad"||C==="parts"||C==="sizes")&&y.id!=="home"&&y.goHome(),mn(C),tt!==C&&C!=="parts"&&C!=="sizes"&&ze(C==="ad"?O({act:"ad"}):null,.8),t.onMode&&t.onMode(C,tt)},tap(C,tt){let j=y.tap(C,tt);if(ze(O(j),j&&j.act?1:.6),!!j){if(j.act==="ad"){Z.set("ad");return}if(j.act==="near"||j.act==="plan"){_.mode!=="city"&&(clearTimeout(_.toCity),_.toCity=setTimeout(()=>{/^(near|plan)/.test(y.id)&&Z.set("city")},i?0:1150));return}return j.act&&_.mode==="orbit"&&Z.set("touch"),j.act==="home"&&_.mode==="city"&&Z.set("touch"),j.act==="panel"&&t.onPanel&&t.onPanel(),j}},cat(C){y.go("near-"+C),ze(O({act:"cat",id:C}))},place(C){_.sel=_.sel===C?null:C,Y.select(_.sel),_.sel&&ze(O({act:"item",id:C}),.8),t.onPlace&&t.onPlace(_.sel?{id:C,...f.places[C]}:null)},open(C){y.go("item-"+C),Z.set("touch")},plan(C,tt){y.go(`plan-${C}-${tt}`),ze(O({act:"plan"}))},apart(C){_.eT=te(C,0,1)},day(C){return _.dayT=C===void 0?_.dayT>.5?0:1:C?1:0,_.dayT>.5},finish(C){return _.fin=C,p.setFinish(C),ze(null,.7),C},size(C){_.size=C,_.sizePick=!0,t.onSize&&t.onSize(C,x[C].info)},ad(C){y.setAd(C),k.set(C.name&&C.own?C.name:""),ze(O({act:"ad"}),.8),y.flat()},pulse:ze,frame(C=0,tt){I(C,!0)},step(C,tt=20){for(let j=0;j<Math.round(C*tt);j++)ut(1/tt)},draw(){At(),rn(0)},snap(){Qe(0,!0)},shot(C="image/png",tt){return At(),e.toDataURL(C,tt)},info:()=>({calls:a.info.render.calls,tris:a.info.render.triangles,tex:a.info.memory.textures,geo:a.info.memory.geometries,towers:m.count}),resize(){_.dirty=!0,$t()},setPr(C){u=C,_.dirty=!0,$t()},stop(){mt(!1)},start(){mt(!0)}};function ut(C){_.t+=C,_.intro+=C,_.mode==="city"&&!_.drag&&!i&&(_.auto+=C);let tt=_.intro,j=tt>90?1:Ze(.35,1,tt)*(tt<1.15?.75+.25*Math.sin(tt*60):1);sn.uPow.value=j,A.u.uOnk.value=tt>90?1:Ze(.7,1.7,tt),tt>90&&!_.begun&&(_.begun=!0,b.uOn.value=9,y.show("home","cut"),k.kT=.92,k.k=i?.92:k.k,y.LT=2,y.atK=0),tt<=90&&(tt>.9&&!_.p1&&(_.p1=1,m.pulse({k:1.3,v:2.5,w:.34})),tt>2.5&&!_.p2&&(_.p2=1,y.id==="attract"&&(y.ripple(540,1062,10),m.pulse({k:1,v:2.7}),y.show("home","fwd")),y.LT=_.mode==="orbit"?2:1,k.kT=_.mode==="orbit"||_.mode==="ad"?.92:0,_.begun=!0),b.uOn.value=te((tt-.85)*2.6,0,9)),!i&&_.begun&&(_.bt=(_.bt||0)+C)>4.6&&(_.bt=0,(_.mode==="orbit"||_.mode==="city")&&m.pulse({k:.62,v:2.2,w:.26}));let pt=_.sizeK;_.e=se(_.e,_.eT,_.eT>_.e?2.1:3.4,C),_.day=se(_.day,_.dayT,1.5,C),_.lift=se(_.lift,_.liftT,2,C),_.sizeK=se(_.sizeK,_.sizeT,2.6,C),p.blend(1-Math.exp(-C*5));let Mt=il(_.day);b.uDay.value=Mt,b.uSun.value.set(.66,nn(-.16,.145,Mt),-.74).normalize();{let we=(_.byaw||0)-(pn()?.105:.225);b.uSunV.value.set(-Math.sin(we),nn(-.29,-.052,Mt),-Math.cos(we)).normalize(),b.uWarm.value=tt>90?.16:1-.84*Ze(1.4,5,tt)}b.uAtmo.value.setRGB(nn(.03,.052,Mt),nn(.205,.215,Mt),nn(.235,.27,Mt)),m.uStar.uK.value=1-.55*Mt,p.env(1+.25*Mt),J.intensity=5.2*Mt,J.position.copy(b.uSun.value).multiplyScalar(10),c.final.uniforms.uExp.value=1.06,A.u.uMark.value=1-.25*Mt,_.rise=se(_.rise||0,_.riseT||0,2.4,C);let Dt=il(te(_.lift*1.02,0,1)),Kt=Dt*4.4-_.rise;b.uRise.value=1-.85*Dt,b.uWarm.value*=1-Dt,m.drop(Kt),Q.position.y=-Kt;let oe=_.e,Zt=il(te(_.sizeK*1.02,0,1));cd(w,oe,_e()),q.visible=oe>.02,H.visible=!q.visible,y.ex=oe,y.exT=_.eT,y.g.position.z=g+oe*(Kc.glass+.11)*_e(),z.root.visible=oe<.25,A.u.uTint.value=nn(.7,.965,Ze(0,.25,oe)),w.parts.blades0.children[0].rotation.z=_.t*7,w.parts.blades1.children[0].rotation.z=-_.t*7,p.touch.uniforms.uT.value=_.t,p.touch.uniforms.uK.value=Ze(.1,.5,oe);let Ae=Fe("t43"),ee=Ae[0]*Zt,Rt=Ae[1]*Zt;w.root.position.set(ee,0,Rt),z.root.position.set(ee,0,Rt),A.position.set(0,0,0),nt.visible=Zt>.004,st.visible=Zt>.004,A.visible=Zt<.9,A.u.uOnk.value*=1-Zt;let ke=nn(Yn,pn()?1.95:2.75,Zt);st.scale.set(ke,ke,1),st.material.uniforms.k.value=Ze(0,.5,Zt),W&&Object.entries(bt).forEach(([we,Re])=>{let tn=Fe(we),$n=ed(te((Zt-.15-Re.i*.07)/.55,0,1));Re.g.position.set(tn[0],0,tn[1]),Re.mg.position.set(tn[0],0,tn[1]);let xn=Math.max(1e-4,$n);Re.g.scale.set(xn,xn,xn),Re.mg.scale.set(xn,-xn,xn),Re.g.visible=Re.mg.visible=$n>.001});let de=_.mode==="city"?1:0;b.uRg.value=se(b.uRg.value,de,3,C),b.uRmax.value=9,_.flash=se(_.flash||0,0,3.2,C);let xe=_.mode==="sizes"&&_.sizePick?.3:1;for(let we in bt){let Re=bt[we].b.parts.screen.children[0].material,tn=we===_.size?1:xe;Re.color.setScalar(se(Re.color.r,tn,5,C))}_.dimK=se(_.dimK===void 0?1:_.dimK,_.size==="t43"?1:xe,5,C),sn.uPow.value*=_.dimK;let Oe=j*(3+4.5*_.flash+(i?0:.35*Math.sin(_.t*1.6)));p.led.color.setRGB(.012*Oe,.3*Oe,.25*Oe),p.halo.uniforms.k.value=Oe/3,b.uGlow.value.setRGB(.3+.1*_.flash,.72+.9*_.flash,.8+.7*_.flash).multiplyScalar(j),m.update(C),Y.update(C,_.t),k.update(C,_.t),k.root.position.y=.5-Zt*.2,p.uPx.value=c.h/(2*Math.tan(l.fov*Math.PI/360)),y.uPx&&(y.uPx.value=c.h/(2*Math.tan(l.fov*Math.PI/360))),m.uStar.uPx.value=u*(pn()?1.15:1.25),y.update(C),Qe(C)}function At(){a.info.reset(),m.view(l),c.render(o,l,i?0:_.t*13.7%97)}function I(C){$t(),ut(C),At(),rn(C),t.onFrame&&t.onFrame(_,C)}let $=Z.slow={n:0,ema:.016,lvl:0,run:0},rt=0,lt=0,ft=!1,yt=u,zt=c.samples;function at(C){$.lvl=C,c.samples=C===0?zt:C===1?Math.min(zt,2):0,u=C<3?yt:Math.max(.7,yt*(C===3?.8:.66)),c.levels=C<3?3:2,c.bloom=C<4,p.simple(C>1),_.dirty=!0,$t()}function Yt(){let C=a.getContext(),tt=new Uint8Array(4),j=b.uOn.value,pt=k.k,Mt=k.mesh.visible,Dt=sn.uPow.value;b.uOn.value=9,k.u.uK.value=.92,k.mesh.visible=!0,sn.uPow.value=1;let Kt=[],oe=Zt=>{let Ae=1e9;for(let ee=0;ee<Zt;ee++){let Rt=performance.now();At(),C.readPixels(0,0,1,1,C.RGBA,C.UNSIGNED_BYTE,tt),ee>1&&(Ae=Math.min(Ae,performance.now()-Rt))}return Ae};for(let Zt=0;Zt<3;Zt++){if(Zt===1&&zt<=2)continue;if(at(Zt),Zt===2)break;let Ae=oe(Zt?6:9);if(Kt.push(+Ae.toFixed(1)),Ae<12)break}Z.trial=Kt,b.uOn.value=j,k.u.uK.value=pt,k.mesh.visible=Mt,sn.uPow.value=Dt}function It(C){if(lt=requestAnimationFrame(It),document.hidden||!_.seen){rt=C;return}let tt=Math.max(0,(C-rt)/1e3||0);rt=C,$.run=tt>.1?$.run+1:0,tt>0&&tt<.5&&(tt<=.1||$.run>30)&&($.n++,$.ema+=(tt-$.ema)*.05,$.n>150&&$.ema>.0245&&$.lvl<4&&!t.fixed&&($.n=0,$.ema=.017,at($.lvl+1))),I(Math.min(.05,tt))}function mt(C){C&&!ft?(ft=!0,rt=performance.now(),lt=requestAnimationFrame(It)):!C&&ft&&(ft=!1,cancelAnimationFrame(lt))}let Xt=[];if("IntersectionObserver"in window){let C=new IntersectionObserver(tt=>{_.seen=tt[tt.length-1].isIntersecting},{threshold:.01});C.observe(e),Xt.push(C)}if("ResizeObserver"in window){let C=new ResizeObserver(()=>{_.dirty=!0,Nt.forEach(tt=>{tt.w=tt.h=0})});C.observe(e),Xt.push(C)}Z.detail=C=>at(C),Z.dispose=()=>{mt(!1),ct.abort(),Xt.forEach(C=>C.disconnect());try{a.dispose()}catch{}},e.addEventListener("webglcontextlost",C=>{C.preventDefault(),Z.dispose(),t.onLost&&t.onLost()}),$t(),mn("orbit"),_.byaw=void 0,y.LT=.4;{let C=ce();_.P.set(...C.P)}Qe(0,!0),_.intro>90&&Qe(0,!0),ut(0);{let C=performance.now();a.setRenderTarget(c.rt);let tt=a.compileAsync(o,l);a.setRenderTarget(null),await Promise.race([Promise.all([tt,c.warm()]).catch(()=>0),new Promise(j=>setTimeout(j,25e3))]),y.warm(a),k.tex&&a.initTexture(k.tex),!t.fixed&&!t.manual&&Yt(),Z.warmMs=Math.round(performance.now()-C)}return I(0),t.manual||mt(!0),s.classList.add("k3-live"),Z}var ux={c21:["Front desks, check-in counters and side tables in waiting rooms.","About 2 ft tall on its stand",21.5],w27:["Elevator landings, hallways and lobbies short on floor space.","Mounted flat to the wall at eye level",27],f32:["Hotel lobbies, medical offices and service lounges.","About 5 ft 4 in tall",32],t43:["Busy lobbies, showrooms and dealership floors.","About 6 ft 4 in tall",43],x55:["Large lobbies, resorts and main entrances. The big one.","About 7 ft 2 in tall",55]},dx=s=>{let t=s/Math.hypot(16,9),e=n=>(Math.round(n*10)/10).toString();return`${e(9*t*.9185)}\u2033 \xD7 ${e(16*t*.1208)}\u2033`};async function fd(s,t={}){let e=(L,W=s)=>W.querySelector(L),n=(L,W=s)=>[...W.querySelectorAll(L)],i=e(".k3-copy"),r=e(".k3-bar"),a=L=>e(`[data-m="${L}"]`,i),o=matchMedia("(prefers-reduced-motion:reduce)").matches,l={},c=null,h=()=>{let L=s.getBoundingClientRect(),W=r.getBoundingClientRect(),st=pn(),_t=e(".k3-tog");for(let _ of["orbit","touch","city","ad","parts","sizes"]){let Nt=a(_).getBoundingClientRect(),ge=L.bottom-W.top;if(st)l[_]=_==="orbit"?{t:Nt.bottom-L.top+6,b:ge+4,l:0,r:0}:_==="touch"?{t:64,b:ge+8,l:0,r:0}:{t:_==="parts"?134:_==="sizes"?92:60,b:L.bottom-Nt.top+(_==="city"?-8:10),l:0,r:0};else{let Ut=Nt.right-L.left;l[_]={l:_==="city"?Ut*.74:_==="touch"?Ut*.92:Ut-6,r:_==="orbit"?0:_==="city"?-60:_==="touch"?Math.max(18,(_t?_t.getBoundingClientRect().width:0)+24):18,t:_==="touch"?12:_==="parts"||_==="sizes"?84:26,b:_==="touch"?ge+8:_==="city"?ge-30:ge+6}}}};h(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(h);let u=e(".k3-scrim");addEventListener("resize",h),"ResizeObserver"in window&&new ResizeObserver(h).observe(s);let d=L=>{n("[data-m]",i).forEach(_t=>{let _=_t.dataset.m===L;_t.classList.toggle("on",_),_t.inert=!_}),n("[data-mode]",r).forEach(_t=>{let _=_t.dataset.mode===L;_t.classList.toggle("on",_),_t.setAttribute("aria-pressed",_)}),s.dataset.mode=L;let W=e(".k3-scrim"),st=s.getBoundingClientRect();W&&pn()&&(W.style.height=(L==="orbit"||L==="touch"?0:st.bottom-a(L).getBoundingClientRect().top+64)+"px")};d("orbit");let f=e("#k3-apart"),x=L=>{f.value=L,f.style.setProperty("--v",L+"%")},M=()=>{s.classList.remove("k3-live"),s.classList.add("k3-off");let L=e(".k3-poster"),W=s.querySelector("picture source");W&&W.dataset.full&&(W.srcset=W.dataset.full),L&&L.dataset.full&&(L.src=L.dataset.full)},p=0,m=()=>{Ft(!1);let L=e("canvas");if(s.classList.remove("k3-live"),L.replaceWith(L.cloneNode(!1)),++p>3)return M();let W=c.mode,st=async()=>{if(!document.hidden){document.removeEventListener("visibilitychange",st);try{c=await b(!0),W!=="orbit"&&c.set(W),y.value&&F()}catch{M()}}};document.addEventListener("visibilitychange",st),setTimeout(st,500)},b=L=>dd(s,{...t,skipIntro:L||t.skipIntro,onLost:m,inset:W=>l[W]||{},onTouch:()=>Ft(!1),onMode:W=>{d(W),W==="parts"&&x(0),W!=="sizes"&&n(".k3-sizes button").forEach(st=>st.classList.remove("on"))},onScreen:W=>{let st=W.startsWith("near-")?W.slice(5):W.startsWith("cat-")?W.slice(4):W.startsWith("plan")?"plan":"";n(".k3-chips button").forEach(_t=>{let _=_t.dataset.cat===st;_t.classList.toggle("on",_),_t.setAttribute("aria-pressed",_),_&&pn()&&_t.parentNode.scrollWidth>_t.parentNode.clientWidth&&_t.parentNode.scrollTo({left:_t.offsetLeft-60,behavior:o?"auto":"smooth"})}),n(".k3-list button").forEach(_t=>_t.classList.toggle("on",_t.dataset.go===W||(_t.dataset.go||"").split("-")[0]===W.split("-")[0]&&/^(near|plan)/.test(W)))},onSize:W=>{n(".k3-sizes button").forEach(Nt=>Nt.classList.toggle("on",Nt.dataset.size===W));let st=ux[W],_t=e(".k3-spec");_t.textContent="";let _=document.createElement("b");_.textContent=`${Ys[W][1]}. `,_.style.color="#fff",_t.append(_,`${st[0]} ${st[1]}. Your ad is ${dx(st[2])} at this size.`),h()},onFrame:W=>{W.mode==="parts"&&document.activeElement!==f&&Math.abs(W.eT*100-f.value)>.5&&x(Math.round(W.eT*100)),t.onFrame&&t.onFrame(W)}}),A="",w=L=>{let W=L.target.closest&&L.target.closest("[data-mode]");W&&(A=W.dataset.mode,d(A))};s.addEventListener("click",w);try{c=await b(),s.removeEventListener("click",w)}catch(L){return s.removeEventListener("click",w),d("orbit"),M(),console.warn("3D stage unavailable:",L&&L.message),null}h(),setTimeout(h,600);let R=(L,W=!0)=>{if(W&&Ft(!1),L===c.mode&&L!=="orbit"){c.set("orbit");return}c.set(L)};n("[data-mode]").forEach(L=>L.addEventListener("click",()=>R(L.dataset.mode))),n(".k3-list button").forEach(L=>L.addEventListener("click",()=>{Ft(!1);let W=L.dataset.go;if(W==="ad"){c.set("ad");return}c.S.stack=["home"],c.S.show(W,"fwd"),c.pulse(),/^(near|plan)/.test(W)&&setTimeout(()=>c.set("city"),o?0:1e3)})),n(".k3-chips button").forEach(L=>L.addEventListener("click",()=>{Ft(!1);let W=L.dataset.cat;W==="plan"?c.plan("evening",0):c.cat(W)})),n(".k3-sizes button").forEach(L=>L.addEventListener("click",()=>{Ft(!1),c.size(L.dataset.size)})),f.addEventListener("input",()=>{Ft(!1),x(f.value),c.apart(f.value/100)});let E=e("#k3-day"),g=e("#k3-fin");E.addEventListener("click",()=>{let L=c.day();E.setAttribute("aria-pressed",L);let W=e("span",E);W&&(W.textContent=L?"Night":"Sunrise")}),g.addEventListener("click",()=>{let L=c.st.fin==="black"?"silver":"black";c.finish(L),g.setAttribute("aria-pressed",L==="silver");let W=e("span",g);W&&(W.textContent=L==="silver"?"Black":"Silver")});let y=e("#k3-name"),D=e("#k3-kind"),P=e("#k3-logo"),B=new URLSearchParams(location.search),z=0,F=()=>{let L=y.value.trim().slice(0,60),W=D.value.trim().slice(0,60);try{sessionStorage.setItem("k3-ad",JSON.stringify([L,W]))}catch{}c.ad({name:L||"Your business",kind:W||(L?"Featured nearby":"Your ad here"),own:!!L,tag:"Seen by every guest who taps the screen, all year.",web:L?L.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"").slice(0,26)+".com":"citypulsekiosks.com"})};[y,D].forEach(L=>L.addEventListener("input",()=>{Ft(!1),clearTimeout(z),z=setTimeout(F,140)})),e(".k3-form").addEventListener("submit",L=>{L.preventDefault(),F(),y.blur(),D.blur()}),P.addEventListener("change",()=>{let L=P.files&&P.files[0];if(!L||!/^image\//.test(L.type))return;let W=URL.createObjectURL(L),st=new Image;st.onload=()=>{c.ad({logo:st}),URL.revokeObjectURL(W)},st.src=W});let H=(L,W)=>{let st=setInterval(()=>{c.st.intro>=L&&(clearInterval(st),W())},120)};if(H(5.2,()=>c.S.ahead(["near-all","cat-coffee","ask","answer-0","plan-evening-0","cat-eat","near-coffee","near-eat"])),t.first&&t.first!=="orbit"&&!B.get("b")&&H(o?0:3.4,()=>{c.mode==="orbit"&&c.set(t.first)}),!B.get("b"))try{let L=JSON.parse(sessionStorage.getItem("k3-ad")||"[]");(L[0]||L[1])&&(y.value=L[0]||"",D.value=L[1]||"",F())}catch{}B.get("b")&&(y.value=B.get("b").slice(0,60),D.value=(B.get("k")||"").slice(0,60),F(),H(o?0:5,()=>{c.mode==="orbit"&&c.set("ad")}));let q=e(".k3-play"),J=null,k=0,Q=L=>new Promise((W,st)=>{J.no=st,J.id=setTimeout(W,L)}),Y=L=>e(`[data-mode="${L}"] i`,r),nt=(L,W)=>{let st=Y(L);st&&(st.style.transition="none",st.style.transform="scaleX(0)",st.offsetWidth,st.style.transition=`transform ${W}ms linear`,st.style.transform="scaleX(1)")},vt=(L,W)=>c.S.id&&c.tap(L,W);async function bt(){try{let L=c.S;for(let W=0;W<40;W++)c.set("touch"),nt("touch",9e3),await Q(2600),vt(164,980),await Q(3300),L.goBack(),await Q(3100),c.set("city"),nt("city",1e4),await Q(4600),c.cat("eat"),await Q(5400),c.set("ad"),nt("ad",6500),await Q(6500),c.set("parts"),nt("parts",10500),await Q(8200),c.apart(0),await Q(2300),c.set("sizes"),nt("sizes",8500),await Q(3600),c.size("x55"),await Q(4900),c.set("orbit"),await Q(6500)}catch{}}function Ft(L){if(k=performance.now(),L&&!J)J={},q.setAttribute("aria-pressed",!0),bt();else if(!L&&J){clearTimeout(J.id);let W=J.no;J=null,W&&W(),q.setAttribute("aria-pressed",!1),n(".k3-bar i").forEach(st=>{st.style.transition="none",st.style.transform="scaleX(0)"})}}if(q.addEventListener("click",()=>{Ft(!J)}),!o&&t.autoplay!==!1&&!B.get("b")){let L=performance.now(),W=setInterval(()=>{if(!(J||c.mode!=="orbit"||c.st.touchedOnce)){if(document.hidden||!c.st.seen||c.st.intro<5){k=performance.now();return}performance.now()-Math.max(L+4600,k)>5200&&(clearInterval(W),Ft(!0))}},400);s.addEventListener("pointerdown",()=>{c.st.touchedOnce=!0},{once:!0})}return A&&A!=="orbit"&&(Ft(!1),c.st.touchedOnce=!0,c.set(A)),c.tour=Ft,c.measure=h,c}var fx=()=>document.querySelectorAll(".r3-cmp input").forEach(s=>{let t=()=>s.parentNode.style.setProperty("--x",s.value+"%");s.addEventListener("input",t),t()}),pd=()=>{fx(),document.querySelectorAll(".k3[data-assets]").forEach(s=>{if(s.k3)return;let t=s.dataset;s.k3=fd(s,{assets:t.assets,live:t.live==="1",v:t.v,autoplay:t.tour!=="0",first:t.start||""}).then(e=>(window.CityPulse3D=e,e))})};document.readyState==="loading"?addEventListener("DOMContentLoaded",pd):pd();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
