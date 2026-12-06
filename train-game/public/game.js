(()=>{var Ed=0,ru=1,Td=2;var qs=1,Ad=2,Pr=3,Es=0,Nn=1,Pn=2,Ys=0,Ir=1,ou=2,au=3,lu=4,Rd=5;var Zs=100,Cd=101,Pd=102,Id=103,Ld=104,Dd=200,Nd=201,Ud=202,Fd=203,cu=204,hu=205,Od=206,zd=207,Bd=208,kd=209,Hd=210,Gd=211,Vd=212,Wd=213,Xd=214,Ya=0,Za=1,Ja=2,yr=3,Ka=4,$a=5,Qa=6,ja=7,Dl=0,qd=1,Yd=2,ki=0,uu=1,fu=2,du=3,zo=4,pu=5,mu=6,gu=7;var xu=300,Js=301,Lr=302,Nl=303,Ul=304,tl=1e3,Oi=1001,el=1002,Rn=1003,Zd=1004;var Bo=1005;var Kn=1006,Fl=1007;var rs=1008;var oi=1009,_u=1010,yu=1011,Dr=1012,Ol=1013,Li=1014,vi=1015,Di=1016,zl=1017,Bl=1018,Ks=1020,bu=35902,vu=35899,Mu=1021,Su=1022,Ni=1023,ns=1026,os=1027,kl=1028,Hl=1029,Ts=1030,Gl=1031;var Vl=1033,ko=33776,Ho=33777,Go=33778,Vo=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Jl=37492,Kl=37496,$l=37488,Ql=37489,Wo=37490,jl=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,xc=36283,_c=36284,Xo=36285,yc=36286;var ao=2300,nl=2301,Xa=2302,qh=2303,Yh=2400,Zh=2401,Jh=2402;var Jd=3200;var bc=0,Kd=1,as="",Dn="srgb",lo="srgb-linear",co="linear",Ge="srgb";var qa=7680;var $d=519,Qd=512,jd=513,t0=514,wu=515,e0=516,n0=517,Eu=518,Tu=519,i0=35044,qo=35048;var Au="300 es",_i=2e3,br=2001;function Cm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Pm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function s0(){let n=ho("canvas");return n.style.display="block",n}var Hf={},vr=null;function Ru(...n){let t="THREE."+n.shift();vr?vr("log",t,...n):console.log(t,...n)}function r0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=r0(n);let t="THREE."+n.shift();if(vr)vr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function le(...n){n=r0(n);let t="THREE."+n.shift();if(vr)vr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function no(...n){let t=n.join(" ");t in Hf||(Hf[t]=!0,ie(...n))}function o0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var a0={[Ya]:Ya,[Ja]:Qa,[Ka]:Ka,[yr]:$a,[Za]:Za,[Qa]:Ja,[ja]:ja,[$a]:yr},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,io=Math.PI/180,ks=180/Math.PI;function $s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Cu(n,t){return(n%t+t)%t}function Im(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lm(n,t,e){return n!==t?(e-n)/(t-n):0}function so(n,t,e){return(1-e)*n+e*t}function Dm(n,t,e,i){return so(n,t,1-Math.exp(-e*i))}function Nm(n,t=1){return t-Math.abs(Cu(n,t*2)-t)}function Um(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Om(n,t){return n+Math.floor(Math.random()*(t-n+1))}function zm(n,t){return n+Math.random()*(t-n)}function Bm(n){return n*(.5-Math.random())}function km(n){n!==void 0&&(Gf=n);let t=Gf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hm(n){return n*io}function Gm(n){return n*ks}function Vm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*h,a*l);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Iu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function l0(n,t){if(t.constructor===Float32Array)return n;let e=Iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function c0(n,t){if(t.constructor===Float32Array)return n;let e=Iu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Lu={DEG2RAD:io,RAD2DEG:ks,generateUUID:$s,clamp:Se,euclideanModulo:Cu,mapLinear:Im,inverseLerp:Lm,lerp:so,damp:Dm,pingpong:Nm,smoothstep:Um,smootherstep:Fm,randInt:Om,randFloat:zm,randFloatSpread:Bm,seededRandom:km,degToRad:Hm,radToDeg:Gm,isPowerOfTwo:Vm,ceilPowerOfTwo:Wm,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Xm,normalize:c0,denormalize:l0},zu=class zu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var pt=zu,nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||c!==f||l!==d||h!==m){let g=c*f+l*d+h*m+u*x;g<0&&(f=-f,d=-d,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),v=Math.sin(y);p=Math.sin(p*y)/v,a=Math.sin(a*y)/v,c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+x*a}else{c=c*p+f*a,l=l*p+d*a,h=h*p+m*a,u=u*p+x*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bu=class Bu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mh.copy(this).projectOnVector(t),this.sub(Mh)}reflect(t){return this.sub(Mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bu.prototype.isVector3=!0;var L=Bu,Mh=new L,Vf=new nn,ku=class ku{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],v=s[4],b=s[7],S=s[2],w=s[5],_=s[8];return r[0]=o*x+a*y+c*S,r[3]=o*g+a*v+c*w,r[6]=o*p+a*b+c*_,r[1]=l*x+h*y+u*S,r[4]=l*g+h*v+u*w,r[7]=l*p+h*b+u*_,r[2]=f*x+d*y+m*S,r[5]=f*g+d*v+m*w,r[8]=f*p+d*b+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return no("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(t,e)),this}rotate(t){return no("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-t)),this}translate(t,e){return no("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;var ce=ku,Sh=new ce,Wf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xf=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){let n={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lo]:{primaries:t,whitePoint:i,transfer:co,toXYZ:Wf,fromXYZ:Xf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:i,transfer:Ge,toXYZ:Wf,fromXYZ:Xf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var Ie=qm();function es(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _r(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=ho("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(es(e[i]/255)*255):e[i]=es(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ym=0,Mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wh(s[o].image)):r.push(wh(s[o]))}else r=wh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Zm=0,Eh=new L,$n=class n extends zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Oi,s=Oi,r=Kn,o=rs,a=Ni,c=oi,l=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=$s(),this.name="",this.source=new Mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tl:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case el:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tl:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case el:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=xu;$n.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(d+1)/2,S=(p+1)/2,w=(h+f)/4,_=(u+x)/4,M=(m+g)/4;return v>b&&v>S?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=_/i):b>S?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=M/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var Qe=Hu,sl=class extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends sl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},uo=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ll=class Ll{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ll().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jm,t,Km)}lookAt(t,e,i){let s=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),ps.crossVectors(i,hi),ps.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),ps.crossVectors(i,hi)),ps.normalize(),_a.crossVectors(hi,ps),s[0]=ps.x,s[4]=_a.x,s[8]=hi.x,s[1]=ps.y,s[5]=_a.y,s[9]=hi.y,s[2]=ps.z,s[6]=_a.z,s[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],v=i[7],b=i[11],S=i[15],w=s[0],_=s[4],M=s[8],P=s[12],A=s[1],R=s[5],D=s[9],O=s[13],I=s[2],H=s[6],Y=s[10],k=s[14],B=s[3],V=s[7],K=s[11],tt=s[15];return r[0]=o*w+a*A+c*I+l*B,r[4]=o*_+a*R+c*H+l*V,r[8]=o*M+a*D+c*Y+l*K,r[12]=o*P+a*O+c*k+l*tt,r[1]=h*w+u*A+f*I+d*B,r[5]=h*_+u*R+f*H+d*V,r[9]=h*M+u*D+f*Y+d*K,r[13]=h*P+u*O+f*k+d*tt,r[2]=m*w+x*A+g*I+p*B,r[6]=m*_+x*R+g*H+p*V,r[10]=m*M+x*D+g*Y+p*K,r[14]=m*P+x*O+g*k+p*tt,r[3]=y*w+v*A+b*I+S*B,r[7]=y*_+v*R+b*H+S*V,r[11]=y*M+v*D+b*Y+S*K,r[15]=y*P+v*O+b*k+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15],y=c*d-l*f,v=a*d-l*u,b=a*f-c*u,S=o*d-l*h,w=o*f-c*h,_=o*u-a*h;return e*(x*y-g*v+p*b)-i*(m*y-g*S+p*w)+s*(m*v-x*S+p*_)-r*(m*b-x*w+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],y=e*a-i*o,v=e*c-s*o,b=e*l-r*o,S=i*c-s*a,w=i*l-r*a,_=s*l-r*c,M=h*x-u*m,P=h*g-f*m,A=h*p-d*m,R=u*g-f*x,D=u*p-d*x,O=f*p-d*g,I=y*O-v*D+b*R+S*A-w*P+_*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return t[0]=(a*O-c*D+l*R)*H,t[1]=(s*D-i*O-r*R)*H,t[2]=(x*_-g*w+p*S)*H,t[3]=(f*w-u*_-d*S)*H,t[4]=(c*A-o*O-l*P)*H,t[5]=(e*O-s*A+r*P)*H,t[6]=(g*b-m*_-p*v)*H,t[7]=(h*_-f*b+d*v)*H,t[8]=(o*D-a*A+l*M)*H,t[9]=(i*A-e*D-r*M)*H,t[10]=(m*w-x*b+p*y)*H,t[11]=(u*b-h*w-d*y)*H,t[12]=(a*P-o*R-c*M)*H,t[13]=(e*R-i*P+s*M)*H,t[14]=(x*v-m*S-g*y)*H,t[15]=(h*S-u*v+f*y)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=c*l,v=c*h,b=c*u,S=i.x,w=i.y,_=i.z;return s[0]=(1-(x+p))*S,s[1]=(d+b)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(f+p))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(m+v)*_,s[9]=(g-y)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),c=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ri.copy(this);let l=1/o,h=1/a,u=1/c;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=h,Ri.elements[5]*=h,Ri.elements[6]*=h,Ri.elements[8]*=u,Ri.elements[9]*=u,Ri.elements[10]*=u,e.setFromRotationMatrix(Ri),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=_i,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===_i)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===br)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=_i,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===_i)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===br)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ll.prototype.isMatrix4=!0;var $t=Ll,rr=new L,Ri=new $t,Jm=new L(0,0,0),Km=new L(1,1,1),ps=new L,_a=new L,hi=new L,qf=new $t,Yf=new nn,Qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$m=0,Zf=new L,or=new nn,Ki=new $t,ya=new L,Zr=new L,Qm=new L,jm=new nn,Jf=new L(1,0,0),Kf=new L(0,1,0),$f=new L(0,0,1),Qf={type:"added"},tg={type:"removed"},ar={type:"childadded",child:null},Th={type:"childremoved",child:null},hn=class n extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Qn,i=new nn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new ce}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Jf,t)}rotateY(t){return this.rotateOnAxis(Kf,t)}rotateZ(t){return this.rotateOnAxis($f,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jf,t)}translateY(t){return this.translateOnAxis(Kf,t)}translateZ(t){return this.translateOnAxis($f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ya.copy(t):ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Zr,ya,this.up):Ki.lookAt(ya,Zr,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Ki),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qf),ar.child=t,this.dispatchEvent(ar),ar.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qf),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new L(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fe=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},h0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},ba={h:0,s:0,l:0};function Ah(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=Cu(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ah(o,r,t+1/3),this.g=Ah(o,r,t),this.b=Ah(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let i=h0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Ie.workingToColorSpace(Hn.copy(this),t),Math.round(Se(Hn.r*255,0,255))*65536+Math.round(Se(Hn.g*255,0,255))*256+Math.round(Se(Hn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Hn.copy(this),e);let i=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Dn){Ie.workingToColorSpace(Hn.copy(this),t);let e=Hn.r,i=Hn.g,s=Hn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(ba);let i=so(ms.h,ba.h,e),s=so(ms.s,ba.s,e),r=so(ms.l,ba.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new ct;ct.NAMES=h0;var po=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ct(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mo=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ci=new L,$i=new L,Rh=new L,Qi=new L,lr=new L,cr=new L,jf=new L,Ch=new L,Ph=new L,Ih=new L,Lh=new Qe,Dh=new Qe,Nh=new Qe,ys=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ci.subVectors(t,e),s.cross(Ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ci.subVectors(s,e),$i.subVectors(i,e),Rh.subVectors(t,e);let o=Ci.dot(Ci),a=Ci.dot($i),c=Ci.dot(Rh),l=$i.dot($i),h=$i.dot(Rh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qi.x),c.addScaledVector(o,Qi.y),c.addScaledVector(a,Qi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Lh.setScalar(0),Dh.setScalar(0),Nh.setScalar(0),Lh.fromBufferAttribute(t,e),Dh.fromBufferAttribute(t,i),Nh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Lh,r.x),o.addScaledVector(Dh,r.y),o.addScaledVector(Nh,r.z),o}static isFrontFacing(t,e,i,s){return Ci.subVectors(i,e),$i.subVectors(t,e),Ci.cross($i).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Ci.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),cr.subVectors(r,i),Ch.subVectors(t,i);let c=lr.dot(Ch),l=cr.dot(Ch);if(c<=0&&l<=0)return e.copy(i);Ph.subVectors(t,s);let h=lr.dot(Ph),u=cr.dot(Ph);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(lr,o);Ih.subVectors(t,r);let d=lr.dot(Ih),m=cr.dot(Ih);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(cr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return jf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(jf,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(lr,o).addScaledVector(cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),Ma.subVectors(this.max,Jr),hr.subVectors(t.a,Jr),ur.subVectors(t.b,Jr),fr.subVectors(t.c,Jr),gs.subVectors(ur,hr),xs.subVectors(fr,ur),Us.subVectors(hr,fr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Us.z,Us.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Us.z,0,-Us.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Us.y,Us.x,0];return!Uh(e,hr,ur,fr,Ma)||(e=[1,0,0,0,1,0,0,0,1],!Uh(e,hr,ur,fr,Ma))?!1:(Sa.crossVectors(gs,xs),e=[Sa.x,Sa.y,Sa.z],Uh(e,hr,ur,fr,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new L,new L,new L,new L,new L,new L,new L,new L],Pi=new L,va=new yi,hr=new L,ur=new L,fr=new L,gs=new L,xs=new L,Us=new L,Jr=new L,Ma=new L,Sa=new L,Fs=new L;function Uh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fs.fromArray(n,r);let a=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),c=t.dot(Fs),l=e.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var _n=new L,wa=new pt,ng=0,Be=class extends zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ng++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=i0,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?Iu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):l0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):c0(t,this.array)}};var go=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xo=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},ig=new yi,Kr=new L,Fh=new L,di=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ig.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Fh)),this.expandByPoint(Kr.copy(t.center).sub(Fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sg=0,xi=new $t,Oh=new hn,dr=new L,ui=new yi,$r=new yi,An=new L,Je=class n extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cm(t)?xo:go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Oh.lookAt(t),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(ui.min,$r.min),ui.expandByPoint(An),An.addVectors(ui.max,$r.max),ui.expandByPoint(An)):(ui.expandByPoint($r.min),ui.expandByPoint($r.max))}ui.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)An.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(An));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)An.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(t,l),An.add(dr)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Be(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;let h=new L,u=new L,f=new L,d=new pt,m=new pt,x=new pt,g=new L,p=new L;function y(P,A,R){l[P]=l[A]=l[R]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,R),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let D=1/(m.x*x.y-x.x*m.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(D),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(D),a[P].add(g),a[A].add(g),a[R].add(g),c[P].add(p),c[A].add(p),c[R].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,A=v.length;P<A;++P){let R=v[P],D=R.start,O=R.count;for(let I=D,H=D+O;I<H;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new L,S=new L,w=new L,_=new L;function M(P){w.fromBufferAttribute(s,P),_.copy(w);let A=a[P];b.copy(A),b.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(_,A);let D=S.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,D)}for(let P=0,A=i.count;P<A;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new Be(f,h,u)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zh=new L,rg=new L,og=new ce,Ii=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=zh.subVectors(i,e).cross(rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||og.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ag=0,Bi=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Ir,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=hu,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new L,Bh=new L,Ea=new L,Ta=new L,wr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Bh.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(Bh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ea),a=Ta.dot(this.direction),c=-Ta.dot(Ea),l=Ta.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bh).addScaledVector(Ea,f),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,p=i.x-o.x,y=i.y-o.y,v=i.z-o.z,b=Math.abs(c),S=Math.abs(l),w=Math.abs(h),_,M,P,A,R,D,O,I,H,Y,k,B;if(b>=S&&b>=w?(P=c,D=u,H=m,B=p,c>=0?(_=l,M=h,A=f,R=d,O=x,I=g,Y=y,k=v):(_=h,M=l,A=d,R=f,O=g,I=x,Y=v,k=y)):S>=w?(P=l,D=f,H=x,B=y,l>=0?(_=h,M=c,A=d,R=u,O=g,I=m,Y=v,k=p):(_=c,M=h,A=u,R=d,O=m,I=g,Y=p,k=v)):(P=h,D=d,H=g,B=v,h>=0?(_=c,M=l,A=u,R=f,O=m,I=x,Y=p,k=y):(_=l,M=c,A=f,R=u,O=x,I=m,Y=y,k=p)),P===0)return null;let V=_/P,K=M/P,tt=1/P,yt=A-V*D,Ut=R-K*D,j=O-V*H,xt=I-K*H,kt=Y-V*B,te=k-K*B,Dt=kt*xt-te*j,ee=yt*te-Ut*kt,tn=j*Ut-xt*yt;if(s){if(Dt<0||ee<0||tn<0)return null}else if((Dt<0||ee<0||tn<0)&&(Dt>0||ee>0||tn>0))return null;let se=Dt+ee+tn;if(se===0)return null;let ve=tt*(Dt*D+ee*H+tn*B);return(se>0?ve<0:ve>0)?null:this.at(ve/se,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},td=new $t,Os=new wr,Aa=new di,ed=new L,Ra=new L,Ca=new L,Pa=new L,kh=new L,Ia=new L,nd=new L,La=new L,ue=class extends hn{constructor(t=new Je,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(kh.fromBufferAttribute(u,t),o?Ia.addScaledVector(kh,h):Ia.addScaledVector(kh.sub(e),h))}e.add(Ia)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Aa.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Aa,ed)===null||Os.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),Os.copy(t.ray).applyMatrix4(td),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,S=v;b<S;b+=3){let w=a.getX(b),_=a.getX(b+1),M=a.getX(b+2);s=Da(this,p,t,i,l,h,u,w,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);s=Da(this,o,t,i,l,h,u,y,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,S=v;b<S;b+=3){let w=b,_=b+1,M=b+2;s=Da(this,p,t,i,l,h,u,w,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,v=g+1,b=g+2;s=Da(this,o,t,i,l,h,u,y,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function lg(n,t,e,i,s,r,o,a){let c;if(t.side===Nn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Es,a),c===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(La);return l<e.near||l>e.far?null:{distance:l,point:La.clone(),object:n}}function Da(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ra),n.getVertexPosition(c,Ca),n.getVertexPosition(l,Pa);let h=lg(n,t,e,i,Ra,Ca,Pa,nd);if(h){let u=new L;ys.getBarycoord(nd,Ra,Ca,Pa,u),s&&(h.uv=ys.getInterpolatedAttribute(s,a,c,l,u,new pt)),r&&(h.uv1=ys.getInterpolatedAttribute(r,a,c,l,u,new pt)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};ys.getNormal(Ra,Ca,Pa,f.normal),h.face=f,h.barycoord=u}return h}var _o=class extends $n{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Rn,h=Rn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends Be{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new $t,id=new $t,Na=[],sd=new yi,cg=new $t,Qr=new ue,jr=new di,bi=class extends ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),sd.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pr),jr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),id.multiplyMatrices(i,pr),Qr.matrixWorld=id,Qr.raycast(t,Na);for(let o=0,a=Na.length;o<a;o++){let c=Na[o];c.instanceId=r,c.object=this,e.push(c)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _o(new Float32Array(s*this.count),s,this.count,kl,vi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new di,hg=new pt(.5,.5),Ua=new L,bs=class{constructor(t=new Ii,e=new Ii,i=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],v=r[13],b=r[14],S=r[15];if(s[0].setComponents(l-o,d-h,p-m,S-y).normalize(),s[1].setComponents(l+o,d+h,p+m,S+y).normalize(),s[2].setComponents(l+a,d+u,p+x,S+v).normalize(),s[3].setComponents(l-a,d-u,p-x,S-v).normalize(),i)s[4].setComponents(c,f,g,b).normalize(),s[5].setComponents(l-c,d-f,p-g,S-b).normalize();else if(s[4].setComponents(l-c,d-f,p-g,S-b).normalize(),e===_i)s[5].setComponents(l+c,d+f,p+g,S+b).normalize();else if(e===br)s[5].setComponents(c,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=hg.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new $t,ol=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Er=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},al=new L,ll=new L,od=new $t,to=new wr,Fa=new di,Hh=new L,ad=new L,cl=class extends hn{constructor(t=new Je,e=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)al.fromBufferAttribute(e,s-1),ll.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=al.distanceTo(ll);t.setAttribute("lineDistance",new ke(i,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;od.copy(s).invert(),to.copy(t.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),y=h.getX(x+1),v=Oa(this,t,to,c,p,y,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Oa(this,t,to,c,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Oa(this,t,to,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Oa(this,t,to,c,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oa(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(al.fromBufferAttribute(a,s),ll.fromBufferAttribute(a,r),e.distanceSqToSegment(al,ll,Hh,ad)>i)return;Hh.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Hh);if(!(l<t.near||l>t.far))return{distance:l,point:ad.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ld=new L,cd=new L,yo=class extends cl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),cd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(cd);t.setAttribute("lineDistance",new ke(i,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hl=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hd=new $t,Kh=new wr,za=new di,Ba=new L,Gs=class extends hn{constructor(t=new Je,e=new hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;hd.copy(s).invert(),Kh.copy(t.ray).applyMatrix4(hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Ba.fromBufferAttribute(u,g),ud(Ba,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Ba.fromBufferAttribute(u,m),ud(Ba,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ud(n,t,e,i,s,r,o){let a=Kh.distanceSqToPoint(n);if(a<e){let c=new L;Kh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var bo=class extends $n{constructor(t=[],e=Js,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vs=class extends $n{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends $n{constructor(t,e,i=Li,s,r,o,a=Rn,c=Rn,l,h=ns,u=1){if(h!==ns&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vo=class extends is{constructor(t,e=Li,i=Js,s,r,o=Rn,a=Rn,c,l=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mo=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class n extends Je{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function m(x,g,p,y,v,b,S,w,_,M,P){let A=b/_,R=S/M,D=b/2,O=S/2,I=w/2,H=_+1,Y=M+1,k=0,B=0,V=new L;for(let K=0;K<Y;K++){let tt=K*R-O;for(let yt=0;yt<H;yt++){let Ut=yt*A-D;V[x]=Ut*y,V[g]=tt*v,V[p]=I,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[p]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(yt/_),u.push(1-K/M),k+=1}}for(let K=0;K<M;K++)for(let tt=0;tt<_;tt++){let yt=f+tt+H*K,Ut=f+tt+H*(K+1),j=f+(tt+1)+H*(K+1),xt=f+(tt+1)+H*K;c.push(yt,Ut,xt),c.push(Ut,j,xt),B+=6}a.addGroup(d,B,P),d+=B,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var So=class n extends Je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},me=class n extends Je{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(d,2));function y(){let b=new L,S=new L,w=0,_=(e-t)/i;for(let M=0;M<=r;M++){let P=[],A=M/r,R=A*(e-t)+t;for(let D=0;D<=s;D++){let O=D/s,I=O*c+a,H=Math.sin(I),Y=Math.cos(I);S.x=R*H,S.y=-A*i+g,S.z=R*Y,u.push(S.x,S.y,S.z),b.set(H,_,Y).normalize(),f.push(b.x,b.y,b.z),d.push(O,1-A),P.push(m++)}x.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let A=x[P][M],R=x[P+1][M],D=x[P+1][M+1],O=x[P][M+1];(t>0||P!==0)&&(h.push(A,R,O),w+=3),(e>0||P!==r-1)&&(h.push(R,D,O),w+=3)}l.addGroup(p,w,0),p+=w}function v(b){let S=m,w=new pt,_=new L,M=0,P=b===!0?t:e,A=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),m++;let R=m;for(let D=0;D<=s;D++){let I=D/s*c+a,H=Math.cos(I),Y=Math.sin(I);_.x=P*Y,_.y=g*A,_.z=P*H,u.push(_.x,_.y,_.z),f.push(0,A,0),w.x=H*.5+.5,w.y=Y*.5*A+.5,d.push(w.x,w.y),m++}for(let D=0;D<s;D++){let O=S+D,I=R+D;b===!0?h.push(I,I+1,O):h.push(I+1,I,O),M+=3}l.addGroup(p,M,b===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},de=class n extends me{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ul=class n extends Je{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new L,b=new L,S=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],v),d(e[w+1],b),d(e[w+2],S),c(v,b,S,y)}function c(y,v,b,S){let w=S+1,_=[];for(let M=0;M<=w;M++){_[M]=[];let P=y.clone().lerp(b,M/w),A=v.clone().lerp(b,M/w),R=w-M;for(let D=0;D<=R;D++)D===0&&M===w?_[M][D]=P:_[M][D]=P.clone().lerp(A,D/R)}for(let M=0;M<w;M++)for(let P=0;P<2*(w-M)-1;P++){let A=Math.floor(P/2);P%2===0?(f(_[M][A+1]),f(_[M+1][A]),f(_[M][A])):(f(_[M][A+1]),f(_[M+1][A+1]),f(_[M+1][A]))}}function l(y){let v=new L;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new L;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(b,1-S)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],b=o[y+2],S=o[y+4],w=Math.max(v,b,S),_=Math.min(v,b,S);w>.9&&_<.1&&(v<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let b=y*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function m(){let y=new L,v=new L,b=new L,S=new L,w=new pt,_=new pt,M=new pt;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),v.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),w.set(o[A+0],o[A+1]),_.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),S.copy(y).add(v).add(b).divideScalar(3);let R=g(S);x(w,A+0,y,R),x(_,A+2,v,R),x(M,A+4,b,R)}}function x(y,v,b,S){S<0&&y.x===1&&(o[v]=y.x-1),b.x===0&&b.z===0&&(o[v]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new pt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,c=new $t;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Tr=class extends pi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends Tr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var fd=new L,dd=new L,Gh=new Du,Vh=new Du,Wh=new Du,dl=class extends pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(dd.subVectors(s[0],s[1]).add(s[0]),l=dd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Gh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Vh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Wh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Vh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Wh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Gh.calc(c),Vh.calc(c),Wh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function ug(n,t){let e=1-n;return e*e*t}function fg(n,t){return 2*(1-n)*n*t}function dg(n,t){return n*n*t}function ro(n,t,e,i){return ug(n,t)+fg(n,e)+dg(n,i)}function pg(n,t){let e=1-n;return e*e*e*t}function mg(n,t){let e=1-n;return 3*e*e*n*t}function gg(n,t){return 3*(1-n)*n*n*t}function xg(n,t){return n*n*n*t}function oo(n,t,e,i,s){return pg(n,t)+mg(n,e)+gg(n,i)+xg(n,s)}var wo=class extends pi{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends pi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eo=class extends pi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ml=class extends pi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends pi{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends pi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(pd(a,c.x,l.x,h.x,u.x),pd(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},$h=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:dl,CubicBezierCurve:wo,CubicBezierCurve3:pl,EllipseCurve:Tr,LineCurve:Eo,LineCurve3:ml,QuadraticBezierCurve:To,QuadraticBezierCurve3:gl,SplineCurve:Ao}),xl=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $h[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new $h[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ws=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Eo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new To(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new wo(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ao(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Tr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ss=class extends Ws{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ws().fromJSON(s))}return this}};function _g(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=u0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Sg(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,u=c;for(let f=e;f<s;f+=e){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ro(r,o,e,a,c,l,0),o}function u0(n,t,e,i,s){let r;if(s===Ng(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=md(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=md(o/i|0,n[o],n[o+1],r);return r&&Ar(r,r.next)&&(Po(r),r=r.next),r}function Xs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ar(e,e.next)||an(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ro(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Rg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?bg(n,i,s,r):yg(n)){t.push(c.i,n.i,l.i),Po(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=vg(Xs(n),t),Ro(n,t,e,i,s,r,2)):o===2&&Mg(n,t,e,i,s,r):Ro(Xs(n),t,e,i,s,r,1);break}}}function yg(n){let t=n.prev,e=n,i=n.next;if(an(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&eo(s,a,r,c,o,l,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(an(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=Qh(d,m,t,e,i),y=Qh(x,g,t,e,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=p&&b&&b.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&eo(a,h,c,u,l,f,v.x,v.y)&&an(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&eo(a,h,c,u,l,f,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&eo(a,h,c,u,l,f,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&eo(a,h,c,u,l,f,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ar(i,s)&&d0(i,e,e.next,s)&&Co(i,s)&&Co(s,i)&&(t.push(i.i,e.i,s.i),Po(e),Po(e.next),e=n=s),e=e.next}while(e!==n);return Xs(e)}function Mg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ig(o,a)){let c=p0(o,a);o=Xs(o,o.next),c=Xs(c,c.next),Ro(o,t,e,i,s,r,0),Ro(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Sg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=u0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Pg(l))}s.sort(wg);for(let r=0;r<s.length;r++)e=Eg(s[r],e);return e}function wg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Eg(n,t){let e=Tg(n,t);if(!e)return t;let i=p0(e,n);return Xs(i,i.next),Xs(e,e.next)}function Tg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ar(n,e))return e;do{if(Ar(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&f0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Co(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ag(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Ag(n,t){return an(n.prev,n,t.prev)<0&&an(t.next,n,n.next)<0}function Rg(n,t,e,i){let s=n;do s.z===0&&(s.z=Qh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cg(s)}function Cg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Qh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Pg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function f0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function eo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&f0(n,t,e,i,s,r,o,a)}function Ig(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Lg(n,t)&&(Co(n,t)&&Co(t,n)&&Dg(n,t)&&(an(n.prev,n,t.prev)||an(n,t.prev,t))||Ar(n,t)&&an(n.prev,n,n.next)>0&&an(t.prev,t,t.next)>0)}function an(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ar(n,t){return n.x===t.x&&n.y===t.y}function d0(n,t,e,i){let s=Ha(an(n,t,e)),r=Ha(an(n,t,i)),o=Ha(an(e,i,n)),a=Ha(an(e,i,t));return!!(s!==r&&o!==a||s===0&&ka(n,e,t)||r===0&&ka(n,i,t)||o===0&&ka(e,n,i)||a===0&&ka(e,t,i))}function ka(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ha(n){return n>0?1:n<0?-1:0}function Lg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&d0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Co(n,t){return an(n.prev,n,n.next)<0?an(n,t,n.next)>=0&&an(n,n.prev,t)>=0:an(n,t,n.prev)<0||an(n,n.next,t)<0}function Dg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function p0(n,t){let e=jh(n.i,n.x,n.y),i=jh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function md(n,t,e,i){let s=jh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ng(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var tu=class{static triangulate(t,e,i=2){return _g(t,e,i)}},Bs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];gd(t),xd(i,t);let o=t.length;e.forEach(gd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,xd(i,e[c]);let a=tu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function gd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var vs=class n extends Je{constructor(t=new ss([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ke(s,3)),this.setAttribute("uv",new ke(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ug,v,b=!1,S,w,_,M;if(p){v=p.getSpacedPoints(h),b=!0,f=!1;let ht=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ht),w=new L,_=new L,M=new L}f||(g=0,d=0,m=0,x=0);let P=a.extractPoints(l),A=P.shape,R=P.holes;if(!Bs.isClockWise(A)){A=A.reverse();for(let ht=0,St=R.length;ht<St;ht++){let bt=R[ht];Bs.isClockWise(bt)&&(R[ht]=bt.reverse())}}function O(ht){let bt=10000000000000001e-36,Bt=ht[0];for(let Pt=1;Pt<=ht.length;Pt++){let pe=Pt%ht.length,Yt=ht[pe],Te=Yt.x-Bt.x,Re=Yt.y-Bt.y,Ue=Te*Te+Re*Re,z=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Bt.x),Math.abs(Bt.y)),gn=bt*z*z;if(Ue<=gn){ht.splice(pe,1),Pt--;continue}Bt=Yt}}O(A),R.forEach(O);let I=R.length,H=A;for(let ht=0;ht<I;ht++){let St=R[ht];A=A.concat(St)}function Y(ht,St,bt){return St||le("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(St,bt)}let k=A.length;function B(ht,St,bt){let Bt,Pt,pe,Yt=ht.x-St.x,Te=ht.y-St.y,Re=bt.x-ht.x,Ue=bt.y-ht.y,z=Yt*Yt+Te*Te,gn=Yt*Ue-Te*Re;if(Math.abs(gn)>Number.EPSILON){let Me=Math.sqrt(z),Ye=Math.sqrt(Re*Re+Ue*Ue),At=St.x-Te/Me,cn=St.y+Yt/Me,ne=bt.x-Ue/Ye,he=bt.y+Re/Ye,C=((ne-At)*Ue-(he-cn)*Re)/(Yt*Ue-Te*Re);Bt=At+Yt*C-ht.x,Pt=cn+Te*C-ht.y;let E=Bt*Bt+Pt*Pt;if(E<=2)return new pt(Bt,Pt);pe=Math.sqrt(E/2)}else{let Me=!1;Yt>Number.EPSILON?Re>Number.EPSILON&&(Me=!0):Yt<-Number.EPSILON?Re<-Number.EPSILON&&(Me=!0):Math.sign(Te)===Math.sign(Ue)&&(Me=!0),Me?(Bt=-Te,Pt=Yt,pe=Math.sqrt(z)):(Bt=Yt,Pt=Te,pe=Math.sqrt(z/2))}return new pt(Bt/pe,Pt/pe)}let V=[];for(let ht=0,St=H.length,bt=St-1,Bt=ht+1;ht<St;ht++,bt++,Bt++)bt===St&&(bt=0),Bt===St&&(Bt=0),V[ht]=B(H[ht],H[bt],H[Bt]);let K=[],tt,yt=V.concat();for(let ht=0,St=I;ht<St;ht++){let bt=R[ht];tt=[];for(let Bt=0,Pt=bt.length,pe=Pt-1,Yt=Bt+1;Bt<Pt;Bt++,pe++,Yt++)pe===Pt&&(pe=0),Yt===Pt&&(Yt=0),tt[Bt]=B(bt[Bt],bt[pe],bt[Yt]);K.push(tt),yt=yt.concat(tt)}let Ut;if(g===0)Ut=Bs.triangulateShape(H,R);else{let ht=[],St=[];for(let bt=0;bt<g;bt++){let Bt=bt/g,Pt=d*Math.cos(Bt*Math.PI/2),pe=m*Math.sin(Bt*Math.PI/2)+x;for(let Yt=0,Te=H.length;Yt<Te;Yt++){let Re=Y(H[Yt],V[Yt],pe);ee(Re.x,Re.y,-Pt),Bt===0&&ht.push(Re)}for(let Yt=0,Te=I;Yt<Te;Yt++){let Re=R[Yt];tt=K[Yt];let Ue=[];for(let z=0,gn=Re.length;z<gn;z++){let Me=Y(Re[z],tt[z],pe);ee(Me.x,Me.y,-Pt),Bt===0&&Ue.push(Me)}Bt===0&&St.push(Ue)}}Ut=Bs.triangulateShape(ht,St)}let j=Ut.length,xt=m+x;for(let ht=0;ht<k;ht++){let St=f?Y(A[ht],yt[ht],xt):A[ht];b?(_.copy(S.normals[0]).multiplyScalar(St.x),w.copy(S.binormals[0]).multiplyScalar(St.y),M.copy(v[0]).add(_).add(w),ee(M.x,M.y,M.z)):ee(St.x,St.y,0)}for(let ht=1;ht<=h;ht++)for(let St=0;St<k;St++){let bt=f?Y(A[St],yt[St],xt):A[St];b?(_.copy(S.normals[ht]).multiplyScalar(bt.x),w.copy(S.binormals[ht]).multiplyScalar(bt.y),M.copy(v[ht]).add(_).add(w),ee(M.x,M.y,M.z)):ee(bt.x,bt.y,u/h*ht)}for(let ht=g-1;ht>=0;ht--){let St=ht/g,bt=d*Math.cos(St*Math.PI/2),Bt=m*Math.sin(St*Math.PI/2)+x;for(let Pt=0,pe=H.length;Pt<pe;Pt++){let Yt=Y(H[Pt],V[Pt],Bt);ee(Yt.x,Yt.y,u+bt)}for(let Pt=0,pe=R.length;Pt<pe;Pt++){let Yt=R[Pt];tt=K[Pt];for(let Te=0,Re=Yt.length;Te<Re;Te++){let Ue=Y(Yt[Te],tt[Te],Bt);b?ee(Ue.x,Ue.y+v[h-1].y,v[h-1].x+bt):ee(Ue.x,Ue.y,u+bt)}}}kt(),te();function kt(){let ht=s.length/3;if(f){let St=0,bt=k*St;for(let Bt=0;Bt<j;Bt++){let Pt=Ut[Bt];tn(Pt[2]+bt,Pt[1]+bt,Pt[0]+bt)}St=h+g*2,bt=k*St;for(let Bt=0;Bt<j;Bt++){let Pt=Ut[Bt];tn(Pt[0]+bt,Pt[1]+bt,Pt[2]+bt)}}else{for(let St=0;St<j;St++){let bt=Ut[St];tn(bt[2],bt[1],bt[0])}for(let St=0;St<j;St++){let bt=Ut[St];tn(bt[0]+k*h,bt[1]+k*h,bt[2]+k*h)}}i.addGroup(ht,s.length/3-ht,0)}function te(){let ht=s.length/3,St=0;Dt(H,St),St+=H.length;for(let bt=0,Bt=R.length;bt<Bt;bt++){let Pt=R[bt];Dt(Pt,St),St+=Pt.length}i.addGroup(ht,s.length/3-ht,1)}function Dt(ht,St){let bt=ht.length;for(;--bt>=0;){let Bt=bt,Pt=bt-1;Pt<0&&(Pt=ht.length-1);for(let pe=0,Yt=h+g*2;pe<Yt;pe++){let Te=k*pe,Re=k*(pe+1),Ue=St+Bt+Te,z=St+Pt+Te,gn=St+Pt+Re,Me=St+Bt+Re;se(Ue,z,gn,Me)}}}function ee(ht,St,bt){c.push(ht),c.push(St),c.push(bt)}function tn(ht,St,bt){ve(ht),ve(St),ve(bt);let Bt=s.length/3,Pt=y.generateTopUV(i,s,Bt-3,Bt-2,Bt-1);Ee(Pt[0]),Ee(Pt[1]),Ee(Pt[2])}function se(ht,St,bt,Bt){ve(ht),ve(St),ve(Bt),ve(St),ve(bt),ve(Bt);let Pt=s.length/3,pe=y.generateSideWallUV(i,s,Pt-6,Pt-3,Pt-2,Pt-1);Ee(pe[0]),Ee(pe[1]),Ee(pe[3]),Ee(pe[1]),Ee(pe[2]),Ee(pe[3])}function ve(ht){s.push(c[ht*3+0]),s.push(c[ht*3+1]),s.push(c[ht*3+2])}function Ee(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Fg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $h[s.type]().fromJSON(s)),new n(i,t.options)}},Ug={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-u),new pt(f,1-m),new pt(x,1-p)]:[new pt(a,1-c),new pt(h,1-u),new pt(d,1-m),new pt(g,1-p)]}};function Fg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ke=class n extends ul{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Vn=class n extends Je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<l;v++){let b=v*u-r;m.push(b,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let v=y+l*p,b=y+l*(p+1),S=y+1+l*(p+1),w=y+1+l*p;d.push(v,b,w),d.push(b,S,w)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var sn=class n extends Je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let y=[],v=p/i,b=o+v*a,S=t*Math.cos(b),w=Math.sqrt(t*t-S*S),_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let P=M/e,A=s+P*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(P+_,1-v),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let v=h[p][y+1],b=h[p][y],S=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(v,b,w),(p!==i-1||c<Math.PI)&&d.push(b,S,w)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jn=class n extends Je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new L,d=new L,m=new L;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let p=0;p<=s;p++){let y=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),l.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,v=(s+1)*(x-1)+g,b=(s+1)*x+g;c.push(p,y,b),c.push(y,v,b)}this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(_d(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Wn(n){let t={};for(let e=0;e<n.length;e++){let i=Qs(n[e]);for(let s in i)t[s]=i[s]}return t}function _d(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Og(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Nu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var vc={clone:Qs,merge:Wn},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qs(t.uniforms),this.uniformsGroups=Og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_l=class extends Cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fn=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ga(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ms=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends Ms{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zh:r=t,a=2*e-i;break;case Jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:o=t,c=2*i-e;break;case Jh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,b=d*g-d*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+y*o[l+S]+v*o[c+S]+b*o[u+S];return r}},Ml=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Sl=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends Ms{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),x=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*x+o[c+g]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let x=o[l+m],g=o[c+m],p=d*f+m*2,y=u[p],v=u[p+1],b=t*f+m*2,S=h[b],w=h[b+1],_=Hg(i,e,y,S,s);r[m]=m0(_,x,v,w,g)}return r}};function m0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function kg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Hg(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=m0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=kg(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mr(e,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mr(t.times,Array),values:mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ga(t.settings)&&(i.settings={inTangents:mr(t.settings.inTangents,Array),outTangents:mr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ga(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ga(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){le("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){le("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Pm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){le("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ga(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function bd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=nl;var Ss=class extends mi{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ao;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="color";var Tl=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};Tl.prototype.ValueTypeName="number";var Al=class extends Ms{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Io=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends mi{constructor(t,e,i){super(t,e,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=ao;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends mi{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},g0=new Cl,Pl=class{constructor(t){this.manager=t!==void 0?t:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lo=class extends Rr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xh=new $t,vd=new L,Md=new L,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(vd),Md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Va=new L,Wa=new nn,Fi=new L,No=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Va,Wa,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Va,Wa,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Wa,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new L,Sd=new pt,wd=new pt,Gn=class extends No{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,Sd,wd),e.subVectors(wd,Sd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},eu=class extends Do{constructor(){super(new Gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ks*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Uo=class extends Rr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Fo=class extends No{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nu=class extends Do{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends Rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gr=-90,xr=1,Cr=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(gr,xr,t,e);s.layers=this.layers,this.add(s);let r=new Gn(gr,xr,t,e);r.layers=this.layers,this.add(r);let o=new Gn(gr,xr,t,e);o.layers=this.layers,this.add(o);let a=new Gn(gr,xr,t,e);a.layers=this.layers,this.add(a);let c=new Gn(gr,xr,t,e);c.layers=this.layers,this.add(c);let l=new Gn(gr,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Il=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",Gg=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",Vg="[^"+Uu.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",Fu),Xg=/(WCOD+)?/.source.replace("WCOD",Vg),qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),Zg=new RegExp("^"+Wg+Xg+qg+Yg+"$"),Jg=["material","materials","bones","map"],iu=class{constructor(t,e,i){let s=i||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},en=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=Zg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;le("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=iu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pM=new Float32Array(1);var Gu=class Gu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var su=Gu;function Ou(n,t,e,i){let s=Kg(i);switch(e){case Mu:return n*t;case kl:return n*t/s.components*s.byteLength;case Hl:return n*t/s.components*s.byteLength;case Ts:return n*t*2/s.components*s.byteLength;case Gl:return n*t*2/s.components*s.byteLength;case Su:return n*t*3/s.components*s.byteLength;case Ni:return n*t*4/s.components*s.byteLength;case Vl:return n*t*4/s.components*s.byteLength;case ko:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case Zl:case Jl:case $l:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:case Wo:case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xo:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kg(n){switch(n){case oi:case _u:return{byteLength:1,components:1};case Dr:case yu:case Di:return{byteLength:2,components:1};case zl:case Bl:return{byteLength:2,components:4};case Li:case Ol:case vi:return{byteLength:4,components:1};case bu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function z0(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qg(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Kx=`uniform sampler2D dfgLUT;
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
}`,$x=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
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
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O1=`float getShadowMask() {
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
}`,z1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#ifdef USE_TRANSMISSION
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j1=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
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
}`,r_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,x_=`#define MATCAP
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
}`,__=`#define NORMAL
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
}`,y_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,E_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,C_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:jg,alphahash_pars_fragment:tx,alphamap_fragment:ex,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:sx,aomap_fragment:rx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:lx,begin_vertex:cx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:fx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:xx,color_fragment:_x,color_pars_fragment:yx,color_pars_vertex:bx,color_vertex:vx,common:Mx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:wx,displacementmap_vertex:Ex,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ax,colorspace_fragment:Rx,colorspace_pars_fragment:Cx,envmap_fragment:Px,envmap_common_pars_fragment:Ix,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Nx,fog_vertex:Ux,fog_pars_vertex:Fx,fog_fragment:Ox,fog_pars_fragment:zx,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:kx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Vx,lights_toon_fragment:Xx,lights_toon_pars_fragment:qx,lights_phong_fragment:Yx,lights_phong_pars_fragment:Zx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Kx,lights_fragment_begin:$x,lights_fragment_maps:Qx,lights_fragment_end:jx,lightprobes_pars_fragment:t1,logdepthbuf_fragment:e1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:o1,map_particle_fragment:a1,map_particle_pars_fragment:l1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:f1,morphnormal_vertex:d1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:x1,normal_pars_fragment:_1,normal_pars_vertex:y1,normal_vertex:b1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:E1,opaque_fragment:T1,packing:A1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:P1,dithering_pars_fragment:I1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:U1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:z1,skinning_pars_vertex:B1,skinning_vertex:k1,skinnormal_vertex:H1,specularmap_fragment:G1,specularmap_pars_fragment:V1,tonemapping_fragment:W1,tonemapping_pars_fragment:X1,transmission_fragment:q1,transmission_pars_fragment:Y1,uv_pars_fragment:Z1,uv_pars_vertex:J1,uv_vertex:K1,worldpos_vertex:$1,background_vert:Q1,background_frag:j1,backgroundCube_vert:t_,backgroundCube_frag:e_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distance_vert:o_,distance_frag:a_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:f_,meshbasic_frag:d_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:x_,meshnormal_vert:__,meshnormal_frag:y_,meshphong_vert:b_,meshphong_frag:v_,meshphysical_vert:M_,meshphysical_frag:S_,meshtoon_vert:w_,meshtoon_frag:E_,points_vert:T_,points_frag:A_,shadow_vert:R_,shadow_frag:C_,sprite_vert:P_,sprite_frag:I_},It={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Gi={basic:{uniforms:Wn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Wn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Wn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Wn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Wn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ct(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Wn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Wn([It.points,It.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Wn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Wn([It.common,It.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Wn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Wn([It.sprite,It.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Wn([It.common,It.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Wn([It.lights,It.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Gi.physical={uniforms:Wn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var Mc={r:0,b:0,g:0},L_=new $t,B0=new ce;B0.set(-1,0,0,0,1,0,0,0,1);function D_(n,t,e,i,s,r){let o=new ct(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let b=y.backgroundBlurriness>0;v=t.get(v,b)}return v}function m(y){let v=!1,b=d(y);b===null?g(o,a):b&&b.isColor&&(g(b,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,v){let b=d(v);b&&b.isCubeTexture?(l===void 0&&(l=new ue(new yn(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Qs(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(B0),l.material.toneMapped=Ie.getTransfer(b.colorSpace)!==Ge,(h!==b||u!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ue(new Vn(2,2),new Cn({name:"BackgroundMaterial",uniforms:Qs(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(b.colorSpace)!==Ge,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,v){y.getRGB(Mc,Nu(n)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,v,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:x,dispose:p}}function N_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,D,O,I,H){let Y=!1,k=u(R,I,O,D);r!==k&&(r=k,l(r.object)),Y=d(R,I,O,H),Y&&m(R,I,O,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(R,D,O,I),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,D,O,I){let H=I.wireframe===!0,Y=i[D.id];Y===void 0&&(Y={},i[D.id]=Y);let k=R.isInstancedMesh===!0?R.id:0,B=Y[k];B===void 0&&(B={},Y[k]=B);let V=B[O.id];V===void 0&&(V={},B[O.id]=V);let K=V[H];return K===void 0&&(K=f(c()),V[H]=K),K}function f(R){let D=[],O=[],I=[];for(let H=0;H<e;H++)D[H]=0,O[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:I,object:R,attributes:{},index:null}}function d(R,D,O,I){let H=r.attributes,Y=D.attributes,k=0,B=O.getAttributes();for(let V in B)if(B[V].location>=0){let tt=H[V],yt=Y[V];if(yt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(yt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(yt=R.instanceColor)),tt===void 0||tt.attribute!==yt||yt&&tt.data!==yt.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function m(R,D,O,I){let H={},Y=D.attributes,k=0,B=O.getAttributes();for(let V in B)if(B[V].location>=0){let tt=Y[V];tt===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor));let yt={};yt.attribute=tt,tt&&tt.data&&(yt.data=tt.data),H[V]=yt,k++}r.attributes=H,r.attributesNum=k,r.index=I}function x(){let R=r.newAttributes;for(let D=0,O=R.length;D<O;D++)R[D]=0}function g(R){p(R,0)}function p(R,D){let O=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;O[R]=1,I[R]===0&&(n.enableVertexAttribArray(R),I[R]=1),H[R]!==D&&(n.vertexAttribDivisor(R,D),H[R]=D)}function y(){let R=r.newAttributes,D=r.enabledAttributes;for(let O=0,I=D.length;O<I;O++)D[O]!==R[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function v(R,D,O,I,H,Y,k){k===!0?n.vertexAttribIPointer(R,D,O,H,Y):n.vertexAttribPointer(R,D,O,I,H,Y)}function b(R,D,O,I){x();let H=I.attributes,Y=O.getAttributes(),k=D.defaultAttributeValues;for(let B in Y){let V=Y[B];if(V.location>=0){let K=H[B];if(K===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(K=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(K=R.instanceColor)),K!==void 0){let tt=K.normalized,yt=K.itemSize,Ut=t.get(K);if(Ut===void 0)continue;let j=Ut.buffer,xt=Ut.type,kt=Ut.bytesPerElement,te=xt===n.INT||xt===n.UNSIGNED_INT||K.gpuType===Ol;if(K.isInterleavedBufferAttribute){let Dt=K.data,ee=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,tn=K.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)p(V.location+se,Dt.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let se=0;se<V.locationSize;se++)g(V.location+se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let se=0;se<V.locationSize;se++)v(V.location+se,yt/V.locationSize,xt,tt,ee*kt,(tn+yt/V.locationSize*se)*kt,te)}else{if(K.isInstancedBufferAttribute){for(let Dt=0;Dt<V.locationSize;Dt++)p(V.location+Dt,K.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Dt=0;Dt<V.locationSize;Dt++)g(V.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Dt=0;Dt<V.locationSize;Dt++)v(V.location+Dt,yt/V.locationSize,xt,tt,yt*kt,yt/V.locationSize*Dt*kt,te)}}else if(k!==void 0){let tt=k[B];if(tt!==void 0)switch(tt.length){case 2:n.vertexAttrib2fv(V.location,tt);break;case 3:n.vertexAttrib3fv(V.location,tt);break;case 4:n.vertexAttrib4fv(V.location,tt);break;default:n.vertexAttrib1fv(V.location,tt)}}}}y()}function S(){P();for(let R in i){let D=i[R];for(let O in D){let I=D[O];for(let H in I){let Y=I[H];for(let k in Y)h(Y[k].object),delete Y[k];delete I[H]}}delete i[R]}}function w(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let O in D){let I=D[O];for(let H in I){let Y=I[H];for(let k in Y)h(Y[k].object),delete Y[k];delete I[H]}}delete i[R.id]}function _(R){for(let D in i){let O=i[D];for(let I in O){let H=O[I];if(H[R.id]===void 0)continue;let Y=H[R.id];for(let k in Y)h(Y[k].object),delete Y[k];delete H[R.id]}}}function M(R){for(let D in i){let O=i[D],I=R.isInstancedMesh===!0?R.id:0,H=O[I];if(H!==void 0){for(let Y in H){let k=H[Y];for(let B in k)h(k[B].object),delete k[B];delete H[Y]}delete O[I],Object.keys(O).length===0&&delete i[D]}}}function P(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function U_(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function F_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ni&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==oi&&_!==vi&&!M&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(ie("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,maxSamples:S,samples:w}}function O_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ii,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,v=y*4,b=p.clippingState||null;c.value=b,b=h(m,f,v,d);for(let S=0;S!==v;++S)b[S]=e[S];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Jo=class extends fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Ys});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=Kn),new Cr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},x0=256,z_=3,B_=20,k0=256,H0=16,k_=3,H_=new L,G_=new ct,wc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new ue(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=H_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(G_));let g=new Cr(i,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=b0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(x0,Pu(t))}_fromTexture(t,e){t.mapping===Js||t.mapping===Lr?this._setSize(t.image.length===0?x0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_0(t,!1,!1),i=Math.log2(t)-z_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Js||t.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=b0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=W_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/H0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-k_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(k0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function _0(n,t,e){return new Jo(n,{minFilter:rs,generateMipmaps:t,type:Di,colorSpace:lo,depthBuffer:e})}function Ko(n,t,e){return new Cn({name:n,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Nn,blending:Ys,depthTest:!1,depthWrite:!1})}function V_(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${k0}u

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
	`)}function W_(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:H0}},`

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
	`)}function X_(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B_}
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
	`)}function y0(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function b0(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Nl||d===Ul)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Jo(m.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Nl||d===Ul,x=d===Js||d===Lr;if(m||x){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new wc(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new wc(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Nl?f.mapping=Js:d===Ul&&(f.mapping=Lr),f}function c(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Y_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&no("WebGLRenderer: "+i+" extension not supported."),s}}}function Z_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,v=g.count>=65535?xo:go,b=new v(Math.ceil(y/3)*6,1),S=b.array;if(x!==null){let _=x.array;p=x.version;for(let M=0,P=0;M<y;M+=3){let A=_[M+0],R=_[M+1],D=_[M+2];S[P++]=A,S[P++]=R,S[P++]=R,S[P++]=D,S[P++]=D,S[P++]=A}}else{p=g.version;for(let _=0,M=0;_<y;_+=3){let P=_+0,A=_+1,R=_+2;S[M++]=P,S[M++]=A,S[M++]=A,S[M++]=R,S[M++]=R,S[M++]=P}}b.version=p;let w=r.get(m);w&&t.remove(w),r.set(m,b)}function f(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function J_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function K_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:le("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $_(n,t,e){let i=new WeakMap,s=new Qe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let P=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let b=a.attributes.position.count*v,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*S*4*u),_=new uo(w,b,S,u);_.type=vi,_.needsUpdate=!0;let M=v*4;for(let A=0;A<u;A++){let R=g[A],D=p[A],O=y[A],I=b*S*4*A;for(let H=0;H<R.count;H++){let Y=H*M;d===!0&&(s.fromBufferAttribute(R,H),w[I+Y+0]=s.x,w[I+Y+1]=s.y,w[I+Y+2]=s.z,w[I+Y+3]=0),m===!0&&(s.fromBufferAttribute(D,H),w[I+Y+4]=s.x,w[I+Y+5]=s.y,w[I+Y+6]=s.z,w[I+Y+7]=0),x===!0&&(s.fromBufferAttribute(O,H),w[I+Y+8]=s.x,w[I+Y+9]=s.y,w[I+Y+10]=s.z,w[I+Y+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:_,size:new pt(b,S)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Q_(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var j_={[uu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[zo]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function ty(n,t,e,i,s,r){let o=new fi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Je;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new _l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ue(h,u),d=new Fo(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,y=null,v=[],b=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),c!==null&&c.setSize(S,w);for(let _=0;_<v.length;_++){let M=v[_];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){v=S,b=v.length>0&&v[0].isRenderPass===!0;let w=o.width,_=o.height;v.length>0&&a===null&&(a=new fi(w,_,{type:Di,depthBuffer:!1,stencilBuffer:!1}),c=new fi(w,_,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&v.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new is(w,_),r===!0&&(l.format=os,l.type=Ks)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<v.length;P++){let A=v[P];A.setSize&&A.setSize(w,_),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,w){if(g||S.toneMapping===ki&&v.length===0)return!1;if(y=w,w!==null){let _=w.width,M=w.height;(o.width!==_||o.height!==M)&&this.setSize(_,M)}return b===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=ki,!0},this.hasRenderPass=function(){return b},this.end=function(S,w){S.toneMapping=p,g=!0;let _=o,M=a;for(let P=0;P<v.length;P++){let A=v[P];A.enabled!==!1&&(A.render(S,M,_,w),A.needsSwap!==!1&&(_=M,M=M===a?c:a))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,u.defines={},Ie.getTransfer(m)===Ge&&(u.defines.SRGB_TRANSFER="");let P=j_[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(y),S.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var G0=new $n,V0=new is(1,1),W0=new vo(1),X0=new uo,q0=new rl,Y0=new bo,v0=[],M0=[],S0=new Float32Array(16),w0=new Float32Array(9),E0=new Float32Array(4);function Ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Tc(n,t){let e=M0[t];e===void 0&&(e=new Int32Array(t),M0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;E0.set(i),n.uniformMatrix2fv(this.addr,!1,E0),Sn(e,i)}}function oy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;w0.set(i),n.uniformMatrix3fv(this.addr,!1,w0),Sn(e,i)}}function ay(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,i))return;S0.set(i),n.uniformMatrix4fv(this.addr,!1,S0),Sn(e,i)}}function ly(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function fy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function Ac(n){return n.version===0&&(n.compareFunction=Tu,n.needsUpdate=!0),n}function gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ac(V0):r=G0,e.setTexture2D(t||r,s)}function xy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||q0,s)}function _y(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ac(W0):r=Y0,e.setTextureCube(t||r,s)}function yy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||X0,s)}function by(n){switch(n){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return oy;case 35676:return ay;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return yy}}function vy(n,t){n.uniform1fv(this.addr,t)}function My(n,t){let e=Ur(t,this.size,2);n.uniform2fv(this.addr,e)}function Sy(n,t){let e=Ur(t,this.size,3);n.uniform3fv(this.addr,e)}function wy(n,t){let e=Ur(t,this.size,4);n.uniform4fv(this.addr,e)}function Ey(n,t){let e=Ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ty(n,t){let e=Ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ay(n,t){let e=Ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ry(n,t){n.uniform1iv(this.addr,t)}function Cy(n,t){n.uniform2iv(this.addr,t)}function Py(n,t){n.uniform3iv(this.addr,t)}function Iy(n,t){n.uniform4iv(this.addr,t)}function Ly(n,t){n.uniform1uiv(this.addr,t)}function Dy(n,t){n.uniform2uiv(this.addr,t)}function Ny(n,t){n.uniform3uiv(this.addr,t)}function Uy(n,t){n.uniform4uiv(this.addr,t)}function Fy(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ac(V0):o=G0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Oy(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||q0,r[o])}function zy(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ac(W0):o=Y0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function By(n,t,e){let i=this.cache,s=t.length,r=Tc(e,s);Mn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||X0,r[o])}function ky(n){switch(n){case 5126:return vy;case 35664:return My;case 35665:return Sy;case 35666:return wy;case 35674:return Ey;case 35675:return Ty;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Ly;case 36294:return Dy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return By}}var Xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=by(e.type)}},qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ky(e.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function T0(n,t){n.seq.push(t),n.map[t.id]=t}function Hy(n,t,e){let i=n.name,s=i.length;for(Vu.lastIndex=0;;){let r=Vu.exec(i),o=Vu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){T0(e,l===void 0?new Xu(a,n,t):new qu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Yu(a),T0(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Hy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function A0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gy=37297,Vy=0;function Wy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var R0=new ce;function Xy(n){Ie._getMatrix(R0,Ie.workingColorSpace,n);let t=`mat3( ${R0.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case co:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function C0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wy(n.getShaderSource(t),a)}else return r}function qy(n,t){let e=Xy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yy={[uu]:"Linear",[fu]:"Reinhard",[du]:"Cineon",[zo]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function Zy(n,t){let e=Yy[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new L;function Jy(){Ie.getLuminanceCoefficients(Sc);let n=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function $y(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Qy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Zo(n){return n!==""}function P0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function I0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(jy,tb)}function tb(n,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zu(e)}var eb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(n){return n.replace(eb,nb)}function nb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function D0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var ib={[qs]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function sb(n){return ib[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rb={[Lr]:"ENVMAP_MODE_REFRACTION"};function ob(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ab={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function lb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ab[n.combine]||"ENVMAP_BLENDING_NONE"}function cb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=sb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ob(e),u=lb(e),f=Ky(e),d=$y(r),m=s.createProgram(),x,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Zo).join(`
`),g.length>0&&(g+=`
`)):(x=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),g=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?be.tonemapping_pars_fragment:"",e.toneMapping!==ki?Zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),Jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zo).join(`
`)),o=Zu(o),o=P0(o,e),o=I0(o,e),a=Zu(a),a=P0(a,e),a=I0(a,e),o=L0(o),a=L0(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+x+o,v=p+g+a,b=A0(s,s.VERTEX_SHADER,y),S=A0(s,s.FRAGMENT_SHADER,v);s.attachShader(m,b),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",D=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(S)||"",I=R.trim(),H=D.trim(),Y=O.trim(),k=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,S);else{let V=C0(s,b,"vertex"),K=C0(s,S,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+V+`
`+K)}else I!==""?ie("WebGLProgram: Program Info Log:",I):(H===""||Y==="")&&(B=!1);B&&(A.diagnostics={runnable:k,programLog:I,vertexShader:{log:H,prefix:x},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(b),s.deleteShader(S),_=new Nr(s,m),M=Qy(s,m)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Gy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var hb=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ku(t),e.set(t,i)),i}},Ku=class{constructor(t){this.id=hb++,this.code=t,this.usedTimes=0}};function ub(n){return n===Ts||n===Wo||n===Xo}function fb(n,t,e,i,s,r){let o=new fo,a=new Ju,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,M,P,A,R,D){let O=A.fog,I=R.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||H,Y),B=f[_.type],V=i.precision;_.precision!==null&&(V=i.getMaxPrecision(_.precision),V!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let K=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,tt=K!==void 0?K.length:0,yt=0;I.morphAttributes.position!==void 0&&(yt=1),I.morphAttributes.normal!==void 0&&(yt=2),I.morphAttributes.color!==void 0&&(yt=3);let Ut,j,xt,kt;if(B){let Nt=Gi[B];Ut=Nt.vertexShader,j=Nt.fragmentShader}else{Ut=_.vertexShader,j=_.fragmentShader;let Nt=a.getVertexShaderStage(_),We=a.getFragmentShaderStage(_);a.update(_,Nt,We),xt=Nt.id,kt=We.id}let te=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),ee=R.isInstancedMesh===!0,tn=R.isBatchedMesh===!0,se=!!_.map,ve=!!_.matcap,Ee=!!k,ht=Ee&&k.isPMREMTexture===!0,St=!!_.aoMap,bt=!!_.lightMap,Bt=!!_.bumpMap&&_.wireframe===!1,Pt=!!_.normalMap,pe=!!_.displacementMap,Yt=!!_.emissiveMap,Te=!!_.metalnessMap,Re=!!_.roughnessMap,Ue=_.anisotropy>0,z=_.clearcoat>0,gn=_.diffuseRoughness>0,Me=_.dispersion>0,Ye=_.retroreflectivity>0,At=_.iridescence>0,cn=_.sheen>0,ne=_.transmission>0,he=Ue&&!!_.anisotropyMap,C=z&&!!_.clearcoatMap,E=z&&!!_.clearcoatNormalMap,q=z&&!!_.clearcoatRoughnessMap,mt=gn&&!!_.diffuseRoughnessMap,lt=At&&!!_.iridescenceMap,vt=At&&!!_.iridescenceThicknessMap,Rt=cn&&!!_.sheenColorMap,nt=cn&&!!_.sheenRoughnessMap,it=!!_.specularMap,wt=!!_.specularColorMap,U=!!_.specularIntensityMap,at=ne&&!!_.transmissionMap,et=ne&&!!_.thicknessMap,Et=!!_.gradientMap,_t=!!_.alphaMap,Mt=_.alphaTest>0,Zt=!!_.alphaHash,ye=!!_.extensions,gt=ki;_.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(gt=n.toneMapping);let jt=ht?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,xe={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:j,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:kt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:tn,batchingColor:tn&&R._colorsTexture!==null,instancing:ee,instancingColor:ee&&R.instanceColor!==null,instancingMorph:ee&&R.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:se,matcap:ve,envMap:Ee,envMapMode:Ee&&k.mapping,envMapPMREM:ht,envMapMaxLod:ht?jt.length-1:null,envMapSize:ht?jt[0].width:null,aoMap:St,lightMap:bt,bumpMap:Bt,normalMap:Pt,displacementMap:pe,emissiveMap:Yt,normalMapObjectSpace:Pt&&_.normalMapType===Kd,normalMapTangentSpace:Pt&&_.normalMapType===bc,packedNormalMap:Pt&&_.normalMapType===bc&&ub(_.normalMap.format),metalnessMap:Te,roughnessMap:Re,anisotropy:Ue,anisotropyMap:he,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:gn,diffuseRoughnessMap:mt,dispersion:Me,retroreflection:Ye,iridescence:At,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:cn,sheenColorMap:Rt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:wt,specularIntensityMap:U,transmission:ne,transmissionMap:at,thicknessMap:et,gradientMap:Et,opaque:_.transparent===!1&&_.blending===Ir&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Mt,alphaHash:Zt,combine:_.combine,mapUv:se&&d(_.map.channel),aoMapUv:St&&d(_.aoMap.channel),lightMapUv:bt&&d(_.lightMap.channel),bumpMapUv:Bt&&d(_.bumpMap.channel),normalMapUv:Pt&&d(_.normalMap.channel),displacementMapUv:pe&&d(_.displacementMap.channel),emissiveMapUv:Yt&&d(_.emissiveMap.channel),metalnessMapUv:Te&&d(_.metalnessMap.channel),roughnessMapUv:Re&&d(_.roughnessMap.channel),anisotropyMapUv:he&&d(_.anisotropyMap.channel),clearcoatMapUv:C&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(_.sheenRoughnessMap.channel),specularMapUv:it&&d(_.specularMap.channel),specularColorMapUv:wt&&d(_.specularColorMap.channel),specularIntensityMapUv:U&&d(_.specularIntensityMap.channel),transmissionMapUv:at&&d(_.transmissionMap.channel),thicknessMapUv:et&&d(_.thicknessMap.channel),alphaMapUv:_t&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pt||Ue),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(se||_t),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:yt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:se&&_.map.isVideoTexture===!0&&Ie.getTransfer(_.map.colorSpace)===Ge,decodeVideoTextureEmissive:Yt&&_.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(_.emissiveMap.colorSpace)===Ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ye&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&_.extensions.multiDraw===!0||tn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(M,_),p(M,_),M.push(n.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function p(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let M=f[_.type],P;if(M){let A=Gi[M];P=vc.clone(A.uniforms)}else P=_.uniforms;return P}function v(_,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new cb(n,M,_,s),l.push(P),h.set(M,P)),P}function b(_){if(--_.usedTimes===0){let M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:w}}function db(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function pb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function N0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function U0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,g,p){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:p},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=p),t++,y}function c(f,d,m,x,g,p,y){y.reversedDepth===!0&&(g=-g);let v=a(f,d,m,x,g,p);m.transmission>0?i.push(v):m.transparent===!0?s.push(v):e.push(v)}function l(f,d,m,x,g,p){let y=a(f,d,m,x,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||pb),i.length>1&&i.sort(d||N0),s.length>1&&s.sort(d||N0)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function mb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new U0,n.set(i,[o])):s>=r.length?(o=new U0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function gb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ct};break;case"SpotLight":e={position:new L,direction:new L,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function xb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var _b=0;function yb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bb(n){let t=new gb,e=xb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new $t,o=new $t;function a(l){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,v=0,b=0,S=0,w=0,_=0,M=0,P=0,A=0;l.sort(yb);for(let D=0,O=l.length;D<O;D++){let I=l[D],H=I.color,Y=I.intensity,k=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ts?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*Y,u+=H.g*Y,f+=H.b*Y;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],Y);A++}else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=tt,i.sunShadowMap[m]=B;let yt=K.getViewportCount();for(let Ut=0;Ut<yt;Ut++)i.sunShadowMatrix[x+Ut]=K.getMatrix(Ut),i.sunShadowCascade[x+Ut]=K._cascadeData[Ut];x+=yt,m++}i.sun[d]=V,d++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=I.shadow.matrix,S++}i.directional[g]=V,g++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(H).multiplyScalar(Y),V.distance=k,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[y]=V;let K=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,K.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=K.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=B,_++}y++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(H).multiplyScalar(Y),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=V,v++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let K=I.shadow,tt=e.get(I);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=I.shadow.matrix,w++}i.point[p]=V,p++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(Y),V.groundColor.copy(I.groundColor).multiplyScalar(Y),i.hemi[b]=V,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==v||R.hemiLength!==b||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==_||R.numSpotMaps!==M||R.numLightProbes!==A)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=v,i.point.length=p,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,R.sunLength=d,R.directionalLength=g,R.pointLength=p,R.spotLength=y,R.rectAreaLength=v,R.hemiLength=b,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=_,R.numSpotMaps=M,R.numLightProbes=A,i.version=_b++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let b=l[y];if(b.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(b.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function F0(n){let t=new bb(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function vb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new F0(n),t.set(s,[a])):r>=o.length?(a=new F0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Mb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sb=`uniform sampler2D shadow_pass;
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
}`,wb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Eb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],O0=new $t,Yo=new L,Wu=new L;function Tb(n,t,e){let i=new bs,s=new pt,r=new pt,o=new Qe,a=new yl,c=new bl,l={},h=e.maxTextureSize,u={[Es]:Nn,[Nn]:Es,[Pn]:Pn},f=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Mb,fragmentShader:Sb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Je;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let p=this.type;this.render=function(w,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ad&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ys),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=p!==this.type;O&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=w.length;I<H;I++){let Y=w[I],k=Y.shadow;if(k===void 0){ie("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let B=k.getFrameExtents();s.multiply(B),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,k.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Pr){if(Y.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new fi(s.x,s.y,{format:Ts,type:Di,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new is(s.x,s.y,vi),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=ns,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rn,k.map.depthTexture.magFilter=Rn}else Y.isPointLight?(k.map=new Jo(s.x),k.map.depthTexture=new vo(s.x,Li)):(k.map=new fi(s.x,s.y),k.map.depthTexture=new is(s.x,s.y,Li)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=ns,this.type===qs?(k.map.depthTexture.compareFunction=V?Eu:wu,k.map.depthTexture.minFilter=Kn,k.map.depthTexture.magFilter=Kn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rn,k.map.depthTexture.magFilter=Rn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,M);let tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let yt=0;yt<K;yt++){let Ut=k.getCamera(yt);if(Y.isPointLight){let j=k.camera,xt=k.matrix,kt=Y.distance||j.far;kt!==j.far&&(j.far=kt,j.updateProjectionMatrix()),Yo.setFromMatrixPosition(Y.matrixWorld),j.position.copy(Yo),Wu.copy(j.position),Wu.add(wb[yt]),j.up.copy(Eb[yt]),j.lookAt(Wu),j.updateMatrixWorld(),xt.makeTranslation(-Yo.x,-Yo.y,-Yo.z),O0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(O0,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(k.map),n.clear());let j=k.getViewport(yt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),D.viewport(o)}i=k.getFrustum(yt),b(_,M,Ut,Y,tt,this.type)}k.isPointLightShadow!==!0&&this.type===Pr&&y(k,M),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(P,A,R)};function y(w,_){let M=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new fi(s.x,s.y,{format:Ts,type:Di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,M,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,M,d,x,null)}function v(w,_,M,P){let A=null,R=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)A=R;else if(A=M.isPointLight===!0?c:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let D=A.uuid,O=_.uuid,I=l[D];I===void 0&&(I={},l[D]=I);let H=I[O];H===void 0&&(H=A.clone(),I[O]=H,_.addEventListener("dispose",S)),A=H}if(A.visible=_.visible,A.wireframe=_.wireframe,P===Pr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=M}return A}function b(w,_,M,P,A,R){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&R===Pr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=t.update(w),H=w.material;if(Array.isArray(H)){let Y=I.groups;for(let k=0,B=Y.length;k<B;k++){let V=Y[k],K=H[V.materialIndex];if(K&&K.visible){let tt=v(w,K,P,R);w.onBeforeShadow(n,w,_,M,I,tt,V),n.renderBufferDirect(M,null,I,tt,w,V),w.onAfterShadow(n,w,_,M,I,tt,V)}}}else if(H.visible){let Y=v(w,H,P,R);w.onBeforeShadow(n,w,_,M,I,Y,null),n.renderBufferDirect(M,null,I,Y,w,null),w.onAfterShadow(n,w,_,M,I,Y,null)}}let O=w.children;for(let I=0,H=O.length;I<H;I++)b(O[I],_,M,P,A,R)}function S(w){w.target.removeEventListener("dispose",S);for(let M in l){let P=l[M],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Ab(n,t){function e(){let U=!1,at=new Qe,et=null,Et=new Qe(0,0,0,0);return{setMask:function(_t){et!==_t&&!U&&(n.colorMask(_t,_t,_t,_t),et=_t)},setLocked:function(_t){U=_t},setClear:function(_t,Mt,Zt,ye,gt){gt===!0&&(_t*=ye,Mt*=ye,Zt*=ye),at.set(_t,Mt,Zt,ye),Et.equals(at)===!1&&(n.clearColor(_t,Mt,Zt,ye),Et.copy(at))},reset:function(){U=!1,et=null,Et.set(-1,0,0,0)}}}function i(){let U=!1,at=!1,et=null,Et=null,_t=null;return{setReversed:function(Mt){if(at!==Mt){let Zt=t.get("EXT_clip_control");Mt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),at=Mt;let ye=_t;_t=null,this.setClear(ye)}},getReversed:function(){return at},setTest:function(Mt){Mt?Dt(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(Mt){et!==Mt&&!U&&(n.depthMask(Mt),et=Mt)},setFunc:function(Mt){if(at&&(Mt=a0[Mt]),Et!==Mt){switch(Mt){case Ya:n.depthFunc(n.NEVER);break;case Za:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=Mt}},setLocked:function(Mt){U=Mt},setClear:function(Mt){_t!==Mt&&(_t=Mt,at&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){U=!1,et=null,Et=null,_t=null,at=!1}}}function s(){let U=!1,at=null,et=null,Et=null,_t=null,Mt=null,Zt=null,ye=null,gt=null;return{setTest:function(jt){U||(jt?Dt(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(jt){at!==jt&&!U&&(n.stencilMask(jt),at=jt)},setFunc:function(jt,xe,Nt){(et!==jt||Et!==xe||_t!==Nt)&&(n.stencilFunc(jt,xe,Nt),et=jt,Et=xe,_t=Nt)},setOp:function(jt,xe,Nt){(Mt!==jt||Zt!==xe||ye!==Nt)&&(n.stencilOp(jt,xe,Nt),Mt=jt,Zt=xe,ye=Nt)},setLocked:function(jt){U=jt},setClear:function(jt){gt!==jt&&(n.clearStencil(jt),gt=jt)},reset:function(){U=!1,at=null,et=null,Et=null,_t=null,Mt=null,Zt=null,ye=null,gt=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,v=null,b=null,S=null,w=null,_=null,M=new ct(0,0,0),P=0,A=!1,R=null,D=null,O=null,I=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=B>=2);let K=null,tt={},yt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),j=new Qe().fromArray(yt),xt=new Qe().fromArray(Ut);function kt(U,at,et,Et){let _t=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(U,Mt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<et;Zt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(at+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Mt}let te={};te[n.TEXTURE_2D]=kt(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Dt(n.DEPTH_TEST),o.setFunc(yr),Bt(!1),Pt(ru),Dt(n.CULL_FACE),St(Ys);function Dt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function ee(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function tn(U,at){return f[U]!==at?(n.bindFramebuffer(U,at),f[U]=at,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=at),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=at),!0):!1}function se(U,at){let et=m,Et=!1;if(U){et=d.get(at),et===void 0&&(et=[],d.set(at,et));let _t=U.textures;if(et.length!==_t.length||et[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Zt=_t.length;Mt<Zt;Mt++)et[Mt]=n.COLOR_ATTACHMENT0+Mt;et.length=_t.length,Et=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,Et=!0);Et&&n.drawBuffers(et)}function ve(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let Ee={[Zs]:n.FUNC_ADD,[Cd]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};Ee[Id]=n.MIN,Ee[Ld]=n.MAX;let ht={[Dd]:n.ZERO,[Nd]:n.ONE,[Ud]:n.SRC_COLOR,[cu]:n.SRC_ALPHA,[Hd]:n.SRC_ALPHA_SATURATE,[Bd]:n.DST_COLOR,[Od]:n.DST_ALPHA,[Fd]:n.ONE_MINUS_SRC_COLOR,[hu]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[zd]:n.ONE_MINUS_DST_ALPHA,[Gd]:n.CONSTANT_COLOR,[Vd]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function St(U,at,et,Et,_t,Mt,Zt,ye,gt,jt){if(U===Ys){g===!0&&(ee(n.BLEND),g=!1);return}if(g===!1&&(Dt(n.BLEND),g=!0),U!==Rd){if(U!==p||jt!==A){if((y!==Zs||S!==Zs)&&(n.blendEquation(n.FUNC_ADD),y=Zs,S=Zs),jt)switch(U){case Ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ou:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:le("WebGLState: Invalid blending: ",U);break}else switch(U){case Ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ou:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case au:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",U);break}v=null,b=null,w=null,_=null,M.set(0,0,0),P=0,p=U,A=jt}return}_t=_t||at,Mt=Mt||et,Zt=Zt||Et,(at!==y||_t!==S)&&(n.blendEquationSeparate(Ee[at],Ee[_t]),y=at,S=_t),(et!==v||Et!==b||Mt!==w||Zt!==_)&&(n.blendFuncSeparate(ht[et],ht[Et],ht[Mt],ht[Zt]),v=et,b=Et,w=Mt,_=Zt),(ye.equals(M)===!1||gt!==P)&&(n.blendColor(ye.r,ye.g,ye.b,gt),M.copy(ye),P=gt),p=U,A=!1}function bt(U,at){U.side===Pn?ee(n.CULL_FACE):Dt(n.CULL_FACE);let et=U.side===Nn;at&&(et=!et),Bt(et),U.blending===Ir&&U.transparent===!1?St(Ys):St(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Et=U.stencilWrite;a.setTest(Et),Et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Dt(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(U){R!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),R=U)}function Pt(U){U!==Ed?(Dt(n.CULL_FACE),U!==D&&(U===ru?n.cullFace(n.BACK):U===Td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),D=U}function pe(U){U!==O&&(k&&n.lineWidth(U),O=U)}function Yt(U,at,et){U?(Dt(n.POLYGON_OFFSET_FILL),(I!==at||H!==et)&&(I=at,H=et,o.getReversed()&&(at=-at,et=-et),n.polygonOffset(at,et))):ee(n.POLYGON_OFFSET_FILL)}function Te(U){U?Dt(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function Re(U){U===void 0&&(U=n.TEXTURE0+Y-1),K!==U&&(n.activeTexture(U),K=U)}function Ue(U,at,et){et===void 0&&(K===null?et=n.TEXTURE0+Y-1:et=K);let Et=tt[et];Et===void 0&&(Et={type:void 0,texture:void 0},tt[et]=Et),(Et.type!==U||Et.texture!==at)&&(K!==et&&(n.activeTexture(et),K=et),n.bindTexture(U,at||te[U]),Et.type=U,Et.texture=at)}function z(){let U=tt[K];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gn(){try{n.compressedTexImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function Ye(){try{n.texSubImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function At(){try{n.texSubImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function cn(){try{n.compressedTexSubImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function ne(){try{n.compressedTexSubImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function he(){try{n.texStorage2D(...arguments)}catch(U){le("WebGLState:",U)}}function C(){try{n.texStorage3D(...arguments)}catch(U){le("WebGLState:",U)}}function E(){try{n.texImage2D(...arguments)}catch(U){le("WebGLState:",U)}}function q(){try{n.texImage3D(...arguments)}catch(U){le("WebGLState:",U)}}function mt(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function lt(U,at){u[U]!==at&&(n.pixelStorei(U,at),u[U]=at)}function vt(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function Rt(U){xt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function nt(U,at){let et=l.get(at);et===void 0&&(et=new WeakMap,l.set(at,et));let Et=et.get(U);Et===void 0&&(Et=n.getUniformBlockIndex(at,U.name),n.uniformBlockBinding(at,Et,Et),et.set(U,Et))}function it(U,at,et){let _t=l.get(at).get(U);c[_t]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,et),c[_t]=et)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,tt={},f={},c={},d=new WeakMap,m=[],x=null,g=!1,p=null,y=null,v=null,b=null,S=null,w=null,_=null,M=new ct(0,0,0),P=0,A=!1,R=null,D=null,O=null,I=null,H=null,j.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Dt,disable:ee,bindFramebuffer:tn,drawBuffers:se,useProgram:ve,setBlending:St,setMaterial:bt,setFlipSided:Bt,setCullFace:Pt,setLineWidth:pe,setPolygonOffset:Yt,setScissorTest:Te,activeTexture:Re,bindTexture:Ue,unbindTexture:z,compressedTexImage2D:gn,compressedTexImage3D:Me,texImage2D:E,texImage3D:q,pixelStorei:lt,getParameter:mt,updateUBOMapping:nt,uniformBlockBinding:it,texStorage2D:he,texStorage3D:C,texSubImage2D:Ye,texSubImage3D:At,compressedTexSubImage2D:cn,compressedTexSubImage3D:ne,scissor:vt,viewport:Rt,reset:wt}}function Rb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return g?new OffscreenCanvas(C,E):ho("canvas")}function y(C,E,q){let mt=1,lt=he(C);if((lt.width>q||lt.height>q)&&(mt=q/Math.max(lt.width,lt.height)),mt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let vt=Math.floor(mt*lt.width),Rt=Math.floor(mt*lt.height);f===void 0&&(f=p(vt,Rt));let nt=E?p(vt,Rt):f;return nt.width=vt,nt.height=Rt,nt.getContext("2d").drawImage(C,0,0,vt,Rt),ie("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+vt+"x"+Rt+")."),nt}else return"data"in C&&ie("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function v(C){return C.generateMipmaps}function b(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,E,q,mt,lt,vt=!1){if(C!==null){if(n[C]!==void 0)return n[C];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Rt;mt&&(Rt=t.get("EXT_texture_norm16"),Rt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===n.RED&&(q===n.FLOAT&&(nt=n.R32F),q===n.HALF_FLOAT&&(nt=n.R16F),q===n.UNSIGNED_BYTE&&(nt=n.R8),q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.R16_EXT),q===n.SHORT&&Rt&&(nt=Rt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.R8UI),q===n.UNSIGNED_SHORT&&(nt=n.R16UI),q===n.UNSIGNED_INT&&(nt=n.R32UI),q===n.BYTE&&(nt=n.R8I),q===n.SHORT&&(nt=n.R16I),q===n.INT&&(nt=n.R32I)),E===n.RG&&(q===n.FLOAT&&(nt=n.RG32F),q===n.HALF_FLOAT&&(nt=n.RG16F),q===n.UNSIGNED_BYTE&&(nt=n.RG8),q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RG16_EXT),q===n.SHORT&&Rt&&(nt=Rt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RG8UI),q===n.UNSIGNED_SHORT&&(nt=n.RG16UI),q===n.UNSIGNED_INT&&(nt=n.RG32UI),q===n.BYTE&&(nt=n.RG8I),q===n.SHORT&&(nt=n.RG16I),q===n.INT&&(nt=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),q===n.UNSIGNED_INT&&(nt=n.RGB32UI),q===n.BYTE&&(nt=n.RGB8I),q===n.SHORT&&(nt=n.RGB16I),q===n.INT&&(nt=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),q===n.UNSIGNED_INT&&(nt=n.RGBA32UI),q===n.BYTE&&(nt=n.RGBA8I),q===n.SHORT&&(nt=n.RGBA16I),q===n.INT&&(nt=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGB16_EXT),q===n.SHORT&&Rt&&(nt=Rt.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),E===n.RGBA){let it=vt?co:Ie.getTransfer(lt);q===n.FLOAT&&(nt=n.RGBA32F),q===n.HALF_FLOAT&&(nt=n.RGBA16F),q===n.UNSIGNED_BYTE&&(nt=it===Ge?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Rt&&(nt=Rt.RGBA16_EXT),q===n.SHORT&&Rt&&(nt=Rt.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(C,E){let q;return C?E===null||E===Li||E===Ks?q=n.DEPTH24_STENCIL8:E===vi?q=n.DEPTH32F_STENCIL8:E===Dr&&(q=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Li||E===Ks?q=n.DEPTH_COMPONENT24:E===vi?q=n.DEPTH_COMPONENT32F:E===Dr&&(q=n.DEPTH_COMPONENT16),q}function M(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rn&&C.minFilter!==Kn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);i.get(C).__ref=E,m.add(E),x.register(C,E,E)}function A(C){let E=i.get(C).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function R(C){O(C.target)}function D(C){I(C.target)}function O(C){C.removeEventListener("dispose",R),A(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function I(C){C.removeEventListener("dispose",D),A(C),B(C)}function H(){for(let C of m){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):O(E))}m.clear(),u.clear()}function Y(C){let E=i.get(C);if(E.__webglInit===void 0)return;let q=C.source,mt=d.get(q);if(mt){let lt=mt[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&k(C),Object.keys(mt).length===0&&d.delete(q)}i.remove(C)}function k(C){let E=i.get(C);n.deleteTexture(E.__webglTexture);let q=C.source,mt=d.get(q);delete mt[E.__cacheKey],o.memory.textures--}function B(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&O(q),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let vt=0;vt<E.__webglFramebuffer[lt].length;vt++)n.deleteFramebuffer(E.__webglFramebuffer[lt][vt]);else n.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)n.deleteFramebuffer(E.__webglFramebuffer[lt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let mt=C.textures;for(let lt=0,vt=mt.length;lt<vt;lt++){let Rt=i.get(mt[lt]);Rt.__webglTexture&&(n.deleteTexture(Rt.__webglTexture),o.memory.textures--),i.remove(mt[lt])}i.remove(C)}let V=0;function K(){V=0}function tt(){return V}function yt(C){V=C}function Ut(){let C=V;return C>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function j(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function xt(C,E){let q=i.get(C);if(C.isVideoTexture&&cn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let mt=C.image;if(mt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(q,C,E);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function kt(C,E){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){bt(q,C,E);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function te(C,E){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){bt(q,C,E);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function Dt(C,E){let q=i.get(C);if(C.version>0&&q.__version!==C.version){Bt(q,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}let ee={[tl]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[el]:n.MIRRORED_REPEAT},tn={[Rn]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[Bo]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[Fl]:n.LINEAR_MIPMAP_NEAREST,[rs]:n.LINEAR_MIPMAP_LINEAR},se={[Qd]:n.NEVER,[Tu]:n.ALWAYS,[jd]:n.LESS,[wu]:n.LEQUAL,[t0]:n.EQUAL,[Eu]:n.GEQUAL,[e0]:n.GREATER,[n0]:n.NOTEQUAL};function ve(C,E){if(E.type===vi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Kn||E.magFilter===Fl||E.magFilter===Bo||E.magFilter===rs||E.minFilter===Kn||E.minFilter===Fl||E.minFilter===Bo||E.minFilter===rs)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ee[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ee[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ee[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,tn[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,tn[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==Bo&&E.minFilter!==rs||E.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ee(C,E){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",R),P(E));let mt=E.source,lt=d.get(mt);lt===void 0&&(lt={},d.set(mt,lt));let vt=j(E);if(vt!==C.__cacheKey){lt[vt]===void 0&&(lt[vt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),lt[vt].usedTimes++;let Rt=lt[C.__cacheKey];Rt!==void 0&&(lt[C.__cacheKey].usedTimes--,Rt.usedTimes===0&&k(E)),C.__cacheKey=vt,C.__webglTexture=lt[vt].texture}return q}function ht(C,E,q){return Math.floor(Math.floor(C/q)/E)}function St(C,E,q,mt){let vt=C.updateRanges;if(vt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,mt,E.data);else{vt.sort((U,at)=>U.start-at.start);let Rt=0;for(let U=1;U<vt.length;U++){let at=vt[Rt],et=vt[U],Et=at.start+at.count,_t=ht(et.start,E.width,4),Mt=ht(at.start,E.width,4);et.start<=Et+1&&_t===Mt&&ht(et.start+et.count-1,E.width,4)===_t?at.count=Math.max(at.count,et.start+et.count-at.start):(++Rt,vt[Rt]=et)}vt.length=Rt+1;let nt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),wt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let U=0,at=vt.length;U<at;U++){let et=vt[U],Et=Math.floor(et.start/4),_t=Math.ceil(et.count/4),Mt=Et%E.width,Zt=Math.floor(Et/E.width),ye=_t,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Zt,ye,gt,q,mt,E.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,nt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function bt(C,E,q){let mt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(mt=n.TEXTURE_3D);let lt=Ee(C,E),vt=E.source;e.bindTexture(mt,C.__webglTexture,n.TEXTURE0+q);let Rt=i.get(vt);if(vt.version!==Rt.__version||lt===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let gt=Ie.getPrimaries(Ie.workingColorSpace),jt=E.colorSpace===as?null:Ie.getPrimaries(E.colorSpace),xe=E.colorSpace===as||gt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let it=y(E.image,!1,s.maxTextureSize);it=ne(E,it);let wt=r.convert(E.format,E.colorSpace),U=r.convert(E.type),at=w(E.internalFormat,wt,U,E.normalized,E.colorSpace,E.isVideoTexture);ve(mt,E);let et,Et=E.mipmaps,_t=E.isVideoTexture!==!0,Mt=Rt.__version===void 0||lt===!0,Zt=vt.dataReady,ye=M(E,it);if(E.isDepthTexture)at=_(E.format===os,E.type),Mt&&(_t?e.texStorage2D(n.TEXTURE_2D,1,at,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,at,it.width,it.height,0,wt,U,null));else if(E.isDataTexture)if(Et.length>0){_t&&Mt&&e.texStorage2D(n.TEXTURE_2D,ye,at,Et[0].width,Et[0].height);for(let gt=0,jt=Et.length;gt<jt;gt++)et=Et[gt],_t?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,et.width,et.height,wt,U,et.data):e.texImage2D(n.TEXTURE_2D,gt,at,et.width,et.height,0,wt,U,et.data);E.generateMipmaps=!1}else _t?(Mt&&e.texStorage2D(n.TEXTURE_2D,ye,at,it.width,it.height),Zt&&St(E,it,wt,U)):e.texImage2D(n.TEXTURE_2D,0,at,it.width,it.height,0,wt,U,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){_t&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ye,at,Et[0].width,Et[0].height,it.depth);for(let gt=0,jt=Et.length;gt<jt;gt++)if(et=Et[gt],E.format!==Ni)if(wt!==null)if(_t){if(Zt)if(E.layerUpdates.size>0){let xe=Ou(et.width,et.height,E.format,E.type);for(let Nt of E.layerUpdates){let We=et.data.subarray(Nt*xe/et.data.BYTES_PER_ELEMENT,(Nt+1)*xe/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Nt,et.width,et.height,1,wt,We)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,it.depth,wt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,at,et.width,et.height,it.depth,0,et.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,et.width,et.height,it.depth,wt,U,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,at,et.width,et.height,it.depth,0,wt,U,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{_t&&Mt&&e.texStorage2D(n.TEXTURE_2D,ye,at,Et[0].width,Et[0].height);for(let gt=0,jt=Et.length;gt<jt;gt++)et=Et[gt],E.format!==Ni?wt!==null?_t?Zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,et.width,et.height,wt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,at,et.width,et.height,0,et.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,et.width,et.height,wt,U,et.data):e.texImage2D(n.TEXTURE_2D,gt,at,et.width,et.height,0,wt,U,et.data)}else if(E.isDataArrayTexture)if(_t){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ye,at,it.width,it.height,it.depth),Zt)if(E.layerUpdates.size>0){let gt=Ou(it.width,it.height,E.format,E.type);for(let jt of E.layerUpdates){let xe=it.data.subarray(jt*gt/it.data.BYTES_PER_ELEMENT,(jt+1)*gt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,it.width,it.height,1,wt,U,xe)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,wt,U,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,at,it.width,it.height,it.depth,0,wt,U,it.data);else if(E.isData3DTexture)_t?(Mt&&e.texStorage3D(n.TEXTURE_3D,ye,at,it.width,it.height,it.depth),Zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,wt,U,it.data)):e.texImage3D(n.TEXTURE_3D,0,at,it.width,it.height,it.depth,0,wt,U,it.data);else if(E.isFramebufferTexture){if(Mt)if(_t)e.texStorage2D(n.TEXTURE_2D,ye,at,it.width,it.height);else{let gt=it.width,jt=it.height;for(let xe=0;xe<ye;xe++)e.texImage2D(n.TEXTURE_2D,xe,at,gt,jt,0,wt,U,null),gt>>=1,jt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),it.parentNode!==gt){gt.appendChild(it),u.add(E),gt.onpaint=jt=>{let xe=jt.changedElements;for(let Nt of u)xe.includes(Nt.image)&&(Nt.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let xe=n.RGBA,Nt=n.RGBA,We=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,xe,Nt,We,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(_t&&Mt){let gt=he(Et[0]);e.texStorage2D(n.TEXTURE_2D,ye,at,gt.width,gt.height)}for(let gt=0,jt=Et.length;gt<jt;gt++)et=Et[gt],_t?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,wt,U,et):e.texImage2D(n.TEXTURE_2D,gt,at,wt,U,et);E.generateMipmaps=!1}else if(_t){if(Mt){let gt=he(it);e.texStorage2D(n.TEXTURE_2D,ye,at,gt.width,gt.height)}Zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,U,it)}else e.texImage2D(n.TEXTURE_2D,0,at,wt,U,it);v(E)&&E.mipmapsAutoUpdate===!0&&b(mt),Rt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Bt(C,E,q){if(E.image.length!==6)return;let mt=Ee(C,E),lt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);let vt=i.get(lt);if(lt.version!==vt.__version||mt===!0){e.activeTexture(n.TEXTURE0+q);let Rt=Ie.getPrimaries(Ie.workingColorSpace),nt=E.colorSpace===as?null:Ie.getPrimaries(E.colorSpace),it=E.colorSpace===as||Rt===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let wt=E.isCompressedTexture||E.image[0].isCompressedTexture,U=E.image[0]&&E.image[0].isDataTexture,at=[];for(let Nt=0;Nt<6;Nt++)!wt&&!U?at[Nt]=y(E.image[Nt],!0,s.maxCubemapSize):at[Nt]=U?E.image[Nt].image:E.image[Nt],at[Nt]=ne(E,at[Nt]);let et=at[0],Et=r.convert(E.format,E.colorSpace),_t=r.convert(E.type),Mt=w(E.internalFormat,Et,_t,E.normalized,E.colorSpace),Zt=E.isVideoTexture!==!0,ye=vt.__version===void 0||mt===!0,gt=lt.dataReady,jt=M(E,et);ve(n.TEXTURE_CUBE_MAP,E);let xe;if(E.isDepthTexture){if(Mt=_(E.format===os,E.type),ye)if(Zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,et.width,et.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,et.width,et.height,0,Et,_t,null)}else if(wt){Zt&&ye&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Mt,et.width,et.height);for(let Nt=0;Nt<6;Nt++){xe=at[Nt].mipmaps;for(let We=0;We<xe.length;We++){let En=xe[We];E.format!==Ni?Et!==null?Zt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,0,0,En.width,En.height,Et,En.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,Mt,En.width,En.height,0,En.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,0,0,En.width,En.height,Et,_t,En.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,Mt,En.width,En.height,0,Et,_t,En.data)}}}else{if(xe=E.mipmaps,Zt&&ye){xe.length>0&&jt++;let Nt=he(at[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,Mt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(U){Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,at[Nt].width,at[Nt].height,Et,_t,at[Nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,at[Nt].width,at[Nt].height,0,Et,_t,at[Nt].data);for(let We=0;We<xe.length;We++){let fs=xe[We].image[Nt].image;Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,0,0,fs.width,fs.height,Et,_t,fs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,Mt,fs.width,fs.height,0,Et,_t,fs.data)}}else{Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,Et,_t,at[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Mt,Et,_t,at[Nt]);for(let We=0;We<xe.length;We++){let En=xe[We];Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,0,0,Et,_t,En.image[Nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,Mt,Et,_t,En.image[Nt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),vt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Pt(C,E,q,mt,lt,vt){let Rt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),it=w(q.internalFormat,Rt,nt,q.normalized,q.colorSpace),wt=i.get(E),U=i.get(q);if(U.__renderTarget=E,!wt.__hasExternalTextures){let at=Math.max(1,E.width>>vt),et=Math.max(1,E.height>>vt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,vt,it,at,et,E.depth,0,Rt,nt,null):e.texImage2D(lt,vt,it,at,et,0,Rt,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),At(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,lt,U.__webglTexture,0,Ye(E)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,lt,U.__webglTexture,vt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(C,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){let mt=E.depthTexture,lt=mt&&mt.isDepthTexture?mt.type:null,vt=_(E.stencilBuffer,lt),Rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(E),vt,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(E),vt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,vt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,C)}else{let mt=E.textures;for(let lt=0;lt<mt.length;lt++){let vt=mt[lt],Rt=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),it=w(vt.internalFormat,Rt,nt,vt.normalized,vt.colorSpace);At(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(E),it,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(E),it,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,it,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(C,E,q){let mt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(E.depthTexture);lt.__renderTarget=E;let vt=mt?E.depthTexture.image[0]:E.depthTexture.image;(!lt.__webglTexture||vt.width!==E.width||vt.height!==E.height)&&(vt.width=E.width,vt.height=E.height,E.depthTexture.needsUpdate=!0),mt?Dt(E.depthTexture,0):xt(E.depthTexture,0);let Rt=lt.__webglTexture,nt=Ye(E),it=mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,wt=E.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ns)At(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,it,Rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,wt,it,Rt,0);else if(E.depthTexture.format===os)At(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,it,Rt,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,wt,it,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(C){let E=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let mt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),mt){let lt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,mt.removeEventListener("dispose",lt)};mt.addEventListener("dispose",lt),E.__depthDisposeCallback=lt}E.__boundDepthTexture=mt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let mt=0;mt<6;mt++)Yt(E.__webglFramebuffer[mt],C,mt);else C.texture.mipmaps.length>0?Yt(E.__webglFramebuffer[0],C,0):Yt(E.__webglFramebuffer,C,0);else if(q){E.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[mt]),E.__webglDepthbuffer[mt]===void 0)E.__webglDepthbuffer[mt]=n.createRenderbuffer(),pe(E.__webglDepthbuffer[mt],C,!1);else{let lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,vt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),pe(E.__webglDepthbuffer,C,!1);else{let lt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,vt),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,vt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(C,E,q){let mt=i.get(C);E!==void 0&&Pt(mt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Te(C)}function Ue(C){let E=C.texture,q=i.get(C),mt=i.get(E);C.addEventListener("dispose",D),P(C);let lt=C.textures,vt=C.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=E.version,o.memory.textures++),vt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let it=0;it<E.mipmaps.length;it++)q.__webglFramebuffer[nt][it]=n.createFramebuffer()}else q.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)q.__webglFramebuffer[nt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let nt=0,it=lt.length;nt<it;nt++){let wt=i.get(lt[nt]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&At(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<lt.length;nt++){let it=lt[nt];q.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let wt=r.convert(it.format,it.colorSpace),U=r.convert(it.type),at=w(it.internalFormat,wt,U,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),et=Ye(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,at,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(vt){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),ve(n.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Pt(q.__webglFramebuffer[nt][it],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else Pt(q.__webglFramebuffer[nt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);v(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let nt=0,it=lt.length;nt<it;nt++){let wt=lt[nt],U=i.get(wt),at=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(at=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,U.__webglTexture),ve(at,wt),Pt(q.__webglFramebuffer,C,wt,n.COLOR_ATTACHMENT0+nt,at,0),v(wt)&&b(at)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,mt.__webglTexture),ve(nt,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Pt(q.__webglFramebuffer[it],C,E,n.COLOR_ATTACHMENT0,nt,it);else Pt(q.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,nt,0);v(E)?b(nt):E.mipmaps.length>0&&n.texParameteri(nt,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Te(C)}function z(C){let E=C.textures;for(let q=0,mt=E.length;q<mt;q++){let lt=E[q];if(v(lt)&&lt.mipmapsAutoUpdate===!0){let vt=S(C),Rt=i.get(lt).__webglTexture;e.bindTexture(vt,Rt),b(vt),e.unbindTexture()}}}let gn=[];function Me(C){if(C.samples>0){if(At(C)===!1){let E=C.textures,q=C.width,mt=C.height,lt=n.COLOR_BUFFER_BIT,vt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(C),nt=E.length>1;if(nt)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let U=i.get(E[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,q,mt,0,0,q,mt,lt,n.NEAREST),c===!0&&(gn.length=0,gn.push(n.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&gn.push(vt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let U=i.get(E[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,U,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ye(C){return Math.min(s.maxSamples,C.samples)}function At(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function cn(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function ne(C,E){let q=C.colorSpace,mt=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==lo&&q!==as&&(Ie.getTransfer(q)===Ge?(mt!==Ni||lt!==oi)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",q)),E}function he(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=K,this.getTextureUnits=tt,this.setTextureUnits=yt,this.setTexture2D=xt,this.setTexture2DArray=kt,this.setTexture3D=te,this.setTextureCube=Dt,this.rebindTextures=Re,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=At,this.dispose=H}function Cb(n,t){function e(i,s=as){let r,o=Ie.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_u)return n.BYTE;if(i===yu)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===Ol)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Su)return n.RGB;if(i===Ni)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===kl)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===Gl)return n.RG_INTEGER;if(i===Vl)return n.RGBA_INTEGER;if(i===ko||i===Ho||i===Go||i===Vo)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Jl||i===Kl||i===$l||i===Ql||i===Wo||i===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zl||i===Jl)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$l)return r.COMPRESSED_R11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wo)return r.COMPRESSED_RG11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dc)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pc||i===mc||i===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pc)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===_c||i===Xo||i===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ib=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Cn({vertexShader:Pb,fragmentShader:Ib,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new $u,p={},y=e.getContextAttributes(),v=null,b=null,S=[],w=[],_=new pt,M=null,P=null,A=new Gn;A.viewport=new Qe;let R=new Gn;R.viewport=new Qe;let D=[A,R],O=new Il,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xt=S[j];return xt===void 0&&(xt=new Sr,S[j]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(j){let xt=S[j];return xt===void 0&&(xt=new Sr,S[j]=xt),xt.getGripSpace()},this.getHand=function(j){let xt=S[j];return xt===void 0&&(xt=new Sr,S[j]=xt),xt.getHandSpace()};function Y(j){let xt=w.indexOf(j.inputSource);if(xt===-1)return;let kt=S[xt];kt!==void 0&&(kt.update(j.inputSource,j.frame,l||o),kt.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let j=0;j<S.length;j++){let xt=w[j];xt!==null&&(w[j]=null,S[j].disconnect(xt))}I=null,H=null,g.reset();for(let j in p)delete p[j];if(t.setRenderTarget(v),d=null,f=null,u=null,s=null,b=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,te=null,Dt=null;y.depth&&(Dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=y.stencil?os:ns,te=y.stencil?Ks:Li);let ee={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ee),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new fi(f.textureWidth,f.textureHeight,{format:Ni,type:oi,depthTexture:new is(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let kt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new fi(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(j){for(let xt=0;xt<j.removed.length;xt++){let kt=j.removed[xt],te=w.indexOf(kt);te>=0&&(w[te]=null,S[te].disconnect(kt))}for(let xt=0;xt<j.added.length;xt++){let kt=j.added[xt],te=w.indexOf(kt);if(te===-1){for(let ee=0;ee<S.length;ee++)if(ee>=w.length){w.push(kt),te=ee;break}else if(w[ee]===null){w[ee]=kt,te=ee;break}if(te===-1)break}let Dt=S[te];Dt&&Dt.connect(kt)}}function V(j,xt){xt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let xt=j.near,kt=j.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(kt=g.depthFar)),O.near=R.near=A.near=xt,O.far=R.far=A.far=kt,(I!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,H=O.far),O.layers.mask=j.layers.mask|6,A.layers.mask=O.layers.mask&-5,R.layers.mask=O.layers.mask&-3;let te=j.parent,Dt=O.cameras;V(O,te);for(let ee=0;ee<Dt.length;ee++)V(Dt[ee],te);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),K(j,O,te)};function K(j,xt,kt){kt===null?j.matrix.copy(xt.matrixWorld):(j.matrix.copy(kt.matrixWorld),j.matrix.invert(),j.matrix.multiply(xt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xt.projectionMatrix),j.projectionMatrixInverse.copy(xt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ks*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(j){return p[j]};let tt=null;function yt(j,xt){if(h=xt.getViewerPose(l||o),m=xt,h!==null){let kt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let te=!1;kt.length!==O.cameras.length&&(O.cameras.length=0,te=!0);for(let se=0;se<kt.length;se++){let ve=kt[se],Ee=null;if(d!==null)Ee=d.getViewport(ve);else{let St=u.getViewSubImage(f,ve);Ee=St.viewport,se===0&&(t.setRenderTargetTextures(b,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(b))}let ht=D[se];ht===void 0&&(ht=new Gn,ht.layers.enable(se),ht.viewport=new Qe,D[se]=ht),ht.matrix.fromArray(ve.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ve.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),se===0&&(O.matrix.copy(ht.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),te===!0&&O.cameras.push(ht)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let se=u.getDepthInformation(kt[0]);se&&se.isValid&&se.texture&&g.init(se,s.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let se=0;se<kt.length;se++){let ve=kt[se].camera;if(ve){let Ee=p[ve];Ee||(Ee=new Mo,p[ve]=Ee);let ht=u.getCameraImage(ve);Ee.sourceTexture=ht}}}}for(let kt=0;kt<S.length;kt++){let te=w[kt],Dt=S[kt];te!==null&&Dt!==void 0&&Dt.update(te,xt,l||o)}tt&&tt(j,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),m=null}let Ut=new z0;Ut.setAnimationLoop(yt),this.setAnimationLoop=function(j){tt=j},this.dispose=function(){}}},Lb=new $t,Z0=new ce;Z0.set(-1,0,0,0,1,0,0,0,1);function Db(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Nu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,b=y.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Z0),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Nb(n,t,e,i){let s={},r={};function o(y,v){let b=v.program;i.uniformBlockBinding(y,b,s[y.id])}function a(y,v){let b=s[y.id];b===void 0&&(m(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",g));let S=v.program;i.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let v=n.createBuffer(),b=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],b=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,_=b.length;w<_;w++){let M=b[w];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],w,P,S);else h(M,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,v,b,S){if(f(y,v,b,S)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){let A=_[P],R=x(A,!0);u(A,y.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function u(y,v,b){typeof y=="number"||typeof y=="boolean"?v[b]=y:y.isMatrix3?(v[b]=y.elements[0],v[b+1]=y.elements[1],v[b+2]=y.elements[2],v[b+3]=0,v[b+4]=y.elements[3],v[b+5]=y.elements[4],v[b+6]=y.elements[5],v[b+7]=0,v[b+8]=y.elements[6],v[b+9]=y.elements[7],v[b+10]=y.elements[8],v[b+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-b),b):y.toArray(v,b)}function f(y,v,b,S){let w=y.value,_=v+"_"+b;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);let M=S[_],P=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(P=!0);return P}return d(w,S,_)}function d(y,v,b){if(v[b]===void 0)return typeof y=="number"||typeof y=="boolean"?v[b]=y:ArrayBuffer.isView(y)?v[b]=y.slice():v[b]=y.clone(),!0;{let S=v[b];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function m(y){let v=y.uniforms,b=0,S=16;for(let _=0,M=v.length;_<M;_++){let P=Array.isArray(v[_])?v[_]:[v[_]];for(let A=0,R=P.length;A<R;A++){let D=P[A],O=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(v[_])||Array.isArray(D.value),H=b;for(let k=0,B=O.length;k<B;k++){let V=O[k],K=x(V,I),tt=b%S,yt=tt%K.boundary,Ut=tt+yt;b+=yt,Ut!==0&&S-Ut<K.storage&&(b+=S-Ut),k===0&&(H=b),b+=K.storage}let Y=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Y((b-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let w=b%S;return w>0&&(b+=S-w),y.__size=b,y.__cache={},this}function x(y,v){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let v=y.target;v.removeEventListener("dispose",g),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var Ub=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Fb(){return Hi===null&&(Hi=new _o(Ub,16,16,Ts,Di),Hi.name="DFG_LUT",Hi.minFilter=Kn,Hi.magFilter=Kn,Hi.wrapS=Oi,Hi.wrapT=Oi,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Ec=class{constructor(t={}){let{canvas:e=s0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=oi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=d,g=new Set([Vl,Gl,Hl]),p=new Set([oi,Li,Dr,Ks,zl,Bl]),y=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,w=null,_=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,R=!1,D=null,O=null,I=null,H=null;this._outputColorSpace=Dn;let Y=0,k=0,B=null,V=-1,K=null,tt=new Qe,yt=new Qe,Ut=null,j=new ct(0),xt=0,kt=e.width,te=e.height,Dt=1,ee=null,tn=null,se=new Qe(0,0,kt,te),ve=new Qe(0,0,kt,te),Ee=!1,ht=new bs,St=new ol,bt=!1,Bt=!1,Pt=new $t,pe=new L,Yt=new Qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ue(){return B===null?Dt:1}let z=i;function gn(T,F){return e.getContext(T,F)}let Me,Ye,At,cn,ne,he,C,E,q,mt,lt,vt,Rt,nt,it,wt,U,at,et,Et,_t,Mt,Zt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",xe,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),z===null){let F="webgl2";if(z=gn(F,T),z===null)throw gn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(T){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),le("WebGLRenderer: "+T.message),T}function ye(){Me=new Y_(z),Me.init(),_t=new Cb(z,Me),Ye=new F_(z,Me,t,_t),At=new Ab(z,Me),Ye.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),O=z.createFramebuffer(),I=z.createFramebuffer(),H=z.createFramebuffer(),cn=new K_(z),ne=new db,he=new Rb(z,Me,At,ne,Ye,_t,cn),C=new q_(A),E=new Qg(z),Mt=new N_(z,E),q=new Z_(z,E,cn,Mt),mt=new Q_(z,q,E,Mt,cn),at=new $_(z,Ye,he),it=new O_(ne),lt=new fb(A,C,Me,Ye,Mt,it),vt=new Db(A,ne),Rt=new mb,nt=new vb(Me),U=new D_(A,C,At,mt,m,c),wt=new Tb(A,mt,Ye),Zt=new Nb(z,cn,Ye,At),et=new U_(z,Me,cn),Et=new J_(z,Me,cn),cn.programs=lt.programs,A.capabilities=Ye,A.extensions=Me,A.properties=ne,A.renderLists=Rt,A.shadowMap=wt,A.state=At,A.info=cn}x!==oi&&(P=new ty(x,e.width,e.height,a,s,r));let gt=new Qu(A,z);this.xr=gt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(T){T!==void 0&&(Dt=T,this.setSize(kt,te,!1))},this.getSize=function(T){return T.set(kt,te)},this.setSize=function(T,F,Q=!0){if(gt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=T,te=F,e.width=Math.floor(T*Dt),e.height=Math.floor(F*Dt),Q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(kt*Dt,te*Dt).floor()},this.setDrawingBufferSize=function(T,F,Q){kt=T,te=F,Dt=Q,e.width=Math.floor(T*Q),e.height=Math.floor(F*Q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===oi){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(tt)},this.getViewport=function(T){return T.copy(se)},this.setViewport=function(T,F,Q,X){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,F,Q,X),At.viewport(tt.copy(se).multiplyScalar(Ue()).round())},this.getScissor=function(T){return T.copy(ve)},this.setScissor=function(T,F,Q,X){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,F,Q,X),At.scissor(yt.copy(ve).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){At.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){ee=T},this.setTransparentSort=function(T){tn=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Q=!0){let X=0;if(T){let Z=!1;if(B!==null){let Ct=B.texture.format;Z=g.has(Ct)}if(Z){let Ct=B.texture.type,Ht=p.has(Ct),Tt=U.getClearColor(),Ft=U.getClearAlpha(),Xt=Tt.r,fe=Tt.g,Ce=Tt.b;Ht?(y[0]=Xt,y[1]=fe,y[2]=Ce,y[3]=Ft,z.clearBufferuiv(z.COLOR,0,y)):(v[0]=Xt,v[1]=fe,v[2]=Ce,v[3]=Ft,z.clearBufferiv(z.COLOR,0,v))}else X|=z.COLOR_BUFFER_BIT}F&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),U.dispose(),Rt.dispose(),nt.dispose(),he.dispose(),ne.dispose(),C.dispose(),mt.dispose(),q.dispose(),Mt.dispose(),Zt.dispose(),lt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",If),gt.removeEventListener("sessionend",Lf),Ls.stop()};function jt(T){T.preventDefault(),Ru("WebGLRenderer: Context Lost."),R=!0}function xe(){Ru("WebGLRenderer: Context Restored."),R=!1;let T=cn.autoReset,F=wt.enabled,Q=wt.autoUpdate,X=wt.needsUpdate,Z=wt.type;ye(),cn.autoReset=T,wt.enabled=F,wt.autoUpdate=Q,wt.needsUpdate=X,wt.type=Z}function Nt(T){le("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let F=T.target;F.removeEventListener("dispose",We),En(F)}function En(T){fs(T),ne.remove(T)}function fs(T){let F=ne.get(T).programs;F!==void 0&&(F.forEach(function(Q){lt.releaseProgram(Q)}),T.isShaderMaterial&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Q,X,Z,Ct){F===null&&(F=Te);let Ht=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Tt=Tm(T,F,Q,X,Z);At.setMaterial(X,Ht);let Ft=Q.index,Xt=1;if(X.wireframe===!0){if(Ft=q.getWireframeAttribute(Q),Ft===void 0)return;Xt=2}let fe=Q.drawRange,Ce=Q.attributes.position,Gt=fe.start*Xt,Pe=(fe.start+fe.count)*Xt;Ct!==null&&(Gt=Math.max(Gt,Ct.start*Xt),Pe=Math.min(Pe,(Ct.start+Ct.count)*Xt)),Ft!==null?(Gt=Math.max(Gt,0),Pe=Math.min(Pe,Ft.count)):Ce!=null&&(Gt=Math.max(Gt,0),Pe=Math.min(Pe,Ce.count));let xn=Pe-Gt;if(xn<0||xn===1/0)return;Mt.setup(Z,X,Tt,Q,Ft);let $e,Ze=et;if(Ft!==null&&($e=E.get(Ft),Ze=Et,Ze.setIndex($e)),Z.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*Ue()),Ze.setMode(z.LINES)):Ze.setMode(z.TRIANGLES);else if(Z.isLine){let zn=X.linewidth;zn===void 0&&(zn=1),At.setLineWidth(zn*Ue()),Z.isLineSegments?Ze.setMode(z.LINES):Z.isLineLoop?Ze.setMode(z.LINE_LOOP):Ze.setMode(z.LINE_STRIP)}else Z.isPoints?Ze.setMode(z.POINTS):Z.isSprite&&Ze.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Ze.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let zn=Z._multiDrawStarts,Vt=Z._multiDrawCounts,Jn=Z._multiDrawCount,ze=Ft?E.get(Ft).bytesPerElement:1,Ds=ne.get(X).currentProgram.getUniforms();for(let Bn=0;Bn<Jn;Bn++)Ds.setValue(z,"_gl_DrawID",Bn),Ze.render(zn[Bn]/ze,Vt[Bn])}else if(Z.isInstancedMesh)Ze.renderInstances(Gt,xn,Z.count);else if(Q.isInstancedBufferGeometry){let zn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Vt=Math.min(Q.instanceCount,zn);Ze.renderInstances(Gt,xn,Vt)}else Ze.render(Gt,xn)};function Pf(T,F,Q,X){D!==null&&T.isNodeMaterial&&D.setObject(X,T),bt===!0&&it.setState(T,Q,!1),T.transparent===!0&&T.side===Pn&&T.forceSinglePass===!1?(T.side=Nn,T.needsUpdate=!0,Yr(T,F,X),T.side=Es,T.needsUpdate=!0,Yr(T,F,X),T.side=Pn):Yr(T,F,X)}this.compile=function(T,F,Q=null){Q===null&&(Q=T),D!==null&&D.renderStart(T,F,Q),w=nt.get(Q),w.init(F),M.push(w),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),T!==Q&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Bt=this.localClippingEnabled,bt=it.init(this.clippingPlanes,Bt),bt===!0&&it.setGlobalState(this.clippingPlanes,F),D!==null&&wt.render(w.state.shadowsArray,Q,F);let X=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ct=Z.material;if(Ct)if(Array.isArray(Ct))for(let Ht=0;Ht<Ct.length;Ht++){let Tt=Ct[Ht];Pf(Tt,Q,F,Z),X.add(Tt)}else Pf(Ct,Q,F,Z),X.add(Ct)}),w=M.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(T,F,Q=null){let X=this.compile(T,F,Q);return new Promise(Z=>{function Ct(){if(X.forEach(function(Ht){let Ft=ne.get(Ht).currentProgram;(Ft===void 0||Ft.isReady())&&X.delete(Ht)}),X.size===0){Z(T);return}setTimeout(Ct,10)}Me.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let bh=null;function wm(T){bh&&bh(T)}function If(){Ls.stop()}function Lf(){Ls.start()}let Ls=new z0;Ls.setAnimationLoop(wm),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(T){bh=T,gt.setAnimationLoop(T),T===null?Ls.stop():Ls.start()},gt.addEventListener("sessionstart",If),gt.addEventListener("sessionend",Lf),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,F);let Q=gt.enabled===!0&&gt.isPresenting===!0,X=P!==null&&(B===null||Q)&&P.begin(A,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(F),F=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,B),w=nt.get(T,M.length),w.init(F),w.state.textureUnits=he.getTextureUnits(),M.push(w),Pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?St.setFromArrayCamera(F):ht.setFromProjectionMatrix(Pt,_i,F.reversedDepth),Bt=this.localClippingEnabled,bt=it.init(this.clippingPlanes,Bt),S=Rt.get(T,_.length),S.init(),_.push(S),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ht=A.xr.getDepthSensingMesh();Ht!==null&&vh(Ht,F,-1/0,A.sortObjects)}vh(T,F,0,A.sortObjects),S.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(ee,tn),Re=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Re&&U.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),bt===!0&&it.beginShadows();let Z=w.state.shadowsArray;if(wt.render(Z,T,F),bt===!0&&it.endShadows(),(X&&P.hasRenderPass())===!1){let Ht=S.opaque,Tt=S.transmissive;if(w.setupLights(),F.isArrayCamera){let Ft=F.cameras;if(Tt.length>0)for(let Xt=0,fe=Ft.length;Xt<fe;Xt++){let Ce=Ft[Xt];Nf(Ht,Tt,T,Ce)}Re&&U.render(T);for(let Xt=0,fe=Ft.length;Xt<fe;Xt++){let Ce=Ft[Xt];Df(S,T,Ce,Ce.viewport)}}else Tt.length>0&&Nf(Ht,Tt,T,F),Re&&U.render(T),Df(S,T,F)}B!==null&&k===0&&(he.updateMultisampleRenderTarget(B),he.updateRenderTargetMipmap(B)),X&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),Mt.resetDefaultState(),V=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],he.setTextureUnits(w.state.textureUnits),bt===!0&&it.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,D!==null&&D.renderEnd()};function vh(T,F,Q,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ht=F.isArrayCamera?St:ht;if(!T.frustumCulled||T.intersectsFrustum(Ht)){X&&Yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pt);let Tt=mt.update(T),Ft=T.material;Ft.visible&&S.push(T,Tt,Ft,Q,Yt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Ht=F.isArrayCamera?St:ht;if(!T.frustumCulled||T.intersectsFrustum(Ht)){let Tt=mt.update(T),Ft=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Yt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Yt.copy(Tt.boundingSphere.center)),Yt.applyMatrix4(T.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ft)){let Xt=Tt.groups;for(let fe=0,Ce=Xt.length;fe<Ce;fe++){let Gt=Xt[fe],Pe=Ft[Gt.materialIndex];Pe&&Pe.visible&&S.push(T,Tt,Pe,Q,Yt.z,Gt,F)}}else Ft.visible&&S.push(T,Tt,Ft,Q,Yt.z,null,F)}}}let Ct=T.children;for(let Ht=0,Tt=Ct.length;Ht<Tt;Ht++)vh(Ct[Ht],F,Q,X)}function Df(T,F,Q,X){let{opaque:Z,transmissive:Ct,transparent:Ht}=T;w.setupLightsView(Q),bt===!0&&it.setGlobalState(A.clippingPlanes,Q),X&&At.viewport(tt.copy(X)),Z.length>0&&ga(Z,F,Q),Ct.length>0&&ga(Ct,F,Q),Ht.length>0&&ga(Ht,F,Q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Nf(T,F,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Gt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new fi(1,1,{generateMipmaps:!0,type:Gt?Di:oi,minFilter:rs,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Ct=w.state.transmissionRenderTarget[X.id],Ht=X.viewport||tt;Ct.setSize(Ht.z*A.transmissionResolutionScale,Ht.w*A.transmissionResolutionScale);let Tt=A.getRenderTarget(),Ft=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(Ct),A.getClearColor(j),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),Re&&U.render(Q);let fe=A.toneMapping;A.toneMapping=ki;let Ce=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),bt===!0&&it.setGlobalState(A.clippingPlanes,X),ga(T,Q,X),he.updateMultisampleRenderTarget(Ct),he.updateRenderTargetMipmap(Ct),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Pe=0,xn=F.length;Pe<xn;Pe++){let $e=F[Pe],{object:Ze,geometry:zn,material:Vt,group:Jn}=$e;if(Vt.side===Pn&&Ze.layers.test(X.layers)){let ze=Vt.side;Vt.side=Nn,Vt.needsUpdate=!0,Uf(Ze,Q,X,zn,Vt,Jn),Vt.side=ze,Vt.needsUpdate=!0,Gt=!0}}Gt===!0&&(he.updateMultisampleRenderTarget(Ct),he.updateRenderTargetMipmap(Ct))}A.setRenderTarget(Tt,Ft,Xt),A.setClearColor(j,xt),Ce!==void 0&&(X.viewport=Ce),A.toneMapping=fe}function ga(T,F,Q){let X=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,Ct=T.length;Z<Ct;Z++){let Ht=T[Z],{object:Tt,geometry:Ft,group:Xt}=Ht,fe=Ht.material;fe.allowOverride===!0&&X!==null&&(fe=X),Tt.layers.test(Q.layers)&&Uf(Tt,F,Q,Ft,fe,Xt)}}function Uf(T,F,Q,X,Z,Ct){D!==null&&Z.isNodeMaterial&&D.setObject(T,Z),T.onBeforeRender(A,F,Q,X,Z,Ct),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(A,F,Q,X,T,Ct),Z.transparent===!0&&Z.side===Pn&&Z.forceSinglePass===!1?(Z.side=Nn,Z.needsUpdate=!0,A.renderBufferDirect(Q,F,X,Z,T,Ct),Z.side=Es,Z.needsUpdate=!0,A.renderBufferDirect(Q,F,X,Z,T,Ct),Z.side=Pn):A.renderBufferDirect(Q,F,X,Z,T,Ct),T.onAfterRender(A,F,Q,X,Z,Ct)}function Ff(T){let F=0;for(let Q of T)Q.texture!==null&&F++;return F}function Yr(T,F,Q){F.isScene!==!0&&(F=Te);let X=ne.get(T),Z=w.state.lights,Ct=w.state.shadowsArray,Ht=Z.state.version,Tt=lt.getParameters(T,Z.state,Ct,F,Q,w.state.lightProbeGridArray),Ft=lt.getProgramCacheKey(Tt),Xt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;let fe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=C.get(T.envMap||X.environment,fe),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",We),Xt=new Map,X.programs=Xt,X.programVariants=new Map);let Ce=Xt.get(Ft);if(Ce!==void 0){if(X.currentProgram===Ce&&X.lightsStateVersion===Ht)return zf(T,Tt),Ce}else Tt.uniforms=lt.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Q,Tt),T.onBeforeCompile(Tt,A),Ce=lt.acquireProgram(Tt,Ft),Xt.set(Ft,Ce),X.uniforms=Tt.uniforms;let Gt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Gt.clippingPlanes=it.uniform),zf(T,Tt),X.needsLights=Rm(T),X.lightsStateVersion=Ht,X.needsLights&&(Gt.ambientLightColor.value=Z.state.ambient,Gt.lightProbe.value=Z.state.probe,Gt.sunLights.value=Z.state.sun,Gt.sunLightShadows.value=Z.state.sunShadow,Gt.directionalLights.value=Z.state.directional,Gt.directionalLightShadows.value=Z.state.directionalShadow,Gt.spotLights.value=Z.state.spot,Gt.spotLightShadows.value=Z.state.spotShadow,Gt.rectAreaLights.value=Z.state.rectArea,Gt.ltc_1.value=Z.state.rectAreaLTC1,Gt.ltc_2.value=Z.state.rectAreaLTC2,Gt.pointLights.value=Z.state.point,Gt.pointLightShadows.value=Z.state.pointShadow,Gt.hemisphereLights.value=Z.state.hemi,Gt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Gt.sunShadowCascade.value=Z.state.sunShadowCascade,Gt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Gt.spotLightMatrix.value=Z.state.spotLightMatrix,Gt.spotLightMap.value=Z.state.spotLightMap,Gt.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=Ff(w.state.lightProbeGridArray),X.currentProgram=Ce,X.uniformsList=null,Ce}function Em(T,F,Q,X,Z){let Ct=ne.get(T),Ht=Ct.currentProgram.id+","+X+","+Z,Tt=Ct.programVariants.get(Ht);return Tt===void 0?(Tt=Yr(T,F,Q),Ct.programVariants.set(Ht,Tt)):(Ct.currentProgram=Tt,Ct.uniformsList=null,Ct.outputColorSpace=X,Ct.toneMapping=Z),Tt}function Of(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=Nr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function zf(T,F){let Q=ne.get(T);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function Tm(T,F,Q,X,Z){F.isScene!==!0&&(F=Te),he.resetTextureUnits();let Ct=F.fog,Ht=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,Tt=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ie.workingColorSpace,Ft=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xt=C.get(X.envMap||Ht,Ft),fe=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Ce=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Gt=!!Q.morphAttributes.position,Pe=!!Q.morphAttributes.normal,xn=!!Q.morphAttributes.color,$e=ki;X.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($e=A.toneMapping);let Ze=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,zn=Ze!==void 0?Ze.length:0,Vt=ne.get(X),Jn=w.state.lights;if(bt===!0&&(Bt===!0||T!==K)){let on=T===K&&X.id===V;it.setState(X,T,on)}let ze=!1,Ds=!1;X.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Jn.state.version||Z.isBatchedMesh&&Vt.batching===!1||!Z.isBatchedMesh&&Vt.batching===!0||Z.isBatchedMesh&&Vt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Vt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Vt.instancing===!1||!Z.isInstancedMesh&&Vt.instancing===!0||Z.isSkinnedMesh&&Vt.skinning===!1||!Z.isSkinnedMesh&&Vt.skinning===!0||Z.isInstancedMesh&&Vt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Vt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Vt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Vt.instancingMorph===!1&&Z.morphTexture!==null||Vt.envMap!==Xt||X.fog===!0&&Vt.fog!==Ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==it.numPlanes||Vt.numIntersection!==it.numIntersection)||Vt.vertexAlphas!==fe||Vt.vertexTangents!==Ce||Vt.morphTargets!==Gt||Vt.morphNormals!==Pe||Vt.morphColors!==xn||Vt.morphTargetsCount!==zn||Vt.numLightProbeGrids!==Ff(w.state.lightProbeGridArray)?ze=!0:(Vt.outputColorSpace!==Tt||Vt.toneMapping!==$e)&&(Ds=!0):(ze=!0,Vt.__version=X.version);let Bn=Vt.currentProgram;(ze===!0||Ds===!0)&&(Bn=Ds===!0?Em(X,F,Z,Tt,$e):Yr(X,F,Z),D&&X.isNodeMaterial&&D.onUpdateProgram(X,Bn,Vt));let xa=!1,ds=!1,Ns=!1,De=Bn.getUniforms(),Ln=Vt.uniforms;if(At.useProgram(Bn.program)&&(xa=!0,ds=!0,Ns=!0),X.id!==V&&(V=X.id,ds=!0),xa||K!==T){At.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),De.setValue(z,"projectionMatrix",T.projectionMatrix),De.setValue(z,"viewMatrix",T.matrixWorldInverse);let Tn=De.map.cameraPosition;Tn!==void 0&&Tn.setValue(z,pe.setFromMatrixPosition(T.matrixWorld)),Ye.logarithmicDepthBuffer&&De.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&De.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,ds=!0,Ns=!0)}if(Vt.needsLights&&(Jn.state.sunShadowMap.length>0&&De.setValue(z,"sunShadowMap",Jn.state.sunShadowMap,he),Jn.state.directionalShadowMap.length>0&&De.setValue(z,"directionalShadowMap",Jn.state.directionalShadowMap,he),Jn.state.spotShadowMap.length>0&&De.setValue(z,"spotShadowMap",Jn.state.spotShadowMap,he),Jn.state.pointShadowMap.length>0&&De.setValue(z,"pointShadowMap",Jn.state.pointShadowMap,he)),Z.isSkinnedMesh){De.setOptional(z,Z,"bindMatrix"),De.setOptional(z,Z,"bindMatrixInverse");let on=Z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),De.setValue(z,"boneTexture",on.boneTexture,he))}Z.isBatchedMesh&&(De.setOptional(z,Z,"batchingTexture"),De.setValue(z,"batchingTexture",Z._matricesTexture,he),De.setOptional(z,Z,"batchingIdTexture"),De.setValue(z,"batchingIdTexture",Z._indirectTexture,he),De.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&De.setValue(z,"batchingColorTexture",Z._colorsTexture,he));let Ai=Q.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&at.update(Z,Q,Bn),(ds||Vt.receiveShadow!==Z.receiveShadow)&&(Vt.receiveShadow=Z.receiveShadow,De.setValue(z,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=Fb()),ds){if(De.setValue(z,"toneMappingExposure",A.toneMappingExposure),Vt.needsLights&&Am(Ln,Ns),Ct&&X.fog===!0&&vt.refreshFogUniforms(Ln,Ct),vt.refreshMaterialUniforms(Ln,X,Dt,te,w.state.transmissionRenderTarget[T.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let on=b,Tn=0;for(let Ji of w.state.lightProbeGridArray)Ji.texture!==null&&(on.textures[Tn]=Ji.texture,on.min[Tn]=Ji.boundingBox.min,on.max[Tn]=Ji.boundingBox.max,on.resolution[Tn]=Ji.resolution,Tn++);for(let Ji in on)on[Ji].length=Tn;Ln.probesSH.value=on.textures,Ln.probesMin.value=on.min,Ln.probesMax.value=on.max,Ln.probesResolution.value=on.resolution}Nr.upload(z,Of(Vt),Ln,he)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Nr.upload(z,Of(Vt),Ln,he),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&De.setValue(z,"center",Z.center),De.setValue(z,"modelViewMatrix",Z.modelViewMatrix),De.setValue(z,"normalMatrix",Z.normalMatrix),De.setValue(z,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let on=X.uniformsGroups;for(let Tn=0,Ji=on.length;Tn<Ji;Tn++){let kf=on[Tn];Zt.update(kf,Bn),Zt.bind(kf,Bn)}}return Bn}function Am(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Rm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,F,Q){let X=ne.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ne.get(T.texture).__webglTexture=F,ne.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Q=ne.get(T);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Q=0){B=T,Y=F,k=Q;let X=null,Z=!1,Ct=!1;if(T){let Tt=ne.get(T);if(Tt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(z.FRAMEBUFFER,Tt.__webglFramebuffer),tt.copy(T.viewport),yt.copy(T.scissor),Ut=T.scissorTest,At.viewport(tt),At.scissor(yt),At.setScissorTest(Ut),V=-1;return}else if(Tt.__webglFramebuffer===void 0)he.setupRenderTarget(T);else if(Tt.__hasExternalTextures)he.rebindTextures(T,ne.get(T.texture).__webglTexture,ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let fe=T.depthTexture;if(Tt.__boundDepthTexture!==fe){if(fe!==null&&ne.has(fe)&&(T.width!==fe.image.width||T.height!==fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Ct=!0);let Xt=ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?X=Xt[F][Q]:X=Xt[F],Z=!0):T.samples>0&&he.useMultisampledRTT(T)===!1?X=ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[Q]:X=Xt,tt.copy(T.viewport),yt.copy(T.scissor),Ut=T.scissorTest}else tt.copy(se).multiplyScalar(Dt).floor(),yt.copy(ve).multiplyScalar(Dt).floor(),Ut=Ee;if(Q!==0&&(X=O),At.bindFramebuffer(z.FRAMEBUFFER,X)&&At.drawBuffers(T,X),At.viewport(tt),At.scissor(yt),At.setScissorTest(Ut),Z){let Tt=ne.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,Q)}else if(Ct){let Tt=F;for(let Ft=0;Ft<T.textures.length;Ft++){let Xt=ne.get(T.textures[Ft]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ft,Xt.__webglTexture,Q,Tt)}}else if(T!==null&&Q!==0){let Tt=ne.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Tt.__webglTexture,Q)}V=-1};function Bf(T){let F=ne.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ye.textureFormatReadable(T.format),F.__typeReadable=Ye.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Q,X,Z,Ct,Ht,Tt=0){if(!(T&&T.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){At.bindFramebuffer(z.FRAMEBUFFER,Ft);try{let Xt=T.textures[Tt],fe=Xt.format,Ce=Xt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Gt=Bf(Xt);if(Gt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&Q>=0&&Q<=T.height-Z&&z.readPixels(F,Q,X,Z,_t.convert(fe),_t.convert(Ce),Ct)}finally{let Xt=B!==null?ne.get(B).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,F,Q,X,Z,Ct,Ht,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ft=Ft[Ht],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(F>=0&&F<=T.width-X&&Q>=0&&Q<=T.height-Z){At.bindFramebuffer(z.FRAMEBUFFER,Ft);let Xt=T.textures[Tt],fe=Xt.format,Ce=Xt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Tt);let Gt=Bf(Xt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.bufferData(z.PIXEL_PACK_BUFFER,Ct.byteLength,z.STREAM_READ),z.readPixels(F,Q,X,Z,_t.convert(fe),_t.convert(Ce),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let xn=B!==null?ne.get(B).__webglFramebuffer:null;At.bindFramebuffer(z.FRAMEBUFFER,xn);let $e=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await o0(z,$e,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Pe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ct),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Pe),z.deleteSync($e),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Q=0){let X=Math.pow(2,-Q),Z=Math.floor(T.image.width*X),Ct=Math.floor(T.image.height*X),Ht=F!==null?F.x:0,Tt=F!==null?F.y:0;he.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,Ht,Tt,Z,Ct),At.unbindTexture()},this.copyTextureToTexture=function(T,F,Q=null,X=null,Z=0,Ct=0){let Ht,Tt,Ft,Xt,fe,Ce,Gt,Pe,xn,$e=T.isCompressedTexture?T.mipmaps[Ct]:T.image;if(Q!==null)Ht=Q.max.x-Q.min.x,Tt=Q.max.y-Q.min.y,Ft=Q.isBox3?Q.max.z-Q.min.z:1,Xt=Q.min.x,fe=Q.min.y,Ce=Q.isBox3?Q.min.z:0;else{let De=Math.pow(2,-Z);Ht=Math.floor($e.width*De),Tt=Math.floor($e.height*De),T.isDataArrayTexture?Ft=$e.depth:T.isData3DTexture?Ft=Math.floor($e.depth*De):Ft=1,Xt=0,fe=0,Ce=0}X!==null?(Gt=X.x,Pe=X.y,xn=X.z):(Gt=0,Pe=0,xn=0);let Ze=_t.convert(F.format),zn=_t.convert(F.type),Vt;F.isData3DTexture?(he.setTexture3D(F,0),Vt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(he.setTexture2DArray(F,0),Vt=z.TEXTURE_2D_ARRAY):(he.setTexture2D(F,0),Vt=z.TEXTURE_2D),At.activeTexture(z.TEXTURE0),At.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),At.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),At.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Jn=At.getParameter(z.UNPACK_ROW_LENGTH),ze=At.getParameter(z.UNPACK_IMAGE_HEIGHT),Ds=At.getParameter(z.UNPACK_SKIP_PIXELS),Bn=At.getParameter(z.UNPACK_SKIP_ROWS),xa=At.getParameter(z.UNPACK_SKIP_IMAGES);At.pixelStorei(z.UNPACK_ROW_LENGTH,$e.width),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,$e.height),At.pixelStorei(z.UNPACK_SKIP_PIXELS,Xt),At.pixelStorei(z.UNPACK_SKIP_ROWS,fe),At.pixelStorei(z.UNPACK_SKIP_IMAGES,Ce);let ds=T.isDataArrayTexture||T.isData3DTexture,Ns=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let De=ne.get(T),Ln=ne.get(F),Ai=ne.get(De.__renderTarget),on=ne.get(Ln.__renderTarget);At.bindFramebuffer(z.READ_FRAMEBUFFER,Ai.__webglFramebuffer),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let Tn=0;Tn<Ft;Tn++)ds&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(T).__webglTexture,Z,Ce+Tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(F).__webglTexture,Ct,xn+Tn)),z.blitFramebuffer(Xt,fe,Xt+Ht,fe+Tt,Gt,Pe,Gt+Ht,Pe+Tt,z.DEPTH_BUFFER_BIT,z.NEAREST);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||ne.has(T)){let De=ne.get(T),Ln=ne.get(F);At.bindFramebuffer(z.READ_FRAMEBUFFER,I),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let Ai=0;Ai<Ft;Ai++)ds?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,De.__webglTexture,Z,Ce+Ai):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,De.__webglTexture,Z),Ns?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ln.__webglTexture,Ct,xn+Ai):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ln.__webglTexture,Ct),Z!==0?z.blitFramebuffer(Xt,fe,Xt+Ht,fe+Tt,Gt,Pe,Gt+Ht,Pe+Tt,z.COLOR_BUFFER_BIT,z.NEAREST):Ns?z.copyTexSubImage3D(Vt,Ct,Gt,Pe,xn+Ai,Xt,fe,Ht,Tt):z.copyTexSubImage2D(Vt,Ct,Gt,Pe,Xt,fe,Ht,Tt);At.bindFramebuffer(z.READ_FRAMEBUFFER,null),At.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ns?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Vt,Ct,Gt,Pe,xn,Ht,Tt,Ft,Ze,zn,$e.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Vt,Ct,Gt,Pe,xn,Ht,Tt,Ft,Ze,$e.data):z.texSubImage3D(Vt,Ct,Gt,Pe,xn,Ht,Tt,Ft,Ze,zn,$e):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ct,Gt,Pe,Ht,Tt,Ze,zn,$e.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ct,Gt,Pe,$e.width,$e.height,Ze,$e.data):z.texSubImage2D(z.TEXTURE_2D,Ct,Gt,Pe,Ht,Tt,Ze,zn,$e);At.pixelStorei(z.UNPACK_ROW_LENGTH,Jn),At.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ze),At.pixelStorei(z.UNPACK_SKIP_PIXELS,Ds),At.pixelStorei(z.UNPACK_SKIP_ROWS,Bn),At.pixelStorei(z.UNPACK_SKIP_IMAGES,xa),Ct===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Vt),At.unbindTexture()},this.initRenderTarget=function(T){ne.get(T).__webglFramebuffer===void 0&&he.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?he.setTextureCube(T,0):T.isData3DTexture?he.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?he.setTexture2DArray(T,0):he.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){Y=0,k=0,B=null,At.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var dn=[{id:"pines",name:"Whispering Pines",sub:"Morning in the evergreen forest",icon:"P",accent:"#5fb86a",music:{root:57,scale:"major",bpm:84,wave:"triangle",pad:"warm"},atmo:{skyTop:4165608,horizon:13625599,fog:13493494,fogNear:30,fogFar:470,sunColor:16773330,sun:3.1,el:36,az:120,hemiSky:10801919,hemiGround:5206080,hemi:1.25,stars:0,aurora:0,cloud:16777215,cloudAmount:.8,exposure:1,lamp:0}},{id:"amber",name:"Amber Hollow",sub:"Golden hour among the maples",icon:"A",accent:"#ec9a3c",music:{root:52,scale:"dorian",bpm:76,wave:"triangle",pad:"warm"},atmo:{skyTop:4946120,horizon:16766882,fog:15780760,fogNear:28,fogFar:450,sunColor:16757342,sun:3.3,el:15,az:245,hemiSky:16766120,hemiGround:8409132,hemi:1.15,stars:0,aurora:0,cloud:16767152,cloudAmount:.6,exposure:1,lamp:.1}},{id:"frost",name:"Frostpeak",sub:"Blue hour under the northern lights",icon:"F",accent:"#8fd3ff",music:{root:62,scale:"lydian",bpm:66,wave:"sine",pad:"glass"},atmo:{skyTop:397110,horizon:8825052,fog:9810136,fogNear:22,fogFar:420,sunColor:16765156,sun:1.7,el:8,az:200,hemiSky:10138864,hemiGround:11453154,hemi:1.5,stars:.85,aurora:1,cloud:11846894,cloudAmount:.35,exposure:1.05,lamp:.45}},{id:"canyon",name:"Red Rock Canyon",sub:"High noon over the painted desert",icon:"R",accent:"#e0703a",music:{root:50,scale:"phrygian",bpm:92,wave:"sawtooth",pad:"dry"},atmo:{skyTop:3114720,horizon:16770752,fog:15782822,fogNear:45,fogFar:520,sunColor:16774108,sun:3.7,el:62,az:185,hemiSky:13690623,hemiGround:11035706,hemi:1.2,stars:0,aurora:0,cloud:16777215,cloudAmount:.25,exposure:1,lamp:0}},{id:"cove",name:"Sunset Cove",sub:"Palm shores and a burning horizon",icon:"C",accent:"#ff7a59",music:{root:55,scale:"mixolydian",bpm:88,wave:"triangle",pad:"warm"},atmo:{skyTop:2834320,horizon:16749920,fog:16757895,fogNear:35,fogFar:500,sunColor:16751184,sun:2.9,el:7,az:285,hemiSky:16765628,hemiGround:5009544,hemi:1.35,stars:.05,aurora:0,cloud:16751242,cloudAmount:.7,exposure:1,lamp:.2}},{id:"candy",name:"Candy Meadows",sub:"Gumdrop hills and rainbow gates",icon:"S",accent:"#ff7ac8",music:{root:60,scale:"pentatonic",bpm:108,wave:"sine",pad:"glass"},atmo:{skyTop:8177919,horizon:16765166,fog:16766448,fogNear:30,fogFar:440,sunColor:16773368,sun:2.9,el:46,az:150,hemiSky:16767231,hemiGround:10939594,hemi:1.45,stars:0,aurora:0,cloud:16770303,cloudAmount:.9,exposure:1.05,lamp:0}},{id:"neon",name:"Neon Metropolis",sub:"Elevated rails above a sleepless city",icon:"N",accent:"#c06bff",music:{root:57,scale:"minorPent",bpm:100,wave:"sawtooth",pad:"dry"},atmo:{skyTop:263452,horizon:4987502,fog:2756680,fogNear:22,fogFar:430,sunColor:9677055,sun:1.1,el:32,az:35,hemiSky:6710976,hemiGround:3021914,hemi:1.3,stars:.45,aurora:0,cloud:5909120,cloudAmount:.4,exposure:1.1,lamp:1}},{id:"hollow",name:"Hollow Hallow",sub:"Mist, moonlight and friendly ghosts",icon:"H",accent:"#7be0b0",music:{root:47,scale:"harmonicMinor",bpm:62,wave:"sine",pad:"glass"},atmo:{skyTop:132106,horizon:1652288,fog:1123888,fogNear:10,fogFar:230,sunColor:12575487,sun:1.25,el:36,az:300,hemiSky:6986924,hemiGround:2241578,hemi:1.4,stars:1,aurora:0,cloud:1847352,cloudAmount:.5,exposure:1.15,lamp:.9}}],ju=[.125,.125,.125,.125,.125,.125,.125,.125],J0=[260,220,260,260,340,260,240,300],tf={R0:1620,terms:[[2,215,.4],[3,150,2.1],[4,82,4],[5,52,1],[7,30,5.2]],wiggle:{k:15,amp:62,phase:1.7},windiness:[.3,.8,1,.35,.12,.5,.15,.6]},K0=[[0,26],[.06,28],[.125,34],[.19,44],[.25,54],[.3,64],[.345,72],[.39,70],[.44,58],[.5,36],[.545,19],[.58,12],[.625,12.5],[.69,16],[.75,22],[.82,26],[.875,25],[.94,27],[1,26]],qe=6,Rc={stations:[{u:.038,zone:0},{u:.184,zone:1},{u:.276,zone:2},{u:.404,zone:3},{u:.526,zone:4},{u:.668,zone:5},{u:.793,zone:6},{u:.924,zone:7}],bridges:[{id:"river",u0:.092,u1:.1125,style:"wood",depth:14,water:!0,zone:0},{id:"gorge",u0:.442,u1:.478,style:"steel",depth:62,water:!0,zone:3},{id:"sea",u0:.556,u1:.604,style:"stone",depth:0,water:!1,zone:4},{id:"city",u0:.755,u1:.872,style:"city",depth:15,water:!1,zone:6}],tunnels:[{id:"amber",u0:.147,u1:.1585,style:"rock",zone:1},{id:"ice",u0:.312,u1:.3455,style:"ice",zone:2},{id:"gum",u0:.706,u1:.7195,style:"candy",zone:5}]};var J=Math.PI*2,Ot=(n,t,e)=>n<t?t:n>e?e:n,Jt=(n,t,e)=>n+(t-n)*e,Xn=(n,t)=>(n%t+t)%t;var dt=(n,t,e)=>{let i=Ot((e-n)/(t-n),0,1);return i*i*(3-2*i)};var rn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));var ep=(n,t,e)=>n<t?Math.min(n+e,t):Math.max(n-e,t);function Ae(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $o(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),(e^e>>>16)>>>0}var Oe=(n,t)=>$o(n|0,t|0)/4294967296,Cc=[1,-1,1,-1,1,-1,0,0],Pc=[1,1,-1,-1,0,0,1,-1];function Ne(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*s*(s*(s*6-15)+10),a=r*r*r*(r*(r*6-15)+10),c=$o(e,i)&7,l=$o(e+1,i)&7,h=$o(e,i+1)&7,u=$o(e+1,i+1)&7,f=Cc[c]*s+Pc[c]*r,d=Cc[l]*(s-1)+Pc[l]*r,m=Cc[h]*s+Pc[h]*(r-1),x=Cc[u]*(s-1)+Pc[u]*(r-1),g=f+(d-f)*o,p=m+(x-m)*o;return(g+(p-g)*a)*1.15}function Xi(n,t,e=4,i=2.03,s=.5){let r=1,o=1,a=0,c=0;for(let l=0;l<e;l++)a+=r*Ne(n*o+l*17.31,t*o+l*9.17),c+=r,r*=s,o*=i;return a/c}function Lc(n,t,e=4){let i=1,s=1,r=0,o=0,a=1;for(let c=0;c<e;c++){let l=1-Math.abs(Ne(n*s+c*31.7,t*s+c*5.3));l=l*l,r+=l*i*a,a=Ot(l*1.6,.2,1),o+=i,i*=.5,s*=2.07}return r/o}var $0=new Qn,Q0=new nn,j0=new L,tp=new L;function G(n=0,t=0,e=0,i=0,s=0,r=0,o=1,a=o,c=o){return $0.set(i,s,r,"YXZ"),Q0.setFromEuler($0),tp.set(n,t,e),j0.set(o,a,c),new $t().compose(tp,Q0,j0)}var Vi=new L,Wi=new L,Ic=new ce,Ob=new ct,zb=new $t;function As(n){return n&&n.isColor?n:Ob.set(n)}var $=class{constructor(){this.p=[],this.n=[],this.c=[]}get triangles(){return this.p.length/9}add(t,e=zb,i=16777215){let s=t.index?t.toNonIndexed():t.clone();s.computeVertexNormals(),Ic.getNormalMatrix(e);let r=s.attributes.position,o=s.attributes.normal,a=typeof i=="function",c=null;if(!a){let l=As(i);c=[l.r,l.g,l.b]}for(let l=0;l<r.count;l++)if(Vi.fromBufferAttribute(r,l).applyMatrix4(e),Wi.fromBufferAttribute(o,l).applyMatrix3(Ic).normalize(),this.p.push(Vi.x,Vi.y,Vi.z),this.n.push(Wi.x,Wi.y,Wi.z),a){let h=As(i(Vi,Wi,l));this.c.push(h.r,h.g,h.b)}else this.c.push(c[0],c[1],c[2]);return s.dispose(),this}box(t,e,i,s,r,o,a=16777215){let c=h=>a&&!a.isColor&&typeof a=="object"?As(a[h]??a.side??a.all??16777215):As(a),l=[["px",1,0,0,[s,e,o],[s,e,i],[s,r,i],[s,r,o]],["nx",-1,0,0,[t,e,i],[t,e,o],[t,r,o],[t,r,i]],["top",0,1,0,[t,r,o],[s,r,o],[s,r,i],[t,r,i]],["bottom",0,-1,0,[t,e,i],[s,e,i],[s,e,o],[t,e,o]],["pz",0,0,1,[t,e,o],[s,e,o],[s,r,o],[t,r,o]],["nz",0,0,-1,[s,e,i],[t,e,i],[t,r,i],[s,r,i]]];for(let h of l){let u=c(h[0]),[f,d,m]=[h[1],h[2],h[3]],x=[h[4],h[5],h[6],h[7]];for(let g of[0,1,2,0,2,3]){let p=x[g];this.p.push(p[0],p[1],p[2]),this.n.push(f,d,m),this.c.push(u.r,u.g,u.b)}}return this}boxC(t,e,i,s,r,o,a){return this.box(t-s/2,e-r/2,i-o/2,t+s/2,e+r/2,i+o/2,a)}boxM(t,e,i,s,r){let o=new yn(e,i,s);return this.add(o,t,r)}cyl(t,e,i,s,r,o,a,c,l=0,h=0,u=0){return this.add(new me(s,r,o,a),G(t,e,i,l,h,u),c)}cone(t,e,i,s,r,o,a,c=0,l=0,h=0){return this.add(new de(s,r,o),G(t,e,i,c,l,h),a)}sphere(t,e,i,s,r,o=1,a=1,c=1,l=1){return this.add(new Ke(s,o),G(t,e,i,0,0,0,a,c,l),r)}quad(t,e,i,s,r){let o=As(r),a=Vi.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).clone(),c=Wi.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]).clone(),l=a.cross(c).normalize();for(let h of[t,e,i,t,i,s])this.p.push(h[0],h[1],h[2]),this.n.push(l.x,l.y,l.z),this.c.push(o.r,o.g,o.b);return this}tri(t,e,i,s){let r=As(s),o=new L(e[0]-t[0],e[1]-t[1],e[2]-t[2]),a=new L(i[0]-t[0],i[1]-t[1],i[2]-t[2]),c=o.cross(a).normalize();for(let l of[t,e,i])this.p.push(l[0],l[1],l[2]),this.n.push(c.x,c.y,c.z),this.c.push(r.r,r.g,r.b);return this}boxO(t,e,i,s,r,o,a,c=16777215,l=!1){let h=[e.x??e[0],e.y??e[1],e.z??e[2]],u=[i.x??i[0],i.y??i[1],i.z??i[2]],f=[s.x??s[0],s.y??s[1],s.z??s[2]],d=[t.x??t[0],t.y??t[1],t.z??t[2]],m=(A,R,D)=>[d[0]+h[0]*r*A+u[0]*o*R+f[0]*a*D,d[1]+h[1]*r*A+u[1]*o*R+f[1]*a*D,d[2]+h[2]*r*A+u[2]*o*R+f[2]*a*D],x=A=>c&&!c.isColor&&typeof c=="object"?As(c[A]??c.side??c.all??16777215):As(c),g=A=>[-A[0],-A[1],-A[2]],p=m(-1,-1,-1),y=m(1,-1,-1),v=m(1,1,-1),b=m(-1,1,-1),S=m(-1,-1,1),w=m(1,-1,1),_=m(1,1,1),M=m(-1,1,1),P=[["top",u,[b,M,_,v]],["px",h,[y,w,_,v]],["nx",g(h),[S,p,b,M]],["pz",f,[w,S,M,_]],["nz",g(f),[p,y,v,b]]];l||P.push(["bottom",g(u),[p,S,w,y]]);for(let[A,R,D]of P){let O=x(A);for(let I of[0,1,2,0,2,3])this.p.push(D[I][0],D[I][1],D[I][2]),this.n.push(R[0],R[1],R[2]),this.c.push(O.r,O.g,O.b)}return this}beam(t,e,i,s,r=16777215,o=null){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],c=Math.hypot(a[0],a[1],a[2]);if(c<1e-5)return this;a[0]/=c,a[1]/=c,a[2]/=c;let l=o?o.x??o[0]:0,h=o?o.y??o[1]:1,u=o?o.z??o[2]:0,f=[a[1]*u-a[2]*h,a[2]*l-a[0]*u,a[0]*h-a[1]*l],d=Math.hypot(f[0],f[1],f[2]);d<.001&&(l=1,h=0,u=0,f=[a[1]*u-a[2]*h,a[2]*l-a[0]*u,a[0]*h-a[1]*l],d=Math.hypot(f[0],f[1],f[2])),f=[f[0]/d,f[1]/d,f[2]/d];let m=[f[1]*a[2]-f[2]*a[1],f[2]*a[0]-f[0]*a[2],f[0]*a[1]-f[1]*a[0]];return this.boxO([(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2],f,m,a,i/2,s/2,c/2,r,!1)}append(t,e){if(!e)return this.p.push(...t.p),this.n.push(...t.n),this.c.push(...t.c),this;Ic.getNormalMatrix(e);for(let i=0;i<t.p.length;i+=3)Vi.set(t.p[i],t.p[i+1],t.p[i+2]).applyMatrix4(e),Wi.set(t.n[i],t.n[i+1],t.n[i+2]).applyMatrix3(Ic).normalize(),this.p.push(Vi.x,Vi.y,Vi.z),this.n.push(Wi.x,Wi.y,Wi.z);for(let i=0;i<t.c.length;i++)this.c.push(t.c[i]);return this}build(){let t=new Je;return t.setAttribute("position",new Be(new Float32Array(this.p),3)),t.setAttribute("normal",new Be(new Float32Array(this.n),3)),t.setAttribute("color",new Be(new Float32Array(this.c),3)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},vn={lit:new fn({vertexColors:!0}),litDouble:new fn({vertexColors:!0,side:Pn}),glow:new un({vertexColors:!0}),glowDouble:new un({vertexColors:!0,side:Pn})};var np=1.435;function Bb(n,t){let e=t.length,i=Xn(n,1)*e-.5,s=Math.floor(i),r=i-s,o=t[Xn(s,e)],a=t[Xn(s+1,e)];return o+(a-o)*(r*r*(3-2*r))}function kb(n,t=tf){let e=t.R0;for(let[i,s,r]of t.terms)e+=s*Math.cos(i*n+r);return e+=t.wiggle.amp*Bb(n/J,t.windiness)*Math.cos(t.wiggle.k*n+t.wiggle.phase),e}function Hb(n=K0){let t=n.slice(0,-1),e=t.length,i=t.map(o=>o[0]),s=t.map(o=>o[1]),r=[];for(let o=0;o<e;o++){let a=(o+e-1)%e,c=(o+1)%e,l=i[a]+(a>o?-1:0),h=i[c]+(c<o?1:0),u=s[o]-s[a],f=s[c]-s[o],d=(s[c]-s[a])/(h-l);u*f<=0&&(d=0),r.push(d)}return function(a){a=Xn(a,1);let c=0;for(let g=0;g<e;g++)i[g]<=a&&(c=g);let l=(c+1)%e,h=i[c],f=(l===0?i[0]+1:i[l])-h,d=(a-h)/f,m=d*d,x=m*d;return(2*x-3*m+1)*s[c]+(x-2*m+d)*f*r[c]+(-2*x+3*m)*s[l]+(x-m)*f*r[l]}}var ip=(n,t)=>n+2048<<12|t+2048,Qo=class{constructor(t,e,i,s,r){this.cell=t,this.step=e,this.m=new Map;for(let o=0;o<r;o+=e){let a=ip(Math.floor(i[o]/t),Math.floor(s[o]/t)),c=this.m.get(a);c||this.m.set(a,c=[]),c.push(o)}}};function In(){return{pos:new L,tan:new L,right:new L,up:new L,bank:0,curv:0,grade:0}}var Dc=class{constructor(t=tf){this.P=t,this.build(),this.placeFeatures()}build(){let t=this.P,e=36e3,i=new Float64Array(e+1),s=new Float64Array(e+1),r=new Float64Array(e+1);for(let B=0;B<=e;B++){let V=B/e*J,K=kb(V,t);i[B]=K*Math.cos(V),s[B]=K*Math.sin(V),B&&(r[B]=r[B-1]+Math.hypot(i[B]-i[B-1],s[B]-s[B-1]))}let o=r[e],a=Math.round(o/2),c=o/a;this.L=o,this.n=a,this.ds=c;let l=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a),f=0,d=Hb();for(let B=0;B<a;B++){let V=B*c;for(;f<e-1&&r[f+1]<V;)f++;let K=(V-r[f])/Math.max(1e-9,r[f+1]-r[f]);l[B]=i[f]+(i[f+1]-i[f])*K,u[B]=s[f]+(s[f+1]-s[f])*K,h[B]=d(B/a)}this.px=l,this.py=h,this.pz=u;let m=new Float32Array(a),x=new Float32Array(a),g=new Float32Array(a),p=new Float32Array(a),y=new Float32Array(a);for(let B=0;B<a;B++){let V=(B+a-1)%a,K=(B+1)%a,tt=l[K]-l[V],yt=h[K]-h[V],Ut=u[K]-u[V],j=Math.hypot(tt,yt,Ut);m[B]=tt/j,x[B]=yt/j,g[B]=Ut/j;let xt=Math.hypot(tt,Ut);p[B]=tt/xt,y[B]=Ut/xt}let v=new Float32Array(a);for(let B=0;B<a;B++){let V=(B+a-2)%a,K=(B+2)%a,tt=p[K]-p[V],yt=y[K]-y[V];v[B]=(tt*-y[B]+yt*p[B])/(4*c)}let b=(B,V)=>{let K=new Float32Array(a);for(let tt=0;tt<a;tt++){let yt=0;for(let Ut=-V;Ut<=V;Ut++)yt+=B[(tt+Ut+a)%a];K[tt]=yt/(2*V+1)}return K};this.kappa=b(v,6);let S=b(this.kappa,10),w=new Float32Array(a),_=new Float32Array(a),M=new Float32Array(a),P=new Float32Array(a),A=new Float32Array(a),R=new Float32Array(a),D=new Float32Array(a);for(let B=0;B<a;B++){let V=Ot(S[B]*30,-.14,.14);D[B]=V;let K=-g[B],tt=m[B],yt=Math.hypot(K,tt);K/=yt,tt/=yt;let Ut=new L(K,0,tt).cross(new L(m[B],x[B],g[B])),j=Math.cos(V),xt=Math.sin(V);P[B]=Ut.x*j+K*xt,A[B]=Ut.y*j,R[B]=Ut.z*j+tt*xt,w[B]=K*j-Ut.x*xt,_[B]=-Ut.y*xt,M[B]=tt*j-Ut.z*xt}this.tx=m,this.ty=x,this.tz=g,this.rx=w,this.ry=_,this.rz=M,this.ux=P,this.uy=A,this.uz=R,this.bank=D,this.grids=[new Qo(48,1,l,u,a),new Qo(192,8,l,u,a),new Qo(768,32,l,u,a)],this._best=-1,this._bd=1/0,this.zoneStart=[];let O=0;for(let B=0;B<8;B++)this.zoneStart.push(O*o),O+=ju[B];let I=1e9,H=-1e9,Y=1e9,k=-1e9;for(let B=0;B<a;B++)I=Math.min(I,l[B]),H=Math.max(H,l[B]),Y=Math.min(Y,u[B]),k=Math.max(k,u[B]);this.bounds={minX:I,maxX:H,minZ:Y,maxZ:k}}findStraight(t,e,i){let s=t,r=1/0,o=10;for(let a=-e;a<=e;a+=o){let c=t+a,l=0;for(let h=-i/2;h<=i/2;h+=8){let u=Xn(Math.round((c+h)/this.ds),this.n);l=Math.max(l,Math.abs(this.kappa[u])*1e3,Math.abs(this.ty[u])*8)}l+=Math.abs(a)*8e-4,l<r&&(r=l,s=c)}return s}placeFeatures(){let t=this.L;this.stations=Rc.stations.map((e,i)=>{let s=this.findStraight(e.u*t,360,200);return{...e,index:i,sc:s,len:118,s0:s-59,s1:s+59,stopS:s+40,name:dn[e.zone].name}}),this.bridges=Rc.bridges.map(e=>({...e,s0:e.u0*t,s1:e.u1*t,sc:(e.u0+e.u1)/2*t})),this.tunnels=Rc.tunnels.map(e=>({...e,s0:e.u0*t,s1:e.u1*t,sc:(e.u0+e.u1)/2*t}))}wrap(t){return Xn(t,this.L)}delta(t,e){let i=Xn(t-e,this.L);return i>this.L/2&&(i-=this.L),i}frameAt(t,e){let i=this.n,s=Xn(t,this.L)/this.ds,r=Math.floor(s),o=s-r;r>=i&&(r=i-1);let a=(r+1)%i;return e.pos.set(Jt(this.px[r],this.px[a],o),Jt(this.py[r],this.py[a],o),Jt(this.pz[r],this.pz[a],o)),e.tan.set(Jt(this.tx[r],this.tx[a],o),Jt(this.ty[r],this.ty[a],o),Jt(this.tz[r],this.tz[a],o)).normalize(),e.right.set(Jt(this.rx[r],this.rx[a],o),Jt(this.ry[r],this.ry[a],o),Jt(this.rz[r],this.rz[a],o)).normalize(),e.up.set(Jt(this.ux[r],this.ux[a],o),Jt(this.uy[r],this.uy[a],o),Jt(this.uz[r],this.uz[a],o)).normalize(),e.bank=Jt(this.bank[r],this.bank[a],o),e.curv=Jt(this.kappa[r],this.kappa[a],o),e.grade=e.tan.y/Math.max(1e-4,Math.hypot(e.tan.x,e.tan.z)),e}elevAt(t){let e=Xn(t,this.L)/this.ds,i=Math.floor(e)%this.n,s=(i+1)%this.n;return Jt(this.py[i],this.py[s],e-Math.floor(e))}_scan(t,e,i){let s=Math.floor(e/t.cell),r=Math.floor(i/t.cell),o=this.px,a=this.pz,c=-1,l=1/0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=t.m.get(ip(s+h,r+u));if(f)for(let d=0;d<f.length;d++){let m=f[d],x=o[m]-e,g=a[m]-i,p=x*x+g*g;p<l&&(l=p,c=m)}}this._best=c,this._bd=l}nearest(t,e,i){let s=this.n,r=this.px,o=this.pz,a=-1,c=1;if(this._scan(this.grids[0],t,e),this._best>=0&&this._bd<2304)a=this._best,c=1;else if(this._scan(this.grids[1],t,e),this._best>=0&&this._bd<36864)a=this._best,c=8;else if(this._scan(this.grids[2],t,e),this._best>=0)a=this._best,c=32;else{let g=1/0;for(let p=0;p<s;p+=32){let y=r[p]-t,v=o[p]-e,b=y*y+v*v;b<g&&(g=b,a=p)}c=32}let l=a,h=1/0;if(c>1)for(let g=-c;g<=c;g++){let p=(a+g+s)%s,y=r[p]-t,v=o[p]-e,b=y*y+v*v;b<h&&(h=b,l=p)}let u=1/0,f=0,d=0,m=0,x=0;for(let g=-1;g<=0;g++){let p=(l+g+s)%s,y=(p+1)%s,v=r[p],b=o[p],S=r[y]-v,w=o[y]-b,_=((t-v)*S+(e-b)*w)/(S*S+w*w);_=Ot(_,0,1);let M=v+S*_,P=b+w*_,A=(t-M)*(t-M)+(e-P)*(e-P);if(A<u){u=A,x=p,f=(p+_)*this.ds,d=Jt(this.py[p],this.py[y],_);let R=-w,D=S;m=((t-M)*R+(e-P)*D)/Math.hypot(R,D)}}return i.d=Math.sqrt(u),i.s=f,i.y=d,i.lat=m,i.i=x,i}zoneWeights(t,e){let i=this.L,s=(o,a)=>{let c=J0[o%8]*.5;return dt(-c,c,a)},r=0;for(let o=0;o<8;o++){let a=this.delta(t,this.zoneStart[o]),c=(o+1)%8,l=this.delta(t,this.zoneStart[c]),h=Math.max(0,s(o,a)-s(c,l));e[o]=h,r+=h}if(r<1e-6)e.fill(0),e[this.zoneAt(t)]=1;else for(let o=0;o<8;o++)e[o]/=r;return e}zoneAt(t){let e=Xn(t,this.L)/this.L,i=0;for(let s=0;s<8;s++)if(i+=ju[s],e<i)return s;return 7}bridgeInfo(t){for(let e of this.bridges){let i=e.style==="city"?260:e.style==="stone"?140:e.style==="steel"?50:40,s=this.delta(t,e.s0),r=this.delta(t,e.s1);if(s<0||r>0)continue;let o=dt(0,i,s)*dt(0,i,-r);return{b:e,m:o,a:this.delta(t,e.sc),a0:s,e:r}}return null}tunnelInfo(t){for(let e of this.tunnels){let i=this.delta(t,e.s0),s=this.delta(t,e.s1);if(i>-80&&s<80){let r=dt(-3,14,i)*(1-dt(-14,3,s));return{t:e,m:r,a:i,e:s}}}return null}stationMask(t){let e=0;for(let i of this.stations){let s=Math.abs(this.delta(t,i.sc));e=Math.max(e,1-dt(i.len/2,i.len/2+70,s))}return e}nextStation(t){let e=null,i=1/0;for(let s of this.stations){let r=Xn(s.stopS-t,this.L);r<i&&(i=r,e=s)}return{station:e,dist:i}}};var _e=96,qn=32,ti=_e/qn,re=n=>{let t=new ct(n);return[t.r,t.g,t.b]},Le=(n,t,e,i)=>(n[0]=t[0]+(e[0]-t[0])*i,n[1]=t[1]+(e[1]-t[1])*i,n[2]=t[2]+(e[2]-t[2])*i,n),oe={grassA:re(5217596),grassB:re(3899699),meadow:re(7517772),needle:re(3962675),dirt:re(8216640),gravel:re(9275259),rock:re(8093046),mud:re(5917240),autumnA:re(10259502),autumnB:re(12088366),autumnLitter:re(13194538),autumnGrass:re(8363066),autumnRock:re(9075304),snowA:re(15988991),snowB:re(13886199),snowRock:re(6910090),snowDirty:re(14542319),ice:re(11458802),sand:re(15254402),band:[re(13198138),re(14715468),re(11028524),re(15778426),re(13792330),re(12081716),re(15311710)],canyonFloor:re(9654319),beachSand:re(15916192),wetSand:re(13810048),deepSea:re(1470870),shallowSea:re(8378064),jungle:re(3116874),dune:re(9228400),coastRock:re(9079438),candy:[re(16752331),re(10217471),re(12185768),re(16770447),re(13805823),re(16759183)],cream:re(16773596),asphalt:re(3684944),line:re(6975382),dash:re(13218378),park:re(2783836),concrete:re(5264238),moss:re(3822146),moss2:re(5262960),path:re(5983041),hollowRock:re(6975608)},Nc=[0,0,0];var Fc=class{constructor(t){this.track=t,this.info={d:0,s:0,y:0,lat:0,i:0},this.w=new Float32Array(8),this.last={h:0,d:0,s:0,ty:0,lat:0,flat:0,bridge:0,tunnel:0,dome:0,domeId:0,river:0},this._dome={h:0,id:0};for(let e of t.bridges)e.water&&(e.waterY=t.elevAt(e.sc)-e.depth+3.6)}zoneHeight(t,e,i,s,r,o,a){let c=Ne(e*.045+11.3,i*.045-4.1);switch(t){case 0:{let l=Xi(e*.0029,i*.0029,4)*.5+.5,h=52*Math.pow(l,1.45)*dt(12,115,s);return o+h+1.9*c*dt(5,26,s)}case 1:{let l=Xi(e*.0034+40,i*.0034,4)*.5+.5,h=Lc(e*.0042+9,i*.0042,3),u=62*Math.pow(l,1.3)*dt(10,95,s)+34*h*dt(30,150,s);return o+u+2.4*c*dt(5,26,s)}case 2:{let l=Lc(e*.0021+7,i*.0021+3,5),h=250*Math.pow(l,1.8)*dt(14,150,s);return o+h+3.2*c*dt(4,30,s)+12*Xi(e*.01,i*.01,2)*dt(20,110,s)}case 3:{let l=Xi(e*.0033+5,i*.0033+17,3)*.5+.5,h=Ot(l*5.2-.3,0,5),u=Math.floor(h),f=h-u,m=108*((u+dt(.5,.88,f))/5)*dt(13,62,s);return o+m+2.4*c*dt(6,30,s)}case 4:{let l=Ne(a*.0042,3.3)*14,h=r+l,u=o-.6,f;if(h>=0)f=u-(u-(qe-.9))*dt(3,56,h)-20*dt(90,340,h),f+=.9*c*dt(60,120,h);else{let d=Xi(e*.0055+70,i*.0055,3)*.5+.5;f=u+(3+40*Math.pow(d,1.5))*dt(14,105,-h)+1.4*c*dt(5,30,-h),f=Math.max(f,qe+.35)}return f}case 5:{let l=this.candyDomes(e,i),h=l.h*dt(9,70,s);return this._dome.h=l.h,this._dome.id=l.id,o-.4+h+.9*c*dt(5,24,s)}case 6:{let l=26*dt(380,1100,s)*(Xi(e*.004,i*.004,3)*.5+.6);return o-15.2+l+.3*c}case 7:{let l=Xi(e*.0037+90,i*.0037+20,4)*.5+.5,h=Lc(e*.0055,i*.0055+40,3),u=40*Math.pow(l,1.5)*dt(10,100,s)+26*Math.pow(h,2.4)*dt(40,190,s);return o+u+3*c*dt(5,28,s)}}return o}candyDomes(t,e){let s=Math.floor(t/120),r=Math.floor(e/120),o=0,a=0;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let h=s+c,u=r+l,f=Oe(h,u*7+1),d=Oe(h*13+5,u),m=Oe(h+71,u*3+9),x=Oe(h*5+2,u*11+8),g=(h+.2+.6*f)*120,p=(u+.2+.6*d)*120,y=36+m*46,v=t-g,b=e-p,S=(v*v+b*b)/(y*y);if(S<1){let w=(20+x*52)*Math.pow(1-S,.62);w>o&&(o=w,a=h*31+u*17&65535)}}return{h:o,id:a}}height(t,e){let i=this.track,s=this.info,r=this.w,o=this.last;i.nearest(t,e,s);let a=s.d,c=s.s,l=s.y,h=s.lat;i.zoneWeights(c,r);let u=0,f=0,d=0;for(let M=0;M<8;M++){let P=r[M];P>.003&&(u+=P*this.zoneHeight(M,t,e,a,h,l,c),M===5&&(f=this._dome.h,d=this._dome.id))}let m=0,x=i.bridgeInfo(c),g=0;if(x){let M=x.b;if(m=x.m,M.style==="sea"){let P=qe-3.8-9*dt(0,140,a)+.7*Ne(t*.03,e*.03);u=Jt(u,P,x.m)}else if(M.depth>0&&M.style!=="city"){let P=(M.s1-M.s0)/2,A=1-dt(P*(M.style==="steel"?.62:.4),P*1.02,Math.abs(x.a)),R=1-dt(M.style==="steel"?150:90,M.style==="steel"?420:240,a);u-=M.depth*A*R*(M.style==="steel",1),g=A*R}}let p=0,y=0,v=i.tunnelInfo(c);if(v){let M=v.t.s1-v.t.s0,P=dt(-58,-8,v.a)*(1-dt(8,58,v.e));if(P>.001){let A=Ot(v.a/M,0,1),R=Math.sin(A*Math.PI),D=1-dt(14,120,a),O=(12+24*R*(v.t.style==="ice"?1.3:.7))*P*D;u=Math.max(u,l+O)}y=dt(-1.5,1.5,v.a)*(1-dt(-1.5,1.5,v.e)),p=P}let b=i.stationMask(c),S=12+26*b,w=(1-dt(4.6,S,a))*(1-m)*(1-y),_=Jt(u,l-.62-0*b,w);return o.h=_,o.d=a,o.s=c,o.ty=l,o.lat=h,o.flat=w,o.bridge=m,o.tunnel=p,o.dome=f,o.domeId=d,o.river=g,_}heightAt(t,e){return this.height(t,e)}colorFor(t,e,i,s,r){let o=this.w,a=this.last,c=Ne(t*.021+3.1,e*.021+8.2),l=Ne(t*.07-9.4,e*.07+1.7),h=0,u=0,f=0,d=0;for(let x=0;x<8;x++){let g=o[x];g<.003||(this.zoneColor(x,t,e,i,s,a,c,l,Nc),h+=Nc[0]*g,u+=Nc[1]*g,f+=Nc[2]*g,d+=g)}h/=d,u/=d,f/=d;let m=(1-dt(3.2,6.5,a.d))*(1-a.bridge);m>.01&&(h=Jt(h,oe.gravel[0],m*.8),u=Jt(u,oe.gravel[1],m*.8),f=Jt(f,oe.gravel[2],m*.8)),r[0]=h,r[1]=u,r[2]=f}zoneColor(t,e,i,s,r,o,a,c,l){let h=dt(.5,.85,r);switch(t){case 0:{Le(l,oe.grassB,oe.grassA,a*.5+.5),Le(l,l,oe.needle,dt(0,.7,c)*.5*dt(8,30,o.d)),Le(l,l,oe.meadow,dt(.35,.7,a)*.7),Le(l,l,oe.dirt,dt(.45,.8,c)*.5),Le(l,l,oe.rock,h),o.river>.01&&s<o.ty-8&&Le(l,l,oe.mud,.6*o.river);break}case 1:{Le(l,oe.autumnA,oe.autumnB,a*.5+.5),Le(l,l,oe.autumnLitter,dt(.1,.7,c)*.5),Le(l,l,oe.autumnGrass,dt(.45,.8,-a)*.55),Le(l,l,oe.autumnRock,h);break}case 2:{Le(l,oe.snowA,oe.snowB,Ot(a*.5+.5,0,1)*.8),Le(l,l,oe.snowDirty,(1-dt(4,16,o.d))*.8),Le(l,l,oe.snowRock,dt(.62,1,r));break}case 3:{let u=(s+a*2)*.32,f=Math.floor(u),d=u-f,m=oe.band[(f%7+7)%7],x=oe.band[((f+1)%7+7)%7];Le(l,m,x,dt(.8,1,d)*.6),Le(l,l,oe.sand,(1-dt(.18,.5,r))*.82),o.river>.01&&Le(l,l,oe.canyonFloor,o.river*.45*(1-dt(.3,.7,r))),Le(l,l,oe.dirt,dt(.5,.9,c)*.2);break}case 4:{let u=qe-s;if(u>0)Le(l,oe.beachSand,oe.shallowSea,dt(0,1.4,u)),Le(l,l,oe.deepSea,dt(1.2,9,u));else{let f=-u;Le(l,oe.wetSand,oe.beachSand,dt(0,.8,f)),(o.lat<-10||f>3.5)&&(Le(l,l,oe.dune,dt(2.5,5,f)*.9),Le(l,l,oe.jungle,dt(14,40,-o.lat)*(.5+.5*a))),Le(l,l,oe.coastRock,h)}break}case 5:{let u=oe.candy[(o.domeId%6+6)%6],f=o.dome;Le(l,oe.cream,u,dt(.5,6,f)),Le(l,l,oe.candy[((o.domeId>>3)%6+6)%6],dt(.1,.8,a)*.25*dt(3,14,f)),Le(l,l,oe.cream,(1-dt(6,22,o.d))*.5);break}case 6:{let u=(e%96+96)%96,f=(i%96+96)%96;Le(l,oe.asphalt,oe.concrete,dt(-.2,.6,a)*.5),Math.min(u<7?1:0,1)+Math.min(f<7?1:0,1)>0?(Le(l,oe.asphalt,oe.line,.25),(u>3.2&&u<3.8||f>3.2&&f<3.8)&&Le(l,l,oe.dash,.9)):Oe(Math.floor(e/96),Math.floor(i/96))<.14?Le(l,oe.park,oe.moss,a*.5+.3):Le(l,oe.concrete,oe.asphalt,.45+c*.2);break}case 7:{Le(l,oe.moss,oe.moss2,a*.5+.5),Le(l,l,oe.path,dt(.4,.8,c)*.5),Le(l,l,oe.hollowRock,h);break}}return l}},ef=new fn({vertexColors:!0,flatShading:!0});ef.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWP;
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }`).replace("#include <color_fragment>",`#include <color_fragment>
      float nz = h21(floor(vWP * 0.9)) * 0.55 + h21(floor(vWP * 0.23)) * 0.45;
      float nf = 1.0 - smoothstep(40.0, 140.0, length(vViewPosition));
      diffuseColor.rgb *= 1.0 + (nz - 0.5) * 0.16 * nf;`)};var Gb=`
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
}`,Vb=`
#include <fog_pars_fragment>
uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uSkyTint;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
varying float vDepth;
varying vec3 vWorld;
float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
void main() {
  float depthT = smoothstep(0.0, 6.0, vDepth);
  vec3 col = mix(uShallow, uDeep, depthT);
  vec3 vdir = normalize(vWorld - cameraPosition);
  // faceted ripple normal
  vec2 q = vWorld.xz * 0.5;
  float t = uTime * 0.6;
  vec3 n = normalize(vec3(sin(q.x * 1.7 + t) * 0.12 + sin(q.y * 2.3 - t * 1.3) * 0.08, 1.0, cos(q.y * 1.9 + t * 0.8) * 0.12 + cos(q.x * 2.9 - t) * 0.07));
  float fres = pow(1.0 - clamp(dot(-vdir, n), 0.0, 1.0), 3.0);
  col = mix(col, uSkyTint, clamp(fres * 0.7, 0.0, 0.85));
  vec3 hv = normalize(uSunDir - vdir);
  float spec = pow(max(dot(n, hv), 0.0), 140.0);
  col += uSunColor * spec * 1.4;
  float foam = smoothstep(0.7, 0.05, vDepth) * (0.5 + 0.5 * sin(vWorld.x * 0.9 + vWorld.z * 0.8 + uTime * 2.0));
  col = mix(col, vec3(1.0), foam * 0.55);
  float alpha = clamp(smoothstep(-0.05, 0.35, vDepth) * (0.62 + depthT * 0.3) + fres * 0.2, 0.0, 0.94);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function sp(){return new Cn({uniforms:vc.merge([It.fog,{uTime:{value:0},uShallow:{value:new ct(5820628)},uDeep:{value:new ct(745364)},uSkyTint:{value:new ct(12574975)},uSunDir:{value:new L(.4,.6,.3).normalize()},uSunColor:{value:new ct(16773328)}}]),vertexShader:Gb,fragmentShader:Vb,transparent:!0,depthWrite:!1,fog:!0})}var Uc=[0,0,0];function rp(n,t,e){let i=t*_e,s=e*_e,r=qn+1,o=qn+3,a=new Float32Array(o*o),c=new Float32Array(o*o*8),l=new Float32Array(o*o*10),h=n.last;for(let v=0;v<o;v++)for(let b=0;b<o;b++){let S=v*o+b;a[S]=n.height(i+(b-1)*ti,s+(v-1)*ti);for(let _=0;_<8;_++)c[S*8+_]=n.w[_];let w=S*10;l[w]=h.d,l[w+1]=h.s,l[w+2]=h.ty,l[w+3]=h.lat,l[w+4]=h.flat,l[w+5]=h.bridge,l[w+6]=h.dome,l[w+7]=h.domeId,l[w+8]=h.river,l[w+9]=h.tunnel}let u=new Float32Array(r*r*3),f=new Float32Array(r*r*3),d=new Float32Array(r*r*3),m=1e9,x=-1e9;for(let v=0;v<r;v++)for(let b=0;b<r;b++){let S=v*r+b,w=(v+1)*o+(b+1),_=a[w],M=i+b*ti,P=s+v*ti;u[S*3]=M,u[S*3+1]=_,u[S*3+2]=P;let A=a[(v+1)*o+b]-a[(v+1)*o+b+2],R=a[v*o+b+1]-a[(v+2)*o+b+1],D=1/(2*ti),O=A*D,I=R*D,H=Math.hypot(O,I),Y=Math.hypot(O,1,I);f[S*3]=O/Y,f[S*3+1]=1/Y,f[S*3+2]=I/Y,m=Math.min(m,_),x=Math.max(x,_);for(let B=0;B<8;B++)n.w[B]=c[w*8+B];let k=w*10;h.d=l[k],h.s=l[k+1],h.ty=l[k+2],h.lat=l[k+3],h.flat=l[k+4],h.bridge=l[k+5],h.dome=l[k+6],h.domeId=l[k+7],h.river=l[k+8],h.tunnel=l[k+9],n.colorFor(M,P,_,H,Uc),d[S*3]=Uc[0],d[S*3+1]=Uc[1],d[S*3+2]=Uc[2]}let g=new Uint32Array(qn*qn*6),p=0;for(let v=0;v<qn;v++)for(let b=0;b<qn;b++){let S=v*r+b,w=S+1,_=S+r,M=_+1;(b+v&1)===0?(g[p++]=S,g[p++]=_,g[p++]=w,g[p++]=w,g[p++]=_,g[p++]=M):(g[p++]=S,g[p++]=_,g[p++]=M,g[p++]=S,g[p++]=M,g[p++]=w)}let y=new Je;return y.setAttribute("position",new Be(u,3)),y.setAttribute("normal",new Be(f,3)),y.setAttribute("color",new Be(d,3)),y.setIndex(new Be(g,1)),y.boundingSphere=new di(new L(i+_e/2,(m+x)/2,s+_e/2),Math.hypot(_e/2,_e/2,(x-m)/2)+2),y.boundingBox=new yi(new L(i,m,s),new L(i+_e,x,s+_e)),{geometry:y,minH:m,maxH:x,heights:a,EW:c,EX:l,x0:i,z0:s,cx:t,cz:e}}function op(n,t,e){let i=qn+3,s=(t-n.x0)/ti+1,r=(e-n.z0)/ti+1,o=Ot(Math.floor(s),0,i-2),a=Ot(Math.floor(r),0,i-2),c=s-o,l=r-a,h=n.heights,u=h[a*i+o],f=h[a*i+o+1],d=h[(a+1)*i+o],m=h[(a+1)*i+o+1];return Jt(Jt(u,f,c),Jt(d,m,c),l)}function ap(n,t){let e=qn+3,i=qn+1,s=new Float32Array(i*i*3),r=new Float32Array(i*i),o=!1;for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=l*i+h,f=n.heights[(l+1)*e+(h+1)];s[u*3]=n.x0+h*ti,s[u*3+1]=t,s[u*3+2]=n.z0+l*ti,r[u]=t-f,r[u]>.02&&(o=!0)}if(!o)return null;let a=[];for(let l=0;l<qn;l++)for(let h=0;h<qn;h++){let u=l*i+h,f=u+1,d=u+i,m=d+1;r[u]<-.3&&r[f]<-.3&&r[d]<-.3&&r[m]<-.3||a.push(u,d,f,f,d,m)}if(!a.length)return null;let c=new Je;return c.setAttribute("position",new Be(s,3)),c.setAttribute("depth",new Be(r,1)),c.setIndex(a),c.boundingSphere=new di(new L(n.x0+_e/2,t,n.z0+_e/2),_e*.75),c}var Oc=Math.PI/180,Wb=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`,Xb=`
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uStars;
uniform float uAurora;
uniform float uTime;
uniform float uDark;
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
}`,nf=class{constructor(){this.skyTop=new ct,this.horizon=new ct,this.fog=new ct,this.sunColor=new ct,this.hemiSky=new ct,this.hemiGround=new ct,this.cloud=new ct,this.fogNear=30,this.fogFar=450,this.sun=3,this.el=30,this.az=100,this.hemi=1,this.stars=0,this.aurora=0,this.cloudAmount=.5,this.exposure=1,this.lamp=0,this.sunDir=new L(0,1,0)}},sf=new ct,lp=dn.map(n=>{let t=n.atmo;return{skyTop:new ct(t.skyTop),horizon:new ct(t.horizon),fog:new ct(t.fog),sunColor:new ct(t.sunColor),hemiSky:new ct(t.hemiSky),hemiGround:new ct(t.hemiGround),cloud:new ct(t.cloud),a:t}});function qb(n,t){let e=["skyTop","horizon","fog","sunColor","hemiSky","hemiGround","cloud"];for(let l of e)t[l].setRGB(0,0,0);let i=["fogNear","fogFar","sun","hemi","stars","aurora","cloudAmount","exposure","lamp"];for(let l of i)t[l]=0;let s=0;for(let l=1;l<8;l++)n[l]>n[s]&&(s=l);let r=lp[s].a.az,o=0,a=0;for(let l=0;l<8;l++){let h=n[l];if(h<.001)continue;let u=lp[l];for(let d of e)t[d].r+=u[d].r*h,t[d].g+=u[d].g*h,t[d].b+=u[d].b*h;for(let d of i)t[d]+=u.a[d]*h;let f=u.a.az;for(;f-r>180;)f-=360;for(;f-r<-180;)f+=360;a+=f*h,o+=u.a.el*h}t.az=a,t.el=o;let c=Math.cos(o*Oc);return t.sunDir.set(Math.sin(a*Oc)*c,Math.sin(o*Oc),-Math.cos(a*Oc)*c).normalize(),t}function Yb(){let n=Ae(77),t=new $,e=6;for(let i=0;i<e;i++){let s=(i-(e-1)/2)*.55+(n()-.5)*.3,r=.55+n()*.45-Math.abs(s)*.25,o=r*.25+(n()-.5)*.1;t.add(new Ke(r,1),G(s,o,(n()-.5)*.5,0,n()*6,0,1.15,.62,1),a=>{let c=dt(-.2,.7,a.y);return sf.setRGB(Jt(.62,1,c),Jt(.66,1,c),Jt(.78,1,c))})}return t.build()}var zc=class{constructor(t){this.scene=t,this.state=new nf,this.time=0,this.uniforms={uTop:{value:new ct},uHorizon:{value:new ct},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new ct},uStars:{value:0},uAurora:{value:0},uTime:{value:0},uDark:{value:0}};let e=new Cn({uniforms:this.uniforms,vertexShader:Wb,fragmentShader:Xb,side:Nn,depthWrite:!1,depthTest:!1,fog:!1});this.dome=new ue(new sn(1800,40,20),e),this.dome.frustumCulled=!1,this.dome.renderOrder=-100,t.add(this.dome),this.hemi=new Lo(16777215,6710886,1),t.add(this.hemi),this.sun=new Oo(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let i=this.sun.shadow.camera;this.shadowExtent=62,i.left=-this.shadowExtent,i.right=this.shadowExtent,i.top=this.shadowExtent,i.bottom=-this.shadowExtent,i.near=5,i.far=420,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun,this.sun.target),t.fog=new po(13493494,30,460),t.background=null,this.cloudCount=34;let s=new un({vertexColors:!0,fog:!0,transparent:!0,opacity:.96,depthWrite:!1});this.cloudMat=s,this.clouds=new bi(Yb(),s,this.cloudCount),this.clouds.frustumCulled=!1,this.clouds.renderOrder=-50;let r=Ae(5150);this.cloudData=[];for(let o=0;o<this.cloudCount;o++)this.cloudData.push({x:(r()-.5)*3200,z:(r()-.5)*3200,y:170+r()*170,s:55+r()*80,r:r()*J,thr:o/this.cloudCount});t.add(this.clouds),this._m=new $t,this._q=new nn,this._p=new L,this._sv=new L,this._up=new L(0,1,0),this._xl=new L,this._yl=new L,this._c=new L,this.darkness=0}setShadowQuality(t,e){this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.shadowExtent=e;let i=this.sun.shadow.camera;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.updateProjectionMatrix()}update(t,e,i,s,r,o){this.time+=t;let a=this.state;qb(i,a);let c=s,l=this.uniforms;l.uTop.value.copy(a.skyTop),l.uHorizon.value.copy(a.horizon),l.uSunDir.value.copy(a.sunDir),l.uSunColor.value.copy(a.sunColor),l.uStars.value=a.stars,l.uAurora.value=a.aurora,l.uTime.value=this.time,l.uDark.value=c*.85,this.dome.position.copy(e.position);let h=this.scene.fog;sf.copy(a.fog),h.color.copy(sf).lerp(new ct(460813),c),h.near=Jt(a.fogNear,4,c),h.far=Jt(a.fogFar,230,c),this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemi*Jt(1,.3,c),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sun*(1-c),this.sun.castShadow=c<.98;let u=a.sunDir;this._xl.crossVectors(this._up,u).normalize(),this._yl.crossVectors(u,this._xl).normalize();let f=this.shadowExtent*2/this.sun.shadow.mapSize.x,d=Math.round(r.dot(this._xl)/f)*f,m=Math.round(r.dot(this._yl)/f)*f,x=r.dot(u);this._c.copy(this._xl).multiplyScalar(d).addScaledVector(this._yl,m).addScaledVector(u,x),this.sun.target.position.copy(this._c),this.sun.position.copy(this._c).addScaledVector(u,230),this.sun.target.updateMatrixWorld(),o.toneMappingExposure=a.exposure;let g=this.clouds,p=e.position,y=this.time*3.5;for(let v=0;v<this.cloudCount;v++){let b=this.cloudData[v],S=b.x+y-p.x,w=b.z+y*.3-p.z;S=((S+1600)%3200+3200)%3200-1600,w=((w+1600)%3200+3200)%3200-1600;let _=dt(b.thr,b.thr+.12,a.cloudAmount),M=b.s*_;this._p.set(p.x+S,Math.max(b.y,p.y+110),p.z+w),this._q.setFromAxisAngle(this._up,b.r),this._sv.set(M*1.5,M*.7,M),this._m.compose(this._p,this._q,this._sv),g.setMatrixAt(v,this._m)}g.instanceMatrix.needsUpdate=!0,this.cloudMat.color.copy(a.cloud),this.cloudMat.color.lerp(a.fog,.15)}};var ft=16777215,Fr={uTime:{value:0},uLamp:{value:0}};function jo(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAccent;
varying float vAccentMask;`).replace("#include <color_vertex>",`#include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vAccent = instanceColor.rgb;
        #else
          vAccent = vec3(1.0);
        #endif
        vAccentMask = step(0.985, min(color.r, min(color.g, color.b)));
        vColor.rgb = color.rgb;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAccent;
varying float vAccentMask;`).replace("#include <color_fragment>","diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);")},n.customProgramCacheKey=()=>"accent-"+n.type,n}var hp=jo(new fn({vertexColors:!0})),up=jo(new un({vertexColors:!0})),rf={},of={},Bc={};function fp(n){if(!Bc[n]){if(!rf[n])throw new Error("unknown prop "+n);let t=rf[n]();Bc[n]=t.isBufferGeometry?t:t.build(),Bc[n].userData.shared=!0}return Bc[n]}var st=(n,t,e={})=>{rf[n]=t,of[n]={glow:!1,cast:!0,receive:!0,...e}},pn=new ct;function cp(n,t){return()=>{let e=new $,i=Ae(100+n*7+(t?50:0)),s=[6.8,8.2,9.6][n],r=[2,2.3,2.6][n],o=[1923636,1988678,2843944][n],a=[4165450,3836512,5808195][n];e.cyl(0,1.1,0,.17,.28,2.2,5,5980208);let c=4;for(let l=0;l<c;l++){let h=l/c,u=1.25+h*(s-2.6),f=r*(1-h*.74),d=(s-1.25)/c*1.5,m=new ct(o).lerp(new ct(a),h*.8+.1),x=new ct(a).lerp(new ct(o),0),g=new ct(15923199),p=new ct(13229298),y=v=>{let b=Ot((v.y-u)/d,0,1);return t&&b>.22+.15*Ne(v.x*3+l,v.z*3)?pn.copy(g).lerp(p,1-b):pn.copy(m).lerp(x,b)};e.add(new de(f,d,7,1,!0),G(0,u+d/2,0,0,i()*6,0),y)}return e}}for(let n=0;n<3;n++)st("pine"+n,cp(n,!1)),st("snowPine"+n,cp(n,!0));function dp(n,t){return()=>{let e=new $,i=Ae(900+n),s=2+n*.5;e.cyl(0,s/2,0,.2,.34,s,6,7031346),e.cyl(.35,s*.85,.1,.07,.12,1.2,4,7031346,0,0,-.9);let r=[[0,s+1.35,0,2.2],[1.3,s+.7,.4,1.5],[-1.2,s+.9,-.5,1.6],[.2,s+2.4,-.2,1.4]];for(let[o,a,c,l]of r)e.add(new Ke(l,1),G(o,a,c,i()*3,i()*6,0,1,.88,1),h=>h.y<a-l*.35?pn.setRGB(t,t,t):pn.set(ft));return e}}st("oak0",dp(0,.4));st("oak1",dp(1,.45));st("birch",()=>{let n=new $,t=Ae(31);n.cyl(0,2.6,0,.13,.19,5.2,6,15657695);for(let i=0;i<7;i++){let s=.5+i*.7+t()*.3;n.cyl(0,s,0,.145,.15,.1,6,2894892)}let e=[[0,5.6,0,1.5],[.7,4.8,.3,1],[-.7,5,-.3,1.1]];for(let[i,s,r,o]of e)n.add(new Ke(o,1),G(i,s,r,t()*3,t()*6,0,.9,1.15,.9),a=>a.y<s-o*.5?pn.setRGB(.55,.55,.55):pn.set(ft));return n});st("bush",()=>{let n=new $,t=Ae(5);for(let e=0;e<3;e++){let i=.5+t()*.35;n.add(new Ke(i,1),G((t()-.5)*.9,i*.6,(t()-.5)*.9,0,t()*6,0,1,.8,1),s=>s.y<.08?pn.setRGB(.35,.35,.35):pn.set(ft))}return n},{cast:!1});st("fern",()=>{let n=new $,t=6;for(let e=0;e<t;e++){let i=e/t*J,s=new de(.14,1.1,3,1,!0);s.translate(0,.55,0),n.add(s,G(Math.cos(i)*.1,0,Math.sin(i)*.1,Math.sin(i)*1,i,Math.cos(i)*0+0),r=>r.y<.3?pn.setRGB(.18,.3,.12):pn.set(ft))}return n},{small:!0,cast:!1});st("grass",()=>{let n=new $;for(let t=0;t<4;t++){let e=t/4*J+.3,i=.55+t%2*.3,s=new de(.075,i,3,1,!0);s.translate(0,i/2,0),n.add(s,G(Math.cos(e)*.12,0,Math.sin(e)*.12,Math.sin(e)*.28,e,-Math.cos(e)*.28),r=>r.y<i*.4?pn.setRGB(.1,.22,.07):pn.set(ft))}return n},{small:!0,cast:!1,receive:!1});st("flower",()=>{let n=new $;return n.cyl(0,.22,0,.012,.016,.44,3,3897902),n.add(new Ke(.1,0),G(0,.46,0,0,0,0,1,.65,1),ft),n.add(new de(.07,.04,5),G(0,.5,0),16765514),n},{small:!0,cast:!1,receive:!1});st("mushroom",()=>{let n=new $;n.cyl(0,.2,0,.07,.1,.4,6,15985368),n.add(new Ke(.28,1),G(0,.42,0,0,0,0,1,.62,1),t=>t.y<.4?pn.setRGB(.8,.75,.65):pn.set(ft));for(let t=0;t<4;t++){let e=t*1.7;n.add(new Ke(.045,0),G(Math.cos(e)*.16,.56-Math.abs(Math.cos(e*1.3))*.04,Math.sin(e)*.16),16775144)}return n},{small:!0,cast:!1});st("stump",()=>{let n=new $;return n.cyl(0,.3,0,.35,.42,.6,7,6965810),n.cyl(0,.61,0,.33,.33,.04,7,13212258),n});st("log",()=>{let n=new $;return n.cyl(0,.3,0,.3,.3,3.2,7,7163188,0,0,Math.PI/2),n.cyl(1.61,.3,0,.27,.27,.04,7,13673834,0,0,Math.PI/2),n.cyl(-1.61,.3,0,.27,.27,.04,7,13673834,0,0,Math.PI/2),n});function js(n,t,e){return()=>{let i=new Ke(1,n===2?2:1),s=i.attributes.position;for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),u=s.getZ(c),f=.78+.34*(Ne(l*1.9+n*7,u*1.9+h*1.6)*.5+.5)+.12*Ne(l*5+n,h*5-u*3);s.setXYZ(c,l*f,h*f*.78,u*f*(n===1?1.35:1))}let r=new $,o=new ct(t),a=new ct(e);return r.add(i,G(0,.28,0),c=>pn.copy(o).lerp(a,Ot((c.y+.3)/1.1,0,1))),r}}st("rock0",js(0,7303533,10132630));st("rock1",js(1,7696490,10656914));st("rock2",js(2,6842992,9737888));st("rockSnow",js(0,6975624,15791871));st("rockRed",js(1,10111532,14252362));st("rockCoast",js(2,6252144,10133672));st("rockMoss",js(0,3951168,6978152));st("bean",()=>{let n=new Ke(1,1),t=new $;return t.add(n,G(0,.4,0,0,0,0,1.3,.8,.85),e=>e.y<0?pn.setRGB(.6,.6,.6):pn.set(ft)),t});function pp(n,t,e,i,s,r,o,a){let c=(i+s)/2;n.quad([t,r,i],[e,r,i],[e,o,c],[t,o,c],a),n.quad([e,r,s],[t,r,s],[t,o,c],[e,o,c],a),n.tri([t,r,s],[t,r,i],[t,o,c],a),n.tri([e,r,i],[e,r,s],[e,o,c],a)}st("cabin",()=>{let n=new $;for(let t=0;t<6;t++){let e=t%2?8016434:6964521;n.box(-2.6,t*.42,-2,2.6,(t+1)*.42,2,e)}return n.box(-2.7,2.52,-2.1,2.7,2.62,2.1,4928290),pp(n,-2.9,2.9,-2.4,2.4,2.55,4.1,ft),n.box(-1,0,2,-.1,1.9,2.06,3876892),n.box(.7,1,2,1.7,1.8,2.06,16769184),n.box(1.7,2,-1.2,2.4,4.6,-.5,7170662),n});st("cabinWin",()=>{let n=new $;return n.box(.75,1.05,2.07,1.65,1.75,2.09,16767370),n.box(-2.62,1.05,-.5,-2.58,1.75,.5,16767370),n},{glow:!0,cast:!1,receive:!1});st("barn",()=>{let n=new $;return n.box(-4,0,-3,4,3.4,3,ft),pp(n,-4.3,4.3,-3.4,3.4,3.3,6.2,5850170),n.box(-1.3,0,3,1.3,2.7,3.06,15986662),n.box(-1.3,0,3,-1.2,2.7,3.08,15986662),n.quad([-1.3,0,3.07],[1.3,2.7,3.07],[1.2,2.7,3.07],[-1.4,0,3.07],15986662),n.quad([1.3,0,3.07],[-1.3,2.7,3.07],[-1.2,2.7,3.07],[1.4,0,3.07],15986662),n});st("pumpkin",()=>{let n=new $;return n.add(new Ke(.42,1),G(0,.3,0,0,0,0,1.15,.8,1.15),t=>t.y<.02?pn.setRGB(.6,.35,.1):pn.set(ft)),n.cyl(0,.62,0,.04,.06,.16,4,5204778),n},{small:!0,cast:!1});st("haystack",()=>{let n=new $;return n.cyl(0,.9,0,1.25,1.35,1.8,8,14200906),n.cone(0,2,0,1.3,1,8,13212732),n});st("leafPile",()=>{let n=new $;return n.add(new Ke(.7,1),G(0,.1,0,0,0,0,1.5,.45,1.3),t=>t.y<-.1?pn.setRGB(.4,.3,.1):pn.set(ft)),n},{small:!0,cast:!1});st("fence",()=>{let n=new $;for(let t=0;t<3;t++)n.box(-1.5+t*1.5-.06,0,-.06,-1.5+t*1.5+.06,1,.06,8215096);return n.box(-1.5,.7,-.03,1.5,.78,.03,9070146),n.box(-1.5,.35,-.03,1.5,.43,.03,9070146),n},{cast:!1});var qi=n=>new ct(n),Or=(n,t,e)=>qi(n).lerp(qi(t),Ot(e,0,1)),mn=(n,t=1)=>new Ke(n,t),ei=Math.PI;function ta(n,t,e,i,s,r,o,a=0){let c=G(t,0,e,i,a,s),l=new me(r,r*1.1,o*.68,6);l.translate(0,o*.34,0);let h=new de(r,o*.36,6);h.translate(0,o*.68+o*.18,0);let u=f=>Or(4163284,15137023,f.y/3.4+.1*Ne(f.x*3,f.z*3));n.add(l,c,u),n.add(h,c,u)}st("iceCrystal",()=>{let n=new $,t=Ae(61);ta(n,0,0,.06,-.05,.55,3.6,.3);for(let e=0;e<6;e++){let i=e/6*J+t()*.7,s=.55+t()*.55,r=.35+t()*.25;ta(n,Math.sin(i)*s,Math.cos(i)*s,Math.cos(i)*r,-Math.sin(i)*r,.22+t()*.2,1.3+t()*1.7,t()*3)}return n.add(mn(.9,0),G(0,0,0,0,.4,0,1.2,.5,1.1),13625080),n});st("iceGlow",()=>{let n=new $,t=Ae(62);for(let e=0;e<5;e++){let i=t()*J,s=.3+t()*.8;n.cone(Math.sin(i)*s,.35,Math.cos(i)*s,.12,.7+t()*.5,5,Or(6740223,15269887,t()))}return n},{glow:!0,cast:!1,receive:!1,small:!0});st("iceSpire",()=>{let n=new $,t=Ae(88),e=o=>Or(5214166,15399423,o.y/17+.08*Ne(o.x*2,o.z*2)),i=0,s=0,r=0;for(let[o,a,c]of[[2.3,1.9,5],[1.9,1.4,4.6],[1.4,.8,4.2]])n.add(new me(a,o,c,6),G(i,r+c/2,s,.05,t()*6,.04),e),r+=c,i+=(t()-.5)*.7,s+=(t()-.5)*.7;return n.add(new de(.85,3.6,6),G(i,r+1.8,s),e),ta(n,2,.6,0,-.5,.55,5.5,.4),ta(n,-1.8,-.9,.2,.45,.5,4.6,1.1),ta(n,.4,2.2,-.45,.1,.4,3.6,2),n});st("snowman",()=>{let n=new $,t=e=>Or(13820404,16186111,e.y/2.4+.2);n.add(mn(.74,1),G(0,.62,0),t),n.add(mn(.54,1),G(0,1.55,0),t),n.add(mn(.38,1),G(0,2.24,0),t);for(let e of[-1,1])n.box(e*.14-.035,2.3,.33,e*.14+.035,2.37,.38,1381658);n.add(new de(.06,.36,5),G(0,2.2,.5,ei/2),15759898);for(let e of[1.2,1.5,1.8])n.box(-.04,e,.5,.04,e+.08,.55,1381658);return n.add(new jn(.4,.075,6,12),G(0,1.95,0,ei/2),ft),n.box(.18,1.5,.3,.3,1.93,.4,ft),n.cyl(0,2.65,0,.24,.26,.4,8,1710626),n.cyl(0,2.46,0,.4,.4,.05,8,1710626),n.beam([.5,1.6,0],[1.25,2.1,.1],.06,.06,6965804),n.beam([-.5,1.6,0],[-1.25,2.05,.1],.06,.06,6965804),n});st("iglu",()=>{let n=new $,t=2.7,e=2.3,i=5,s=12,r=(a,c)=>[t*Math.cos(a)*Math.cos(c),e*Math.sin(a),t*Math.cos(a)*Math.sin(c)],o=[16054783,8826594,13624056,7314390,15003903];for(let a=0;a<i;a++){let c=a/i*(ei/2),l=(a+1)/i*(ei/2);for(let h=0;h<s;h++){let u=(h+(a&1)*.5)/s*J,f=(h+1+(a&1)*.5)/s*J,d=o[(h*2+a*3+(h>>1))%o.length];n.quad(r(c,u),r(l,u),r(l,f),r(c,f),d)}}return n.box(-.9,0,2,.9,1.1,3.9,9417958),n.add(new me(.9,.9,1.9,8,1,!1,0,ei),G(0,1.1,2.95,ei/2,ei/2,0),14478591),n.box(-.58,0,3.55,.58,1,3.95,1843760),n.beam([1.5,0,4.2],[1.5,1.5,4.2],.1,.1,5913124),n.sphere(1.5,1.62,4.2,.2,3811872,1),n});st("igluGlow",()=>{let n=new $;return n.box(-.5,.05,3.9,.5,.95,3.97,16757575),n.add(new me(.42,.42,.08,10),G(0,1.5,2.12,1,0,0),16762475),n.sphere(1.5,1.64,4.2,.27,16757575,1),n},{glow:!0,cast:!1,receive:!1});st("snowDrift",()=>{let n=new $;return n.add(mn(1,1),G(0,.05,0,0,0,0,2.4,.55,1.5),t=>Or(13623283,16186111,t.y/.5+.3)),n},{cast:!1,small:!0});st("penguin",()=>{let n=new $,t=1909811;n.add(mn(.3,1),G(0,.44,0,0,0,0,1,1.4,.85),t),n.add(mn(.24,1),G(0,.42,.1,0,0,0,.9,1.3,.7),16054011),n.add(mn(.2,1),G(0,.96,.02),t),n.add(new de(.055,.18,4),G(0,.92,.22,ei/2),15899182);for(let e of[-1,1])n.box(e*.08-.025,1,.15,e*.08+.025,1.06,.2,16777215),n.beam([e*.27,.72,0],[e*.38,.3,-.05],.05,.12,t),n.box(e*.09-.07,0,.02,e*.09+.07,.05,.26,15899182);return n},{small:!0});st("snowCap",()=>{let n=new $;return n.add(mn(1,1),G(0,0,0,0,0,0,1,.45,1),16054783),n},{cast:!1,small:!0});function Zb(n){return()=>{let t=new $,e=[3.8,4.9,3.1][n];t.cyl(0,e/2,0,.32,.4,e,7,ft),t.add(mn(.32,1),G(0,e,0),ft);let i=[[[-1,.5,1,1.5],[1,.62,.9,1.15]],[[1,.5,1.1,1.9],[-1,.68,.8,1.3],[-1,.34,.7,.8]],[[1,.55,.9,1.2]]][n];for(let[s,r,o,a]of i){let c=e*r;t.cyl(s*o*.5,c,0,.19,.19,o,6,ft,0,0,ei/2),t.add(mn(.2,1),G(s*o,c,0),ft),t.cyl(s*o,c+a/2,0,.18,.19,a,6,ft),t.add(mn(.18,1),G(s*o,c+a,0),ft)}return t.add(mn(.1,0),G(.08,e+.28,.1),16734888),t}}for(let n=0;n<3;n++)st("cactus"+n,Zb(n));st("barrelCactus",()=>{let n=new $;n.add(mn(.5,1),G(0,.4,0,0,0,0,1,.85,1),ft);for(let t=0;t<6;t++){let e=t/6*J;n.box(Math.cos(e)*.46-.025,.12,Math.sin(e)*.46-.025,Math.cos(e)*.46+.025,.62,Math.sin(e)*.46+.025,15788224)}return n.add(mn(.12,0),G(0,.82,0),16765498),n},{small:!0});st("yucca",()=>{let n=new $;for(let t=0;t<10;t++){let e=t/10*J,i=.5+t%3*.22,s=new de(.07,1.5,3);s.translate(0,.75,0),n.add(s,G(0,.1,0,i,e,0),r=>r.y<.3?qi(4942394):qi(ft))}n.cyl(0,.9,0,.025,.035,1.8,4,14272410);for(let t=0;t<4;t++)n.add(mn(.08,0),G(Math.sin(t*2)*.07,1.4+t*.12,Math.cos(t*2)*.07),16774096);return n},{small:!0,cast:!1});st("hoodoo",()=>{let n=new $,t=Ae(12),e=[[2,1.7,2.3],[1.6,1.15,2.1],[1.2,.95,1.9],[.95,1.3,1.4]],i=0;return e.forEach(([s,r,o],a)=>{let c=(t()-.5)*.35,l=(t()-.5)*.35,h=a%2?15315056:null;n.add(new me(r,s,o,7),G(c,i+o/2,l,0,t()*6,0),u=>h?qi(h).lerp(qi(13135932),Ne(u.x*2,u.z*2)*.5+.2):qi(ft)),i+=o-.05}),n.add(mn(1.55,1),G(.05,i+.3,0,0,.5,0,1,.55,1),s=>qi(11096111).lerp(qi(14256722),Ot((s.y-i)/.9,0,1))),n});st("tumbleweed",()=>{let n=new $;return n.add(mn(.5,1),G(0,.45,0,0,0,0,1,.9,1),t=>Or(8018996,13149542,t.y/.9)),n.add(mn(.38,0),G(.12,.55,-.1,1,.4,0),5915686),n},{small:!0,cast:!1});st("saloon",()=>{let n=new $,t=9724992,e=5716516;n.box(-4.6,-4,-3.7,4.6,.3,4.6,9067066),n.box(-4.5,0,-3.6,4.5,5.1,3.5,{side:t,top:e,bottom:e}),n.box(-4.8,5.1,-3.9,4.8,5.35,3.8,e),n.box(-4.8,5.35,3.4,4.8,7.7,3.7,ft),n.box(-3.3,5.7,3.71,3.3,7.2,3.78,15851956);for(let[i,s,r]of[[-2.6,-1,6.2],[-.6,.9,6.2],[1.3,2.6,6.2]])n.box(i,r,3.79,s,r+.5,3.83,e);n.box(-4.9,0,3.7,4.9,.28,6.4,t),n.box(-5,3.35,3.7,5,3.55,6.6,e);for(let i of[-4.7,-1.6,1.6,4.7])n.box(i-.12,0,6.2,i+.12,3.4,6.45,e);n.box(-4.9,3.55,6.4,4.9,4.6,6.46,t);for(let i of[-1,1])n.box(i*.62-.55*(i>0?0:1)-0,.3,3.55,i*.62+.55*(i>0?1:0),2.05,3.62,6962980);return n.box(-1.2,.3,3.5,1.2,2.3,3.54,2102284),n.box(2.6,4.5,1.5,4.6,5.1,3.4,t),n.box(-4.2,5.35,-3,-3.3,7,-2.2,3816e3),n});st("saloonWin",()=>{let n=new $;for(let t of[-3.4,2.5])n.box(t,1,3.51,t+1.5,2.6,3.55,16762726);for(let t of[-3.4,-.7,2])n.box(t,4,3.51,t+1.3,5,3.55,16762726);return n},{glow:!0,cast:!1,receive:!1});st("windmill",()=>{let n=new $,t=7304320,e=10119744,i=10;for(let[s,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([s*1.4,0,r*1.4],[s*.55,i,r*.55],.16,.16,t);for(let s of[2.5,5.2,7.7]){let r=1.4-.85*s/i;for(let[o,a]of[[[-r,s,-r],[r,s,-r]],[[r,s,-r],[r,s,r]],[[r,s,r],[-r,s,r]],[[-r,s,r],[-r,s,-r]]])n.beam(o,a,.09,.09,t)}n.box(-.7,i,-.7,.7,i+.5,.7,4935514),n.box(-.3,i+.5,-.45,.3,i+1.1,1.1,5922668),n.cyl(0,i+.8,1.2,.18,.18,.5,6,3816774,ei/2,0,0);for(let s=0;s<14;s++){let r=s/14*J,o=[Math.sin(r)*1.7,i+.8+Math.cos(r)*1.7,1.5];n.add(new yn(.5,2.3,.05),G(o[0],o[1],o[2],0,0,-r),s%2?ft:15921902)}return n.beam([0,i+.8,-.4],[0,i+.8,-3.6],.12,.12,t),n.box(-.04,i+.2,-4.4,.04,i+1.7,-3.4,ft),n.cyl(0,.5,0,1.6,1.6,1,10,e),n});st("waterTower",()=>{let n=new $,t=5918791;for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([e*1.9,0,i*1.9],[e*1.5,8.2,i*1.5],.2,.2,t);for(let e of[3,5.8]){let i=1.9-.4*e/8.2;for(let[s,r]of[[[-i,e,-i],[i,e,-i]],[[i,e,-i],[i,e,i]],[[i,e,i],[-i,e,i]],[[-i,e,i],[-i,e,-i]]])n.beam(s,r,.12,.12,t)}n.beam([-1.85,.2,-1.85],[1.55,5.8,-1.55],.07,.07,t),n.beam([1.85,.2,-1.85],[-1.55,5.8,-1.55],.07,.07,t),n.beam([1.85,.2,1.85],[-1.55,5.8,1.55],.07,.07,t),n.beam([-1.85,.2,1.85],[1.55,5.8,1.55],.07,.07,t),n.cyl(0,9.9,0,2.2,2.2,3.4,12,ft);for(let e of[8.7,10,11.3])n.cyl(0,e,0,2.27,2.27,.1,12,3813928);return n.cone(0,12.2,0,2.5,1.6,12,4864816),n.cyl(0,13.2,0,.08,.08,1.2,4,t),n.box(2.35,.2,-.1,2.5,8.3,.1,t),n});st("wagon",()=>{let n=new $,t=8016434;n.box(-1.5,.7,-.75,1.5,1,.75,t);for(let c of[-1,1])n.box(-1.5,1,c*.75-.04,1.5,1.45,c*.75+.04,9069120);n.box(-1.54,1,-.75,-1.46,1.45,.75,9069120),n.box(1.46,1,-.75,1.54,1.45,.75,9069120);for(let[c,l]of[[-1,.62],[1,.5]])for(let h of[-1,1]){n.cyl(c,l,h*.84,l,l,.08,10,5913122,ei/2,0,0),n.cyl(c,l,h*.84,l*.2,l*.2,.14,6,2894896,ei/2,0,0);for(let u=0;u<4;u++)n.add(new yn(l*1.9,.05,.06),G(c,l,h*.84,0,0,u/4*ei),6965804)}let e=[-1.4,1.45,-.7],i=[-1.4,1.45,.7],s=[-1.4,2.35,0],r=[1.4,2.35,0],o=[1.4,1.45,-.7],a=[1.4,1.45,.7];return n.quad(e,s,r,o,15787724),n.quad(a,r,s,i,15787724),n.tri(e,i,s,14997688),n.tri(a,o,r,14997688),n.beam([1.5,.85,0],[3.3,.5,0],.1,.1,t),n.box(-.9,1,-.4,-.2,1.4,.3,10123850),n},{small:!0});st("totem",()=>{let n=new $;[4160906,13189162,15777840,3050074,8014504].forEach((e,i)=>{let s=i*1.15;n.box(-.55,s,-.55,.55,s+1.15,.55,e);for(let r of[-1,1])n.box(r*.27-.1,s+.65,.55,r*.27+.1,s+.85,.58,16777215),n.box(r*.27-.04,s+.69,.58,r*.27+.04,s+.8,.6,1381658);n.box(-.3,s+.22,.55,.3,s+.4,.6,i%2?1381658:16183782),i%2===0&&n.add(new de(.14,.4,4),G(0,s+.5,.7,ei/2,0,0),15899182)});for(let e of[-1,1])n.box(e*.55,4.3,-.12,e*1.7,4.55,.12,ft),n.box(e*1.2,4.55,-.12,e*1.85,4.85,.12,15777840);return n.cone(0,5.95,0,.5,.5,4,13189162),n},{small:!1});st("stoneArch",()=>{let n=new $,t=new jn(11,2.7,9,22,ei),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s),c=1+.16*Ne(r*.3+4,o*.3+a*.4);e.setXYZ(s,r*(1+.03*Ne(o*.2,a)),o*(1+.02*Ne(r*.2,a)),a*c*1.5)}let i=s=>{let r=Math.floor((s.y+1.2*Ne(s.x*.3,s.z*.5))*.5);return qi([13198138,14715468,11028524,15778426,13792330][(r%5+5)%5])};n.add(t,G(0,0,0),i);for(let s of[-1,1])n.add(mn(3.6,1),G(s*12.8,.6,0,0,.3,0,1.1,.8,1.4),i),n.add(mn(2.2,1),G(s*9.2,0,2.2,0,1.3,0,1,.6,1),i);return n},{keep:!0});var we=Math.PI,Xe=n=>new ct(n);var Qt=(n,t=1)=>new Ke(n,t),Jb=new L(0,1,0),af=new L,lf=new L,kc=new L,mp=new nn,Kb=new L(1,1,1);function ai(n,t,e,i,s,r=!0){let o=t.length-2;for(let a=0;a<=o;a++){af.set(t[a][0],t[a][1],t[a][2]),lf.set(t[a+1][0],t[a+1][1],t[a+1][2]),kc.copy(lf).sub(af);let c=kc.length();if(c<1e-5)continue;kc.divideScalar(c),mp.setFromUnitVectors(Jb,kc);let l=new $t().compose(af.clone().add(lf).multiplyScalar(.5),mp,Kb),h=typeof s=="function"?(u,f,d)=>s(u,f,d,a):s;n.add(new me(e[a+1],e[a],c,i,1,!(r&&a===o)),l,h)}}function ea(n,t,e,i,s,r=s){let o=t.length,a=[],c=[];for(let u=0;u<o;u++){let f=e(u/(o-1),u)/2;a.push([t[u][0]-i[0]*f,t[u][1]-i[1]*f,t[u][2]-i[2]*f]),c.push([t[u][0]+i[0]*f,t[u][1]+i[1]*f,t[u][2]+i[2]*f])}let l=u=>u&&u.isColor?u:Xe(u),h=(u,f,d,m,x)=>{for(let g of[u,f,d])n.p.push(g[0],g[1],g[2]),n.n.push(m[0],m[1],m[2]),n.c.push(x.r,x.g,x.b)};for(let u=0;u<o-1;u++){let f=(u+.5)/(o-1),d=l(typeof s=="function"?s(f,u):s),m=l(typeof r=="function"?r(f,u):r),x=[t[u+1][0]-t[u][0],t[u+1][1]-t[u][1],t[u+1][2]-t[u][2]],g=i[1]*x[2]-i[2]*x[1],p=i[2]*x[0]-i[0]*x[2],y=i[0]*x[1]-i[1]*x[0],v=Math.hypot(g,p,y)||1;g/=v,p/=v,y/=v,p<0&&(g=-g,p=-p,y=-y),g*=.6,y*=.6,p=p*.6+.4;let b=[g,p,y];h(a[u],c[u],c[u+1],b,d),h(a[u],c[u+1],a[u+1],b,d),h(a[u],c[u+1],c[u],b,m),h(a[u],a[u+1],c[u+1],b,m)}}function cf(n,t,e,i,s,r=s){n.tri(t,e,i,s),n.tri(t,i,e,r)}function hf(n,t,e,i=7){let s=[];for(let r=0;r<i;r++){let o=r/(i-1);s.push([n*o,t*o-e*o*o,0])}return s}function uf(n,t,e,i,s){let r=Math.cos(t),o=Math.sin(t);return n.map(a=>[e+a[0]*r+a[2]*o,i+a[1],s-a[0]*o+a[2]*r])}var li=16183260;function $b(n){return()=>{let t=new $,e=Ae(300+n),i=[9.6,8.2,6.4][n],s=[1.3,3.4,.6][n],r=[10,9,9][n],o=[4.3,3.9,3.4][n],a=[],c=[];for(let h=0;h<=6;h++){let u=h/6;a.push([s*u*u,i*u,.25*s*Math.sin(u*3)]),c.push(.32-.16*u)}ai(t,a,c,6,(h,u,f,d)=>d&1?Xe(11045476):Xe(12558198),!1);let l=a[6];t.add(Qt(.34,1),G(l[0],l[1]+.05,l[2]),9071174);for(let h=0;h<r;h++){let u=h/r*J+(e()-.5)*.35,f=o*(.85+e()*.3),d=1+h%2*.9+e()*.5,m=2.4+e()*1.1,x=uf(hf(f,d,m,7),u,l[0],l[1]+.1,l[2]),g=[Math.sin(u),0,Math.cos(u)];ea(t,x,(p,y)=>1.25*Math.sin(we*Math.pow(p,.6))*(y%2?.74:1)+.05,g,ft,ft)}for(let h=0;h<3;h++){let u=h*2.1+e();t.add(Qt(.2,0),G(l[0]+Math.cos(u)*.3,l[1]-.25,l[2]+Math.sin(u)*.3),5914920)}return t}}for(let n=0;n<3;n++)st("palm"+n,$b(n));st("umbrellaTree",()=>{let n=new $,t=Ae(55);ai(n,[[0,0,0],[.4,1.8,.1],[-.2,3.4,0],[.3,4.8,.1]],[.3,.24,.18,.14],6,10124376,!1);for(let[e,i,s,r,o]of[[.2,5.1,0,3,.42],[-1.1,4.4,.6,2,.4],[1.5,4.5,-.5,2.1,.4]])n.add(Qt(r,1),G(e,i,s,0,t()*6,0,1,o,1),a=>a.y<i-r*o*.3?Xe(4885050):Xe(ft));return n});st("bananaPlant",()=>{let n=new $,t=Ae(77);ai(n,[[0,0,0],[.05,1.1,0],[.1,2.2,0]],[.22,.18,.12],6,8364604,!1);for(let e=0;e<7;e++){let i=e/7*J+t()*.5,s=2.9+t()*.9,r=uf(hf(s,1.5+t()*.5,2.6+t()*.8,6),i,.1,2.2,0),o=[Math.sin(i),0,Math.cos(i)];ea(n,r,a=>1.15*Math.sin(we*Math.pow(a,.7))+.05,o,ft,ft)}return n.add(Qt(.26,0),G(.2,1.95,.25,0,0,0,1,1.6,1),13226570),n});st("beachUmbrella",()=>{let n=new $;n.cyl(0,1.2,0,.035,.04,2.45,5,15327952,0,0,.1);let t=new de(1.5,.62,8,1,!1);return n.add(t,G(-.12,2.5,0,0,0,.1),(e,i)=>{let s=Math.atan2(e.z,e.x+.12);return Math.floor((s+we)/(we/4))&1?Xe(ft):Xe(li)}),n.add(Qt(.07,0),G(-.14,2.82,0,0,0,.1),15913802),n},{small:!0});st("lounger",()=>{let n=new $,t=15854296;n.box(-.35,.28,-.8,.35,.36,.45,ft),n.add(new yn(.7,.07,.85),G(0,.78,-1.1,-.9,0,0),ft);for(let e of[-1,1])n.box(e*.37-.03,0,-.75,e*.37+.03,.3,-.69,t),n.box(e*.37-.03,0,.35,e*.37+.03,.3,.41,t),n.box(e*.37-.025,.3,-.8,e*.37+.025,.34,.45,t);return n},{small:!0});st("towel",()=>{let n=new $;for(let t=0;t<6;t++)n.box(-.5+t*.167,0,-.9,-.5+(t+1)*.167,.045,.9,t&1?li:ft);return n},{cast:!1,small:!0});st("sandcastle",()=>{let n=new $,t=15784354,e=14467210;n.box(-.9,0,-.9,.9,.7,.9,t);for(let[i,s]of[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]])n.cyl(i,.55,s,.22,.28,1.1,8,t),n.cone(i,1.35,s,.26,.4,8,e);return n.cyl(0,1.1,0,.4,.5,.8,8,t),n.cone(0,1.8,0,.45,.6,8,e),n.cyl(0,2.35,0,.012,.012,.9,4,8018488),n.add(new Vn(.4,.26),G(.2,2.6,0),ft),n.add(new Vn(.4,.26),G(.2,2.6,0,0,we,0),ft),n},{small:!0});st("surfboard",()=>{let n=new $,t=Qt(1,1);return n.add(t,G(0,1.15,0,-.15,0,.08,.3,1.15,.055),e=>Math.abs(e.x)<.07?Xe(li):Xe(ft)),n.add(new de(.14,.4,3),G(0,.38,.14,-.15,0,.08,1,1,.3),3816004),n},{small:!0});st("tikiTorch",()=>{let n=new $;n.cyl(0,1,0,.05,.065,2.1,6,10845266);for(let t of[.5,.9,1.3])n.cyl(0,t,0,.075,.075,.07,6,4862752);return n.cyl(0,2.2,0,.2,.1,.28,8,3811868),n},{small:!0});st("tikiFlame",()=>{let n=new $;return n.cone(0,2.55,0,.14,.5,6,16751146),n.cone(0,2.5,0,.08,.34,6,16769658),n},{glow:!0,cast:!1,receive:!1,small:!0});st("flamingo",()=>{let n=new $;return n.add(Qt(.3,1),G(0,.95,0,0,0,0,1,.82,1.45),ft),n.add(Qt(.2,0),G(-.04,.95,-.42,0,0,0,.9,.9,1),16752582),ai(n,[[0,1,.3],[0,1.45,.52],[0,1.9,.38],[0,2.15,.52]],[.065,.055,.05,.05],5,ft),n.add(Qt(.1,0),G(0,2.2,.56),ft),n.add(new de(.045,.2,4),G(0,2.16,.7,we/2.4,0,0),2763312),ai(n,[[.07,.78,0],[.07,.4,.02],[.07,.02,0]],[.028,.024,.022],4,15764136),ai(n,[[-.07,.78,0],[-.07,.52,.2],[-.07,.4,.04]],[.028,.024,.022],4,15764136),n},{small:!0});st("sailboat",()=>{let n=new $,t=new sn(1,8,4,0,J,we/2,we/2);return n.add(t,G(0,.7,0,0,0,0,2.8,.7,1),e=>e.y>.52?Xe(15331060):Xe(2968173)),n.add(new So(1,8),G(0,.7,0,-we/2,0,0,2.8,1,1),13213802),n.cyl(0,3.8,0,.05,.07,6.2,5,14209216),cf(n,[.1,1,0],[.1,6.5,0],[-2.4,1.2,0],li,14998731),cf(n,[0,1,0],[2.6,.9,0],[0,6.2,0],ft,15255254),n.box(-2.55,.65,-.04,-2.2,1.3,.04,13213802),n},{cast:!1});st("buoy",()=>{let n=new $;for(let t=0;t<4;t++)n.cyl(0,.2+t*.28,0,.5-t*.07,.55-t*.07,.28,8,t&1?li:14235179);return n.cyl(0,1.5,0,.04,.04,.8,4,3816004),n.add(Qt(.12,0),G(0,1.95,0),3816004),n},{cast:!1,small:!0});st("buoyLamp",()=>{let n=new $;return n.add(Qt(.2,0),G(0,2,0),16769146),n},{glow:!0,cast:!1,receive:!1,small:!0});st("lighthouse",()=>{let n=new $,t=7,e=27,i=3.6,s=2.15;for(let a=0;a<t;a++){let c=a/t,l=(a+1)/t;n.cyl(0,(c+l)*.5*e+1.4,0,i+(s-i)*l,i+(s-i)*c,e/t+.01,12,a&1?15985888:14104622)}n.cyl(0,.8,0,4.4,4.9,1.6,12,9275004),n.box(-2.1,0,4,2.1,3,8,15787732),n.add(new de(3,1.6,4),G(0,3.8,6,0,we/4,0),11553330),n.box(-.6,0,8,.6,1.9,8.06,4861728);let r=e+1.4;n.cyl(0,r+.1,0,3,2.5,.35,12,2764344);for(let a=0;a<12;a++){let c=a/12*J;n.cyl(Math.cos(c)*2.85,r+.7,Math.sin(c)*2.85,.05,.05,1,4,2764344)}n.cyl(0,r+.5,0,3,3,.07,12,2764344),n.cyl(0,r+1.7,0,1.4,1.6,2.2,8,13625584),n.cone(0,r+3.6,0,1.9,1.7,8,14104622),n.cyl(0,r+4.7,0,.05,.05,1.4,4,2764344);let o=Ae(9);for(let a=0;a<7;a++){let c=o()*J,l=5.4+o()*2.4;n.add(Qt(1+o()*1.2,1),G(Math.cos(c)*l,.2,Math.sin(c)*l,0,o()*6,0,1.3,.7,1),7170662)}return n},{keep:!0});st("lighthouseLamp",()=>{let n=new $,t=27+1.4;return n.cyl(0,t+1.7,0,1.15,1.25,1.9,8,16771488),n},{glow:!0,cast:!1,receive:!1,keep:!0});st("beachHut",()=>{let n=new $;for(let e=0;e<6;e++)n.box(-1.5+e*.5,0,-1.2,-1+e*.5,2.3,1.2,e&1?li:ft);let t=[[-1.8,2.3,-1.5],[1.8,2.3,-1.5],[0,3.3,-1.5],[-1.8,2.3,1.5],[1.8,2.3,1.5],[0,3.3,1.5]];return n.quad(t[0],t[3],t[5],t[2],13198154),n.quad(t[4],t[1],t[2],t[5],12080445),n.tri(t[0],t[2],t[1],14268554),n.tri(t[3],t[4],t[5],14268554),n.quad([-1.8,2.3,-1.5],[1.8,2.3,-1.5],[1.8,2.3,1.5],[-1.8,2.3,1.5],9071176),n.box(-.45,0,1.2,.45,1.8,1.26,4862752),n.box(-1.3,0,1.2,-.7,.9,1.5,9071176),n});st("starfish",()=>{let n=new $;for(let t=0;t<5;t++){let e=t/5*J;n.add(new de(.11,.42,4),G(Math.cos(e)*.2,.05,Math.sin(e)*.2,we/2,-e+we/2,0),ft)}return n.add(Qt(.12,0),G(0,.06,0,0,0,0,1,.5,1),ft),n},{cast:!1,small:!0});st("shell",()=>{let n=new $;return n.add(new de(.2,.55,6),G(0,.15,0,we/2.3,.4,0),t=>t.y>.15?Xe(li):Xe(ft)),n.add(Qt(.12,0),G(.02,.1,.14),li),n},{cast:!1,small:!0});st("crab",()=>{let n=new $;n.add(Qt(.22,1),G(0,.17,0,0,0,0,1.3,.55,1),ft);for(let t of[-1,1]){n.add(Qt(.1,0),G(t*.34,.2,.25,0,0,0,1.2,.8,1),ft),n.beam([t*.22,.17,.12],[t*.34,.2,.25],.04,.04,ft);for(let e=0;e<3;e++)n.beam([t*.2,.14,-.1+e*.1],[t*.45,.02,-.15+e*.12],.025,.025,11022378);n.add(Qt(.035,0),G(t*.07,.34,.15),1381658)}return n},{cast:!1,small:!0});st("lollipop",()=>{let n=new $;n.cyl(0,1.7,0,.1,.12,3.4,6,li);let t=3.9,e=1.25;n.add(new me(e,e,.2,18),G(0,t,0,we/2,0,0),li);for(let i of[-1,1]){let s=[];for(let h=0;h<=40;h++){let u=h/40,f=u*2.1*J,d=.12+(e-.18)*u;s.push([Math.cos(f)*d,t+Math.sin(f)*d,i*.11])}let a=s,c=[],l=[];for(let h=0;h<=40;h++){let u=h/40,f=u*2.1*J,d=s[h]?Math.hypot(s[h][0],s[h][1]-t):.1,m=.22;c.push([Math.cos(f)*(d-m*.5),t+Math.sin(f)*(d-m*.5),i*.115]),l.push([Math.cos(f)*(d+m*.5),t+Math.sin(f)*(d+m*.5),i*.115])}for(let h=0;h<40;h++)i>0?n.quad(c[h],l[h],l[h+1],c[h+1],ft):n.quad(c[h],c[h+1],l[h+1],l[h],ft)}return n});st("candyCane",()=>{let n=new $,t=[],e=[],i=3,s=.75;for(let r=0;r<=8;r++)t.push([0,r/8*i,0]),e.push(.17);for(let r=1;r<=8;r++){let o=r/8*we;t.push([s-Math.cos(o)*s,i+Math.sin(o)*s,0]),e.push(.17)}return ai(n,t,e,6,(r,o,a,c)=>c&1?Xe(li):Xe(ft),!0),n});st("cottonTree",()=>{let n=new $;return n.cyl(0,1.3,0,.1,.16,2.6,6,15786448),[[0,3.9,0,1.7,1],[-1.2,3.4,.4,1.1,0],[1.3,3.5,-.3,1.2,0],[.2,4.9,.3,1,0],[.1,3.2,1.2,.9,0]].forEach(([e,i,s,r,o],a)=>n.add(Qt(r,o),G(e,i,s,0,a*1.3,0),c=>c.y<i-r*.4?Xe(14997222):Xe(ft))),n});st("gumdropTree",()=>{let n=new $;return n.cyl(0,.4,0,.14,.18,.8,6,15786448),[[1.5,.5,1.2],[1.1,1.6,1],[.75,2.5,.85]].forEach(([t,e,i])=>{n.add(new sn(t,8,4,0,J,0,we/2),G(0,e,0,0,e*3,0,1,i,1),ft),n.cyl(0,e,0,t,t,.12,8,16051420)}),n.add(Qt(.12,0),G(0,3.45,0),16773832),n});st("cupcake",()=>{let n=new $;n.add(new me(1.5,1.05,1.7,14,1,!0),G(0,.85,0),i=>Math.floor((Math.atan2(i.z,i.x)+we)/(J/14))&1?Xe(ft):Xe(15259844)),n.cyl(0,.04,0,1.05,1.05,.08,14,15259844);let t=[16754383,16748480,16743092];[[1.55,1.9,.75],[1.15,2.55,.65],[.7,3.1,.55]].forEach(([i,s,r],o)=>n.add(Qt(i,1),G(0,s,0,0,o,0,1,r,1),t[o])),n.add(Qt(.3,1),G(0,3.75,0),14036282),n.cyl(.05,4,0,.015,.015,.4,3,3824170,0,0,.4);let e=Ae(5);for(let i=0;i<9;i++){let s=e()*J,r=1.9+e()*1.1,o=1.5-(r-1.8)*.9;n.add(new yn(.28,.07,.07),G(Math.cos(s)*o*.8,r+.1,Math.sin(s)*o*.8,0,s,.3),[16773792,8050943,11832063,10286490][i&3])}return n},{});st("gingerbread",()=>{let n=new $,t=11035695,e=16183268;n.box(-2.7,0,-2.2,2.7,3.1,2.2,t),n.box(-2.78,0,2.14,2.78,.18,2.26,e),n.box(-2.78,2.95,2.14,2.78,3.1,2.26,e);for(let r of[-2.78,2.7])n.box(r,0,-2.26,r+.08,3.1,2.26,e);let i=[[-3.2,3,-2.6],[3.2,3,-2.6],[0,5.2,-2.6]],s=[[-3.2,3,2.6],[3.2,3,2.6],[0,5.2,2.6]];n.quad(i[0],s[0],s[2],i[2],ft),n.quad(s[1],i[1],i[2],s[2],ft),n.tri(s[0],s[1],s[2],t),n.tri(i[1],i[0],i[2],t),n.box(-3.25,2.92,-2.65,3.25,3.05,2.65,e);for(let r=0;r<6;r++){let o=(r+.5)/6;n.add(Qt(.2,0),G(-2.7+o*5.4,3+Math.min(o,1-o)*4+.08,2.64),[16731501,5099745,16765498,8116586,16747069,11832063][r])}n.box(-.55,0,2.2,.55,1.9,2.28,5911328),n.add(Qt(.1,0),G(.3,1,2.32),16765498),n.box(1.4,3.6,-1.4,2.2,5.6,-.7,13195066),n.box(1.35,5.5,-1.45,2.25,5.7,-.65,e);for(let[r,o]of[[-2.7,2.2],[2.7,2.2]])n.cyl(r,1.2,o+.3,.09,.09,2.4,5,li),n.add(Qt(.2,0),G(r,2.5,o+.3),16731501);return n});st("gingerbreadWin",()=>{let n=new $;return n.box(-2.1,1.1,2.2,-1,2.3,2.26,16765562),n.box(1,1.1,2.2,2.1,2.3,2.26,16765562),n.box(-.3,3.5,2.62,.3,4.1,2.68,16765562),n},{glow:!0,cast:!1,receive:!1});st("donut",()=>{let n=new $,t=14459486;n.add(new jn(1.6,.7,8,14),G(0,0,0,we/2),(i,s)=>s.y>.35?Xe(ft):Xe(t));let e=Ae(11);for(let i=0;i<14;i++){let s=e()*J,r=1.6+(e()-.5)*.7;n.add(new yn(.34,.08,.08),G(Math.cos(s)*r,.62,Math.sin(s)*r,0,-s+e(),0),[16773792,8050943,16183264,10286490,16739179][i%5])}return n});st("iceCreamCone",()=>{let n=new $;return n.add(new de(1.2,3.6,10),G(0,1.8,0,we,0,0),t=>Math.floor(t.y*1.8)+Math.floor((Math.atan2(t.z,t.x)+we)/(J/10))&1?Xe(14263386):Xe(12618302)),n.add(Qt(1.35,1),G(0,4.35,0),ft),n.add(new jn(1.15,.28,6,12),G(0,3.85,0,we/2),ft),n.add(Qt(1.1,1),G(.05,5.7,0),16773334),n.add(new jn(.95,.24,6,12),G(0,5.3,0,we/2),16773334),n.add(Qt(.3,1),G(0,6.85,0),14036282),n.cyl(.06,7.2,0,.015,.015,.5,3,3824170,0,0,.3),n});st("rainbowGate",()=>{let n=new $;[15221311,15895086,16175674,5817434,4172008,5071574,10115286].forEach((e,i)=>{let s=11.9-i*.7;n.add(new jn(s,.42,5,22,we),G(0,0,0),e)});for(let e of[-1,1])n.add(Qt(2.4,1),G(e*10.6,.8,0,0,.5,0,1.15,.8,1),li),n.add(Qt(1.7,1),G(e*12.2,.4,1.6,0,1.5,0,1,.8,1),li),n.add(Qt(1.5,1),G(e*9,.5,-1.4,0,2.5,0,1,.7,1),15919871);return n},{keep:!0});st("candyFlower",()=>{let n=new $,t=1.6;n.cyl(0,t/2,0,.04,.05,t,5,7061354);for(let e=0;e<7;e++){let i=e/7*J;n.add(new de(.2,.7,4),G(Math.cos(i)*.3,t+.06,Math.sin(i)*.3,-Math.sin(i)*1.3,0,Math.cos(i)*1.3),ft)}return n.add(Qt(.17,0),G(0,t+.1,0),16765498),n.add(new de(.2,.35,4),G(.45,.45,0,0,0,-.5),7061354),n},{small:!0,cast:!1});st("marshmallow",()=>{let n=new $;return[[0,0,.5,.8],[.8,.3,.42,.7],[-.4,.8,.45,.6]].forEach(([t,e,i,s],r)=>{n.cyl(t,s/2,e,i,i,s,8,(o,a)=>a.y>.5?Xe(16774390):Xe(ft))}),n},{small:!0});st("rockCandy",()=>{let n=new $,t=Ae(31);n.add(new me(.55,.7,2.6,6),G(0,1.3,0,.05,.3,-.04),ft),n.add(new de(.55,.9,6),G(0,3.05,0,.05,.3,-.04),ft);for(let e=0;e<5;e++){let i=e/5*J+t(),s=1+t()*1.4,r=new me(.28,.38,s,6);n.add(r,G(Math.cos(i)*.8,s/2,Math.sin(i)*.8,Math.sin(i)*.5,i,-Math.cos(i)*.5),ft),n.add(new de(.28,.4,6),G(Math.cos(i)*(.8+Math.sin(i)*0),s+.15,Math.sin(i)*.8,0,i,0),ft)}return n});var Qb=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,ff=(()=>{let n=jo(new fn({vertexColors:!0})),t=n.onBeforeCompile;return n.onBeforeCompile=(e,i)=>{t(e,i),e.uniforms.uLamp=Fr.uLamp,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;
varying vec3 vNrm;
varying vec2 vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 isc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vLocal = position * isc;
        vNrm = normal;
        vSeed = vec2(floor(mod(instanceMatrix[3].x * 0.173 + instanceMatrix[3].z * 0.311, 251.0)), isc.y);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLamp;
varying vec3 vLocal;
varying vec3 vNrm;
varying vec2 vSeed;`+Qb).replace("diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);",`diffuseColor.rgb *= mix(vColor.rgb, vAccent, vAccentMask);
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
        totalEmissiveRadiance += winGlow;`)},n.customProgramCacheKey=()=>"tower-v1",n})();function gp(n,t,e,i,s){let r=jo(n),o=r.onBeforeCompile;return r.onBeforeCompile=(a,c)=>{o(a,c),a.uniforms.uTime=Fr.uTime,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        float lowK = 1.0 - clamp(position.y / ${s.toFixed(2)}, 0.0, 1.0);
        transformed.y += sin(uTime * 1.4 + ph) * ${e.toFixed(2)};
        transformed.x += sin(uTime * 2.3 + position.y * 2.0 + ph) * ${i.toFixed(2)} * lowK;
        transformed.z += cos(uTime * 1.9 + position.y * 1.6 + ph) * ${i.toFixed(2)} * lowK;`)},r.customProgramCacheKey=()=>t,r}var jb=gp(new un({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1}),"ghost-v1",.22,.12,2.6),tv=gp(new un({vertexColors:!0}),"wisp-v1",.3,0,1);st("tower",()=>{let n=new $;return n.box(-.5,0,-.5,.5,1,.5,{side:ft,top:3748687,bottom:1118232}),n},{mat:ff});st("towerStep",()=>{let n=new $;return n.box(-.5,0,-.5,.5,.62,.5,{side:ft,top:3748687,bottom:1118232}),n.box(-.34,.62,-.34,.34,1,.34,{side:ft,top:3748687,bottom:1118232}),n},{mat:ff});st("towerCrown",()=>{let n=new $;return n.box(-.5,0,-.5,.5,.8,.5,{side:ft,top:3748687,bottom:1118232}),n.box(-.26,.8,-.26,.26,1,.26,{side:ft,top:3748687,bottom:1118232}),n},{mat:ff});st("antenna",()=>{let n=new $;return n.cyl(0,3.5,0,.12,.2,7,5,6974082),n.cyl(0,2.5,0,.04,.04,3,4,6974082,0,0,we/2),n.box(-.9,5.2,-.04,.9,5.3,.04,6974082),n},{cast:!1});st("antennaLamp",()=>{let n=new $;return n.add(Qt(.32,0),G(0,7.2,0),16727357),n},{glow:!0,cast:!1,receive:!1});st("roofTank",()=>{let n=new $;n.cyl(0,2.4,0,1.5,1.5,2.4,8,8022626),n.cone(0,4.1,0,1.7,1,8,5917252);for(let[t,e]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([t,0,e],[t*.9,1.2,e*.9],.12,.12,4868696);return n},{cast:!1});st("acUnit",()=>{let n=new $;return n.box(-1.2,0,-.8,1.2,1.1,.8,9079452),n.cyl(-.5,1.15,0,.5,.5,.06,10,3816008),n.cyl(.6,1.15,0,.4,.4,.06,10,3816008),n},{cast:!1,small:!0});st("billboard",()=>{let n=new $;n.box(-4.2,3,-.25,4.2,8,.25,1381151);for(let t of[-3,3])n.box(t-.15,0,-.15,t+.15,3.1,.15,2762808);return n},{cast:!1});st("billboardGlow",()=>{let n=new $,t=.12;n.box(-3.9,3.3,.25,3.9,7.7,.32,ft);for(let e of[4.1,5.3,6.5])n.box(-3.2,e,.32,3.2-(e>6?2:0),e+.55,.36,new ct(.02,.02,.05));return n},{glow:!0,cast:!1,receive:!1});st("streetLamp",()=>{let n=new $;return n.cyl(0,3,0,.09,.14,6,6,4868700),n.beam([0,5.9,0],[1.3,6.2,0],.1,.1,4868700),n},{cast:!1,small:!0});st("streetLampGlow",()=>{let n=new $;return n.box(1,6.05,-.22,1.7,6.17,.22,16773320),n},{glow:!0,cast:!1,receive:!1,small:!0});st("car",()=>{let n=new $;n.box(-.9,.3,-2.1,.9,.95,2.1,ft),n.box(-.78,.95,-1,.78,1.45,1.1,1382952);for(let t of[-1,1])for(let e of[-1.3,1.3])n.cyl(t*.88,.32,e,.33,.33,.24,8,1381658,0,0,we/2);return n},{cast:!1,small:!0});st("carLights",()=>{let n=new $;for(let t of[-1,1])n.box(t*.6-.15,.55,2.1,t*.6+.15,.75,2.14,16773824),n.box(t*.6-.16,.6,-2.14,t*.6+.16,.72,-2.1,16722474);return n},{glow:!0,cast:!1,receive:!1,small:!0});st("neonTree",()=>{let n=new $;return n.cyl(0,1.1,0,.12,.2,2.2,5,2761280),[[0,3.1,0,1.3],[.7,2.5,.3,.8],[-.7,2.7,-.2,.9]].forEach(([t,e,i,s])=>n.add(Qt(s,1),G(t,e,i),ft)),n},{glow:!0,cast:!1,receive:!1});st("neonRing",()=>{let n=new $;return n.add(new jn(16,.55,5,28),G(0,0,0),ft),n.add(new jn(12.5,.3,5,28),G(0,0,0),15130879),n},{glow:!0,cast:!1,receive:!1,keep:!0});st("needle",()=>{let n=new $,t=9078438;return n.cyl(0,52,0,1.4,2.6,104,8,t),n.cyl(0,3,0,4.2,5.4,6,8,5920366),n.add(Qt(1,1),G(0,108,0,0,0,0,13,3.2,13),t),n.cyl(0,111.6,0,7,11,.8,12,2762816),n.cyl(0,114,0,3,4,4.5,10,5591674),n.cyl(0,124,0,.18,.5,18,5,t),n},{keep:!0});st("needleGlow",()=>{let n=new $;return n.cyl(0,108.2,0,11.6,11.6,.9,16,6742271),n.cyl(0,105.6,0,8.5,8.5,.4,16,16734928),n.add(Qt(.9,0),G(0,133.5,0),16727357),n},{glow:!0,cast:!1,receive:!1,keep:!0});st("ferrisFrame",()=>{let n=new $,t=6973064,e=27;for(let i of[-3,3])n.beam([-13,0,i],[0,e,i],1.1,1.1,t),n.beam([13,0,i],[0,e,i],1.1,1.1,t),n.beam([-9.6,6,i],[9.6,6,i],.7,.7,t);return n.beam([0,e,-3.4],[0,e,3.4],1.4,1.4,3815512),n.box(-15,0,-4.5,15,1,4.5,3025988),n},{keep:!0});st("ferrisWheel",()=>{let n=new $,t=27,e=22;for(let i=0;i<16;i++){let s=i/16*J;for(let a of[-1.6,1.6])n.beam([0,t,a],[Math.cos(s)*e,t+Math.sin(s)*e,a],.28,.28,8025754);let r=Math.cos(s)*e,o=t+Math.sin(s)*e;n.box(r-1.4,o-3,-1.7,r+1.4,o-.4,1.7,ft),n.box(r-1.5,o-.5,-1.8,r+1.5,o-.2,1.8,2762816),n.beam([r,o-.4,-1.5],[r,o,-1.5],.1,.1,8025754),n.beam([r,o-.4,1.5],[r,o,1.5],.1,.1,8025754)}return n},{keep:!0});st("ferrisGlow",()=>{let n=new $,t=27,e=22;for(let i of[-1.6,1.6])n.add(new jn(e,.4,4,40),G(0,t,i),i<0?16734928:6742271);for(let i=0;i<16;i++){let s=i/16*J;n.add(Qt(.45,0),G(Math.cos(s)*e,t+Math.sin(s)*e,0),[16765498,16734928,6742271][i%3])}return n.add(Qt(1.3,1),G(0,t,0),16770720),n},{glow:!0,cast:!1,receive:!1,keep:!0});function ev(n){return()=>{let t=new $,e=Ae(700+n),i=[6.2,8.4,4.6][n],s=[.7,1.4,.4][n],r=[],o=[];for(let c=0;c<=5;c++){let l=c/5;r.push([s*Math.sin(l*3.1)*.5,i*l,s*.4*Math.sin(l*5.3)]),o.push(.42*(1-l*.78)+.05)}ai(t,r,o,6,ft,!1);let a=[4,6,3][n];for(let c=0;c<a;c++){let l=.35+c/a*.6,h=r[Math.min(5,Math.floor(l*5))],u=c*2.4+e(),f=(1.6+e()*1.8)*(1.15-l*.55),d=Math.cos(u),m=Math.sin(u),x=[h[0]+d*f*.5,h[1]+f*.45,h[2]+m*f*.5],g=[x[0]+d*f*.5,x[1]+f*.5,x[2]+m*f*.5];ai(t,[h,x,g],[.14,.1,.04],5,ft,!0);let p=[x[0]+d*f*.35-m*.4,x[1]+f*.55,x[2]+m*f*.35+d*.4];ai(t,[x,p],[.08,.025],4,ft,!0)}return t}}for(let n=0;n<3;n++)st("deadTree"+n,ev(n));st("willow",()=>{let n=new $,t=Ae(81);ai(n,[[0,0,0],[.3,1.8,.1],[-.1,3.4,0],[.2,4.4,0]],[.55,.42,.32,.28],6,5917266,!1),n.add(Qt(2.6,1),G(.2,5,0,0,0,0,1,.5,1),ft);for(let e=0;e<18;e++){let i=e/18*J+t()*.3,s=1.6+t()*1.5,r=3.2+t()*1.8,o=[.2+Math.cos(i)*s,4.9,Math.sin(i)*s],a=[o[0]+Math.cos(i)*.5,o[1]-r*.5,o[2]+Math.sin(i)*.5],c=[a[0]+Math.cos(i)*.15,o[1]-r,a[2]+Math.sin(i)*.15];ea(n,[o,a,c],l=>.42*(1-l*.85),[-Math.sin(i),0,Math.cos(i)],ft,ft)}return n});function nv(n){return()=>{let t=new $,e=5204554;return n===0?(t.box(-.55,0,-.14,.55,1.1,.14,ft),t.add(new me(.55,.55,.28,10,1,!1,0,we),G(0,1.1,0,we/2,0,we/2),ft),t.box(-.7,0,-.4,.7,.14,.4,e)):n===1?(t.box(-.18,0,-.14,.18,1.7,.14,ft),t.box(-.55,1.05,-.14,.55,1.4,.14,ft),t.box(-.6,0,-.5,.6,.16,.5,e)):n===2?(t.add(new me(.2,.36,2.1,4),G(0,1.15,0,0,we/4,0),ft),t.add(new de(.2,.4,4),G(0,2.4,0,0,we/4,0),ft),t.box(-.55,0,-.55,.55,.3,.55,e)):(t.box(-.5,0,-.1,.5,.8,.1,ft),t.box(-.45,0,-.4,.45,.1,.5,e),t.box(-.35,.02,.2,.35,.18,1.3,6973044)),t}}for(let n=0;n<4;n++)st("tomb"+n,nv(n),{small:!1});st("crypt",()=>{let n=new $,t=ft,e=2762292;n.box(-3.2,0,-3.6,3.2,3.8,3.4,t),n.box(-3.5,3.8,-3.9,3.5,4.2,3.7,6973050),n.tri([-3.3,4.2,3.7],[3.3,4.2,3.7],[0,5.9,3.7],t),n.tri([3.3,4.2,-3.9],[-3.3,4.2,-3.9],[0,5.9,-3.9],t),n.quad([-3.5,4.2,-3.9],[-3.5,4.2,3.7],[0,5.9,3.7],[0,5.9,-3.9],4867672),n.quad([3.5,4.2,3.7],[3.5,4.2,-3.9],[0,5.9,-3.9],[0,5.9,3.7],4078158),n.box(-1,0,3.35,1,2.9,3.45,e);for(let i of[-2.4,-1.4,1.4,2.4])n.cyl(i,1.9,3.75,.22,.22,3.8,6,10131112);return n.box(-3,0,3.4,3,.25,4.4,6973050),n.add(Qt(.35,0),G(0,6.2,3.7),10131112),n});st("cryptGlow",()=>{let n=new $;return n.box(-.8,.1,3.4,.8,2.7,3.47,7208880),n},{glow:!0,cast:!1,receive:!1});st("ironFence",()=>{let n=new $,t=6973050;n.box(-2,.35,-.04,2,.5,.04,t),n.box(-2,1.05,-.04,2,1.2,.04,t);for(let e=0;e<12;e++){let i=-1.95+e*.35454545454545455;n.box(i-.03,0,-.03,i+.03,1.35,.03,t),n.cone(i,1.45,0,.06,.2,4,t)}for(let e of[-2,2])n.box(e-.1,0,-.1,e+.1,1.7,.1,5920362),n.add(Qt(.12,0),G(e,1.8,0),5920362);return n},{cast:!1,small:!0});st("jackOLantern",()=>{let n=new $;return n.add(Qt(.7,1),G(0,.55,0,0,0,0,1.15,.85,1),ft),n.cyl(.02,1.15,0,.06,.1,.25,5,3824170),n},{small:!0});st("jackGlow",()=>{let n=new $,t=.62,e=16761914;return n.tri([-.4,t+.08,.98],[-.14,t+.08,1.02],[-.27,t+.32,1],e),n.tri([.14,t+.08,1.02],[.4,t+.08,.98],[.27,t+.32,1],e),n.quad([-.35,t-.3,.97],[.35,t-.3,.97],[.3,t-.12,1],[-.3,t-.12,1],e),n},{glow:!0,cast:!1,receive:!1,small:!0});st("ghost",()=>{let n=new $,t=2.2;n.add(new sn(.62,10,6,0,J,0,we/2),G(0,1.45,0,0,0,0,1,1.05,1),ft);let e=new me(.62,.78,1.25,10,2,!0),i=e.attributes.position;for(let s=0;s<i.count;s++)if(i.getY(s)<-.4){let r=Math.atan2(i.getZ(s),i.getX(s));i.setY(s,i.getY(s)-.28*(.5+.5*Math.cos(r*4)))}n.add(e,G(0,.85,0),ft);for(let s of[-1,1])n.add(Qt(.1,0),G(s*.2,1.6,.54,0,0,0,1,1.5,.6),1052696),n.beam([s*.6,1.1,.1],[s*.95,1.3+(s>0?.25:-.1),.35],.16,.16,ft);return n.add(Qt(.1,0),G(0,1.28,.58,0,0,0,1.4,1,.6),1052696),n},{mat:jb,cast:!1,receive:!1});st("hauntedMansion",()=>{let n=new $,t=7170178,e=3486282,i=4865870;n.box(-9,-6,-6,9,.1,6,5920362),n.box(-8,0,-5.5,8,7.5,5.5,t),n.box(-7,7.5,-5,7,11.8,5,7828110);let s=(a,c,l,h,u,f,d,m)=>{n.quad([a,l,u-h],[a,l,f+h],[a,l+d,(u+f)/2],[a,l+d,(u+f)/2],m)},r=[[-8.6,7.5,-5.9],[8.6,7.5,-5.9],[0,10.4,0],[8.6,7.5,5.9],[-8.6,7.5,5.9]];n.tri(r[0],r[1],r[2],e),n.tri(r[1],r[3],r[2],2894398),n.tri(r[3],r[4],r[2],e),n.tri(r[4],r[0],r[2],2894398);let o=[[-7.6,11.8,-5.4],[7.6,11.8,-5.4],[7.6,11.8,5.4],[-7.6,11.8,5.4]];n.quad(o[0],o[3],[-7.6,15.6,0],[-7.6,15.6,0],e),n.tri(o[3],o[2],[0,16.4,0],e),n.tri(o[2],o[1],[0,16.4,0],2894398),n.tri(o[1],o[0],[0,16.4,0],e),n.tri(o[0],o[3],[0,16.4,0],2894398),n.box(-2.6,0,5.2,2.6,17.5,9.6,t),n.cone(0,21.2,7.4,4.2,7.4,4,e,0,we/4,0),n.cyl(0,25.9,7.4,.06,.06,2.6,4,2762810),n.box(-4,0,9.6,4,.3,12.2,5920362);for(let a of[-3.5,-1.2,1.2,3.5])n.cyl(a,2,11.7,.22,.22,3.8,6,9078428);n.box(-4.2,3.9,9.4,4.2,4.4,12.4,i),n.box(-1,.3,9.55,1,3.2,9.65,1841190);for(let a of[-5.5,5.2])n.box(a-.7,8.5,-2.5,a+.7,13.2,-1.2,4867680);for(let a of[-6,6])n.box(a-1.4,0,5.4,a+1.4,4.2,6.8,t);return n},{keep:!0});st("mansionGlow",()=>{let n=new $,t=16765802,e=9306032;for(let i of[-6,6])for(let s of[1.3,5.2])n.box(i-.6,s,5.53+(s<2?1.3:0),i+.6,s+1.7,5.57+(s<2?1.3:0),s<2?t:e);for(let i of[-3.2,3.2])n.box(i-.6,3,5.52,i+.6,5,5.56,t);for(let i of[-4.6,0,4.6])n.box(i-.55,8.6,5.02,i+.55,10.6,5.06,e);return n.box(-.7,12.4,9.55,.7,14.4,9.61,16769946),n.box(-.7,7,9.62,.7,9,9.66,t),n.add(Qt(.9,1),G(0,16,9.6),12124112),n},{glow:!0,cast:!1,receive:!1,keep:!0});st("glowShroom",()=>{let n=new $;n.cyl(0,.45,0,.1,.16,.9,6,13625566),n.add(new sn(.6,10,5,0,J,0,we/2),G(0,.85,0,0,0,0,1,.75,1),ft);for(let t=0;t<5;t++){let e=t*1.7;n.add(Qt(.07,0),G(Math.cos(e)*.34,1.12-t*.04,Math.sin(e)*.34),15138802)}return n},{glow:!0,cast:!1,receive:!1,small:!0});st("lanternPost",()=>{let n=new $,t=6973050;return n.cyl(0,1.5,0,.07,.12,3,6,t),n.cyl(0,.2,0,.2,.28,.4,6,t),ai(n,[[0,2.9,0],[.3,3.35,0],[.8,3.45,0],[1.1,3.25,0]],[.05,.05,.04,.04],4,t,!0),n.box(.92,2.55,-.18,1.28,2.68,.18,t),n.box(.92,2.68,-.02,1.28,3.25,.02,t),n.cone(1.1,3.2,0,.28,.28,4,t,0,we/4,0),n},{cast:!1,small:!0});st("lanternGlow",()=>{let n=new $;return n.box(.95,2.7,-.15,1.25,3.1,.15,16762458),n},{glow:!0,cast:!1,receive:!1,small:!0});st("cauldron",()=>{let n=new $;n.add(Qt(.9,1),G(0,.85,0,0,0,0,1,.78,1),3025978),n.cyl(0,1.5,0,.78,.7,.14,10,1973288);for(let t=0;t<3;t++){let e=t/3*J+.5;n.beam([Math.cos(e)*.6,.5,Math.sin(e)*.6],[Math.cos(e)*.95,0,Math.sin(e)*.95],.12,.12,1973288)}for(let t=0;t<4;t++){let e=t/4*J;n.beam([Math.cos(e)*.7,.1,Math.sin(e)*.7],[Math.cos(e+.5)*.2,.25,Math.sin(e+.5)*.2],.12,.12,5914672)}return n},{small:!0});st("cauldronGlow",()=>{let n=new $;n.cyl(0,1.52,0,.64,.64,.05,10,7208826),n.add(Qt(.12,0),G(.2,1.65,.1),12124080),n.add(Qt(.09,0),G(-.25,1.75,-.05),12124080);for(let t=0;t<4;t++){let e=t/4*J+.8;n.cone(Math.cos(e)*.6,.28,Math.sin(e)*.6,.12,.45,4,t&1?16742938:16761914)}return n},{glow:!0,cast:!1,receive:!1,small:!0});st("scarecrow",()=>{let n=new $,t=8019524;n.cyl(0,1.4,0,.05,.07,2.8,5,t),n.cyl(0,2.05,0,.045,.045,2,5,t,0,0,we/2),n.add(new de(.45,1.2,6),G(0,1.9,0),ft),n.add(Qt(.3,1),G(0,2.75,.02),14139530),n.add(new de(.3,.55,6),G(0,3.12,0),2762292),n.cyl(0,2.92,0,.45,.45,.05,8,2762292);for(let e of[-1,1]){n.add(Qt(.1,0),G(e*.12,2.8,.27),1381658);for(let i=0;i<4;i++)n.add(new de(.03,.4,3),G(e*(1+i*.03),2-i*.07,0,0,0,e*(we/2+i*.4-.5)),15255642)}return n},{small:!0});st("candles",()=>{let n=new $;return[[0,0,.5],[.22,.12,.32],[-.2,.15,.4],[.05,-.2,.26]].forEach(([t,e,i])=>{n.cyl(t,i/2,e,.045,.05,i,5,15722188),n.cone(t,i+.08,e,.035,.14,4,16761914)}),n},{glow:!0,cast:!1,receive:!1,small:!0});st("wisp",()=>{let n=new $;return n.add(Qt(.22,1),G(0,1.2,0),ft),n.add(Qt(.12,0),G(.18,.88,0),ft),n.add(Qt(.08,0),G(-.1,.65,.1),ft),n},{mat:tv,cast:!1,receive:!1,small:!0});st("standingStone",()=>{let n=new $,t=Ae(14),e=new me(.7,1.05,4.2,5);return n.add(e,G(0,2.1,0,.04,.5,-.05),i=>Ne(i.x*2,i.y*1.5+i.z)>.25?Xe(6715786):Xe(ft)),n.add(new de(.7,.8,5),G(0,4.55,0,.04,.5,-.05),ft),n.add(Qt(.7,0),G(.8,.2,.6,0,t(),0,1,.5,1),5204554),n});var Lt=(n,t)=>n[Math.min(n.length-1,Math.floor(t*n.length))];function zr(n){return n.river>.03&&n.riverY!==void 0?n.riverY:qe}var ni=In();function wn(n){return n.track.frameAt(n.s,ni),Math.atan2(ni.pos.x-n.x,ni.pos.z-n.z)}function ii(n,t,e,i,s,r,o=1.2,a=1e9){for(let c=0;c<e;c++){let l=t.x0+12+n.r()*(_e-24),h=t.z0+12+n.r()*(_e-24);n.at(l,h);let u=n.h-zr(n);if(!(n.d<i||n.d>s||n.slope>r||n.bridge>.05||n.tunnel>.05||u<o||u>a)&&!n.coll.blocked(l,h,4))return!0}return!1}var Hc=(n,t,e)=>t>=n.x0&&t<n.x0+_e&&e>=n.z0&&e<n.z0+_e;function na(n,t,e,i={}){n.frameAt(t*n.L,ni),i.x=ni.pos.x+ni.right.x*e,i.z=ni.pos.z+ni.right.z*e,i.y=ni.pos.y,i.along=Math.atan2(ni.tan.x,ni.tan.z);let s=e>=0?-1:1;return i.face=Math.atan2(ni.right.x*s,ni.right.z*s),i.rx=ni.right.x,i.rz=ni.right.z,i}var xp={},iv={h:0,slope:0};function sv(n,t,e,i=iv){let s=n.field,r=2.5;return i.h=s.height(t,e),i.slope=Math.hypot(s.height(t+r,e)-s.height(t-r,e),s.height(t,e+r)-s.height(t,e-r))/(2*r),i}function ln(n,t,e,i,s,r=null){let o=na(n.track,e,i,xp);if(r&&r.maxSlope!==void 0){let a=!1,c=r.minLat??0;for(let l of[1,.88,.76,.66,.58,.5]){if(Math.abs(i*l)<c)break;o=na(n.track,e,i*l,xp);let h=sv(n,o.x,o.z);if(h.slope<=r.maxSlope&&Math.abs(h.h-o.y)<=(r.maxDy??6)){a=!0;break}}if(!a)return!1}if(!Hc(t,o.x,o.z))return!1;if(n.at(o.x,o.z),o.base=n.h,r&&r.base){let a=r.base;for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]])o.base=Math.min(o.base,n.field.height(o.x+c*a,o.z+l*a))}return s(n,o),!0}function Un(n,t,e,i,s,r,o,a,c=null){n.add(t,i,s,r,o,a,c),n.add(e,i,s,r,o,a,c)}var Yi=Math.PI,wp={special(n,t){if(n.w[2]<.25)return;let e=Oe(t.cx*7+11,t.cz*5+3);if(e<.13&&ii(n,t,14,24,85,.12)){let s=wn(n),r=1+n.r()*.3;if(Un(n,"iglu","igluGlow",n.x,n.h-.25,n.z,r,s),n.coll.blockers.push({x:n.x,z:n.z,r:5.5}),n.add("snowman",n.x+Math.cos(s)*6,n.h,n.z-Math.sin(s)*6,1+n.r()*.2,s+.3),n.r()<.6){let o=n.x-Math.cos(s)*7.5,a=n.z+Math.sin(s)*7.5;n.at(o,a),n.slope<.3&&(Un(n,"iglu","igluGlow",o,n.h-.25,a,.8,s+.4),n.coll.blockers.push({x:o,z:a,r:4.5}))}}else if(e>.86&&ii(n,t,14,30,120,.2)){n.add("iceSpire",n.x,n.h-.6,n.z,.7+n.r()*.7,n.r()*J),n.coll.blockers.push({x:n.x,z:n.z,r:5});for(let s=0;s<4;s++){let r=n.r()*J,o=3+n.r()*4;n.add("iceCrystal",n.x+Math.cos(r)*o,n.h-.2,n.z+Math.sin(r)*o,.7+n.r()*.9,n.r()*J),n.add("iceGlow",n.x+Math.cos(r)*o,n.h-.2,n.z+Math.sin(r)*o,1.2,n.r()*J)}}let i={maxSlope:.8,maxDy:9,base:3.2,minLat:12};ln(n,t,.2765,-25,(s,r)=>{Un(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.5,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:6})},i),ln(n,t,.2745,-24,(s,r)=>{Un(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.3,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:5.5})},i),ln(n,t,.2785,26,(s,r)=>{Un(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.25,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:5})},i),ln(n,t,.2755,22,(s,r)=>{s.add("snowman",r.x,s.h,r.z,1.3,r.face),s.add("penguin",r.x+2,s.h,r.z+1,1,r.face+2)},i),ln(n,t,.292,50,(s,r)=>{s.add("iceSpire",r.x,s.h-.8,r.z,1.6,.4),s.coll.blockers.push({x:r.x,z:r.z,r:8})},{maxSlope:.5,maxDy:40})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.9)return;let e=dt(-.3,.35,Ne(n.x*.008+90,n.z*.008+5)),i=dt(7.2,24,n.d),s=dt(45,140,n.h-n.ty),r=.52*(.2+.8*e)*(.25+.75*i)*(1-.85*s)*t;if(n.r()>r||n.coll.blocked(n.x,n.z,1.5))return;let o=n.r(),a=.85+n.r()*.8,c=n.h-.2;o<.74?n.add("snowPine"+Math.floor(n.r()*3),n.x,c,n.z,a,n.r()*J,null,a*(.9+n.r()*.3)):o<.82?n.add("iceCrystal",n.x,n.h-.1,n.z,.8+n.r()*1.1,n.r()*J):o<.97?n.add("rockSnow",n.x,n.h-.2,n.z,.9+n.r()*1.8,n.r()*J):n.add("iceSpire",n.x,n.h-.6,n.z,.6+n.r()*.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=dt(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.15*e*t;if(s<r)n.add("snowDrift",n.x,i-.12,n.z,.6+n.r()*.9,n.r()*J);else if(s<(r+=.1*e*t))n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([15397887,14215418,16054783],n.r()));else if(s<(r+=.012*e))n.add("iceGlow",n.x,i,n.z,.8+n.r()*1,n.r()*J),n.add("iceCrystal",n.x,i-.05,n.z,.35+n.r()*.4,n.r()*J);else if(s<(r+=.006*e)){let o=wn(n),a=1+Math.floor(n.r()*3);for(let c=0;c<a;c++)n.add("penguin",n.x+(n.r()-.5)*2.5,i,n.z+(n.r()-.5)*2.5,.9+n.r()*.3,o+(n.r()-.5)*1.2)}else s<(r+=.003*e)?n.add("snowman",n.x,i,n.z,.9+n.r()*.4,wn(n)+(n.r()-.5)):s<(r+=.02*e)&&n.add("rockSnow",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J)}},_p=[5937738,6989902,4885072,8038474,6266730],rv=[13197359,14715466,11553320,14250044],df=[13128762,4884152,14262330,9067162],Ep={special(n,t){if(n.w[3]<.25)return;let e=Oe(t.cx*5+17,t.cz*3+5);if(e<.06&&ii(n,t,14,30,90,.14)){let s=wn(n);n.add("windmill",n.x,n.h-.1,n.z,1.1,s+n.r()),n.coll.blockers.push({x:n.x,z:n.z,r:4})}else e>.94&&ii(n,t,14,30,100,.14)?(n.add("waterTower",n.x,n.h-.1,n.z,1,n.r()*J),n.coll.blockers.push({x:n.x,z:n.z,r:4})):e>.4&&e<.46&&ii(n,t,14,25,80,.12)&&(n.add("wagon",n.x,n.h,n.z,1.1,n.r()*J),n.add("totem",n.x+6,n.h,n.z+3,1+n.r()*.4,wn(n)),n.coll.blockers.push({x:n.x,z:n.z,r:6}));let i={maxSlope:.55,maxDy:10,base:5,minLat:13};ln(n,t,.4025,-22,(s,r)=>{Un(s,"saloon","saloonWin",r.x,r.base-.2,r.z,1,r.face,df[0]),s.coll.blockers.push({x:r.x,z:r.z,r:9})},i),ln(n,t,.4062,-22,(s,r)=>{Un(s,"saloon","saloonWin",r.x,r.base-.2,r.z,.85,r.face,df[1]),s.coll.blockers.push({x:r.x,z:r.z,r:8})},i),ln(n,t,.3985,-22,(s,r)=>{Un(s,"saloon","saloonWin",r.x,r.base-.2,r.z,.9,r.face,df[2]),s.coll.blockers.push({x:r.x,z:r.z,r:8})},i),ln(n,t,.404,28,(s,r)=>{s.add("waterTower",r.x,r.base-.1,r.z,1.2,.3),s.coll.blockers.push({x:r.x,z:r.z,r:5})},i),ln(n,t,.409,30,(s,r)=>{s.add("windmill",r.x,r.base-.1,r.z,1.25,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:4})},i),ln(n,t,.3995,22,(s,r)=>{s.add("wagon",r.x,r.base,r.z,1.2,r.face+1.6)},i),ln(n,t,.4115,-18,(s,r)=>{s.add("totem",r.x,r.base,r.z,1.3,r.face)},i),ln(n,t,.428,0,(s,r)=>{s.add("stoneArch",r.x,r.y-.7,r.z,1,r.along)}),ln(n,t,.372,0,(s,r)=>{s.add("stoneArch",r.x,r.y-.7,r.z,.9,r.along)})},big(n,t){if(n.d<8||n.bridge>.3||n.tunnel>.2)return;let e=1-dt(.25,.75,n.slope),i=dt(8,28,n.d),s=n.r(),r=n.h-.15;if(s<.45){if(n.slope>.6||n.r()>.075*(.3+.7*i)*t||n.coll.blocked(n.x,n.z,1.5))return;n.add("cactus"+Math.floor(n.r()*3),n.x,r,n.z,.8+n.r()*.7,n.r()*J,Lt(_p,n.r()))}else if(s<.62){if(n.slope>.5||n.d<20||n.r()>.16*e*t||n.coll.blocked(n.x,n.z,3))return;n.add("hoodoo",n.x,n.h-.5,n.z,.9+n.r()*1.5,n.r()*J,Lt(rv,n.r()))}else if(s<.97){if(n.r()>.34*(.2+.8*dt(.1,.6,n.slope)+.2*i)*t||n.coll.blocked(n.x,n.z,1.5))return;n.add("rockRed",n.x,n.h-.25,n.z,.9+n.r()*2.4,n.r()*J)}else n.r()<.3*t&&n.add("yucca",n.x,r,n.z,1+n.r()*.7,n.r()*J,Lt([6982226,8034904],n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=dt(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.05*e*t;s<r?n.add("yucca",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([6982226,8034904],n.r())):s<(r+=.014*e)?n.add("barrelCactus",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Lt(_p,n.r())):s<(r+=.012*e)?n.add("tumbleweed",n.x,i,n.z,.7+n.r()*.8,n.r()*J):s<(r+=.05*e)?n.add("grass",n.x,i,n.z,.6+n.r()*.7,n.r()*J,Lt([14266458,13146696,12097098],n.r())):s<(r+=.03*e)&&n.add("rockRed",n.x,i-.1,n.z,.35+n.r()*.7,n.r()*J)}},pf=[5679162,7127108,4168262,8046670],yp=[16734810,4175359,16765498,16747216,4186280],Gc=[16739179,5099745,16765498,16751312,8116586],ov=[16739179,16765498,16053503,5099745,16751178],Tp={special(n,t){if(n.w[4]<.25)return;if(Oe(t.cx*3+29,t.cz*11+7)<.3&&ii(n,t,18,22,110,.2,.4,2.8)&&n.lat>0){let i=wn(n),s=1+Math.floor(n.r()*3);for(let r=0;r<s;r++){let o=n.x+(n.r()-.5)*12,a=n.z+(n.r()-.5)*12;n.at(o,a),!(n.h<qe+.35||n.h>qe+2.8||n.slope>.25)&&(n.add("beachUmbrella",o,n.h-.02,a,1.1+n.r()*.3,n.r()*J,Lt(yp,n.r())),n.add("lounger",o+1.7,n.h,a+.4,1,i+(n.r()-.5)*.5,Lt(Gc,n.r())),n.add("lounger",o-1.7,n.h,a-.3,1,i+(n.r()-.5)*.5,Lt(Gc,n.r())),n.add("towel",o+.4,n.h,a+2.4,1,n.r()*3,Lt(Gc,n.r())),n.r()<.5&&n.add("sandcastle",o-3,n.h,a+2,1.2,n.r()*J,Lt(Gc,n.r())),n.coll.blockers.push({x:o,z:a,r:4}))}if(n.r()<.5){let r=n.x+9,o=n.z-3;n.at(r,o),n.h>qe+.5&&n.h<qe+3&&n.slope<.25&&(n.add("beachHut",r,n.h-.1,o,1.2,i,Lt(yp,n.r())),n.add("tikiTorch",r+2.4,n.h,o+2.4,1,0),n.add("tikiFlame",r+2.4,n.h,o+2.4,1,0))}}ln(n,t,.5395,78,(i,s)=>{for(let r=0;r<5;r++){let o=r*1.3;i.add("rockCoast",s.x+Math.cos(o)*6,qe-1.4,s.z+Math.sin(o)*6,2.2+r%2,o)}i.add("lighthouse",s.x,qe-1.2,s.z,1,s.face+Yi),i.add("lighthouseLamp",s.x,qe-1.2,s.z,1,s.face+Yi),i.coll.blockers.push({x:s.x,z:s.z,r:12})}),ln(n,t,.5265,26,(i,s)=>{i.add("flamingo",s.x,i.h,s.z,1.2,s.face),i.add("flamingo",s.x+2.2,i.h,s.z+1.4,1.1,s.face+.6)})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2)return;let e=n.h-qe,i=n.h-.2;if(e<0){if(n.d>60&&n.d<340&&e<-1.3&&n.bridge<.05){let c=n.r();c<.0035*t?n.add("sailboat",n.x,qe-.2,n.z,1.1+n.r()*.6,n.r()*J,Lt(ov,n.r()),void 0,.05,.04):c<.0035*t+.0016&&(n.add("buoy",n.x,qe-.25,n.z,1,0),n.add("buoyLamp",n.x,qe-.25,n.z,1,0))}return}if(n.slope>.95||e<.6)return;let s=n.lat<0,r=s?dt(8,60,-n.lat):0,o=n.r(),a=dt(7.2,22,n.d);if(s){let c=dt(-.4,.3,Ne(n.x*.01+33,n.z*.01)),l=(.2+.55*r)*(.3+.7*c)*(.25+.75*a)*t;if(n.r()>l||n.coll.blocked(n.x,n.z,1.5))return;let h=.85+n.r()*.7;o<.56?n.add("palm"+Math.floor(n.r()*3),n.x,i,n.z,h,n.r()*J,Lt(pf,n.r())):o<.72?n.add("bananaPlant",n.x,i,n.z,h,n.r()*J,Lt(pf,n.r())):o<.8?n.add("umbrellaTree",n.x,i,n.z,h*.9,n.r()*J,Lt([6993989,8046670,6270533],n.r())):o<.9?n.add("bush",n.x,i,n.z,.9+n.r()*1,n.r()*J,Lt([5216828,6729800],n.r())):o<.96?n.add("rockCoast",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J):n.add("rockMoss",n.x,n.h-.2,n.z,.8+n.r()*1.4,n.r()*J)}else if(e>.9){let c=.08*a*t;if(n.r()>c||n.coll.blocked(n.x,n.z,1.5))return;o<.7?n.add("palm"+Math.floor(n.r()*3),n.x,i,n.z,.85+n.r()*.6,n.r()*J,Lt(pf,n.r())):o<.85?n.add("rockCoast",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J):n.add("bush",n.x,i,n.z,.9+n.r()*.9,n.r()*J,Lt([5216828,7319626],n.r()))}},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=n.h-qe,i=dt(5.2,8.5,n.d),s=n.h-.03,r=n.r();if(e<-.1){e>-.8&&n.d<80&&r<.003&&n.add("flamingo",n.x,qe-.35,n.z,1.1,n.r()*J);return}if(e<2.4){let o=.01*t;r<o?n.add("starfish",n.x,s,n.z,.9+n.r()*.6,n.r()*J,Lt([16743001,16756810,16751312],n.r())):r<(o+=.012*t)?n.add("shell",n.x,s,n.z,.8+n.r()*.8,n.r()*J,Lt([16752762,16765360,16053503],n.r())):r<(o+=.004*t)?n.add("crab",n.x,s,n.z,.9+n.r()*.5,n.r()*J,Lt([14697514,16742970],n.r())):r<(o+=.003*t)&&(n.add("tikiTorch",n.x,s,n.z,1,0),n.add("tikiFlame",n.x,s,n.z,1,0));return}n.lat<0&&r<.14*i*t?n.add("fern",n.x,s,n.z,.9+n.r()*.8,n.r()*J,Lt([4168262,5679162,3115584],n.r())):r<.2*i*t?n.add("grass",n.x,s,n.z,.8+n.r()*.8,n.r()*J,Lt([8040522,9093198,12104794],n.r())):r<.215*i&&n.add("flower",n.x,s,n.z,.9+n.r()*.7,n.r()*J,Lt([16743096,16751178,16765498],n.r()))}},Mi=[16747208,8050943,16769658,11072922,13081599,16752762,16739226,7332040],av=[16751312,10148095,13805823,16765088,11071696],lv=[15221311,4172008,5817434,10115286,15895086],Ap={special(n,t){if(n.w[5]<.25)return;let e=Oe(t.cx*9+5,t.cz*13+1);if(e<.12&&ii(n,t,14,24,90,.18)){let s=wn(n),r=n.r();if(r<.45)n.add("cupcake",n.x,n.h-.1,n.z,1.5+n.r()*.9,s,Lt(Mi,n.r()));else if(r<.8){let o=Lt(Mi,n.r());Un(n,"gingerbread","gingerbreadWin",n.x,n.h-.1,n.z,1.15,s,o)}else n.add("iceCreamCone",n.x,n.h-.2,n.z,1+n.r()*.6,n.r()*J,Lt(Mi,n.r()),void 0,(n.r()-.5)*.25,(n.r()-.5)*.25);n.coll.blockers.push({x:n.x,z:n.z,r:6.5})}else if(e>.9&&ii(n,t,14,26,100,.2)){{let s=1.1+n.r()*.9;n.add("donut",n.x,n.h+1.3*s,n.z,s,n.r()*J,Lt(Mi,n.r()),void 0,1.05+n.r()*.3,0)}n.coll.blockers.push({x:n.x,z:n.z,r:5.5})}let i={maxSlope:.3,maxDy:8,base:4,minLat:14};ln(n,t,.6655,30,(s,r)=>{Un(s,"gingerbread","gingerbreadWin",r.x,s.h-.1,r.z,1.3,r.face,16747208),s.coll.blockers.push({x:r.x,z:r.z,r:7})},i),ln(n,t,.6695,36,(s,r)=>{s.add("cupcake",r.x,s.h-.1,r.z,2,r.face,8050943),s.coll.blockers.push({x:r.x,z:r.z,r:6})},i),ln(n,t,.667,-26,(s,r)=>{s.add("iceCreamCone",r.x,s.h-.2,r.z,1.4,.4,16747208),s.coll.blockers.push({x:r.x,z:r.z,r:4})},i);for(let s of[.644,.689,.735])ln(n,t,s,0,(r,o)=>{r.add("rainbowGate",o.x,o.y-.7,o.z,1,o.along)})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.9)return;let e=dt(-.3,.35,Ne(n.x*.009+12,n.z*.009+40)),i=dt(7.2,24,n.d),s=.4*(.25+.75*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=n.h-.2,a=.85+n.r()*.8;r<.2?n.add("lollipop",n.x,o,n.z,a*1.35,n.r()*J,Lt(Mi,n.r())):r<.34?n.add("candyCane",n.x,o,n.z,a*1.3,n.r()*J,Lt(lv,n.r()),void 0,0,(n.r()-.5)*.2):r<.58?n.add("cottonTree",n.x,o,n.z,a*1.15,n.r()*J,Lt(av,n.r())):r<.8?n.add("gumdropTree",n.x,o,n.z,a*1.3,n.r()*J,Lt(Mi,n.r())):r<.9?n.add("rockCandy",n.x,n.h-.2,n.z,.9+n.r()*1.2,n.r()*J,Lt(Mi,n.r())):n.add("bean",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J,Lt(Mi,n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=dt(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.16*e*t;s<r?n.add("candyFlower",n.x,i,n.z,.8+n.r()*1,n.r()*J,Lt(Mi,n.r())):s<(r+=.07*e*t)?n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([11071680,13170080,16765166],n.r())):s<(r+=.012*e)?n.add("marshmallow",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Lt(Mi,n.r())):s<(r+=.012*e)?n.add("bean",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J,Lt(Mi,n.r())):s<(r+=.01*e)&&n.add("lollipop",n.x,i,n.z,.45+n.r()*.35,n.r()*J,Lt(Mi,n.r()))}},cv=[4939686,8014502,3112858,10504838,4157327,5921456,9063018,3837828],bp=[16727536,4059391,16765498,8060762,16738874],hv=[15221311,4172008,16175674,16053503,8014502,3131552],vp=new WeakMap;function uv(n){let t=vp.get(n);if(!t){let e=(i,s,r,o)=>{let a=na(n,i,s,{});return{x:a.x,z:a.z,face:a.face,y:a.y,r,type:o}};t=[e(.775,-92,46,"needle"),e(.836,88,52,"ferris")],vp.set(n,t)}return t}var Rp={special(n,t){let e=uv(n.track);for(let l of e)Hc(t,l.x,l.z)&&(n.at(l.x,l.z),l.type==="needle"?Un(n,"needle","needleGlow",l.x,n.h-.5,l.z,1,0):(n.add("ferrisFrame",l.x,n.h-.2,l.z,1,l.face),n.add("ferrisWheel",l.x,n.h-.2,l.z,1,l.face,16734928),n.add("ferrisGlow",l.x,n.h-.2,l.z,1,l.face)));for(let l of[.768,.8145,.846,.862])ln(n,t,l,0,(h,u)=>{h.add("neonRing",u.x,u.y+6.8,u.z,.58,u.along,Lt(bp,Oe(Math.floor(l*1e3),3)))});if(n.at(t.x0+52,t.z0+52),n.w[6]<.55)return;let i=t.cx,s=t.cz,r=t.x0+7,o=t.z0+7,a=_e-7;if(Oe(i,s)<.14)for(let l=0;l<14;l++){let h=r+6+n.r()*(a-12),u=o+6+n.r()*(a-12);n.at(h,u),!(n.d<10)&&n.add("neonTree",h,n.h-.1,u,.9+n.r()*.7,n.r()*J,Lt([4059391,16727536,8060762,16765498],n.r()))}else for(let l=0;l<2;l++)for(let h=0;h<2;h++){if(n.r()<.06)continue;let u=a/2,f=19+n.r()*17,d=19+n.r()*17,m=r+(l+.5)*u+(n.r()-.5)*(u-f)*.8,x=o+(h+.5)*u+(n.r()-.5)*(u-d)*.8,g=!0;for(let R of e)Math.hypot(m-R.x,x-R.z)<R.r+Math.max(f,d)*.5&&(g=!1);if(!g)continue;let p=1e9;for(let[R,D]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])n.at(m+R*f*.5,x+D*d*.5),p=Math.min(p,n.d);if(p<12)continue;n.at(m,x);let y=n.h,v=Ot(Xi(m*.0045+7,x*.0045-3,3)*.5+.5,0,1),b=22+135*Math.pow(v,1.5)*(.55+.9*n.r());b=Math.min(b,34+Math.max(0,p-12)*1.7);let S=n.r(),w=S<.45?"tower":S<.75?"towerStep":"towerCrown",_=Lt(cv,n.r());n.add(w,m,y-1,x,f,0,_,b+1,0,0,d);let M=y-1+b+1,P=n.r(),A=w==="tower"?1:w==="towerStep"?.68:.52;if(P<.55){let R=.7+n.r()*.9;Un(n,"antenna","antennaLamp",m,M-(w==="tower"?0:.02),x,R,0)}else if(P<.8)n.add("roofTank",m+(n.r()-.5)*f*.4*A,M,x+(n.r()-.5)*d*.4*A,.8+n.r()*.5,n.r()*J);else if(P<.95&&w==="tower"){n.at(m,x);let R=wn(n),D=m+Math.sin(R)*(Math.min(f,d)*.3),O=x+Math.cos(R)*(Math.min(f,d)*.3),I=Lt(bp,n.r()),H=.9+n.r()*.8;n.add("billboard",D,M,O,H,R),n.add("billboardGlow",D,M,O,H,R,I)}}for(let l=0;l<2;l++){for(let h=6+n.r()*8;h<_e-6;h+=11+n.r()*9){let u=l===0,f=n.r()<.5?2:5,d=u?t.x0+h:t.x0+f,m=u?t.z0+f:t.z0+h;if(h<8||(n.at(d,m),n.d<6||n.bridge>.5))continue;let x=u?f<3?Yi/2:-Yi/2:f<3?0:Yi,g=Lt(hv,n.r());n.r()<.8&&Un(n,"car","carLights",d,n.h+.02,m,1,x,g)}for(let h=12;h<_e-8;h+=26){let u=l===0,f=u?t.x0+h:t.x0+7.4,d=u?t.z0+7.4:t.z0+h;n.at(f,d),!(n.d<6||n.bridge>.5)&&Un(n,"streetLamp","streetLampGlow",f,n.h,d,1,u?Yi/2:Yi)}}}},Mp=[9075344,8030858,10127992,8026778],mf=[10792372,10265772,11580592,10003624],Sp=[15136511,14221288,15787775,14676223],gf=[5111762,7208826,11569919,5097727,16743120],fv=[6270614,7323530,5216934],Cp={special(n,t){if(n.w[7]<.25)return;if(Oe(t.cx*11+7,t.cz*7+19)<.2&&ii(n,t,16,22,90,.14)){let i=wn(n),s=n.x,r=n.z,o=n.h;n.r()<.4&&(n.add("crypt",s,o-.1,r,1,i),n.add("cryptGlow",s,o-.1,r,1,i),n.coll.blockers.push({x:s,z:r,r:6}));let a=2+Math.floor(n.r()*2),c=3+Math.floor(n.r()*3),l=Math.cos(i),h=Math.sin(i),u=(f,d)=>[s+l*f+h*d,r-h*f+l*d];for(let f=0;f<a;f++)for(let d=0;d<c;d++){if(n.r()<.18)continue;let[m,x]=u((d-(c-1)/2)*2.5+(n.r()-.5)*.5,6.5+f*3+(n.r()-.5)*.5);n.at(m,x),!(n.slope>.4||n.d<7)&&(n.add("tomb"+Math.floor(n.r()*4),m,n.h-.08,x,1.2+n.r()*.3,i+(n.r()-.5)*.4,Lt(mf,n.r()),void 0,(n.r()-.5)*.12,(n.r()-.5)*.12),n.coll.blockers.push({x:m,z:x,r:1.4}))}for(let f=0;f<4;f++){let[d,m]=u((f-1.5)*4.1,6.5+a*3+.5);n.at(d,m),!(n.d<7)&&n.add("ironFence",d,n.h-.05,m,1,i)}n.at(s,r),n.add("candles",s+3,o,r+2,1.2,0),n.add("jackOLantern",s-3,o,r+3,1.2,i),n.add("jackGlow",s-3,o,r+3,1.2,i),n.add("ghost",s+1,o+.5,r+4,1.1,i+Yi,Lt(Sp,n.r()))}ln(n,t,.946,-105,(i,s)=>{if(ii(i,t,40,55,150,.2)){let r=wn(i);Un(i,"hauntedMansion","mansionGlow",i.x,i.h-.2,i.z,1,r),i.coll.blockers.push({x:i.x,z:i.z,r:16});for(let o=0;o<5;o++)i.add("deadTree"+o%3,i.x+(o-2)*6.5,i.h,i.z+18,1+o%2*.3,o,Lt(Mp,o*.37%1))}});{let i=na(n.track,.905,58,{});for(let s=0;s<8;s++){let r=s/8*J,o=i.x+Math.cos(r)*8,a=i.z+Math.sin(r)*8;Hc(t,o,a)&&(n.at(o,a),n.add("standingStone",o,n.h-.2,a,1+s%3*.15,r+Yi/2,Lt(mf,s*.31%1)))}}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95)return;let e=dt(-.4,.3,Ne(n.x*.01+71,n.z*.01+9)),i=dt(7.2,22,n.d),s=.42*(.25+.75*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=.9+n.r()*.7,a=n.h-.2,c=n.h<n.ty-2;r<(c?.3:.6)?n.add("deadTree"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J,Lt(Mp,n.r())):r<(c?.6:.7)?n.add("willow",n.x,a,n.z,o,n.r()*J,Lt(fv,n.r())):r<.82?n.add("rockMoss",n.x,n.h-.2,n.z,.9+n.r()*1.8,n.r()*J):r<.9?n.add("tomb"+Math.floor(n.r()*4),n.x,n.h-.08,n.z,1.1+n.r()*.4,n.r()*J,Lt(mf,n.r()),void 0,(n.r()-.5)*.25,(n.r()-.5)*.25):n.add("glowShroom",n.x,a,n.z,1.4+n.r()*1.8,n.r()*J,Lt(gf,n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=dt(5.2,8.5,n.d),i=n.h-.03,s=n.r();if(n.d>5.6&&n.d<7.6&&n.r()<.025){let o=wn(n);Un(n,"lanternPost","lanternGlow",n.x,i,n.z,1,o+Yi/2*(n.lat>0?1:-1));return}let r=.1*e*t;s<r?n.add("fern",n.x,i,n.z,.9+n.r()*.8,n.r()*J,Lt([3107418,3832418,2775626],n.r())):s<(r+=.07*e*t)?n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([3824202,3099202,4876882],n.r())):s<(r+=.012*e)?n.add("glowShroom",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Lt(gf,n.r())):s<(r+=.003*e)?n.add("wisp",n.x,n.h+.3+n.r()*1.8,n.z,.8+n.r()*.6,n.r()*J,Lt(gf,n.r())):s<(r+=.0022*e)?n.add("ghost",n.x,n.h+.5+n.r()*.8,n.z,.9+n.r()*.4,wn(n)+(n.r()-.5),Lt(Sp,n.r())):s<(r+=.0035*e)?n.add("jackOLantern",n.x,i,n.z,.9+n.r()*.6,wn(n)):s<(r+=.0025*e)?n.add("candles",n.x,i,n.z,1.1,0):s<(r+=.0015*e)?n.add("scarecrow",n.x,i,n.z,1.1,wn(n),Lt([11553338,3828384,8014496],n.r())):s<(r+=9e-4*e)?n.add("cauldron",n.x,i,n.z,1.1,n.r()*J):s<(r+=.01*e)&&n.add("rockMoss",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J)}};var Pp=[5217596,6270533,4164149,7649354,4625215],Ip=[14242590,15246103,12730410,15909424,10115614,14711322],dv=[7319626,6069824,8829006,5214264],pv=[14264634,12877614,12098106,14727242],mv=[16739179,16765514,16777215,12028927,16751312,7063551],gv={special(n,t){if(!(n.w[0]<.2)&&Oe(t.cx*3+1,t.cz*7+2)<.16&&ii(n,t,14,26,80,.13)){let e=wn(n);n.add("cabin",n.x,n.h-.1,n.z,1,e),n.add("cabinWin",n.x,n.h-.1,n.z,1,e),n.coll.blockers.push({x:n.x,z:n.z,r:7.5}),n.add("log",n.x+Math.sin(e+1.4)*5,n.h,n.z+Math.cos(e+1.4)*5,1,e+.3),n.add("stump",n.x-Math.cos(e)*4.3,n.h,n.z+Math.sin(e)*4.3,1,0)}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95||n.h<zr(n)+.6)return;let e=dt(-.4,.3,Ne(n.x*.009+4,n.z*.009)),i=dt(7.2,22,n.d),s=.7*(.3+.7*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=(.8+n.r()*.75)*(1+.2*dt(12,70,n.d)),a=n.h-.2;r<.58?n.add("pine"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J,null,o*(.9+n.r()*.3)):r<.76?n.add("oak"+(n.r()<.5?0:1),n.x,a,n.z,o*.9,n.r()*J,Lt(Pp,n.r())):r<.92?n.add("birch",n.x,a,n.z,o*.9,n.r()*J,Lt([10207818,11914325,8828232],n.r())):r<.96?n.add("log",n.x,n.h,n.z,.8+n.r()*.5,n.r()*J):n.add("rock"+Math.floor(n.r()*3),n.x,n.h-.2,n.z,.8+n.r()*1.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2||n.h<zr(n)+.3)return;let e=dt(5.2,8.5,n.d),i=n.h-.03;n.r()<.8*e*t&&n.add("grass",n.x,i,n.z,.75+n.r()*.9,n.r()*J,Lt(dv,n.r())),Ne(n.x*.013+2,n.z*.013-7)>.12&&n.r()<.2*e&&n.add("flower",n.x,i,n.z,.9+n.r()*.8,n.r()*J,Lt(mv,n.r()));let r=n.r();r<.05*e?n.add("bush",n.x,i,n.z,.8+n.r(),n.r()*J,Lt(Pp,n.r())):r<.1*e?n.add("fern",n.x,i,n.z,.9+n.r()*.7,n.r()*J,Lt([4889150,5941828,3836470],n.r())):r<.118*e?n.add("rock"+Math.floor(n.r()*3),n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J):r<.127*e&&n.add("mushroom",n.x,i,n.z,.8+n.r(),n.r()*J,Lt([14104878,15239226,15913819],n.r()))}},xv={special(n,t){if(n.w[1]<.3)return;let e=Oe(t.cx*5+3,t.cz*3+9);if(e<.1&&ii(n,t,14,30,90,.1)){let i=wn(n);n.add("barn",n.x,n.h-.1,n.z,1,i,12072234),n.coll.blockers.push({x:n.x,z:n.z,r:9});for(let s=0;s<3;s++)n.add("haystack",n.x+9+s*3.4,n.h,n.z+3-s,.9+n.r()*.3,n.r()*J)}else if(e>.9&&ii(n,t,14,24,80,.12)){let i=wn(n);n.add("cabin",n.x,n.h-.1,n.z,1,i,11027242),n.add("cabinWin",n.x,n.h-.1,n.z,1,i),n.coll.blockers.push({x:n.x,z:n.z,r:7.5});for(let s=0;s<6;s++)n.add("pumpkin",n.x+(n.r()-.5)*8,n.h,n.z+3+n.r()*3,.9+n.r()*.7,n.r()*J,Lt([15763996,15299354,16097838],n.r()))}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95||n.h<zr(n)+.6)return;let e=dt(-.5,.25,Ne(n.x*.008+40,n.z*.008)),i=dt(7.2,20,n.d),s=.64*(.3+.7*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=(.85+n.r()*.75)*(1+.2*dt(12,70,n.d)),a=n.h-.2;r<.66?n.add("oak"+(n.r()<.5?0:1),n.x,a,n.z,o,n.r()*J,Lt(Ip,n.r())):r<.8?n.add("birch",n.x,a,n.z,o*.9,n.r()*J,Lt([15777840,15246103,14258218],n.r())):r<.9?n.add("pine"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J):r<.95?n.add("log",n.x,n.h,n.z,.8+n.r()*.5,n.r()*J):n.add("rock"+Math.floor(n.r()*3),n.x,n.h-.2,n.z,.8+n.r()*1.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2||n.h<zr(n)+.3)return;let e=dt(5.2,8.5,n.d),i=n.h-.03;n.r()<.7*e*t&&n.add("grass",n.x,i,n.z,.75+n.r()*.9,n.r()*J,Lt(pv,n.r()));let s=n.r();s<.12*e?n.add("leafPile",n.x,i,n.z,.8+n.r()*1.2,n.r()*J,Lt(Ip,n.r())):s<.15*e?n.add("bush",n.x,i,n.z,.8+n.r(),n.r()*J,Lt([13197354,14194218,9083450],n.r())):s<.165*e?n.add("mushroom",n.x,i,n.z,.9+n.r()*1.1,n.r()*J,Lt([14104878,15239226],n.r())):s<.18*e?n.add("rock"+Math.floor(n.r()*3),n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J):s<.2*e&&Ne(n.x*.02,n.z*.02)>.2&&n.add("pumpkin",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Lt([15763996,15299354],n.r()))}},Br=[gv,xv,wp,Ep,Tp,Ap,Rp,Cp];var ls=qn+3;function kp(n,t){let e=Array.from({length:n},(s,r)=>r),i=Ae(t);for(let s=n-1;s>0;s--){let r=Math.floor(i()*(s+1));[e[s],e[r]]=[e[r],e[s]]}return e}var ia=28,sa=40,Lp=kp(ia*ia,11),Dp=kp(sa*sa,23),Np=new L,Up=new L,Fp=new nn,Op=new Qn,zp=new $t,Vc=new ct,PE=new ct(1,1,1),xf=class{constructor(){this.items=new Map,this.blockers=[]}add(t,e,i,s,r=1,o=0,a=null,c=r,l=0,h=0,u=r){let f=this.items.get(t);f||this.items.set(t,f={mats:[],cols:[],n:0}),Np.set(e,i,s),Op.set(l,o,h,"YXZ"),Fp.setFromEuler(Op),Up.set(r,c,u),zp.compose(Np,Fp,Up);let d=zp.elements;for(let m=0;m<16;m++)f.mats.push(d[m]);a==null?f.cols.push(1,1,1):(Vc.set(a),f.cols.push(Vc.r,Vc.g,Vc.b)),f.n++}blocked(t,e,i=0){for(let s of this.blockers){let r=t-s.x,o=e-s.z;if(r*r+o*o<(s.r+i)*(s.r+i))return!0}return!1}};function _v(n,t,e,i,s){let r=t.track;return{chunk:n,field:t,track:r,coll:e,r:i,q:s,station:0,x:0,z:0,h:0,d:0,s:0,ty:0,lat:0,flat:0,bridge:0,tunnel:0,dome:0,domeId:0,river:0,slope:0,w:new Float32Array(8),waterY:qe,riverY:void 0,add(o,a,c,l,h,u,f,d,m,x,g){e.add(o,a,c,l,h,u,f,d,m,x,g)},at(o,a){Wc(this,n,o,a)}}}function Wc(n,t,e,i){let s=Math.round((i-t.z0)/ti)+1,r=Math.round((e-t.x0)/ti)+1,o=Ot(s,1,ls-2),a=Ot(r,1,ls-2),c=o*ls+a,l=t.heights,h=t.EX,u=t.EW;n.x=e,n.z=i,n.h=op(t,e,i),n.slope=Math.hypot(l[c+1]-l[c-1],l[c+ls]-l[c-ls])/(2*ti);let f=c*10;n.d=h[f],n.s=h[f+1],n.ty=h[f+2],n.lat=h[f+3],n.flat=h[f+4],n.bridge=h[f+5],n.dome=h[f+6],n.domeId=h[f+7],n.river=h[f+8],n.tunnel=h[f+9];for(let m=0;m<8;m++)n.w[m]=u[c*8+m];n.station=0;let d=t.nearStations;if(d&&d.length&&n.d<24){for(let m of d)if(Math.abs(n.track.delta(n.s,m.sc))<m.len/2+6){n.station=1;break}}}function Bp(n){let t=n.r();for(let e=0;e<8;e++)if(t-=n.w[e],t<=0)return e;return 7}function Hp(n,t,e){let i=new Fe;i.name="props";let s=Ae((n.cx*73856093^n.cz*19349663)>>>0),r=new xf,o=_v(n,t,r,s,e),a=t.track;for(let d of a.bridges)d.waterY!==void 0&&(o.riverY=d.waterY);n.nearStations=a.stations.filter(d=>{let m=Math.round(a.wrap(d.sc)/a.ds)%a.n;return Math.hypot(a.px[m]-(n.x0+_e/2),a.pz[m]-(n.z0+_e/2))<160});let c=n.x0+_e/2,l=n.z0+_e/2,h=1e9;{let d=(qn/2+1)*ls+(qn/2+1);h=n.EX[d*10]}for(let d=0;d<8;d++){let m=!1;for(let x=0;x<5;x++){let g=n.x0+(x===4?.5:x&1)*_e,p=n.z0+(x===4?.5:x>>1)*_e,y=Ot(Math.round((g-n.x0)/ti)+1,1,ls-2),v=Ot(Math.round((p-n.z0)/ti)+1,1,ls-2);if(n.EW[(v*ls+y)*8+d]>.02){m=!0;break}}m&&Br[d]&&Br[d].special&&(Wc(o,n,c,l),Br[d].special(o,n,d))}let u=_e/ia,f=e.density;for(let d=0;d<Lp.length;d++){let m=Lp[d],x=m%ia,g=m/ia|0,p=n.x0+(x+.12+s()*.76)*u,y=n.z0+(g+.12+s()*.76)*u;if(Wc(o,n,p,y),o.bridge>.5&&o.d<30||o.station)continue;let v=Bp(o),b=Br[v];b&&b.big&&b.big(o,f)}if(h<150){let d=_e/sa;for(let m=0;m<Dp.length;m++){let x=Dp[m],g=x%sa,p=x/sa|0,y=n.x0+(g+.1+s()*.8)*d,v=n.z0+(p+.1+s()*.8)*d;if(Wc(o,n,y,v),o.d>85||o.station)continue;let b=Bp(o),S=Br[b];S&&S.small&&S.small(o,f)}}for(let[d,m]of r.items){if(!m.n)continue;let x=of[d],g=new bi(fp(d),x.mat||(x.glow?up:hp),m.n);g.instanceMatrix.array.set(m.mats),g.instanceMatrix.needsUpdate=!0,g.instanceColor=new Hs(new Float32Array(m.cols),3),g.castShadow=x.cast,g.receiveShadow=x.receive,g.matrixAutoUpdate=!1,g.computeBoundingSphere(),g.userData.total=m.n,g.userData.small=!!x.small,g.userData.keep=!!x.keep,g.name=d,i.add(g)}return i}function Gp(n,t,e){for(let i of n.children){let s=i.userData.total;if(!s)continue;if(i.userData.keep){i.visible=!0;continue}let r;i.userData.small?r=1-dt(35,105,t):r=1-.78*dt(110,400,t),i.count=Math.floor(s*r),i.visible=i.count>0}}var Cs=100,_f=.72,Xc=48,Yn=In(),FE=In(),yv=new ct(9077880),Vp=new ct(6972764),bv=new ct(13817564),Wp=new ct(6975094),vv=new ct(5980978),Mv=new ct(7163702),Xp=new ct(5915184),qp=new ct(10475240),Yp=new ct(16054527),OE=new ct(2106154),Zp=new ct;function kr(n,t,e,i){n.p.push(t[0],t[1],t[2]),n.n.push(e[0],e[1],e[2]),n.c.push(i.r,i.g,i.b)}function Si(n,t,e,i,s,r,o){kr(n,t,r,o),kr(n,e,r,o),kr(n,i,r,o),kr(n,t,r,o),kr(n,i,r,o),kr(n,s,r,o)}function Zi(n,t,e,i,s,r,o,a,c,l=!0){let h=(f,d,m)=>[t[0]+e[0]*r*f+i[0]*o*d+s[0]*a*m,t[1]+e[1]*r*f+i[1]*o*d+s[1]*a*m,t[2]+e[2]*r*f+i[2]*o*d+s[2]*a*m],u={a:h(-1,-1,-1),bq:h(1,-1,-1),c:h(1,1,-1),d:h(-1,1,-1),e:h(-1,-1,1),f:h(1,-1,1),g:h(1,1,1),h:h(-1,1,1)};Si(n,u.d,u.h,u.g,u.c,i,c),Si(n,u.bq,u.f,u.g,u.c,e,c),Si(n,u.e,u.a,u.d,u.h,[-e[0],-e[1],-e[2]],c),Si(n,u.f,u.e,u.h,u.g,s,c),Si(n,u.a,u.bq,u.c,u.d,[-s[0],-s[1],-s[2]],c),l||Si(n,u.a,u.e,u.f,u.bq,[-i[0],-i[1],-i[2]],c)}function Sv(n){switch(n){case 5:return"cane";case 6:return"none";case 2:return"snow";default:return"wood"}}function Jp(n,t){let e=t*Cs,i=e+Cs,s=new $,r=n.ds,o=n.n,a=Math.floor(e/r),c=Math.ceil(i/r),l=b=>{let S=Xn(b,o);return{p:[n.px[S],n.py[S],n.pz[S]],r:[n.rx[S],n.ry[S],n.rz[S]],u:[n.ux[S],n.uy[S],n.uz[S]],t:[n.tx[S],n.ty[S],n.tz[S]]}},h=(b,S,w)=>[b.p[0]+b.r[0]*S+b.u[0]*w,b.p[1]+b.r[1]*S+b.u[1]*w,b.p[2]+b.r[2]*S+b.u[2]*w],u=l(a);for(let b=a+1;b<=c;b++){let S=l(b),w=.94+Oe(b,7)*.12,_=Zp.copy(yv).multiplyScalar(w),M=new ct().copy(_),P=h(u,-2.95,-.8),A=h(u,-1.75,-.22),R=h(u,1.75,-.22),D=h(u,2.95,-.8),O=h(S,-2.95,-.8),I=h(S,-1.75,-.22),H=h(S,1.75,-.22),Y=h(S,2.95,-.8);Si(s,A,I,H,R,u.u,M),Si(s,P,O,I,A,[-u.r[0]+u.u[0],-u.r[1]+u.u[1],-u.r[2]+u.u[2]],Vp),Si(s,R,H,Y,D,[u.r[0]+u.u[0],u.r[1]+u.u[1],u.r[2]+u.u[2]],Vp);for(let k of[-1,1]){let B=k*np/2,V=h(u,B-.045,0),K=h(S,B-.045,0),tt=h(u,B+.045,0),yt=h(S,B+.045,0);Si(s,V,K,yt,tt,u.u,bv);let Ut=h(u,B-.045,-.17),j=h(S,B-.045,-.17),xt=h(u,B+.045,-.17),kt=h(S,B+.045,-.17);Si(s,Ut,j,K,V,[-u.r[0],-u.r[1],-u.r[2]],Wp),Si(s,tt,yt,kt,xt,u.r,Wp)}u=S}let f=Math.ceil(e/_f),d=Math.floor((i-1e-4)/_f);for(let b=f;b<=d;b++){n.frameAt(b*_f,Yn);let S=[Yn.pos.x+Yn.up.x*-.25,Yn.pos.y+Yn.up.y*-.25,Yn.pos.z+Yn.up.z*-.25],w=Zp.copy(vv).multiplyScalar(.85+Oe(b,3)*.3);Zi(s,S,[Yn.right.x,Yn.right.y,Yn.right.z],[Yn.up.x,Yn.up.y,Yn.up.z],[Yn.tan.x,Yn.tan.y,Yn.tan.z],1.3,.085,.125,new ct().copy(w))}let m=n.zoneAt(e+Cs/2),x=Sv(m),g=[];if(x!=="none"){let b=Math.ceil(e/Xc),S=Math.floor((i-1e-4)/Xc);for(let w=b;w<=S;w++){let _=w*Xc;if(n.tunnelInfo(_)||n.bridgeInfo(_)||n.stationMask(_)>.5)continue;let P=wv(s,n,_,x,w),A=_+Xc;if(x!=="cane"&&!(n.tunnelInfo(A)||n.bridgeInfo(A)||n.stationMask(A)>.5)){let R=$p(n,A,x,w+1);for(let D=0;D<P.length;D++)Ev(g,P[D],R[D])}}}let p=s.build(),y=new Fe,v=new ue(p,vn.lit);if(v.receiveShadow=!0,v.castShadow=!0,y.add(v),g.length){let b=new Je;b.setAttribute("position",new Be(new Float32Array(g),3));let S=new yo(b,new Er({color:1711396}));S.frustumCulled=!0,y.add(S)}return y.userData.segIndex=t,y.userData.mid=[n.px[Xn(Math.round((e+Cs/2)/r),o)],n.pz[Xn(Math.round((e+Cs/2)/r),o)]],y}var Rs=In();function Kp(n,t,e){n.frameAt(t,Rs);let i=(Oe(e,11)-.5)*.05,s=-1,r=3.9,o=Rs.pos.x+Rs.right.x*r*s,a=Rs.pos.z+Rs.right.z*r*s,c=Rs.pos.y-.66;return{px:o,py:c,pz:a,rx:Rs.right.x,rz:Rs.right.z,lean:i}}function $p(n,t,e,i){let s=Kp(n,t,i),r=7,o=.85,a=s.py+r-.5;return[[s.px+s.rx*o,a,s.pz+s.rz*o],[s.px-s.rx*o,a,s.pz-s.rz*o],[s.px,s.py+r+.05,s.pz]]}function wv(n,t,e,i,s){let r=Kp(t,e,s),o=7,a=[0,1,0],c=[r.rx,0,r.rz],l=[-r.rz,0,r.rx],h=Math.hypot(c[0],c[2]);if(c[0]/=h,c[2]/=h,l[0]/=h,l[2]/=h,i==="cane"){for(let m=0;m<14;m++){let x=r.py+m/14*o,g=r.py+(m+1)/14*o,p=m%2?new ct(16726876):new ct(16774902);Zi(n,[r.px,(x+g)/2,r.pz],c,a,l,.13,(g-x)/2,.13,p)}return Zi(n,[r.px,r.py+o+.25,r.pz],c,a,l,.28,.28,.28,new ct(16769126)),[]}Zi(n,[r.px,r.py+o/2,r.pz],c,a,l,.1,o/2,.1,Mv);let u=r.py+o-.5;Zi(n,[r.px,u,r.pz],c,a,l,.95,.045,.045,Xp),Zi(n,[r.px,u-.7,r.pz],c,a,l,.6,.04,.04,Xp);let f=[];for(let d of[-1,1])Zi(n,[r.px+c[0]*.85*d,u+.1,r.pz+c[2]*.85*d],c,a,l,.04,.07,.04,qp);return Zi(n,[r.px,r.py+o+.05,r.pz],c,a,l,.04,.07,.04,qp),i==="snow"&&(Zi(n,[r.px,u+.06,r.pz],c,a,l,.97,.03,.065,Yp),Zi(n,[r.px,r.py+o+.12,r.pz],c,a,l,.1,.05,.1,Yp)),$p(t,e,i,s)}function Ev(n,t,e){let s=t[0],r=t[1],o=t[2];for(let a=1;a<=6;a++){let c=a/6,l=Jt(t[0],e[0],c),h=Jt(t[2],e[2],c),u=Jt(t[1],e[1],c)-.9*4*c*(1-c);n.push(s,r,o,l,u,h),s=l,r=u,o=h}}var N=In(),Qp=In(),Zn=(n,t,e,i)=>[[n,i],[t,i],[t,e],[n,e]],jp=n=>new ct(n),wi=new ct;function qt(n,t,e,i=0){return[n.pos.x+n.right.x*t+n.up.x*e+n.tan.x*i,n.pos.y+n.right.y*t+n.up.y*e+n.tan.y*i,n.pos.z+n.right.z*t+n.up.z*e+n.tan.z*i]}function Fn(n,t,e,i,s,r,o,a=!1){let c=Math.max(1,Math.ceil((i-e)/s)),l=null,h=r.length;for(let u=0;u<=c;u++){let f=e+(i-e)*u/c;t.frameAt(f,N);let d=r.map(([y,v])=>qt(N,y,v)),m=0,x=0,g=0;for(let y of d)m+=y[0],x+=y[1],g+=y[2];let p={ring:d,c:[m/h,x/h,g/h]};if(l)for(let y=0;y<h;y++){let v=(y+1)%h,b=o(u,y);if(b==null)continue;let S=b.isColor?b:wi.set(b),w=l.ring[y],_=l.ring[v],M=d[v],P=d[y],A=[_[0]-w[0],_[1]-w[1],_[2]-w[2]],R=[P[0]-w[0],P[1]-w[1],P[2]-w[2]],D=A[1]*R[2]-A[2]*R[1],O=A[2]*R[0]-A[0]*R[2],I=A[0]*R[1]-A[1]*R[0],H=Math.hypot(D,O,I)||1;D/=H,O/=H,I/=H;let Y=(w[0]+_[0]+M[0]+P[0])/4-l.c[0],k=(w[1]+_[1]+M[1]+P[1])/4-l.c[1],B=(w[2]+_[2]+M[2]+P[2])/4-l.c[2],K=D*Y+O*k+I*B>0===a,tt=K?[w,P,M,w,M,_]:[w,_,M,w,M,P],yt=K?-1:1;for(let Ut of tt)n.p.push(Ut[0],Ut[1],Ut[2]),n.n.push(D*yt,O*yt,I*yt),n.c.push(S.r,S.g,S.b)}l=p}}function gi(n,t,e=!0){let i=new ue(n.build(),t);return i.castShadow=e,i.receiveShadow=!0,i}function Tv(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=9268296,c=8018748,l=4929062,h=6966066;Fn(i,n,r,o,1.5,Zn(-3.1,3.1,-1.4,-.8),(m,x)=>x===0?m%2?a:c:l);for(let m of[-1,1]){let x=m>0?2.9:-3.05,g=m>0?3.05:-2.9;Fn(i,n,r,o,6,Zn(x,g,.82,.95),()=>h),Fn(i,n,r,o,6,Zn(x,g,.3,.42),()=>h)}for(let m=r+1;m<o;m+=3){n.frameAt(m,N);for(let x of[-1,1])i.boxO(qt(N,x*2.98,.1),N.right,N.up,N.tan,.09,.95,.09,h)}let f=Math.max(2,Math.round((o-r)/9));for(let m=0;m<=f;m++){let x=r+(o-r)*m/f;n.frameAt(x,N);let g=[];for(let p of[-2.5,-.85,.85,2.5]){let y=qt(N,p,-1.5),v=Math.sign(p)*(Math.abs(p)>1?1.3:.15),b=y[0]+N.right.x*v,S=y[2]+N.right.z*v,w=t.height(b,S)-.3;g.push({top:y,foot:[b,w,S]}),i.beam(y,[b,w,S],.52,.52,h,N.tan),i.boxO([b,w+.15,S],N.right,N.up,N.tan,.55,.25,.55,9077880)}i.boxO(qt(N,0,-1.78),N.right,N.up,N.tan,3,.3,.38,l);for(let p of[.35,.7]){let y=g.map(b=>[Jt(b.top[0],b.foot[0],p),Jt(b.top[1],b.foot[1],p),Jt(b.top[2],b.foot[2],p)]);for(let b=0;b<3;b++)i.beam(y[b],y[b+1],.3,.3,l,N.tan);if(p-.35>=0||p===.35){let b=g.map(S=>[Jt(S.top[0],S.foot[0],p-.35),Jt(S.top[1],S.foot[1],p-.35),Jt(S.top[2],S.foot[2],p-.35)]);for(let S=0;S<3;S++)i.beam(b[S],y[S+1],.22,.22,l,N.tan),i.beam(b[S+1],y[S],.22,.22,l,N.tan)}}if(m<f){n.frameAt(r+(o-r)*(m+1)/f,Qp);for(let p of[-2.5,2.5]){let y=qt(N,p,-1.5),v=qt(Qp,p,-1.5),b=[Jt(g[0].top[0],g[0].foot[0],.6),0,0],S=t.height(y[0],y[2]),w=[y[0],Jt(y[1],S,.55),y[2]],_=t.height(v[0],v[2]),M=[v[0],Jt(v[1],_,.55),v[2]];i.beam(y,M,.3,.3,l),i.beam(v,w,.3,.3,l)}}}for(let m of[r+8,o-8]){n.frameAt(m,N);for(let x of[-1,1])i.boxO(qt(N,x*3,1.4),N.right,N.up,N.tan,.05,.6,.05,h),s.boxO(qt(N,x*3,2.15),N.right,N.up,N.tan,.16,.2,.16,16767370)}let d=new Fe;return d.add(gi(i,vn.lit),gi(s,vn.glow,!1)),d}function Av(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=2978705,c=2052200,l=4869976,h=15134194,u=8.4;Fn(i,n,r,o,3,Zn(-3.5,3.5,-2,-.8),(y,v)=>v===0?l:c);let f=o-r,d=Math.round(f/8),m=f/d,x=[];for(let y=0;y<=d;y++)n.frameAt(r+y*m,N),x.push({lo:[qt(N,-3.6,-.6),qt(N,3.6,-.6)],hi:[qt(N,-3.6,u),qt(N,3.6,u)],fr:{right:N.right.clone(),up:N.up.clone(),tan:N.tan.clone()},mid:qt(N,0,u)});for(let y=0;y<=d;y++){let v=x[y];for(let b=0;b<2;b++)if(i.beam(v.lo[b],v.hi[b],.5,.5,a),y<d){let S=x[y+1];i.beam(v.lo[b],S.lo[b],.62,.62,c),i.beam(v.hi[b],S.hi[b],.7,.7,a),y%2===0?i.beam(v.lo[b],S.hi[b],.34,.34,a):i.beam(v.hi[b],S.lo[b],.34,.34,a),s.boxO([(v.hi[b][0]+S.hi[b][0])/2,(v.hi[b][1]+S.hi[b][1])/2+.4,(v.hi[b][2]+S.hi[b][2])/2],v.fr.right,v.fr.up,v.fr.tan,.06,.04,m*.38,h)}if(i.beam(v.hi[0],v.hi[1],.4,.4,c),y%4===0){let b=v.hi,S=[v.lo[0][0],v.lo[0][1]+5.2,v.lo[0][2]],w=[v.lo[1][0],v.lo[1][1]+5.2,v.lo[1][2]];i.beam(S,b[1],.26,.26,a),i.beam(w,b[0],.26,.26,a)}i.beam(v.lo[0],v.lo[1],.4,.5,c)}let g=64;for(let y=r+40;y<o-30;y+=g){n.frameAt(y,N);let v=[];for(let _ of[-1,1])for(let M of[-1,1]){let P=qt(N,_*3.2,-2,M*2.2),A=P[0]+N.right.x*_*5.6+N.tan.x*M*4.2,R=P[2]+N.right.z*_*5.6+N.tan.z*M*4.2,D=t.height(A,R)-.4;v.push({top:P,foot:[A,D,R]}),i.beam(P,[A,D,R],1,1,c),i.boxO([A,D+.4,R],N.right,N.up,N.tan,1.5,.5,1.5,8224905)}let b=Math.max(3,Math.round((v[0].top[1]-v[0].foot[1])/11)),S=(_,M)=>[Jt(v[_].top[0],v[_].foot[0],M),Jt(v[_].top[1],v[_].foot[1],M),Jt(v[_].top[2],v[_].foot[2],M)],w=[[0,1],[1,3],[3,2],[2,0]];for(let _=1;_<=b;_++){let M=(_-1)/b,P=_/b;for(let[A,R]of w)i.beam(S(A,P),S(R,P),.45,.45,a),i.beam(S(A,M),S(R,P),.3,.3,a),i.beam(S(R,M),S(A,P),.3,.3,a)}}for(let y of[r+.5,o-.5]){n.frameAt(y,N);for(let v of[-1,1])s.boxO(qt(N,v*3.6,u+.9),N.right,N.up,N.tan,.2,.3,.2,16734794)}let p=new Fe;return p.add(gi(i,vn.lit),gi(s,vn.glow,!1)),p}function Rv(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=11838861,c=9207660,l=13483942;Fn(i,n,r,o,4,Zn(-3.5,3.5,-2.5,-.8),(x,g)=>g===0?8090988:a);for(let x of[-1,1]){let g=x>0?3:-3.5,p=x>0?3.5:-3;Fn(i,n,r,o,4,Zn(g,p,-.8,1.05),(y,v)=>v===0?l:y%2?a:11115138),Fn(i,n,r,o,4,Zn(g-.1*x,p+.1*x,1.05,1.22),()=>l)}let h=Math.max(2,Math.round((o-r)/17)),u=(o-r)/h,f=(u-3.4)/2,d=new $t;for(let x=0;x<h;x++){let g=r+(x+.5)*u;n.frameAt(g,N);let p=1e9;for(let R of[-u/2,0,u/2])for(let D of[-3,0,3]){let O=qt(N,D,0,R);p=Math.min(p,t.height(O[0],O[2]))}let y=p-1.2-N.pos.y,v=qe-N.pos.y,b=-2.1,S=Math.min(v+.4,b-1.3);S=Math.max(S,y+.5);let w=Math.max(.9,b-S),_=[];_.push(new pt(-u/2,y),new pt(-u/2,-1),new pt(u/2,-1),new pt(u/2,y),new pt(f,y),new pt(f,S));for(let R=1;R<14;R++){let D=R/14*Math.PI;_.push(new pt(f*Math.cos(D),S+w*Math.sin(D)))}_.push(new pt(-f,S),new pt(-f,y));let M=new ss(_),P=new vs(M,{depth:6.6,bevelEnabled:!1,curveSegments:1});d.makeBasis(N.tan,N.up,N.right);let A=qt(N,-3.3,0);d.setPosition(A[0],A[1],A[2]),i.add(P,d,(R,D)=>{let O=Math.floor(R.y*1.15),I=.92+Oe(O*7+x*13,Math.floor((R.x+R.z)*.5))*.16;return wi.set(D.y>.5?10129280:c).multiplyScalar(I),wi}),P.dispose()}for(let x=r+16;x<o;x+=34){n.frameAt(x,N);for(let g of[-1,1])i.boxO(qt(N,g*3.25,1.9),N.right,N.up,N.tan,.07,.7,.07,3814446),s.boxO(qt(N,g*3.25,2.75),N.right,N.up,N.tan,.17,.22,.17,16766090)}let m=new Fe;return m.add(gi(i,vn.litDouble),gi(s,vn.glow,!1)),m}function Cv(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=6975366,c=5001320;Fn(i,n,r,o,4,Zn(-3.7,3.7,-2.4,-.8),(h,u)=>u===0?4869728:u===2?2895420:a);for(let h of[-1,1]){let u=h>0?3.2:-3.7,f=h>0?3.7:-3.2;Fn(i,n,r,o,4,Zn(u,f,-.8,.95),(x,g)=>g===0?9212588:a);let d=h>0?3.62:-3.7,m=h>0?3.7:-3.62;Fn(s,n,r,o,8,Zn(d,m,.35,.5),(x,g)=>x%2?h>0?4387583:16732120:h>0?2804192:14170808)}for(let h=r+14;h<o-8;h+=28){n.frameAt(h,N);let u=qt(N,0,-2.4),f=t.height(u[0],u[2])-.5;i.boxO([u[0],(u[1]+f)/2-.35,u[2]],N.right,N.up,N.tan,1,(u[1]-f)/2-.35,1,c),i.boxO(qt(N,0,-2.9),N.right,N.up,N.tan,3.4,.5,1.5,a),s.boxO(qt(N,0,-3.42),N.right,N.up,N.tan,3.2,.04,1.4,6990079)}for(let h=r+20;h<o;h+=56){n.frameAt(h,N);for(let u of[-1,1])i.boxO(qt(N,u*3.45,2.4),N.right,N.up,N.tan,.06,2,.06,2763832),s.boxO(qt(N,u*3.1,4.45),N.right,N.up,N.tan,.5,.06,.12,16773320)}let l=new Fe;return l.add(gi(i,vn.litDouble),gi(s,vn.glowDouble,!1)),l}var He={a:2.95,wall:3.2,rise:3.7,floor:-1.4};function Pv(){let n=[[-He.a,He.floor]],t=14;for(let e=0;e<=t;e++){let i=Math.PI*(1-e/t);n.push([He.a*Math.cos(i),He.wall+He.rise*Math.sin(i)])}return n.push([He.a,He.floor]),n}function Iv(n){switch(n){case"ice":return{wall:[11132146,13233403,9423848],lamp:12579839,face:13626103,rib:15399167};case"candy":return{wall:[16751304,16773366],lamp:16765162,face:16756948,rib:16777215};default:return{wall:[6115656,7036499,5260864],lamp:16767120,face:8022618,rib:9075304}}}function Lv(n,t,e){let i=new $,s=new $,r=Iv(e.style),o=e.s0+4,a=e.s1-4,c=Pv(),l=r.wall.map(jp),h=a+4-(o-4),u=Math.max(1,Math.ceil(h/2.5)),f=p=>{let y=((p-(o+6))%13+13)%13,v=Math.min(y,13-y);return .5+.5*Math.cos(Math.PI*v/6.5)},d=(p,y)=>{let v=o-4+h*p/u,b=f(v),S=1-dt(0,16,Math.min(v-e.s0,e.s1-v)),w=.82+.18*Math.sin(Math.PI*y/(c.length-1));return(.5+.38*b+.45*S)*w};Fn(s,n,o-4,a+4,2.5,c,(p,y)=>{if(y===c.length-1)return null;let v;if(e.style==="candy")v=l[(p+(y>>1))%2];else{let S=Oe(p*3+1,y*5+2);v=p%5===0?jp(r.rib):l[S*l.length|0],wi.copy(v).multiplyScalar(.92+S*.16),v=wi}return new ct().copy(v).multiplyScalar(d(p,y))},!0),Fn(s,n,o-4,a+4,5,Zn(-He.a,He.a,-2,-.85),(p,y)=>y===0?4012598:2762789);for(let p=o+6;p<a;p+=13){n.frameAt(p,N);for(let y of[-1,1])s.boxO(qt(N,y*(He.a-.08),2.7),N.right,N.up,N.tan,.06,.28,.14,r.lamp);if(e.style==="ice")for(let y of[-.8,.8])s.boxO(qt(N,y,He.wall+He.rise-.1),N.right,N.up,N.tan,.04,.05,1.2,10348287);e.style==="candy"&&s.boxO(qt(N,0,He.wall+He.rise-.08),N.right,N.up,N.tan,.9,.04,.3,m(p))}function m(p){return Oe(Math.floor(p),3)<.5?16769658:10416383}let x=new $t;for(let p of["in","out"]){let y=p==="in"?e.s0-.4:e.s1+.4;n.frameAt(y,N);let v=8.2,b=13.5,S=4.5,w=new ss([new pt(-v,-3),new pt(v,-3),new pt(v,b),new pt(-v,b)]),_=new Ws;_.moveTo(-(He.a+.12),-3),_.lineTo(-(He.a+.12),He.wall);for(let D=1;D<24;D++){let O=Math.PI*(1-D/24);_.lineTo((He.a+.12)*Math.cos(O),He.wall+(He.rise+.1)*Math.sin(O))}_.lineTo(He.a+.12,He.wall),_.lineTo(He.a+.12,-3),_.lineTo(-(He.a+.12),-3),w.holes.push(_);let M=new vs(w,{depth:S,bevelEnabled:!1,curveSegments:1});x.makeBasis(N.right,N.up,N.right.clone().cross(N.up));let P=p==="in"?S:0;x.setPosition(N.pos.x+N.tan.x*P,N.pos.y+N.tan.y*P,N.pos.z+N.tan.z*P),i.add(M,x,(D,O)=>{let I=Oe(Math.floor(D.y*1.4),Math.floor((D.x+D.z)*.9));if(e.style==="candy"){let H=Math.floor((D.y-N.pos.y)/1.5);return wi.set(H%2?16773880:16748480),wi}return wi.set(r.face).multiplyScalar(.84+I*.3),wi}),M.dispose();let A=22;for(let D=0;D<A;D++){let O=Math.PI*(1-(D+.5)/A),I=(He.a+.6)*Math.cos(O),H=He.wall+(He.rise+.6)*Math.sin(O),Y=-Math.sin(O),k=Math.cos(O),V=qt(N,I,H,(p==="in"?-.15:.15)+(p==="in"?1:-1)*0),K=[N.right.x*Y+N.up.x*k,N.right.y*Y+N.up.y*k,N.right.z*Y+N.up.z*k],tt=[N.right.x*Math.cos(O)+N.up.x*Math.sin(O),N.right.y*Math.cos(O)+N.up.y*Math.sin(O),N.right.z*Math.cos(O)+N.up.z*Math.sin(O)],yt=e.style==="candy"?D%2?16777215:16736168:e.style==="ice"?D%2?15924223:12576503:D%2?10127990:8746339;i.boxO(V,K,tt,N.tan,.36,.5+D%2*.08,.9,yt)}let R=Oe(Math.floor(y),9);if(e.style==="ice")for(let D=0;D<16;D++){let O=Math.PI*(.06+.88*(D/15)),I=(He.a+.18)*Math.cos(O),H=He.wall+(He.rise+.1)*Math.sin(O),Y=.8+Oe(D,Math.floor(y))*1.8,k=qt(N,I,H-Y/2,p==="in"?.6:-.6),B=new $t().makeBasis(N.right,N.up,N.right.clone().cross(N.up));B.setPosition(k[0],k[1],k[2]);let V=new de(.16,Y,5);V.rotateX(Math.PI),i.add(V,B,14939903),V.dispose()}else if(e.style==="candy")for(let D of[-1,1]){let O=qt(N,D*(He.a+1.8),0,p==="in"?-.8:.8),I=new me(.4,.4,7.2,10),H=new $t().makeTranslation(O[0],O[1]+3.6,O[2]);i.add(I,H,k=>Math.floor((k.y-O[1]+Math.atan2(k.x-O[0],k.z-O[2])*.9)*1.2)%2===0?16777215:16726904),I.dispose();let Y=new Ke(.8,1);i.add(Y,new $t().makeTranslation(O[0],O[1]+7.5,O[2]),D>0?16765514:7266559),Y.dispose()}else for(let D=0;D<5;D++){let O=(Oe(D,5)-.5)*14,I=qt(N,O,11+Oe(D,7)*2,p==="in"?1.2:-1.2),H=new Ke(.9+Oe(D,11)*1.1,0);i.add(H,new $t().makeTranslation(I[0],I[1],I[2]).multiply(new $t().makeScale(1.4,.8,1)),6970962),H.dispose()}}let g=new Fe;return g.add(gi(i,vn.litDouble),gi(s,vn.glowDouble,!1)),g}function Dv(n,t,e){let i=document.createElement("canvas");i.width=1024,i.height=256;let s=i.getContext("2d");s.fillStyle="#1b2430",s.fillRect(0,0,1024,256),s.fillStyle=e,s.fillRect(0,0,1024,26),s.fillRect(0,230,1024,26),s.strokeStyle="#f6efe0",s.lineWidth=8,s.strokeRect(22,40,980,176),s.fillStyle="#f6efe0",s.textAlign="center",s.textBaseline="middle",s.font='800 96px "Trebuchet MS", "Segoe UI", sans-serif',s.fillText(n.toUpperCase(),512,112),s.font='500 38px "Trebuchet MS", "Segoe UI", sans-serif',s.fillStyle=e,s.fillText(t,512,183);let r=new Vs(i);return r.colorSpace=Dn,r.anisotropy=4,r}function Nv(n,t,e,i){let s=new $,r=new $,o=dn[e.zone],a=wi.set(o.accent).getHex(),c="#"+wi.getHexString(),l=e.sc-56,h=e.sc+56,u=[12083262,11097914],f=13221286,d=15909424,m=8017464,x=8093842;Fn(s,n,l,h,4,Zn(2.05,7.2,-1.8,1.1),(_,M)=>M===0?_%2?13616301:12826527:M===3?u[_%2]:9208952),Fn(s,n,l,h,4,Zn(2.05,2.55,1.1,1.13),()=>d);for(let[_,M]of[[l,-1],[h,1]]){n.frameAt(_,N);let P=qt(N,2.05,1.1),A=qt(N,7.2,1.1),R=qt(N,2.05,-1,M*5),D=qt(N,7.2,-1,M*5);s.quad(P,A,D,R,12826527)}let g=e.sc-30,p=e.sc+30;Fn(s,n,g-1,p+1,3,Zn(1.4,7.9,5.35,5.65),(_,M)=>M===0?5922928:M===1||M===3?a:15721932),Fn(s,n,g-1,p+1,6,Zn(1.4,7.9,5.65,5.75),()=>15327692);for(let _=g;_<=p+.1;_+=7.5)n.frameAt(_,N),s.boxO(qt(N,6.9,3.2),N.right,N.up,N.tan,.14,2.15,.14,x),s.boxO(qt(N,6.9,5.2),N.right,N.up,N.tan,.3,.14,.3,a);for(let _=g+4;_<=p;_+=15){n.frameAt(_,N),s.boxO(qt(N,6.5,1.55,0),N.right,N.up,N.tan,.3,.05,1,m),s.boxO(qt(N,6.78,1.95,0),N.right,N.up,N.tan,.05,.3,1,m);for(let M of[-.85,.85])s.boxO(qt(N,6.5,1.3,M),N.right,N.up,N.tan,.28,.2,.05,x)}for(let _=l+7;_<=h-4;_+=15)n.frameAt(_,N),s.boxO(qt(N,2.9,3.1),N.right,N.up,N.tan,.06,2,.06,x),r.boxO(qt(N,2.9,5.25),N.right,N.up,N.tan,.2,.22,.2,16773312),s.boxO(qt(N,2.9,5.5),N.right,N.up,N.tan,.3,.05,.3,x);Fn(s,n,l,h,4,Zn(7.05,7.2,1.1,2),(_,M)=>_%2?m:9201220),n.frameAt(e.sc-14,N);let y=qt(N,12.8,2.6);s.boxO(y,N.right,N.up,N.tan,4,3.8,9,{side:15720640,top:15720640},!0),s.boxO(qt(N,12.8,6.65),N.right,N.up,N.tan,4.8,.3,9.8,a);{let _=[N.right.x,N.right.y,N.right.z],M=[N.up.x,N.up.y,N.up.z],P=[N.tan.x,N.tan.y,N.tan.z],A=(B,V,K)=>[y[0]+_[0]*B+M[0]*V+P[0]*K,y[1]+_[1]*B+M[1]*V+P[1]*K,y[2]+_[2]*B+M[2]*V+P[2]*K],R=wi.set(a).clone().multiplyScalar(.8).getHex(),D=A(-4.7,4.4,-9.8),O=A(4.7,4.4,-9.8),I=A(0,6.6,-9.8),H=A(-4.7,4.4,9.8),Y=A(4.7,4.4,9.8),k=A(0,6.6,9.8);s.quad(D,H,k,I,R),s.quad(Y,O,I,k,R),s.quad(H,D,O,Y,3816776),s.tri(D,I,O,15720640),s.tri(H,Y,k,15720640)}for(let _ of[-6,-2.5,2,5.4])r.boxO(qt(N,10.78,2.9,_),N.right,N.up,N.tan,.04,.55,.6,16769696),s.boxO(qt(N,10.76,2.9,_),N.right,N.up,N.tan,.03,.7,.75,m);s.boxO(qt(N,10.78,1.7,.2),N.right,N.up,N.tan,.05,1.05,.6,m);let v=_=>Oe(Math.floor(e.sc)+_*17,41);for(let _=0;_<6;_++){n.frameAt(e.sc+8+_*3.6,N);let M=5.2+v(_)*1.2;_%2?s.boxO(qt(N,M,1.1+.4),N.right,N.up,N.tan,.4,.4,.4,[11106367,12618570][_%3%2]):s.add(new me(.34,.34,.8,8),new $t().makeTranslation(...qt(N,M,1.5)),8014380)}n.frameAt(e.sc,N),s.boxO(qt(N,3.3,3.4),N.right,N.up,N.tan,.08,2.3,.08,x),r.boxO(qt(N,3.3,5.8),N.right,N.up,N.tan,.42,.42,.06,16775136),s.boxO(qt(N,3.3,5.8,0),N.right,N.up,N.tan,.03,.34,.07,x),n.frameAt(e.stopS+3,N),s.boxO(qt(N,2.55,2),N.right,N.up,N.tan,.07,1.6,.07,15658734),s.boxO(qt(N,2.55,3.4),N.right,N.up,N.tan,.42,.32,.05,14168876),r.boxO(qt(N,2.55,3.4),N.right,N.up,N.tan,.3,.2,.06,16773360),n.frameAt(e.stopS,N),r.boxO(qt(N,2.3,1.14),N.right,N.up,N.tan,.2,.005,.3,16777215);let b=new Fe;b.add(gi(s,vn.litDouble),gi(r,vn.glowDouble,!1));let S=Dv(e.name,o.sub||"",c);i.textures.push(S);let w=new un({map:S,side:Pn});i.materials.push(w);for(let _ of[e.sc-44,e.sc+6,e.sc+44]){n.frameAt(_,N);let M=new ue(new Vn(4.4,1.1),w),P=qt(N,6.3,4.1);M.position.set(P[0],P[1],P[2]);let A=new $t().makeBasis(N.tan.clone().negate(),N.up,N.right.clone().negate());M.quaternion.setFromRotationMatrix(A),b.add(M);let R=new $;R.boxO(qt(N,6.55,2.5),N.right,N.up,N.tan,.06,1.4,.06,x),b.add(gi(R,vn.lit))}return b}var qc=class{constructor(t,e,i){this.root=new Fe,this.root.name="features",t.add(this.root),this.track=e,this.field=i,this.entries=[];let s=(r,o,a,c)=>{let l=(a+c)/2,h=Math.round(e.wrap(l)/e.ds)%e.n;this.entries.push({kind:r,ref:o,s0:a,s1:c,sc:l,cx:e.px[h],cz:e.pz[h],half:(c-a)/2,group:null,owned:{textures:[],materials:[]}})};e.bridges.forEach(r=>s("bridge",r,r.s0-30,r.s1+30)),e.tunnels.forEach(r=>s("tunnel",r,r.s0-12,r.s1+12)),e.stations.forEach(r=>s("station",r,r.s0-10,r.s1+10))}build(t){let e=this.track,i=this.field;if(t.kind==="bridge"){let s=t.ref.style;t.group=s==="wood"?Tv(e,i,t.ref):s==="steel"?Av(e,i,t.ref):s==="stone"?Rv(e,i,t.ref):Cv(e,i,t.ref)}else t.kind==="tunnel"?t.group=Lv(e,i,t.ref):t.group=Nv(e,i,t.ref,t.owned);t.group.name=t.kind+" "+(t.ref.id||t.ref.name),this.root.add(t.group)}drop(t){this.root.remove(t.group),t.group.traverse(e=>e.geometry&&e.geometry.dispose());for(let e of t.owned.textures)e.dispose();for(let e of t.owned.materials)e.dispose();t.owned={textures:[],materials:[]},t.group=null}update(t,e=4){let i=e>1e8,s=0;for(let r of this.entries){let o=Math.hypot(r.cx-t.x,r.cz-t.z);r.group?o>r.half+1500&&this.drop(r):o<r.half+900&&(i||s===0&&e>.5)&&(this.build(r),s++)}}};var Yc=class{constructor(t,e,i,s){this.scene=t,this.track=e,this.field=i,this.q=s,this.root=new Fe,this.root.name="world",t.add(this.root),this.chunks=new Map,this.segments=new Map,this.waterMat=sp(),this.frame=0,this.segCount=Math.ceil(e.L/Cs),this.segMid=[];for(let r=0;r<this.segCount;r++){let o=Math.min(e.n-1,Math.round((r+.5)*Cs/e.ds));this.segMid.push([e.px[o],e.pz[o]])}this.features=new qc(this.root,e,i),this.stats={chunks:0,segments:0,built:0}}setQuality(t){this.q=t}makeChunk(t,e){let i=rp(this.field,t,e),s=new Fe;s.name=`chunk ${t},${e}`;let r=new ue(i.geometry,ef);r.receiveShadow=!0,r.castShadow=!0,r.matrixAutoUpdate=!1,s.add(r);let o=[],a=[];i.minH<qe-.05&&a.push(qe);let c=i.x0+_e/2,l=i.z0+_e/2;for(let f of this.track.bridges){if(f.waterY===void 0)continue;let d=Math.round(f.sc/this.track.ds)%this.track.n,m=this.track.px[d]-c,x=this.track.pz[d]-l;m*m+x*x<520*520&&i.minH<f.waterY-.05&&a.push(f.waterY)}for(let f of a){let d=ap(i,f);if(d){let m=new ue(d,this.waterMat);m.matrixAutoUpdate=!1,m.renderOrder=5,s.add(m),o.push(m)}}let h=Hp(i,this.field,this.q);s.add(h),this.root.add(s);let u={cx:t,cz:e,root:s,mesh:r,props:h,waters:o,center:new L(c,(i.minH+i.maxH)/2,l)};return this.chunks.set(t+","+e,u),this.stats.built++,u}disposeChunk(t){this.root.remove(t.root),t.mesh.geometry.dispose();for(let e of t.waters)e.geometry.dispose();for(let e of t.props.children)e.dispose()}prime(t,e=2){let i=Math.floor(t.x/_e),s=Math.floor(t.z/_e);for(let r=-e;r<=e;r++)for(let o=-e;o<=e;o++){if(o*o+r*r>e*e+1)continue;let a=i+o+","+(s+r);this.chunks.has(a)||this.makeChunk(i+o,s+r)}this.updateSegments(t,99,1e9),this.features.update(t,1e9)}updateSegments(t,e=1,i=0){let s=this.q.viewChunks*_e+120,r=s*s,o=0;for(let a=0;a<this.segCount;a++){let[c,l]=this.segMid[a],h=c-t.x,u=l-t.z,f=h*h+u*u<r,d=this.segments.get(a);if(f&&!d&&o<e){let m=Jp(this.track,a);this.root.add(m),this.segments.set(a,m),o++}else!f&&d&&h*h+u*u>(s+150)*(s+150)&&(this.root.remove(d),d.traverse(m=>m.geometry&&m.geometry.dispose()),this.segments.delete(a))}}update(t,e=6){this.frame++;let i=this.q.viewChunks,s=Math.floor(t.x/_e),r=Math.floor(t.z/_e),o=performance.now(),a=null,c=1/0,l=Math.ceil(i),h=[];for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++){let d=f*f+u*u;if(d>i*i)continue;let m=s+f+","+(r+u);this.chunks.has(m)||h.push([d,s+f,r+u])}if(h.length){h.sort((f,d)=>f[0]-d[0]);let u=0;for(let[,f,d]of h)if(this.makeChunk(f,d),u++,u>=2||performance.now()-o>e)break}if(this.frame%15===0)for(let[u,f]of this.chunks){let d=f.cx-s,m=f.cz-r;d*d+m*m>(i+1.6)*(i+1.6)&&(this.disposeChunk(f),this.chunks.delete(u))}if(performance.now()-o<e&&this.updateSegments(t,1),this.features.update(t,e-(performance.now()-o)),this.frame%4===0)for(let u of this.chunks.values()){let f=u.center.x-t.x,d=u.center.z-t.z,m=Math.sqrt(f*f+d*d);Gp(u.props,m,this.q),u.root.visible=m<(i+.8)*_e}this.stats.chunks=this.chunks.size,this.stats.segments=this.segments.size}updateEnvironment(t,e,i){Fr.uTime.value=t,Fr.uLamp.value=e.lamp;let s=this.waterMat.uniforms;s.uTime.value=t,s.uSkyTint.value.copy(e.horizon).lerp(e.skyTop,.35),s.uSunDir.value.copy(i),s.uSunColor.value.copy(e.sunColor);let r=Math.min(1,e.hemi*.55+e.sun*.12);s.uShallow.value.setRGB(.28*r+.04,.78*r+.04,.8*r+.06),s.uDeep.value.setRGB(.03*r+.01,.34*r+.02,.58*r+.04)}};var W=1.2;var tr=.55,ut={wood:9136711,woodDark:6243376,woodLight:11569756,cream:15787208,ceiling:15985362,brass:13214282,steel:3817031,steelLight:8159885,rubber:2369068,floor:7163960,carpet:9251893,glassDark:1911352,gold:14727242,white:16184298,black:1776672,red:12728882,copper:12085306};function Jc(n,t,e,i){let s=n-t*2,r=Math.max(1,Math.floor(s/i)),a=-(r*i)/2,c=[];for(let l=0;l<r;l++){let h=a+(l+.5)*i;c.push({a:h-e/2,b:h+e/2,c:h})}return c}function Zc(n,t,e,i,s,r,o,a,c){if(r-s<.001)return;let l=t*1.38,h=t*1.5,u=Math.min(l,h),f=Math.max(l,h),d={top:c,bottom:c,nz:c,pz:c};t<0?(d.nx=o,d.px=a):(d.px=o,d.nx=a),n.box(u,e,s,f,i,r,d)}function ra(n,t,e){let i=e.L,s=-i/2,r=i/2,{lower:o,upper:a}=e,c=e.wood??ut.wood,l=e.wallEnd??r,h=e.roofEnd??r;n.box(-1.5,.98,s,1.5,W,r,{top:e.floor??ut.floor,side:ut.steel,bottom:ut.steel}),n.box(-1,.55,s+4.4,1,.98,r-4.4,ut.black),n.box(-1.2,.8,s+.4,1.2,.98,s+1.4,ut.black),n.box(-1.2,.8,r-1.4,1.2,.98,r-.4,ut.black),n.box(-1.5,.86,s,-1.4,1.2,r,o),n.box(1.4,.86,s,1.5,1.2,r,o),n.box(-1.5,.82,s-.05,1.5,1,s+.1,ut.steel),n.box(-1.5,.82,r-.1,1.5,1,r+.05,ut.steel);let u=4866104;for(let p of[-1,1]){Zc(n,p,W,2.15,s,l,o,c,u);let y=p*1.505;n.box(Math.min(y,p*1.52),2.1,s,Math.max(y,p*1.52),2.15,l,ut.gold),Zc(n,p,3.25,3.58,s,l,a,ut.ceiling,u);let v=s,b=e.spans;for(let S of b){S.a>v&&Zc(n,p,2.15,3.25,v,S.a,a,c,u),v=S.b;let w=p*1.38;n.box(Math.min(w,w-p*.05),2.13,S.a,Math.max(w,w-p*.05),2.2,S.b,ut.woodDark),n.box(Math.min(w,w-p*.03),3.22,S.a,Math.max(w,w-p*.03),3.27,S.b,ut.brass)}v<l&&Zc(n,p,2.15,3.25,v,l,a,c,u);for(let S of e.doors||[]){let w=p*1.506,_=Math.min(w,p*1.535),M=Math.max(w,p*1.535);n.box(_,W,S-.5,M,3.25,S+.5,e.doorColor??o),n.box(_,2.35,S-.38,M+.003*p,3.1,S+.38,ut.glassDark),n.box(_,1.9,S+.36,M+.01*p,2.1,S+.4,ut.brass)}}let f=8,d=p=>3.58+.42*(1-(p/1.5)**2),m=p=>3.5+.34*(1-(p/1.4)**2);for(let p=0;p<f;p++){let y=-1.5+3*p/f,v=-1.5+3*(p+1)/f;n.quad([y,d(y),h],[v,d(v),h],[v,d(v),s],[y,d(y),s],e.roof);let b=Math.max(-1.4,y),S=Math.min(1.4,v);S>b&&n.quad([S,m(S),h],[b,m(b),h],[b,m(b),s],[S,m(S),s],ut.ceiling)}for(let p=s+2;p<h-1.5;p+=3.2)n.box(-.25,3.98,p,.25,4.08,p+.6,ut.steelLight);let x=(p,y,v)=>{let S=y<0?p:p-.12,w=y<0?p+.12:p,_=(M,P,A,R)=>{n.box(M,A,S,P,R,w,{side:ut.cream,nz:y<0?ut.steelLight:c,pz:y<0?c:ut.steelLight,top:ut.cream,bottom:ut.cream})};v==="solid"?_(-1.4,1.4,W,3.6):v==="door"&&(_(-1.4,-tr,W,3.6),_(tr,1.4,W,3.6),_(-tr,tr,3.4,3.6))};x(s,-1,e.front),x(r,1,e.rear);let g=(p,y)=>{let v=.5*y,b=Math.min(p,p+v),S=Math.max(p,p+v);n.box(-.78,1,b,-.62,3.5,S,ut.rubber),n.box(.62,1,b,.78,3.5,S,ut.rubber),n.box(-.78,3.34,b,.78,3.5,S,ut.rubber),n.box(-.78,1,b,.78,W,S,{top:3816774,side:ut.steel,bottom:ut.steel})};e.front==="door"&&g(s,-1),e.rear==="door"&&g(r,1)}function oa(n,t,e=3.8,i=16773312){for(let s of t)n.box(-.16,e-.04,s-.16,.16,e,s+.16,i),n.box(-.5,e-.02,s-.03,.5,e,s+.03,16774872)}function Uv(n,t,e,i,s=ut.woodDark,r=-1){let o=r<0?1:-1,a=.5;n.box(t-a*1,W,e-.22,t+a*1,W+.18,e+.22,ut.black),n.box(t-a,W+.18,e-.26,t+a,W+.46,e+.26,{top:i,side:i,bottom:ut.black});let c=e+o*.2-.07,l=e+o*.2+.07;n.box(t-a,W+.46,Math.min(c,l),t+a,W+1,Math.max(c,l),{side:i,top:s,bottom:i}),n.box(t-a,W+.92,Math.min(c,l)-0,t+a,W+1.03,Math.max(c,l),s),n.box(t-a-.05,W+.46,e-.25,t-a,W+.62,e+.25,s),n.box(t+a,W+.46,e-.25,t+a+.05,W+.62,e+.25,s)}function er(n,t,e,i=1){n.cyl(t,W+.22*i,e,.22*i,.17*i,.44*i,8,9062964);let s=Ae(Math.floor(t*100+e*10));for(let r=0;r<5;r++){let o=r/5*J;n.add(new de(.14*i,.8*i,4),G(t+Math.cos(o)*.12*i,W+.8*i,e+Math.sin(o)*.12*i,Math.sin(o)*.5,o,-Math.cos(o)*.5),r%2?3967556:3045946)}n.sphere(t,W+1*i,e,.2*i,4890702,0)}function aa(){return{b:new $,g:new $,colliders:[],seats:[],interact:[],extras:[]}}function tm(){let n=aa(),t=16,e=Jc(t,2.2,1.35,1.9),i=2060408,s=15721929;ra(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.9,6.9],doorColor:1596002});let r=12,o=-5.35;for(let a=0;a<r;a++){let c=o+a*.93;for(let l of[-1,1]){let h=l*.92;Uv(n.b,h,c,11024964),n.colliders.push({x0:h-.52,x1:h+.52,z0:c-.3,z1:c+.32});for(let u of[-.25,.25])n.seats.push({x:h+u,z:c,y:W+.46,yaw:0})}}n.b.box(-.32,W,-t/2+.12,.32,W+.012,t/2-.12,{top:ut.carpet,side:ut.carpet});for(let a of[-1,1]){n.b.box(a*1-.38,3,-t/2+1.7,a*1+.38,3.05,t/2-1.7,ut.brass);for(let c of e)n.b.box(a*1.34-.025,2.35,c.a-.04,a*1.34+.025,3.2,c.a+.12,12076351),n.b.box(a*1.34-.025,2.35,c.b-.12,a*1.34+.025,3.2,c.b+.04,12076351)}return oa(n.g,[-5,-2.5,0,2.5,5]),er(n.b,-1.1,-6.2),er(n.b,1.1,6.2),n.colliders.push({x0:-1.4,x1:-.8,z0:-6.45,z1:-5.95},{x0:.8,x1:1.4,z0:5.95,z1:6.45}),n.b.box(-1.35,W,6,-.8,W+.9,7.2,7031346),n.colliders.push({x0:-1.4,x1:-.78,z0:5.9,z1:7.3}),{L:t,...n,name:"COACH",lower:i,upper:s,spans:e,doors:[-6.9,6.9]}}function em(){let n=aa(),t=16,e=Jc(t,2.2,1.35,1.9),i=8004659,s=15721929;ra(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.9,6.9],doorColor:6167079,wood:7227954});let r=[-4.4,-1.5,1.4];for(let o of[-1,1]){let a=o*.98;for(let c of r){n.b.box(a-.42,W+.74,c-.46,a+.42,W+.78,c+.46,{top:16117728,side:16117728,bottom:16117728}),n.b.box(a-.42,W+.781,c-.08,a+.42,W+.79,c+.08,12728882),n.b.cyl(a,W+.37,c,.06,.06,.74,6,ut.steel),n.b.cyl(a,W+.02,c,.24,.24,.04,8,ut.steel),n.b.cyl(a,W+.88,c,.03,.05,.2,6,ut.brass),n.g.add(new de(.1,.12,8),G(a,W+1.04,c),16766858),n.b.cyl(a-.18,W+.82,c+.2,.04,.03,.07,6,16777215),n.b.cyl(a+.16,W+.82,c-.22,.04,.03,.07,6,16777215);for(let l of[-1,1]){let h=c+l*.78;n.b.box(a-.44,W,h-.22,a+.44,W+.2,h+.22,ut.black),n.b.box(a-.44,W+.2,h-.23,a+.44,W+.46,h+.23,3111509),n.b.box(a-.44,W+.46,h+l*.14-.06,a+.44,W+1.02,h+l*.14+.06,3111509),n.seats.push({x:a,z:h,y:W+.46,yaw:l>0?0:Math.PI,bench:!0})}n.colliders.push({x0:a-.46,x1:a+.46,z0:c-1.06,z1:c+1.06})}}n.b.box(.62,W,4,1.38,W+.95,6.3,{top:15262938,side:12076351}),n.b.box(.62,W+.95,4,1.38,W+1,6.3,ut.steelLight),n.b.box(.65,W+1,4.3,1,W+1.28,4.7,ut.steelLight),n.b.cyl(1,W+1.15,5.4,.2,.2,.3,8,ut.steelLight),n.b.box(-1.38,W,4.2,-.98,W+2.1,6.2,5979434);for(let o=0;o<4;o++)n.b.box(-.98,W+.15+o*.5,4.3,-.96,W+.55+o*.5,6.1,8017464);n.colliders.push({x0:.6,x1:1.4,z0:3.95,z1:6.35},{x0:-1.4,x1:-.96,z0:4.15,z1:6.25}),n.g.box(-1.37,2.3,3,-1.35,3,3.9,2767406);for(let o=0;o<4;o++)n.g.box(-1.355,2.45+o*.13,3.1,-1.345,2.51+o*.13,3.1+.45+o%3*.12,15985362);return oa(n.g,[-4.4,-1.5,1.4,4.8]),er(n.b,-1.12,-6.5,.8),n.colliders.push({x0:-1.38,x1:-.86,z0:-6.76,z1:-6.24}),n.interact.push({type:"food",x:1,z:5.2,y:W+1.1,r:1.7,label:"Grab a snack"}),{L:t,...n,name:"DINING",lower:i,upper:s,spans:e,doors:[-6.9,6.9]}}function nm(){let n=aa(),t=15,e=Jc(t,2.2,1.35,1.9),i=2310008,s=15721929;ra(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.4,6.4],doorColor:1716062,wood:6965812}),n.b.box(-.9,W,-4.2,.9,W+.014,1.8,{top:2903951,side:2903951}),n.b.box(-.7,W+.014,-4,.7,W+.02,1.6,{top:15253834,side:15253834}),n.b.box(-.55,W+.02,-3.85,.55,W+.026,1.45,{top:2903951,side:2903951});let r=-5.6,o=-1.8;n.b.box(-1.38,W,r,-.78,W+.22,o,ut.black),n.b.box(-1.38,W+.22,r,-.78,W+.5,o,3496104),n.b.box(-1.38,W+.5,r,-1.2,W+1,o,3496104),n.b.box(-1.38,W+.5,r,-.78,W+.7,r+.15,2837130),n.b.box(-1.38,W+.5,o-.15,-.78,W+.7,o,2837130),n.colliders.push({x0:-1.4,x1:-.76,z0:r-.02,z1:o+.02});for(let l of[-4.9,-3.7,-2.5])n.seats.push({x:-1.05,z:l,y:W+.5,yaw:-Math.PI/2,sofa:!0});for(let l of[-5,-3.2])n.b.box(.78,W,l-.38,1.38,W+.2,l+.38,ut.black),n.b.box(.78,W+.2,l-.38,1.38,W+.5,l+.38,13082670),n.b.box(1.22,W+.5,l-.38,1.38,W+1,l+.38,13082670),n.b.box(.78,W+.5,l-.38,1.38,W+.66,l-.26,10847263),n.b.box(.78,W+.5,l+.26,1.38,W+.66,l+.38,10847263),n.colliders.push({x0:.76,x1:1.4,z0:l-.4,z1:l+.4}),n.seats.push({x:1.05,z:l,y:W+.5,yaw:Math.PI/2});n.b.cyl(0,W+.3,-3,.32,.32,.04,10,ut.woodLight),n.b.cyl(0,W+.15,-3,.05,.05,.3,6,ut.steel);let a=.6;n.b.box(.8,W,a-.5,1.38,W+1.35,a+.5,9054778),n.b.add(new me(.5,.5,.58,14,1,!1,0,Math.PI),G(1.09,W+1.35,a,0,0,Math.PI/2,1,1,1),9054778),n.b.box(.78,W+.05,a-.46,.8,W+.25,a+.46,ut.steelLight),n.colliders.push({x0:.78,x1:1.4,z0:a-.52,z1:a+.52}),n.interact.push({type:"jukebox",x:.95,z:a,y:W+1.1,r:1.7,label:"Change the music"}),n.extras.push({type:"jukeboxGlow",x:.79,y:W+.55,z:a}),n.b.box(-1.38,W,.2,-1,W+2.1,3.2,5979434);let c=Ae(12);for(let l=0;l<4;l++){n.b.box(-1,W+.35+l*.5,.2,-.99,W+.38+l*.5,3.2,8017464);let h=.3;for(;h<3.1;){let u=.05+c()*.07,f=.25+c()*.16,d=[12076351,3111509,2837130,14727242,8010378,15261904][Math.floor(c()*6)];n.b.box(-1,W+.38+l*.5,h,-.74,W+.38+l*.5+f,h+u,d),h+=u+.005}}return n.colliders.push({x0:-1.4,x1:-.7,z0:.15,z1:3.25}),n.extras.push({type:"map",x:1.372,y:2.55,z:3.9,w:2.7,h:1.4}),n.b.box(1.36,1.8,2.5,1.385,3.3,5.3,ut.woodDark),n.b.cyl(-1.05,W+.5,4.9,.03,.03,1,6,ut.brass),n.b.sphere(-1.05,W+1.15,4.9,.28,3831992,1),n.b.sphere(-1,W+1.18,4.75,.2,5939278,0),n.colliders.push({x0:-1.3,x1:-.78,z0:4.6,z1:5.2}),er(n.b,1.1,6.15,1),n.colliders.push({x0:.85,x1:1.4,z0:5.9,z1:6.45}),er(n.b,-1.1,-6.15,.9),oa(n.g,[-4.5,-2,.5,3,5.5]),{L:t,...n,name:"LOUNGE",lower:i,upper:s,spans:e,doors:[-6.4,6.4]}}function im(){let n=aa(),t=17,e=t,i=Jc(t,3,1.35,1.9).filter(h=>h.b<4.4),s=12945950,r=15721929,o=4.95;ra(n.b,n.g,{L:t,lower:s,upper:r,roof:14276303,spans:i,front:"door",rear:"deck",doors:[-7.4],doorColor:10119954,wood:8017462,wallEnd:o+.06,roofEnd:o+.06});for(let[h,u]of[[-1.4,-.5],[.5,1.4]])n.b.box(h,W,o-.06,u,2,o+.06,{side:6965812,pz:ut.cream,nz:6965812,top:ut.cream}),n.colliders.push({x0:h,x1:u,z0:o-.1,z1:o+.1});n.b.box(-1.4,3.3,o-.06,1.4,3.6,o+.06,{side:ut.cream}),n.b.box(-1.4,2,o-.06,-1.3,3.3,o+.06,ut.cream),n.b.box(1.3,2,o-.06,1.4,3.3,o+.06,ut.cream),n.b.box(-.58,W,o-.06,-.5,3.3,o+.06,ut.cream),n.b.box(.5,W,o-.06,.58,3.3,o+.06,ut.cream),n.b.box(-1.5,.98,4.9,1.5,W+.004,t/2,{top:8084285,side:ut.steel,bottom:ut.steel}),n.b.box(-1.55,3.7,4.9,1.55,3.78,6.6,{top:14276303,side:14276303,bottom:ut.cream});for(let h of[-1.45,1.45])n.b.box(h-.05,W,6.5,h+.05,3.72,6.6,ut.woodDark);let a=1.05;for(let h of[-1.45,1.45]){n.b.box(h-.03,W+a-.04,4.95,h+.03,W+a+.02,t/2-.05,ut.brass),n.b.box(h-.02,W+.5,4.95,h+.02,W+.54,t/2-.05,ut.brass);for(let u=5.3;u<t/2;u+=.55)n.b.box(h-.02,W,u,h+.02,W+a,u+.04,ut.brass)}let c=t/2-.08;n.b.box(-1.45,W+a-.04,c-.03,1.45,W+a+.02,c+.03,ut.brass),n.b.box(-1.45,W+.5,c-.02,1.45,W+.54,c+.02,ut.brass);for(let h=-1.4;h<1.45;h+=.28)n.b.box(h-.02,W,c-.02,h+.02,W+a,c+.02,ut.brass);n.b.box(-.6,W+.58,c-.04,.6,W+.98,c,2046564),n.g.box(-.55,W+.62,c-.005,.55,W+.94,c+.005,3103386);for(let h of[-1.2,1.2])n.b.cyl(h,W+1.35,c,.12,.12,.12,8,ut.steel,Math.PI/2,0,0),n.g.add(new me(.1,.1,.06,8),G(h,W+1.35,c+.05,Math.PI/2,0,0),16724016);n.b.cyl(-1.3,W+1.9,c-.12,.02,.025,1.8,5,ut.steelLight),n.extras.push({type:"flag",x:-1.3,y:W+2.45,z:c-.12});for(let[h,u,f]of[[-.85,2.7,Math.PI*.8],[.85,2.7,-Math.PI*.8],[-.85,.2,Math.PI*.75],[.85,.2,-Math.PI*.75]])n.b.cyl(h,W+.12,u,.2,.26,.24,8,ut.black),n.b.box(h-.38,W+.24,u-.38,h+.38,W+.5,u+.38,13673774),n.b.box(h-.38,W+.5,u-.38,h+.38,W+1.05,u-.26,13673774),n.colliders.push({x0:h-.42,x1:h+.42,z0:u-.42,z1:u+.42}),n.seats.push({x:h,z:u,y:W+.5,yaw:Math.PI});let l=-.95;n.b.cyl(l,W+.4,1.45,.26,.26,.04,10,ut.woodLight),n.b.cyl(l,W+.2,1.45,.05,.05,.4,6,ut.steel),n.b.cyl(l,W+.5,1.45,.02,.03,.2,6,ut.brass),n.g.add(new de(.1,.12,8),G(l,W+.64,1.45),16766858),n.colliders.push({x0:l-.28,x1:l+.28,z0:1.17,z1:1.73});for(let h of[-1,1]){n.b.box(h*1.38-(h>0?.55:0),W,-4.6,h*1.38+(h<0?.55:0),W+.46,-1.8,{side:13673774,top:13673774}),n.b.box(h*1.38-(h>0?.12:0),W+.46,-4.6,h*1.38+(h<0?.12:0),W+1,-1.8,13673774),n.colliders.push({x0:h<0?-1.4:.83,x1:h<0?-.83:1.4,z0:-4.65,z1:-1.75});for(let u of[-3.9,-2.7])n.seats.push({x:h*1.1,z:u,y:W+.46,yaw:h*Math.PI/2})}return n.b.box(-.32,W,-t/2+.12,.32,W+.012,4.9,{top:6957621,side:6957621}),er(n.b,-1.1,-7.1,.9),n.colliders.push({x0:-1.4,x1:-.8,z0:-7.4,z1:-6.8}),er(n.b,1.1,4.5,1),n.colliders.push({x0:.85,x1:1.4,z0:4.15,z1:4.85}),oa(n.g,[-5,-2.5,0,2.5]),n.g.box(-.2,3.66,5.6,.2,3.7,6,16773312),n.interact.push({type:"binoculars",x:0,z:7.4,y:W+1.5,r:2.4,label:"Zoom"}),{L:t,...n,name:"OBSERVATION",lower:s,upper:r,spans:i,doors:[-7.4],deckFrom:4.9,rearDeck:!0}}function sm(){let n=aa(),t=12,e=-t/2,i=11741229,s=15721929,r=[{a:-5.55,b:-4.05,c:-4.8},{a:-3.75,b:-2.25,c:-3}],o=[];for(let x of[-.4,1.2,2.8,4.4])o.push({a:x-.45,b:x+.45,c:x});let a=[...r,...o];ra(n.b,n.g,{L:t,lower:i,upper:s,roof:3816773,spans:a,front:"cab",rear:"door",doors:[],wood:6965812,floor:3882822});let c=e,l=.14;n.b.box(-1.5,W,c,1.5,2.1,c+l,{nz:i,pz:ut.woodDark,side:i,top:ut.woodDark}),n.b.box(-1.5,3.4,c,1.5,3.62,c+l,{nz:s,pz:ut.cream,side:s,bottom:ut.cream});for(let x of[-.54,.4])n.b.box(x,2.1,c,x+.14,3.4,c+l,{nz:s,pz:ut.cream,side:s});n.b.box(-1.5,2.1,c,-1.38,3.4,c+l,{nz:s,pz:ut.cream,side:s}),n.b.box(1.38,2.1,c,1.5,3.4,c+l,{nz:s,pz:ut.cream,side:s});let h=-1.55;n.b.box(-1.4,W,h-.06,-1.35+0,3.6,h+.06,ut.cream),n.b.box(-.4,W,h-.06,1.4,3.6,h+.06,{side:ut.cream,nz:6965812,pz:6965812}),n.b.box(-1.4,3.15,h-.06,-.4,3.6,h+.06,ut.cream),n.colliders.push({x0:-.4,x1:1.4,z0:h-.1,z1:h+.1},{x0:-1.42,x1:-1.34,z0:h-.1,z1:h+.1});let u=e+l,f=e+.82;n.b.box(-1.38,W,u,1.38,1.95,f,{side:5913384,top:3811872}),n.b.box(-1.38,1.95,u,1.38,2.05,f,2895670),n.colliders.push({x0:-1.4,x1:1.4,z0:e,z1:f+.02}),n.b.cyl(0,W+.22,-3.7,.16,.2,.44,8,ut.steel),n.b.cyl(0,W+.5,-3.7,.34,.34,.12,10,6957614),n.b.box(-.3,W+.55,-3.5,.3,W+1.1,-3.42,6957614),n.colliders.push({x0:-.38,x1:.38,z0:-4.1,z1:-3.3}),n.seats.push({x:0,z:-3.7,y:W+.52,yaw:0,driver:!0}),n.b.box(1,W,-2.7,1.38,W+.45,-1.75,6965812),n.colliders.push({x0:.98,x1:1.4,z0:-2.75,z1:-1.7}),n.seats.push({x:1.2,z:-2.2,y:W+.46,yaw:Math.PI/2}),n.g.add(new sn(.1,8,6),G(0,3.45,-3.4),16773312),n.b.cyl(0,3.55,-3.4,.01,.01,.2,4,ut.brass),n.g.box(.8,3.3,-5,.84,3.34,-4.4,16774096),n.b.box(.1,W,-.55,1.4,1.55,4.6,{side:2895670,top:3817031});let d=new me(.62,.62,5.1,18);n.b.add(d,G(.78,2.18,2,Math.PI/2,0,0),x=>Math.abs((x.z-2)*2%1)<.04?new ct(ut.brass):new ct(ut.copper));for(let x of[-.3,.9,2.1,3.3,4.5])n.b.add(new me(.645,.645,.1,18),G(.78,2.18,x,Math.PI/2,0,0),ut.brass);n.b.add(new sn(.62,12,8,0,J,0,Math.PI/2),G(.78,2.18,-.55,-Math.PI/2,0,0),ut.copper),n.colliders.push({x0:.08,x1:1.4,z0:-.6,z1:4.65}),n.b.cyl(-1.28,3.25,2.2,.05,.05,7.4,6,ut.brass,Math.PI/2,0,0),n.b.cyl(-1.18,3.1,2.2,.035,.035,7.4,6,ut.steelLight,Math.PI/2,0,0),n.b.cyl(.5,3.3,1,.06,.06,6,6,ut.copper,Math.PI/2,0,0);for(let[x,g]of[[.45,2.55],[.95,2.5],[.7,2]])n.b.cyl(x,g,-.62,.11,.11,.05,10,ut.brass,Math.PI/2,0,0),n.g.add(new me(.085,.085,.02,10),G(x,g,-.655,Math.PI/2,0,0),16051932),n.b.box(x-.005,g-.01,-.665,x+.005,g+.07,-.655,ut.black);n.b.box(.35,1.5,-.6,1.2,2,-.55,ut.black),n.extras.push({type:"fire",x:.78,y:1.75,z:-.64,w:.55,h:.35}),n.b.box(-1.38,W,1.6,-1.1,W+.5,2.6,8006178),n.b.cyl(-1.28,W+.7,3.4,.09,.09,.5,8,12728882),n.b.cyl(-1.35,W+1.1,4.3,.025,.025,1.5,4,ut.steelLight,.1,0,0),n.colliders.push({x0:-1.4,x1:-1.1,z0:1.55,z1:2.65}),n.b.box(-1.38,W,-1.35,-1,W+.7,-.8,3811872),n.b.add(new Ke(.28,0),G(-1.2,W+.8,-1.08,0,0,0,.8,.6,.7),1447706),n.colliders.push({x0:-1.4,x1:-.98,z0:-1.4,z1:-.75}),oa(n.g,[1.4,4.2],3.78,16770728),n.b.add(new me(.62,.62,5.4,16),G(0,4.55,2.3,Math.PI/2,0,0),x=>Math.abs((x.z-2.3)*1.7%1)<.05?new ct(ut.brass):new ct(2895670)),n.b.add(new sn(.62,12,8,0,J,0,Math.PI/2),G(0,4.55,-.4,-Math.PI/2,0,0),2895670),n.b.add(new me(.26,.34,1.1,10),G(0,5.45,.9),1908258),n.b.add(new me(.42,.26,.4,10),G(0,6.15,.9),1908258),n.b.add(new me(.43,.43,.06,10),G(0,6.35,.9),ut.brass),n.b.add(new sn(.34,10,8,0,J,0,Math.PI/2),G(0,5.13,3),ut.brass),n.b.cyl(0,5.17,3,.2,.2,.1,8,ut.brass),n.b.cyl(0,5.25,4.3,.1,.12,.35,8,ut.brass),n.b.add(new sn(.2,8,6,0,J,0,Math.PI/2),G(0,5.43,4.3),ut.copper),n.b.cyl(0,5.2,-.1,.05,.07,.35,6,ut.brass),n.b.cyl(0,5.43,-.1,.1,.05,.12,6,ut.brass);let m=e-.02;n.b.quad([-1.4,.75,m],[1.4,.75,m],[0,.32,m-1.5],[0,.32,m-1.5],4869719),n.b.tri([-1.4,1,m],[-1.4,.75,m],[0,.32,m-1.5],9212057),n.b.tri([1.4,.75,m],[1.4,1,m],[0,.32,m-1.5],9212057),n.b.quad([-1.4,1,m],[-1.4,.75,m],[0,.32,m-1.5],[0,1,m-1.5],11741229),n.b.quad([0,1,m-1.5],[0,.32,m-1.5],[1.4,.75,m],[1.4,1,m],10691114),n.b.box(-1.5,1,m-.25,1.5,1.28,m,{side:ut.gold,top:ut.gold,nz:ut.gold});for(let x of[-.95,.95])n.b.cyl(x,1.14,m-.5,.11,.14,.5,8,ut.steelLight,Math.PI/2,0,0),n.b.cyl(x,1.14,m-.78,.2,.2,.06,8,ut.steel,Math.PI/2,0,0);n.b.cyl(0,3.9,m-.1,.42,.46,.4,14,ut.brass,Math.PI/2,0,0),n.g.add(new me(.36,.36,.05,14),G(0,3.9,m-.33,Math.PI/2,0,0),16774864);for(let x of[-1.25,1.25])n.b.cyl(x,1.8,m-.06,.12,.12,.1,8,ut.steel,Math.PI/2,0,0),n.g.add(new me(.09,.09,.03,8),G(x,1.8,m-.13,Math.PI/2,0,0),16771488);n.b.box(-.42,1.42,m-.012,.42,1.95,m+0,ut.gold),n.b.box(-.37,1.47,m-.02,.37,1.9,m+0,1316378);for(let x of[-1,1])n.b.box(x*1.5,.88,-5.9,x*1.7,.94,-5.3,ut.steel),n.b.box(x*1.5,.88,4.6,x*1.7,.94,5.4,ut.steel);return{L:t,...n,name:"LOCOMOTIVE",lower:i,upper:s,spans:a,doors:[],cab:!0,cabEnd:-1.55}}function rm(n=.46,t=!0){let e=new $,i=.7175;for(let s of[-1,1])e.cyl(s*i,0,0,n,n,.1,14,2961721,0,0,Math.PI/2),e.cyl(s*(i+.04),0,0,n*.5,n*.5,.06,10,9080729,0,0,Math.PI/2),e.box(s*(i+.085)-.01,n*.1,-.03,s*(i+.085)+.01,n*.92,.03,15263976);return e.cyl(0,0,0,.06,.06,i*2,6,2303532,0,0,Math.PI/2),e.build()}function om(){let n=new $;n.box(-1,.42,-1.5,-.88,.7,1.5,2764083),n.box(.88,.42,-1.5,1,.7,1.5,2764083),n.box(-1,.6,-.1,1,.72,.1,2764083),n.box(-1,.6,-1.5,1,.72,-1.3,2764083),n.box(-1,.6,1.3,1,.72,1.5,2764083);for(let t of[-.94,.94])for(let e of[-.9,.9])n.cyl(t,.5,e,.09,.09,.4,6,9080729);return n.build()}var Hr=class{constructor(t,e,i,s={}){this.track=t,this.w=e,this.h=i,this.opts=s;let r=s.pad??18,o=1/0,a=-1/0,c=1/0,l=-1/0;for(let u=0;u<t.n;u+=8)o=Math.min(o,t.px[u]),a=Math.max(a,t.px[u]),c=Math.min(c,t.pz[u]),l=Math.max(l,t.pz[u]);let h=Math.min((e-2*r)/(a-o),(i-2*r)/(l-c));this.k=h,this.ox=(e-(a-o)*h)/2-o*h,this.oz=(i-(l-c)*h)/2-c*h,this.base=document.createElement("canvas"),this.base.width=e,this.base.height=i,this.paintBase()}mx(t){return t*this.k+this.ox}mz(t){return t*this.k+this.oz}paintBase(){let{track:t,w:e,h:i,opts:s}=this,r=this.base.getContext("2d");if(r.clearRect(0,0,e,i),s.bg&&(r.fillStyle=s.bg,r.fillRect(0,0,e,i)),s.parchment){let a=r.createRadialGradient(e/2,i/2,i*.2,e/2,i/2,e*.7);a.addColorStop(0,"#f4e7c5"),a.addColorStop(1,"#d9c293"),r.fillStyle=a,r.fillRect(0,0,e,i),r.strokeStyle="rgba(90,60,30,0.35)",r.lineWidth=3,r.strokeRect(8,8,e-16,i-16)}r.lineCap="round",r.lineJoin="round";let o=6;for(let a of[0,1]){r.lineWidth=a===0?(s.line??7)+4:s.line??7;let c=-1;r.beginPath();for(let l=0;l<=t.n;l+=o){let h=l%t.n,u=t.zoneAt(h*t.ds),f=this.mx(t.px[h]),d=this.mz(t.pz[h]);u!==c&&l>0?(r.lineTo(f,d),a===1&&r.stroke(),r.beginPath(),r.moveTo(f,d)):l===0?r.moveTo(f,d):r.lineTo(f,d),a===1?r.strokeStyle=dn[u].accent:r.strokeStyle=s.parchment?"rgba(60,40,20,0.8)":"rgba(10,14,22,0.85)",c=u}r.stroke()}r.fillStyle=s.parchment?"#3a2a1a":"#ffffff";for(let a of t.bridges)this.tick(r,a.sc,"#8fd3ff");for(let a of t.tunnels)this.tick(r,a.sc,"#2b2b33");r.font=`700 ${s.labelSize??15}px "Trebuchet MS", Verdana, sans-serif`,r.textAlign="center";for(let a of t.stations){let c=Math.round(t.wrap(a.sc)/t.ds)%t.n,l=this.mx(t.px[c]),h=this.mz(t.pz[c]);if(r.beginPath(),r.arc(l,h,s.station??7,0,Math.PI*2),r.fillStyle="#fff8e8",r.fill(),r.lineWidth=3,r.strokeStyle=s.parchment?"#3a2a1a":"#0b1018",r.stroke(),s.labels){let u=l-e/2,f=h-i/2,d=Math.hypot(u,f)||1,m=l+u/d*28,x=h+f/d*20+5;r.fillStyle=s.parchment?"#3a2a1a":"#fff",r.fillText(a.name,m,x)}}}tick(t,e,i){let s=this.track,r=Math.round(s.wrap(e)/s.ds)%s.n,o=this.mx(s.px[r]),a=this.mz(s.pz[r]);t.beginPath(),t.arc(o,a,3.2,0,Math.PI*2),t.fillStyle=i,t.fill()}draw(t,e,i=0,s=90){let r=this.track;t.drawImage(this.base,0,0);let o=u=>{let f=Math.round(r.wrap(u)/r.ds)%r.n;return[this.mx(r.px[f]),this.mz(r.pz[f])]};t.lineCap="round",t.strokeStyle="#ff3b3b",t.lineWidth=6,t.beginPath();let a=!0;for(let u=0;u<=s;u+=20){let[f,d]=o(e-u);a?t.moveTo(f,d):t.lineTo(f,d),a=!1}t.stroke();let[c,l]=o(e),h=.5+.5*Math.sin(i*5);t.beginPath(),t.arc(c,l,9+h*4,0,Math.PI*2),t.fillStyle=`rgba(255,70,70,${.25-h*.1})`,t.fill(),t.beginPath(),t.arc(c,l,6,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.lineWidth=3,t.strokeStyle="#ff3b3b",t.stroke()}};var yf=1,bf=.46,Ov=1.55,zv=46,Bv=.0032,kv=27e-5,am=2.3,Hv=40,Gv=[26,24,24,29,25,21,23,19];function Vv(){let n={uInterior:{value:0},uWarm:{value:new ct(1,.84,.6)}},t=new fn({vertexColors:!0});return t.onBeforeCompile=e=>{e.uniforms.uInterior=n.uInterior,e.uniforms.uWarm=n.uWarm,e.fragmentShader=`uniform float uInterior;
uniform vec3 uWarm;
`+e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  reflectedLight.indirectDiffuse += diffuseColor.rgb * uWarm * uInterior;`)},t.userData.uni=n,t}var Wv=`
attribute float aSize;
attribute float aAlpha;
uniform float uPx;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(1.0, aSize * uPx / max(0.5, -mv.z));
  gl_Position = projectionMatrix * mv;
  vAlpha = aAlpha;
}`,Xv=`
uniform vec3 uColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.12, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}`,Gr=class{constructor(t=110,e=16054010){this.n=t,this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.age=new Float32Array(t).fill(99),this.life=new Float32Array(t).fill(1),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.next=0;let i=new Je;i.setAttribute("position",new Be(this.pos,3).setUsage(qo)),i.setAttribute("aSize",new Be(this.size,1).setUsage(qo)),i.setAttribute("aAlpha",new Be(this.alpha,1).setUsage(qo)),this.mat=new Cn({vertexShader:Wv,fragmentShader:Xv,transparent:!0,depthWrite:!1,uniforms:{uPx:{value:600},uColor:{value:new ct(e)}}}),this.points=new Gs(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=8}emit(t,e,i,s,r,o,a,c,l,h){let u=this.next;this.next=(this.next+1)%this.n,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=s,this.vel[u*3+1]=r,this.vel[u*3+2]=o,this.age[u]=0,this.life[u]=a,this.s0[u]=c,this.s1[u]=l,this.a0[u]=h}update(t){for(let i=0;i<this.n;i++){let s=this.age[i]+=t;if(s>=this.life[i]){this.alpha[i]=0,this.size[i]=0;continue}let r=s/this.life[i],o=Math.exp(-.9*t);this.vel[i*3]*=o,this.vel[i*3+2]*=o,this.vel[i*3+1]=this.vel[i*3+1]*Math.exp(-.4*t)+.35*t,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=Jt(this.s0[i],this.s1[i],Math.sqrt(r)),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8)}let e=this.points.geometry;e.attributes.position.needsUpdate=!0,e.attributes.aSize.needsUpdate=!0,e.attributes.aAlpha.needsUpdate=!0}};function lm(n,t){let e=document.createElement("canvas");e.width=n,e.height=t;let i=e.getContext("2d"),s=new Vs(e);return s.colorSpace=Dn,s.anisotropy=4,{cv:e,ctx:i,tex:s}}function vf(n,t,e,i,s,r,o,a,c,l,h,u){let f=.75*Math.PI,d=1.5*Math.PI;n.save(),n.beginPath(),n.arc(t,e,i+9,0,Math.PI*2),n.fillStyle="#c9a24a",n.fill(),n.beginPath(),n.arc(t,e,i+3,0,Math.PI*2),n.fillStyle="#7a5d1f",n.fill(),n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fillStyle="#f4efdf",n.fill(),l!=null&&(n.beginPath(),n.arc(t,e,i-9,f+d*(l/r),f+d),n.lineWidth=8,n.strokeStyle="#d8332c",n.stroke());for(let x=0;x<=r+.001;x+=a){let g=f+d*(x/r),p=Math.abs(x/o-Math.round(x/o))<.001,y=i-(p?22:14),v=i-5;n.beginPath(),n.moveTo(t+Math.cos(g)*y,e+Math.sin(g)*y),n.lineTo(t+Math.cos(g)*v,e+Math.sin(g)*v),n.lineWidth=p?4:2,n.strokeStyle="#22262e",n.stroke(),p&&Math.abs(x/c-Math.round(x/c))<.001&&(n.fillStyle="#22262e",n.font=`700 ${Math.round(i*.16)}px "Trebuchet MS", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.round(x)),t+Math.cos(g)*(i-38),e+Math.sin(g)*(i-38)))}n.fillStyle="#4a4f59",n.font=`700 ${Math.round(i*.13)}px "Trebuchet MS", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(h,t,e+i*.38),u&&(n.fillStyle="#d8332c",n.font=`800 ${Math.round(i*.26)}px "Trebuchet MS", sans-serif`,n.fillText(u,t,e+i*.62));let m=f+d*Ot(s,0,1);n.beginPath(),n.moveTo(t-Math.cos(m)*14,e-Math.sin(m)*14),n.lineTo(t+Math.cos(m-.05)*(i-12),e+Math.sin(m-.05)*(i-12)),n.lineTo(t+Math.cos(m+.05)*(i-12),e+Math.sin(m+.05)*(i-12)),n.closePath(),n.fillStyle="#d8332c",n.fill(),n.beginPath(),n.arc(t,e,9,0,Math.PI*2),n.fillStyle="#22262e",n.fill(),n.restore()}function Kc(n,t,e,i,s,r,o){n.save(),n.fillStyle=r?o:"#2c303a",n.strokeStyle="#0d0f14",n.lineWidth=3,n.beginPath(),n.roundRect(t,e,i,36,8),n.fill(),n.stroke(),n.fillStyle=r?"#1a1306":"#7a8190",n.font='800 20px "Trebuchet MS", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+i/2,e+19),n.restore()}function qv(n,t,e,i){n.clearRect(0,0,t,e);let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#2a2f3a"),s.addColorStop(1,"#171a21"),n.fillStyle=s,n.beginPath(),n.roundRect(0,0,t,e,26),n.fill(),n.strokeStyle="#c9a24a",n.lineWidth=6,n.beginPath(),n.roundRect(5,5,t-10,e-10,22),n.stroke();let r=Math.abs(i.v)*3.6;vf(n,190,138,118,r/160,160,20,10,40,140,"KM/H",Math.round(r)+""),vf(n,512,150,92,i.pressure/12,12,2,1,2,10.5,"BOILER BAR",null),vf(n,790,150,92,i.pipe/6,6,1,.5,1,null,"BRAKE PIPE",null);let o=e-54;Kc(n,330,o-130+4,120,"LAMP",i.lamp,"#ffd34a"),Kc(n,330,o-86+4,120,"AUTO",i.auto,"#6bf08a"),Kc(n,330,o-42+4,120,i.dir<0?"REVERSE":"FORWARD",!0,i.dir<0?"#ff9a4a":"#8fd3ff"),Kc(n,575,o-130+4,120,"BELL",i.bell,"#ffd34a"),n.fillStyle="#7a8190",n.font='700 22px "Trebuchet MS", sans-serif',n.textAlign="center",n.fillText("THROTTLE",905,40),n.fillText("BRAKE",975,40);for(let[a,c,l]of[[905,i.throttle,"#6bf08a"],[975,i.brakeIn,"#ff7a5a"]]){n.fillStyle="#0d0f14",n.fillRect(a-20,56,40,170),n.fillStyle=l;let h=166*Ot(c,0,1);n.fillRect(a-17,224-h,34,h)}}var Yv=[3.9,5.4,5.4,5,5.6],$c=class{constructor(t,e){this.track=e,this.root=new Fe,this.root.name="train",t.add(this.root),this.mat=Vv();let i=[sm(),tm(),em(),nm(),im()];this.cars=[];let s=0;i.forEach((o,a)=>{let c=new Fe;c.name=o.name,c.matrixAutoUpdate=!1;let l=new ue(o.b.build(),this.mat);l.castShadow=!0,l.receiveShadow=!0;let h=new ue(o.g.build(),vn.glow);c.add(l,h),this.root.add(c),this.cars.push({def:o,index:a,L:o.L,u0:s,u1:s+o.L,group:c,bz:Yv[a],pos:new L,ax:new L,ay:new L,az:new L,mat:new $t,quat:new nn}),s+=o.L+yf}),this.length=s-yf;let r=this.cars.length*2;this.bogies=new bi(om(),vn.lit,r),this.wheels=new bi(rm(bf),vn.lit,r*2);for(let o of[this.bogies,this.wheels])o.frustumCulled=!1,o.castShadow=!0,o.matrixAutoUpdate=!1,this.root.add(o);this.s=0,this.v=0,this.dist=0,this.throttle=0,this.brake=0,this.brakeIn=0,this.dir=1,this.horn=!1,this.bell=!1,this.lampMode=0,this.auto=!1,this.dwell=0,this.skipStation=-1,this.pressure=8,this.curv=0,this.grade=0,this.squeal=0,this.accel=0,this.chuffPhase=0,this.chuffs=0,this.events=[],this.stopScored=-1,this.interior=0,this._fa=In(),this._fb=In(),this._m=new $t,this._l=new $t,this._back=new L,this._v=new L,this._v2=new L,this._q=new nn,this.hornAmt=0,this.bellAmt=0,this.gaugeTimer=0,this.mapTimer=0,this.puffs=new Gr(110),this.root.add(this.puffs.points),this.steam=new Gr(40,16777215),this.root.add(this.steam.points),this.puffs.points.name="puffs",this.buildCab(),this.buildExtras(),this.buildHeadlight(),this.place()}buildCab(){let t=this.cars[0],e=new Fe;e.name="cab",t.group.add(e);let i=new fn({color:13214282}),s=new fn({color:2763827}),r=g=>new fn({color:g}),o=2.05,a=-5.3,c=(g,p,y=1)=>{let v=new ue(new me(.075,.09,.05,10),s);v.position.set(g,o+.025,a);let b=new Fe;b.position.set(g,o+.04,a);let S=new ue(new me(.018,.024,.55*y,8),i);S.position.y=.275*y;let w=new ue(new sn(.058*(y>.8?1:1.2),10,8),r(p));return w.position.y=.58*y,b.add(S,w),e.add(v,b),b};this.levers={throttle:c(.78,14168876),brake:c(-.78,3121242),reverser:c(.3,14727242,.7)},this.gauge=lm(1024,256);let l=new ue(new Vn(1.7,.425),new un({map:this.gauge.tex}));l.position.set(0,2.27,-5.6),l.rotation.x=-.5,e.add(l);let h=new ue(new yn(1.78,.5,.05),s);h.position.set(0,2.25,-5.65),h.rotation.x=-.5,e.add(h),this.cord=new Fe,this.cord.position.set(.95,3.45,-5);let u=new ue(new yn(.014,.95,.014),r(5913122));u.position.y=-.475;let f=new ue(new sn(.06,8,6),r(14727242));f.position.y=-1,this.cord.add(u,f),e.add(this.cord),this.bellPivot=new Fe,this.bellPivot.position.set(0,4.52,-4.2);let d=new ue(new me(.08,.2,.3,10,1,!0),new fn({color:14266954,side:Pn}));d.position.y=-.2;let m=new ue(new sn(.05,6,6),s);m.position.y=-.38,this.bellPivot.add(d,m),e.add(this.bellPivot);for(let g of[-.22,.22]){let p=new ue(new yn(.04,.4,.04),s);p.position.set(g,4.32,-4.2),e.add(p)}let x=new ue(new yn(.5,.04,.04),s);x.position.set(0,4.52,-4.2),e.add(x)}buildExtras(){this.fx={};for(let t of this.cars)for(let e of t.def.extras)if(e.type==="fire"){this.fx.fireMat=new un({color:16742938});let i=new ue(new Vn(e.w,e.h),this.fx.fireMat);i.position.set(e.x,e.y,e.z),i.rotation.y=Math.PI,t.group.add(i),this.fx.fireMesh=i}else if(e.type==="jukeboxGlow"){this.fx.jukeMat=new un({color:16732072});let i=new ue(new Vn(.5,.78),this.fx.jukeMat);i.position.set(e.x-.012,e.y+.45,e.z),i.rotation.y=-Math.PI/2,t.group.add(i)}else if(e.type==="map"){this.mapCanvas=lm(768,400),this.mapRoute=new Hr(this.track,768,400,{parchment:!0,labels:!0,pad:52,line:8,labelSize:21,station:9}),this.mapCar=t;let i=new ue(new Vn(e.w,e.h),new un({map:this.mapCanvas.tex}));i.position.set(e.x-.012,e.y,e.z),i.rotation.y=-Math.PI/2,t.group.add(i),this.mapMesh=i}else if(e.type==="flag"){let s=new Vn(1,1,8,1);this.fx.flagGeo=s,this.fx.flagMat=new fn({color:16743001,side:Pn});let r=new ue(s,this.fx.flagMat);r.position.set(e.x,e.y,e.z),t.group.add(r),this.fx.flagBase=Float32Array.from(s.attributes.position.array)}}buildHeadlight(){let t=this.cars[0];this.headlight=new Uo(16773324,0,150,.55,.7,1.4),this.headlight.position.set(0,3.9,-6.5),this.headlight.target.position.set(0,1.5,-60),t.group.add(this.headlight,this.headlight.target),this.headlightGlow=null}place(){let t=this.track,e=this._fa,i=this._fb,s=this._m,r=this._l,o=this._back,a=0,c=0,l=-this.dist/bf;for(let h of this.cars){let u=this.s-(h.u0+h.L/2);t.frameAt(u+h.bz,e),t.frameAt(u-h.bz,i),h.pos.copy(e.pos).add(i.pos).multiplyScalar(.5),h.az.copy(i.pos).sub(e.pos).normalize(),h.ay.copy(e.up).add(i.up).normalize(),h.ax.crossVectors(h.ay,h.az).normalize(),h.ay.crossVectors(h.az,h.ax).normalize(),h.mat.makeBasis(h.ax,h.ay,h.az).setPosition(h.pos),h.quat.setFromRotationMatrix(h.mat),h.group.matrix.copy(h.mat),h.group.matrixWorldNeedsUpdate=!0;for(let f of[u+h.bz,u-h.bz]){t.frameAt(f,e),o.copy(e.tan).negate(),s.makeBasis(e.right,e.up,o).setPosition(e.pos),this.bogies.setMatrixAt(a++,s);for(let d of[-1.1,1.1])r.makeRotationX(l),r.setPosition(0,bf,d),this.wheels.setMatrixAt(c++,this._v2m(s,r))}}this.bogies.instanceMatrix.needsUpdate=!0,this.wheels.instanceMatrix.needsUpdate=!0,this.root.updateMatrixWorld(!0)}_v2m(t,e){return this._tmpM||(this._tmpM=new $t),this._tmpM.multiplyMatrices(t,e)}carIndexAt(t){for(let e=0;e<this.cars.length;e++){let i=this.cars[e];if(t>=i.u0-1e-6&&t<=i.u1+1e-6)return e}return-1}toWorld(t,e,i,s,r){let o=this.cars;t=Ot(t,0,this.length);for(let a=0;a<o.length;a++){let c=o[a];if(t<=c.u1+1e-6){if(t>=c.u0-1e-6){let d=t-(c.u0+c.L/2);return s.copy(c.pos).addScaledVector(c.ax,e).addScaledVector(c.ay,i).addScaledVector(c.az,d),r&&r.copy(c.quat),a}let l=o[a-1],h=(t-l.u1)/yf,u=this._v.copy(l.pos).addScaledVector(l.ax,e).addScaledVector(l.ay,i).addScaledVector(l.az,l.L/2+(t-l.u1)),f=this._v2.copy(c.pos).addScaledVector(c.ax,e).addScaledVector(c.ay,i).addScaledVector(c.az,-c.L/2-(c.u0-t));return s.copy(u).lerp(f,h),r&&r.copy(l.quat).slerp(c.quat,h),-1}}return-1}blocked(t,e,i){let s=this.cars;if(this.npcBlockers){for(let r of this.npcBlockers)if(Math.hypot(t-r.def.u,e-r.def.x0)<i+.2)return!0}for(let r=0;r<s.length;r++){let o=s[r];if(t>=o.u0&&t<=o.u1)return this._blockedIn(o,t-(o.u0+o.L/2),e,i);let a=s[r+1];if(a&&t>o.u1&&t<a.u0)return Math.abs(e)>.62-i}return!0}_blockedIn(t,e,i,s){let r=t.def,o=t.L/2,a=1.38-s;if(r.rearDeck&&e>r.deckFrom&&(a=1.43-s),Math.abs(i)>a||e+o<s+.1&&(r.cab||Math.abs(i)>tr-.05)||o-e<s+.1&&(r.rearDeck||Math.abs(i)>tr-.05))return!0;for(let h of r.colliders)if(i>h.x0-s&&i<h.x1+s&&e>h.z0-s&&e<h.z1+s)return!0;return!1}seats(){if(this._seats)return this._seats;let t=[];for(let e of this.cars)for(let i of e.def.seats)t.push({car:e.index,u:e.u0+e.L/2+i.z,x:i.x,y:i.y,yaw:i.yaw,driver:!!i.driver,bench:!!i.bench,taken:!1,ref:i});return this._seats=t,t}interactables(){if(this._inter)return this._inter;let t=[];for(let e of this.cars)for(let i of e.def.interact)t.push({...i,car:e.index,u:e.u0+e.L/2+i.z});return this._inter=t,t}setThrottle(t){this.throttle=Ot(t,0,1)}autoControl(t){let e=this.track,i=this._fb,s=e.zoneAt(this.s),r=Math.abs(this.v),o=Gv[s];for(let g=0;g<=320;g+=40){e.frameAt(this.s+g,i);let p=Math.abs(i.curv);if(p>1e-4){let y=Math.sqrt(2.4/p);o=Math.min(o,Math.sqrt(y*y+2*1.1*g))}}let a=null,c=1e9;for(let g of e.stations){let p=e.delta(this.s,g.stopS);Math.abs(p)<Math.abs(c)&&(c=p,a=g)}let l=e.nextStation(this.s),h=l.station,u=0,f=!1;if(this.dwell>0)o=0,f=!0,this.dwell-=t,this.dwell<=0&&(this.skipStation=a?a.index:h.index,this.events.push({type:"depart",station:a||h}));else if(h&&this.skipStation!==h.index&&l.dist<520){let g=Math.max(.2,l.dist-1-.25*r),p=r*r/(2*g),y=Math.sqrt(2*.95*Math.max(0,l.dist-1));o=Math.min(o,y),p>.55&&(u=Ot((p*1.05+.12)/am,0,1)),l.dist<3.5&&(o=0)}if(this.dwell<=0&&a&&this.skipStation!==a.index&&Math.abs(c)<14&&r<.35&&(this.dwell=10),this.skipStation>=0){let g=e.stations[this.skipStation];e.delta(this.s,g.stopS)>60&&(this.skipStation=-1)}let d=o-this.v,m=0,x=0;d>.4?m=Ot(d*.3,.08,1):d<-.25?x=Ot(-d*.3,.05,.9):m=this.v>1?.05:0,u>0&&(x=Math.max(x,u),m=0),(f||o===0&&r<1.2)&&(x=1,m=0),this.dir=1,this.throttle=rn(this.throttle,m,2.2,t),this.brakeIn=rn(this.brakeIn,x,x>this.brakeIn?6:3,t)}update(t,e){let i=this.track;this.auto&&this.autoControl(t),this.brake=rn(this.brake,this.brakeIn,this.brakeIn>this.brake?7:3.5,t),i.frameAt(this.s-25,this._fa);let s=this._fa.grade;this.grade=s,this.curv=this._fa.curv;let r=Math.abs(this.v),o=this.brake>.04?0:this.throttle,a=this.dir*o*Ov*(1-Math.pow(Math.min(1,r/zv),1.4));a-=9.81*s*.5;let c=Bv*r+kv*r*r,l=this.v+a*t,h=(this.brake*am+c)*t;Math.abs(l)<=h?l=0:l-=Math.sign(l)*h,Math.abs(l)<.04&&o<.02&&Math.abs(a)<.24&&(l=0),l=Ot(l,-10,Hv),this.accel=(l-this.v)/Math.max(t,1e-4),this.v=l;let u=l*t;this.s=i.wrap(this.s+u),this.dist+=u,this.squeal=Ot(l*l*Math.abs(this.curv)/3.2-.35,0,1),this.pressure=rn(this.pressure,6.2+4.2*this.throttle-.3*this.brake,.8,t);let f=1.7+.3*Math.abs(l)+this.throttle*2.5;this.chuffPhase+=f*t,this.chuffPhase>=1&&(this.chuffPhase-=Math.floor(this.chuffPhase),this.chuffs++,this.emitChuff()),this.stationLogic(t),this.place(),this.updateLight(e)}emitChuff(){let t=this.cars[0],e=this._v.set(0,6.5,.9).applyMatrix4(t.mat),i=this._v2.copy(t.az).negate(),s=this.v,r=()=>Math.random()-.5,o=.5+.5*this.throttle;this.puffs.emit(e.x,e.y,e.z,i.x*s+r()*.6,2.4+3*o+Math.random(),i.z*s+r()*.6,1.8+o*1.6,.5,2.8+o,.5*(.4+o))}emitWhistle(){let t=this.cars[0],e=this._v.set(0,5.75,4.3).applyMatrix4(t.mat),i=this._v2.copy(t.az).negate(),s=this.v;this.steam.emit(e.x,e.y,e.z,i.x*s+(Math.random()-.5),2.2+Math.random(),i.z*s+(Math.random()-.5),1.1,.25,1.6,.55)}stationLogic(t){let e=this.track,i=null,s=1e9;for(let r of e.stations){let o=e.delta(this.s,r.stopS);Math.abs(o)<Math.abs(s)&&(s=o,i=r)}if(i&&(Math.abs(s)>120&&this.stopScored===i.index&&(this.stopScored=-1),Math.abs(this.v)<.12&&Math.abs(s)<26&&this.stopScored!==i.index)){this.stopScored=i.index;let r=s,o=Math.abs(r),a=o<2.5?3:o<7?2:o<16?1:0;this.events.push({type:"stop",station:i,error:r,grade:a})}}updateLight(t){let e=this.lightAuto??0,i=this.lampMode===1?1:this.lampMode===2?0:e;this.headlight.intensity=rn(this.headlight.intensity,i*260,6,1/60)}setInterior(t){this.interior=t,this.mat.userData.uni.uInterior.value=t}updateVisuals(t,e,i){if(this.levers.throttle.rotation.x=.5-this.throttle*1,this.levers.brake.rotation.x=-.5+this.brakeIn*1,this.levers.reverser.rotation.x=-this.dir*.45,this.hornAmt=rn(this.hornAmt,this.horn?1:0,14,t),this.cord.position.y=3.45-this.hornAmt*.16,this.bellAmt=rn(this.bellAmt,this.bell?1:0,3,t),this.bellPivot.rotation.x=Math.sin(e*9.5)*.65*this.bellAmt,this.fx.fireMat){let s=.75+.25*Math.sin(e*17)*Math.sin(e*7.3)+.1*Math.sin(e*41);this.fx.fireMat.color.setRGB(1,.35+.3*s,.05+.1*s),this.fx.fireMesh.scale.set(.9+.1*s,.85+.2*s,1)}if(this.fx.jukeMat){let s=i&&i.music;this.fx.jukeMat.color.setHSL(e*.2%1,s?.95:.2,s?.55:.12)}if(this.fx.flagGeo){let s=this.fx.flagGeo.attributes.position,r=this.fx.flagBase,o=.04+Math.abs(this.v)*.004;for(let a=0;a<s.count;a++){let c=r[a*3],l=r[a*3+1],h=c+.5;s.setXYZ(a,Math.sin(h*7-e*11)*o*h,l*.5,h*.95+.03)}s.needsUpdate=!0,this.fx.flagGeo.computeVertexNormals(),i&&i.accent&&(this._flagTarget||(this._flagTarget=new ct),this.fx.flagMat.color.lerp(this._flagTarget.set(i.accent),1-Math.exp(-2*t)))}this.gaugeTimer-=t,this.gaugeTimer<=0&&(!i||i.cabNear!==!1)&&(this.gaugeTimer=1/15,qv(this.gauge.ctx,1024,256,{v:this.v,throttle:this.throttle,brakeIn:this.brakeIn,pressure:this.pressure,pipe:5-4.6*this.brake,lamp:this.headlight.intensity>30,auto:this.auto,dir:this.dir,bell:this.bell}),this.gauge.tex.needsUpdate=!0),this.mapTimer-=t,this.mapTimer<=0&&this.mapCanvas&&(!i||i.mapNear)&&(this.mapTimer=.33,this.mapRoute.draw(this.mapCanvas.ctx,this.s,e,this.length),this.mapCanvas.tex.needsUpdate=!0),this.puffs.update(t),this.steam.update(t),this.horn&&(this._whistleT=(this._whistleT||0)-t,this._whistleT<=0&&(this._whistleT=.05,this.emitWhistle()))}setViewScale(t){this.puffs.mat.uniforms.uPx.value=t,this.steam.mat.uniforms.uPx.value=t}reset(t,e=!1){this.s=this.track.wrap(t),this.v=0,this.throttle=0,this.brake=0,this.brakeIn=0,this.dir=1,this.auto=e,this.dwell=0,this.skipStation=-1,this.stopScored=-1,this.place()}jointsPassed(t,e,i){let s=this.cars[t],r=[s.bz+1.1,s.bz-1.1,-s.bz+1.1,-s.bz-1.1],o=0;for(let a of r)o+=Math.abs(Math.floor((i+a)/12)-Math.floor((e+a)/12));return o}};var cm=1.62,Vr=.24,hm=2.2,Mf=4.3,Qc=new Qn,um=new nn,y3=new nn,Ui=new L,jc=new L,la=new L,Zv=new $t,b3=In(),th=class{constructor(t,e){this.train=t,this.field=e,this.track=t.track,this.mode="walk",this.u=20,this.x=0,this.yaw=0,this.pitch=0,this.jump=0,this.vy=0,this.vu=0,this.vx=0,this.seat=null,this.bob=0,this.bobAmt=0,this.bump=0,this.bumpV=0,this.fov=72,this.zoomHeld=!1,this.zoomLevel=0,this.chase={yaw:.6,pitch:.28,dist:26,target:new L,init:!1},this.prompt=null,this.camPos=new L,this.camQuat=new nn,this.inside=!0,this.carIndex=0,this.stepTimer=0,this.walking=!1,this.footstep=!1,this.prevMode="walk",this.world=new L,this.worldYaw=0,this.worldVy=0,this.worldGround=0,this.leaveSeatPos=null,this.events=[],this.talkTarget=null,this.roll=0,this.lastZoomBtn=!1}get seated(){return this.mode==="seat"}get driving(){return this.mode==="seat"&&this.seat&&this.seat.driver}placeAt(t,e,i=0){this.u=t,this.x=e,this.yaw=i,this.pitch=0,this.mode="walk",this.seat=null,this.vu=0,this.vx=0,this.jump=0,this.vy=0}sit(t){this.leaveSeatPos={u:this.u,x:this.x,yaw:this.yaw},t.taken=!0,this.seat=t,this.mode="seat",this.u=t.u,this.x=t.x,this.yaw=0,this.pitch=0,this.events.push({type:t.driver?"sitDriver":"sit"})}stand(){if(!this.seat)return;let t=this.seat;t.taken=!1;let e=this.train,i=[],s=this.leaveSeatPos||{u:t.u,x:0};t.driver&&i.push([t.u+.9,0],[t.u+.9,-.6],[t.u+1.2,.3]),i.push([t.u,0],[t.u+.5,0],[t.u-.5,0],[t.u,Math.sign(t.x||1)*-.5],[s.u,s.x]);let r=!1;for(let[o,a]of i)if(!e.blocked(o,a,Vr)){this.u=o,this.x=a,r=!0;break}r||(this.u=s.u,this.x=s.x),this.mode="walk",this.seat=null,this.yaw=t.driver?0:this.yaw,this.events.push({type:"stand"})}move(t,e){let i=this.train,s=this.u+t,r=this.x+e;if(!i.blocked(s,r,Vr)){this.u=s,this.x=r;return}if(!i.blocked(s,this.x,Vr)){this.u=s;return}if(!i.blocked(this.u,r,Vr)){this.x=r;return}t&&!i.blocked(this.u+t*.3,this.x,Vr)&&(this.u+=t*.3),e&&!i.blocked(this.u,this.x+e*.3,Vr)&&(this.x+=e*.3)}update(t,e,i){let s=this.train,r=i.sensitivity??1,o=(e.dx*e.sens+e.touch.lookX*t*2.2)*r,a=(e.dy*e.sens+e.touch.lookY*t*2.2)*r;e.touch.lookX=0,e.touch.lookY=0,this.events.length=0,this.zoomHeld=e.down("KeyZ")||i.zoomForced,e.wheel&&(this.zoomLevel=Ot(this.zoomLevel-e.wheel*.12,0,.8));let c=(this.zoomHeld?.72:0)+this.zoomLevel;this.zoomAmt=rn(this.zoomAmt||0,Ot(c,0,.88),8,t);let l=(i.baseFov??72)*(1-this.zoomAmt);this.fov=rn(this.fov,l,12,t);let h=Ot(this.fov/72,.25,1.1);if(this.mode==="chase")this.updateChase(t,e,o,a);else if(this.mode==="outside")this.updateOutside(t,e,o*h,a*h,i);else{if(this.yaw-=o*h,this.pitch=Ot(this.pitch-a*h,-1.45,1.45),this.mode==="seat"){let u=this.seat&&this.seat.driver?1.9:2.4;this.yaw=Ot(this.yaw,-u,u),this.pitch=Ot(this.pitch,-1,1.2)}this.yaw=((this.yaw+Math.PI)%J+J)%J-Math.PI,this.updateInside(t,e,i)}this.findPrompt(e,i)}updateInside(t,e,i){let s=this.train,r=e.down("ShiftLeft")||e.down("ShiftRight"),o=0,a=0;if(this.mode==="walk"){let c=(e.down("KeyW")||e.down("ArrowUp")?1:0)-(e.down("KeyS")||e.down("ArrowDown")?1:0)+-e.touch.my,l=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0)+(e.down("ArrowRight"),0)+e.touch.mx,h=(e.down("ArrowLeft")?1:0)-(e.down("ArrowRight")?1:0);this.yaw+=h*1.8*t;let u=Math.hypot(c,l),f=u>1?1/u:1,d=(r?Mf:hm)*(i.cabinSpeedMul??1),m=Math.sin(this.yaw),x=Math.cos(this.yaw);o=(-m*c+x*l)*f*d,a=(-x*c-m*l)*f*d,this.vx=rn(this.vx,o,14,t),this.vu=rn(this.vu,a,14,t),this.move(this.vu*t,this.vx*t),this.jump===0&&e.hit("Space")&&!i.spaceIsBrake&&(this.vy=4.9,this.jump=.001,this.events.push({type:"jump"})),this.jump>0&&(this.vy-=17*t,this.jump+=this.vy*t,this.jump<=0&&(this.jump=0,this.vy=0,this.events.push({type:"land"})));let g=Math.hypot(this.vx,this.vu);this.walking=g>.4&&this.jump===0,this.bobAmt=rn(this.bobAmt,this.walking?Math.min(1,g/Mf+.35):0,8,t);let p=this.bob;this.bob+=g*t*2.1,this.footstep=this.walking&&Math.floor(this.bob/Math.PI)!==Math.floor(p/Math.PI)}else this.vx=this.vu=0,this.walking=!1,this.footstep=!1,this.bobAmt=rn(this.bobAmt,0,8,t);this.poseInside(t,i)}poseInside(t,e){let i=this.train,s=e.time,r=Ot(Math.abs(i.v)/28,0,1);e.joints&&(this.bumpV-=e.joints*(.55+Math.random()*.35)*r),this.bumpV+=(-this.bump*160-this.bumpV*14)*t,this.bump+=this.bumpV*t,this.bump=Ot(this.bump,-.03,.03);let o=e.shake??0,a=Math.sin(s*1.7)*.004*r+Math.sin(s*29)*.0012*r*(1+o*3),c=(Math.sin(s*23)*.0016+Math.sin(s*41.3)*.001)*r*(1+o*3)+this.bump,l=Ot(i.v*i.v*i.curv,-3,3);this.roll=rn(this.roll,-l*.006+Math.sin(s*.9)*.0016*r,4,t);let h,u=this.x,f=this.u;if(this.mode==="seat")h=this.seat.y+.76;else{h=W+cm+this.jump;let x=Math.sin(this.bob)*.012*this.bobAmt;h+=Math.abs(Math.sin(this.bob))*.035*this.bobAmt,u+=x}let d=i.toWorld(f,u+a,h+c,this.camPos,this.camQuat);this.carIndex=d<0?this.carIndex:d;let m=this.yaw+(this.mode==="seat"&&this.seat?this.seat.yaw:0);Qc.set(this.pitch,m,this.roll,"YXZ"),um.setFromEuler(Qc),this.camQuat.multiply(um),this.inside=!0}updateChase(t,e,i,s){let r=this.train,o=this.chase;o.yaw-=i*1.2,o.pitch=Ot(o.pitch+s*1,-.2,1.25),e.wheel&&(o.dist=Ot(o.dist*(1+e.wheel*.1),8,90));let a=r.cars[2];Ui.copy(a.pos).addScaledVector(a.ay,2.6),o.init||(o.target.copy(Ui),o.init=!0),o.target.lerp(Ui,1-Math.exp(-14*t));let c=Math.cos(o.pitch),l=Math.sin(o.pitch);jc.set(Math.sin(o.yaw)*c,l,Math.cos(o.yaw)*c).multiplyScalar(o.dist),la.copy(o.target).addScaledVector(a.ax,jc.x).addScaledVector(a.ay,jc.y).addScaledVector(a.az,jc.z);let h=1,u=9;for(let m=1;m<=u;m++){let x=m/u,g=o.target.x+(la.x-o.target.x)*x,p=o.target.z+(la.z-o.target.z)*x;if(o.target.y+(la.y-o.target.y)*x<this.field.height(g,p)+1){h=Math.max(.1,(m-1.4)/u);break}}o.fr=o.fr===void 0?h:rn(o.fr,h,h<o.fr?22:2.5,t),this.camPos.copy(o.target).lerp(la,o.fr);let f=this.field.height(this.camPos.x,this.camPos.z)+1.1;this.camPos.y<f&&(this.camPos.y=f);let d=Zv.lookAt(this.camPos,o.target,a.ay);this.camQuat.setFromRotationMatrix(d),this.inside=!1,this.walking=!1,this.footstep=!1,this.vx=this.vu=0}toggleChase(){this.mode==="chase"?this.mode=this.prevMode==="seat"&&this.seat?"seat":"walk":(this.mode==="walk"||this.mode==="seat")&&(this.prevMode=this.mode,this.mode="chase",this.chase.init=!1,this.chase.fr=void 0)}stationHere(){let t=this.track,e=this.train;if(Math.abs(e.v)>.25)return null;for(let i of t.stations){let s=t.delta(e.s,i.stopS);if(s>-70&&s<8)return i}return null}groundAt(t,e){let i=this.track,s=this._nr||(this._nr={d:0,s:0,y:0,lat:0,i:0});i.nearest(t,e,s);for(let r of i.stations){let o=i.delta(s.s,r.sc);if(Math.abs(o)<57&&s.lat>2&&s.lat<7.1)return s.y+1.1}return this.field.height(t,e)}exitTrain(t){let e=this.train,i=this.stationHere();if(!i)return!1;e.toWorld(t,3,1.1,Ui,null),this.world.copy(Ui),this.world.y=this.groundAt(Ui.x,Ui.z);let s=e.cars[e.carIndexAt(t)<0?0:e.carIndexAt(t)];return this.worldYaw=Math.atan2(-s.ax.x,-s.ax.z),this.mode="outside",this.seat&&(this.seat.taken=!1),this.seat=null,this.pitch=0,this.worldVy=0,this.events.push({type:"exit",station:i}),!0}boardTrain(){let t=this.train,e=null,i=1e9;for(let s of t.cars)for(let r of s.def.doors||[]){t.toWorld(s.u0+s.L/2+r,2.6,1.2,Ui,null);let o=Ui.distanceTo(this.world);o<i&&(i=o,e={u:s.u0+s.L/2+r})}return!e||i>4.5?!1:(this.placeAt(e.u,.7,Math.PI/2),this.mode="walk",this.events.push({type:"board"}),!0)}updateOutside(t,e,i,s,r){let o=e.down("ShiftLeft")||e.down("ShiftRight");this.yaw-=i,this.worldYaw-=i,this.pitch=Ot(this.pitch-s,-1.4,1.4);let a=(e.down("KeyW")||e.down("ArrowUp")?1:0)-(e.down("KeyS")||e.down("ArrowDown")?1:0)-e.touch.my,c=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0)+e.touch.mx,l=Math.hypot(a,c),h=l>1?1/l:1,u=o?Mf:hm+.4,f=Math.sin(this.worldYaw),d=Math.cos(this.worldYaw),m=(-f*a+d*c)*h*u,x=(-d*a-f*c)*h*u;this.vx=rn(this.vx,m,12,t),this.vu=rn(this.vu,x,12,t);let g=this.world.x+this.vx*t,p=this.world.z+this.vu*t,y=this._nr||(this._nr={d:0,s:0,y:0,lat:0,i:0});this.track.nearest(g,p,y),Math.abs(y.lat)<1.9&&this.groundAt(g,p)<y.y+1&&(g=this.world.x,p=this.world.z);let v=this.stationHere()||this.nearestStation();if(v){let w=Math.round(this.track.wrap(v.sc)/this.track.ds)%this.track.n,_=g-this.track.px[w],M=p-this.track.pz[w];Math.hypot(_,M)>95&&(g=this.world.x,p=this.world.z,this.events.push({type:"toofar"}))}this.world.x=g,this.world.z=p;let b=this.groundAt(g,p);e.hit("Space")&&this.world.y<=b+.02&&(this.worldVy=5),this.worldVy-=17*t,this.world.y+=this.worldVy*t,this.world.y<b&&(this.world.y=b,this.worldVy=0),this.walking=Math.hypot(this.vx,this.vu)>.4&&this.world.y<=b+.05,this.bobAmt=rn(this.bobAmt,this.walking?1:0,8,t);let S=this.bob;this.bob+=Math.hypot(this.vx,this.vu)*t*2.1,this.footstep=this.walking&&Math.floor(this.bob/Math.PI)!==Math.floor(S/Math.PI),this.camPos.set(this.world.x,this.world.y+cm+Math.abs(Math.sin(this.bob))*.035*this.bobAmt,this.world.z),Qc.set(this.pitch,this.worldYaw,0,"YXZ"),this.camQuat.setFromEuler(Qc),this.inside=!1}nearestStation(){let t=this.track,e=null,i=1e9;for(let s of t.stations){let r=Math.round(t.wrap(s.sc)/t.ds)%t.n,o=Math.hypot(t.px[r]-this.world.x,t.pz[r]-this.world.z);o<i&&(i=o,e=s)}return e}findPrompt(t,e){this.prompt=null;let i=this.train;if(this.mode==="chase")return;if(this.mode==="outside"){this.nearestDoorDistance()<4.5&&(this.prompt={text:"Climb back aboard",key:"E",act:()=>this.boardTrain()});return}if(this.mode==="seat"){this.prompt={text:this.seat.driver?"Leave the driver\u2019s seat":"Stand up",key:"E",act:()=>this.stand()};return}let s=null,r=1e9,o=(c,l,h)=>{l<h&&l<r&&(r=l,s=c)};for(let c of i.seats()){if(c.taken||c.car!==this.carIndex)continue;let l=Math.hypot(c.u-this.u,c.x-this.x);o({text:c.driver?"Take the driver\u2019s seat":"Sit down",key:"E",act:()=>this.sit(c)},l,c.driver?1.25:1.3)}for(let c of i.interactables()){let l=Math.hypot(c.u-this.u,c.x-this.x);o({text:c.label,key:"E",act:()=>this.events.push({type:c.type,item:c})},l,c.r)}if(this.stationHere()&&this.x>.45){let c=i.cars[this.carIndex];for(let l of c.def.doors||[]){let h=c.u0+c.L/2+l,u=Math.abs(h-this.u);o({text:"Step out onto the platform",key:"E",act:()=>this.exitTrain(h)},u*.5,.75)}}this.prompt=s}nearestDoorDistance(){let t=this.train,e=1e9;for(let i of t.cars)for(let s of i.def.doors||[])t.toWorld(i.u0+i.L/2+s,2.6,1.2,Ui,null),e=Math.min(e,Ui.distanceTo(this.world));return e}};function Jv(){let n=[];for(let e=0;e<10;e++){let i=e%2?.26:.58,s=Math.PI/2+e/10*Math.PI*2;n.push(new pt(Math.cos(s)*i,Math.sin(s)*i))}let t=new vs(new ss(n),{depth:.2,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.1),t}var Kv=[{car:0,x:-.6,y:2.3,z:3.2},{car:1,x:0,y:2.4,z:-6.2},{car:2,x:1,y:3,z:5.2},{car:3,x:-1.05,y:3.15,z:4.9},{car:4,x:0,y:2.8,z:7.7}],eh=class{constructor(t,e,i){this.track=i,this.train=e,this.geo=Jv(),this.mat=new fn({color:16765498,emissive:16751104,emissiveIntensity:.65}),this.items=[];let s=Ae(777),r=In(),o=i.L;for(let a=0;a<8;a++){let c=o*(a/8),l=o*((a+1)/8);for(let h=0;h<5;h++){let u=c+(l-c)*((h+.5)/5)+(s()-.5)*80;i.stationMask(u)>.2&&(u+=160),i.frameAt(u,r);let f=(s()-.5)*1.6,d=2.2+s()*1.2,m=r.pos.clone().addScaledVector(r.right,f).addScaledVector(r.up,d);this.items.push({kind:"rail",s:u,pos:m,got:!1,scale:1,fade:0,zone:a})}}i.stations.forEach((a,c)=>{let l=a.sc+(s()-.5)*50;i.frameAt(l,r);let h=r.pos.clone().addScaledVector(r.right,5).addScaledVector(r.up,2.4);this.items.push({kind:"platform",s:l,pos:h,got:!1,scale:1,fade:0,zone:c,station:c})}),this.mesh=new bi(this.geo,this.mat,this.items.length),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,t.add(this.mesh),this.inside=Kv.map(a=>{let c=new ue(this.geo,this.mat);return c.scale.setScalar(.5),c.position.set(a.x,a.y,a.z),e.cars[a.car].group.add(c),{...a,mesh:c,got:!1,fade:0}}),this.total=this.items.length+this.inside.length,this.count=0,this.burst=new Gr(80,16765498),t.add(this.burst.points),this.dummy=new hn,this.events=[]}reset(){for(let t of this.items)t.got=!1,t.scale=1;for(let t of this.inside)t.got=!1,t.mesh.visible=!0,t.mesh.scale.setScalar(.5);this.count=0}collect(t,e){for(let i=0;i<12;i++){let s=Math.random()*Math.PI*2,r=(Math.random()-.3)*3;this.burst.emit(t.x,t.y,t.z,Math.cos(s)*4,r+2,Math.sin(s)*4,.9,.5,.2,.95)}this.count++,this.events.push({type:"star",n:this.count})}update(t,e,i){let s=this.track,r=this.train;this.events.length=0;let o=this.dummy,a=0;for(let c of this.items){if(!c.got)if(c.kind==="rail"){let h=s.delta(r.s,c.s);Math.abs(h)<3.6&&i.mode!=="outside"&&(c.got=!0,this.collect(c.pos,c.zone))}else i.mode==="outside"&&c.pos.distanceToSquared(i.camPos)<2.6*2.6&&(c.got=!0,this.collect(c.pos,c.zone));c.scale=c.got?Math.max(0,c.scale-t*5):Math.min(1,c.scale+t*3),o.position.copy(c.pos),o.position.y+=Math.sin(e*2+a)*.14,o.rotation.set(0,e*1.7+a*.9,Math.sin(e+a)*.1);let l=c.scale*(1+.06*Math.sin(e*5+a));o.scale.setScalar(l*1),o.updateMatrix(),this.mesh.setMatrixAt(a++,o.matrix)}if(this.mesh.instanceMatrix.needsUpdate=!0,i.inside&&i.mode!=="chase")for(let c of this.inside){if(c.got)continue;let l=r.cars[c.car],h=l.u0+l.L/2+c.z;if(Math.hypot(i.u-h,i.x-c.x)<.95&&Math.abs(1.2+1.62+i.jump-c.y)<1.5){c.got=!0,c.mesh.visible=!1;let u=new L(c.x,c.y,c.z).applyMatrix4(l.mat);this.collect(u,0)}}for(let c of this.inside)c.got||(c.mesh.rotation.y=e*1.7,c.mesh.position.y=c.y+Math.sin(e*2+c.z)*.06);return this.burst.update(t),this.events}};var nh=[14703175,4165592,15909424,5223543,11561686,15764028,2795424,15231651,8031487,13228362],fm=[2899546,4864556,3689016,5909566,3947592,6969916],dm=[15911328,14723450,12946012,9394746,16177080,7029544],pm=[2759956,5913122,13211178,14211288,9054746,1710626,15118410],Sf=["Lovely train, lovely day!","Toot the whistle again! My tea wobbles.","You\u2019re doing great, driver!","Have you tried the jukebox?","Psst\u2026 golden stars are hidden aboard.","I\u2019d ride this loop forever.","Choo choo! (Sorry. I can\u2019t help it.)","Mind the gap between the carriages!","Is it just me, or is the engine singing?","Seat 14B has the best view. Don\u2019t tell anyone.","I packed seven sandwiches. Want one?"],$v=[["Fresh pine air! Open the window wider.","I saw a deer back there. Or a very tall dog."],["The whole forest is on fire! The good kind.","Pumpkin pie waits in Amber Hollow!"],["Brrr! Is that the aurora? It\u2019s dancing!","Don\u2019t lick the window. Trust me."],["Those rocks look like layered cake.","A hundred degrees of pure sunshine!"],["Sunset over the sea. Best seat in the house.","I can smell salt and mangoes."],["Gumdrop hills?! I\u2019m having second breakfast.","A rainbow gate! Make a wish!"],["The city never sleeps, and neither does the neon.","Hold your hat, it\u2019s a very tall viaduct."],["Did that ghost just wave at me?","Boo-tiful night for a ride."]];function Qv(n,t){let e=new $;switch(e.sphere(0,.16,0,.16,n.skin,1,1,1.05,1),e.box(-.075,.2,-.145,-.045,.235,-.12,1776418),e.box(.045,.2,-.145,.075,.235,-.12,1776418),e.box(-.02,.14,-.165,.02,.18,-.14,n.skin),e.box(-.05,.085,-.15,.05,.1,-.135,9058874),n.hat){case"cap":e.cyl(0,.3,0,.17,.17,.08,10,n.accent),e.box(-.12,.27,-.28,.12,.3,-.12,n.accent);break;case"top":e.cyl(0,.3,0,.2,.2,.03,10,1908260),e.cyl(0,.43,0,.12,.12,.26,10,1908260),e.cyl(0,.34,0,.125,.125,.05,10,n.accent);break;case"beanie":e.add(new sn(.175,10,6,0,J,0,Math.PI/2),G(0,.2,0),n.accent),e.sphere(0,.39,0,.05,16777215,0);break;case"cone":e.cone(0,.42,0,.17,.3,8,n.accent),e.sphere(0,.58,0,.04,16769658,0);break;case"chef":e.cyl(0,.32,0,.15,.15,.12,10,16777215),e.sphere(0,.43,0,.18,16777215,1,1,.7,1);break;case"bow":e.add(new de(.06,.12,5),G(-.09,.34,0,0,0,Math.PI/2),n.accent),e.add(new de(.06,.12,5),G(.09,.34,0,0,0,-Math.PI/2),n.accent),e.sphere(0,.34,0,.04,n.accent,0),e.add(new sn(.168,10,6,0,J,0,Math.PI*.45),G(0,.17,.005),n.hair);break;default:e.add(new sn(.168,10,6,0,J,0,Math.PI*.5),G(0,.17,.01),n.hair),e.box(-.17,.1,0,.17,.25,.14,n.hair)}return e.build()}function jv(n){let t=new $,e=n.shirt,i=n.pants;if(n.sitting){t.box(-.2,0,-.1,.2,.58,.12,e),t.box(-.19,-.1,-.5,-.02,.07,.1,i),t.box(.02,-.1,-.5,.19,.07,.1,i),t.box(-.19,-.5,-.5,-.03,-.1,-.34,i),t.box(.03,-.5,-.5,.19,-.1,-.34,i),t.box(-.2,-.54,-.55,-.02,-.46,-.32,2763312),t.box(.02,-.54,-.55,.2,-.46,-.32,2763312);for(let s of[-1,1])t.box(s*.255-.045,.05,-.32,s*.255+.045,.52,-.1,e)}else{t.box(-.2,.74,-.11,.2,1.35,.11,e),t.box(-.19,0,-.09,-.02,.78,.09,i),t.box(.02,0,-.09,.19,.78,.09,i),t.box(-.2,0,-.17,-.02,.07,.1,2763312),t.box(.02,0,-.17,.2,.07,.1,2763312);for(let s of[-1,1])t.box(s*.255-.045,.76,-.06,s*.255+.045,1.32,.06,e);t.box(-.2,.74,-.115,.2,.84,.115,2763312)}return n.scarf&&t.box(-.2,n.sitting?.5:1.27,-.12,.2,n.sitting?.6:1.37,.12,n.accent),n.apron&&t.box(-.2,n.sitting?0:.76,-.125,.2,n.sitting?.4:1.2,-.1,16777215),t.build()}var wf=class{constructor(t,e,i){this.def=t,this.car=i;let s=t.rng,r={shirt:t.shirt??nh[s()*nh.length|0],pants:fm[s()*fm.length|0],skin:dm[s()*dm.length|0],hair:pm[s()*pm.length|0],accent:nh[s()*nh.length|0],hat:t.hat??["none","none","cap","top","beanie","cone","bow"][s()*7|0],sitting:t.seated,scarf:t.scarf??s()<.25,apron:t.apron};this.group=new Fe,this.group.position.set(t.x,t.y,t.z),this.group.rotation.y=t.yaw;let o=t.scale??1;if(this.group.scale.setScalar(o),this.bodyMesh=new ue(jv(r),e),this.bodyMesh.castShadow=!0,this.headPivot=new Fe,this.headPivot.position.set(0,t.seated?.62:1.38,0),this.headMesh=new ue(Qv(r,s),e),this.headMesh.castShadow=!0,this.headPivot.add(this.headMesh),this.group.add(this.bodyMesh,this.headPivot),t.shovel){let a=new $;a.box(-.02,0,-.9,.02,.04,.05,8017464),a.box(-.12,-.02,-1.15,.12,.03,-.88,9080729),this.shovel=new ue(a.build(),e),this.shovel.position.set(0,.85,-.18),this.group.add(this.shovel)}this.phase=s()*20,this.lineIdx=s()*1e3|0,this.lookAmt=0,this.baseHeadY=this.headPivot.position.y,this.worldHead=new L,this.name=t.name,this.lines=t.lines,this.sitting=!!t.seated,this.u=t.u,this.xx=t.x0,this.bubbleUntil=0}},ih=class{constructor(t){this.train=t,this.npcs=[],this.rng=Ae(4242);let e=this.rng,i=t.seats().filter(l=>!l.driver),s=(l,h,u=()=>!0)=>{let f=i.filter(d=>d.car===l&&!d.taken&&u(d));for(let d=f.length-1;d>0;d--){let m=e()*(d+1)|0;[f[d],f[m]]=[f[m],f[d]]}return f.slice(0,h)},r=["Maple","Pip","Mrs. Quill","Otto","Juniper","Baxter","Coco","Ferdinand","Wren","Sprout","Gus","Bea","Mabel","Fitz","Nori","Tuck","Olive","Rufus","Dot","Ziggy"],o=0,a=(l,h,u={})=>{l.taken=!0;let f=t.cars[l.car],d=e()<.18;this.add(l.car,{rng:Ae(Math.floor(e()*1e9)),seated:!0,x:l.x,y:l.y,z:l.u-(f.u0+f.L/2),yaw:l.yaw,name:r[o++%r.length],lines:h||Sf,scale:d?.78:1,...u})};for(let l of s(1,12))a(l);for(let l of s(2,4))a(l);for(let l of s(3,3))a(l);for(let l of s(4,2))a(l);let c=(l,h,u,f,d)=>{let m=t.cars[l];this.add(l,{rng:Ae(Math.floor(e()*1e9)),seated:!1,x:h,y:W,z:u,yaw:f,name:r[o++%r.length],...d})};c(2,.34,5.2,-Math.PI/2,{name:"Chef Basil",hat:"chef",apron:!0,shirt:16777215,lines:["Fresh soup! Hot! Don\u2019t touch! Yes touch! Okay no.","Today\u2019s special: mystery stew with extra mystery.","Press E at the counter for a snack!"]}),c(0,.78,-1.15,Math.PI,{name:"Stoker Bob",hat:"cap",shirt:6969930,shovel:!0,lines:["More coal! The engine\u2019s hungry.","Pressure\u2019s good, boss. Keep her steady.","Press H to whistle! Hands on the cord."]}),c(3,.1,2.3,Math.PI*.6,{name:"DJ Jules",hat:"beanie",shirt:11561686,lines:["The jukebox has five moods. Press E!","This one\u2019s a banger, and I\u2019m the only judge."]}),c(4,.55,7.35,0,{name:"Lens Larry",hat:"cap",lines:["Say cheese\u2026 to the whole valley!","Hold Z to zoom \u2014 try the far mountains.","Press E on the deck for the big binoculars!"]}),c(1,-.86,-6.75,-Math.PI/2,{name:"Conductor Cleo",hat:"top",shirt:2372170,scarf:!0,lines:["Tickets, please! \u2026Oh, you\u2019re the driver. Carry on!","Next stop is on the map in the lounge.","Mind the platform edge, and the platform edge\u2019s edge."]}),this.train.npcBlockers=[];for(let l of this.npcs)l.sitting||this.train.npcBlockers.push(l);this.current=null,this.bubble=null}add(t,e){let i=this.train.cars[t];e.u=i.u0+i.L/2+e.z,e.x0=e.x;let s=new wf(e,this.train.mat,t);i.group.add(s.group),this.npcs.push(s)}update(t,e,i,s,r){let o=this.train,a=null,c=1e9,l=0,h=0;for(let x=0;x<s.length;x++)s[x]>h&&(h=s[x],l=x);for(let x of this.npcs){x.phase+=t;let g=x.phase;x.bodyMesh.position.y=Math.sin(g*1.9)*.004,x.shovel&&(x.bodyMesh.rotation.x=Math.sin(g*2.4)*.14,x.shovel.position.z=-.18-Math.max(0,Math.sin(g*2.4))*.25,x.shovel.rotation.x=Math.sin(g*2.4)*.5);let p=Math.sin(g*.45)*.55+Math.sin(g*1.3)*.12,y=Math.sin(g*.8)*.06,v=i.x-x.def.x0,b=i.u-x.def.u,S=Math.hypot(v,b),w=i.inside&&S<3.6;if(x.lookAmt=rn(x.lookAmt,w?1:0,4,t),x.lookAmt>.01){let _=v,M=b,A=Math.atan2(-_,-M)-x.def.yaw;A=Math.atan2(Math.sin(A),Math.cos(A)),p=Jt(p,Ot(A,-1.1,1.1),x.lookAmt)}if(x.headPivot.rotation.y=p,x.headPivot.rotation.x=y,i.inside&&i.mode!=="chase"&&S<2.6){let _=i.yaw+(i.seat?i.seat.yaw:0),M=-Math.sin(_),P=-Math.cos(_),A=-v/Math.max(S,.001),R=-b/Math.max(S,.001);M*A+P*R>.35&&S<c&&(c=S,a=x)}}if(a!==this.current&&(this.current=a,a&&a.lineIdx++),this.current&&r&&this.current.lineIdx++,!this.current)return null;let u=this.current,f=u.lines&&u.lines!==Sf?u.lines:null,d=$v[l],m;if(f)m=f[u.lineIdx%f.length];else{let x=u.lineIdx%2===0?d:Sf;m=x[(u.lineIdx>>1)%x.length]}return u.headMesh.getWorldPosition(u.worldHead),u.worldHead.addScaledVector(o.cars[u.car].ay,.42*(u.def.scale??1)),{npc:u,text:m,name:u.name,pos:u.worldHead}}};var mm=[[.07,.12,.7,.55,[1,.96,.72]],[.2,.85,1.7,.95,[.95,.5,.16]],[.1,1.15,.9,.95,[1,1,1]],[.12,.04,1.3,.35,[.92,.72,.46]],[.11,.1,.9,.45,[1,.82,.62]],[.2,.55,1.5,.95,[1,.5,.8]],[.1,-.4,.6,.7,[.4,.9,1]],[.17,0,2,1,[.65,1,.5]]],tM=`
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
}`,eM=`
varying vec3 vCol;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.2, d) * vA;
  if (a < 0.02) discard;
  gl_FragColor = vec4(vCol, a);
}`,sh=class{constructor(t=1500){let e=new Float32Array(t*4);for(let r=0;r<t*4;r++)e[r]=Math.random();let i=new Je;i.setAttribute("position",new Be(new Float32Array(t*3),3)),i.setAttribute("aSeed",new Be(e,4));let s=mm.map(r=>new L(...r[4]));this.mat=new Cn({vertexShader:tM,fragmentShader:eM,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCam:{value:new L},uPx:{value:600},uBox:{value:new L(56,28,56)},uVis:{value:1},uW:{value:new Array(8).fill(0)},uCol:{value:s},uP:{value:mm.map(r=>new Qe(r[0],r[1],r[2],r[3]))}}}),this.points=new Gs(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=9}update(t,e,i,s,r=1){let o=this.mat.uniforms;o.uTime.value=t,o.uCam.value.copy(e),o.uPx.value=s,o.uVis.value=r;for(let a=0;a<8;a++)o.uW.value[a]=i[a]}};var ca={major:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],phrygian:[0,1,3,5,7,8,10],mixolydian:[0,2,4,5,7,9,10],pent:[0,2,4,7,9],minorpent:[0,3,5,7,10]},ha=n=>440*Math.pow(2,(n-69)/12),gm=[{name:"Journey",desc:"The land\u2019s own music"},{name:"Lofi Rails",desc:"Slow and cosy"},{name:"Arcade Express",desc:"Chiptune sparkle"},{name:"Grand Orchestra",desc:"Big warm strings"},{name:"Quiet",desc:"Just the train"}],rh=class{constructor(){this.ctx=null,this.on=!1,this.musicVol=.55,this.sfxVol=.9,this.mood=0,this.horn=!1,this.bellOn=!1,this.nextBell=0,this.nextAmbient=[],this.musicStep=0,this.musicTime=0,this.zone=0,this.weights=new Float32Array(8),this.rng=Math.random,this.lastMelody=4,this.muted=!1}start(){if(this.ctx)return this.ctx.resume(),!0;let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;let e=this.ctx=new t;this.on=!0;let i=e.createGain();i.gain.value=.9;let s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=4,s.attack.value=.01,s.release.value=.2,i.connect(s),s.connect(e.destination),this.out=i;let r=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,r,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let p=0;p<r;p++)o[p]=Math.random()*2-1;this.pinkBuf=e.createBuffer(1,r,e.sampleRate);let a=this.pinkBuf.getChannelData(0),c=0,l=0,h=0;for(let p=0;p<r;p++){let y=Math.random()*2-1;c=.99765*c+y*.099046,l=.963*l+y*.2965164,h=.57*h+y*1.0526913,a[p]=(c+l+h+y*.1848)*.2}this.worldBus=e.createGain(),this.worldFilter=e.createBiquadFilter(),this.worldFilter.type="lowpass",this.worldFilter.frequency.value=9e3,this.worldBus.connect(this.worldFilter),this.worldFilter.connect(i),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxVol,this.sfxBus.connect(i),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVol,this.musicBus.connect(i),this.reverb=e.createConvolver();let u=Math.floor(e.sampleRate*2.2),f=e.createBuffer(2,u,e.sampleRate);for(let p=0;p<2;p++){let y=f.getChannelData(p);for(let v=0;v<u;v++)y[v]=(Math.random()*2-1)*Math.pow(1-v/u,2.6)}this.reverb.buffer=f,this.wet=e.createGain(),this.wet.gain.value=0,this.reverb.connect(this.wet),this.wet.connect(i),this.sendWorld=e.createGain(),this.sendWorld.gain.value=.5,this.worldBus.connect(this.sendWorld),this.sendWorld.connect(this.reverb),this.sendMusic=e.createGain(),this.sendMusic.gain.value=.25,this.musicBus.connect(this.sendMusic),this.sendMusic.connect(this.reverb),this.sendSfx=e.createGain(),this.sendSfx.gain.value=.35,this.sfxBus.connect(this.sendSfx),this.sendSfx.connect(this.reverb);let d=(p,y,v,b,S,w)=>{let _=e.createBufferSource();_.buffer=p,_.loop=!0;let M=e.createBiquadFilter();M.type=y,M.frequency.value=v,M.Q.value=b;let P=e.createGain();return P.gain.value=S,_.connect(M),M.connect(P),P.connect(w),_.start(0,Math.random()*1.5),{s:_,f:M,g:P}};this.wind=d(this.pinkBuf,"bandpass",700,.7,0,this.worldBus),this.rumble=d(this.pinkBuf,"lowpass",160,.7,0,this.worldBus),this.hiss=d(this.noiseBuf,"highpass",5500,.5,0,this.worldBus),this.squeal=d(this.noiseBuf,"bandpass",3100,9,0,this.worldBus),this.brakeSq=d(this.noiseBuf,"bandpass",4200,12,0,this.worldBus);let m=e.createOscillator();m.type="sawtooth",m.frequency.value=48;let x=e.createOscillator();x.type="square",x.frequency.value=24;let g=e.createBiquadFilter();return g.type="lowpass",g.frequency.value=140,this.drone=e.createGain(),this.drone.gain.value=0,m.connect(g),x.connect(g),g.connect(this.drone),this.drone.connect(this.worldBus),m.start(),x.start(),this.droneO=[m,x],this.beds={},this.beds.wave=d(this.pinkBuf,"lowpass",500,.5,0,this.worldBus),this.beds.howl=d(this.pinkBuf,"bandpass",520,3,0,this.worldBus),this.beds.cricket=(()=>{let p=e.createOscillator();p.type="sine",p.frequency.value=4400;let y=e.createOscillator();y.type="square",y.frequency.value=18;let v=e.createGain();v.gain.value=.5;let b=e.createGain();b.gain.value=0;let S=e.createGain();return S.gain.value=.5,y.connect(v),v.connect(S.gain),p.connect(S),S.connect(b),b.connect(this.worldBus),p.start(),y.start(),{g:b,o:p,am:y}})(),this.beds.city=(()=>{let p=e.createOscillator();p.type="sawtooth",p.frequency.value=55;let y=e.createOscillator();y.type="sawtooth",y.frequency.value=55.7;let v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=260;let b=e.createGain();return b.gain.value=0,p.connect(v),y.connect(v),v.connect(b),b.connect(this.worldBus),p.start(),y.start(),{g:b}})(),this.nextAmbient=Array(8).fill(1),this.musicTime=e.currentTime+.3,this.bellTime=0,!0}setVolumes(t,e){this.musicVol=t,this.sfxVol=e,this.ctx&&(this.musicBus.gain.setTargetAtTime(this.muted?0:t,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(this.muted?0:e,this.ctx.currentTime,.05))}noise(t,e,i,s,r,o,a,c,l,h=.002){let u=this.ctx,f=u.createBufferSource();f.buffer=t||this.noiseBuf;let d=u.createBiquadFilter();d.type=s,d.Q.value=a,d.frequency.setValueAtTime(r,e),o!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+i);let m=u.createGain();m.gain.setValueAtTime(1e-4,e),m.gain.linearRampToValueAtTime(c,e+h),m.gain.exponentialRampToValueAtTime(1e-4,e+i),f.connect(d),d.connect(m),m.connect(l||this.sfxBus),f.start(e,Math.random()*1.2,i+.05)}tone(t,e,i,s,r,o,a,c=.005,l=null){let h=this.ctx,u=h.createOscillator();u.type=r,u.frequency.setValueAtTime(e,t),i!==e&&u.frequency.exponentialRampToValueAtTime(i,t+s);let f=h.createGain();return f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(o,t+c),f.gain.exponentialRampToValueAtTime(1e-4,t+(l??s)),u.connect(f),f.connect(a||this.sfxBus),u.start(t),u.stop(t+(l??s)+.05),u}chuff(t=1){if(!this.on)return;let e=this.ctx.currentTime;this.noise(this.noiseBuf,e,.16,"bandpass",900,380,.8,.55*t,this.worldBus,.004),this.tone(e,78,40,.14,"sine",.5*t,this.worldBus,.004)}clack(t=1){if(!this.on)return;let e=this.ctx.currentTime;this.noise(this.noiseBuf,e,.05,"bandpass",1900,900,2,.5*t,this.worldBus,.001),this.tone(e,130,60,.07,"sine",.35*t,this.worldBus,.002),this.noise(this.noiseBuf,e+.075,.045,"bandpass",2100,1e3,2,.35*t,this.worldBus,.001)}step(t="wood",e=1){if(!this.on)return;let i=this.ctx.currentTime,s=t==="stone";this.noise(this.noiseBuf,i,s?.05:.08,"lowpass",s?2200:700+Math.random()*200,300,.7,.28*e,this.sfxBus,.002),this.tone(i,s?180:110,60,.07,"sine",.16*e,this.sfxBus)}jump(){this.on&&this.noise(this.noiseBuf,this.ctx.currentTime,.1,"bandpass",600,1400,1,.16,this.sfxBus)}land(){this.step("wood",1.4)}click(){if(!this.on)return;let t=this.ctx.currentTime;this.tone(t,900,1300,.06,"triangle",.14,this.sfxBus)}pop(){if(!this.on)return;let t=this.ctx.currentTime;this.tone(t,300,800,.1,"sine",.25,this.sfxBus)}star(t=0){if(!this.on)return;let e=this.ctx.currentTime,i=880*Math.pow(2,t%7/12);this.tone(e,i,i,.35,"triangle",.22,this.sfxBus,.004,.35),this.tone(e+.07,i*1.5,i*1.5,.4,"sine",.18,this.sfxBus,.004,.4),this.tone(e+.14,i*2,i*2,.5,"sine",.14,this.sfxBus,.004,.5)}chime(t){if(!this.on)return;let e=this.ctx.currentTime;(t>=3?[0,4,7,12,16]:t===2?[0,4,7,12]:t===1?[0,4,7]:[0,-3]).forEach((s,r)=>this.tone(e+r*.11,523*Math.pow(2,s/12),523*Math.pow(2,s/12),.6,"triangle",.2,this.sfxBus,.004,.7))}ding(){if(!this.on)return;let t=this.ctx.currentTime;for(let[e,i]of[[1318,.2],[2093,.1],[3136,.06]])this.tone(t,e,e,1.2,"sine",i,this.sfxBus,.002,1.2)}bellHit(t=1){let e=this.ctx.currentTime;for(let[i,s,r]of[[820,.22,1],[1290,.14,.7],[2330,.08,.45],[3410,.04,.3]])this.tone(e,i,i*.998,r,"sine",s*t,this.worldBus,.001,r);this.noise(this.noiseBuf,e,.03,"highpass",4e3,4e3,.5,.1*t,this.worldBus,.001)}setHorn(t){if(!this.on||t===this.horn)return;this.horn=t;let e=this.ctx,i=e.currentTime;if(t){let s=e.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(.5,i+.06);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=2400,r.connect(s),s.connect(this.worldBus);let o=[];for(let[h,u,f]of[[392,"sawtooth",.5],[494,"sawtooth",.45],[588,"triangle",.4],[196,"sine",.5]]){let d=e.createOscillator();d.type=u,d.frequency.setValueAtTime(h*.93,i),d.frequency.linearRampToValueAtTime(h,i+.12);let m=e.createGain();m.gain.value=f;let x=e.createOscillator();x.frequency.value=5.2;let g=e.createGain();g.gain.value=h*.004,x.connect(g),g.connect(d.frequency),d.connect(m),m.connect(r),d.start(i),x.start(i),o.push(d,x)}let a=e.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=2200,c.Q.value=1.2;let l=e.createGain();l.gain.value=.12,a.connect(c),c.connect(l),l.connect(s),a.start(i),o.push(a),this.hornNode={g:s,oscs:o}}else if(this.hornNode){let{g:s,oscs:r}=this.hornNode;s.gain.cancelScheduledValues(i),s.gain.setValueAtTime(s.gain.value,i),s.gain.exponentialRampToValueAtTime(1e-4,i+.35);for(let o of r)o.stop(i+.4);this.hornNode=null}}setBell(t){this.bellOn=t,t&&(this.nextBell=0)}toast(){this.pop()}update(t,e){if(!this.on)return;let i=this.ctx,s=i.currentTime,r=Math.abs(e.speed),o=r/30,a=e.inside?.5:1,c=(u,f)=>u.g.gain.setTargetAtTime(f,s,.12);c(this.wind,Ot(o*o*.5+o*.1,0,.65)*a*(e.deck?1.6:1)),this.wind.f.frequency.setTargetAtTime(400+r*22,s,.2),c(this.rumble,Ot(o*.32+.02+e.throttle*.08,0,.5)*(e.inside?1:.8)),c(this.hiss,Ot(o*o*.1,0,.14)*a),c(this.squeal,e.squeal*.2*(e.inside?.6:1)),this.squeal.f.frequency.setTargetAtTime(2800+Math.sin(s*3.1)*300+r*20,s,.1),c(this.brakeSq,Ot(e.brake*(r>.5?1:0)*Ot(r/8,0,1),0,1)*.14),this.brakeSq.f.frequency.setTargetAtTime(3600+(1-Ot(r/20,0,1))*1800,s,.1);let l=(.05+.18*e.throttle+.04*o)/(1+e.playerU/30);this.drone.gain.setTargetAtTime(l,s,.15),this.droneO[0].frequency.setTargetAtTime(44+r*.9+e.throttle*10,s,.2),this.droneO[1].frequency.setTargetAtTime(22+r*.45+e.throttle*5,s,.2),this.worldFilter.frequency.setTargetAtTime(e.inside?6200:14e3,s,.25),this.wet.gain.setTargetAtTime(e.enclosure*.65,s,.2);let h=e.weights;this.beds.wave.g.gain.setTargetAtTime(h[4]*.2*(.6+.4*Math.sin(s*.6))+0,s,.5),this.beds.wave.f.frequency.setTargetAtTime(380+300*Math.sin(s*.55),s,.3),this.beds.howl.g.gain.setTargetAtTime((h[2]*.22+h[3]*.08+h[7]*.06)*(.6+.4*Math.sin(s*.37)),s,.6),this.beds.howl.f.frequency.setTargetAtTime(380+200*Math.sin(s*.21+1)+h[2]*200,s,.4),this.beds.cricket.g.gain.setTargetAtTime((h[7]*.025+h[3]*.012)*(1-e.enclosure),s,.6),this.beds.cricket.am.frequency.setTargetAtTime(h[7]>h[3]?17:36,s,1),this.beds.city.g.gain.setTargetAtTime(h[6]*.12,s,.6);for(let u=0;u<8;u++)h[u]<.3||e.enclosure>.5||(this.nextAmbient[u]-=t,this.nextAmbient[u]<=0&&(this.nextAmbient[u]=this.ambientEvent(u,s)));this.bellOn&&(this.nextBell-=t,this.nextBell<=0&&(this.nextBell=.5,this.bellHit(.8/(1+e.playerU/40)))),this.weights=h,this.scheduleMusic(e)}ambientEvent(t,e){let i=Math.random,s=this.worldBus;switch(t){case 0:case 1:{let r=2+Math.floor(i()*4),o=t===0?2600+i()*1800:1500+i()*900;for(let a=0;a<r;a++)this.tone(e+a*.12,o*(.9+i()*.3),o*(1.1+i()*.5),.09,"sine",t===0?.05:.04,s,.01);return 1.2+i()*3.2}case 2:for(let r=0;r<3;r++)this.tone(e+r*.22,1600*Math.pow(2,[0,4,7][r]/12)*(i()<.5?1:2),1600*Math.pow(2,[0,4,7][r]/12),1.4,"sine",.025,s,.02);return 4+i()*6;case 3:return this.tone(e,2200,1100,.7,"sawtooth",.025,s,.1),5+i()*8;case 4:return this.tone(e,1700,900,.5,"triangle",.045,s,.05),this.tone(e+.5,1500,800,.45,"triangle",.035,s,.05),3+i()*6;case 5:{let r=ca.pent;for(let o=0;o<3;o++)this.tone(e+o*.1,ha(84+r[Math.floor(i()*5)]),ha(84+r[Math.floor(i()*5)]),.5,"sine",.04,s,.004);return 1.5+i()*3}case 6:return this.tone(e,420,420,.25,"square",.02,s,.02),this.tone(e+.35,330,330,.3,"square",.02,s,.02),6+i()*9;default:return i()<.55?(this.tone(e,360,330,.4,"sine",.06,s,.06),this.tone(e+.55,290,260,.6,"sine",.06,s,.06)):(this.tone(e,300,900,1.6,"sine",.035,s,.4,1.7),this.tone(e,303,912,1.6,"sine",.03,s,.4,1.7)),4+i()*7}}scheduleMusic(t){let e=this.ctx;if(this.mood===4)return;let i=0,s=0;for(let p=0;p<8;p++)t.weights[p]>s&&(s=t.weights[p],i=p);i!==this.zone&&s>.55&&(this.zone=i);let r=dn[this.zone].music,{root:o,scale:a,bpm:c,wave:l,pad:h}=r,u=ca[a],f=1;this.mood===1?(c*=.72,u=ca.dorian,l="triangle",h="warm",f=.9):this.mood===2?(c=Math.max(c*1.5,128),u=ca.pent,l="square",h="dry",f=.55):this.mood===3&&(c*=.85,u=ca.major,l="sawtooth",h="warm",f=.8);let d=60/c,m=d/2,x=e.currentTime+.4;this.musicTime<e.currentTime-.5&&(this.musicTime=e.currentTime+.1);let g=0;for(;this.musicTime<x&&g++<16;){let p=this.musicTime,y=this.musicStep%16,v=Math.floor(this.musicStep/8),S=[0,5,3,4][v%4],w=M=>u[(S+M)%u.length]+12*Math.floor((S+M)/u.length);if(y%8===0){let M=d*4*.98;for(let A of[0,2,4]){let R=ha(o+12+w(A)),D=e.createOscillator();D.type=this.mood===3?"sawtooth":h==="glass"?"sine":"triangle",D.frequency.value=R;let O=e.createBiquadFilter();O.type="lowpass",O.frequency.value=this.mood===3?1400:900;let I=e.createGain();I.gain.setValueAtTime(1e-4,p),I.gain.linearRampToValueAtTime(.06*f,p+M*.35),I.gain.linearRampToValueAtTime(1e-4,p+M),D.connect(O),O.connect(I),I.connect(this.musicBus),D.start(p),D.stop(p+M+.05)}let P=ha(o-12+w(0));this.tone(p,P,P,d*1.9,"sine",.17*f,this.musicBus,.01,d*1.9)}y%4===0&&(this.mood===2||dn[this.zone].music.bpm>=90)&&y%8!==7&&this.tone(p,110,45,.16,"sine",.14*f,this.musicBus,.002),(this.mood===2||dn[this.zone].music.bpm>=90)&&y%2===1&&this.noise(this.noiseBuf,p,.04,"highpass",7e3,7e3,.5,.025*f,this.musicBus,.001);let _=y%2===0?.62:.34;if(Math.random()<_*(this.mood===2?1.3:1)){let M=this.lastMelody+(Math.random()<.5?-1:1)*(Math.random()<.25?2:1);Math.random()<.08&&(M=w(Math.floor(Math.random()*3)*2)%7+7),M=Ot(M,2,12),this.lastMelody=M;let P=o+24+u[M%u.length]+12*Math.floor(M/u.length)-12,A=ha(P),R=m*(Math.random()<.3?3.2:1.6),D=this.mood===2?"square":l==="sawtooth"?"triangle":l;this.tone(p,A,A,R,D,(this.mood===2?.045:.085)*f,this.musicBus,.01,R),this.mood===1&&Math.random()<.3&&this.tone(p+m*.5,A*2,A*2,R*.6,"sine",.03,this.musicBus,.01,R*.6)}this.musicTime+=m,this.musicStep++}}nextMood(){return this.mood=(this.mood+1)%gm.length,gm[this.mood]}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.resume()}};var Kt=n=>document.getElementById(n),oh=class{constructor(t){this.track=t,this.hintTimer=0,this.hintMode="",this.lastBanner=-1,this.mapTimer=0,this.mm=Kt("mm"),this.mmCtx=this.mm.getContext("2d"),this.route=new Hr(t,380,300,{pad:22,line:9,station:8}),this.bubble=Kt("bubble"),this.el={kmh:Kt("v-kmh"),thr:document.querySelector("#m-thr i"),brk:document.querySelector("#m-brk i"),lamp:Kt("l-lamp"),auto:Kt("l-auto"),rev:Kt("l-rev"),bell:Kt("l-bell"),prompt:Kt("prompt"),ptext:Kt("p-text"),hint:Kt("hint"),cross:Kt("cross"),nName:Kt("n-name"),nTitle:Kt("n-title"),nBar:Kt("n-bar"),sCount:Kt("s-count"),sTotal:Kt("s-total"),banner:Kt("banner"),bIc:Kt("b-ic"),bName:Kt("b-name"),bSub:Kt("b-sub"),zoomvig:Kt("zoomvig")},this.cb={},this.buildChips(Kt("chips"),e=>{this.selectedZone=e,this.markChips(Kt("chips"),e),this.cb.onChip&&this.cb.onChip(e)}),this.buildChips(Kt("p-chips"),e=>this.cb.onWarp&&this.cb.onWarp(e)),this.selectedZone=0,this.markChips(Kt("chips"),0),Kt("go-drive").onclick=()=>this.cb.onStart&&this.cb.onStart("drive",this.selectedZone),Kt("go-ride").onclick=()=>this.cb.onStart&&this.cb.onStart("ride",this.selectedZone),Kt("p-resume").onclick=()=>this.cb.onResume&&this.cb.onResume(),Kt("p-auto").onclick=()=>this.cb.onAuto&&this.cb.onAuto(),Kt("p-chase").onclick=()=>this.cb.onChase&&this.cb.onChase(),Kt("p-title").onclick=()=>this.cb.onTitle&&this.cb.onTitle();for(let e of[Kt("qual"),Kt("p-qual")])e.querySelectorAll("button").forEach(i=>{i.onclick=()=>{document.querySelectorAll("#qual button, #p-qual button").forEach(s=>s.classList.toggle("sel",s.dataset.q===i.dataset.q)),this.cb.onQuality&&this.cb.onQuality(i.dataset.q)}});Kt("vol-m").oninput=e=>this.cb.onVolume&&this.cb.onVolume(+e.target.value/100,+Kt("vol-s").value/100),Kt("vol-s").oninput=e=>this.cb.onVolume&&this.cb.onVolume(+Kt("vol-m").value/100,+e.target.value/100),Kt("sens").oninput=e=>this.cb.onSens&&this.cb.onSens(+e.target.value/100),Kt("s-total").textContent="0"}buildChips(t,e){t.innerHTML="",dn.forEach((i,s)=>{let r=document.createElement("button");r.className="chip",r.style.setProperty("--c",i.accent),r.innerHTML=`${i.name}<small>${i.sub.split(" ").slice(0,4).join(" ")}\u2026</small>`,r.onclick=()=>e(s),t.appendChild(r)})}markChips(t,e){[...t.children].forEach((i,s)=>i.classList.toggle("sel",s===e))}setLoading(t,e){Kt("load-bar").style.width=Math.round(t*100)+"%",e&&(Kt("load-text").textContent=e)}hideLoading(){let t=Kt("loading");t.style.opacity="0",setTimeout(()=>t.classList.add("hidden"),500)}showLoading(t){let e=Kt("loading");e.classList.remove("hidden"),e.style.opacity="1",this.setLoading(.5,t)}showTitle(t){Kt("title").classList.toggle("hidden",!t)}showHUD(t){Kt("hud").classList.toggle("hidden",!t)}showPause(t,e=""){Kt("pause").classList.toggle("hidden",!t),t&&(Kt("p-fps").textContent=e)}fade(t){Kt("fx").style.opacity=t?"1":"0"}setAutoLabel(t){Kt("p-auto").textContent="Autopilot: "+(t?"on":"off")}banner(t){if(t===this.lastBanner)return;this.lastBanner=t;let e=dn[t];document.documentElement.style.setProperty("--accent",e.accent),this.el.bIc.textContent=e.icon,this.el.bName.textContent=e.name,this.el.bSub.textContent=e.sub,this.el.banner.classList.remove("show"),this.el.banner.offsetWidth,this.el.banner.classList.add("show"),clearTimeout(this._bt),this._bt=setTimeout(()=>this.el.banner.classList.remove("show"),5200)}toast(t,e=""){let i=document.createElement("div");for(i.className="toast",i.innerHTML=t+(e?`<small>${e}</small>`:""),Kt("toasts").appendChild(i),setTimeout(()=>i.remove(),3500);Kt("toasts").children.length>3;)Kt("toasts").firstChild.remove()}hint(t,e){t!==this.hintMode&&(this.hintMode=t,this.el.hint.innerHTML=e,this.hintTimer=14)}update(t,e){let i=this.el;if(i.kmh.textContent=Math.round(Math.abs(e.v)*3.6),i.thr.style.width=Math.round(e.throttle*100)+"%",i.brk.style.width=Math.round(e.brake*100)+"%",i.lamp.classList.toggle("on",e.lamp),i.auto.classList.toggle("on",e.auto),i.rev.classList.toggle("on",e.dir<0),i.bell.classList.toggle("on",e.bell),e.prompt?(i.ptext.textContent=e.prompt.text,i.prompt.classList.add("show")):i.prompt.classList.remove("show"),e.next){let s=e.next.station;e.dwell>0||e.atStation?(i.nTitle.textContent="Now at",i.nName.textContent=s.name+" Station",i.nBar.style.width="100%"):(i.nTitle.textContent="Next stop \xB7 "+(e.next.dist>1e3?(e.next.dist/1e3).toFixed(1)+" km":Math.round(e.next.dist/10)*10+" m"),i.nName.textContent=s.name,i.nBar.style.width=Math.round(Ot(1-e.next.dist/1400,0,1)*100)+"%")}if(i.sCount.textContent=e.stars,i.sTotal.textContent=e.starsTotal,i.cross.style.opacity=e.crosshair?"1":"0",i.zoomvig.style.opacity=e.zoom>.3?String(Ot((e.zoom-.3)*1.5,0,1)):"0",this.hintTimer-=t,i.hint.style.opacity=this.hintTimer>0?"0.95":"0",this.mapTimer-=t,this.mapTimer<=0&&(this.mapTimer=.25,this.route.draw(this.mmCtx,e.sHead,e.time,e.trainLength)),e.bubble){let s=this.bubble;s.firstChild.textContent=e.bubble.name,s.lastChild.textContent=e.bubble.text,s.style.left=Ot(e.bubble.x,150,innerWidth-150)+"px",s.style.top=Ot(e.bubble.y,120,innerHeight-130)+"px",s.classList.add("show")}else this.bubble.classList.remove("show")}setupTouch(t,e){let i=Kt("stick"),s=i.querySelector("i"),r=Kt("look"),o=null,a=null,c=0,l=0,h=50;i.addEventListener("pointerdown",x=>{o=x.pointerId,i.setPointerCapture(o),u(x)});let u=x=>{let g=i.getBoundingClientRect(),p=x.clientX-(g.left+g.width/2),y=x.clientY-(g.top+g.height/2),v=Math.hypot(p,y);v>h&&(p=p/v*h,y=y/v*h),s.style.transform=`translate(${p}px, ${y}px)`,t.touch.mx=p/h,t.touch.my=y/h};i.addEventListener("pointermove",x=>{x.pointerId===o&&u(x)});let f=x=>{x.pointerId===o&&(o=null,s.style.transform="",t.touch.mx=0,t.touch.my=0)};i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),r.addEventListener("pointerdown",x=>{a=x.pointerId,r.setPointerCapture(a),c=x.clientX,l=x.clientY}),r.addEventListener("pointermove",x=>{x.pointerId===a&&(t.touch.lookX+=(x.clientX-c)*.012,t.touch.lookY+=(x.clientY-l)*.012,c=x.clientX,l=x.clientY)});let d=x=>{x.pointerId===a&&(a=null)};r.addEventListener("pointerup",d),r.addEventListener("pointercancel",d);let m=(x,g)=>{let p=Kt(x);p.addEventListener("pointerdown",v=>{p.setPointerCapture(v.pointerId),t.press(g)});let y=()=>t.release(g);p.addEventListener("pointerup",y),p.addEventListener("pointercancel",y)};m("t-e","KeyE"),m("t-jump","Space"),m("t-horn","KeyH"),m("t-brake","KeyX"),m("t-up","KeyR"),m("t-dn","KeyF"),Kt("t-menu").addEventListener("pointerdown",()=>e&&e()),t.touch.active=!0,Kt("touch").classList.remove("hidden")}};var ah=class{constructor(t){this.canvas=t,this.keys=new Set,this.hits=new Set,this.dx=0,this.dy=0,this.wheel=0,this.locked=!1,this.dragging=!1,this.enabled=!1,this.touch={mx:0,my:0,active:!1,lookX:0,lookY:0},this.onLockChange=null,this.onEscape=null,this.lockFailed=!1,this.sens=.0024;let e=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","KeyW","KeyA","KeyS","KeyD"]);addEventListener("keydown",i=>{if(this.enabled){if(i.repeat){e.has(i.code)&&i.preventDefault();return}e.has(i.code)&&i.preventDefault(),this.keys.add(i.code),this.hits.add(i.code),i.code==="Escape"&&this.onEscape&&this.onEscape()}}),addEventListener("keyup",i=>{this.keys.delete(i.code)}),addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),t.addEventListener("mousedown",i=>{this.enabled&&((i.button===0||i.button===2)&&(this.dragging=!0),!this.locked&&!this.lockFailed&&this.requestLock())}),addEventListener("mouseup",()=>{this.dragging=!1}),addEventListener("contextmenu",i=>{this.enabled&&i.preventDefault()}),addEventListener("mousemove",i=>{this.enabled&&(this.locked||this.dragging)&&(this.dx+=i.movementX||0,this.dy+=i.movementY||0)}),t.addEventListener("wheel",i=>{this.enabled&&(i.preventDefault(),this.wheel+=Math.sign(i.deltaY))},{passive:!1}),document.addEventListener("pointerlockchange",()=>{let i=this.locked;this.locked=document.pointerLockElement===t,i&&!this.locked&&this.onLockChange&&this.onLockChange(!1)}),document.addEventListener("pointerlockerror",()=>{this.lockFailed=!0})}requestLock(){try{let t=this.canvas.requestPointerLock&&this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFailed=!0})}catch{this.lockFailed=!0}}releaseLock(){try{document.pointerLockElement&&document.exitPointerLock()}catch{}}down(t){return this.keys.has(t)}hit(t){return this.hits.has(t)}endFrame(){this.hits.clear(),this.dx=0,this.dy=0,this.wheel=0}press(t){this.keys.add(t),this.hits.add(t)}release(t){this.keys.delete(t)}tap(t){this.hits.add(t)}};var Ti=n=>document.getElementById(n),ch=new URLSearchParams(location.hash.slice(1)),ym=[{name:"low",viewChunks:3.5,density:.45,shadow:1024,extent:46,pr:.8,particles:.4},{name:"med",viewChunks:4.5,density:.75,shadow:2048,extent:58,pr:1.25,particles:.7},{name:"high",viewChunks:5.5,density:1,shadow:2048,extent:62,pr:2,particles:1}],Ps=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0))),cs=(n,t)=>{Ti("load-bar").style.width=Math.round(n*100)+"%",t&&(Ti("load-text").textContent=t)};function bm(n){cs(0,n),Ti("load-text").style.color="#ffb4a8"}var ri,si,Ve,On,hh,Is,us,rt,zt,ci,fh,dh,ae,Wt,je,fa={viewChunks:4.5,density:.75},ot={state:"loading",time:0,level:1,autoQuality:!0,sens:1,zoomForced:!1,binoTimer:0,wasAuto:!1,firstWalk:!0,fps:60,mode:"drive",region:0,titleT:0,muted:!1,warping:!1,stopsPerfect:0,stops:0,enclosure:0,interior:0,px:600},hs=new Float32Array(8),Wr={d:0,s:0,y:0,lat:0,i:0},aT=In(),Ei=new L,xm=new L,qr=0,ph=0;var _m=!1,nM=0,Tf=-1,mh=0;async function iM(){try{ri=new Ec({canvas:Ti("c"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{bm("This browser could not start WebGL, so the train can\u2019t leave the station.");return}ri.toneMapping=zo,ri.shadowMap.enabled=!0,ri.shadowMap.type=qs,si=new mo,Ve=new Gn(72,innerWidth/innerHeight,.1,2600),si.add(Ve),cs(.04,"Laying the track\u2026"),await Ps(),On=new Dc,cs(.2,"Raising hills and valleys\u2026"),await Ps(),hh=new Fc(On),Is=new zc(si),cs(.32,"Planting the forests\u2026"),await Ps(),us=new Yc(si,On,hh,fa),cs(.45,"Building the train\u2026"),await Ps(),rt=new $c(si,On),zt=new th(rt,hh),ci=new eh(si,rt,On),fh=new ih(rt),dh=new sh(1600),si.add(dh.points),ae=new rh,cs(.58,"Printing tickets\u2026"),await Ps(),Wt=new oh(On),je=new ah(Ti("c")),Ti("s-total").textContent=String(ci.total),sM(),je.onEscape=()=>{ot.state==="play"?lh():ot.state==="pause"&&da()},je.onLockChange=()=>{ot.state==="play"&&lh()},("ontouchstart"in window||navigator.maxTouchPoints>0)&&matchMedia("(pointer: coarse)").matches&&Wt.setupTouch(je,()=>ot.state==="play"?lh():da());let n=ch.get("q");n==="low"||n==="high"?(ot.autoQuality=!1,ot.level=n==="low"?0:2):ot.level=vm(),pa(ot.level,!0),cs(.66,"Warming the engine\u2026"),await Ps();let t=Ot(parseInt(ch.get("zone")||"0",10)||0,0,7);ot.region=t,xh(t),_h(0),us.prime(Ve.position,2.2),cs(.86,"Polishing the brass\u2026"),await Ps(),us.prime(Ve.position,3.4),yh(.016,!0),cs(1,"All aboard!"),await Ps(),ri.compile(si,Ve),addEventListener("resize",Rf),document.addEventListener("visibilitychange",()=>{document.hidden&&ot.state==="play"&&lh()}),Rf(),Wt.hideLoading(),ot.state="title",Wt.showTitle(!0),Wt.showHUD(!1),ma=performance.now(),requestAnimationFrame(Sm);let e=ch.get("autostart");e&&(Wt.showTitle(!1),gh(e==="ride"?"ride":"drive",t,!0))}function vm(){let n=matchMedia("(pointer: coarse)").matches,t=navigator.hardwareConcurrency||4;return n||t<=2?0:1}function pa(n,t=!1){ot.level=Ot(n,0,2);let e=ym[ot.level];fa.viewChunks=e.viewChunks,fa.density=e.density,us.setQuality(fa),Is.setShadowQuality(e.shadow,e.extent),ri.setPixelRatio(Math.min(window.devicePixelRatio||1,e.pr)),t||Rf()}function sM(){Wt.cb.onChip=n=>{ot.state==="title"&&uh(n,{quiet:!0})},Wt.cb.onStart=(n,t)=>{ae.start(),ae.setVolumes(ae.musicVol,ae.sfxVol),ot.region!==t?uh(t,{quiet:!0,then:()=>gh(n,t)}):gh(n,t),je.requestLock()},Wt.cb.onResume=()=>{da(),je.requestLock()},Wt.cb.onAuto=()=>{Af(!rt.auto,!0),Wt.setAutoLabel(rt.auto)},Wt.cb.onChase=()=>{da(),je.requestLock(),zt.toggleChase()},Wt.cb.onTitle=()=>rM(),Wt.cb.onWarp=n=>{da(),je.requestLock(),uh(n)},Wt.cb.onVolume=(n,t)=>ae.setVolumes(n,t),Wt.cb.onSens=n=>{ot.sens=n},Wt.cb.onQuality=n=>{n==="auto"?(ot.autoQuality=!0,pa(vm())):(ot.autoQuality=!1,pa(n==="low"?0:2))}}function xh(n){let t=On.stations[n];rt.reset(t.stopS,!1),rt.skipStation=-1,rt.stopScored=n,ci.reset(),qr=rt.chuffs,ph=rt.dist,ot.region=n}function gh(n,t,e=!1){ot.mode=n,ot.time=0,ot.stops=0,ot.stopsPerfect=0,ot.firstWalk=!0,Tf=-1,ot.zoomForced=!1,ot.region!==t&&xh(t);let i=On.stations[t];if(rt.reset(i.stopS,!1),rt.stopScored=t,n==="drive"){let s=rt.seats().find(r=>r.driver);zt.placeAt(s.u+.8,0,0),zt.sit(s),Wt.hint("drive","Open the throttle with <kbd>W</kbd> or <kbd>R</kbd> \xB7 <kbd>H</kbd> whistle \xB7 <kbd>E</kbd> leaves the seat")}else{let s=rt.cars[1];zt.placeAt(s.u0+s.L/2-1.5,0,0),rt.auto=!0,rt.dwell=4,Wt.hint("ride","Autopilot is driving \xB7 wander the carriages with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> \xB7 <kbd>C</kbd> takes over")}ci.reset(),qr=rt.chuffs,ph=rt.dist,Wt.showTitle(!1),Wt.showHUD(!0),Wt.showPause(!1),Wt.setAutoLabel(rt.auto),je.enabled=!0,je.keys.clear(),je.hits.clear(),ot.state="play",Wt.lastBanner=-1,setTimeout(()=>Wt.toast(dn[t].name,dn[t].sub),500),ma=performance.now(),!e&&ae.on&&ae.chime(2)}function lh(){ot.state==="play"&&(ot.state="pause",je.releaseLock(),je.keys.clear(),Wt.setAutoLabel(rt.auto),Wt.showPause(!0,`${Math.round(ot.fps)} fps \xB7 ${ym[ot.level].name}${ot.autoQuality?" (auto)":""} \xB7 \u2605 ${ci.count}/${ci.total} \xB7 ${ot.stopsPerfect} perfect stops`),ae.suspend(),Ti("hud").style.opacity="0.0")}function da(){ot.state==="pause"&&(ot.state="play",Wt.showPause(!1),je.keys.clear(),je.hits.clear(),ae.resume(),Ti("hud").style.opacity="",ma=performance.now())}function rM(){Wt.showPause(!1),Wt.showHUD(!1),Ti("hud").style.opacity="",je.releaseLock(),je.enabled=!1,zt.mode==="outside"&&zt.boardTrain(),zt.mode==="chase"&&zt.toggleChase(),zt.seat&&zt.stand(),rt.horn=!1,ae.setHorn(!1),ae.setBell(!1),rt.bell=!1,ot.state="title",xh(ot.region),Wt.showTitle(!0),ae.resume()}function uh(n,t={}){ot.warping||(ot.warping=!0,Wt.fade(!0),setTimeout(()=>{let e=ot.state!=="title";zt.mode==="outside"&&zt.boardTrain(),xh(n),rt.horn=!1,ae.setHorn(!1),e&&(rt.auto=(ot.mode==="ride"&&!zt.driving,rt.auto),rt.auto&&(rt.dwell=3),Wt.setAutoLabel(rt.auto)),_h(0),us.prime(Ve.position,3),yh(.016,!0),ot.warping=!1,Wt.fade(!1),e&&(Wt.lastBanner=-1),t.then?t.then():e&&Wt.toast(dn[n].name,dn[n].sub)},340))}function Af(n,t=!1){rt.auto!==n&&(rt.auto=n,n?(rt.dwell=0,rt.skipStation=-1):rt.brakeIn=0,t&&Wt.toast(n?"Autopilot engaged":"Autopilot off",n?"Sit back \u2014 press C to take over":"You have the controls"),Wt.setAutoLabel(n),ae.on&&ae.click())}function Rf(){let n=innerWidth,t=innerHeight;ri.setSize(n,t,!1),Ti("c").style.width=n+"px",Ti("c").style.height=t+"px",Ve.aspect=n/t,Cf(Ve.fov)}function Cf(n){Ve.fov=n,Ve.updateProjectionMatrix();let t=ri.domElement.height;ot.px=t/(2*Math.tan(Lu.degToRad(n)/2)),rt.setViewScale(ot.px)}function oM(){let n=Ve.aspect;return n>=1.4?72:Jt(96,72,Ot((n-.55)/.85,0,1))}function aM(n){let t=rt.cars[0],e=.5+n*.1,i=20+Math.sin(n*.17)*3;Ei.copy(t.pos),Ve.position.set(Ei.x+Math.cos(e)*i,Ei.y+4.8+Math.sin(n*.3)*.8,Ei.z+Math.sin(e)*i),xm.copy(Ei).addScaledVector(t.ay,3).addScaledVector(t.az,5),Ve.lookAt(xm)}function _h(n){ot.state==="title"||ot.state==="loading"?(aM(ot.titleT),Math.abs(Ve.fov-55)>.01&&Cf(55)):(Ve.position.copy(zt.camPos),Ve.quaternion.copy(zt.camQuat),Math.abs(Ve.fov-zt.fov)>.01&&Cf(zt.fov)),Ve.updateMatrixWorld()}var ma=0;function lM(n,t){let e=zt.driving;if(zt.mode==="outside"){rt.throttle=0,rt.brakeIn=1,rt.horn=!1;return}let s=0;t.down("KeyR")&&(s+=1),t.down("KeyF")&&(s-=1),e&&((t.down("KeyW")||t.down("ArrowUp"))&&(s+=1),(t.down("KeyS")||t.down("ArrowDown"))&&(s-=1),s+=-t.touch.my*.9),s=Ot(s,-1,1);let r=t.down("KeyX")||e&&t.down("Space");(s!==0||r)&&rt.auto&&Af(!1,!0),rt.auto||(s>0?rt.throttle=Ot(rt.throttle+s*.42*n,0,1):s<0&&(rt.throttle=Ot(rt.throttle+s*.7*n,0,1)),rt.brakeIn=ep(rt.brakeIn,r?1:0,(r?2.6:4.5)*n)),rt.horn=t.down("KeyH"),rt.horn!==_m&&(ae.setHorn(rt.horn),_m=rt.horn),t.hit("KeyB")&&(rt.bell=!rt.bell,ae.setBell(rt.bell)),t.hit("KeyL")&&(rt.lampMode=(rt.lampMode+1)%3,Wt.toast("Headlamp: "+["auto","on","off"][rt.lampMode]),ae.click()),t.hit("KeyC")&&Af(!rt.auto,!0),t.hit("KeyV")&&(Math.abs(rt.v)<.3?(rt.dir=-rt.dir,Wt.toast("Reverser: "+(rt.dir>0?"forward":"reverse")),ae.click()):Wt.toast("Stop the train first","The reverser only moves at a standstill"))}function cM(n){n.hit("KeyT")&&(zt.mode==="walk"||zt.mode==="seat"||zt.mode==="chase")&&(zt.toggleChase(),Wt.hint("chase",zt.mode==="chase"?"Chase camera \xB7 drag to orbit \xB7 scroll to zoom \xB7 <kbd>T</kbd> to return":"")),n.hit("KeyM")&&(ot.muted=!ot.muted,ae.muted=ot.muted,ae.setVolumes(ae.musicVol,ae.sfxVol),Wt.toast(ot.muted?"Sound off":"Sound on")),n.hit("Escape")&&ot.state}function hM(n){for(let t of zt.events)switch(t.type){case"jump":ae.jump();break;case"land":ae.land();break;case"sit":ae.click(),Wt.hint("sit","Enjoy the view \xB7 <kbd>E</kbd> to stand up");break;case"sitDriver":ae.click(),Wt.hint("driver","W/S or R/F throttle \xB7 X or Space brake \xB7 H whistle \xB7 B bell \xB7 L lamp \xB7 C autopilot \xB7 V reverse");break;case"stand":ae.click(),ot.firstWalk&&(ot.firstWalk=!1,Wt.hint("explore","Walk back through the carriages: coach, diner, lounge, observation deck. Sit down, grab a snack, change the music!"));break;case"food":{ae.pop();let e=["Hot soup","A warm pretzel","Cocoa with marshmallows","A jam sandwich","Mystery stew (extra mystery)"];Wt.toast("Yum! "+e[(ot.time|0)%e.length],"The chef beams at you");break}case"jukebox":{let e=ae.nextMood();Wt.toast("Jukebox: "+e.name,e.desc+" \xB7 press E again for another mood"),ae.click();break}case"binoculars":ot.zoomForced=!ot.zoomForced,Wt.toast(ot.zoomForced?"Binoculars up":"Binoculars down","Scroll or hold Z to zoom further"),ae.click();break;case"exit":ot.wasAuto=rt.auto,rt.auto&&(rt.auto=!1,Wt.setAutoLabel(!1)),ae.click(),Wt.hint("platform","Stretch your legs \xB7 collect the star on the platform \xB7 <kbd>E</kbd> by the door to climb back aboard"),Wt.toast(t.station.name+" Station","The train will wait for you");break;case"board":ae.click(),ot.wasAuto&&(rt.auto=!0,rt.dwell=4,Wt.setAutoLabel(!0));break;case"toofar":mh<=0&&(Wt.toast("That\u2019s far enough","The train is the other way"),mh=4);break;default:break}}function uM(){for(let n of rt.events)if(n.type==="stop"){ot.stops++;let t=n.grade,e=["Overshot!","Close enough","Nice stop!","Perfect stop!"],i=Math.abs(n.error).toFixed(1);Wt.toast(e[t]+" \xB7 "+n.station.name,`${i} m ${n.error>0?"past":"short of"} the marker`),ae.on&&ae.chime(t),t===3&&ot.stopsPerfect++,(!zt.inside||zt.driving)&&Wt.hint("stopped","Walk to a door and press <kbd>E</kbd> to step out onto the platform")}else n.type==="depart"&&(ae.on&&ae.ding(),Wt.toast("Departing "+n.station.name,"Next stop on the line\u2026"));rt.events.length=0}function yh(n,t=!1){let e=je,i=ot.state==="play"||t,s=ot.time;ot.state==="title"&&(ot.titleT+=n),ot.state==="play"?(lM(n,e),cM(e),e.hit("KeyE")&&zt.prompt&&zt.prompt.act()):ot.state==="title"&&(rt.throttle=0,rt.brakeIn=0),mh>0&&(mh-=n),(i||ot.state==="title")&&(ot.time+=n,rt.update(n,ot.time));let r=0;if(ot.state==="play"){let g=zt.inside?Math.max(0,zt.carIndex):2;r=rt.jointsPassed(g,ph,rt.dist)}if(ot.state==="play"&&(zt.update(n,e,{sensitivity:ot.sens,zoomForced:ot.zoomForced,baseFov:oM(),spaceIsBrake:zt.driving,time:ot.time,joints:r,shake:rt.squeal*.8+ot.enclosure*.3,cabinSpeedMul:1}),hM(),ot.zoomForced)){let g=rt.cars[4];(zt.carIndex!==4||zt.mode!=="walk"||Math.abs(zt.u-(g.u0+g.L/2+7.4))>3.4)&&(ot.zoomForced=!1)}_h(n);let o;ot.state==="title"||ot.state==="loading"?o=rt.s-10:zt.mode==="outside"?(On.nearest(zt.world.x,zt.world.z,Wr),o=Wr.s):zt.mode==="chase"?o=rt.s-rt.length*.5:o=rt.s-zt.u,nM=o,On.zoneWeights(o,hs);let a=0;if(On.nearest(Ve.position.x,Ve.position.z,Wr),Wr.d<4.6&&Math.abs(Ve.position.y-Wr.y)<9){let g=On.tunnelInfo(Wr.s);g&&(a=g.m)}ot.enclosure=rn(ot.enclosure,a,7,n||.016);let c=zt.mode==="chase"&&ot.state==="play"?rt.cars[2].pos:Ve.position;Is.update(n,Ve,hs,ot.enclosure,c,ri);let l=(fa.viewChunks-.35)*_e;si.fog.far>l&&(si.fog.far=l,si.fog.near=Math.min(si.fog.near,l*.3)),us.updateEnvironment(Is.time,Is.state,Is.state.sunDir),us.update(Ve.position,ot.state==="play"?4.5:8),rt.lightAuto=Is.state.lamp>.34||ot.enclosure>.35?1:0;let h=ot.state==="play"&&zt.inside?1:0;ot.interior=rn(ot.interior,h,6,n||.016),rt.setInterior(ot.interior*(.62+.38*ot.enclosure));let u=Mm(),f=ot.state!=="play"||zt.inside&&zt.carIndex<=1||zt.mode==="chase"||zt.mode==="outside",d=ot.state==="play"&&zt.inside&&zt.carIndex===3;rt.updateVisuals(n,ot.time,{music:ae&&ae.on&&ae.mood!==4,accent:dn[u].accent,cabNear:f,mapNear:d});let m=null;if(ot.state==="play"){let g=ci.update(n,ot.time,zt);for(let p of g)ae.star(p.n),p.n===1||p.n%10===0||p.n===ci.total?Wt.toast("\u2605 "+p.n+" / "+ci.total,p.n===ci.total?"Every star found \u2014 you\u2019re a legend!":"Golden stars hide all along the line"):Ti("stars").animate([{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:260,easing:"ease-out"});m=fh.update(n,ot.time,zt,hs,e.hit("KeyE")&&!zt.prompt),uM()}else fh.update(n,ot.time,{x:99,u:99,inside:!1,mode:"walk",yaw:0,seat:null},hs,!1),rt.events.length=0;let x=(ot.state==="play"&&zt.mode==="chase",1);if(dh.update(ot.time,Ve.position,hs,ot.px,x*(1-.9*ot.enclosure)),ae.on&&ot.state==="play"){let g=rt.cars[0],p=Ve.position.distanceTo(g.pos);if(rt.chuffs!==qr){let b=Math.min(3,rt.chuffs-qr);qr=rt.chuffs,b>0&&Math.abs(rt.v)+rt.throttle>.1&&ae.chuff(Ot((.35+.65*(.4+.6*rt.throttle))/(1+p/45),.1,1))}if(r>0&&Math.abs(rt.v)>1){let b=Math.min(3,r);for(let S=0;S<b;S++)ae.clack(Ot(Math.abs(rt.v)/24,.2,1)*(zt.inside?1:.6))}zt.footstep&&ae.step(zt.mode==="outside"?"stone":"wood",1);let y=rt.cars[4],v=zt.inside&&zt.carIndex===4&&zt.u-(y.u0+y.L/2)>4.9;ae.update(n,{speed:rt.v,throttle:rt.throttle,brake:rt.brake,squeal:rt.squeal,inside:zt.inside&&!v,enclosure:ot.enclosure,playerU:p,weights:hs,deck:v})}if(qr=rt.chuffs,ph=rt.dist,ot.state==="play"){u!==Wt.lastBanner&&hs[u]>.55&&Wt.banner(u);let g=On.nextStation(rt.s),p=On.delta(rt.s,g.station.stopS),y=fM(),v=Math.abs(y)<40&&Math.abs(rt.v)<.5;zt.driving&&g.dist<380&&Tf!==g.station.index&&rt.v>4&&!rt.auto&&(Tf=g.station.index,Wt.hint("st"+g.station.index,`${g.station.name} Station ahead \xB7 ease off and brake gently with <kbd>X</kbd> \xB7 stop at the marker on the platform`));let b={v:rt.v,throttle:rt.throttle,brake:rt.brake,lamp:rt.headlight.intensity>30,auto:rt.auto,dir:rt.dir,bell:rt.bell,prompt:zt.prompt,next:g,dwell:rt.dwell,atStation:v,stars:ci.count,starsTotal:ci.total,crosshair:zt.mode!=="chase"&&(je.locked||je.dragging),zoom:zt.zoomAmt||0,sHead:rt.s,time:ot.time,trainLength:rt.length,bubble:null};m&&(Ei.copy(m.pos).project(Ve),Ei.z<1&&Ei.z>-1&&Math.abs(Ei.x)<1.2&&Math.abs(Ei.y)<1.2&&(b.bubble={name:m.name,text:m.text,x:(Ei.x*.5+.5)*innerWidth,y:(-Ei.y*.5+.5)*innerHeight})),Wt.update(n,b)}}function Mm(){let n=0,t=0;for(let e=0;e<8;e++)hs[e]>t&&(t=hs[e],n=e);return n}function fM(){let n=1e9;for(let t of On.stations){let e=On.delta(rt.s,t.stopS);Math.abs(e)<Math.abs(n)&&(n=e)}return n}var nr=[],Ef=0,ir=0,Xr=0,ua=12;function Sm(n){requestAnimationFrame(Sm);let t=(n-ma)/1e3;ma=n,t>0||(t=.016);let e=t;t=Math.min(t,.05),ot.fps=Jt(ot.fps,1/Math.max(e,.001),.06),ot.state==="play"||ot.state==="title"?yh(t):ot.state==="pause"&&_h(0),je.endFrame(),ot.state==="play"&&ot.autoQuality&&dM(e),ri.render(si,Ve)}function dM(n){if(n>.5||(Ef+=n,ua-=n,nr.push(n),nr.length>90&&nr.shift(),Ef<1))return;Ef=0;let t=nr.reduce((e,i)=>e+i,0)/nr.length;t>1/31?(ir+=1,Xr=0):t<1/52?(Xr+=1,ir=Math.max(0,ir-1)):(ir=Math.max(0,ir-1),Xr=Math.max(0,Xr-.5)),ir>=3&&ot.level>0&&ua<=0?(pa(ot.level-1),ir=0,ua=8,nr.length=0):Xr>=12&&ot.level<2&&ua<=0&&(pa(ot.level+1),Xr=0,ua=20,nr.length=0)}window.__game={get state(){return ot.state},G:ot,params:ch,get three(){return{renderer:ri,scene:si,camera:Ve}},get sys(){return{track:On,field:hh,sky:Is,world:us,train:rt,player:zt,stars:ci,passengers:fh,particles:dh,audio:ae,ui:Wt,input:je}},start:(n="drive",t=0)=>gh(n,t,!0),warp:n=>uh(n),advance(n,t=1/30){let e=0;for(;e<n;)yh(t),je.endFrame(),e+=t},key(n,t=!0){t?je.press(n):je.release(n)},tap(n){je.tap(n)},render(){return ri.render(si,Ve),ri.info.render},info(){return{state:ot.state,mode:zt.mode,s:rt.s,v:rt.v,throttle:rt.throttle,brake:rt.brake,auto:rt.auto,u:zt.u,x:zt.x,car:zt.carIndex,prompt:zt.prompt&&zt.prompt.text,stars:ci.count,zone:Mm(),enclosure:ot.enclosure,fps:ot.fps,level:ot.level,chunks:us.chunks.size,calls:ri.info.render.calls,tris:ri.info.render.triangles}}};iM().catch(n=>{console.error(n),bm("Something derailed: "+(n&&n.message?n.message:n))});})();
