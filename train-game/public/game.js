(()=>{var Dd=0,uu=1,Nd=2;var $s=1,Ud=2,Fr=3,Cs=0,On=1,Nn=2,Qs=0,Or=1,Vo=2,fu=3,du=4,Fd=5;var js=100,Od=101,zd=102,Bd=103,kd=104,Hd=200,Gd=201,Vd=202,Wd=203,pu=204,mu=205,Xd=206,qd=207,Yd=208,Zd=209,Kd=210,Jd=211,$d=212,Qd=213,jd=214,ja=0,tl=1,el=2,Er=3,nl=4,il=5,sl=6,rl=7,Bl=0,t0=1,e0=2,Hi=0,gu=1,xu=2,_u=3,Wo=4,yu=5,vu=6,bu=7;var Mu=300,tr=301,zr=302,kl=303,Hl=304,ol=1e3,zi=1001,al=1002,Dn=1003,n0=1004;var Xo=1005;var bn=1006,Gl=1007;var cs=1008;var li=1009,Su=1010,wu=1011,Br=1012,Vl=1013,Ni=1014,Si=1015,ci=1016,Wl=1017,Xl=1018,er=1020,Eu=35902,Tu=35899,Au=1021,Ru=1022,Ui=1023,os=1026,hs=1027,ql=1028,Yl=1029,Ps=1030,Zl=1031;var Kl=1033,qo=33776,Yo=33777,Zo=33778,Ko=33779,Jl=35840,$l=35841,Ql=35842,jl=35843,tc=36196,ec=37492,nc=37496,ic=37488,sc=37489,Jo=37490,rc=37491,oc=37808,ac=37809,lc=37810,cc=37811,hc=37812,uc=37813,fc=37814,dc=37815,pc=37816,mc=37817,gc=37818,xc=37819,_c=37820,yc=37821,vc=36492,bc=36494,Mc=36495,Sc=36283,wc=36284,$o=36285,Ec=36286;var mo=2300,ll=2301,$a=2302,Qh=2303,jh=2400,tu=2401,eu=2402;var i0=3200;var Tc=0,s0=1,us="",Sn="srgb",go="srgb-linear",xo="linear",Ve="srgb";var Qa=7680;var r0=519,o0=512,a0=513,l0=514,Cu=515,c0=516,h0=517,Pu=518,Iu=519,u0=35044,Qo=35048;var Lu="300 es",vi=2e3,Tr=2001;function Bm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function km(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function f0(){let n=_o("canvas");return n.style.display="block",n}var Kf={},Ar=null;function Du(...n){let t="THREE."+n.shift();Ar?Ar("log",t,...n):console.log(t,...n)}function d0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=d0(n);let t="THREE."+n.shift();if(Ar)Ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function le(...n){n=d0(n);let t="THREE."+n.shift();if(Ar)Ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function co(...n){let t=n.join(" ");t in Kf||(Kf[t]=!0,ie(...n))}function p0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var m0={[ja]:ja,[el]:sl,[nl]:nl,[Er]:il,[tl]:tl,[sl]:el,[rl]:rl,[il]:Er},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jf=1234567,ho=Math.PI/180,Vs=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Nu(n,t){return(n%t+t)%t}function Hm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Gm(n,t,e){return n!==t?(e-n)/(t-n):0}function uo(n,t,e){return(1-e)*n+e*t}function Vm(n,t,e,i){return uo(n,t,1-Math.exp(-e*i))}function Wm(n,t=1){return t-Math.abs(Nu(n,t*2)-t)}function Xm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function qm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Ym(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Zm(n,t){return n+Math.random()*(t-n)}function Km(n){return n*(.5-Math.random())}function Jm(n){n!==void 0&&(Jf=n);let t=Jf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $m(n){return n*ho}function Qm(n){return n*Vs}function jm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Uu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function eg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function g0(n,t){if(t.constructor===Float32Array)return n;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function x0(n,t){if(t.constructor===Float32Array)return n;let e=Fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ou={DEG2RAD:ho,RAD2DEG:Vs,generateUUID:nr,clamp:Se,euclideanModulo:Nu,mapLinear:Hm,inverseLerp:Gm,lerp:uo,damp:Vm,pingpong:Wm,smoothstep:Xm,smootherstep:qm,randInt:Ym,randFloat:Zm,randFloatSpread:Km,seededRandom:Jm,degToRad:$m,radToDeg:Qm,isPowerOfTwo:jm,ceilPowerOfTwo:tg,floorPowerOfTwo:Uu,setQuaternionFromProperEuler:eg,normalize:x0,denormalize:g0},Vu=class Vu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vu.prototype.isVector2=!0;var dt=Vu,nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);p=Math.sin(p*y)/b,a=Math.sin(a*y)/b,c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+x*a}else{c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wu=class Wu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($f.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($f.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wu.prototype.isVector3=!0;var L=Wu,Rh=new L,$f=new nn,Xu=class Xu{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],b=s[4],v=s[7],M=s[2],w=s[5],_=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*g+a*b+c*w,r[6]=o*p+a*v+c*_,r[1]=l*x+h*y+u*M,r[4]=l*g+h*b+u*w,r[7]=l*p+h*v+u*_,r[2]=f*x+d*y+m*M,r[5]=f*g+d*b+m*w,r[8]=f*p+d*v+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var ce=Xu,Ch=new ce,Qf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:t,whitePoint:i,transfer:xo,toXYZ:Qf,fromXYZ:jf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:t,whitePoint:i,transfer:Ve,toXYZ:Qf,fromXYZ:jf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var Le=ng();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hr,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hr===void 0&&(hr=_o("canvas")),hr.width=t.width,hr.height=t.height;let s=hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=hr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ig=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var sg=0,Ih=new L,ni=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zi,s=zi,r=bn,o=cs,a=Ui,c=li,l=n.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=nr(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ol:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ol:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Mu;ni.DEFAULT_ANISOTROPY=1;var qu=class qu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,v=(d+1)/2,M=(p+1)/2,w=(h+f)/4,_=(u+x)/4,S=(m+g)/4;return b>v&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=_/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=_/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qu.prototype.isVector4=!0;var Qe=qu,hl=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ni({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends hl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yo=class extends ni{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends ni{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zl=class zl{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ur.setFromMatrixColumn(t,0).length(),r=1/ur.setFromMatrixColumn(t,1).length(),o=1/ur.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rg,t,og)}lookAt(t,e,i){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),_s.crossVectors(i,di),_s.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),_s.crossVectors(i,di)),_s.normalize(),wa.crossVectors(di,_s),s[0]=_s.x,s[4]=wa.x,s[8]=di.x,s[1]=_s.y,s[5]=wa.y,s[9]=di.y,s[2]=_s.z,s[6]=wa.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],b=i[7],v=i[11],M=i[15],w=s[0],_=s[4],S=s[8],C=s[12],A=s[1],R=s[5],D=s[9],O=s[13],I=s[2],H=s[6],Y=s[10],k=s[14],B=s[3],V=s[7],K=s[11],tt=s[15];return r[0]=o*w+a*A+c*I+l*B,r[4]=o*_+a*R+c*H+l*V,r[8]=o*S+a*D+c*Y+l*K,r[12]=o*C+a*O+c*k+l*tt,r[1]=h*w+u*A+f*I+d*B,r[5]=h*_+u*R+f*H+d*V,r[9]=h*S+u*D+f*Y+d*K,r[13]=h*C+u*O+f*k+d*tt,r[2]=m*w+x*A+g*I+p*B,r[6]=m*_+x*R+g*H+p*V,r[10]=m*S+x*D+g*Y+p*K,r[14]=m*C+x*O+g*k+p*tt,r[3]=y*w+b*A+v*I+M*B,r[7]=y*_+b*R+v*H+M*V,r[11]=y*S+b*D+v*Y+M*K,r[15]=y*C+b*O+v*k+M*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15],y=c*d-l*f,b=a*d-l*u,v=a*f-c*u,M=o*d-l*h,w=o*f-c*h,_=o*u-a*h;return e*(x*y-g*b+p*v)-i*(m*y-g*M+p*w)+s*(m*b-x*M+p*_)-r*(m*v-x*w+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=e*a-i*o,b=e*c-s*o,v=e*l-r*o,M=i*c-s*a,w=i*l-r*a,_=s*l-r*c,S=h*x-u*m,C=h*g-f*m,A=h*p-d*m,R=u*g-f*x,D=u*p-d*x,O=f*p-d*g,I=y*O-b*D+v*R+M*A-w*C+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return t[0]=(a*O-c*D+l*R)*H,t[1]=(s*D-i*O-r*R)*H,t[2]=(x*_-g*w+p*M)*H,t[3]=(f*w-u*_-d*M)*H,t[4]=(c*A-o*O-l*C)*H,t[5]=(e*O-s*A+r*C)*H,t[6]=(g*v-m*_-p*b)*H,t[7]=(h*_-f*v+d*b)*H,t[8]=(o*D-a*A+l*S)*H,t[9]=(i*A-e*D-r*S)*H,t[10]=(m*w-x*v+p*y)*H,t[11]=(u*v-h*w-d*y)*H,t[12]=(a*C-o*R-c*S)*H,t[13]=(e*R-i*C+s*S)*H,t[14]=(x*b-m*M-g*y)*H,t[15]=(h*M-u*b+f*y)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,b=c*h,v=c*u,M=i.x,w=i.y,_=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+v)*M,s[2]=(m-b)*M,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+b)*_,s[9]=(g-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ur.set(s[0],s[1],s[2]).length(),a=ur.set(s[4],s[5],s[6]).length(),c=ur.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let l=1/o,h=1/a,u=1/c;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=vi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===vi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Tr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=vi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===vi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Tr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};zl.prototype.isMatrix4=!0;var $t=zl,ur=new L,Pi=new $t,rg=new L(0,0,0),og=new L(1,1,1),_s=new L,wa=new L,di=new L,td=new $t,ed=new nn,ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ag=0,nd=new L,fr=new nn,ts=new $t,Ea=new L,eo=new L,lg=new L,cg=new nn,id=new L(1,0,0),sd=new L(0,1,0),rd=new L(0,0,1),od={type:"added"},hg={type:"removed"},dr={type:"childadded",child:null},Lh={type:"childremoved",child:null},un=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new ii,i=new nn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new ce}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.multiply(fr),this}rotateOnWorldAxis(t,e){return fr.setFromAxisAngle(t,e),this.quaternion.premultiply(fr),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ea.copy(t):Ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(eo,Ea,this.up):ts.lookAt(Ea,eo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),fr.setFromRotationMatrix(ts),this.quaternion.premultiply(fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),dr.child=t,this.dispatchEvent(dr),dr.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hg),Lh.child=t,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new L(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Dh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=Nu(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Dh(o,r,t+1/3),this.g=Dh(o,r,t),this.b=Dh(o,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Sn){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let i=_0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Le.workingToColorSpace(Wn.copy(this),t),Math.round(Se(Wn.r*255,0,255))*65536+Math.round(Se(Wn.g*255,0,255))*256+Math.round(Se(Wn.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(Wn.copy(this),e);let i=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=Sn){Le.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,i=Wn.g,s=Wn.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Ta);let i=uo(ys.h,Ta.h,e),s=uo(ys.s,Ta.s,e),r=uo(ys.l,Ta.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new it;it.NAMES=_0;var bo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new it(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ws=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new L,es=new L,Nh=new L,ns=new L,pr=new L,mr=new L,ad=new L,Uh=new L,Fh=new L,Oh=new L,zh=new Qe,Bh=new Qe,kh=new Qe,Ss=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),es.subVectors(i,e),Nh.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(es),c=Ii.dot(Nh),l=es.dot(es),h=es.dot(Nh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(o,ns.y),c.addScaledVector(a,ns.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return zh.setScalar(0),Bh.setScalar(0),kh.setScalar(0),zh.fromBufferAttribute(t,e),Bh.fromBufferAttribute(t,i),kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zh,r.x),o.addScaledVector(Bh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),es.subVectors(t,e),Ii.cross(es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ii.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;pr.subVectors(s,i),mr.subVectors(r,i),Uh.subVectors(t,i);let c=pr.dot(Uh),l=mr.dot(Uh);if(c<=0&&l<=0)return e.copy(i);Fh.subVectors(t,s);let h=pr.dot(Fh),u=mr.dot(Fh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(pr,o);Oh.subVectors(t,r);let d=pr.dot(Oh),m=mr.dot(Oh);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(mr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ad.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(ad,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(pr,o).addScaledVector(mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Li):Li.fromBufferAttribute(r,o),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(no),Ra.subVectors(this.max,no),gr.subVectors(t.a,no),xr.subVectors(t.b,no),_r.subVectors(t.c,no),vs.subVectors(xr,gr),bs.subVectors(_r,xr),zs.subVectors(gr,_r);let e=[0,-vs.z,vs.y,0,-bs.z,bs.y,0,-zs.z,zs.y,vs.z,0,-vs.x,bs.z,0,-bs.x,zs.z,0,-zs.x,-vs.y,vs.x,0,-bs.y,bs.x,0,-zs.y,zs.x,0];return!Hh(e,gr,xr,_r,Ra)||(e=[1,0,0,0,1,0,0,0,1],!Hh(e,gr,xr,_r,Ra))?!1:(Ca.crossVectors(vs,bs),e=[Ca.x,Ca.y,Ca.z],Hh(e,gr,xr,_r,Ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new L,new L,new L,new L,new L,new L,new L,new L],Li=new L,Aa=new bi,gr=new L,xr=new L,_r=new L,vs=new L,bs=new L,zs=new L,no=new L,Ra=new L,Ca=new L,Bs=new L;function Hh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=t.dot(Bs),l=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var vn=new L,Pa=new dt,fg=0,De=class extends Bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=u0,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Pa.fromBufferAttribute(this,e),Pa.applyMatrix3(t),this.setXY(e,Pa.x,Pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):g0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):x0(t,this.array)}};var Mo=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var So=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var He=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},dg=new bi,io=new L,Gh=new L,mi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(io,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Gh)),this.expandByPoint(io.copy(t.center).sub(Gh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pg=0,yi=new $t,Vh=new un,yr=new L,pi=new bi,so=new bi,Ln=new L,Xe=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?So:Mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return Vh.lookAt(t),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(pi.min,so.min),pi.expandByPoint(Ln),Ln.addVectors(pi.max,so.max),pi.expandByPoint(Ln)):(pi.expandByPoint(so.min),pi.expandByPoint(so.max))}pi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ln));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ln.fromBufferAttribute(a,l),c&&(yr.fromBufferAttribute(t,l),Ln.add(yr)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new De(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new L,c[C]=new L;let h=new L,u=new L,f=new L,d=new dt,m=new dt,x=new dt,g=new L,p=new L;function y(C,A,R){l[C]=l[A]=l[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(D),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),a[C].add(g),a[A].add(g),a[R].add(g),c[C].add(p),c[A].add(p),c[R].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let R=b[C],D=R.start,O=R.count;for(let I=D,H=D+O;I<H;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new L,M=new L,w=new L,_=new L;function S(C){w.fromBufferAttribute(s,C),_.copy(w);let A=a[C];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),M.crossVectors(_,A);let D=M.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,A=i.count;C<A;++C)l[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new De(f,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wh=new L,mg=new L,gg=new ce,Di=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Wh.subVectors(i,e).cross(mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gg.getNormalMatrix(t),s=this.coplanarPoint(Wh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xg=0,ki=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Or,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new it().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Di().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new L,Xh=new L,Ia=new L,La=new L,Pr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xh.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),La.copy(this.origin).sub(Xh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ia),a=La.dot(this.direction),c=-La.dot(Ia),l=La.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xh).addScaledVector(Ia,f),d}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=i.x-o.x,y=i.y-o.y,b=i.z-o.z,v=Math.abs(c),M=Math.abs(l),w=Math.abs(h),_,S,C,A,R,D,O,I,H,Y,k,B;if(v>=M&&v>=w?(C=c,D=u,H=m,B=p,c>=0?(_=l,S=h,A=f,R=d,O=x,I=g,Y=y,k=b):(_=h,S=l,A=d,R=f,O=g,I=x,Y=b,k=y)):M>=w?(C=l,D=f,H=x,B=y,l>=0?(_=h,S=c,A=d,R=u,O=g,I=m,Y=b,k=p):(_=c,S=h,A=u,R=d,O=m,I=g,Y=p,k=b)):(C=h,D=d,H=g,B=b,h>=0?(_=c,S=l,A=u,R=f,O=m,I=x,Y=p,k=y):(_=l,S=c,A=f,R=u,O=x,I=m,Y=y,k=p)),C===0)return null;let V=_/C,K=S/C,tt=1/C,yt=A-V*D,Ut=R-K*D,j=O-V*H,xt=I-K*H,kt=Y-V*B,te=k-K*B,Dt=kt*xt-te*j,ee=yt*te-Ut*kt,tn=j*Ut-xt*yt;if(s){if(Dt<0||ee<0||tn<0)return null}else if((Dt<0||ee<0||tn<0)&&(Dt>0||ee>0||tn>0))return null;let se=Dt+ee+tn;if(se===0)return null;let be=tt*(Dt*D+ee*H+tn*B);return(se>0?be<0:be>0)?null:this.at(be/se,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ld=new $t,ks=new Pr,Da=new mi,cd=new L,Na=new L,Ua=new L,Fa=new L,qh=new L,Oa=new L,hd=new L,za=new L,he=class extends un{constructor(t=new Xe,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(qh.fromBufferAttribute(u,t),o?Oa.addScaledVector(qh,h):Oa.addScaledVector(qh.sub(e),h))}e.add(Oa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Da.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Da,cd)===null||ks.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),ks.copy(t.ray).applyMatrix4(ld),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,M=b;v<M;v+=3){let w=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);s=Ba(this,p,t,i,l,h,u,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=Ba(this,o,t,i,l,h,u,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,M=b;v<M;v+=3){let w=v,_=v+1,S=v+2;s=Ba(this,p,t,i,l,h,u,w,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,b=g+1,v=g+2;s=Ba(this,o,t,i,l,h,u,y,b,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function _g(n,t,e,i,s,r,o,a){let c;if(t.side===On?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Cs,a),c===null)return null;za.copy(a),za.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(za);return l<e.near||l>e.far?null:{distance:l,point:za.clone(),object:n}}function Ba(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Na),n.getVertexPosition(c,Ua),n.getVertexPosition(l,Fa);let h=_g(n,t,e,i,Na,Ua,Fa,hd);if(h){let u=new L;Ss.getBarycoord(hd,Na,Ua,Fa,u),s&&(h.uv=Ss.getInterpolatedAttribute(s,a,c,l,u,new dt)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,a,c,l,u,new dt)),o&&(h.normal=Ss.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};Ss.getNormal(Na,Ua,Fa,f.normal),h.face=f,h.barycoord=u}return h}var wo=class extends ni{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Dn,h=Dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vr=new $t,ud=new $t,ka=[],fd=new bi,yg=new $t,ro=new he,oo=new mi,Mi=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),fd.copy(t.boundingBox).applyMatrix4(vr),this.boundingBox.union(fd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vr),oo.copy(t.boundingSphere).applyMatrix4(vr),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),t.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vr),ud.multiplyMatrices(i,vr),ro.matrixWorld=ud,ro.raycast(t,ka);for(let o=0,a=ka.length;o<a;o++){let c=ka[o];c.instanceId=r,c.object=this,e.push(c)}ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wo(new Float32Array(s*this.count),s,this.count,ql,Si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new mi,vg=new dt(.5,.5),Ha=new L,ws=class{constructor(t=new Di,e=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],b=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,p-m,M-y).normalize(),s[1].setComponents(l+o,d+h,p+m,M+y).normalize(),s[2].setComponents(l+a,d+u,p+x,M+b).normalize(),s[3].setComponents(l-a,d-u,p-x,M-b).normalize(),i)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,p-g,M-v).normalize();else if(s[4].setComponents(l-c,d-f,p-g,M-v).normalize(),e===vi)s[5].setComponents(l+c,d+f,p+g,M+v).normalize();else if(e===Tr)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=vg.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dd=new $t,fl=class n{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ws),i[s].setFromProjectionMatrix(dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ws),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ir=class extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},dl=new L,pl=new L,pd=new $t,ao=new Pr,Ga=new mi,Yh=new L,md=new L,ml=class extends un{constructor(t=new Xe,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)dl.fromBufferAttribute(e,s-1),pl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=dl.distanceTo(pl);t.setAttribute("lineDistance",new He(i,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,t.ray.intersectsSphere(Ga)===!1)return;pd.copy(s).invert(),ao.copy(t.ray).applyMatrix4(pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),b=Va(this,t,ao,c,p,y,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Va(this,t,ao,c,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Va(this,t,ao,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Va(this,t,ao,c,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Va(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(dl.fromBufferAttribute(a,s),pl.fromBufferAttribute(a,r),e.distanceSqToSegment(dl,pl,Yh,md)>i)return;Yh.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Yh);if(!(l<t.near||l>t.far))return{distance:l,point:md.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var gd=new L,xd=new L,Eo=class extends ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)gd.fromBufferAttribute(e,s),xd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gd.distanceTo(xd);t.setAttribute("lineDistance",new He(i,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gl=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new $t,nu=new Pr,Wa=new mi,Xa=new L,qs=class extends un{constructor(t=new Xe,e=new gl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;_d.copy(s).invert(),nu.copy(t.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Xa.fromBufferAttribute(u,g),yd(Xa,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Xa.fromBufferAttribute(u,m),yd(Xa,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yd(n,t,e,i,s,r,o){let a=nu.distanceSqToPoint(n);if(a<e){let c=new L;nu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends ni{constructor(t=[],e=tr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ys=class extends ni{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends ni{constructor(t,e,i=Ni,s,r,o,a=Dn,c=Dn,l,h=os,u=1){if(h!==os&&h!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ao=class extends as{constructor(t,e=Ni,i=tr,s,r,o=Dn,a=Dn,c,l=os){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class n extends Xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function m(x,g,p,y,b,v,M,w,_,S,C){let A=v/_,R=M/S,D=v/2,O=M/2,I=w/2,H=_+1,Y=S+1,k=0,B=0,V=new L;for(let K=0;K<Y;K++){let tt=K*R-O;for(let yt=0;yt<H;yt++){let Ut=yt*A-D;V[x]=Ut*y,V[g]=tt*b,V[p]=I,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[p]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(yt/_),u.push(1-K/S),k+=1}}for(let K=0;K<S;K++)for(let tt=0;tt<_;tt++){let yt=f+tt+H*K,Ut=f+tt+H*(K+1),j=f+(tt+1)+H*(K+1),xt=f+(tt+1)+H*K;c.push(yt,Ut,xt),c.push(Ut,j,xt),B+=6}a.addGroup(d,B,C),d+=B,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Co=class n extends Xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new dt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(a,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},me=class n extends Xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function y(){let v=new L,M=new L,w=0,_=(e-t)/i;for(let S=0;S<=r;S++){let C=[],A=S/r,R=A*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,I=O*c+a,H=Math.sin(I),Y=Math.cos(I);M.x=R*H,M.y=-A*i+g,M.z=R*Y,u.push(M.x,M.y,M.z),v.set(H,_,Y).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-A),C.push(m++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=x[C][S],R=x[C+1][S],D=x[C+1][S+1],O=x[C][S+1];(t>0||C!==0)&&(h.push(A,R,O),w+=3),(e>0||C!==r-1)&&(h.push(R,D,O),w+=3)}l.addGroup(p,w,0),p+=w}function b(v){let M=m,w=new dt,_=new L,S=0,C=v===!0?t:e,A=v===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),m++;let R=m;for(let D=0;D<=s;D++){let I=D/s*c+a,H=Math.cos(I),Y=Math.sin(I);_.x=C*Y,_.y=g*A,_.z=C*H,u.push(_.x,_.y,_.z),f.push(0,A,0),w.x=H*.5+.5,w.y=Y*.5*A+.5,d.push(w.x,w.y),m++}for(let D=0;D<s;D++){let O=M+D,I=R+D;v===!0?h.push(I,I+1,O):h.push(I+1,I,O),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},de=class n extends me{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class n extends Xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new L,v=new L,M=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],v),d(e[w+2],M),c(b,v,M,y)}function c(y,b,v,M){let w=M+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let C=y.clone().lerp(v,S/w),A=b.clone().lerp(v,S/w),R=w-S;for(let D=0;D<=R;D++)D===0&&S===w?_[S][D]=C:_[S][D]=C.clone().lerp(A,D/R)}for(let S=0;S<w;S++)for(let C=0;C<2*(w-S)-1;C++){let A=Math.floor(C/2);C%2===0?(f(_[S][A+1]),f(_[S+1][A]),f(_[S][A])):(f(_[S][A+1]),f(_[S+1][A+1]),f(_[S+1][A]))}}function l(y){let b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(y),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let v=g(y)/2/Math.PI+.5,M=p(y)/Math.PI+.5;o.push(v,1-M)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],v=o[y+2],M=o[y+4],w=Math.max(b,v,M),_=Math.min(b,v,M);w>.9&&_<.1&&(b<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let v=y*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function m(){let y=new L,b=new L,v=new L,M=new L,w=new dt,_=new dt,S=new dt;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),w.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),M.copy(y).add(b).add(v).divideScalar(3);let R=g(M);x(w,A+0,y,R),x(_,A+2,b,R),x(S,A+4,v,R)}}function x(y,b,v,M){M<0&&y.x===1&&(o[b]=y.x-1),v.x===0&&v.z===0&&(o[b]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new dt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new $t;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends gi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_l=class extends Lr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var vd=new L,bd=new L,Zh=new zu,Kh=new zu,Jh=new zu,yl=class extends gi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),l=bd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Zh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Kh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Jh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Kh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Jh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Zh.calc(c),Kh.calc(c),Jh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Md(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function bg(n,t){let e=1-n;return e*e*t}function Mg(n,t){return 2*(1-n)*n*t}function Sg(n,t){return n*n*t}function fo(n,t,e,i){return bg(n,t)+Mg(n,e)+Sg(n,i)}function wg(n,t){let e=1-n;return e*e*e*t}function Eg(n,t){let e=1-n;return 3*e*e*n*t}function Tg(n,t){return 3*(1-n)*n*n*t}function Ag(n,t){return n*n*n*t}function po(n,t,e,i,s){return wg(n,t)+Eg(n,e)+Tg(n,i)+Ag(n,s)}var Po=class extends gi{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends gi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends gi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends gi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends gi{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends gi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y),fo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Md(a,c.x,l.x,h.x,u.x),Md(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},iu=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:yl,CubicBezierCurve:Po,CubicBezierCurve3:vl,EllipseCurve:Lr,LineCurve:Io,LineCurve3:bl,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:Ml,SplineCurve:Do}),Sl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new iu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new iu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zs=class extends Sl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Io(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Lo(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Po(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Do(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Lr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ls=class extends Zs{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Zs().fromJSON(s))}return this}};function Rg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=y0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Dg(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,u=c;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return No(r,o,e,a,c,l,0),o}function y0(n,t,e,i,s){let r;if(s===Wg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Sd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Sd(o/i|0,n[o],n[o+1],r);return r&&Dr(r,r.next)&&(Fo(r),r=r.next),r}function Ks(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Dr(e,e.next)||an(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function No(n,t,e,i,s,r,o){if(!n)return;!o&&r&&zg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Pg(n,i,s,r):Cg(n)){t.push(c.i,n.i,l.i),Fo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Ig(Ks(n),t),No(n,t,e,i,s,r,2)):o===2&&Lg(n,t,e,i,s,r):No(Ks(n),t,e,i,s,r,1);break}}}function Cg(n){let t=n.prev,e=n,i=n.next;if(an(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&lo(s,a,r,c,o,l,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(an(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=su(d,m,t,e,i),y=su(x,g,t,e,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=p&&v&&v.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&lo(a,h,c,u,l,f,b.x,b.y)&&an(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&lo(a,h,c,u,l,f,v.x,v.y)&&an(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&lo(a,h,c,u,l,f,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&lo(a,h,c,u,l,f,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ig(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Dr(i,s)&&b0(i,e,e.next,s)&&Uo(i,s)&&Uo(s,i)&&(t.push(i.i,e.i,s.i),Fo(e),Fo(e.next),e=n=s),e=e.next}while(e!==n);return Ks(e)}function Lg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hg(o,a)){let c=M0(o,a);o=Ks(o,o.next),c=Ks(c,c.next),No(o,t,e,i,s,r,0),No(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Dg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=y0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(kg(l))}s.sort(Ng);for(let r=0;r<s.length;r++)e=Ug(s[r],e);return e}function Ng(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Ug(n,t){let e=Fg(n,t);if(!e)return t;let i=M0(e,n);return Ks(i,i.next),Ks(e,e.next)}function Fg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Dr(n,e))return e;do{if(Dr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&v0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Uo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Og(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Og(n,t){return an(n.prev,n,t.prev)<0&&an(t.next,n,n.next)<0}function zg(n,t,e,i){let s=n;do s.z===0&&(s.z=su(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Bg(s)}function Bg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function su(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function kg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function v0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function lo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&v0(n,t,e,i,s,r,o,a)}function Hg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Gg(n,t)&&(Uo(n,t)&&Uo(t,n)&&Vg(n,t)&&(an(n.prev,n,t.prev)||an(n,t.prev,t))||Dr(n,t)&&an(n.prev,n,n.next)>0&&an(t.prev,t,t.next)>0)}function an(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Dr(n,t){return n.x===t.x&&n.y===t.y}function b0(n,t,e,i){let s=Ya(an(n,t,e)),r=Ya(an(n,t,i)),o=Ya(an(e,i,n)),a=Ya(an(e,i,t));return!!(s!==r&&o!==a||s===0&&qa(n,e,t)||r===0&&qa(n,i,t)||o===0&&qa(e,n,i)||a===0&&qa(e,t,i))}function qa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ya(n){return n>0?1:n<0?-1:0}function Gg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&b0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Uo(n,t){return an(n.prev,n,n.next)<0?an(n,t,n.next)>=0&&an(n,n.prev,t)>=0:an(n,t,n.prev)<0||an(n,n.next,t)<0}function Vg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function M0(n,t){let e=ru(n.i,n.x,n.y),i=ru(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Sd(n,t,e,i){let s=ru(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ru(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ou=class{static triangulate(t,e,i=2){return Rg(t,e,i)}},Gs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wd(t),Ed(i,t);let o=t.length;e.forEach(wd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Ed(i,e[c]);let a=ou.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ed(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Es=class n extends Xe{constructor(t=new ls([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Xg,b,v=!1,M,w,_,S;if(p){b=p.getSpacedPoints(h),v=!0,f=!1;let ht=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(h,ht),w=new L,_=new L,S=new L}f||(g=0,d=0,m=0,x=0);let C=a.extractPoints(l),A=C.shape,R=C.holes;if(!Gs.isClockWise(A)){A=A.reverse();for(let ht=0,St=R.length;ht<St;ht++){let vt=R[ht];Gs.isClockWise(vt)&&(R[ht]=vt.reverse())}}function O(ht){let vt=10000000000000001e-36,Bt=ht[0];for(let Pt=1;Pt<=ht.length;Pt++){let pe=Pt%ht.length,Yt=ht[pe],Te=Yt.x-Bt.x,Ce=Yt.y-Bt.y,Oe=Te*Te+Ce*Ce,z=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Bt.x),Math.abs(Bt.y)),_n=vt*z*z;if(Oe<=_n){ht.splice(pe,1),Pt--;continue}Bt=Yt}}O(A),R.forEach(O);let I=R.length,H=A;for(let ht=0;ht<I;ht++){let St=R[ht];A=A.concat(St)}function Y(ht,St,vt){return St||le("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(St,vt)}let k=A.length;function B(ht,St,vt){let Bt,Pt,pe,Yt=ht.x-St.x,Te=ht.y-St.y,Ce=vt.x-ht.x,Oe=vt.y-ht.y,z=Yt*Yt+Te*Te,_n=Yt*Oe-Te*Ce;if(Math.abs(_n)>Number.EPSILON){let Me=Math.sqrt(z),Ze=Math.sqrt(Ce*Ce+Oe*Oe),At=St.x-Te/Me,hn=St.y+Yt/Me,ne=vt.x-Oe/Ze,ue=vt.y+Ce/Ze,P=((ne-At)*Oe-(ue-hn)*Ce)/(Yt*Oe-Te*Ce);Bt=At+Yt*P-ht.x,Pt=hn+Te*P-ht.y;let E=Bt*Bt+Pt*Pt;if(E<=2)return new dt(Bt,Pt);pe=Math.sqrt(E/2)}else{let Me=!1;Yt>Number.EPSILON?Ce>Number.EPSILON&&(Me=!0):Yt<-Number.EPSILON?Ce<-Number.EPSILON&&(Me=!0):Math.sign(Te)===Math.sign(Oe)&&(Me=!0),Me?(Bt=-Te,Pt=Yt,pe=Math.sqrt(z)):(Bt=Yt,Pt=Te,pe=Math.sqrt(z/2))}return new dt(Bt/pe,Pt/pe)}let V=[];for(let ht=0,St=H.length,vt=St-1,Bt=ht+1;ht<St;ht++,vt++,Bt++)vt===St&&(vt=0),Bt===St&&(Bt=0),V[ht]=B(H[ht],H[vt],H[Bt]);let K=[],tt,yt=V.concat();for(let ht=0,St=I;ht<St;ht++){let vt=R[ht];tt=[];for(let Bt=0,Pt=vt.length,pe=Pt-1,Yt=Bt+1;Bt<Pt;Bt++,pe++,Yt++)pe===Pt&&(pe=0),Yt===Pt&&(Yt=0),tt[Bt]=B(vt[Bt],vt[pe],vt[Yt]);K.push(tt),yt=yt.concat(tt)}let Ut;if(g===0)Ut=Gs.triangulateShape(H,R);else{let ht=[],St=[];for(let vt=0;vt<g;vt++){let Bt=vt/g,Pt=d*Math.cos(Bt*Math.PI/2),pe=m*Math.sin(Bt*Math.PI/2)+x;for(let Yt=0,Te=H.length;Yt<Te;Yt++){let Ce=Y(H[Yt],V[Yt],pe);ee(Ce.x,Ce.y,-Pt),Bt===0&&ht.push(Ce)}for(let Yt=0,Te=I;Yt<Te;Yt++){let Ce=R[Yt];tt=K[Yt];let Oe=[];for(let z=0,_n=Ce.length;z<_n;z++){let Me=Y(Ce[z],tt[z],pe);ee(Me.x,Me.y,-Pt),Bt===0&&Oe.push(Me)}Bt===0&&St.push(Oe)}}Ut=Gs.triangulateShape(ht,St)}let j=Ut.length,xt=m+x;for(let ht=0;ht<k;ht++){let St=f?Y(A[ht],yt[ht],xt):A[ht];v?(_.copy(M.normals[0]).multiplyScalar(St.x),w.copy(M.binormals[0]).multiplyScalar(St.y),S.copy(b[0]).add(_).add(w),ee(S.x,S.y,S.z)):ee(St.x,St.y,0)}for(let ht=1;ht<=h;ht++)for(let St=0;St<k;St++){let vt=f?Y(A[St],yt[St],xt):A[St];v?(_.copy(M.normals[ht]).multiplyScalar(vt.x),w.copy(M.binormals[ht]).multiplyScalar(vt.y),S.copy(b[ht]).add(_).add(w),ee(S.x,S.y,S.z)):ee(vt.x,vt.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){let St=ht/g,vt=d*Math.cos(St*Math.PI/2),Bt=m*Math.sin(St*Math.PI/2)+x;for(let Pt=0,pe=H.length;Pt<pe;Pt++){let Yt=Y(H[Pt],V[Pt],Bt);ee(Yt.x,Yt.y,u+vt)}for(let Pt=0,pe=R.length;Pt<pe;Pt++){let Yt=R[Pt];tt=K[Pt];for(let Te=0,Ce=Yt.length;Te<Ce;Te++){let Oe=Y(Yt[Te],tt[Te],Bt);v?ee(Oe.x,Oe.y+b[h-1].y,b[h-1].x+vt):ee(Oe.x,Oe.y,u+vt)}}}kt(),te();function kt(){let ht=s.length/3;if(f){let St=0,vt=k*St;for(let Bt=0;Bt<j;Bt++){let Pt=Ut[Bt];tn(Pt[2]+vt,Pt[1]+vt,Pt[0]+vt)}St=h+g*2,vt=k*St;for(let Bt=0;Bt<j;Bt++){let Pt=Ut[Bt];tn(Pt[0]+vt,Pt[1]+vt,Pt[2]+vt)}}else{for(let St=0;St<j;St++){let vt=Ut[St];tn(vt[2],vt[1],vt[0])}for(let St=0;St<j;St++){let vt=Ut[St];tn(vt[0]+k*h,vt[1]+k*h,vt[2]+k*h)}}i.addGroup(ht,s.length/3-ht,0)}function te(){let ht=s.length/3,St=0;Dt(H,St),St+=H.length;for(let vt=0,Bt=R.length;vt<Bt;vt++){let Pt=R[vt];Dt(Pt,St),St+=Pt.length}i.addGroup(ht,s.length/3-ht,1)}function Dt(ht,St){let vt=ht.length;for(;--vt>=0;){let Bt=vt,Pt=vt-1;Pt<0&&(Pt=ht.length-1);for(let pe=0,Yt=h+g*2;pe<Yt;pe++){let Te=k*pe,Ce=k*(pe+1),Oe=St+Bt+Te,z=St+Pt+Te,_n=St+Pt+Ce,Me=St+Bt+Ce;se(Oe,z,_n,Me)}}}function ee(ht,St,vt){c.push(ht),c.push(St),c.push(vt)}function tn(ht,St,vt){be(ht),be(St),be(vt);let Bt=s.length/3,Pt=y.generateTopUV(i,s,Bt-3,Bt-2,Bt-1);Ee(Pt[0]),Ee(Pt[1]),Ee(Pt[2])}function se(ht,St,vt,Bt){be(ht),be(St),be(Bt),be(St),be(vt),be(Bt);let Pt=s.length/3,pe=y.generateSideWallUV(i,s,Pt-6,Pt-3,Pt-2,Pt-1);Ee(pe[0]),Ee(pe[1]),Ee(pe[3]),Ee(pe[1]),Ee(pe[2]),Ee(pe[3])}function be(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function Ee(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return qg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new iu[s.type]().fromJSON(s)),new n(i,t.options)}},Xg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,o),new dt(a,c),new dt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new dt(o,1-c),new dt(l,1-u),new dt(f,1-m),new dt(x,1-p)]:[new dt(a,1-c),new dt(h,1-u),new dt(d,1-m),new dt(g,1-p)]}};function qg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Je=class n extends xl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Yn=class n extends Xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let b=0;b<l;b++){let v=b*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let b=y+l*p,v=y+l*(p+1),M=y+1+l*(p+1),w=y+1+l*p;d.push(b,v,w),d.push(v,M,w)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var sn=class n extends Xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],b=p/i,v=o+b*a,M=t*Math.cos(v),w=Math.sqrt(t*t-M*M),_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=s+C*r;u.x=-w*Math.cos(A),u.y=M,u.z=w*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(C+_,1-b),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let b=h[p][y+1],v=h[p][y],M=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(b,v,w),(p!==i-1||c<Math.PI)&&d.push(v,M,w)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var si=class n extends Xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new L,d=new L,m=new L;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let p=0;p<=s;p++){let y=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,v=(s+1)*x+g;c.push(p,y,v),c.push(y,b,v)}this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ir(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Td(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Zn(n){let t={};for(let e=0;e<n.length;e++){let i=ir(n[e]);for(let s in i)t[s]=i[s]}return t}function Td(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Yg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Ac={clone:ir,merge:Zn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Yg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fn=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},El=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ts=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends Ts{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tu:r=t,a=2*e-i;break;case eu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case tu:o=t,c=2*i-e;break;case eu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+b*o[c+M]+v*o[u+M];return r}},Rl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Cl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pl=class extends Ts{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),x=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let x=o[l+m],g=o[c+m],p=d*f+m*2,y=u[p],b=u[p+1],v=t*f+m*2,M=h[v],w=h[v+1],_=$g(i,e,y,M,s);r[m]=S0(_,x,b,w,g)}return r}};function S0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Jg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function $g(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=S0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Jg(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var xi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Za(t.settings)&&(i.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case $a:e=this.InterpolantFactoryMethodSmooth;break;case Qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return $a;case this.InterpolantFactoryMethodBezier:return Qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Za(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Za(this.settings)&&(Rd(this.settings.inTangents,t),Rd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){le("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){le("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&km(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){le("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$a,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ad(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Rd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=ll;var As=class extends xi{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=mo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="color";var Ll=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Ll.prototype.ValueTypeName="number";var Dl=class extends Ts{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oo=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends xi{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=mo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends xi{constructor(t,e,i,s){super(t,e,i,s)}};Nl.prototype.ValueTypeName="vector";var Ul=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w0=new Ul,Fl=class{constructor(t){this.manager=t!==void 0?t:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zo=class extends Nr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$h=new $t,Cd=new L,Pd=new L,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new L,Ja=new nn,Oi=new L,ko=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,Ja,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Ja,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ka,Ja,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,Ja,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new L,Id=new dt,Ld=new dt,Xn=class extends ko{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Id,Ld),e.subVectors(Ld,Id)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ho*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},au=class extends Bo{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Vs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ho=class extends Nr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new au}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Js=class extends ko{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lu=class extends Bo{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mr=-90,Sr=1,Ur=class extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(Mr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new Xn(Mr,Sr,t,e);r.layers=this.layers,this.add(r);let o=new Xn(Mr,Sr,t,e);o.layers=this.layers,this.add(o);let a=new Xn(Mr,Sr,t,e);a.layers=this.layers,this.add(a);let c=new Xn(Mr,Sr,t,e);c.layers=this.layers,this.add(c);let l=new Xn(Mr,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ol=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",Qg=new RegExp("["+ku+"]","g"),Hu="[^"+ku+"]",jg="[^"+ku.replace("\\.","")+"]",tx=/((?:WC+[\/:])*)/.source.replace("WC",Hu),ex=/(WCOD+)?/.source.replace("WCOD",jg),nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),sx=new RegExp("^"+tx+ex+nx+ix+"$"),rx=["material","materials","bones","map"],cu=class{constructor(t,e,i){let s=i||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},en=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=sx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);rx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;le("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=cu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PM=new Float32Array(1);var Yu=class Yu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Yu.prototype.isMatrix2=!0;var hu=Yu;function Gu(n,t,e,i){let s=ox(i);switch(e){case Au:return n*t;case ql:return n*t/s.components*s.byteLength;case Yl:return n*t/s.components*s.byteLength;case Ps:return n*t*2/s.components*s.byteLength;case Zl:return n*t*2/s.components*s.byteLength;case Ru:return n*t*3/s.components*s.byteLength;case Ui:return n*t*4/s.components*s.byteLength;case Kl:return n*t*4/s.components*s.byteLength;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $l:case jl:return Math.max(n,16)*Math.max(t,8)/4;case Jl:case Ql:return Math.max(n,8)*Math.max(t,8)/2;case tc:case ec:case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nc:case Jo:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vc:case bc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $o:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ox(n){switch(n){case li:case Su:return{byteLength:1,components:1};case Br:case wu:case ci:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case Ni:case Vl:case Si:return{byteLength:4,components:1};case Eu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function q0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function lx(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kx=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,o1=`uniform sampler2D dfgLUT;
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
}`,a1=`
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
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
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,L1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y1=`float getShadowMask() {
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
}`,Z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,Q1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,b_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,E_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,A_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,I_=`#define PHONG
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
}`,L_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,U_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,B_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,H_=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:cx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:vx,bsdfs:bx,iridescence_fragment:Mx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:wx,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:Tx,clipping_planes_vertex:Ax,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Px,color_vertex:Ix,common:Lx,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Nx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:zx,colorspace_pars_fragment:Bx,envmap_fragment:kx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Gx,envmap_pars_vertex:Vx,envmap_physical_pars_fragment:t1,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:Kx,lightmap_pars_fragment:Jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:Qx,lights_pars_begin:jx,lights_toon_fragment:e1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:s1,lights_physical_fragment:r1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:l1,lights_fragment_end:c1,lightprobes_pars_fragment:h1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:f1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:p1,map_fragment:m1,map_pars_fragment:g1,map_particle_fragment:x1,map_particle_pars_fragment:_1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:v1,morphinstance_vertex:b1,morphcolor_vertex:M1,morphnormal_vertex:S1,morphtarget_pars_vertex:w1,morphtarget_vertex:E1,normal_fragment_begin:T1,normal_fragment_maps:A1,normal_pars_fragment:R1,normal_pars_vertex:C1,normal_vertex:P1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:L1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:U1,opaque_fragment:F1,packing:O1,premultiplied_alpha_fragment:z1,project_vertex:B1,dithering_fragment:k1,dithering_pars_fragment:H1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:W1,shadowmap_pars_vertex:X1,shadowmap_vertex:q1,shadowmask_pars_fragment:Y1,skinbase_vertex:Z1,skinning_pars_vertex:K1,skinning_vertex:J1,skinnormal_vertex:$1,specularmap_fragment:Q1,specularmap_pars_fragment:j1,tonemapping_fragment:t_,tonemapping_pars_fragment:e_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:x_,equirect_vert:__,equirect_frag:y_,linedashed_vert:v_,linedashed_frag:b_,meshbasic_vert:M_,meshbasic_frag:S_,meshlambert_vert:w_,meshlambert_frag:E_,meshmatcap_vert:T_,meshmatcap_frag:A_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:P_,meshphong_frag:I_,meshphysical_vert:L_,meshphysical_frag:D_,meshtoon_vert:N_,meshtoon_frag:U_,points_vert:F_,points_frag:O_,shadow_vert:z_,shadow_frag:B_,sprite_vert:k_,sprite_frag:H_},It={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Vi={basic:{uniforms:Zn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Zn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Zn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Zn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Zn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new it(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Zn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Zn([It.points,It.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Zn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Zn([It.common,It.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Zn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Zn([It.sprite,It.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Zn([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Zn([It.lights,It.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Vi.physical={uniforms:Zn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var Rc={r:0,b:0,g:0},G_=new $t,Y0=new ce;Y0.set(-1,0,0,0,1,0,0,0,1);function V_(n,t,e,i,s,r){let o=new it(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function m(y){let b=!1,v=d(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,b){let v=d(b);v&&v.isCubeTexture?(l===void 0&&(l=new he(new Mn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:ir(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(G_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Y0),l.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ve,(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new he(new Yn(2,2),new ln({name:"BackgroundMaterial",uniforms:ir(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,b){y.getRGB(Rc,Bu(n)),e.buffers.color.setClear(Rc.r,Rc.g,Rc.b,b,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:x,dispose:p}}function W_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,D,O,I,H){let Y=!1,k=u(R,I,O,D);r!==k&&(r=k,l(r.object)),Y=d(R,I,O,H),Y&&m(R,I,O,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(R,D,O,I),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,D,O,I){let H=I.wireframe===!0,Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);let k=R.isInstancedMesh===!0?R.id:0,B=Y[k];B===void 0&&(B={},Y[k]=B);let V=B[O.id];V===void 0&&(V={},B[O.id]=V);let K=V[H];return K===void 0&&(K=f(c()),V[H]=K),K}function f(R){let D=[],O=[],I=[];for(let H=0;H<e;H++)D[H]=0,O[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,D,O,I){let H=r.attributes,Y=D.attributes,k=0,B=O.getAttributes();for(let V in B)if(B[V].location>=0){let tt=H[V],yt=Y[V];if(yt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),tt===void 0||tt.attribute!==yt||yt&&tt.data!==yt.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function m(R,D,O,I){let H={},Y=D.attributes,k=0,B=O.getAttributes();for(let V in B)if(B[V].location>=0){let tt=Y[V];tt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor));let yt={};yt.attribute=tt,tt&&tt.data&&(yt.data=tt.data),H[V]=yt,k++}r.attributes=H,r.attributesNum=k,r.index=I}function x(){let R=r.newAttributes;for(let D=0,O=R.length;D<O;D++)R[D]=0}function g(R){p(R,0)}function p(R,D){let O=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;O[R]=1,I[R]===0&&(n.enableVertexAttribArray(R),I[R]=1),H[R]!==D&&(n.vertexAttribDivisor(R,D),H[R]=D)}function y(){let R=r.newAttributes,D=r.enabledAttributes;for(let O=0,I=D.length;O<I;O++)D[O]!==R[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function b(R,D,O,I,H,Y,k){k===!0?n.vertexAttribIPointer(R,D,O,H,Y):n.vertexAttribPointer(R,D,O,I,H,Y)}function v(R,D,O,I){x();let H=I.attributes,Y=O.getAttributes(),k=D.defaultAttributeValues;for(let B in Y){let V=Y[B];if(V.location>=0){let K=H[B];if(K===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){let tt=K.normalized,yt=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let j=Ut.buffer,xt=Ut.type,kt=Ut.bytesPerElement,te=xt===n.INT||xt===n.UNSIGNED_INT||K.gpuType===Vl;if(K.isInterleavedBufferAttribute){let Dt=K.data,ee=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,tn=K.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)p(V.location+se,Dt.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let se=0;se<V.locationSize;se++)g(V.location+se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let se=0;se<V.locationSize;se++)b(V.location+se,yt/V.locationSize,xt,tt,ee*kt,(tn+yt/V.locationSize*se)*kt,te)}else{if(K.isInstancedBufferAttribute){for(let Dt=0;Dt<V.locationSize;Dt++)p(V.location+Dt,K.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)g(V.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Dt=0;Dt<V.locationSize;Dt++)b(V.location+Dt,yt/V.locationSize,xt,tt,yt*kt,yt/V.locationSize*Dt*kt,te)}}else if(k!==void 0){let tt=k[B];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(V.location,tt);break;case 3:n.vertexAttrib3fv(V.location,tt);break;case 4:n.vertexAttrib4fv(V.location,tt);break;default:n.vertexAttrib1fv(V.location,tt)}}}}y()}function M(){C();for(let R in i){let D=i[R];for(let O in D){let I=D[O];for(let H in I){let Y=I[H];for(let k in Y)h(Y[k].object),delete Y[k];delete I[H]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let O in D){let I=D[O];for(let H in I){let Y=I[H];for(let k in Y)h(Y[k].object),delete Y[k];delete I[H]}}delete i[R.id]}function _(R){for(let D in i){let O=i[D];for(let I in O){let H=O[I];if(H[R.id]===void 0)continue;let Y=H[R.id];for(let k in Y)h(Y[k].object),delete Y[k];delete H[R.id]}}}function S(R){for(let D in i){let O=i[D],I=R.isInstancedMesh===!0?R.id:0,H=O[I];if(H!==void 0){for(let Y in H){let k=H[Y];for(let B in k)h(k[B].object),delete k[B];delete H[Y]}delete O[I],Object.keys(O).length===0&&delete i[D]}}}function C(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function X_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ui&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==li&&_!==Si&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ie("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:w}}function Y_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Di,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,b=y*4,v=p.clippingState||null;c.value=v,v=h(m,f,b,d);for(let M=0;M!==b;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ea=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Qs});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=bn),new Ur(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},E0=256,Z_=3,K_=20,Z0=256,K0=16,J_=3,$_=new L,Q_=new it,Pc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new he(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=$_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Q_));let g=new Ur(i,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(E0,Uu(t))}_fromTexture(t,e){t.mapping===tr||t.mapping===zr?this._setSize(t.image.length===0?E0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=T0(t,!1,!1),i=Math.log2(t)-Z_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=T0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===tr||t.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=R0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=A0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=j_(),this._integrationMaterial=ty());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/K0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-J_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Z0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ey());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function T0(n,t,e){return new ea(n,{minFilter:cs,generateMipmaps:t,type:ci,colorSpace:go,depthBuffer:e})}function na(n,t,e){return new ln({name:n,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:On,blending:Qs,depthTest:!1,depthWrite:!1})}function j_(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Z0}u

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
	`)}function ty(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:K0}},`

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
	`)}function ey(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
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
	`)}function A0(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function R0(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ny(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===kl||d===Hl)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new ea(m.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===kl||d===Hl,x=d===tr||d===zr;if(m||x){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Pc(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new Pc(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===kl?f.mapping=tr:d===Hl&&(f.mapping=zr),f}function c(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function iy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&co("WebGLRenderer: "+i+" extension not supported."),s}}}function sy(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?So:Mo,v=new b(Math.ceil(y/3)*6,1),M=v.array;if(x!==null){let _=x.array;p=x.version;for(let S=0,C=0;S<y;S+=3){let A=_[S+0],R=_[S+1],D=_[S+2];M[C++]=A,M[C++]=R,M[C++]=R,M[C++]=D,M[C++]=D,M[C++]=A}}else{p=g.version;for(let _=0,S=0;_<y;_+=3){let C=_+0,A=_+1,R=_+2;M[S++]=C,M[S++]=A,M[S++]=A,M[S++]=R,M[S++]=R,M[S++]=C}}v.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,v)}function f(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function ry(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function oy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ay(n,t,e){let i=new WeakMap,s=new Qe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*M*4*u),_=new yo(w,v,M,u);_.type=Si,_.needsUpdate=!0;let S=b*4;for(let A=0;A<u;A++){let R=g[A],D=p[A],O=y[A],I=v*M*4*A;for(let H=0;H<R.count;H++){let Y=H*S;d===!0&&(s.fromBufferAttribute(R,H),w[I+Y+0]=s.x,w[I+Y+1]=s.y,w[I+Y+2]=s.z,w[I+Y+3]=0),m===!0&&(s.fromBufferAttribute(D,H),w[I+Y+4]=s.x,w[I+Y+5]=s.y,w[I+Y+6]=s.z,w[I+Y+7]=0),x===!0&&(s.fromBufferAttribute(O,H),w[I+Y+8]=s.x,w[I+Y+9]=s.y,w[I+Y+10]=s.z,w[I+Y+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new dt(v,M)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ly(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var cy={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[Wo]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function hy(n,t,e,i,s,r){let o=new qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Xe;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let u=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new he(h,u),d=new Js(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,y=null,b=[],v=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),c!==null&&c.setSize(M,w);for(let _=0;_<b.length;_++){let S=b[_];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let w=o.width,_=o.height;b.length>0&&a===null&&(a=new qn(w,_,{type:ci,depthBuffer:!1,stencilBuffer:!1}),c=new qn(w,_,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&b.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new as(w,_),r===!0&&(l.format=hs,l.type=er)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<b.length;C++){let A=b[C];A.setSize&&A.setSize(w,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(M,w){if(g||M.toneMapping===Hi&&b.length===0)return!1;if(y=w,w!==null){let _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return v===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Hi,!0},this.hasRenderPass=function(){return v},this.end=function(M,w){M.toneMapping=p,g=!0;let _=o,S=a;for(let C=0;C<b.length;C++){let A=b[C];A.enabled!==!1&&(A.render(M,S,_,w),A.needsSwap!==!1&&(_=S,S=S===a?c:a))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},Le.getTransfer(m)===Ve&&(u.defines.SRGB_TRANSFER="");let C=cy[x];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(y),M.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var J0=new ni,$0=new as(1,1),Q0=new Ao(1),j0=new yo,tp=new ul,ep=new To,C0=[],P0=[],I0=new Float32Array(16),L0=new Float32Array(9),D0=new Float32Array(4);function Hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=C0[s];if(r===void 0&&(r=new Float32Array(s),C0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lc(n,t){let e=P0[t];e===void 0&&(e=new Int32Array(t),P0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),Tn(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),Tn(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),Tn(e,t)}}function my(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;D0.set(i),n.uniformMatrix2fv(this.addr,!1,D0),Tn(e,i)}}function gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;L0.set(i),n.uniformMatrix3fv(this.addr,!1,L0),Tn(e,i)}}function xy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(En(e,i))return;I0.set(i),n.uniformMatrix4fv(this.addr,!1,I0),Tn(e,i)}}function _y(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),Tn(e,t)}}function vy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),Tn(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),Tn(e,t)}}function My(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),Tn(e,t)}}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),Tn(e,t)}}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),Tn(e,t)}}function Dc(n){return n.version===0&&(n.compareFunction=Iu,n.needsUpdate=!0),n}function Ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dc($0):r=J0,e.setTexture2D(t||r,s)}function Ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tp,s)}function Ry(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dc(Q0):r=ep,e.setTextureCube(t||r,s)}function Cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||j0,s)}function Py(n){switch(n){case 5126:return uy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return by;case 5125:return My;case 36294:return Sy;case 36295:return wy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Iy(n,t){n.uniform1fv(this.addr,t)}function Ly(n,t){let e=Hr(t,this.size,2);n.uniform2fv(this.addr,e)}function Dy(n,t){let e=Hr(t,this.size,3);n.uniform3fv(this.addr,e)}function Ny(n,t){let e=Hr(t,this.size,4);n.uniform4fv(this.addr,e)}function Uy(n,t){let e=Hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fy(n,t){let e=Hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Oy(n,t){let e=Hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zy(n,t){n.uniform1iv(this.addr,t)}function By(n,t){n.uniform2iv(this.addr,t)}function ky(n,t){n.uniform3iv(this.addr,t)}function Hy(n,t){n.uniform4iv(this.addr,t)}function Gy(n,t){n.uniform1uiv(this.addr,t)}function Vy(n,t){n.uniform2uiv(this.addr,t)}function Wy(n,t){n.uniform3uiv(this.addr,t)}function Xy(n,t){n.uniform4uiv(this.addr,t)}function qy(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Dc($0):o=J0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Yy(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tp,r[o])}function Zy(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Dc(Q0):o=ep;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Ky(n,t,e){let i=this.cache,s=t.length,r=Lc(e,s);En(i,r)||(n.uniform1iv(this.addr,r),Tn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||j0,r[o])}function Jy(n){switch(n){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return zy;case 35667:case 35671:return By;case 35668:case 35672:return ky;case 35669:case 35673:return Hy;case 5125:return Gy;case 36294:return Vy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Ky}}var Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Py(e.type)}},$u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jy(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Zu=/(\w+)(\])?(\[|\.)?/g;function N0(n,t){n.seq.push(t),n.map[t.id]=t}function $y(n,t,e){let i=n.name,s=i.length;for(Zu.lastIndex=0;;){let r=Zu.exec(i),o=Zu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){N0(e,l===void 0?new Ju(a,n,t):new $u(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Qu(a),N0(e,u)),e=u}}}var kr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);$y(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function U0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qy=37297,jy=0;function tv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var F0=new ce;function ev(n){Le._getMatrix(F0,Le.workingColorSpace,n);let t=`mat3( ${F0.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case xo:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function O0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tv(n.getShaderSource(t),a)}else return r}function nv(n,t){let e=ev(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[gu]:"Linear",[xu]:"Reinhard",[_u]:"Cineon",[Wo]:"ACESFilmic",[vu]:"AgX",[bu]:"Neutral",[yu]:"Custom"};function sv(n,t){let e=iv[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new L;function rv(){Le.getLuminanceCoefficients(Cc);let n=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function av(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ta(n){return n!==""}function z0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function B0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(n){return n.replace(cv,hv)}function hv(n,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(n){return n.replace(uv,fv)}function fv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function H0(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dv={[$s]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function pv(n){return dv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[zr]:"ENVMAP_MODE_REFRACTION"};function gv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[t0]:"ENVMAP_BLENDING_MIX",[e0]:"ENVMAP_BLENDING_ADD"};function _v(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xv[n.combine]||"ENVMAP_BLENDING_NONE"}function yv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=pv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gv(e),u=_v(e),f=ov(e),d=av(r),m=s.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ta).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ta).join(`
`),g.length>0&&(g+=`
`)):(x=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),g=[H0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ve.tonemapping_pars_fragment:"",e.toneMapping!==Hi?sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),o=ju(o),o=z0(o,e),o=B0(o,e),a=ju(a),a=z0(a,e),a=B0(a,e),o=k0(o),a=k0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+x+o,b=p+g+a,v=U0(s,s.VERTEX_SHADER,y),M=U0(s,s.FRAGMENT_SHADER,b);s.attachShader(m,v),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(v)||"",O=s.getShaderInfoLog(M)||"",I=R.trim(),H=D.trim(),Y=O.trim(),k=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,v,M);else{let V=O0(s,v,"vertex"),K=O0(s,M,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+V+`
`+K)}else I!==""?ie("WebGLProgram: Program Info Log:",I):(H===""||Y==="")&&(B=!1);B&&(A.diagnostics={runnable:k,programLog:I,vertexShader:{log:H,prefix:x},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(v),s.deleteShader(M),_=new kr(s,m),S=lv(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Qy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=M,this}var vv=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ef(t),e.set(t,i)),i}},ef=class{constructor(t){this.id=vv++,this.code=t,this.usedTimes=0}};function bv(n){return n===Ps||n===Jo||n===$o}function Mv(n,t,e,i,s,r){let o=new vo,a=new tf,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,C,A,R,D){let O=A.fog,I=R.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||H,Y),B=f[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=K!==void 0?K.length:0,yt=0;I.morphAttributes.position!==void 0&&(yt=1),I.morphAttributes.normal!==void 0&&(yt=2),I.morphAttributes.color!==void 0&&(yt=3);let Ut,j,xt,kt;if(B){let Nt=Vi[B];Ut=Nt.vertexShader,j=Nt.fragmentShader}else{Ut=_.vertexShader,j=_.fragmentShader;let Nt=a.getVertexShaderStage(_),We=a.getFragmentShaderStage(_);a.update(_,Nt,We),xt=Nt.id,kt=We.id}let te=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),ee=R.isInstancedMesh===!0,tn=R.isBatchedMesh===!0,se=!!_.map,be=!!_.matcap,Ee=!!k,ht=Ee&&k.isPMREMTexture===!0,St=!!_.aoMap,vt=!!_.lightMap,Bt=!!_.bumpMap&&_.wireframe===!1,Pt=!!_.normalMap,pe=!!_.displacementMap,Yt=!!_.emissiveMap,Te=!!_.metalnessMap,Ce=!!_.roughnessMap,Oe=_.anisotropy>0,z=_.clearcoat>0,_n=_.diffuseRoughness>0,Me=_.dispersion>0,Ze=_.retroreflectivity>0,At=_.iridescence>0,hn=_.sheen>0,ne=_.transmission>0,ue=Oe&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,E=z&&!!_.clearcoatNormalMap,q=z&&!!_.clearcoatRoughnessMap,mt=_n&&!!_.diffuseRoughnessMap,ct=At&&!!_.iridescenceMap,bt=At&&!!_.iridescenceThicknessMap,Rt=hn&&!!_.sheenColorMap,nt=hn&&!!_.sheenRoughnessMap,rt=!!_.specularMap,wt=!!_.specularColorMap,U=!!_.specularIntensityMap,lt=ne&&!!_.transmissionMap,et=ne&&!!_.thicknessMap,Et=!!_.gradientMap,_t=!!_.alphaMap,Mt=_.alphaTest>0,Zt=!!_.alphaHash,ye=!!_.extensions,gt=Hi;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(gt=n.toneMapping);let jt=ht?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,xe={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:j,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:kt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:tn,batchingColor:tn&&R._colorsTexture!==null,instancing:ee,instancingColor:ee&&R.instanceColor!==null,instancingMorph:ee&&R.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:be,envMap:Ee,envMapMode:Ee&&k.mapping,envMapPMREM:ht,envMapMaxLod:ht?jt.length-1:null,envMapSize:ht?jt[0].width:null,aoMap:St,lightMap:vt,bumpMap:Bt,normalMap:Pt,displacementMap:pe,emissiveMap:Yt,normalMapObjectSpace:Pt&&_.normalMapType===s0,normalMapTangentSpace:Pt&&_.normalMapType===Tc,packedNormalMap:Pt&&_.normalMapType===Tc&&bv(_.normalMap.format),metalnessMap:Te,roughnessMap:Ce,anisotropy:Oe,anisotropyMap:ue,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:_n,diffuseRoughnessMap:mt,dispersion:Me,retroreflection:Ze,iridescence:At,iridescenceMap:ct,iridescenceThicknessMap:bt,sheen:hn,sheenColorMap:Rt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:wt,specularIntensityMap:U,transmission:ne,transmissionMap:lt,thicknessMap:et,gradientMap:Et,opaque:_.transparent===!1&&_.blending===Or&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:Zt,combine:_.combine,mapUv:se&&d(_.map.channel),aoMapUv:St&&d(_.aoMap.channel),lightMapUv:vt&&d(_.lightMap.channel),bumpMapUv:Bt&&d(_.bumpMap.channel),normalMapUv:Pt&&d(_.normalMap.channel),displacementMapUv:pe&&d(_.displacementMap.channel),emissiveMapUv:Yt&&d(_.emissiveMap.channel),metalnessMapUv:Te&&d(_.metalnessMap.channel),roughnessMapUv:Ce&&d(_.roughnessMap.channel),anisotropyMapUv:ue&&d(_.anisotropyMap.channel),clearcoatMapUv:P&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:wt&&d(_.specularColorMap.channel),specularIntensityMapUv:U&&d(_.specularIntensityMap.channel),transmissionMapUv:lt&&d(_.transmissionMap.channel),thicknessMapUv:et&&d(_.thicknessMap.channel),alphaMapUv:_t&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pt||Oe),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(se||_t),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&Le.getTransfer(_.map.colorSpace)===Ve,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Le.getTransfer(_.emissiveMap.colorSpace)===Ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ye&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&_.extensions.multiDraw===!0||tn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(S,_),p(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function p(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let S=f[_.type],C;if(S){let A=Vi[S];C=Ac.clone(A.uniforms)}else C=_.uniforms;return C}function b(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new yv(n,S,_,s),l.push(C),h.set(S,C)),C}function v(_){if(--_.usedTimes===0){let S=l.indexOf(_);l[S]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:l,dispose:w}}function Sv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function wv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function G0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function V0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,g,p){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=p),t++,y}function c(f,d,m,x,g,p,y){y.reversedDepth===!0&&(g=-g);let b=a(f,d,m,x,g,p);m.transmission>0?i.push(b):m.transparent===!0?s.push(b):e.push(b)}function l(f,d,m,x,g,p){let y=a(f,d,m,x,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||wv),i.length>1&&i.sort(d||G0),s.length>1&&s.sort(d||G0)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Ev(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new V0,n.set(i,[o])):s>=r.length?(o=new V0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Tv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new it};break;case"SpotLight":e={position:new L,direction:new L,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Rv=0;function Cv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Pv(n){let t=new Tv,e=Av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new $t,o=new $t;function a(l){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,b=0,v=0,M=0,w=0,_=0,S=0,C=0,A=0;l.sort(Cv);for(let D=0,O=l.length;D<O;D++){let I=l[D],H=I.color,Y=I.intensity,k=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ps?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*Y,u+=H.g*Y,f+=H.b*Y;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],Y);A++}else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=tt,i.sunShadowMap[m]=B;let yt=K.getViewportCount();for(let Ut=0;Ut<yt;Ut++)i.sunShadowMatrix[x+Ut]=K.getMatrix(Ut),i.sunShadowCascade[x+Ut]=K._cascadeData[Ut];x+=yt,m++}i.sun[d]=V,d++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=I.shadow.matrix,M++}i.directional[g]=V,g++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(H).multiplyScalar(Y),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[y]=V;let K=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,K.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[y]=K.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=B,_++}y++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(H).multiplyScalar(Y),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=V,b++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=I.shadow.matrix,w++}i.point[p]=V,p++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(Y),V.groundColor.copy(I.groundColor).multiplyScalar(Y),i.hemi[v]=V,v++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==v||R.numSunShadows!==m||R.numDirectionalShadows!==M||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==S||R.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=b,i.point.length=p,i.hemi.length=v,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,R.sunLength=d,R.directionalLength=g,R.pointLength=p,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=v,R.numSunShadows=m,R.numDirectionalShadows=M,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=S,R.numLightProbes=A,i.version=Rv++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let y=0,b=l.length;y<b;y++){let v=l[y];if(v.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(v.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(v.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function W0(n){let t=new Pv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Iv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new W0(n),t.set(s,[a])):r>=o.length?(a=new W0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Nv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Uv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],X0=new $t,jo=new L,Ku=new L;function Fv(n,t,e){let i=new ws,s=new dt,r=new dt,o=new Qe,a=new El,c=new Tl,l={},h=e.maxTextureSize,u={[Cs]:On,[On]:Cs,[Nn]:Nn},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Xe;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let p=this.type;this.render=function(w,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ud&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let C=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Qs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==this.type;O&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=w.length;I<H;I++){let Y=w[I],k=Y.shadow;if(k===void 0){ie("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let B=k.getFrameExtents();s.multiply(B),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,k.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Fr){if(Y.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new qn(s.x,s.y,{format:Ps,type:ci,minFilter:bn,magFilter:bn,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new as(s.x,s.y,Si),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=os,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dn,k.map.depthTexture.magFilter=Dn}else Y.isPointLight?(k.map=new ea(s.x),k.map.depthTexture=new Ao(s.x,Ni)):(k.map=new qn(s.x,s.y),k.map.depthTexture=new as(s.x,s.y,Ni)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=os,this.type===$s?(k.map.depthTexture.compareFunction=V?Pu:Cu,k.map.depthTexture.minFilter=bn,k.map.depthTexture.magFilter=bn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dn,k.map.depthTexture.magFilter=Dn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,S);let tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let yt=0;yt<K;yt++){let Ut=k.getCamera(yt);if(Y.isPointLight){let j=k.camera,xt=k.matrix,kt=Y.distance||j.far;kt!==j.far&&(j.far=kt,j.updateProjectionMatrix()),jo.setFromMatrixPosition(Y.matrixWorld),j.position.copy(jo),Ku.copy(j.position),Ku.add(Nv[yt]),j.up.copy(Uv[yt]),j.lookAt(Ku),j.updateMatrixWorld(),xt.makeTranslation(-jo.x,-jo.y,-jo.z),X0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(X0,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(k.map),n.clear());let j=k.getViewport(yt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(o)}i=k.getFrustum(yt),v(_,S,Ut,Y,tt,this.type)}k.isPointLightShadow!==!0&&this.type===Fr&&y(k,S),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,A,R)};function y(w,_){let S=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new qn(s.x,s.y,{format:Ps,type:ci}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,d,x,null)}function b(w,_,S,C){let A=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)A=R;else if(A=S.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=A.uuid,O=_.uuid,I=l[D];I===void 0&&(I={},l[D]=I);let H=I[O];H===void 0&&(H=A.clone(),I[O]=H,_.addEventListener("dispose",M)),A=H}if(A.visible=_.visible,A.wireframe=_.wireframe,C===Fr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=S}return A}function v(w,_,S,C,A,R){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Fr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=t.update(w),H=w.material;if(Array.isArray(H)){let Y=I.groups;for(let k=0,B=Y.length;k<B;k++){let V=Y[k],K=H[V.materialIndex];if(K&&K.visible){let tt=b(w,K,C,R);w.onBeforeShadow(n,w,_,S,I,tt,V),n.renderBufferDirect(S,null,I,tt,w,V),w.onAfterShadow(n,w,_,S,I,tt,V)}}}else if(H.visible){let Y=b(w,H,C,R);w.onBeforeShadow(n,w,_,S,I,Y,null),n.renderBufferDirect(S,null,I,Y,w,null),w.onAfterShadow(n,w,_,S,I,Y,null)}}let O=w.children;for(let I=0,H=O.length;I<H;I++)v(O[I],_,S,C,A,R)}function M(w){w.target.removeEventListener("dispose",M);for(let S in l){let C=l[S],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Ov(n,t){function e(){let U=!1,lt=new Qe,et=null,Et=new Qe(0,0,0,0);return{setMask:function(_t){et!==_t&&!U&&(n.colorMask(_t,_t,_t,_t),et=_t)},setLocked:function(_t){U=_t},setClear:function(_t,Mt,Zt,ye,gt){gt===!0&&(_t*=ye,Mt*=ye,Zt*=ye),lt.set(_t,Mt,Zt,ye),Et.equals(lt)===!1&&(n.clearColor(_t,Mt,Zt,ye),Et.copy(lt))},reset:function(){U=!1,et=null,Et.set(-1,0,0,0)}}}function i(){let U=!1,lt=!1,et=null,Et=null,_t=null;return{setReversed:function(Mt){if(lt!==Mt){let Zt=t.get("EXT_clip_control");Mt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),lt=Mt;let ye=_t;_t=null,this.setClear(ye)}},getReversed:function(){return lt},setTest:function(Mt){Mt?Dt(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(Mt){et!==Mt&&!U&&(n.depthMask(Mt),et=Mt)},setFunc:function(Mt){if(lt&&(Mt=m0[Mt]),Et!==Mt){switch(Mt){case ja:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case sl:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,lt&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){U=!1,et=null,Et=null,_t=null,lt=!1}}}function s(){let U=!1,lt=null,et=null,Et=null,_t=null,Mt=null,Zt=null,ye=null,gt=null;return{setTest:function(jt){U||(jt?Dt(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(jt){lt!==jt&&!U&&(n.stencilMask(jt),lt=jt)},setFunc:function(jt,xe,Nt){(et!==jt||Et!==xe||_t!==Nt)&&(n.stencilFunc(jt,xe,Nt),et=jt,Et=xe,_t=Nt)},setOp:function(jt,xe,Nt){(Mt!==jt||Zt!==xe||ye!==Nt)&&(n.stencilOp(jt,xe,Nt),Mt=jt,Zt=xe,ye=Nt)},setLocked:function(jt){U=jt},setClear:function(jt){gt!==jt&&(n.clearStencil(jt),gt=jt)},reset:function(){U=!1,lt=null,et=null,Et=null,_t=null,Mt=null,Zt=null,ye=null,gt=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,b=null,v=null,M=null,w=null,_=null,S=new it(0,0,0),C=0,A=!1,R=null,D=null,O=null,I=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=B>=2);let K=null,tt={},yt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),j=new Qe().fromArray(yt),xt=new Qe().fromArray(Ut);function kt(U,lt,et,Et){let _t=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(U,Mt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<et;Zt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(lt+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Mt}let te={};te[n.TEXTURE_2D]=kt(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Dt(n.DEPTH_TEST),o.setFunc(Er),Bt(!1),Pt(uu),Dt(n.CULL_FACE),St(Qs);function Dt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ee(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function tn(U,lt){return f[U]!==lt?(n.bindFramebuffer(U,lt),f[U]=lt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function se(U,lt){let et=m,Et=!1;if(U){et=d.get(lt),et===void 0&&(et=[],d.set(lt,et));let _t=U.textures;if(et.length!==_t.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Zt=_t.length;Mt<Zt;Mt++)et[Mt]=n.COLOR_ATTACHMENT0+Mt;et.length=_t.length,Et=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,Et=!0);Et&&n.drawBuffers(et)}function be(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let Ee={[js]:n.FUNC_ADD,[Od]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};Ee[Bd]=n.MIN,Ee[kd]=n.MAX;let ht={[Hd]:n.ZERO,[Gd]:n.ONE,[Vd]:n.SRC_COLOR,[pu]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[Xd]:n.DST_ALPHA,[Wd]:n.ONE_MINUS_SRC_COLOR,[mu]:n.ONE_MINUS_SRC_ALPHA,[Zd]:n.ONE_MINUS_DST_COLOR,[qd]:n.ONE_MINUS_DST_ALPHA,[Jd]:n.CONSTANT_COLOR,[$d]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[jd]:n.ONE_MINUS_CONSTANT_ALPHA};function St(U,lt,et,Et,_t,Mt,Zt,ye,gt,jt){if(U===Qs){g===!0&&(ee(n.BLEND),g=!1);return}if(g===!1&&(Dt(n.BLEND),g=!0),U!==Fd){if(U!==p||jt!==A){if((y!==js||M!==js)&&(n.blendEquation(n.FUNC_ADD),y=js,M=js),jt)switch(U){case Or:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFunc(n.ONE,n.ONE);break;case fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case du:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:le("WebGLState: Invalid blending: ",U);break}else switch(U){case Or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fu:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",U);break}b=null,v=null,w=null,_=null,S.set(0,0,0),C=0,p=U,A=jt}return}_t=_t||lt,Mt=Mt||et,Zt=Zt||Et,(lt!==y||_t!==M)&&(n.blendEquationSeparate(Ee[lt],Ee[_t]),y=lt,M=_t),(et!==b||Et!==v||Mt!==w||Zt!==_)&&(n.blendFuncSeparate(ht[et],ht[Et],ht[Mt],ht[Zt]),b=et,v=Et,w=Mt,_=Zt),(ye.equals(S)===!1||gt!==C)&&(n.blendColor(ye.r,ye.g,ye.b,gt),S.copy(ye),C=gt),p=U,A=!1}function vt(U,lt){U.side===Nn?ee(n.CULL_FACE):Dt(n.CULL_FACE);let et=U.side===On;lt&&(et=!et),Bt(et),U.blending===Or&&U.transparent===!1?St(Qs):St(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Et=U.stencilWrite;a.setTest(Et),Et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Dt(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(U){R!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),R=U)}function Pt(U){U!==Dd?(Dt(n.CULL_FACE),U!==D&&(U===uu?n.cullFace(n.BACK):U===Nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),D=U}function pe(U){U!==O&&(k&&n.lineWidth(U),O=U)}function Yt(U,lt,et){U?(Dt(n.POLYGON_OFFSET_FILL),(I!==lt||H!==et)&&(I=lt,H=et,o.getReversed()&&(lt=-lt,et=-et),n.polygonOffset(lt,et))):ee(n.POLYGON_OFFSET_FILL)}function Te(U){U?Dt(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function Ce(U){U===void 0&&(U=n.TEXTURE0+Y-1),K!==U&&(n.activeTexture(U),K=U)}function Oe(U,lt,et){et===void 0&&(K===null?et=n.TEXTURE0+Y-1:et=K);let Et=tt[et];Et===void 0&&(Et={type:void 0,texture:void 0},tt[et]=Et),(Et.type!==U||Et.texture!==lt)&&(K!==et&&(n.activeTexture(et),K=et),n.bindTexture(U,lt||te[U]),Et.type=U,Et.texture=lt)}function z(){let U=tt[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _n(){try{n.compressedTexImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function Ze(){try{n.texSubImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function At(){try{n.texSubImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function hn(){try{n.compressedTexSubImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function ne(){try{n.compressedTexSubImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function ue(){try{n.texStorage2D(...arguments)}catch(U){le("WebGLState:",U)}}function P(){try{n.texStorage3D(...arguments)}catch(U){le("WebGLState:",U)}}function E(){try{n.texImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function mt(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function ct(U,lt){u[U]!==lt&&(n.pixelStorei(U,lt),u[U]=lt)}function bt(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function Rt(U){xt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function nt(U,lt){let et=l.get(lt);et===void 0&&(et=new WeakMap,l.set(lt,et));let Et=et.get(U);Et===void 0&&(Et=n.getUniformBlockIndex(lt,U.name),n.uniformBlockBinding(lt,Et,Et),et.set(U,Et))}function rt(U,lt,et){let _t=l.get(lt).get(U);c[_t]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,et),c[_t]=et)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},f={},c={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,b=null,v=null,M=null,w=null,_=null,S=new it(0,0,0),C=0,A=!1,R=null,D=null,O=null,I=null,H=null,j.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Dt,disable:ee,bindFramebuffer:tn,drawBuffers:se,useProgram:be,setBlending:St,setMaterial:vt,setFlipSided:Bt,setCullFace:Pt,setLineWidth:pe,setPolygonOffset:Yt,setScissorTest:Te,activeTexture:Ce,bindTexture:Oe,unbindTexture:z,compressedTexImage2D:_n,compressedTexImage3D:Me,texImage2D:E,texImage3D:q,pixelStorei:ct,getParameter:mt,updateUBOMapping:nt,uniformBlockBinding:rt,texStorage2D:ue,texStorage3D:P,texSubImage2D:Ze,texSubImage3D:At,compressedTexSubImage2D:hn,compressedTexSubImage3D:ne,scissor:bt,viewport:Rt,reset:wt}}function zv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return g?new OffscreenCanvas(P,E):_o("canvas")}function y(P,E,q){let mt=1,ct=ue(P);if((ct.width>q||ct.height>q)&&(mt=q/Math.max(ct.width,ct.height)),mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let bt=Math.floor(mt*ct.width),Rt=Math.floor(mt*ct.height);f===void 0&&(f=p(bt,Rt));let nt=E?p(bt,Rt):f;return nt.width=bt,nt.height=Rt,nt.getContext("2d").drawImage(P,0,0,bt,Rt),ie("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+bt+"x"+Rt+")."),nt}else return"data"in P&&ie("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function b(P){return P.generateMipmaps}function v(P){n.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,E,q,mt,ct,bt=!1){if(P!==null){if(n[P]!==void 0)return n[P];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Rt;mt&&(Rt=t.get("EXT_texture_norm16"),Rt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===n.RED&&(q===n.FLOAT&&(nt=n.R32F),q===n.HALF_FLOAT&&(nt=n.R16F),q===n.UNSIGNED_BYTE&&(nt=n.R8),q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.R16_EXT),q===n.SHORT&&Rt&&(nt=Rt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.R8UI),q===n.UNSIGNED_SHORT&&(nt=n.R16UI),q===n.UNSIGNED_INT&&(nt=n.R32UI),q===n.BYTE&&(nt=n.R8I),q===n.SHORT&&(nt=n.R16I),q===n.INT&&(nt=n.R32I)),E===n.RG&&(q===n.FLOAT&&(nt=n.RG32F),q===n.HALF_FLOAT&&(nt=n.RG16F),q===n.UNSIGNED_BYTE&&(nt=n.RG8),q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RG16_EXT),q===n.SHORT&&Rt&&(nt=Rt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),q===n.UNSIGNED_INT&&(nt=n.RG32UI),q===n.BYTE&&(nt=n.RG8I),q===n.SHORT&&(nt=n.RG16I),q===n.INT&&(nt=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),q===n.UNSIGNED_INT&&(nt=n.RGB32UI),q===n.BYTE&&(nt=n.RGB8I),q===n.SHORT&&(nt=n.RGB16I),q===n.INT&&(nt=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),q===n.UNSIGNED_INT&&(nt=n.RGBA32UI),q===n.BYTE&&(nt=n.RGBA8I),q===n.SHORT&&(nt=n.RGBA16I),q===n.INT&&(nt=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGB16_EXT),q===n.SHORT&&Rt&&(nt=Rt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),E===n.RGBA){let rt=bt?xo:Le.getTransfer(ct);q===n.FLOAT&&(nt=n.RGBA32F),q===n.HALF_FLOAT&&(nt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(nt=rt===Ve?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGBA16_EXT),q===n.SHORT&&Rt&&(nt=Rt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(P,E){let q;return P?E===null||E===Ni||E===er?q=n.DEPTH24_STENCIL8:E===Si?q=n.DEPTH32F_STENCIL8:E===Br&&(q=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===er?q=n.DEPTH_COMPONENT24:E===Si?q=n.DEPTH_COMPONENT32F:E===Br&&(q=n.DEPTH_COMPONENT16),q}function S(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dn&&P.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function C(P){let E=new WeakRef(P);i.get(P).__ref=E,m.add(E),x.register(P,E,E)}function A(P){let E=i.get(P).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function R(P){O(P.target)}function D(P){I(P.target)}function O(P){P.removeEventListener("dispose",R),A(P),Y(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",D),A(P),B(P)}function H(){for(let P of m){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):O(E))}m.clear(),u.clear()}function Y(P){let E=i.get(P);if(E.__webglInit===void 0)return;let q=P.source,mt=d.get(q);if(mt){let ct=mt[E.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&k(P),Object.keys(mt).length===0&&d.delete(q)}i.remove(P)}function k(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let q=P.source,mt=d.get(q);delete mt[E.__cacheKey],o.memory.textures--}function B(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&O(q),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(E.__webglFramebuffer[ct]))for(let bt=0;bt<E.__webglFramebuffer[ct].length;bt++)n.deleteFramebuffer(E.__webglFramebuffer[ct][bt]);else n.deleteFramebuffer(E.__webglFramebuffer[ct]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ct])}else{if(Array.isArray(E.__webglFramebuffer))for(let ct=0;ct<E.__webglFramebuffer.length;ct++)n.deleteFramebuffer(E.__webglFramebuffer[ct]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ct=0;ct<E.__webglColorRenderbuffer.length;ct++)E.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ct]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let mt=P.textures;for(let ct=0,bt=mt.length;ct<bt;ct++){let Rt=i.get(mt[ct]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),o.memory.textures--),i.remove(mt[ct])}i.remove(P)}let V=0;function K(){V=0}function tt(){return V}function yt(P){V=P}function Ut(){let P=V;return P>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function j(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function xt(P,E){let q=i.get(P);if(P.isVideoTexture&&hn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let mt=P.image;if(mt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function kt(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){vt(q,P,E);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function te(P,E){let q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){vt(q,P,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function Dt(P,E){let q=i.get(P);if(P.version>0&&q.__version!==P.version){Bt(q,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let ee={[ol]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[al]:n.MIRRORED_REPEAT},tn={[Dn]:n.NEAREST,[n0]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[Gl]:n.LINEAR_MIPMAP_NEAREST,[cs]:n.LINEAR_MIPMAP_LINEAR},se={[o0]:n.NEVER,[Iu]:n.ALWAYS,[a0]:n.LESS,[Cu]:n.LEQUAL,[l0]:n.EQUAL,[Pu]:n.GEQUAL,[c0]:n.GREATER,[h0]:n.NOTEQUAL};function be(P,E){if(E.type===Si&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===bn||E.magFilter===Gl||E.magFilter===Xo||E.magFilter===cs||E.minFilter===bn||E.minFilter===Gl||E.minFilter===Xo||E.minFilter===cs)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,ee[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ee[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ee[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,tn[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,tn[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Dn||E.minFilter!==Xo&&E.minFilter!==cs||E.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ee(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R),C(E));let mt=E.source,ct=d.get(mt);ct===void 0&&(ct={},d.set(mt,ct));let bt=j(E);if(bt!==P.__cacheKey){ct[bt]===void 0&&(ct[bt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ct[bt].usedTimes++;let Rt=ct[P.__cacheKey];Rt!==void 0&&(ct[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&k(E)),P.__cacheKey=bt,P.__webglTexture=ct[bt].texture}return q}function ht(P,E,q){return Math.floor(Math.floor(P/q)/E)}function St(P,E,q,mt){let bt=P.updateRanges;if(bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,mt,E.data);else{bt.sort((U,lt)=>U.start-lt.start);let Rt=0;for(let U=1;U<bt.length;U++){let lt=bt[Rt],et=bt[U],Et=lt.start+lt.count,_t=ht(et.start,E.width,4),Mt=ht(lt.start,E.width,4);et.start<=Et+1&&_t===Mt&&ht(et.start+et.count-1,E.width,4)===_t?lt.count=Math.max(lt.count,et.start+et.count-lt.start):(++Rt,bt[Rt]=et)}bt.length=Rt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),wt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let U=0,lt=bt.length;U<lt;U++){let et=bt[U],Et=Math.floor(et.start/4),_t=Math.ceil(et.count/4),Mt=Et%E.width,Zt=Math.floor(Et/E.width),ye=_t,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Zt,ye,gt,q,mt,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function vt(P,E,q){let mt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=n.TEXTURE_3D);let ct=Ee(P,E),bt=E.source;e.bindTexture(mt,P.__webglTexture,n.TEXTURE0+q);let Rt=i.get(bt);if(bt.version!==Rt.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let gt=Le.getPrimaries(Le.workingColorSpace),jt=E.colorSpace===us?null:Le.getPrimaries(E.colorSpace),xe=E.colorSpace===us||gt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let rt=y(E.image,!1,s.maxTextureSize);rt=ne(E,rt);let wt=r.convert(E.format,E.colorSpace),U=r.convert(E.type),lt=w(E.internalFormat,wt,U,E.normalized,E.colorSpace,E.isVideoTexture);be(mt,E);let et,Et=E.mipmaps,_t=E.isVideoTexture!==!0,Mt=Rt.__version===void 0||ct===!0,Zt=bt.dataReady,ye=S(E,rt);if(E.isDepthTexture)lt=_(E.format===hs,E.type),Mt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,lt,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,lt,rt.width,rt.height,0,wt,U,null));else if(E.isDataTexture)if(Et.length>0){_t&&Mt&&e.texStorage2D(n.TEXTURE_2D,ye,lt,Et[0].width,Et[0].height);for(let gt=0,jt=Et.length;gt<jt;gt++)et=Et[gt],_t?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,et.width,et.height,wt,U,et.data):e.texImage2D(n.TEXTURE_2D,gt,lt,et.width,et.height,0,wt,U,et.data);E.generateMipmaps=!1}else _t?(Mt&&e.texStorage2D(n.TEXTURE_2D,ye,lt,rt.width,rt.height),Zt&&St(E,rt,wt,U)):e.texImage2D(n.TEXTURE_2D,0,lt,rt.width,rt.height,0,wt,U,rt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){_t&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ye,lt,Et[0].width,Et[0].height,rt.depth);for(let gt=0,jt=Et.length;gt<jt;gt++)if(et=Et[gt],E.format!==Ui)if(wt!==null)if(_t){if(Zt)if(E.layerUpdates.size>0){let xe=Gu(et.width,et.height,E.format,E.type);for(let Nt of E.layerUpdates){let We=et.data.subarray(Nt*xe/et.data.BYTES_PER_ELEMENT,(Nt+1)*xe/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Nt,et.width,et.height,1,wt,We)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,rt.depth,wt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,lt,et.width,et.height,rt.depth,0,et.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,rt.depth,wt,U,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,lt,et.width,et.height,rt.depth,0,wt,U,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{_t&&Mt&&e.texStorage2D(n.TEXTURE_2D,ye,lt,Et[0].width,Et[0].height);for(let gt=0,jt=Et.length;gt<jt;gt++)et=Et[gt],E.format!==Ui?wt!==null?_t?Zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,et.width,et.height,wt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,lt,et.width,et.height,0,et.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,et.width,et.height,wt,U,et.data):e.texImage2D(n.TEXTURE_2D,gt,lt,et.width,et.height,0,wt,U,et.data)}else if(E.isDataArrayTexture)if(_t){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ye,lt,rt.width,rt.height,rt.depth),Zt)if(E.layerUpdates.size>0){let gt=Gu(rt.width,rt.height,E.format,E.type);for(let jt of E.layerUpdates){let xe=rt.data.subarray(jt*gt/rt.data.BYTES_PER_ELEMENT,(jt+1)*gt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,rt.width,rt.height,1,wt,U,xe)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,U,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,rt.width,rt.height,rt.depth,0,wt,U,rt.data);else if(E.isData3DTexture)_t?(Mt&&e.texStorage3D(n.TEXTURE_3D,ye,lt,rt.width,rt.height,rt.depth),Zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,U,rt.data)):e.texImage3D(n.TEXTURE_3D,0,lt,rt.width,rt.height,rt.depth,0,wt,U,rt.data);else if(E.isFramebufferTexture){if(Mt)if(_t)e.texStorage2D(n.TEXTURE_2D,ye,lt,rt.width,rt.height);else{let gt=rt.width,jt=rt.height;for(let xe=0;xe<ye;xe++)e.texImage2D(n.TEXTURE_2D,xe,lt,gt,jt,0,wt,U,null),gt>>=1,jt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),rt.parentNode!==gt){gt.appendChild(rt),u.add(E),gt.onpaint=jt=>{let xe=jt.changedElements;for(let Nt of u)xe.includes(Nt.image)&&(Nt.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,rt);else{let xe=n.RGBA,Nt=n.RGBA,We=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,xe,Nt,We,rt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(_t&&Mt){let gt=ue(Et[0]);e.texStorage2D(n.TEXTURE_2D,ye,lt,gt.width,gt.height)}for(let gt=0,jt=Et.length;gt<jt;gt++)et=Et[gt],_t?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,wt,U,et):e.texImage2D(n.TEXTURE_2D,gt,lt,wt,U,et);E.generateMipmaps=!1}else if(_t){if(Mt){let gt=ue(rt);e.texStorage2D(n.TEXTURE_2D,ye,lt,gt.width,gt.height)}Zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,U,rt)}else e.texImage2D(n.TEXTURE_2D,0,lt,wt,U,rt);b(E)&&E.mipmapsAutoUpdate===!0&&v(mt),Rt.__version=bt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Bt(P,E,q){if(E.image.length!==6)return;let mt=Ee(P,E),ct=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);let bt=i.get(ct);if(ct.version!==bt.__version||mt===!0){e.activeTexture(n.TEXTURE0+q);let Rt=Le.getPrimaries(Le.workingColorSpace),nt=E.colorSpace===us?null:Le.getPrimaries(E.colorSpace),rt=E.colorSpace===us||Rt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let wt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,lt=[];for(let Nt=0;Nt<6;Nt++)!wt&&!U?lt[Nt]=y(E.image[Nt],!0,s.maxCubemapSize):lt[Nt]=U?E.image[Nt].image:E.image[Nt],lt[Nt]=ne(E,lt[Nt]);let et=lt[0],Et=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Mt=w(E.internalFormat,Et,_t,E.normalized,E.colorSpace),Zt=E.isVideoTexture!==!0,ye=bt.__version===void 0||mt===!0,gt=ct.dataReady,jt=S(E,et);be(n.TEXTURE_CUBE_MAP,E);let xe;if(E.isDepthTexture){if(Mt=_(E.format===hs,E.type),ye)if(Zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,et.width,et.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,et.width,et.height,0,Et,_t,null)}else if(wt){Zt&&ye&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Mt,et.width,et.height);for(let Nt=0;Nt<6;Nt++){xe=lt[Nt].mipmaps;for(let We=0;We<xe.length;We++){let Pn=xe[We];E.format!==Ui?Et!==null?Zt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,0,0,Pn.width,Pn.height,Et,Pn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,Mt,Pn.width,Pn.height,0,Pn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,0,0,Pn.width,Pn.height,Et,_t,Pn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,Mt,Pn.width,Pn.height,0,Et,_t,Pn.data)}}}else{if(xe=E.mipmaps,Zt&&ye){xe.length>0&&jt++;let Nt=ue(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Mt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(U){Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,lt[Nt].width,lt[Nt].height,Et,_t,lt[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,lt[Nt].width,lt[Nt].height,0,Et,_t,lt[Nt].data);for(let We=0;We<xe.length;We++){let gs=xe[We].image[Nt].image;Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,0,0,gs.width,gs.height,Et,_t,gs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,Mt,gs.width,gs.height,0,Et,_t,gs.data)}}else{Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Et,_t,lt[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,Et,_t,lt[Nt]);for(let We=0;We<xe.length;We++){let Pn=xe[We];Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,0,0,Et,_t,Pn.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,Mt,Et,_t,Pn.image[Nt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),bt.__version=ct.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Pt(P,E,q,mt,ct,bt){let Rt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),rt=w(q.internalFormat,Rt,nt,q.normalized,q.colorSpace),wt=i.get(E),U=i.get(q);if(U.__renderTarget=E,!wt.__hasExternalTextures){let lt=Math.max(1,E.width>>bt),et=Math.max(1,E.height>>bt);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,bt,rt,lt,et,E.depth,0,Rt,nt,null):e.texImage2D(ct,bt,rt,lt,et,0,Rt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),At(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ct,U.__webglTexture,0,Ze(E)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,ct,U.__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let mt=E.depthTexture,ct=mt&&mt.isDepthTexture?mt.type:null,bt=_(E.stencilBuffer,ct),Rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(E),bt,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(E),bt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,bt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,P)}else{let mt=E.textures;for(let ct=0;ct<mt.length;ct++){let bt=mt[ct],Rt=r.convert(bt.format,bt.colorSpace),nt=r.convert(bt.type),rt=w(bt.internalFormat,Rt,nt,bt.normalized,bt.colorSpace);At(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(E),rt,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(E),rt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,rt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(P,E,q){let mt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(E.depthTexture);ct.__renderTarget=E;let bt=mt?E.depthTexture.image[0]:E.depthTexture.image;(!ct.__webglTexture||bt.width!==E.width||bt.height!==E.height)&&(bt.width=E.width,bt.height=E.height,E.depthTexture.needsUpdate=!0),mt?Dt(E.depthTexture,0):xt(E.depthTexture,0);let Rt=ct.__webglTexture,nt=Ze(E),rt=mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,wt=E.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===os)At(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,rt,Rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,wt,rt,Rt,0);else if(E.depthTexture.format===hs)At(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,rt,Rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,wt,rt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(P){let E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let mt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){let ct=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",ct)};mt.addEventListener("dispose",ct),E.__depthDisposeCallback=ct}E.__boundDepthTexture=mt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let mt=0;mt<6;mt++)Yt(E.__webglFramebuffer[mt],P,mt);else P.texture.mipmaps.length>0?Yt(E.__webglFramebuffer[0],P,0):Yt(E.__webglFramebuffer,P,0);else if(q){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=n.createRenderbuffer(),pe(E.__webglDepthbuffer[mt],P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,bt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),pe(E.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(P,E,q){let mt=i.get(P);E!==void 0&&Pt(mt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Te(P)}function Oe(P){let E=P.texture,q=i.get(P),mt=i.get(E);P.addEventListener("dispose",D),C(P);let ct=P.textures,bt=P.isWebGLCubeRenderTarget===!0,Rt=ct.length>1;if(Rt||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=E.version,o.memory.textures++),bt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let rt=0;rt<E.mipmaps.length;rt++)q.__webglFramebuffer[nt][rt]=n.createFramebuffer()}else q.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)q.__webglFramebuffer[nt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let nt=0,rt=ct.length;nt<rt;nt++){let wt=i.get(ct[nt]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&At(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<ct.length;nt++){let rt=ct[nt];q.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let wt=r.convert(rt.format,rt.colorSpace),U=r.convert(rt.type),lt=w(rt.internalFormat,wt,U,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),et=Ze(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,lt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),be(n.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let rt=0;rt<E.mipmaps.length;rt++)Pt(q.__webglFramebuffer[nt][rt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else Pt(q.__webglFramebuffer[nt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);b(E)?v(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let nt=0,rt=ct.length;nt<rt;nt++){let wt=ct[nt],U=i.get(wt),lt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,U.__webglTexture),be(lt,wt),Pt(q.__webglFramebuffer,P,wt,n.COLOR_ATTACHMENT0+nt,lt,0),b(wt)&&v(lt)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,mt.__webglTexture),be(nt,E),E.mipmaps.length>0)for(let rt=0;rt<E.mipmaps.length;rt++)Pt(q.__webglFramebuffer[rt],P,E,n.COLOR_ATTACHMENT0,nt,rt);else Pt(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,nt,0);b(E)?v(nt):E.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Te(P)}function z(P){let E=P.textures;for(let q=0,mt=E.length;q<mt;q++){let ct=E[q];if(b(ct)&&ct.mipmapsAutoUpdate===!0){let bt=M(P),Rt=i.get(ct).__webglTexture;e.bindTexture(bt,Rt),v(bt),e.unbindTexture()}}}let _n=[];function Me(P){if(P.samples>0){if(At(P)===!1){let E=P.textures,q=P.width,mt=P.height,ct=n.COLOR_BUFFER_BIT,bt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(P),nt=E.length>1;if(nt)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let U=i.get(E[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,mt,0,0,q,mt,ct,n.NEAREST),c===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&_n.push(bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let U=i.get(E[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ze(P){return Math.min(s.maxSamples,P.samples)}function At(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function hn(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ne(P,E){let q=P.colorSpace,mt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==go&&q!==us&&(Le.getTransfer(q)===Ve?(mt!==Ui||ct!==li)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",q)),E}function ue(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=yt,this.setTexture2D=xt,this.setTexture2DArray=kt,this.setTexture3D=te,this.setTextureCube=Dt,this.rebindTextures=Ce,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=At,this.dispose=H}function Bv(n,t){function e(i,s=us){let r,o=Le.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return n.BYTE;if(i===wu)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===Ni)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Ru)return n.RGB;if(i===Ui)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===ql)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===Ps)return n.RG;if(i===Zl)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===qo||i===Yo||i===Zo||i===Ko)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===$l||i===Ql||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===Jo||i===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===ec)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jo)return r.COMPRESSED_RG11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c||i===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===bc||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===wc||i===$o||i===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ln({vertexShader:kv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new nf,p={},y=e.getContextAttributes(),b=null,v=null,M=[],w=[],_=new dt,S=null,C=null,A=new Xn;A.viewport=new Qe;let R=new Xn;R.viewport=new Qe;let D=[A,R],O=new Ol,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xt=M[j];return xt===void 0&&(xt=new Cr,M[j]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(j){let xt=M[j];return xt===void 0&&(xt=new Cr,M[j]=xt),xt.getGripSpace()},this.getHand=function(j){let xt=M[j];return xt===void 0&&(xt=new Cr,M[j]=xt),xt.getHandSpace()};function Y(j){let xt=w.indexOf(j.inputSource);if(xt===-1)return;let kt=M[xt];kt!==void 0&&(kt.update(j.inputSource,j.frame,l||o),kt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let j=0;j<M.length;j++){let xt=w[j];xt!==null&&(w[j]=null,M[j].disconnect(xt))}I=null,H=null,g.reset();for(let j in p)delete p[j];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,v=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,te=null,Dt=null;y.depth&&(Dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=y.stencil?hs:os,te=y.stencil?er:Ni);let ee={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new qn(f.textureWidth,f.textureHeight,{format:Ui,type:li,depthTexture:new as(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let kt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new qn(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:li,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(j){for(let xt=0;xt<j.removed.length;xt++){let kt=j.removed[xt],te=w.indexOf(kt);te>=0&&(w[te]=null,M[te].disconnect(kt))}for(let xt=0;xt<j.added.length;xt++){let kt=j.added[xt],te=w.indexOf(kt);if(te===-1){for(let ee=0;ee<M.length;ee++)if(ee>=w.length){w.push(kt),te=ee;break}else if(w[ee]===null){w[ee]=kt,te=ee;break}if(te===-1)break}let Dt=M[te];Dt&&Dt.connect(kt)}}function V(j,xt){xt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let xt=j.near,kt=j.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(kt=g.depthFar)),O.near=R.near=A.near=xt,O.far=R.far=A.far=kt,(I!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,H=O.far),O.layers.mask=j.layers.mask|6,A.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let te=j.parent,Dt=O.cameras;V(O,te);for(let ee=0;ee<Dt.length;ee++)V(Dt[ee],te);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),K(j,O,te)};function K(j,xt,kt){kt===null?j.matrix.copy(xt.matrixWorld):(j.matrix.copy(kt.matrixWorld),j.matrix.invert(),j.matrix.multiply(xt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xt.projectionMatrix),j.projectionMatrixInverse.copy(xt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Vs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(j){return p[j]};let tt=null;function yt(j,xt){if(h=xt.getViewerPose(l||o),m=xt,h!==null){let kt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let te=!1;kt.length!==O.cameras.length&&(O.cameras.length=0,te=!0);for(let se=0;se<kt.length;se++){let be=kt[se],Ee=null;if(d!==null)Ee=d.getViewport(be);else{let St=u.getViewSubImage(f,be);Ee=St.viewport,se===0&&(t.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(v))}let ht=D[se];ht===void 0&&(ht=new Xn,ht.layers.enable(se),ht.viewport=new Qe,D[se]=ht),ht.matrix.fromArray(be.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(be.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),se===0&&(O.matrix.copy(ht.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),te===!0&&O.cameras.push(ht)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let se=u.getDepthInformation(kt[0]);se&&se.isValid&&se.texture&&g.init(se,s.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let se=0;se<kt.length;se++){let be=kt[se].camera;if(be){let Ee=p[be];Ee||(Ee=new Ro,p[be]=Ee);let ht=u.getCameraImage(be);Ee.sourceTexture=ht}}}}for(let kt=0;kt<M.length;kt++){let te=w[kt],Dt=M[kt];te!==null&&Dt!==void 0&&Dt.update(te,xt,l||o)}tt&&tt(j,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),m=null}let Ut=new q0;Ut.setAnimationLoop(yt),this.setAnimationLoop=function(j){tt=j},this.dispose=function(){}}},Gv=new $t,np=new ce;np.set(-1,0,0,0,1,0,0,0,1);function Vv(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Bu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,b,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===On&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===On&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,v=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(np),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===On&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wv(n,t,e,i){let s={},r={};function o(y,b){let v=b.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,b){let v=s[y.id];v===void 0&&(m(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",g));let M=b.program;i.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let b=n.createBuffer(),v=y.__size,M=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,v,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(y){let b=s[y.id],v=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,_=v.length;w<_;w++){let S=v[w];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],w,C,M);else h(S,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,v,M){if(f(y,b,v,M)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let A=_[C],R=x(A,!0);u(A,y.__data,S),S+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function u(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function f(y,b,v,M){let w=y.value,_=b+"_"+v;if(Array.isArray(w)){M[_]===void 0&&(M[_]=[]);let S=M[_],C=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(C=!0);return C}return d(w,M,_)}function d(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let M=b[v];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function m(y){let b=y.uniforms,v=0,M=16;for(let _=0,S=b.length;_<S;_++){let C=Array.isArray(b[_])?b[_]:[b[_]];for(let A=0,R=C.length;A<R;A++){let D=C[A],O=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(b[_])||Array.isArray(D.value),H=v;for(let k=0,B=O.length;k<B;k++){let V=O[k],K=x(V,I),tt=v%M,yt=tt%K.boundary,Ut=tt+yt;v+=yt,Ut!==0&&M-Ut<K.storage&&(v+=M-Ut),k===0&&(H=v),v+=K.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((v-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function x(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let b=y.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function qv(){return Gi===null&&(Gi=new wo(Xv,16,16,Ps,ci),Gi.name="DFG_LUT",Gi.minFilter=bn,Gi.magFilter=bn,Gi.wrapS=zi,Gi.wrapT=zi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Ic=class{constructor(t={}){let{canvas:e=f0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=li}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=d,g=new Set([Kl,Zl,Yl]),p=new Set([li,Ni,Br,er,Wl,Xl]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},M=null,w=null,_=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,D=null,O=null,I=null,H=null;this._outputColorSpace=Sn;let Y=0,k=0,B=null,V=-1,K=null,tt=new Qe,yt=new Qe,Ut=null,j=new it(0),xt=0,kt=e.width,te=e.height,Dt=1,ee=null,tn=null,se=new Qe(0,0,kt,te),be=new Qe(0,0,kt,te),Ee=!1,ht=new ws,St=new fl,vt=!1,Bt=!1,Pt=new $t,pe=new L,Yt=new Qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Oe(){return B===null?Dt:1}let z=i;function _n(T,F){return e.getContext(T,F)}let Me,Ze,At,hn,ne,ue,P,E,q,mt,ct,bt,Rt,nt,rt,wt,U,lt,et,Et,_t,Mt,Zt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",xe,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),z===null){let F="webgl2";if(z=_n(F,T),z===null)throw _n(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(T){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),le("WebGLRenderer: "+T.message),T}function ye(){Me=new iy(z),Me.init(),_t=new Bv(z,Me),Ze=new q_(z,Me,t,_t),At=new Ov(z,Me),Ze.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),O=z.createFramebuffer(),I=z.createFramebuffer(),H=z.createFramebuffer(),hn=new oy(z),ne=new Sv,ue=new zv(z,Me,At,ne,Ze,_t,hn),P=new ny(A),E=new lx(z),Mt=new W_(z,E),q=new sy(z,E,hn,Mt),mt=new ly(z,q,E,Mt,hn),lt=new ay(z,Ze,ue),rt=new Y_(ne),ct=new Mv(A,P,Me,Ze,Mt,rt),bt=new Vv(A,ne),Rt=new Ev,nt=new Iv(Me),U=new V_(A,P,At,mt,m,c),wt=new Fv(A,mt,Ze),Zt=new Wv(z,hn,Ze,At),et=new X_(z,Me,hn),Et=new ry(z,Me,hn),hn.programs=ct.programs,A.capabilities=Ze,A.extensions=Me,A.properties=ne,A.renderLists=Rt,A.shadowMap=wt,A.state=At,A.info=hn}x!==li&&(C=new hy(x,e.width,e.height,a,s,r));let gt=new sf(A,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(T){T!==void 0&&(Dt=T,this.setSize(kt,te,!1))},this.getSize=function(T){return T.set(kt,te)},this.setSize=function(T,F,Q=!0){if(gt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=T,te=F,e.width=Math.floor(T*Dt),e.height=Math.floor(F*Dt),Q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(kt*Dt,te*Dt).floor()},this.setDrawingBufferSize=function(T,F,Q){kt=T,te=F,Dt=Q,e.width=Math.floor(T*Q),e.height=Math.floor(F*Q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===li){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(se)},this.setViewport=function(T,F,Q,X){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,F,Q,X),At.viewport(tt.copy(se).multiplyScalar(Oe()).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,F,Q,X){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,F,Q,X),At.scissor(yt.copy(be).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){At.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){tn=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Q=!0){let X=0;if(T){let Z=!1;if(B!==null){let Ct=B.texture.format;Z=g.has(Ct)}if(Z){let Ct=B.texture.type,Ht=p.has(Ct),Tt=U.getClearColor(),Ft=U.getClearAlpha(),Xt=Tt.r,fe=Tt.g,Pe=Tt.b;Ht?(y[0]=Xt,y[1]=fe,y[2]=Pe,y[3]=Ft,z.clearBufferuiv(z.COLOR,0,y)):(b[0]=Xt,b[1]=fe,b[2]=Pe,b[3]=Ft,z.clearBufferiv(z.COLOR,0,b))}else X|=z.COLOR_BUFFER_BIT}F&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),U.dispose(),Rt.dispose(),nt.dispose(),ue.dispose(),ne.dispose(),P.dispose(),mt.dispose(),q.dispose(),Mt.dispose(),Zt.dispose(),ct.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Bf),gt.removeEventListener("sessionend",kf),Us.stop()};function jt(T){T.preventDefault(),Du("WebGLRenderer: Context Lost."),R=!0}function xe(){Du("WebGLRenderer: Context Restored."),R=!1;let T=hn.autoReset,F=wt.enabled,Q=wt.autoUpdate,X=wt.needsUpdate,Z=wt.type;ye(),hn.autoReset=T,wt.enabled=F,wt.autoUpdate=Q,wt.needsUpdate=X,wt.type=Z}function Nt(T){le("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let F=T.target;F.removeEventListener("dispose",We),Pn(F)}function Pn(T){gs(T),ne.remove(T)}function gs(T){let F=ne.get(T).programs;F!==void 0&&(F.forEach(function(Q){ct.releaseProgram(Q)}),T.isShaderMaterial&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Q,X,Z,Ct){F===null&&(F=Te);let Ht=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Tt=Fm(T,F,Q,X,Z);At.setMaterial(X,Ht);let Ft=Q.index,Xt=1;if(X.wireframe===!0){if(Ft=q.getWireframeAttribute(Q),Ft===void 0)return;Xt=2}let fe=Q.drawRange,Pe=Q.attributes.position,Gt=fe.start*Xt,Ie=(fe.start+fe.count)*Xt;Ct!==null&&(Gt=Math.max(Gt,Ct.start*Xt),Ie=Math.min(Ie,(Ct.start+Ct.count)*Xt)),Ft!==null?(Gt=Math.max(Gt,0),Ie=Math.min(Ie,Ft.count)):Pe!=null&&(Gt=Math.max(Gt,0),Ie=Math.min(Ie,Pe.count));let yn=Ie-Gt;if(yn<0||yn===1/0)return;Mt.setup(Z,X,Tt,Q,Ft);let $e,Ke=et;if(Ft!==null&&($e=E.get(Ft),Ke=Et,Ke.setIndex($e)),Z.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*Oe()),Ke.setMode(z.LINES)):Ke.setMode(z.TRIANGLES);else if(Z.isLine){let Hn=X.linewidth;Hn===void 0&&(Hn=1),At.setLineWidth(Hn*Oe()),Z.isLineSegments?Ke.setMode(z.LINES):Z.isLineLoop?Ke.setMode(z.LINE_LOOP):Ke.setMode(z.LINE_STRIP)}else Z.isPoints?Ke.setMode(z.POINTS):Z.isSprite&&Ke.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Ke.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Hn=Z._multiDrawStarts,Vt=Z._multiDrawCounts,ei=Z._multiDrawCount,ke=Ft?E.get(Ft).bytesPerElement:1,Fs=ne.get(X).currentProgram.getUniforms();for(let Gn=0;Gn<ei;Gn++)Fs.setValue(z,"_gl_DrawID",Gn),Ke.render(Hn[Gn]/ke,Vt[Gn])}else if(Z.isInstancedMesh)Ke.renderInstances(Gt,yn,Z.count);else if(Q.isInstancedBufferGeometry){let Hn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Vt=Math.min(Q.instanceCount,Hn);Ke.renderInstances(Gt,yn,Vt)}else Ke.render(Gt,yn)};function zf(T,F,Q,X){D!==null&&T.isNodeMaterial&&D.setObject(X,T),vt===!0&&rt.setState(T,Q,!1),T.transparent===!0&&T.side===Nn&&T.forceSinglePass===!1?(T.side=On,T.needsUpdate=!0,to(T,F,X),T.side=Cs,T.needsUpdate=!0,to(T,F,X),T.side=Nn):to(T,F,X)}this.compile=function(T,F,Q=null){Q===null&&(Q=T),D!==null&&D.renderStart(T,F,Q),w=nt.get(Q),w.init(F),S.push(w),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),T!==Q&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Bt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Bt),vt===!0&&rt.setGlobalState(this.clippingPlanes,F),D!==null&&wt.render(w.state.shadowsArray,Q,F);let X=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ct=Z.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let Tt=Ct[Ht];zf(Tt,Q,F,Z),X.add(Tt)}else zf(Ct,Q,F,Z),X.add(Ct)}),w=S.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(T,F,Q=null){let X=this.compile(T,F,Q);return new Promise(Z=>{function Ct(){if(X.forEach(function(Ht){let Ft=ne.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&X.delete(Ht)}),X.size===0){Z(T);return}setTimeout(Ct,10)}Me.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Th=null;function Nm(T){Th&&Th(T)}function Bf(){Us.stop()}function kf(){Us.start()}let Us=new q0;Us.setAnimationLoop(Nm),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(T){Th=T,gt.setAnimationLoop(T),T===null?Us.stop():Us.start()},gt.addEventListener("sessionstart",Bf),gt.addEventListener("sessionend",kf),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,F);let Q=gt.enabled===!0&&gt.isPresenting===!0,X=C!==null&&(B===null||Q)&&C.begin(A,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,B),w=nt.get(T,S.length),w.init(F),w.state.textureUnits=ue.getTextureUnits(),S.push(w),Pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?St.setFromArrayCamera(F):ht.setFromProjectionMatrix(Pt,vi,F.reversedDepth),Bt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Bt),M=Rt.get(T,_.length),M.init(),_.push(M),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&Ah(Ht,F,-1/0,A.sortObjects)}Ah(T,F,0,A.sortObjects),M.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(ee,tn),Ce=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Ce&&U.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),vt===!0&&rt.beginShadows();let Z=w.state.shadowsArray;if(wt.render(Z,T,F),vt===!0&&rt.endShadows(),(X&&C.hasRenderPass())===!1){let Ht=M.opaque,Tt=M.transmissive;if(w.setupLights(),F.isArrayCamera){let Ft=F.cameras;if(Tt.length>0)for(let Xt=0,fe=Ft.length;Xt<fe;Xt++){let Pe=Ft[Xt];Gf(Ht,Tt,T,Pe)}Ce&&U.render(T);for(let Xt=0,fe=Ft.length;Xt<fe;Xt++){let Pe=Ft[Xt];Hf(M,T,Pe,Pe.viewport)}}else Tt.length>0&&Gf(Ht,Tt,T,F),Ce&&U.render(T),Hf(M,T,F)}B!==null&&k===0&&(ue.updateMultisampleRenderTarget(B),ue.updateRenderTargetMipmap(B)),X&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),Mt.resetDefaultState(),V=-1,K=null,S.pop(),S.length>0?(w=S[S.length-1],ue.setTextureUnits(w.state.textureUnits),vt===!0&&rt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,D!==null&&D.renderEnd()};function Ah(T,F,Q,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ht=F.isArrayCamera?St:ht;if(!T.frustumCulled||T.intersectsFrustum(Ht)){X&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);let Tt=mt.update(T),Ft=T.material;Ft.visible&&M.push(T,Tt,Ft,Q,Yt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Ht=F.isArrayCamera?St:ht;if(!T.frustumCulled||T.intersectsFrustum(Ht)){let Tt=mt.update(T),Ft=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Yt.copy(Tt.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ft)){let Xt=Tt.groups;for(let fe=0,Pe=Xt.length;fe<Pe;fe++){let Gt=Xt[fe],Ie=Ft[Gt.materialIndex];Ie&&Ie.visible&&M.push(T,Tt,Ie,Q,Yt.z,Gt,F)}}else Ft.visible&&M.push(T,Tt,Ft,Q,Yt.z,null,F)}}}let Ct=T.children;for(let Ht=0,Tt=Ct.length;Ht<Tt;Ht++)Ah(Ct[Ht],F,Q,X)}function Hf(T,F,Q,X){let{opaque:Z,transmissive:Ct,transparent:Ht}=T;w.setupLightsView(Q),vt===!0&&rt.setGlobalState(A.clippingPlanes,Q),X&&At.viewport(tt.copy(X)),Z.length>0&&Ma(Z,F,Q),Ct.length>0&&Ma(Ct,F,Q),Ht.length>0&&Ma(Ht,F,Q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Gf(T,F,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Gt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new qn(1,1,{generateMipmaps:!0,type:Gt?ci:li,minFilter:cs,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Ct=w.state.transmissionRenderTarget[X.id],Ht=X.viewport||tt;Ct.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let Tt=A.getRenderTarget(),Ft=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(j),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),Ce&&U.render(Q);let fe=A.toneMapping;A.toneMapping=Hi;let Pe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),vt===!0&&rt.setGlobalState(A.clippingPlanes,X),Ma(T,Q,X),ue.updateMultisampleRenderTarget(Ct),ue.updateRenderTargetMipmap(Ct),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ie=0,yn=F.length;Ie<yn;Ie++){let $e=F[Ie],{object:Ke,geometry:Hn,material:Vt,group:ei}=$e;if(Vt.side===Nn&&Ke.layers.test(X.layers)){let ke=Vt.side;Vt.side=On,Vt.needsUpdate=!0,Vf(Ke,Q,X,Hn,Vt,ei),Vt.side=ke,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(ue.updateMultisampleRenderTarget(Ct),ue.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Tt,Ft,Xt),A.setClearColor(j,xt),Pe!==void 0&&(X.viewport=Pe),A.toneMapping=fe}function Ma(T,F,Q){let X=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,Ct=T.length;Z<Ct;Z++){let Ht=T[Z],{object:Tt,geometry:Ft,group:Xt}=Ht,fe=Ht.material;fe.allowOverride===!0&&X!==null&&(fe=X),Tt.layers.test(Q.layers)&&Vf(Tt,F,Q,Ft,fe,Xt)}}function Vf(T,F,Q,X,Z,Ct){D!==null&&Z.isNodeMaterial&&D.setObject(T,Z),T.onBeforeRender(A,F,Q,X,Z,Ct),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(A,F,Q,X,T,Ct),Z.transparent===!0&&Z.side===Nn&&Z.forceSinglePass===!1?(Z.side=On,Z.needsUpdate=!0,A.renderBufferDirect(Q,F,X,Z,T,Ct),Z.side=Cs,Z.needsUpdate=!0,A.renderBufferDirect(Q,F,X,Z,T,Ct),Z.side=Nn):A.renderBufferDirect(Q,F,X,Z,T,Ct),T.onAfterRender(A,F,Q,X,Z,Ct)}function Wf(T){let F=0;for(let Q of T)Q.texture!==null&&F++;return F}function to(T,F,Q){F.isScene!==!0&&(F=Te);let X=ne.get(T),Z=w.state.lights,Ct=w.state.shadowsArray,Ht=Z.state.version,Tt=ct.getParameters(T,Z.state,Ct,F,Q,w.state.lightProbeGridArray),Ft=ct.getProgramCacheKey(Tt),Xt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let fe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=P.get(T.envMap||X.environment,fe),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",We),Xt=new Map,X.programs=Xt,X.programVariants=new Map);let Pe=Xt.get(Ft);if(Pe!==void 0){if(X.currentProgram===Pe&&X.lightsStateVersion===Ht)return qf(T,Tt),Pe}else Tt.uniforms=ct.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Q,Tt),T.onBeforeCompile(Tt,A),Pe=ct.acquireProgram(Tt,Ft),Xt.set(Ft,Pe),X.uniforms=Tt.uniforms;let Gt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=rt.uniform),qf(T,Tt),X.needsLights=zm(T),X.lightsStateVersion=Ht,X.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.lightProbe.value=Z.state.probe,Gt.sunLights.value=Z.state.sun,Gt.sunLightShadows.value=Z.state.sunShadow,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Gt.sunShadowCascade.value=Z.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=Wf(w.state.lightProbeGridArray),X.currentProgram=Pe,X.uniformsList=null,Pe}function Um(T,F,Q,X,Z){let Ct=ne.get(T),Ht=Ct.currentProgram.id+","+X+","+Z,Tt=Ct.programVariants.get(Ht);return Tt===void 0?(Tt=to(T,F,Q),Ct.programVariants.set(Ht,Tt)):(Ct.currentProgram=Tt,Ct.uniformsList=null,Ct.outputColorSpace=X,Ct.toneMapping=Z),Tt}function Xf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=kr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function qf(T,F){let Q=ne.get(T);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Fm(T,F,Q,X,Z){F.isScene!==!0&&(F=Te),ue.resetTextureUnits();let Ct=F.fog,Ht=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Tt=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Le.workingColorSpace,Ft=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xt=P.get(X.envMap||Ht,Ft),fe=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Pe=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!Q.morphAttributes.position,Ie=!!Q.morphAttributes.normal,yn=!!Q.morphAttributes.color,$e=Hi;X.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($e=A.toneMapping);let Ke=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Hn=Ke!==void 0?Ke.length:0,Vt=ne.get(X),ei=w.state.lights;if(vt===!0&&(Bt===!0||T!==K)){let on=T===K&&X.id===V;rt.setState(X,T,on)}let ke=!1,Fs=!1;X.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==ei.state.version||Z.isBatchedMesh&&Vt.batching===!1||!Z.isBatchedMesh&&Vt.batching===!0||Z.isBatchedMesh&&Vt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Vt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Vt.instancing===!1||!Z.isInstancedMesh&&Vt.instancing===!0||Z.isSkinnedMesh&&Vt.skinning===!1||!Z.isSkinnedMesh&&Vt.skinning===!0||Z.isInstancedMesh&&Vt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Vt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Vt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Vt.instancingMorph===!1&&Z.morphTexture!==null||Vt.envMap!==Xt||X.fog===!0&&Vt.fog!==Ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==rt.numPlanes||Vt.numIntersection!==rt.numIntersection)||Vt.vertexAlphas!==fe||Vt.vertexTangents!==Pe||Vt.morphTargets!==Gt||Vt.morphNormals!==Ie||Vt.morphColors!==yn||Vt.morphTargetsCount!==Hn||Vt.numLightProbeGrids!==Wf(w.state.lightProbeGridArray)?ke=!0:(Vt.outputColorSpace!==Tt||Vt.toneMapping!==$e)&&(Fs=!0):(ke=!0,Vt.__version=X.version);let Gn=Vt.currentProgram;(ke===!0||Fs===!0)&&(Gn=Fs===!0?Um(X,F,Z,Tt,$e):to(X,F,Z),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Gn,Vt));let Sa=!1,xs=!1,Os=!1,Ue=Gn.getUniforms(),Fn=Vt.uniforms;if(At.useProgram(Gn.program)&&(Sa=!0,xs=!0,Os=!0),X.id!==V&&(V=X.id,xs=!0),Sa||K!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ue.setValue(z,"projectionMatrix",T.projectionMatrix),Ue.setValue(z,"viewMatrix",T.matrixWorldInverse);let In=Ue.map.cameraPosition;In!==void 0&&In.setValue(z,pe.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&Ue.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ue.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,xs=!0,Os=!0)}if(Vt.needsLights&&(ei.state.sunShadowMap.length>0&&Ue.setValue(z,"sunShadowMap",ei.state.sunShadowMap,ue),ei.state.directionalShadowMap.length>0&&Ue.setValue(z,"directionalShadowMap",ei.state.directionalShadowMap,ue),ei.state.spotShadowMap.length>0&&Ue.setValue(z,"spotShadowMap",ei.state.spotShadowMap,ue),ei.state.pointShadowMap.length>0&&Ue.setValue(z,"pointShadowMap",ei.state.pointShadowMap,ue)),Z.isSkinnedMesh){Ue.setOptional(z,Z,"bindMatrix"),Ue.setOptional(z,Z,"bindMatrixInverse");let on=Z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ue.setValue(z,"boneTexture",on.boneTexture,ue))}Z.isBatchedMesh&&(Ue.setOptional(z,Z,"batchingTexture"),Ue.setValue(z,"batchingTexture",Z._matricesTexture,ue),Ue.setOptional(z,Z,"batchingIdTexture"),Ue.setValue(z,"batchingIdTexture",Z._indirectTexture,ue),Ue.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ue.setValue(z,"batchingColorTexture",Z._colorsTexture,ue));let Ci=Q.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&lt.update(Z,Q,Gn),(xs||Vt.receiveShadow!==Z.receiveShadow)&&(Vt.receiveShadow=Z.receiveShadow,Ue.setValue(z,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Fn.envMapIntensity.value=F.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=qv()),xs){if(Ue.setValue(z,"toneMappingExposure",A.toneMappingExposure),Vt.needsLights&&Om(Fn,Os),Ct&&X.fog===!0&&bt.refreshFogUniforms(Fn,Ct),bt.refreshMaterialUniforms(Fn,X,Dt,te,w.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let on=v,In=0;for(let ji of w.state.lightProbeGridArray)ji.texture!==null&&(on.textures[In]=ji.texture,on.min[In]=ji.boundingBox.min,on.max[In]=ji.boundingBox.max,on.resolution[In]=ji.resolution,In++);for(let ji in on)on[ji].length=In;Fn.probesSH.value=on.textures,Fn.probesMin.value=on.min,Fn.probesMax.value=on.max,Fn.probesResolution.value=on.resolution}kr.upload(z,Xf(Vt),Fn,ue)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(kr.upload(z,Xf(Vt),Fn,ue),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ue.setValue(z,"center",Z.center),Ue.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Ue.setValue(z,"normalMatrix",Z.normalMatrix),Ue.setValue(z,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let on=X.uniformsGroups;for(let In=0,ji=on.length;In<ji;In++){let Zf=on[In];Zt.update(Zf,Gn),Zt.bind(Zf,Gn)}}return Gn}function Om(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function zm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,F,Q){let X=ne.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ne.get(T.texture).__webglTexture=F,ne.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Q=ne.get(T);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Q=0){B=T,Y=F,k=Q;let X=null,Z=!1,Ct=!1;if(T){let Tt=ne.get(T);if(Tt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),tt.copy(T.viewport),yt.copy(T.scissor),Ut=T.scissorTest,At.viewport(tt),At.scissor(yt),At.setScissorTest(Ut),V=-1;return}else if(Tt.__webglFramebuffer===void 0)ue.setupRenderTarget(T);else if(Tt.__hasExternalTextures)ue.rebindTextures(T,ne.get(T.texture).__webglTexture,ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let fe=T.depthTexture;if(Tt.__boundDepthTexture!==fe){if(fe!==null&&ne.has(fe)&&(T.width!==fe.image.width||T.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Ct=!0);let Xt=ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?X=Xt[F][Q]:X=Xt[F],Z=!0):T.samples>0&&ue.useMultisampledRTT(T)===!1?X=ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[Q]:X=Xt,tt.copy(T.viewport),yt.copy(T.scissor),Ut=T.scissorTest}else tt.copy(se).multiplyScalar(Dt).floor(),yt.copy(be).multiplyScalar(Dt).floor(),Ut=Ee;if(Q!==0&&(X=O),At.bindFramebuffer(z.FRAMEBUFFER,X)&&At.drawBuffers(T,X),At.viewport(tt),At.scissor(yt),At.setScissorTest(Ut),Z){let Tt=ne.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,Q)}else if(Ct){let Tt=F;for(let Ft=0;Ft<T.textures.length;Ft++){let Xt=ne.get(T.textures[Ft]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ft,Xt.__webglTexture,Q,Tt)}}else if(T!==null&&Q!==0){let Tt=ne.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,Q)}V=-1};function Yf(T){let F=ne.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ze.textureFormatReadable(T.format),F.__typeReadable=Ze.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Q,X,Z,Ct,Ht,Tt=0){if(!(T&&T.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){At.bindFramebuffer(z.FRAMEBUFFER,Ft);try{let Xt=T.textures[Tt],fe=Xt.format,Pe=Xt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Gt=Yf(Xt);if(Gt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&Q>=0&&Q<=T.height-Z&&z.readPixels(F,Q,X,Z,_t.convert(fe),_t.convert(Pe),Ct)}finally{let Xt=B!==null?ne.get(B).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,F,Q,X,Z,Ct,Ht,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(F>=0&&F<=T.width-X&&Q>=0&&Q<=T.height-Z){At.bindFramebuffer(z.FRAMEBUFFER,Ft);let Xt=T.textures[Tt],fe=Xt.format,Pe=Xt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Gt=Yf(Xt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ie),z.bufferData(z.PIXEL_PACK_BUFFER,Ct.byteLength,z.STREAM_READ),z.readPixels(F,Q,X,Z,_t.convert(fe),_t.convert(Pe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let yn=B!==null?ne.get(B).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,yn);let $e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await p0(z,$e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ie),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ct),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ie),z.deleteSync($e),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Q=0){let X=Math.pow(2,-Q),Z=Math.floor(T.image.width*X),Ct=Math.floor(T.image.height*X),Ht=F!==null?F.x:0,Tt=F!==null?F.y:0;ue.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Ht,Tt,Z,Ct),At.unbindTexture()},this.copyTextureToTexture=function(T,F,Q=null,X=null,Z=0,Ct=0){let Ht,Tt,Ft,Xt,fe,Pe,Gt,Ie,yn,$e=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(Q!==null)Ht=Q.max.x-Q.min.x,Tt=Q.max.y-Q.min.y,Ft=Q.isBox3?Q.max.z-Q.min.z:1,Xt=Q.min.x,fe=Q.min.y,Pe=Q.isBox3?Q.min.z:0;else{let Ue=Math.pow(2,-Z);Ht=Math.floor($e.width*Ue),Tt=Math.floor($e.height*Ue),T.isDataArrayTexture?Ft=$e.depth:T.isData3DTexture?Ft=Math.floor($e.depth*Ue):Ft=1,Xt=0,fe=0,Pe=0}X!==null?(Gt=X.x,Ie=X.y,yn=X.z):(Gt=0,Ie=0,yn=0);let Ke=_t.convert(F.format),Hn=_t.convert(F.type),Vt;F.isData3DTexture?(ue.setTexture3D(F,0),Vt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ue.setTexture2DArray(F,0),Vt=z.TEXTURE_2D_ARRAY):(ue.setTexture2D(F,0),Vt=z.TEXTURE_2D),At.activeTexture(z.TEXTURE0),At.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),At.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),At.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let ei=At.getParameter(z.UNPACK_ROW_LENGTH),ke=At.getParameter(z.UNPACK_IMAGE_HEIGHT),Fs=At.getParameter(z.UNPACK_SKIP_PIXELS),Gn=At.getParameter(z.UNPACK_SKIP_ROWS),Sa=At.getParameter(z.UNPACK_SKIP_IMAGES);At.pixelStorei(z.UNPACK_ROW_LENGTH,$e.width),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,$e.height),At.pixelStorei(z.UNPACK_SKIP_PIXELS,Xt),At.pixelStorei(z.UNPACK_SKIP_ROWS,fe),At.pixelStorei(z.UNPACK_SKIP_IMAGES,Pe);let xs=T.isDataArrayTexture||T.isData3DTexture,Os=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Ue=ne.get(T),Fn=ne.get(F),Ci=ne.get(Ue.__renderTarget),on=ne.get(Fn.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,Ci.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let In=0;In<Ft;In++)xs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(T).__webglTexture,Z,Pe+In),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(F).__webglTexture,Ct,yn+In)),z.blitFramebuffer(Xt,fe,Xt+Ht,fe+Tt,Gt,Ie,Gt+Ht,Ie+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||ne.has(T)){let Ue=ne.get(T),Fn=ne.get(F);At.bindFramebuffer(z.READ_FRAMEBUFFER,I),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Ci=0;Ci<Ft;Ci++)xs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.__webglTexture,Z,Pe+Ci):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ue.__webglTexture,Z),Os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fn.__webglTexture,Ct,yn+Ci):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fn.__webglTexture,Ct),Z!==0?z.blitFramebuffer(Xt,fe,Xt+Ht,fe+Tt,Gt,Ie,Gt+Ht,Ie+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):Os?z.copyTexSubImage3D(Vt,Ct,Gt,Ie,yn+Ci,Xt,fe,Ht,Tt):z.copyTexSubImage2D(Vt,Ct,Gt,Ie,Xt,fe,Ht,Tt);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Os?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Vt,Ct,Gt,Ie,yn,Ht,Tt,Ft,Ke,Hn,$e.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Vt,Ct,Gt,Ie,yn,Ht,Tt,Ft,Ke,$e.data):z.texSubImage3D(Vt,Ct,Gt,Ie,yn,Ht,Tt,Ft,Ke,Hn,$e):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ct,Gt,Ie,Ht,Tt,Ke,Hn,$e.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ct,Gt,Ie,$e.width,$e.height,Ke,$e.data):z.texSubImage2D(z.TEXTURE_2D,Ct,Gt,Ie,Ht,Tt,Ke,Hn,$e);At.pixelStorei(z.UNPACK_ROW_LENGTH,ei),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ke),At.pixelStorei(z.UNPACK_SKIP_PIXELS,Fs),At.pixelStorei(z.UNPACK_SKIP_ROWS,Gn),At.pixelStorei(z.UNPACK_SKIP_IMAGES,Sa),Ct===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Vt),At.unbindTexture()},this.initRenderTarget=function(T){ne.get(T).__webglFramebuffer===void 0&&ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ue.setTextureCube(T,0):T.isData3DTexture?ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ue.setTexture2DArray(T,0):ue.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){Y=0,k=0,B=null,At.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var mn=[{id:"pines",name:"Whispering Pines",sub:"Morning in the evergreen forest",icon:"P",accent:"#5fb86a",music:{root:57,scale:"major",bpm:84,wave:"triangle",pad:"warm"},atmo:{skyTop:4165608,horizon:13625599,fog:13493494,fogNear:30,fogFar:470,sunColor:16773330,sun:3.1,el:36,az:120,hemiSky:10801919,hemiGround:5206080,hemi:1.25,stars:0,aurora:0,cloud:16777215,cloudAmount:.8,exposure:1,lamp:0,bloom:.4,sat:1.06,contrast:.1,vig:.18}},{id:"amber",name:"Amber Hollow",sub:"Golden hour among the maples",icon:"A",accent:"#ec9a3c",music:{root:52,scale:"dorian",bpm:76,wave:"triangle",pad:"warm"},atmo:{skyTop:4946120,horizon:16766882,fog:15780760,fogNear:28,fogFar:450,sunColor:16757342,sun:3.3,el:15,az:245,hemiSky:16766120,hemiGround:8409132,hemi:1.15,stars:0,aurora:0,cloud:16767152,cloudAmount:.6,exposure:1,lamp:.1,bloom:.5,sat:1.08,contrast:.12,vig:.22}},{id:"frost",name:"Frostpeak",sub:"Blue hour under the northern lights",icon:"F",accent:"#8fd3ff",music:{root:62,scale:"lydian",bpm:66,wave:"sine",pad:"glass"},atmo:{skyTop:397110,horizon:8825052,fog:9810136,fogNear:22,fogFar:420,sunColor:16765156,sun:1.7,el:8,az:200,hemiSky:10138864,hemiGround:11453154,hemi:1.5,stars:.85,aurora:1,cloud:11846894,cloudAmount:.35,exposure:1.05,lamp:.45,bloom:.55,sat:1,contrast:.12,vig:.22}},{id:"canyon",name:"Red Rock Canyon",sub:"High noon over the painted desert",icon:"R",accent:"#e0703a",music:{root:50,scale:"phrygian",bpm:92,wave:"sawtooth",pad:"dry"},atmo:{skyTop:3114720,horizon:16770752,fog:15782822,fogNear:45,fogFar:520,sunColor:16774108,sun:3.7,el:62,az:185,hemiSky:13690623,hemiGround:11035706,hemi:1.2,stars:0,aurora:0,cloud:16777215,cloudAmount:.25,exposure:1,lamp:0,bloom:.3,sat:1.08,contrast:.14,vig:.2}},{id:"cove",name:"Sunset Cove",sub:"Palm shores and a burning horizon",icon:"C",accent:"#ff7a59",music:{root:55,scale:"mixolydian",bpm:88,wave:"triangle",pad:"warm"},atmo:{skyTop:2834320,horizon:16749920,fog:16757895,fogNear:35,fogFar:500,sunColor:16751184,sun:2.9,el:7,az:285,hemiSky:16765628,hemiGround:5009544,hemi:1.35,stars:.05,aurora:0,cloud:16751242,cloudAmount:.7,exposure:1,lamp:.2,bloom:.6,sat:1.1,contrast:.12,vig:.24}},{id:"candy",name:"Candy Meadows",sub:"Gumdrop hills and rainbow gates",icon:"S",accent:"#ff7ac8",music:{root:60,scale:"pentatonic",bpm:108,wave:"sine",pad:"glass"},atmo:{skyTop:8177919,horizon:16765166,fog:16766448,fogNear:30,fogFar:440,sunColor:16773368,sun:2.9,el:46,az:150,hemiSky:16767231,hemiGround:10939594,hemi:1.45,stars:0,aurora:0,cloud:16770303,cloudAmount:.9,exposure:1.05,lamp:0,bloom:.4,sat:1.12,contrast:.08,vig:.12}},{id:"neon",name:"Neon Metropolis",sub:"Elevated rails above a sleepless city",icon:"N",accent:"#c06bff",music:{root:57,scale:"minorPent",bpm:100,wave:"sawtooth",pad:"dry"},atmo:{skyTop:263452,horizon:4987502,fog:2756680,fogNear:22,fogFar:430,sunColor:9677055,sun:1.1,el:32,az:35,hemiSky:6710976,hemiGround:3021914,hemi:1.3,stars:.45,aurora:0,cloud:5909120,cloudAmount:.4,exposure:1.1,lamp:1,bloom:.75,sat:1.1,contrast:.16,vig:.28}},{id:"hollow",name:"Hollow Hallow",sub:"Mist, moonlight and friendly ghosts",icon:"H",accent:"#7be0b0",music:{root:47,scale:"harmonicMinor",bpm:62,wave:"sine",pad:"glass"},atmo:{skyTop:132106,horizon:1652288,fog:1123888,fogNear:10,fogFar:230,sunColor:12575487,sun:1.25,el:36,az:300,hemiSky:6986924,hemiGround:2241578,hemi:1.4,stars:1,aurora:0,cloud:1847352,cloudAmount:.5,exposure:1.15,lamp:.9,bloom:.85,sat:1.02,contrast:.16,vig:.3}}],rf=[.125,.125,.125,.125,.125,.125,.125,.125],ip=[260,220,260,260,340,260,240,300],of={R0:1620,terms:[[2,215,.4],[3,150,2.1],[4,82,4],[5,52,1],[7,30,5.2]],wiggle:{k:15,amp:62,phase:1.7},windiness:[.3,.8,1,.35,.12,.5,.15,.6]},sp=[[0,26],[.06,28],[.125,34],[.19,44],[.25,54],[.3,64],[.345,72],[.39,70],[.44,58],[.5,36],[.545,19],[.58,12],[.625,12.5],[.69,16],[.75,22],[.82,26],[.875,25],[.94,27],[1,26]],Ye=6,Nc={stations:[{u:.038,zone:0},{u:.184,zone:1},{u:.276,zone:2},{u:.404,zone:3},{u:.526,zone:4},{u:.668,zone:5},{u:.793,zone:6},{u:.924,zone:7}],bridges:[{id:"river",u0:.092,u1:.1125,style:"wood",depth:14,water:!0,zone:0},{id:"gorge",u0:.442,u1:.478,style:"steel",depth:62,water:!0,zone:3},{id:"sea",u0:.556,u1:.604,style:"stone",depth:0,water:!1,zone:4},{id:"city",u0:.755,u1:.872,style:"city",depth:15,water:!1,zone:6}],tunnels:[{id:"amber",u0:.147,u1:.1585,style:"rock",zone:1},{id:"ice",u0:.312,u1:.3455,style:"ice",zone:2},{id:"gum",u0:.706,u1:.7195,style:"candy",zone:5}]};var J=Math.PI*2,Ot=(n,t,e)=>n<t?t:n>e?e:n,Kt=(n,t,e)=>n+(t-n)*e,Kn=(n,t)=>(n%t+t)%t;var pt=(n,t,e)=>{let i=Ot((e-n)/(t-n),0,1);return i*i*(3-2*i)};var rn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));var cp=(n,t,e)=>n<t?Math.min(n+e,t):Math.max(n-e,t);function Ae(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ia(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),(e^e>>>16)>>>0}var Be=(n,t)=>ia(n|0,t|0)/4294967296,Uc=[1,-1,1,-1,1,-1,0,0],Fc=[1,1,-1,-1,0,0,1,-1];function Fe(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*s*(s*(s*6-15)+10),a=r*r*r*(r*(r*6-15)+10),c=ia(e,i)&7,l=ia(e+1,i)&7,h=ia(e,i+1)&7,u=ia(e+1,i+1)&7,f=Uc[c]*s+Fc[c]*r,d=Uc[l]*(s-1)+Fc[l]*r,m=Uc[h]*s+Fc[h]*(r-1),x=Uc[u]*(s-1)+Fc[u]*(r-1),g=f+(d-f)*o,p=m+(x-m)*o;return(g+(p-g)*a)*1.15}function qi(n,t,e=4,i=2.03,s=.5){let r=1,o=1,a=0,c=0;for(let l=0;l<e;l++)a+=r*Fe(n*o+l*17.31,t*o+l*9.17),c+=r,r*=s,o*=i;return a/c}function zc(n,t,e=4){let i=1,s=1,r=0,o=0,a=1;for(let c=0;c<e;c++){let l=1-Math.abs(Fe(n*s+c*31.7,t*s+c*5.3));l=l*l,r+=l*i*a,a=Ot(l*1.6,.2,1),o+=i,i*=.5,s*=2.07}return r/o}var rp=new ii,op=new nn,ap=new L,lp=new L;function G(n=0,t=0,e=0,i=0,s=0,r=0,o=1,a=o,c=o){return rp.set(i,s,r,"YXZ"),op.setFromEuler(rp),lp.set(n,t,e),ap.set(o,a,c),new $t().compose(lp,op,ap)}var Wi=new L,Xi=new L,Oc=new ce,Yv=new it,Zv=new $t;function Is(n){return n&&n.isColor?n:Yv.set(n)}var $=class{constructor(){this.p=[],this.n=[],this.c=[]}get triangles(){return this.p.length/9}add(t,e=Zv,i=16777215){let s=t.index?t.toNonIndexed():t.clone();s.computeVertexNormals(),Oc.getNormalMatrix(e);let r=s.attributes.position,o=s.attributes.normal,a=typeof i=="function",c=null;if(!a){let l=Is(i);c=[l.r,l.g,l.b]}for(let l=0;l<r.count;l++)if(Wi.fromBufferAttribute(r,l).applyMatrix4(e),Xi.fromBufferAttribute(o,l).applyMatrix3(Oc).normalize(),this.p.push(Wi.x,Wi.y,Wi.z),this.n.push(Xi.x,Xi.y,Xi.z),a){let h=Is(i(Wi,Xi,l));this.c.push(h.r,h.g,h.b)}else this.c.push(c[0],c[1],c[2]);return s.dispose(),this}box(t,e,i,s,r,o,a=16777215){let c=h=>a&&!a.isColor&&typeof a=="object"?Is(a[h]??a.side??a.all??16777215):Is(a),l=[["px",1,0,0,[s,e,o],[s,e,i],[s,r,i],[s,r,o]],["nx",-1,0,0,[t,e,i],[t,e,o],[t,r,o],[t,r,i]],["top",0,1,0,[t,r,o],[s,r,o],[s,r,i],[t,r,i]],["bottom",0,-1,0,[t,e,i],[s,e,i],[s,e,o],[t,e,o]],["pz",0,0,1,[t,e,o],[s,e,o],[s,r,o],[t,r,o]],["nz",0,0,-1,[s,e,i],[t,e,i],[t,r,i],[s,r,i]]];for(let h of l){let u=c(h[0]),[f,d,m]=[h[1],h[2],h[3]],x=[h[4],h[5],h[6],h[7]];for(let g of[0,1,2,0,2,3]){let p=x[g];this.p.push(p[0],p[1],p[2]),this.n.push(f,d,m),this.c.push(u.r,u.g,u.b)}}return this}boxC(t,e,i,s,r,o,a){return this.box(t-s/2,e-r/2,i-o/2,t+s/2,e+r/2,i+o/2,a)}boxM(t,e,i,s,r){let o=new Mn(e,i,s);return this.add(o,t,r)}cyl(t,e,i,s,r,o,a,c,l=0,h=0,u=0){return this.add(new me(s,r,o,a),G(t,e,i,l,h,u),c)}cone(t,e,i,s,r,o,a,c=0,l=0,h=0){return this.add(new de(s,r,o),G(t,e,i,c,l,h),a)}sphere(t,e,i,s,r,o=1,a=1,c=1,l=1){return this.add(new Je(s,o),G(t,e,i,0,0,0,a,c,l),r)}quad(t,e,i,s,r){let o=Is(r),a=Wi.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).clone(),c=Xi.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]).clone(),l=a.cross(c).normalize();for(let h of[t,e,i,t,i,s])this.p.push(h[0],h[1],h[2]),this.n.push(l.x,l.y,l.z),this.c.push(o.r,o.g,o.b);return this}tri(t,e,i,s){let r=Is(s),o=new L(e[0]-t[0],e[1]-t[1],e[2]-t[2]),a=new L(i[0]-t[0],i[1]-t[1],i[2]-t[2]),c=o.cross(a).normalize();for(let l of[t,e,i])this.p.push(l[0],l[1],l[2]),this.n.push(c.x,c.y,c.z),this.c.push(r.r,r.g,r.b);return this}boxO(t,e,i,s,r,o,a,c=16777215,l=!1){let h=[e.x??e[0],e.y??e[1],e.z??e[2]],u=[i.x??i[0],i.y??i[1],i.z??i[2]],f=[s.x??s[0],s.y??s[1],s.z??s[2]],d=[t.x??t[0],t.y??t[1],t.z??t[2]],m=(A,R,D)=>[d[0]+h[0]*r*A+u[0]*o*R+f[0]*a*D,d[1]+h[1]*r*A+u[1]*o*R+f[1]*a*D,d[2]+h[2]*r*A+u[2]*o*R+f[2]*a*D],x=A=>c&&!c.isColor&&typeof c=="object"?Is(c[A]??c.side??c.all??16777215):Is(c),g=A=>[-A[0],-A[1],-A[2]],p=m(-1,-1,-1),y=m(1,-1,-1),b=m(1,1,-1),v=m(-1,1,-1),M=m(-1,-1,1),w=m(1,-1,1),_=m(1,1,1),S=m(-1,1,1),C=[["top",u,[v,S,_,b]],["px",h,[y,w,_,b]],["nx",g(h),[M,p,v,S]],["pz",f,[w,M,S,_]],["nz",g(f),[p,y,b,v]]];l||C.push(["bottom",g(u),[p,M,w,y]]);for(let[A,R,D]of C){let O=x(A);for(let I of[0,1,2,0,2,3])this.p.push(D[I][0],D[I][1],D[I][2]),this.n.push(R[0],R[1],R[2]),this.c.push(O.r,O.g,O.b)}return this}beam(t,e,i,s,r=16777215,o=null){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=Math.hypot(a[0],a[1],a[2]);if(c<1e-5)return this;a[0]/=c,a[1]/=c,a[2]/=c;let l=o?o.x??o[0]:0,h=o?o.y??o[1]:1,u=o?o.z??o[2]:0,f=[a[1]*u-a[2]*h,a[2]*l-a[0]*u,a[0]*h-a[1]*l],d=Math.hypot(f[0],f[1],f[2]);d<.001&&(l=1,h=0,u=0,f=[a[1]*u-a[2]*h,a[2]*l-a[0]*u,a[0]*h-a[1]*l],d=Math.hypot(f[0],f[1],f[2])),f=[f[0]/d,f[1]/d,f[2]/d];let m=[f[1]*a[2]-f[2]*a[1],f[2]*a[0]-f[0]*a[2],f[0]*a[1]-f[1]*a[0]];return this.boxO([(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2],f,m,a,i/2,s/2,c/2,r,!1)}append(t,e){if(!e)return this.p.push(...t.p),this.n.push(...t.n),this.c.push(...t.c),this;Oc.getNormalMatrix(e);for(let i=0;i<t.p.length;i+=3)Wi.set(t.p[i],t.p[i+1],t.p[i+2]).applyMatrix4(e),Xi.set(t.n[i],t.n[i+1],t.n[i+2]).applyMatrix3(Oc).normalize(),this.p.push(Wi.x,Wi.y,Wi.z),this.n.push(Xi.x,Xi.y,Xi.z);for(let i=0;i<t.c.length;i++)this.c.push(t.c[i]);return this}build(){let t=new Xe;return t.setAttribute("position",new De(new Float32Array(this.p),3)),t.setAttribute("normal",new De(new Float32Array(this.n),3)),t.setAttribute("color",new De(new Float32Array(this.c),3)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},dn={lit:new fn({vertexColors:!0}),litDouble:new fn({vertexColors:!0,side:Nn}),glow:new wn({vertexColors:!0}),glowDouble:new wn({vertexColors:!0,side:Nn})},fs={value:0},af=[dn.glow,dn.glowDouble];function hp(n,t){for(let e of af)e.color.setScalar(n),e.toneMapped===t&&(e.toneMapped=!t,e.needsUpdate=!0)}var up=1.435;function Kv(n,t){let e=t.length,i=Kn(n,1)*e-.5,s=Math.floor(i),r=i-s,o=t[Kn(s,e)],a=t[Kn(s+1,e)];return o+(a-o)*(r*r*(3-2*r))}function Jv(n,t=of){let e=t.R0;for(let[i,s,r]of t.terms)e+=s*Math.cos(i*n+r);return e+=t.wiggle.amp*Kv(n/J,t.windiness)*Math.cos(t.wiggle.k*n+t.wiggle.phase),e}function $v(n=sp){let t=n.slice(0,-1),e=t.length,i=t.map(o=>o[0]),s=t.map(o=>o[1]),r=[];for(let o=0;o<e;o++){let a=(o+e-1)%e,c=(o+1)%e,l=i[a]+(a>o?-1:0),h=i[c]+(c<o?1:0),u=s[o]-s[a],f=s[c]-s[o],d=(s[c]-s[a])/(h-l);u*f<=0&&(d=0),r.push(d)}return function(a){a=Kn(a,1);let c=0;for(let g=0;g<e;g++)i[g]<=a&&(c=g);let l=(c+1)%e,h=i[c],f=(l===0?i[0]+1:i[l])-h,d=(a-h)/f,m=d*d,x=m*d;return(2*x-3*m+1)*s[c]+(x-2*m+d)*f*r[c]+(-2*x+3*m)*s[l]+(x-m)*f*r[l]}}var fp=(n,t)=>n+2048<<12|t+2048,sa=class{constructor(t,e,i,s,r){this.cell=t,this.step=e,this.m=new Map;for(let o=0;o<r;o+=e){let a=fp(Math.floor(i[o]/t),Math.floor(s[o]/t)),c=this.m.get(a);c||this.m.set(a,c=[]),c.push(o)}}};function Un(){return{pos:new L,tan:new L,right:new L,up:new L,bank:0,curv:0,grade:0}}var Bc=class{constructor(t=of){this.P=t,this.build(),this.placeFeatures()}build(){let t=this.P,e=36e3,i=new Float64Array(e+1),s=new Float64Array(e+1),r=new Float64Array(e+1);for(let B=0;B<=e;B++){let V=B/e*J,K=Jv(V,t);i[B]=K*Math.cos(V),s[B]=K*Math.sin(V),B&&(r[B]=r[B-1]+Math.hypot(i[B]-i[B-1],s[B]-s[B-1]))}let o=r[e],a=Math.round(o/2),c=o/a;this.L=o,this.n=a,this.ds=c;let l=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a),f=0,d=$v();for(let B=0;B<a;B++){let V=B*c;for(;f<e-1&&r[f+1]<V;)f++;let K=(V-r[f])/Math.max(1e-9,r[f+1]-r[f]);l[B]=i[f]+(i[f+1]-i[f])*K,u[B]=s[f]+(s[f+1]-s[f])*K,h[B]=d(B/a)}this.px=l,this.py=h,this.pz=u;let m=new Float32Array(a),x=new Float32Array(a),g=new Float32Array(a),p=new Float32Array(a),y=new Float32Array(a);for(let B=0;B<a;B++){let V=(B+a-1)%a,K=(B+1)%a,tt=l[K]-l[V],yt=h[K]-h[V],Ut=u[K]-u[V],j=Math.hypot(tt,yt,Ut);m[B]=tt/j,x[B]=yt/j,g[B]=Ut/j;let xt=Math.hypot(tt,Ut);p[B]=tt/xt,y[B]=Ut/xt}let b=new Float32Array(a);for(let B=0;B<a;B++){let V=(B+a-2)%a,K=(B+2)%a,tt=p[K]-p[V],yt=y[K]-y[V];b[B]=(tt*-y[B]+yt*p[B])/(4*c)}let v=(B,V)=>{let K=new Float32Array(a);for(let tt=0;tt<a;tt++){let yt=0;for(let Ut=-V;Ut<=V;Ut++)yt+=B[(tt+Ut+a)%a];K[tt]=yt/(2*V+1)}return K};this.kappa=v(b,6);let M=v(this.kappa,10),w=new Float32Array(a),_=new Float32Array(a),S=new Float32Array(a),C=new Float32Array(a),A=new Float32Array(a),R=new Float32Array(a),D=new Float32Array(a);for(let B=0;B<a;B++){let V=Ot(M[B]*30,-.14,.14);D[B]=V;let K=-g[B],tt=m[B],yt=Math.hypot(K,tt);K/=yt,tt/=yt;let Ut=new L(K,0,tt).cross(new L(m[B],x[B],g[B])),j=Math.cos(V),xt=Math.sin(V);C[B]=Ut.x*j+K*xt,A[B]=Ut.y*j,R[B]=Ut.z*j+tt*xt,w[B]=K*j-Ut.x*xt,_[B]=-Ut.y*xt,S[B]=tt*j-Ut.z*xt}this.tx=m,this.ty=x,this.tz=g,this.rx=w,this.ry=_,this.rz=S,this.ux=C,this.uy=A,this.uz=R,this.bank=D,this.grids=[new sa(48,1,l,u,a),new sa(192,8,l,u,a),new sa(768,32,l,u,a)],this._best=-1,this._bd=1/0,this.zoneStart=[];let O=0;for(let B=0;B<8;B++)this.zoneStart.push(O*o),O+=rf[B];let I=1e9,H=-1e9,Y=1e9,k=-1e9;for(let B=0;B<a;B++)I=Math.min(I,l[B]),H=Math.max(H,l[B]),Y=Math.min(Y,u[B]),k=Math.max(k,u[B]);this.bounds={minX:I,maxX:H,minZ:Y,maxZ:k}}findStraight(t,e,i){let s=t,r=1/0,o=10;for(let a=-e;a<=e;a+=o){let c=t+a,l=0;for(let h=-i/2;h<=i/2;h+=8){let u=Kn(Math.round((c+h)/this.ds),this.n);l=Math.max(l,Math.abs(this.kappa[u])*1e3,Math.abs(this.ty[u])*8)}l+=Math.abs(a)*8e-4,l<r&&(r=l,s=c)}return s}placeFeatures(){let t=this.L;this.stations=Nc.stations.map((e,i)=>{let s=this.findStraight(e.u*t,360,200);return{...e,index:i,sc:s,len:118,s0:s-59,s1:s+59,stopS:s+40,name:mn[e.zone].name}}),this.bridges=Nc.bridges.map(e=>({...e,s0:e.u0*t,s1:e.u1*t,sc:(e.u0+e.u1)/2*t})),this.tunnels=Nc.tunnels.map(e=>({...e,s0:e.u0*t,s1:e.u1*t,sc:(e.u0+e.u1)/2*t}))}wrap(t){return Kn(t,this.L)}delta(t,e){let i=Kn(t-e,this.L);return i>this.L/2&&(i-=this.L),i}frameAt(t,e){let i=this.n,s=Kn(t,this.L)/this.ds,r=Math.floor(s),o=s-r;r>=i&&(r=i-1);let a=(r+1)%i;return e.pos.set(Kt(this.px[r],this.px[a],o),Kt(this.py[r],this.py[a],o),Kt(this.pz[r],this.pz[a],o)),e.tan.set(Kt(this.tx[r],this.tx[a],o),Kt(this.ty[r],this.ty[a],o),Kt(this.tz[r],this.tz[a],o)).normalize(),e.right.set(Kt(this.rx[r],this.rx[a],o),Kt(this.ry[r],this.ry[a],o),Kt(this.rz[r],this.rz[a],o)).normalize(),e.up.set(Kt(this.ux[r],this.ux[a],o),Kt(this.uy[r],this.uy[a],o),Kt(this.uz[r],this.uz[a],o)).normalize(),e.bank=Kt(this.bank[r],this.bank[a],o),e.curv=Kt(this.kappa[r],this.kappa[a],o),e.grade=e.tan.y/Math.max(1e-4,Math.hypot(e.tan.x,e.tan.z)),e}elevAt(t){let e=Kn(t,this.L)/this.ds,i=Math.floor(e)%this.n,s=(i+1)%this.n;return Kt(this.py[i],this.py[s],e-Math.floor(e))}_scan(t,e,i){let s=Math.floor(e/t.cell),r=Math.floor(i/t.cell),o=this.px,a=this.pz,c=-1,l=1/0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=t.m.get(fp(s+h,r+u));if(f)for(let d=0;d<f.length;d++){let m=f[d],x=o[m]-e,g=a[m]-i,p=x*x+g*g;p<l&&(l=p,c=m)}}this._best=c,this._bd=l}nearest(t,e,i){let s=this.n,r=this.px,o=this.pz,a=-1,c=1;if(this._scan(this.grids[0],t,e),this._best>=0&&this._bd<2304)a=this._best,c=1;else if(this._scan(this.grids[1],t,e),this._best>=0&&this._bd<36864)a=this._best,c=8;else if(this._scan(this.grids[2],t,e),this._best>=0)a=this._best,c=32;else{let g=1/0;for(let p=0;p<s;p+=32){let y=r[p]-t,b=o[p]-e,v=y*y+b*b;v<g&&(g=v,a=p)}c=32}let l=a,h=1/0;if(c>1)for(let g=-c;g<=c;g++){let p=(a+g+s)%s,y=r[p]-t,b=o[p]-e,v=y*y+b*b;v<h&&(h=v,l=p)}let u=1/0,f=0,d=0,m=0,x=0;for(let g=-1;g<=0;g++){let p=(l+g+s)%s,y=(p+1)%s,b=r[p],v=o[p],M=r[y]-b,w=o[y]-v,_=((t-b)*M+(e-v)*w)/(M*M+w*w);_=Ot(_,0,1);let S=b+M*_,C=v+w*_,A=(t-S)*(t-S)+(e-C)*(e-C);if(A<u){u=A,x=p,f=(p+_)*this.ds,d=Kt(this.py[p],this.py[y],_);let R=-w,D=M;m=((t-S)*R+(e-C)*D)/Math.hypot(R,D)}}return i.d=Math.sqrt(u),i.s=f,i.y=d,i.lat=m,i.i=x,i}zoneWeights(t,e){let i=this.L,s=(o,a)=>{let c=ip[o%8]*.5;return pt(-c,c,a)},r=0;for(let o=0;o<8;o++){let a=this.delta(t,this.zoneStart[o]),c=(o+1)%8,l=this.delta(t,this.zoneStart[c]),h=Math.max(0,s(o,a)-s(c,l));e[o]=h,r+=h}if(r<1e-6)e.fill(0),e[this.zoneAt(t)]=1;else for(let o=0;o<8;o++)e[o]/=r;return e}zoneAt(t){let e=Kn(t,this.L)/this.L,i=0;for(let s=0;s<8;s++)if(i+=rf[s],e<i)return s;return 7}bridgeInfo(t){for(let e of this.bridges){let i=e.style==="city"?260:e.style==="stone"?140:e.style==="steel"?50:40,s=this.delta(t,e.s0),r=this.delta(t,e.s1);if(s<0||r>0)continue;let o=pt(0,i,s)*pt(0,i,-r);return{b:e,m:o,a:this.delta(t,e.sc),a0:s,e:r}}return null}tunnelInfo(t){for(let e of this.tunnels){let i=this.delta(t,e.s0),s=this.delta(t,e.s1);if(i>-80&&s<80){let r=pt(-3,14,i)*(1-pt(-14,3,s));return{t:e,m:r,a:i,e:s}}}return null}stationMask(t){let e=0;for(let i of this.stations){let s=Math.abs(this.delta(t,i.sc));e=Math.max(e,1-pt(i.len/2,i.len/2+70,s))}return e}nextStation(t){let e=null,i=1/0;for(let s of this.stations){let r=Kn(s.stopS-t,this.L);r<i&&(i=r,e=s)}return{station:e,dist:i}}};var _e=96,Jn=32,$n=_e/Jn,re=n=>{let t=new it(n);return[t.r,t.g,t.b]},Ne=(n,t,e,i)=>(n[0]=t[0]+(e[0]-t[0])*i,n[1]=t[1]+(e[1]-t[1])*i,n[2]=t[2]+(e[2]-t[2])*i,n),oe={grassA:re(5217596),grassB:re(3899699),meadow:re(7517772),needle:re(3962675),dirt:re(8216640),gravel:re(9275259),rock:re(8093046),mud:re(5917240),autumnA:re(10259502),autumnB:re(12088366),autumnLitter:re(13194538),autumnGrass:re(8363066),autumnRock:re(9075304),snowA:re(15988991),snowB:re(13886199),snowRock:re(6910090),snowDirty:re(14542319),ice:re(11458802),sand:re(15254402),band:[re(13198138),re(14715468),re(11028524),re(15778426),re(13792330),re(12081716),re(15311710)],canyonFloor:re(9654319),beachSand:re(15916192),wetSand:re(13810048),deepSea:re(1470870),shallowSea:re(8378064),jungle:re(3116874),dune:re(9228400),coastRock:re(9079438),candy:[re(16752331),re(10217471),re(12185768),re(16770447),re(13805823),re(16759183)],cream:re(16773596),asphalt:re(3684944),line:re(6975382),dash:re(13218378),park:re(2783836),concrete:re(5264238),moss:re(3822146),moss2:re(5262960),path:re(5983041),hollowRock:re(6975608)},kc=[0,0,0];var Gc=class{constructor(t){this.track=t,this.info={d:0,s:0,y:0,lat:0,i:0},this.w=new Float32Array(8),this.last={h:0,d:0,s:0,ty:0,lat:0,flat:0,bridge:0,tunnel:0,dome:0,domeId:0,river:0},this._dome={h:0,id:0};for(let e of t.bridges)e.water&&(e.waterY=t.elevAt(e.sc)-e.depth+3.6)}zoneHeight(t,e,i,s,r,o,a){let c=Fe(e*.045+11.3,i*.045-4.1);switch(t){case 0:{let l=qi(e*.0029,i*.0029,4)*.5+.5,h=52*Math.pow(l,1.45)*pt(12,115,s);return o+h+1.9*c*pt(5,26,s)}case 1:{let l=qi(e*.0034+40,i*.0034,4)*.5+.5,h=zc(e*.0042+9,i*.0042,3),u=62*Math.pow(l,1.3)*pt(10,95,s)+34*h*pt(30,150,s);return o+u+2.4*c*pt(5,26,s)}case 2:{let l=zc(e*.0021+7,i*.0021+3,5),h=250*Math.pow(l,1.8)*pt(14,150,s);return o+h+3.2*c*pt(4,30,s)+12*qi(e*.01,i*.01,2)*pt(20,110,s)}case 3:{let l=qi(e*.0033+5,i*.0033+17,3)*.5+.5,h=Ot(l*5.2-.3,0,5),u=Math.floor(h),f=h-u,m=108*((u+pt(.5,.88,f))/5)*pt(13,62,s);return o+m+2.4*c*pt(6,30,s)}case 4:{let l=Fe(a*.0042,3.3)*14,h=r+l,u=o-.6,f;if(h>=0)f=u-(u-(Ye-.9))*pt(3,56,h)-20*pt(90,340,h),f+=.9*c*pt(60,120,h);else{let d=qi(e*.0055+70,i*.0055,3)*.5+.5;f=u+(3+40*Math.pow(d,1.5))*pt(14,105,-h)+1.4*c*pt(5,30,-h),f=Math.max(f,Ye+.35)}return f}case 5:{let l=this.candyDomes(e,i),h=l.h*pt(9,70,s);return this._dome.h=l.h,this._dome.id=l.id,o-.4+h+.9*c*pt(5,24,s)}case 6:{let l=26*pt(380,1100,s)*(qi(e*.004,i*.004,3)*.5+.6);return o-15.2+l+.3*c}case 7:{let l=qi(e*.0037+90,i*.0037+20,4)*.5+.5,h=zc(e*.0055,i*.0055+40,3),u=40*Math.pow(l,1.5)*pt(10,100,s)+26*Math.pow(h,2.4)*pt(40,190,s);return o+u+3*c*pt(5,28,s)}}return o}candyDomes(t,e){let s=Math.floor(t/120),r=Math.floor(e/120),o=0,a=0;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=s+c,u=r+l,f=Be(h,u*7+1),d=Be(h*13+5,u),m=Be(h+71,u*3+9),x=Be(h*5+2,u*11+8),g=(h+.2+.6*f)*120,p=(u+.2+.6*d)*120,y=36+m*46,b=t-g,v=e-p,M=(b*b+v*v)/(y*y);if(M<1){let w=(20+x*52)*Math.pow(1-M,.62);w>o&&(o=w,a=h*31+u*17&65535)}}return{h:o,id:a}}height(t,e){let i=this.track,s=this.info,r=this.w,o=this.last;i.nearest(t,e,s);let a=s.d,c=s.s,l=s.y,h=s.lat;i.zoneWeights(c,r);let u=0,f=0,d=0;for(let S=0;S<8;S++){let C=r[S];C>.003&&(u+=C*this.zoneHeight(S,t,e,a,h,l,c),S===5&&(f=this._dome.h,d=this._dome.id))}let m=0,x=i.bridgeInfo(c),g=0;if(x){let S=x.b;if(m=x.m,S.style==="sea"){let C=Ye-3.8-9*pt(0,140,a)+.7*Fe(t*.03,e*.03);u=Kt(u,C,x.m)}else if(S.depth>0&&S.style!=="city"){let C=(S.s1-S.s0)/2,A=1-pt(C*(S.style==="steel"?.62:.4),C*1.02,Math.abs(x.a)),R=1-pt(S.style==="steel"?150:90,S.style==="steel"?420:240,a);u-=S.depth*A*R*(S.style==="steel",1),g=A*R}}let p=0,y=0,b=i.tunnelInfo(c);if(b){let S=b.t.s1-b.t.s0,C=pt(-58,-8,b.a)*(1-pt(8,58,b.e));if(C>.001){let A=Ot(b.a/S,0,1),R=Math.sin(A*Math.PI),D=1-pt(14,120,a),O=(12+24*R*(b.t.style==="ice"?1.3:.7))*C*D;u=Math.max(u,l+O)}y=pt(-1.5,1.5,b.a)*(1-pt(-1.5,1.5,b.e)),p=C}let v=i.stationMask(c),M=12+26*v,w=(1-pt(4.6,M,a))*(1-m)*(1-y),_=Kt(u,l-.62-0*v,w);return o.h=_,o.d=a,o.s=c,o.ty=l,o.lat=h,o.flat=w,o.bridge=m,o.tunnel=p,o.dome=f,o.domeId=d,o.river=g,_}heightAt(t,e){return this.height(t,e)}colorFor(t,e,i,s,r){let o=this.w,a=this.last,c=Fe(t*.021+3.1,e*.021+8.2),l=Fe(t*.07-9.4,e*.07+1.7),h=0,u=0,f=0,d=0;for(let x=0;x<8;x++){let g=o[x];g<.003||(this.zoneColor(x,t,e,i,s,a,c,l,kc),h+=kc[0]*g,u+=kc[1]*g,f+=kc[2]*g,d+=g)}h/=d,u/=d,f/=d;let m=(1-pt(3.2,6.5,a.d))*(1-a.bridge);m>.01&&(h=Kt(h,oe.gravel[0],m*.8),u=Kt(u,oe.gravel[1],m*.8),f=Kt(f,oe.gravel[2],m*.8)),r[0]=h,r[1]=u,r[2]=f}zoneColor(t,e,i,s,r,o,a,c,l){let h=pt(.5,.85,r);switch(t){case 0:{Ne(l,oe.grassB,oe.grassA,a*.5+.5),Ne(l,l,oe.needle,pt(0,.7,c)*.5*pt(8,30,o.d)),Ne(l,l,oe.meadow,pt(.35,.7,a)*.7),Ne(l,l,oe.dirt,pt(.45,.8,c)*.5),Ne(l,l,oe.rock,h),o.river>.01&&s<o.ty-8&&Ne(l,l,oe.mud,.6*o.river);break}case 1:{Ne(l,oe.autumnA,oe.autumnB,a*.5+.5),Ne(l,l,oe.autumnLitter,pt(.1,.7,c)*.5),Ne(l,l,oe.autumnGrass,pt(.45,.8,-a)*.55),Ne(l,l,oe.autumnRock,h);break}case 2:{Ne(l,oe.snowA,oe.snowB,Ot(a*.5+.5,0,1)*.8),Ne(l,l,oe.snowDirty,(1-pt(4,16,o.d))*.8),Ne(l,l,oe.snowRock,pt(.62,1,r));break}case 3:{let u=(s+a*2)*.32,f=Math.floor(u),d=u-f,m=oe.band[(f%7+7)%7],x=oe.band[((f+1)%7+7)%7];Ne(l,m,x,pt(.8,1,d)*.6),Ne(l,l,oe.sand,(1-pt(.18,.5,r))*.82),o.river>.01&&Ne(l,l,oe.canyonFloor,o.river*.45*(1-pt(.3,.7,r))),Ne(l,l,oe.dirt,pt(.5,.9,c)*.2);break}case 4:{let u=Ye-s;if(u>0)Ne(l,oe.beachSand,oe.shallowSea,pt(0,1.4,u)),Ne(l,l,oe.deepSea,pt(1.2,9,u));else{let f=-u;Ne(l,oe.wetSand,oe.beachSand,pt(0,.8,f)),(o.lat<-10||f>3.5)&&(Ne(l,l,oe.dune,pt(2.5,5,f)*.9),Ne(l,l,oe.jungle,pt(14,40,-o.lat)*(.5+.5*a))),Ne(l,l,oe.coastRock,h)}break}case 5:{let u=oe.candy[(o.domeId%6+6)%6],f=o.dome;Ne(l,oe.cream,u,pt(.5,6,f)),Ne(l,l,oe.candy[((o.domeId>>3)%6+6)%6],pt(.1,.8,a)*.25*pt(3,14,f)),Ne(l,l,oe.cream,(1-pt(6,22,o.d))*.5);break}case 6:{let u=(e%96+96)%96,f=(i%96+96)%96;Ne(l,oe.asphalt,oe.concrete,pt(-.2,.6,a)*.5),Math.min(u<7?1:0,1)+Math.min(f<7?1:0,1)>0?(Ne(l,oe.asphalt,oe.line,.25),(u>3.2&&u<3.8||f>3.2&&f<3.8)&&Ne(l,l,oe.dash,.9)):Be(Math.floor(e/96),Math.floor(i/96))<.14?Ne(l,oe.park,oe.moss,a*.5+.3):Ne(l,oe.concrete,oe.asphalt,.45+c*.2);break}case 7:{Ne(l,oe.moss,oe.moss2,a*.5+.5),Ne(l,l,oe.path,pt(.4,.8,c)*.5),Ne(l,l,oe.hollowRock,h);break}}return l}},lf=new fn({vertexColors:!0,flatShading:!0});lf.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vWP;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      float vn(vec2 p){
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float tn(vec2 p){ return vn(p * 0.6) * 0.5 + vn(p * 1.7 + 11.0) * 0.3 + vn(p * 0.17 + 5.0) * 0.2; }`).replace("#include <color_fragment>",`#include <color_fragment>
      float tDist = length(vViewPosition);
      float nf = 1.0 - smoothstep(50.0, 190.0, tDist);
      float tnv = tn(vWP);
      diffuseColor.rgb *= 1.0 + (tnv - 0.5) * 0.46 * nf;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        // a little micro relief so big flat triangles still catch the light unevenly
        vec2 e = vec2(0.4, 0.0);
        float gx = tn(vWP + e.xy) - tn(vWP - e.xy);
        float gz = tn(vWP + e.yx) - tn(vWP - e.yx);
        vec3 bump = (viewMatrix * vec4(-gx, 0.0, -gz, 0.0)).xyz * (1.1 * nf);
        normal = normalize(normal + bump);
      }`)};var Qv=`
#include <fog_pars_vertex>
attribute float depth;
varying float vDepth;
varying vec3 vWorld;
uniform float uTime;
void main() {
  vDepth = depth;
  vec3 p = position;
  p.y += sin(p.x * 0.35 + uTime * 1.3) * 0.06 + sin(p.z * 0.27 - uTime * 1.1) * 0.06;
  vWorld = p;
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,jv=`
#include <fog_pars_fragment>
uniform float uTime;
uniform float uDetail;
uniform float uHdr;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
varying float vDepth;
varying vec3 vWorld;

float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
float vn(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Slope (dh/dx, dh/dz) of a few travelling swells. Amplitude times wavenumber is folded into the weights.
vec2 swell(vec2 p, float t) {
  p += vec2(sin(p.y * 0.23 + t * 0.21), cos(p.x * 0.19 - t * 0.17)) * 1.4; // domain warp: the pattern never reads as tiled
  vec2 d1 = vec2(0.80, 0.60), d2 = vec2(-0.50, 0.87), d3 = vec2(0.20, -0.98);
  return d1 * cos(dot(p, d1) * 0.55 + t * 0.90) * 0.040
       + d2 * cos(dot(p, d2) * 0.93 + t * 1.20) * 0.050
       + d3 * cos(dot(p, d3) * 1.70 + t * 1.50) * 0.055;
}
// small fast wrinkles that break the sun's reflection into glitter
vec2 wrinkles(vec2 p, float t) {
  vec2 d4 = vec2(-0.93, -0.37), d5 = vec2(0.37, 0.93), d6 = vec2(0.71, -0.71);
  return d4 * cos(dot(p, d4) * 3.1 + t * 2.1) * 0.050
       + d5 * cos(dot(p, d5) * 4.7 - t * 2.6) * 0.050
       + d6 * cos(dot(p, d6) * 7.3 + t * 3.4) * 0.045;
}
// bright webbing of light on the lake bed
float caustic(vec2 p, float t) {
  vec2 q = p * 0.85;
  float a = 1.0 - abs(sin(q.x * 1.2 + sin(q.y * 0.9 + t * 0.7) * 1.5 + t * 0.35));
  float b = 1.0 - abs(sin(q.y * 1.4 + sin(q.x * 0.8 - t * 0.6) * 1.5 - t * 0.30));
  return pow(max(a, b), 9.0);
}

void main() {
  vec3 toFrag = vWorld - cameraPosition;
  float dist = length(toFrag);
  vec3 vdir = toFrag / dist;
  float t = uTime;
  bool rich = uDetail > 0.5;

  // surface normal: broad swells, plus fast wrinkles up close; flattens with distance so it doesn't shimmer
  vec2 s = swell(vWorld.xz, t);
  if (rich) s += wrinkles(vWorld.xz, t) * (1.0 - smoothstep(40.0, 150.0, dist));
  s *= 1.0 - 0.6 * smoothstep(80.0, 260.0, dist);
  vec3 n = normalize(vec3(-s.x, 1.0, -s.y));

  // body colour: shallow to deep, with light webbing in the shallows
  float depthT = 1.0 - exp(-max(vDepth, 0.0) * 0.5);
  vec3 body = mix(uShallow, uDeep, depthT);
  if (rich) {
    float cz = smoothstep(0.05, 0.6, vDepth) * (1.0 - smoothstep(0.9, 2.4, vDepth)) * (1.0 - smoothstep(20.0, 60.0, dist));
    body += (uShallow * 0.5 + uSunColor * 0.1) * caustic(vWorld.xz * 1.7, t) * cz * 0.45;
  }

  // mirror the sky: fresnel decides how much of it shows
  float cosT = clamp(dot(-vdir, n), 0.0, 1.0);
  float F = clamp(0.05 + 0.95 * pow(1.0 - cosT, 4.0), 0.0, 1.0);
  vec3 rd = reflect(vdir, n);
  rd.y = abs(rd.y);
  vec3 sky = mix(uHorizon, uZenith, pow(clamp(rd.y, 0.0, 1.0), 0.5));
  float sd = max(dot(rd, uSunDir), 0.0);
  sky += uSunColor * pow(sd, 14.0) * 0.28;
  vec3 col = mix(body, sky, F * 0.88);

  // the sun's glitter
  vec3 hv = normalize(uSunDir - vdir);
  float glit = pow(max(dot(n, hv), 0.0), rich ? 260.0 : 140.0);
  col += uSunColor * glit * 1.4 * (1.0 - uHdr);

  // foam: a solid lip at the shore plus bands that wander in and out
  float fn = vn(vWorld.xz * 0.8 + vec2(t * 0.1, -t * 0.07));
  float lip = smoothstep(0.26 + fn * 0.14, 0.0, vDepth);
  float bands = smoothstep(0.35, 0.95, sin(vDepth * 7.0 - t * 1.5 + fn * 6.0) * 0.5 + 0.5) * smoothstep(1.3, 0.2, vDepth);
  float foam = clamp(max(lip, bands * 0.7), 0.0, 1.0) * (0.55 + 0.45 * fn);
  float foamLight = clamp(dot(uShallow, vec3(0.3, 0.55, 0.15)) * 2.4 + 0.15, 0.0, 1.0);
  col = mix(col, mix(uShallow, vec3(1.0), 0.6) * foamLight, foam * 0.62);

  float alpha = clamp(smoothstep(-0.05, 0.35, vDepth) * (0.62 + depthT * 0.3) + F * 0.22, 0.0, 0.94);
  alpha = max(alpha, foam * 0.55 * smoothstep(-0.05, 0.2, vDepth));
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += uSunColor * glit * 2.0 * uHdr * (1.0 - foam);
  #include <fog_fragment>
}`;function dp(){let n=new ln({uniforms:Ac.merge([It.fog,{uTime:{value:0},uShallow:{value:new it(5820628)},uDeep:{value:new it(745364)},uHorizon:{value:new it(12574975)},uZenith:{value:new it(5939432)},uDetail:{value:1},uSunDir:{value:new L(.4,.6,.3).normalize()},uSunColor:{value:new it(16773328)}}]),vertexShader:Qv,fragmentShader:jv,transparent:!0,depthWrite:!1,fog:!0});return n.uniforms.uHdr=fs,n}var Hc=[0,0,0];function pp(n,t,e){let i=t*_e,s=e*_e,r=Jn+1,o=Jn+3,a=new Float32Array(o*o),c=new Float32Array(o*o*8),l=new Float32Array(o*o*10),h=n.last;for(let b=0;b<o;b++)for(let v=0;v<o;v++){let M=b*o+v;a[M]=n.height(i+(v-1)*$n,s+(b-1)*$n);for(let _=0;_<8;_++)c[M*8+_]=n.w[_];let w=M*10;l[w]=h.d,l[w+1]=h.s,l[w+2]=h.ty,l[w+3]=h.lat,l[w+4]=h.flat,l[w+5]=h.bridge,l[w+6]=h.dome,l[w+7]=h.domeId,l[w+8]=h.river,l[w+9]=h.tunnel}let u=new Float32Array(r*r*3),f=new Float32Array(r*r*3),d=new Float32Array(r*r*3),m=1e9,x=-1e9;for(let b=0;b<r;b++)for(let v=0;v<r;v++){let M=b*r+v,w=(b+1)*o+(v+1),_=a[w],S=i+v*$n,C=s+b*$n;u[M*3]=S,u[M*3+1]=_,u[M*3+2]=C;let A=a[(b+1)*o+v]-a[(b+1)*o+v+2],R=a[b*o+v+1]-a[(b+2)*o+v+1],D=1/(2*$n),O=A*D,I=R*D,H=Math.hypot(O,I),Y=Math.hypot(O,1,I);f[M*3]=O/Y,f[M*3+1]=1/Y,f[M*3+2]=I/Y,m=Math.min(m,_),x=Math.max(x,_);for(let K=0;K<8;K++)n.w[K]=c[w*8+K];let k=w*10;h.d=l[k],h.s=l[k+1],h.ty=l[k+2],h.lat=l[k+3],h.flat=l[k+4],h.bridge=l[k+5],h.dome=l[k+6],h.domeId=l[k+7],h.river=l[k+8],h.tunnel=l[k+9],n.colorFor(S,C,_,H,Hc);let B=((a[w-1]+a[w+1]+a[w-o]+a[w+o])*.25-_)/$n,V=1-Ot(B*.4,-.05,.24);d[M*3]=Hc[0]*V,d[M*3+1]=Hc[1]*V,d[M*3+2]=Hc[2]*V}let g=new Uint32Array(Jn*Jn*6),p=0;for(let b=0;b<Jn;b++)for(let v=0;v<Jn;v++){let M=b*r+v,w=M+1,_=M+r,S=_+1;(v+b&1)===0?(g[p++]=M,g[p++]=_,g[p++]=w,g[p++]=w,g[p++]=_,g[p++]=S):(g[p++]=M,g[p++]=_,g[p++]=S,g[p++]=M,g[p++]=S,g[p++]=w)}let y=new Xe;return y.setAttribute("position",new De(u,3)),y.setAttribute("normal",new De(f,3)),y.setAttribute("color",new De(d,3)),y.setIndex(new De(g,1)),y.boundingSphere=new mi(new L(i+_e/2,(m+x)/2,s+_e/2),Math.hypot(_e/2,_e/2,(x-m)/2)+2),y.boundingBox=new bi(new L(i,m,s),new L(i+_e,x,s+_e)),{geometry:y,minH:m,maxH:x,heights:a,EW:c,EX:l,x0:i,z0:s,cx:t,cz:e}}function mp(n,t,e){let i=Jn+3,s=(t-n.x0)/$n+1,r=(e-n.z0)/$n+1,o=Ot(Math.floor(s),0,i-2),a=Ot(Math.floor(r),0,i-2),c=s-o,l=r-a,h=n.heights,u=h[a*i+o],f=h[a*i+o+1],d=h[(a+1)*i+o],m=h[(a+1)*i+o+1];return Kt(Kt(u,f,c),Kt(d,m,c),l)}function gp(n,t){let e=Jn+3,i=Jn+1,s=new Float32Array(i*i*3),r=new Float32Array(i*i),o=!1;for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=l*i+h,f=n.heights[(l+1)*e+(h+1)];s[u*3]=n.x0+h*$n,s[u*3+1]=t,s[u*3+2]=n.z0+l*$n,r[u]=t-f,r[u]>.02&&(o=!0)}if(!o)return null;let a=[];for(let l=0;l<Jn;l++)for(let h=0;h<Jn;h++){let u=l*i+h,f=u+1,d=u+i,m=d+1;r[u]<-.3&&r[f]<-.3&&r[d]<-.3&&r[m]<-.3||a.push(u,d,f,f,d,m)}if(!a.length)return null;let c=new Xe;return c.setAttribute("position",new De(s,3)),c.setAttribute("depth",new De(r,1)),c.setIndex(a),c.boundingSphere=new mi(new L(n.x0+_e/2,t,n.z0+_e/2),_e*.75),c}var Vc=Math.PI/180,tb=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`,eb=`
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uStars;
uniform float uAurora;
uniform float uTime;
uniform float uDark;
uniform float uHdr;
varying vec3 vDir;

float h11(float n) { return fract(sin(n) * 43758.5453123); }
float h31(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
vec3 h33(vec3 p) {
  return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453);
}
float n1(float x) { float i = floor(x); float f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h11(i), h11(i + 1.0), f); }

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;
  float t = pow(clamp(h, 0.0, 1.0), 0.5);
  vec3 col = mix(uHorizon, uTop, t);
  // slight band of lighter haze right at the horizon
  col = mix(col, uHorizon, smoothstep(0.0, -0.08, h));
  col = mix(col, uHorizon * 0.9, smoothstep(-0.08, -0.5, h) * 0.5);

  float sd = max(dot(dir, uSunDir), 0.0);
  float disc = smoothstep(0.99935, 0.99965, sd);
  col += uSunColor * (pow(sd, 36.0) * 0.32 + pow(sd, 6.0) * 0.14);
  col = mix(col, uSunColor * 1.6, disc * step(-0.02, h));

  // stars
  if (uStars > 0.01 && h > -0.05) {
    vec3 p = dir * 140.0;
    vec3 ip = floor(p);
    vec3 fp = fract(p) - 0.5;
    float r = h31(ip);
    if (r > 0.965) {
      vec3 o = (h33(ip) - 0.5) * 0.55;
      float d = length(fp - o);
      float tw = 0.65 + 0.35 * sin(uTime * (1.5 + r * 6.0) + r * 100.0);
      float s = smoothstep(0.09, 0.0, d) * tw * (0.5 + 1.2 * (r - 0.965) * 28.0);
      col += vec3(0.85, 0.9, 1.0) * s * uStars * smoothstep(0.0, 0.25, h);
    }
  }

  // aurora curtains
  if (uAurora > 0.01) {
    float az = atan(dir.x, dir.z);
    float wob = n1(az * 3.0 + uTime * 0.25) * 2.0 + n1(az * 7.0 - uTime * 0.4) * 1.0;
    float base = 0.17 + 0.07 * sin(az * 2.0 + uTime * 0.2);
    float band = smoothstep(base, base + 0.12, h) * smoothstep(0.78 + 0.06 * wob * 0.5, 0.3, h);
    float rays = pow(abs(sin(az * 30.0 + wob * 3.0 + uTime * 0.5)), 2.5);
    float sweep = 0.55 + 0.45 * sin(az * 1.3 + uTime * 0.15 + wob);
    vec3 ac = mix(vec3(0.15, 1.0, 0.55), vec3(0.65, 0.3, 1.0), smoothstep(0.32, 0.75, h + 0.05 * wob));
    col += ac * band * (0.25 + 0.75 * rays) * sweep * uAurora * 0.75;
  }
  col *= 1.0 - uDark;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // sun disc and its core glow go past 1.0 when the bloom is on
  gl_FragColor.rgb += uSunColor * (disc * 1.6 + pow(sd, 120.0) * 0.8) * step(-0.02, h) * uHdr * (1.0 - uDark);
}`,nb=`
varying vec3 vN;
varying vec3 vW;
varying float vK;
void main() {
  mat4 im = instanceMatrix;
  vec3 sc = vec3(length(im[0].xyz), length(im[1].xyz), length(im[2].xyz));
  vec4 wp = modelMatrix * im * vec4(position, 1.0);
  vN = normalize(mat3(modelMatrix) * (mat3(im) * (normal / (sc * sc))));
  vW = wp.xyz;
  vK = color.g;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,ib=`
uniform vec3 uCloud;
uniform vec3 uShade;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uHaze;
uniform float uOpacity;
uniform float uHdr;
varying vec3 vN;
varying vec3 vW;
varying float vK;
void main() {
  vec3 n = normalize(vN);
  vec3 toFrag = vW - cameraPosition;
  float dist = length(toFrag);
  vec3 v = toFrag / dist;
  float lit = smoothstep(-1.0, 0.85, dot(n, uSunDir));
  vec3 col = mix(uShade, uCloud + uSunColor * 0.18, lit);
  col *= mix(0.78, 1.0, smoothstep(0.62, 1.0, vK));
  float facing = abs(dot(n, v));
  float rim = pow(1.0 - facing, 2.5) * pow(max(dot(v, uSunDir), 0.0), 4.0);
  col += uSunColor * rim * 0.6;
  col = mix(col, uHaze, smoothstep(500.0, 2400.0, dist) * 0.75);
  float alpha = uOpacity * mix(0.7, 1.0, smoothstep(0.05, 0.5, facing));
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += uSunColor * rim * 0.9 * uHdr;
}`,cf=class{constructor(){this.skyTop=new it,this.horizon=new it,this.fog=new it,this.sunColor=new it,this.hemiSky=new it,this.hemiGround=new it,this.cloud=new it,this.fogNear=30,this.fogFar=450,this.sun=3,this.el=30,this.az=100,this.hemi=1,this.stars=0,this.aurora=0,this.cloudAmount=.5,this.exposure=1,this.lamp=0,this.bloom=.5,this.sat=1.05,this.contrast=.1,this.vig=.2,this.sunDir=new L(0,1,0)}},hf=new it,xp=mn.map(n=>{let t=n.atmo;return{skyTop:new it(t.skyTop),horizon:new it(t.horizon),fog:new it(t.fog),sunColor:new it(t.sunColor),hemiSky:new it(t.hemiSky),hemiGround:new it(t.hemiGround),cloud:new it(t.cloud),a:t}});function sb(n,t){let e=["skyTop","horizon","fog","sunColor","hemiSky","hemiGround","cloud"];for(let l of e)t[l].setRGB(0,0,0);let i=["fogNear","fogFar","sun","hemi","stars","aurora","cloudAmount","exposure","lamp","bloom","sat","contrast","vig"];for(let l of i)t[l]=0;let s=0;for(let l=1;l<8;l++)n[l]>n[s]&&(s=l);let r=xp[s].a.az,o=0,a=0;for(let l=0;l<8;l++){let h=n[l];if(h<.001)continue;let u=xp[l];for(let d of e)t[d].r+=u[d].r*h,t[d].g+=u[d].g*h,t[d].b+=u[d].b*h;for(let d of i)t[d]+=u.a[d]*h;let f=u.a.az;for(;f-r>180;)f-=360;for(;f-r<-180;)f+=360;a+=f*h,o+=u.a.el*h}t.az=a,t.el=o;let c=Math.cos(o*Vc);return t.sunDir.set(Math.sin(a*Vc)*c,Math.sin(o*Vc),-Math.cos(a*Vc)*c).normalize(),t}function rb(){let n=Ae(77),t=new $,e=6;for(let i=0;i<e;i++){let s=(i-(e-1)/2)*.55+(n()-.5)*.3,r=.55+n()*.45-Math.abs(s)*.25,o=r*.25+(n()-.5)*.1;t.add(new Je(r,1),G(s,o,(n()-.5)*.5,0,n()*6,0,1.15,.62,1),a=>{let c=pt(-.2,.7,a.y);return hf.setRGB(Kt(.62,1,c),Kt(.66,1,c),Kt(.78,1,c))})}return t.build()}var Wc=class{constructor(t){this.scene=t,this.state=new cf,this.time=0,this.uniforms={uTop:{value:new it},uHorizon:{value:new it},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new it},uStars:{value:0},uAurora:{value:0},uTime:{value:0},uDark:{value:0},uHdr:fs};let e=new ln({uniforms:this.uniforms,vertexShader:tb,fragmentShader:eb,side:On,depthWrite:!1,depthTest:!1,fog:!1});this.dome=new he(new sn(1800,40,20),e),this.dome.frustumCulled=!1,this.dome.renderOrder=-100,t.add(this.dome),this.hemi=new zo(16777215,6710886,1),t.add(this.hemi),this.sun=new Go(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let i=this.sun.shadow.camera;this.shadowExtent=62,i.left=-this.shadowExtent,i.right=this.shadowExtent,i.top=this.shadowExtent,i.bottom=-this.shadowExtent,i.near=5,i.far=420,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun,this.sun.target),t.fog=new bo(13493494,30,460),t.background=null,this.cloudCount=34;let s=new ln({uniforms:{uCloud:{value:new it(1,1,1)},uShade:{value:new it(.6,.65,.8)},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new it(1,1,1)},uHaze:{value:new it(.8,.9,1)},uOpacity:{value:.96},uHdr:fs},vertexShader:nb,fragmentShader:ib,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1});this.cloudMat=s,this.clouds=new Mi(rb(),s,this.cloudCount),this.clouds.frustumCulled=!1,this.clouds.renderOrder=-50;let r=Ae(5150);this.cloudData=[];for(let o=0;o<this.cloudCount;o++)this.cloudData.push({x:(r()-.5)*3200,z:(r()-.5)*3200,y:170+r()*170,s:55+r()*80,r:r()*J,thr:o/this.cloudCount});t.add(this.clouds),this._m=new $t,this._q=new nn,this._p=new L,this._sv=new L,this._up=new L(0,1,0),this._xl=new L,this._yl=new L,this._c=new L,this.darkness=0}setShadowQuality(t,e){this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.shadowExtent=e;let i=this.sun.shadow.camera;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.updateProjectionMatrix()}update(t,e,i,s,r,o){this.time+=t;let a=this.state;sb(i,a);let c=s,l=this.uniforms;l.uTop.value.copy(a.skyTop),l.uHorizon.value.copy(a.horizon),l.uSunDir.value.copy(a.sunDir),l.uSunColor.value.copy(a.sunColor),l.uStars.value=a.stars,l.uAurora.value=a.aurora,l.uTime.value=this.time,l.uDark.value=c*.85,this.dome.position.copy(e.position);let h=this.scene.fog;hf.copy(a.fog),h.color.copy(hf).lerp(new it(460813),c),h.near=Kt(a.fogNear,4,c),h.far=Kt(a.fogFar,230,c),this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemi*Kt(1,.3,c),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sun*(1-c),this.sun.castShadow=c<.98;let u=a.sunDir;this._xl.crossVectors(this._up,u).normalize(),this._yl.crossVectors(u,this._xl).normalize();let f=this.shadowExtent*2/this.sun.shadow.mapSize.x,d=Math.round(r.dot(this._xl)/f)*f,m=Math.round(r.dot(this._yl)/f)*f,x=r.dot(u);this._c.copy(this._xl).multiplyScalar(d).addScaledVector(this._yl,m).addScaledVector(u,x),this.sun.target.position.copy(this._c),this.sun.position.copy(this._c).addScaledVector(u,230),this.sun.target.updateMatrixWorld(),o.toneMappingExposure=a.exposure;let g=this.clouds,p=e.position,y=this.time*3.5;for(let v=0;v<this.cloudCount;v++){let M=this.cloudData[v],w=M.x+y-p.x,_=M.z+y*.3-p.z;w=((w+1600)%3200+3200)%3200-1600,_=((_+1600)%3200+3200)%3200-1600;let S=pt(M.thr,M.thr+.12,a.cloudAmount),C=M.s*S;this._p.set(p.x+w,Math.max(M.y,p.y+110),p.z+_),this._q.setFromAxisAngle(this._up,M.r),this._sv.set(C*1.5,C*.7,C),this._m.compose(this._p,this._q,this._sv),g.setMatrixAt(v,this._m)}g.instanceMatrix.needsUpdate=!0;let b=this.cloudMat.uniforms;b.uCloud.value.copy(a.cloud).lerp(a.fog,.08),b.uShade.value.copy(a.cloud).lerp(a.skyTop,.3).multiplyScalar(.8),b.uSunDir.value.copy(a.sunDir),b.uSunColor.value.copy(a.sunColor),b.uHaze.value.copy(a.fog).lerp(a.horizon,.5)}};var uf=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,ob=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uFirst;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;

vec3 pre(vec3 c) {
  if (uFirst < 0.5) return c;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-5);
  float k = max(soft, br - uThreshold) / max(br, 1e-5);
  return c * max(k, 0.0);
}
vec3 tap(vec2 o) { return pre(texture2D(tSrc, vUv + o * uTexel).rgb); }
float lum(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

void main() {
  vec3 a = tap(vec2(-2.0, 2.0)), b = tap(vec2(0.0, 2.0)), c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0)), e = tap(vec2(0.0, 0.0)), f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0)), h = tap(vec2(0.0, -2.0)), i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0)), k = tap(vec2(1.0, 1.0)), l = tap(vec2(-1.0, -1.0)), m = tap(vec2(1.0, -1.0));
  vec3 g0 = (a + b + d + e) * 0.25;
  vec3 g1 = (b + c + e + f) * 0.25;
  vec3 g2 = (d + e + g + h) * 0.25;
  vec3 g3 = (e + f + h + i) * 0.25;
  vec3 g4 = (j + k + l + m) * 0.25;
  vec3 col;
  if (uFirst > 0.5) {
    float w0 = 0.125 / (1.0 + lum(g0)), w1 = 0.125 / (1.0 + lum(g1)), w2 = 0.125 / (1.0 + lum(g2));
    float w3 = 0.125 / (1.0 + lum(g3)), w4 = 0.5 / (1.0 + lum(g4));
    col = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  } else {
    col = (g0 + g1 + g2 + g3) * 0.125 + g4 * 0.5;
  }
  gl_FragColor = vec4(col, 1.0);
}`,ab=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uWeight;
varying vec2 vUv;
void main() {
  vec2 t = uTexel;
  vec3 s = texture2D(tSrc, vUv + vec2(-t.x, t.y)).rgb + 2.0 * texture2D(tSrc, vUv + vec2(0.0, t.y)).rgb + texture2D(tSrc, vUv + vec2(t.x, t.y)).rgb
         + 2.0 * texture2D(tSrc, vUv + vec2(-t.x, 0.0)).rgb + 4.0 * texture2D(tSrc, vUv).rgb + 2.0 * texture2D(tSrc, vUv + vec2(t.x, 0.0)).rgb
         + texture2D(tSrc, vUv + vec2(-t.x, -t.y)).rgb + 2.0 * texture2D(tSrc, vUv + vec2(0.0, -t.y)).rgb + texture2D(tSrc, vUv + vec2(t.x, -t.y)).rgb;
  gl_FragColor = vec4(s * (uWeight / 16.0), 1.0);
}`,lb=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
uniform float uSat;
uniform float uContrast;
uniform float uVig;
uniform float uTime;
uniform float uAspect;
uniform vec3 uShadow;
uniform vec3 uHigh;
varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 c = texture2D(tScene, vUv).rgb;
  c += texture2D(tBloom, vUv).rgb * uBloom;
  // split toning: shadows lean towards the sky, highlights towards the sun
  float l = dot(clamp(c, 0.0, 1.0), vec3(0.2126, 0.7152, 0.0722));
  c *= mix(uShadow, uHigh, smoothstep(0.1, 0.9, l));
  vec3 d = min(c, vec3(16.0));
  float g = dot(d, vec3(0.299, 0.587, 0.114));
  d = max(mix(vec3(g), d, uSat), 0.0);
  // gentle S curve around mid grey; only the displayable part is bent, anything hotter than 1.0 is left alone
  vec3 dc = clamp(d, 0.0, 1.0);
  d += (dc * dc * (3.0 - 2.0 * dc) - dc) * uContrast;
  // hot colours roll off towards white instead of clipping one channel at a time, so a cyan window stays cyan
  float mx = max(d.r, max(d.g, d.b));
  if (mx > 1.0) d = mix(d / mx, vec3(1.0), clamp((mx - 1.0) * 0.35, 0.0, 0.8));
  vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
  float v = smoothstep(0.45, 1.35, length(q) * 1.25);
  d *= 1.0 - uVig * v * v;
  // triangular dither hides banding in the sky gradients
  float n = hash12(gl_FragCoord.xy + fract(uTime * 7.31) * 113.0) + hash12(gl_FragCoord.yx * 1.37 + fract(uTime * 3.17) * 71.0) - 1.0;
  d += n * (1.4 / 255.0);
  gl_FragColor = vec4(d, 1.0);
}`,ff=new dt,Yi=new it,Xc=class{constructor(t){this.renderer=t,this.supported=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float"),this.enabled=!1,this.level=0,this.sceneRT=null,this.mips=[],this.w=0,this.h=0,this.p={bloom:.5,sat:1.05,contrast:.12,vig:.2},this.threshold=1,this.knee=.18,t.info.autoReset=!1;let e=new Xe;e.setAttribute("position",new De(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.cam=new Js(-1,1,1,-1,0,1),this.mDown=new ln({uniforms:{tSrc:{value:null},uTexel:{value:new dt},uFirst:{value:1},uThreshold:{value:this.threshold},uKnee:{value:this.knee}},vertexShader:uf,fragmentShader:ob,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.mUp=new ln({uniforms:{tSrc:{value:null},uTexel:{value:new dt},uWeight:{value:1}},vertexShader:uf,fragmentShader:ab,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:Vo}),this.mComp=new ln({uniforms:{tScene:{value:null},tBloom:{value:null},uBloom:{value:.5},uSat:{value:1},uContrast:{value:0},uVig:{value:.2},uTime:{value:0},uAspect:{value:1.6},uShadow:{value:new it(1,1,1)},uHigh:{value:new it(1,1,1)}},vertexShader:uf,fragmentShader:lb,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new he(e,this.mDown),this.quad.frustumCulled=!1,this.fsScene=new Ws,this.fsScene.add(this.quad)}setLevel(t){if(this.supported||(t=0),this.level=t,this.enabled=t>0,fs.value=this.enabled?1:0,!this.enabled){this.disposeTargets();return}this.disposeTargets(),this.build()}disposeTargets(){this.sceneRT&&(this.sceneRT.dispose(),this.sceneRT=null);for(let t of this.mips)t.dispose();this.mips=[]}build(){if(!this.enabled)return;this.renderer.getDrawingBufferSize(ff);let e=Math.max(2,Math.floor(ff.x)),i=Math.max(2,Math.floor(ff.y));this.w=e,this.h=i,this.disposeTargets();let s=this.level>=2?4:2;this.sceneRT=new qn(e,i,{type:ci,samples:s,depthBuffer:!0,stencilBuffer:!1,minFilter:bn,magFilter:bn,generateMipmaps:!1}),this.sceneRT.isXRRenderTarget=!0,this.sceneRT.texture.colorSpace=Sn;let r=this.level>=2?5:4,o=e,a=i;for(let c=0;c<r;c++)o=Math.max(2,Math.ceil(o/2)),a=Math.max(2,Math.ceil(a/2)),this.mips.push(new qn(o,a,{type:ci,depthBuffer:!1,stencilBuffer:!1,minFilter:bn,magFilter:bn,generateMipmaps:!1}))}resize(){this.enabled&&this.build()}setAtmosphere(t,e){let i=this.p;i.bloom=t.bloom,i.sat=t.sat,i.contrast=t.contrast,i.vig=t.vig*.75+e*.22;let s=this.mComp.uniforms;Yi.copy(t.sunColor);let r=Math.max(Yi.r,Yi.g,Yi.b,1e-4);s.uHigh.value.setRGB(1,1,1).lerp(Yi.multiplyScalar(1/r),.2),Yi.copy(t.hemiSky),r=Math.max(Yi.r,Yi.g,Yi.b,1e-4),s.uShadow.value.setRGB(1,1,1).lerp(Yi.multiplyScalar(1/r),.16)}render(t,e,i){let s=this.renderer,r=this.mComp.uniforms;s.info.reset(),s.setRenderTarget(this.sceneRT),s.render(t,e);let o=this.mips;this.quad.material=this.mDown;let a=this.mDown.uniforms;a.uThreshold.value=this.threshold,a.uKnee.value=this.knee;for(let h=0;h<o.length;h++){let u=h===0?this.sceneRT:o[h-1];a.tSrc.value=u.texture,a.uTexel.value.set(1/u.width,1/u.height),a.uFirst.value=h===0?1:0,s.setRenderTarget(o[h]),s.render(this.fsScene,this.cam)}this.quad.material=this.mUp;let c=this.mUp.uniforms,l=s.autoClear;s.autoClear=!1;for(let h=o.length-1;h>=1;h--)c.tSrc.value=o[h].texture,c.uTexel.value.set(1/o[h].width,1/o[h].height),c.uWeight.value=1,s.setRenderTarget(o[h-1]),s.render(this.fsScene,this.cam);s.autoClear=l,this.quad.material=this.mComp,r.tScene.value=this.sceneRT.texture,r.tBloom.value=o[0].texture,r.uBloom.value=this.p.bloom,r.uSat.value=this.p.sat,r.uContrast.value=this.p.contrast,r.uVig.value=this.p.vig,r.uTime.value=i,r.uAspect.value=this.w/this.h,s.setRenderTarget(null),s.render(this.fsScene,this.cam)}};var ft=16777215,sr={uTime:{value:0},uLamp:{value:0}};function Gr(n,t={}){let e=t.ao!==!1&&n.type!=="MeshBasicMaterial",i=!!t.sway;return n.onBeforeCompile=s=>{i&&(s.uniforms.uTime=sr.uTime),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vAccent;
        varying float vAccentMask;
        ${e?`attribute float aoH;
varying float vAO;`:""}
        ${i?"uniform float uTime;":""}`).replace("#include <color_vertex>",`#include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vAccent = instanceColor.rgb;
        #else
          vAccent = vec3(1.0);
        #endif
        vAccentMask = step(0.985, min(color.r, min(color.g, color.b)));
        vColor.rgb = color.rgb;`),(e||i)&&(s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          float isc_ = length(instanceMatrix[0].xyz);
          vec3 ipos_ = instanceMatrix[3].xyz;
        #else
          float isc_ = 1.0;
          vec3 ipos_ = vec3(0.0);
        #endif
        ${e?"vAO = mix(0.68, 1.0, smoothstep(0.0, clamp(aoH * isc_ * 0.3, 0.3, 1.7), position.y * isc_));":""}
        ${i?`float hg_ = max(position.y, 0.0) * isc_;
        float ph_ = ipos_.x * 0.37 + ipos_.z * 0.53;
        float gust_ = sin(uTime * 0.8 + ph_) * 0.65 + sin(uTime * 2.1 + ph_ * 1.9) * 0.35;
        float sw_ = gust_ * 0.035 * pow(hg_, 1.15) / isc_;
        transformed.x += sw_;
        transformed.z += sw_ * 0.6;`:""}`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vAccent;
        varying float vAccentMask;
        ${e?"varying float vAO;":""}`).replace("#include <color_fragment>",`diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);${e?`
diffuseColor.rgb *= vAO;`:""}`)},n.customProgramCacheKey=()=>"accent-"+n.type+(e?"-ao":"")+(i?"-sway":""),n}var yp=Gr(new fn({vertexColors:!0})),vp=Gr(new fn({vertexColors:!0}),{sway:!0}),pf=Gr(new wn({vertexColors:!0}));af.push(pf);var df={},oa={},ra={};function bp(n){if(!ra[n]){if(!df[n])throw new Error("unknown prop "+n);let t=df[n]();ra[n]=t.isBufferGeometry?t:t.build(),ra[n].userData.shared=!0;let e=ra[n];e.computeBoundingBox();let i=e.attributes.position.count;e.setAttribute("aoH",new De(new Float32Array(i).fill(Math.max(.2,e.boundingBox.max.y)),1))}return ra[n]}var ot=(n,t,e={})=>{df[n]=t,oa[n]={glow:!1,cast:!0,receive:!0,...e}},gn=new it;function _p(n,t){return()=>{let e=new $,i=Ae(100+n*7+(t?50:0)),s=[6.8,8.2,9.6][n],r=[2,2.3,2.6][n],o=[1923636,1988678,2843944][n],a=[4165450,3836512,5808195][n];e.cyl(0,1.1,0,.17,.28,2.2,5,5980208);let c=4;for(let l=0;l<c;l++){let h=l/c,u=1.25+h*(s-2.6),f=r*(1-h*.74),d=(s-1.25)/c*1.5,m=new it(o).lerp(new it(a),h*.8+.1),x=new it(a).lerp(new it(o),0),g=new it(15923199),p=new it(13229298),y=b=>{let v=Ot((b.y-u)/d,0,1);return t&&v>.22+.15*Fe(b.x*3+l,b.z*3)?gn.copy(g).lerp(p,1-v):gn.copy(m).lerp(x,v)};e.add(new de(f,d,7,1,!0),G(0,u+d/2,0,0,i()*6,0),y)}return e}}for(let n=0;n<3;n++)ot("pine"+n,_p(n,!1)),ot("snowPine"+n,_p(n,!0));function Mp(n,t){return()=>{let e=new $,i=Ae(900+n),s=2+n*.5;e.cyl(0,s/2,0,.2,.34,s,6,7031346),e.cyl(.35,s*.85,.1,.07,.12,1.2,4,7031346,0,0,-.9);let r=[[0,s+1.35,0,2.2],[1.3,s+.7,.4,1.5],[-1.2,s+.9,-.5,1.6],[.2,s+2.4,-.2,1.4]];for(let[o,a,c,l]of r)e.add(new Je(l,1),G(o,a,c,i()*3,i()*6,0,1,.88,1),h=>h.y<a-l*.35?gn.setRGB(t,t,t):gn.set(ft));return e}}ot("oak0",Mp(0,.4));ot("oak1",Mp(1,.45));ot("birch",()=>{let n=new $,t=Ae(31);n.cyl(0,2.6,0,.13,.19,5.2,6,15657695);for(let i=0;i<7;i++){let s=.5+i*.7+t()*.3;n.cyl(0,s,0,.145,.15,.1,6,2894892)}let e=[[0,5.6,0,1.5],[.7,4.8,.3,1],[-.7,5,-.3,1.1]];for(let[i,s,r,o]of e)n.add(new Je(o,1),G(i,s,r,t()*3,t()*6,0,.9,1.15,.9),a=>a.y<s-o*.5?gn.setRGB(.55,.55,.55):gn.set(ft));return n});ot("bush",()=>{let n=new $,t=Ae(5);for(let e=0;e<3;e++){let i=.5+t()*.35;n.add(new Je(i,1),G((t()-.5)*.9,i*.6,(t()-.5)*.9,0,t()*6,0,1,.8,1),s=>s.y<.08?gn.setRGB(.35,.35,.35):gn.set(ft))}return n},{cast:!1});ot("fern",()=>{let n=new $,t=6;for(let e=0;e<t;e++){let i=e/t*J,s=new de(.14,1.1,3,1,!0);s.translate(0,.55,0),n.add(s,G(Math.cos(i)*.1,0,Math.sin(i)*.1,Math.sin(i)*1,i,Math.cos(i)*0+0),r=>r.y<.3?gn.setRGB(.18,.3,.12):gn.set(ft))}return n},{small:!0,cast:!1});ot("grass",()=>{let n=new $;for(let t=0;t<4;t++){let e=t/4*J+.3,i=.55+t%2*.3,s=new de(.075,i,3,1,!0);s.translate(0,i/2,0),n.add(s,G(Math.cos(e)*.12,0,Math.sin(e)*.12,Math.sin(e)*.28,e,-Math.cos(e)*.28),r=>r.y<i*.4?gn.setRGB(.1,.22,.07):gn.set(ft))}return n},{small:!0,cast:!1,receive:!1});ot("flower",()=>{let n=new $;return n.cyl(0,.22,0,.012,.016,.44,3,3897902),n.add(new Je(.1,0),G(0,.46,0,0,0,0,1,.65,1),ft),n.add(new de(.07,.04,5),G(0,.5,0),16765514),n},{small:!0,cast:!1,receive:!1});ot("mushroom",()=>{let n=new $;n.cyl(0,.2,0,.07,.1,.4,6,15985368),n.add(new Je(.28,1),G(0,.42,0,0,0,0,1,.62,1),t=>t.y<.4?gn.setRGB(.8,.75,.65):gn.set(ft));for(let t=0;t<4;t++){let e=t*1.7;n.add(new Je(.045,0),G(Math.cos(e)*.16,.56-Math.abs(Math.cos(e*1.3))*.04,Math.sin(e)*.16),16775144)}return n},{small:!0,cast:!1});ot("stump",()=>{let n=new $;return n.cyl(0,.3,0,.35,.42,.6,7,6965810),n.cyl(0,.61,0,.33,.33,.04,7,13212258),n});ot("log",()=>{let n=new $;return n.cyl(0,.3,0,.3,.3,3.2,7,7163188,0,0,Math.PI/2),n.cyl(1.61,.3,0,.27,.27,.04,7,13673834,0,0,Math.PI/2),n.cyl(-1.61,.3,0,.27,.27,.04,7,13673834,0,0,Math.PI/2),n});function rr(n,t,e){return()=>{let i=new Je(1,n===2?2:1),s=i.attributes.position;for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),u=s.getZ(c),f=.78+.34*(Fe(l*1.9+n*7,u*1.9+h*1.6)*.5+.5)+.12*Fe(l*5+n,h*5-u*3);s.setXYZ(c,l*f,h*f*.78,u*f*(n===1?1.35:1))}let r=new $,o=new it(t),a=new it(e);return r.add(i,G(0,.28,0),c=>gn.copy(o).lerp(a,Ot((c.y+.3)/1.1,0,1))),r}}ot("rock0",rr(0,7303533,10132630));ot("rock1",rr(1,7696490,10656914));ot("rock2",rr(2,6842992,9737888));ot("rockSnow",rr(0,6975624,15791871));ot("rockRed",rr(1,10111532,14252362));ot("rockCoast",rr(2,6252144,10133672));ot("rockMoss",rr(0,3951168,6978152));ot("bean",()=>{let n=new Je(1,1),t=new $;return t.add(n,G(0,.4,0,0,0,0,1.3,.8,.85),e=>e.y<0?gn.setRGB(.6,.6,.6):gn.set(ft)),t});function Sp(n,t,e,i,s,r,o,a){let c=(i+s)/2;n.quad([t,r,i],[e,r,i],[e,o,c],[t,o,c],a),n.quad([e,r,s],[t,r,s],[t,o,c],[e,o,c],a),n.tri([t,r,s],[t,r,i],[t,o,c],a),n.tri([e,r,i],[e,r,s],[e,o,c],a)}ot("cabin",()=>{let n=new $;for(let t=0;t<6;t++){let e=t%2?8016434:6964521;n.box(-2.6,t*.42,-2,2.6,(t+1)*.42,2,e)}return n.box(-2.7,2.52,-2.1,2.7,2.62,2.1,4928290),Sp(n,-2.9,2.9,-2.4,2.4,2.55,4.1,ft),n.box(-1,0,2,-.1,1.9,2.06,3876892),n.box(.7,1,2,1.7,1.8,2.06,16769184),n.box(1.7,2,-1.2,2.4,4.6,-.5,7170662),n});ot("cabinWin",()=>{let n=new $;return n.box(.75,1.05,2.07,1.65,1.75,2.09,16767370),n.box(-2.62,1.05,-.5,-2.58,1.75,.5,16767370),n},{glow:!0,cast:!1,receive:!1});ot("barn",()=>{let n=new $;return n.box(-4,0,-3,4,3.4,3,ft),Sp(n,-4.3,4.3,-3.4,3.4,3.3,6.2,5850170),n.box(-1.3,0,3,1.3,2.7,3.06,15986662),n.box(-1.3,0,3,-1.2,2.7,3.08,15986662),n.quad([-1.3,0,3.07],[1.3,2.7,3.07],[1.2,2.7,3.07],[-1.4,0,3.07],15986662),n.quad([1.3,0,3.07],[-1.3,2.7,3.07],[-1.2,2.7,3.07],[1.4,0,3.07],15986662),n});ot("pumpkin",()=>{let n=new $;return n.add(new Je(.42,1),G(0,.3,0,0,0,0,1.15,.8,1.15),t=>t.y<.02?gn.setRGB(.6,.35,.1):gn.set(ft)),n.cyl(0,.62,0,.04,.06,.16,4,5204778),n},{small:!0,cast:!1});ot("haystack",()=>{let n=new $;return n.cyl(0,.9,0,1.25,1.35,1.8,8,14200906),n.cone(0,2,0,1.3,1,8,13212732),n});ot("leafPile",()=>{let n=new $;return n.add(new Je(.7,1),G(0,.1,0,0,0,0,1.5,.45,1.3),t=>t.y<-.1?gn.setRGB(.4,.3,.1):gn.set(ft)),n},{small:!0,cast:!1});ot("fence",()=>{let n=new $;for(let t=0;t<3;t++)n.box(-1.5+t*1.5-.06,0,-.06,-1.5+t*1.5+.06,1,.06,8215096);return n.box(-1.5,.7,-.03,1.5,.78,.03,9070146),n.box(-1.5,.35,-.03,1.5,.43,.03,9070146),n},{cast:!1});var Zi=n=>new it(n),Vr=(n,t,e)=>Zi(n).lerp(Zi(t),Ot(e,0,1)),xn=(n,t=1)=>new Je(n,t),ri=Math.PI;function aa(n,t,e,i,s,r,o,a=0){let c=G(t,0,e,i,a,s),l=new me(r,r*1.1,o*.68,6);l.translate(0,o*.34,0);let h=new de(r,o*.36,6);h.translate(0,o*.68+o*.18,0);let u=f=>Vr(4163284,15137023,f.y/3.4+.1*Fe(f.x*3,f.z*3));n.add(l,c,u),n.add(h,c,u)}ot("iceCrystal",()=>{let n=new $,t=Ae(61);aa(n,0,0,.06,-.05,.55,3.6,.3);for(let e=0;e<6;e++){let i=e/6*J+t()*.7,s=.55+t()*.55,r=.35+t()*.25;aa(n,Math.sin(i)*s,Math.cos(i)*s,Math.cos(i)*r,-Math.sin(i)*r,.22+t()*.2,1.3+t()*1.7,t()*3)}return n.add(xn(.9,0),G(0,0,0,0,.4,0,1.2,.5,1.1),13625080),n});ot("iceGlow",()=>{let n=new $,t=Ae(62);for(let e=0;e<5;e++){let i=t()*J,s=.3+t()*.8;n.cone(Math.sin(i)*s,.35,Math.cos(i)*s,.12,.7+t()*.5,5,Vr(6740223,15269887,t()))}return n},{glow:!0,cast:!1,receive:!1,small:!0});ot("iceSpire",()=>{let n=new $,t=Ae(88),e=o=>Vr(5214166,15399423,o.y/17+.08*Fe(o.x*2,o.z*2)),i=0,s=0,r=0;for(let[o,a,c]of[[2.3,1.9,5],[1.9,1.4,4.6],[1.4,.8,4.2]])n.add(new me(a,o,c,6),G(i,r+c/2,s,.05,t()*6,.04),e),r+=c,i+=(t()-.5)*.7,s+=(t()-.5)*.7;return n.add(new de(.85,3.6,6),G(i,r+1.8,s),e),aa(n,2,.6,0,-.5,.55,5.5,.4),aa(n,-1.8,-.9,.2,.45,.5,4.6,1.1),aa(n,.4,2.2,-.45,.1,.4,3.6,2),n});ot("snowman",()=>{let n=new $,t=e=>Vr(13820404,16186111,e.y/2.4+.2);n.add(xn(.74,1),G(0,.62,0),t),n.add(xn(.54,1),G(0,1.55,0),t),n.add(xn(.38,1),G(0,2.24,0),t);for(let e of[-1,1])n.box(e*.14-.035,2.3,.33,e*.14+.035,2.37,.38,1381658);n.add(new de(.06,.36,5),G(0,2.2,.5,ri/2),15759898);for(let e of[1.2,1.5,1.8])n.box(-.04,e,.5,.04,e+.08,.55,1381658);return n.add(new si(.4,.075,6,12),G(0,1.95,0,ri/2),ft),n.box(.18,1.5,.3,.3,1.93,.4,ft),n.cyl(0,2.65,0,.24,.26,.4,8,1710626),n.cyl(0,2.46,0,.4,.4,.05,8,1710626),n.beam([.5,1.6,0],[1.25,2.1,.1],.06,.06,6965804),n.beam([-.5,1.6,0],[-1.25,2.05,.1],.06,.06,6965804),n});ot("iglu",()=>{let n=new $,t=2.7,e=2.3,i=5,s=12,r=(a,c)=>[t*Math.cos(a)*Math.cos(c),e*Math.sin(a),t*Math.cos(a)*Math.sin(c)],o=[16054783,8826594,13624056,7314390,15003903];for(let a=0;a<i;a++){let c=a/i*(ri/2),l=(a+1)/i*(ri/2);for(let h=0;h<s;h++){let u=(h+(a&1)*.5)/s*J,f=(h+1+(a&1)*.5)/s*J,d=o[(h*2+a*3+(h>>1))%o.length];n.quad(r(c,u),r(l,u),r(l,f),r(c,f),d)}}return n.box(-.9,0,2,.9,1.1,3.9,9417958),n.add(new me(.9,.9,1.9,8,1,!1,0,ri),G(0,1.1,2.95,ri/2,ri/2,0),14478591),n.box(-.58,0,3.55,.58,1,3.95,1843760),n.beam([1.5,0,4.2],[1.5,1.5,4.2],.1,.1,5913124),n.sphere(1.5,1.62,4.2,.2,3811872,1),n});ot("igluGlow",()=>{let n=new $;return n.box(-.5,.05,3.9,.5,.95,3.97,16757575),n.add(new me(.42,.42,.08,10),G(0,1.5,2.12,1,0,0),16762475),n.sphere(1.5,1.64,4.2,.27,16757575,1),n},{glow:!0,cast:!1,receive:!1});ot("snowDrift",()=>{let n=new $;return n.add(xn(1,1),G(0,.05,0,0,0,0,2.4,.55,1.5),t=>Vr(13623283,16186111,t.y/.5+.3)),n},{cast:!1,small:!0});ot("penguin",()=>{let n=new $,t=1909811;n.add(xn(.3,1),G(0,.44,0,0,0,0,1,1.4,.85),t),n.add(xn(.24,1),G(0,.42,.1,0,0,0,.9,1.3,.7),16054011),n.add(xn(.2,1),G(0,.96,.02),t),n.add(new de(.055,.18,4),G(0,.92,.22,ri/2),15899182);for(let e of[-1,1])n.box(e*.08-.025,1,.15,e*.08+.025,1.06,.2,16777215),n.beam([e*.27,.72,0],[e*.38,.3,-.05],.05,.12,t),n.box(e*.09-.07,0,.02,e*.09+.07,.05,.26,15899182);return n},{small:!0});ot("snowCap",()=>{let n=new $;return n.add(xn(1,1),G(0,0,0,0,0,0,1,.45,1),16054783),n},{cast:!1,small:!0});function cb(n){return()=>{let t=new $,e=[3.8,4.9,3.1][n];t.cyl(0,e/2,0,.32,.4,e,7,ft),t.add(xn(.32,1),G(0,e,0),ft);let i=[[[-1,.5,1,1.5],[1,.62,.9,1.15]],[[1,.5,1.1,1.9],[-1,.68,.8,1.3],[-1,.34,.7,.8]],[[1,.55,.9,1.2]]][n];for(let[s,r,o,a]of i){let c=e*r;t.cyl(s*o*.5,c,0,.19,.19,o,6,ft,0,0,ri/2),t.add(xn(.2,1),G(s*o,c,0),ft),t.cyl(s*o,c+a/2,0,.18,.19,a,6,ft),t.add(xn(.18,1),G(s*o,c+a,0),ft)}return t.add(xn(.1,0),G(.08,e+.28,.1),16734888),t}}for(let n=0;n<3;n++)ot("cactus"+n,cb(n));ot("barrelCactus",()=>{let n=new $;n.add(xn(.5,1),G(0,.4,0,0,0,0,1,.85,1),ft);for(let t=0;t<6;t++){let e=t/6*J;n.box(Math.cos(e)*.46-.025,.12,Math.sin(e)*.46-.025,Math.cos(e)*.46+.025,.62,Math.sin(e)*.46+.025,15788224)}return n.add(xn(.12,0),G(0,.82,0),16765498),n},{small:!0});ot("yucca",()=>{let n=new $;for(let t=0;t<10;t++){let e=t/10*J,i=.5+t%3*.22,s=new de(.07,1.5,3);s.translate(0,.75,0),n.add(s,G(0,.1,0,i,e,0),r=>r.y<.3?Zi(4942394):Zi(ft))}n.cyl(0,.9,0,.025,.035,1.8,4,14272410);for(let t=0;t<4;t++)n.add(xn(.08,0),G(Math.sin(t*2)*.07,1.4+t*.12,Math.cos(t*2)*.07),16774096);return n},{small:!0,cast:!1});ot("hoodoo",()=>{let n=new $,t=Ae(12),e=[[2,1.7,2.3],[1.6,1.15,2.1],[1.2,.95,1.9],[.95,1.3,1.4]],i=0;return e.forEach(([s,r,o],a)=>{let c=(t()-.5)*.35,l=(t()-.5)*.35,h=a%2?15315056:null;n.add(new me(r,s,o,7),G(c,i+o/2,l,0,t()*6,0),u=>h?Zi(h).lerp(Zi(13135932),Fe(u.x*2,u.z*2)*.5+.2):Zi(ft)),i+=o-.05}),n.add(xn(1.55,1),G(.05,i+.3,0,0,.5,0,1,.55,1),s=>Zi(11096111).lerp(Zi(14256722),Ot((s.y-i)/.9,0,1))),n});ot("tumbleweed",()=>{let n=new $;return n.add(xn(.5,1),G(0,.45,0,0,0,0,1,.9,1),t=>Vr(8018996,13149542,t.y/.9)),n.add(xn(.38,0),G(.12,.55,-.1,1,.4,0),5915686),n},{small:!0,cast:!1});ot("saloon",()=>{let n=new $,t=9724992,e=5716516;n.box(-4.6,-4,-3.7,4.6,.3,4.6,9067066),n.box(-4.5,0,-3.6,4.5,5.1,3.5,{side:t,top:e,bottom:e}),n.box(-4.8,5.1,-3.9,4.8,5.35,3.8,e),n.box(-4.8,5.35,3.4,4.8,7.7,3.7,ft),n.box(-3.3,5.7,3.71,3.3,7.2,3.78,15851956);for(let[i,s,r]of[[-2.6,-1,6.2],[-.6,.9,6.2],[1.3,2.6,6.2]])n.box(i,r,3.79,s,r+.5,3.83,e);n.box(-4.9,0,3.7,4.9,.28,6.4,t),n.box(-5,3.35,3.7,5,3.55,6.6,e);for(let i of[-4.7,-1.6,1.6,4.7])n.box(i-.12,0,6.2,i+.12,3.4,6.45,e);n.box(-4.9,3.55,6.4,4.9,4.6,6.46,t);for(let i of[-1,1])n.box(i*.62-.55*(i>0?0:1)-0,.3,3.55,i*.62+.55*(i>0?1:0),2.05,3.62,6962980);return n.box(-1.2,.3,3.5,1.2,2.3,3.54,2102284),n.box(2.6,4.5,1.5,4.6,5.1,3.4,t),n.box(-4.2,5.35,-3,-3.3,7,-2.2,3816e3),n});ot("saloonWin",()=>{let n=new $;for(let t of[-3.4,2.5])n.box(t,1,3.51,t+1.5,2.6,3.55,16762726);for(let t of[-3.4,-.7,2])n.box(t,4,3.51,t+1.3,5,3.55,16762726);return n},{glow:!0,cast:!1,receive:!1});ot("windmill",()=>{let n=new $,t=7304320,e=10119744,i=10;for(let[s,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([s*1.4,0,r*1.4],[s*.55,i,r*.55],.16,.16,t);for(let s of[2.5,5.2,7.7]){let r=1.4-.85*s/i;for(let[o,a]of[[[-r,s,-r],[r,s,-r]],[[r,s,-r],[r,s,r]],[[r,s,r],[-r,s,r]],[[-r,s,r],[-r,s,-r]]])n.beam(o,a,.09,.09,t)}n.box(-.7,i,-.7,.7,i+.5,.7,4935514),n.box(-.3,i+.5,-.45,.3,i+1.1,1.1,5922668),n.cyl(0,i+.8,1.2,.18,.18,.5,6,3816774,ri/2,0,0);for(let s=0;s<14;s++){let r=s/14*J,o=[Math.sin(r)*1.7,i+.8+Math.cos(r)*1.7,1.5];n.add(new Mn(.5,2.3,.05),G(o[0],o[1],o[2],0,0,-r),s%2?ft:15921902)}return n.beam([0,i+.8,-.4],[0,i+.8,-3.6],.12,.12,t),n.box(-.04,i+.2,-4.4,.04,i+1.7,-3.4,ft),n.cyl(0,.5,0,1.6,1.6,1,10,e),n});ot("waterTower",()=>{let n=new $,t=5918791;for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([e*1.9,0,i*1.9],[e*1.5,8.2,i*1.5],.2,.2,t);for(let e of[3,5.8]){let i=1.9-.4*e/8.2;for(let[s,r]of[[[-i,e,-i],[i,e,-i]],[[i,e,-i],[i,e,i]],[[i,e,i],[-i,e,i]],[[-i,e,i],[-i,e,-i]]])n.beam(s,r,.12,.12,t)}n.beam([-1.85,.2,-1.85],[1.55,5.8,-1.55],.07,.07,t),n.beam([1.85,.2,-1.85],[-1.55,5.8,-1.55],.07,.07,t),n.beam([1.85,.2,1.85],[-1.55,5.8,1.55],.07,.07,t),n.beam([-1.85,.2,1.85],[1.55,5.8,1.55],.07,.07,t),n.cyl(0,9.9,0,2.2,2.2,3.4,12,ft);for(let e of[8.7,10,11.3])n.cyl(0,e,0,2.27,2.27,.1,12,3813928);return n.cone(0,12.2,0,2.5,1.6,12,4864816),n.cyl(0,13.2,0,.08,.08,1.2,4,t),n.box(2.35,.2,-.1,2.5,8.3,.1,t),n});ot("wagon",()=>{let n=new $,t=8016434;n.box(-1.5,.7,-.75,1.5,1,.75,t);for(let c of[-1,1])n.box(-1.5,1,c*.75-.04,1.5,1.45,c*.75+.04,9069120);n.box(-1.54,1,-.75,-1.46,1.45,.75,9069120),n.box(1.46,1,-.75,1.54,1.45,.75,9069120);for(let[c,l]of[[-1,.62],[1,.5]])for(let h of[-1,1]){n.cyl(c,l,h*.84,l,l,.08,10,5913122,ri/2,0,0),n.cyl(c,l,h*.84,l*.2,l*.2,.14,6,2894896,ri/2,0,0);for(let u=0;u<4;u++)n.add(new Mn(l*1.9,.05,.06),G(c,l,h*.84,0,0,u/4*ri),6965804)}let e=[-1.4,1.45,-.7],i=[-1.4,1.45,.7],s=[-1.4,2.35,0],r=[1.4,2.35,0],o=[1.4,1.45,-.7],a=[1.4,1.45,.7];return n.quad(e,s,r,o,15787724),n.quad(a,r,s,i,15787724),n.tri(e,i,s,14997688),n.tri(a,o,r,14997688),n.beam([1.5,.85,0],[3.3,.5,0],.1,.1,t),n.box(-.9,1,-.4,-.2,1.4,.3,10123850),n},{small:!0});ot("totem",()=>{let n=new $;[4160906,13189162,15777840,3050074,8014504].forEach((e,i)=>{let s=i*1.15;n.box(-.55,s,-.55,.55,s+1.15,.55,e);for(let r of[-1,1])n.box(r*.27-.1,s+.65,.55,r*.27+.1,s+.85,.58,16777215),n.box(r*.27-.04,s+.69,.58,r*.27+.04,s+.8,.6,1381658);n.box(-.3,s+.22,.55,.3,s+.4,.6,i%2?1381658:16183782),i%2===0&&n.add(new de(.14,.4,4),G(0,s+.5,.7,ri/2,0,0),15899182)});for(let e of[-1,1])n.box(e*.55,4.3,-.12,e*1.7,4.55,.12,ft),n.box(e*1.2,4.55,-.12,e*1.85,4.85,.12,15777840);return n.cone(0,5.95,0,.5,.5,4,13189162),n},{small:!1});ot("stoneArch",()=>{let n=new $,t=new si(11,2.7,9,22,ri),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s),c=1+.16*Fe(r*.3+4,o*.3+a*.4);e.setXYZ(s,r*(1+.03*Fe(o*.2,a)),o*(1+.02*Fe(r*.2,a)),a*c*1.5)}let i=s=>{let r=Math.floor((s.y+1.2*Fe(s.x*.3,s.z*.5))*.5);return Zi([13198138,14715468,11028524,15778426,13792330][(r%5+5)%5])};n.add(t,G(0,0,0),i);for(let s of[-1,1])n.add(xn(3.6,1),G(s*12.8,.6,0,0,.3,0,1.1,.8,1.4),i),n.add(xn(2.2,1),G(s*9.2,0,2.2,0,1.3,0,1,.6,1),i);return n},{keep:!0});var we=Math.PI,qe=n=>new it(n);var Qt=(n,t=1)=>new Je(n,t),hb=new L(0,1,0),mf=new L,gf=new L,qc=new L,wp=new nn,ub=new L(1,1,1);function hi(n,t,e,i,s,r=!0){let o=t.length-2;for(let a=0;a<=o;a++){mf.set(t[a][0],t[a][1],t[a][2]),gf.set(t[a+1][0],t[a+1][1],t[a+1][2]),qc.copy(gf).sub(mf);let c=qc.length();if(c<1e-5)continue;qc.divideScalar(c),wp.setFromUnitVectors(hb,qc);let l=new $t().compose(mf.clone().add(gf).multiplyScalar(.5),wp,ub),h=typeof s=="function"?(u,f,d)=>s(u,f,d,a):s;n.add(new me(e[a+1],e[a],c,i,1,!(r&&a===o)),l,h)}}function la(n,t,e,i,s,r=s){let o=t.length,a=[],c=[];for(let u=0;u<o;u++){let f=e(u/(o-1),u)/2;a.push([t[u][0]-i[0]*f,t[u][1]-i[1]*f,t[u][2]-i[2]*f]),c.push([t[u][0]+i[0]*f,t[u][1]+i[1]*f,t[u][2]+i[2]*f])}let l=u=>u&&u.isColor?u:qe(u),h=(u,f,d,m,x)=>{for(let g of[u,f,d])n.p.push(g[0],g[1],g[2]),n.n.push(m[0],m[1],m[2]),n.c.push(x.r,x.g,x.b)};for(let u=0;u<o-1;u++){let f=(u+.5)/(o-1),d=l(typeof s=="function"?s(f,u):s),m=l(typeof r=="function"?r(f,u):r),x=[t[u+1][0]-t[u][0],t[u+1][1]-t[u][1],t[u+1][2]-t[u][2]],g=i[1]*x[2]-i[2]*x[1],p=i[2]*x[0]-i[0]*x[2],y=i[0]*x[1]-i[1]*x[0],b=Math.hypot(g,p,y)||1;g/=b,p/=b,y/=b,p<0&&(g=-g,p=-p,y=-y),g*=.6,y*=.6,p=p*.6+.4;let v=[g,p,y];h(a[u],c[u],c[u+1],v,d),h(a[u],c[u+1],a[u+1],v,d),h(a[u],c[u+1],c[u],v,m),h(a[u],a[u+1],c[u+1],v,m)}}function xf(n,t,e,i,s,r=s){n.tri(t,e,i,s),n.tri(t,i,e,r)}function _f(n,t,e,i=7){let s=[];for(let r=0;r<i;r++){let o=r/(i-1);s.push([n*o,t*o-e*o*o,0])}return s}function yf(n,t,e,i,s){let r=Math.cos(t),o=Math.sin(t);return n.map(a=>[e+a[0]*r+a[2]*o,i+a[1],s-a[0]*o+a[2]*r])}var ui=16183260;function fb(n){return()=>{let t=new $,e=Ae(300+n),i=[9.6,8.2,6.4][n],s=[1.3,3.4,.6][n],r=[10,9,9][n],o=[4.3,3.9,3.4][n],a=[],c=[];for(let h=0;h<=6;h++){let u=h/6;a.push([s*u*u,i*u,.25*s*Math.sin(u*3)]),c.push(.32-.16*u)}hi(t,a,c,6,(h,u,f,d)=>d&1?qe(11045476):qe(12558198),!1);let l=a[6];t.add(Qt(.34,1),G(l[0],l[1]+.05,l[2]),9071174);for(let h=0;h<r;h++){let u=h/r*J+(e()-.5)*.35,f=o*(.85+e()*.3),d=1+h%2*.9+e()*.5,m=2.4+e()*1.1,x=yf(_f(f,d,m,7),u,l[0],l[1]+.1,l[2]),g=[Math.sin(u),0,Math.cos(u)];la(t,x,(p,y)=>1.25*Math.sin(we*Math.pow(p,.6))*(y%2?.74:1)+.05,g,ft,ft)}for(let h=0;h<3;h++){let u=h*2.1+e();t.add(Qt(.2,0),G(l[0]+Math.cos(u)*.3,l[1]-.25,l[2]+Math.sin(u)*.3),5914920)}return t}}for(let n=0;n<3;n++)ot("palm"+n,fb(n));ot("umbrellaTree",()=>{let n=new $,t=Ae(55);hi(n,[[0,0,0],[.4,1.8,.1],[-.2,3.4,0],[.3,4.8,.1]],[.3,.24,.18,.14],6,10124376,!1);for(let[e,i,s,r,o]of[[.2,5.1,0,3,.42],[-1.1,4.4,.6,2,.4],[1.5,4.5,-.5,2.1,.4]])n.add(Qt(r,1),G(e,i,s,0,t()*6,0,1,o,1),a=>a.y<i-r*o*.3?qe(4885050):qe(ft));return n});ot("bananaPlant",()=>{let n=new $,t=Ae(77);hi(n,[[0,0,0],[.05,1.1,0],[.1,2.2,0]],[.22,.18,.12],6,8364604,!1);for(let e=0;e<7;e++){let i=e/7*J+t()*.5,s=2.9+t()*.9,r=yf(_f(s,1.5+t()*.5,2.6+t()*.8,6),i,.1,2.2,0),o=[Math.sin(i),0,Math.cos(i)];la(n,r,a=>1.15*Math.sin(we*Math.pow(a,.7))+.05,o,ft,ft)}return n.add(Qt(.26,0),G(.2,1.95,.25,0,0,0,1,1.6,1),13226570),n});ot("beachUmbrella",()=>{let n=new $;n.cyl(0,1.2,0,.035,.04,2.45,5,15327952,0,0,.1);let t=new de(1.5,.62,8,1,!1);return n.add(t,G(-.12,2.5,0,0,0,.1),(e,i)=>{let s=Math.atan2(e.z,e.x+.12);return Math.floor((s+we)/(we/4))&1?qe(ft):qe(ui)}),n.add(Qt(.07,0),G(-.14,2.82,0,0,0,.1),15913802),n},{small:!0});ot("lounger",()=>{let n=new $,t=15854296;n.box(-.35,.28,-.8,.35,.36,.45,ft),n.add(new Mn(.7,.07,.85),G(0,.78,-1.1,-.9,0,0),ft);for(let e of[-1,1])n.box(e*.37-.03,0,-.75,e*.37+.03,.3,-.69,t),n.box(e*.37-.03,0,.35,e*.37+.03,.3,.41,t),n.box(e*.37-.025,.3,-.8,e*.37+.025,.34,.45,t);return n},{small:!0});ot("towel",()=>{let n=new $;for(let t=0;t<6;t++)n.box(-.5+t*.167,0,-.9,-.5+(t+1)*.167,.045,.9,t&1?ui:ft);return n},{cast:!1,small:!0});ot("sandcastle",()=>{let n=new $,t=15784354,e=14467210;n.box(-.9,0,-.9,.9,.7,.9,t);for(let[i,s]of[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]])n.cyl(i,.55,s,.22,.28,1.1,8,t),n.cone(i,1.35,s,.26,.4,8,e);return n.cyl(0,1.1,0,.4,.5,.8,8,t),n.cone(0,1.8,0,.45,.6,8,e),n.cyl(0,2.35,0,.012,.012,.9,4,8018488),n.add(new Yn(.4,.26),G(.2,2.6,0),ft),n.add(new Yn(.4,.26),G(.2,2.6,0,0,we,0),ft),n},{small:!0});ot("surfboard",()=>{let n=new $,t=Qt(1,1);return n.add(t,G(0,1.15,0,-.15,0,.08,.3,1.15,.055),e=>Math.abs(e.x)<.07?qe(ui):qe(ft)),n.add(new de(.14,.4,3),G(0,.38,.14,-.15,0,.08,1,1,.3),3816004),n},{small:!0});ot("tikiTorch",()=>{let n=new $;n.cyl(0,1,0,.05,.065,2.1,6,10845266);for(let t of[.5,.9,1.3])n.cyl(0,t,0,.075,.075,.07,6,4862752);return n.cyl(0,2.2,0,.2,.1,.28,8,3811868),n},{small:!0});ot("tikiFlame",()=>{let n=new $;return n.cone(0,2.55,0,.14,.5,6,16751146),n.cone(0,2.5,0,.08,.34,6,16769658),n},{glow:!0,cast:!1,receive:!1,small:!0});ot("flamingo",()=>{let n=new $;return n.add(Qt(.3,1),G(0,.95,0,0,0,0,1,.82,1.45),ft),n.add(Qt(.2,0),G(-.04,.95,-.42,0,0,0,.9,.9,1),16752582),hi(n,[[0,1,.3],[0,1.45,.52],[0,1.9,.38],[0,2.15,.52]],[.065,.055,.05,.05],5,ft),n.add(Qt(.1,0),G(0,2.2,.56),ft),n.add(new de(.045,.2,4),G(0,2.16,.7,we/2.4,0,0),2763312),hi(n,[[.07,.78,0],[.07,.4,.02],[.07,.02,0]],[.028,.024,.022],4,15764136),hi(n,[[-.07,.78,0],[-.07,.52,.2],[-.07,.4,.04]],[.028,.024,.022],4,15764136),n},{small:!0});ot("sailboat",()=>{let n=new $,t=new sn(1,8,4,0,J,we/2,we/2);return n.add(t,G(0,.7,0,0,0,0,2.8,.7,1),e=>e.y>.52?qe(15331060):qe(2968173)),n.add(new Co(1,8),G(0,.7,0,-we/2,0,0,2.8,1,1),13213802),n.cyl(0,3.8,0,.05,.07,6.2,5,14209216),xf(n,[.1,1,0],[.1,6.5,0],[-2.4,1.2,0],ui,14998731),xf(n,[0,1,0],[2.6,.9,0],[0,6.2,0],ft,15255254),n.box(-2.55,.65,-.04,-2.2,1.3,.04,13213802),n},{cast:!1});ot("buoy",()=>{let n=new $;for(let t=0;t<4;t++)n.cyl(0,.2+t*.28,0,.5-t*.07,.55-t*.07,.28,8,t&1?ui:14235179);return n.cyl(0,1.5,0,.04,.04,.8,4,3816004),n.add(Qt(.12,0),G(0,1.95,0),3816004),n},{cast:!1,small:!0});ot("buoyLamp",()=>{let n=new $;return n.add(Qt(.2,0),G(0,2,0),16769146),n},{glow:!0,cast:!1,receive:!1,small:!0});ot("lighthouse",()=>{let n=new $,t=7,e=27,i=3.6,s=2.15;for(let a=0;a<t;a++){let c=a/t,l=(a+1)/t;n.cyl(0,(c+l)*.5*e+1.4,0,i+(s-i)*l,i+(s-i)*c,e/t+.01,12,a&1?15985888:14104622)}n.cyl(0,.8,0,4.4,4.9,1.6,12,9275004),n.box(-2.1,0,4,2.1,3,8,15787732),n.add(new de(3,1.6,4),G(0,3.8,6,0,we/4,0),11553330),n.box(-.6,0,8,.6,1.9,8.06,4861728);let r=e+1.4;n.cyl(0,r+.1,0,3,2.5,.35,12,2764344);for(let a=0;a<12;a++){let c=a/12*J;n.cyl(Math.cos(c)*2.85,r+.7,Math.sin(c)*2.85,.05,.05,1,4,2764344)}n.cyl(0,r+.5,0,3,3,.07,12,2764344),n.cyl(0,r+1.7,0,1.4,1.6,2.2,8,13625584),n.cone(0,r+3.6,0,1.9,1.7,8,14104622),n.cyl(0,r+4.7,0,.05,.05,1.4,4,2764344);let o=Ae(9);for(let a=0;a<7;a++){let c=o()*J,l=5.4+o()*2.4;n.add(Qt(1+o()*1.2,1),G(Math.cos(c)*l,.2,Math.sin(c)*l,0,o()*6,0,1.3,.7,1),7170662)}return n},{keep:!0});ot("lighthouseLamp",()=>{let n=new $,t=27+1.4;return n.cyl(0,t+1.7,0,1.15,1.25,1.9,8,16771488),n},{glow:!0,cast:!1,receive:!1,keep:!0});ot("beachHut",()=>{let n=new $;for(let e=0;e<6;e++)n.box(-1.5+e*.5,0,-1.2,-1+e*.5,2.3,1.2,e&1?ui:ft);let t=[[-1.8,2.3,-1.5],[1.8,2.3,-1.5],[0,3.3,-1.5],[-1.8,2.3,1.5],[1.8,2.3,1.5],[0,3.3,1.5]];return n.quad(t[0],t[3],t[5],t[2],13198154),n.quad(t[4],t[1],t[2],t[5],12080445),n.tri(t[0],t[2],t[1],14268554),n.tri(t[3],t[4],t[5],14268554),n.quad([-1.8,2.3,-1.5],[1.8,2.3,-1.5],[1.8,2.3,1.5],[-1.8,2.3,1.5],9071176),n.box(-.45,0,1.2,.45,1.8,1.26,4862752),n.box(-1.3,0,1.2,-.7,.9,1.5,9071176),n});ot("starfish",()=>{let n=new $;for(let t=0;t<5;t++){let e=t/5*J;n.add(new de(.11,.42,4),G(Math.cos(e)*.2,.05,Math.sin(e)*.2,we/2,-e+we/2,0),ft)}return n.add(Qt(.12,0),G(0,.06,0,0,0,0,1,.5,1),ft),n},{cast:!1,small:!0});ot("shell",()=>{let n=new $;return n.add(new de(.2,.55,6),G(0,.15,0,we/2.3,.4,0),t=>t.y>.15?qe(ui):qe(ft)),n.add(Qt(.12,0),G(.02,.1,.14),ui),n},{cast:!1,small:!0});ot("crab",()=>{let n=new $;n.add(Qt(.22,1),G(0,.17,0,0,0,0,1.3,.55,1),ft);for(let t of[-1,1]){n.add(Qt(.1,0),G(t*.34,.2,.25,0,0,0,1.2,.8,1),ft),n.beam([t*.22,.17,.12],[t*.34,.2,.25],.04,.04,ft);for(let e=0;e<3;e++)n.beam([t*.2,.14,-.1+e*.1],[t*.45,.02,-.15+e*.12],.025,.025,11022378);n.add(Qt(.035,0),G(t*.07,.34,.15),1381658)}return n},{cast:!1,small:!0});ot("lollipop",()=>{let n=new $;n.cyl(0,1.7,0,.1,.12,3.4,6,ui);let t=3.9,e=1.25;n.add(new me(e,e,.2,18),G(0,t,0,we/2,0,0),ui);for(let i of[-1,1]){let s=[];for(let h=0;h<=40;h++){let u=h/40,f=u*2.1*J,d=.12+(e-.18)*u;s.push([Math.cos(f)*d,t+Math.sin(f)*d,i*.11])}let a=s,c=[],l=[];for(let h=0;h<=40;h++){let u=h/40,f=u*2.1*J,d=s[h]?Math.hypot(s[h][0],s[h][1]-t):.1,m=.22;c.push([Math.cos(f)*(d-m*.5),t+Math.sin(f)*(d-m*.5),i*.115]),l.push([Math.cos(f)*(d+m*.5),t+Math.sin(f)*(d+m*.5),i*.115])}for(let h=0;h<40;h++)i>0?n.quad(c[h],l[h],l[h+1],c[h+1],ft):n.quad(c[h],c[h+1],l[h+1],l[h],ft)}return n});ot("candyCane",()=>{let n=new $,t=[],e=[],i=3,s=.75;for(let r=0;r<=8;r++)t.push([0,r/8*i,0]),e.push(.17);for(let r=1;r<=8;r++){let o=r/8*we;t.push([s-Math.cos(o)*s,i+Math.sin(o)*s,0]),e.push(.17)}return hi(n,t,e,6,(r,o,a,c)=>c&1?qe(ui):qe(ft),!0),n});ot("cottonTree",()=>{let n=new $;return n.cyl(0,1.3,0,.1,.16,2.6,6,15786448),[[0,3.9,0,1.7,1],[-1.2,3.4,.4,1.1,0],[1.3,3.5,-.3,1.2,0],[.2,4.9,.3,1,0],[.1,3.2,1.2,.9,0]].forEach(([e,i,s,r,o],a)=>n.add(Qt(r,o),G(e,i,s,0,a*1.3,0),c=>c.y<i-r*.4?qe(14997222):qe(ft))),n});ot("gumdropTree",()=>{let n=new $;return n.cyl(0,.4,0,.14,.18,.8,6,15786448),[[1.5,.5,1.2],[1.1,1.6,1],[.75,2.5,.85]].forEach(([t,e,i])=>{n.add(new sn(t,8,4,0,J,0,we/2),G(0,e,0,0,e*3,0,1,i,1),ft),n.cyl(0,e,0,t,t,.12,8,16051420)}),n.add(Qt(.12,0),G(0,3.45,0),16773832),n});ot("cupcake",()=>{let n=new $;n.add(new me(1.5,1.05,1.7,14,1,!0),G(0,.85,0),i=>Math.floor((Math.atan2(i.z,i.x)+we)/(J/14))&1?qe(ft):qe(15259844)),n.cyl(0,.04,0,1.05,1.05,.08,14,15259844);let t=[16754383,16748480,16743092];[[1.55,1.9,.75],[1.15,2.55,.65],[.7,3.1,.55]].forEach(([i,s,r],o)=>n.add(Qt(i,1),G(0,s,0,0,o,0,1,r,1),t[o])),n.add(Qt(.3,1),G(0,3.75,0),14036282),n.cyl(.05,4,0,.015,.015,.4,3,3824170,0,0,.4);let e=Ae(5);for(let i=0;i<9;i++){let s=e()*J,r=1.9+e()*1.1,o=1.5-(r-1.8)*.9;n.add(new Mn(.28,.07,.07),G(Math.cos(s)*o*.8,r+.1,Math.sin(s)*o*.8,0,s,.3),[16773792,8050943,11832063,10286490][i&3])}return n},{});ot("gingerbread",()=>{let n=new $,t=11035695,e=16183268;n.box(-2.7,0,-2.2,2.7,3.1,2.2,t),n.box(-2.78,0,2.14,2.78,.18,2.26,e),n.box(-2.78,2.95,2.14,2.78,3.1,2.26,e);for(let r of[-2.78,2.7])n.box(r,0,-2.26,r+.08,3.1,2.26,e);let i=[[-3.2,3,-2.6],[3.2,3,-2.6],[0,5.2,-2.6]],s=[[-3.2,3,2.6],[3.2,3,2.6],[0,5.2,2.6]];n.quad(i[0],s[0],s[2],i[2],ft),n.quad(s[1],i[1],i[2],s[2],ft),n.tri(s[0],s[1],s[2],t),n.tri(i[1],i[0],i[2],t),n.box(-3.25,2.92,-2.65,3.25,3.05,2.65,e);for(let r=0;r<6;r++){let o=(r+.5)/6;n.add(Qt(.2,0),G(-2.7+o*5.4,3+Math.min(o,1-o)*4+.08,2.64),[16731501,5099745,16765498,8116586,16747069,11832063][r])}n.box(-.55,0,2.2,.55,1.9,2.28,5911328),n.add(Qt(.1,0),G(.3,1,2.32),16765498),n.box(1.4,3.6,-1.4,2.2,5.6,-.7,13195066),n.box(1.35,5.5,-1.45,2.25,5.7,-.65,e);for(let[r,o]of[[-2.7,2.2],[2.7,2.2]])n.cyl(r,1.2,o+.3,.09,.09,2.4,5,ui),n.add(Qt(.2,0),G(r,2.5,o+.3),16731501);return n});ot("gingerbreadWin",()=>{let n=new $;return n.box(-2.1,1.1,2.2,-1,2.3,2.26,16765562),n.box(1,1.1,2.2,2.1,2.3,2.26,16765562),n.box(-.3,3.5,2.62,.3,4.1,2.68,16765562),n},{glow:!0,cast:!1,receive:!1});ot("donut",()=>{let n=new $,t=14459486;n.add(new si(1.6,.7,8,14),G(0,0,0,we/2),(i,s)=>s.y>.35?qe(ft):qe(t));let e=Ae(11);for(let i=0;i<14;i++){let s=e()*J,r=1.6+(e()-.5)*.7;n.add(new Mn(.34,.08,.08),G(Math.cos(s)*r,.62,Math.sin(s)*r,0,-s+e(),0),[16773792,8050943,16183264,10286490,16739179][i%5])}return n});ot("iceCreamCone",()=>{let n=new $;return n.add(new de(1.2,3.6,10),G(0,1.8,0,we,0,0),t=>Math.floor(t.y*1.8)+Math.floor((Math.atan2(t.z,t.x)+we)/(J/10))&1?qe(14263386):qe(12618302)),n.add(Qt(1.35,1),G(0,4.35,0),ft),n.add(new si(1.15,.28,6,12),G(0,3.85,0,we/2),ft),n.add(Qt(1.1,1),G(.05,5.7,0),16773334),n.add(new si(.95,.24,6,12),G(0,5.3,0,we/2),16773334),n.add(Qt(.3,1),G(0,6.85,0),14036282),n.cyl(.06,7.2,0,.015,.015,.5,3,3824170,0,0,.3),n});ot("rainbowGate",()=>{let n=new $;[15221311,15895086,16175674,5817434,4172008,5071574,10115286].forEach((e,i)=>{let s=11.9-i*.7;n.add(new si(s,.42,5,22,we),G(0,0,0),e)});for(let e of[-1,1])n.add(Qt(2.4,1),G(e*10.6,.8,0,0,.5,0,1.15,.8,1),ui),n.add(Qt(1.7,1),G(e*12.2,.4,1.6,0,1.5,0,1,.8,1),ui),n.add(Qt(1.5,1),G(e*9,.5,-1.4,0,2.5,0,1,.7,1),15919871);return n},{keep:!0});ot("candyFlower",()=>{let n=new $,t=1.6;n.cyl(0,t/2,0,.04,.05,t,5,7061354);for(let e=0;e<7;e++){let i=e/7*J;n.add(new de(.2,.7,4),G(Math.cos(i)*.3,t+.06,Math.sin(i)*.3,-Math.sin(i)*1.3,0,Math.cos(i)*1.3),ft)}return n.add(Qt(.17,0),G(0,t+.1,0),16765498),n.add(new de(.2,.35,4),G(.45,.45,0,0,0,-.5),7061354),n},{small:!0,cast:!1});ot("marshmallow",()=>{let n=new $;return[[0,0,.5,.8],[.8,.3,.42,.7],[-.4,.8,.45,.6]].forEach(([t,e,i,s],r)=>{n.cyl(t,s/2,e,i,i,s,8,(o,a)=>a.y>.5?qe(16774390):qe(ft))}),n},{small:!0});ot("rockCandy",()=>{let n=new $,t=Ae(31);n.add(new me(.55,.7,2.6,6),G(0,1.3,0,.05,.3,-.04),ft),n.add(new de(.55,.9,6),G(0,3.05,0,.05,.3,-.04),ft);for(let e=0;e<5;e++){let i=e/5*J+t(),s=1+t()*1.4,r=new me(.28,.38,s,6);n.add(r,G(Math.cos(i)*.8,s/2,Math.sin(i)*.8,Math.sin(i)*.5,i,-Math.cos(i)*.5),ft),n.add(new de(.28,.4,6),G(Math.cos(i)*(.8+Math.sin(i)*0),s+.15,Math.sin(i)*.8,0,i,0),ft)}return n});var db=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,vf=(()=>{let n=Gr(new fn({vertexColors:!0})),t=n.onBeforeCompile;return n.onBeforeCompile=(e,i)=>{t(e,i),e.uniforms.uLamp=sr.uLamp,e.uniforms.uHdr=fs,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;
varying vec3 vNrm;
varying vec2 vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vLocal = position * isc;
        vNrm = normal;
        vSeed = vec2(floor(mod(instanceMatrix[3].x * 0.173 + instanceMatrix[3].z * 0.311, 251.0)), isc.y);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLamp;
uniform float uHdr;
varying vec3 vLocal;
varying vec3 vNrm;
varying vec2 vSeed;`+db).replace("diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);",`diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);
        vec3 winGlow = vec3(0.0);
        float sideFace = step(abs(vNrm.y), 0.5);
        if (sideFace > 0.5) {
          float hh = vSeed.y;
          float across = abs(vNrm.x) > 0.5 ? vLocal.z : vLocal.x;
          vec2 cell = vec2(across / 2.7, vLocal.y / 3.6);
          vec2 id = floor(cell);
          vec2 f = fract(cell);
          float body = step(4.2, vLocal.y) * step(vLocal.y, hh - 2.2);
          float pane = step(0.2, f.x) * step(f.x, 0.8) * step(0.26, f.y) * step(f.y, 0.78) * body;
          vec3 nq = floor(vNrm + 0.5);
          float sd = floor(vSeed.x + 0.5);
          float rnd = h21(id + sd * 3.7 + nq.x * 5.0 + nq.z * 11.0);
          float lit = step(1.0 - (0.16 + 0.5 * uLamp), rnd);
          float tone = h21(id * 1.7 + sd);
          vec3 wc = tone < 0.5 ? vec3(1.0, 0.68, 0.28) : (tone < 0.72 ? vec3(0.2, 0.78, 1.0) : (tone < 0.88 ? vec3(1.0, 0.28, 0.72) : vec3(0.42, 1.0, 0.52)));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.045, 0.085), pane * (1.0 - lit) * 0.92);
          winGlow = wc * pane * lit * (0.3 + 0.55 * uLamp);
          // neon band under the parapet
          float band = step(hh - 1.5, vLocal.y) * step(vLocal.y, hh - 0.95);
          float ph = h21(vec2(sd, 3.1));
          vec3 nc = ph < 0.34 ? vec3(1.0, 0.2, 0.7) : (ph < 0.67 ? vec3(0.2, 0.85, 1.0) : vec3(1.0, 0.6, 0.15));
          float on = step(0.35, h21(vec2(sd, 9.7)));
          winGlow += nc * band * on * (0.5 + 0.9 * uLamp);
          // street glow washes the lower facade so towers read as colour, not black
          float up = 1.0 - smoothstep(0.0, hh, vLocal.y);
          winGlow += diffuseColor.rgb * (0.12 + 0.55 * up) * uLamp * (1.0 - pane);
          // dark podium
          diffuseColor.rgb *= mix(0.6, 1.0, step(3.4, vLocal.y));
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += winGlow;`).replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
        gl_FragColor.rgb += winGlow * 1.5 * uHdr;`)},n.customProgramCacheKey=()=>"tower-v2",n})();function Ep(n,t,e,i,s){let r=Gr(n),o=r.onBeforeCompile;return r.onBeforeCompile=(a,c)=>{o(a,c),a.uniforms.uTime=sr.uTime,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        float lowK = 1.0 - clamp(position.y / ${s.toFixed(2)}, 0.0, 1.0);
        transformed.y += sin(uTime * 1.4 + ph) * ${e.toFixed(2)};
        transformed.x += sin(uTime * 2.3 + position.y * 2.0 + ph) * ${i.toFixed(2)} * lowK;
        transformed.z += cos(uTime * 1.9 + position.y * 1.6 + ph) * ${i.toFixed(2)} * lowK;`)},r.customProgramCacheKey=()=>t,r}var pb=Ep(new wn({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1}),"ghost-v1",.22,.12,2.6),mb=Ep(new wn({vertexColors:!0}),"wisp-v1",.3,0,1);ot("tower",()=>{let n=new $;return n.box(-.5,0,-.5,.5,1,.5,{side:ft,top:3748687,bottom:1118232}),n},{mat:vf});ot("towerStep",()=>{let n=new $;return n.box(-.5,0,-.5,.5,.62,.5,{side:ft,top:3748687,bottom:1118232}),n.box(-.34,.62,-.34,.34,1,.34,{side:ft,top:3748687,bottom:1118232}),n},{mat:vf});ot("towerCrown",()=>{let n=new $;return n.box(-.5,0,-.5,.5,.8,.5,{side:ft,top:3748687,bottom:1118232}),n.box(-.26,.8,-.26,.26,1,.26,{side:ft,top:3748687,bottom:1118232}),n},{mat:vf});ot("antenna",()=>{let n=new $;return n.cyl(0,3.5,0,.12,.2,7,5,6974082),n.cyl(0,2.5,0,.04,.04,3,4,6974082,0,0,we/2),n.box(-.9,5.2,-.04,.9,5.3,.04,6974082),n},{cast:!1});ot("antennaLamp",()=>{let n=new $;return n.add(Qt(.32,0),G(0,7.2,0),16727357),n},{glow:!0,cast:!1,receive:!1});ot("roofTank",()=>{let n=new $;n.cyl(0,2.4,0,1.5,1.5,2.4,8,8022626),n.cone(0,4.1,0,1.7,1,8,5917252);for(let[t,e]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([t,0,e],[t*.9,1.2,e*.9],.12,.12,4868696);return n},{cast:!1});ot("acUnit",()=>{let n=new $;return n.box(-1.2,0,-.8,1.2,1.1,.8,9079452),n.cyl(-.5,1.15,0,.5,.5,.06,10,3816008),n.cyl(.6,1.15,0,.4,.4,.06,10,3816008),n},{cast:!1,small:!0});ot("billboard",()=>{let n=new $;n.box(-4.2,3,-.25,4.2,8,.25,1381151);for(let t of[-3,3])n.box(t-.15,0,-.15,t+.15,3.1,.15,2762808);return n},{cast:!1});ot("billboardGlow",()=>{let n=new $,t=.12;n.box(-3.9,3.3,.25,3.9,7.7,.32,ft);for(let e of[4.1,5.3,6.5])n.box(-3.2,e,.32,3.2-(e>6?2:0),e+.55,.36,new it(.02,.02,.05));return n},{glow:!0,cast:!1,receive:!1});ot("streetLamp",()=>{let n=new $;return n.cyl(0,3,0,.09,.14,6,6,4868700),n.beam([0,5.9,0],[1.3,6.2,0],.1,.1,4868700),n},{cast:!1,small:!0});ot("streetLampGlow",()=>{let n=new $;return n.box(1,6.05,-.22,1.7,6.17,.22,16773320),n},{glow:!0,cast:!1,receive:!1,small:!0});ot("car",()=>{let n=new $;n.box(-.9,.3,-2.1,.9,.95,2.1,ft),n.box(-.78,.95,-1,.78,1.45,1.1,1382952);for(let t of[-1,1])for(let e of[-1.3,1.3])n.cyl(t*.88,.32,e,.33,.33,.24,8,1381658,0,0,we/2);return n},{cast:!1,small:!0});ot("carLights",()=>{let n=new $;for(let t of[-1,1])n.box(t*.6-.15,.55,2.1,t*.6+.15,.75,2.14,16773824),n.box(t*.6-.16,.6,-2.14,t*.6+.16,.72,-2.1,16722474);return n},{glow:!0,cast:!1,receive:!1,small:!0});ot("neonTree",()=>{let n=new $;return n.cyl(0,1.1,0,.12,.2,2.2,5,2761280),[[0,3.1,0,1.3],[.7,2.5,.3,.8],[-.7,2.7,-.2,.9]].forEach(([t,e,i,s])=>n.add(Qt(s,1),G(t,e,i),ft)),n},{glow:!0,cast:!1,receive:!1});ot("neonRing",()=>{let n=new $;return n.add(new si(16,.55,5,28),G(0,0,0),ft),n.add(new si(12.5,.3,5,28),G(0,0,0),15130879),n},{glow:!0,cast:!1,receive:!1,keep:!0});ot("needle",()=>{let n=new $,t=9078438;return n.cyl(0,52,0,1.4,2.6,104,8,t),n.cyl(0,3,0,4.2,5.4,6,8,5920366),n.add(Qt(1,1),G(0,108,0,0,0,0,13,3.2,13),t),n.cyl(0,111.6,0,7,11,.8,12,2762816),n.cyl(0,114,0,3,4,4.5,10,5591674),n.cyl(0,124,0,.18,.5,18,5,t),n},{keep:!0});ot("needleGlow",()=>{let n=new $;return n.cyl(0,108.2,0,11.6,11.6,.9,16,6742271),n.cyl(0,105.6,0,8.5,8.5,.4,16,16734928),n.add(Qt(.9,0),G(0,133.5,0),16727357),n},{glow:!0,cast:!1,receive:!1,keep:!0});ot("ferrisFrame",()=>{let n=new $,t=6973064,e=27;for(let i of[-3,3])n.beam([-13,0,i],[0,e,i],1.1,1.1,t),n.beam([13,0,i],[0,e,i],1.1,1.1,t),n.beam([-9.6,6,i],[9.6,6,i],.7,.7,t);return n.beam([0,e,-3.4],[0,e,3.4],1.4,1.4,3815512),n.box(-15,0,-4.5,15,1,4.5,3025988),n},{keep:!0});ot("ferrisWheel",()=>{let n=new $,t=27,e=22;for(let i=0;i<16;i++){let s=i/16*J;for(let a of[-1.6,1.6])n.beam([0,t,a],[Math.cos(s)*e,t+Math.sin(s)*e,a],.28,.28,8025754);let r=Math.cos(s)*e,o=t+Math.sin(s)*e;n.box(r-1.4,o-3,-1.7,r+1.4,o-.4,1.7,ft),n.box(r-1.5,o-.5,-1.8,r+1.5,o-.2,1.8,2762816),n.beam([r,o-.4,-1.5],[r,o,-1.5],.1,.1,8025754),n.beam([r,o-.4,1.5],[r,o,1.5],.1,.1,8025754)}return n},{keep:!0});ot("ferrisGlow",()=>{let n=new $,t=27,e=22;for(let i of[-1.6,1.6])n.add(new si(e,.4,4,40),G(0,t,i),i<0?16734928:6742271);for(let i=0;i<16;i++){let s=i/16*J;n.add(Qt(.45,0),G(Math.cos(s)*e,t+Math.sin(s)*e,0),[16765498,16734928,6742271][i%3])}return n.add(Qt(1.3,1),G(0,t,0),16770720),n},{glow:!0,cast:!1,receive:!1,keep:!0});function gb(n){return()=>{let t=new $,e=Ae(700+n),i=[6.2,8.4,4.6][n],s=[.7,1.4,.4][n],r=[],o=[];for(let c=0;c<=5;c++){let l=c/5;r.push([s*Math.sin(l*3.1)*.5,i*l,s*.4*Math.sin(l*5.3)]),o.push(.42*(1-l*.78)+.05)}hi(t,r,o,6,ft,!1);let a=[4,6,3][n];for(let c=0;c<a;c++){let l=.35+c/a*.6,h=r[Math.min(5,Math.floor(l*5))],u=c*2.4+e(),f=(1.6+e()*1.8)*(1.15-l*.55),d=Math.cos(u),m=Math.sin(u),x=[h[0]+d*f*.5,h[1]+f*.45,h[2]+m*f*.5],g=[x[0]+d*f*.5,x[1]+f*.5,x[2]+m*f*.5];hi(t,[h,x,g],[.14,.1,.04],5,ft,!0);let p=[x[0]+d*f*.35-m*.4,x[1]+f*.55,x[2]+m*f*.35+d*.4];hi(t,[x,p],[.08,.025],4,ft,!0)}return t}}for(let n=0;n<3;n++)ot("deadTree"+n,gb(n));ot("willow",()=>{let n=new $,t=Ae(81);hi(n,[[0,0,0],[.3,1.8,.1],[-.1,3.4,0],[.2,4.4,0]],[.55,.42,.32,.28],6,5917266,!1),n.add(Qt(2.6,1),G(.2,5,0,0,0,0,1,.5,1),ft);for(let e=0;e<18;e++){let i=e/18*J+t()*.3,s=1.6+t()*1.5,r=3.2+t()*1.8,o=[.2+Math.cos(i)*s,4.9,Math.sin(i)*s],a=[o[0]+Math.cos(i)*.5,o[1]-r*.5,o[2]+Math.sin(i)*.5],c=[a[0]+Math.cos(i)*.15,o[1]-r,a[2]+Math.sin(i)*.15];la(n,[o,a,c],l=>.42*(1-l*.85),[-Math.sin(i),0,Math.cos(i)],ft,ft)}return n});function xb(n){return()=>{let t=new $,e=5204554;return n===0?(t.box(-.55,0,-.14,.55,1.1,.14,ft),t.add(new me(.55,.55,.28,10,1,!1,0,we),G(0,1.1,0,we/2,0,we/2),ft),t.box(-.7,0,-.4,.7,.14,.4,e)):n===1?(t.box(-.18,0,-.14,.18,1.7,.14,ft),t.box(-.55,1.05,-.14,.55,1.4,.14,ft),t.box(-.6,0,-.5,.6,.16,.5,e)):n===2?(t.add(new me(.2,.36,2.1,4),G(0,1.15,0,0,we/4,0),ft),t.add(new de(.2,.4,4),G(0,2.4,0,0,we/4,0),ft),t.box(-.55,0,-.55,.55,.3,.55,e)):(t.box(-.5,0,-.1,.5,.8,.1,ft),t.box(-.45,0,-.4,.45,.1,.5,e),t.box(-.35,.02,.2,.35,.18,1.3,6973044)),t}}for(let n=0;n<4;n++)ot("tomb"+n,xb(n),{small:!1});ot("crypt",()=>{let n=new $,t=ft,e=2762292;n.box(-3.2,0,-3.6,3.2,3.8,3.4,t),n.box(-3.5,3.8,-3.9,3.5,4.2,3.7,6973050),n.tri([-3.3,4.2,3.7],[3.3,4.2,3.7],[0,5.9,3.7],t),n.tri([3.3,4.2,-3.9],[-3.3,4.2,-3.9],[0,5.9,-3.9],t),n.quad([-3.5,4.2,-3.9],[-3.5,4.2,3.7],[0,5.9,3.7],[0,5.9,-3.9],4867672),n.quad([3.5,4.2,3.7],[3.5,4.2,-3.9],[0,5.9,-3.9],[0,5.9,3.7],4078158),n.box(-1,0,3.35,1,2.9,3.45,e);for(let i of[-2.4,-1.4,1.4,2.4])n.cyl(i,1.9,3.75,.22,.22,3.8,6,10131112);return n.box(-3,0,3.4,3,.25,4.4,6973050),n.add(Qt(.35,0),G(0,6.2,3.7),10131112),n});ot("cryptGlow",()=>{let n=new $;return n.box(-.8,.1,3.4,.8,2.7,3.47,7208880),n},{glow:!0,cast:!1,receive:!1});ot("ironFence",()=>{let n=new $,t=6973050;n.box(-2,.35,-.04,2,.5,.04,t),n.box(-2,1.05,-.04,2,1.2,.04,t);for(let e=0;e<12;e++){let i=-1.95+e*.35454545454545455;n.box(i-.03,0,-.03,i+.03,1.35,.03,t),n.cone(i,1.45,0,.06,.2,4,t)}for(let e of[-2,2])n.box(e-.1,0,-.1,e+.1,1.7,.1,5920362),n.add(Qt(.12,0),G(e,1.8,0),5920362);return n},{cast:!1,small:!0});ot("jackOLantern",()=>{let n=new $;return n.add(Qt(.7,1),G(0,.55,0,0,0,0,1.15,.85,1),ft),n.cyl(.02,1.15,0,.06,.1,.25,5,3824170),n},{small:!0});ot("jackGlow",()=>{let n=new $,t=.62,e=16761914;return n.tri([-.4,t+.08,.98],[-.14,t+.08,1.02],[-.27,t+.32,1],e),n.tri([.14,t+.08,1.02],[.4,t+.08,.98],[.27,t+.32,1],e),n.quad([-.35,t-.3,.97],[.35,t-.3,.97],[.3,t-.12,1],[-.3,t-.12,1],e),n},{glow:!0,cast:!1,receive:!1,small:!0});ot("ghost",()=>{let n=new $,t=2.2;n.add(new sn(.62,10,6,0,J,0,we/2),G(0,1.45,0,0,0,0,1,1.05,1),ft);let e=new me(.62,.78,1.25,10,2,!0),i=e.attributes.position;for(let s=0;s<i.count;s++)if(i.getY(s)<-.4){let r=Math.atan2(i.getZ(s),i.getX(s));i.setY(s,i.getY(s)-.28*(.5+.5*Math.cos(r*4)))}n.add(e,G(0,.85,0),ft);for(let s of[-1,1])n.add(Qt(.1,0),G(s*.2,1.6,.54,0,0,0,1,1.5,.6),1052696),n.beam([s*.6,1.1,.1],[s*.95,1.3+(s>0?.25:-.1),.35],.16,.16,ft);return n.add(Qt(.1,0),G(0,1.28,.58,0,0,0,1.4,1,.6),1052696),n},{mat:pb,cast:!1,receive:!1});ot("hauntedMansion",()=>{let n=new $,t=7170178,e=3486282,i=4865870;n.box(-9,-6,-6,9,.1,6,5920362),n.box(-8,0,-5.5,8,7.5,5.5,t),n.box(-7,7.5,-5,7,11.8,5,7828110);let s=(a,c,l,h,u,f,d,m)=>{n.quad([a,l,u-h],[a,l,f+h],[a,l+d,(u+f)/2],[a,l+d,(u+f)/2],m)},r=[[-8.6,7.5,-5.9],[8.6,7.5,-5.9],[0,10.4,0],[8.6,7.5,5.9],[-8.6,7.5,5.9]];n.tri(r[0],r[1],r[2],e),n.tri(r[1],r[3],r[2],2894398),n.tri(r[3],r[4],r[2],e),n.tri(r[4],r[0],r[2],2894398);let o=[[-7.6,11.8,-5.4],[7.6,11.8,-5.4],[7.6,11.8,5.4],[-7.6,11.8,5.4]];n.quad(o[0],o[3],[-7.6,15.6,0],[-7.6,15.6,0],e),n.tri(o[3],o[2],[0,16.4,0],e),n.tri(o[2],o[1],[0,16.4,0],2894398),n.tri(o[1],o[0],[0,16.4,0],e),n.tri(o[0],o[3],[0,16.4,0],2894398),n.box(-2.6,0,5.2,2.6,17.5,9.6,t),n.cone(0,21.2,7.4,4.2,7.4,4,e,0,we/4,0),n.cyl(0,25.9,7.4,.06,.06,2.6,4,2762810),n.box(-4,0,9.6,4,.3,12.2,5920362);for(let a of[-3.5,-1.2,1.2,3.5])n.cyl(a,2,11.7,.22,.22,3.8,6,9078428);n.box(-4.2,3.9,9.4,4.2,4.4,12.4,i),n.box(-1,.3,9.55,1,3.2,9.65,1841190);for(let a of[-5.5,5.2])n.box(a-.7,8.5,-2.5,a+.7,13.2,-1.2,4867680);for(let a of[-6,6])n.box(a-1.4,0,5.4,a+1.4,4.2,6.8,t);return n},{keep:!0});ot("mansionGlow",()=>{let n=new $,t=16765802,e=9306032;for(let i of[-6,6])for(let s of[1.3,5.2])n.box(i-.6,s,5.53+(s<2?1.3:0),i+.6,s+1.7,5.57+(s<2?1.3:0),s<2?t:e);for(let i of[-3.2,3.2])n.box(i-.6,3,5.52,i+.6,5,5.56,t);for(let i of[-4.6,0,4.6])n.box(i-.55,8.6,5.02,i+.55,10.6,5.06,e);return n.box(-.7,12.4,9.55,.7,14.4,9.61,16769946),n.box(-.7,7,9.62,.7,9,9.66,t),n.add(Qt(.9,1),G(0,16,9.6),12124112),n},{glow:!0,cast:!1,receive:!1,keep:!0});ot("glowShroom",()=>{let n=new $;n.cyl(0,.45,0,.1,.16,.9,6,13625566),n.add(new sn(.6,10,5,0,J,0,we/2),G(0,.85,0,0,0,0,1,.75,1),ft);for(let t=0;t<5;t++){let e=t*1.7;n.add(Qt(.07,0),G(Math.cos(e)*.34,1.12-t*.04,Math.sin(e)*.34),15138802)}return n},{glow:!0,cast:!1,receive:!1,small:!0});ot("lanternPost",()=>{let n=new $,t=6973050;return n.cyl(0,1.5,0,.07,.12,3,6,t),n.cyl(0,.2,0,.2,.28,.4,6,t),hi(n,[[0,2.9,0],[.3,3.35,0],[.8,3.45,0],[1.1,3.25,0]],[.05,.05,.04,.04],4,t,!0),n.box(.92,2.55,-.18,1.28,2.68,.18,t),n.box(.92,2.68,-.02,1.28,3.25,.02,t),n.cone(1.1,3.2,0,.28,.28,4,t,0,we/4,0),n},{cast:!1,small:!0});ot("lanternGlow",()=>{let n=new $;return n.box(.95,2.7,-.15,1.25,3.1,.15,16762458),n},{glow:!0,cast:!1,receive:!1,small:!0});ot("cauldron",()=>{let n=new $;n.add(Qt(.9,1),G(0,.85,0,0,0,0,1,.78,1),3025978),n.cyl(0,1.5,0,.78,.7,.14,10,1973288);for(let t=0;t<3;t++){let e=t/3*J+.5;n.beam([Math.cos(e)*.6,.5,Math.sin(e)*.6],[Math.cos(e)*.95,0,Math.sin(e)*.95],.12,.12,1973288)}for(let t=0;t<4;t++){let e=t/4*J;n.beam([Math.cos(e)*.7,.1,Math.sin(e)*.7],[Math.cos(e+.5)*.2,.25,Math.sin(e+.5)*.2],.12,.12,5914672)}return n},{small:!0});ot("cauldronGlow",()=>{let n=new $;n.cyl(0,1.52,0,.64,.64,.05,10,7208826),n.add(Qt(.12,0),G(.2,1.65,.1),12124080),n.add(Qt(.09,0),G(-.25,1.75,-.05),12124080);for(let t=0;t<4;t++){let e=t/4*J+.8;n.cone(Math.cos(e)*.6,.28,Math.sin(e)*.6,.12,.45,4,t&1?16742938:16761914)}return n},{glow:!0,cast:!1,receive:!1,small:!0});ot("scarecrow",()=>{let n=new $,t=8019524;n.cyl(0,1.4,0,.05,.07,2.8,5,t),n.cyl(0,2.05,0,.045,.045,2,5,t,0,0,we/2),n.add(new de(.45,1.2,6),G(0,1.9,0),ft),n.add(Qt(.3,1),G(0,2.75,.02),14139530),n.add(new de(.3,.55,6),G(0,3.12,0),2762292),n.cyl(0,2.92,0,.45,.45,.05,8,2762292);for(let e of[-1,1]){n.add(Qt(.1,0),G(e*.12,2.8,.27),1381658);for(let i=0;i<4;i++)n.add(new de(.03,.4,3),G(e*(1+i*.03),2-i*.07,0,0,0,e*(we/2+i*.4-.5)),15255642)}return n},{small:!0});ot("candles",()=>{let n=new $;return[[0,0,.5],[.22,.12,.32],[-.2,.15,.4],[.05,-.2,.26]].forEach(([t,e,i])=>{n.cyl(t,i/2,e,.045,.05,i,5,15722188),n.cone(t,i+.08,e,.035,.14,4,16761914)}),n},{glow:!0,cast:!1,receive:!1,small:!0});ot("wisp",()=>{let n=new $;return n.add(Qt(.22,1),G(0,1.2,0),ft),n.add(Qt(.12,0),G(.18,.88,0),ft),n.add(Qt(.08,0),G(-.1,.65,.1),ft),n},{mat:mb,cast:!1,receive:!1,small:!0});ot("standingStone",()=>{let n=new $,t=Ae(14),e=new me(.7,1.05,4.2,5);return n.add(e,G(0,2.1,0,.04,.5,-.05),i=>Fe(i.x*2,i.y*1.5+i.z)>.25?qe(6715786):qe(ft)),n.add(new de(.7,.8,5),G(0,4.55,0,.04,.5,-.05),ft),n.add(Qt(.7,0),G(.8,.2,.6,0,t(),0,1,.5,1),5204554),n});var Lt=(n,t)=>n[Math.min(n.length-1,Math.floor(t*n.length))];function Wr(n){return n.river>.03&&n.riverY!==void 0?n.riverY:Ye}var oi=Un();function An(n){return n.track.frameAt(n.s,oi),Math.atan2(oi.pos.x-n.x,oi.pos.z-n.z)}function ai(n,t,e,i,s,r,o=1.2,a=1e9){for(let c=0;c<e;c++){let l=t.x0+12+n.r()*(_e-24),h=t.z0+12+n.r()*(_e-24);n.at(l,h);let u=n.h-Wr(n);if(!(n.d<i||n.d>s||n.slope>r||n.bridge>.05||n.tunnel>.05||u<o||u>a)&&!n.coll.blocked(l,h,4))return!0}return!1}var Yc=(n,t,e)=>t>=n.x0&&t<n.x0+_e&&e>=n.z0&&e<n.z0+_e;function ca(n,t,e,i={}){n.frameAt(t*n.L,oi),i.x=oi.pos.x+oi.right.x*e,i.z=oi.pos.z+oi.right.z*e,i.y=oi.pos.y,i.along=Math.atan2(oi.tan.x,oi.tan.z);let s=e>=0?-1:1;return i.face=Math.atan2(oi.right.x*s,oi.right.z*s),i.rx=oi.right.x,i.rz=oi.right.z,i}var Tp={},_b={h:0,slope:0};function yb(n,t,e,i=_b){let s=n.field,r=2.5;return i.h=s.height(t,e),i.slope=Math.hypot(s.height(t+r,e)-s.height(t-r,e),s.height(t,e+r)-s.height(t,e-r))/(2*r),i}function cn(n,t,e,i,s,r=null){let o=ca(n.track,e,i,Tp);if(r&&r.maxSlope!==void 0){let a=!1,c=r.minLat??0;for(let l of[1,.88,.76,.66,.58,.5]){if(Math.abs(i*l)<c)break;o=ca(n.track,e,i*l,Tp);let h=yb(n,o.x,o.z);if(h.slope<=r.maxSlope&&Math.abs(h.h-o.y)<=(r.maxDy??6)){a=!0;break}}if(!a)return!1}if(!Yc(t,o.x,o.z))return!1;if(n.at(o.x,o.z),o.base=n.h,r&&r.base){let a=r.base;for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]])o.base=Math.min(o.base,n.field.height(o.x+c*a,o.z+l*a))}return s(n,o),!0}function zn(n,t,e,i,s,r,o,a,c=null){n.add(t,i,s,r,o,a,c),n.add(e,i,s,r,o,a,c)}var Ki=Math.PI,Dp={special(n,t){if(n.w[2]<.25)return;let e=Be(t.cx*7+11,t.cz*5+3);if(e<.13&&ai(n,t,14,24,85,.12)){let s=An(n),r=1+n.r()*.3;if(zn(n,"iglu","igluGlow",n.x,n.h-.25,n.z,r,s),n.coll.blockers.push({x:n.x,z:n.z,r:5.5}),n.add("snowman",n.x+Math.cos(s)*6,n.h,n.z-Math.sin(s)*6,1+n.r()*.2,s+.3),n.r()<.6){let o=n.x-Math.cos(s)*7.5,a=n.z+Math.sin(s)*7.5;n.at(o,a),n.slope<.3&&(zn(n,"iglu","igluGlow",o,n.h-.25,a,.8,s+.4),n.coll.blockers.push({x:o,z:a,r:4.5}))}}else if(e>.86&&ai(n,t,14,30,120,.2)){n.add("iceSpire",n.x,n.h-.6,n.z,.7+n.r()*.7,n.r()*J),n.coll.blockers.push({x:n.x,z:n.z,r:5});for(let s=0;s<4;s++){let r=n.r()*J,o=3+n.r()*4;n.add("iceCrystal",n.x+Math.cos(r)*o,n.h-.2,n.z+Math.sin(r)*o,.7+n.r()*.9,n.r()*J),n.add("iceGlow",n.x+Math.cos(r)*o,n.h-.2,n.z+Math.sin(r)*o,1.2,n.r()*J)}}let i={maxSlope:.8,maxDy:9,base:3.2,minLat:12};cn(n,t,.2765,-25,(s,r)=>{zn(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.5,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:6})},i),cn(n,t,.2745,-24,(s,r)=>{zn(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.3,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:5.5})},i),cn(n,t,.2785,26,(s,r)=>{zn(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.25,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:5})},i),cn(n,t,.2755,22,(s,r)=>{s.add("snowman",r.x,s.h,r.z,1.3,r.face),s.add("penguin",r.x+2,s.h,r.z+1,1,r.face+2)},i),cn(n,t,.292,50,(s,r)=>{s.add("iceSpire",r.x,s.h-.8,r.z,1.6,.4),s.coll.blockers.push({x:r.x,z:r.z,r:8})},{maxSlope:.5,maxDy:40})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.9)return;let e=pt(-.3,.35,Fe(n.x*.008+90,n.z*.008+5)),i=pt(7.2,24,n.d),s=pt(45,140,n.h-n.ty),r=.52*(.2+.8*e)*(.25+.75*i)*(1-.85*s)*t;if(n.r()>r||n.coll.blocked(n.x,n.z,1.5))return;let o=n.r(),a=.85+n.r()*.8,c=n.h-.2;o<.74?n.add("snowPine"+Math.floor(n.r()*3),n.x,c,n.z,a,n.r()*J,null,a*(.9+n.r()*.3)):o<.82?n.add("iceCrystal",n.x,n.h-.1,n.z,.8+n.r()*1.1,n.r()*J):o<.97?n.add("rockSnow",n.x,n.h-.2,n.z,.9+n.r()*1.8,n.r()*J):n.add("iceSpire",n.x,n.h-.6,n.z,.6+n.r()*.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=pt(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.15*e*t;if(s<r)n.add("snowDrift",n.x,i-.12,n.z,.6+n.r()*.9,n.r()*J);else if(s<(r+=.1*e*t))n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([15397887,14215418,16054783],n.r()));else if(s<(r+=.012*e))n.add("iceGlow",n.x,i,n.z,.8+n.r()*1,n.r()*J),n.add("iceCrystal",n.x,i-.05,n.z,.35+n.r()*.4,n.r()*J);else if(s<(r+=.006*e)){let o=An(n),a=1+Math.floor(n.r()*3);for(let c=0;c<a;c++)n.add("penguin",n.x+(n.r()-.5)*2.5,i,n.z+(n.r()-.5)*2.5,.9+n.r()*.3,o+(n.r()-.5)*1.2)}else s<(r+=.003*e)?n.add("snowman",n.x,i,n.z,.9+n.r()*.4,An(n)+(n.r()-.5)):s<(r+=.02*e)&&n.add("rockSnow",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J)}},Ap=[5937738,6989902,4885072,8038474,6266730],vb=[13197359,14715466,11553320,14250044],bf=[13128762,4884152,14262330,9067162],Np={special(n,t){if(n.w[3]<.25)return;let e=Be(t.cx*5+17,t.cz*3+5);if(e<.06&&ai(n,t,14,30,90,.14)){let s=An(n);n.add("windmill",n.x,n.h-.1,n.z,1.1,s+n.r()),n.coll.blockers.push({x:n.x,z:n.z,r:4})}else e>.94&&ai(n,t,14,30,100,.14)?(n.add("waterTower",n.x,n.h-.1,n.z,1,n.r()*J),n.coll.blockers.push({x:n.x,z:n.z,r:4})):e>.4&&e<.46&&ai(n,t,14,25,80,.12)&&(n.add("wagon",n.x,n.h,n.z,1.1,n.r()*J),n.add("totem",n.x+6,n.h,n.z+3,1+n.r()*.4,An(n)),n.coll.blockers.push({x:n.x,z:n.z,r:6}));let i={maxSlope:.55,maxDy:10,base:5,minLat:13};cn(n,t,.4025,-22,(s,r)=>{zn(s,"saloon","saloonWin",r.x,r.base-.2,r.z,1,r.face,bf[0]),s.coll.blockers.push({x:r.x,z:r.z,r:9})},i),cn(n,t,.4062,-22,(s,r)=>{zn(s,"saloon","saloonWin",r.x,r.base-.2,r.z,.85,r.face,bf[1]),s.coll.blockers.push({x:r.x,z:r.z,r:8})},i),cn(n,t,.3985,-22,(s,r)=>{zn(s,"saloon","saloonWin",r.x,r.base-.2,r.z,.9,r.face,bf[2]),s.coll.blockers.push({x:r.x,z:r.z,r:8})},i),cn(n,t,.404,28,(s,r)=>{s.add("waterTower",r.x,r.base-.1,r.z,1.2,.3),s.coll.blockers.push({x:r.x,z:r.z,r:5})},i),cn(n,t,.409,30,(s,r)=>{s.add("windmill",r.x,r.base-.1,r.z,1.25,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:4})},i),cn(n,t,.3995,22,(s,r)=>{s.add("wagon",r.x,r.base,r.z,1.2,r.face+1.6)},i),cn(n,t,.4115,-18,(s,r)=>{s.add("totem",r.x,r.base,r.z,1.3,r.face)},i),cn(n,t,.428,0,(s,r)=>{s.add("stoneArch",r.x,r.y-.7,r.z,1,r.along)}),cn(n,t,.372,0,(s,r)=>{s.add("stoneArch",r.x,r.y-.7,r.z,.9,r.along)})},big(n,t){if(n.d<8||n.bridge>.3||n.tunnel>.2)return;let e=1-pt(.25,.75,n.slope),i=pt(8,28,n.d),s=n.r(),r=n.h-.15;if(s<.45){if(n.slope>.6||n.r()>.075*(.3+.7*i)*t||n.coll.blocked(n.x,n.z,1.5))return;n.add("cactus"+Math.floor(n.r()*3),n.x,r,n.z,.8+n.r()*.7,n.r()*J,Lt(Ap,n.r()))}else if(s<.62){if(n.slope>.5||n.d<20||n.r()>.16*e*t||n.coll.blocked(n.x,n.z,3))return;n.add("hoodoo",n.x,n.h-.5,n.z,.9+n.r()*1.5,n.r()*J,Lt(vb,n.r()))}else if(s<.97){if(n.r()>.34*(.2+.8*pt(.1,.6,n.slope)+.2*i)*t||n.coll.blocked(n.x,n.z,1.5))return;n.add("rockRed",n.x,n.h-.25,n.z,.9+n.r()*2.4,n.r()*J)}else n.r()<.3*t&&n.add("yucca",n.x,r,n.z,1+n.r()*.7,n.r()*J,Lt([6982226,8034904],n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=pt(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.05*e*t;s<r?n.add("yucca",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([6982226,8034904],n.r())):s<(r+=.014*e)?n.add("barrelCactus",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Lt(Ap,n.r())):s<(r+=.012*e)?n.add("tumbleweed",n.x,i,n.z,.7+n.r()*.8,n.r()*J):s<(r+=.05*e)?n.add("grass",n.x,i,n.z,.6+n.r()*.7,n.r()*J,Lt([14266458,13146696,12097098],n.r())):s<(r+=.03*e)&&n.add("rockRed",n.x,i-.1,n.z,.35+n.r()*.7,n.r()*J)}},Mf=[5679162,7127108,4168262,8046670],Rp=[16734810,4175359,16765498,16747216,4186280],Zc=[16739179,5099745,16765498,16751312,8116586],bb=[16739179,16765498,16053503,5099745,16751178],Up={special(n,t){if(n.w[4]<.25)return;if(Be(t.cx*3+29,t.cz*11+7)<.3&&ai(n,t,18,22,110,.2,.4,2.8)&&n.lat>0){let i=An(n),s=1+Math.floor(n.r()*3);for(let r=0;r<s;r++){let o=n.x+(n.r()-.5)*12,a=n.z+(n.r()-.5)*12;n.at(o,a),!(n.h<Ye+.35||n.h>Ye+2.8||n.slope>.25)&&(n.add("beachUmbrella",o,n.h-.02,a,1.1+n.r()*.3,n.r()*J,Lt(Rp,n.r())),n.add("lounger",o+1.7,n.h,a+.4,1,i+(n.r()-.5)*.5,Lt(Zc,n.r())),n.add("lounger",o-1.7,n.h,a-.3,1,i+(n.r()-.5)*.5,Lt(Zc,n.r())),n.add("towel",o+.4,n.h,a+2.4,1,n.r()*3,Lt(Zc,n.r())),n.r()<.5&&n.add("sandcastle",o-3,n.h,a+2,1.2,n.r()*J,Lt(Zc,n.r())),n.coll.blockers.push({x:o,z:a,r:4}))}if(n.r()<.5){let r=n.x+9,o=n.z-3;n.at(r,o),n.h>Ye+.5&&n.h<Ye+3&&n.slope<.25&&(n.add("beachHut",r,n.h-.1,o,1.2,i,Lt(Rp,n.r())),n.add("tikiTorch",r+2.4,n.h,o+2.4,1,0),n.add("tikiFlame",r+2.4,n.h,o+2.4,1,0))}}cn(n,t,.5395,78,(i,s)=>{for(let r=0;r<5;r++){let o=r*1.3;i.add("rockCoast",s.x+Math.cos(o)*6,Ye-1.4,s.z+Math.sin(o)*6,2.2+r%2,o)}i.add("lighthouse",s.x,Ye-1.2,s.z,1,s.face+Ki),i.add("lighthouseLamp",s.x,Ye-1.2,s.z,1,s.face+Ki),i.coll.blockers.push({x:s.x,z:s.z,r:12})}),cn(n,t,.5265,26,(i,s)=>{i.add("flamingo",s.x,i.h,s.z,1.2,s.face),i.add("flamingo",s.x+2.2,i.h,s.z+1.4,1.1,s.face+.6)})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2)return;let e=n.h-Ye,i=n.h-.2;if(e<0){if(n.d>60&&n.d<340&&e<-1.3&&n.bridge<.05){let c=n.r();c<.0035*t?n.add("sailboat",n.x,Ye-.2,n.z,1.1+n.r()*.6,n.r()*J,Lt(bb,n.r()),void 0,.05,.04):c<.0035*t+.0016&&(n.add("buoy",n.x,Ye-.25,n.z,1,0),n.add("buoyLamp",n.x,Ye-.25,n.z,1,0))}return}if(n.slope>.95||e<.6)return;let s=n.lat<0,r=s?pt(8,60,-n.lat):0,o=n.r(),a=pt(7.2,22,n.d);if(s){let c=pt(-.4,.3,Fe(n.x*.01+33,n.z*.01)),l=(.2+.55*r)*(.3+.7*c)*(.25+.75*a)*t;if(n.r()>l||n.coll.blocked(n.x,n.z,1.5))return;let h=.85+n.r()*.7;o<.56?n.add("palm"+Math.floor(n.r()*3),n.x,i,n.z,h,n.r()*J,Lt(Mf,n.r())):o<.72?n.add("bananaPlant",n.x,i,n.z,h,n.r()*J,Lt(Mf,n.r())):o<.8?n.add("umbrellaTree",n.x,i,n.z,h*.9,n.r()*J,Lt([6993989,8046670,6270533],n.r())):o<.9?n.add("bush",n.x,i,n.z,.9+n.r()*1,n.r()*J,Lt([5216828,6729800],n.r())):o<.96?n.add("rockCoast",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J):n.add("rockMoss",n.x,n.h-.2,n.z,.8+n.r()*1.4,n.r()*J)}else if(e>.9){let c=.08*a*t;if(n.r()>c||n.coll.blocked(n.x,n.z,1.5))return;o<.7?n.add("palm"+Math.floor(n.r()*3),n.x,i,n.z,.85+n.r()*.6,n.r()*J,Lt(Mf,n.r())):o<.85?n.add("rockCoast",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J):n.add("bush",n.x,i,n.z,.9+n.r()*.9,n.r()*J,Lt([5216828,7319626],n.r()))}},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=n.h-Ye,i=pt(5.2,8.5,n.d),s=n.h-.03,r=n.r();if(e<-.1){e>-.8&&n.d<80&&r<.003&&n.add("flamingo",n.x,Ye-.35,n.z,1.1,n.r()*J);return}if(e<2.4){let o=.01*t;r<o?n.add("starfish",n.x,s,n.z,.9+n.r()*.6,n.r()*J,Lt([16743001,16756810,16751312],n.r())):r<(o+=.012*t)?n.add("shell",n.x,s,n.z,.8+n.r()*.8,n.r()*J,Lt([16752762,16765360,16053503],n.r())):r<(o+=.004*t)?n.add("crab",n.x,s,n.z,.9+n.r()*.5,n.r()*J,Lt([14697514,16742970],n.r())):r<(o+=.003*t)&&(n.add("tikiTorch",n.x,s,n.z,1,0),n.add("tikiFlame",n.x,s,n.z,1,0));return}n.lat<0&&r<.14*i*t?n.add("fern",n.x,s,n.z,.9+n.r()*.8,n.r()*J,Lt([4168262,5679162,3115584],n.r())):r<.2*i*t?n.add("grass",n.x,s,n.z,.8+n.r()*.8,n.r()*J,Lt([8040522,9093198,12104794],n.r())):r<.215*i&&n.add("flower",n.x,s,n.z,.9+n.r()*.7,n.r()*J,Lt([16743096,16751178,16765498],n.r()))}},wi=[16747208,8050943,16769658,11072922,13081599,16752762,16739226,7332040],Mb=[16751312,10148095,13805823,16765088,11071696],Sb=[15221311,4172008,5817434,10115286,15895086],Fp={special(n,t){if(n.w[5]<.25)return;let e=Be(t.cx*9+5,t.cz*13+1);if(e<.12&&ai(n,t,14,24,90,.18)){let s=An(n),r=n.r();if(r<.45)n.add("cupcake",n.x,n.h-.1,n.z,1.5+n.r()*.9,s,Lt(wi,n.r()));else if(r<.8){let o=Lt(wi,n.r());zn(n,"gingerbread","gingerbreadWin",n.x,n.h-.1,n.z,1.15,s,o)}else n.add("iceCreamCone",n.x,n.h-.2,n.z,1+n.r()*.6,n.r()*J,Lt(wi,n.r()),void 0,(n.r()-.5)*.25,(n.r()-.5)*.25);n.coll.blockers.push({x:n.x,z:n.z,r:6.5})}else if(e>.9&&ai(n,t,14,26,100,.2)){{let s=1.1+n.r()*.9;n.add("donut",n.x,n.h+1.3*s,n.z,s,n.r()*J,Lt(wi,n.r()),void 0,1.05+n.r()*.3,0)}n.coll.blockers.push({x:n.x,z:n.z,r:5.5})}let i={maxSlope:.3,maxDy:8,base:4,minLat:14};cn(n,t,.6655,30,(s,r)=>{zn(s,"gingerbread","gingerbreadWin",r.x,s.h-.1,r.z,1.3,r.face,16747208),s.coll.blockers.push({x:r.x,z:r.z,r:7})},i),cn(n,t,.6695,36,(s,r)=>{s.add("cupcake",r.x,s.h-.1,r.z,2,r.face,8050943),s.coll.blockers.push({x:r.x,z:r.z,r:6})},i),cn(n,t,.667,-26,(s,r)=>{s.add("iceCreamCone",r.x,s.h-.2,r.z,1.4,.4,16747208),s.coll.blockers.push({x:r.x,z:r.z,r:4})},i);for(let s of[.644,.689,.735])cn(n,t,s,0,(r,o)=>{r.add("rainbowGate",o.x,o.y-.7,o.z,1,o.along)})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.9)return;let e=pt(-.3,.35,Fe(n.x*.009+12,n.z*.009+40)),i=pt(7.2,24,n.d),s=.4*(.25+.75*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=n.h-.2,a=.85+n.r()*.8;r<.2?n.add("lollipop",n.x,o,n.z,a*1.35,n.r()*J,Lt(wi,n.r())):r<.34?n.add("candyCane",n.x,o,n.z,a*1.3,n.r()*J,Lt(Sb,n.r()),void 0,0,(n.r()-.5)*.2):r<.58?n.add("cottonTree",n.x,o,n.z,a*1.15,n.r()*J,Lt(Mb,n.r())):r<.8?n.add("gumdropTree",n.x,o,n.z,a*1.3,n.r()*J,Lt(wi,n.r())):r<.9?n.add("rockCandy",n.x,n.h-.2,n.z,.9+n.r()*1.2,n.r()*J,Lt(wi,n.r())):n.add("bean",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J,Lt(wi,n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=pt(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.16*e*t;s<r?n.add("candyFlower",n.x,i,n.z,.8+n.r()*1,n.r()*J,Lt(wi,n.r())):s<(r+=.07*e*t)?n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([11071680,13170080,16765166],n.r())):s<(r+=.012*e)?n.add("marshmallow",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Lt(wi,n.r())):s<(r+=.012*e)?n.add("bean",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J,Lt(wi,n.r())):s<(r+=.01*e)&&n.add("lollipop",n.x,i,n.z,.45+n.r()*.35,n.r()*J,Lt(wi,n.r()))}},wb=[4939686,8014502,3112858,10504838,4157327,5921456,9063018,3837828],Cp=[16727536,4059391,16765498,8060762,16738874],Eb=[15221311,4172008,16175674,16053503,8014502,3131552],Pp=new WeakMap;function Tb(n){let t=Pp.get(n);if(!t){let e=(i,s,r,o)=>{let a=ca(n,i,s,{});return{x:a.x,z:a.z,face:a.face,y:a.y,r,type:o}};t=[e(.775,-92,46,"needle"),e(.836,88,52,"ferris")],Pp.set(n,t)}return t}var Op={special(n,t){let e=Tb(n.track);for(let l of e)Yc(t,l.x,l.z)&&(n.at(l.x,l.z),l.type==="needle"?zn(n,"needle","needleGlow",l.x,n.h-.5,l.z,1,0):(n.add("ferrisFrame",l.x,n.h-.2,l.z,1,l.face),n.add("ferrisWheel",l.x,n.h-.2,l.z,1,l.face,16734928),n.add("ferrisGlow",l.x,n.h-.2,l.z,1,l.face)));for(let l of[.768,.8145,.846,.862])cn(n,t,l,0,(h,u)=>{h.add("neonRing",u.x,u.y+6.8,u.z,.58,u.along,Lt(Cp,Be(Math.floor(l*1e3),3)))});if(n.at(t.x0+52,t.z0+52),n.w[6]<.55)return;let i=t.cx,s=t.cz,r=t.x0+7,o=t.z0+7,a=_e-7;if(Be(i,s)<.14)for(let l=0;l<14;l++){let h=r+6+n.r()*(a-12),u=o+6+n.r()*(a-12);n.at(h,u),!(n.d<10)&&n.add("neonTree",h,n.h-.1,u,.9+n.r()*.7,n.r()*J,Lt([4059391,16727536,8060762,16765498],n.r()))}else for(let l=0;l<2;l++)for(let h=0;h<2;h++){if(n.r()<.06)continue;let u=a/2,f=19+n.r()*17,d=19+n.r()*17,m=r+(l+.5)*u+(n.r()-.5)*(u-f)*.8,x=o+(h+.5)*u+(n.r()-.5)*(u-d)*.8,g=!0;for(let R of e)Math.hypot(m-R.x,x-R.z)<R.r+Math.max(f,d)*.5&&(g=!1);if(!g)continue;let p=1e9;for(let[R,D]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])n.at(m+R*f*.5,x+D*d*.5),p=Math.min(p,n.d);if(p<12)continue;n.at(m,x);let y=n.h,b=Ot(qi(m*.0045+7,x*.0045-3,3)*.5+.5,0,1),v=22+135*Math.pow(b,1.5)*(.55+.9*n.r());v=Math.min(v,34+Math.max(0,p-12)*1.7);let M=n.r(),w=M<.45?"tower":M<.75?"towerStep":"towerCrown",_=Lt(wb,n.r());n.add(w,m,y-1,x,f,0,_,v+1,0,0,d);let S=y-1+v+1,C=n.r(),A=w==="tower"?1:w==="towerStep"?.68:.52;if(C<.55){let R=.7+n.r()*.9;zn(n,"antenna","antennaLamp",m,S-(w==="tower"?0:.02),x,R,0)}else if(C<.8)n.add("roofTank",m+(n.r()-.5)*f*.4*A,S,x+(n.r()-.5)*d*.4*A,.8+n.r()*.5,n.r()*J);else if(C<.95&&w==="tower"){n.at(m,x);let R=An(n),D=m+Math.sin(R)*(Math.min(f,d)*.3),O=x+Math.cos(R)*(Math.min(f,d)*.3),I=Lt(Cp,n.r()),H=.9+n.r()*.8;n.add("billboard",D,S,O,H,R),n.add("billboardGlow",D,S,O,H,R,I)}}for(let l=0;l<2;l++){for(let h=6+n.r()*8;h<_e-6;h+=11+n.r()*9){let u=l===0,f=n.r()<.5?2:5,d=u?t.x0+h:t.x0+f,m=u?t.z0+f:t.z0+h;if(h<8||(n.at(d,m),n.d<6||n.bridge>.5))continue;let x=u?f<3?Ki/2:-Ki/2:f<3?0:Ki,g=Lt(Eb,n.r());n.r()<.8&&zn(n,"car","carLights",d,n.h+.02,m,1,x,g)}for(let h=12;h<_e-8;h+=26){let u=l===0,f=u?t.x0+h:t.x0+7.4,d=u?t.z0+7.4:t.z0+h;n.at(f,d),!(n.d<6||n.bridge>.5)&&zn(n,"streetLamp","streetLampGlow",f,n.h,d,1,u?Ki/2:Ki)}}}},Ip=[9075344,8030858,10127992,8026778],Sf=[10792372,10265772,11580592,10003624],Lp=[15136511,14221288,15787775,14676223],wf=[5111762,7208826,11569919,5097727,16743120],Ab=[6270614,7323530,5216934],zp={special(n,t){if(n.w[7]<.25)return;if(Be(t.cx*11+7,t.cz*7+19)<.2&&ai(n,t,16,22,90,.14)){let i=An(n),s=n.x,r=n.z,o=n.h;n.r()<.4&&(n.add("crypt",s,o-.1,r,1,i),n.add("cryptGlow",s,o-.1,r,1,i),n.coll.blockers.push({x:s,z:r,r:6}));let a=2+Math.floor(n.r()*2),c=3+Math.floor(n.r()*3),l=Math.cos(i),h=Math.sin(i),u=(f,d)=>[s+l*f+h*d,r-h*f+l*d];for(let f=0;f<a;f++)for(let d=0;d<c;d++){if(n.r()<.18)continue;let[m,x]=u((d-(c-1)/2)*2.5+(n.r()-.5)*.5,6.5+f*3+(n.r()-.5)*.5);n.at(m,x),!(n.slope>.4||n.d<7)&&(n.add("tomb"+Math.floor(n.r()*4),m,n.h-.08,x,1.2+n.r()*.3,i+(n.r()-.5)*.4,Lt(Sf,n.r()),void 0,(n.r()-.5)*.12,(n.r()-.5)*.12),n.coll.blockers.push({x:m,z:x,r:1.4}))}for(let f=0;f<4;f++){let[d,m]=u((f-1.5)*4.1,6.5+a*3+.5);n.at(d,m),!(n.d<7)&&n.add("ironFence",d,n.h-.05,m,1,i)}n.at(s,r),n.add("candles",s+3,o,r+2,1.2,0),n.add("jackOLantern",s-3,o,r+3,1.2,i),n.add("jackGlow",s-3,o,r+3,1.2,i),n.add("ghost",s+1,o+.5,r+4,1.1,i+Ki,Lt(Lp,n.r()))}cn(n,t,.946,-105,(i,s)=>{if(ai(i,t,40,55,150,.2)){let r=An(i);zn(i,"hauntedMansion","mansionGlow",i.x,i.h-.2,i.z,1,r),i.coll.blockers.push({x:i.x,z:i.z,r:16});for(let o=0;o<5;o++)i.add("deadTree"+o%3,i.x+(o-2)*6.5,i.h,i.z+18,1+o%2*.3,o,Lt(Ip,o*.37%1))}});{let i=ca(n.track,.905,58,{});for(let s=0;s<8;s++){let r=s/8*J,o=i.x+Math.cos(r)*8,a=i.z+Math.sin(r)*8;Yc(t,o,a)&&(n.at(o,a),n.add("standingStone",o,n.h-.2,a,1+s%3*.15,r+Ki/2,Lt(Sf,s*.31%1)))}}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95)return;let e=pt(-.4,.3,Fe(n.x*.01+71,n.z*.01+9)),i=pt(7.2,22,n.d),s=.42*(.25+.75*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=.9+n.r()*.7,a=n.h-.2,c=n.h<n.ty-2;r<(c?.3:.6)?n.add("deadTree"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J,Lt(Ip,n.r())):r<(c?.6:.7)?n.add("willow",n.x,a,n.z,o,n.r()*J,Lt(Ab,n.r())):r<.82?n.add("rockMoss",n.x,n.h-.2,n.z,.9+n.r()*1.8,n.r()*J):r<.9?n.add("tomb"+Math.floor(n.r()*4),n.x,n.h-.08,n.z,1.1+n.r()*.4,n.r()*J,Lt(Sf,n.r()),void 0,(n.r()-.5)*.25,(n.r()-.5)*.25):n.add("glowShroom",n.x,a,n.z,1.4+n.r()*1.8,n.r()*J,Lt(wf,n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=pt(5.2,8.5,n.d),i=n.h-.03,s=n.r();if(n.d>5.6&&n.d<7.6&&n.r()<.025){let o=An(n);zn(n,"lanternPost","lanternGlow",n.x,i,n.z,1,o+Ki/2*(n.lat>0?1:-1));return}let r=.1*e*t;s<r?n.add("fern",n.x,i,n.z,.9+n.r()*.8,n.r()*J,Lt([3107418,3832418,2775626],n.r())):s<(r+=.07*e*t)?n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([3824202,3099202,4876882],n.r())):s<(r+=.012*e)?n.add("glowShroom",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Lt(wf,n.r())):s<(r+=.003*e)?n.add("wisp",n.x,n.h+.3+n.r()*1.8,n.z,.8+n.r()*.6,n.r()*J,Lt(wf,n.r())):s<(r+=.0022*e)?n.add("ghost",n.x,n.h+.5+n.r()*.8,n.z,.9+n.r()*.4,An(n)+(n.r()-.5),Lt(Lp,n.r())):s<(r+=.0035*e)?n.add("jackOLantern",n.x,i,n.z,.9+n.r()*.6,An(n)):s<(r+=.0025*e)?n.add("candles",n.x,i,n.z,1.1,0):s<(r+=.0015*e)?n.add("scarecrow",n.x,i,n.z,1.1,An(n),Lt([11553338,3828384,8014496],n.r())):s<(r+=9e-4*e)?n.add("cauldron",n.x,i,n.z,1.1,n.r()*J):s<(r+=.01*e)&&n.add("rockMoss",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J)}};var Bp=[5217596,6270533,4164149,7649354,4625215],kp=[14242590,15246103,12730410,15909424,10115614,14711322],Rb=[7319626,6069824,8829006,5214264],Cb=[14264634,12877614,12098106,14727242],Pb=[16739179,16765514,16777215,12028927,16751312,7063551],Ib={special(n,t){if(!(n.w[0]<.2)&&Be(t.cx*3+1,t.cz*7+2)<.16&&ai(n,t,14,26,80,.13)){let e=An(n);n.add("cabin",n.x,n.h-.1,n.z,1,e),n.add("cabinWin",n.x,n.h-.1,n.z,1,e),n.coll.blockers.push({x:n.x,z:n.z,r:7.5}),n.add("log",n.x+Math.sin(e+1.4)*5,n.h,n.z+Math.cos(e+1.4)*5,1,e+.3),n.add("stump",n.x-Math.cos(e)*4.3,n.h,n.z+Math.sin(e)*4.3,1,0)}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95||n.h<Wr(n)+.6)return;let e=pt(-.4,.3,Fe(n.x*.009+4,n.z*.009)),i=pt(7.2,22,n.d),s=.7*(.3+.7*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=(.8+n.r()*.75)*(1+.2*pt(12,70,n.d)),a=n.h-.2;r<.58?n.add("pine"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J,null,o*(.9+n.r()*.3)):r<.76?n.add("oak"+(n.r()<.5?0:1),n.x,a,n.z,o*.9,n.r()*J,Lt(Bp,n.r())):r<.92?n.add("birch",n.x,a,n.z,o*.9,n.r()*J,Lt([10207818,11914325,8828232],n.r())):r<.96?n.add("log",n.x,n.h,n.z,.8+n.r()*.5,n.r()*J):n.add("rock"+Math.floor(n.r()*3),n.x,n.h-.2,n.z,.8+n.r()*1.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2||n.h<Wr(n)+.3)return;let e=pt(5.2,8.5,n.d),i=n.h-.03;n.r()<.8*e*t&&n.add("grass",n.x,i,n.z,.75+n.r()*.9,n.r()*J,Lt(Rb,n.r())),Fe(n.x*.013+2,n.z*.013-7)>.12&&n.r()<.2*e&&n.add("flower",n.x,i,n.z,.9+n.r()*.8,n.r()*J,Lt(Pb,n.r()));let r=n.r();r<.05*e?n.add("bush",n.x,i,n.z,.8+n.r(),n.r()*J,Lt(Bp,n.r())):r<.1*e?n.add("fern",n.x,i,n.z,.9+n.r()*.7,n.r()*J,Lt([4889150,5941828,3836470],n.r())):r<.118*e?n.add("rock"+Math.floor(n.r()*3),n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J):r<.127*e&&n.add("mushroom",n.x,i,n.z,.8+n.r(),n.r()*J,Lt([14104878,15239226,15913819],n.r()))}},Lb={special(n,t){if(n.w[1]<.3)return;let e=Be(t.cx*5+3,t.cz*3+9);if(e<.1&&ai(n,t,14,30,90,.1)){let i=An(n);n.add("barn",n.x,n.h-.1,n.z,1,i,12072234),n.coll.blockers.push({x:n.x,z:n.z,r:9});for(let s=0;s<3;s++)n.add("haystack",n.x+9+s*3.4,n.h,n.z+3-s,.9+n.r()*.3,n.r()*J)}else if(e>.9&&ai(n,t,14,24,80,.12)){let i=An(n);n.add("cabin",n.x,n.h-.1,n.z,1,i,11027242),n.add("cabinWin",n.x,n.h-.1,n.z,1,i),n.coll.blockers.push({x:n.x,z:n.z,r:7.5});for(let s=0;s<6;s++)n.add("pumpkin",n.x+(n.r()-.5)*8,n.h,n.z+3+n.r()*3,.9+n.r()*.7,n.r()*J,Lt([15763996,15299354,16097838],n.r()))}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95||n.h<Wr(n)+.6)return;let e=pt(-.5,.25,Fe(n.x*.008+40,n.z*.008)),i=pt(7.2,20,n.d),s=.64*(.3+.7*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=(.85+n.r()*.75)*(1+.2*pt(12,70,n.d)),a=n.h-.2;r<.66?n.add("oak"+(n.r()<.5?0:1),n.x,a,n.z,o,n.r()*J,Lt(kp,n.r())):r<.8?n.add("birch",n.x,a,n.z,o*.9,n.r()*J,Lt([15777840,15246103,14258218],n.r())):r<.9?n.add("pine"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J):r<.95?n.add("log",n.x,n.h,n.z,.8+n.r()*.5,n.r()*J):n.add("rock"+Math.floor(n.r()*3),n.x,n.h-.2,n.z,.8+n.r()*1.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2||n.h<Wr(n)+.3)return;let e=pt(5.2,8.5,n.d),i=n.h-.03;n.r()<.7*e*t&&n.add("grass",n.x,i,n.z,.75+n.r()*.9,n.r()*J,Lt(Cb,n.r()));let s=n.r();s<.12*e?n.add("leafPile",n.x,i,n.z,.8+n.r()*1.2,n.r()*J,Lt(kp,n.r())):s<.15*e?n.add("bush",n.x,i,n.z,.8+n.r(),n.r()*J,Lt([13197354,14194218,9083450],n.r())):s<.165*e?n.add("mushroom",n.x,i,n.z,.9+n.r()*1.1,n.r()*J,Lt([14104878,15239226],n.r())):s<.18*e?n.add("rock"+Math.floor(n.r()*3),n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J):s<.2*e&&Fe(n.x*.02,n.z*.02)>.2&&n.add("pumpkin",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([15763996,15299354],n.r()))}},Xr=[Ib,Lb,Dp,Np,Up,Fp,Op,zp];var Db=/^(pine|snowPine|oak|birch|bush|fern|grass|flower|palm|umbrellaTree|bananaPlant|willow|cottonTree|gumdropTree|candyFlower|lollipop|yucca)/;for(let n of Object.keys(oa))Db.test(n)&&(oa[n].sway=!0);var ds=Jn+3;function Kp(n,t){let e=Array.from({length:n},(s,r)=>r),i=Ae(t);for(let s=n-1;s>0;s--){let r=Math.floor(i()*(s+1));[e[s],e[r]]=[e[r],e[s]]}return e}var ha=28,ua=40,Hp=Kp(ha*ha,11),Gp=Kp(ua*ua,23),Vp=new L,Wp=new L,Xp=new nn,qp=new ii,Yp=new $t,Kc=new it,ZE=new it(1,1,1),Ef=class{constructor(){this.items=new Map,this.blockers=[]}add(t,e,i,s,r=1,o=0,a=null,c=r,l=0,h=0,u=r){let f=this.items.get(t);f||this.items.set(t,f={mats:[],cols:[],n:0}),Vp.set(e,i,s),qp.set(l,o,h,"YXZ"),Xp.setFromEuler(qp),Wp.set(r,c,u),Yp.compose(Vp,Xp,Wp);let d=Yp.elements;for(let m=0;m<16;m++)f.mats.push(d[m]);a==null?f.cols.push(1,1,1):(Kc.set(a),f.cols.push(Kc.r,Kc.g,Kc.b)),f.n++}blocked(t,e,i=0){for(let s of this.blockers){let r=t-s.x,o=e-s.z;if(r*r+o*o<(s.r+i)*(s.r+i))return!0}return!1}};function Nb(n,t,e,i,s){let r=t.track;return{chunk:n,field:t,track:r,coll:e,r:i,q:s,station:0,x:0,z:0,h:0,d:0,s:0,ty:0,lat:0,flat:0,bridge:0,tunnel:0,dome:0,domeId:0,river:0,slope:0,w:new Float32Array(8),waterY:Ye,riverY:void 0,add(o,a,c,l,h,u,f,d,m,x,g){e.add(o,a,c,l,h,u,f,d,m,x,g)},at(o,a){Jc(this,n,o,a)}}}function Jc(n,t,e,i){let s=Math.round((i-t.z0)/$n)+1,r=Math.round((e-t.x0)/$n)+1,o=Ot(s,1,ds-2),a=Ot(r,1,ds-2),c=o*ds+a,l=t.heights,h=t.EX,u=t.EW;n.x=e,n.z=i,n.h=mp(t,e,i),n.slope=Math.hypot(l[c+1]-l[c-1],l[c+ds]-l[c-ds])/(2*$n);let f=c*10;n.d=h[f],n.s=h[f+1],n.ty=h[f+2],n.lat=h[f+3],n.flat=h[f+4],n.bridge=h[f+5],n.dome=h[f+6],n.domeId=h[f+7],n.river=h[f+8],n.tunnel=h[f+9];for(let m=0;m<8;m++)n.w[m]=u[c*8+m];n.station=0;let d=t.nearStations;if(d&&d.length&&n.d<24){for(let m of d)if(Math.abs(n.track.delta(n.s,m.sc))<m.len/2+6){n.station=1;break}}}function Zp(n){let t=n.r();for(let e=0;e<8;e++)if(t-=n.w[e],t<=0)return e;return 7}function Jp(n,t,e){let i=new ze;i.name="props";let s=Ae((n.cx*73856093^n.cz*19349663)>>>0),r=new Ef,o=Nb(n,t,r,s,e),a=t.track;for(let d of a.bridges)d.waterY!==void 0&&(o.riverY=d.waterY);n.nearStations=a.stations.filter(d=>{let m=Math.round(a.wrap(d.sc)/a.ds)%a.n;return Math.hypot(a.px[m]-(n.x0+_e/2),a.pz[m]-(n.z0+_e/2))<160});let c=n.x0+_e/2,l=n.z0+_e/2,h=1e9;{let d=(Jn/2+1)*ds+(Jn/2+1);h=n.EX[d*10]}for(let d=0;d<8;d++){let m=!1;for(let x=0;x<5;x++){let g=n.x0+(x===4?.5:x&1)*_e,p=n.z0+(x===4?.5:x>>1)*_e,y=Ot(Math.round((g-n.x0)/$n)+1,1,ds-2),b=Ot(Math.round((p-n.z0)/$n)+1,1,ds-2);if(n.EW[(b*ds+y)*8+d]>.02){m=!0;break}}m&&Xr[d]&&Xr[d].special&&(Jc(o,n,c,l),Xr[d].special(o,n,d))}let u=_e/ha,f=e.density;for(let d=0;d<Hp.length;d++){let m=Hp[d],x=m%ha,g=m/ha|0,p=n.x0+(x+.12+s()*.76)*u,y=n.z0+(g+.12+s()*.76)*u;if(Jc(o,n,p,y),o.bridge>.5&&o.d<30||o.station)continue;let b=Zp(o),v=Xr[b];v&&v.big&&v.big(o,f)}if(h<150){let d=_e/ua;for(let m=0;m<Gp.length;m++){let x=Gp[m],g=x%ua,p=x/ua|0,y=n.x0+(g+.1+s()*.8)*d,b=n.z0+(p+.1+s()*.8)*d;if(Jc(o,n,y,b),o.d>85||o.station)continue;let v=Zp(o),M=Xr[v];M&&M.small&&M.small(o,f)}}for(let[d,m]of r.items){if(!m.n)continue;let x=oa[d],g=new Mi(bp(d),x.mat||(x.glow?pf:x.sway?vp:yp),m.n);g.instanceMatrix.array.set(m.mats),g.instanceMatrix.needsUpdate=!0,g.instanceColor=new Xs(new Float32Array(m.cols),3),g.castShadow=x.cast,g.receiveShadow=x.receive,g.matrixAutoUpdate=!1,g.computeBoundingSphere(),g.userData.total=m.n,g.userData.small=!!x.small,g.userData.keep=!!x.keep,g.name=d,i.add(g)}return i}function $p(n,t,e){for(let i of n.children){let s=i.userData.total;if(!s)continue;if(i.userData.keep){i.visible=!0;continue}let r;i.userData.small?r=1-pt(35,105,t):r=1-.78*pt(110,400,t),i.count=Math.floor(s*r),i.visible=i.count>0}}var Ds=100,Tf=.72,$c=48,Qn=Un(),t3=Un(),Ub=new it(9077880),Qp=new it(6972764),Fb=new it(13817564),jp=new it(6975094),Ob=new it(5980978),zb=new it(7163702),tm=new it(5915184),em=new it(10475240),nm=new it(16054527),e3=new it(2106154),im=new it;function qr(n,t,e,i){n.p.push(t[0],t[1],t[2]),n.n.push(e[0],e[1],e[2]),n.c.push(i.r,i.g,i.b)}function Ei(n,t,e,i,s,r,o){qr(n,t,r,o),qr(n,e,r,o),qr(n,i,r,o),qr(n,t,r,o),qr(n,i,r,o),qr(n,s,r,o)}function Ji(n,t,e,i,s,r,o,a,c,l=!0){let h=(f,d,m)=>[t[0]+e[0]*r*f+i[0]*o*d+s[0]*a*m,t[1]+e[1]*r*f+i[1]*o*d+s[1]*a*m,t[2]+e[2]*r*f+i[2]*o*d+s[2]*a*m],u={a:h(-1,-1,-1),bq:h(1,-1,-1),c:h(1,1,-1),d:h(-1,1,-1),e:h(-1,-1,1),f:h(1,-1,1),g:h(1,1,1),h:h(-1,1,1)};Ei(n,u.d,u.h,u.g,u.c,i,c),Ei(n,u.bq,u.f,u.g,u.c,e,c),Ei(n,u.e,u.a,u.d,u.h,[-e[0],-e[1],-e[2]],c),Ei(n,u.f,u.e,u.h,u.g,s,c),Ei(n,u.a,u.bq,u.c,u.d,[-s[0],-s[1],-s[2]],c),l||Ei(n,u.a,u.e,u.f,u.bq,[-i[0],-i[1],-i[2]],c)}function Bb(n){switch(n){case 5:return"cane";case 6:return"none";case 2:return"snow";default:return"wood"}}function sm(n,t){let e=t*Ds,i=e+Ds,s=new $,r=n.ds,o=n.n,a=Math.floor(e/r),c=Math.ceil(i/r),l=v=>{let M=Kn(v,o);return{p:[n.px[M],n.py[M],n.pz[M]],r:[n.rx[M],n.ry[M],n.rz[M]],u:[n.ux[M],n.uy[M],n.uz[M]],t:[n.tx[M],n.ty[M],n.tz[M]]}},h=(v,M,w)=>[v.p[0]+v.r[0]*M+v.u[0]*w,v.p[1]+v.r[1]*M+v.u[1]*w,v.p[2]+v.r[2]*M+v.u[2]*w],u=l(a);for(let v=a+1;v<=c;v++){let M=l(v),w=.94+Be(v,7)*.12,_=im.copy(Ub).multiplyScalar(w),S=new it().copy(_),C=h(u,-2.95,-.8),A=h(u,-1.75,-.22),R=h(u,1.75,-.22),D=h(u,2.95,-.8),O=h(M,-2.95,-.8),I=h(M,-1.75,-.22),H=h(M,1.75,-.22),Y=h(M,2.95,-.8);Ei(s,A,I,H,R,u.u,S),Ei(s,C,O,I,A,[-u.r[0]+u.u[0],-u.r[1]+u.u[1],-u.r[2]+u.u[2]],Qp),Ei(s,R,H,Y,D,[u.r[0]+u.u[0],u.r[1]+u.u[1],u.r[2]+u.u[2]],Qp);for(let k of[-1,1]){let B=k*up/2,V=h(u,B-.045,0),K=h(M,B-.045,0),tt=h(u,B+.045,0),yt=h(M,B+.045,0);Ei(s,V,K,yt,tt,u.u,Fb);let Ut=h(u,B-.045,-.17),j=h(M,B-.045,-.17),xt=h(u,B+.045,-.17),kt=h(M,B+.045,-.17);Ei(s,Ut,j,K,V,[-u.r[0],-u.r[1],-u.r[2]],jp),Ei(s,tt,yt,kt,xt,u.r,jp)}u=M}let f=Math.ceil(e/Tf),d=Math.floor((i-1e-4)/Tf);for(let v=f;v<=d;v++){n.frameAt(v*Tf,Qn);let M=[Qn.pos.x+Qn.up.x*-.25,Qn.pos.y+Qn.up.y*-.25,Qn.pos.z+Qn.up.z*-.25],w=im.copy(Ob).multiplyScalar(.85+Be(v,3)*.3);Ji(s,M,[Qn.right.x,Qn.right.y,Qn.right.z],[Qn.up.x,Qn.up.y,Qn.up.z],[Qn.tan.x,Qn.tan.y,Qn.tan.z],1.3,.085,.125,new it().copy(w))}let m=n.zoneAt(e+Ds/2),x=Bb(m),g=[];if(x!=="none"){let v=Math.ceil(e/$c),M=Math.floor((i-1e-4)/$c);for(let w=v;w<=M;w++){let _=w*$c;if(n.tunnelInfo(_)||n.bridgeInfo(_)||n.stationMask(_)>.5)continue;let C=kb(s,n,_,x,w),A=_+$c;if(x!=="cane"&&!(n.tunnelInfo(A)||n.bridgeInfo(A)||n.stationMask(A)>.5)){let R=om(n,A,x,w+1);for(let D=0;D<C.length;D++)Hb(g,C[D],R[D])}}}let p=s.build(),y=new ze,b=new he(p,dn.lit);if(b.receiveShadow=!0,b.castShadow=!0,y.add(b),g.length){let v=new Xe;v.setAttribute("position",new De(new Float32Array(g),3));let M=new Eo(v,new Ir({color:1711396}));M.frustumCulled=!0,y.add(M)}return y.userData.segIndex=t,y.userData.mid=[n.px[Kn(Math.round((e+Ds/2)/r),o)],n.pz[Kn(Math.round((e+Ds/2)/r),o)]],y}var Ls=Un();function rm(n,t,e){n.frameAt(t,Ls);let i=(Be(e,11)-.5)*.05,s=-1,r=3.9,o=Ls.pos.x+Ls.right.x*r*s,a=Ls.pos.z+Ls.right.z*r*s,c=Ls.pos.y-.66;return{px:o,py:c,pz:a,rx:Ls.right.x,rz:Ls.right.z,lean:i}}function om(n,t,e,i){let s=rm(n,t,i),r=7,o=.85,a=s.py+r-.5;return[[s.px+s.rx*o,a,s.pz+s.rz*o],[s.px-s.rx*o,a,s.pz-s.rz*o],[s.px,s.py+r+.05,s.pz]]}function kb(n,t,e,i,s){let r=rm(t,e,s),o=7,a=[0,1,0],c=[r.rx,0,r.rz],l=[-r.rz,0,r.rx],h=Math.hypot(c[0],c[2]);if(c[0]/=h,c[2]/=h,l[0]/=h,l[2]/=h,i==="cane"){for(let m=0;m<14;m++){let x=r.py+m/14*o,g=r.py+(m+1)/14*o,p=m%2?new it(16726876):new it(16774902);Ji(n,[r.px,(x+g)/2,r.pz],c,a,l,.13,(g-x)/2,.13,p)}return Ji(n,[r.px,r.py+o+.25,r.pz],c,a,l,.28,.28,.28,new it(16769126)),[]}Ji(n,[r.px,r.py+o/2,r.pz],c,a,l,.1,o/2,.1,zb);let u=r.py+o-.5;Ji(n,[r.px,u,r.pz],c,a,l,.95,.045,.045,tm),Ji(n,[r.px,u-.7,r.pz],c,a,l,.6,.04,.04,tm);let f=[];for(let d of[-1,1])Ji(n,[r.px+c[0]*.85*d,u+.1,r.pz+c[2]*.85*d],c,a,l,.04,.07,.04,em);return Ji(n,[r.px,r.py+o+.05,r.pz],c,a,l,.04,.07,.04,em),i==="snow"&&(Ji(n,[r.px,u+.06,r.pz],c,a,l,.97,.03,.065,nm),Ji(n,[r.px,r.py+o+.12,r.pz],c,a,l,.1,.05,.1,nm)),om(t,e,i,s)}function Hb(n,t,e){let s=t[0],r=t[1],o=t[2];for(let a=1;a<=6;a++){let c=a/6,l=Kt(t[0],e[0],c),h=Kt(t[2],e[2],c),u=Kt(t[1],e[1],c)-.9*4*c*(1-c);n.push(s,r,o,l,u,h),s=l,r=u,o=h}}var N=Un(),am=Un(),jn=(n,t,e,i)=>[[n,i],[t,i],[t,e],[n,e]],lm=n=>new it(n),Ti=new it;function qt(n,t,e,i=0){return[n.pos.x+n.right.x*t+n.up.x*e+n.tan.x*i,n.pos.y+n.right.y*t+n.up.y*e+n.tan.y*i,n.pos.z+n.right.z*t+n.up.z*e+n.tan.z*i]}function Bn(n,t,e,i,s,r,o,a=!1){let c=Math.max(1,Math.ceil((i-e)/s)),l=null,h=r.length;for(let u=0;u<=c;u++){let f=e+(i-e)*u/c;t.frameAt(f,N);let d=r.map(([y,b])=>qt(N,y,b)),m=0,x=0,g=0;for(let y of d)m+=y[0],x+=y[1],g+=y[2];let p={ring:d,c:[m/h,x/h,g/h]};if(l)for(let y=0;y<h;y++){let b=(y+1)%h,v=o(u,y);if(v==null)continue;let M=v.isColor?v:Ti.set(v),w=l.ring[y],_=l.ring[b],S=d[b],C=d[y],A=[_[0]-w[0],_[1]-w[1],_[2]-w[2]],R=[C[0]-w[0],C[1]-w[1],C[2]-w[2]],D=A[1]*R[2]-A[2]*R[1],O=A[2]*R[0]-A[0]*R[2],I=A[0]*R[1]-A[1]*R[0],H=Math.hypot(D,O,I)||1;D/=H,O/=H,I/=H;let Y=(w[0]+_[0]+S[0]+C[0])/4-l.c[0],k=(w[1]+_[1]+S[1]+C[1])/4-l.c[1],B=(w[2]+_[2]+S[2]+C[2])/4-l.c[2],K=D*Y+O*k+I*B>0===a,tt=K?[w,C,S,w,S,_]:[w,_,S,w,S,C],yt=K?-1:1;for(let Ut of tt)n.p.push(Ut[0],Ut[1],Ut[2]),n.n.push(D*yt,O*yt,I*yt),n.c.push(M.r,M.g,M.b)}l=p}}function _i(n,t,e=!0){let i=new he(n.build(),t);return i.castShadow=e,i.receiveShadow=!0,i}function Gb(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=9268296,c=8018748,l=4929062,h=6966066;Bn(i,n,r,o,1.5,jn(-3.1,3.1,-1.4,-.8),(m,x)=>x===0?m%2?a:c:l);for(let m of[-1,1]){let x=m>0?2.9:-3.05,g=m>0?3.05:-2.9;Bn(i,n,r,o,6,jn(x,g,.82,.95),()=>h),Bn(i,n,r,o,6,jn(x,g,.3,.42),()=>h)}for(let m=r+1;m<o;m+=3){n.frameAt(m,N);for(let x of[-1,1])i.boxO(qt(N,x*2.98,.1),N.right,N.up,N.tan,.09,.95,.09,h)}let f=Math.max(2,Math.round((o-r)/9));for(let m=0;m<=f;m++){let x=r+(o-r)*m/f;n.frameAt(x,N);let g=[];for(let p of[-2.5,-.85,.85,2.5]){let y=qt(N,p,-1.5),b=Math.sign(p)*(Math.abs(p)>1?1.3:.15),v=y[0]+N.right.x*b,M=y[2]+N.right.z*b,w=t.height(v,M)-.3;g.push({top:y,foot:[v,w,M]}),i.beam(y,[v,w,M],.52,.52,h,N.tan),i.boxO([v,w+.15,M],N.right,N.up,N.tan,.55,.25,.55,9077880)}i.boxO(qt(N,0,-1.78),N.right,N.up,N.tan,3,.3,.38,l);for(let p of[.35,.7]){let y=g.map(v=>[Kt(v.top[0],v.foot[0],p),Kt(v.top[1],v.foot[1],p),Kt(v.top[2],v.foot[2],p)]);for(let v=0;v<3;v++)i.beam(y[v],y[v+1],.3,.3,l,N.tan);if(p-.35>=0||p===.35){let v=g.map(M=>[Kt(M.top[0],M.foot[0],p-.35),Kt(M.top[1],M.foot[1],p-.35),Kt(M.top[2],M.foot[2],p-.35)]);for(let M=0;M<3;M++)i.beam(v[M],y[M+1],.22,.22,l,N.tan),i.beam(v[M+1],y[M],.22,.22,l,N.tan)}}if(m<f){n.frameAt(r+(o-r)*(m+1)/f,am);for(let p of[-2.5,2.5]){let y=qt(N,p,-1.5),b=qt(am,p,-1.5),v=[Kt(g[0].top[0],g[0].foot[0],.6),0,0],M=t.height(y[0],y[2]),w=[y[0],Kt(y[1],M,.55),y[2]],_=t.height(b[0],b[2]),S=[b[0],Kt(b[1],_,.55),b[2]];i.beam(y,S,.3,.3,l),i.beam(b,w,.3,.3,l)}}}for(let m of[r+8,o-8]){n.frameAt(m,N);for(let x of[-1,1])i.boxO(qt(N,x*3,1.4),N.right,N.up,N.tan,.05,.6,.05,h),s.boxO(qt(N,x*3,2.15),N.right,N.up,N.tan,.16,.2,.16,16767370)}let d=new ze;return d.add(_i(i,dn.lit),_i(s,dn.glow,!1)),d}function Vb(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=2978705,c=2052200,l=4869976,h=15134194,u=8.4;Bn(i,n,r,o,3,jn(-3.5,3.5,-2,-.8),(y,b)=>b===0?l:c);let f=o-r,d=Math.round(f/8),m=f/d,x=[];for(let y=0;y<=d;y++)n.frameAt(r+y*m,N),x.push({lo:[qt(N,-3.6,-.6),qt(N,3.6,-.6)],hi:[qt(N,-3.6,u),qt(N,3.6,u)],fr:{right:N.right.clone(),up:N.up.clone(),tan:N.tan.clone()},mid:qt(N,0,u)});for(let y=0;y<=d;y++){let b=x[y];for(let v=0;v<2;v++)if(i.beam(b.lo[v],b.hi[v],.5,.5,a),y<d){let M=x[y+1];i.beam(b.lo[v],M.lo[v],.62,.62,c),i.beam(b.hi[v],M.hi[v],.7,.7,a),y%2===0?i.beam(b.lo[v],M.hi[v],.34,.34,a):i.beam(b.hi[v],M.lo[v],.34,.34,a),s.boxO([(b.hi[v][0]+M.hi[v][0])/2,(b.hi[v][1]+M.hi[v][1])/2+.4,(b.hi[v][2]+M.hi[v][2])/2],b.fr.right,b.fr.up,b.fr.tan,.06,.04,m*.38,h)}if(i.beam(b.hi[0],b.hi[1],.4,.4,c),y%4===0){let v=b.hi,M=[b.lo[0][0],b.lo[0][1]+5.2,b.lo[0][2]],w=[b.lo[1][0],b.lo[1][1]+5.2,b.lo[1][2]];i.beam(M,v[1],.26,.26,a),i.beam(w,v[0],.26,.26,a)}i.beam(b.lo[0],b.lo[1],.4,.5,c)}let g=64;for(let y=r+40;y<o-30;y+=g){n.frameAt(y,N);let b=[];for(let _ of[-1,1])for(let S of[-1,1]){let C=qt(N,_*3.2,-2,S*2.2),A=C[0]+N.right.x*_*5.6+N.tan.x*S*4.2,R=C[2]+N.right.z*_*5.6+N.tan.z*S*4.2,D=t.height(A,R)-.4;b.push({top:C,foot:[A,D,R]}),i.beam(C,[A,D,R],1,1,c),i.boxO([A,D+.4,R],N.right,N.up,N.tan,1.5,.5,1.5,8224905)}let v=Math.max(3,Math.round((b[0].top[1]-b[0].foot[1])/11)),M=(_,S)=>[Kt(b[_].top[0],b[_].foot[0],S),Kt(b[_].top[1],b[_].foot[1],S),Kt(b[_].top[2],b[_].foot[2],S)],w=[[0,1],[1,3],[3,2],[2,0]];for(let _=1;_<=v;_++){let S=(_-1)/v,C=_/v;for(let[A,R]of w)i.beam(M(A,C),M(R,C),.45,.45,a),i.beam(M(A,S),M(R,C),.3,.3,a),i.beam(M(R,S),M(A,C),.3,.3,a)}}for(let y of[r+.5,o-.5]){n.frameAt(y,N);for(let b of[-1,1])s.boxO(qt(N,b*3.6,u+.9),N.right,N.up,N.tan,.2,.3,.2,16734794)}let p=new ze;return p.add(_i(i,dn.lit),_i(s,dn.glow,!1)),p}function Wb(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=11838861,c=9207660,l=13483942;Bn(i,n,r,o,4,jn(-3.5,3.5,-2.5,-.8),(x,g)=>g===0?8090988:a);for(let x of[-1,1]){let g=x>0?3:-3.5,p=x>0?3.5:-3;Bn(i,n,r,o,4,jn(g,p,-.8,1.05),(y,b)=>b===0?l:y%2?a:11115138),Bn(i,n,r,o,4,jn(g-.1*x,p+.1*x,1.05,1.22),()=>l)}let h=Math.max(2,Math.round((o-r)/17)),u=(o-r)/h,f=(u-3.4)/2,d=new $t;for(let x=0;x<h;x++){let g=r+(x+.5)*u;n.frameAt(g,N);let p=1e9;for(let R of[-u/2,0,u/2])for(let D of[-3,0,3]){let O=qt(N,D,0,R);p=Math.min(p,t.height(O[0],O[2]))}let y=p-1.2-N.pos.y,b=Ye-N.pos.y,v=-2.1,M=Math.min(b+.4,v-1.3);M=Math.max(M,y+.5);let w=Math.max(.9,v-M),_=[];_.push(new dt(-u/2,y),new dt(-u/2,-1),new dt(u/2,-1),new dt(u/2,y),new dt(f,y),new dt(f,M));for(let R=1;R<14;R++){let D=R/14*Math.PI;_.push(new dt(f*Math.cos(D),M+w*Math.sin(D)))}_.push(new dt(-f,M),new dt(-f,y));let S=new ls(_),C=new Es(S,{depth:6.6,bevelEnabled:!1,curveSegments:1});d.makeBasis(N.tan,N.up,N.right);let A=qt(N,-3.3,0);d.setPosition(A[0],A[1],A[2]),i.add(C,d,(R,D)=>{let O=Math.floor(R.y*1.15),I=.92+Be(O*7+x*13,Math.floor((R.x+R.z)*.5))*.16;return Ti.set(D.y>.5?10129280:c).multiplyScalar(I),Ti}),C.dispose()}for(let x=r+16;x<o;x+=34){n.frameAt(x,N);for(let g of[-1,1])i.boxO(qt(N,g*3.25,1.9),N.right,N.up,N.tan,.07,.7,.07,3814446),s.boxO(qt(N,g*3.25,2.75),N.right,N.up,N.tan,.17,.22,.17,16766090)}let m=new ze;return m.add(_i(i,dn.litDouble),_i(s,dn.glow,!1)),m}function Xb(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=6975366,c=5001320;Bn(i,n,r,o,4,jn(-3.7,3.7,-2.4,-.8),(h,u)=>u===0?4869728:u===2?2895420:a);for(let h of[-1,1]){let u=h>0?3.2:-3.7,f=h>0?3.7:-3.2;Bn(i,n,r,o,4,jn(u,f,-.8,.95),(x,g)=>g===0?9212588:a);let d=h>0?3.62:-3.7,m=h>0?3.7:-3.62;Bn(s,n,r,o,8,jn(d,m,.35,.5),(x,g)=>x%2?h>0?4387583:16732120:h>0?2804192:14170808)}for(let h=r+14;h<o-8;h+=28){n.frameAt(h,N);let u=qt(N,0,-2.4),f=t.height(u[0],u[2])-.5;i.boxO([u[0],(u[1]+f)/2-.35,u[2]],N.right,N.up,N.tan,1,(u[1]-f)/2-.35,1,c),i.boxO(qt(N,0,-2.9),N.right,N.up,N.tan,3.4,.5,1.5,a),s.boxO(qt(N,0,-3.42),N.right,N.up,N.tan,3.2,.04,1.4,6990079)}for(let h=r+20;h<o;h+=56){n.frameAt(h,N);for(let u of[-1,1])i.boxO(qt(N,u*3.45,2.4),N.right,N.up,N.tan,.06,2,.06,2763832),s.boxO(qt(N,u*3.1,4.45),N.right,N.up,N.tan,.5,.06,.12,16773320)}let l=new ze;return l.add(_i(i,dn.litDouble),_i(s,dn.glowDouble,!1)),l}var Ge={a:2.95,wall:3.2,rise:3.7,floor:-1.4};function qb(){let n=[[-Ge.a,Ge.floor]],t=14;for(let e=0;e<=t;e++){let i=Math.PI*(1-e/t);n.push([Ge.a*Math.cos(i),Ge.wall+Ge.rise*Math.sin(i)])}return n.push([Ge.a,Ge.floor]),n}function Yb(n){switch(n){case"ice":return{wall:[11132146,13233403,9423848],lamp:12579839,face:13626103,rib:15399167};case"candy":return{wall:[16751304,16773366],lamp:16765162,face:16756948,rib:16777215};default:return{wall:[6115656,7036499,5260864],lamp:16767120,face:8022618,rib:9075304}}}function Zb(n,t,e){let i=new $,s=new $,r=Yb(e.style),o=e.s0+4,a=e.s1-4,c=qb(),l=r.wall.map(lm),h=a+4-(o-4),u=Math.max(1,Math.ceil(h/2.5)),f=p=>{let y=((p-(o+6))%13+13)%13,b=Math.min(y,13-y);return .5+.5*Math.cos(Math.PI*b/6.5)},d=(p,y)=>{let b=o-4+h*p/u,v=f(b),M=1-pt(0,16,Math.min(b-e.s0,e.s1-b)),w=.82+.18*Math.sin(Math.PI*y/(c.length-1));return(.5+.38*v+.45*M)*w};Bn(s,n,o-4,a+4,2.5,c,(p,y)=>{if(y===c.length-1)return null;let b;if(e.style==="candy")b=l[(p+(y>>1))%2];else{let M=Be(p*3+1,y*5+2);b=p%5===0?lm(r.rib):l[M*l.length|0],Ti.copy(b).multiplyScalar(.92+M*.16),b=Ti}return new it().copy(b).multiplyScalar(d(p,y))},!0),Bn(s,n,o-4,a+4,5,jn(-Ge.a,Ge.a,-2,-.85),(p,y)=>y===0?4012598:2762789);for(let p=o+6;p<a;p+=13){n.frameAt(p,N);for(let y of[-1,1])s.boxO(qt(N,y*(Ge.a-.08),2.7),N.right,N.up,N.tan,.06,.28,.14,r.lamp);if(e.style==="ice")for(let y of[-.8,.8])s.boxO(qt(N,y,Ge.wall+Ge.rise-.1),N.right,N.up,N.tan,.04,.05,1.2,10348287);e.style==="candy"&&s.boxO(qt(N,0,Ge.wall+Ge.rise-.08),N.right,N.up,N.tan,.9,.04,.3,m(p))}function m(p){return Be(Math.floor(p),3)<.5?16769658:10416383}let x=new $t;for(let p of["in","out"]){let y=p==="in"?e.s0-.4:e.s1+.4;n.frameAt(y,N);let b=8.2,v=13.5,M=4.5,w=new ls([new dt(-b,-3),new dt(b,-3),new dt(b,v),new dt(-b,v)]),_=new Zs;_.moveTo(-(Ge.a+.12),-3),_.lineTo(-(Ge.a+.12),Ge.wall);for(let D=1;D<24;D++){let O=Math.PI*(1-D/24);_.lineTo((Ge.a+.12)*Math.cos(O),Ge.wall+(Ge.rise+.1)*Math.sin(O))}_.lineTo(Ge.a+.12,Ge.wall),_.lineTo(Ge.a+.12,-3),_.lineTo(-(Ge.a+.12),-3),w.holes.push(_);let S=new Es(w,{depth:M,bevelEnabled:!1,curveSegments:1});x.makeBasis(N.right,N.up,N.right.clone().cross(N.up));let C=p==="in"?M:0;x.setPosition(N.pos.x+N.tan.x*C,N.pos.y+N.tan.y*C,N.pos.z+N.tan.z*C),i.add(S,x,(D,O)=>{let I=Be(Math.floor(D.y*1.4),Math.floor((D.x+D.z)*.9));if(e.style==="candy"){let H=Math.floor((D.y-N.pos.y)/1.5);return Ti.set(H%2?16773880:16748480),Ti}return Ti.set(r.face).multiplyScalar(.84+I*.3),Ti}),S.dispose();let A=22;for(let D=0;D<A;D++){let O=Math.PI*(1-(D+.5)/A),I=(Ge.a+.6)*Math.cos(O),H=Ge.wall+(Ge.rise+.6)*Math.sin(O),Y=-Math.sin(O),k=Math.cos(O),V=qt(N,I,H,(p==="in"?-.15:.15)+(p==="in"?1:-1)*0),K=[N.right.x*Y+N.up.x*k,N.right.y*Y+N.up.y*k,N.right.z*Y+N.up.z*k],tt=[N.right.x*Math.cos(O)+N.up.x*Math.sin(O),N.right.y*Math.cos(O)+N.up.y*Math.sin(O),N.right.z*Math.cos(O)+N.up.z*Math.sin(O)],yt=e.style==="candy"?D%2?16777215:16736168:e.style==="ice"?D%2?15924223:12576503:D%2?10127990:8746339;i.boxO(V,K,tt,N.tan,.36,.5+D%2*.08,.9,yt)}let R=Be(Math.floor(y),9);if(e.style==="ice")for(let D=0;D<16;D++){let O=Math.PI*(.06+.88*(D/15)),I=(Ge.a+.18)*Math.cos(O),H=Ge.wall+(Ge.rise+.1)*Math.sin(O),Y=.8+Be(D,Math.floor(y))*1.8,k=qt(N,I,H-Y/2,p==="in"?.6:-.6),B=new $t().makeBasis(N.right,N.up,N.right.clone().cross(N.up));B.setPosition(k[0],k[1],k[2]);let V=new de(.16,Y,5);V.rotateX(Math.PI),i.add(V,B,14939903),V.dispose()}else if(e.style==="candy")for(let D of[-1,1]){let O=qt(N,D*(Ge.a+1.8),0,p==="in"?-.8:.8),I=new me(.4,.4,7.2,10),H=new $t().makeTranslation(O[0],O[1]+3.6,O[2]);i.add(I,H,k=>Math.floor((k.y-O[1]+Math.atan2(k.x-O[0],k.z-O[2])*.9)*1.2)%2===0?16777215:16726904),I.dispose();let Y=new Je(.8,1);i.add(Y,new $t().makeTranslation(O[0],O[1]+7.5,O[2]),D>0?16765514:7266559),Y.dispose()}else for(let D=0;D<5;D++){let O=(Be(D,5)-.5)*14,I=qt(N,O,11+Be(D,7)*2,p==="in"?1.2:-1.2),H=new Je(.9+Be(D,11)*1.1,0);i.add(H,new $t().makeTranslation(I[0],I[1],I[2]).multiply(new $t().makeScale(1.4,.8,1)),6970962),H.dispose()}}let g=new ze;return g.add(_i(i,dn.litDouble),_i(s,dn.glowDouble,!1)),g}function Kb(n,t,e){let i=document.createElement("canvas");i.width=1024,i.height=256;let s=i.getContext("2d");s.fillStyle="#1b2430",s.fillRect(0,0,1024,256),s.fillStyle=e,s.fillRect(0,0,1024,26),s.fillRect(0,230,1024,26),s.strokeStyle="#f6efe0",s.lineWidth=8,s.strokeRect(22,40,980,176),s.fillStyle="#f6efe0",s.textAlign="center",s.textBaseline="middle",s.font='800 96px "Trebuchet MS", "Segoe UI", sans-serif',s.fillText(n.toUpperCase(),512,112),s.font='500 38px "Trebuchet MS", "Segoe UI", sans-serif',s.fillStyle=e,s.fillText(t,512,183);let r=new Ys(i);return r.colorSpace=Sn,r.anisotropy=4,r}function Jb(n,t,e,i){let s=new $,r=new $,o=mn[e.zone],a=Ti.set(o.accent).getHex(),c="#"+Ti.getHexString(),l=e.sc-56,h=e.sc+56,u=[12083262,11097914],f=13221286,d=15909424,m=8017464,x=8093842;Bn(s,n,l,h,4,jn(2.05,7.2,-1.8,1.1),(_,S)=>S===0?_%2?13616301:12826527:S===3?u[_%2]:9208952),Bn(s,n,l,h,4,jn(2.05,2.55,1.1,1.13),()=>d);for(let[_,S]of[[l,-1],[h,1]]){n.frameAt(_,N);let C=qt(N,2.05,1.1),A=qt(N,7.2,1.1),R=qt(N,2.05,-1,S*5),D=qt(N,7.2,-1,S*5);s.quad(C,A,D,R,12826527)}let g=e.sc-30,p=e.sc+30;Bn(s,n,g-1,p+1,3,jn(1.4,7.9,5.35,5.65),(_,S)=>S===0?5922928:S===1||S===3?a:15721932),Bn(s,n,g-1,p+1,6,jn(1.4,7.9,5.65,5.75),()=>15327692);for(let _=g;_<=p+.1;_+=7.5)n.frameAt(_,N),s.boxO(qt(N,6.9,3.2),N.right,N.up,N.tan,.14,2.15,.14,x),s.boxO(qt(N,6.9,5.2),N.right,N.up,N.tan,.3,.14,.3,a);for(let _=g+4;_<=p;_+=15){n.frameAt(_,N),s.boxO(qt(N,6.5,1.55,0),N.right,N.up,N.tan,.3,.05,1,m),s.boxO(qt(N,6.78,1.95,0),N.right,N.up,N.tan,.05,.3,1,m);for(let S of[-.85,.85])s.boxO(qt(N,6.5,1.3,S),N.right,N.up,N.tan,.28,.2,.05,x)}for(let _=l+7;_<=h-4;_+=15)n.frameAt(_,N),s.boxO(qt(N,2.9,3.1),N.right,N.up,N.tan,.06,2,.06,x),r.boxO(qt(N,2.9,5.25),N.right,N.up,N.tan,.2,.22,.2,16773312),s.boxO(qt(N,2.9,5.5),N.right,N.up,N.tan,.3,.05,.3,x);Bn(s,n,l,h,4,jn(7.05,7.2,1.1,2),(_,S)=>_%2?m:9201220),n.frameAt(e.sc-14,N);let y=qt(N,12.8,2.6);s.boxO(y,N.right,N.up,N.tan,4,3.8,9,{side:15720640,top:15720640},!0),s.boxO(qt(N,12.8,6.65),N.right,N.up,N.tan,4.8,.3,9.8,a);{let _=[N.right.x,N.right.y,N.right.z],S=[N.up.x,N.up.y,N.up.z],C=[N.tan.x,N.tan.y,N.tan.z],A=(B,V,K)=>[y[0]+_[0]*B+S[0]*V+C[0]*K,y[1]+_[1]*B+S[1]*V+C[1]*K,y[2]+_[2]*B+S[2]*V+C[2]*K],R=Ti.set(a).clone().multiplyScalar(.8).getHex(),D=A(-4.7,4.4,-9.8),O=A(4.7,4.4,-9.8),I=A(0,6.6,-9.8),H=A(-4.7,4.4,9.8),Y=A(4.7,4.4,9.8),k=A(0,6.6,9.8);s.quad(D,H,k,I,R),s.quad(Y,O,I,k,R),s.quad(H,D,O,Y,3816776),s.tri(D,I,O,15720640),s.tri(H,Y,k,15720640)}for(let _ of[-6,-2.5,2,5.4])r.boxO(qt(N,10.78,2.9,_),N.right,N.up,N.tan,.04,.55,.6,16769696),s.boxO(qt(N,10.76,2.9,_),N.right,N.up,N.tan,.03,.7,.75,m);s.boxO(qt(N,10.78,1.7,.2),N.right,N.up,N.tan,.05,1.05,.6,m);let b=_=>Be(Math.floor(e.sc)+_*17,41);for(let _=0;_<6;_++){n.frameAt(e.sc+8+_*3.6,N);let S=5.2+b(_)*1.2;_%2?s.boxO(qt(N,S,1.1+.4),N.right,N.up,N.tan,.4,.4,.4,[11106367,12618570][_%3%2]):s.add(new me(.34,.34,.8,8),new $t().makeTranslation(...qt(N,S,1.5)),8014380)}n.frameAt(e.sc,N),s.boxO(qt(N,3.3,3.4),N.right,N.up,N.tan,.08,2.3,.08,x),r.boxO(qt(N,3.3,5.8),N.right,N.up,N.tan,.42,.42,.06,16775136),s.boxO(qt(N,3.3,5.8,0),N.right,N.up,N.tan,.03,.34,.07,x),n.frameAt(e.stopS+3,N),s.boxO(qt(N,2.55,2),N.right,N.up,N.tan,.07,1.6,.07,15658734),s.boxO(qt(N,2.55,3.4),N.right,N.up,N.tan,.42,.32,.05,14168876),r.boxO(qt(N,2.55,3.4),N.right,N.up,N.tan,.3,.2,.06,16773360),n.frameAt(e.stopS,N),r.boxO(qt(N,2.3,1.14),N.right,N.up,N.tan,.2,.005,.3,16777215);let v=new ze;v.add(_i(s,dn.litDouble),_i(r,dn.glowDouble,!1));let M=Kb(e.name,o.sub||"",c);i.textures.push(M);let w=new wn({map:M,side:Nn});i.materials.push(w);for(let _ of[e.sc-44,e.sc+6,e.sc+44]){n.frameAt(_,N);let S=new he(new Yn(4.4,1.1),w),C=qt(N,6.3,4.1);S.position.set(C[0],C[1],C[2]);let A=new $t().makeBasis(N.tan.clone().negate(),N.up,N.right.clone().negate());S.quaternion.setFromRotationMatrix(A),v.add(S);let R=new $;R.boxO(qt(N,6.55,2.5),N.right,N.up,N.tan,.06,1.4,.06,x),v.add(_i(R,dn.lit))}return v}var Qc=class{constructor(t,e,i){this.root=new ze,this.root.name="features",t.add(this.root),this.track=e,this.field=i,this.entries=[];let s=(r,o,a,c)=>{let l=(a+c)/2,h=Math.round(e.wrap(l)/e.ds)%e.n;this.entries.push({kind:r,ref:o,s0:a,s1:c,sc:l,cx:e.px[h],cz:e.pz[h],half:(c-a)/2,group:null,owned:{textures:[],materials:[]}})};e.bridges.forEach(r=>s("bridge",r,r.s0-30,r.s1+30)),e.tunnels.forEach(r=>s("tunnel",r,r.s0-12,r.s1+12)),e.stations.forEach(r=>s("station",r,r.s0-10,r.s1+10))}build(t){let e=this.track,i=this.field;if(t.kind==="bridge"){let s=t.ref.style;t.group=s==="wood"?Gb(e,i,t.ref):s==="steel"?Vb(e,i,t.ref):s==="stone"?Wb(e,i,t.ref):Xb(e,i,t.ref)}else t.kind==="tunnel"?t.group=Zb(e,i,t.ref):t.group=Jb(e,i,t.ref,t.owned);t.group.name=t.kind+" "+(t.ref.id||t.ref.name),this.root.add(t.group)}drop(t){this.root.remove(t.group),t.group.traverse(e=>e.geometry&&e.geometry.dispose());for(let e of t.owned.textures)e.dispose();for(let e of t.owned.materials)e.dispose();t.owned={textures:[],materials:[]},t.group=null}update(t,e=4){let i=e>1e8,s=0;for(let r of this.entries){let o=Math.hypot(r.cx-t.x,r.cz-t.z);r.group?o>r.half+1500&&this.drop(r):o<r.half+900&&(i||s===0&&e>.5)&&(this.build(r),s++)}}};var jc=class{constructor(t,e,i,s){this.scene=t,this.track=e,this.field=i,this.q=s,this.root=new ze,this.root.name="world",t.add(this.root),this.chunks=new Map,this.segments=new Map,this.waterMat=dp(),this.frame=0,this.segCount=Math.ceil(e.L/Ds),this.segMid=[];for(let r=0;r<this.segCount;r++){let o=Math.min(e.n-1,Math.round((r+.5)*Ds/e.ds));this.segMid.push([e.px[o],e.pz[o]])}this.features=new Qc(this.root,e,i),this.stats={chunks:0,segments:0,built:0}}setQuality(t){this.q=t}makeChunk(t,e){let i=pp(this.field,t,e),s=new ze;s.name=`chunk ${t},${e}`;let r=new he(i.geometry,lf);r.receiveShadow=!0,r.castShadow=!0,r.matrixAutoUpdate=!1,s.add(r);let o=[],a=[];i.minH<Ye-.05&&a.push(Ye);let c=i.x0+_e/2,l=i.z0+_e/2;for(let f of this.track.bridges){if(f.waterY===void 0)continue;let d=Math.round(f.sc/this.track.ds)%this.track.n,m=this.track.px[d]-c,x=this.track.pz[d]-l;m*m+x*x<520*520&&i.minH<f.waterY-.05&&a.push(f.waterY)}for(let f of a){let d=gp(i,f);if(d){let m=new he(d,this.waterMat);m.matrixAutoUpdate=!1,m.renderOrder=5,s.add(m),o.push(m)}}let h=Jp(i,this.field,this.q);s.add(h),this.root.add(s);let u={cx:t,cz:e,root:s,mesh:r,props:h,waters:o,center:new L(c,(i.minH+i.maxH)/2,l)};return this.chunks.set(t+","+e,u),this.stats.built++,u}disposeChunk(t){this.root.remove(t.root),t.mesh.geometry.dispose();for(let e of t.waters)e.geometry.dispose();for(let e of t.props.children)e.dispose()}prime(t,e=2){let i=Math.floor(t.x/_e),s=Math.floor(t.z/_e);for(let r=-e;r<=e;r++)for(let o=-e;o<=e;o++){if(o*o+r*r>e*e+1)continue;let a=i+o+","+(s+r);this.chunks.has(a)||this.makeChunk(i+o,s+r)}this.updateSegments(t,99,1e9),this.features.update(t,1e9)}updateSegments(t,e=1,i=0){let s=this.q.viewChunks*_e+120,r=s*s,o=0;for(let a=0;a<this.segCount;a++){let[c,l]=this.segMid[a],h=c-t.x,u=l-t.z,f=h*h+u*u<r,d=this.segments.get(a);if(f&&!d&&o<e){let m=sm(this.track,a);this.root.add(m),this.segments.set(a,m),o++}else!f&&d&&h*h+u*u>(s+150)*(s+150)&&(this.root.remove(d),d.traverse(m=>m.geometry&&m.geometry.dispose()),this.segments.delete(a))}}update(t,e=6){this.frame++;let i=this.q.viewChunks,s=Math.floor(t.x/_e),r=Math.floor(t.z/_e),o=performance.now(),a=null,c=1/0,l=Math.ceil(i),h=[];for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++){let d=f*f+u*u;if(d>i*i)continue;let m=s+f+","+(r+u);this.chunks.has(m)||h.push([d,s+f,r+u])}if(h.length){h.sort((f,d)=>f[0]-d[0]);let u=0;for(let[,f,d]of h)if(this.makeChunk(f,d),u++,u>=2||performance.now()-o>e)break}if(this.frame%15===0)for(let[u,f]of this.chunks){let d=f.cx-s,m=f.cz-r;d*d+m*m>(i+1.6)*(i+1.6)&&(this.disposeChunk(f),this.chunks.delete(u))}if(performance.now()-o<e&&this.updateSegments(t,1),this.features.update(t,e-(performance.now()-o)),this.frame%4===0)for(let u of this.chunks.values()){let f=u.center.x-t.x,d=u.center.z-t.z,m=Math.sqrt(f*f+d*d);$p(u.props,m,this.q),u.root.visible=m<(i+.8)*_e}this.stats.chunks=this.chunks.size,this.stats.segments=this.segments.size}updateEnvironment(t,e,i){sr.uTime.value=t,sr.uLamp.value=e.lamp;let s=this.waterMat.uniforms;s.uTime.value=t,s.uHorizon.value.copy(e.horizon),s.uZenith.value.copy(e.skyTop),s.uSunDir.value.copy(i),s.uSunColor.value.copy(e.sunColor);let r=Math.min(1,e.hemi*.55+e.sun*.12);s.uShallow.value.setRGB(.05*r+.01,.44*r+.02,.47*r+.035),s.uDeep.value.setRGB(.006*r+.004,.1*r+.01,.24*r+.025)}};var W=1.2;var or=.55,ut={wood:9136711,woodDark:6243376,woodLight:11569756,cream:15787208,ceiling:15985362,brass:13214282,steel:3817031,steelLight:8159885,rubber:2369068,floor:7163960,carpet:9251893,glassDark:1911352,gold:14727242,white:16184298,black:1776672,red:12728882,copper:12085306};function eh(n,t,e,i){let s=n-t*2,r=Math.max(1,Math.floor(s/i)),a=-(r*i)/2,c=[];for(let l=0;l<r;l++){let h=a+(l+.5)*i;c.push({a:h-e/2,b:h+e/2,c:h})}return c}function th(n,t,e,i,s,r,o,a,c){if(r-s<.001)return;let l=t*1.38,h=t*1.5,u=Math.min(l,h),f=Math.max(l,h),d={top:c,bottom:c,nz:c,pz:c};t<0?(d.nx=o,d.px=a):(d.px=o,d.nx=a),n.box(u,e,s,f,i,r,d)}function fa(n,t,e){let i=e.L,s=-i/2,r=i/2,{lower:o,upper:a}=e,c=e.wood??ut.wood,l=e.wallEnd??r,h=e.roofEnd??r;n.box(-1.5,.98,s,1.5,W,r,{top:e.floor??ut.floor,side:ut.steel,bottom:ut.steel}),n.box(-1,.55,s+4.4,1,.98,r-4.4,ut.black),n.box(-1.2,.8,s+.4,1.2,.98,s+1.4,ut.black),n.box(-1.2,.8,r-1.4,1.2,.98,r-.4,ut.black),n.box(-1.5,.86,s,-1.4,1.2,r,o),n.box(1.4,.86,s,1.5,1.2,r,o),n.box(-1.5,.82,s-.05,1.5,1,s+.1,ut.steel),n.box(-1.5,.82,r-.1,1.5,1,r+.05,ut.steel);let u=4866104;for(let p of[-1,1]){th(n,p,W,2.15,s,l,o,c,u);let y=p*1.505;n.box(Math.min(y,p*1.52),2.1,s,Math.max(y,p*1.52),2.15,l,ut.gold),th(n,p,3.25,3.58,s,l,a,ut.ceiling,u);let b=s,v=e.spans;for(let M of v){M.a>b&&th(n,p,2.15,3.25,b,M.a,a,c,u),b=M.b;let w=p*1.38;n.box(Math.min(w,w-p*.05),2.13,M.a,Math.max(w,w-p*.05),2.2,M.b,ut.woodDark),n.box(Math.min(w,w-p*.03),3.22,M.a,Math.max(w,w-p*.03),3.27,M.b,ut.brass)}b<l&&th(n,p,2.15,3.25,b,l,a,c,u);for(let M of e.doors||[]){let w=p*1.506,_=Math.min(w,p*1.535),S=Math.max(w,p*1.535);n.box(_,W,M-.5,S,3.25,M+.5,e.doorColor??o),n.box(_,2.35,M-.38,S+.003*p,3.1,M+.38,ut.glassDark),n.box(_,1.9,M+.36,S+.01*p,2.1,M+.4,ut.brass)}}let f=8,d=p=>3.58+.42*(1-(p/1.5)**2),m=p=>3.5+.34*(1-(p/1.4)**2);for(let p=0;p<f;p++){let y=-1.5+3*p/f,b=-1.5+3*(p+1)/f;n.quad([y,d(y),h],[b,d(b),h],[b,d(b),s],[y,d(y),s],e.roof);let v=Math.max(-1.4,y),M=Math.min(1.4,b);M>v&&n.quad([M,m(M),h],[v,m(v),h],[v,m(v),s],[M,m(M),s],ut.ceiling)}for(let p=s+2;p<h-1.5;p+=3.2)n.box(-.25,3.98,p,.25,4.08,p+.6,ut.steelLight);let x=(p,y,b)=>{let M=y<0?p:p-.12,w=y<0?p+.12:p,_=(S,C,A,R)=>{n.box(S,A,M,C,R,w,{side:ut.cream,nz:y<0?ut.steelLight:c,pz:y<0?c:ut.steelLight,top:ut.cream,bottom:ut.cream})};b==="solid"?_(-1.4,1.4,W,3.6):b==="door"&&(_(-1.4,-or,W,3.6),_(or,1.4,W,3.6),_(-or,or,3.4,3.6))};x(s,-1,e.front),x(r,1,e.rear);let g=(p,y)=>{let b=.5*y,v=Math.min(p,p+b),M=Math.max(p,p+b);n.box(-.78,1,v,-.62,3.5,M,ut.rubber),n.box(.62,1,v,.78,3.5,M,ut.rubber),n.box(-.78,3.34,v,.78,3.5,M,ut.rubber),n.box(-.78,1,v,.78,W,M,{top:3816774,side:ut.steel,bottom:ut.steel})};e.front==="door"&&g(s,-1),e.rear==="door"&&g(r,1)}function da(n,t,e=3.8,i=16773312){for(let s of t)n.box(-.16,e-.04,s-.16,.16,e,s+.16,i),n.box(-.5,e-.02,s-.03,.5,e,s+.03,16774872)}function $b(n,t,e,i,s=ut.woodDark,r=-1){let o=r<0?1:-1,a=.5;n.box(t-a*1,W,e-.22,t+a*1,W+.18,e+.22,ut.black),n.box(t-a,W+.18,e-.26,t+a,W+.46,e+.26,{top:i,side:i,bottom:ut.black});let c=e+o*.2-.07,l=e+o*.2+.07;n.box(t-a,W+.46,Math.min(c,l),t+a,W+1,Math.max(c,l),{side:i,top:s,bottom:i}),n.box(t-a,W+.92,Math.min(c,l)-0,t+a,W+1.03,Math.max(c,l),s),n.box(t-a-.05,W+.46,e-.25,t-a,W+.62,e+.25,s),n.box(t+a,W+.46,e-.25,t+a+.05,W+.62,e+.25,s)}function ar(n,t,e,i=1){n.cyl(t,W+.22*i,e,.22*i,.17*i,.44*i,8,9062964);let s=Ae(Math.floor(t*100+e*10));for(let r=0;r<5;r++){let o=r/5*J;n.add(new de(.14*i,.8*i,4),G(t+Math.cos(o)*.12*i,W+.8*i,e+Math.sin(o)*.12*i,Math.sin(o)*.5,o,-Math.cos(o)*.5),r%2?3967556:3045946)}n.sphere(t,W+1*i,e,.2*i,4890702,0)}function pa(){return{b:new $,g:new $,colliders:[],seats:[],interact:[],extras:[]}}function cm(){let n=pa(),t=16,e=eh(t,2.2,1.35,1.9),i=2060408,s=15721929;fa(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.9,6.9],doorColor:1596002});let r=12,o=-5.35;for(let a=0;a<r;a++){let c=o+a*.93;for(let l of[-1,1]){let h=l*.92;$b(n.b,h,c,11024964),n.colliders.push({x0:h-.52,x1:h+.52,z0:c-.3,z1:c+.32});for(let u of[-.25,.25])n.seats.push({x:h+u,z:c,y:W+.46,yaw:0})}}n.b.box(-.32,W,-t/2+.12,.32,W+.012,t/2-.12,{top:ut.carpet,side:ut.carpet});for(let a of[-1,1]){n.b.box(a*1-.38,3,-t/2+1.7,a*1+.38,3.05,t/2-1.7,ut.brass);for(let c of e)n.b.box(a*1.34-.025,2.35,c.a-.04,a*1.34+.025,3.2,c.a+.12,12076351),n.b.box(a*1.34-.025,2.35,c.b-.12,a*1.34+.025,3.2,c.b+.04,12076351)}return da(n.g,[-5,-2.5,0,2.5,5]),ar(n.b,-1.1,-6.2),ar(n.b,1.1,6.2),n.colliders.push({x0:-1.4,x1:-.8,z0:-6.45,z1:-5.95},{x0:.8,x1:1.4,z0:5.95,z1:6.45}),n.b.box(-1.35,W,6,-.8,W+.9,7.2,7031346),n.colliders.push({x0:-1.4,x1:-.78,z0:5.9,z1:7.3}),{L:t,...n,name:"COACH",lower:i,upper:s,spans:e,doors:[-6.9,6.9]}}function hm(){let n=pa(),t=16,e=eh(t,2.2,1.35,1.9),i=8004659,s=15721929;fa(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.9,6.9],doorColor:6167079,wood:7227954});let r=[-4.4,-1.5,1.4];for(let o of[-1,1]){let a=o*.98;for(let c of r){n.b.box(a-.42,W+.74,c-.46,a+.42,W+.78,c+.46,{top:16117728,side:16117728,bottom:16117728}),n.b.box(a-.42,W+.781,c-.08,a+.42,W+.79,c+.08,12728882),n.b.cyl(a,W+.37,c,.06,.06,.74,6,ut.steel),n.b.cyl(a,W+.02,c,.24,.24,.04,8,ut.steel),n.b.cyl(a,W+.88,c,.03,.05,.2,6,ut.brass),n.g.add(new de(.1,.12,8),G(a,W+1.04,c),16766858),n.b.cyl(a-.18,W+.82,c+.2,.04,.03,.07,6,16777215),n.b.cyl(a+.16,W+.82,c-.22,.04,.03,.07,6,16777215);for(let l of[-1,1]){let h=c+l*.78;n.b.box(a-.44,W,h-.22,a+.44,W+.2,h+.22,ut.black),n.b.box(a-.44,W+.2,h-.23,a+.44,W+.46,h+.23,3111509),n.b.box(a-.44,W+.46,h+l*.14-.06,a+.44,W+1.02,h+l*.14+.06,3111509),n.seats.push({x:a,z:h,y:W+.46,yaw:l>0?0:Math.PI,bench:!0})}n.colliders.push({x0:a-.46,x1:a+.46,z0:c-1.06,z1:c+1.06})}}n.b.box(.62,W,4,1.38,W+.95,6.3,{top:15262938,side:12076351}),n.b.box(.62,W+.95,4,1.38,W+1,6.3,ut.steelLight),n.b.box(.65,W+1,4.3,1,W+1.28,4.7,ut.steelLight),n.b.cyl(1,W+1.15,5.4,.2,.2,.3,8,ut.steelLight),n.b.box(-1.38,W,4.2,-.98,W+2.1,6.2,5979434);for(let o=0;o<4;o++)n.b.box(-.98,W+.15+o*.5,4.3,-.96,W+.55+o*.5,6.1,8017464);n.colliders.push({x0:.6,x1:1.4,z0:3.95,z1:6.35},{x0:-1.4,x1:-.96,z0:4.15,z1:6.25}),n.g.box(-1.37,2.3,3,-1.35,3,3.9,2767406);for(let o=0;o<4;o++)n.g.box(-1.355,2.45+o*.13,3.1,-1.345,2.51+o*.13,3.1+.45+o%3*.12,15985362);return da(n.g,[-4.4,-1.5,1.4,4.8]),ar(n.b,-1.12,-6.5,.8),n.colliders.push({x0:-1.38,x1:-.86,z0:-6.76,z1:-6.24}),n.interact.push({type:"food",x:1,z:5.2,y:W+1.1,r:1.7,label:"Grab a snack"}),{L:t,...n,name:"DINING",lower:i,upper:s,spans:e,doors:[-6.9,6.9]}}function um(){let n=pa(),t=15,e=eh(t,2.2,1.35,1.9),i=2310008,s=15721929;fa(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.4,6.4],doorColor:1716062,wood:6965812}),n.b.box(-.9,W,-4.2,.9,W+.014,1.8,{top:2903951,side:2903951}),n.b.box(-.7,W+.014,-4,.7,W+.02,1.6,{top:15253834,side:15253834}),n.b.box(-.55,W+.02,-3.85,.55,W+.026,1.45,{top:2903951,side:2903951});let r=-5.6,o=-1.8;n.b.box(-1.38,W,r,-.78,W+.22,o,ut.black),n.b.box(-1.38,W+.22,r,-.78,W+.5,o,3496104),n.b.box(-1.38,W+.5,r,-1.2,W+1,o,3496104),n.b.box(-1.38,W+.5,r,-.78,W+.7,r+.15,2837130),n.b.box(-1.38,W+.5,o-.15,-.78,W+.7,o,2837130),n.colliders.push({x0:-1.4,x1:-.76,z0:r-.02,z1:o+.02});for(let l of[-4.9,-3.7,-2.5])n.seats.push({x:-1.05,z:l,y:W+.5,yaw:-Math.PI/2,sofa:!0});for(let l of[-5,-3.2])n.b.box(.78,W,l-.38,1.38,W+.2,l+.38,ut.black),n.b.box(.78,W+.2,l-.38,1.38,W+.5,l+.38,13082670),n.b.box(1.22,W+.5,l-.38,1.38,W+1,l+.38,13082670),n.b.box(.78,W+.5,l-.38,1.38,W+.66,l-.26,10847263),n.b.box(.78,W+.5,l+.26,1.38,W+.66,l+.38,10847263),n.colliders.push({x0:.76,x1:1.4,z0:l-.4,z1:l+.4}),n.seats.push({x:1.05,z:l,y:W+.5,yaw:Math.PI/2});n.b.cyl(0,W+.3,-3,.32,.32,.04,10,ut.woodLight),n.b.cyl(0,W+.15,-3,.05,.05,.3,6,ut.steel);let a=.6;n.b.box(.8,W,a-.5,1.38,W+1.35,a+.5,9054778),n.b.add(new me(.5,.5,.58,14,1,!1,0,Math.PI),G(1.09,W+1.35,a,0,0,Math.PI/2,1,1,1),9054778),n.b.box(.78,W+.05,a-.46,.8,W+.25,a+.46,ut.steelLight),n.colliders.push({x0:.78,x1:1.4,z0:a-.52,z1:a+.52}),n.interact.push({type:"jukebox",x:.95,z:a,y:W+1.1,r:1.7,label:"Change the music"}),n.extras.push({type:"jukeboxGlow",x:.79,y:W+.55,z:a}),n.b.box(-1.38,W,.2,-1,W+2.1,3.2,5979434);let c=Ae(12);for(let l=0;l<4;l++){n.b.box(-1,W+.35+l*.5,.2,-.99,W+.38+l*.5,3.2,8017464);let h=.3;for(;h<3.1;){let u=.05+c()*.07,f=.25+c()*.16,d=[12076351,3111509,2837130,14727242,8010378,15261904][Math.floor(c()*6)];n.b.box(-1,W+.38+l*.5,h,-.74,W+.38+l*.5+f,h+u,d),h+=u+.005}}return n.colliders.push({x0:-1.4,x1:-.7,z0:.15,z1:3.25}),n.extras.push({type:"map",x:1.372,y:2.55,z:3.9,w:2.7,h:1.4}),n.b.box(1.36,1.8,2.5,1.385,3.3,5.3,ut.woodDark),n.b.cyl(-1.05,W+.5,4.9,.03,.03,1,6,ut.brass),n.b.sphere(-1.05,W+1.15,4.9,.28,3831992,1),n.b.sphere(-1,W+1.18,4.75,.2,5939278,0),n.colliders.push({x0:-1.3,x1:-.78,z0:4.6,z1:5.2}),ar(n.b,1.1,6.15,1),n.colliders.push({x0:.85,x1:1.4,z0:5.9,z1:6.45}),ar(n.b,-1.1,-6.15,.9),da(n.g,[-4.5,-2,.5,3,5.5]),{L:t,...n,name:"LOUNGE",lower:i,upper:s,spans:e,doors:[-6.4,6.4]}}function fm(){let n=pa(),t=17,e=t,i=eh(t,3,1.35,1.9).filter(h=>h.b<4.4),s=12945950,r=15721929,o=4.95;fa(n.b,n.g,{L:t,lower:s,upper:r,roof:14276303,spans:i,front:"door",rear:"deck",doors:[-7.4],doorColor:10119954,wood:8017462,wallEnd:o+.06,roofEnd:o+.06});for(let[h,u]of[[-1.4,-.5],[.5,1.4]])n.b.box(h,W,o-.06,u,2,o+.06,{side:6965812,pz:ut.cream,nz:6965812,top:ut.cream}),n.colliders.push({x0:h,x1:u,z0:o-.1,z1:o+.1});n.b.box(-1.4,3.3,o-.06,1.4,3.6,o+.06,{side:ut.cream}),n.b.box(-1.4,2,o-.06,-1.3,3.3,o+.06,ut.cream),n.b.box(1.3,2,o-.06,1.4,3.3,o+.06,ut.cream),n.b.box(-.58,W,o-.06,-.5,3.3,o+.06,ut.cream),n.b.box(.5,W,o-.06,.58,3.3,o+.06,ut.cream),n.b.box(-1.5,.98,4.9,1.5,W+.004,t/2,{top:8084285,side:ut.steel,bottom:ut.steel}),n.b.box(-1.55,3.7,4.9,1.55,3.78,6.6,{top:14276303,side:14276303,bottom:ut.cream});for(let h of[-1.45,1.45])n.b.box(h-.05,W,6.5,h+.05,3.72,6.6,ut.woodDark);let a=1.05;for(let h of[-1.45,1.45]){n.b.box(h-.03,W+a-.04,4.95,h+.03,W+a+.02,t/2-.05,ut.brass),n.b.box(h-.02,W+.5,4.95,h+.02,W+.54,t/2-.05,ut.brass);for(let u=5.3;u<t/2;u+=.55)n.b.box(h-.02,W,u,h+.02,W+a,u+.04,ut.brass)}let c=t/2-.08;n.b.box(-1.45,W+a-.04,c-.03,1.45,W+a+.02,c+.03,ut.brass),n.b.box(-1.45,W+.5,c-.02,1.45,W+.54,c+.02,ut.brass);for(let h=-1.4;h<1.45;h+=.28)n.b.box(h-.02,W,c-.02,h+.02,W+a,c+.02,ut.brass);n.b.box(-.6,W+.58,c-.04,.6,W+.98,c,2046564),n.g.box(-.55,W+.62,c-.005,.55,W+.94,c+.005,3103386);for(let h of[-1.2,1.2])n.b.cyl(h,W+1.35,c,.12,.12,.12,8,ut.steel,Math.PI/2,0,0),n.g.add(new me(.1,.1,.06,8),G(h,W+1.35,c+.05,Math.PI/2,0,0),16724016);n.b.cyl(-1.3,W+1.9,c-.12,.02,.025,1.8,5,ut.steelLight),n.extras.push({type:"flag",x:-1.3,y:W+2.45,z:c-.12});for(let[h,u,f]of[[-.85,2.7,Math.PI*.8],[.85,2.7,-Math.PI*.8],[-.85,.2,Math.PI*.75],[.85,.2,-Math.PI*.75]])n.b.cyl(h,W+.12,u,.2,.26,.24,8,ut.black),n.b.box(h-.38,W+.24,u-.38,h+.38,W+.5,u+.38,13673774),n.b.box(h-.38,W+.5,u-.38,h+.38,W+1.05,u-.26,13673774),n.colliders.push({x0:h-.42,x1:h+.42,z0:u-.42,z1:u+.42}),n.seats.push({x:h,z:u,y:W+.5,yaw:Math.PI});let l=-.95;n.b.cyl(l,W+.4,1.45,.26,.26,.04,10,ut.woodLight),n.b.cyl(l,W+.2,1.45,.05,.05,.4,6,ut.steel),n.b.cyl(l,W+.5,1.45,.02,.03,.2,6,ut.brass),n.g.add(new de(.1,.12,8),G(l,W+.64,1.45),16766858),n.colliders.push({x0:l-.28,x1:l+.28,z0:1.17,z1:1.73});for(let h of[-1,1]){n.b.box(h*1.38-(h>0?.55:0),W,-4.6,h*1.38+(h<0?.55:0),W+.46,-1.8,{side:13673774,top:13673774}),n.b.box(h*1.38-(h>0?.12:0),W+.46,-4.6,h*1.38+(h<0?.12:0),W+1,-1.8,13673774),n.colliders.push({x0:h<0?-1.4:.83,x1:h<0?-.83:1.4,z0:-4.65,z1:-1.75});for(let u of[-3.9,-2.7])n.seats.push({x:h*1.1,z:u,y:W+.46,yaw:h*Math.PI/2})}return n.b.box(-.32,W,-t/2+.12,.32,W+.012,4.9,{top:6957621,side:6957621}),ar(n.b,-1.1,-7.1,.9),n.colliders.push({x0:-1.4,x1:-.8,z0:-7.4,z1:-6.8}),ar(n.b,1.1,4.5,1),n.colliders.push({x0:.85,x1:1.4,z0:4.15,z1:4.85}),da(n.g,[-5,-2.5,0,2.5]),n.g.box(-.2,3.66,5.6,.2,3.7,6,16773312),n.interact.push({type:"binoculars",x:0,z:7.4,y:W+1.5,r:2.4,label:"Zoom"}),{L:t,...n,name:"OBSERVATION",lower:s,upper:r,spans:i,doors:[-7.4],deckFrom:4.9,rearDeck:!0}}function dm(){let n=pa(),t=12,e=-t/2,i=11741229,s=15721929,r=[{a:-5.55,b:-4.05,c:-4.8},{a:-3.75,b:-2.25,c:-3}],o=[];for(let x of[-.4,1.2,2.8,4.4])o.push({a:x-.45,b:x+.45,c:x});let a=[...r,...o];fa(n.b,n.g,{L:t,lower:i,upper:s,roof:3816773,spans:a,front:"cab",rear:"door",doors:[],wood:6965812,floor:3882822});let c=e,l=.14;n.b.box(-1.5,W,c,1.5,2.1,c+l,{nz:i,pz:ut.woodDark,side:i,top:ut.woodDark}),n.b.box(-1.5,3.4,c,1.5,3.62,c+l,{nz:s,pz:ut.cream,side:s,bottom:ut.cream});for(let x of[-.54,.4])n.b.box(x,2.1,c,x+.14,3.4,c+l,{nz:s,pz:ut.cream,side:s});n.b.box(-1.5,2.1,c,-1.38,3.4,c+l,{nz:s,pz:ut.cream,side:s}),n.b.box(1.38,2.1,c,1.5,3.4,c+l,{nz:s,pz:ut.cream,side:s});let h=-1.55;n.b.box(-1.4,W,h-.06,-1.35+0,3.6,h+.06,ut.cream),n.b.box(-.4,W,h-.06,1.4,3.6,h+.06,{side:ut.cream,nz:6965812,pz:6965812}),n.b.box(-1.4,3.15,h-.06,-.4,3.6,h+.06,ut.cream),n.colliders.push({x0:-.4,x1:1.4,z0:h-.1,z1:h+.1},{x0:-1.42,x1:-1.34,z0:h-.1,z1:h+.1});let u=e+l,f=e+.82;n.b.box(-1.38,W,u,1.38,1.95,f,{side:5913384,top:3811872}),n.b.box(-1.38,1.95,u,1.38,2.05,f,2895670),n.colliders.push({x0:-1.4,x1:1.4,z0:e,z1:f+.02}),n.b.cyl(0,W+.22,-3.7,.16,.2,.44,8,ut.steel),n.b.cyl(0,W+.5,-3.7,.34,.34,.12,10,6957614),n.b.box(-.3,W+.55,-3.5,.3,W+1.1,-3.42,6957614),n.colliders.push({x0:-.38,x1:.38,z0:-4.1,z1:-3.3}),n.seats.push({x:0,z:-3.7,y:W+.52,yaw:0,driver:!0}),n.b.box(1,W,-2.7,1.38,W+.45,-1.75,6965812),n.colliders.push({x0:.98,x1:1.4,z0:-2.75,z1:-1.7}),n.seats.push({x:1.2,z:-2.2,y:W+.46,yaw:Math.PI/2}),n.g.add(new sn(.1,8,6),G(0,3.45,-3.4),16773312),n.b.cyl(0,3.55,-3.4,.01,.01,.2,4,ut.brass),n.g.box(.8,3.3,-5,.84,3.34,-4.4,16774096),n.b.box(.1,W,-.55,1.4,1.55,4.6,{side:2895670,top:3817031});let d=new me(.62,.62,5.1,18);n.b.add(d,G(.78,2.18,2,Math.PI/2,0,0),x=>Math.abs((x.z-2)*2%1)<.04?new it(ut.brass):new it(ut.copper));for(let x of[-.3,.9,2.1,3.3,4.5])n.b.add(new me(.645,.645,.1,18),G(.78,2.18,x,Math.PI/2,0,0),ut.brass);n.b.add(new sn(.62,12,8,0,J,0,Math.PI/2),G(.78,2.18,-.55,-Math.PI/2,0,0),ut.copper),n.colliders.push({x0:.08,x1:1.4,z0:-.6,z1:4.65}),n.b.cyl(-1.28,3.25,2.2,.05,.05,7.4,6,ut.brass,Math.PI/2,0,0),n.b.cyl(-1.18,3.1,2.2,.035,.035,7.4,6,ut.steelLight,Math.PI/2,0,0),n.b.cyl(.5,3.3,1,.06,.06,6,6,ut.copper,Math.PI/2,0,0);for(let[x,g]of[[.45,2.55],[.95,2.5],[.7,2]])n.b.cyl(x,g,-.62,.11,.11,.05,10,ut.brass,Math.PI/2,0,0),n.g.add(new me(.085,.085,.02,10),G(x,g,-.655,Math.PI/2,0,0),16051932),n.b.box(x-.005,g-.01,-.665,x+.005,g+.07,-.655,ut.black);n.b.box(.35,1.5,-.6,1.2,2,-.55,ut.black),n.extras.push({type:"fire",x:.78,y:1.75,z:-.64,w:.55,h:.35}),n.b.box(-1.38,W,1.6,-1.1,W+.5,2.6,8006178),n.b.cyl(-1.28,W+.7,3.4,.09,.09,.5,8,12728882),n.b.cyl(-1.35,W+1.1,4.3,.025,.025,1.5,4,ut.steelLight,.1,0,0),n.colliders.push({x0:-1.4,x1:-1.1,z0:1.55,z1:2.65}),n.b.box(-1.38,W,-1.35,-1,W+.7,-.8,3811872),n.b.add(new Je(.28,0),G(-1.2,W+.8,-1.08,0,0,0,.8,.6,.7),1447706),n.colliders.push({x0:-1.4,x1:-.98,z0:-1.4,z1:-.75}),da(n.g,[1.4,4.2],3.78,16770728),n.b.add(new me(.62,.62,5.4,16),G(0,4.55,2.3,Math.PI/2,0,0),x=>Math.abs((x.z-2.3)*1.7%1)<.05?new it(ut.brass):new it(2895670)),n.b.add(new sn(.62,12,8,0,J,0,Math.PI/2),G(0,4.55,-.4,-Math.PI/2,0,0),2895670),n.b.add(new me(.26,.34,1.1,10),G(0,5.45,.9),1908258),n.b.add(new me(.42,.26,.4,10),G(0,6.15,.9),1908258),n.b.add(new me(.43,.43,.06,10),G(0,6.35,.9),ut.brass),n.b.add(new sn(.34,10,8,0,J,0,Math.PI/2),G(0,5.13,3),ut.brass),n.b.cyl(0,5.17,3,.2,.2,.1,8,ut.brass),n.b.cyl(0,5.25,4.3,.1,.12,.35,8,ut.brass),n.b.add(new sn(.2,8,6,0,J,0,Math.PI/2),G(0,5.43,4.3),ut.copper),n.b.cyl(0,5.2,-.1,.05,.07,.35,6,ut.brass),n.b.cyl(0,5.43,-.1,.1,.05,.12,6,ut.brass);let m=e-.02;n.b.quad([-1.4,.75,m],[1.4,.75,m],[0,.32,m-1.5],[0,.32,m-1.5],4869719),n.b.tri([-1.4,1,m],[-1.4,.75,m],[0,.32,m-1.5],9212057),n.b.tri([1.4,.75,m],[1.4,1,m],[0,.32,m-1.5],9212057),n.b.quad([-1.4,1,m],[-1.4,.75,m],[0,.32,m-1.5],[0,1,m-1.5],11741229),n.b.quad([0,1,m-1.5],[0,.32,m-1.5],[1.4,.75,m],[1.4,1,m],10691114),n.b.box(-1.5,1,m-.25,1.5,1.28,m,{side:ut.gold,top:ut.gold,nz:ut.gold});for(let x of[-.95,.95])n.b.cyl(x,1.14,m-.5,.11,.14,.5,8,ut.steelLight,Math.PI/2,0,0),n.b.cyl(x,1.14,m-.78,.2,.2,.06,8,ut.steel,Math.PI/2,0,0);n.b.cyl(0,3.9,m-.1,.42,.46,.4,14,ut.brass,Math.PI/2,0,0),n.g.add(new me(.36,.36,.05,14),G(0,3.9,m-.33,Math.PI/2,0,0),16774864);for(let x of[-1.25,1.25])n.b.cyl(x,1.8,m-.06,.12,.12,.1,8,ut.steel,Math.PI/2,0,0),n.g.add(new me(.09,.09,.03,8),G(x,1.8,m-.13,Math.PI/2,0,0),16771488);n.b.box(-.42,1.42,m-.012,.42,1.95,m+0,ut.gold),n.b.box(-.37,1.47,m-.02,.37,1.9,m+0,1316378);for(let x of[-1,1])n.b.box(x*1.5,.88,-5.9,x*1.7,.94,-5.3,ut.steel),n.b.box(x*1.5,.88,4.6,x*1.7,.94,5.4,ut.steel);return{L:t,...n,name:"LOCOMOTIVE",lower:i,upper:s,spans:a,doors:[],cab:!0,cabEnd:-1.55}}function pm(n=.46,t=!0){let e=new $,i=.7175;for(let s of[-1,1])e.cyl(s*i,0,0,n,n,.1,14,2961721,0,0,Math.PI/2),e.cyl(s*(i+.04),0,0,n*.5,n*.5,.06,10,9080729,0,0,Math.PI/2),e.box(s*(i+.085)-.01,n*.1,-.03,s*(i+.085)+.01,n*.92,.03,15263976);return e.cyl(0,0,0,.06,.06,i*2,6,2303532,0,0,Math.PI/2),e.build()}function mm(){let n=new $;n.box(-1,.42,-1.5,-.88,.7,1.5,2764083),n.box(.88,.42,-1.5,1,.7,1.5,2764083),n.box(-1,.6,-.1,1,.72,.1,2764083),n.box(-1,.6,-1.5,1,.72,-1.3,2764083),n.box(-1,.6,1.3,1,.72,1.5,2764083);for(let t of[-.94,.94])for(let e of[-.9,.9])n.cyl(t,.5,e,.09,.09,.4,6,9080729);return n.build()}var Yr=class{constructor(t,e,i,s={}){this.track=t,this.w=e,this.h=i,this.opts=s;let r=s.pad??18,o=1/0,a=-1/0,c=1/0,l=-1/0;for(let u=0;u<t.n;u+=8)o=Math.min(o,t.px[u]),a=Math.max(a,t.px[u]),c=Math.min(c,t.pz[u]),l=Math.max(l,t.pz[u]);let h=Math.min((e-2*r)/(a-o),(i-2*r)/(l-c));this.k=h,this.ox=(e-(a-o)*h)/2-o*h,this.oz=(i-(l-c)*h)/2-c*h,this.base=document.createElement("canvas"),this.base.width=e,this.base.height=i,this.paintBase()}mx(t){return t*this.k+this.ox}mz(t){return t*this.k+this.oz}paintBase(){let{track:t,w:e,h:i,opts:s}=this,r=this.base.getContext("2d");if(r.clearRect(0,0,e,i),s.bg&&(r.fillStyle=s.bg,r.fillRect(0,0,e,i)),s.parchment){let a=r.createRadialGradient(e/2,i/2,i*.2,e/2,i/2,e*.7);a.addColorStop(0,"#f4e7c5"),a.addColorStop(1,"#d9c293"),r.fillStyle=a,r.fillRect(0,0,e,i),r.strokeStyle="rgba(90,60,30,0.35)",r.lineWidth=3,r.strokeRect(8,8,e-16,i-16)}r.lineCap="round",r.lineJoin="round";let o=6;for(let a of[0,1]){r.lineWidth=a===0?(s.line??7)+4:s.line??7;let c=-1;r.beginPath();for(let l=0;l<=t.n;l+=o){let h=l%t.n,u=t.zoneAt(h*t.ds),f=this.mx(t.px[h]),d=this.mz(t.pz[h]);u!==c&&l>0?(r.lineTo(f,d),a===1&&r.stroke(),r.beginPath(),r.moveTo(f,d)):l===0?r.moveTo(f,d):r.lineTo(f,d),a===1?r.strokeStyle=mn[u].accent:r.strokeStyle=s.parchment?"rgba(60,40,20,0.8)":"rgba(10,14,22,0.85)",c=u}r.stroke()}r.fillStyle=s.parchment?"#3a2a1a":"#ffffff";for(let a of t.bridges)this.tick(r,a.sc,"#8fd3ff");for(let a of t.tunnels)this.tick(r,a.sc,"#2b2b33");r.font=`700 ${s.labelSize??15}px "Trebuchet MS", Verdana, sans-serif`,r.textAlign="center";for(let a of t.stations){let c=Math.round(t.wrap(a.sc)/t.ds)%t.n,l=this.mx(t.px[c]),h=this.mz(t.pz[c]);if(r.beginPath(),r.arc(l,h,s.station??7,0,Math.PI*2),r.fillStyle="#fff8e8",r.fill(),r.lineWidth=3,r.strokeStyle=s.parchment?"#3a2a1a":"#0b1018",r.stroke(),s.labels){let u=l-e/2,f=h-i/2,d=Math.hypot(u,f)||1,m=l+u/d*28,x=h+f/d*20+5;r.fillStyle=s.parchment?"#3a2a1a":"#fff",r.fillText(a.name,m,x)}}}tick(t,e,i){let s=this.track,r=Math.round(s.wrap(e)/s.ds)%s.n,o=this.mx(s.px[r]),a=this.mz(s.pz[r]);t.beginPath(),t.arc(o,a,3.2,0,Math.PI*2),t.fillStyle=i,t.fill()}draw(t,e,i=0,s=90){let r=this.track;t.drawImage(this.base,0,0);let o=u=>{let f=Math.round(r.wrap(u)/r.ds)%r.n;return[this.mx(r.px[f]),this.mz(r.pz[f])]};t.lineCap="round",t.strokeStyle="#ff3b3b",t.lineWidth=6,t.beginPath();let a=!0;for(let u=0;u<=s;u+=20){let[f,d]=o(e-u);a?t.moveTo(f,d):t.lineTo(f,d),a=!1}t.stroke();let[c,l]=o(e),h=.5+.5*Math.sin(i*5);t.beginPath(),t.arc(c,l,9+h*4,0,Math.PI*2),t.fillStyle=`rgba(255,70,70,${.25-h*.1})`,t.fill(),t.beginPath(),t.arc(c,l,6,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.lineWidth=3,t.strokeStyle="#ff3b3b",t.stroke()}};var Af=1,Rf=.46,jb=1.55,tM=46,eM=.0032,nM=27e-5,gm=2.3,iM=40,sM=[26,24,24,29,25,21,23,19];function rM(){let n={uInterior:{value:0},uWarm:{value:new it(1,.84,.6)}},t=new fn({vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.uInterior=n.uInterior,e.uniforms.uWarm=n.uWarm,e.fragmentShader=`uniform float uInterior;
uniform vec3 uWarm;
`+e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  reflectedLight.indirectDiffuse += diffuseColor.rgb * uWarm * uInterior;
  {
    // a clear-coat look: a tight glint of the sun plus a sky-coloured sheen that grows towards grazing angles
    vec3 vv_ = normalize(vViewPosition);
    vec3 nn_ = normalize(normal);
    float outside_ = 1.0 - uInterior;
    float fres_ = pow(1.0 - clamp(dot(nn_, vv_), 0.0, 1.0), 4.0);
    #if NUM_DIR_LIGHTS > 0
    float sunLit_ = dot(reflectedLight.directDiffuse, vec3(0.3333)) / max(dot(diffuseColor.rgb, vec3(0.3333)), 0.03);
    float nh_ = max(dot(nn_, normalize(directionalLights[0].direction + vv_)), 0.0);
    reflectedLight.directDiffuse += directionalLights[0].color * (pow(nh_, 70.0) * 0.5 + pow(nh_, 9.0) * 0.05) * smoothstep(0.02, 0.3, sunLit_) * outside_;
    #endif
    #if NUM_HEMI_LIGHTS > 0
    reflectedLight.indirectDiffuse += hemisphereLights[0].skyColor * fres_ * 0.3 * outside_;
    #endif
  }`)},t.userData.uni=n,t}var oM=`
attribute float aSize;
attribute float aAlpha;
uniform float uPx;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(1.0, aSize * uPx / max(0.5, -mv.z));
  gl_Position = projectionMatrix * mv;
  vAlpha = aAlpha;
}`,aM=`
uniform vec3 uColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.12, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}`,Zr=class{constructor(t=110,e=16054010){this.n=t,this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.age=new Float32Array(t).fill(99),this.life=new Float32Array(t).fill(1),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.next=0;let i=new Xe;i.setAttribute("position",new De(this.pos,3).setUsage(Qo)),i.setAttribute("aSize",new De(this.size,1).setUsage(Qo)),i.setAttribute("aAlpha",new De(this.alpha,1).setUsage(Qo)),this.mat=new ln({vertexShader:oM,fragmentShader:aM,transparent:!0,depthWrite:!1,uniforms:{uPx:{value:600},uColor:{value:new it(e)}}}),this.points=new qs(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=8}emit(t,e,i,s,r,o,a,c,l,h){let u=this.next;this.next=(this.next+1)%this.n,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=s,this.vel[u*3+1]=r,this.vel[u*3+2]=o,this.age[u]=0,this.life[u]=a,this.s0[u]=c,this.s1[u]=l,this.a0[u]=h}update(t){for(let i=0;i<this.n;i++){let s=this.age[i]+=t;if(s>=this.life[i]){this.alpha[i]=0,this.size[i]=0;continue}let r=s/this.life[i],o=Math.exp(-.9*t);this.vel[i*3]*=o,this.vel[i*3+2]*=o,this.vel[i*3+1]=this.vel[i*3+1]*Math.exp(-.4*t)+.35*t,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=Kt(this.s0[i],this.s1[i],Math.sqrt(r)),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8)}let e=this.points.geometry;e.attributes.position.needsUpdate=!0,e.attributes.aSize.needsUpdate=!0,e.attributes.aAlpha.needsUpdate=!0}};function xm(n,t){let e=document.createElement("canvas");e.width=n,e.height=t;let i=e.getContext("2d"),s=new Ys(e);return s.colorSpace=Sn,s.anisotropy=4,{cv:e,ctx:i,tex:s}}function Cf(n,t,e,i,s,r,o,a,c,l,h,u){let f=.75*Math.PI,d=1.5*Math.PI;n.save(),n.beginPath(),n.arc(t,e,i+9,0,Math.PI*2),n.fillStyle="#c9a24a",n.fill(),n.beginPath(),n.arc(t,e,i+3,0,Math.PI*2),n.fillStyle="#7a5d1f",n.fill(),n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fillStyle="#f4efdf",n.fill(),l!=null&&(n.beginPath(),n.arc(t,e,i-9,f+d*(l/r),f+d),n.lineWidth=8,n.strokeStyle="#d8332c",n.stroke());for(let x=0;x<=r+.001;x+=a){let g=f+d*(x/r),p=Math.abs(x/o-Math.round(x/o))<.001,y=i-(p?22:14),b=i-5;n.beginPath(),n.moveTo(t+Math.cos(g)*y,e+Math.sin(g)*y),n.lineTo(t+Math.cos(g)*b,e+Math.sin(g)*b),n.lineWidth=p?4:2,n.strokeStyle="#22262e",n.stroke(),p&&Math.abs(x/c-Math.round(x/c))<.001&&(n.fillStyle="#22262e",n.font=`700 ${Math.round(i*.16)}px "Trebuchet MS", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.round(x)),t+Math.cos(g)*(i-38),e+Math.sin(g)*(i-38)))}n.fillStyle="#4a4f59",n.font=`700 ${Math.round(i*.13)}px "Trebuchet MS", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(h,t,e+i*.38),u&&(n.fillStyle="#d8332c",n.font=`800 ${Math.round(i*.26)}px "Trebuchet MS", sans-serif`,n.fillText(u,t,e+i*.62));let m=f+d*Ot(s,0,1);n.beginPath(),n.moveTo(t-Math.cos(m)*14,e-Math.sin(m)*14),n.lineTo(t+Math.cos(m-.05)*(i-12),e+Math.sin(m-.05)*(i-12)),n.lineTo(t+Math.cos(m+.05)*(i-12),e+Math.sin(m+.05)*(i-12)),n.closePath(),n.fillStyle="#d8332c",n.fill(),n.beginPath(),n.arc(t,e,9,0,Math.PI*2),n.fillStyle="#22262e",n.fill(),n.restore()}function nh(n,t,e,i,s,r,o){n.save(),n.fillStyle=r?o:"#2c303a",n.strokeStyle="#0d0f14",n.lineWidth=3,n.beginPath(),n.roundRect(t,e,i,36,8),n.fill(),n.stroke(),n.fillStyle=r?"#1a1306":"#7a8190",n.font='800 20px "Trebuchet MS", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+i/2,e+19),n.restore()}function lM(n,t,e,i){n.clearRect(0,0,t,e);let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#2a2f3a"),s.addColorStop(1,"#171a21"),n.fillStyle=s,n.beginPath(),n.roundRect(0,0,t,e,26),n.fill(),n.strokeStyle="#c9a24a",n.lineWidth=6,n.beginPath(),n.roundRect(5,5,t-10,e-10,22),n.stroke();let r=Math.abs(i.v)*3.6;Cf(n,190,138,118,r/160,160,20,10,40,140,"KM/H",Math.round(r)+""),Cf(n,512,150,92,i.pressure/12,12,2,1,2,10.5,"BOILER BAR",null),Cf(n,790,150,92,i.pipe/6,6,1,.5,1,null,"BRAKE PIPE",null);let o=e-54;nh(n,330,o-130+4,120,"LAMP",i.lamp,"#ffd34a"),nh(n,330,o-86+4,120,"AUTO",i.auto,"#6bf08a"),nh(n,330,o-42+4,120,i.dir<0?"REVERSE":"FORWARD",!0,i.dir<0?"#ff9a4a":"#8fd3ff"),nh(n,575,o-130+4,120,"BELL",i.bell,"#ffd34a"),n.fillStyle="#7a8190",n.font='700 22px "Trebuchet MS", sans-serif',n.textAlign="center",n.fillText("THROTTLE",905,40),n.fillText("BRAKE",975,40);for(let[a,c,l]of[[905,i.throttle,"#6bf08a"],[975,i.brakeIn,"#ff7a5a"]]){n.fillStyle="#0d0f14",n.fillRect(a-20,56,40,170),n.fillStyle=l;let h=166*Ot(c,0,1);n.fillRect(a-17,224-h,34,h)}}var cM=[3.9,5.4,5.4,5,5.6],ih=class{constructor(t,e){this.track=e,this.root=new ze,this.root.name="train",t.add(this.root),this.mat=rM();let i=[dm(),cm(),hm(),um(),fm()];this.cars=[];let s=0;i.forEach((o,a)=>{let c=new ze;c.name=o.name,c.matrixAutoUpdate=!1;let l=new he(o.b.build(),this.mat);l.castShadow=!0,l.receiveShadow=!0;let h=new he(o.g.build(),dn.glow);c.add(l,h),this.root.add(c),this.cars.push({def:o,index:a,L:o.L,u0:s,u1:s+o.L,group:c,bz:cM[a],pos:new L,ax:new L,ay:new L,az:new L,mat:new $t,quat:new nn}),s+=o.L+Af}),this.length=s-Af;let r=this.cars.length*2;this.bogies=new Mi(mm(),dn.lit,r),this.wheels=new Mi(pm(Rf),dn.lit,r*2);for(let o of[this.bogies,this.wheels])o.frustumCulled=!1,o.castShadow=!0,o.matrixAutoUpdate=!1,this.root.add(o);this.s=0,this.v=0,this.dist=0,this.throttle=0,this.brake=0,this.brakeIn=0,this.dir=1,this.horn=!1,this.bell=!1,this.lampMode=0,this.auto=!1,this.dwell=0,this.skipStation=-1,this.pressure=8,this.curv=0,this.grade=0,this.squeal=0,this.accel=0,this.chuffPhase=0,this.chuffs=0,this.events=[],this.stopScored=-1,this.interior=0,this._fa=Un(),this._fb=Un(),this._m=new $t,this._l=new $t,this._back=new L,this._v=new L,this._v2=new L,this._q=new nn,this.hornAmt=0,this.bellAmt=0,this.gaugeTimer=0,this.mapTimer=0,this.puffs=new Zr(110),this.root.add(this.puffs.points),this.steam=new Zr(40,16777215),this.root.add(this.steam.points),this.puffs.points.name="puffs",this.buildCab(),this.buildExtras(),this.buildHeadlight(),this.place()}buildCab(){let t=this.cars[0],e=new ze;e.name="cab",t.group.add(e);let i=new fn({color:13214282}),s=new fn({color:2763827}),r=g=>new fn({color:g}),o=2.05,a=-5.3,c=(g,p,y=1)=>{let b=new he(new me(.075,.09,.05,10),s);b.position.set(g,o+.025,a);let v=new ze;v.position.set(g,o+.04,a);let M=new he(new me(.018,.024,.55*y,8),i);M.position.y=.275*y;let w=new he(new sn(.058*(y>.8?1:1.2),10,8),r(p));return w.position.y=.58*y,v.add(M,w),e.add(b,v),v};this.levers={throttle:c(.78,14168876),brake:c(-.78,3121242),reverser:c(.3,14727242,.7)},this.gauge=xm(1024,256);let l=new he(new Yn(1.7,.425),new wn({map:this.gauge.tex}));l.position.set(0,2.27,-5.6),l.rotation.x=-.5,e.add(l);let h=new he(new Mn(1.78,.5,.05),s);h.position.set(0,2.25,-5.65),h.rotation.x=-.5,e.add(h),this.cord=new ze,this.cord.position.set(.95,3.45,-5);let u=new he(new Mn(.014,.95,.014),r(5913122));u.position.y=-.475;let f=new he(new sn(.06,8,6),r(14727242));f.position.y=-1,this.cord.add(u,f),e.add(this.cord),this.bellPivot=new ze,this.bellPivot.position.set(0,4.52,-4.2);let d=new he(new me(.08,.2,.3,10,1,!0),new fn({color:14266954,side:Nn}));d.position.y=-.2;let m=new he(new sn(.05,6,6),s);m.position.y=-.38,this.bellPivot.add(d,m),e.add(this.bellPivot);for(let g of[-.22,.22]){let p=new he(new Mn(.04,.4,.04),s);p.position.set(g,4.32,-4.2),e.add(p)}let x=new he(new Mn(.5,.04,.04),s);x.position.set(0,4.52,-4.2),e.add(x)}buildExtras(){this.fx={};for(let t of this.cars)for(let e of t.def.extras)if(e.type==="fire"){this.fx.fireMat=new wn({color:16742938});let i=new he(new Yn(e.w,e.h),this.fx.fireMat);i.position.set(e.x,e.y,e.z),i.rotation.y=Math.PI,t.group.add(i),this.fx.fireMesh=i}else if(e.type==="jukeboxGlow"){this.fx.jukeMat=new wn({color:16732072});let i=new he(new Yn(.5,.78),this.fx.jukeMat);i.position.set(e.x-.012,e.y+.45,e.z),i.rotation.y=-Math.PI/2,t.group.add(i)}else if(e.type==="map"){this.mapCanvas=xm(768,400),this.mapRoute=new Yr(this.track,768,400,{parchment:!0,labels:!0,pad:52,line:8,labelSize:21,station:9}),this.mapCar=t;let i=new he(new Yn(e.w,e.h),new wn({map:this.mapCanvas.tex}));i.position.set(e.x-.012,e.y,e.z),i.rotation.y=-Math.PI/2,t.group.add(i),this.mapMesh=i}else if(e.type==="flag"){let s=new Yn(1,1,8,1);this.fx.flagGeo=s,this.fx.flagMat=new fn({color:16743001,side:Nn});let r=new he(s,this.fx.flagMat);r.position.set(e.x,e.y,e.z),t.group.add(r),this.fx.flagBase=Float32Array.from(s.attributes.position.array)}}buildHeadlight(){let t=this.cars[0];this.headlight=new Ho(16773324,0,150,.55,.7,1.4),this.headlight.position.set(0,3.9,-6.5),this.headlight.target.position.set(0,1.5,-60),t.group.add(this.headlight,this.headlight.target),this.headlightGlow=null}place(){let t=this.track,e=this._fa,i=this._fb,s=this._m,r=this._l,o=this._back,a=0,c=0,l=-this.dist/Rf;for(let h of this.cars){let u=this.s-(h.u0+h.L/2);t.frameAt(u+h.bz,e),t.frameAt(u-h.bz,i),h.pos.copy(e.pos).add(i.pos).multiplyScalar(.5),h.az.copy(i.pos).sub(e.pos).normalize(),h.ay.copy(e.up).add(i.up).normalize(),h.ax.crossVectors(h.ay,h.az).normalize(),h.ay.crossVectors(h.az,h.ax).normalize(),h.mat.makeBasis(h.ax,h.ay,h.az).setPosition(h.pos),h.quat.setFromRotationMatrix(h.mat),h.group.matrix.copy(h.mat),h.group.matrixWorldNeedsUpdate=!0;for(let f of[u+h.bz,u-h.bz]){t.frameAt(f,e),o.copy(e.tan).negate(),s.makeBasis(e.right,e.up,o).setPosition(e.pos),this.bogies.setMatrixAt(a++,s);for(let d of[-1.1,1.1])r.makeRotationX(l),r.setPosition(0,Rf,d),this.wheels.setMatrixAt(c++,this._v2m(s,r))}}this.bogies.instanceMatrix.needsUpdate=!0,this.wheels.instanceMatrix.needsUpdate=!0,this.root.updateMatrixWorld(!0)}_v2m(t,e){return this._tmpM||(this._tmpM=new $t),this._tmpM.multiplyMatrices(t,e)}carIndexAt(t){for(let e=0;e<this.cars.length;e++){let i=this.cars[e];if(t>=i.u0-1e-6&&t<=i.u1+1e-6)return e}return-1}toWorld(t,e,i,s,r){let o=this.cars;t=Ot(t,0,this.length);for(let a=0;a<o.length;a++){let c=o[a];if(t<=c.u1+1e-6){if(t>=c.u0-1e-6){let d=t-(c.u0+c.L/2);return s.copy(c.pos).addScaledVector(c.ax,e).addScaledVector(c.ay,i).addScaledVector(c.az,d),r&&r.copy(c.quat),a}let l=o[a-1],h=(t-l.u1)/Af,u=this._v.copy(l.pos).addScaledVector(l.ax,e).addScaledVector(l.ay,i).addScaledVector(l.az,l.L/2+(t-l.u1)),f=this._v2.copy(c.pos).addScaledVector(c.ax,e).addScaledVector(c.ay,i).addScaledVector(c.az,-c.L/2-(c.u0-t));return s.copy(u).lerp(f,h),r&&r.copy(l.quat).slerp(c.quat,h),-1}}return-1}blocked(t,e,i){let s=this.cars;if(this.npcBlockers){for(let r of this.npcBlockers)if(Math.hypot(t-r.def.u,e-r.def.x0)<i+.2)return!0}for(let r=0;r<s.length;r++){let o=s[r];if(t>=o.u0&&t<=o.u1)return this._blockedIn(o,t-(o.u0+o.L/2),e,i);let a=s[r+1];if(a&&t>o.u1&&t<a.u0)return Math.abs(e)>.62-i}return!0}_blockedIn(t,e,i,s){let r=t.def,o=t.L/2,a=1.38-s;if(r.rearDeck&&e>r.deckFrom&&(a=1.43-s),Math.abs(i)>a||e+o<s+.1&&(r.cab||Math.abs(i)>or-.05)||o-e<s+.1&&(r.rearDeck||Math.abs(i)>or-.05))return!0;for(let h of r.colliders)if(i>h.x0-s&&i<h.x1+s&&e>h.z0-s&&e<h.z1+s)return!0;return!1}seats(){if(this._seats)return this._seats;let t=[];for(let e of this.cars)for(let i of e.def.seats)t.push({car:e.index,u:e.u0+e.L/2+i.z,x:i.x,y:i.y,yaw:i.yaw,driver:!!i.driver,bench:!!i.bench,taken:!1,ref:i});return this._seats=t,t}interactables(){if(this._inter)return this._inter;let t=[];for(let e of this.cars)for(let i of e.def.interact)t.push({...i,car:e.index,u:e.u0+e.L/2+i.z});return this._inter=t,t}setThrottle(t){this.throttle=Ot(t,0,1)}autoControl(t){let e=this.track,i=this._fb,s=e.zoneAt(this.s),r=Math.abs(this.v),o=sM[s];for(let g=0;g<=320;g+=40){e.frameAt(this.s+g,i);let p=Math.abs(i.curv);if(p>1e-4){let y=Math.sqrt(2.4/p);o=Math.min(o,Math.sqrt(y*y+2*1.1*g))}}let a=null,c=1e9;for(let g of e.stations){let p=e.delta(this.s,g.stopS);Math.abs(p)<Math.abs(c)&&(c=p,a=g)}let l=e.nextStation(this.s),h=l.station,u=0,f=!1;if(this.dwell>0)o=0,f=!0,this.dwell-=t,this.dwell<=0&&(this.skipStation=a?a.index:h.index,this.events.push({type:"depart",station:a||h}));else if(h&&this.skipStation!==h.index&&l.dist<520){let g=Math.max(.2,l.dist-1-.25*r),p=r*r/(2*g),y=Math.sqrt(2*.95*Math.max(0,l.dist-1));o=Math.min(o,y),p>.55&&(u=Ot((p*1.05+.12)/gm,0,1)),l.dist<3.5&&(o=0)}if(this.dwell<=0&&a&&this.skipStation!==a.index&&Math.abs(c)<14&&r<.35&&(this.dwell=10),this.skipStation>=0){let g=e.stations[this.skipStation];e.delta(this.s,g.stopS)>60&&(this.skipStation=-1)}let d=o-this.v,m=0,x=0;d>.4?m=Ot(d*.3,.08,1):d<-.25?x=Ot(-d*.3,.05,.9):m=this.v>1?.05:0,u>0&&(x=Math.max(x,u),m=0),(f||o===0&&r<1.2)&&(x=1,m=0),this.dir=1,this.throttle=rn(this.throttle,m,2.2,t),this.brakeIn=rn(this.brakeIn,x,x>this.brakeIn?6:3,t)}update(t,e){let i=this.track;this.auto&&this.autoControl(t),this.brake=rn(this.brake,this.brakeIn,this.brakeIn>this.brake?7:3.5,t),i.frameAt(this.s-25,this._fa);let s=this._fa.grade;this.grade=s,this.curv=this._fa.curv;let r=Math.abs(this.v),o=this.brake>.04?0:this.throttle,a=this.dir*o*jb*(1-Math.pow(Math.min(1,r/tM),1.4));a-=9.81*s*.5;let c=eM*r+nM*r*r,l=this.v+a*t,h=(this.brake*gm+c)*t;Math.abs(l)<=h?l=0:l-=Math.sign(l)*h,Math.abs(l)<.04&&o<.02&&Math.abs(a)<.24&&(l=0),l=Ot(l,-10,iM),this.accel=(l-this.v)/Math.max(t,1e-4),this.v=l;let u=l*t;this.s=i.wrap(this.s+u),this.dist+=u,this.squeal=Ot(l*l*Math.abs(this.curv)/3.2-.35,0,1),this.pressure=rn(this.pressure,6.2+4.2*this.throttle-.3*this.brake,.8,t);let f=1.7+.3*Math.abs(l)+this.throttle*2.5;this.chuffPhase+=f*t,this.chuffPhase>=1&&(this.chuffPhase-=Math.floor(this.chuffPhase),this.chuffs++,this.emitChuff()),this.stationLogic(t),this.place(),this.updateLight(e)}emitChuff(){let t=this.cars[0],e=this._v.set(0,6.5,.9).applyMatrix4(t.mat),i=this._v2.copy(t.az).negate(),s=this.v,r=()=>Math.random()-.5,o=.5+.5*this.throttle;this.puffs.emit(e.x,e.y,e.z,i.x*s+r()*.6,2.4+3*o+Math.random(),i.z*s+r()*.6,1.8+o*1.6,.5,2.8+o,.5*(.4+o))}emitWhistle(){let t=this.cars[0],e=this._v.set(0,5.75,4.3).applyMatrix4(t.mat),i=this._v2.copy(t.az).negate(),s=this.v;this.steam.emit(e.x,e.y,e.z,i.x*s+(Math.random()-.5),2.2+Math.random(),i.z*s+(Math.random()-.5),1.1,.25,1.6,.55)}stationLogic(t){let e=this.track,i=null,s=1e9;for(let r of e.stations){let o=e.delta(this.s,r.stopS);Math.abs(o)<Math.abs(s)&&(s=o,i=r)}if(i&&(Math.abs(s)>120&&this.stopScored===i.index&&(this.stopScored=-1),Math.abs(this.v)<.12&&Math.abs(s)<26&&this.stopScored!==i.index)){this.stopScored=i.index;let r=s,o=Math.abs(r),a=o<2.5?3:o<7?2:o<16?1:0;this.events.push({type:"stop",station:i,error:r,grade:a})}}updateLight(t){let e=this.lightAuto??0,i=this.lampMode===1?1:this.lampMode===2?0:e;this.headlight.intensity=rn(this.headlight.intensity,i*260,6,1/60)}setInterior(t){this.interior=t,this.mat.userData.uni.uInterior.value=t}updateVisuals(t,e,i){if(this.levers.throttle.rotation.x=.5-this.throttle*1,this.levers.brake.rotation.x=-.5+this.brakeIn*1,this.levers.reverser.rotation.x=-this.dir*.45,this.hornAmt=rn(this.hornAmt,this.horn?1:0,14,t),this.cord.position.y=3.45-this.hornAmt*.16,this.bellAmt=rn(this.bellAmt,this.bell?1:0,3,t),this.bellPivot.rotation.x=Math.sin(e*9.5)*.65*this.bellAmt,this.fx.fireMat){let s=.75+.25*Math.sin(e*17)*Math.sin(e*7.3)+.1*Math.sin(e*41);this.fx.fireMat.color.setRGB(1,.35+.3*s,.05+.1*s),this.fx.fireMesh.scale.set(.9+.1*s,.85+.2*s,1)}if(this.fx.jukeMat){let s=i&&i.music;this.fx.jukeMat.color.setHSL(e*.2%1,s?.95:.2,s?.55:.12)}if(this.fx.flagGeo){let s=this.fx.flagGeo.attributes.position,r=this.fx.flagBase,o=.04+Math.abs(this.v)*.004;for(let a=0;a<s.count;a++){let c=r[a*3],l=r[a*3+1],h=c+.5;s.setXYZ(a,Math.sin(h*7-e*11)*o*h,l*.5,h*.95+.03)}s.needsUpdate=!0,this.fx.flagGeo.computeVertexNormals(),i&&i.accent&&(this._flagTarget||(this._flagTarget=new it),this.fx.flagMat.color.lerp(this._flagTarget.set(i.accent),1-Math.exp(-2*t)))}this.gaugeTimer-=t,this.gaugeTimer<=0&&(!i||i.cabNear!==!1)&&(this.gaugeTimer=1/15,lM(this.gauge.ctx,1024,256,{v:this.v,throttle:this.throttle,brakeIn:this.brakeIn,pressure:this.pressure,pipe:5-4.6*this.brake,lamp:this.headlight.intensity>30,auto:this.auto,dir:this.dir,bell:this.bell}),this.gauge.tex.needsUpdate=!0),this.mapTimer-=t,this.mapTimer<=0&&this.mapCanvas&&(!i||i.mapNear)&&(this.mapTimer=.33,this.mapRoute.draw(this.mapCanvas.ctx,this.s,e,this.length),this.mapCanvas.tex.needsUpdate=!0),this.puffs.update(t),this.steam.update(t),this.horn&&(this._whistleT=(this._whistleT||0)-t,this._whistleT<=0&&(this._whistleT=.05,this.emitWhistle()))}setViewScale(t){this.puffs.mat.uniforms.uPx.value=t,this.steam.mat.uniforms.uPx.value=t}reset(t,e=!1){this.s=this.track.wrap(t),this.v=0,this.throttle=0,this.brake=0,this.brakeIn=0,this.dir=1,this.auto=e,this.dwell=0,this.skipStation=-1,this.stopScored=-1,this.place()}jointsPassed(t,e,i){let s=this.cars[t],r=[s.bz+1.1,s.bz-1.1,-s.bz+1.1,-s.bz-1.1],o=0;for(let a of r)o+=Math.abs(Math.floor((i+a)/12)-Math.floor((e+a)/12));return o}};var _m=1.62,Kr=.24,ym=2.2,Pf=4.3,sh=new ii,vm=new nn,O3=new nn,Fi=new L,rh=new L,ma=new L,hM=new $t,z3=Un(),oh=class{constructor(t,e){this.train=t,this.field=e,this.track=t.track,this.mode="walk",this.u=20,this.x=0,this.yaw=0,this.pitch=0,this.jump=0,this.vy=0,this.vu=0,this.vx=0,this.seat=null,this.bob=0,this.bobAmt=0,this.bump=0,this.bumpV=0,this.fov=72,this.zoomHeld=!1,this.zoomLevel=0,this.chase={yaw:.6,pitch:.28,dist:26,target:new L,init:!1},this.prompt=null,this.camPos=new L,this.camQuat=new nn,this.inside=!0,this.carIndex=0,this.stepTimer=0,this.walking=!1,this.footstep=!1,this.prevMode="walk",this.world=new L,this.worldYaw=0,this.worldVy=0,this.worldGround=0,this.leaveSeatPos=null,this.events=[],this.talkTarget=null,this.roll=0,this.lastZoomBtn=!1}get seated(){return this.mode==="seat"}get driving(){return this.mode==="seat"&&this.seat&&this.seat.driver}placeAt(t,e,i=0){this.u=t,this.x=e,this.yaw=i,this.pitch=0,this.mode="walk",this.seat=null,this.vu=0,this.vx=0,this.jump=0,this.vy=0}sit(t){this.leaveSeatPos={u:this.u,x:this.x,yaw:this.yaw},t.taken=!0,this.seat=t,this.mode="seat",this.u=t.u,this.x=t.x,this.yaw=0,this.pitch=0,this.events.push({type:t.driver?"sitDriver":"sit"})}stand(){if(!this.seat)return;let t=this.seat;t.taken=!1;let e=this.train,i=[],s=this.leaveSeatPos||{u:t.u,x:0};t.driver&&i.push([t.u+.9,0],[t.u+.9,-.6],[t.u+1.2,.3]),i.push([t.u,0],[t.u+.5,0],[t.u-.5,0],[t.u,Math.sign(t.x||1)*-.5],[s.u,s.x]);let r=!1;for(let[o,a]of i)if(!e.blocked(o,a,Kr)){this.u=o,this.x=a,r=!0;break}r||(this.u=s.u,this.x=s.x),this.mode="walk",this.seat=null,this.yaw=t.driver?0:this.yaw,this.events.push({type:"stand"})}move(t,e){let i=this.train,s=this.u+t,r=this.x+e;if(!i.blocked(s,r,Kr)){this.u=s,this.x=r;return}if(!i.blocked(s,this.x,Kr)){this.u=s;return}if(!i.blocked(this.u,r,Kr)){this.x=r;return}t&&!i.blocked(this.u+t*.3,this.x,Kr)&&(this.u+=t*.3),e&&!i.blocked(this.u,this.x+e*.3,Kr)&&(this.x+=e*.3)}update(t,e,i){let s=this.train,r=i.sensitivity??1,o=(e.dx*e.sens+e.touch.lookX*t*2.2)*r,a=(e.dy*e.sens+e.touch.lookY*t*2.2)*r;e.touch.lookX=0,e.touch.lookY=0,this.events.length=0,this.zoomHeld=e.down("KeyZ")||i.zoomForced,e.wheel&&(this.zoomLevel=Ot(this.zoomLevel-e.wheel*.12,0,.8));let c=(this.zoomHeld?.72:0)+this.zoomLevel;this.zoomAmt=rn(this.zoomAmt||0,Ot(c,0,.88),8,t);let l=(i.baseFov??72)*(1-this.zoomAmt);this.fov=rn(this.fov,l,12,t);let h=Ot(this.fov/72,.25,1.1);if(this.mode==="chase")this.updateChase(t,e,o,a);else if(this.mode==="outside")this.updateOutside(t,e,o*h,a*h,i);else{if(this.yaw-=o*h,this.pitch=Ot(this.pitch-a*h,-1.45,1.45),this.mode==="seat"){let u=this.seat&&this.seat.driver?1.9:2.4;this.yaw=Ot(this.yaw,-u,u),this.pitch=Ot(this.pitch,-1,1.2)}this.yaw=((this.yaw+Math.PI)%J+J)%J-Math.PI,this.updateInside(t,e,i)}this.findPrompt(e,i)}updateInside(t,e,i){let s=this.train,r=e.down("ShiftLeft")||e.down("ShiftRight"),o=0,a=0;if(this.mode==="walk"){let c=(e.down("KeyW")||e.down("ArrowUp")?1:0)-(e.down("KeyS")||e.down("ArrowDown")?1:0)+-e.touch.my,l=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0)+(e.down("ArrowRight"),0)+e.touch.mx,h=(e.down("ArrowLeft")?1:0)-(e.down("ArrowRight")?1:0);this.yaw+=h*1.8*t;let u=Math.hypot(c,l),f=u>1?1/u:1,d=(r?Pf:ym)*(i.cabinSpeedMul??1),m=Math.sin(this.yaw),x=Math.cos(this.yaw);o=(-m*c+x*l)*f*d,a=(-x*c-m*l)*f*d,this.vx=rn(this.vx,o,14,t),this.vu=rn(this.vu,a,14,t),this.move(this.vu*t,this.vx*t),this.jump===0&&e.hit("Space")&&!i.spaceIsBrake&&(this.vy=4.9,this.jump=.001,this.events.push({type:"jump"})),this.jump>0&&(this.vy-=17*t,this.jump+=this.vy*t,this.jump<=0&&(this.jump=0,this.vy=0,this.events.push({type:"land"})));let g=Math.hypot(this.vx,this.vu);this.walking=g>.4&&this.jump===0,this.bobAmt=rn(this.bobAmt,this.walking?Math.min(1,g/Pf+.35):0,8,t);let p=this.bob;this.bob+=g*t*2.1,this.footstep=this.walking&&Math.floor(this.bob/Math.PI)!==Math.floor(p/Math.PI)}else this.vx=this.vu=0,this.walking=!1,this.footstep=!1,this.bobAmt=rn(this.bobAmt,0,8,t);this.poseInside(t,i)}poseInside(t,e){let i=this.train,s=e.time,r=Ot(Math.abs(i.v)/28,0,1);e.joints&&(this.bumpV-=e.joints*(.55+Math.random()*.35)*r),this.bumpV+=(-this.bump*160-this.bumpV*14)*t,this.bump+=this.bumpV*t,this.bump=Ot(this.bump,-.03,.03);let o=e.shake??0,a=Math.sin(s*1.7)*.004*r+Math.sin(s*29)*.0012*r*(1+o*3),c=(Math.sin(s*23)*.0016+Math.sin(s*41.3)*.001)*r*(1+o*3)+this.bump,l=Ot(i.v*i.v*i.curv,-3,3);this.roll=rn(this.roll,-l*.006+Math.sin(s*.9)*.0016*r,4,t);let h,u=this.x,f=this.u;if(this.mode==="seat")h=this.seat.y+.76;else{h=W+_m+this.jump;let x=Math.sin(this.bob)*.012*this.bobAmt;h+=Math.abs(Math.sin(this.bob))*.035*this.bobAmt,u+=x}let d=i.toWorld(f,u+a,h+c,this.camPos,this.camQuat);this.carIndex=d<0?this.carIndex:d;let m=this.yaw+(this.mode==="seat"&&this.seat?this.seat.yaw:0);sh.set(this.pitch,m,this.roll,"YXZ"),vm.setFromEuler(sh),this.camQuat.multiply(vm),this.inside=!0}updateChase(t,e,i,s){let r=this.train,o=this.chase;o.yaw-=i*1.2,o.pitch=Ot(o.pitch+s*1,-.2,1.25),e.wheel&&(o.dist=Ot(o.dist*(1+e.wheel*.1),8,90));let a=r.cars[2];Fi.copy(a.pos).addScaledVector(a.ay,2.6),o.init||(o.target.copy(Fi),o.init=!0),o.target.lerp(Fi,1-Math.exp(-14*t));let c=Math.cos(o.pitch),l=Math.sin(o.pitch);rh.set(Math.sin(o.yaw)*c,l,Math.cos(o.yaw)*c).multiplyScalar(o.dist),ma.copy(o.target).addScaledVector(a.ax,rh.x).addScaledVector(a.ay,rh.y).addScaledVector(a.az,rh.z);let h=1,u=9;for(let m=1;m<=u;m++){let x=m/u,g=o.target.x+(ma.x-o.target.x)*x,p=o.target.z+(ma.z-o.target.z)*x;if(o.target.y+(ma.y-o.target.y)*x<this.field.height(g,p)+1){h=Math.max(.1,(m-1.4)/u);break}}o.fr=o.fr===void 0?h:rn(o.fr,h,h<o.fr?22:2.5,t),this.camPos.copy(o.target).lerp(ma,o.fr);let f=this.field.height(this.camPos.x,this.camPos.z)+1.1;this.camPos.y<f&&(this.camPos.y=f);let d=hM.lookAt(this.camPos,o.target,a.ay);this.camQuat.setFromRotationMatrix(d),this.inside=!1,this.walking=!1,this.footstep=!1,this.vx=this.vu=0}toggleChase(){this.mode==="chase"?this.mode=this.prevMode==="seat"&&this.seat?"seat":"walk":(this.mode==="walk"||this.mode==="seat")&&(this.prevMode=this.mode,this.mode="chase",this.chase.init=!1,this.chase.fr=void 0)}stationHere(){let t=this.track,e=this.train;if(Math.abs(e.v)>.25)return null;for(let i of t.stations){let s=t.delta(e.s,i.stopS);if(s>-70&&s<8)return i}return null}groundAt(t,e){let i=this.track,s=this._nr||(this._nr={d:0,s:0,y:0,lat:0,i:0});i.nearest(t,e,s);for(let r of i.stations){let o=i.delta(s.s,r.sc);if(Math.abs(o)<57&&s.lat>2&&s.lat<7.1)return s.y+1.1}return this.field.height(t,e)}exitTrain(t){let e=this.train,i=this.stationHere();if(!i)return!1;e.toWorld(t,3,1.1,Fi,null),this.world.copy(Fi),this.world.y=this.groundAt(Fi.x,Fi.z);let s=e.cars[e.carIndexAt(t)<0?0:e.carIndexAt(t)];return this.worldYaw=Math.atan2(-s.ax.x,-s.ax.z),this.mode="outside",this.seat&&(this.seat.taken=!1),this.seat=null,this.pitch=0,this.worldVy=0,this.events.push({type:"exit",station:i}),!0}boardTrain(){let t=this.train,e=null,i=1e9;for(let s of t.cars)for(let r of s.def.doors||[]){t.toWorld(s.u0+s.L/2+r,2.6,1.2,Fi,null);let o=Fi.distanceTo(this.world);o<i&&(i=o,e={u:s.u0+s.L/2+r})}return!e||i>4.5?!1:(this.placeAt(e.u,.7,Math.PI/2),this.mode="walk",this.events.push({type:"board"}),!0)}updateOutside(t,e,i,s,r){let o=e.down("ShiftLeft")||e.down("ShiftRight");this.yaw-=i,this.worldYaw-=i,this.pitch=Ot(this.pitch-s,-1.4,1.4);let a=(e.down("KeyW")||e.down("ArrowUp")?1:0)-(e.down("KeyS")||e.down("ArrowDown")?1:0)-e.touch.my,c=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0)+e.touch.mx,l=Math.hypot(a,c),h=l>1?1/l:1,u=o?Pf:ym+.4,f=Math.sin(this.worldYaw),d=Math.cos(this.worldYaw),m=(-f*a+d*c)*h*u,x=(-d*a-f*c)*h*u;this.vx=rn(this.vx,m,12,t),this.vu=rn(this.vu,x,12,t);let g=this.world.x+this.vx*t,p=this.world.z+this.vu*t,y=this._nr||(this._nr={d:0,s:0,y:0,lat:0,i:0});this.track.nearest(g,p,y),Math.abs(y.lat)<1.9&&this.groundAt(g,p)<y.y+1&&(g=this.world.x,p=this.world.z);let b=this.stationHere()||this.nearestStation();if(b){let w=Math.round(this.track.wrap(b.sc)/this.track.ds)%this.track.n,_=g-this.track.px[w],S=p-this.track.pz[w];Math.hypot(_,S)>95&&(g=this.world.x,p=this.world.z,this.events.push({type:"toofar"}))}this.world.x=g,this.world.z=p;let v=this.groundAt(g,p);e.hit("Space")&&this.world.y<=v+.02&&(this.worldVy=5),this.worldVy-=17*t,this.world.y+=this.worldVy*t,this.world.y<v&&(this.world.y=v,this.worldVy=0),this.walking=Math.hypot(this.vx,this.vu)>.4&&this.world.y<=v+.05,this.bobAmt=rn(this.bobAmt,this.walking?1:0,8,t);let M=this.bob;this.bob+=Math.hypot(this.vx,this.vu)*t*2.1,this.footstep=this.walking&&Math.floor(this.bob/Math.PI)!==Math.floor(M/Math.PI),this.camPos.set(this.world.x,this.world.y+_m+Math.abs(Math.sin(this.bob))*.035*this.bobAmt,this.world.z),sh.set(this.pitch,this.worldYaw,0,"YXZ"),this.camQuat.setFromEuler(sh),this.inside=!1}nearestStation(){let t=this.track,e=null,i=1e9;for(let s of t.stations){let r=Math.round(t.wrap(s.sc)/t.ds)%t.n,o=Math.hypot(t.px[r]-this.world.x,t.pz[r]-this.world.z);o<i&&(i=o,e=s)}return e}findPrompt(t,e){this.prompt=null;let i=this.train;if(this.mode==="chase")return;if(this.mode==="outside"){this.nearestDoorDistance()<4.5&&(this.prompt={text:"Climb back aboard",key:"E",act:()=>this.boardTrain()});return}if(this.mode==="seat"){this.prompt={text:this.seat.driver?"Leave the driver\u2019s seat":"Stand up",key:"E",act:()=>this.stand()};return}let s=null,r=1e9,o=(c,l,h)=>{l<h&&l<r&&(r=l,s=c)};for(let c of i.seats()){if(c.taken||c.car!==this.carIndex)continue;let l=Math.hypot(c.u-this.u,c.x-this.x);o({text:c.driver?"Take the driver\u2019s seat":"Sit down",key:"E",act:()=>this.sit(c)},l,c.driver?1.25:1.3)}for(let c of i.interactables()){let l=Math.hypot(c.u-this.u,c.x-this.x);o({text:c.label,key:"E",act:()=>this.events.push({type:c.type,item:c})},l,c.r)}if(this.stationHere()&&this.x>.45){let c=i.cars[this.carIndex];for(let l of c.def.doors||[]){let h=c.u0+c.L/2+l,u=Math.abs(h-this.u);o({text:"Step out onto the platform",key:"E",act:()=>this.exitTrain(h)},u*.5,.75)}}this.prompt=s}nearestDoorDistance(){let t=this.train,e=1e9;for(let i of t.cars)for(let s of i.def.doors||[])t.toWorld(i.u0+i.L/2+s,2.6,1.2,Fi,null),e=Math.min(e,Fi.distanceTo(this.world));return e}};function uM(){let n=[];for(let e=0;e<10;e++){let i=e%2?.26:.58,s=Math.PI/2+e/10*Math.PI*2;n.push(new dt(Math.cos(s)*i,Math.sin(s)*i))}let t=new Es(new ls(n),{depth:.2,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.1),t}var fM=[{car:0,x:-.6,y:2.3,z:3.2},{car:1,x:0,y:2.4,z:-6.2},{car:2,x:1,y:3,z:5.2},{car:3,x:-1.05,y:3.15,z:4.9},{car:4,x:0,y:2.8,z:7.7}],ah=class{constructor(t,e,i){this.track=i,this.train=e,this.geo=uM(),this.mat=new fn({color:16765498,emissive:16751104,emissiveIntensity:.65}),this.items=[];let s=Ae(777),r=Un(),o=i.L;for(let a=0;a<8;a++){let c=o*(a/8),l=o*((a+1)/8);for(let h=0;h<5;h++){let u=c+(l-c)*((h+.5)/5)+(s()-.5)*80;i.stationMask(u)>.2&&(u+=160),i.frameAt(u,r);let f=(s()-.5)*1.6,d=2.2+s()*1.2,m=r.pos.clone().addScaledVector(r.right,f).addScaledVector(r.up,d);this.items.push({kind:"rail",s:u,pos:m,got:!1,scale:1,fade:0,zone:a})}}i.stations.forEach((a,c)=>{let l=a.sc+(s()-.5)*50;i.frameAt(l,r);let h=r.pos.clone().addScaledVector(r.right,5).addScaledVector(r.up,2.4);this.items.push({kind:"platform",s:l,pos:h,got:!1,scale:1,fade:0,zone:c,station:c})}),this.mesh=new Mi(this.geo,this.mat,this.items.length),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,t.add(this.mesh),this.inside=fM.map(a=>{let c=new he(this.geo,this.mat);return c.scale.setScalar(.5),c.position.set(a.x,a.y,a.z),e.cars[a.car].group.add(c),{...a,mesh:c,got:!1,fade:0}}),this.total=this.items.length+this.inside.length,this.count=0,this.burst=new Zr(80,16765498),t.add(this.burst.points),this.dummy=new un,this.events=[]}reset(){for(let t of this.items)t.got=!1,t.scale=1;for(let t of this.inside)t.got=!1,t.mesh.visible=!0,t.mesh.scale.setScalar(.5);this.count=0}collect(t,e){for(let i=0;i<12;i++){let s=Math.random()*Math.PI*2,r=(Math.random()-.3)*3;this.burst.emit(t.x,t.y,t.z,Math.cos(s)*4,r+2,Math.sin(s)*4,.9,.5,.2,.95)}this.count++,this.events.push({type:"star",n:this.count})}update(t,e,i){let s=this.track,r=this.train;this.events.length=0;let o=this.dummy,a=0;for(let c of this.items){if(!c.got)if(c.kind==="rail"){let h=s.delta(r.s,c.s);Math.abs(h)<3.6&&i.mode!=="outside"&&(c.got=!0,this.collect(c.pos,c.zone))}else i.mode==="outside"&&c.pos.distanceToSquared(i.camPos)<2.6*2.6&&(c.got=!0,this.collect(c.pos,c.zone));c.scale=c.got?Math.max(0,c.scale-t*5):Math.min(1,c.scale+t*3),o.position.copy(c.pos),o.position.y+=Math.sin(e*2+a)*.14,o.rotation.set(0,e*1.7+a*.9,Math.sin(e+a)*.1);let l=c.scale*(1+.06*Math.sin(e*5+a));o.scale.setScalar(l*1),o.updateMatrix(),this.mesh.setMatrixAt(a++,o.matrix)}if(this.mesh.instanceMatrix.needsUpdate=!0,i.inside&&i.mode!=="chase")for(let c of this.inside){if(c.got)continue;let l=r.cars[c.car],h=l.u0+l.L/2+c.z;if(Math.hypot(i.u-h,i.x-c.x)<.95&&Math.abs(1.2+1.62+i.jump-c.y)<1.5){c.got=!0,c.mesh.visible=!1;let u=new L(c.x,c.y,c.z).applyMatrix4(l.mat);this.collect(u,0)}}for(let c of this.inside)c.got||(c.mesh.rotation.y=e*1.7,c.mesh.position.y=c.y+Math.sin(e*2+c.z)*.06);return this.burst.update(t),this.events}};var lh=[14703175,4165592,15909424,5223543,11561686,15764028,2795424,15231651,8031487,13228362],bm=[2899546,4864556,3689016,5909566,3947592,6969916],Mm=[15911328,14723450,12946012,9394746,16177080,7029544],Sm=[2759956,5913122,13211178,14211288,9054746,1710626,15118410],If=["Lovely train, lovely day!","Toot the whistle again! My tea wobbles.","You\u2019re doing great, driver!","Have you tried the jukebox?","Psst\u2026 golden stars are hidden aboard.","I\u2019d ride this loop forever.","Choo choo! (Sorry. I can\u2019t help it.)","Mind the gap between the carriages!","Is it just me, or is the engine singing?","Seat 14B has the best view. Don\u2019t tell anyone.","I packed seven sandwiches. Want one?"],dM=[["Fresh pine air! Open the window wider.","I saw a deer back there. Or a very tall dog."],["The whole forest is on fire! The good kind.","Pumpkin pie waits in Amber Hollow!"],["Brrr! Is that the aurora? It\u2019s dancing!","Don\u2019t lick the window. Trust me."],["Those rocks look like layered cake.","A hundred degrees of pure sunshine!"],["Sunset over the sea. Best seat in the house.","I can smell salt and mangoes."],["Gumdrop hills?! I\u2019m having second breakfast.","A rainbow gate! Make a wish!"],["The city never sleeps, and neither does the neon.","Hold your hat, it\u2019s a very tall viaduct."],["Did that ghost just wave at me?","Boo-tiful night for a ride."]];function pM(n,t){let e=new $;switch(e.sphere(0,.16,0,.16,n.skin,1,1,1.05,1),e.box(-.075,.2,-.145,-.045,.235,-.12,1776418),e.box(.045,.2,-.145,.075,.235,-.12,1776418),e.box(-.02,.14,-.165,.02,.18,-.14,n.skin),e.box(-.05,.085,-.15,.05,.1,-.135,9058874),n.hat){case"cap":e.cyl(0,.3,0,.17,.17,.08,10,n.accent),e.box(-.12,.27,-.28,.12,.3,-.12,n.accent);break;case"top":e.cyl(0,.3,0,.2,.2,.03,10,1908260),e.cyl(0,.43,0,.12,.12,.26,10,1908260),e.cyl(0,.34,0,.125,.125,.05,10,n.accent);break;case"beanie":e.add(new sn(.175,10,6,0,J,0,Math.PI/2),G(0,.2,0),n.accent),e.sphere(0,.39,0,.05,16777215,0);break;case"cone":e.cone(0,.42,0,.17,.3,8,n.accent),e.sphere(0,.58,0,.04,16769658,0);break;case"chef":e.cyl(0,.32,0,.15,.15,.12,10,16777215),e.sphere(0,.43,0,.18,16777215,1,1,.7,1);break;case"bow":e.add(new de(.06,.12,5),G(-.09,.34,0,0,0,Math.PI/2),n.accent),e.add(new de(.06,.12,5),G(.09,.34,0,0,0,-Math.PI/2),n.accent),e.sphere(0,.34,0,.04,n.accent,0),e.add(new sn(.168,10,6,0,J,0,Math.PI*.45),G(0,.17,.005),n.hair);break;default:e.add(new sn(.168,10,6,0,J,0,Math.PI*.5),G(0,.17,.01),n.hair),e.box(-.17,.1,0,.17,.25,.14,n.hair)}return e.build()}function mM(n){let t=new $,e=n.shirt,i=n.pants;if(n.sitting){t.box(-.2,0,-.1,.2,.58,.12,e),t.box(-.19,-.1,-.5,-.02,.07,.1,i),t.box(.02,-.1,-.5,.19,.07,.1,i),t.box(-.19,-.5,-.5,-.03,-.1,-.34,i),t.box(.03,-.5,-.5,.19,-.1,-.34,i),t.box(-.2,-.54,-.55,-.02,-.46,-.32,2763312),t.box(.02,-.54,-.55,.2,-.46,-.32,2763312);for(let s of[-1,1])t.box(s*.255-.045,.05,-.32,s*.255+.045,.52,-.1,e)}else{t.box(-.2,.74,-.11,.2,1.35,.11,e),t.box(-.19,0,-.09,-.02,.78,.09,i),t.box(.02,0,-.09,.19,.78,.09,i),t.box(-.2,0,-.17,-.02,.07,.1,2763312),t.box(.02,0,-.17,.2,.07,.1,2763312);for(let s of[-1,1])t.box(s*.255-.045,.76,-.06,s*.255+.045,1.32,.06,e);t.box(-.2,.74,-.115,.2,.84,.115,2763312)}return n.scarf&&t.box(-.2,n.sitting?.5:1.27,-.12,.2,n.sitting?.6:1.37,.12,n.accent),n.apron&&t.box(-.2,n.sitting?0:.76,-.125,.2,n.sitting?.4:1.2,-.1,16777215),t.build()}var Lf=class{constructor(t,e,i){this.def=t,this.car=i;let s=t.rng,r={shirt:t.shirt??lh[s()*lh.length|0],pants:bm[s()*bm.length|0],skin:Mm[s()*Mm.length|0],hair:Sm[s()*Sm.length|0],accent:lh[s()*lh.length|0],hat:t.hat??["none","none","cap","top","beanie","cone","bow"][s()*7|0],sitting:t.seated,scarf:t.scarf??s()<.25,apron:t.apron};this.group=new ze,this.group.position.set(t.x,t.y,t.z),this.group.rotation.y=t.yaw;let o=t.scale??1;if(this.group.scale.setScalar(o),this.bodyMesh=new he(mM(r),e),this.bodyMesh.castShadow=!0,this.headPivot=new ze,this.headPivot.position.set(0,t.seated?.62:1.38,0),this.headMesh=new he(pM(r,s),e),this.headMesh.castShadow=!0,this.headPivot.add(this.headMesh),this.group.add(this.bodyMesh,this.headPivot),t.shovel){let a=new $;a.box(-.02,0,-.9,.02,.04,.05,8017464),a.box(-.12,-.02,-1.15,.12,.03,-.88,9080729),this.shovel=new he(a.build(),e),this.shovel.position.set(0,.85,-.18),this.group.add(this.shovel)}this.phase=s()*20,this.lineIdx=s()*1e3|0,this.lookAmt=0,this.baseHeadY=this.headPivot.position.y,this.worldHead=new L,this.name=t.name,this.lines=t.lines,this.sitting=!!t.seated,this.u=t.u,this.xx=t.x0,this.bubbleUntil=0}},ch=class{constructor(t){this.train=t,this.npcs=[],this.rng=Ae(4242);let e=this.rng,i=t.seats().filter(l=>!l.driver),s=(l,h,u=()=>!0)=>{let f=i.filter(d=>d.car===l&&!d.taken&&u(d));for(let d=f.length-1;d>0;d--){let m=e()*(d+1)|0;[f[d],f[m]]=[f[m],f[d]]}return f.slice(0,h)},r=["Maple","Pip","Mrs. Quill","Otto","Juniper","Baxter","Coco","Ferdinand","Wren","Sprout","Gus","Bea","Mabel","Fitz","Nori","Tuck","Olive","Rufus","Dot","Ziggy"],o=0,a=(l,h,u={})=>{l.taken=!0;let f=t.cars[l.car],d=e()<.18;this.add(l.car,{rng:Ae(Math.floor(e()*1e9)),seated:!0,x:l.x,y:l.y,z:l.u-(f.u0+f.L/2),yaw:l.yaw,name:r[o++%r.length],lines:h||If,scale:d?.78:1,...u})};for(let l of s(1,12))a(l);for(let l of s(2,4))a(l);for(let l of s(3,3))a(l);for(let l of s(4,2))a(l);let c=(l,h,u,f,d)=>{let m=t.cars[l];this.add(l,{rng:Ae(Math.floor(e()*1e9)),seated:!1,x:h,y:W,z:u,yaw:f,name:r[o++%r.length],...d})};c(2,.34,5.2,-Math.PI/2,{name:"Chef Basil",hat:"chef",apron:!0,shirt:16777215,lines:["Fresh soup! Hot! Don\u2019t touch! Yes touch! Okay no.","Today\u2019s special: mystery stew with extra mystery.","Press E at the counter for a snack!"]}),c(0,.78,-1.15,Math.PI,{name:"Stoker Bob",hat:"cap",shirt:6969930,shovel:!0,lines:["More coal! The engine\u2019s hungry.","Pressure\u2019s good, boss. Keep her steady.","Press H to whistle! Hands on the cord."]}),c(3,.1,2.3,Math.PI*.6,{name:"DJ Jules",hat:"beanie",shirt:11561686,lines:["The jukebox has five moods. Press E!","This one\u2019s a banger, and I\u2019m the only judge."]}),c(4,.55,7.35,0,{name:"Lens Larry",hat:"cap",lines:["Say cheese\u2026 to the whole valley!","Hold Z to zoom \u2014 try the far mountains.","Press E on the deck for the big binoculars!"]}),c(1,-.86,-6.75,-Math.PI/2,{name:"Conductor Cleo",hat:"top",shirt:2372170,scarf:!0,lines:["Tickets, please! \u2026Oh, you\u2019re the driver. Carry on!","Next stop is on the map in the lounge.","Mind the platform edge, and the platform edge\u2019s edge."]}),this.train.npcBlockers=[];for(let l of this.npcs)l.sitting||this.train.npcBlockers.push(l);this.current=null,this.bubble=null}add(t,e){let i=this.train.cars[t];e.u=i.u0+i.L/2+e.z,e.x0=e.x;let s=new Lf(e,this.train.mat,t);i.group.add(s.group),this.npcs.push(s)}update(t,e,i,s,r){let o=this.train,a=null,c=1e9,l=0,h=0;for(let x=0;x<s.length;x++)s[x]>h&&(h=s[x],l=x);for(let x of this.npcs){x.phase+=t;let g=x.phase;x.bodyMesh.position.y=Math.sin(g*1.9)*.004,x.shovel&&(x.bodyMesh.rotation.x=Math.sin(g*2.4)*.14,x.shovel.position.z=-.18-Math.max(0,Math.sin(g*2.4))*.25,x.shovel.rotation.x=Math.sin(g*2.4)*.5);let p=Math.sin(g*.45)*.55+Math.sin(g*1.3)*.12,y=Math.sin(g*.8)*.06,b=i.x-x.def.x0,v=i.u-x.def.u,M=Math.hypot(b,v),w=i.inside&&M<3.6;if(x.lookAmt=rn(x.lookAmt,w?1:0,4,t),x.lookAmt>.01){let _=b,S=v,A=Math.atan2(-_,-S)-x.def.yaw;A=Math.atan2(Math.sin(A),Math.cos(A)),p=Kt(p,Ot(A,-1.1,1.1),x.lookAmt)}if(x.headPivot.rotation.y=p,x.headPivot.rotation.x=y,i.inside&&i.mode!=="chase"&&M<2.6){let _=i.yaw+(i.seat?i.seat.yaw:0),S=-Math.sin(_),C=-Math.cos(_),A=-b/Math.max(M,.001),R=-v/Math.max(M,.001);S*A+C*R>.35&&M<c&&(c=M,a=x)}}if(a!==this.current&&(this.current=a,a&&a.lineIdx++),this.current&&r&&this.current.lineIdx++,!this.current)return null;let u=this.current,f=u.lines&&u.lines!==If?u.lines:null,d=dM[l],m;if(f)m=f[u.lineIdx%f.length];else{let x=u.lineIdx%2===0?d:If;m=x[(u.lineIdx>>1)%x.length]}return u.headMesh.getWorldPosition(u.worldHead),u.worldHead.addScaledVector(o.cars[u.car].ay,.42*(u.def.scale??1)),{npc:u,text:m,name:u.name,pos:u.worldHead}}};var wm=[[.07,.12,.7,.55,[1,.96,.72]],[.2,.85,1.7,.95,[.95,.5,.16]],[.1,1.15,.9,.95,[1,1,1]],[.12,.04,1.3,.35,[.92,.72,.46]],[.11,.1,.9,.45,[1,.82,.62]],[.2,.55,1.5,.95,[1,.5,.8]],[.1,-.4,.6,.7,[.4,.9,1]],[.17,0,2,1,[.65,1,.5]]],gM=`
uniform float uTime;
uniform vec3 uCam;
uniform float uPx;
uniform vec3 uBox;
uniform float uVis;
uniform float uW[8];
uniform vec3 uCol[8];
uniform vec4 uP[8];
attribute vec4 aSeed;
varying vec3 vCol;
varying float vA;
vec3 hsv(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
void main() {
  float sz = 0.0, fall = 0.0, sway = 0.0, al = 0.0;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float w = uW[i];
    sz += w * uP[i].x; fall += w * uP[i].y; sway += w * uP[i].z; al += w * uP[i].w; col += w * uCol[i];
  }
  col = mix(col, 0.35 + 0.65 * hsv(aSeed.w), uW[5]);
  col = mix(col, mix(vec3(0.4, 0.9, 1.0), vec3(1.0, 0.35, 0.85), step(0.5, aSeed.w)), uW[6]);
  vec3 p = aSeed.xyz * uBox;
  p.y -= fall * uTime * (0.6 + aSeed.w * 0.8);
  p.x += sin(uTime * 0.7 + aSeed.w * 40.0) * sway;
  p.z += cos(uTime * 0.5 + aSeed.w * 31.0) * sway;
  vec3 rel = mod(p - uCam, uBox) - uBox * 0.5;
  float edge = 1.0 - smoothstep(0.36, 0.5, length(rel / uBox));
  vec4 mv = viewMatrix * vec4(uCam + rel, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(sz * (0.55 + aSeed.w * 0.9) * uPx / max(0.3, -mv.z), 1.0, 40.0);
  float tw = 0.7 + 0.3 * sin(uTime * (1.5 + aSeed.w * 3.0) + aSeed.w * 90.0);
  float flies = uW[7] * (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.3 + aSeed.w * 77.0)));
  vA = al * edge * uVis * mix(tw, flies, uW[7]) * step(0.0, -mv.z);
  vCol = col;
}`,xM=`
varying vec3 vCol;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.2, d) * vA;
  if (a < 0.02) discard;
  gl_FragColor = vec4(vCol, a);
}`,hh=class{constructor(t=1500){let e=new Float32Array(t*4);for(let r=0;r<t*4;r++)e[r]=Math.random();let i=new Xe;i.setAttribute("position",new De(new Float32Array(t*3),3)),i.setAttribute("aSeed",new De(e,4));let s=wm.map(r=>new L(...r[4]));this.mat=new ln({vertexShader:gM,fragmentShader:xM,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCam:{value:new L},uPx:{value:600},uBox:{value:new L(56,28,56)},uVis:{value:1},uW:{value:new Array(8).fill(0)},uCol:{value:s},uP:{value:wm.map(r=>new Qe(r[0],r[1],r[2],r[3]))}}}),this.points=new qs(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=9}update(t,e,i,s,r=1){let o=this.mat.uniforms;o.uTime.value=t,o.uCam.value.copy(e),o.uPx.value=s,o.uVis.value=r;for(let a=0;a<8;a++)o.uW.value[a]=i[a]}};var ga={major:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],phrygian:[0,1,3,5,7,8,10],mixolydian:[0,2,4,5,7,9,10],pent:[0,2,4,7,9],minorpent:[0,3,5,7,10]},xa=n=>440*Math.pow(2,(n-69)/12),Em=[{name:"Journey",desc:"The land\u2019s own music"},{name:"Lofi Rails",desc:"Slow and cosy"},{name:"Arcade Express",desc:"Chiptune sparkle"},{name:"Grand Orchestra",desc:"Big warm strings"},{name:"Quiet",desc:"Just the train"}],uh=class{constructor(){this.ctx=null,this.on=!1,this.musicVol=.55,this.sfxVol=.9,this.mood=0,this.horn=!1,this.bellOn=!1,this.nextBell=0,this.nextAmbient=[],this.musicStep=0,this.musicTime=0,this.zone=0,this.weights=new Float32Array(8),this.rng=Math.random,this.lastMelody=4,this.muted=!1}start(){if(this.ctx)return this.ctx.resume(),!0;let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;let e=this.ctx=new t;this.on=!0;let i=e.createGain();i.gain.value=.9;let s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=4,s.attack.value=.01,s.release.value=.2,i.connect(s),s.connect(e.destination),this.out=i;let r=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,r,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let p=0;p<r;p++)o[p]=Math.random()*2-1;this.pinkBuf=e.createBuffer(1,r,e.sampleRate);let a=this.pinkBuf.getChannelData(0),c=0,l=0,h=0;for(let p=0;p<r;p++){let y=Math.random()*2-1;c=.99765*c+y*.099046,l=.963*l+y*.2965164,h=.57*h+y*1.0526913,a[p]=(c+l+h+y*.1848)*.2}this.worldBus=e.createGain(),this.worldFilter=e.createBiquadFilter(),this.worldFilter.type="lowpass",this.worldFilter.frequency.value=9e3,this.worldBus.connect(this.worldFilter),this.worldFilter.connect(i),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxVol,this.sfxBus.connect(i),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVol,this.musicBus.connect(i),this.reverb=e.createConvolver();let u=Math.floor(e.sampleRate*2.2),f=e.createBuffer(2,u,e.sampleRate);for(let p=0;p<2;p++){let y=f.getChannelData(p);for(let b=0;b<u;b++)y[b]=(Math.random()*2-1)*Math.pow(1-b/u,2.6)}this.reverb.buffer=f,this.wet=e.createGain(),this.wet.gain.value=0,this.reverb.connect(this.wet),this.wet.connect(i),this.sendWorld=e.createGain(),this.sendWorld.gain.value=.5,this.worldBus.connect(this.sendWorld),this.sendWorld.connect(this.reverb),this.sendMusic=e.createGain(),this.sendMusic.gain.value=.25,this.musicBus.connect(this.sendMusic),this.sendMusic.connect(this.reverb),this.sendSfx=e.createGain(),this.sendSfx.gain.value=.35,this.sfxBus.connect(this.sendSfx),this.sendSfx.connect(this.reverb);let d=(p,y,b,v,M,w)=>{let _=e.createBufferSource();_.buffer=p,_.loop=!0;let S=e.createBiquadFilter();S.type=y,S.frequency.value=b,S.Q.value=v;let C=e.createGain();return C.gain.value=M,_.connect(S),S.connect(C),C.connect(w),_.start(0,Math.random()*1.5),{s:_,f:S,g:C}};this.wind=d(this.pinkBuf,"bandpass",700,.7,0,this.worldBus),this.rumble=d(this.pinkBuf,"lowpass",160,.7,0,this.worldBus),this.hiss=d(this.noiseBuf,"highpass",5500,.5,0,this.worldBus),this.squeal=d(this.noiseBuf,"bandpass",3100,9,0,this.worldBus),this.brakeSq=d(this.noiseBuf,"bandpass",4200,12,0,this.worldBus);let m=e.createOscillator();m.type="sawtooth",m.frequency.value=48;let x=e.createOscillator();x.type="square",x.frequency.value=24;let g=e.createBiquadFilter();return g.type="lowpass",g.frequency.value=140,this.drone=e.createGain(),this.drone.gain.value=0,m.connect(g),x.connect(g),g.connect(this.drone),this.drone.connect(this.worldBus),m.start(),x.start(),this.droneO=[m,x],this.beds={},this.beds.wave=d(this.pinkBuf,"lowpass",500,.5,0,this.worldBus),this.beds.howl=d(this.pinkBuf,"bandpass",520,3,0,this.worldBus),this.beds.cricket=(()=>{let p=e.createOscillator();p.type="sine",p.frequency.value=4400;let y=e.createOscillator();y.type="square",y.frequency.value=18;let b=e.createGain();b.gain.value=.5;let v=e.createGain();v.gain.value=0;let M=e.createGain();return M.gain.value=.5,y.connect(b),b.connect(M.gain),p.connect(M),M.connect(v),v.connect(this.worldBus),p.start(),y.start(),{g:v,o:p,am:y}})(),this.beds.city=(()=>{let p=e.createOscillator();p.type="sawtooth",p.frequency.value=55;let y=e.createOscillator();y.type="sawtooth",y.frequency.value=55.7;let b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=260;let v=e.createGain();return v.gain.value=0,p.connect(b),y.connect(b),b.connect(v),v.connect(this.worldBus),p.start(),y.start(),{g:v}})(),this.nextAmbient=Array(8).fill(1),this.musicTime=e.currentTime+.3,this.bellTime=0,!0}setVolumes(t,e){this.musicVol=t,this.sfxVol=e,this.ctx&&(this.musicBus.gain.setTargetAtTime(this.muted?0:t,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(this.muted?0:e,this.ctx.currentTime,.05))}noise(t,e,i,s,r,o,a,c,l,h=.002){let u=this.ctx,f=u.createBufferSource();f.buffer=t||this.noiseBuf;let d=u.createBiquadFilter();d.type=s,d.Q.value=a,d.frequency.setValueAtTime(r,e),o!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+i);let m=u.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.linearRampToValueAtTime(c,e+h),m.gain.exponentialRampToValueAtTime(1e-4,e+i),f.connect(d),d.connect(m),m.connect(l||this.sfxBus),f.start(e,Math.random()*1.2,i+.05)}tone(t,e,i,s,r,o,a,c=.005,l=null){let h=this.ctx,u=h.createOscillator();u.type=r,u.frequency.setValueAtTime(e,t),i!==e&&u.frequency.exponentialRampToValueAtTime(i,t+s);let f=h.createGain();return f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(o,t+c),f.gain.exponentialRampToValueAtTime(1e-4,t+(l??s)),u.connect(f),f.connect(a||this.sfxBus),u.start(t),u.stop(t+(l??s)+.05),u}chuff(t=1){if(!this.on)return;let e=this.ctx.currentTime;this.noise(this.noiseBuf,e,.16,"bandpass",900,380,.8,.55*t,this.worldBus,.004),this.tone(e,78,40,.14,"sine",.5*t,this.worldBus,.004)}clack(t=1){if(!this.on)return;let e=this.ctx.currentTime;this.noise(this.noiseBuf,e,.05,"bandpass",1900,900,2,.5*t,this.worldBus,.001),this.tone(e,130,60,.07,"sine",.35*t,this.worldBus,.002),this.noise(this.noiseBuf,e+.075,.045,"bandpass",2100,1e3,2,.35*t,this.worldBus,.001)}step(t="wood",e=1){if(!this.on)return;let i=this.ctx.currentTime,s=t==="stone";this.noise(this.noiseBuf,i,s?.05:.08,"lowpass",s?2200:700+Math.random()*200,300,.7,.28*e,this.sfxBus,.002),this.tone(i,s?180:110,60,.07,"sine",.16*e,this.sfxBus)}jump(){this.on&&this.noise(this.noiseBuf,this.ctx.currentTime,.1,"bandpass",600,1400,1,.16,this.sfxBus)}land(){this.step("wood",1.4)}click(){if(!this.on)return;let t=this.ctx.currentTime;this.tone(t,900,1300,.06,"triangle",.14,this.sfxBus)}pop(){if(!this.on)return;let t=this.ctx.currentTime;this.tone(t,300,800,.1,"sine",.25,this.sfxBus)}star(t=0){if(!this.on)return;let e=this.ctx.currentTime,i=880*Math.pow(2,t%7/12);this.tone(e,i,i,.35,"triangle",.22,this.sfxBus,.004,.35),this.tone(e+.07,i*1.5,i*1.5,.4,"sine",.18,this.sfxBus,.004,.4),this.tone(e+.14,i*2,i*2,.5,"sine",.14,this.sfxBus,.004,.5)}chime(t){if(!this.on)return;let e=this.ctx.currentTime;(t>=3?[0,4,7,12,16]:t===2?[0,4,7,12]:t===1?[0,4,7]:[0,-3]).forEach((s,r)=>this.tone(e+r*.11,523*Math.pow(2,s/12),523*Math.pow(2,s/12),.6,"triangle",.2,this.sfxBus,.004,.7))}ding(){if(!this.on)return;let t=this.ctx.currentTime;for(let[e,i]of[[1318,.2],[2093,.1],[3136,.06]])this.tone(t,e,e,1.2,"sine",i,this.sfxBus,.002,1.2)}bellHit(t=1){let e=this.ctx.currentTime;for(let[i,s,r]of[[820,.22,1],[1290,.14,.7],[2330,.08,.45],[3410,.04,.3]])this.tone(e,i,i*.998,r,"sine",s*t,this.worldBus,.001,r);this.noise(this.noiseBuf,e,.03,"highpass",4e3,4e3,.5,.1*t,this.worldBus,.001)}setHorn(t){if(!this.on||t===this.horn)return;this.horn=t;let e=this.ctx,i=e.currentTime;if(t){let s=e.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(.5,i+.06);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=2400,r.connect(s),s.connect(this.worldBus);let o=[];for(let[h,u,f]of[[392,"sawtooth",.5],[494,"sawtooth",.45],[588,"triangle",.4],[196,"sine",.5]]){let d=e.createOscillator();d.type=u,d.frequency.setValueAtTime(h*.93,i),d.frequency.linearRampToValueAtTime(h,i+.12);let m=e.createGain();m.gain.value=f;let x=e.createOscillator();x.frequency.value=5.2;let g=e.createGain();g.gain.value=h*.004,x.connect(g),g.connect(d.frequency),d.connect(m),m.connect(r),d.start(i),x.start(i),o.push(d,x)}let a=e.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=2200,c.Q.value=1.2;let l=e.createGain();l.gain.value=.12,a.connect(c),c.connect(l),l.connect(s),a.start(i),o.push(a),this.hornNode={g:s,oscs:o}}else if(this.hornNode){let{g:s,oscs:r}=this.hornNode;s.gain.cancelScheduledValues(i),s.gain.setValueAtTime(s.gain.value,i),s.gain.exponentialRampToValueAtTime(1e-4,i+.35);for(let o of r)o.stop(i+.4);this.hornNode=null}}setBell(t){this.bellOn=t,t&&(this.nextBell=0)}toast(){this.pop()}update(t,e){if(!this.on)return;let i=this.ctx,s=i.currentTime,r=Math.abs(e.speed),o=r/30,a=e.inside?.5:1,c=(u,f)=>u.g.gain.setTargetAtTime(f,s,.12);c(this.wind,Ot(o*o*.5+o*.1,0,.65)*a*(e.deck?1.6:1)),this.wind.f.frequency.setTargetAtTime(400+r*22,s,.2),c(this.rumble,Ot(o*.32+.02+e.throttle*.08,0,.5)*(e.inside?1:.8)),c(this.hiss,Ot(o*o*.1,0,.14)*a),c(this.squeal,e.squeal*.2*(e.inside?.6:1)),this.squeal.f.frequency.setTargetAtTime(2800+Math.sin(s*3.1)*300+r*20,s,.1),c(this.brakeSq,Ot(e.brake*(r>.5?1:0)*Ot(r/8,0,1),0,1)*.14),this.brakeSq.f.frequency.setTargetAtTime(3600+(1-Ot(r/20,0,1))*1800,s,.1);let l=(.05+.18*e.throttle+.04*o)/(1+e.playerU/30);this.drone.gain.setTargetAtTime(l,s,.15),this.droneO[0].frequency.setTargetAtTime(44+r*.9+e.throttle*10,s,.2),this.droneO[1].frequency.setTargetAtTime(22+r*.45+e.throttle*5,s,.2),this.worldFilter.frequency.setTargetAtTime(e.inside?6200:14e3,s,.25),this.wet.gain.setTargetAtTime(e.enclosure*.65,s,.2);let h=e.weights;this.beds.wave.g.gain.setTargetAtTime(h[4]*.2*(.6+.4*Math.sin(s*.6))+0,s,.5),this.beds.wave.f.frequency.setTargetAtTime(380+300*Math.sin(s*.55),s,.3),this.beds.howl.g.gain.setTargetAtTime((h[2]*.22+h[3]*.08+h[7]*.06)*(.6+.4*Math.sin(s*.37)),s,.6),this.beds.howl.f.frequency.setTargetAtTime(380+200*Math.sin(s*.21+1)+h[2]*200,s,.4),this.beds.cricket.g.gain.setTargetAtTime((h[7]*.025+h[3]*.012)*(1-e.enclosure),s,.6),this.beds.cricket.am.frequency.setTargetAtTime(h[7]>h[3]?17:36,s,1),this.beds.city.g.gain.setTargetAtTime(h[6]*.12,s,.6);for(let u=0;u<8;u++)h[u]<.3||e.enclosure>.5||(this.nextAmbient[u]-=t,this.nextAmbient[u]<=0&&(this.nextAmbient[u]=this.ambientEvent(u,s)));this.bellOn&&(this.nextBell-=t,this.nextBell<=0&&(this.nextBell=.5,this.bellHit(.8/(1+e.playerU/40)))),this.weights=h,this.scheduleMusic(e)}ambientEvent(t,e){let i=Math.random,s=this.worldBus;switch(t){case 0:case 1:{let r=2+Math.floor(i()*4),o=t===0?2600+i()*1800:1500+i()*900;for(let a=0;a<r;a++)this.tone(e+a*.12,o*(.9+i()*.3),o*(1.1+i()*.5),.09,"sine",t===0?.05:.04,s,.01);return 1.2+i()*3.2}case 2:for(let r=0;r<3;r++)this.tone(e+r*.22,1600*Math.pow(2,[0,4,7][r]/12)*(i()<.5?1:2),1600*Math.pow(2,[0,4,7][r]/12),1.4,"sine",.025,s,.02);return 4+i()*6;case 3:return this.tone(e,2200,1100,.7,"sawtooth",.025,s,.1),5+i()*8;case 4:return this.tone(e,1700,900,.5,"triangle",.045,s,.05),this.tone(e+.5,1500,800,.45,"triangle",.035,s,.05),3+i()*6;case 5:{let r=ga.pent;for(let o=0;o<3;o++)this.tone(e+o*.1,xa(84+r[Math.floor(i()*5)]),xa(84+r[Math.floor(i()*5)]),.5,"sine",.04,s,.004);return 1.5+i()*3}case 6:return this.tone(e,420,420,.25,"square",.02,s,.02),this.tone(e+.35,330,330,.3,"square",.02,s,.02),6+i()*9;default:return i()<.55?(this.tone(e,360,330,.4,"sine",.06,s,.06),this.tone(e+.55,290,260,.6,"sine",.06,s,.06)):(this.tone(e,300,900,1.6,"sine",.035,s,.4,1.7),this.tone(e,303,912,1.6,"sine",.03,s,.4,1.7)),4+i()*7}}scheduleMusic(t){let e=this.ctx;if(this.mood===4)return;let i=0,s=0;for(let p=0;p<8;p++)t.weights[p]>s&&(s=t.weights[p],i=p);i!==this.zone&&s>.55&&(this.zone=i);let r=mn[this.zone].music,{root:o,scale:a,bpm:c,wave:l,pad:h}=r,u=ga[a],f=1;this.mood===1?(c*=.72,u=ga.dorian,l="triangle",h="warm",f=.9):this.mood===2?(c=Math.max(c*1.5,128),u=ga.pent,l="square",h="dry",f=.55):this.mood===3&&(c*=.85,u=ga.major,l="sawtooth",h="warm",f=.8);let d=60/c,m=d/2,x=e.currentTime+.4;this.musicTime<e.currentTime-.5&&(this.musicTime=e.currentTime+.1);let g=0;for(;this.musicTime<x&&g++<16;){let p=this.musicTime,y=this.musicStep%16,b=Math.floor(this.musicStep/8),M=[0,5,3,4][b%4],w=S=>u[(M+S)%u.length]+12*Math.floor((M+S)/u.length);if(y%8===0){let S=d*4*.98;for(let A of[0,2,4]){let R=xa(o+12+w(A)),D=e.createOscillator();D.type=this.mood===3?"sawtooth":h==="glass"?"sine":"triangle",D.frequency.value=R;let O=e.createBiquadFilter();O.type="lowpass",O.frequency.value=this.mood===3?1400:900;let I=e.createGain();I.gain.setValueAtTime(1e-4,p),I.gain.linearRampToValueAtTime(.06*f,p+S*.35),I.gain.linearRampToValueAtTime(1e-4,p+S),D.connect(O),O.connect(I),I.connect(this.musicBus),D.start(p),D.stop(p+S+.05)}let C=xa(o-12+w(0));this.tone(p,C,C,d*1.9,"sine",.17*f,this.musicBus,.01,d*1.9)}y%4===0&&(this.mood===2||mn[this.zone].music.bpm>=90)&&y%8!==7&&this.tone(p,110,45,.16,"sine",.14*f,this.musicBus,.002),(this.mood===2||mn[this.zone].music.bpm>=90)&&y%2===1&&this.noise(this.noiseBuf,p,.04,"highpass",7e3,7e3,.5,.025*f,this.musicBus,.001);let _=y%2===0?.62:.34;if(Math.random()<_*(this.mood===2?1.3:1)){let S=this.lastMelody+(Math.random()<.5?-1:1)*(Math.random()<.25?2:1);Math.random()<.08&&(S=w(Math.floor(Math.random()*3)*2)%7+7),S=Ot(S,2,12),this.lastMelody=S;let C=o+24+u[S%u.length]+12*Math.floor(S/u.length)-12,A=xa(C),R=m*(Math.random()<.3?3.2:1.6),D=this.mood===2?"square":l==="sawtooth"?"triangle":l;this.tone(p,A,A,R,D,(this.mood===2?.045:.085)*f,this.musicBus,.01,R),this.mood===1&&Math.random()<.3&&this.tone(p+m*.5,A*2,A*2,R*.6,"sine",.03,this.musicBus,.01,R*.6)}this.musicTime+=m,this.musicStep++}}nextMood(){return this.mood=(this.mood+1)%Em.length,Em[this.mood]}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.resume()}};var Jt=n=>document.getElementById(n),fh=class{constructor(t){this.track=t,this.hintTimer=0,this.hintMode="",this.lastBanner=-1,this.mapTimer=0,this.mm=Jt("mm"),this.mmCtx=this.mm.getContext("2d"),this.route=new Yr(t,380,300,{pad:22,line:9,station:8}),this.bubble=Jt("bubble"),this.el={kmh:Jt("v-kmh"),thr:document.querySelector("#m-thr i"),brk:document.querySelector("#m-brk i"),lamp:Jt("l-lamp"),auto:Jt("l-auto"),rev:Jt("l-rev"),bell:Jt("l-bell"),prompt:Jt("prompt"),ptext:Jt("p-text"),hint:Jt("hint"),cross:Jt("cross"),nName:Jt("n-name"),nTitle:Jt("n-title"),nBar:Jt("n-bar"),sCount:Jt("s-count"),sTotal:Jt("s-total"),banner:Jt("banner"),bIc:Jt("b-ic"),bName:Jt("b-name"),bSub:Jt("b-sub"),zoomvig:Jt("zoomvig")},this.cb={},this.buildChips(Jt("chips"),e=>{this.selectedZone=e,this.markChips(Jt("chips"),e),this.cb.onChip&&this.cb.onChip(e)}),this.buildChips(Jt("p-chips"),e=>this.cb.onWarp&&this.cb.onWarp(e)),this.selectedZone=0,this.markChips(Jt("chips"),0),Jt("go-drive").onclick=()=>this.cb.onStart&&this.cb.onStart("drive",this.selectedZone),Jt("go-ride").onclick=()=>this.cb.onStart&&this.cb.onStart("ride",this.selectedZone),Jt("p-resume").onclick=()=>this.cb.onResume&&this.cb.onResume(),Jt("p-auto").onclick=()=>this.cb.onAuto&&this.cb.onAuto(),Jt("p-chase").onclick=()=>this.cb.onChase&&this.cb.onChase(),Jt("p-title").onclick=()=>this.cb.onTitle&&this.cb.onTitle();for(let e of[Jt("qual"),Jt("p-qual")])e.querySelectorAll("button").forEach(i=>{i.onclick=()=>{document.querySelectorAll("#qual button, #p-qual button").forEach(s=>s.classList.toggle("sel",s.dataset.q===i.dataset.q)),this.cb.onQuality&&this.cb.onQuality(i.dataset.q)}});Jt("vol-m").oninput=e=>this.cb.onVolume&&this.cb.onVolume(+e.target.value/100,+Jt("vol-s").value/100),Jt("vol-s").oninput=e=>this.cb.onVolume&&this.cb.onVolume(+Jt("vol-m").value/100,+e.target.value/100),Jt("sens").oninput=e=>this.cb.onSens&&this.cb.onSens(+e.target.value/100),Jt("s-total").textContent="0"}buildChips(t,e){t.innerHTML="",mn.forEach((i,s)=>{let r=document.createElement("button");r.className="chip",r.style.setProperty("--c",i.accent),r.innerHTML=`${i.name}<small>${i.sub.split(" ").slice(0,4).join(" ")}\u2026</small>`,r.onclick=()=>e(s),t.appendChild(r)})}markChips(t,e){[...t.children].forEach((i,s)=>i.classList.toggle("sel",s===e))}setLoading(t,e){Jt("load-bar").style.width=Math.round(t*100)+"%",e&&(Jt("load-text").textContent=e)}hideLoading(){let t=Jt("loading");t.style.opacity="0",setTimeout(()=>t.classList.add("hidden"),500)}showLoading(t){let e=Jt("loading");e.classList.remove("hidden"),e.style.opacity="1",this.setLoading(.5,t)}showTitle(t){Jt("title").classList.toggle("hidden",!t)}showHUD(t){Jt("hud").classList.toggle("hidden",!t)}showPause(t,e=""){Jt("pause").classList.toggle("hidden",!t),t&&(Jt("p-fps").textContent=e)}fade(t){Jt("fx").style.opacity=t?"1":"0"}setAutoLabel(t){Jt("p-auto").textContent="Autopilot: "+(t?"on":"off")}banner(t){if(t===this.lastBanner)return;this.lastBanner=t;let e=mn[t];document.documentElement.style.setProperty("--accent",e.accent),this.el.bIc.textContent=e.icon,this.el.bName.textContent=e.name,this.el.bSub.textContent=e.sub,this.el.banner.classList.remove("show"),this.el.banner.offsetWidth,this.el.banner.classList.add("show"),clearTimeout(this._bt),this._bt=setTimeout(()=>this.el.banner.classList.remove("show"),5200)}toast(t,e=""){let i=document.createElement("div");for(i.className="toast",i.innerHTML=t+(e?`<small>${e}</small>`:""),Jt("toasts").appendChild(i),setTimeout(()=>i.remove(),3500);Jt("toasts").children.length>3;)Jt("toasts").firstChild.remove()}hint(t,e){t!==this.hintMode&&(this.hintMode=t,this.el.hint.innerHTML=e,this.hintTimer=14)}update(t,e){let i=this.el;if(i.kmh.textContent=Math.round(Math.abs(e.v)*3.6),i.thr.style.width=Math.round(e.throttle*100)+"%",i.brk.style.width=Math.round(e.brake*100)+"%",i.lamp.classList.toggle("on",e.lamp),i.auto.classList.toggle("on",e.auto),i.rev.classList.toggle("on",e.dir<0),i.bell.classList.toggle("on",e.bell),e.prompt?(i.ptext.textContent=e.prompt.text,i.prompt.classList.add("show")):i.prompt.classList.remove("show"),e.next){let s=e.next.station;e.dwell>0||e.atStation?(i.nTitle.textContent="Now at",i.nName.textContent=s.name+" Station",i.nBar.style.width="100%"):(i.nTitle.textContent="Next stop \xB7 "+(e.next.dist>1e3?(e.next.dist/1e3).toFixed(1)+" km":Math.round(e.next.dist/10)*10+" m"),i.nName.textContent=s.name,i.nBar.style.width=Math.round(Ot(1-e.next.dist/1400,0,1)*100)+"%")}if(i.sCount.textContent=e.stars,i.sTotal.textContent=e.starsTotal,i.cross.style.opacity=e.crosshair?"1":"0",i.zoomvig.style.opacity=e.zoom>.3?String(Ot((e.zoom-.3)*1.5,0,1)):"0",this.hintTimer-=t,i.hint.style.opacity=this.hintTimer>0?"0.95":"0",this.mapTimer-=t,this.mapTimer<=0&&(this.mapTimer=.25,this.route.draw(this.mmCtx,e.sHead,e.time,e.trainLength)),e.bubble){let s=this.bubble;s.firstChild.textContent=e.bubble.name,s.lastChild.textContent=e.bubble.text,s.style.left=Ot(e.bubble.x,150,innerWidth-150)+"px",s.style.top=Ot(e.bubble.y,120,innerHeight-130)+"px",s.classList.add("show")}else this.bubble.classList.remove("show")}setupTouch(t,e){let i=Jt("stick"),s=i.querySelector("i"),r=Jt("look"),o=null,a=null,c=0,l=0,h=50;i.addEventListener("pointerdown",x=>{o=x.pointerId,i.setPointerCapture(o),u(x)});let u=x=>{let g=i.getBoundingClientRect(),p=x.clientX-(g.left+g.width/2),y=x.clientY-(g.top+g.height/2),b=Math.hypot(p,y);b>h&&(p=p/b*h,y=y/b*h),s.style.transform=`translate(${p}px, ${y}px)`,t.touch.mx=p/h,t.touch.my=y/h};i.addEventListener("pointermove",x=>{x.pointerId===o&&u(x)});let f=x=>{x.pointerId===o&&(o=null,s.style.transform="",t.touch.mx=0,t.touch.my=0)};i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),r.addEventListener("pointerdown",x=>{a=x.pointerId,r.setPointerCapture(a),c=x.clientX,l=x.clientY}),r.addEventListener("pointermove",x=>{x.pointerId===a&&(t.touch.lookX+=(x.clientX-c)*.012,t.touch.lookY+=(x.clientY-l)*.012,c=x.clientX,l=x.clientY)});let d=x=>{x.pointerId===a&&(a=null)};r.addEventListener("pointerup",d),r.addEventListener("pointercancel",d);let m=(x,g)=>{let p=Jt(x);p.addEventListener("pointerdown",b=>{p.setPointerCapture(b.pointerId),t.press(g)});let y=()=>t.release(g);p.addEventListener("pointerup",y),p.addEventListener("pointercancel",y)};m("t-e","KeyE"),m("t-jump","Space"),m("t-horn","KeyH"),m("t-brake","KeyX"),m("t-up","KeyR"),m("t-dn","KeyF"),Jt("t-menu").addEventListener("pointerdown",()=>e&&e()),t.touch.active=!0,Jt("touch").classList.remove("hidden")}};var dh=class{constructor(t){this.canvas=t,this.keys=new Set,this.hits=new Set,this.dx=0,this.dy=0,this.wheel=0,this.locked=!1,this.dragging=!1,this.enabled=!1,this.touch={mx:0,my:0,active:!1,lookX:0,lookY:0},this.onLockChange=null,this.onEscape=null,this.lockFailed=!1,this.sens=.0024;let e=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","KeyW","KeyA","KeyS","KeyD"]);addEventListener("keydown",i=>{if(this.enabled){if(i.repeat){e.has(i.code)&&i.preventDefault();return}e.has(i.code)&&i.preventDefault(),this.keys.add(i.code),this.hits.add(i.code),i.code==="Escape"&&this.onEscape&&this.onEscape()}}),addEventListener("keyup",i=>{this.keys.delete(i.code)}),addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),t.addEventListener("mousedown",i=>{this.enabled&&((i.button===0||i.button===2)&&(this.dragging=!0),!this.locked&&!this.lockFailed&&this.requestLock())}),addEventListener("mouseup",()=>{this.dragging=!1}),addEventListener("contextmenu",i=>{this.enabled&&i.preventDefault()}),addEventListener("mousemove",i=>{this.enabled&&(this.locked||this.dragging)&&(this.dx+=i.movementX||0,this.dy+=i.movementY||0)}),t.addEventListener("wheel",i=>{this.enabled&&(i.preventDefault(),this.wheel+=Math.sign(i.deltaY))},{passive:!1}),document.addEventListener("pointerlockchange",()=>{let i=this.locked;this.locked=document.pointerLockElement===t,i&&!this.locked&&this.onLockChange&&this.onLockChange(!1)}),document.addEventListener("pointerlockerror",()=>{this.lockFailed=!0})}requestLock(){try{let t=this.canvas.requestPointerLock&&this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFailed=!0})}catch{this.lockFailed=!0}}releaseLock(){try{document.pointerLockElement&&document.exitPointerLock()}catch{}}down(t){return this.keys.has(t)}hit(t){return this.hits.has(t)}endFrame(){this.hits.clear(),this.dx=0,this.dy=0,this.wheel=0}press(t){this.keys.add(t),this.hits.add(t)}release(t){this.keys.delete(t)}tap(t){this.hits.add(t)}};var Ri=n=>document.getElementById(n),mh=new URLSearchParams(location.hash.slice(1)),Rm=[{name:"low",viewChunks:3.5,density:.45,shadow:1024,extent:46,pr:.8,particles:.4,post:0},{name:"med",viewChunks:4.5,density:.75,shadow:2048,extent:58,pr:1.15,particles:.7,post:1},{name:"high",viewChunks:5.5,density:1,shadow:2048,extent:62,pr:1.75,particles:1,post:2}],Ns=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0))),ps=(n,t)=>{Ri("load-bar").style.width=Math.round(n*100)+"%",t&&(Ri("load-text").textContent=t)};function Cm(n){ps(0,n),Ri("load-text").style.color="#ffb4a8"}var Rn,ti,Re,fi,kn,gh,$i,Qi,at,zt,Cn,_h,yh,ae,Wt,je,ya={viewChunks:4.5,density:.75},st={state:"loading",time:0,level:1,autoQuality:!0,sens:1,zoomForced:!1,binoTimer:0,wasAuto:!1,firstWalk:!0,fps:60,mode:"drive",region:0,titleT:0,muted:!1,warping:!1,stopsPerfect:0,stops:0,enclosure:0,interior:0,px:600},ms=new Float32Array(8),Jr={d:0,s:0,y:0,lat:0,i:0},TT=Un(),Ai=new L,Tm=new L,Qr=0,vh=0;var Am=!1,_M=0,Nf=-1,bh=0;async function yM(){try{Rn=new Ic({canvas:Ri("c"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Cm("This browser could not start WebGL, so the train can\u2019t leave the station.");return}Rn.toneMapping=Wo,fi=new Xc(Rn),Rn.shadowMap.enabled=!0,Rn.shadowMap.type=$s,ti=new Ws,Re=new Xn(72,innerWidth/innerHeight,.1,2600),ti.add(Re),ps(.04,"Laying the track\u2026"),await Ns(),kn=new Bc,ps(.2,"Raising hills and valleys\u2026"),await Ns(),gh=new Gc(kn),$i=new Wc(ti),ps(.32,"Planting the forests\u2026"),await Ns(),Qi=new jc(ti,kn,gh,ya),ps(.45,"Building the train\u2026"),await Ns(),at=new ih(ti,kn),zt=new oh(at,gh),Cn=new ah(ti,at,kn),_h=new ch(at),yh=new hh(1600),ti.add(yh.points),ae=new uh,ps(.58,"Printing tickets\u2026"),await Ns(),Wt=new fh(kn),je=new dh(Ri("c")),Ri("s-total").textContent=String(Cn.total),vM(),je.onEscape=()=>{st.state==="play"?ph():st.state==="pause"&&va()},je.onLockChange=()=>{st.state==="play"&&ph()},("ontouchstart"in window||navigator.maxTouchPoints>0)&&matchMedia("(pointer: coarse)").matches&&Wt.setupTouch(je,()=>st.state==="play"?ph():va());let n=mh.get("q");n==="low"||n==="high"?(st.autoQuality=!1,st.level=n==="low"?0:2):st.level=Pm(),jr(st.level,!0),ps(.66,"Warming the engine\u2026"),await Ns();let t=Ot(parseInt(mh.get("zone")||"0",10)||0,0,7);st.region=t,Sh(t),wh(0),Qi.prime(Re.position,2.2),ps(.86,"Polishing the brass\u2026"),await Ns(),Qi.prime(Re.position,3.4),Eh(.016,!0),ps(1,"All aboard!"),await Ns(),Rn.compile(ti,Re),fi.enabled&&(Rn.setRenderTarget(fi.sceneRT),Rn.compile(ti,Re),Rn.setRenderTarget(null)),addEventListener("resize",Ff),document.addEventListener("visibilitychange",()=>{document.hidden&&st.state==="play"&&ph()}),Ff(),Wt.hideLoading(),st.state="title",Wt.showTitle(!0),Wt.showHUD(!1),ba=performance.now(),requestAnimationFrame(Lm);let e=mh.get("autostart");e&&(Wt.showTitle(!1),Mh(e==="ride"?"ride":"drive",t,!0))}function Pm(){let n=matchMedia("(pointer: coarse)").matches,t=navigator.hardwareConcurrency||4;return n||t<=2?0:1}function jr(n,t=!1){st.level=Ot(n,0,2);let e=Rm[st.level];ya.viewChunks=e.viewChunks,ya.density=e.density,Qi.setQuality(ya),$i.setShadowQuality(e.shadow,e.extent),Rn.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),fi.setLevel(e.post),Qi.waterMat.uniforms.uDetail.value=st.level>0?1:0,hp(fi.enabled?2.6:1,fi.enabled),Cn&&Cn.mat.toneMapped===fi.enabled&&(Cn.mat.toneMapped=!fi.enabled,Cn.mat.emissiveIntensity=fi.enabled?2.2:.65,Cn.mat.needsUpdate=!0),t||Ff()}function vM(){Wt.cb.onChip=n=>{st.state==="title"&&xh(n,{quiet:!0})},Wt.cb.onStart=(n,t)=>{ae.start(),ae.setVolumes(ae.musicVol,ae.sfxVol),st.region!==t?xh(t,{quiet:!0,then:()=>Mh(n,t)}):Mh(n,t),je.requestLock()},Wt.cb.onResume=()=>{va(),je.requestLock()},Wt.cb.onAuto=()=>{Uf(!at.auto,!0),Wt.setAutoLabel(at.auto)},Wt.cb.onChase=()=>{va(),je.requestLock(),zt.toggleChase()},Wt.cb.onTitle=()=>bM(),Wt.cb.onWarp=n=>{va(),je.requestLock(),xh(n)},Wt.cb.onVolume=(n,t)=>ae.setVolumes(n,t),Wt.cb.onSens=n=>{st.sens=n},Wt.cb.onQuality=n=>{n==="auto"?(st.autoQuality=!0,jr(Pm())):(st.autoQuality=!1,jr(n==="low"?0:2))}}function Sh(n){let t=kn.stations[n];at.reset(t.stopS,!1),at.skipStation=-1,at.stopScored=n,Cn.reset(),Qr=at.chuffs,vh=at.dist,st.region=n}function Mh(n,t,e=!1){st.mode=n,st.time=0,st.stops=0,st.stopsPerfect=0,st.firstWalk=!0,Nf=-1,st.zoomForced=!1,st.region!==t&&Sh(t);let i=kn.stations[t];if(at.reset(i.stopS,!1),at.stopScored=t,n==="drive"){let s=at.seats().find(r=>r.driver);zt.placeAt(s.u+.8,0,0),zt.sit(s),Wt.hint("drive","Open the throttle with <kbd>W</kbd> or <kbd>R</kbd> \xB7 <kbd>H</kbd> whistle \xB7 <kbd>E</kbd> leaves the seat")}else{let s=at.cars[1];zt.placeAt(s.u0+s.L/2-1.5,0,0),at.auto=!0,at.dwell=4,Wt.hint("ride","Autopilot is driving \xB7 wander the carriages with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> \xB7 <kbd>C</kbd> takes over")}Cn.reset(),Qr=at.chuffs,vh=at.dist,Wt.showTitle(!1),Wt.showHUD(!0),Wt.showPause(!1),Wt.setAutoLabel(at.auto),je.enabled=!0,je.keys.clear(),je.hits.clear(),st.state="play",Wt.lastBanner=-1,setTimeout(()=>Wt.toast(mn[t].name,mn[t].sub),500),ba=performance.now(),!e&&ae.on&&ae.chime(2)}function ph(){st.state==="play"&&(st.state="pause",je.releaseLock(),je.keys.clear(),Wt.setAutoLabel(at.auto),Wt.showPause(!0,`${Math.round(st.fps)} fps \xB7 ${Rm[st.level].name}${st.autoQuality?" (auto)":""} \xB7 \u2605 ${Cn.count}/${Cn.total} \xB7 ${st.stopsPerfect} perfect stops`),ae.suspend(),Ri("hud").style.opacity="0.0")}function va(){st.state==="pause"&&(st.state="play",Wt.showPause(!1),je.keys.clear(),je.hits.clear(),ae.resume(),Ri("hud").style.opacity="",ba=performance.now())}function bM(){Wt.showPause(!1),Wt.showHUD(!1),Ri("hud").style.opacity="",je.releaseLock(),je.enabled=!1,zt.mode==="outside"&&zt.boardTrain(),zt.mode==="chase"&&zt.toggleChase(),zt.seat&&zt.stand(),at.horn=!1,ae.setHorn(!1),ae.setBell(!1),at.bell=!1,st.state="title",Sh(st.region),Wt.showTitle(!0),ae.resume()}function xh(n,t={}){st.warping||(st.warping=!0,Wt.fade(!0),setTimeout(()=>{let e=st.state!=="title";zt.mode==="outside"&&zt.boardTrain(),Sh(n),at.horn=!1,ae.setHorn(!1),e&&(at.auto=(st.mode==="ride"&&!zt.driving,at.auto),at.auto&&(at.dwell=3),Wt.setAutoLabel(at.auto)),wh(0),Qi.prime(Re.position,3),Eh(.016,!0),st.warping=!1,Wt.fade(!1),e&&(Wt.lastBanner=-1),t.then?t.then():e&&Wt.toast(mn[n].name,mn[n].sub)},340))}function Uf(n,t=!1){at.auto!==n&&(at.auto=n,n?(at.dwell=0,at.skipStation=-1):at.brakeIn=0,t&&Wt.toast(n?"Autopilot engaged":"Autopilot off",n?"Sit back \u2014 press C to take over":"You have the controls"),Wt.setAutoLabel(n),ae.on&&ae.click())}function Ff(){let n=innerWidth,t=innerHeight;Rn.setSize(n,t,!1),fi.resize(),Ri("c").style.width=n+"px",Ri("c").style.height=t+"px",Re.aspect=n/t,Of(Re.fov)}function Of(n){Re.fov=n,Re.updateProjectionMatrix();let t=Rn.domElement.height;st.px=t/(2*Math.tan(Ou.degToRad(n)/2)),at.setViewScale(st.px)}function MM(){let n=Re.aspect;return n>=1.4?72:Kt(96,72,Ot((n-.55)/.85,0,1))}function SM(n){let t=at.cars[0],e=.5+n*.1,i=20+Math.sin(n*.17)*3;Ai.copy(t.pos),Re.position.set(Ai.x+Math.cos(e)*i,Ai.y+4.8+Math.sin(n*.3)*.8,Ai.z+Math.sin(e)*i),Tm.copy(Ai).addScaledVector(t.ay,3).addScaledVector(t.az,5),Re.lookAt(Tm)}function wh(n){st.state==="title"||st.state==="loading"?(SM(st.titleT),Math.abs(Re.fov-55)>.01&&Of(55)):(Re.position.copy(zt.camPos),Re.quaternion.copy(zt.camQuat),Math.abs(Re.fov-zt.fov)>.01&&Of(zt.fov)),Re.updateMatrixWorld()}var ba=0;function wM(n,t){let e=zt.driving;if(zt.mode==="outside"){at.throttle=0,at.brakeIn=1,at.horn=!1;return}let s=0;t.down("KeyR")&&(s+=1),t.down("KeyF")&&(s-=1),e&&((t.down("KeyW")||t.down("ArrowUp"))&&(s+=1),(t.down("KeyS")||t.down("ArrowDown"))&&(s-=1),s+=-t.touch.my*.9),s=Ot(s,-1,1);let r=t.down("KeyX")||e&&t.down("Space");(s!==0||r)&&at.auto&&Uf(!1,!0),at.auto||(s>0?at.throttle=Ot(at.throttle+s*.42*n,0,1):s<0&&(at.throttle=Ot(at.throttle+s*.7*n,0,1)),at.brakeIn=cp(at.brakeIn,r?1:0,(r?2.6:4.5)*n)),at.horn=t.down("KeyH"),at.horn!==Am&&(ae.setHorn(at.horn),Am=at.horn),t.hit("KeyB")&&(at.bell=!at.bell,ae.setBell(at.bell)),t.hit("KeyL")&&(at.lampMode=(at.lampMode+1)%3,Wt.toast("Headlamp: "+["auto","on","off"][at.lampMode]),ae.click()),t.hit("KeyC")&&Uf(!at.auto,!0),t.hit("KeyV")&&(Math.abs(at.v)<.3?(at.dir=-at.dir,Wt.toast("Reverser: "+(at.dir>0?"forward":"reverse")),ae.click()):Wt.toast("Stop the train first","The reverser only moves at a standstill"))}function EM(n){n.hit("KeyT")&&(zt.mode==="walk"||zt.mode==="seat"||zt.mode==="chase")&&(zt.toggleChase(),Wt.hint("chase",zt.mode==="chase"?"Chase camera \xB7 drag to orbit \xB7 scroll to zoom \xB7 <kbd>T</kbd> to return":"")),n.hit("KeyM")&&(st.muted=!st.muted,ae.muted=st.muted,ae.setVolumes(ae.musicVol,ae.sfxVol),Wt.toast(st.muted?"Sound off":"Sound on")),n.hit("Escape")&&st.state}function TM(n){for(let t of zt.events)switch(t.type){case"jump":ae.jump();break;case"land":ae.land();break;case"sit":ae.click(),Wt.hint("sit","Enjoy the view \xB7 <kbd>E</kbd> to stand up");break;case"sitDriver":ae.click(),Wt.hint("driver","W/S or R/F throttle \xB7 X or Space brake \xB7 H whistle \xB7 B bell \xB7 L lamp \xB7 C autopilot \xB7 V reverse");break;case"stand":ae.click(),st.firstWalk&&(st.firstWalk=!1,Wt.hint("explore","Walk back through the carriages: coach, diner, lounge, observation deck. Sit down, grab a snack, change the music!"));break;case"food":{ae.pop();let e=["Hot soup","A warm pretzel","Cocoa with marshmallows","A jam sandwich","Mystery stew (extra mystery)"];Wt.toast("Yum! "+e[(st.time|0)%e.length],"The chef beams at you");break}case"jukebox":{let e=ae.nextMood();Wt.toast("Jukebox: "+e.name,e.desc+" \xB7 press E again for another mood"),ae.click();break}case"binoculars":st.zoomForced=!st.zoomForced,Wt.toast(st.zoomForced?"Binoculars up":"Binoculars down","Scroll or hold Z to zoom further"),ae.click();break;case"exit":st.wasAuto=at.auto,at.auto&&(at.auto=!1,Wt.setAutoLabel(!1)),ae.click(),Wt.hint("platform","Stretch your legs \xB7 collect the star on the platform \xB7 <kbd>E</kbd> by the door to climb back aboard"),Wt.toast(t.station.name+" Station","The train will wait for you");break;case"board":ae.click(),st.wasAuto&&(at.auto=!0,at.dwell=4,Wt.setAutoLabel(!0));break;case"toofar":bh<=0&&(Wt.toast("That\u2019s far enough","The train is the other way"),bh=4);break;default:break}}function AM(){for(let n of at.events)if(n.type==="stop"){st.stops++;let t=n.grade,e=["Overshot!","Close enough","Nice stop!","Perfect stop!"],i=Math.abs(n.error).toFixed(1);Wt.toast(e[t]+" \xB7 "+n.station.name,`${i} m ${n.error>0?"past":"short of"} the marker`),ae.on&&ae.chime(t),t===3&&st.stopsPerfect++,(!zt.inside||zt.driving)&&Wt.hint("stopped","Walk to a door and press <kbd>E</kbd> to step out onto the platform")}else n.type==="depart"&&(ae.on&&ae.ding(),Wt.toast("Departing "+n.station.name,"Next stop on the line\u2026"));at.events.length=0}function Eh(n,t=!1){let e=je,i=st.state==="play"||t,s=st.time;st.state==="title"&&(st.titleT+=n),st.state==="play"?(wM(n,e),EM(e),e.hit("KeyE")&&zt.prompt&&zt.prompt.act()):st.state==="title"&&(at.throttle=0,at.brakeIn=0),bh>0&&(bh-=n),(i||st.state==="title")&&(st.time+=n,at.update(n,st.time));let r=0;if(st.state==="play"){let g=zt.inside?Math.max(0,zt.carIndex):2;r=at.jointsPassed(g,vh,at.dist)}if(st.state==="play"&&(zt.update(n,e,{sensitivity:st.sens,zoomForced:st.zoomForced,baseFov:MM(),spaceIsBrake:zt.driving,time:st.time,joints:r,shake:at.squeal*.8+st.enclosure*.3,cabinSpeedMul:1}),TM(),st.zoomForced)){let g=at.cars[4];(zt.carIndex!==4||zt.mode!=="walk"||Math.abs(zt.u-(g.u0+g.L/2+7.4))>3.4)&&(st.zoomForced=!1)}wh(n);let o;st.state==="title"||st.state==="loading"?o=at.s-10:zt.mode==="outside"?(kn.nearest(zt.world.x,zt.world.z,Jr),o=Jr.s):zt.mode==="chase"?o=at.s-at.length*.5:o=at.s-zt.u,_M=o,kn.zoneWeights(o,ms);let a=0;if(kn.nearest(Re.position.x,Re.position.z,Jr),Jr.d<4.6&&Math.abs(Re.position.y-Jr.y)<9){let g=kn.tunnelInfo(Jr.s);g&&(a=g.m)}st.enclosure=rn(st.enclosure,a,7,n||.016);let c=zt.mode==="chase"&&st.state==="play"?at.cars[2].pos:Re.position;$i.update(n,Re,ms,st.enclosure,c,Rn),fi.setAtmosphere($i.state,st.enclosure);let l=(ya.viewChunks-.35)*_e;ti.fog.far>l&&(ti.fog.far=l,ti.fog.near=Math.min(ti.fog.near,l*.3)),Qi.updateEnvironment($i.time,$i.state,$i.state.sunDir),Qi.update(Re.position,st.state==="play"?4.5:8),at.lightAuto=$i.state.lamp>.34||st.enclosure>.35?1:0;let h=st.state==="play"&&zt.inside?1:0;st.interior=rn(st.interior,h,6,n||.016),at.setInterior(st.interior*(.62+.38*st.enclosure));let u=Im(),f=st.state!=="play"||zt.inside&&zt.carIndex<=1||zt.mode==="chase"||zt.mode==="outside",d=st.state==="play"&&zt.inside&&zt.carIndex===3;at.updateVisuals(n,st.time,{music:ae&&ae.on&&ae.mood!==4,accent:mn[u].accent,cabNear:f,mapNear:d});let m=null;if(st.state==="play"){let g=Cn.update(n,st.time,zt);for(let p of g)ae.star(p.n),p.n===1||p.n%10===0||p.n===Cn.total?Wt.toast("\u2605 "+p.n+" / "+Cn.total,p.n===Cn.total?"Every star found \u2014 you\u2019re a legend!":"Golden stars hide all along the line"):Ri("stars").animate([{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:260,easing:"ease-out"});m=_h.update(n,st.time,zt,ms,e.hit("KeyE")&&!zt.prompt),AM()}else _h.update(n,st.time,{x:99,u:99,inside:!1,mode:"walk",yaw:0,seat:null},ms,!1),at.events.length=0;let x=(st.state==="play"&&zt.mode==="chase",1);if(yh.update(st.time,Re.position,ms,st.px,x*(1-.9*st.enclosure)),ae.on&&st.state==="play"){let g=at.cars[0],p=Re.position.distanceTo(g.pos);if(at.chuffs!==Qr){let v=Math.min(3,at.chuffs-Qr);Qr=at.chuffs,v>0&&Math.abs(at.v)+at.throttle>.1&&ae.chuff(Ot((.35+.65*(.4+.6*at.throttle))/(1+p/45),.1,1))}if(r>0&&Math.abs(at.v)>1){let v=Math.min(3,r);for(let M=0;M<v;M++)ae.clack(Ot(Math.abs(at.v)/24,.2,1)*(zt.inside?1:.6))}zt.footstep&&ae.step(zt.mode==="outside"?"stone":"wood",1);let y=at.cars[4],b=zt.inside&&zt.carIndex===4&&zt.u-(y.u0+y.L/2)>4.9;ae.update(n,{speed:at.v,throttle:at.throttle,brake:at.brake,squeal:at.squeal,inside:zt.inside&&!b,enclosure:st.enclosure,playerU:p,weights:ms,deck:b})}if(Qr=at.chuffs,vh=at.dist,st.state==="play"){u!==Wt.lastBanner&&ms[u]>.55&&Wt.banner(u);let g=kn.nextStation(at.s),p=kn.delta(at.s,g.station.stopS),y=RM(),b=Math.abs(y)<40&&Math.abs(at.v)<.5;zt.driving&&g.dist<380&&Nf!==g.station.index&&at.v>4&&!at.auto&&(Nf=g.station.index,Wt.hint("st"+g.station.index,`${g.station.name} Station ahead \xB7 ease off and brake gently with <kbd>X</kbd> \xB7 stop at the marker on the platform`));let v={v:at.v,throttle:at.throttle,brake:at.brake,lamp:at.headlight.intensity>30,auto:at.auto,dir:at.dir,bell:at.bell,prompt:zt.prompt,next:g,dwell:at.dwell,atStation:b,stars:Cn.count,starsTotal:Cn.total,crosshair:zt.mode!=="chase"&&(je.locked||je.dragging),zoom:zt.zoomAmt||0,sHead:at.s,time:st.time,trainLength:at.length,bubble:null};m&&(Ai.copy(m.pos).project(Re),Ai.z<1&&Ai.z>-1&&Math.abs(Ai.x)<1.2&&Math.abs(Ai.y)<1.2&&(v.bubble={name:m.name,text:m.text,x:(Ai.x*.5+.5)*innerWidth,y:(-Ai.y*.5+.5)*innerHeight})),Wt.update(n,v)}}function Im(){let n=0,t=0;for(let e=0;e<8;e++)ms[e]>t&&(t=ms[e],n=e);return n}function RM(){let n=1e9;for(let t of kn.stations){let e=kn.delta(at.s,t.stopS);Math.abs(e)<Math.abs(n)&&(n=e)}return n}var lr=[],Df=0,cr=0,$r=0,_a=12;function Lm(n){requestAnimationFrame(Lm);let t=(n-ba)/1e3;ba=n,t>0||(t=.016);let e=t;t=Math.min(t,.05),st.fps=Kt(st.fps,1/Math.max(e,.001),.06),st.state==="play"||st.state==="title"?Eh(t):st.state==="pause"&&wh(0),je.endFrame(),st.state==="play"&&st.autoQuality&&CM(e),Dm()}function Dm(){let n=window.__camOverride;return n&&(Re.position.set(n.px,n.py,n.pz),Re.lookAt(n.lx,n.ly,n.lz),n.fov&&n.fov!==Re.fov&&(Re.fov=n.fov,Re.updateProjectionMatrix()),Re.updateMatrixWorld()),fi.enabled?fi.render(ti,Re,$i.time):(Rn.info.reset(),Rn.render(ti,Re)),Rn.info.render}function CM(n){if(n>.5||(Df+=n,_a-=n,lr.push(n),lr.length>90&&lr.shift(),Df<1))return;Df=0;let t=lr.reduce((e,i)=>e+i,0)/lr.length;t>1/31?(cr+=1,$r=0):t<1/52?($r+=1,cr=Math.max(0,cr-1)):(cr=Math.max(0,cr-1),$r=Math.max(0,$r-.5)),cr>=3&&st.level>0&&_a<=0?(jr(st.level-1),cr=0,_a=8,lr.length=0):$r>=12&&st.level<2&&_a<=0&&(jr(st.level+1),$r=0,_a=20,lr.length=0)}window.__game={get state(){return st.state},G:st,params:mh,get three(){return{renderer:Rn,scene:ti,camera:Re}},get sys(){return{track:kn,field:gh,sky:$i,world:Qi,train:at,player:zt,stars:Cn,passengers:_h,particles:yh,audio:ae,ui:Wt,input:je,post:fi}},start:(n="drive",t=0)=>Mh(n,t,!0),warp:n=>xh(n),setLevel:n=>jr(n),advance(n,t=1/30){let e=0;for(;e<n;)Eh(t),je.endFrame(),e+=t},key(n,t=!0){t?je.press(n):je.release(n)},tap(n){je.tap(n)},render(){return Dm()},info(){return{state:st.state,mode:zt.mode,s:at.s,v:at.v,throttle:at.throttle,brake:at.brake,auto:at.auto,u:zt.u,x:zt.x,car:zt.carIndex,prompt:zt.prompt&&zt.prompt.text,stars:Cn.count,zone:Im(),enclosure:st.enclosure,fps:st.fps,level:st.level,chunks:Qi.chunks.size,calls:Rn.info.render.calls,tris:Rn.info.render.triangles}}};yM().catch(n=>{console.error(n),Cm("Something derailed: "+(n&&n.message?n.message:n))});})();
