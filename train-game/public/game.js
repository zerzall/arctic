(()=>{var l0=0,Uu=1,c0=2;var lr=1,h0=2,$r=3,Us=0,Hn=1,On=2,cr=0,jr=1,aa=2,zu=3,Ou=4,u0=5;var hr=100,f0=101,d0=102,p0=103,m0=104,g0=200,x0=201,y0=202,v0=203,Bu=204,ku=205,_0=206,b0=207,M0=208,S0=209,w0=210,E0=211,T0=212,A0=213,R0=214,xl=0,yl=1,vl=2,Br=3,_l=4,bl=5,Ml=6,Sl=7,nc=0,C0=1,P0=2,qi=0,Hu=1,Gu=2,Vu=3,la=4,Wu=5,Xu=6,qu=7;var Yu=300,ur=301,Qr=302,ic=303,sc=304,kr=1e3,Vi=1001,wl=1002,zn=1003,I0=1004;var ca=1005;var xn=1006,rc=1007;var Oi=1008;var jn=1009,Zu=1010,Ku=1011,to=1012,oc=1013,Bi=1014,Ai=1015,di=1016,ac=1017,lc=1018,fr=1020,Ju=35902,$u=35899,ju=1021,Qu=1022,bi=1023,ds=1026,xs=1027,cc=1028,hc=1029,zs=1030,uc=1031;var fc=1033,ha=33776,ua=33777,fa=33778,da=33779,dc=35840,pc=35841,mc=35842,gc=35843,xc=36196,yc=37492,vc=37496,_c=37488,bc=37489,pa=37490,Mc=37491,Sc=37808,wc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Lc=37817,Dc=37818,Nc=37819,Fc=37820,Uc=37821,zc=36492,Oc=36494,Bc=36495,kc=36283,Hc=36284,ma=36285,Gc=36286;var No=2300,El=2301,ml=2302,Su=2303,wu=2400,Eu=2401,Tu=2402;var L0=3200;var Vc=0,D0=1,ki="",Rn="srgb",Fo="srgb-linear",Uo="linear",Ye="srgb";var gl=7680;var N0=519,F0=512,U0=513,z0=514,tf=515,O0=516,B0=517,ef=518,nf=519,k0=35044,ga=35048;var sf="300 es",Ei=2e3,Hr=2001;function Ug(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function H0(){let n=zo("canvas");return n.style.display="block",n}var wd={},Gr=null;function rf(...n){let t="THREE."+n.shift();Gr?Gr("log",t,...n):console.log(t,...n)}function G0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function re(...n){n=G0(n);let t="THREE."+n.shift();if(Gr)Gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=G0(n);let t="THREE."+n.shift();if(Gr)Gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Co(...n){let t=n.join(" ");t in wd||(wd[t]=!0,re(...n))}function V0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var W0={[xl]:xl,[vl]:Ml,[_l]:_l,[Br]:bl,[yl]:yl,[Ml]:vl,[Sl]:Sl,[bl]:Br},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ed=1234567,Po=Math.PI/180,tr=180/Math.PI;function dr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function of(n,t){return(n%t+t)%t}function Og(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Bg(n,t,e){return n!==t?(e-n)/(t-n):0}function Io(n,t,e){return(1-e)*n+e*t}function kg(n,t,e,i){return Io(n,t,1-Math.exp(-e*i))}function Hg(n,t=1){return t-Math.abs(of(n,t*2)-t)}function Gg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Vg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Wg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Xg(n,t){return n+Math.random()*(t-n)}function qg(n){return n*(.5-Math.random())}function Yg(n){n!==void 0&&(Ed=n);let t=Ed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zg(n){return n*Po}function Kg(n){return n*tr}function Jg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $g(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function af(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jg(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function X0(n,t){if(t.constructor===Float32Array)return n;let e=lf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function q0(n,t){if(t.constructor===Float32Array)return n;let e=lf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var cf={DEG2RAD:Po,RAD2DEG:tr,generateUUID:dr,clamp:Ce,euclideanModulo:of,mapLinear:Og,inverseLerp:Bg,lerp:Io,damp:kg,pingpong:Hg,smoothstep:Gg,smootherstep:Vg,randInt:Wg,randFloat:Xg,randFloatSpread:qg,seededRandom:Yg,degToRad:Zg,radToDeg:Kg,isPowerOfTwo:Jg,ceilPowerOfTwo:$g,floorPowerOfTwo:af,setQuaternionFromProperEuler:jg,normalize:q0,denormalize:X0},mf=class mf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mf.prototype.isVector2=!0;var pt=mf,on=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,a=Math.sin(a*y)/b,l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+f*a,c=c*m+d*a,h=h*m+p*a,u=u*m+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gf=class gf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qh.copy(this).projectOnVector(t),this.sub(Qh)}reflect(t){return this.sub(Qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gf.prototype.isVector3=!0;var L=gf,Qh=new L,Td=new on,xf=class xf{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],b=s[4],_=s[7],S=s[2],w=s[5],v=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*g+a*b+l*w,r[6]=o*m+a*_+l*v,r[1]=c*x+h*y+u*S,r[4]=c*g+h*b+u*w,r[7]=c*m+h*_+u*v,r[2]=f*x+d*y+p*S,r[5]=f*g+d*b+p*w,r[8]=f*m+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tu.makeScale(t,e)),this}rotate(t){return Co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tu.makeRotation(-t)),this}translate(t,e){return Co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xf.prototype.isMatrix3=!0;var fe=xf,tu=new fe,Ad=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let n={enabled:!0,workingColorSpace:Fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Fo]:{primaries:t,whitePoint:i,transfer:Uo,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:Ye,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var Ue=Qg();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wr===void 0&&(wr=zo("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tx=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(eu(s[o].image)):r.push(eu(s[o]))}else r=eu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function eu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var ex=0,nu=new L,oi=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vi,s=Vi,r=xn,o=Oi,a=bi,l=jn,c=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=dr(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=Yu;oi.DEFAULT_ANISOTROPY=1;var yf=class yf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(d+1)/2,S=(m+1)/2,w=(h+f)/4,v=(u+x)/4,M=(p+g)/4;return b>_&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=v/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=M/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=v/r,s=M/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yf.prototype.isVector4=!0;var en=yf,Al=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new oi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Al{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oo=class extends oi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends oi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ec=class ec{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ec().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),o=1/Er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nx,t,ix)}lookAt(t,e,i){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Es.crossVectors(i,gi),Es.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Es.crossVectors(i,gi)),Es.normalize(),Ga.crossVectors(gi,Es),s[0]=Es.x,s[4]=Ga.x,s[8]=gi.x,s[1]=Es.y,s[5]=Ga.y,s[9]=gi.y,s[2]=Es.z,s[6]=Ga.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],b=i[7],_=i[11],S=i[15],w=s[0],v=s[4],M=s[8],A=s[12],R=s[1],C=s[5],D=s[9],U=s[13],I=s[2],k=s[6],X=s[10],H=s[14],B=s[3],V=s[7],Z=s[11],Q=s[15];return r[0]=o*w+a*R+l*I+c*B,r[4]=o*v+a*C+l*k+c*V,r[8]=o*M+a*D+l*X+c*Z,r[12]=o*A+a*U+l*H+c*Q,r[1]=h*w+u*R+f*I+d*B,r[5]=h*v+u*C+f*k+d*V,r[9]=h*M+u*D+f*X+d*Z,r[13]=h*A+u*U+f*H+d*Q,r[2]=p*w+x*R+g*I+m*B,r[6]=p*v+x*C+g*k+m*V,r[10]=p*M+x*D+g*X+m*Z,r[14]=p*A+x*U+g*H+m*Q,r[3]=y*w+b*R+_*I+S*B,r[7]=y*v+b*C+_*k+S*V,r[11]=y*M+b*D+_*X+S*Z,r[15]=y*A+b*U+_*H+S*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*d-c*f,b=a*d-c*u,_=a*f-l*u,S=o*d-c*h,w=o*f-l*h,v=o*u-a*h;return e*(x*y-g*b+m*_)-i*(p*y-g*S+m*w)+s*(p*b-x*S+m*v)-r*(p*_-x*w+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*a-i*o,b=e*l-s*o,_=e*c-r*o,S=i*l-s*a,w=i*c-r*a,v=s*c-r*l,M=h*x-u*p,A=h*g-f*p,R=h*m-d*p,C=u*g-f*x,D=u*m-d*x,U=f*m-d*g,I=y*U-b*D+_*C+S*R-w*A+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return t[0]=(a*U-l*D+c*C)*k,t[1]=(s*D-i*U-r*C)*k,t[2]=(x*v-g*w+m*S)*k,t[3]=(f*w-u*v-d*S)*k,t[4]=(l*R-o*U-c*A)*k,t[5]=(e*U-s*R+r*A)*k,t[6]=(g*_-p*v-m*b)*k,t[7]=(h*v-f*_+d*b)*k,t[8]=(o*D-a*R+c*M)*k,t[9]=(i*R-e*D-r*M)*k,t[10]=(p*w-x*_+m*y)*k,t[11]=(u*_-h*w-d*y)*k,t[12]=(a*A-o*C-l*M)*k,t[13]=(e*C-i*A+s*M)*k,t[14]=(x*b-p*S-g*y)*k,t[15]=(h*S-u*b+f*y)*k,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=l*c,b=l*h,_=l*u,S=i.x,w=i.y,v=i.z;return s[0]=(1-(x+m))*S,s[1]=(d+_)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+b)*v,s[9]=(g-y)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Er.set(s[0],s[1],s[2]).length(),a=Er.set(s[4],s[5],s[6]).length(),l=Er.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let c=1/o,h=1/a,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Ei,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ei)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ei,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ei)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Hr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ec.prototype.isMatrix4=!0;var ee=ec,Er=new L,Ni=new ee,nx=new L(0,0,0),ix=new L(1,1,1),Es=new L,Ga=new L,gi=new L,Cd=new ee,Pd=new on,ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sx=0,Id=new L,Tr=new on,as=new ee,Va=new L,bo=new L,rx=new L,ox=new on,Ld=new L(1,0,0),Dd=new L(0,1,0),Nd=new L(0,0,1),Fd={type:"added"},ax={type:"removed"},Ar={type:"childadded",child:null},iu={type:"childremoved",child:null},yn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new ai,i=new on,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new fe}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Va.copy(t):Va.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(bo,Va,this.up):as.lookAt(Va,bo,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(as),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ax),iu.child=t,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,rx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new L(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ze=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function su(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var st=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ue.workingColorSpace){if(t=of(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=Y0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Ue.workingToColorSpace(Zn.copy(this),t),Math.round(Ce(Zn.r*255,0,255))*65536+Math.round(Ce(Zn.g*255,0,255))*256+Math.round(Ce(Zn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(Zn.copy(this),e);let i=Zn.r,s=Zn.g,r=Zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(Zn.copy(this),e),t.r=Zn.r,t.g=Zn.g,t.b=Zn.b,t}getStyle(t=Rn){Ue.workingToColorSpace(Zn.copy(this),t);let e=Zn.r,i=Zn.g,s=Zn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ts),this.setHSL(Ts.h+t,Ts.s+e,Ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ts),t.getHSL(Wa);let i=Io(Ts.h,Wa.h,e),s=Io(Ts.s,Wa.s,e),r=Io(Ts.l,Wa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new st;st.NAMES=Y0;var ko=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new st(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},er=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new L,ls=new L,ru=new L,cs=new L,Rr=new L,Cr=new L,Ud=new L,ou=new L,au=new L,lu=new L,cu=new en,hu=new en,uu=new en,Ps=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),ls.subVectors(i,e),ru.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(ls),l=Fi.dot(ru),c=ls.dot(ls),h=ls.dot(ru),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,i),uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),ls.subVectors(t,e),Fi.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Fi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,i),Cr.subVectors(r,i),ou.subVectors(t,i);let l=Rr.dot(ou),c=Cr.dot(ou);if(l<=0&&c<=0)return e.copy(i);au.subVectors(t,s);let h=Rr.dot(au),u=Cr.dot(au);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Rr,o);lu.subVectors(t,r);let d=Rr.dot(lu),p=Cr.dot(lu);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Cr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Ud.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Ud,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mo),qa.subVectors(this.max,Mo),Pr.subVectors(t.a,Mo),Ir.subVectors(t.b,Mo),Lr.subVectors(t.c,Mo),As.subVectors(Ir,Pr),Rs.subVectors(Lr,Ir),Ks.subVectors(Pr,Lr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-Ks.z,Ks.y,As.z,0,-As.x,Rs.z,0,-Rs.x,Ks.z,0,-Ks.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-Ks.y,Ks.x,0];return!fu(e,Pr,Ir,Lr,qa)||(e=[1,0,0,0,1,0,0,0,1],!fu(e,Pr,Ir,Lr,qa))?!1:(Ya.crossVectors(As,Rs),e=[Ya.x,Ya.y,Ya.z],fu(e,Pr,Ir,Lr,qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new L,new L,new L,new L,new L,new L,new L,new L],Ui=new L,Xa=new Ti,Pr=new L,Ir=new L,Lr=new L,As=new L,Rs=new L,Ks=new L,Mo=new L,qa=new L,Ya=new L,Js=new L;function fu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Js.fromArray(n,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=i.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Sn=new L,Za=new pt,cx=0,ye=class extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=k0,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?lf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix3(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):X0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):q0(t,this.array)}};var Ho=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Go=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var We=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},hx=new Ti,So=new L,du=new L,yi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(du)),this.expandByPoint(So.copy(t.center).sub(du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ux=0,wi=new ee,pu=new yn,Dr=new L,xi=new Ti,wo=new Ti,Un=new L,Ge=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ug(t)?Go:Ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wi.makeRotationFromQuaternion(t),this.applyMatrix4(wi),this}rotateX(t){return wi.makeRotationX(t),this.applyMatrix4(wi),this}rotateY(t){return wi.makeRotationY(t),this.applyMatrix4(wi),this}rotateZ(t){return wi.makeRotationZ(t),this.applyMatrix4(wi),this}translate(t,e,i){return wi.makeTranslation(t,e,i),this.applyMatrix4(wi),this}scale(t,e,i){return wi.makeScale(t,e,i),this.applyMatrix4(wi),this}lookAt(t){return pu.lookAt(t),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(xi.min,wo.min),xi.expandByPoint(Un),Un.addVectors(xi.max,wo.max),xi.expandByPoint(Un)):(xi.expandByPoint(wo.min),xi.expandByPoint(wo.max))}xi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Un));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Un.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(t,c),Un.add(Dr)),s=Math.max(s,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new L,l[A]=new L;let h=new L,u=new L,f=new L,d=new pt,p=new pt,x=new pt,g=new L,m=new L;function y(A,R,C){c[A]=c[R]=c[C]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(D),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),a[A].add(g),a[R].add(g),a[C].add(g),l[A].add(m),l[R].add(m),l[C].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,R=b.length;A<R;++A){let C=b[A],D=C.start,U=C.count;for(let I=D,k=D+U;I<k;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new L,S=new L,w=new L,v=new L;function M(A){w.fromBufferAttribute(s,A),v.copy(w);let R=a[A];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),S.crossVectors(v,R);let D=S.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,D)}for(let A=0,R=i.count;A<R;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ye(f,h,u)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mu=new L,fx=new L,dx=new fe,zi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mu.subVectors(i,e).cross(fx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dx.getNormalMatrix(t),s=this.coplanarPoint(mu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},px=0,Xi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=jr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=ku,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new st().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var us=new L,gu=new L,Ka=new L,Ja=new L,Xr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){gu.copy(t).add(e).multiplyScalar(.5),Ka.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(gu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ka),a=Ja.dot(this.direction),l=-Ja.dot(Ka),c=Ja.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gu).addScaledVector(Ka,f),d}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let i=us.dot(this.direction),s=us.dot(us)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=i.x-o.x,y=i.y-o.y,b=i.z-o.z,_=Math.abs(l),S=Math.abs(c),w=Math.abs(h),v,M,A,R,C,D,U,I,k,X,H,B;if(_>=S&&_>=w?(A=l,D=u,k=p,B=m,l>=0?(v=c,M=h,R=f,C=d,U=x,I=g,X=y,H=b):(v=h,M=c,R=d,C=f,U=g,I=x,X=b,H=y)):S>=w?(A=c,D=f,k=x,B=y,c>=0?(v=h,M=l,R=d,C=u,U=g,I=p,X=b,H=m):(v=l,M=h,R=u,C=d,U=p,I=g,X=m,H=b)):(A=h,D=d,k=g,B=b,h>=0?(v=l,M=c,R=u,C=f,U=p,I=x,X=m,H=y):(v=c,M=l,R=f,C=u,U=x,I=p,X=y,H=m)),A===0)return null;let V=v/A,Z=M/A,Q=1/A,_t=R-V*D,Mt=C-Z*D,tt=U-V*k,yt=I-Z*k,kt=X-V*B,Ht=H-Z*B,Tt=kt*yt-Ht*tt,Jt=_t*Ht-Mt*kt,He=tt*Mt-yt*_t;if(s){if(Tt<0||Jt<0||He<0)return null}else if((Tt<0||Jt<0||He<0)&&(Tt>0||Jt>0||He>0))return null;let $t=Tt+Jt+He;if($t===0)return null;let be=Q*(Tt*D+Jt*k+He*B);return($t>0?be<0:be>0)?null:this.at(be/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new ee,$s=new Xr,$a=new yi,Od=new L,ja=new L,Qa=new L,tl=new L,xu=new L,el=new L,Bd=new L,nl=new L,de=class extends yn{constructor(t=new Ge,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){el.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(xu.fromBufferAttribute(u,t),o?el.addScaledVector(xu,h):el.addScaledVector(xu.sub(e),h))}e.add(el)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),$s.copy(t.ray).recast(t.near),!($a.containsPoint($s.origin)===!1&&($s.intersectSphere($a,Od)===null||$s.origin.distanceToSquared(Od)>(t.far-t.near)**2))&&(zd.copy(r).invert(),$s.copy(t.ray).applyMatrix4(zd),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let w=a.getX(_),v=a.getX(_+1),M=a.getX(_+2);s=il(this,m,t,i,c,h,u,w,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=a.getX(g),b=a.getX(g+1),_=a.getX(g+2);s=il(this,o,t,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let w=_,v=_+1,M=_+2;s=il(this,m,t,i,c,h,u,w,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let y=g,b=g+1,_=g+2;s=il(this,o,t,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mx(n,t,e,i,s,r,o,a){let l;if(t.side===Hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Us,a),l===null)return null;nl.copy(a),nl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nl);return c<e.near||c>e.far?null:{distance:c,point:nl.clone(),object:n}}function il(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ja),n.getVertexPosition(l,Qa),n.getVertexPosition(c,tl);let h=mx(n,t,e,i,ja,Qa,tl,Bd);if(h){let u=new L;Ps.getBarycoord(Bd,ja,Qa,tl,u),s&&(h.uv=Ps.getInterpolatedAttribute(s,a,l,c,u,new pt)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,a,l,c,u,new pt)),o&&(h.normal=Ps.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};Ps.getNormal(ja,Qa,tl,f.normal),h.face=f,h.barycoord=u}return h}var nr=class extends oi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=zn,h=zn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new ee,kd=new ee,sl=[],Hd=new Ti,gx=new ee,Eo=new de,To=new yi,fi=class extends de{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),Hd.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),To.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Eo.geometry=this.geometry,Eo.material=this.material,Eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),kd.multiplyMatrices(i,Nr),Eo.matrixWorld=kd,Eo.raycast(t,sl);for(let o=0,a=sl.length;o<a;o++){let l=sl[o];l.instanceId=r,l.object=this,e.push(l)}sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new nr(new Float32Array(s*this.count),s,this.count,cc,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new yi,xx=new pt(.5,.5),rl=new L,Is=class{constructor(t=new zi,e=new zi,i=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,m-p,S-y).normalize(),s[1].setComponents(c+o,d+h,m+p,S+y).normalize(),s[2].setComponents(c+a,d+u,m+x,S+b).normalize(),s[3].setComponents(c-a,d-u,m-x,S-b).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,m-g,S-_).normalize();else if(s[4].setComponents(c-l,d-f,m-g,S-_).normalize(),e===Ei)s[5].setComponents(c+l,d+f,m+g,S+_).normalize();else if(e===Hr)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=xx.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(rl.x=s.normal.x>0?t.max.x:t.min.x,rl.y=s.normal.y>0?t.max.y:t.min.y,rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new ee,Cl=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Is),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var qr=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pl=new L,Il=new L,Vd=new ee,Ao=new Xr,ol=new yi,yu=new L,Wd=new L,Ll=class extends yn{constructor(t=new Ge,e=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pl.fromBufferAttribute(e,s-1),Il.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pl.distanceTo(Il);t.setAttribute("lineDistance",new We(i,1))}else re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(s),ol.radius+=r,t.ray.intersectsSphere(ol)===!1)return;Vd.copy(s).invert(),Ao.copy(t.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),y=h.getX(x+1),b=al(this,t,Ao,l,m,y,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=al(this,t,Ao,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=al(this,t,Ao,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=al(this,t,Ao,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function al(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Pl.fromBufferAttribute(a,s),Il.fromBufferAttribute(a,r),e.distanceSqToSegment(Pl,Il,yu,Wd)>i)return;yu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yu);if(!(c<t.near||c>t.far))return{distance:c,point:Wd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Xd=new L,qd=new L,Vo=class extends Ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new We(i,1))}else re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Dl=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yd=new ee,Au=new Xr,ll=new yi,cl=new L,ir=class extends yn{constructor(t=new Ge,e=new Dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,t.ray.intersectsSphere(ll)===!1)return;Yd.copy(s).invert(),Au.copy(t.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);cl.fromBufferAttribute(u,g),Zd(cl,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)cl.fromBufferAttribute(u,p),Zd(cl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zd(n,t,e,i,s,r,o){let a=Au.distanceSqToPoint(n);if(a<e){let l=new L;Au.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wo=class extends oi{constructor(t=[],e=ur,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sr=class extends oi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ms=class extends oi{constructor(t,e,i=Bi,s,r,o,a=zn,l=zn,c,h=ds,u=1){if(h!==ds&&h!==xs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xo=class extends ms{constructor(t,e=Bi,i=ur,s,r,o=zn,a=zn,l,c=ds){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qo=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class n extends Ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(x,g,m,y,b,_,S,w,v,M,A){let R=_/v,C=S/M,D=_/2,U=S/2,I=w/2,k=v+1,X=M+1,H=0,B=0,V=new L;for(let Z=0;Z<X;Z++){let Q=Z*C-U;for(let _t=0;_t<k;_t++){let Mt=_t*R-D;V[x]=Mt*y,V[g]=Q*b,V[m]=I,c.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=w>0?1:-1,h.push(V.x,V.y,V.z),u.push(_t/v),u.push(1-Z/M),H+=1}}for(let Z=0;Z<M;Z++)for(let Q=0;Q<v;Q++){let _t=f+Q+k*Z,Mt=f+Q+k*(Z+1),tt=f+(Q+1)+k*(Z+1),yt=f+(Q+1)+k*Z;l.push(_t,Mt,yt),l.push(Mt,tt,yt),B+=6}a.addGroup(d,B,A),d+=B,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yo=class n extends Ge{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class n extends Ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function y(){let _=new L,S=new L,w=0,v=(e-t)/i;for(let M=0;M<=r;M++){let A=[],R=M/r,C=R*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,I=U*l+a,k=Math.sin(I),X=Math.cos(I);S.x=C*k,S.y=-R*i+g,S.z=C*X,u.push(S.x,S.y,S.z),_.set(k,v,X).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-R),A.push(p++)}x.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let R=x[A][M],C=x[A+1][M],D=x[A+1][M+1],U=x[A][M+1];(t>0||A!==0)&&(h.push(R,C,U),w+=3),(e>0||A!==r-1)&&(h.push(C,D,U),w+=3)}c.addGroup(m,w,0),m+=w}function b(_){let S=p,w=new pt,v=new L,M=0,A=_===!0?t:e,R=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;let C=p;for(let D=0;D<=s;D++){let I=D/s*l+a,k=Math.cos(I),X=Math.sin(I);v.x=A*X,v.y=g*R,v.z=A*k,u.push(v.x,v.y,v.z),f.push(0,R,0),w.x=k*.5+.5,w.y=X*.5*R+.5,d.push(w.x,w.y),p++}for(let D=0;D<s;D++){let U=S+D,I=C+D;_===!0?h.push(I,I+1,U):h.push(I+1,I,U),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ve=class n extends _e{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nl=class n extends Ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new L,_=new L,S=new L;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],_),d(e[w+2],S),l(b,_,S,y)}function l(y,b,_,S){let w=S+1,v=[];for(let M=0;M<=w;M++){v[M]=[];let A=y.clone().lerp(_,M/w),R=b.clone().lerp(_,M/w),C=w-M;for(let D=0;D<=C;D++)D===0&&M===w?v[M][D]=A:v[M][D]=A.clone().lerp(R,D/C)}for(let M=0;M<w;M++)for(let A=0;A<2*(w-M)-1;A++){let R=Math.floor(A/2);A%2===0?(f(v[M][R+1]),f(v[M+1][R]),f(v[M][R])):(f(v[M][R+1]),f(v[M+1][R+1]),f(v[M+1][R]))}}function c(y){let b=new L;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new L;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;o.push(_,1-S)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],_=o[y+2],S=o[y+4],w=Math.max(b,_,S),v=Math.min(b,_,S);w>.9&&v<.1&&(b<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){let y=new L,b=new L,_=new L,S=new L,w=new pt,v=new pt,M=new pt;for(let A=0,R=0;A<r.length;A+=9,R+=6){y.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),w.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),S.copy(y).add(b).add(_).divideScalar(3);let C=g(S);x(w,R+0,y,C),x(v,R+2,b,C),x(M,R+4,_,C)}}function x(y,b,_,S){S<0&&y.x===1&&(o[b]=y.x-1),_.x===0&&_.z===0&&(o[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],o=[],a=new L,l=new ee;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends vi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fl=class extends Yr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Kd=new L,Jd=new L,vu=new hf,_u=new hf,bu=new hf,Ul=class extends vi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jd.subVectors(s[0],s[1]).add(s[0]),c=Jd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),vu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),_u.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),bu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),_u.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),bu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(vu.calc(l),_u.calc(l),bu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $d(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function yx(n,t){let e=1-n;return e*e*t}function vx(n,t){return 2*(1-n)*n*t}function _x(n,t){return n*n*t}function Lo(n,t,e,i){return yx(n,t)+vx(n,e)+_x(n,i)}function bx(n,t){let e=1-n;return e*e*e*t}function Mx(n,t){let e=1-n;return 3*e*e*n*t}function Sx(n,t){return 3*(1-n)*n*n*t}function wx(n,t){return n*n*n*t}function Do(n,t,e,i,s){return bx(n,t)+Mx(n,e)+Sx(n,i)+wx(n,s)}var Zo=class extends vi{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends vi{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y),Do(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends vi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends vi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends vi{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends vi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y),Lo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($d(a,l.x,c.x,h.x,u.x),$d(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Ru=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Ul,CubicBezierCurve:Zo,CubicBezierCurve3:zl,EllipseCurve:Yr,LineCurve:Ko,LineCurve3:Ol,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:Bl,SplineCurve:$o}),kl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ru[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ru[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rr=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ko(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Jo(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Zo(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new $o(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Yr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gs=class extends rr{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new rr().fromJSON(s))}return this}};function Ex(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Z0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Px(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return jo(r,o,e,a,l,c,0),o}function Z0(n,t,e,i,s){let r;if(s===Hx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=jd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=jd(o/i|0,n[o],n[o+1],r);return r&&Zr(r,r.next)&&(ta(r),r=r.next),r}function or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Zr(e,e.next)||un(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function jo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Fx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ax(n,i,s,r):Tx(n)){t.push(l.i,n.i,c.i),ta(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Rx(or(n),t),jo(n,t,e,i,s,r,2)):o===2&&Cx(n,t,e,i,s,r):jo(or(n),t,e,i,s,r,1);break}}}function Tx(n){let t=n.prev,e=n,i=n.next;if(un(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ro(s,a,r,l,o,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ax(n,t,e,i){let s=n.prev,r=n,o=n.next;if(un(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=Cu(d,p,t,e,i),y=Cu(x,g,t,e,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=m&&_&&_.z<=y;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ro(a,h,l,u,c,f,b.x,b.y)&&un(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ro(a,h,l,u,c,f,_.x,_.y)&&un(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Ro(a,h,l,u,c,f,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ro(a,h,l,u,c,f,_.x,_.y)&&un(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Zr(i,s)&&J0(i,e,e.next,s)&&Qo(i,s)&&Qo(s,i)&&(t.push(i.i,e.i,s.i),ta(e),ta(e.next),e=n=s),e=e.next}while(e!==n);return or(e)}function Cx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ox(o,a)){let l=$0(o,a);o=or(o,o.next),l=or(l,l.next),jo(o,t,e,i,s,r,0),jo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Px(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Z0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(zx(c))}s.sort(Ix);for(let r=0;r<s.length;r++)e=Lx(s[r],e);return e}function Ix(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Lx(n,t){let e=Dx(n,t);if(!e)return t;let i=$0(e,n);return or(i,i.next),or(e,e.next)}function Dx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Zr(n,e))return e;do{if(Zr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&K0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Qo(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Nx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Nx(n,t){return un(n.prev,n,t.prev)<0&&un(t.next,n,n.next)<0}function Fx(n,t,e,i){let s=n;do s.z===0&&(s.z=Cu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ux(s)}function Ux(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Cu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function zx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function K0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ro(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&K0(n,t,e,i,s,r,o,a)}function Ox(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bx(n,t)&&(Qo(n,t)&&Qo(t,n)&&kx(n,t)&&(un(n.prev,n,t.prev)||un(n,t.prev,t))||Zr(n,t)&&un(n.prev,n,n.next)>0&&un(t.prev,t,t.next)>0)}function un(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Zr(n,t){return n.x===t.x&&n.y===t.y}function J0(n,t,e,i){let s=ul(un(n,t,e)),r=ul(un(n,t,i)),o=ul(un(e,i,n)),a=ul(un(e,i,t));return!!(s!==r&&o!==a||s===0&&hl(n,e,t)||r===0&&hl(n,i,t)||o===0&&hl(e,n,i)||a===0&&hl(e,t,i))}function hl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ul(n){return n>0?1:n<0?-1:0}function Bx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&J0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Qo(n,t){return un(n.prev,n,n.next)<0?un(n,t,n.next)>=0&&un(n,n.prev,t)>=0:un(n,t,n.prev)<0||un(n,n.next,t)<0}function kx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $0(n,t){let e=Pu(n.i,n.x,n.y),i=Pu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jd(n,t,e,i){let s=Pu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ta(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Iu=class{static triangulate(t,e,i=2){return Ex(t,e,i)}},Qs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qd(t),t0(i,t);let o=t.length;e.forEach(Qd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,t0(i,e[l]);let a=Iu.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Qd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function t0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ls=class n extends Ge{constructor(t=new gs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Gx,b,_=!1,S,w,v,M;if(m){b=m.getSpacedPoints(h),_=!0,f=!1;let ct=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,ct),w=new L,v=new L,M=new L}f||(g=0,d=0,p=0,x=0);let A=a.extractPoints(c),R=A.shape,C=A.holes;if(!Qs.isClockWise(R)){R=R.reverse();for(let ct=0,gt=C.length;ct<gt;ct++){let mt=C[ct];Qs.isClockWise(mt)&&(C[ct]=mt.reverse())}}function U(ct){let mt=10000000000000001e-36,Ut=ct[0];for(let St=1;St<=ct.length;St++){let ge=St%ct.length,qt=ct[ge],Me=qt.x-Ut.x,Ee=qt.y-Ut.y,De=Me*Me+Ee*Ee,O=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Ut.x),Math.abs(Ut.y)),mn=mt*O*O;if(De<=mn){ct.splice(ge,1),St--;continue}Ut=qt}}U(R),C.forEach(U);let I=C.length,k=R;for(let ct=0;ct<I;ct++){let gt=C[ct];R=R.concat(gt)}function X(ct,gt,mt){return gt||ue("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(gt,mt)}let H=R.length;function B(ct,gt,mt){let Ut,St,ge,qt=ct.x-gt.x,Me=ct.y-gt.y,Ee=mt.x-ct.x,De=mt.y-ct.y,O=qt*qt+Me*Me,mn=qt*De-Me*Ee;if(Math.abs(mn)>Number.EPSILON){let Te=Math.sqrt(O),Ze=Math.sqrt(Ee*Ee+De*De),Pt=gt.x-Me/Te,gn=gt.y+qt/Te,se=mt.x-De/Ze,pe=mt.y+Ee/Ze,P=((se-Pt)*De-(pe-gn)*Ee)/(qt*De-Me*Ee);Ut=Pt+qt*P-ct.x,St=gn+Me*P-ct.y;let E=Ut*Ut+St*St;if(E<=2)return new pt(Ut,St);ge=Math.sqrt(E/2)}else{let Te=!1;qt>Number.EPSILON?Ee>Number.EPSILON&&(Te=!0):qt<-Number.EPSILON?Ee<-Number.EPSILON&&(Te=!0):Math.sign(Me)===Math.sign(De)&&(Te=!0),Te?(Ut=-Me,St=qt,ge=Math.sqrt(O)):(Ut=qt,St=Me,ge=Math.sqrt(O/2))}return new pt(Ut/ge,St/ge)}let V=[];for(let ct=0,gt=k.length,mt=gt-1,Ut=ct+1;ct<gt;ct++,mt++,Ut++)mt===gt&&(mt=0),Ut===gt&&(Ut=0),V[ct]=B(k[ct],k[mt],k[Ut]);let Z=[],Q,_t=V.concat();for(let ct=0,gt=I;ct<gt;ct++){let mt=C[ct];Q=[];for(let Ut=0,St=mt.length,ge=St-1,qt=Ut+1;Ut<St;Ut++,ge++,qt++)ge===St&&(ge=0),qt===St&&(qt=0),Q[Ut]=B(mt[Ut],mt[ge],mt[qt]);Z.push(Q),_t=_t.concat(Q)}let Mt;if(g===0)Mt=Qs.triangulateShape(k,C);else{let ct=[],gt=[];for(let mt=0;mt<g;mt++){let Ut=mt/g,St=d*Math.cos(Ut*Math.PI/2),ge=p*Math.sin(Ut*Math.PI/2)+x;for(let qt=0,Me=k.length;qt<Me;qt++){let Ee=X(k[qt],V[qt],ge);Jt(Ee.x,Ee.y,-St),Ut===0&&ct.push(Ee)}for(let qt=0,Me=I;qt<Me;qt++){let Ee=C[qt];Q=Z[qt];let De=[];for(let O=0,mn=Ee.length;O<mn;O++){let Te=X(Ee[O],Q[O],ge);Jt(Te.x,Te.y,-St),Ut===0&&De.push(Te)}Ut===0&&gt.push(De)}}Mt=Qs.triangulateShape(ct,gt)}let tt=Mt.length,yt=p+x;for(let ct=0;ct<H;ct++){let gt=f?X(R[ct],_t[ct],yt):R[ct];_?(v.copy(S.normals[0]).multiplyScalar(gt.x),w.copy(S.binormals[0]).multiplyScalar(gt.y),M.copy(b[0]).add(v).add(w),Jt(M.x,M.y,M.z)):Jt(gt.x,gt.y,0)}for(let ct=1;ct<=h;ct++)for(let gt=0;gt<H;gt++){let mt=f?X(R[gt],_t[gt],yt):R[gt];_?(v.copy(S.normals[ct]).multiplyScalar(mt.x),w.copy(S.binormals[ct]).multiplyScalar(mt.y),M.copy(b[ct]).add(v).add(w),Jt(M.x,M.y,M.z)):Jt(mt.x,mt.y,u/h*ct)}for(let ct=g-1;ct>=0;ct--){let gt=ct/g,mt=d*Math.cos(gt*Math.PI/2),Ut=p*Math.sin(gt*Math.PI/2)+x;for(let St=0,ge=k.length;St<ge;St++){let qt=X(k[St],V[St],Ut);Jt(qt.x,qt.y,u+mt)}for(let St=0,ge=C.length;St<ge;St++){let qt=C[St];Q=Z[St];for(let Me=0,Ee=qt.length;Me<Ee;Me++){let De=X(qt[Me],Q[Me],Ut);_?Jt(De.x,De.y+b[h-1].y,b[h-1].x+mt):Jt(De.x,De.y,u+mt)}}}kt(),Ht();function kt(){let ct=s.length/3;if(f){let gt=0,mt=H*gt;for(let Ut=0;Ut<tt;Ut++){let St=Mt[Ut];He(St[2]+mt,St[1]+mt,St[0]+mt)}gt=h+g*2,mt=H*gt;for(let Ut=0;Ut<tt;Ut++){let St=Mt[Ut];He(St[0]+mt,St[1]+mt,St[2]+mt)}}else{for(let gt=0;gt<tt;gt++){let mt=Mt[gt];He(mt[2],mt[1],mt[0])}for(let gt=0;gt<tt;gt++){let mt=Mt[gt];He(mt[0]+H*h,mt[1]+H*h,mt[2]+H*h)}}i.addGroup(ct,s.length/3-ct,0)}function Ht(){let ct=s.length/3,gt=0;Tt(k,gt),gt+=k.length;for(let mt=0,Ut=C.length;mt<Ut;mt++){let St=C[mt];Tt(St,gt),gt+=St.length}i.addGroup(ct,s.length/3-ct,1)}function Tt(ct,gt){let mt=ct.length;for(;--mt>=0;){let Ut=mt,St=mt-1;St<0&&(St=ct.length-1);for(let ge=0,qt=h+g*2;ge<qt;ge++){let Me=H*ge,Ee=H*(ge+1),De=gt+Ut+Me,O=gt+St+Me,mn=gt+St+Ee,Te=gt+Ut+Ee;$t(De,O,mn,Te)}}}function Jt(ct,gt,mt){l.push(ct),l.push(gt),l.push(mt)}function He(ct,gt,mt){be(ct),be(gt),be(mt);let Ut=s.length/3,St=y.generateTopUV(i,s,Ut-3,Ut-2,Ut-1);we(St[0]),we(St[1]),we(St[2])}function $t(ct,gt,mt,Ut){be(ct),be(gt),be(Ut),be(gt),be(mt),be(Ut);let St=s.length/3,ge=y.generateSideWallUV(i,s,St-6,St-3,St-2,St-1);we(ge[0]),we(ge[1]),we(ge[3]),we(ge[1]),we(ge[2]),we(ge[3])}function be(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function we(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ru[s.type]().fromJSON(s)),new n(i,t.options)}},Gx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-u),new pt(f,1-p),new pt(x,1-m)]:[new pt(a,1-l),new pt(h,1-u),new pt(d,1-p),new pt(g,1-m)]}};function Vx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Je=class n extends Nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var $n=class n extends Ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*f-o;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-y,0),x.push(0,0,1),g.push(b/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let b=y+c*m,_=y+c*(m+1),S=y+1+c*(m+1),w=y+1+c*m;d.push(b,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var an=class n extends Ge{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],b=m/i,_=o+b*a,S=t*Math.cos(_),w=Math.sqrt(t*t-S*S),v=0;m===0&&o===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let A=M/e,R=s+A*r;u.x=-w*Math.cos(R),u.y=S,u.z=w*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(A+v,1-b),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let b=h[m][y+1],_=h[m][y],S=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&d.push(b,_,w),(m!==i-1||l<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var li=class n extends Ge{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new L,d=new L,p=new L;for(let x=0;x<=i;x++){let g=o+x/i*a;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,b=(s+1)*(x-1)+g,_=(s+1)*x+g;l.push(m,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(e0(s))s.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(e0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Qn(n){let t={};for(let e=0;e<n.length;e++){let i=pr(n[e]);for(let s in i)t[s]=i[s]}return t}function e0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function uf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var Wc={clone:pr,merge:Qn},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=Wx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hl=class extends fn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nn=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gl=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=L0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vl=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ds=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wu,endingEnd:wu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Eu:r=t,a=2*e-i;break;case Tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Eu:o=t,l=2*i-e;break;case Tu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*x+.5*p,_=d*g-d*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[c+S]+b*o[l+S]+_*o[u+S];return r}},Xl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ql=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yl=class extends Ds{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let x=o[c+p],g=o[l+p],m=d*f+p*2,y=u[m],b=u[m+1],_=t*f+p*2,S=h[_],w=h[_+1],v=Zx(i,e,y,S,s);r[p]=j0(v,x,b,w,g)}return r}};function j0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Yx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Zx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=j0(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Yx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fl(t.settings)&&(i.settings={inTangents:Fr(t.settings.inTangents,Array),outTangents:Fr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case No:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Su:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return re("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;fl(this.settings)&&(n0(this.settings.inTangents,t),n0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fl(this.settings)&&(i0(this.settings.inTangents,t),i0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function n0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function i0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=El;var Ns=class extends _i{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=No;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};Zl.prototype.ValueTypeName="color";var Kl=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};Kl.prototype.ValueTypeName="number";var Jl=class extends Ds{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)on.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends _i{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=No;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends _i{constructor(t,e,i,s){super(t,e,i,s)}};$l.prototype.ValueTypeName="vector";var jl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Q0=new jl,Ql=class{constructor(t){this.manager=t!==void 0?t:Q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new st(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},na=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mu=new ee,s0=new L,r0=new L,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;s0.setFromMatrixPosition(t.matrixWorld),e.position.copy(s0),r0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(r0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new L,pl=new on,Gi=new L,sa=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,pl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(dl,pl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cs=new L,o0=new pt,a0=new pt,Kn=class extends sa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,o0,a0),e.subVectors(a0,o0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Po*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lu=class extends ia{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=tr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ra=class extends Kr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ar=class extends sa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Du=class extends ia{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ur=-90,zr=1,Jr=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(Ur,zr,t,e);s.layers=this.layers,this.add(s);let r=new Kn(Ur,zr,t,e);r.layers=this.layers,this.add(r);let o=new Kn(Ur,zr,t,e);o.layers=this.layers,this.add(o);let a=new Kn(Ur,zr,t,e);a.layers=this.layers,this.add(a);let l=new Kn(Ur,zr,t,e);l.layers=this.layers,this.add(l);let c=new Kn(Ur,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},tc=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ff="\\[\\]\\.:\\/",Kx=new RegExp("["+ff+"]","g"),df="[^"+ff+"]",Jx="[^"+ff.replace("\\.","")+"]",$x=/((?:WC+[\/:])*)/.source.replace("WC",df),jx=/(WCOD+)?/.source.replace("WCOD",Jx),Qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),t1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),e1=new RegExp("^"+$x+jx+Qx+t1+"$"),n1=["material","materials","bones","map"],Nu=class{constructor(t,e,i){let s=i||rn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},rn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(t){let e=e1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=Nu;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iS=new Float32Array(1);var vf=class vf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};vf.prototype.isMatrix2=!0;var Fu=vf;function pf(n,t,e,i){let s=i1(i);switch(e){case ju:return n*t;case cc:return n*t/s.components*s.byteLength;case hc:return n*t/s.components*s.byteLength;case zs:return n*t*2/s.components*s.byteLength;case uc:return n*t*2/s.components*s.byteLength;case Qu:return n*t*3/s.components*s.byteLength;case bi:return n*t*4/s.components*s.byteLength;case fc:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pc:case gc:return Math.max(n,16)*Math.max(t,8)/4;case dc:case mc:return Math.max(n,8)*Math.max(t,8)/2;case xc:case yc:case _c:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vc:case pa:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case zc:case Oc:case Bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ma:case Gc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i1(n){switch(n){case jn:case Zu:return{byteLength:1,components:1};case to:case Ku:case di:return{byteLength:2,components:1};case ac:case lc:return{byteLength:2,components:4};case Bi:case oc:case Ai:return{byteLength:4,components:1};case Ju:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function bp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function r1(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var o1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a1=`#ifdef USE_ALPHAHASH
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
#endif`,l1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f1=`#ifdef USE_AOMAP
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
#endif`,d1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p1=`#ifdef USE_BATCHING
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
#endif`,m1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v1=`#ifdef USE_IRIDESCENCE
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
#endif`,_1=`#ifdef USE_BUMPMAP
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
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,P1=`vec3 transformedNormal = objectNormal;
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
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q1=`#ifdef USE_GRADIENTMAP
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
}`,Y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$1=`#ifdef USE_ENVMAP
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
#endif`,j1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ny=`PhysicalMaterial material;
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
#endif`,iy=`uniform sampler2D dfgLUT;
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
}`,sy=`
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vy=`#if defined( USE_MORPHCOLORS )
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
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ky=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wy=`float getShadowMask() {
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
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,Ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform float backgroundBlurriness;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,fv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,bv=`#define LAMBERT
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Ev=`#define NORMAL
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
}`,Tv=`#define NORMAL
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
}`,Av=`#define PHONG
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
}`,Rv=`#define PHONG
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
}`,Cv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Lv=`#define TOON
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
}`,Dv=`uniform float size;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Uv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:o1,alphahash_pars_fragment:a1,alphamap_fragment:l1,alphamap_pars_fragment:c1,alphatest_fragment:h1,alphatest_pars_fragment:u1,aomap_fragment:f1,aomap_pars_fragment:d1,batching_pars_vertex:p1,batching_vertex:m1,begin_vertex:g1,beginnormal_vertex:x1,bsdfs:y1,iridescence_fragment:v1,bumpmap_pars_fragment:_1,clipping_planes_fragment:b1,clipping_planes_pars_fragment:M1,clipping_planes_pars_vertex:S1,clipping_planes_vertex:w1,color_fragment:E1,color_pars_fragment:T1,color_pars_vertex:A1,color_vertex:R1,common:C1,defaultnormal_vertex:P1,displacementmap_pars_vertex:I1,displacementmap_vertex:L1,emissivemap_fragment:D1,emissivemap_pars_fragment:N1,colorspace_fragment:F1,colorspace_pars_fragment:U1,envmap_fragment:z1,envmap_common_pars_fragment:O1,envmap_pars_fragment:B1,envmap_pars_vertex:k1,envmap_physical_pars_fragment:$1,envmap_vertex:H1,fog_vertex:G1,fog_pars_vertex:V1,fog_fragment:W1,fog_pars_fragment:X1,gradientmap_pars_fragment:q1,lightmap_pars_fragment:Y1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:K1,lights_pars_begin:J1,lights_toon_fragment:j1,lights_toon_pars_fragment:Q1,lights_phong_fragment:ty,lights_phong_pars_fragment:ey,lights_physical_fragment:ny,lights_physical_pars_fragment:iy,lights_fragment_begin:sy,lights_fragment_maps:ry,lights_fragment_end:oy,lightprobes_pars_fragment:ay,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:uy,map_fragment:fy,map_pars_fragment:dy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:xy,morphinstance_vertex:yy,morphcolor_vertex:vy,morphnormal_vertex:_y,morphtarget_pars_vertex:by,morphtarget_vertex:My,normal_fragment_begin:Sy,normal_fragment_maps:wy,normal_pars_fragment:Ey,normal_pars_vertex:Ty,normal_vertex:Ay,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Ly,opaque_fragment:Dy,packing:Ny,premultiplied_alpha_fragment:Fy,project_vertex:Uy,dithering_fragment:zy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:ky,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:Gy,shadowmap_vertex:Vy,shadowmask_pars_fragment:Wy,skinbase_vertex:Xy,skinning_pars_vertex:qy,skinning_vertex:Yy,skinnormal_vertex:Zy,specularmap_fragment:Ky,specularmap_pars_fragment:Jy,tonemapping_fragment:$y,tonemapping_pars_fragment:jy,transmission_fragment:Qy,transmission_pars_fragment:tv,uv_pars_fragment:ev,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:lv,cube_vert:cv,cube_frag:hv,depth_vert:uv,depth_frag:fv,distance_vert:dv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:yv,meshbasic_vert:vv,meshbasic_frag:_v,meshlambert_vert:bv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:wv,meshnormal_vert:Ev,meshnormal_frag:Tv,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Dv,points_frag:Nv,shadow_vert:Fv,shadow_frag:Uv,sprite_vert:zv,sprite_frag:Ov},Nt={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Zi={basic:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Qn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Qn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Qn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new st(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Qn([Nt.points,Nt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Qn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Qn([Nt.common,Nt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Qn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Qn([Nt.sprite,Nt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Qn([Nt.common,Nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Qn([Nt.lights,Nt.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Zi.physical={uniforms:Qn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Xc={r:0,b:0,g:0},Bv=new ee,Mp=new fe;Mp.set(-1,0,0,0,1,0,0,0,1);function kv(n,t,e,i,s,r){let o=new st(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let _=y.backgroundBlurriness>0;b=t.get(b,_)}return b}function p(y){let b=!1,_=d(y);_===null?g(o,a):_&&_.isColor&&(g(_,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,b){let _=d(b);_&&_.isCubeTexture?(c===void 0&&(c=new de(new wn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:pr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=Ue.getTransfer(_.colorSpace)!==Ye,(h!==_||u!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new de(new $n(2,2),new fn({name:"BackgroundMaterial",uniforms:pr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(_.colorSpace)!==Ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,b){y.getRGB(Xc,uf(n)),e.buffers.color.setClear(Xc.r,Xc.g,Xc.b,b,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),a=b,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Hv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(C,D,U,I,k){let X=!1,H=u(C,I,U,D);r!==H&&(r=H,c(r.object)),X=d(C,I,U,k),X&&p(C,I,U,k),k!==null&&t.update(k,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(C,D,U,I),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,D,U,I){let k=I.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let H=C.isInstancedMesh===!0?C.id:0,B=X[H];B===void 0&&(B={},X[H]=B);let V=B[U.id];V===void 0&&(V={},B[U.id]=V);let Z=V[k];return Z===void 0&&(Z=f(l()),V[k]=Z),Z}function f(C){let D=[],U=[],I=[];for(let k=0;k<e;k++)D[k]=0,U[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,D,U,I){let k=r.attributes,X=D.attributes,H=0,B=U.getAttributes();for(let V in B)if(B[V].location>=0){let Q=k[V],_t=X[V];if(_t===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),Q===void 0||Q.attribute!==_t||_t&&Q.data!==_t.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(C,D,U,I){let k={},X=D.attributes,H=0,B=U.getAttributes();for(let V in B)if(B[V].location>=0){let Q=X[V];Q===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let _t={};_t.attribute=Q,Q&&Q.data&&(_t.data=Q.data),k[V]=_t,H++}r.attributes=k,r.attributesNum=H,r.index=I}function x(){let C=r.newAttributes;for(let D=0,U=C.length;D<U;D++)C[D]=0}function g(C){m(C,0)}function m(C,D){let U=r.newAttributes,I=r.enabledAttributes,k=r.attributeDivisors;U[C]=1,I[C]===0&&(n.enableVertexAttribArray(C),I[C]=1),k[C]!==D&&(n.vertexAttribDivisor(C,D),k[C]=D)}function y(){let C=r.newAttributes,D=r.enabledAttributes;for(let U=0,I=D.length;U<I;U++)D[U]!==C[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function b(C,D,U,I,k,X,H){H===!0?n.vertexAttribIPointer(C,D,U,k,X):n.vertexAttribPointer(C,D,U,I,k,X)}function _(C,D,U,I){x();let k=I.attributes,X=U.getAttributes(),H=D.defaultAttributeValues;for(let B in X){let V=X[B];if(V.location>=0){let Z=k[B];if(Z===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let Q=Z.normalized,_t=Z.itemSize,Mt=t.get(Z);if(Mt===void 0)continue;let tt=Mt.buffer,yt=Mt.type,kt=Mt.bytesPerElement,Ht=yt===n.INT||yt===n.UNSIGNED_INT||Z.gpuType===oc;if(Z.isInterleavedBufferAttribute){let Tt=Z.data,Jt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,He=Z.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let $t=0;$t<V.locationSize;$t++)m(V.location+$t,Tt.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let $t=0;$t<V.locationSize;$t++)g(V.location+$t);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let $t=0;$t<V.locationSize;$t++)b(V.location+$t,_t/V.locationSize,yt,Q,Jt*kt,(He+_t/V.locationSize*$t)*kt,Ht)}else{if(Z.isInstancedBufferAttribute){for(let Tt=0;Tt<V.locationSize;Tt++)m(V.location+Tt,Z.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Tt=0;Tt<V.locationSize;Tt++)g(V.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Tt=0;Tt<V.locationSize;Tt++)b(V.location+Tt,_t/V.locationSize,yt,Q,_t*kt,_t/V.locationSize*Tt*kt,Ht)}}else if(H!==void 0){let Q=H[B];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(V.location,Q);break;case 3:n.vertexAttrib3fv(V.location,Q);break;case 4:n.vertexAttrib4fv(V.location,Q);break;default:n.vertexAttrib1fv(V.location,Q)}}}}y()}function S(){A();for(let C in i){let D=i[C];for(let U in D){let I=D[U];for(let k in I){let X=I[k];for(let H in X)h(X[H].object),delete X[H];delete I[k]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let U in D){let I=D[U];for(let k in I){let X=I[k];for(let H in X)h(X[H].object),delete X[H];delete I[k]}}delete i[C.id]}function v(C){for(let D in i){let U=i[D];for(let I in U){let k=U[I];if(k[C.id]===void 0)continue;let X=k[C.id];for(let H in X)h(X[H].object),delete X[H];delete k[C.id]}}}function M(C){for(let D in i){let U=i[D],I=C.isInstancedMesh===!0?C.id:0,k=U[I];if(k!==void 0){for(let X in k){let H=k[X];for(let B in H)h(H[B].object),delete H[B];delete k[X]}delete U[I],Object.keys(U).length===0&&delete i[D]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Gv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Vv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==bi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==jn&&v!==Ai&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:w}}function Wv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new zi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,b=y*4,_=m.clippingState||null;l.value=_,_=h(p,f,b,d);for(let S=0;S!==b;++S)_[S]=e[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=d;b!==x;++b,_+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var va=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:cr});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=xn),new Jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},tp=256,Xv=3,qv=20,Sp=256,wp=16,Yv=3,Zv=new L,Kv=new st,Yc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new de(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Zv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Kv));let g=new Jr(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tp,af(t))}_fromTexture(t,e){t.mapping===ur||t.mapping===Qr?this._setSize(t.image.length===0?tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ep(t,!1,!1),i=Math.log2(t)-Xv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ep(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ur||t.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ip()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=np()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=$v());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Yv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function ep(n,t,e){return new va(n,{minFilter:Oi,generateMipmaps:t,type:di,colorSpace:Fo,depthBuffer:e})}function _a(n,t,e){return new fn({name:n,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:Hn,blending:cr,depthTest:!1,depthWrite:!1})}function Jv(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function $v(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wp}},`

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
	`)}function jv(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qv}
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
	`)}function np(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ip(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ic||d===sc)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new va(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ic||d===sc,x=d===ur||d===Qr;if(p||x){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Yc(n)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Yc(n)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===ic?f.mapping=ur:d===sc&&(f.mapping=Qr),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function t_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Co("WebGLRenderer: "+i+" extension not supported."),s}}}function e_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.array.length:g.array.length/3-1,b=g.count>=65535?Go:Ho,_=new b(Math.ceil(y/3)*6,1),S=_.array;if(x!==null){let v=x.array;m=x.version;for(let M=0,A=0;M<y;M+=3){let R=v[M+0],C=v[M+1],D=v[M+2];S[A++]=R,S[A++]=C,S[A++]=C,S[A++]=D,S[A++]=D,S[A++]=R}}else{m=g.version;for(let v=0,M=0;v<y;v+=3){let A=v+0,R=v+1,C=v+2;S[M++]=A,S[M++]=R,S[M++]=R,S[M++]=C,S[M++]=C,S[M++]=A}}_.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function n_(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];e.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function s_(n,t,e){let i=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=a.attributes.position.count*b,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*S*4*u),v=new Oo(w,_,S,u);v.type=Ai,v.needsUpdate=!0;let M=b*4;for(let R=0;R<u;R++){let C=g[R],D=m[R],U=y[R],I=_*S*4*R;for(let k=0;k<C.count;k++){let X=k*M;d===!0&&(s.fromBufferAttribute(C,k),w[I+X+0]=s.x,w[I+X+1]=s.y,w[I+X+2]=s.z,w[I+X+3]=0),p===!0&&(s.fromBufferAttribute(D,k),w[I+X+4]=s.x,w[I+X+5]=s.y,w[I+X+6]=s.z,w[I+X+7]=0),x===!0&&(s.fromBufferAttribute(U,k),w[I+X+8]=s.x,w[I+X+9]=s.y,w[I+X+10]=s.z,w[I+X+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new pt(_,S)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function r_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var o_={[Hu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[la]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[qu]:"NEUTRAL_TONE_MAPPING",[Wu]:"CUSTOM_TONE_MAPPING"};function a_(n,t,e,i,s,r){let o=new Jn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ge;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let u=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,u),d=new ar(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,b=[],_=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),l!==null&&l.setSize(S,w);for(let v=0;v<b.length;v++){let M=b[v];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let w=o.width,v=o.height;b.length>0&&a===null&&(a=new Jn(w,v,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(w,v,{type:di,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&b.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ms(w,v),r===!0&&(c.format=xs,c.type=fr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<b.length;A++){let R=b[A];R.setSize&&R.setSize(w,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===qi&&b.length===0)return!1;if(y=w,w!==null){let v=w.width,M=w.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return _===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=qi,!0},this.hasRenderPass=function(){return _},this.end=function(S,w){S.toneMapping=m,g=!0;let v=o,M=a;for(let A=0;A<b.length;A++){let R=b[A];R.enabled!==!1&&(R.render(S,M,v,w),R.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,u.defines={},Ue.getTransfer(p)===Ye&&(u.defines.SRGB_TRANSFER="");let A=o_[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(y),S.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Ep=new oi,Tp=new ms(1,1),Ap=new Xo(1),Rp=new Oo,Cp=new Rl,Pp=new Wo,sp=[],rp=[],op=new Float32Array(16),ap=new Float32Array(9),lp=new Float32Array(4);function no(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=sp[s];if(r===void 0&&(r=new Float32Array(s),sp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Pn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function In(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kc(n,t){let e=rp[t];e===void 0&&(e=new Int32Array(t),rp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2fv(this.addr,t),In(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pn(e,t))return;n.uniform3fv(this.addr,t),In(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4fv(this.addr,t),In(e,t)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,i))return;lp.set(i),n.uniformMatrix2fv(this.addr,!1,lp),In(e,i)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,i))return;ap.set(i),n.uniformMatrix3fv(this.addr,!1,ap),In(e,i)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),In(e,t)}else{if(Pn(e,i))return;op.set(i),n.uniformMatrix4fv(this.addr,!1,op),In(e,i)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2iv(this.addr,t),In(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;n.uniform3iv(this.addr,t),In(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4iv(this.addr,t),In(e,t)}}function v_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pn(e,t))return;n.uniform2uiv(this.addr,t),In(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pn(e,t))return;n.uniform3uiv(this.addr,t),In(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pn(e,t))return;n.uniform4uiv(this.addr,t),In(e,t)}}function Jc(n){return n.version===0&&(n.compareFunction=nf,n.needsUpdate=!0),n}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jc(Tp):r=Ep,e.setTexture2D(t||r,s)}function w_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Cp,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jc(Ap):r=Pp,e.setTextureCube(t||r,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Rp,s)}function A_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return v_;case 36294:return __;case 36295:return b_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return E_;case 36289:case 36303:case 36311:case 36292:return T_}}function R_(n,t){n.uniform1fv(this.addr,t)}function C_(n,t){let e=no(t,this.size,2);n.uniform2fv(this.addr,e)}function P_(n,t){let e=no(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){let e=no(t,this.size,4);n.uniform4fv(this.addr,e)}function L_(n,t){let e=no(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D_(n,t){let e=no(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N_(n,t){let e=no(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function F_(n,t){n.uniform1iv(this.addr,t)}function U_(n,t){n.uniform2iv(this.addr,t)}function z_(n,t){n.uniform3iv(this.addr,t)}function O_(n,t){n.uniform4iv(this.addr,t)}function B_(n,t){n.uniform1uiv(this.addr,t)}function k_(n,t){n.uniform2uiv(this.addr,t)}function H_(n,t){n.uniform3uiv(this.addr,t)}function G_(n,t){n.uniform4uiv(this.addr,t)}function V_(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jc(Tp):o=Ep;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function W_(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cp,r[o])}function X_(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jc(Ap):o=Pp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function q_(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);Pn(i,r)||(n.uniform1iv(this.addr,r),In(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rp,r[o])}function Y_(n){switch(n){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return U_;case 35668:case 35672:return z_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return k_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var Mf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},Sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},wf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;function cp(n,t){n.seq.push(t),n.map[t.id]=t}function Z_(n,t,e){let i=n.name,s=i.length;for(_f.lastIndex=0;;){let r=_f.exec(i),o=_f.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){cp(e,c===void 0?new Mf(a,n,t):new Sf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new wf(a),cp(e,u)),e=u}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Z_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function hp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var K_=37297,J_=0;function $_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var up=new fe;function j_(n){Ue._getMatrix(up,Ue.workingColorSpace,n);let t=`mat3( ${up.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(n)){case Uo:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$_(n.getShaderSource(t),a)}else return r}function Q_(n,t){let e=j_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tb={[Hu]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[la]:"ACESFilmic",[Xu]:"AgX",[qu]:"Neutral",[Wu]:"Custom"};function eb(n,t){let e=tb[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qc=new L;function nb(){Ue.getLuminanceCoefficients(qc);let n=qc.x.toFixed(4),t=qc.y.toFixed(4),e=qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ib(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function sb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function rb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ya(n){return n!==""}function dp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ef(n){return n.replace(ob,ab)}function ab(n,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ef(e)}var lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(n){return n.replace(lb,cb)}function cb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var hb={[lr]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function ub(n){return hb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fb={[Qr]:"ENVMAP_MODE_REFRACTION"};function db(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pb={[nc]:"ENVMAP_BLENDING_MULTIPLY",[C0]:"ENVMAP_BLENDING_MIX",[P0]:"ENVMAP_BLENDING_ADD"};function mb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pb[n.combine]||"ENVMAP_BLENDING_NONE"}function gb(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ub(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=db(e),u=mb(e),f=ib(e),d=sb(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ya).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ya).join(`
`),g.length>0&&(g+=`
`)):(x=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),g=[gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Re.tonemapping_pars_fragment:"",e.toneMapping!==qi?eb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),nb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=Ef(o),o=dp(o,e),o=pp(o,e),a=Ef(a),a=dp(a,e),a=pp(a,e),o=mp(o),a=mp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+o,b=m+g+a,_=hp(s,s.VERTEX_SHADER,y),S=hp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(_)||"",U=s.getShaderInfoLog(S)||"",I=C.trim(),k=D.trim(),X=U.trim(),H=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,S);else{let V=fp(s,_,"vertex"),Z=fp(s,S,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+V+`
`+Z)}else I!==""?re("WebGLProgram: Program Info Log:",I):(k===""||X==="")&&(B=!1);B&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:k,prefix:x},fragmentShader:{log:X,prefix:g}})}s.deleteShader(_),s.deleteShader(S),v=new eo(s,p),M=rb(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,K_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var xb=0,Tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Af(t),e.set(t,i)),i}},Af=class{constructor(t){this.id=xb++,this.code=t,this.usedTimes=0}};function yb(n){return n===zs||n===pa||n===ma}function vb(n,t,e,i,s,r){let o=new Bo,a=new Tf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,A,R,C,D){let U=R.fog,I=C.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||k,X),B=f[v.type],V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&re("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=Z!==void 0?Z.length:0,_t=0;I.morphAttributes.position!==void 0&&(_t=1),I.morphAttributes.normal!==void 0&&(_t=2),I.morphAttributes.color!==void 0&&(_t=3);let Mt,tt,yt,kt;if(B){let zt=Zi[B];Mt=zt.vertexShader,tt=zt.fragmentShader}else{Mt=v.vertexShader,tt=v.fragmentShader;let zt=a.getVertexShaderStage(v),Ke=a.getFragmentShaderStage(v);a.update(v,zt,Ke),yt=zt.id,kt=Ke.id}let Ht=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Jt=C.isInstancedMesh===!0,He=C.isBatchedMesh===!0,$t=!!v.map,be=!!v.matcap,we=!!H,ct=we&&H.isPMREMTexture===!0,gt=!!v.aoMap,mt=!!v.lightMap,Ut=!!v.bumpMap&&v.wireframe===!1,St=!!v.normalMap,ge=!!v.displacementMap,qt=!!v.emissiveMap,Me=!!v.metalnessMap,Ee=!!v.roughnessMap,De=v.anisotropy>0,O=v.clearcoat>0,mn=v.diffuseRoughness>0,Te=v.dispersion>0,Ze=v.retroreflectivity>0,Pt=v.iridescence>0,gn=v.sheen>0,se=v.transmission>0,pe=De&&!!v.anisotropyMap,P=O&&!!v.clearcoatMap,E=O&&!!v.clearcoatNormalMap,Y=O&&!!v.clearcoatRoughnessMap,xt=mn&&!!v.diffuseRoughnessMap,ht=Pt&&!!v.iridescenceMap,wt=Pt&&!!v.iridescenceThicknessMap,It=gn&&!!v.sheenColorMap,rt=gn&&!!v.sheenRoughnessMap,ot=!!v.specularMap,At=!!v.specularColorMap,F=!!v.specularIntensityMap,lt=se&&!!v.transmissionMap,nt=se&&!!v.thicknessMap,Rt=!!v.gradientMap,bt=!!v.alphaMap,Et=v.alphaTest>0,jt=!!v.alphaHash,Ae=!!v.extensions,vt=qi;v.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(vt=n.toneMapping);let ie=ct?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Se={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:Mt,fragmentShader:tt,defines:v.defines,customVertexShaderID:yt,customFragmentShaderID:kt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:He,batchingColor:He&&C._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&C.instanceColor!==null,instancingMorph:Jt&&C.morphTexture!==null,outputColorSpace:Ht===null?n.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$t,matcap:be,envMap:we,envMapMode:we&&H.mapping,envMapPMREM:ct,envMapMaxLod:ct?ie.length-1:null,envMapSize:ct?ie[0].width:null,aoMap:gt,lightMap:mt,bumpMap:Ut,normalMap:St,displacementMap:ge,emissiveMap:qt,normalMapObjectSpace:St&&v.normalMapType===D0,normalMapTangentSpace:St&&v.normalMapType===Vc,packedNormalMap:St&&v.normalMapType===Vc&&yb(v.normalMap.format),metalnessMap:Me,roughnessMap:Ee,anisotropy:De,anisotropyMap:pe,clearcoat:O,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:mn,diffuseRoughnessMap:xt,dispersion:Te,retroreflection:Ze,iridescence:Pt,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:gn,sheenColorMap:It,sheenRoughnessMap:rt,specularMap:ot,specularColorMap:At,specularIntensityMap:F,transmission:se,transmissionMap:lt,thicknessMap:nt,gradientMap:Rt,opaque:v.transparent===!1&&v.blending===jr&&v.alphaToCoverage===!1,alphaMap:bt,alphaTest:Et,alphaHash:jt,combine:v.combine,mapUv:$t&&d(v.map.channel),aoMapUv:gt&&d(v.aoMap.channel),lightMapUv:mt&&d(v.lightMap.channel),bumpMapUv:Ut&&d(v.bumpMap.channel),normalMapUv:St&&d(v.normalMap.channel),displacementMapUv:ge&&d(v.displacementMap.channel),emissiveMapUv:qt&&d(v.emissiveMap.channel),metalnessMapUv:Me&&d(v.metalnessMap.channel),roughnessMapUv:Ee&&d(v.roughnessMap.channel),anisotropyMapUv:pe&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:It&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(v.sheenRoughnessMap.channel),specularMapUv:ot&&d(v.specularMap.channel),specularColorMapUv:At&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:lt&&d(v.transmissionMap.channel),thicknessMapUv:nt&&d(v.thicknessMap.channel),alphaMapUv:bt&&d(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(St||De),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&($t||bt),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&St===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:_t,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:$t&&v.map.isVideoTexture===!0&&Ue.getTransfer(v.map.colorSpace)===Ye,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(v.emissiveMap.colorSpace)===Ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===On,flipSided:v.side===Hn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ae&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&v.extensions.multiDraw===!0||He)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)M.push(A),M.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(M,v),m(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=f[v.type],A;if(M){let R=Zi[M];A=Wc.clone(R.uniforms)}else A=v.uniforms;return A}function b(v,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new gb(n,M,v,s),c.push(A),h.set(M,A)),A}function _(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:w}}function _b(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function bb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,g,m){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=g,y.group=m),t++,y}function l(f,d,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let b=a(f,d,p,x,g,m);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(f,d,p,x,g,m){let y=a(f,d,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||bb),i.length>1&&i.sort(d||xp),s.length>1&&s.sort(d||xp)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Mb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new yp,n.set(i,[o])):s>=r.length?(o=new yp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new st};break;case"SpotLight":e={position:new L,direction:new L,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new st,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new st,groundColor:new st};break;case"RectAreaLight":e={color:new st,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function wb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Eb=0;function Tb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ab(n){let t=new Sb,e=wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);let s=new L,r=new ee,o=new ee;function a(c){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,b=0,_=0,S=0,w=0,v=0,M=0,A=0,R=0;c.sort(Tb);for(let D=0,U=c.length;D<U;D++){let I=c[D],k=I.color,X=I.intensity,H=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zs?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*X,u+=k.g*X,f+=k.b*X;else if(I.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(I.sh.coefficients[V],X);R++}else if(I.isSunLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,Q=e.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=B;let _t=Z.getViewportCount();for(let Mt=0;Mt<_t;Mt++)i.sunShadowMatrix[x+Mt]=Z.getMatrix(Mt),i.sunShadowCascade[x+Mt]=Z._cascadeData[Mt];x+=_t,p++}i.sun[d]=V,d++}else if(I.isDirectionalLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,Q=e.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=I.shadow.matrix,S++}i.directional[g]=V,g++}else if(I.isSpotLight){let V=t.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(k).multiplyScalar(X),V.distance=H,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,i.spot[y]=V;let Z=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,Z.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[y]=Z.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,i.spotShadow[y]=Q,i.spotShadowMap[y]=B,v++}y++}else if(I.isRectAreaLight){let V=t.get(I);V.color.copy(k).multiplyScalar(X),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),i.rectArea[b]=V,b++}else if(I.isPointLight){let V=t.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let Z=I.shadow,Q=e.get(I);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=I.shadow.matrix,w++}i.point[m]=V,m++}else if(I.isHemisphereLight){let V=t.get(I);V.skyColor.copy(I.color).multiplyScalar(X),V.groundColor.copy(I.groundColor).multiplyScalar(X),i.hemi[_]=V,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==b||C.hemiLength!==_||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=b,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,C.sunLength=d,C.directionalLength=g,C.pointLength=m,C.spotLength=y,C.rectAreaLength=b,C.hemiLength=_,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=R,i.version=Eb++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),u++}else if(_.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(_.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function vp(n){let t=new Ab(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vp(n),t.set(s,[a])):r>=o.length?(a=new vp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pb=`uniform sampler2D shadow_pass;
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
}`,Ib=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Lb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],_p=new ee,xa=new L,bf=new L;function Db(n,t,e){let i=new Is,s=new pt,r=new pt,o=new en,a=new Gl,l=new Vl,c={},h=e.maxTextureSize,u={[Us]:Hn,[Hn]:Us,[On]:On},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Cb,fragmentShader:Pb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let m=this.type;this.render=function(w,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===h0&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let A=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(cr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==this.type;U&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=w.length;I<k;I++){let X=w[I],H=X.shadow;if(H===void 0){re("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let B=H.getFrameExtents();s.multiply(B),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,H.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=V,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===$r){if(X.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Jn(s.x,s.y,{format:zs,type:di,minFilter:xn,magFilter:xn,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new ms(s.x,s.y,Ai),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=ds,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zn,H.map.depthTexture.magFilter=zn}else X.isPointLight?(H.map=new va(s.x),H.map.depthTexture=new Xo(s.x,Bi)):(H.map=new Jn(s.x,s.y),H.map.depthTexture=new ms(s.x,s.y,Bi)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=ds,this.type===lr?(H.map.depthTexture.compareFunction=V?ef:tf,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zn,H.map.depthTexture.magFilter=zn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Z=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,M);let Q=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let _t=0;_t<Z;_t++){let Mt=H.getCamera(_t);if(X.isPointLight){let tt=H.camera,yt=H.matrix,kt=X.distance||tt.far;kt!==tt.far&&(tt.far=kt,tt.updateProjectionMatrix()),xa.setFromMatrixPosition(X.matrixWorld),tt.position.copy(xa),bf.copy(tt.position),bf.add(Ib[_t]),tt.up.copy(Lb[_t]),tt.lookAt(bf),tt.updateMatrixWorld(),yt.makeTranslation(-xa.x,-xa.y,-xa.z),_p.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(_p,tt.coordinateSystem,tt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,_t),n.clear();else{_t===0&&(n.setRenderTarget(H.map),n.clear());let tt=H.getViewport(_t);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),D.viewport(o)}i=H.getFrustum(_t),_(v,M,Mt,X,Q,this.type)}H.isPointLightShadow!==!0&&this.type===$r&&y(H,M),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,R,C)};function y(w,v){let M=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Jn(s.x,s.y,{format:zs,type:di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,M,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,M,d,x,null)}function b(w,v,M,A){let R=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)R=C;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=R.uuid,U=v.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let k=I[U];k===void 0&&(k=R.clone(),I[U]=k,v.addEventListener("dispose",S)),R=k}if(R.visible=v.visible,R.wireframe=v.wireframe,A===$r?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=M}return R}function _(w,v,M,A,R,C){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&C===$r)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=t.update(w),k=w.material;if(Array.isArray(k)){let X=I.groups;for(let H=0,B=X.length;H<B;H++){let V=X[H],Z=k[V.materialIndex];if(Z&&Z.visible){let Q=b(w,Z,A,C);w.onBeforeShadow(n,w,v,M,I,Q,V),n.renderBufferDirect(M,null,I,Q,w,V),w.onAfterShadow(n,w,v,M,I,Q,V)}}}else if(k.visible){let X=b(w,k,A,C);w.onBeforeShadow(n,w,v,M,I,X,null),n.renderBufferDirect(M,null,I,X,w,null),w.onAfterShadow(n,w,v,M,I,X,null)}}let U=w.children;for(let I=0,k=U.length;I<k;I++)_(U[I],v,M,A,R,C)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let A=c[M],R=w.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Nb(n,t){function e(){let F=!1,lt=new en,nt=null,Rt=new en(0,0,0,0);return{setMask:function(bt){nt!==bt&&!F&&(n.colorMask(bt,bt,bt,bt),nt=bt)},setLocked:function(bt){F=bt},setClear:function(bt,Et,jt,Ae,vt){vt===!0&&(bt*=Ae,Et*=Ae,jt*=Ae),lt.set(bt,Et,jt,Ae),Rt.equals(lt)===!1&&(n.clearColor(bt,Et,jt,Ae),Rt.copy(lt))},reset:function(){F=!1,nt=null,Rt.set(-1,0,0,0)}}}function i(){let F=!1,lt=!1,nt=null,Rt=null,bt=null;return{setReversed:function(Et){if(lt!==Et){let jt=t.get("EXT_clip_control");Et?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),lt=Et;let Ae=bt;bt=null,this.setClear(Ae)}},getReversed:function(){return lt},setTest:function(Et){Et?Tt(n.DEPTH_TEST):Jt(n.DEPTH_TEST)},setMask:function(Et){nt!==Et&&!F&&(n.depthMask(Et),nt=Et)},setFunc:function(Et){if(lt&&(Et=W0[Et]),Rt!==Et){switch(Et){case xl:n.depthFunc(n.NEVER);break;case yl:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case bl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Rt=Et}},setLocked:function(Et){F=Et},setClear:function(Et){bt!==Et&&(bt=Et,lt&&(Et=1-Et),n.clearDepth(Et))},reset:function(){F=!1,nt=null,Rt=null,bt=null,lt=!1}}}function s(){let F=!1,lt=null,nt=null,Rt=null,bt=null,Et=null,jt=null,Ae=null,vt=null;return{setTest:function(ie){F||(ie?Tt(n.STENCIL_TEST):Jt(n.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!F&&(n.stencilMask(ie),lt=ie)},setFunc:function(ie,Se,zt){(nt!==ie||Rt!==Se||bt!==zt)&&(n.stencilFunc(ie,Se,zt),nt=ie,Rt=Se,bt=zt)},setOp:function(ie,Se,zt){(Et!==ie||jt!==Se||Ae!==zt)&&(n.stencilOp(ie,Se,zt),Et=ie,jt=Se,Ae=zt)},setLocked:function(ie){F=ie},setClear:function(ie){vt!==ie&&(n.clearStencil(ie),vt=ie)},reset:function(){F=!1,lt=null,nt=null,Rt=null,bt=null,Et=null,jt=null,Ae=null,vt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,b=null,_=null,S=null,w=null,v=null,M=new st(0,0,0),A=0,R=!1,C=null,D=null,U=null,I=null,k=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,B=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=B>=2);let Z=null,Q={},_t=n.getParameter(n.SCISSOR_BOX),Mt=n.getParameter(n.VIEWPORT),tt=new en().fromArray(_t),yt=new en().fromArray(Mt);function kt(F,lt,nt,Rt){let bt=new Uint8Array(4),Et=n.createTexture();n.bindTexture(F,Et),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<nt;jt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Rt,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(lt+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Et}let Ht={};Ht[n.TEXTURE_2D]=kt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ht[n.TEXTURE_CUBE_MAP]=kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[n.TEXTURE_2D_ARRAY]=kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ht[n.TEXTURE_3D]=kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(n.DEPTH_TEST),o.setFunc(Br),Ut(!1),St(Uu),Tt(n.CULL_FACE),gt(cr);function Tt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Jt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function He(F,lt){return f[F]!==lt?(n.bindFramebuffer(F,lt),f[F]=lt,F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=lt),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function $t(F,lt){let nt=p,Rt=!1;if(F){nt=d.get(lt),nt===void 0&&(nt=[],d.set(lt,nt));let bt=F.textures;if(nt.length!==bt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let Et=0,jt=bt.length;Et<jt;Et++)nt[Et]=n.COLOR_ATTACHMENT0+Et;nt.length=bt.length,Rt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,Rt=!0);Rt&&n.drawBuffers(nt)}function be(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let we={[hr]:n.FUNC_ADD,[f0]:n.FUNC_SUBTRACT,[d0]:n.FUNC_REVERSE_SUBTRACT};we[p0]=n.MIN,we[m0]=n.MAX;let ct={[g0]:n.ZERO,[x0]:n.ONE,[y0]:n.SRC_COLOR,[Bu]:n.SRC_ALPHA,[w0]:n.SRC_ALPHA_SATURATE,[M0]:n.DST_COLOR,[_0]:n.DST_ALPHA,[v0]:n.ONE_MINUS_SRC_COLOR,[ku]:n.ONE_MINUS_SRC_ALPHA,[S0]:n.ONE_MINUS_DST_COLOR,[b0]:n.ONE_MINUS_DST_ALPHA,[E0]:n.CONSTANT_COLOR,[T0]:n.ONE_MINUS_CONSTANT_COLOR,[A0]:n.CONSTANT_ALPHA,[R0]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(F,lt,nt,Rt,bt,Et,jt,Ae,vt,ie){if(F===cr){g===!0&&(Jt(n.BLEND),g=!1);return}if(g===!1&&(Tt(n.BLEND),g=!0),F!==u0){if(F!==m||ie!==R){if((y!==hr||S!==hr)&&(n.blendEquation(n.FUNC_ADD),y=hr,S=hr),ie)switch(F){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFunc(n.ONE,n.ONE);break;case zu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",F);break}else switch(F){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zu:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",F);break}b=null,_=null,w=null,v=null,M.set(0,0,0),A=0,m=F,R=ie}return}bt=bt||lt,Et=Et||nt,jt=jt||Rt,(lt!==y||bt!==S)&&(n.blendEquationSeparate(we[lt],we[bt]),y=lt,S=bt),(nt!==b||Rt!==_||Et!==w||jt!==v)&&(n.blendFuncSeparate(ct[nt],ct[Rt],ct[Et],ct[jt]),b=nt,_=Rt,w=Et,v=jt),(Ae.equals(M)===!1||vt!==A)&&(n.blendColor(Ae.r,Ae.g,Ae.b,vt),M.copy(Ae),A=vt),m=F,R=!1}function mt(F,lt){F.side===On?Jt(n.CULL_FACE):Tt(n.CULL_FACE);let nt=F.side===Hn;lt&&(nt=!nt),Ut(nt),F.blending===jr&&F.transparent===!1?gt(cr):gt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Rt=F.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),qt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function St(F){F!==l0?(Tt(n.CULL_FACE),F!==D&&(F===Uu?n.cullFace(n.BACK):F===c0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Jt(n.CULL_FACE),D=F}function ge(F){F!==U&&(H&&n.lineWidth(F),U=F)}function qt(F,lt,nt){F?(Tt(n.POLYGON_OFFSET_FILL),(I!==lt||k!==nt)&&(I=lt,k=nt,o.getReversed()&&(lt=-lt,nt=-nt),n.polygonOffset(lt,nt))):Jt(n.POLYGON_OFFSET_FILL)}function Me(F){F?Tt(n.SCISSOR_TEST):Jt(n.SCISSOR_TEST)}function Ee(F){F===void 0&&(F=n.TEXTURE0+X-1),Z!==F&&(n.activeTexture(F),Z=F)}function De(F,lt,nt){nt===void 0&&(Z===null?nt=n.TEXTURE0+X-1:nt=Z);let Rt=Q[nt];Rt===void 0&&(Rt={type:void 0,texture:void 0},Q[nt]=Rt),(Rt.type!==F||Rt.texture!==lt)&&(Z!==nt&&(n.activeTexture(nt),Z=nt),n.bindTexture(F,lt||Ht[F]),Rt.type=F,Rt.texture=lt)}function O(){let F=Q[Z];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function mn(){try{n.compressedTexImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function Ze(){try{n.texSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function gn(){try{n.compressedTexSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function pe(){try{n.texStorage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function P(){try{n.texStorage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function E(){try{n.texImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function Y(){try{n.texImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function xt(F){return u[F]!==void 0?u[F]:n.getParameter(F)}function ht(F,lt){u[F]!==lt&&(n.pixelStorei(F,lt),u[F]=lt)}function wt(F){tt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),tt.copy(F))}function It(F){yt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),yt.copy(F))}function rt(F,lt){let nt=c.get(lt);nt===void 0&&(nt=new WeakMap,c.set(lt,nt));let Rt=nt.get(F);Rt===void 0&&(Rt=n.getUniformBlockIndex(lt,F.name),n.uniformBlockBinding(lt,Rt,Rt),nt.set(F,Rt))}function ot(F,lt,nt){let bt=c.get(lt).get(F);l[bt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,nt),l[bt]=nt)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,Q={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,y=null,b=null,_=null,S=null,w=null,v=null,M=new st(0,0,0),A=0,R=!1,C=null,D=null,U=null,I=null,k=null,tt.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Jt,bindFramebuffer:He,drawBuffers:$t,useProgram:be,setBlending:gt,setMaterial:mt,setFlipSided:Ut,setCullFace:St,setLineWidth:ge,setPolygonOffset:qt,setScissorTest:Me,activeTexture:Ee,bindTexture:De,unbindTexture:O,compressedTexImage2D:mn,compressedTexImage3D:Te,texImage2D:E,texImage3D:Y,pixelStorei:ht,getParameter:xt,updateUBOMapping:rt,uniformBlockBinding:ot,texStorage2D:pe,texStorage3D:P,texSubImage2D:Ze,texSubImage3D:Pt,compressedTexSubImage2D:gn,compressedTexSubImage3D:se,scissor:wt,viewport:It,reset:At}}function Fb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):zo("canvas")}function y(P,E,Y){let xt=1,ht=pe(P);if((ht.width>Y||ht.height>Y)&&(xt=Y/Math.max(ht.width,ht.height)),xt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let wt=Math.floor(xt*ht.width),It=Math.floor(xt*ht.height);f===void 0&&(f=m(wt,It));let rt=E?m(wt,It):f;return rt.width=wt,rt.height=It,rt.getContext("2d").drawImage(P,0,0,wt,It),re("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+It+")."),rt}else return"data"in P&&re("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),P;return P}function b(P){return P.generateMipmaps}function _(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,E,Y,xt,ht,wt=!1){if(P!==null){if(n[P]!==void 0)return n[P];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let It;xt&&(It=t.get("EXT_texture_norm16"),It||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=E;if(E===n.RED&&(Y===n.FLOAT&&(rt=n.R32F),Y===n.HALF_FLOAT&&(rt=n.R16F),Y===n.UNSIGNED_BYTE&&(rt=n.R8),Y===n.UNSIGNED_SHORT&&It&&(rt=It.R16_EXT),Y===n.SHORT&&It&&(rt=It.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.R8UI),Y===n.UNSIGNED_SHORT&&(rt=n.R16UI),Y===n.UNSIGNED_INT&&(rt=n.R32UI),Y===n.BYTE&&(rt=n.R8I),Y===n.SHORT&&(rt=n.R16I),Y===n.INT&&(rt=n.R32I)),E===n.RG&&(Y===n.FLOAT&&(rt=n.RG32F),Y===n.HALF_FLOAT&&(rt=n.RG16F),Y===n.UNSIGNED_BYTE&&(rt=n.RG8),Y===n.UNSIGNED_SHORT&&It&&(rt=It.RG16_EXT),Y===n.SHORT&&It&&(rt=It.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Y===n.UNSIGNED_INT&&(rt=n.RG32UI),Y===n.BYTE&&(rt=n.RG8I),Y===n.SHORT&&(rt=n.RG16I),Y===n.INT&&(rt=n.RG32I)),E===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Y===n.UNSIGNED_INT&&(rt=n.RGB32UI),Y===n.BYTE&&(rt=n.RGB8I),Y===n.SHORT&&(rt=n.RGB16I),Y===n.INT&&(rt=n.RGB32I)),E===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Y===n.BYTE&&(rt=n.RGBA8I),Y===n.SHORT&&(rt=n.RGBA16I),Y===n.INT&&(rt=n.RGBA32I)),E===n.RGB&&(Y===n.UNSIGNED_SHORT&&It&&(rt=It.RGB16_EXT),Y===n.SHORT&&It&&(rt=It.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),E===n.RGBA){let ot=wt?Uo:Ue.getTransfer(ht);Y===n.FLOAT&&(rt=n.RGBA32F),Y===n.HALF_FLOAT&&(rt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(rt=ot===Ye?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&It&&(rt=It.RGBA16_EXT),Y===n.SHORT&&It&&(rt=It.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function v(P,E){let Y;return P?E===null||E===Bi||E===fr?Y=n.DEPTH24_STENCIL8:E===Ai?Y=n.DEPTH32F_STENCIL8:E===to&&(Y=n.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Bi||E===fr?Y=n.DEPTH_COMPONENT24:E===Ai?Y=n.DEPTH_COMPONENT32F:E===to&&(Y=n.DEPTH_COMPONENT16),Y}function M(P,E){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==xn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function C(P){U(P.target)}function D(P){I(P.target)}function U(P){P.removeEventListener("dispose",C),R(P),X(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function I(P){P.removeEventListener("dispose",D),R(P),B(P)}function k(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):U(E))}p.clear(),u.clear()}function X(P){let E=i.get(P);if(E.__webglInit===void 0)return;let Y=P.source,xt=d.get(Y);if(xt){let ht=xt[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&H(P),Object.keys(xt).length===0&&d.delete(Y)}i.remove(P)}function H(P){let E=i.get(P);n.deleteTexture(E.__webglTexture);let Y=P.source,xt=d.get(Y);delete xt[E.__cacheKey],o.memory.textures--}function B(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&U(Y),P.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(E.__webglFramebuffer[ht]))for(let wt=0;wt<E.__webglFramebuffer[ht].length;wt++)n.deleteFramebuffer(E.__webglFramebuffer[ht][wt]);else n.deleteFramebuffer(E.__webglFramebuffer[ht]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ht])}else{if(Array.isArray(E.__webglFramebuffer))for(let ht=0;ht<E.__webglFramebuffer.length;ht++)n.deleteFramebuffer(E.__webglFramebuffer[ht]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ht=0;ht<E.__webglColorRenderbuffer.length;ht++)E.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ht]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let xt=P.textures;for(let ht=0,wt=xt.length;ht<wt;ht++){let It=i.get(xt[ht]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),o.memory.textures--),i.remove(xt[ht])}i.remove(P)}let V=0;function Z(){V=0}function Q(){return V}function _t(P){V=P}function Mt(){let P=V;return P>=s.maxTextures&&re("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function tt(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function yt(P,E){let Y=i.get(P);if(P.isVideoTexture&&gn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let xt=P.image;if(xt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Y,P,E);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+E)}function kt(P,E){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){mt(Y,P,E);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+E)}function Ht(P,E){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){mt(Y,P,E);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+E)}function Tt(P,E){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Ut(Y,P,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+E)}let Jt={[kr]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[wl]:n.MIRRORED_REPEAT},He={[zn]:n.NEAREST,[I0]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[rc]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},$t={[F0]:n.NEVER,[nf]:n.ALWAYS,[U0]:n.LESS,[tf]:n.LEQUAL,[z0]:n.EQUAL,[ef]:n.GEQUAL,[O0]:n.GREATER,[B0]:n.NOTEQUAL};function be(P,E){if(E.type===Ai&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===xn||E.magFilter===rc||E.magFilter===ca||E.magFilter===Oi||E.minFilter===xn||E.minFilter===rc||E.minFilter===ca||E.minFilter===Oi)&&re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Jt[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Jt[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Jt[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,He[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,He[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$t[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zn||E.minFilter!==ca&&E.minFilter!==Oi||E.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function we(P,E){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),A(E));let xt=E.source,ht=d.get(xt);ht===void 0&&(ht={},d.set(xt,ht));let wt=tt(E);if(wt!==P.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[wt].usedTimes++;let It=ht[P.__cacheKey];It!==void 0&&(ht[P.__cacheKey].usedTimes--,It.usedTimes===0&&H(E)),P.__cacheKey=wt,P.__webglTexture=ht[wt].texture}return Y}function ct(P,E,Y){return Math.floor(Math.floor(P/Y)/E)}function gt(P,E,Y,xt){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Y,xt,E.data);else{wt.sort((F,lt)=>F.start-lt.start);let It=0;for(let F=1;F<wt.length;F++){let lt=wt[It],nt=wt[F],Rt=lt.start+lt.count,bt=ct(nt.start,E.width,4),Et=ct(lt.start,E.width,4);nt.start<=Rt+1&&bt===Et&&ct(nt.start+nt.count-1,E.width,4)===bt?lt.count=Math.max(lt.count,nt.start+nt.count-lt.start):(++It,wt[It]=nt)}wt.length=It+1;let rt=e.getParameter(n.UNPACK_ROW_LENGTH),ot=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let F=0,lt=wt.length;F<lt;F++){let nt=wt[F],Rt=Math.floor(nt.start/4),bt=Math.ceil(nt.count/4),Et=Rt%E.width,jt=Math.floor(Rt/E.width),Ae=bt,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(n.TEXTURE_2D,0,Et,jt,Ae,vt,Y,xt,E.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,rt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function mt(P,E,Y){let xt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xt=n.TEXTURE_3D);let ht=we(P,E),wt=E.source;e.bindTexture(xt,P.__webglTexture,n.TEXTURE0+Y);let It=i.get(wt);if(wt.version!==It.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let vt=Ue.getPrimaries(Ue.workingColorSpace),ie=E.colorSpace===ki?null:Ue.getPrimaries(E.colorSpace),Se=E.colorSpace===ki||vt===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let ot=y(E.image,!1,s.maxTextureSize);ot=se(E,ot);let At=r.convert(E.format,E.colorSpace),F=r.convert(E.type),lt=w(E.internalFormat,At,F,E.normalized,E.colorSpace,E.isVideoTexture);be(xt,E);let nt,Rt=E.mipmaps,bt=E.isVideoTexture!==!0,Et=It.__version===void 0||ht===!0,jt=wt.dataReady,Ae=M(E,ot);if(E.isDepthTexture)lt=v(E.format===xs,E.type),Et&&(bt?e.texStorage2D(n.TEXTURE_2D,1,lt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,lt,ot.width,ot.height,0,At,F,null));else if(E.isDataTexture)if(Rt.length>0){bt&&Et&&e.texStorage2D(n.TEXTURE_2D,Ae,lt,Rt[0].width,Rt[0].height);for(let vt=0,ie=Rt.length;vt<ie;vt++)nt=Rt[vt],bt?jt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,nt.width,nt.height,At,F,nt.data):e.texImage2D(n.TEXTURE_2D,vt,lt,nt.width,nt.height,0,At,F,nt.data);E.generateMipmaps=!1}else bt?(Et&&e.texStorage2D(n.TEXTURE_2D,Ae,lt,ot.width,ot.height),jt&&gt(E,ot,At,F)):e.texImage2D(n.TEXTURE_2D,0,lt,ot.width,ot.height,0,At,F,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){bt&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,lt,Rt[0].width,Rt[0].height,ot.depth);for(let vt=0,ie=Rt.length;vt<ie;vt++)if(nt=Rt[vt],E.format!==bi)if(At!==null)if(bt){if(jt)if(E.layerUpdates.size>0){let Se=pf(nt.width,nt.height,E.format,E.type);for(let zt of E.layerUpdates){let Ke=nt.data.subarray(zt*Se/nt.data.BYTES_PER_ELEMENT,(zt+1)*Se/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,zt,nt.width,nt.height,1,At,Ke)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,nt.width,nt.height,ot.depth,At,nt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,lt,nt.width,nt.height,ot.depth,0,nt.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?jt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,nt.width,nt.height,ot.depth,At,F,nt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,lt,nt.width,nt.height,ot.depth,0,At,F,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{bt&&Et&&e.texStorage2D(n.TEXTURE_2D,Ae,lt,Rt[0].width,Rt[0].height);for(let vt=0,ie=Rt.length;vt<ie;vt++)nt=Rt[vt],E.format!==bi?At!==null?bt?jt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,nt.width,nt.height,At,nt.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,lt,nt.width,nt.height,0,nt.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?jt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,nt.width,nt.height,At,F,nt.data):e.texImage2D(n.TEXTURE_2D,vt,lt,nt.width,nt.height,0,At,F,nt.data)}else if(E.isDataArrayTexture)if(bt){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,lt,ot.width,ot.height,ot.depth),jt)if(E.layerUpdates.size>0){let vt=pf(ot.width,ot.height,E.format,E.type);for(let ie of E.layerUpdates){let Se=ot.data.subarray(ie*vt/ot.data.BYTES_PER_ELEMENT,(ie+1)*vt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,ot.width,ot.height,1,At,F,Se)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,At,F,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,lt,ot.width,ot.height,ot.depth,0,At,F,ot.data);else if(E.isData3DTexture)bt?(Et&&e.texStorage3D(n.TEXTURE_3D,Ae,lt,ot.width,ot.height,ot.depth),jt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,At,F,ot.data)):e.texImage3D(n.TEXTURE_3D,0,lt,ot.width,ot.height,ot.depth,0,At,F,ot.data);else if(E.isFramebufferTexture){if(Et)if(bt)e.texStorage2D(n.TEXTURE_2D,Ae,lt,ot.width,ot.height);else{let vt=ot.width,ie=ot.height;for(let Se=0;Se<Ae;Se++)e.texImage2D(n.TEXTURE_2D,Se,lt,vt,ie,0,At,F,null),vt>>=1,ie>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let vt=n.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),ot.parentNode!==vt){vt.appendChild(ot),u.add(E),vt.onpaint=ie=>{let Se=ie.changedElements;for(let zt of u)Se.includes(zt.image)&&(zt.needsUpdate=!0)},vt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ot);else{let Se=n.RGBA,zt=n.RGBA,Ke=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Se,zt,Ke,ot)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(bt&&Et){let vt=pe(Rt[0]);e.texStorage2D(n.TEXTURE_2D,Ae,lt,vt.width,vt.height)}for(let vt=0,ie=Rt.length;vt<ie;vt++)nt=Rt[vt],bt?jt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,At,F,nt):e.texImage2D(n.TEXTURE_2D,vt,lt,At,F,nt);E.generateMipmaps=!1}else if(bt){if(Et){let vt=pe(ot);e.texStorage2D(n.TEXTURE_2D,Ae,lt,vt.width,vt.height)}jt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,F,ot)}else e.texImage2D(n.TEXTURE_2D,0,lt,At,F,ot);b(E)&&E.mipmapsAutoUpdate===!0&&_(xt),It.__version=wt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ut(P,E,Y){if(E.image.length!==6)return;let xt=we(P,E),ht=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let wt=i.get(ht);if(ht.version!==wt.__version||xt===!0){e.activeTexture(n.TEXTURE0+Y);let It=Ue.getPrimaries(Ue.workingColorSpace),rt=E.colorSpace===ki?null:Ue.getPrimaries(E.colorSpace),ot=E.colorSpace===ki||It===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let At=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,lt=[];for(let zt=0;zt<6;zt++)!At&&!F?lt[zt]=y(E.image[zt],!0,s.maxCubemapSize):lt[zt]=F?E.image[zt].image:E.image[zt],lt[zt]=se(E,lt[zt]);let nt=lt[0],Rt=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),Et=w(E.internalFormat,Rt,bt,E.normalized,E.colorSpace),jt=E.isVideoTexture!==!0,Ae=wt.__version===void 0||xt===!0,vt=ht.dataReady,ie=M(E,nt);be(n.TEXTURE_CUBE_MAP,E);let Se;if(E.isDepthTexture){if(Et=v(E.format===xs,E.type),Ae)if(jt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Et,nt.width,nt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Et,nt.width,nt.height,0,Rt,bt,null)}else if(At){jt&&Ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,Et,nt.width,nt.height);for(let zt=0;zt<6;zt++){Se=lt[zt].mipmaps;for(let Ke=0;Ke<Se.length;Ke++){let Nn=Se[Ke];E.format!==bi?Rt!==null?jt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke,0,0,Nn.width,Nn.height,Rt,Nn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke,Et,Nn.width,Nn.height,0,Nn.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke,0,0,Nn.width,Nn.height,Rt,bt,Nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke,Et,Nn.width,Nn.height,0,Rt,bt,Nn.data)}}}else{if(Se=E.mipmaps,jt&&Ae){Se.length>0&&ie++;let zt=pe(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,Et,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(F){jt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,lt[zt].width,lt[zt].height,Rt,bt,lt[zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Et,lt[zt].width,lt[zt].height,0,Rt,bt,lt[zt].data);for(let Ke=0;Ke<Se.length;Ke++){let Ss=Se[Ke].image[zt].image;jt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke+1,0,0,Ss.width,Ss.height,Rt,bt,Ss.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke+1,Et,Ss.width,Ss.height,0,Rt,bt,Ss.data)}}else{jt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Rt,bt,lt[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Et,Rt,bt,lt[zt]);for(let Ke=0;Ke<Se.length;Ke++){let Nn=Se[Ke];jt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke+1,0,0,Rt,bt,Nn.image[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Ke+1,Et,Rt,bt,Nn.image[zt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),wt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function St(P,E,Y,xt,ht,wt){let It=r.convert(Y.format,Y.colorSpace),rt=r.convert(Y.type),ot=w(Y.internalFormat,It,rt,Y.normalized,Y.colorSpace),At=i.get(E),F=i.get(Y);if(F.__renderTarget=E,!At.__hasExternalTextures){let lt=Math.max(1,E.width>>wt),nt=Math.max(1,E.height>>wt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,ot,lt,nt,E.depth,0,It,rt,null):e.texImage2D(ht,wt,ot,lt,nt,0,It,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Pt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,ht,F.__webglTexture,0,Ze(E)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xt,ht,F.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(P,E,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){let xt=E.depthTexture,ht=xt&&xt.isDepthTexture?xt.type:null,wt=v(E.stencilBuffer,ht),It=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(E),wt,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(E),wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,P)}else{let xt=E.textures;for(let ht=0;ht<xt.length;ht++){let wt=xt[ht],It=r.convert(wt.format,wt.colorSpace),rt=r.convert(wt.type),ot=w(wt.internalFormat,It,rt,wt.normalized,wt.colorSpace);Pt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze(E),ot,E.width,E.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze(E),ot,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ot,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(P,E,Y){let xt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(E.depthTexture);ht.__renderTarget=E;let wt=xt?E.depthTexture.image[0]:E.depthTexture.image;(!ht.__webglTexture||wt.width!==E.width||wt.height!==E.height)&&(wt.width=E.width,wt.height=E.height,E.depthTexture.needsUpdate=!0),xt?Tt(E.depthTexture,0):yt(E.depthTexture,0);let It=ht.__webglTexture,rt=Ze(E),ot=xt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,At=E.depthTexture.format===xs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===ds)Pt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ot,It,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ot,It,0);else if(E.depthTexture.format===xs)Pt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,ot,It,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,At,ot,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(P){let E=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let xt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xt){let ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xt.removeEventListener("dispose",ht)};xt.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=xt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let xt=0;xt<6;xt++)qt(E.__webglFramebuffer[xt],P,xt);else P.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],P,0):qt(E.__webglFramebuffer,P,0);else if(Y){E.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[xt]),E.__webglDepthbuffer[xt]===void 0)E.__webglDepthbuffer[xt]=n.createRenderbuffer(),ge(E.__webglDepthbuffer[xt],P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer[xt];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ge(E.__webglDepthbuffer,P,!1);else{let ht=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,E,Y){let xt=i.get(P);E!==void 0&&St(xt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Me(P)}function De(P){let E=P.texture,Y=i.get(P),xt=i.get(E);P.addEventListener("dispose",D),A(P);let ht=P.textures,wt=P.isWebGLCubeRenderTarget===!0,It=ht.length>1;if(It||(xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture()),xt.__version=E.version,o.memory.textures++),wt){Y.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(E.mipmaps.length>0){Y.__webglFramebuffer[rt]=[];for(let ot=0;ot<E.mipmaps.length;ot++)Y.__webglFramebuffer[rt][ot]=n.createFramebuffer()}else Y.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let rt=0;rt<E.mipmaps.length;rt++)Y.__webglFramebuffer[rt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(It)for(let rt=0,ot=ht.length;rt<ot;rt++){let At=i.get(ht[rt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Pt(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let rt=0;rt<ht.length;rt++){let ot=ht[rt];Y.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[rt]);let At=r.convert(ot.format,ot.colorSpace),F=r.convert(ot.type),lt=w(ot.internalFormat,At,F,ot.normalized,ot.colorSpace,P.isXRRenderTarget===!0),nt=Ze(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,lt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,xt.__webglTexture),be(n.TEXTURE_CUBE_MAP,E);for(let rt=0;rt<6;rt++)if(E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)St(Y.__webglFramebuffer[rt][ot],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else St(Y.__webglFramebuffer[rt],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);b(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(It){for(let rt=0,ot=ht.length;rt<ot;rt++){let At=ht[rt],F=i.get(At),lt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,F.__webglTexture),be(lt,At),St(Y.__webglFramebuffer,P,At,n.COLOR_ATTACHMENT0+rt,lt,0),b(At)&&_(lt)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,xt.__webglTexture),be(rt,E),E.mipmaps.length>0)for(let ot=0;ot<E.mipmaps.length;ot++)St(Y.__webglFramebuffer[ot],P,E,n.COLOR_ATTACHMENT0,rt,ot);else St(Y.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,rt,0);b(E)?_(rt):E.mipmaps.length>0&&n.texParameteri(rt,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Me(P)}function O(P){let E=P.textures;for(let Y=0,xt=E.length;Y<xt;Y++){let ht=E[Y];if(b(ht)&&ht.mipmapsAutoUpdate===!0){let wt=S(P),It=i.get(ht).__webglTexture;e.bindTexture(wt,It),_(wt),e.unbindTexture()}}}let mn=[];function Te(P){if(P.samples>0){if(Pt(P)===!1){let E=P.textures,Y=P.width,xt=P.height,ht=n.COLOR_BUFFER_BIT,wt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(P),rt=E.length>1;if(rt)for(let At=0;At<E.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<E.length;At++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let F=i.get(E[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Y,xt,0,0,Y,xt,ht,n.NEAREST),l===!0&&(mn.length=0,mn.push(n.COLOR_ATTACHMENT0+At),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&mn.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,mn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let At=0;At<E.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let F=i.get(E[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Ze(P){return Math.min(s.maxSamples,P.samples)}function Pt(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function gn(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function se(P,E){let Y=P.colorSpace,xt=P.format,ht=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==Fo&&Y!==ki&&(Ue.getTransfer(Y)===Ye?(xt!==bi||ht!==jn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",Y)),E}function pe(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Mt,this.resetTextureUnits=Z,this.getTextureUnits=Q,this.setTextureUnits=_t,this.setTexture2D=yt,this.setTexture2DArray=kt,this.setTexture3D=Ht,this.setTextureCube=Tt,this.rebindTextures=Ee,this.setupRenderTarget=De,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Pt,this.dispose=k}function Ub(n,t){function e(i,s=ki){let r,o=Ue.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ju)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zu)return n.BYTE;if(i===Ku)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===di)return n.HALF_FLOAT;if(i===ju)return n.ALPHA;if(i===Qu)return n.RGB;if(i===bi)return n.RGBA;if(i===ds)return n.DEPTH_COMPONENT;if(i===xs)return n.DEPTH_STENCIL;if(i===cc)return n.RED;if(i===hc)return n.RED_INTEGER;if(i===zs)return n.RG;if(i===uc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xc||i===yc||i===vc||i===_c||i===bc||i===pa||i===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xc||i===yc)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_c)return r.COMPRESSED_R11_EAC;if(i===bc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===pa)return r.COMPRESSED_RG11_EAC;if(i===Mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Nc||i===Fc||i===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ec)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ic)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===Oc||i===Bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===zc)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Hc||i===ma||i===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fn({vertexShader:zb,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Rf,m={},y=e.getContextAttributes(),b=null,_=null,S=[],w=[],v=new pt,M=null,A=null,R=new Kn;R.viewport=new en;let C=new Kn;C.viewport=new en;let D=[R,C],U=new tc,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let yt=S[tt];return yt===void 0&&(yt=new Wr,S[tt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(tt){let yt=S[tt];return yt===void 0&&(yt=new Wr,S[tt]=yt),yt.getGripSpace()},this.getHand=function(tt){let yt=S[tt];return yt===void 0&&(yt=new Wr,S[tt]=yt),yt.getHandSpace()};function X(tt){let yt=w.indexOf(tt.inputSource);if(yt===-1)return;let kt=S[yt];kt!==void 0&&(kt.update(tt.inputSource,tt.frame,c||o),kt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",B);for(let tt=0;tt<S.length;tt++){let yt=w[tt];yt!==null&&(w[tt]=null,S[tt].disconnect(yt))}I=null,k=null,g.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,_=null,Mt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),A!==null){let tt=A.camera;tt.fov=A.fov,tt.zoom=A.zoom,tt.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,Ht=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=y.stencil?xs:ds,Ht=y.stencil?fr:Bi);let Jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Jn(f.textureWidth,f.textureHeight,{format:bi,type:jn,depthTexture:new ms(f.textureWidth,f.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let kt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Jn(d.framebufferWidth,d.framebufferHeight,{format:bi,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(tt){for(let yt=0;yt<tt.removed.length;yt++){let kt=tt.removed[yt],Ht=w.indexOf(kt);Ht>=0&&(w[Ht]=null,S[Ht].disconnect(kt))}for(let yt=0;yt<tt.added.length;yt++){let kt=tt.added[yt],Ht=w.indexOf(kt);if(Ht===-1){for(let Jt=0;Jt<S.length;Jt++)if(Jt>=w.length){w.push(kt),Ht=Jt;break}else if(w[Jt]===null){w[Jt]=kt,Ht=Jt;break}if(Ht===-1)break}let Tt=S[Ht];Tt&&Tt.connect(kt)}}function V(tt,yt){yt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(yt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let yt=tt.near,kt=tt.far;g.texture!==null&&(g.depthNear>0&&(yt=g.depthNear),g.depthFar>0&&(kt=g.depthFar)),U.near=C.near=R.near=yt,U.far=C.far=R.far=kt,(I!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,k=U.far),U.layers.mask=tt.layers.mask|6,R.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let Ht=tt.parent,Tt=U.cameras;V(U,Ht);for(let Jt=0;Jt<Tt.length;Jt++)V(Tt[Jt],Ht);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&tt.isPerspectiveCamera&&(A={camera:tt,fov:tt.fov,zoom:tt.zoom}),Z(tt,U,Ht)};function Z(tt,yt,kt){kt===null?tt.matrix.copy(yt.matrixWorld):(tt.matrix.copy(kt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(yt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(yt.projectionMatrix),tt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=tr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(tt){return m[tt]};let Q=null;function _t(tt,yt){if(h=yt.getViewerPose(c||o),p=yt,h!==null){let kt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ht=!1;kt.length!==U.cameras.length&&(U.cameras.length=0,Ht=!0);for(let $t=0;$t<kt.length;$t++){let be=kt[$t],we=null;if(d!==null)we=d.getViewport(be);else{let gt=u.getViewSubImage(f,be);we=gt.viewport,$t===0&&(t.setRenderTargetTextures(_,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(_))}let ct=D[$t];ct===void 0&&(ct=new Kn,ct.layers.enable($t),ct.viewport=new en,D[$t]=ct),ct.matrix.fromArray(be.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(be.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(we.x,we.y,we.width,we.height),$t===0&&(U.matrix.copy(ct.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ht===!0&&U.cameras.push(ct)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let $t=u.getDepthInformation(kt[0]);$t&&$t.isValid&&$t.texture&&g.init($t,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let $t=0;$t<kt.length;$t++){let be=kt[$t].camera;if(be){let we=m[be];we||(we=new qo,m[be]=we);let ct=u.getCameraImage(be);we.sourceTexture=ct}}}}for(let kt=0;kt<S.length;kt++){let Ht=w[kt],Tt=S[kt];Ht!==null&&Tt!==void 0&&Tt.update(Ht,yt,c||o)}Q&&Q(tt,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Mt=new bp;Mt.setAnimationLoop(_t),this.setAnimationLoop=function(tt){Q=tt},this.dispose=function(){}}},Bb=new ee,Ip=new fe;Ip.set(-1,0,0,0,1,0,0,0,1);function kb(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,uf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Hn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Hn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ip),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Hn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hb(n,t,e,i){let s={},r={};function o(y,b){let _=b.program;i.uniformBlockBinding(y,_,s[y.id])}function a(y,b){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(y,S);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let b=n.createBuffer(),_=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,v=_.length;w<v;w++){let M=_[w];if(Array.isArray(M))for(let A=0,R=M.length;A<R;A++)h(M[A],w,A,S);else h(M,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,_,S){if(f(y,b,_,S)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let A=0;A<v.length;A++){let R=v[A],C=x(R,!0);u(R,y.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function u(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function f(y,b,_,S){let w=y.value,v=b+"_"+_;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);let M=S[v],A=!1;for(let R=0;R<w.length;R++)d(w[R],M,R)===!0&&(A=!0);return A}return d(w,S,v)}function d(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let S=b[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,_=0,S=16;for(let v=0,M=b.length;v<M;v++){let A=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,C=A.length;R<C;R++){let D=A[R],U=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(b[v])||Array.isArray(D.value),k=_;for(let H=0,B=U.length;H<B;H++){let V=U[H],Z=x(V,I),Q=_%S,_t=Q%Z.boundary,Mt=Q+_t;_+=_t,Mt!==0&&S-Mt<Z.storage&&(_+=S-Mt),H===0&&(k=_),_+=Z.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((_-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let w=_%S;return w>0&&(_+=S-w),y.__size=_,y.__cache={},this}function x(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):re("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let b=y.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function Vb(){return Yi===null&&(Yi=new nr(Gb,16,16,zs,di),Yi.name="DFG_LUT",Yi.minFilter=xn,Yi.magFilter=xn,Yi.wrapS=Vi,Yi.wrapT=Vi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Zc=class{constructor(t={}){let{canvas:e=H0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=jn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,g=new Set([fc,uc,hc]),m=new Set([jn,Bi,to,fr,ac,lc]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,w=null,v=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,D=null,U=null,I=null,k=null;this._outputColorSpace=Rn;let X=0,H=0,B=null,V=-1,Z=null,Q=new en,_t=new en,Mt=null,tt=new st(0),yt=0,kt=e.width,Ht=e.height,Tt=1,Jt=null,He=null,$t=new en(0,0,kt,Ht),be=new en(0,0,kt,Ht),we=!1,ct=new Is,gt=new Cl,mt=!1,Ut=!1,St=new ee,ge=new L,qt=new en,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return B===null?Tt:1}let O=i;function mn(T,z){return e.getContext(T,z)}let Te,Ze,Pt,gn,se,pe,P,E,Y,xt,ht,wt,It,rt,ot,At,F,lt,nt,Rt,bt,Et,jt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",zt,!1),O===null){let z="webgl2";if(O=mn(z,T),O===null)throw mn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(T){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),ue("WebGLRenderer: "+T.message),T}function Ae(){Te=new t_(O),Te.init(),bt=new Ub(O,Te),Ze=new Vv(O,Te,t,bt),Pt=new Nb(O,Te),Ze.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),I=O.createFramebuffer(),k=O.createFramebuffer(),gn=new i_(O),se=new _b,pe=new Fb(O,Te,Pt,se,Ze,bt,gn),P=new Qv(R),E=new r1(O),Et=new Hv(O,E),Y=new e_(O,E,gn,Et),xt=new r_(O,Y,E,Et,gn),lt=new s_(O,Ze,pe),ot=new Wv(se),ht=new vb(R,P,Te,Ze,Et,ot),wt=new kb(R,se),It=new Mb,rt=new Rb(Te),F=new kv(R,P,Pt,xt,p,l),At=new Db(R,xt,Ze),jt=new Hb(O,gn,Ze,Pt),nt=new Gv(O,Te,gn),Rt=new n_(O,Te,gn),gn.programs=ht.programs,R.capabilities=Ze,R.extensions=Te,R.properties=se,R.renderLists=It,R.shadowMap=At,R.state=Pt,R.info=gn}x!==jn&&(A=new a_(x,e.width,e.height,a,s,r));let vt=new Cf(R,O);this.xr=vt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(T){T!==void 0&&(Tt=T,this.setSize(kt,Ht,!1))},this.getSize=function(T){return T.set(kt,Ht)},this.setSize=function(T,z,j=!0){if(vt.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=T,Ht=z,e.width=Math.floor(T*Tt),e.height=Math.floor(z*Tt),j===!0&&(e.style.width=T+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(kt*Tt,Ht*Tt).floor()},this.setDrawingBufferSize=function(T,z,j){kt=T,Ht=z,Tt=j,e.width=Math.floor(T*j),e.height=Math.floor(z*j),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===jn){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy($t)},this.setViewport=function(T,z,j,q){T.isVector4?$t.set(T.x,T.y,T.z,T.w):$t.set(T,z,j,q),Pt.viewport(Q.copy($t).multiplyScalar(De()).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,z,j,q){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,z,j,q),Pt.scissor(_t.copy(be).multiplyScalar(De()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(T){Pt.setScissorTest(we=T)},this.setOpaqueSort=function(T){Jt=T},this.setTransparentSort=function(T){He=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,j=!0){let q=0;if(T){let K=!1;if(B!==null){let Lt=B.texture.format;K=g.has(Lt)}if(K){let Lt=B.texture.type,Gt=m.has(Lt),Ct=F.getClearColor(),Ot=F.getClearAlpha(),Yt=Ct.r,xe=Ct.g,Ne=Ct.b;Gt?(y[0]=Yt,y[1]=xe,y[2]=Ne,y[3]=Ot,O.clearBufferuiv(O.COLOR,0,y)):(b[0]=Yt,b[1]=xe,b[2]=Ne,b[3]=Ot,O.clearBufferiv(O.COLOR,0,b))}else q|=O.COLOR_BUFFER_BIT}z&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),F.dispose(),It.dispose(),rt.dispose(),pe.dispose(),se.dispose(),P.dispose(),xt.dispose(),Y.dispose(),Et.dispose(),jt.dispose(),ht.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",pd),vt.removeEventListener("sessionend",md),qs.stop()};function ie(T){T.preventDefault(),rf("WebGLRenderer: Context Lost."),C=!0}function Se(){rf("WebGLRenderer: Context Restored."),C=!1;let T=gn.autoReset,z=At.enabled,j=At.autoUpdate,q=At.needsUpdate,K=At.type;Ae(),gn.autoReset=T,At.enabled=z,At.autoUpdate=j,At.needsUpdate=q,At.type=K}function zt(T){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ke(T){let z=T.target;z.removeEventListener("dispose",Ke),Nn(z)}function Nn(T){Ss(T),se.remove(T)}function Ss(T){let z=se.get(T).programs;z!==void 0&&(z.forEach(function(j){ht.releaseProgram(j)}),T.isShaderMaterial&&ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,j,q,K,Lt){z===null&&(z=Me);let Gt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ct=Dg(T,z,j,q,K);Pt.setMaterial(q,Gt);let Ot=j.index,Yt=1;if(q.wireframe===!0){if(Ot=Y.getWireframeAttribute(j),Ot===void 0)return;Yt=2}let xe=j.drawRange,Ne=j.attributes.position,Vt=xe.start*Yt,Fe=(xe.start+xe.count)*Yt;Lt!==null&&(Vt=Math.max(Vt,Lt.start*Yt),Fe=Math.min(Fe,(Lt.start+Lt.count)*Yt)),Ot!==null?(Vt=Math.max(Vt,0),Fe=Math.min(Fe,Ot.count)):Ne!=null&&(Vt=Math.max(Vt,0),Fe=Math.min(Fe,Ne.count));let Mn=Fe-Vt;if(Mn<0||Mn===1/0)return;Et.setup(K,q,Ct,j,Ot);let tn,Qe=nt;if(Ot!==null&&(tn=E.get(Ot),Qe=Rt,Qe.setIndex(tn)),K.isMesh)q.wireframe===!0?(Pt.setLineWidth(q.wireframeLinewidth*De()),Qe.setMode(O.LINES)):Qe.setMode(O.TRIANGLES);else if(K.isLine){let Xn=q.linewidth;Xn===void 0&&(Xn=1),Pt.setLineWidth(Xn*De()),K.isLineSegments?Qe.setMode(O.LINES):K.isLineLoop?Qe.setMode(O.LINE_LOOP):Qe.setMode(O.LINE_STRIP)}else K.isPoints?Qe.setMode(O.POINTS):K.isSprite&&Qe.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Qe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Xn=K._multiDrawStarts,Wt=K._multiDrawCounts,ri=K._multiDrawCount,Ve=Ot?E.get(Ot).bytesPerElement:1,Ys=se.get(q).currentProgram.getUniforms();for(let qn=0;qn<ri;qn++)Ys.setValue(O,"_gl_DrawID",qn),Qe.render(Xn[qn]/Ve,Wt[qn])}else if(K.isInstancedMesh)Qe.renderInstances(Vt,Mn,K.count);else if(j.isInstancedBufferGeometry){let Xn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Wt=Math.min(j.instanceCount,Xn);Qe.renderInstances(Vt,Mn,Wt)}else Qe.render(Vt,Mn)};function dd(T,z,j,q){D!==null&&T.isNodeMaterial&&D.setObject(q,T),mt===!0&&ot.setState(T,j,!1),T.transparent===!0&&T.side===On&&T.forceSinglePass===!1?(T.side=Hn,T.needsUpdate=!0,_o(T,z,q),T.side=Us,T.needsUpdate=!0,_o(T,z,q),T.side=On):_o(T,z,q)}this.compile=function(T,z,j=null){j===null&&(j=T),D!==null&&D.renderStart(T,z,j),w=rt.get(j),w.init(z),M.push(w),j.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),T!==j&&T.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Ut=this.localClippingEnabled,mt=ot.init(this.clippingPlanes,Ut),mt===!0&&ot.setGlobalState(this.clippingPlanes,z),D!==null&&At.render(w.state.shadowsArray,j,z);let q=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Lt=K.material;if(Lt)if(Array.isArray(Lt))for(let Gt=0;Gt<Lt.length;Gt++){let Ct=Lt[Gt];dd(Ct,j,z,K),q.add(Ct)}else dd(Lt,j,z,K),q.add(Lt)}),w=M.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(T,z,j=null){let q=this.compile(T,z,j);return new Promise(K=>{function Lt(){if(q.forEach(function(Gt){let Ot=se.get(Gt).currentProgram;(Ot===void 0||Ot.isReady())&&q.delete(Gt)}),q.size===0){K(T);return}setTimeout(Lt,10)}Te.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let $h=null;function Ig(T){$h&&$h(T)}function pd(){qs.stop()}function md(){qs.start()}let qs=new bp;qs.setAnimationLoop(Ig),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(T){$h=T,vt.setAnimationLoop(T),T===null?qs.stop():qs.start()},vt.addEventListener("sessionstart",pd),vt.addEventListener("sessionend",md),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(T,z);let j=vt.enabled===!0&&vt.isPresenting===!0,q=A!==null&&(B===null||j)&&A.begin(R,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(z),z=vt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,z,B),w=rt.get(T,M.length),w.init(z),w.state.textureUnits=pe.getTextureUnits(),M.push(w),St.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?gt.setFromArrayCamera(z):ct.setFromProjectionMatrix(St,Ei,z.reversedDepth),Ut=this.localClippingEnabled,mt=ot.init(this.clippingPlanes,Ut),S=It.get(T,v.length),S.init(),v.push(S),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Gt=R.xr.getDepthSensingMesh();Gt!==null&&jh(Gt,z,-1/0,R.sortObjects)}jh(T,z,0,R.sortObjects),S.finish(),D!==null&&D.updateLights(w.state.lightsArray),R.sortObjects===!0&&S.sort(Jt,He),Ee=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ee&&F.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ot.beginShadows();let K=w.state.shadowsArray;if(At.render(K,T,z),mt===!0&&ot.endShadows(),(q&&A.hasRenderPass())===!1){let Gt=S.opaque,Ct=S.transmissive;if(w.setupLights(),z.isArrayCamera){let Ot=z.cameras;if(Ct.length>0)for(let Yt=0,xe=Ot.length;Yt<xe;Yt++){let Ne=Ot[Yt];xd(Gt,Ct,T,Ne)}Ee&&F.render(T);for(let Yt=0,xe=Ot.length;Yt<xe;Yt++){let Ne=Ot[Yt];gd(S,T,Ne,Ne.viewport)}}else Ct.length>0&&xd(Gt,Ct,T,z),Ee&&F.render(T),gd(S,T,z)}B!==null&&H===0&&(pe.updateMultisampleRenderTarget(B),pe.updateRenderTargetMipmap(B)),q&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,z),Et.resetDefaultState(),V=-1,Z=null,M.pop(),M.length>0?(w=M[M.length-1],pe.setTextureUnits(w.state.textureUnits),mt===!0&&ot.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,D!==null&&D.renderEnd()};function jh(T,z,j,q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Gt=z.isArrayCamera?gt:ct;if(!T.frustumCulled||T.intersectsFrustum(Gt)){q&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);let Ct=xt.update(T),Ot=T.material;Ot.visible&&S.push(T,Ct,Ot,j,qt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Gt=z.isArrayCamera?gt:ct;if(!T.frustumCulled||T.intersectsFrustum(Gt)){let Ct=xt.update(T),Ot=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),qt.copy(Ct.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(Ot)){let Yt=Ct.groups;for(let xe=0,Ne=Yt.length;xe<Ne;xe++){let Vt=Yt[xe],Fe=Ot[Vt.materialIndex];Fe&&Fe.visible&&S.push(T,Ct,Fe,j,qt.z,Vt,z)}}else Ot.visible&&S.push(T,Ct,Ot,j,qt.z,null,z)}}}let Lt=T.children;for(let Gt=0,Ct=Lt.length;Gt<Ct;Gt++)jh(Lt[Gt],z,j,q)}function gd(T,z,j,q){let{opaque:K,transmissive:Lt,transparent:Gt}=T;w.setupLightsView(j),mt===!0&&ot.setGlobalState(R.clippingPlanes,j),q&&Pt.viewport(Q.copy(q)),K.length>0&&ka(K,z,j),Lt.length>0&&ka(Lt,z,j),Gt.length>0&&ka(Gt,z,j),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function xd(T,z,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Vt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Jn(1,1,{generateMipmaps:!0,type:Vt?di:jn,minFilter:Oi,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let Lt=w.state.transmissionRenderTarget[q.id],Gt=q.viewport||Q;Lt.setSize(Gt.z*R.transmissionResolutionScale,Gt.w*R.transmissionResolutionScale);let Ct=R.getRenderTarget(),Ot=R.getActiveCubeFace(),Yt=R.getActiveMipmapLevel();R.setRenderTarget(Lt),R.getClearColor(tt),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),Ee&&F.render(j);let xe=R.toneMapping;R.toneMapping=qi;let Ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),mt===!0&&ot.setGlobalState(R.clippingPlanes,q),ka(T,j,q),pe.updateMultisampleRenderTarget(Lt),pe.updateRenderTargetMipmap(Lt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Fe=0,Mn=z.length;Fe<Mn;Fe++){let tn=z[Fe],{object:Qe,geometry:Xn,material:Wt,group:ri}=tn;if(Wt.side===On&&Qe.layers.test(q.layers)){let Ve=Wt.side;Wt.side=Hn,Wt.needsUpdate=!0,yd(Qe,j,q,Xn,Wt,ri),Wt.side=Ve,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(pe.updateMultisampleRenderTarget(Lt),pe.updateRenderTargetMipmap(Lt))}R.setRenderTarget(Ct,Ot,Yt),R.setClearColor(tt,yt),Ne!==void 0&&(q.viewport=Ne),R.toneMapping=xe}function ka(T,z,j){let q=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Lt=T.length;K<Lt;K++){let Gt=T[K],{object:Ct,geometry:Ot,group:Yt}=Gt,xe=Gt.material;xe.allowOverride===!0&&q!==null&&(xe=q),Ct.layers.test(j.layers)&&yd(Ct,z,j,Ot,xe,Yt)}}function yd(T,z,j,q,K,Lt){D!==null&&K.isNodeMaterial&&D.setObject(T,K),T.onBeforeRender(R,z,j,q,K,Lt),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(R,z,j,q,T,Lt),K.transparent===!0&&K.side===On&&K.forceSinglePass===!1?(K.side=Hn,K.needsUpdate=!0,R.renderBufferDirect(j,z,q,K,T,Lt),K.side=Us,K.needsUpdate=!0,R.renderBufferDirect(j,z,q,K,T,Lt),K.side=On):R.renderBufferDirect(j,z,q,K,T,Lt),T.onAfterRender(R,z,j,q,K,Lt)}function vd(T){let z=0;for(let j of T)j.texture!==null&&z++;return z}function _o(T,z,j){z.isScene!==!0&&(z=Me);let q=se.get(T),K=w.state.lights,Lt=w.state.shadowsArray,Gt=K.state.version,Ct=ht.getParameters(T,K.state,Lt,z,j,w.state.lightProbeGridArray),Ot=ht.getProgramCacheKey(Ct),Yt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let xe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=P.get(T.envMap||q.environment,xe),q.envMapRotation=q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",Ke),Yt=new Map,q.programs=Yt,q.programVariants=new Map);let Ne=Yt.get(Ot);if(Ne!==void 0){if(q.currentProgram===Ne&&q.lightsStateVersion===Gt)return bd(T,Ct),Ne}else Ct.uniforms=ht.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,j,Ct),T.onBeforeCompile(Ct,R),Ne=ht.acquireProgram(Ct,Ot),Yt.set(Ot,Ne),q.uniforms=Ct.uniforms;let Vt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=ot.uniform),bd(T,Ct),q.needsLights=Fg(T),q.lightsStateVersion=Gt,q.needsLights&&(Vt.ambientLightColor.value=K.state.ambient,Vt.lightProbe.value=K.state.probe,Vt.sunLights.value=K.state.sun,Vt.sunLightShadows.value=K.state.sunShadow,Vt.directionalLights.value=K.state.directional,Vt.directionalLightShadows.value=K.state.directionalShadow,Vt.spotLights.value=K.state.spot,Vt.spotLightShadows.value=K.state.spotShadow,Vt.rectAreaLights.value=K.state.rectArea,Vt.ltc_1.value=K.state.rectAreaLTC1,Vt.ltc_2.value=K.state.rectAreaLTC2,Vt.pointLights.value=K.state.point,Vt.pointLightShadows.value=K.state.pointShadow,Vt.hemisphereLights.value=K.state.hemi,Vt.sunShadowMatrix.value=K.state.sunShadowMatrix,Vt.sunShadowCascade.value=K.state.sunShadowCascade,Vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Vt.spotLightMatrix.value=K.state.spotLightMatrix,Vt.spotLightMap.value=K.state.spotLightMap,Vt.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=vd(w.state.lightProbeGridArray),q.currentProgram=Ne,q.uniformsList=null,Ne}function Lg(T,z,j,q,K){let Lt=se.get(T),Gt=Lt.currentProgram.id+","+q+","+K,Ct=Lt.programVariants.get(Gt);return Ct===void 0?(Ct=_o(T,z,j),Lt.programVariants.set(Gt,Ct)):(Lt.currentProgram=Ct,Lt.uniformsList=null,Lt.outputColorSpace=q,Lt.toneMapping=K),Ct}function _d(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=eo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function bd(T,z){let j=se.get(T);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function Dg(T,z,j,q,K){z.isScene!==!0&&(z=Me),pe.resetTextureUnits();let Lt=z.fog,Gt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Ct=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ue.workingColorSpace,Ot=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Yt=P.get(q.envMap||Gt,Ot),xe=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ne=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!j.morphAttributes.position,Fe=!!j.morphAttributes.normal,Mn=!!j.morphAttributes.color,tn=qi;q.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(tn=R.toneMapping);let Qe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Xn=Qe!==void 0?Qe.length:0,Wt=se.get(q),ri=w.state.lights;if(mt===!0&&(Ut===!0||T!==Z)){let hn=T===Z&&q.id===V;ot.setState(q,T,hn)}let Ve=!1,Ys=!1;q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==ri.state.version||K.isBatchedMesh&&Wt.batching===!1||!K.isBatchedMesh&&Wt.batching===!0||K.isBatchedMesh&&Wt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Wt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Wt.instancing===!1||!K.isInstancedMesh&&Wt.instancing===!0||K.isSkinnedMesh&&Wt.skinning===!1||!K.isSkinnedMesh&&Wt.skinning===!0||K.isInstancedMesh&&Wt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Wt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Wt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Wt.instancingMorph===!1&&K.morphTexture!==null||Wt.envMap!==Yt||q.fog===!0&&Wt.fog!==Lt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ot.numPlanes||Wt.numIntersection!==ot.numIntersection)||Wt.vertexAlphas!==xe||Wt.vertexTangents!==Ne||Wt.morphTargets!==Vt||Wt.morphNormals!==Fe||Wt.morphColors!==Mn||Wt.morphTargetsCount!==Xn||Wt.numLightProbeGrids!==vd(w.state.lightProbeGridArray)?Ve=!0:(Wt.outputColorSpace!==Ct||Wt.toneMapping!==tn)&&(Ys=!0):(Ve=!0,Wt.__version=q.version);let qn=Wt.currentProgram;(Ve===!0||Ys===!0)&&(qn=Ys===!0?Lg(q,z,K,Ct,tn):_o(q,z,K),D&&q.isNodeMaterial&&D.onUpdateProgram(q,qn,Wt));let Ha=!1,ws=!1,Zs=!1,Be=qn.getUniforms(),kn=Wt.uniforms;if(Pt.useProgram(qn.program)&&(Ha=!0,ws=!0,Zs=!0),q.id!==V&&(V=q.id,ws=!0),Ha||Z!==T){Pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Be.setValue(O,"projectionMatrix",T.projectionMatrix),Be.setValue(O,"viewMatrix",T.matrixWorldInverse);let Fn=Be.map.cameraPosition;Fn!==void 0&&Fn.setValue(O,ge.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&Be.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Be.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,ws=!0,Zs=!0)}if(Wt.needsLights&&(ri.state.sunShadowMap.length>0&&Be.setValue(O,"sunShadowMap",ri.state.sunShadowMap,pe),ri.state.directionalShadowMap.length>0&&Be.setValue(O,"directionalShadowMap",ri.state.directionalShadowMap,pe),ri.state.spotShadowMap.length>0&&Be.setValue(O,"spotShadowMap",ri.state.spotShadowMap,pe),ri.state.pointShadowMap.length>0&&Be.setValue(O,"pointShadowMap",ri.state.pointShadowMap,pe)),K.isSkinnedMesh){Be.setOptional(O,K,"bindMatrix"),Be.setOptional(O,K,"bindMatrixInverse");let hn=K.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Be.setValue(O,"boneTexture",hn.boneTexture,pe))}K.isBatchedMesh&&(Be.setOptional(O,K,"batchingTexture"),Be.setValue(O,"batchingTexture",K._matricesTexture,pe),Be.setOptional(O,K,"batchingIdTexture"),Be.setValue(O,"batchingIdTexture",K._indirectTexture,pe),Be.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&Be.setValue(O,"batchingColorTexture",K._colorsTexture,pe));let Di=j.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&lt.update(K,j,qn),(ws||Wt.receiveShadow!==K.receiveShadow)&&(Wt.receiveShadow=K.receiveShadow,Be.setValue(O,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(kn.envMapIntensity.value=z.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=Vb()),ws){if(Be.setValue(O,"toneMappingExposure",R.toneMappingExposure),Wt.needsLights&&Ng(kn,Zs),Lt&&q.fog===!0&&wt.refreshFogUniforms(kn,Lt),wt.refreshMaterialUniforms(kn,q,Tt,Ht,w.state.transmissionRenderTarget[T.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let hn=_,Fn=0;for(let os of w.state.lightProbeGridArray)os.texture!==null&&(hn.textures[Fn]=os.texture,hn.min[Fn]=os.boundingBox.min,hn.max[Fn]=os.boundingBox.max,hn.resolution[Fn]=os.resolution,Fn++);for(let os in hn)hn[os].length=Fn;kn.probesSH.value=hn.textures,kn.probesMin.value=hn.min,kn.probesMax.value=hn.max,kn.probesResolution.value=hn.resolution}eo.upload(O,_d(Wt),kn,pe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(eo.upload(O,_d(Wt),kn,pe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Be.setValue(O,"center",K.center),Be.setValue(O,"modelViewMatrix",K.modelViewMatrix),Be.setValue(O,"normalMatrix",K.normalMatrix),Be.setValue(O,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let hn=q.uniformsGroups;for(let Fn=0,os=hn.length;Fn<os;Fn++){let Sd=hn[Fn];jt.update(Sd,qn),jt.bind(Sd,qn)}}return qn}function Ng(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function Fg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,z,j){let q=se.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),se.get(T.texture).__webglTexture=z,se.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:j,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let j=se.get(T);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,j=0){B=T,X=z,H=j;let q=null,K=!1,Lt=!1;if(T){let Ct=se.get(T);if(Ct.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(O.FRAMEBUFFER,Ct.__webglFramebuffer),Q.copy(T.viewport),_t.copy(T.scissor),Mt=T.scissorTest,Pt.viewport(Q),Pt.scissor(_t),Pt.setScissorTest(Mt),V=-1;return}else if(Ct.__webglFramebuffer===void 0)pe.setupRenderTarget(T);else if(Ct.__hasExternalTextures)pe.rebindTextures(T,se.get(T.texture).__webglTexture,se.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let xe=T.depthTexture;if(Ct.__boundDepthTexture!==xe){if(xe!==null&&se.has(xe)&&(T.width!==xe.image.width||T.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(T)}}let Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Lt=!0);let Yt=se.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[z])?q=Yt[z][j]:q=Yt[z],K=!0):T.samples>0&&pe.useMultisampledRTT(T)===!1?q=se.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?q=Yt[j]:q=Yt,Q.copy(T.viewport),_t.copy(T.scissor),Mt=T.scissorTest}else Q.copy($t).multiplyScalar(Tt).floor(),_t.copy(be).multiplyScalar(Tt).floor(),Mt=we;if(j!==0&&(q=U),Pt.bindFramebuffer(O.FRAMEBUFFER,q)&&Pt.drawBuffers(T,q),Pt.viewport(Q),Pt.scissor(_t),Pt.setScissorTest(Mt),K){let Ct=se.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,j)}else if(Lt){let Ct=z;for(let Ot=0;Ot<T.textures.length;Ot++){let Yt=se.get(T.textures[Ot]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ot,Yt.__webglTexture,j,Ct)}}else if(T!==null&&j!==0){let Ct=se.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,j)}V=-1};function Md(T){let z=se.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Ze.textureFormatReadable(T.format),z.__typeReadable=Ze.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,j,q,K,Lt,Gt,Ct=0){if(!(T&&T.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){Pt.bindFramebuffer(O.FRAMEBUFFER,Ot);try{let Yt=T.textures[Ct],xe=Yt.format,Ne=Yt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let Vt=Md(Yt);if(Vt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-q&&j>=0&&j<=T.height-K&&O.readPixels(z,j,q,K,bt.convert(xe),bt.convert(Ne),Lt)}finally{let Yt=B!==null?se.get(B).__webglFramebuffer:null;Pt.bindFramebuffer(O.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,z,j,q,K,Lt,Gt,Ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=se.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ot=Ot[Gt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(z>=0&&z<=T.width-q&&j>=0&&j<=T.height-K){Pt.bindFramebuffer(O.FRAMEBUFFER,Ot);let Yt=T.textures[Ct],xe=Yt.format,Ne=Yt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let Vt=Md(Yt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.bufferData(O.PIXEL_PACK_BUFFER,Lt.byteLength,O.STREAM_READ),O.readPixels(z,j,q,K,bt.convert(xe),bt.convert(Ne),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Mn=B!==null?se.get(B).__webglFramebuffer:null;Pt.bindFramebuffer(O.FRAMEBUFFER,Mn);let tn=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await V0(O,tn,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Fe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Lt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Fe),O.deleteSync(tn),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,j=0){let q=Math.pow(2,-j),K=Math.floor(T.image.width*q),Lt=Math.floor(T.image.height*q),Gt=z!==null?z.x:0,Ct=z!==null?z.y:0;pe.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Gt,Ct,K,Lt),Pt.unbindTexture()},this.copyTextureToTexture=function(T,z,j=null,q=null,K=0,Lt=0){let Gt,Ct,Ot,Yt,xe,Ne,Vt,Fe,Mn,tn=T.isCompressedTexture?T.mipmaps[Lt]:T.image;if(j!==null)Gt=j.max.x-j.min.x,Ct=j.max.y-j.min.y,Ot=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,xe=j.min.y,Ne=j.isBox3?j.min.z:0;else{let Be=Math.pow(2,-K);Gt=Math.floor(tn.width*Be),Ct=Math.floor(tn.height*Be),T.isDataArrayTexture?Ot=tn.depth:T.isData3DTexture?Ot=Math.floor(tn.depth*Be):Ot=1,Yt=0,xe=0,Ne=0}q!==null?(Vt=q.x,Fe=q.y,Mn=q.z):(Vt=0,Fe=0,Mn=0);let Qe=bt.convert(z.format),Xn=bt.convert(z.type),Wt;z.isData3DTexture?(pe.setTexture3D(z,0),Wt=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(pe.setTexture2DArray(z,0),Wt=O.TEXTURE_2D_ARRAY):(pe.setTexture2D(z,0),Wt=O.TEXTURE_2D),Pt.activeTexture(O.TEXTURE0),Pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),Pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Pt.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let ri=Pt.getParameter(O.UNPACK_ROW_LENGTH),Ve=Pt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ys=Pt.getParameter(O.UNPACK_SKIP_PIXELS),qn=Pt.getParameter(O.UNPACK_SKIP_ROWS),Ha=Pt.getParameter(O.UNPACK_SKIP_IMAGES);Pt.pixelStorei(O.UNPACK_ROW_LENGTH,tn.width),Pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,tn.height),Pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),Pt.pixelStorei(O.UNPACK_SKIP_ROWS,xe),Pt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ne);let ws=T.isDataArrayTexture||T.isData3DTexture,Zs=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Be=se.get(T),kn=se.get(z),Di=se.get(Be.__renderTarget),hn=se.get(kn.__renderTarget);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,Di.__webglFramebuffer),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let Fn=0;Fn<Ot;Fn++)ws&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,se.get(T).__webglTexture,K,Ne+Fn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,se.get(z).__webglTexture,Lt,Mn+Fn)),O.blitFramebuffer(Yt,xe,Yt+Gt,xe+Ct,Vt,Fe,Vt+Gt,Fe+Ct,O.DEPTH_BUFFER_BIT,O.NEAREST);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||se.has(T)){let Be=se.get(T),kn=se.get(z);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,I),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Di=0;Di<Ot;Di++)ws?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Be.__webglTexture,K,Ne+Di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,K),Zs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,kn.__webglTexture,Lt,Mn+Di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,kn.__webglTexture,Lt),K!==0?O.blitFramebuffer(Yt,xe,Yt+Gt,xe+Ct,Vt,Fe,Vt+Gt,Fe+Ct,O.COLOR_BUFFER_BIT,O.NEAREST):Zs?O.copyTexSubImage3D(Wt,Lt,Vt,Fe,Mn+Di,Yt,xe,Gt,Ct):O.copyTexSubImage2D(Wt,Lt,Vt,Fe,Yt,xe,Gt,Ct);Pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Zs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Wt,Lt,Vt,Fe,Mn,Gt,Ct,Ot,Qe,Xn,tn.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Wt,Lt,Vt,Fe,Mn,Gt,Ct,Ot,Qe,tn.data):O.texSubImage3D(Wt,Lt,Vt,Fe,Mn,Gt,Ct,Ot,Qe,Xn,tn):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Lt,Vt,Fe,Gt,Ct,Qe,Xn,tn.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Lt,Vt,Fe,tn.width,tn.height,Qe,tn.data):O.texSubImage2D(O.TEXTURE_2D,Lt,Vt,Fe,Gt,Ct,Qe,Xn,tn);Pt.pixelStorei(O.UNPACK_ROW_LENGTH,ri),Pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ve),Pt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ys),Pt.pixelStorei(O.UNPACK_SKIP_ROWS,qn),Pt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ha),Lt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&O.generateMipmap(Wt),Pt.unbindTexture()},this.initRenderTarget=function(T){se.get(T).__webglFramebuffer===void 0&&pe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pe.setTextureCube(T,0):T.isData3DTexture?pe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pe.setTexture2DArray(T,0):pe.setTexture2D(T,0),Pt.unbindTexture()},this.resetState=function(){X=0,H=0,B=null,Pt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var vn=[{id:"pines",name:"Whispering Pines",sub:"Morning in the evergreen forest",icon:"P",accent:"#5fb86a",music:{root:57,scale:"major",bpm:84,wave:"triangle",pad:"warm"},atmo:{skyTop:4165608,horizon:13625599,fog:13493494,fogNear:30,fogFar:470,sunColor:16773330,sun:3.1,el:36,az:120,hemiSky:10801919,hemiGround:5206080,hemi:1.25,stars:0,aurora:0,cloud:16777215,cloudAmount:.8,exposure:1,lamp:0,bloom:.4,sat:1.06,contrast:.1,vig:.18}},{id:"amber",name:"Amber Hollow",sub:"Golden hour among the maples",icon:"A",accent:"#ec9a3c",music:{root:52,scale:"dorian",bpm:76,wave:"triangle",pad:"warm"},atmo:{skyTop:4946120,horizon:16766882,fog:15780760,fogNear:28,fogFar:450,sunColor:16757342,sun:3.3,el:15,az:245,hemiSky:16766120,hemiGround:8409132,hemi:1.15,stars:0,aurora:0,cloud:16767152,cloudAmount:.6,exposure:1,lamp:.1,bloom:.5,sat:1.08,contrast:.12,vig:.22}},{id:"frost",name:"Frostpeak",sub:"Blue hour under the northern lights",icon:"F",accent:"#8fd3ff",music:{root:62,scale:"lydian",bpm:66,wave:"sine",pad:"glass"},atmo:{skyTop:397110,horizon:8825052,fog:9810136,fogNear:22,fogFar:420,sunColor:16765156,sun:1.7,el:8,az:200,hemiSky:10138864,hemiGround:11453154,hemi:1.5,stars:.85,aurora:1,cloud:11846894,cloudAmount:.35,exposure:1.05,lamp:.45,bloom:.55,sat:1,contrast:.12,vig:.22}},{id:"canyon",name:"Red Rock Canyon",sub:"High noon over the painted desert",icon:"R",accent:"#e0703a",music:{root:50,scale:"phrygian",bpm:92,wave:"sawtooth",pad:"dry"},atmo:{skyTop:3114720,horizon:16770752,fog:15782822,fogNear:45,fogFar:520,sunColor:16774108,sun:3.7,el:62,az:185,hemiSky:13690623,hemiGround:11035706,hemi:1.2,stars:0,aurora:0,cloud:16777215,cloudAmount:.25,exposure:1,lamp:0,bloom:.3,sat:1.08,contrast:.14,vig:.2}},{id:"cove",name:"Sunset Cove",sub:"Palm shores and a burning horizon",icon:"C",accent:"#ff7a59",music:{root:55,scale:"mixolydian",bpm:88,wave:"triangle",pad:"warm"},atmo:{skyTop:2834320,horizon:16749920,fog:16757895,fogNear:35,fogFar:500,sunColor:16751184,sun:2.9,el:7,az:285,hemiSky:16765628,hemiGround:5009544,hemi:1.35,stars:.05,aurora:0,cloud:16751242,cloudAmount:.7,exposure:1,lamp:.2,bloom:.6,sat:1.1,contrast:.12,vig:.24}},{id:"candy",name:"Candy Meadows",sub:"Gumdrop hills and rainbow gates",icon:"S",accent:"#ff7ac8",music:{root:60,scale:"pentatonic",bpm:108,wave:"sine",pad:"glass"},atmo:{skyTop:8177919,horizon:16765166,fog:16766448,fogNear:30,fogFar:440,sunColor:16773368,sun:2.9,el:46,az:150,hemiSky:16767231,hemiGround:10939594,hemi:1.45,stars:0,aurora:0,cloud:16770303,cloudAmount:.9,exposure:1.05,lamp:0,bloom:.4,sat:1.12,contrast:.08,vig:.12}},{id:"neon",name:"Neon Metropolis",sub:"Elevated rails above a sleepless city",icon:"N",accent:"#c06bff",music:{root:57,scale:"minorPent",bpm:100,wave:"sawtooth",pad:"dry"},atmo:{skyTop:263452,horizon:4987502,fog:2756680,fogNear:22,fogFar:430,sunColor:9677055,sun:1.1,el:32,az:35,hemiSky:6710976,hemiGround:3021914,hemi:1.3,stars:.45,aurora:0,cloud:5909120,cloudAmount:.4,exposure:1.1,lamp:1,bloom:.75,sat:1.1,contrast:.16,vig:.28}},{id:"hollow",name:"Hollow Hallow",sub:"Mist, moonlight and friendly ghosts",icon:"H",accent:"#7be0b0",music:{root:47,scale:"harmonicMinor",bpm:62,wave:"sine",pad:"glass"},atmo:{skyTop:132106,horizon:1652288,fog:1123888,fogNear:10,fogFar:230,sunColor:12575487,sun:1.25,el:36,az:300,hemiSky:6986924,hemiGround:2241578,hemi:1.4,stars:1,aurora:0,cloud:1847352,cloudAmount:.5,exposure:1.15,lamp:.9,bloom:.85,sat:1.02,contrast:.16,vig:.3}}],Pf=[.125,.125,.125,.125,.125,.125,.125,.125],Lp=[260,220,260,260,340,260,240,300],If={R0:1620,terms:[[2,215,.4],[3,150,2.1],[4,82,4],[5,52,1],[7,30,5.2]],wiggle:{k:15,amp:62,phase:1.7},windiness:[.3,.8,1,.35,.12,.5,.15,.6]},Dp=[[0,26],[.06,28],[.125,34],[.19,44],[.25,54],[.3,64],[.345,72],[.39,70],[.44,58],[.5,36],[.545,19],[.58,12],[.625,12.5],[.69,16],[.75,22],[.82,26],[.875,25],[.94,27],[1,26]],Xe=6,$c={stations:[{u:.038,zone:0},{u:.184,zone:1},{u:.276,zone:2},{u:.404,zone:3},{u:.526,zone:4},{u:.668,zone:5},{u:.793,zone:6},{u:.924,zone:7}],bridges:[{id:"river",u0:.092,u1:.1125,style:"wood",depth:14,water:!0,zone:0},{id:"gorge",u0:.442,u1:.478,style:"steel",depth:62,water:!0,zone:3},{id:"sea",u0:.556,u1:.604,style:"stone",depth:0,water:!1,zone:4},{id:"city",u0:.755,u1:.872,style:"city",depth:15,water:!1,zone:6}],tunnels:[{id:"amber",u0:.147,u1:.1585,style:"rock",zone:1},{id:"ice",u0:.312,u1:.3455,style:"ice",zone:2},{id:"gum",u0:.706,u1:.7195,style:"candy",zone:5}]};var J=Math.PI*2,Dt=(n,t,e)=>n<t?t:n>e?e:n,Qt=(n,t,e)=>n+(t-n)*e,ti=(n,t)=>(n%t+t)%t;var ut=(n,t,e)=>{let i=Dt((e-n)/(t-n),0,1);return i*i*(3-2*i)};var ln=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i));var Op=(n,t,e)=>n<t?Math.min(n+e,t):Math.max(n-e,t);function me(n){let t=n>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ba(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),(e^e>>>16)>>>0}var ke=(n,t)=>ba(n|0,t|0)/4294967296,jc=[1,-1,1,-1,1,-1,0,0],Qc=[1,1,-1,-1,0,0,1,-1];function Ie(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*s*(s*(s*6-15)+10),a=r*r*r*(r*(r*6-15)+10),l=ba(e,i)&7,c=ba(e+1,i)&7,h=ba(e,i+1)&7,u=ba(e+1,i+1)&7,f=jc[l]*s+Qc[l]*r,d=jc[c]*(s-1)+Qc[c]*r,p=jc[h]*s+Qc[h]*(r-1),x=jc[u]*(s-1)+Qc[u]*(r-1),g=f+(d-f)*o,m=p+(x-p)*o;return(g+(m-g)*a)*1.15}function $i(n,t,e=4,i=2.03,s=.5){let r=1,o=1,a=0,l=0;for(let c=0;c<e;c++)a+=r*Ie(n*o+c*17.31,t*o+c*9.17),l+=r,r*=s,o*=i;return a/l}function eh(n,t,e=4){let i=1,s=1,r=0,o=0,a=1;for(let l=0;l<e;l++){let c=1-Math.abs(Ie(n*s+l*31.7,t*s+l*5.3));c=c*c,r+=c*i*a,a=Dt(c*1.6,.2,1),o+=i,i*=.5,s*=2.07}return r/o}var Np=new ai,Fp=new on,Up=new L,zp=new L;function G(n=0,t=0,e=0,i=0,s=0,r=0,o=1,a=o,l=o){return Np.set(i,s,r,"YXZ"),Fp.setFromEuler(Np),zp.set(n,t,e),Up.set(o,a,l),new ee().compose(zp,Fp,Up)}var Ki=new L,Ji=new L,th=new fe,Wb=new st,Xb=new ee;function Os(n){return n&&n.isColor?n:Wb.set(n)}var $=class{constructor(){this.p=[],this.n=[],this.c=[]}get triangles(){return this.p.length/9}add(t,e=Xb,i=16777215){let s=t.index?t.toNonIndexed():t.clone();s.computeVertexNormals(),th.getNormalMatrix(e);let r=s.attributes.position,o=s.attributes.normal,a=typeof i=="function",l=null;if(!a){let c=Os(i);l=[c.r,c.g,c.b]}for(let c=0;c<r.count;c++)if(Ki.fromBufferAttribute(r,c).applyMatrix4(e),Ji.fromBufferAttribute(o,c).applyMatrix3(th).normalize(),this.p.push(Ki.x,Ki.y,Ki.z),this.n.push(Ji.x,Ji.y,Ji.z),a){let h=Os(i(Ki,Ji,c));this.c.push(h.r,h.g,h.b)}else this.c.push(l[0],l[1],l[2]);return s.dispose(),this}box(t,e,i,s,r,o,a=16777215){let l=h=>a&&!a.isColor&&typeof a=="object"?Os(a[h]??a.side??a.all??16777215):Os(a),c=[["px",1,0,0,[s,e,o],[s,e,i],[s,r,i],[s,r,o]],["nx",-1,0,0,[t,e,i],[t,e,o],[t,r,o],[t,r,i]],["top",0,1,0,[t,r,o],[s,r,o],[s,r,i],[t,r,i]],["bottom",0,-1,0,[t,e,i],[s,e,i],[s,e,o],[t,e,o]],["pz",0,0,1,[t,e,o],[s,e,o],[s,r,o],[t,r,o]],["nz",0,0,-1,[s,e,i],[t,e,i],[t,r,i],[s,r,i]]];for(let h of c){let u=l(h[0]),[f,d,p]=[h[1],h[2],h[3]],x=[h[4],h[5],h[6],h[7]];for(let g of[0,1,2,0,2,3]){let m=x[g];this.p.push(m[0],m[1],m[2]),this.n.push(f,d,p),this.c.push(u.r,u.g,u.b)}}return this}boxC(t,e,i,s,r,o,a){return this.box(t-s/2,e-r/2,i-o/2,t+s/2,e+r/2,i+o/2,a)}boxM(t,e,i,s,r){let o=new wn(e,i,s);return this.add(o,t,r)}cyl(t,e,i,s,r,o,a,l,c=0,h=0,u=0){return this.add(new _e(s,r,o,a),G(t,e,i,c,h,u),l)}cone(t,e,i,s,r,o,a,l=0,c=0,h=0){return this.add(new ve(s,r,o),G(t,e,i,l,c,h),a)}sphere(t,e,i,s,r,o=1,a=1,l=1,c=1){return this.add(new Je(s,o),G(t,e,i,0,0,0,a,l,c),r)}quad(t,e,i,s,r){let o=Os(r),a=Ki.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]).clone(),l=Ji.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]).clone(),c=a.cross(l).normalize();for(let h of[t,e,i,t,i,s])this.p.push(h[0],h[1],h[2]),this.n.push(c.x,c.y,c.z),this.c.push(o.r,o.g,o.b);return this}tri(t,e,i,s){let r=Os(s),o=new L(e[0]-t[0],e[1]-t[1],e[2]-t[2]),a=new L(i[0]-t[0],i[1]-t[1],i[2]-t[2]),l=o.cross(a).normalize();for(let c of[t,e,i])this.p.push(c[0],c[1],c[2]),this.n.push(l.x,l.y,l.z),this.c.push(r.r,r.g,r.b);return this}boxO(t,e,i,s,r,o,a,l=16777215,c=!1){let h=[e.x??e[0],e.y??e[1],e.z??e[2]],u=[i.x??i[0],i.y??i[1],i.z??i[2]],f=[s.x??s[0],s.y??s[1],s.z??s[2]],d=[t.x??t[0],t.y??t[1],t.z??t[2]],p=(R,C,D)=>[d[0]+h[0]*r*R+u[0]*o*C+f[0]*a*D,d[1]+h[1]*r*R+u[1]*o*C+f[1]*a*D,d[2]+h[2]*r*R+u[2]*o*C+f[2]*a*D],x=R=>l&&!l.isColor&&typeof l=="object"?Os(l[R]??l.side??l.all??16777215):Os(l),g=R=>[-R[0],-R[1],-R[2]],m=p(-1,-1,-1),y=p(1,-1,-1),b=p(1,1,-1),_=p(-1,1,-1),S=p(-1,-1,1),w=p(1,-1,1),v=p(1,1,1),M=p(-1,1,1),A=[["top",u,[_,M,v,b]],["px",h,[y,w,v,b]],["nx",g(h),[S,m,_,M]],["pz",f,[w,S,M,v]],["nz",g(f),[m,y,b,_]]];c||A.push(["bottom",g(u),[m,S,w,y]]);for(let[R,C,D]of A){let U=x(R);for(let I of[0,1,2,0,2,3])this.p.push(D[I][0],D[I][1],D[I][2]),this.n.push(C[0],C[1],C[2]),this.c.push(U.r,U.g,U.b)}return this}beam(t,e,i,s,r=16777215,o=null){let a=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=Math.hypot(a[0],a[1],a[2]);if(l<1e-5)return this;a[0]/=l,a[1]/=l,a[2]/=l;let c=o?o.x??o[0]:0,h=o?o.y??o[1]:1,u=o?o.z??o[2]:0,f=[a[1]*u-a[2]*h,a[2]*c-a[0]*u,a[0]*h-a[1]*c],d=Math.hypot(f[0],f[1],f[2]);d<.001&&(c=1,h=0,u=0,f=[a[1]*u-a[2]*h,a[2]*c-a[0]*u,a[0]*h-a[1]*c],d=Math.hypot(f[0],f[1],f[2])),f=[f[0]/d,f[1]/d,f[2]/d];let p=[f[1]*a[2]-f[2]*a[1],f[2]*a[0]-f[0]*a[2],f[0]*a[1]-f[1]*a[0]];return this.boxO([(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2],f,p,a,i/2,s/2,l/2,r,!1)}append(t,e){if(!e)return this.p.push(...t.p),this.n.push(...t.n),this.c.push(...t.c),this;th.getNormalMatrix(e);for(let i=0;i<t.p.length;i+=3)Ki.set(t.p[i],t.p[i+1],t.p[i+2]).applyMatrix4(e),Ji.set(t.n[i],t.n[i+1],t.n[i+2]).applyMatrix3(th).normalize(),this.p.push(Ki.x,Ki.y,Ki.z),this.n.push(Ji.x,Ji.y,Ji.z);for(let i=0;i<t.c.length;i++)this.c.push(t.c[i]);return this}build(){let t=new Ge;return t.setAttribute("position",new ye(new Float32Array(this.p),3)),t.setAttribute("normal",new ye(new Float32Array(this.n),3)),t.setAttribute("color",new ye(new Float32Array(this.c),3)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},En={lit:new nn({vertexColors:!0}),litDouble:new nn({vertexColors:!0,side:On}),glow:new Cn({vertexColors:!0}),glowDouble:new Cn({vertexColors:!0,side:On})},ys={value:0},Lf=[En.glow,En.glowDouble];function Bp(n,t){for(let e of Lf)e.color.setScalar(n),e.toneMapped===t&&(e.toneMapped=!t,e.needsUpdate=!0)}var kp=1.435;function qb(n,t){let e=t.length,i=ti(n,1)*e-.5,s=Math.floor(i),r=i-s,o=t[ti(s,e)],a=t[ti(s+1,e)];return o+(a-o)*(r*r*(3-2*r))}function Yb(n,t=If){let e=t.R0;for(let[i,s,r]of t.terms)e+=s*Math.cos(i*n+r);return e+=t.wiggle.amp*qb(n/J,t.windiness)*Math.cos(t.wiggle.k*n+t.wiggle.phase),e}function Zb(n=Dp){let t=n.slice(0,-1),e=t.length,i=t.map(o=>o[0]),s=t.map(o=>o[1]),r=[];for(let o=0;o<e;o++){let a=(o+e-1)%e,l=(o+1)%e,c=i[a]+(a>o?-1:0),h=i[l]+(l<o?1:0),u=s[o]-s[a],f=s[l]-s[o],d=(s[l]-s[a])/(h-c);u*f<=0&&(d=0),r.push(d)}return function(a){a=ti(a,1);let l=0;for(let g=0;g<e;g++)i[g]<=a&&(l=g);let c=(l+1)%e,h=i[l],f=(c===0?i[0]+1:i[c])-h,d=(a-h)/f,p=d*d,x=p*d;return(2*x-3*p+1)*s[l]+(x-2*p+d)*f*r[l]+(-2*x+3*p)*s[c]+(x-p)*f*r[c]}}var Hp=(n,t)=>n+2048<<12|t+2048,Ma=class{constructor(t,e,i,s,r){this.cell=t,this.step=e,this.m=new Map;for(let o=0;o<r;o+=e){let a=Hp(Math.floor(i[o]/t),Math.floor(s[o]/t)),l=this.m.get(a);l||this.m.set(a,l=[]),l.push(o)}}};function Bn(){return{pos:new L,tan:new L,right:new L,up:new L,bank:0,curv:0,grade:0}}var nh=class{constructor(t=If){this.P=t,this.build(),this.placeFeatures()}build(){let t=this.P,e=36e3,i=new Float64Array(e+1),s=new Float64Array(e+1),r=new Float64Array(e+1);for(let B=0;B<=e;B++){let V=B/e*J,Z=Yb(V,t);i[B]=Z*Math.cos(V),s[B]=Z*Math.sin(V),B&&(r[B]=r[B-1]+Math.hypot(i[B]-i[B-1],s[B]-s[B-1]))}let o=r[e],a=Math.round(o/2),l=o/a;this.L=o,this.n=a,this.ds=l;let c=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a),f=0,d=Zb();for(let B=0;B<a;B++){let V=B*l;for(;f<e-1&&r[f+1]<V;)f++;let Z=(V-r[f])/Math.max(1e-9,r[f+1]-r[f]);c[B]=i[f]+(i[f+1]-i[f])*Z,u[B]=s[f]+(s[f+1]-s[f])*Z,h[B]=d(B/a)}this.px=c,this.py=h,this.pz=u;let p=new Float32Array(a),x=new Float32Array(a),g=new Float32Array(a),m=new Float32Array(a),y=new Float32Array(a);for(let B=0;B<a;B++){let V=(B+a-1)%a,Z=(B+1)%a,Q=c[Z]-c[V],_t=h[Z]-h[V],Mt=u[Z]-u[V],tt=Math.hypot(Q,_t,Mt);p[B]=Q/tt,x[B]=_t/tt,g[B]=Mt/tt;let yt=Math.hypot(Q,Mt);m[B]=Q/yt,y[B]=Mt/yt}let b=new Float32Array(a);for(let B=0;B<a;B++){let V=(B+a-2)%a,Z=(B+2)%a,Q=m[Z]-m[V],_t=y[Z]-y[V];b[B]=(Q*-y[B]+_t*m[B])/(4*l)}let _=(B,V)=>{let Z=new Float32Array(a);for(let Q=0;Q<a;Q++){let _t=0;for(let Mt=-V;Mt<=V;Mt++)_t+=B[(Q+Mt+a)%a];Z[Q]=_t/(2*V+1)}return Z};this.kappa=_(b,6);let S=_(this.kappa,10),w=new Float32Array(a),v=new Float32Array(a),M=new Float32Array(a),A=new Float32Array(a),R=new Float32Array(a),C=new Float32Array(a),D=new Float32Array(a);for(let B=0;B<a;B++){let V=Dt(S[B]*30,-.14,.14);D[B]=V;let Z=-g[B],Q=p[B],_t=Math.hypot(Z,Q);Z/=_t,Q/=_t;let Mt=new L(Z,0,Q).cross(new L(p[B],x[B],g[B])),tt=Math.cos(V),yt=Math.sin(V);A[B]=Mt.x*tt+Z*yt,R[B]=Mt.y*tt,C[B]=Mt.z*tt+Q*yt,w[B]=Z*tt-Mt.x*yt,v[B]=-Mt.y*yt,M[B]=Q*tt-Mt.z*yt}this.tx=p,this.ty=x,this.tz=g,this.rx=w,this.ry=v,this.rz=M,this.ux=A,this.uy=R,this.uz=C,this.bank=D,this.grids=[new Ma(48,1,c,u,a),new Ma(192,8,c,u,a),new Ma(768,32,c,u,a)],this._best=-1,this._bd=1/0,this.zoneStart=[];let U=0;for(let B=0;B<8;B++)this.zoneStart.push(U*o),U+=Pf[B];let I=1e9,k=-1e9,X=1e9,H=-1e9;for(let B=0;B<a;B++)I=Math.min(I,c[B]),k=Math.max(k,c[B]),X=Math.min(X,u[B]),H=Math.max(H,u[B]);this.bounds={minX:I,maxX:k,minZ:X,maxZ:H}}findStraight(t,e,i){let s=t,r=1/0,o=10;for(let a=-e;a<=e;a+=o){let l=t+a,c=0;for(let h=-i/2;h<=i/2;h+=8){let u=ti(Math.round((l+h)/this.ds),this.n);c=Math.max(c,Math.abs(this.kappa[u])*1e3,Math.abs(this.ty[u])*8)}c+=Math.abs(a)*8e-4,c<r&&(r=c,s=l)}return s}placeFeatures(){let t=this.L;this.stations=$c.stations.map((e,i)=>{let s=this.findStraight(e.u*t,360,200);return{...e,index:i,sc:s,len:118,s0:s-59,s1:s+59,stopS:s+40,name:vn[e.zone].name}}),this.bridges=$c.bridges.map(e=>({...e,s0:e.u0*t,s1:e.u1*t,sc:(e.u0+e.u1)/2*t})),this.tunnels=$c.tunnels.map(e=>({...e,s0:e.u0*t,s1:e.u1*t,sc:(e.u0+e.u1)/2*t}))}wrap(t){return ti(t,this.L)}delta(t,e){let i=ti(t-e,this.L);return i>this.L/2&&(i-=this.L),i}frameAt(t,e){let i=this.n,s=ti(t,this.L)/this.ds,r=Math.floor(s),o=s-r;r>=i&&(r=i-1);let a=(r+1)%i;return e.pos.set(Qt(this.px[r],this.px[a],o),Qt(this.py[r],this.py[a],o),Qt(this.pz[r],this.pz[a],o)),e.tan.set(Qt(this.tx[r],this.tx[a],o),Qt(this.ty[r],this.ty[a],o),Qt(this.tz[r],this.tz[a],o)).normalize(),e.right.set(Qt(this.rx[r],this.rx[a],o),Qt(this.ry[r],this.ry[a],o),Qt(this.rz[r],this.rz[a],o)).normalize(),e.up.set(Qt(this.ux[r],this.ux[a],o),Qt(this.uy[r],this.uy[a],o),Qt(this.uz[r],this.uz[a],o)).normalize(),e.bank=Qt(this.bank[r],this.bank[a],o),e.curv=Qt(this.kappa[r],this.kappa[a],o),e.grade=e.tan.y/Math.max(1e-4,Math.hypot(e.tan.x,e.tan.z)),e}elevAt(t){let e=ti(t,this.L)/this.ds,i=Math.floor(e)%this.n,s=(i+1)%this.n;return Qt(this.py[i],this.py[s],e-Math.floor(e))}_scan(t,e,i){let s=Math.floor(e/t.cell),r=Math.floor(i/t.cell),o=this.px,a=this.pz,l=-1,c=1/0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let f=t.m.get(Hp(s+h,r+u));if(f)for(let d=0;d<f.length;d++){let p=f[d],x=o[p]-e,g=a[p]-i,m=x*x+g*g;m<c&&(c=m,l=p)}}this._best=l,this._bd=c}nearest(t,e,i){let s=this.n,r=this.px,o=this.pz,a=-1,l=1;if(this._scan(this.grids[0],t,e),this._best>=0&&this._bd<2304)a=this._best,l=1;else if(this._scan(this.grids[1],t,e),this._best>=0&&this._bd<36864)a=this._best,l=8;else if(this._scan(this.grids[2],t,e),this._best>=0)a=this._best,l=32;else{let g=1/0;for(let m=0;m<s;m+=32){let y=r[m]-t,b=o[m]-e,_=y*y+b*b;_<g&&(g=_,a=m)}l=32}let c=a,h=1/0;if(l>1)for(let g=-l;g<=l;g++){let m=(a+g+s)%s,y=r[m]-t,b=o[m]-e,_=y*y+b*b;_<h&&(h=_,c=m)}let u=1/0,f=0,d=0,p=0,x=0;for(let g=-1;g<=0;g++){let m=(c+g+s)%s,y=(m+1)%s,b=r[m],_=o[m],S=r[y]-b,w=o[y]-_,v=((t-b)*S+(e-_)*w)/(S*S+w*w);v=Dt(v,0,1);let M=b+S*v,A=_+w*v,R=(t-M)*(t-M)+(e-A)*(e-A);if(R<u){u=R,x=m,f=(m+v)*this.ds,d=Qt(this.py[m],this.py[y],v);let C=-w,D=S;p=((t-M)*C+(e-A)*D)/Math.hypot(C,D)}}return i.d=Math.sqrt(u),i.s=f,i.y=d,i.lat=p,i.i=x,i}zoneWeights(t,e){let i=this.L,s=(o,a)=>{let l=Lp[o%8]*.5;return ut(-l,l,a)},r=0;for(let o=0;o<8;o++){let a=this.delta(t,this.zoneStart[o]),l=(o+1)%8,c=this.delta(t,this.zoneStart[l]),h=Math.max(0,s(o,a)-s(l,c));e[o]=h,r+=h}if(r<1e-6)e.fill(0),e[this.zoneAt(t)]=1;else for(let o=0;o<8;o++)e[o]/=r;return e}zoneAt(t){let e=ti(t,this.L)/this.L,i=0;for(let s=0;s<8;s++)if(i+=Pf[s],e<i)return s;return 7}bridgeInfo(t){for(let e of this.bridges){let i=e.style==="city"?260:e.style==="stone"?140:e.style==="steel"?50:40,s=this.delta(t,e.s0),r=this.delta(t,e.s1);if(s<0||r>0)continue;let o=ut(0,i,s)*ut(0,i,-r);return{b:e,m:o,a:this.delta(t,e.sc),a0:s,e:r}}return null}tunnelInfo(t){for(let e of this.tunnels){let i=this.delta(t,e.s0),s=this.delta(t,e.s1);if(i>-80&&s<80){let r=ut(-3,14,i)*(1-ut(-14,3,s));return{t:e,m:r,a:i,e:s}}}return null}stationMask(t){let e=0;for(let i of this.stations){let s=Math.abs(this.delta(t,i.sc));e=Math.max(e,1-ut(i.len/2,i.len/2+70,s))}return e}nextStation(t){let e=null,i=1/0;for(let s of this.stations){let r=ti(s.stopS-t,this.L);r<i&&(i=r,e=s)}return{station:e,dist:i}}};var Zt=256,Df=Zt-1,Ri=1;function Wp(n){Zt=n,Df=n-1,Ri=n/256}var Mi=(n,t)=>(t&Df)*Zt+(n&Df);function Kb(n,t){let e=me(n),i=new Float32Array(t*t);for(let s=0;s<i.length;s++)i[s]=e();return i}function Nf(n,t,e){let i=Kb(n,Math.max(t,e)),s=Math.max(t,e),r=new Float32Array(Zt*Zt);for(let o=0;o<Zt;o++){let a=o/Zt*e,l=Math.floor(a),c=a-l,h=c*c*(3-2*c);for(let u=0;u<Zt;u++){let f=u/Zt*t,d=Math.floor(f),p=f-d,x=p*p*(3-2*p),g=i[l%e*s+d%t],m=i[l%e*s+(d+1)%t],y=i[(l+1)%e*s+d%t],b=i[(l+1)%e*s+(d+1)%t];r[o*Zt+u]=(g+(m-g)*x)*(1-h)+(y+(b-y)*x)*h}}return r}function ji(n,t,e,i=4){let s=new Float32Array(Zt*Zt),r=.5,o=0;for(let a=0;a<i;a++){let l=Nf(n+a*101,t<<a,e<<a);for(let c=0;c<s.length;c++)s[c]+=l[c]*r;o+=r,r*=.5}for(let a=0;a<s.length;a++)s[a]/=o;return s}function mr(n,t,e=.9){let i=me(n),s=new Float32Array(t*t),r=new Float32Array(t*t),o=new Float32Array(t*t);for(let h=0;h<s.length;h++)s[h]=.5+(i()-.5)*e,r[h]=.5+(i()-.5)*e,o[h]=i();let a=new Float32Array(Zt*Zt),l=new Float32Array(Zt*Zt),c=new Float32Array(Zt*Zt);for(let h=0;h<Zt;h++){let u=h/Zt*t,f=Math.floor(u);for(let d=0;d<Zt;d++){let p=d/Zt*t,x=Math.floor(p),g=9,m=9,y=0;for(let b=-1;b<=1;b++)for(let _=-1;_<=1;_++){let S=((x+_)%t+t)%t,w=((f+b)%t+t)%t,v=x+_+s[w*t+S]-p,M=f+b+r[w*t+S]-u,A=Math.sqrt(v*v+M*M);A<g?(m=g,g=A,y=o[w*t+S]):A<m&&(m=A)}a[h*Zt+d]=g,l[h*Zt+d]=m,c[h*Zt+d]=y}}return{f1:a,f2:l,id:c}}function Xp(n,t,e,i,s,r,o,a=1.1){let l=me(n),c=new Float32Array(Zt*Zt);for(let h=0;h<t;h++){let u=l()*Zt,f=l()*Zt,d=s+(l()-.5)*r,p=e+l()*(i-e),x=(l()<.5?-1:1)*(.35+.65*l())*o,g=Math.cos(d),m=Math.sin(d),y=Math.ceil(p*2);for(let b=0;b<=y;b++){let _=b/y,S=Math.sin(_*Math.PI),w=u+g*p*_,v=f+m*p*_,M=Math.floor(w),A=Math.floor(v),R=w-M,C=v-A,D=x*S*.5*a;c[Mi(M,A)]+=D*(1-R)*(1-C),c[Mi(M+1,A)]+=D*R*(1-C),c[Mi(M,A+1)]+=D*(1-R)*C,c[Mi(M+1,A+1)]+=D*R*C}}return c}function Ff(n,t=1){let e=n,i=new Float32Array(Zt*Zt);for(let s=0;s<t;s++){for(let r=0;r<Zt;r++)for(let o=0;o<Zt;o++)i[r*Zt+o]=(e[Mi(o,r)]*4+e[Mi(o-1,r)]*2+e[Mi(o+1,r)]*2+e[Mi(o,r-1)]*2+e[Mi(o,r+1)]*2+e[Mi(o-1,r-1)]+e[Mi(o+1,r-1)]+e[Mi(o-1,r+1)]+e[Mi(o+1,r+1)])/16;[e,i]=[i,e]}return e}function Bs(n,t=.19){let e=0;for(let o=0;o<n.length;o++)e+=n[o];e/=n.length;let i=0;for(let o=0;o<n.length;o++)i+=(n[o]-e)*(n[o]-e);let s=Math.sqrt(i/n.length)||1,r=new Float32Array(n.length);for(let o=0;o<n.length;o++)r[o]=Math.min(1,Math.max(0,.5+(n[o]-e)/s*t));return r}function qp(n,t,e,i){let s=new Uint8Array(Zt*Zt*4);for(let o=0;o<Zt*Zt;o++)s[o*4]=Math.round(n[o]*255),s[o*4+1]=Math.round(t[o]*255),s[o*4+2]=Math.round(e[o]*255),s[o*4+3]=Math.round(i[o]*255);let r=new nr(s,Zt,Zt,bi,jn);return r.wrapS=r.wrapT=kr,r.magFilter=xn,r.minFilter=Oi,r.generateMipmaps=!0,r.anisotropy=16,r.colorSpace=ki,r.needsUpdate=!0,r}function Jb(){Wp(512);let n=Ff(Xp(11,900*Ri*Ri,4*Ri,10*Ri,0,Math.PI*2,1,2.2),1+(Ri>1?1:0)),t=ji(12,5,5,4),e=mr(13,21,.95),i=new Float32Array(Zt*Zt);for(let y=0;y<i.length;y++){let b=Math.max(0,1-e.f1[y]*1.25);i[y]=Math.abs(n[y])*1.8+(b-.45)*.9+(e.id[y]-.5)*.45+(t[y]-.5)*1}let s=mr(21,14,.9),r=mr(23,33,.9),o=ji(22,6,6,3),a=new Float32Array(Zt*Zt);for(let y=0;y<a.length;y++){let b=Math.max(0,1-s.f1[y]*1.2),_=Math.min(1,(s.f2[y]-s.f1[y])*3),S=Math.max(0,1-r.f1[y]*1.2),w=Math.min(1,(r.f2[y]-r.f1[y])*3.2),v=b*.5*(.5+.5*_)-.2*(1-_)+(s.id[y]-.5)*.5,M=S*.4*(.5+.5*w)-.16*(1-w)+(r.id[y]-.5)*.4;a[y]=v*.7+M*.6+(o[y]-.5)*.5}let l=ji(31,3,3,4),c=mr(32,6,.9),h=ji(33,12,12,3),u=mr(34,17,.9),f=new Float32Array(Zt*Zt);for(let y=0;y<Zt;y++)for(let b=0;b<Zt;b++){let _=y*Zt+b,S=Math.sin((y/Zt+(l[_]-.5)*.22)*Math.PI*2*7),w=1-Math.min(1,(c.f2[_]-c.f1[_])*6),v=1-Math.min(1,(u.f2[_]-u.f1[_])*8);f[_]=S*.32+(h[_]-.5)*.9-w*.6-v*.12+(c.id[_]-.5)*.4}let d=me(41),p=new Float32Array(Zt*Zt);for(let y=0;y<p.length;y++)p[y]=d()-.5+(d()>.992?1.4:0);let x=Ff(p,2+(Ri>1?2:0)),g=ji(42,6,6,3),m=new Float32Array(Zt*Zt);for(let y=0;y<m.length;y++)m[y]=x[y]*5+(g[y]-.5)*.7;return qp(Bs(i,.17),Bs(a,.15),Bs(f,.2),Bs(m,.16))}function $b(){Wp(512);let n=mr(51,7,.9),t=Xp(52,1500*Ri*Ri,6*Ri,14*Ri,0,Math.PI*2,1,1.1),e=ji(53,5,5,3),i=new Float32Array(Zt*Zt);for(let p=0;p<i.length;p++){let x=Math.max(0,1-n.f1[p]*1.15),g=Math.min(1,(n.f2[p]-n.f1[p])*3);i[p]=x*.95-.5*(1-g)+t[p]*.42+(e[p]-.5)*.4}let s=Nf(61,26,3),r=Nf(62,52,6),o=ji(63,4,4,3),a=new Float32Array(Zt*Zt);for(let p=0;p<a.length;p++){let x=Math.abs(s[p]-.5)*2;a[p]=(1-x)*.9+(r[p]-.5)*.7+(o[p]-.5)*.5}let l=mr(71,8,.9),c=ji(72,20,20,2),h=ji(73,4,4,4),u=me(74),f=new Float32Array(Zt*Zt);for(let p=0;p<f.length;p++){let x=1-Math.min(1,(l.f2[p]-l.f1[p])*7);f[p]=(c[p]-.5)*1.2+(u()-.5)*.5+(h[p]-.5)*.9-x*.6}let d=Bs(ji(81,5,5,4),.14);return qp(Bs(i,.2),Bs(a,.18),Bs(Ff(f,1+(Ri>1?1:0)),.2),d)}var io=`
vec3 bumpN(vec3 p, vec3 n, float hgt, float k) {
  vec3 sx = dFdx(p), sy = dFdy(p);
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  float gx = dFdx(hgt) / max(length(sx), 1e-4), gy = dFdy(hgt) / max(length(sy), 1e-4);
  k *= min(1.0, 0.4 / max(length(vec2(gx, gy)), 1e-4));
  vec3 grad = sign(det) * (dFdx(hgt) * r1 + dFdy(hgt) * r2) * k;
  return normalize(abs(det) * n - grad);
}`,Gp=null,Vp=null;function ih(){return Gp||(Gp=Jb())}function Yp(){return Vp||(Vp=$b())}var ae=96,$e=32,cn=ae/$e,oe=n=>{let t=new st(n);return[t.r,t.g,t.b]},Oe=(n,t,e,i)=>(n[0]=t[0]+(e[0]-t[0])*i,n[1]=t[1]+(e[1]-t[1])*i,n[2]=t[2]+(e[2]-t[2])*i,n),ce={grassA:oe(5217596),grassB:oe(3899699),meadow:oe(7517772),needle:oe(3962675),dirt:oe(8216640),gravel:oe(9275259),rock:oe(8093046),mud:oe(5917240),autumnA:oe(10259502),autumnB:oe(12088366),autumnLitter:oe(13194538),autumnGrass:oe(8363066),autumnRock:oe(9075304),snowA:oe(15988991),snowB:oe(13886199),snowRock:oe(6910090),snowDirty:oe(14542319),ice:oe(11458802),sand:oe(15254402),band:[oe(13198138),oe(14715468),oe(11028524),oe(15778426),oe(13792330),oe(12081716),oe(15311710)],canyonFloor:oe(9654319),beachSand:oe(15916192),wetSand:oe(13810048),deepSea:oe(1470870),shallowSea:oe(8378064),jungle:oe(3116874),dune:oe(9228400),coastRock:oe(9079438),candy:[oe(16752331),oe(10217471),oe(12185768),oe(16770447),oe(13805823),oe(16759183)],cream:oe(16773596),asphalt:oe(3684944),line:oe(6975382),dash:oe(13218378),park:oe(2783836),concrete:oe(5264238),moss:oe(3822146),moss2:oe(5262960),path:oe(5983041),hollowRock:oe(6975608)},sh=[0,0,0],Sa=[0,0,0,0],oh=class{constructor(t){this.track=t,this.info={d:0,s:0,y:0,lat:0,i:0},this.w=new Float32Array(8),this.last={h:0,d:0,s:0,ty:0,lat:0,flat:0,bridge:0,tunnel:0,dome:0,domeId:0,river:0},this._dome={h:0,id:0};for(let e of t.bridges)e.water&&(e.waterY=t.elevAt(e.sc)-e.depth+3.6)}zoneHeight(t,e,i,s,r,o,a){let l=Ie(e*.045+11.3,i*.045-4.1);switch(t){case 0:{let c=$i(e*.0029,i*.0029,4)*.5+.5,h=52*Math.pow(c,1.45)*ut(12,115,s);return o+h+1.9*l*ut(5,26,s)}case 1:{let c=$i(e*.0034+40,i*.0034,4)*.5+.5,h=eh(e*.0042+9,i*.0042,3),u=62*Math.pow(c,1.3)*ut(10,95,s)+34*h*ut(30,150,s);return o+u+2.4*l*ut(5,26,s)}case 2:{let c=eh(e*.0021+7,i*.0021+3,5),h=250*Math.pow(c,1.8)*ut(14,150,s);return o+h+3.2*l*ut(4,30,s)+12*$i(e*.01,i*.01,2)*ut(20,110,s)}case 3:{let c=$i(e*.0033+5,i*.0033+17,3)*.5+.5,h=Dt(c*5.2-.3,0,5),u=Math.floor(h),f=h-u,p=108*((u+ut(.5,.88,f))/5)*ut(13,62,s);return o+p+2.4*l*ut(6,30,s)}case 4:{let c=Ie(a*.0042,3.3)*14,h=r+c,u=o-.6,f;if(h>=0)f=u-(u-(Xe-.9))*ut(3,56,h)-20*ut(90,340,h),f+=.9*l*ut(60,120,h);else{let d=$i(e*.0055+70,i*.0055,3)*.5+.5;f=u+(3+40*Math.pow(d,1.5))*ut(14,105,-h)+1.4*l*ut(5,30,-h),f=Math.max(f,Xe+.35)}return f}case 5:{let c=this.candyDomes(e,i),h=c.h*ut(9,70,s);return this._dome.h=c.h,this._dome.id=c.id,o-.4+h+.9*l*ut(5,24,s)}case 6:{let c=26*ut(380,1100,s)*($i(e*.004,i*.004,3)*.5+.6);return o-15.2+c+.3*l}case 7:{let c=$i(e*.0037+90,i*.0037+20,4)*.5+.5,h=eh(e*.0055,i*.0055+40,3),u=40*Math.pow(c,1.5)*ut(10,100,s)+26*Math.pow(h,2.4)*ut(40,190,s);return o+u+3*l*ut(5,28,s)}}return o}candyDomes(t,e){let s=Math.floor(t/120),r=Math.floor(e/120),o=0,a=0;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=s+l,u=r+c,f=ke(h,u*7+1),d=ke(h*13+5,u),p=ke(h+71,u*3+9),x=ke(h*5+2,u*11+8),g=(h+.2+.6*f)*120,m=(u+.2+.6*d)*120,y=36+p*46,b=t-g,_=e-m,S=(b*b+_*_)/(y*y);if(S<1){let w=(20+x*52)*Math.pow(1-S,.62);w>o&&(o=w,a=h*31+u*17&65535)}}return{h:o,id:a}}height(t,e){let i=this.track,s=this.info,r=this.w,o=this.last;i.nearest(t,e,s);let a=s.d,l=s.s,c=s.y,h=s.lat;i.zoneWeights(l,r);let u=0,f=0,d=0;for(let M=0;M<8;M++){let A=r[M];A>.003&&(u+=A*this.zoneHeight(M,t,e,a,h,c,l),M===5&&(f=this._dome.h,d=this._dome.id))}{let M=r[0]*.55+r[1]*.6+r[2]*.85+r[3]*.4+r[5]*.3+r[7]*.55;if(M>.001){let A=Ie(t*.115+31.7,e*.115-12.9)*.68+Ie(t*.27-5.1,e*.27+44.3)*.32;u+=A*M*ut(7,26,a)}}let p=0,x=i.bridgeInfo(l),g=0;if(x){let M=x.b;if(p=x.m,M.style==="sea"){let A=Xe-3.8-9*ut(0,140,a)+.7*Ie(t*.03,e*.03);u=Qt(u,A,x.m)}else if(M.depth>0&&M.style!=="city"){let A=(M.s1-M.s0)/2,R=1-ut(A*(M.style==="steel"?.62:.4),A*1.02,Math.abs(x.a)),C=1-ut(M.style==="steel"?150:90,M.style==="steel"?420:240,a);u-=M.depth*R*C*(M.style==="steel",1),g=R*C}}let m=0,y=0,b=i.tunnelInfo(l);if(b){let M=b.t.s1-b.t.s0,A=ut(-58,-8,b.a)*(1-ut(8,58,b.e));if(A>.001){let R=Dt(b.a/M,0,1),C=Math.sin(R*Math.PI),D=1-ut(14,120,a),U=(12+24*C*(b.t.style==="ice"?1.3:.7))*A*D;u=Math.max(u,c+U)}y=ut(-1.5,1.5,b.a)*(1-ut(-1.5,1.5,b.e)),m=A}let _=i.stationMask(l),S=12+26*_,w=(1-ut(4.6,S,a))*(1-p)*(1-y),v=Qt(u,c-.62-0*_,w);return o.h=v,o.d=a,o.s=l,o.ty=c,o.lat=h,o.flat=w,o.bridge=p,o.tunnel=m,o.dome=f,o.domeId=d,o.river=g,v}heightAt(t,e){return this.height(t,e)}colorFor(t,e,i,s,r,o){let a=this.w,l=this.last,c=Ie(t*.021+3.1,e*.021+8.2),h=Ie(t*.07-9.4,e*.07+1.7),u=0,f=0,d=0,p=0,x=0,g=0,m=0,y=0;for(let _=0;_<8;_++){let S=a[_];S<.003||(this.zoneColor(_,t,e,i,s,l,c,h,sh),u+=sh[0]*S,f+=sh[1]*S,d+=sh[2]*S,p+=S,o&&(this.zoneSurf(_,t,e,i,s,l,c,h,Sa),x+=Sa[0]*S,g+=Sa[1]*S,m+=Sa[2]*S,y+=Sa[3]*S))}u/=p,f/=p,d/=p,x/=p,g/=p,m/=p,y/=p;let b=(1-ut(2.9,5.4,l.d))*(1-l.bridge);if(b>.01&&(u=Qt(u,ce.gravel[0],b*.8),f=Qt(f,ce.gravel[1],b*.8),d=Qt(d,ce.gravel[2],b*.8),x*=1-b*.9,m*=1-b*.5,y*=1-b*.7,g+=b*1.4),r[0]=u,r[1]=f,r[2]=d,o){let _=x+g+m+y;_<1e-4?(o[0]=0,o[1]=0,o[2]=0,o[3]=1):(o[0]=x/_,o[1]=g/_,o[2]=m/_,o[3]=y/_)}}zoneSurf(t,e,i,s,r,o,a,l,c){let h=ut(.5,.85,r),u=0,f=0,d=0,p=0;switch(t){case 0:u=1-h,f=ut(.45,.8,l)*.55+.05,d=h;break;case 1:u=.75*(1-h),f=.4+ut(.1,.7,l)*.3,d=h;break;case 2:{let x=ut(.55,1,r);p=1-x,d=x,f=(1-ut(4,16,o.d))*.3;break}case 3:{let x=ut(.15,.55,r);d=x,p=(1-x)*.85,f=(1-x)*.3;break}case 4:{let x=Xe-s;if(x>0)p=1;else{let g=-x;p=.85,f=.2,d=h,u=Math.max(ut(14,40,-o.lat)*(.5+.5*a),ut(2.5,5,g)*.8)}break}case 5:p=.85,f=.15;break;case 6:{ke(Math.floor(e/96),Math.floor(i/96))<.14?u=1:(p=.7,f=.3);break}case 7:u=.8*(1-h),f=ut(.4,.8,l)*.4+.1,d=h;break}return c[0]=u,c[1]=f,c[2]=d,c[3]=p,c}zoneColor(t,e,i,s,r,o,a,l,c){let h=ut(.5,.85,r);switch(t){case 0:{Oe(c,ce.grassB,ce.grassA,a*.5+.5),Oe(c,c,ce.needle,ut(0,.7,l)*.5*ut(8,30,o.d)),Oe(c,c,ce.meadow,ut(.35,.7,a)*.7),Oe(c,c,ce.dirt,ut(.45,.8,l)*.5),Oe(c,c,ce.rock,h),o.river>.01&&s<o.ty-8&&Oe(c,c,ce.mud,.6*o.river);break}case 1:{Oe(c,ce.autumnA,ce.autumnB,a*.5+.5),Oe(c,c,ce.autumnLitter,ut(.1,.7,l)*.5),Oe(c,c,ce.autumnGrass,ut(.45,.8,-a)*.55),Oe(c,c,ce.autumnRock,h);break}case 2:{Oe(c,ce.snowA,ce.snowB,Dt(a*.5+.5,0,1)*.8),Oe(c,c,ce.snowDirty,(1-ut(4,16,o.d))*.8),Oe(c,c,ce.snowRock,ut(.62,1,r));break}case 3:{let u=(s+a*2)*.32,f=Math.floor(u),d=u-f,p=ce.band[(f%7+7)%7],x=ce.band[((f+1)%7+7)%7];Oe(c,p,x,ut(.8,1,d)*.6),Oe(c,c,ce.sand,(1-ut(.18,.5,r))*.82),o.river>.01&&Oe(c,c,ce.canyonFloor,o.river*.45*(1-ut(.3,.7,r))),Oe(c,c,ce.dirt,ut(.5,.9,l)*.2);break}case 4:{let u=Xe-s;if(u>0)Oe(c,ce.beachSand,ce.shallowSea,ut(0,1.4,u)),Oe(c,c,ce.deepSea,ut(1.2,9,u));else{let f=-u;Oe(c,ce.wetSand,ce.beachSand,ut(0,.8,f)),(o.lat<-10||f>3.5)&&(Oe(c,c,ce.dune,ut(2.5,5,f)*.9),Oe(c,c,ce.jungle,ut(14,40,-o.lat)*(.5+.5*a))),Oe(c,c,ce.coastRock,h)}break}case 5:{let u=ce.candy[(o.domeId%6+6)%6],f=o.dome;Oe(c,ce.cream,u,ut(.5,6,f)),Oe(c,c,ce.candy[((o.domeId>>3)%6+6)%6],ut(.1,.8,a)*.25*ut(3,14,f)),Oe(c,c,ce.cream,(1-ut(6,22,o.d))*.5);break}case 6:{let u=(e%96+96)%96,f=(i%96+96)%96;Oe(c,ce.asphalt,ce.concrete,ut(-.2,.6,a)*.5),Math.min(u<7?1:0,1)+Math.min(f<7?1:0,1)>0?(Oe(c,ce.asphalt,ce.line,.25),(u>3.2&&u<3.8||f>3.2&&f<3.8)&&Oe(c,c,ce.dash,.9)):ke(Math.floor(e/96),Math.floor(i/96))<.14?Oe(c,ce.park,ce.moss,a*.5+.3):Oe(c,ce.concrete,ce.asphalt,.45+l*.2);break}case 7:{Oe(c,ce.moss,ce.moss2,a*.5+.5),Oe(c,c,ce.path,ut(.4,.8,l)*.5),Oe(c,c,ce.hollowRock,h);break}}return c}},ah=new nn({vertexColors:!0});ah.onBeforeCompile=n=>{n.uniforms.uDetail={value:ih()},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aSurf;
varying vec2 vWP;
varying vec4 vSurf;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = position.xz;
vSurf = aSurf;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uDetail;
      varying vec2 vWP;
      varying vec4 vSurf;
      ${io}`).replace("#include <color_fragment>",`#include <color_fragment>
      float tDist = length(vViewPosition);
      float sA = dot(texture2D(uDetail, vWP * 0.5, 0.7), vSurf); // a touch blurred: at one texel per pixel hairlines read as noise
      float sM = dot(texture2D(uDetail, vWP * 0.19 + vec2(0.23, 0.57), 1.6), vSurf);
      float sAb = dot(texture2D(uDetail, vWP * 0.5, 2.0), vSurf); // blurred twin of sA: bump heights must not have pixel-sized steps
      float sB = dot(texture2D(uDetail, vWP * 0.053 + vec2(0.37, 0.61), 4.0), vSurf);
      float det = (sA - 0.5) + (sM - 0.5) * 1.1 + (sB - 0.5) * 1.5;
      diffuseColor.rgb *= clamp(1.0 + det * (0.95 + 0.5 * vSurf.z), 0.45, 1.7);
      // bright patches drift warm, shaded ones cool, so grass is not one flat green
      diffuseColor.rgb *= 1.0 + (sB - 0.5) * vec3(0.16, 0.05, -0.2) * (vSurf.x + 0.4 * vSurf.w);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        // rock keeps a chiselled facet look, soft ground is smooth
        vec3 fn = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
        normal = normalize(mix(normal, fn, 0.1 + 0.55 * vSurf.z));
        float bh = ((sAb - 0.5) * 0.04 + (sM - 0.5) * 0.12) * (0.8 + 1.4 * vSurf.z);
        normal = bumpN(-vViewPosition, normal, bh, 1.0 - smoothstep(25.0, 95.0, tDist));
      }`)};ah.customProgramCacheKey=()=>"terrain-detail";var jb=`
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
}`,Qb=`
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
}`;function Zp(){let n=new fn({uniforms:Wc.merge([Nt.fog,{uTime:{value:0},uShallow:{value:new st(5820628)},uDeep:{value:new st(745364)},uHorizon:{value:new st(12574975)},uZenith:{value:new st(5939432)},uDetail:{value:1},uSunDir:{value:new L(.4,.6,.3).normalize()},uSunColor:{value:new st(16773328)}}]),vertexShader:jb,fragmentShader:Qb,transparent:!0,depthWrite:!1,fog:!0});return n.uniforms.uHdr=ys,n}var rh=[0,0,0],wa=[0,0,0,1];function Kp(n,t,e){let i=t*ae,s=e*ae,r=$e+1,o=$e+3,a=new Float32Array(o*o),l=new Float32Array(o*o*8),c=new Float32Array(o*o*10),h=n.last;for(let _=0;_<o;_++)for(let S=0;S<o;S++){let w=_*o+S;a[w]=n.height(i+(S-1)*cn,s+(_-1)*cn);for(let M=0;M<8;M++)l[w*8+M]=n.w[M];let v=w*10;c[v]=h.d,c[v+1]=h.s,c[v+2]=h.ty,c[v+3]=h.lat,c[v+4]=h.flat,c[v+5]=h.bridge,c[v+6]=h.dome,c[v+7]=h.domeId,c[v+8]=h.river,c[v+9]=h.tunnel}let u=new Float32Array(r*r*3),f=new Float32Array(r*r*3),d=new Float32Array(r*r*3),p=new Float32Array(r*r*4),x=1e9,g=-1e9;for(let _=0;_<r;_++)for(let S=0;S<r;S++){let w=_*r+S,v=(_+1)*o+(S+1),M=a[v],A=i+S*cn,R=s+_*cn;u[w*3]=A,u[w*3+1]=M,u[w*3+2]=R;let C=a[(_+1)*o+S]-a[(_+1)*o+S+2],D=a[_*o+S+1]-a[(_+2)*o+S+1],U=1/(2*cn),I=C*U,k=D*U,X=Math.hypot(I,k),H=Math.hypot(I,1,k);f[w*3]=I/H,f[w*3+1]=1/H,f[w*3+2]=k/H,x=Math.min(x,M),g=Math.max(g,M);for(let Q=0;Q<8;Q++)n.w[Q]=l[v*8+Q];let B=v*10;h.d=c[B],h.s=c[B+1],h.ty=c[B+2],h.lat=c[B+3],h.flat=c[B+4],h.bridge=c[B+5],h.dome=c[B+6],h.domeId=c[B+7],h.river=c[B+8],h.tunnel=c[B+9],n.colorFor(A,R,M,X,rh,wa),p[w*4]=wa[0],p[w*4+1]=wa[1],p[w*4+2]=wa[2],p[w*4+3]=wa[3];let V=((a[v-1]+a[v+1]+a[v-o]+a[v+o])*.25-M)/cn,Z=1-Dt(V*.4,-.05,.24);d[w*3]=rh[0]*Z,d[w*3+1]=rh[1]*Z,d[w*3+2]=rh[2]*Z}let m=new Uint32Array($e*$e*6),y=0;for(let _=0;_<$e;_++)for(let S=0;S<$e;S++){let w=_*r+S,v=w+1,M=w+r,A=M+1;(S+_&1)===0?(m[y++]=w,m[y++]=M,m[y++]=v,m[y++]=v,m[y++]=M,m[y++]=A):(m[y++]=w,m[y++]=M,m[y++]=A,m[y++]=w,m[y++]=A,m[y++]=v)}let b=new Ge;return b.setAttribute("position",new ye(u,3)),b.setAttribute("normal",new ye(f,3)),b.setAttribute("color",new ye(d,3)),b.setAttribute("aSurf",new ye(p,4)),b.setIndex(new ye(m,1)),b.boundingSphere=new yi(new L(i+ae/2,(x+g)/2,s+ae/2),Math.hypot(ae/2,ae/2,(g-x)/2)+2),b.boundingBox=new Ti(new L(i,x,s),new L(i+ae,g,s+ae)),{geometry:b,minH:x,maxH:g,heights:a,EW:l,EX:c,colors:d,surf:p,x0:i,z0:s,cx:t,cz:e}}function Jp(n,t,e){let i=$e+3,s=(t-n.x0)/cn+1,r=(e-n.z0)/cn+1,o=Dt(Math.floor(s),0,i-2),a=Dt(Math.floor(r),0,i-2),l=s-o,c=r-a,h=n.heights,u=h[a*i+o],f=h[a*i+o+1],d=h[(a+1)*i+o],p=h[(a+1)*i+o+1];return Qt(Qt(u,f,l),Qt(d,p,l),c)}function $p(n,t){let e=$e+3,i=$e+1,s=new Float32Array(i*i*3),r=new Float32Array(i*i),o=!1;for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=c*i+h,f=n.heights[(c+1)*e+(h+1)];s[u*3]=n.x0+h*cn,s[u*3+1]=t,s[u*3+2]=n.z0+c*cn,r[u]=t-f,r[u]>.02&&(o=!0)}if(!o)return null;let a=[];for(let c=0;c<$e;c++)for(let h=0;h<$e;h++){let u=c*i+h,f=u+1,d=u+i,p=d+1;r[u]<-.3&&r[f]<-.3&&r[d]<-.3&&r[p]<-.3||a.push(u,d,f,f,d,p)}if(!a.length)return null;let l=new Ge;return l.setAttribute("position",new ye(s,3)),l.setAttribute("depth",new ye(r,1)),l.setIndex(a),l.boundingSphere=new yi(new L(n.x0+ae/2,t,n.z0+ae/2),ae*.75),l}var lh=Math.PI/180,t2=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * p;
}`,e2=`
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
}`,n2=`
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
}`,i2=`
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
}`,Uf=class{constructor(){this.skyTop=new st,this.horizon=new st,this.fog=new st,this.sunColor=new st,this.hemiSky=new st,this.hemiGround=new st,this.cloud=new st,this.fogNear=30,this.fogFar=450,this.sun=3,this.el=30,this.az=100,this.hemi=1,this.stars=0,this.aurora=0,this.cloudAmount=.5,this.exposure=1,this.lamp=0,this.bloom=.5,this.sat=1.05,this.contrast=.1,this.vig=.2,this.sunDir=new L(0,1,0)}},zf=new st,jp=vn.map(n=>{let t=n.atmo;return{skyTop:new st(t.skyTop),horizon:new st(t.horizon),fog:new st(t.fog),sunColor:new st(t.sunColor),hemiSky:new st(t.hemiSky),hemiGround:new st(t.hemiGround),cloud:new st(t.cloud),a:t}});function s2(n,t){let e=["skyTop","horizon","fog","sunColor","hemiSky","hemiGround","cloud"];for(let c of e)t[c].setRGB(0,0,0);let i=["fogNear","fogFar","sun","hemi","stars","aurora","cloudAmount","exposure","lamp","bloom","sat","contrast","vig"];for(let c of i)t[c]=0;let s=0;for(let c=1;c<8;c++)n[c]>n[s]&&(s=c);let r=jp[s].a.az,o=0,a=0;for(let c=0;c<8;c++){let h=n[c];if(h<.001)continue;let u=jp[c];for(let d of e)t[d].r+=u[d].r*h,t[d].g+=u[d].g*h,t[d].b+=u[d].b*h;for(let d of i)t[d]+=u.a[d]*h;let f=u.a.az;for(;f-r>180;)f-=360;for(;f-r<-180;)f+=360;a+=f*h,o+=u.a.el*h}t.az=a,t.el=o;let l=Math.cos(o*lh);return t.sunDir.set(Math.sin(a*lh)*l,Math.sin(o*lh),-Math.cos(a*lh)*l).normalize(),t}function r2(){let n=me(77),t=new $,e=6;for(let i=0;i<e;i++){let s=(i-(e-1)/2)*.55+(n()-.5)*.3,r=.55+n()*.45-Math.abs(s)*.25,o=r*.25+(n()-.5)*.1;t.add(new Je(r,1),G(s,o,(n()-.5)*.5,0,n()*6,0,1.15,.62,1),a=>{let l=ut(-.2,.7,a.y);return zf.setRGB(Qt(.62,1,l),Qt(.66,1,l),Qt(.78,1,l))})}return t.build()}var ch=class{constructor(t){this.scene=t,this.state=new Uf,this.time=0,this.uniforms={uTop:{value:new st},uHorizon:{value:new st},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new st},uStars:{value:0},uAurora:{value:0},uTime:{value:0},uDark:{value:0},uHdr:ys};let e=new fn({uniforms:this.uniforms,vertexShader:t2,fragmentShader:e2,side:Hn,depthWrite:!1,depthTest:!1,fog:!1});this.dome=new de(new an(1800,40,20),e),this.dome.frustumCulled=!1,this.dome.renderOrder=-100,t.add(this.dome),this.hemi=new na(16777215,6710886,1),t.add(this.hemi),this.sun=new oa(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let i=this.sun.shadow.camera;this.shadowExtent=62,i.left=-this.shadowExtent,i.right=this.shadowExtent,i.top=this.shadowExtent,i.bottom=-this.shadowExtent,i.near=5,i.far=420,this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=1.7,t.add(this.sun,this.sun.target),t.fog=new ko(13493494,30,460),t.background=null,this.cloudCount=34;let s=new fn({uniforms:{uCloud:{value:new st(1,1,1)},uShade:{value:new st(.6,.65,.8)},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new st(1,1,1)},uHaze:{value:new st(.8,.9,1)},uOpacity:{value:.96},uHdr:ys},vertexShader:n2,fragmentShader:i2,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1});this.cloudMat=s,this.clouds=new fi(r2(),s,this.cloudCount),this.clouds.frustumCulled=!1,this.clouds.renderOrder=-50;let r=me(5150);this.cloudData=[];for(let o=0;o<this.cloudCount;o++)this.cloudData.push({x:(r()-.5)*3200,z:(r()-.5)*3200,y:170+r()*170,s:55+r()*80,r:r()*J,thr:o/this.cloudCount});t.add(this.clouds),this._m=new ee,this._q=new on,this._p=new L,this._sv=new L,this._up=new L(0,1,0),this._xl=new L,this._yl=new L,this._c=new L,this.darkness=0}setShadowQuality(t,e){this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.shadowExtent=e;let i=this.sun.shadow.camera;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.updateProjectionMatrix()}update(t,e,i,s,r,o){this.time+=t;let a=this.state;s2(i,a);let l=s,c=this.uniforms;c.uTop.value.copy(a.skyTop),c.uHorizon.value.copy(a.horizon),c.uSunDir.value.copy(a.sunDir),c.uSunColor.value.copy(a.sunColor),c.uStars.value=a.stars,c.uAurora.value=a.aurora,c.uTime.value=this.time,c.uDark.value=l*.85,this.dome.position.copy(e.position);let h=this.scene.fog;zf.copy(a.fog),h.color.copy(zf).lerp(new st(460813),l),h.near=Qt(a.fogNear,4,l),h.far=Qt(a.fogFar,230,l),this.hemi.color.copy(a.hemiSky),this.hemi.groundColor.copy(a.hemiGround),this.hemi.intensity=a.hemi*Qt(1,.3,l),this.sun.color.copy(a.sunColor),this.sun.intensity=a.sun*(1-l),this.sun.castShadow=l<.98;let u=a.sunDir;this._xl.crossVectors(this._up,u).normalize(),this._yl.crossVectors(u,this._xl).normalize();let f=this.shadowExtent*2/this.sun.shadow.mapSize.x,d=Math.round(r.dot(this._xl)/f)*f,p=Math.round(r.dot(this._yl)/f)*f,x=r.dot(u);this._c.copy(this._xl).multiplyScalar(d).addScaledVector(this._yl,p).addScaledVector(u,x),this.sun.target.position.copy(this._c),this.sun.position.copy(this._c).addScaledVector(u,230),this.sun.target.updateMatrixWorld(),o.toneMappingExposure=a.exposure;let g=this.clouds,m=e.position,y=this.time*3.5;for(let _=0;_<this.cloudCount;_++){let S=this.cloudData[_],w=S.x+y-m.x,v=S.z+y*.3-m.z;w=((w+1600)%3200+3200)%3200-1600,v=((v+1600)%3200+3200)%3200-1600;let M=ut(S.thr,S.thr+.12,a.cloudAmount),A=S.s*M;this._p.set(m.x+w,Math.max(S.y,m.y+110),m.z+v),this._q.setFromAxisAngle(this._up,S.r),this._sv.set(A*1.5,A*.7,A),this._m.compose(this._p,this._q,this._sv),g.setMatrixAt(_,this._m)}g.instanceMatrix.needsUpdate=!0;let b=this.cloudMat.uniforms;b.uCloud.value.copy(a.cloud).lerp(a.fog,.08),b.uShade.value.copy(a.cloud).lerp(a.skyTop,.3).multiplyScalar(.8),b.uSunDir.value.copy(a.sunDir),b.uSunColor.value.copy(a.sunColor),b.uHaze.value.copy(a.fog).lerp(a.horizon,.5)}};var Of=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,o2=`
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
}`,a2=`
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
}`,l2=`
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
uniform vec2 uTexel;
uniform float uSharp;
varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec3 c = texture2D(tScene, vUv).rgb;
  if (uSharp > 0.0) {
    // contrast adaptive sharpening (after AMD CAS): crisper edges without halos, strongest where there is headroom
    vec3 b = texture2D(tScene, vUv + vec2(0.0, -uTexel.y)).rgb;
    vec3 d = texture2D(tScene, vUv + vec2(-uTexel.x, 0.0)).rgb;
    vec3 f = texture2D(tScene, vUv + vec2(uTexel.x, 0.0)).rgb;
    vec3 h = texture2D(tScene, vUv + vec2(0.0, uTexel.y)).rgb;
    vec3 mn = min(min(min(b, d), min(f, h)), c);
    vec3 mx = max(max(max(b, d), max(f, h)), c);
    vec3 amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, vec3(1e-4)), 0.0, 1.0));
    vec3 w = amp * (-1.0 / mix(8.0, 5.0, clamp(uSharp, 0.0, 1.0)));
    c = (c + (b + d + f + h) * w) / (1.0 + 4.0 * w);
  }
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
}`,Bf=new pt,Qi=new st,hh=class{constructor(t){this.renderer=t,this.supported=t.extensions.has("EXT_color_buffer_half_float")||t.extensions.has("EXT_color_buffer_float"),this.enabled=!1,this.level=0,this.sceneRT=null,this.mips=[],this.w=0,this.h=0,this.p={bloom:.5,sat:1.05,contrast:.12,vig:.2},this.threshold=1,this.sharp=.3,this.knee=.18,t.info.autoReset=!1;let e=new Ge;e.setAttribute("position",new ye(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.cam=new ar(-1,1,1,-1,0,1),this.mDown=new fn({uniforms:{tSrc:{value:null},uTexel:{value:new pt},uFirst:{value:1},uThreshold:{value:this.threshold},uKnee:{value:this.knee}},vertexShader:Of,fragmentShader:o2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.mUp=new fn({uniforms:{tSrc:{value:null},uTexel:{value:new pt},uWeight:{value:1}},vertexShader:Of,fragmentShader:a2,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:aa}),this.mComp=new fn({uniforms:{tScene:{value:null},tBloom:{value:null},uBloom:{value:.5},uSat:{value:1},uContrast:{value:0},uVig:{value:.2},uTime:{value:0},uAspect:{value:1.6},uTexel:{value:new pt},uSharp:{value:.3},uShadow:{value:new st(1,1,1)},uHigh:{value:new st(1,1,1)}},vertexShader:Of,fragmentShader:l2,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new de(e,this.mDown),this.quad.frustumCulled=!1,this.fsScene=new er,this.fsScene.add(this.quad)}setSharpness(t){this.sharp=t}setLevel(t){if(this.supported||(t=0),this.level=t,this.enabled=t>0,ys.value=this.enabled?1:0,!this.enabled){this.disposeTargets();return}this.disposeTargets(),this.build()}disposeTargets(){this.sceneRT&&(this.sceneRT.dispose(),this.sceneRT=null);for(let t of this.mips)t.dispose();this.mips=[]}build(){if(!this.enabled)return;this.renderer.getDrawingBufferSize(Bf);let e=Math.max(2,Math.floor(Bf.x)),i=Math.max(2,Math.floor(Bf.y));this.w=e,this.h=i,this.disposeTargets();let s=this.level>=2?4:2;this.sceneRT=new Jn(e,i,{type:di,samples:s,depthBuffer:!0,stencilBuffer:!1,minFilter:xn,magFilter:xn,generateMipmaps:!1}),this.sceneRT.isXRRenderTarget=!0,this.sceneRT.texture.colorSpace=Rn;let r=this.level>=2?5:4,o=e,a=i;for(let l=0;l<r;l++)o=Math.max(2,Math.ceil(o/2)),a=Math.max(2,Math.ceil(a/2)),this.mips.push(new Jn(o,a,{type:di,depthBuffer:!1,stencilBuffer:!1,minFilter:xn,magFilter:xn,generateMipmaps:!1}))}resize(){this.enabled&&this.build()}setAtmosphere(t,e){let i=this.p;i.bloom=t.bloom,i.sat=t.sat,i.contrast=t.contrast,i.vig=t.vig*.75+e*.22;let s=this.mComp.uniforms;Qi.copy(t.sunColor);let r=Math.max(Qi.r,Qi.g,Qi.b,1e-4);s.uHigh.value.setRGB(1,1,1).lerp(Qi.multiplyScalar(1/r),.2),Qi.copy(t.hemiSky),r=Math.max(Qi.r,Qi.g,Qi.b,1e-4),s.uShadow.value.setRGB(1,1,1).lerp(Qi.multiplyScalar(1/r),.16)}render(t,e,i){let s=this.renderer,r=this.mComp.uniforms;s.info.reset(),s.setRenderTarget(this.sceneRT),s.render(t,e);let o=this.mips;this.quad.material=this.mDown;let a=this.mDown.uniforms;a.uThreshold.value=this.threshold,a.uKnee.value=this.knee;for(let h=0;h<o.length;h++){let u=h===0?this.sceneRT:o[h-1];a.tSrc.value=u.texture,a.uTexel.value.set(1/u.width,1/u.height),a.uFirst.value=h===0?1:0,s.setRenderTarget(o[h]),s.render(this.fsScene,this.cam)}this.quad.material=this.mUp;let l=this.mUp.uniforms,c=s.autoClear;s.autoClear=!1;for(let h=o.length-1;h>=1;h--)l.tSrc.value=o[h].texture,l.uTexel.value.set(1/o[h].width,1/o[h].height),l.uWeight.value=1,s.setRenderTarget(o[h-1]),s.render(this.fsScene,this.cam);s.autoClear=c,this.quad.material=this.mComp,r.tScene.value=this.sceneRT.texture,r.tBloom.value=o[0].texture,r.uBloom.value=this.p.bloom,r.uSat.value=this.p.sat,r.uContrast.value=this.p.contrast,r.uVig.value=this.p.vig,r.uTime.value=i,r.uAspect.value=this.w/this.h,r.uTexel.value.set(1/this.w,1/this.h),r.uSharp.value=this.sharp,s.setRenderTarget(null),s.render(this.fsScene,this.cam)}};var dt=16777215,gr={uTime:{value:0},uLamp:{value:0}},Hf={uFade:{value:new pt(60,95)}};function ts(n,t={}){let e=t.ao!==!1&&n.type!=="MeshBasicMaterial",i=!!t.sway,s=t.swayK??1,r=!!t.fade,o=!!t.detail;return n.onBeforeCompile=a=>{i&&(a.uniforms.uTime=gr.uTime),o&&(a.uniforms.uPropDetail={value:Yp()}),r&&(a.uniforms.uFade=Hf.uFade),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vAccent;
        varying float vAccentMask;
        varying vec3 vBase;
        ${e?`attribute float aoH;
varying float vAO;`:""}
        ${i?"uniform float uTime;":""}
        ${r?"uniform vec2 uFade;":""}
        ${o?`attribute vec2 aDet;
varying vec3 vOP;
varying vec3 vON;
varying vec2 vDetCls;`:""}`).replace("#include <color_vertex>",`#include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vAccent = instanceColor.rgb;
        #else
          vAccent = vec3(1.0);
        #endif
        vAccentMask = step(0.985, min(color.r, min(color.g, color.b)));
        vColor.rgb = color.rgb;
        // the body colour is settled per vertex, so it blends smoothly where a model changes colour
        vec3 base_ = mix(color.rgb, vAccent, vAccentMask);
        ${o?`// class 4: foliage in shade, painted a neutral grey in the model; it keeps the instance colour but darker
        if (aDet.x > 3.5) base_ = vAccent * (color.r * 0.85);`:""}
        vBase = base_;`),(e||i||r||o)&&(a.vertexShader=a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
        float sw_ = gust_ * ${(.035*s).toFixed(4)} * pow(hg_, 1.15) / isc_;
        transformed.x += sw_;
        transformed.z += sw_ * 0.6;`:""}
        ${r?"transformed *= 1.0 - smoothstep(uFade.x, uFade.y, distance(ipos_, cameraPosition));":""}
        ${o?`vOP = position * isc_ + ipos_ * 0.173;
vON = normal;
vDetCls = aDet;`:""}`)),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vAccent;
        varying float vAccentMask;
        varying vec3 vBase;
        ${e?"varying float vAO;":""}
        ${o?`uniform sampler2D uPropDetail;
        varying vec3 vOP;
        varying vec3 vON;
        varying vec2 vDetCls;
        ${io}`:""}`).replace("#include <color_fragment>",`diffuseColor.rgb *= vBase;${e?`
diffuseColor.rgb *= vAO;`:""}${o?`
        float dvBump = 0.5;
        float dvFade = 0.0;
        int dCls = int(vDetCls.x + 0.5);
        if (dCls == 4) dCls = 0;
        {
          // leaf clumps, bark furrows, stone speckle or soft blotches, projected from three sides in object space
          vec3 aw = pow(abs(vON), vec3(3.0));
          aw /= aw.x + aw.y + aw.z + 1e-4;
          vec4 tt = texture2D(uPropDetail, vOP.zy * 0.5, 0.5) * aw.x + texture2D(uPropDetail, vOP.xz * 0.5, 0.5) * aw.y + texture2D(uPropDetail, vOP.xy * 0.5, 0.5) * aw.z;
          // the bump takes its height from a blurred copy: hairline strokes change within a pixel and would shatter the
          // screen-space derivatives into 2x2 pixel blocks
          vec4 tg = texture2D(uPropDetail, vOP.zy * 0.5, 2.0) * aw.x + texture2D(uPropDetail, vOP.xz * 0.5, 2.0) * aw.y + texture2D(uPropDetail, vOP.xy * 0.5, 2.0) * aw.z;
          float dv = dCls == 0 ? tt.x : (dCls == 1 ? tt.y : (dCls == 2 ? tt.z : tt.w));
          float amp = dCls == 0 ? 1.3 : (dCls == 1 ? 1.1 : (dCls == 2 ? 1.0 : 0.7));
          float far = 1.0 - smoothstep(70.0, 190.0, length(vViewPosition));
          diffuseColor.rgb *= 1.0 + (dv - 0.5) * amp * vDetCls.y * far;
          dvBump = dCls == 0 ? tg.x : tg.y;
          // bumps only read once a clump or furrow spans a handful of pixels; smaller than that they turn into noise
          float fpx = max(length(dFdx(vOP)), length(dFdy(vOP)));
          dvFade = smoothstep(4.0, 13.0, (dCls == 0 ? 0.3 : 0.09) / max(fpx, 1e-5));
        }`:""}`),o&&(a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          float hb = (dvBump - 0.5) * (dCls == 0 ? 0.075 : (dCls == 1 ? 0.04 : 0.0)) * vDetCls.y * dvFade;
          normal = bumpN(-vViewPosition, normal, hb, 1.0 - smoothstep(25.0, 100.0, length(vViewPosition)));
        }`))},n.customProgramCacheKey=()=>"accent-"+n.type+(e?"-ao":"")+(i?"-sway"+s:"")+(r?"-fade":"")+(o?"-detail":""),n}var tm=ts(new nn({vertexColors:!0}),{detail:!0}),em=ts(new nn({vertexColors:!0}),{sway:!0,detail:!0}),nm=ts(new nn({vertexColors:!0}),{sway:!0,swayK:3.2,fade:!0}),im=ts(new nn({vertexColors:!0}),{fade:!0}),Gf=ts(new Cn({vertexColors:!0}));Lf.push(Gf);var kf={},vs={},Ea={},c2=/^(pine|snowPine|oak|birch|bush|fern|grass|flower|palm|umbrellaTree|bananaPlant|willow|deadTree|neonTree|yucca|cactus|barrelCactus|mushroom)/,h2=/^(cottonTree|gumdropTree|candy|lollipop|cupcake|donut|iceCream|gingerbread|marshmallow|rockCandy|bean)/,sm=/^(rock|hoodoo|totem|tomb|crypt|stoneArch|standingStone|iceSpire|iceCrystal|snowCap|snowDrift)/,u2=/^(pine|snowPine|oak|birch|bush|palm|umbrellaTree|bananaPlant|willow|gumdropTree|cottonTree|yucca|barrelCactus|cactus|rock|snowDrift|bean)/;function f2(n,t){let e=n.attributes.color;if(!e)return;let i=e.count,s=new Float32Array(i*2),r=c2.test(t),o=h2.test(t),a=sm.test(t);for(let l=0;l<i;l++){let c=e.getX(l),h=e.getY(l),u=e.getZ(l),f=Math.max(c,h,u),d=Math.min(c,h,u),p=f>0?(f-d)/f:0,x=3,g=.6;c>.985&&h>.985&&u>.985?(x=r?0:3,g=r?1:.7):h>c*1.08&&h>=u&&p>.2?(x=0,g=.9):c>h&&h>=u&&f<.62&&p>.25?(x=1,g=1):r&&p<.08&&f>.3&&f<.75?(x=4,g=.9):p<.24&&(x=a||f<.55?2:3,g=a?1:.8),o&&(x=3,g=.55),a&&x!==3&&(x=2,g=1),s[l*2]=x,s[l*2+1]=g}n.setAttribute("aDet",new ye(s,2))}function rm(n){let t=n.attributes.color;if(!t)return;let e=t.count,i=new Float32Array(e*2);for(let s=0;s<e;s++){let r=t.getX(s),o=t.getY(s),a=t.getZ(s),l=Math.max(r,o,a),c=Math.min(r,o,a),h=l>0?(l-c)/l:0,u=3,f=.55;r>o&&o>=a&&l<.62&&h>.25?(u=1,f=.9):l<.1&&(f=.15),i[s*2]=u,i[s*2+1]=f}n.setAttribute("aDet",new ye(i,2))}function d2(n,t){if(n.index)return;let e=n.attributes.position,i=n.attributes.normal,s=e.count,r=s/3|0,o=new Float32Array(r),a=new Float32Array(r),l=new Float32Array(r),c=new Float32Array(r),h=new Float32Array(r),u=new Float32Array(r);for(let x=0;x<r;x++){let g=x*3,m=e.getX(g+1)-e.getX(g),y=e.getY(g+1)-e.getY(g),b=e.getZ(g+1)-e.getZ(g),_=e.getX(g+2)-e.getX(g),S=e.getY(g+2)-e.getY(g),w=e.getZ(g+2)-e.getZ(g),v=y*w-b*S,M=b*_-m*w,A=m*S-y*_,R=Math.hypot(v,M,A)||1;o[x]=v,a[x]=M,l[x]=A,c[x]=v/R,h[x]=M/R,u[x]=A/R}let f=new Array(s),d=new Map;for(let x=0;x<s;x++){let g=Math.round(e.getX(x)*400)+","+Math.round(e.getY(x)*400)+","+Math.round(e.getZ(x)*400);f[x]=g;let m=d.get(g);m||d.set(g,m=[]),m.push(x/3|0)}let p=Math.cos(t*Math.PI/180);for(let x=0;x<s;x++){let g=x/3|0,m=0,y=0,b=0;for(let S of d.get(f[x]))c[g]*c[S]+h[g]*h[S]+u[g]*u[S]>=p&&(m+=o[S],y+=a[S],b+=l[S]);let _=Math.hypot(m,y,b);_>1e-9&&i.setXYZ(x,m/_,y/_,b/_)}i.needsUpdate=!0}function uh(n){if(!Ea[n]){if(!kf[n])throw new Error("unknown prop "+n);let t=kf[n]();Ea[n]=t.isBufferGeometry?t:t.build(),Ea[n].userData.shared=!0;let e=Ea[n];e.computeBoundingBox();let i=e.attributes.position.count;e.setAttribute("aoH",new ye(new Float32Array(i).fill(Math.max(.2,e.boundingBox.max.y)),1)),vs[n].noDetail||(u2.test(n)&&!vs[n].flat&&d2(e,sm.test(n)?30:58),f2(e,n))}return Ea[n]}var it=(n,t,e={})=>{kf[n]=t,vs[n]={glow:!1,cast:!0,receive:!0,...e}},_n=new st;function Qp(n,t){return()=>{let e=new $,i=me(100+n*7+(t?50:0)),s=[6.8,8.2,9.6][n],r=[2,2.3,2.6][n],o=[1923636,1988678,2843944][n],a=[4165450,3836512,5808195][n];e.cyl(0,1.1,0,.17,.28,2.2,5,5980208);let l=4;for(let c=0;c<l;c++){let h=c/l,u=1.25+h*(s-2.6),f=r*(1-h*.74),d=(s-1.25)/l*1.5,p=new st(o).lerp(new st(a),h*.8+.1),x=new st(a).lerp(new st(o),0),g=new st(15923199),m=new st(13229298),y=b=>{let _=Dt((b.y-u)/d,0,1);return t&&_>.22+.15*Ie(b.x*3+c,b.z*3)?_n.copy(g).lerp(m,1-_):_n.copy(p).lerp(x,_)};e.add(new ve(f,d,7,1,!0),G(0,u+d/2,0,0,i()*6,0),y)}return e}}for(let n=0;n<3;n++)it("pine"+n,Qp(n,!1)),it("snowPine"+n,Qp(n,!0));function om(n,t){return()=>{let e=new $,i=me(900+n),s=2+n*.5;e.cyl(0,s/2,0,.2,.34,s,6,7031346),e.cyl(.35,s*.85,.1,.07,.12,1.2,4,7031346,0,0,-.9);let r=[[0,s+1.35,0,2.2],[1.3,s+.7,.4,1.5],[-1.2,s+.9,-.5,1.6],[.2,s+2.4,-.2,1.4]];for(let[o,a,l,c]of r)e.add(new Je(c,1),G(o,a,l,i()*3,i()*6,0,1,.88,1),h=>h.y<a-c*.35?_n.setRGB(t,t,t):_n.set(dt));return e}}it("oak0",om(0,.4));it("oak1",om(1,.45));it("birch",()=>{let n=new $,t=me(31);n.cyl(0,2.6,0,.13,.19,5.2,6,15657695);for(let i=0;i<7;i++){let s=.5+i*.7+t()*.3;n.cyl(0,s,0,.145,.15,.1,6,2894892)}let e=[[0,5.6,0,1.5],[.7,4.8,.3,1],[-.7,5,-.3,1.1]];for(let[i,s,r,o]of e)n.add(new Je(o,1),G(i,s,r,t()*3,t()*6,0,.9,1.15,.9),a=>a.y<s-o*.5?_n.setRGB(.55,.55,.55):_n.set(dt));return n});it("bush",()=>{let n=new $,t=me(5);for(let e=0;e<3;e++){let i=.5+t()*.35;n.add(new Je(i,1),G((t()-.5)*.9,i*.6,(t()-.5)*.9,0,t()*6,0,1,.8,1),s=>s.y<.08?_n.setRGB(.35,.35,.35):_n.set(dt))}return n},{cast:!1});it("fern",()=>{let n=new $,t=6;for(let e=0;e<t;e++){let i=e/t*J,s=new ve(.14,1.1,3,1,!0);s.translate(0,.55,0),n.add(s,G(Math.cos(i)*.1,0,Math.sin(i)*.1,Math.sin(i)*1,i,Math.cos(i)*0+0),r=>r.y<.3?_n.setRGB(.18,.3,.12):_n.set(dt))}return n},{small:!0,cast:!1});it("grass",()=>{let n=new $;for(let t=0;t<4;t++){let e=t/4*J+.3,i=.55+t%2*.3,s=new ve(.075,i,3,1,!0);s.translate(0,i/2,0),n.add(s,G(Math.cos(e)*.12,0,Math.sin(e)*.12,Math.sin(e)*.28,e,-Math.cos(e)*.28),r=>r.y<i*.4?_n.setRGB(.1,.22,.07):_n.set(dt))}return n},{small:!0,cast:!1,receive:!1});it("flower",()=>{let n=new $;return n.cyl(0,.22,0,.012,.016,.44,3,3897902),n.add(new Je(.1,0),G(0,.46,0,0,0,0,1,.65,1),dt),n.add(new ve(.07,.04,5),G(0,.5,0),16765514),n},{small:!0,cast:!1,receive:!1});it("mushroom",()=>{let n=new $;n.cyl(0,.2,0,.07,.1,.4,6,15985368),n.add(new Je(.28,1),G(0,.42,0,0,0,0,1,.62,1),t=>t.y<.4?_n.setRGB(.8,.75,.65):_n.set(dt));for(let t=0;t<4;t++){let e=t*1.7;n.add(new Je(.045,0),G(Math.cos(e)*.16,.56-Math.abs(Math.cos(e*1.3))*.04,Math.sin(e)*.16),16775144)}return n},{small:!0,cast:!1});it("stump",()=>{let n=new $;return n.cyl(0,.3,0,.35,.42,.6,7,6965810),n.cyl(0,.61,0,.33,.33,.04,7,13212258),n});it("log",()=>{let n=new $;return n.cyl(0,.3,0,.3,.3,3.2,7,7163188,0,0,Math.PI/2),n.cyl(1.61,.3,0,.27,.27,.04,7,13673834,0,0,Math.PI/2),n.cyl(-1.61,.3,0,.27,.27,.04,7,13673834,0,0,Math.PI/2),n});function xr(n,t,e){return()=>{let i=new Je(1,n===2?2:1),s=i.attributes.position;for(let l=0;l<s.count;l++){let c=s.getX(l),h=s.getY(l),u=s.getZ(l),f=.78+.34*(Ie(c*1.9+n*7,u*1.9+h*1.6)*.5+.5)+.12*Ie(c*5+n,h*5-u*3);s.setXYZ(l,c*f,h*f*.78,u*f*(n===1?1.35:1))}let r=new $,o=new st(t),a=new st(e);return r.add(i,G(0,.28,0),l=>_n.copy(o).lerp(a,Dt((l.y+.3)/1.1,0,1))),r}}it("rock0",xr(0,7303533,10132630));it("rock1",xr(1,7696490,10656914));it("rock2",xr(2,6842992,9737888));it("rockSnow",xr(0,6975624,15791871));it("rockRed",xr(1,10111532,14252362));it("rockCoast",xr(2,6252144,10133672));it("rockMoss",xr(0,3951168,6978152));it("bean",()=>{let n=new Je(1,1),t=new $;return t.add(n,G(0,.4,0,0,0,0,1.3,.8,.85),e=>e.y<0?_n.setRGB(.6,.6,.6):_n.set(dt)),t});function am(n,t,e,i,s,r,o,a){let l=(i+s)/2;n.quad([t,r,i],[e,r,i],[e,o,l],[t,o,l],a),n.quad([e,r,s],[t,r,s],[t,o,l],[e,o,l],a),n.tri([t,r,s],[t,r,i],[t,o,l],a),n.tri([e,r,i],[e,r,s],[e,o,l],a)}it("cabin",()=>{let n=new $;for(let t=0;t<6;t++){let e=t%2?8016434:6964521;n.box(-2.6,t*.42,-2,2.6,(t+1)*.42,2,e)}return n.box(-2.7,2.52,-2.1,2.7,2.62,2.1,4928290),am(n,-2.9,2.9,-2.4,2.4,2.55,4.1,dt),n.box(-1,0,2,-.1,1.9,2.06,3876892),n.box(.7,1,2,1.7,1.8,2.06,16769184),n.box(1.7,2,-1.2,2.4,4.6,-.5,7170662),n});it("cabinWin",()=>{let n=new $;return n.box(.75,1.05,2.07,1.65,1.75,2.09,16767370),n.box(-2.62,1.05,-.5,-2.58,1.75,.5,16767370),n},{glow:!0,cast:!1,receive:!1});it("barn",()=>{let n=new $;return n.box(-4,0,-3,4,3.4,3,dt),am(n,-4.3,4.3,-3.4,3.4,3.3,6.2,5850170),n.box(-1.3,0,3,1.3,2.7,3.06,15986662),n.box(-1.3,0,3,-1.2,2.7,3.08,15986662),n.quad([-1.3,0,3.07],[1.3,2.7,3.07],[1.2,2.7,3.07],[-1.4,0,3.07],15986662),n.quad([1.3,0,3.07],[-1.3,2.7,3.07],[-1.2,2.7,3.07],[1.4,0,3.07],15986662),n});it("pumpkin",()=>{let n=new $;return n.add(new Je(.42,1),G(0,.3,0,0,0,0,1.15,.8,1.15),t=>t.y<.02?_n.setRGB(.6,.35,.1):_n.set(dt)),n.cyl(0,.62,0,.04,.06,.16,4,5204778),n},{small:!0,cast:!1});it("haystack",()=>{let n=new $;return n.cyl(0,.9,0,1.25,1.35,1.8,8,14200906),n.cone(0,2,0,1.3,1,8,13212732),n});it("leafPile",()=>{let n=new $;return n.add(new Je(.7,1),G(0,.1,0,0,0,0,1.5,.45,1.3),t=>t.y<-.1?_n.setRGB(.4,.3,.1):_n.set(dt)),n},{small:!0,cast:!1});it("fence",()=>{let n=new $;for(let t=0;t<3;t++)n.box(-1.5+t*1.5-.06,0,-.06,-1.5+t*1.5+.06,1,.06,8215096);return n.box(-1.5,.7,-.03,1.5,.78,.03,9070146),n.box(-1.5,.35,-.03,1.5,.43,.03,9070146),n},{cast:!1});var es=n=>new st(n),so=(n,t,e)=>es(n).lerp(es(t),Dt(e,0,1)),bn=(n,t=1)=>new Je(n,t),ci=Math.PI;function Ta(n,t,e,i,s,r,o,a=0){let l=G(t,0,e,i,a,s),c=new _e(r,r*1.1,o*.68,6);c.translate(0,o*.34,0);let h=new ve(r,o*.36,6);h.translate(0,o*.68+o*.18,0);let u=f=>so(4163284,15137023,f.y/3.4+.1*Ie(f.x*3,f.z*3));n.add(c,l,u),n.add(h,l,u)}it("iceCrystal",()=>{let n=new $,t=me(61);Ta(n,0,0,.06,-.05,.55,3.6,.3);for(let e=0;e<6;e++){let i=e/6*J+t()*.7,s=.55+t()*.55,r=.35+t()*.25;Ta(n,Math.sin(i)*s,Math.cos(i)*s,Math.cos(i)*r,-Math.sin(i)*r,.22+t()*.2,1.3+t()*1.7,t()*3)}return n.add(bn(.9,0),G(0,0,0,0,.4,0,1.2,.5,1.1),13625080),n});it("iceGlow",()=>{let n=new $,t=me(62);for(let e=0;e<5;e++){let i=t()*J,s=.3+t()*.8;n.cone(Math.sin(i)*s,.35,Math.cos(i)*s,.12,.7+t()*.5,5,so(6740223,15269887,t()))}return n},{glow:!0,cast:!1,receive:!1,small:!0});it("iceSpire",()=>{let n=new $,t=me(88),e=o=>so(5214166,15399423,o.y/17+.08*Ie(o.x*2,o.z*2)),i=0,s=0,r=0;for(let[o,a,l]of[[2.3,1.9,5],[1.9,1.4,4.6],[1.4,.8,4.2]])n.add(new _e(a,o,l,6),G(i,r+l/2,s,.05,t()*6,.04),e),r+=l,i+=(t()-.5)*.7,s+=(t()-.5)*.7;return n.add(new ve(.85,3.6,6),G(i,r+1.8,s),e),Ta(n,2,.6,0,-.5,.55,5.5,.4),Ta(n,-1.8,-.9,.2,.45,.5,4.6,1.1),Ta(n,.4,2.2,-.45,.1,.4,3.6,2),n});it("snowman",()=>{let n=new $,t=e=>so(13820404,16186111,e.y/2.4+.2);n.add(bn(.74,1),G(0,.62,0),t),n.add(bn(.54,1),G(0,1.55,0),t),n.add(bn(.38,1),G(0,2.24,0),t);for(let e of[-1,1])n.box(e*.14-.035,2.3,.33,e*.14+.035,2.37,.38,1381658);n.add(new ve(.06,.36,5),G(0,2.2,.5,ci/2),15759898);for(let e of[1.2,1.5,1.8])n.box(-.04,e,.5,.04,e+.08,.55,1381658);return n.add(new li(.4,.075,6,12),G(0,1.95,0,ci/2),dt),n.box(.18,1.5,.3,.3,1.93,.4,dt),n.cyl(0,2.65,0,.24,.26,.4,8,1710626),n.cyl(0,2.46,0,.4,.4,.05,8,1710626),n.beam([.5,1.6,0],[1.25,2.1,.1],.06,.06,6965804),n.beam([-.5,1.6,0],[-1.25,2.05,.1],.06,.06,6965804),n});it("iglu",()=>{let n=new $,t=2.7,e=2.3,i=5,s=12,r=(a,l)=>[t*Math.cos(a)*Math.cos(l),e*Math.sin(a),t*Math.cos(a)*Math.sin(l)],o=[16054783,8826594,13624056,7314390,15003903];for(let a=0;a<i;a++){let l=a/i*(ci/2),c=(a+1)/i*(ci/2);for(let h=0;h<s;h++){let u=(h+(a&1)*.5)/s*J,f=(h+1+(a&1)*.5)/s*J,d=o[(h*2+a*3+(h>>1))%o.length];n.quad(r(l,u),r(c,u),r(c,f),r(l,f),d)}}return n.box(-.9,0,2,.9,1.1,3.9,9417958),n.add(new _e(.9,.9,1.9,8,1,!1,0,ci),G(0,1.1,2.95,ci/2,ci/2,0),14478591),n.box(-.58,0,3.55,.58,1,3.95,1843760),n.beam([1.5,0,4.2],[1.5,1.5,4.2],.1,.1,5913124),n.sphere(1.5,1.62,4.2,.2,3811872,1),n});it("igluGlow",()=>{let n=new $;return n.box(-.5,.05,3.9,.5,.95,3.97,16757575),n.add(new _e(.42,.42,.08,10),G(0,1.5,2.12,1,0,0),16762475),n.sphere(1.5,1.64,4.2,.27,16757575,1),n},{glow:!0,cast:!1,receive:!1});it("snowDrift",()=>{let n=new $;return n.add(bn(1,1),G(0,.05,0,0,0,0,2.4,.55,1.5),t=>so(13623283,16186111,t.y/.5+.3)),n},{cast:!1,small:!0});it("penguin",()=>{let n=new $,t=1909811;n.add(bn(.3,1),G(0,.44,0,0,0,0,1,1.4,.85),t),n.add(bn(.24,1),G(0,.42,.1,0,0,0,.9,1.3,.7),16054011),n.add(bn(.2,1),G(0,.96,.02),t),n.add(new ve(.055,.18,4),G(0,.92,.22,ci/2),15899182);for(let e of[-1,1])n.box(e*.08-.025,1,.15,e*.08+.025,1.06,.2,16777215),n.beam([e*.27,.72,0],[e*.38,.3,-.05],.05,.12,t),n.box(e*.09-.07,0,.02,e*.09+.07,.05,.26,15899182);return n},{small:!0});it("snowCap",()=>{let n=new $;return n.add(bn(1,1),G(0,0,0,0,0,0,1,.45,1),16054783),n},{cast:!1,small:!0});function p2(n){return()=>{let t=new $,e=[3.8,4.9,3.1][n];t.cyl(0,e/2,0,.32,.4,e,7,dt),t.add(bn(.32,1),G(0,e,0),dt);let i=[[[-1,.5,1,1.5],[1,.62,.9,1.15]],[[1,.5,1.1,1.9],[-1,.68,.8,1.3],[-1,.34,.7,.8]],[[1,.55,.9,1.2]]][n];for(let[s,r,o,a]of i){let l=e*r;t.cyl(s*o*.5,l,0,.19,.19,o,6,dt,0,0,ci/2),t.add(bn(.2,1),G(s*o,l,0),dt),t.cyl(s*o,l+a/2,0,.18,.19,a,6,dt),t.add(bn(.18,1),G(s*o,l+a,0),dt)}return t.add(bn(.1,0),G(.08,e+.28,.1),16734888),t}}for(let n=0;n<3;n++)it("cactus"+n,p2(n));it("barrelCactus",()=>{let n=new $;n.add(bn(.5,1),G(0,.4,0,0,0,0,1,.85,1),dt);for(let t=0;t<6;t++){let e=t/6*J;n.box(Math.cos(e)*.46-.025,.12,Math.sin(e)*.46-.025,Math.cos(e)*.46+.025,.62,Math.sin(e)*.46+.025,15788224)}return n.add(bn(.12,0),G(0,.82,0),16765498),n},{small:!0});it("yucca",()=>{let n=new $;for(let t=0;t<10;t++){let e=t/10*J,i=.5+t%3*.22,s=new ve(.07,1.5,3);s.translate(0,.75,0),n.add(s,G(0,.1,0,i,e,0),r=>r.y<.3?es(4942394):es(dt))}n.cyl(0,.9,0,.025,.035,1.8,4,14272410);for(let t=0;t<4;t++)n.add(bn(.08,0),G(Math.sin(t*2)*.07,1.4+t*.12,Math.cos(t*2)*.07),16774096);return n},{small:!0,cast:!1});it("hoodoo",()=>{let n=new $,t=me(12),e=[[2,1.7,2.3],[1.6,1.15,2.1],[1.2,.95,1.9],[.95,1.3,1.4]],i=0;return e.forEach(([s,r,o],a)=>{let l=(t()-.5)*.35,c=(t()-.5)*.35,h=a%2?15315056:null;n.add(new _e(r,s,o,7),G(l,i+o/2,c,0,t()*6,0),u=>h?es(h).lerp(es(13135932),Ie(u.x*2,u.z*2)*.5+.2):es(dt)),i+=o-.05}),n.add(bn(1.55,1),G(.05,i+.3,0,0,.5,0,1,.55,1),s=>es(11096111).lerp(es(14256722),Dt((s.y-i)/.9,0,1))),n});it("tumbleweed",()=>{let n=new $;return n.add(bn(.5,1),G(0,.45,0,0,0,0,1,.9,1),t=>so(8018996,13149542,t.y/.9)),n.add(bn(.38,0),G(.12,.55,-.1,1,.4,0),5915686),n},{small:!0,cast:!1});it("saloon",()=>{let n=new $,t=9724992,e=5716516;n.box(-4.6,-4,-3.7,4.6,.3,4.6,9067066),n.box(-4.5,0,-3.6,4.5,5.1,3.5,{side:t,top:e,bottom:e}),n.box(-4.8,5.1,-3.9,4.8,5.35,3.8,e),n.box(-4.8,5.35,3.4,4.8,7.7,3.7,dt),n.box(-3.3,5.7,3.71,3.3,7.2,3.78,15851956);for(let[i,s,r]of[[-2.6,-1,6.2],[-.6,.9,6.2],[1.3,2.6,6.2]])n.box(i,r,3.79,s,r+.5,3.83,e);n.box(-4.9,0,3.7,4.9,.28,6.4,t),n.box(-5,3.35,3.7,5,3.55,6.6,e);for(let i of[-4.7,-1.6,1.6,4.7])n.box(i-.12,0,6.2,i+.12,3.4,6.45,e);n.box(-4.9,3.55,6.4,4.9,4.6,6.46,t);for(let i of[-1,1])n.box(i*.62-.55*(i>0?0:1)-0,.3,3.55,i*.62+.55*(i>0?1:0),2.05,3.62,6962980);return n.box(-1.2,.3,3.5,1.2,2.3,3.54,2102284),n.box(2.6,4.5,1.5,4.6,5.1,3.4,t),n.box(-4.2,5.35,-3,-3.3,7,-2.2,3816e3),n});it("saloonWin",()=>{let n=new $;for(let t of[-3.4,2.5])n.box(t,1,3.51,t+1.5,2.6,3.55,16762726);for(let t of[-3.4,-.7,2])n.box(t,4,3.51,t+1.3,5,3.55,16762726);return n},{glow:!0,cast:!1,receive:!1});it("windmill",()=>{let n=new $,t=7304320,e=10119744,i=10;for(let[s,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([s*1.4,0,r*1.4],[s*.55,i,r*.55],.16,.16,t);for(let s of[2.5,5.2,7.7]){let r=1.4-.85*s/i;for(let[o,a]of[[[-r,s,-r],[r,s,-r]],[[r,s,-r],[r,s,r]],[[r,s,r],[-r,s,r]],[[-r,s,r],[-r,s,-r]]])n.beam(o,a,.09,.09,t)}n.box(-.7,i,-.7,.7,i+.5,.7,4935514),n.box(-.3,i+.5,-.45,.3,i+1.1,1.1,5922668),n.cyl(0,i+.8,1.2,.18,.18,.5,6,3816774,ci/2,0,0);for(let s=0;s<14;s++){let r=s/14*J,o=[Math.sin(r)*1.7,i+.8+Math.cos(r)*1.7,1.5];n.add(new wn(.5,2.3,.05),G(o[0],o[1],o[2],0,0,-r),s%2?dt:15921902)}return n.beam([0,i+.8,-.4],[0,i+.8,-3.6],.12,.12,t),n.box(-.04,i+.2,-4.4,.04,i+1.7,-3.4,dt),n.cyl(0,.5,0,1.6,1.6,1,10,e),n});it("waterTower",()=>{let n=new $,t=5918791;for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([e*1.9,0,i*1.9],[e*1.5,8.2,i*1.5],.2,.2,t);for(let e of[3,5.8]){let i=1.9-.4*e/8.2;for(let[s,r]of[[[-i,e,-i],[i,e,-i]],[[i,e,-i],[i,e,i]],[[i,e,i],[-i,e,i]],[[-i,e,i],[-i,e,-i]]])n.beam(s,r,.12,.12,t)}n.beam([-1.85,.2,-1.85],[1.55,5.8,-1.55],.07,.07,t),n.beam([1.85,.2,-1.85],[-1.55,5.8,-1.55],.07,.07,t),n.beam([1.85,.2,1.85],[-1.55,5.8,1.55],.07,.07,t),n.beam([-1.85,.2,1.85],[1.55,5.8,1.55],.07,.07,t),n.cyl(0,9.9,0,2.2,2.2,3.4,12,dt);for(let e of[8.7,10,11.3])n.cyl(0,e,0,2.27,2.27,.1,12,3813928);return n.cone(0,12.2,0,2.5,1.6,12,4864816),n.cyl(0,13.2,0,.08,.08,1.2,4,t),n.box(2.35,.2,-.1,2.5,8.3,.1,t),n});it("wagon",()=>{let n=new $,t=8016434;n.box(-1.5,.7,-.75,1.5,1,.75,t);for(let l of[-1,1])n.box(-1.5,1,l*.75-.04,1.5,1.45,l*.75+.04,9069120);n.box(-1.54,1,-.75,-1.46,1.45,.75,9069120),n.box(1.46,1,-.75,1.54,1.45,.75,9069120);for(let[l,c]of[[-1,.62],[1,.5]])for(let h of[-1,1]){n.cyl(l,c,h*.84,c,c,.08,10,5913122,ci/2,0,0),n.cyl(l,c,h*.84,c*.2,c*.2,.14,6,2894896,ci/2,0,0);for(let u=0;u<4;u++)n.add(new wn(c*1.9,.05,.06),G(l,c,h*.84,0,0,u/4*ci),6965804)}let e=[-1.4,1.45,-.7],i=[-1.4,1.45,.7],s=[-1.4,2.35,0],r=[1.4,2.35,0],o=[1.4,1.45,-.7],a=[1.4,1.45,.7];return n.quad(e,s,r,o,15787724),n.quad(a,r,s,i,15787724),n.tri(e,i,s,14997688),n.tri(a,o,r,14997688),n.beam([1.5,.85,0],[3.3,.5,0],.1,.1,t),n.box(-.9,1,-.4,-.2,1.4,.3,10123850),n},{small:!0});it("totem",()=>{let n=new $;[4160906,13189162,15777840,3050074,8014504].forEach((e,i)=>{let s=i*1.15;n.box(-.55,s,-.55,.55,s+1.15,.55,e);for(let r of[-1,1])n.box(r*.27-.1,s+.65,.55,r*.27+.1,s+.85,.58,16777215),n.box(r*.27-.04,s+.69,.58,r*.27+.04,s+.8,.6,1381658);n.box(-.3,s+.22,.55,.3,s+.4,.6,i%2?1381658:16183782),i%2===0&&n.add(new ve(.14,.4,4),G(0,s+.5,.7,ci/2,0,0),15899182)});for(let e of[-1,1])n.box(e*.55,4.3,-.12,e*1.7,4.55,.12,dt),n.box(e*1.2,4.55,-.12,e*1.85,4.85,.12,15777840);return n.cone(0,5.95,0,.5,.5,4,13189162),n},{small:!1});it("stoneArch",()=>{let n=new $,t=new li(11,2.7,9,22,ci),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=e.getX(s),o=e.getY(s),a=e.getZ(s),l=1+.16*Ie(r*.3+4,o*.3+a*.4);e.setXYZ(s,r*(1+.03*Ie(o*.2,a)),o*(1+.02*Ie(r*.2,a)),a*l*1.5)}let i=s=>{let r=Math.floor((s.y+1.2*Ie(s.x*.3,s.z*.5))*.5);return es([13198138,14715468,11028524,15778426,13792330][(r%5+5)%5])};n.add(t,G(0,0,0),i);for(let s of[-1,1])n.add(bn(3.6,1),G(s*12.8,.6,0,0,.3,0,1.1,.8,1.4),i),n.add(bn(2.2,1),G(s*9.2,0,2.2,0,1.3,0,1,.6,1),i);return n},{keep:!0});var Pe=Math.PI,je=n=>new st(n);var ne=(n,t=1)=>new Je(n,t),m2=new L(0,1,0),Vf=new L,Wf=new L,fh=new L,lm=new on,g2=new L(1,1,1);function pi(n,t,e,i,s,r=!0){let o=t.length-2;for(let a=0;a<=o;a++){Vf.set(t[a][0],t[a][1],t[a][2]),Wf.set(t[a+1][0],t[a+1][1],t[a+1][2]),fh.copy(Wf).sub(Vf);let l=fh.length();if(l<1e-5)continue;fh.divideScalar(l),lm.setFromUnitVectors(m2,fh);let c=new ee().compose(Vf.clone().add(Wf).multiplyScalar(.5),lm,g2),h=typeof s=="function"?(u,f,d)=>s(u,f,d,a):s;n.add(new _e(e[a+1],e[a],l,i,1,!(r&&a===o)),c,h)}}function Aa(n,t,e,i,s,r=s){let o=t.length,a=[],l=[];for(let u=0;u<o;u++){let f=e(u/(o-1),u)/2;a.push([t[u][0]-i[0]*f,t[u][1]-i[1]*f,t[u][2]-i[2]*f]),l.push([t[u][0]+i[0]*f,t[u][1]+i[1]*f,t[u][2]+i[2]*f])}let c=u=>u&&u.isColor?u:je(u),h=(u,f,d,p,x)=>{for(let g of[u,f,d])n.p.push(g[0],g[1],g[2]),n.n.push(p[0],p[1],p[2]),n.c.push(x.r,x.g,x.b)};for(let u=0;u<o-1;u++){let f=(u+.5)/(o-1),d=c(typeof s=="function"?s(f,u):s),p=c(typeof r=="function"?r(f,u):r),x=[t[u+1][0]-t[u][0],t[u+1][1]-t[u][1],t[u+1][2]-t[u][2]],g=i[1]*x[2]-i[2]*x[1],m=i[2]*x[0]-i[0]*x[2],y=i[0]*x[1]-i[1]*x[0],b=Math.hypot(g,m,y)||1;g/=b,m/=b,y/=b,m<0&&(g=-g,m=-m,y=-y),g*=.6,y*=.6,m=m*.6+.4;let _=[g,m,y];h(a[u],l[u],l[u+1],_,d),h(a[u],l[u+1],a[u+1],_,d),h(a[u],l[u+1],l[u],_,p),h(a[u],a[u+1],l[u+1],_,p)}}function Xf(n,t,e,i,s,r=s){n.tri(t,e,i,s),n.tri(t,i,e,r)}function qf(n,t,e,i=7){let s=[];for(let r=0;r<i;r++){let o=r/(i-1);s.push([n*o,t*o-e*o*o,0])}return s}function Yf(n,t,e,i,s){let r=Math.cos(t),o=Math.sin(t);return n.map(a=>[e+a[0]*r+a[2]*o,i+a[1],s-a[0]*o+a[2]*r])}var mi=16183260;function x2(n){return()=>{let t=new $,e=me(300+n),i=[9.6,8.2,6.4][n],s=[1.3,3.4,.6][n],r=[10,9,9][n],o=[4.3,3.9,3.4][n],a=[],l=[];for(let h=0;h<=6;h++){let u=h/6;a.push([s*u*u,i*u,.25*s*Math.sin(u*3)]),l.push(.32-.16*u)}pi(t,a,l,6,(h,u,f,d)=>d&1?je(11045476):je(12558198),!1);let c=a[6];t.add(ne(.34,1),G(c[0],c[1]+.05,c[2]),9071174);for(let h=0;h<r;h++){let u=h/r*J+(e()-.5)*.35,f=o*(.85+e()*.3),d=1+h%2*.9+e()*.5,p=2.4+e()*1.1,x=Yf(qf(f,d,p,7),u,c[0],c[1]+.1,c[2]),g=[Math.sin(u),0,Math.cos(u)];Aa(t,x,(m,y)=>1.25*Math.sin(Pe*Math.pow(m,.6))*(y%2?.74:1)+.05,g,dt,dt)}for(let h=0;h<3;h++){let u=h*2.1+e();t.add(ne(.2,0),G(c[0]+Math.cos(u)*.3,c[1]-.25,c[2]+Math.sin(u)*.3),5914920)}return t}}for(let n=0;n<3;n++)it("palm"+n,x2(n));it("umbrellaTree",()=>{let n=new $,t=me(55);pi(n,[[0,0,0],[.4,1.8,.1],[-.2,3.4,0],[.3,4.8,.1]],[.3,.24,.18,.14],6,10124376,!1);for(let[e,i,s,r,o]of[[.2,5.1,0,3,.42],[-1.1,4.4,.6,2,.4],[1.5,4.5,-.5,2.1,.4]])n.add(ne(r,1),G(e,i,s,0,t()*6,0,1,o,1),a=>a.y<i-r*o*.3?je(4885050):je(dt));return n});it("bananaPlant",()=>{let n=new $,t=me(77);pi(n,[[0,0,0],[.05,1.1,0],[.1,2.2,0]],[.22,.18,.12],6,8364604,!1);for(let e=0;e<7;e++){let i=e/7*J+t()*.5,s=2.9+t()*.9,r=Yf(qf(s,1.5+t()*.5,2.6+t()*.8,6),i,.1,2.2,0),o=[Math.sin(i),0,Math.cos(i)];Aa(n,r,a=>1.15*Math.sin(Pe*Math.pow(a,.7))+.05,o,dt,dt)}return n.add(ne(.26,0),G(.2,1.95,.25,0,0,0,1,1.6,1),13226570),n});it("beachUmbrella",()=>{let n=new $;n.cyl(0,1.2,0,.035,.04,2.45,5,15327952,0,0,.1);let t=new ve(1.5,.62,8,1,!1);return n.add(t,G(-.12,2.5,0,0,0,.1),(e,i)=>{let s=Math.atan2(e.z,e.x+.12);return Math.floor((s+Pe)/(Pe/4))&1?je(dt):je(mi)}),n.add(ne(.07,0),G(-.14,2.82,0,0,0,.1),15913802),n},{small:!0});it("lounger",()=>{let n=new $,t=15854296;n.box(-.35,.28,-.8,.35,.36,.45,dt),n.add(new wn(.7,.07,.85),G(0,.78,-1.1,-.9,0,0),dt);for(let e of[-1,1])n.box(e*.37-.03,0,-.75,e*.37+.03,.3,-.69,t),n.box(e*.37-.03,0,.35,e*.37+.03,.3,.41,t),n.box(e*.37-.025,.3,-.8,e*.37+.025,.34,.45,t);return n},{small:!0});it("towel",()=>{let n=new $;for(let t=0;t<6;t++)n.box(-.5+t*.167,0,-.9,-.5+(t+1)*.167,.045,.9,t&1?mi:dt);return n},{cast:!1,small:!0});it("sandcastle",()=>{let n=new $,t=15784354,e=14467210;n.box(-.9,0,-.9,.9,.7,.9,t);for(let[i,s]of[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]])n.cyl(i,.55,s,.22,.28,1.1,8,t),n.cone(i,1.35,s,.26,.4,8,e);return n.cyl(0,1.1,0,.4,.5,.8,8,t),n.cone(0,1.8,0,.45,.6,8,e),n.cyl(0,2.35,0,.012,.012,.9,4,8018488),n.add(new $n(.4,.26),G(.2,2.6,0),dt),n.add(new $n(.4,.26),G(.2,2.6,0,0,Pe,0),dt),n},{small:!0});it("surfboard",()=>{let n=new $,t=ne(1,1);return n.add(t,G(0,1.15,0,-.15,0,.08,.3,1.15,.055),e=>Math.abs(e.x)<.07?je(mi):je(dt)),n.add(new ve(.14,.4,3),G(0,.38,.14,-.15,0,.08,1,1,.3),3816004),n},{small:!0});it("tikiTorch",()=>{let n=new $;n.cyl(0,1,0,.05,.065,2.1,6,10845266);for(let t of[.5,.9,1.3])n.cyl(0,t,0,.075,.075,.07,6,4862752);return n.cyl(0,2.2,0,.2,.1,.28,8,3811868),n},{small:!0});it("tikiFlame",()=>{let n=new $;return n.cone(0,2.55,0,.14,.5,6,16751146),n.cone(0,2.5,0,.08,.34,6,16769658),n},{glow:!0,cast:!1,receive:!1,small:!0});it("flamingo",()=>{let n=new $;return n.add(ne(.3,1),G(0,.95,0,0,0,0,1,.82,1.45),dt),n.add(ne(.2,0),G(-.04,.95,-.42,0,0,0,.9,.9,1),16752582),pi(n,[[0,1,.3],[0,1.45,.52],[0,1.9,.38],[0,2.15,.52]],[.065,.055,.05,.05],5,dt),n.add(ne(.1,0),G(0,2.2,.56),dt),n.add(new ve(.045,.2,4),G(0,2.16,.7,Pe/2.4,0,0),2763312),pi(n,[[.07,.78,0],[.07,.4,.02],[.07,.02,0]],[.028,.024,.022],4,15764136),pi(n,[[-.07,.78,0],[-.07,.52,.2],[-.07,.4,.04]],[.028,.024,.022],4,15764136),n},{small:!0});it("sailboat",()=>{let n=new $,t=new an(1,8,4,0,J,Pe/2,Pe/2);return n.add(t,G(0,.7,0,0,0,0,2.8,.7,1),e=>e.y>.52?je(15331060):je(2968173)),n.add(new Yo(1,8),G(0,.7,0,-Pe/2,0,0,2.8,1,1),13213802),n.cyl(0,3.8,0,.05,.07,6.2,5,14209216),Xf(n,[.1,1,0],[.1,6.5,0],[-2.4,1.2,0],mi,14998731),Xf(n,[0,1,0],[2.6,.9,0],[0,6.2,0],dt,15255254),n.box(-2.55,.65,-.04,-2.2,1.3,.04,13213802),n},{cast:!1});it("buoy",()=>{let n=new $;for(let t=0;t<4;t++)n.cyl(0,.2+t*.28,0,.5-t*.07,.55-t*.07,.28,8,t&1?mi:14235179);return n.cyl(0,1.5,0,.04,.04,.8,4,3816004),n.add(ne(.12,0),G(0,1.95,0),3816004),n},{cast:!1,small:!0});it("buoyLamp",()=>{let n=new $;return n.add(ne(.2,0),G(0,2,0),16769146),n},{glow:!0,cast:!1,receive:!1,small:!0});it("lighthouse",()=>{let n=new $,t=7,e=27,i=3.6,s=2.15;for(let a=0;a<t;a++){let l=a/t,c=(a+1)/t;n.cyl(0,(l+c)*.5*e+1.4,0,i+(s-i)*c,i+(s-i)*l,e/t+.01,12,a&1?15985888:14104622)}n.cyl(0,.8,0,4.4,4.9,1.6,12,9275004),n.box(-2.1,0,4,2.1,3,8,15787732),n.add(new ve(3,1.6,4),G(0,3.8,6,0,Pe/4,0),11553330),n.box(-.6,0,8,.6,1.9,8.06,4861728);let r=e+1.4;n.cyl(0,r+.1,0,3,2.5,.35,12,2764344);for(let a=0;a<12;a++){let l=a/12*J;n.cyl(Math.cos(l)*2.85,r+.7,Math.sin(l)*2.85,.05,.05,1,4,2764344)}n.cyl(0,r+.5,0,3,3,.07,12,2764344),n.cyl(0,r+1.7,0,1.4,1.6,2.2,8,13625584),n.cone(0,r+3.6,0,1.9,1.7,8,14104622),n.cyl(0,r+4.7,0,.05,.05,1.4,4,2764344);let o=me(9);for(let a=0;a<7;a++){let l=o()*J,c=5.4+o()*2.4;n.add(ne(1+o()*1.2,1),G(Math.cos(l)*c,.2,Math.sin(l)*c,0,o()*6,0,1.3,.7,1),7170662)}return n},{keep:!0});it("lighthouseLamp",()=>{let n=new $,t=27+1.4;return n.cyl(0,t+1.7,0,1.15,1.25,1.9,8,16771488),n},{glow:!0,cast:!1,receive:!1,keep:!0});it("beachHut",()=>{let n=new $;for(let e=0;e<6;e++)n.box(-1.5+e*.5,0,-1.2,-1+e*.5,2.3,1.2,e&1?mi:dt);let t=[[-1.8,2.3,-1.5],[1.8,2.3,-1.5],[0,3.3,-1.5],[-1.8,2.3,1.5],[1.8,2.3,1.5],[0,3.3,1.5]];return n.quad(t[0],t[3],t[5],t[2],13198154),n.quad(t[4],t[1],t[2],t[5],12080445),n.tri(t[0],t[2],t[1],14268554),n.tri(t[3],t[4],t[5],14268554),n.quad([-1.8,2.3,-1.5],[1.8,2.3,-1.5],[1.8,2.3,1.5],[-1.8,2.3,1.5],9071176),n.box(-.45,0,1.2,.45,1.8,1.26,4862752),n.box(-1.3,0,1.2,-.7,.9,1.5,9071176),n});it("starfish",()=>{let n=new $;for(let t=0;t<5;t++){let e=t/5*J;n.add(new ve(.11,.42,4),G(Math.cos(e)*.2,.05,Math.sin(e)*.2,Pe/2,-e+Pe/2,0),dt)}return n.add(ne(.12,0),G(0,.06,0,0,0,0,1,.5,1),dt),n},{cast:!1,small:!0});it("shell",()=>{let n=new $;return n.add(new ve(.2,.55,6),G(0,.15,0,Pe/2.3,.4,0),t=>t.y>.15?je(mi):je(dt)),n.add(ne(.12,0),G(.02,.1,.14),mi),n},{cast:!1,small:!0});it("crab",()=>{let n=new $;n.add(ne(.22,1),G(0,.17,0,0,0,0,1.3,.55,1),dt);for(let t of[-1,1]){n.add(ne(.1,0),G(t*.34,.2,.25,0,0,0,1.2,.8,1),dt),n.beam([t*.22,.17,.12],[t*.34,.2,.25],.04,.04,dt);for(let e=0;e<3;e++)n.beam([t*.2,.14,-.1+e*.1],[t*.45,.02,-.15+e*.12],.025,.025,11022378);n.add(ne(.035,0),G(t*.07,.34,.15),1381658)}return n},{cast:!1,small:!0});it("lollipop",()=>{let n=new $;n.cyl(0,1.7,0,.1,.12,3.4,6,mi);let t=3.9,e=1.25;n.add(new _e(e,e,.2,18),G(0,t,0,Pe/2,0,0),mi);for(let i of[-1,1]){let s=[];for(let h=0;h<=40;h++){let u=h/40,f=u*2.1*J,d=.12+(e-.18)*u;s.push([Math.cos(f)*d,t+Math.sin(f)*d,i*.11])}let a=s,l=[],c=[];for(let h=0;h<=40;h++){let u=h/40,f=u*2.1*J,d=s[h]?Math.hypot(s[h][0],s[h][1]-t):.1,p=.22;l.push([Math.cos(f)*(d-p*.5),t+Math.sin(f)*(d-p*.5),i*.115]),c.push([Math.cos(f)*(d+p*.5),t+Math.sin(f)*(d+p*.5),i*.115])}for(let h=0;h<40;h++)i>0?n.quad(l[h],c[h],c[h+1],l[h+1],dt):n.quad(l[h],l[h+1],c[h+1],c[h],dt)}return n});it("candyCane",()=>{let n=new $,t=[],e=[],i=3,s=.75;for(let r=0;r<=8;r++)t.push([0,r/8*i,0]),e.push(.17);for(let r=1;r<=8;r++){let o=r/8*Pe;t.push([s-Math.cos(o)*s,i+Math.sin(o)*s,0]),e.push(.17)}return pi(n,t,e,6,(r,o,a,l)=>l&1?je(mi):je(dt),!0),n});it("cottonTree",()=>{let n=new $;return n.cyl(0,1.3,0,.1,.16,2.6,6,15786448),[[0,3.9,0,1.7,1],[-1.2,3.4,.4,1.1,0],[1.3,3.5,-.3,1.2,0],[.2,4.9,.3,1,0],[.1,3.2,1.2,.9,0]].forEach(([e,i,s,r,o],a)=>n.add(ne(r,o),G(e,i,s,0,a*1.3,0),l=>l.y<i-r*.4?je(14997222):je(dt))),n});it("gumdropTree",()=>{let n=new $;return n.cyl(0,.4,0,.14,.18,.8,6,15786448),[[1.5,.5,1.2],[1.1,1.6,1],[.75,2.5,.85]].forEach(([t,e,i])=>{n.add(new an(t,8,4,0,J,0,Pe/2),G(0,e,0,0,e*3,0,1,i,1),dt),n.cyl(0,e,0,t,t,.12,8,16051420)}),n.add(ne(.12,0),G(0,3.45,0),16773832),n});it("cupcake",()=>{let n=new $;n.add(new _e(1.5,1.05,1.7,14,1,!0),G(0,.85,0),i=>Math.floor((Math.atan2(i.z,i.x)+Pe)/(J/14))&1?je(dt):je(15259844)),n.cyl(0,.04,0,1.05,1.05,.08,14,15259844);let t=[16754383,16748480,16743092];[[1.55,1.9,.75],[1.15,2.55,.65],[.7,3.1,.55]].forEach(([i,s,r],o)=>n.add(ne(i,1),G(0,s,0,0,o,0,1,r,1),t[o])),n.add(ne(.3,1),G(0,3.75,0),14036282),n.cyl(.05,4,0,.015,.015,.4,3,3824170,0,0,.4);let e=me(5);for(let i=0;i<9;i++){let s=e()*J,r=1.9+e()*1.1,o=1.5-(r-1.8)*.9;n.add(new wn(.28,.07,.07),G(Math.cos(s)*o*.8,r+.1,Math.sin(s)*o*.8,0,s,.3),[16773792,8050943,11832063,10286490][i&3])}return n},{});it("gingerbread",()=>{let n=new $,t=11035695,e=16183268;n.box(-2.7,0,-2.2,2.7,3.1,2.2,t),n.box(-2.78,0,2.14,2.78,.18,2.26,e),n.box(-2.78,2.95,2.14,2.78,3.1,2.26,e);for(let r of[-2.78,2.7])n.box(r,0,-2.26,r+.08,3.1,2.26,e);let i=[[-3.2,3,-2.6],[3.2,3,-2.6],[0,5.2,-2.6]],s=[[-3.2,3,2.6],[3.2,3,2.6],[0,5.2,2.6]];n.quad(i[0],s[0],s[2],i[2],dt),n.quad(s[1],i[1],i[2],s[2],dt),n.tri(s[0],s[1],s[2],t),n.tri(i[1],i[0],i[2],t),n.box(-3.25,2.92,-2.65,3.25,3.05,2.65,e);for(let r=0;r<6;r++){let o=(r+.5)/6;n.add(ne(.2,0),G(-2.7+o*5.4,3+Math.min(o,1-o)*4+.08,2.64),[16731501,5099745,16765498,8116586,16747069,11832063][r])}n.box(-.55,0,2.2,.55,1.9,2.28,5911328),n.add(ne(.1,0),G(.3,1,2.32),16765498),n.box(1.4,3.6,-1.4,2.2,5.6,-.7,13195066),n.box(1.35,5.5,-1.45,2.25,5.7,-.65,e);for(let[r,o]of[[-2.7,2.2],[2.7,2.2]])n.cyl(r,1.2,o+.3,.09,.09,2.4,5,mi),n.add(ne(.2,0),G(r,2.5,o+.3),16731501);return n});it("gingerbreadWin",()=>{let n=new $;return n.box(-2.1,1.1,2.2,-1,2.3,2.26,16765562),n.box(1,1.1,2.2,2.1,2.3,2.26,16765562),n.box(-.3,3.5,2.62,.3,4.1,2.68,16765562),n},{glow:!0,cast:!1,receive:!1});it("donut",()=>{let n=new $,t=14459486;n.add(new li(1.6,.7,8,14),G(0,0,0,Pe/2),(i,s)=>s.y>.35?je(dt):je(t));let e=me(11);for(let i=0;i<14;i++){let s=e()*J,r=1.6+(e()-.5)*.7;n.add(new wn(.34,.08,.08),G(Math.cos(s)*r,.62,Math.sin(s)*r,0,-s+e(),0),[16773792,8050943,16183264,10286490,16739179][i%5])}return n});it("iceCreamCone",()=>{let n=new $;return n.add(new ve(1.2,3.6,10),G(0,1.8,0,Pe,0,0),t=>Math.floor(t.y*1.8)+Math.floor((Math.atan2(t.z,t.x)+Pe)/(J/10))&1?je(14263386):je(12618302)),n.add(ne(1.35,1),G(0,4.35,0),dt),n.add(new li(1.15,.28,6,12),G(0,3.85,0,Pe/2),dt),n.add(ne(1.1,1),G(.05,5.7,0),16773334),n.add(new li(.95,.24,6,12),G(0,5.3,0,Pe/2),16773334),n.add(ne(.3,1),G(0,6.85,0),14036282),n.cyl(.06,7.2,0,.015,.015,.5,3,3824170,0,0,.3),n});it("rainbowGate",()=>{let n=new $;[15221311,15895086,16175674,5817434,4172008,5071574,10115286].forEach((e,i)=>{let s=11.9-i*.7;n.add(new li(s,.42,5,22,Pe),G(0,0,0),e)});for(let e of[-1,1])n.add(ne(2.4,1),G(e*10.6,.8,0,0,.5,0,1.15,.8,1),mi),n.add(ne(1.7,1),G(e*12.2,.4,1.6,0,1.5,0,1,.8,1),mi),n.add(ne(1.5,1),G(e*9,.5,-1.4,0,2.5,0,1,.7,1),15919871);return n},{keep:!0});it("candyFlower",()=>{let n=new $,t=1.6;n.cyl(0,t/2,0,.04,.05,t,5,7061354);for(let e=0;e<7;e++){let i=e/7*J;n.add(new ve(.2,.7,4),G(Math.cos(i)*.3,t+.06,Math.sin(i)*.3,-Math.sin(i)*1.3,0,Math.cos(i)*1.3),dt)}return n.add(ne(.17,0),G(0,t+.1,0),16765498),n.add(new ve(.2,.35,4),G(.45,.45,0,0,0,-.5),7061354),n},{small:!0,cast:!1});it("marshmallow",()=>{let n=new $;return[[0,0,.5,.8],[.8,.3,.42,.7],[-.4,.8,.45,.6]].forEach(([t,e,i,s],r)=>{n.cyl(t,s/2,e,i,i,s,8,(o,a)=>a.y>.5?je(16774390):je(dt))}),n},{small:!0});it("rockCandy",()=>{let n=new $,t=me(31);n.add(new _e(.55,.7,2.6,6),G(0,1.3,0,.05,.3,-.04),dt),n.add(new ve(.55,.9,6),G(0,3.05,0,.05,.3,-.04),dt);for(let e=0;e<5;e++){let i=e/5*J+t(),s=1+t()*1.4,r=new _e(.28,.38,s,6);n.add(r,G(Math.cos(i)*.8,s/2,Math.sin(i)*.8,Math.sin(i)*.5,i,-Math.cos(i)*.5),dt),n.add(new ve(.28,.4,6),G(Math.cos(i)*(.8+Math.sin(i)*0),s+.15,Math.sin(i)*.8,0,i,0),dt)}return n});var y2=`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,Zf=(()=>{let n=ts(new nn({vertexColors:!0})),t=n.onBeforeCompile;return n.onBeforeCompile=(e,i)=>{t(e,i),e.uniforms.uLamp=gr.uLamp,e.uniforms.uHdr=ys,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
varying vec2 vSeed;`+y2).replace("diffuseColor.rgb *= vBase;",`diffuseColor.rgb *= vBase;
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
        gl_FragColor.rgb += winGlow * 1.5 * uHdr;`)},n.customProgramCacheKey=()=>"tower-v2",n})();function cm(n,t,e,i,s){let r=ts(n),o=r.onBeforeCompile;return r.onBeforeCompile=(a,l)=>{o(a,l),a.uniforms.uTime=gr.uTime,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        float lowK = 1.0 - clamp(position.y / ${s.toFixed(2)}, 0.0, 1.0);
        transformed.y += sin(uTime * 1.4 + ph) * ${e.toFixed(2)};
        transformed.x += sin(uTime * 2.3 + position.y * 2.0 + ph) * ${i.toFixed(2)} * lowK;
        transformed.z += cos(uTime * 1.9 + position.y * 1.6 + ph) * ${i.toFixed(2)} * lowK;`)},r.customProgramCacheKey=()=>t,r}var v2=cm(new Cn({vertexColors:!0,transparent:!0,opacity:.8,depthWrite:!1}),"ghost-v1",.22,.12,2.6),_2=cm(new Cn({vertexColors:!0}),"wisp-v1",.3,0,1);it("tower",()=>{let n=new $;return n.box(-.5,0,-.5,.5,1,.5,{side:dt,top:3748687,bottom:1118232}),n},{mat:Zf});it("towerStep",()=>{let n=new $;return n.box(-.5,0,-.5,.5,.62,.5,{side:dt,top:3748687,bottom:1118232}),n.box(-.34,.62,-.34,.34,1,.34,{side:dt,top:3748687,bottom:1118232}),n},{mat:Zf});it("towerCrown",()=>{let n=new $;return n.box(-.5,0,-.5,.5,.8,.5,{side:dt,top:3748687,bottom:1118232}),n.box(-.26,.8,-.26,.26,1,.26,{side:dt,top:3748687,bottom:1118232}),n},{mat:Zf});it("antenna",()=>{let n=new $;return n.cyl(0,3.5,0,.12,.2,7,5,6974082),n.cyl(0,2.5,0,.04,.04,3,4,6974082,0,0,Pe/2),n.box(-.9,5.2,-.04,.9,5.3,.04,6974082),n},{cast:!1});it("antennaLamp",()=>{let n=new $;return n.add(ne(.32,0),G(0,7.2,0),16727357),n},{glow:!0,cast:!1,receive:!1});it("roofTank",()=>{let n=new $;n.cyl(0,2.4,0,1.5,1.5,2.4,8,8022626),n.cone(0,4.1,0,1.7,1,8,5917252);for(let[t,e]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beam([t,0,e],[t*.9,1.2,e*.9],.12,.12,4868696);return n},{cast:!1});it("acUnit",()=>{let n=new $;return n.box(-1.2,0,-.8,1.2,1.1,.8,9079452),n.cyl(-.5,1.15,0,.5,.5,.06,10,3816008),n.cyl(.6,1.15,0,.4,.4,.06,10,3816008),n},{cast:!1,small:!0});it("billboard",()=>{let n=new $;n.box(-4.2,3,-.25,4.2,8,.25,1381151);for(let t of[-3,3])n.box(t-.15,0,-.15,t+.15,3.1,.15,2762808);return n},{cast:!1});it("billboardGlow",()=>{let n=new $,t=.12;n.box(-3.9,3.3,.25,3.9,7.7,.32,dt);for(let e of[4.1,5.3,6.5])n.box(-3.2,e,.32,3.2-(e>6?2:0),e+.55,.36,new st(.02,.02,.05));return n},{glow:!0,cast:!1,receive:!1});it("streetLamp",()=>{let n=new $;return n.cyl(0,3,0,.09,.14,6,6,4868700),n.beam([0,5.9,0],[1.3,6.2,0],.1,.1,4868700),n},{cast:!1,small:!0});it("streetLampGlow",()=>{let n=new $;return n.box(1,6.05,-.22,1.7,6.17,.22,16773320),n},{glow:!0,cast:!1,receive:!1,small:!0});it("car",()=>{let n=new $;n.box(-.9,.3,-2.1,.9,.95,2.1,dt),n.box(-.78,.95,-1,.78,1.45,1.1,1382952);for(let t of[-1,1])for(let e of[-1.3,1.3])n.cyl(t*.88,.32,e,.33,.33,.24,8,1381658,0,0,Pe/2);return n},{cast:!1,small:!0});it("carLights",()=>{let n=new $;for(let t of[-1,1])n.box(t*.6-.15,.55,2.1,t*.6+.15,.75,2.14,16773824),n.box(t*.6-.16,.6,-2.14,t*.6+.16,.72,-2.1,16722474);return n},{glow:!0,cast:!1,receive:!1,small:!0});it("neonTree",()=>{let n=new $;return n.cyl(0,1.1,0,.12,.2,2.2,5,2761280),[[0,3.1,0,1.3],[.7,2.5,.3,.8],[-.7,2.7,-.2,.9]].forEach(([t,e,i,s])=>n.add(ne(s,1),G(t,e,i),dt)),n},{glow:!0,cast:!1,receive:!1});it("neonRing",()=>{let n=new $;return n.add(new li(16,.55,5,28),G(0,0,0),dt),n.add(new li(12.5,.3,5,28),G(0,0,0),15130879),n},{glow:!0,cast:!1,receive:!1,keep:!0});it("needle",()=>{let n=new $,t=9078438;return n.cyl(0,52,0,1.4,2.6,104,8,t),n.cyl(0,3,0,4.2,5.4,6,8,5920366),n.add(ne(1,1),G(0,108,0,0,0,0,13,3.2,13),t),n.cyl(0,111.6,0,7,11,.8,12,2762816),n.cyl(0,114,0,3,4,4.5,10,5591674),n.cyl(0,124,0,.18,.5,18,5,t),n},{keep:!0});it("needleGlow",()=>{let n=new $;return n.cyl(0,108.2,0,11.6,11.6,.9,16,6742271),n.cyl(0,105.6,0,8.5,8.5,.4,16,16734928),n.add(ne(.9,0),G(0,133.5,0),16727357),n},{glow:!0,cast:!1,receive:!1,keep:!0});it("ferrisFrame",()=>{let n=new $,t=6973064,e=27;for(let i of[-3,3])n.beam([-13,0,i],[0,e,i],1.1,1.1,t),n.beam([13,0,i],[0,e,i],1.1,1.1,t),n.beam([-9.6,6,i],[9.6,6,i],.7,.7,t);return n.beam([0,e,-3.4],[0,e,3.4],1.4,1.4,3815512),n.box(-15,0,-4.5,15,1,4.5,3025988),n},{keep:!0});it("ferrisWheel",()=>{let n=new $,t=27,e=22;for(let i=0;i<16;i++){let s=i/16*J;for(let a of[-1.6,1.6])n.beam([0,t,a],[Math.cos(s)*e,t+Math.sin(s)*e,a],.28,.28,8025754);let r=Math.cos(s)*e,o=t+Math.sin(s)*e;n.box(r-1.4,o-3,-1.7,r+1.4,o-.4,1.7,dt),n.box(r-1.5,o-.5,-1.8,r+1.5,o-.2,1.8,2762816),n.beam([r,o-.4,-1.5],[r,o,-1.5],.1,.1,8025754),n.beam([r,o-.4,1.5],[r,o,1.5],.1,.1,8025754)}return n},{keep:!0});it("ferrisGlow",()=>{let n=new $,t=27,e=22;for(let i of[-1.6,1.6])n.add(new li(e,.4,4,40),G(0,t,i),i<0?16734928:6742271);for(let i=0;i<16;i++){let s=i/16*J;n.add(ne(.45,0),G(Math.cos(s)*e,t+Math.sin(s)*e,0),[16765498,16734928,6742271][i%3])}return n.add(ne(1.3,1),G(0,t,0),16770720),n},{glow:!0,cast:!1,receive:!1,keep:!0});function b2(n){return()=>{let t=new $,e=me(700+n),i=[6.2,8.4,4.6][n],s=[.7,1.4,.4][n],r=[],o=[];for(let l=0;l<=5;l++){let c=l/5;r.push([s*Math.sin(c*3.1)*.5,i*c,s*.4*Math.sin(c*5.3)]),o.push(.42*(1-c*.78)+.05)}pi(t,r,o,6,dt,!1);let a=[4,6,3][n];for(let l=0;l<a;l++){let c=.35+l/a*.6,h=r[Math.min(5,Math.floor(c*5))],u=l*2.4+e(),f=(1.6+e()*1.8)*(1.15-c*.55),d=Math.cos(u),p=Math.sin(u),x=[h[0]+d*f*.5,h[1]+f*.45,h[2]+p*f*.5],g=[x[0]+d*f*.5,x[1]+f*.5,x[2]+p*f*.5];pi(t,[h,x,g],[.14,.1,.04],5,dt,!0);let m=[x[0]+d*f*.35-p*.4,x[1]+f*.55,x[2]+p*f*.35+d*.4];pi(t,[x,m],[.08,.025],4,dt,!0)}return t}}for(let n=0;n<3;n++)it("deadTree"+n,b2(n));it("willow",()=>{let n=new $,t=me(81);pi(n,[[0,0,0],[.3,1.8,.1],[-.1,3.4,0],[.2,4.4,0]],[.55,.42,.32,.28],6,5917266,!1),n.add(ne(2.6,1),G(.2,5,0,0,0,0,1,.5,1),dt);for(let e=0;e<18;e++){let i=e/18*J+t()*.3,s=1.6+t()*1.5,r=3.2+t()*1.8,o=[.2+Math.cos(i)*s,4.9,Math.sin(i)*s],a=[o[0]+Math.cos(i)*.5,o[1]-r*.5,o[2]+Math.sin(i)*.5],l=[a[0]+Math.cos(i)*.15,o[1]-r,a[2]+Math.sin(i)*.15];Aa(n,[o,a,l],c=>.42*(1-c*.85),[-Math.sin(i),0,Math.cos(i)],dt,dt)}return n});function M2(n){return()=>{let t=new $,e=5204554;return n===0?(t.box(-.55,0,-.14,.55,1.1,.14,dt),t.add(new _e(.55,.55,.28,10,1,!1,0,Pe),G(0,1.1,0,Pe/2,0,Pe/2),dt),t.box(-.7,0,-.4,.7,.14,.4,e)):n===1?(t.box(-.18,0,-.14,.18,1.7,.14,dt),t.box(-.55,1.05,-.14,.55,1.4,.14,dt),t.box(-.6,0,-.5,.6,.16,.5,e)):n===2?(t.add(new _e(.2,.36,2.1,4),G(0,1.15,0,0,Pe/4,0),dt),t.add(new ve(.2,.4,4),G(0,2.4,0,0,Pe/4,0),dt),t.box(-.55,0,-.55,.55,.3,.55,e)):(t.box(-.5,0,-.1,.5,.8,.1,dt),t.box(-.45,0,-.4,.45,.1,.5,e),t.box(-.35,.02,.2,.35,.18,1.3,6973044)),t}}for(let n=0;n<4;n++)it("tomb"+n,M2(n),{small:!1});it("crypt",()=>{let n=new $,t=dt,e=2762292;n.box(-3.2,0,-3.6,3.2,3.8,3.4,t),n.box(-3.5,3.8,-3.9,3.5,4.2,3.7,6973050),n.tri([-3.3,4.2,3.7],[3.3,4.2,3.7],[0,5.9,3.7],t),n.tri([3.3,4.2,-3.9],[-3.3,4.2,-3.9],[0,5.9,-3.9],t),n.quad([-3.5,4.2,-3.9],[-3.5,4.2,3.7],[0,5.9,3.7],[0,5.9,-3.9],4867672),n.quad([3.5,4.2,3.7],[3.5,4.2,-3.9],[0,5.9,-3.9],[0,5.9,3.7],4078158),n.box(-1,0,3.35,1,2.9,3.45,e);for(let i of[-2.4,-1.4,1.4,2.4])n.cyl(i,1.9,3.75,.22,.22,3.8,6,10131112);return n.box(-3,0,3.4,3,.25,4.4,6973050),n.add(ne(.35,0),G(0,6.2,3.7),10131112),n});it("cryptGlow",()=>{let n=new $;return n.box(-.8,.1,3.4,.8,2.7,3.47,7208880),n},{glow:!0,cast:!1,receive:!1});it("ironFence",()=>{let n=new $,t=6973050;n.box(-2,.35,-.04,2,.5,.04,t),n.box(-2,1.05,-.04,2,1.2,.04,t);for(let e=0;e<12;e++){let i=-1.95+e*.35454545454545455;n.box(i-.03,0,-.03,i+.03,1.35,.03,t),n.cone(i,1.45,0,.06,.2,4,t)}for(let e of[-2,2])n.box(e-.1,0,-.1,e+.1,1.7,.1,5920362),n.add(ne(.12,0),G(e,1.8,0),5920362);return n},{cast:!1,small:!0});it("jackOLantern",()=>{let n=new $;return n.add(ne(.7,1),G(0,.55,0,0,0,0,1.15,.85,1),dt),n.cyl(.02,1.15,0,.06,.1,.25,5,3824170),n},{small:!0});it("jackGlow",()=>{let n=new $,t=.62,e=16761914;return n.tri([-.4,t+.08,.98],[-.14,t+.08,1.02],[-.27,t+.32,1],e),n.tri([.14,t+.08,1.02],[.4,t+.08,.98],[.27,t+.32,1],e),n.quad([-.35,t-.3,.97],[.35,t-.3,.97],[.3,t-.12,1],[-.3,t-.12,1],e),n},{glow:!0,cast:!1,receive:!1,small:!0});it("ghost",()=>{let n=new $,t=2.2;n.add(new an(.62,10,6,0,J,0,Pe/2),G(0,1.45,0,0,0,0,1,1.05,1),dt);let e=new _e(.62,.78,1.25,10,2,!0),i=e.attributes.position;for(let s=0;s<i.count;s++)if(i.getY(s)<-.4){let r=Math.atan2(i.getZ(s),i.getX(s));i.setY(s,i.getY(s)-.28*(.5+.5*Math.cos(r*4)))}n.add(e,G(0,.85,0),dt);for(let s of[-1,1])n.add(ne(.1,0),G(s*.2,1.6,.54,0,0,0,1,1.5,.6),1052696),n.beam([s*.6,1.1,.1],[s*.95,1.3+(s>0?.25:-.1),.35],.16,.16,dt);return n.add(ne(.1,0),G(0,1.28,.58,0,0,0,1.4,1,.6),1052696),n},{mat:v2,cast:!1,receive:!1});it("hauntedMansion",()=>{let n=new $,t=7170178,e=3486282,i=4865870;n.box(-9,-6,-6,9,.1,6,5920362),n.box(-8,0,-5.5,8,7.5,5.5,t),n.box(-7,7.5,-5,7,11.8,5,7828110);let s=(a,l,c,h,u,f,d,p)=>{n.quad([a,c,u-h],[a,c,f+h],[a,c+d,(u+f)/2],[a,c+d,(u+f)/2],p)},r=[[-8.6,7.5,-5.9],[8.6,7.5,-5.9],[0,10.4,0],[8.6,7.5,5.9],[-8.6,7.5,5.9]];n.tri(r[0],r[1],r[2],e),n.tri(r[1],r[3],r[2],2894398),n.tri(r[3],r[4],r[2],e),n.tri(r[4],r[0],r[2],2894398);let o=[[-7.6,11.8,-5.4],[7.6,11.8,-5.4],[7.6,11.8,5.4],[-7.6,11.8,5.4]];n.quad(o[0],o[3],[-7.6,15.6,0],[-7.6,15.6,0],e),n.tri(o[3],o[2],[0,16.4,0],e),n.tri(o[2],o[1],[0,16.4,0],2894398),n.tri(o[1],o[0],[0,16.4,0],e),n.tri(o[0],o[3],[0,16.4,0],2894398),n.box(-2.6,0,5.2,2.6,17.5,9.6,t),n.cone(0,21.2,7.4,4.2,7.4,4,e,0,Pe/4,0),n.cyl(0,25.9,7.4,.06,.06,2.6,4,2762810),n.box(-4,0,9.6,4,.3,12.2,5920362);for(let a of[-3.5,-1.2,1.2,3.5])n.cyl(a,2,11.7,.22,.22,3.8,6,9078428);n.box(-4.2,3.9,9.4,4.2,4.4,12.4,i),n.box(-1,.3,9.55,1,3.2,9.65,1841190);for(let a of[-5.5,5.2])n.box(a-.7,8.5,-2.5,a+.7,13.2,-1.2,4867680);for(let a of[-6,6])n.box(a-1.4,0,5.4,a+1.4,4.2,6.8,t);return n},{keep:!0});it("mansionGlow",()=>{let n=new $,t=16765802,e=9306032;for(let i of[-6,6])for(let s of[1.3,5.2])n.box(i-.6,s,5.53+(s<2?1.3:0),i+.6,s+1.7,5.57+(s<2?1.3:0),s<2?t:e);for(let i of[-3.2,3.2])n.box(i-.6,3,5.52,i+.6,5,5.56,t);for(let i of[-4.6,0,4.6])n.box(i-.55,8.6,5.02,i+.55,10.6,5.06,e);return n.box(-.7,12.4,9.55,.7,14.4,9.61,16769946),n.box(-.7,7,9.62,.7,9,9.66,t),n.add(ne(.9,1),G(0,16,9.6),12124112),n},{glow:!0,cast:!1,receive:!1,keep:!0});it("glowShroom",()=>{let n=new $;n.cyl(0,.45,0,.1,.16,.9,6,13625566),n.add(new an(.6,10,5,0,J,0,Pe/2),G(0,.85,0,0,0,0,1,.75,1),dt);for(let t=0;t<5;t++){let e=t*1.7;n.add(ne(.07,0),G(Math.cos(e)*.34,1.12-t*.04,Math.sin(e)*.34),15138802)}return n},{glow:!0,cast:!1,receive:!1,small:!0});it("lanternPost",()=>{let n=new $,t=6973050;return n.cyl(0,1.5,0,.07,.12,3,6,t),n.cyl(0,.2,0,.2,.28,.4,6,t),pi(n,[[0,2.9,0],[.3,3.35,0],[.8,3.45,0],[1.1,3.25,0]],[.05,.05,.04,.04],4,t,!0),n.box(.92,2.55,-.18,1.28,2.68,.18,t),n.box(.92,2.68,-.02,1.28,3.25,.02,t),n.cone(1.1,3.2,0,.28,.28,4,t,0,Pe/4,0),n},{cast:!1,small:!0});it("lanternGlow",()=>{let n=new $;return n.box(.95,2.7,-.15,1.25,3.1,.15,16762458),n},{glow:!0,cast:!1,receive:!1,small:!0});it("cauldron",()=>{let n=new $;n.add(ne(.9,1),G(0,.85,0,0,0,0,1,.78,1),3025978),n.cyl(0,1.5,0,.78,.7,.14,10,1973288);for(let t=0;t<3;t++){let e=t/3*J+.5;n.beam([Math.cos(e)*.6,.5,Math.sin(e)*.6],[Math.cos(e)*.95,0,Math.sin(e)*.95],.12,.12,1973288)}for(let t=0;t<4;t++){let e=t/4*J;n.beam([Math.cos(e)*.7,.1,Math.sin(e)*.7],[Math.cos(e+.5)*.2,.25,Math.sin(e+.5)*.2],.12,.12,5914672)}return n},{small:!0});it("cauldronGlow",()=>{let n=new $;n.cyl(0,1.52,0,.64,.64,.05,10,7208826),n.add(ne(.12,0),G(.2,1.65,.1),12124080),n.add(ne(.09,0),G(-.25,1.75,-.05),12124080);for(let t=0;t<4;t++){let e=t/4*J+.8;n.cone(Math.cos(e)*.6,.28,Math.sin(e)*.6,.12,.45,4,t&1?16742938:16761914)}return n},{glow:!0,cast:!1,receive:!1,small:!0});it("scarecrow",()=>{let n=new $,t=8019524;n.cyl(0,1.4,0,.05,.07,2.8,5,t),n.cyl(0,2.05,0,.045,.045,2,5,t,0,0,Pe/2),n.add(new ve(.45,1.2,6),G(0,1.9,0),dt),n.add(ne(.3,1),G(0,2.75,.02),14139530),n.add(new ve(.3,.55,6),G(0,3.12,0),2762292),n.cyl(0,2.92,0,.45,.45,.05,8,2762292);for(let e of[-1,1]){n.add(ne(.1,0),G(e*.12,2.8,.27),1381658);for(let i=0;i<4;i++)n.add(new ve(.03,.4,3),G(e*(1+i*.03),2-i*.07,0,0,0,e*(Pe/2+i*.4-.5)),15255642)}return n},{small:!0});it("candles",()=>{let n=new $;return[[0,0,.5],[.22,.12,.32],[-.2,.15,.4],[.05,-.2,.26]].forEach(([t,e,i])=>{n.cyl(t,i/2,e,.045,.05,i,5,15722188),n.cone(t,i+.08,e,.035,.14,4,16761914)}),n},{glow:!0,cast:!1,receive:!1,small:!0});it("wisp",()=>{let n=new $;return n.add(ne(.22,1),G(0,1.2,0),dt),n.add(ne(.12,0),G(.18,.88,0),dt),n.add(ne(.08,0),G(-.1,.65,.1),dt),n},{mat:_2,cast:!1,receive:!1,small:!0});it("standingStone",()=>{let n=new $,t=me(14),e=new _e(.7,1.05,4.2,5);return n.add(e,G(0,2.1,0,.04,.5,-.05),i=>Ie(i.x*2,i.y*1.5+i.z)>.25?je(6715786):je(dt)),n.add(new ve(.7,.8,5),G(0,4.55,0,.04,.5,-.05),dt),n.add(ne(.7,0),G(.8,.2,.6,0,t(),0,1,.5,1),5204554),n});var Ft=(n,t)=>n[Math.min(n.length-1,Math.floor(t*n.length))];function ro(n){return n.river>.03&&n.riverY!==void 0?n.riverY:Xe}var hi=Bn();function Ln(n){return n.track.frameAt(n.s,hi),Math.atan2(hi.pos.x-n.x,hi.pos.z-n.z)}function ui(n,t,e,i,s,r,o=1.2,a=1e9){for(let l=0;l<e;l++){let c=t.x0+12+n.r()*(ae-24),h=t.z0+12+n.r()*(ae-24);n.at(c,h);let u=n.h-ro(n);if(!(n.d<i||n.d>s||n.slope>r||n.bridge>.05||n.tunnel>.05||u<o||u>a)&&!n.coll.blocked(c,h,4))return!0}return!1}var dh=(n,t,e)=>t>=n.x0&&t<n.x0+ae&&e>=n.z0&&e<n.z0+ae;function Ra(n,t,e,i={}){n.frameAt(t*n.L,hi),i.x=hi.pos.x+hi.right.x*e,i.z=hi.pos.z+hi.right.z*e,i.y=hi.pos.y,i.along=Math.atan2(hi.tan.x,hi.tan.z);let s=e>=0?-1:1;return i.face=Math.atan2(hi.right.x*s,hi.right.z*s),i.rx=hi.right.x,i.rz=hi.right.z,i}var hm={},S2={h:0,slope:0};function w2(n,t,e,i=S2){let s=n.field,r=2.5;return i.h=s.height(t,e),i.slope=Math.hypot(s.height(t+r,e)-s.height(t-r,e),s.height(t,e+r)-s.height(t,e-r))/(2*r),i}function pn(n,t,e,i,s,r=null){let o=Ra(n.track,e,i,hm);if(r&&r.maxSlope!==void 0){let a=!1,l=r.minLat??0;for(let c of[1,.88,.76,.66,.58,.5]){if(Math.abs(i*c)<l)break;o=Ra(n.track,e,i*c,hm);let h=w2(n,o.x,o.z);if(h.slope<=r.maxSlope&&Math.abs(h.h-o.y)<=(r.maxDy??6)){a=!0;break}}if(!a)return!1}if(!dh(t,o.x,o.z))return!1;if(n.at(o.x,o.z),o.base=n.h,r&&r.base){let a=r.base;for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]])o.base=Math.min(o.base,n.field.height(o.x+l*a,o.z+c*a))}return s(n,o),!0}function Gn(n,t,e,i,s,r,o,a,l=null){n.add(t,i,s,r,o,a,l),n.add(e,i,s,r,o,a,l)}var ns=Math.PI,xm={special(n,t){if(n.w[2]<.25)return;let e=ke(t.cx*7+11,t.cz*5+3);if(e<.13&&ui(n,t,14,24,85,.12)){let s=Ln(n),r=1+n.r()*.3;if(Gn(n,"iglu","igluGlow",n.x,n.h-.25,n.z,r,s),n.coll.blockers.push({x:n.x,z:n.z,r:5.5}),n.add("snowman",n.x+Math.cos(s)*6,n.h,n.z-Math.sin(s)*6,1+n.r()*.2,s+.3),n.r()<.6){let o=n.x-Math.cos(s)*7.5,a=n.z+Math.sin(s)*7.5;n.at(o,a),n.slope<.3&&(Gn(n,"iglu","igluGlow",o,n.h-.25,a,.8,s+.4),n.coll.blockers.push({x:o,z:a,r:4.5}))}}else if(e>.86&&ui(n,t,14,30,120,.2)){n.add("iceSpire",n.x,n.h-.6,n.z,.7+n.r()*.7,n.r()*J),n.coll.blockers.push({x:n.x,z:n.z,r:5});for(let s=0;s<4;s++){let r=n.r()*J,o=3+n.r()*4;n.add("iceCrystal",n.x+Math.cos(r)*o,n.h-.2,n.z+Math.sin(r)*o,.7+n.r()*.9,n.r()*J),n.add("iceGlow",n.x+Math.cos(r)*o,n.h-.2,n.z+Math.sin(r)*o,1.2,n.r()*J)}}let i={maxSlope:.8,maxDy:9,base:3.2,minLat:12};pn(n,t,.2765,-25,(s,r)=>{Gn(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.5,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:6})},i),pn(n,t,.2745,-24,(s,r)=>{Gn(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.3,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:5.5})},i),pn(n,t,.2785,26,(s,r)=>{Gn(s,"iglu","igluGlow",r.x,r.base-.3,r.z,1.25,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:5})},i),pn(n,t,.2755,22,(s,r)=>{s.add("snowman",r.x,s.h,r.z,1.3,r.face),s.add("penguin",r.x+2,s.h,r.z+1,1,r.face+2)},i),pn(n,t,.292,50,(s,r)=>{s.add("iceSpire",r.x,s.h-.8,r.z,1.6,.4),s.coll.blockers.push({x:r.x,z:r.z,r:8})},{maxSlope:.5,maxDy:40})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.9)return;let e=ut(-.3,.35,Ie(n.x*.008+90,n.z*.008+5)),i=ut(7.2,24,n.d),s=ut(45,140,n.h-n.ty),r=.52*(.2+.8*e)*(.25+.75*i)*(1-.85*s)*t;if(n.r()>r||n.coll.blocked(n.x,n.z,1.5))return;let o=n.r(),a=.85+n.r()*.8,l=n.h-.2;o<.74?n.add("snowPine"+Math.floor(n.r()*3),n.x,l,n.z,a,n.r()*J,null,a*(.9+n.r()*.3)):o<.82?n.add("iceCrystal",n.x,n.h-.1,n.z,.8+n.r()*1.1,n.r()*J):o<.97?n.add("rockSnow",n.x,n.h-.2,n.z,.9+n.r()*1.8,n.r()*J):n.add("iceSpire",n.x,n.h-.6,n.z,.6+n.r()*.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=ut(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.15*e*t;if(s<r)n.add("snowDrift",n.x,i-.12,n.z,.6+n.r()*.9,n.r()*J);else if(s<(r+=.1*e*t))n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Ft([15397887,14215418,16054783],n.r()));else if(s<(r+=.012*e))n.add("iceGlow",n.x,i,n.z,.8+n.r()*1,n.r()*J),n.add("iceCrystal",n.x,i-.05,n.z,.35+n.r()*.4,n.r()*J);else if(s<(r+=.006*e)){let o=Ln(n),a=1+Math.floor(n.r()*3);for(let l=0;l<a;l++)n.add("penguin",n.x+(n.r()-.5)*2.5,i,n.z+(n.r()-.5)*2.5,.9+n.r()*.3,o+(n.r()-.5)*1.2)}else s<(r+=.003*e)?n.add("snowman",n.x,i,n.z,.9+n.r()*.4,Ln(n)+(n.r()-.5)):s<(r+=.02*e)&&n.add("rockSnow",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J)}},um=[5937738,6989902,4885072,8038474,6266730],E2=[13197359,14715466,11553320,14250044],Kf=[13128762,4884152,14262330,9067162],ym={special(n,t){if(n.w[3]<.25)return;let e=ke(t.cx*5+17,t.cz*3+5);if(e<.06&&ui(n,t,14,30,90,.14)){let s=Ln(n);n.add("windmill",n.x,n.h-.1,n.z,1.1,s+n.r()),n.coll.blockers.push({x:n.x,z:n.z,r:4})}else e>.94&&ui(n,t,14,30,100,.14)?(n.add("waterTower",n.x,n.h-.1,n.z,1,n.r()*J),n.coll.blockers.push({x:n.x,z:n.z,r:4})):e>.4&&e<.46&&ui(n,t,14,25,80,.12)&&(n.add("wagon",n.x,n.h,n.z,1.1,n.r()*J),n.add("totem",n.x+6,n.h,n.z+3,1+n.r()*.4,Ln(n)),n.coll.blockers.push({x:n.x,z:n.z,r:6}));let i={maxSlope:.55,maxDy:10,base:5,minLat:13};pn(n,t,.4025,-22,(s,r)=>{Gn(s,"saloon","saloonWin",r.x,r.base-.2,r.z,1,r.face,Kf[0]),s.coll.blockers.push({x:r.x,z:r.z,r:9})},i),pn(n,t,.4062,-22,(s,r)=>{Gn(s,"saloon","saloonWin",r.x,r.base-.2,r.z,.85,r.face,Kf[1]),s.coll.blockers.push({x:r.x,z:r.z,r:8})},i),pn(n,t,.3985,-22,(s,r)=>{Gn(s,"saloon","saloonWin",r.x,r.base-.2,r.z,.9,r.face,Kf[2]),s.coll.blockers.push({x:r.x,z:r.z,r:8})},i),pn(n,t,.404,28,(s,r)=>{s.add("waterTower",r.x,r.base-.1,r.z,1.2,.3),s.coll.blockers.push({x:r.x,z:r.z,r:5})},i),pn(n,t,.409,30,(s,r)=>{s.add("windmill",r.x,r.base-.1,r.z,1.25,r.face),s.coll.blockers.push({x:r.x,z:r.z,r:4})},i),pn(n,t,.3995,22,(s,r)=>{s.add("wagon",r.x,r.base,r.z,1.2,r.face+1.6)},i),pn(n,t,.4115,-18,(s,r)=>{s.add("totem",r.x,r.base,r.z,1.3,r.face)},i),pn(n,t,.428,0,(s,r)=>{s.add("stoneArch",r.x,r.y-.7,r.z,1,r.along)}),pn(n,t,.372,0,(s,r)=>{s.add("stoneArch",r.x,r.y-.7,r.z,.9,r.along)})},big(n,t){if(n.d<8||n.bridge>.3||n.tunnel>.2)return;let e=1-ut(.25,.75,n.slope),i=ut(8,28,n.d),s=n.r(),r=n.h-.15;if(s<.45){if(n.slope>.6||n.r()>.075*(.3+.7*i)*t||n.coll.blocked(n.x,n.z,1.5))return;n.add("cactus"+Math.floor(n.r()*3),n.x,r,n.z,.8+n.r()*.7,n.r()*J,Ft(um,n.r()))}else if(s<.62){if(n.slope>.5||n.d<20||n.r()>.16*e*t||n.coll.blocked(n.x,n.z,3))return;n.add("hoodoo",n.x,n.h-.5,n.z,.9+n.r()*1.5,n.r()*J,Ft(E2,n.r()))}else if(s<.97){if(n.r()>.34*(.2+.8*ut(.1,.6,n.slope)+.2*i)*t||n.coll.blocked(n.x,n.z,1.5))return;n.add("rockRed",n.x,n.h-.25,n.z,.9+n.r()*2.4,n.r()*J)}else n.r()<.3*t&&n.add("yucca",n.x,r,n.z,1+n.r()*.7,n.r()*J,Ft([6982226,8034904],n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=ut(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.05*e*t;s<r?n.add("yucca",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Ft([6982226,8034904],n.r())):s<(r+=.014*e)?n.add("barrelCactus",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Ft(um,n.r())):s<(r+=.012*e)?n.add("tumbleweed",n.x,i,n.z,.7+n.r()*.8,n.r()*J):s<(r+=.05*e)?n.add("grass",n.x,i,n.z,.6+n.r()*.7,n.r()*J,Ft([14266458,13146696,12097098],n.r())):s<(r+=.03*e)&&n.add("rockRed",n.x,i-.1,n.z,.35+n.r()*.7,n.r()*J)}},Jf=[5679162,7127108,4168262,8046670],fm=[16734810,4175359,16765498,16747216,4186280],ph=[16739179,5099745,16765498,16751312,8116586],T2=[16739179,16765498,16053503,5099745,16751178],vm={special(n,t){if(n.w[4]<.25)return;if(ke(t.cx*3+29,t.cz*11+7)<.3&&ui(n,t,18,22,110,.2,.4,2.8)&&n.lat>0){let i=Ln(n),s=1+Math.floor(n.r()*3);for(let r=0;r<s;r++){let o=n.x+(n.r()-.5)*12,a=n.z+(n.r()-.5)*12;n.at(o,a),!(n.h<Xe+.35||n.h>Xe+2.8||n.slope>.25)&&(n.add("beachUmbrella",o,n.h-.02,a,1.1+n.r()*.3,n.r()*J,Ft(fm,n.r())),n.add("lounger",o+1.7,n.h,a+.4,1,i+(n.r()-.5)*.5,Ft(ph,n.r())),n.add("lounger",o-1.7,n.h,a-.3,1,i+(n.r()-.5)*.5,Ft(ph,n.r())),n.add("towel",o+.4,n.h,a+2.4,1,n.r()*3,Ft(ph,n.r())),n.r()<.5&&n.add("sandcastle",o-3,n.h,a+2,1.2,n.r()*J,Ft(ph,n.r())),n.coll.blockers.push({x:o,z:a,r:4}))}if(n.r()<.5){let r=n.x+9,o=n.z-3;n.at(r,o),n.h>Xe+.5&&n.h<Xe+3&&n.slope<.25&&(n.add("beachHut",r,n.h-.1,o,1.2,i,Ft(fm,n.r())),n.add("tikiTorch",r+2.4,n.h,o+2.4,1,0),n.add("tikiFlame",r+2.4,n.h,o+2.4,1,0))}}pn(n,t,.5395,78,(i,s)=>{for(let r=0;r<5;r++){let o=r*1.3;i.add("rockCoast",s.x+Math.cos(o)*6,Xe-1.4,s.z+Math.sin(o)*6,2.2+r%2,o)}i.add("lighthouse",s.x,Xe-1.2,s.z,1,s.face+ns),i.add("lighthouseLamp",s.x,Xe-1.2,s.z,1,s.face+ns),i.coll.blockers.push({x:s.x,z:s.z,r:12})}),pn(n,t,.5265,26,(i,s)=>{i.add("flamingo",s.x,i.h,s.z,1.2,s.face),i.add("flamingo",s.x+2.2,i.h,s.z+1.4,1.1,s.face+.6)})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2)return;let e=n.h-Xe,i=n.h-.2;if(e<0){if(n.d>60&&n.d<340&&e<-1.3&&n.bridge<.05){let l=n.r();l<.0035*t?n.add("sailboat",n.x,Xe-.2,n.z,1.1+n.r()*.6,n.r()*J,Ft(T2,n.r()),void 0,.05,.04):l<.0035*t+.0016&&(n.add("buoy",n.x,Xe-.25,n.z,1,0),n.add("buoyLamp",n.x,Xe-.25,n.z,1,0))}return}if(n.slope>.95||e<.6)return;let s=n.lat<0,r=s?ut(8,60,-n.lat):0,o=n.r(),a=ut(7.2,22,n.d);if(s){let l=ut(-.4,.3,Ie(n.x*.01+33,n.z*.01)),c=(.2+.55*r)*(.3+.7*l)*(.25+.75*a)*t;if(n.r()>c||n.coll.blocked(n.x,n.z,1.5))return;let h=.85+n.r()*.7;o<.56?n.add("palm"+Math.floor(n.r()*3),n.x,i,n.z,h,n.r()*J,Ft(Jf,n.r())):o<.72?n.add("bananaPlant",n.x,i,n.z,h,n.r()*J,Ft(Jf,n.r())):o<.8?n.add("umbrellaTree",n.x,i,n.z,h*.9,n.r()*J,Ft([6993989,8046670,6270533],n.r())):o<.9?n.add("bush",n.x,i,n.z,.9+n.r()*1,n.r()*J,Ft([5216828,6729800],n.r())):o<.96?n.add("rockCoast",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J):n.add("rockMoss",n.x,n.h-.2,n.z,.8+n.r()*1.4,n.r()*J)}else if(e>.9){let l=.08*a*t;if(n.r()>l||n.coll.blocked(n.x,n.z,1.5))return;o<.7?n.add("palm"+Math.floor(n.r()*3),n.x,i,n.z,.85+n.r()*.6,n.r()*J,Ft(Jf,n.r())):o<.85?n.add("rockCoast",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J):n.add("bush",n.x,i,n.z,.9+n.r()*.9,n.r()*J,Ft([5216828,7319626],n.r()))}},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=n.h-Xe,i=ut(5.2,8.5,n.d),s=n.h-.03,r=n.r();if(e<-.1){e>-.8&&n.d<80&&r<.003&&n.add("flamingo",n.x,Xe-.35,n.z,1.1,n.r()*J);return}if(e<2.4){let o=.01*t;r<o?n.add("starfish",n.x,s,n.z,.9+n.r()*.6,n.r()*J,Ft([16743001,16756810,16751312],n.r())):r<(o+=.012*t)?n.add("shell",n.x,s,n.z,.8+n.r()*.8,n.r()*J,Ft([16752762,16765360,16053503],n.r())):r<(o+=.004*t)?n.add("crab",n.x,s,n.z,.9+n.r()*.5,n.r()*J,Ft([14697514,16742970],n.r())):r<(o+=.003*t)&&(n.add("tikiTorch",n.x,s,n.z,1,0),n.add("tikiFlame",n.x,s,n.z,1,0));return}n.lat<0&&r<.14*i*t?n.add("fern",n.x,s,n.z,.9+n.r()*.8,n.r()*J,Ft([4168262,5679162,3115584],n.r())):r<.2*i*t?n.add("grass",n.x,s,n.z,.8+n.r()*.8,n.r()*J,Ft([8040522,9093198,12104794],n.r())):r<.215*i&&n.add("flower",n.x,s,n.z,.9+n.r()*.7,n.r()*J,Ft([16743096,16751178,16765498],n.r()))}},Ci=[16747208,8050943,16769658,11072922,13081599,16752762,16739226,7332040],A2=[16751312,10148095,13805823,16765088,11071696],R2=[15221311,4172008,5817434,10115286,15895086],_m={special(n,t){if(n.w[5]<.25)return;let e=ke(t.cx*9+5,t.cz*13+1);if(e<.12&&ui(n,t,14,24,90,.18)){let s=Ln(n),r=n.r();if(r<.45)n.add("cupcake",n.x,n.h-.1,n.z,1.5+n.r()*.9,s,Ft(Ci,n.r()));else if(r<.8){let o=Ft(Ci,n.r());Gn(n,"gingerbread","gingerbreadWin",n.x,n.h-.1,n.z,1.15,s,o)}else n.add("iceCreamCone",n.x,n.h-.2,n.z,1+n.r()*.6,n.r()*J,Ft(Ci,n.r()),void 0,(n.r()-.5)*.25,(n.r()-.5)*.25);n.coll.blockers.push({x:n.x,z:n.z,r:6.5})}else if(e>.9&&ui(n,t,14,26,100,.2)){{let s=1.1+n.r()*.9;n.add("donut",n.x,n.h+1.3*s,n.z,s,n.r()*J,Ft(Ci,n.r()),void 0,1.05+n.r()*.3,0)}n.coll.blockers.push({x:n.x,z:n.z,r:5.5})}let i={maxSlope:.3,maxDy:8,base:4,minLat:14};pn(n,t,.6655,30,(s,r)=>{Gn(s,"gingerbread","gingerbreadWin",r.x,s.h-.1,r.z,1.3,r.face,16747208),s.coll.blockers.push({x:r.x,z:r.z,r:7})},i),pn(n,t,.6695,36,(s,r)=>{s.add("cupcake",r.x,s.h-.1,r.z,2,r.face,8050943),s.coll.blockers.push({x:r.x,z:r.z,r:6})},i),pn(n,t,.667,-26,(s,r)=>{s.add("iceCreamCone",r.x,s.h-.2,r.z,1.4,.4,16747208),s.coll.blockers.push({x:r.x,z:r.z,r:4})},i);for(let s of[.644,.689,.735])pn(n,t,s,0,(r,o)=>{r.add("rainbowGate",o.x,o.y-.7,o.z,1,o.along)})},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.9)return;let e=ut(-.3,.35,Ie(n.x*.009+12,n.z*.009+40)),i=ut(7.2,24,n.d),s=.4*(.25+.75*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=n.h-.2,a=.85+n.r()*.8;r<.2?n.add("lollipop",n.x,o,n.z,a*1.35,n.r()*J,Ft(Ci,n.r())):r<.34?n.add("candyCane",n.x,o,n.z,a*1.3,n.r()*J,Ft(R2,n.r()),void 0,0,(n.r()-.5)*.2):r<.58?n.add("cottonTree",n.x,o,n.z,a*1.15,n.r()*J,Ft(A2,n.r())):r<.8?n.add("gumdropTree",n.x,o,n.z,a*1.3,n.r()*J,Ft(Ci,n.r())):r<.9?n.add("rockCandy",n.x,n.h-.2,n.z,.9+n.r()*1.2,n.r()*J,Ft(Ci,n.r())):n.add("bean",n.x,n.h-.2,n.z,.8+n.r()*1.8,n.r()*J,Ft(Ci,n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=ut(5.2,8.5,n.d),i=n.h-.03,s=n.r(),r=.16*e*t;s<r?n.add("candyFlower",n.x,i,n.z,.8+n.r()*1,n.r()*J,Ft(Ci,n.r())):s<(r+=.07*e*t)?n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Ft([11071680,13170080,16765166],n.r())):s<(r+=.012*e)?n.add("marshmallow",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Ft(Ci,n.r())):s<(r+=.012*e)?n.add("bean",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J,Ft(Ci,n.r())):s<(r+=.01*e)&&n.add("lollipop",n.x,i,n.z,.45+n.r()*.35,n.r()*J,Ft(Ci,n.r()))}},C2=[4939686,8014502,3112858,10504838,4157327,5921456,9063018,3837828],dm=[16727536,4059391,16765498,8060762,16738874],P2=[15221311,4172008,16175674,16053503,8014502,3131552],pm=new WeakMap;function I2(n){let t=pm.get(n);if(!t){let e=(i,s,r,o)=>{let a=Ra(n,i,s,{});return{x:a.x,z:a.z,face:a.face,y:a.y,r,type:o}};t=[e(.775,-92,46,"needle"),e(.836,88,52,"ferris")],pm.set(n,t)}return t}var bm={special(n,t){let e=I2(n.track);for(let c of e)dh(t,c.x,c.z)&&(n.at(c.x,c.z),c.type==="needle"?Gn(n,"needle","needleGlow",c.x,n.h-.5,c.z,1,0):(n.add("ferrisFrame",c.x,n.h-.2,c.z,1,c.face),n.add("ferrisWheel",c.x,n.h-.2,c.z,1,c.face,16734928),n.add("ferrisGlow",c.x,n.h-.2,c.z,1,c.face)));for(let c of[.768,.8145,.846,.862])pn(n,t,c,0,(h,u)=>{h.add("neonRing",u.x,u.y+6.8,u.z,.58,u.along,Ft(dm,ke(Math.floor(c*1e3),3)))});if(n.at(t.x0+52,t.z0+52),n.w[6]<.55)return;let i=t.cx,s=t.cz,r=t.x0+7,o=t.z0+7,a=ae-7;if(ke(i,s)<.14)for(let c=0;c<14;c++){let h=r+6+n.r()*(a-12),u=o+6+n.r()*(a-12);n.at(h,u),!(n.d<10)&&n.add("neonTree",h,n.h-.1,u,.9+n.r()*.7,n.r()*J,Ft([4059391,16727536,8060762,16765498],n.r()))}else for(let c=0;c<2;c++)for(let h=0;h<2;h++){if(n.r()<.06)continue;let u=a/2,f=19+n.r()*17,d=19+n.r()*17,p=r+(c+.5)*u+(n.r()-.5)*(u-f)*.8,x=o+(h+.5)*u+(n.r()-.5)*(u-d)*.8,g=!0;for(let C of e)Math.hypot(p-C.x,x-C.z)<C.r+Math.max(f,d)*.5&&(g=!1);if(!g)continue;let m=1e9;for(let[C,D]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]])n.at(p+C*f*.5,x+D*d*.5),m=Math.min(m,n.d);if(m<12)continue;n.at(p,x);let y=n.h,b=Dt($i(p*.0045+7,x*.0045-3,3)*.5+.5,0,1),_=22+135*Math.pow(b,1.5)*(.55+.9*n.r());_=Math.min(_,34+Math.max(0,m-12)*1.7);let S=n.r(),w=S<.45?"tower":S<.75?"towerStep":"towerCrown",v=Ft(C2,n.r());n.add(w,p,y-1,x,f,0,v,_+1,0,0,d);let M=y-1+_+1,A=n.r(),R=w==="tower"?1:w==="towerStep"?.68:.52;if(A<.55){let C=.7+n.r()*.9;Gn(n,"antenna","antennaLamp",p,M-(w==="tower"?0:.02),x,C,0)}else if(A<.8)n.add("roofTank",p+(n.r()-.5)*f*.4*R,M,x+(n.r()-.5)*d*.4*R,.8+n.r()*.5,n.r()*J);else if(A<.95&&w==="tower"){n.at(p,x);let C=Ln(n),D=p+Math.sin(C)*(Math.min(f,d)*.3),U=x+Math.cos(C)*(Math.min(f,d)*.3),I=Ft(dm,n.r()),k=.9+n.r()*.8;n.add("billboard",D,M,U,k,C),n.add("billboardGlow",D,M,U,k,C,I)}}for(let c=0;c<2;c++){for(let h=6+n.r()*8;h<ae-6;h+=11+n.r()*9){let u=c===0,f=n.r()<.5?2:5,d=u?t.x0+h:t.x0+f,p=u?t.z0+f:t.z0+h;if(h<8||(n.at(d,p),n.d<6||n.bridge>.5))continue;let x=u?f<3?ns/2:-ns/2:f<3?0:ns,g=Ft(P2,n.r());n.r()<.8&&Gn(n,"car","carLights",d,n.h+.02,p,1,x,g)}for(let h=12;h<ae-8;h+=26){let u=c===0,f=u?t.x0+h:t.x0+7.4,d=u?t.z0+7.4:t.z0+h;n.at(f,d),!(n.d<6||n.bridge>.5)&&Gn(n,"streetLamp","streetLampGlow",f,n.h,d,1,u?ns/2:ns)}}}},mm=[9075344,8030858,10127992,8026778],$f=[10792372,10265772,11580592,10003624],gm=[15136511,14221288,15787775,14676223],jf=[5111762,7208826,11569919,5097727,16743120],L2=[6270614,7323530,5216934],Mm={special(n,t){if(n.w[7]<.25)return;if(ke(t.cx*11+7,t.cz*7+19)<.2&&ui(n,t,16,22,90,.14)){let i=Ln(n),s=n.x,r=n.z,o=n.h;n.r()<.4&&(n.add("crypt",s,o-.1,r,1,i),n.add("cryptGlow",s,o-.1,r,1,i),n.coll.blockers.push({x:s,z:r,r:6}));let a=2+Math.floor(n.r()*2),l=3+Math.floor(n.r()*3),c=Math.cos(i),h=Math.sin(i),u=(f,d)=>[s+c*f+h*d,r-h*f+c*d];for(let f=0;f<a;f++)for(let d=0;d<l;d++){if(n.r()<.18)continue;let[p,x]=u((d-(l-1)/2)*2.5+(n.r()-.5)*.5,6.5+f*3+(n.r()-.5)*.5);n.at(p,x),!(n.slope>.4||n.d<7)&&(n.add("tomb"+Math.floor(n.r()*4),p,n.h-.08,x,1.2+n.r()*.3,i+(n.r()-.5)*.4,Ft($f,n.r()),void 0,(n.r()-.5)*.12,(n.r()-.5)*.12),n.coll.blockers.push({x:p,z:x,r:1.4}))}for(let f=0;f<4;f++){let[d,p]=u((f-1.5)*4.1,6.5+a*3+.5);n.at(d,p),!(n.d<7)&&n.add("ironFence",d,n.h-.05,p,1,i)}n.at(s,r),n.add("candles",s+3,o,r+2,1.2,0),n.add("jackOLantern",s-3,o,r+3,1.2,i),n.add("jackGlow",s-3,o,r+3,1.2,i),n.add("ghost",s+1,o+.5,r+4,1.1,i+ns,Ft(gm,n.r()))}pn(n,t,.946,-105,(i,s)=>{if(ui(i,t,40,55,150,.2)){let r=Ln(i);Gn(i,"hauntedMansion","mansionGlow",i.x,i.h-.2,i.z,1,r),i.coll.blockers.push({x:i.x,z:i.z,r:16});for(let o=0;o<5;o++)i.add("deadTree"+o%3,i.x+(o-2)*6.5,i.h,i.z+18,1+o%2*.3,o,Ft(mm,o*.37%1))}});{let i=Ra(n.track,.905,58,{});for(let s=0;s<8;s++){let r=s/8*J,o=i.x+Math.cos(r)*8,a=i.z+Math.sin(r)*8;dh(t,o,a)&&(n.at(o,a),n.add("standingStone",o,n.h-.2,a,1+s%3*.15,r+ns/2,Ft($f,s*.31%1)))}}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95)return;let e=ut(-.4,.3,Ie(n.x*.01+71,n.z*.01+9)),i=ut(7.2,22,n.d),s=.42*(.25+.75*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=.9+n.r()*.7,a=n.h-.2,l=n.h<n.ty-2;r<(l?.3:.6)?n.add("deadTree"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J,Ft(mm,n.r())):r<(l?.6:.7)?n.add("willow",n.x,a,n.z,o,n.r()*J,Ft(L2,n.r())):r<.82?n.add("rockMoss",n.x,n.h-.2,n.z,.9+n.r()*1.8,n.r()*J):r<.9?n.add("tomb"+Math.floor(n.r()*4),n.x,n.h-.08,n.z,1.1+n.r()*.4,n.r()*J,Ft($f,n.r()),void 0,(n.r()-.5)*.25,(n.r()-.5)*.25):n.add("glowShroom",n.x,a,n.z,1.4+n.r()*1.8,n.r()*J,Ft(jf,n.r()))},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2)return;let e=ut(5.2,8.5,n.d),i=n.h-.03,s=n.r();if(n.d>5.6&&n.d<7.6&&n.r()<.025){let o=Ln(n);Gn(n,"lanternPost","lanternGlow",n.x,i,n.z,1,o+ns/2*(n.lat>0?1:-1));return}let r=.1*e*t;s<r?n.add("fern",n.x,i,n.z,.9+n.r()*.8,n.r()*J,Ft([3107418,3832418,2775626],n.r())):s<(r+=.07*e*t)?n.add("grass",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Ft([3824202,3099202,4876882],n.r())):s<(r+=.012*e)?n.add("glowShroom",n.x,i,n.z,.8+n.r()*.9,n.r()*J,Ft(jf,n.r())):s<(r+=.003*e)?n.add("wisp",n.x,n.h+.3+n.r()*1.8,n.z,.8+n.r()*.6,n.r()*J,Ft(jf,n.r())):s<(r+=.0022*e)?n.add("ghost",n.x,n.h+.5+n.r()*.8,n.z,.9+n.r()*.4,Ln(n)+(n.r()-.5),Ft(gm,n.r())):s<(r+=.0035*e)?n.add("jackOLantern",n.x,i,n.z,.9+n.r()*.6,Ln(n)):s<(r+=.0025*e)?n.add("candles",n.x,i,n.z,1.1,0):s<(r+=.0015*e)?n.add("scarecrow",n.x,i,n.z,1.1,Ln(n),Ft([11553338,3828384,8014496],n.r())):s<(r+=9e-4*e)?n.add("cauldron",n.x,i,n.z,1.1,n.r()*J):s<(r+=.01*e)&&n.add("rockMoss",n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J)}};var Sm=[5217596,6270533,4164149,7649354,4625215],wm=[14242590,15246103,12730410,15909424,10115614,14711322],D2=[7319626,6069824,8829006,5214264],N2=[14264634,12877614,12098106,14727242],F2=[16739179,16765514,16777215,12028927,16751312,7063551],U2={special(n,t){if(!(n.w[0]<.2)&&ke(t.cx*3+1,t.cz*7+2)<.16&&ui(n,t,14,26,80,.13)){let e=Ln(n);n.add("cabin",n.x,n.h-.1,n.z,1,e),n.add("cabinWin",n.x,n.h-.1,n.z,1,e),n.coll.blockers.push({x:n.x,z:n.z,r:7.5}),n.add("log",n.x+Math.sin(e+1.4)*5,n.h,n.z+Math.cos(e+1.4)*5,1,e+.3),n.add("stump",n.x-Math.cos(e)*4.3,n.h,n.z+Math.sin(e)*4.3,1,0)}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95||n.h<ro(n)+.6)return;let e=ut(-.4,.3,Ie(n.x*.009+4,n.z*.009)),i=ut(7.2,22,n.d),s=.7*(.3+.7*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=(.8+n.r()*.75)*(1+.2*ut(12,70,n.d)),a=n.h-.2;r<.58?n.add("pine"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J,null,o*(.9+n.r()*.3)):r<.76?n.add("oak"+(n.r()<.5?0:1),n.x,a,n.z,o*.9,n.r()*J,Ft(Sm,n.r())):r<.92?n.add("birch",n.x,a,n.z,o*.9,n.r()*J,Ft([10207818,11914325,8828232],n.r())):r<.96?n.add("log",n.x,n.h,n.z,.8+n.r()*.5,n.r()*J):n.add("rock"+Math.floor(n.r()*3),n.x,n.h-.2,n.z,.8+n.r()*1.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2||n.h<ro(n)+.3)return;let e=ut(5.2,8.5,n.d),i=n.h-.03;n.r()<.8*e*t&&n.add("grass",n.x,i,n.z,.75+n.r()*.9,n.r()*J,Ft(D2,n.r())),Ie(n.x*.013+2,n.z*.013-7)>.12&&n.r()<.2*e&&n.add("flower",n.x,i,n.z,.9+n.r()*.8,n.r()*J,Ft(F2,n.r()));let r=n.r();r<.05*e?n.add("bush",n.x,i,n.z,.8+n.r(),n.r()*J,Ft(Sm,n.r())):r<.1*e?n.add("fern",n.x,i,n.z,.9+n.r()*.7,n.r()*J,Ft([4889150,5941828,3836470],n.r())):r<.118*e?n.add("rock"+Math.floor(n.r()*3),n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J):r<.127*e&&n.add("mushroom",n.x,i,n.z,.8+n.r(),n.r()*J,Ft([14104878,15239226,15913819],n.r()))}},z2={special(n,t){if(n.w[1]<.3)return;let e=ke(t.cx*5+3,t.cz*3+9);if(e<.1&&ui(n,t,14,30,90,.1)){let i=Ln(n);n.add("barn",n.x,n.h-.1,n.z,1,i,12072234),n.coll.blockers.push({x:n.x,z:n.z,r:9});for(let s=0;s<3;s++)n.add("haystack",n.x+9+s*3.4,n.h,n.z+3-s,.9+n.r()*.3,n.r()*J)}else if(e>.9&&ui(n,t,14,24,80,.12)){let i=Ln(n);n.add("cabin",n.x,n.h-.1,n.z,1,i,11027242),n.add("cabinWin",n.x,n.h-.1,n.z,1,i),n.coll.blockers.push({x:n.x,z:n.z,r:7.5});for(let s=0;s<6;s++)n.add("pumpkin",n.x+(n.r()-.5)*8,n.h,n.z+3+n.r()*3,.9+n.r()*.7,n.r()*J,Ft([15763996,15299354,16097838],n.r()))}},big(n,t){if(n.d<7.2||n.bridge>.3||n.tunnel>.2||n.slope>.95||n.h<ro(n)+.6)return;let e=ut(-.5,.25,Ie(n.x*.008+40,n.z*.008)),i=ut(7.2,20,n.d),s=.64*(.3+.7*e)*(.25+.75*i)*t;if(n.r()>s||n.coll.blocked(n.x,n.z,1.5))return;let r=n.r(),o=(.85+n.r()*.75)*(1+.2*ut(12,70,n.d)),a=n.h-.2;r<.66?n.add("oak"+(n.r()<.5?0:1),n.x,a,n.z,o,n.r()*J,Ft(wm,n.r())):r<.8?n.add("birch",n.x,a,n.z,o*.9,n.r()*J,Ft([15777840,15246103,14258218],n.r())):r<.9?n.add("pine"+Math.floor(n.r()*3),n.x,a,n.z,o,n.r()*J):r<.95?n.add("log",n.x,n.h,n.z,.8+n.r()*.5,n.r()*J):n.add("rock"+Math.floor(n.r()*3),n.x,n.h-.2,n.z,.8+n.r()*1.6,n.r()*J)},small(n,t){if(n.d<5||n.bridge>.5||n.tunnel>.2||n.h<ro(n)+.3)return;let e=ut(5.2,8.5,n.d),i=n.h-.03;n.r()<.7*e*t&&n.add("grass",n.x,i,n.z,.75+n.r()*.9,n.r()*J,Ft(N2,n.r()));let s=n.r();s<.12*e?n.add("leafPile",n.x,i,n.z,.8+n.r()*1.2,n.r()*J,Ft(wm,n.r())):s<.15*e?n.add("bush",n.x,i,n.z,.8+n.r(),n.r()*J,Ft([13197354,14194218,9083450],n.r())):s<.165*e?n.add("mushroom",n.x,i,n.z,.9+n.r()*1.1,n.r()*J,Ft([14104878,15239226],n.r())):s<.18*e?n.add("rock"+Math.floor(n.r()*3),n.x,i-.1,n.z,.35+n.r()*.6,n.r()*J):s<.2*e&&Ie(n.x*.02,n.z*.02)>.2&&n.add("pumpkin",n.x,i,n.z,.7+n.r()*.7,n.r()*J,Ft([15763996,15299354],n.r()))}},oo=[U2,z2,xm,ym,vm,_m,bm,Mm];var O2=/^(pine|snowPine|oak|birch|bush|fern|grass|flower|palm|umbrellaTree|bananaPlant|willow|cottonTree|gumdropTree|candyFlower|lollipop|yucca)/;for(let n of Object.keys(vs))O2.test(n)&&(vs[n].sway=!0);var _s=$e+3;function Dm(n,t){let e=Array.from({length:n},(s,r)=>r),i=me(t);for(let s=n-1;s>0;s--){let r=Math.floor(i()*(s+1));[e[s],e[r]]=[e[r],e[s]]}return e}var Ca=28,Pa=40,Em=Dm(Ca*Ca,11),Tm=Dm(Pa*Pa,23),Am=new L,Rm=new L,Cm=new on,Pm=new ai,Im=new ee,mh=new st,ET=new st(1,1,1),Qf=class{constructor(){this.items=new Map,this.blockers=[]}add(t,e,i,s,r=1,o=0,a=null,l=r,c=0,h=0,u=r){let f=this.items.get(t);f||this.items.set(t,f={mats:[],cols:[],n:0}),Am.set(e,i,s),Pm.set(c,o,h,"YXZ"),Cm.setFromEuler(Pm),Rm.set(r,l,u),Im.compose(Am,Cm,Rm);let d=Im.elements;for(let p=0;p<16;p++)f.mats.push(d[p]);a==null?f.cols.push(1,1,1):(mh.set(a),f.cols.push(mh.r,mh.g,mh.b)),f.n++}blocked(t,e,i=0){for(let s of this.blockers){let r=t-s.x,o=e-s.z;if(r*r+o*o<(s.r+i)*(s.r+i))return!0}return!1}};function B2(n,t,e,i,s){let r=t.track;return{chunk:n,field:t,track:r,coll:e,r:i,q:s,station:0,x:0,z:0,h:0,d:0,s:0,ty:0,lat:0,flat:0,bridge:0,tunnel:0,dome:0,domeId:0,river:0,slope:0,w:new Float32Array(8),waterY:Xe,riverY:void 0,add(o,a,l,c,h,u,f,d,p,x,g){e.add(o,a,l,c,h,u,f,d,p,x,g)},at(o,a){gh(this,n,o,a)}}}function gh(n,t,e,i){let s=Math.round((i-t.z0)/cn)+1,r=Math.round((e-t.x0)/cn)+1,o=Dt(s,1,_s-2),a=Dt(r,1,_s-2),l=o*_s+a,c=t.heights,h=t.EX,u=t.EW;n.x=e,n.z=i,n.h=Jp(t,e,i),n.slope=Math.hypot(c[l+1]-c[l-1],c[l+_s]-c[l-_s])/(2*cn);let f=l*10;n.d=h[f],n.s=h[f+1],n.ty=h[f+2],n.lat=h[f+3],n.flat=h[f+4],n.bridge=h[f+5],n.dome=h[f+6],n.domeId=h[f+7],n.river=h[f+8],n.tunnel=h[f+9];for(let p=0;p<8;p++)n.w[p]=u[l*8+p];n.station=0;let d=t.nearStations;if(d&&d.length&&n.d<24){for(let p of d)if(Math.abs(n.track.delta(n.s,p.sc))<p.len/2+6){n.station=1;break}}}function Lm(n){let t=n.r();for(let e=0;e<8;e++)if(t-=n.w[e],t<=0)return e;return 7}function Nm(n,t,e){let i=new ze;i.name="props";let s=me((n.cx*73856093^n.cz*19349663)>>>0),r=new Qf,o=B2(n,t,r,s,e),a=t.track;for(let d of a.bridges)d.waterY!==void 0&&(o.riverY=d.waterY);n.nearStations=a.stations.filter(d=>{let p=Math.round(a.wrap(d.sc)/a.ds)%a.n;return Math.hypot(a.px[p]-(n.x0+ae/2),a.pz[p]-(n.z0+ae/2))<160});let l=n.x0+ae/2,c=n.z0+ae/2,h=1e9;{let d=($e/2+1)*_s+($e/2+1);h=n.EX[d*10]}for(let d=0;d<8;d++){let p=!1;for(let x=0;x<5;x++){let g=n.x0+(x===4?.5:x&1)*ae,m=n.z0+(x===4?.5:x>>1)*ae,y=Dt(Math.round((g-n.x0)/cn)+1,1,_s-2),b=Dt(Math.round((m-n.z0)/cn)+1,1,_s-2);if(n.EW[(b*_s+y)*8+d]>.02){p=!0;break}}p&&oo[d]&&oo[d].special&&(gh(o,n,l,c),oo[d].special(o,n,d))}let u=ae/Ca,f=e.density;for(let d=0;d<Em.length;d++){let p=Em[d],x=p%Ca,g=p/Ca|0,m=n.x0+(x+.12+s()*.76)*u,y=n.z0+(g+.12+s()*.76)*u;if(gh(o,n,m,y),o.bridge>.5&&o.d<30||o.station)continue;let b=Lm(o),_=oo[b];_&&_.big&&_.big(o,f)}if(h<150){let d=ae/Pa;for(let p=0;p<Tm.length;p++){let x=Tm[p],g=x%Pa,m=x/Pa|0,y=n.x0+(g+.1+s()*.8)*d,b=n.z0+(m+.1+s()*.8)*d;if(gh(o,n,y,b),o.d>85||o.station)continue;let _=Lm(o),S=oo[_];S&&S.small&&S.small(o,f)}}n.blockers=r.blockers;for(let[d,p]of r.items){if(!p.n)continue;let x=vs[d],g=new fi(uh(d),x.mat||(x.glow?Gf:x.sway?em:tm),p.n);g.instanceMatrix.array.set(p.mats),g.instanceMatrix.needsUpdate=!0,g.instanceColor=new ps(new Float32Array(p.cols),3),g.castShadow=x.cast,g.receiveShadow=x.receive,g.matrixAutoUpdate=!1,g.computeBoundingSphere(),g.userData.total=p.n,g.userData.small=!!x.small,g.userData.keep=!!x.keep,g.name=d,i.add(g)}return i}function Fm(n,t,e){for(let i of n.children){let s=i.userData.total;if(!s)continue;if(i.userData.keep){i.visible=!0;continue}let r;i.userData.small?r=1-ut(35,105,t):r=1-.78*ut(110,400,t),i.count=Math.floor(s*r),i.visible=i.count>0}}var yr=$e+3,Um=$e+1,ao=ae/2,Vm=new L(0,1,0),td=new L,zm=new L,Om=new L,lo=new L,k2=new L,co=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,i,s,r=.45){td.set(...t),zm.set(...e),Om.set(...i),lo.subVectors(zm,td).cross(k2.subVectors(Om,td)).normalize();for(let o of[1,-1]){let a=new L().copy(lo).multiplyScalar(r*o).add(Vm).normalize(),l=o>0?[t,e,i]:[t,i,e];for(let c of l)this.p.push(c[0],c[1],c[2]),this.n.push(a.x,a.y,a.z),this.c.push(s[0],s[1],s[2])}return this}build(){let t=new Ge;return t.setAttribute("position",new ye(new Float32Array(this.p),3)),t.setAttribute("normal",new ye(new Float32Array(this.n),3)),t.setAttribute("color",new ye(new Float32Array(this.c),3)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},ks=[1,1,1];function Wm(n,t,e,i,s,r){let o=me(n),a=new co;for(let l=0;l<t;l++){let c=l/t*J+o()*.9,h=s*(.2+.8*o()),u=Math.cos(c)*h,f=Math.sin(c)*h,d=e+(i-e)*o(),p=d*(.25+.5*o()),x=Math.cos(c),g=Math.sin(c),m=-g*r,y=x*r;a.tri([u+m,0,f+y],[u-m,0,f-y],[u+x*p,d,f+g*p],ks,.5)}return a.build()}it("cvTuft",()=>Wm(7,7,.38,.8,.16,.05),{cast:!1,receive:!0,cover:"grass"});it("cvTuftWide",()=>Wm(19,9,.5,1.05,.34,.075),{cast:!1,receive:!0,cover:"grass"});it("cvBloom",()=>{let n=new co,t=[.2,.46,.15];n.tri([-.012,0,0],[.012,0,0],[0,.46,0],t,.2),n.tri([0,0,-.012],[0,0,.012],[0,.46,0],t,.2),n.tri([0,.06,0],[.02,.07,0],[.14,.2,.02],t,.3),n.tri([0,.1,0],[0,.11,.02],[-.02,.22,.13],t,.3);let e=.46,i=.12,s=7;for(let o=0;o<s;o++){let a=o/s*J,l=(o+1)/s*J,c=(h,u)=>[Math.cos(h)*u,e+Math.sin(h)*u*.34+.015,Math.sin(h)*u*.94];n.tri([0,e+.025,.012],c(a,i),c(l,i),ks,.5)}let r=[1,.62,.08];for(let o=0;o<5;o++){let a=o/5*J,l=(o+1)/5*J;n.tri([0,e+.05,.012],[Math.cos(a)*.04,e+.03,Math.sin(a)*.04+.01],[Math.cos(l)*.04,e+.03,Math.sin(l)*.04+.01],r,.1)}return n.build()},{cast:!1,receive:!0,cover:"grass"});it("cvPebble",()=>{let n=new Je(.2,0),t=n.attributes.position,e=me(31),i=new Map;for(let o=0;o<t.count;o++){let a=t.getX(o).toFixed(3)+","+t.getY(o).toFixed(3)+","+t.getZ(o).toFixed(3),l=i.get(a);l||i.set(a,l=[.78+e()*.44,.9+e()*.2]),t.setXYZ(o,t.getX(o)*l[0]*1.15,t.getY(o)*l[1]*.62+.03,t.getZ(o)*l[0])}let s=new Ge;n.computeVertexNormals();let r=n.attributes.normal;for(let o=0;o<r.count;o++)lo.fromBufferAttribute(r,o).multiplyScalar(.6).add(Vm).normalize(),r.setXYZ(o,lo.x,lo.y,lo.z);return s.setAttribute("position",n.attributes.position),s.setAttribute("normal",r),s.setAttribute("color",new ye(new Float32Array(r.count*3).fill(1),3)),s},{cast:!1,receive:!0,cover:"static"});it("cvLeaf",()=>{let n=new co,t=.15,e=.075,i=.02,s=[0,0,t],r=[0,.004,-t],o=[-e,0,0],a=[e,0,0],l=[0,i,0];return n.tri(s,o,l,ks,.35),n.tri(s,l,a,ks,.35),n.tri(r,l,o,ks,.35),n.tri(r,a,l,ks,.35),n.build()},{cast:!1,receive:!0,cover:"static"});it("cvSprinkle",()=>{let n=new co,t=.17,e=.045;return n.tri([-t,.01,-e],[t,.01,-e],[t,.01,e],ks,.1),n.tri([-t,.01,-e],[t,.01,e],[-t,.01,e],ks,.1),n.build()},{cast:!1,receive:!0,cover:"static"});var H2=n=>{let t=new st(n);return[t.r,t.g,t.b]},Tn=n=>n.map(H2),Bm=Tn([6270533,5217596,7649354,8830800,4164149]),G2=Tn([4164149,3111482,4889150,5742659]),V2=Tn([14264634,12877614,12098106,14727242,10133562]),W2=Tn([14242590,15246103,12730410,15909424,10115614,14711322]),X2=Tn([12178632,14083818,10272952,13162726]),q2=Tn([8029078,9673645,6975624,10857916]),Y2=Tn([12165210,10717770,9083470,13086824]),Z2=Tn([10111532,12083258,9067076,13203530,8014392,6175280,13607024,7227972,11044458]),K2=Tn([12108906,10467418,13224064,9091168]),J2=Tn([3119690,4173398,2067014,5816416]),$2=Tn([15260864,15919312,14207144,16767184,14215408]),km=Tn([16752331,10217471,12185768,16770447,13805823,16759183,16777215]),j2=Tn([16756952,11071704,12112127,16773288]),Q2=Tn([4881002,3828314,5933690,6978224]),tM=Tn([9075455,8057056,16743120,13158655]),Hm=Tn([7303533,9079428,7696490,10132630,6842992]),eM=Tn([3951168,5662298,4872784]),nM=Tn([16739179,16765514,16777215,12028927,16751312,7063551]),iM=Tn([12028927,16777215,16765514,16751312]),sM=Tn([7309898,8362578,6257220]),rM=[[{kind:"cvTuft",dens:1.35,minD:3.3,ramp:3.4,maxD:100,size:[.55,1],pal:Bm,mix:.22,patch:[-.5,.2],floor:.55,maxSlope:.9},{kind:"cvTuftWide",dens:.17,minD:4.5,ramp:4,maxD:100,size:[.8,1.35],pal:G2,mix:.1,patch:[-.2,.5],floor:.15,maxSlope:.9},{kind:"cvBloom",dens:.15,minD:4.2,ramp:4,maxD:80,size:[.8,1.3],pal:nM,mix:0,patch:[.02,.5],floor:.02,maxSlope:.7},{kind:"cvPebble",dens:.17,minD:3.2,ramp:2.5,maxD:70,size:[.35,.95],pal:Hm,mix:.1,floor:1,align:!0,maxSlope:1.4}],[{kind:"cvTuft",dens:1.1,minD:3.3,ramp:3.4,maxD:100,size:[.5,.95],pal:V2,mix:.28,patch:[-.5,.2],floor:.5,maxSlope:.9},{kind:"cvLeaf",dens:1.8,minD:3.4,ramp:3,maxD:70,size:[.9,1.6],pal:W2,mix:0,patch:[-.3,.35],floor:.35,align:!0,maxSlope:1.2},{kind:"cvPebble",dens:.1,minD:3.2,ramp:2.5,maxD:70,size:[.35,.9],pal:Hm,mix:.12,floor:1,align:!0,maxSlope:1.4},{kind:"cvBloom",dens:.05,minD:3.2,ramp:2.5,maxD:70,size:[.7,1.1],pal:iM,mix:0,patch:[.1,.5],floor:.02,maxSlope:.7}],[{kind:"cvTuft",dens:.4,minD:3.8,ramp:4,maxD:90,size:[.35,.8],pal:X2,mix:.3,patch:[-.4,.3],floor:.3,maxSlope:.75},{kind:"cvPebble",dens:.32,minD:4.4,ramp:5,maxD:80,size:[.3,1],pal:q2,mix:.05,floor:1,align:!0,maxSlope:1.6}],[{kind:"cvTuft",dens:.42,minD:3.8,ramp:4,maxD:90,size:[.35,.9],pal:Y2,mix:.25,patch:[-.2,.5],floor:.2,maxSlope:.7},{kind:"cvPebble",dens:.8,minD:4.2,ramp:4,maxD:90,size:[.28,1],pal:Z2,mix:.35,floor:1,align:!0,maxSlope:1.6}],[{kind:"cvTuft",dens:.6,minD:3.8,ramp:4,maxD:100,size:[.5,1],pal:K2,mix:.25,patch:[-.4,.3],floor:.35,minAbove:.9,maxSlope:.8},{kind:"cvTuftWide",dens:.7,minD:7,ramp:8,maxD:100,size:[.7,1.3],pal:J2,mix:.1,floor:1,minAbove:1.2,lat:[-1e9,-14],maxSlope:.9},{kind:"cvPebble",dens:.32,minD:4.4,ramp:4,maxD:80,size:[.25,.6],pal:$2,mix:.15,floor:1,align:!0,minAbove:.12,maxSlope:1.2}],[{kind:"cvSprinkle",dens:1,minD:3.4,ramp:3,maxD:70,size:[.8,1.4],pal:km,mix:0,floor:1,align:!0,maxSlope:1.4},{kind:"cvTuft",dens:.6,minD:4.8,ramp:5,maxD:90,size:[.4,.9],pal:j2,mix:.1,patch:[-.4,.3],floor:.3,maxSlope:.8},{kind:"cvPebble",dens:.2,minD:3.4,ramp:3,maxD:70,size:[.35,.9],pal:km,mix:0,floor:1,align:!0,maxSlope:1.4}],[{kind:"cvTuft",dens:1,minD:4.8,ramp:5,maxD:90,size:[.4,.8],pal:Bm,mix:.3,floor:1,green:!0,maxSlope:.6},{kind:"cvTuft",dens:.14,minD:4.4,ramp:2,maxD:16,size:[.3,.6],pal:sM,mix:.2,floor:1,maxSlope:.6}],[{kind:"cvTuft",dens:1,minD:3.3,ramp:3.4,maxD:100,size:[.5,1],pal:Q2,mix:.3,patch:[-.5,.2],floor:.5,maxSlope:.9},{kind:"cvBloom",dens:.16,minD:4.2,ramp:4,maxD:80,size:[.7,1.1],pal:tM,mix:0,patch:[0,.5],floor:.05,maxSlope:.7},{kind:"cvPebble",dens:.22,minD:3.2,ramp:2.5,maxD:70,size:[.35,.95],pal:eM,mix:.1,floor:1,align:!0,maxSlope:1.4}]],ed=class{constructor(){this.n=0,this.cap=256,this.m=new Float32Array(this.cap*16),this.c=new Float32Array(this.cap*3)}grow(){this.cap*=2;let t=new Float32Array(this.cap*16);t.set(this.m),this.m=t;let e=new Float32Array(this.cap*3);e.set(this.c),this.c=e}push(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x){this.n===this.cap&&this.grow();let g=this.n*16,m=this.n*3,y=this.m;y[g]=t,y[g+1]=e,y[g+2]=i,y[g+3]=0,y[g+4]=s,y[g+5]=r,y[g+6]=o,y[g+7]=0,y[g+8]=a,y[g+9]=l,y[g+10]=c,y[g+11]=0,y[g+12]=h,y[g+13]=u,y[g+14]=f,y[g+15]=1,this.c[m]=d,this.c[m+1]=p,this.c[m+2]=x,this.n++}},Ia={h:0,nx:0,ny:1,nz:0};function oM(n,t,e){let i=(t-n.x0)/cn,s=(e-n.z0)/cn,r=Math.floor(i),o=Math.floor(s);r=r<0?0:r>$e-1?$e-1:r,o=o<0?0:o>$e-1?$e-1:o;let a=i-r,l=s-o,c=n.heights,h=(o+1)*yr+(r+1),u=c[h],f=c[h+1],d=c[h+yr],p=c[h+yr+1],x,g,m;(r+o&1)===0?a+l<=1?(x=u+(f-u)*a+(d-u)*l,g=f-u,m=d-u):(x=p+(d-p)*(1-a)+(f-p)*(1-l),g=p-d,m=p-f):l>=a?(x=u+(p-d)*a+(d-u)*l,g=p-d,m=d-u):(x=u+(f-u)*a+(p-f)*l,g=f-u,m=p-f);let y=g/cn,b=m/cn,_=1/Math.sqrt(y*y+1+b*b);return Ia.h=x,Ia.nx=-y*_,Ia.ny=_,Ia.nz=-b*_,Ia}var Gm=[0,0,0];function aM(n,t,e){let i=(t-n.x0)/cn,s=(e-n.z0)/cn,r=Math.floor(i),o=Math.floor(s);r=r<0?0:r>$e-1?$e-1:r,o=o<0?0:o>$e-1?$e-1:o;let a=i-r,l=s-o,c=n.colors,h=(o*Um+r)*3,u=h+Um*3;for(let f=0;f<3;f++){let d=c[h+f]+(c[h+3+f]-c[h+f])*a,p=c[u+f]+(c[u+3+f]-c[u+f])*a;Gm[f]=d+(p-d)*l}return Gm}function Xm(n,t,e){let i=new ze;i.name="cover";let s=t.track,r=me((n.cx*668265263^n.cz*374761393^1540483477)>>>0),{EW:o,EX:a}=n,l=new Map,c=n.blockers||[],h=n.nearStations||[],u;for(let d of s.bridges)d.waterY!==void 0&&(u=d.waterY);let f=new Float32Array(8);for(let d=0;d<9;d++){let p=Dt(d%3*($e/2)+1,1,yr-2),x=Dt((d/3|0)*($e/2)+1,1,yr-2);for(let g=0;g<8;g++)f[g]=Math.max(f[g],o[(x*yr+p)*8+g])}for(let d=0;d<8;d++)if(!(f[d]<.02))for(let p of rM[d]){let x=p.dens*e.density,g=1/Math.sqrt(x),m=Math.ceil(ae/g),y=p.minAbove??.3,b=p.size[0],_=p.size[1]-p.size[0],S=p.pal.length;for(let w=0;w<m;w++)for(let v=0;v<m;v++){let M=n.x0+(v+r())*g,A=n.z0+(w+r())*g;if(M>=n.x0+ae||A>=n.z0+ae)continue;let R=Math.round((M-n.x0)/cn)+1,D=(Math.round((A-n.z0)/cn)+1)*yr+R,U=D*10,I=a[U];if(I<p.minD||I>p.maxD||r()>=o[D*8+d])continue;let k=ut(p.minD,p.minD+p.ramp,I);if(p.patch&&(k*=p.floor+(1-p.floor)*ut(p.patch[0],p.patch[1],Ie(M*.045+d*17,A*.045-d*5))),r()>=k||a[U+5]>.5||a[U+9]>.2||p.lat&&(a[U+3]<p.lat[0]||a[U+3]>p.lat[1]))continue;if(I<26&&h.length){let gt=!1;for(let mt of h)if(Math.abs(s.delta(a[U+1],mt.sc))<mt.len/2+7){gt=!0;break}if(gt)continue}let X=!1;for(let gt=0;gt<c.length;gt++){let mt=c[gt],Ut=M-mt.x,St=A-mt.z;if(Ut*Ut+St*St<(mt.r+.6)*(mt.r+.6)){X=!0;break}}if(X)continue;let H=oM(n,M,A),B=a[U+8]>.03&&u!==void 0?u:Xe;if(H.h-B<y||Math.sqrt(1-H.ny*H.ny)/H.ny>p.maxSlope)continue;let Z=aM(n,M,A);if(p.green&&!(Z[1]>Z[0]*1.12&&Z[1]>Z[2]*1.4))continue;let Q=p.pal[r()*S|0],_t=.85+.3*r(),Mt=p.mix,tt=(Q[0]+(Z[0]*1.6-Q[0])*Mt)*_t,yt=(Q[1]+(Z[1]*1.6-Q[1])*Mt)*_t,kt=(Q[2]+(Z[2]*1.6-Q[2])*Mt)*_t,Ht=b+_*r(),Tt=p.align?Ht*(.8+.4*r()):Ht*(.8+.5*r()),Jt=r()*J,He=Math.cos(Jt),$t=Math.sin(Jt),be=H.h-(p.align?.015:.05),we=p.kind+((M-n.x0>ao?1:0)|(A-n.z0>ao?2:0)),ct=l.get(we);if(ct||l.set(we,ct=new ed),p.align){let gt=H.nx,mt=H.ny,Ut=H.nz,St=mt*He,ge=Ut*$t-gt*He,qt=-mt*$t,Me=1/Math.hypot(St,ge,qt),Ee=St*Me,De=ge*Me,O=qt*Me,mn=De*Ut-O*mt,Te=O*gt-Ee*Ut,Ze=Ee*mt-De*gt;ct.push(Ee*Ht,De*Ht,O*Ht,gt*Tt,mt*Tt,Ut*Tt,mn*Ht,Te*Ht,Ze*Ht,M,be,A,tt,yt,kt)}else ct.push(He*Ht,0,-$t*Ht,0,Tt,0,$t*Ht,0,He*Ht,M,be,A,tt,yt,kt)}}for(let[d,p]of l){if(!p.n)continue;let x=d.slice(0,-1),g=+d.slice(-1),m=p.n,y=new Uint32Array(m);for(let M=0;M<m;M++)y[M]=M;for(let M=m-1;M>0;M--){let A=Math.floor(r()*(M+1)),R=y[M];y[M]=y[A],y[A]=R}let b=new fi(uh(x),vs[x].cover==="grass"?nm:im,m),_=b.instanceMatrix.array,S=new Float32Array(m*3);for(let M=0;M<m;M++){let A=y[M];_.set(p.m.subarray(A*16,A*16+16),M*16),S[M*3]=p.c[A*3],S[M*3+1]=p.c[A*3+1],S[M*3+2]=p.c[A*3+2]}b.instanceMatrix.needsUpdate=!0,b.instanceColor=new ps(S,3),b.castShadow=!1,b.receiveShadow=!0,b.matrixAutoUpdate=!1,b.computeBoundingSphere(),b.userData.total=m;let w=n.x0+(g&1?ao:0),v=n.z0+(g&2?ao:0);b.userData.box=[w,v,w+ao,v+ao],b.name=x,i.add(b)}return i}function qm(n,t,e,i){for(let s of n.children){let r=s.userData.box,o=Math.max(r[0]-t,0,t-r[2]),a=Math.max(r[1]-e,0,e-r[3]),l=Math.sqrt(o*o+a*a),c=1-ut(i*.28,i,l);s.count=l>=i?0:Math.max(1,Math.floor(s.userData.total*(.12+.88*c))),s.visible=s.count>0}}var Gs=100,nd=.72,xh=48,ei=Bn(),OT=Bn(),lM=new st(9077880),Ym=new st(6972764),cM=new st(13817564),Zm=new st(6975094),hM=new st(5980978),uM=new st(7163702),Km=new st(5915184),Jm=new st(10475240),$m=new st(16054527),BT=new st(2106154),jm=new st,id=new nn({vertexColors:!0});id.onBeforeCompile=n=>{n.uniforms.uDetail={value:ih()},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aBal;
varying vec3 vTP;
varying vec3 vTN;
varying float vBal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTP = position;
vTN = normal;
vBal = aBal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D uDetail;
      varying vec3 vTP;
      varying vec3 vTN;
      varying float vBal;
      ${io}`).replace("#include <color_fragment>",`#include <color_fragment>
      // 1 = ballast stones, 2 = sleepers (wood mottling). Sampled unconditionally so the derivatives stay valid.
      vec3 aw = pow(abs(vTN), vec3(3.0));
      aw /= aw.x + aw.y + aw.z + 1e-4;
      float sc = vBal > 1.5 ? 2.5 : 2.0;
      vec4 tt = texture2D(uDetail, vTP.zy * sc) * aw.x + texture2D(uDetail, vTP.xz * sc) * aw.y + texture2D(uDetail, vTP.xy * sc) * aw.z;
      float gBal = vBal > 1.5 ? tt.w : tt.y;
      float isB = step(0.5, vBal);
      float fpx = max(length(dFdx(vTP)), length(dFdy(vTP)));
      float fBal = smoothstep(3.0, 9.0, 0.03 / max(fpx, 1e-5)) * (1.0 - step(1.5, vBal));
      diffuseColor.rgb *= 1.0 + (gBal - 0.5) * (vBal > 1.5 ? 1.1 : 1.6) * isB;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      normal = bumpN(-vViewPosition, normal, (gBal - 0.5) * 0.032 * fBal, 1.0);`)};id.customProgramCacheKey=()=>"track-ballast";function ho(n,t,e,i){n.p.push(t[0],t[1],t[2]),n.n.push(e[0],e[1],e[2]),n.c.push(i.r,i.g,i.b)}function vr(n,t,e,i,s,r,o){ho(n,t,r,o),ho(n,e,r,o),ho(n,i,r,o),ho(n,t,r,o),ho(n,i,r,o),ho(n,s,r,o)}function uo(n,t,e,i,s,r,o){vr(n,s,i,e,t,r,o)}function is(n,t,e,i,s,r,o,a,l,c=!0){let h=(f,d,p)=>[t[0]+e[0]*r*f+i[0]*o*d+s[0]*a*p,t[1]+e[1]*r*f+i[1]*o*d+s[1]*a*p,t[2]+e[2]*r*f+i[2]*o*d+s[2]*a*p],u={a:h(-1,-1,-1),bq:h(1,-1,-1),c:h(1,1,-1),d:h(-1,1,-1),e:h(-1,-1,1),f:h(1,-1,1),g:h(1,1,1),h:h(-1,1,1)};vr(n,u.d,u.h,u.g,u.c,i,l),vr(n,u.bq,u.f,u.g,u.c,e,l),vr(n,u.e,u.a,u.d,u.h,[-e[0],-e[1],-e[2]],l),vr(n,u.f,u.e,u.h,u.g,s,l),vr(n,u.a,u.bq,u.c,u.d,[-s[0],-s[1],-s[2]],l),c||vr(n,u.a,u.e,u.f,u.bq,[-i[0],-i[1],-i[2]],l)}function fM(n){switch(n){case 5:return"cane";case 6:return"none";case 2:return"snow";default:return"wood"}}function Qm(n,t){let e=t*Gs,i=e+Gs,s=new $,r=n.ds,o=n.n,a=Math.floor(e/r),l=Math.ceil(i/r),c=M=>{let A=ti(M,o);return{p:[n.px[A],n.py[A],n.pz[A]],r:[n.rx[A],n.ry[A],n.rz[A]],u:[n.ux[A],n.uy[A],n.uz[A]],t:[n.tx[A],n.ty[A],n.tz[A]]}},h=(M,A,R)=>[M.p[0]+M.r[0]*A+M.u[0]*R,M.p[1]+M.r[1]*A+M.u[1]*R,M.p[2]+M.r[2]*A+M.u[2]*R],u=[],f=c(a);for(let M=a+1;M<=l;M++){let A=c(M),R=.94+ke(M,7)*.12,C=jm.copy(lM).multiplyScalar(R),D=new st().copy(C),U=s.p.length/3,I=h(f,-2.95,-.8),k=h(f,-1.75,-.22),X=h(f,1.75,-.22),H=h(f,2.95,-.8),B=h(A,-2.95,-.8),V=h(A,-1.75,-.22),Z=h(A,1.75,-.22),Q=h(A,2.95,-.8);uo(s,k,V,Z,X,f.u,D),uo(s,I,B,V,k,[-f.r[0]+f.u[0],-f.r[1]+f.u[1],-f.r[2]+f.u[2]],Ym),uo(s,X,Z,Q,H,[f.r[0]+f.u[0],f.r[1]+f.u[1],f.r[2]+f.u[2]],Ym),u.push(U,s.p.length/3);for(let _t of[-1,1]){let Mt=_t*kp/2,tt=h(f,Mt-.045,0),yt=h(A,Mt-.045,0),kt=h(f,Mt+.045,0),Ht=h(A,Mt+.045,0);uo(s,tt,yt,Ht,kt,f.u,cM);let Tt=h(f,Mt-.045,-.17),Jt=h(A,Mt-.045,-.17),He=h(f,Mt+.045,-.17),$t=h(A,Mt+.045,-.17);uo(s,Tt,Jt,yt,tt,[-f.r[0],-f.r[1],-f.r[2]],Zm),uo(s,kt,Ht,$t,He,f.r,Zm)}f=A}let d=s.p.length/3,p=Math.ceil(e/nd),x=Math.floor((i-1e-4)/nd);for(let M=p;M<=x;M++){n.frameAt(M*nd,ei);let A=[ei.pos.x+ei.up.x*-.25,ei.pos.y+ei.up.y*-.25,ei.pos.z+ei.up.z*-.25],R=jm.copy(hM).multiplyScalar(.85+ke(M,3)*.3);is(s,A,[ei.right.x,ei.right.y,ei.right.z],[ei.up.x,ei.up.y,ei.up.z],[-ei.tan.x,-ei.tan.y,-ei.tan.z],1.3,.085,.125,new st().copy(R))}let g=s.p.length/3,m=n.zoneAt(e+Gs/2),y=fM(m),b=[];if(y!=="none"){let M=Math.ceil(e/xh),A=Math.floor((i-1e-4)/xh);for(let R=M;R<=A;R++){let C=R*xh;if(n.tunnelInfo(C)||n.bridgeInfo(C)||n.stationMask(C)>.5)continue;let U=dM(s,n,C,y,R),I=C+xh;if(y!=="cane"&&!(n.tunnelInfo(I)||n.bridgeInfo(I)||n.stationMask(I)>.5)){let k=eg(n,I,y,R+1);for(let X=0;X<U.length;X++)pM(b,U[X],k[X])}}}let _=s.build(),S=new Float32Array(s.p.length/3);for(let M=0;M<u.length;M+=2)S.fill(1,u[M],u[M+1]);S.fill(2,d,g),_.setAttribute("aBal",new ye(S,1));let w=new ze,v=new de(_,id);if(v.receiveShadow=!0,v.castShadow=!0,w.add(v),b.length){let M=new Ge;M.setAttribute("position",new ye(new Float32Array(b),3));let A=new Vo(M,new qr({color:1711396}));A.frustumCulled=!0,w.add(A)}return w.userData.segIndex=t,w.userData.mid=[n.px[ti(Math.round((e+Gs/2)/r),o)],n.pz[ti(Math.round((e+Gs/2)/r),o)]],w}var Hs=Bn();function tg(n,t,e){n.frameAt(t,Hs);let i=(ke(e,11)-.5)*.05,s=-1,r=3.9,o=Hs.pos.x+Hs.right.x*r*s,a=Hs.pos.z+Hs.right.z*r*s,l=Hs.pos.y-.66;return{px:o,py:l,pz:a,rx:Hs.right.x,rz:Hs.right.z,lean:i}}function eg(n,t,e,i){let s=tg(n,t,i),r=7,o=.85,a=s.py+r-.5;return[[s.px+s.rx*o,a,s.pz+s.rz*o],[s.px-s.rx*o,a,s.pz-s.rz*o],[s.px,s.py+r+.05,s.pz]]}function dM(n,t,e,i,s){let r=tg(t,e,s),o=7,a=[0,1,0],l=[r.rx,0,r.rz],c=[-r.rz,0,r.rx],h=Math.hypot(l[0],l[2]);if(l[0]/=h,l[2]/=h,c[0]/=h,c[2]/=h,i==="cane"){for(let p=0;p<14;p++){let x=r.py+p/14*o,g=r.py+(p+1)/14*o,m=p%2?new st(16726876):new st(16774902);is(n,[r.px,(x+g)/2,r.pz],l,a,c,.13,(g-x)/2,.13,m)}return is(n,[r.px,r.py+o+.25,r.pz],l,a,c,.28,.28,.28,new st(16769126)),[]}is(n,[r.px,r.py+o/2,r.pz],l,a,c,.1,o/2,.1,uM);let u=r.py+o-.5;is(n,[r.px,u,r.pz],l,a,c,.95,.045,.045,Km),is(n,[r.px,u-.7,r.pz],l,a,c,.6,.04,.04,Km);let f=[];for(let d of[-1,1])is(n,[r.px+l[0]*.85*d,u+.1,r.pz+l[2]*.85*d],l,a,c,.04,.07,.04,Jm);return is(n,[r.px,r.py+o+.05,r.pz],l,a,c,.04,.07,.04,Jm),i==="snow"&&(is(n,[r.px,u+.06,r.pz],l,a,c,.97,.03,.065,$m),is(n,[r.px,r.py+o+.12,r.pz],l,a,c,.1,.05,.1,$m)),eg(t,e,i,s)}function pM(n,t,e){let s=t[0],r=t[1],o=t[2];for(let a=1;a<=6;a++){let l=a/6,c=Qt(t[0],e[0],l),h=Qt(t[2],e[2],l),u=Qt(t[1],e[1],l)-.9*4*l*(1-l);n.push(s,r,o,c,u,h),s=c,r=u,o=h}}var N=Bn(),ng=Bn(),ni=(n,t,e,i)=>[[n,i],[t,i],[t,e],[n,e]],ig=n=>new st(n),Pi=new st;function Kt(n,t,e,i=0){return[n.pos.x+n.right.x*t+n.up.x*e+n.tan.x*i,n.pos.y+n.right.y*t+n.up.y*e+n.tan.y*i,n.pos.z+n.right.z*t+n.up.z*e+n.tan.z*i]}function Vn(n,t,e,i,s,r,o,a=!1){let l=Math.max(1,Math.ceil((i-e)/s)),c=null,h=r.length;for(let u=0;u<=l;u++){let f=e+(i-e)*u/l;t.frameAt(f,N);let d=r.map(([y,b])=>Kt(N,y,b)),p=0,x=0,g=0;for(let y of d)p+=y[0],x+=y[1],g+=y[2];let m={ring:d,c:[p/h,x/h,g/h]};if(c)for(let y=0;y<h;y++){let b=(y+1)%h,_=o(u,y);if(_==null)continue;let S=_.isColor?_:Pi.set(_),w=c.ring[y],v=c.ring[b],M=d[b],A=d[y],R=[v[0]-w[0],v[1]-w[1],v[2]-w[2]],C=[A[0]-w[0],A[1]-w[1],A[2]-w[2]],D=R[1]*C[2]-R[2]*C[1],U=R[2]*C[0]-R[0]*C[2],I=R[0]*C[1]-R[1]*C[0],k=Math.hypot(D,U,I)||1;D/=k,U/=k,I/=k;let X=(w[0]+v[0]+M[0]+A[0])/4-c.c[0],H=(w[1]+v[1]+M[1]+A[1])/4-c.c[1],B=(w[2]+v[2]+M[2]+A[2])/4-c.c[2],Z=D*X+U*H+I*B>0===a,Q=Z?[w,A,M,w,M,v]:[w,v,M,w,M,A],_t=Z?-1:1;for(let Mt of Q)n.p.push(Mt[0],Mt[1],Mt[2]),n.n.push(D*_t,U*_t,I*_t),n.c.push(S.r,S.g,S.b)}c=m}}function Si(n,t,e=!0){let i=new de(n.build(),t);return i.castShadow=e,i.receiveShadow=!0,i}function mM(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=9268296,l=8018748,c=4929062,h=6966066;Vn(i,n,r,o,1.5,ni(-3.1,3.1,-1.4,-.8),(p,x)=>x===0?p%2?a:l:c);for(let p of[-1,1]){let x=p>0?2.9:-3.05,g=p>0?3.05:-2.9;Vn(i,n,r,o,6,ni(x,g,.82,.95),()=>h),Vn(i,n,r,o,6,ni(x,g,.3,.42),()=>h)}for(let p=r+1;p<o;p+=3){n.frameAt(p,N);for(let x of[-1,1])i.boxO(Kt(N,x*2.98,.1),N.right,N.up,N.tan,.09,.95,.09,h)}let f=Math.max(2,Math.round((o-r)/9));for(let p=0;p<=f;p++){let x=r+(o-r)*p/f;n.frameAt(x,N);let g=[];for(let m of[-2.5,-.85,.85,2.5]){let y=Kt(N,m,-1.5),b=Math.sign(m)*(Math.abs(m)>1?1.3:.15),_=y[0]+N.right.x*b,S=y[2]+N.right.z*b,w=t.height(_,S)-.3;g.push({top:y,foot:[_,w,S]}),i.beam(y,[_,w,S],.52,.52,h,N.tan),i.boxO([_,w+.15,S],N.right,N.up,N.tan,.55,.25,.55,9077880)}i.boxO(Kt(N,0,-1.78),N.right,N.up,N.tan,3,.3,.38,c);for(let m of[.35,.7]){let y=g.map(_=>[Qt(_.top[0],_.foot[0],m),Qt(_.top[1],_.foot[1],m),Qt(_.top[2],_.foot[2],m)]);for(let _=0;_<3;_++)i.beam(y[_],y[_+1],.3,.3,c,N.tan);if(m-.35>=0||m===.35){let _=g.map(S=>[Qt(S.top[0],S.foot[0],m-.35),Qt(S.top[1],S.foot[1],m-.35),Qt(S.top[2],S.foot[2],m-.35)]);for(let S=0;S<3;S++)i.beam(_[S],y[S+1],.22,.22,c,N.tan),i.beam(_[S+1],y[S],.22,.22,c,N.tan)}}if(p<f){n.frameAt(r+(o-r)*(p+1)/f,ng);for(let m of[-2.5,2.5]){let y=Kt(N,m,-1.5),b=Kt(ng,m,-1.5),_=[Qt(g[0].top[0],g[0].foot[0],.6),0,0],S=t.height(y[0],y[2]),w=[y[0],Qt(y[1],S,.55),y[2]],v=t.height(b[0],b[2]),M=[b[0],Qt(b[1],v,.55),b[2]];i.beam(y,M,.3,.3,c),i.beam(b,w,.3,.3,c)}}}for(let p of[r+8,o-8]){n.frameAt(p,N);for(let x of[-1,1])i.boxO(Kt(N,x*3,1.4),N.right,N.up,N.tan,.05,.6,.05,h),s.boxO(Kt(N,x*3,2.15),N.right,N.up,N.tan,.16,.2,.16,16767370)}let d=new ze;return d.add(Si(i,En.lit),Si(s,En.glow,!1)),d}function gM(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=2978705,l=2052200,c=4869976,h=15134194,u=8.4;Vn(i,n,r,o,3,ni(-3.5,3.5,-2,-.8),(y,b)=>b===0?c:l);let f=o-r,d=Math.round(f/8),p=f/d,x=[];for(let y=0;y<=d;y++)n.frameAt(r+y*p,N),x.push({lo:[Kt(N,-3.6,-.6),Kt(N,3.6,-.6)],hi:[Kt(N,-3.6,u),Kt(N,3.6,u)],fr:{right:N.right.clone(),up:N.up.clone(),tan:N.tan.clone()},mid:Kt(N,0,u)});for(let y=0;y<=d;y++){let b=x[y];for(let _=0;_<2;_++)if(i.beam(b.lo[_],b.hi[_],.5,.5,a),y<d){let S=x[y+1];i.beam(b.lo[_],S.lo[_],.62,.62,l),i.beam(b.hi[_],S.hi[_],.7,.7,a),y%2===0?i.beam(b.lo[_],S.hi[_],.34,.34,a):i.beam(b.hi[_],S.lo[_],.34,.34,a),s.boxO([(b.hi[_][0]+S.hi[_][0])/2,(b.hi[_][1]+S.hi[_][1])/2+.4,(b.hi[_][2]+S.hi[_][2])/2],b.fr.right,b.fr.up,b.fr.tan,.06,.04,p*.38,h)}if(i.beam(b.hi[0],b.hi[1],.4,.4,l),y%4===0){let _=b.hi,S=[b.lo[0][0],b.lo[0][1]+5.2,b.lo[0][2]],w=[b.lo[1][0],b.lo[1][1]+5.2,b.lo[1][2]];i.beam(S,_[1],.26,.26,a),i.beam(w,_[0],.26,.26,a)}i.beam(b.lo[0],b.lo[1],.4,.5,l)}let g=64;for(let y=r+40;y<o-30;y+=g){n.frameAt(y,N);let b=[];for(let v of[-1,1])for(let M of[-1,1]){let A=Kt(N,v*3.2,-2,M*2.2),R=A[0]+N.right.x*v*5.6+N.tan.x*M*4.2,C=A[2]+N.right.z*v*5.6+N.tan.z*M*4.2,D=t.height(R,C)-.4;b.push({top:A,foot:[R,D,C]}),i.beam(A,[R,D,C],1,1,l),i.boxO([R,D+.4,C],N.right,N.up,N.tan,1.5,.5,1.5,8224905)}let _=Math.max(3,Math.round((b[0].top[1]-b[0].foot[1])/11)),S=(v,M)=>[Qt(b[v].top[0],b[v].foot[0],M),Qt(b[v].top[1],b[v].foot[1],M),Qt(b[v].top[2],b[v].foot[2],M)],w=[[0,1],[1,3],[3,2],[2,0]];for(let v=1;v<=_;v++){let M=(v-1)/_,A=v/_;for(let[R,C]of w)i.beam(S(R,A),S(C,A),.45,.45,a),i.beam(S(R,M),S(C,A),.3,.3,a),i.beam(S(C,M),S(R,A),.3,.3,a)}}for(let y of[r+.5,o-.5]){n.frameAt(y,N);for(let b of[-1,1])s.boxO(Kt(N,b*3.6,u+.9),N.right,N.up,N.tan,.2,.3,.2,16734794)}let m=new ze;return m.add(Si(i,En.lit),Si(s,En.glow,!1)),m}function xM(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=11838861,l=9207660,c=13483942;Vn(i,n,r,o,4,ni(-3.5,3.5,-2.5,-.8),(x,g)=>g===0?8090988:a);for(let x of[-1,1]){let g=x>0?3:-3.5,m=x>0?3.5:-3;Vn(i,n,r,o,4,ni(g,m,-.8,1.05),(y,b)=>b===0?c:y%2?a:11115138),Vn(i,n,r,o,4,ni(g-.1*x,m+.1*x,1.05,1.22),()=>c)}let h=Math.max(2,Math.round((o-r)/17)),u=(o-r)/h,f=(u-3.4)/2,d=new ee;for(let x=0;x<h;x++){let g=r+(x+.5)*u;n.frameAt(g,N);let m=1e9;for(let C of[-u/2,0,u/2])for(let D of[-3,0,3]){let U=Kt(N,D,0,C);m=Math.min(m,t.height(U[0],U[2]))}let y=m-1.2-N.pos.y,b=Xe-N.pos.y,_=-2.1,S=Math.min(b+.4,_-1.3);S=Math.max(S,y+.5);let w=Math.max(.9,_-S),v=[];v.push(new pt(-u/2,y),new pt(-u/2,-1),new pt(u/2,-1),new pt(u/2,y),new pt(f,y),new pt(f,S));for(let C=1;C<14;C++){let D=C/14*Math.PI;v.push(new pt(f*Math.cos(D),S+w*Math.sin(D)))}v.push(new pt(-f,S),new pt(-f,y));let M=new gs(v),A=new Ls(M,{depth:6.6,bevelEnabled:!1,curveSegments:1});d.makeBasis(N.tan,N.up,N.right);let R=Kt(N,-3.3,0);d.setPosition(R[0],R[1],R[2]),i.add(A,d,(C,D)=>{let U=Math.floor(C.y*1.15),I=.92+ke(U*7+x*13,Math.floor((C.x+C.z)*.5))*.16;return Pi.set(D.y>.5?10129280:l).multiplyScalar(I),Pi}),A.dispose()}for(let x=r+16;x<o;x+=34){n.frameAt(x,N);for(let g of[-1,1])i.boxO(Kt(N,g*3.25,1.9),N.right,N.up,N.tan,.07,.7,.07,3814446),s.boxO(Kt(N,g*3.25,2.75),N.right,N.up,N.tan,.17,.22,.17,16766090)}let p=new ze;return p.add(Si(i,En.litDouble),Si(s,En.glow,!1)),p}function yM(n,t,e){let i=new $,s=new $,{s0:r,s1:o}=e,a=6975366,l=5001320;Vn(i,n,r,o,4,ni(-3.7,3.7,-2.4,-.8),(h,u)=>u===0?4869728:u===2?2895420:a);for(let h of[-1,1]){let u=h>0?3.2:-3.7,f=h>0?3.7:-3.2;Vn(i,n,r,o,4,ni(u,f,-.8,.95),(x,g)=>g===0?9212588:a);let d=h>0?3.62:-3.7,p=h>0?3.7:-3.62;Vn(s,n,r,o,8,ni(d,p,.35,.5),(x,g)=>x%2?h>0?4387583:16732120:h>0?2804192:14170808)}for(let h=r+14;h<o-8;h+=28){n.frameAt(h,N);let u=Kt(N,0,-2.4),f=t.height(u[0],u[2])-.5;i.boxO([u[0],(u[1]+f)/2-.35,u[2]],N.right,N.up,N.tan,1,(u[1]-f)/2-.35,1,l),i.boxO(Kt(N,0,-2.9),N.right,N.up,N.tan,3.4,.5,1.5,a),s.boxO(Kt(N,0,-3.42),N.right,N.up,N.tan,3.2,.04,1.4,6990079)}for(let h=r+20;h<o;h+=56){n.frameAt(h,N);for(let u of[-1,1])i.boxO(Kt(N,u*3.45,2.4),N.right,N.up,N.tan,.06,2,.06,2763832),s.boxO(Kt(N,u*3.1,4.45),N.right,N.up,N.tan,.5,.06,.12,16773320)}let c=new ze;return c.add(Si(i,En.litDouble),Si(s,En.glowDouble,!1)),c}var qe={a:2.95,wall:3.2,rise:3.7,floor:-1.4};function vM(){let n=[[-qe.a,qe.floor]],t=14;for(let e=0;e<=t;e++){let i=Math.PI*(1-e/t);n.push([qe.a*Math.cos(i),qe.wall+qe.rise*Math.sin(i)])}return n.push([qe.a,qe.floor]),n}function _M(n){switch(n){case"ice":return{wall:[11132146,13233403,9423848],lamp:12579839,face:13626103,rib:15399167};case"candy":return{wall:[16751304,16773366],lamp:16765162,face:16756948,rib:16777215};default:return{wall:[6115656,7036499,5260864],lamp:16767120,face:8022618,rib:9075304}}}function bM(n,t,e){let i=new $,s=new $,r=_M(e.style),o=e.s0+4,a=e.s1-4,l=vM(),c=r.wall.map(ig),h=a+4-(o-4),u=Math.max(1,Math.ceil(h/2.5)),f=m=>{let y=((m-(o+6))%13+13)%13,b=Math.min(y,13-y);return .5+.5*Math.cos(Math.PI*b/6.5)},d=(m,y)=>{let b=o-4+h*m/u,_=f(b),S=1-ut(0,16,Math.min(b-e.s0,e.s1-b)),w=.82+.18*Math.sin(Math.PI*y/(l.length-1));return(.5+.38*_+.45*S)*w};Vn(s,n,o-4,a+4,2.5,l,(m,y)=>{if(y===l.length-1)return null;let b;if(e.style==="candy")b=c[(m+(y>>1))%2];else{let S=ke(m*3+1,y*5+2);b=m%5===0?ig(r.rib):c[S*c.length|0],Pi.copy(b).multiplyScalar(.92+S*.16),b=Pi}return new st().copy(b).multiplyScalar(d(m,y))},!0),Vn(s,n,o-4,a+4,5,ni(-qe.a,qe.a,-2,-.85),(m,y)=>y===0?4012598:2762789);for(let m=o+6;m<a;m+=13){n.frameAt(m,N);for(let y of[-1,1])s.boxO(Kt(N,y*(qe.a-.08),2.7),N.right,N.up,N.tan,.06,.28,.14,r.lamp);if(e.style==="ice")for(let y of[-.8,.8])s.boxO(Kt(N,y,qe.wall+qe.rise-.1),N.right,N.up,N.tan,.04,.05,1.2,10348287);e.style==="candy"&&s.boxO(Kt(N,0,qe.wall+qe.rise-.08),N.right,N.up,N.tan,.9,.04,.3,p(m))}function p(m){return ke(Math.floor(m),3)<.5?16769658:10416383}let x=new ee;for(let m of["in","out"]){let y=m==="in"?e.s0-.4:e.s1+.4;n.frameAt(y,N);let b=8.2,_=13.5,S=4.5,w=new gs([new pt(-b,-3),new pt(b,-3),new pt(b,_),new pt(-b,_)]),v=new rr;v.moveTo(-(qe.a+.12),-3),v.lineTo(-(qe.a+.12),qe.wall);for(let D=1;D<24;D++){let U=Math.PI*(1-D/24);v.lineTo((qe.a+.12)*Math.cos(U),qe.wall+(qe.rise+.1)*Math.sin(U))}v.lineTo(qe.a+.12,qe.wall),v.lineTo(qe.a+.12,-3),v.lineTo(-(qe.a+.12),-3),w.holes.push(v);let M=new Ls(w,{depth:S,bevelEnabled:!1,curveSegments:1});x.makeBasis(N.right,N.up,N.right.clone().cross(N.up));let A=m==="in"?S:0;x.setPosition(N.pos.x+N.tan.x*A,N.pos.y+N.tan.y*A,N.pos.z+N.tan.z*A),i.add(M,x,(D,U)=>{let I=ke(Math.floor(D.y*1.4),Math.floor((D.x+D.z)*.9));if(e.style==="candy"){let k=Math.floor((D.y-N.pos.y)/1.5);return Pi.set(k%2?16773880:16748480),Pi}return Pi.set(r.face).multiplyScalar(.84+I*.3),Pi}),M.dispose();let R=22;for(let D=0;D<R;D++){let U=Math.PI*(1-(D+.5)/R),I=(qe.a+.6)*Math.cos(U),k=qe.wall+(qe.rise+.6)*Math.sin(U),X=-Math.sin(U),H=Math.cos(U),V=Kt(N,I,k,(m==="in"?-.15:.15)+(m==="in"?1:-1)*0),Z=[N.right.x*X+N.up.x*H,N.right.y*X+N.up.y*H,N.right.z*X+N.up.z*H],Q=[N.right.x*Math.cos(U)+N.up.x*Math.sin(U),N.right.y*Math.cos(U)+N.up.y*Math.sin(U),N.right.z*Math.cos(U)+N.up.z*Math.sin(U)],_t=e.style==="candy"?D%2?16777215:16736168:e.style==="ice"?D%2?15924223:12576503:D%2?10127990:8746339;i.boxO(V,Z,Q,N.tan,.36,.5+D%2*.08,.9,_t)}let C=ke(Math.floor(y),9);if(e.style==="ice")for(let D=0;D<16;D++){let U=Math.PI*(.06+.88*(D/15)),I=(qe.a+.18)*Math.cos(U),k=qe.wall+(qe.rise+.1)*Math.sin(U),X=.8+ke(D,Math.floor(y))*1.8,H=Kt(N,I,k-X/2,m==="in"?.6:-.6),B=new ee().makeBasis(N.right,N.up,N.right.clone().cross(N.up));B.setPosition(H[0],H[1],H[2]);let V=new ve(.16,X,5);V.rotateX(Math.PI),i.add(V,B,14939903),V.dispose()}else if(e.style==="candy")for(let D of[-1,1]){let U=Kt(N,D*(qe.a+1.8),0,m==="in"?-.8:.8),I=new _e(.4,.4,7.2,10),k=new ee().makeTranslation(U[0],U[1]+3.6,U[2]);i.add(I,k,H=>Math.floor((H.y-U[1]+Math.atan2(H.x-U[0],H.z-U[2])*.9)*1.2)%2===0?16777215:16726904),I.dispose();let X=new Je(.8,1);i.add(X,new ee().makeTranslation(U[0],U[1]+7.5,U[2]),D>0?16765514:7266559),X.dispose()}else for(let D=0;D<5;D++){let U=(ke(D,5)-.5)*14,I=Kt(N,U,11+ke(D,7)*2,m==="in"?1.2:-1.2),k=new Je(.9+ke(D,11)*1.1,0);i.add(k,new ee().makeTranslation(I[0],I[1],I[2]).multiply(new ee().makeScale(1.4,.8,1)),6970962),k.dispose()}}let g=new ze;return g.add(Si(i,En.litDouble),Si(s,En.glowDouble,!1)),g}function MM(n,t,e){let i=document.createElement("canvas");i.width=1024,i.height=256;let s=i.getContext("2d");s.fillStyle="#1b2430",s.fillRect(0,0,1024,256),s.fillStyle=e,s.fillRect(0,0,1024,26),s.fillRect(0,230,1024,26),s.strokeStyle="#f6efe0",s.lineWidth=8,s.strokeRect(22,40,980,176),s.fillStyle="#f6efe0",s.textAlign="center",s.textBaseline="middle",s.font='800 96px "Trebuchet MS", "Segoe UI", sans-serif',s.fillText(n.toUpperCase(),512,112),s.font='500 38px "Trebuchet MS", "Segoe UI", sans-serif',s.fillStyle=e,s.fillText(t,512,183);let r=new sr(i);return r.colorSpace=Rn,r.anisotropy=16,r}function SM(n,t,e,i){let s=new $,r=new $,o=vn[e.zone],a=Pi.set(o.accent).getHex(),l="#"+Pi.getHexString(),c=e.sc-56,h=e.sc+56,u=[12083262,11097914],f=13221286,d=15909424,p=8017464,x=8093842;Vn(s,n,c,h,4,ni(2.05,7.2,-1.8,1.1),(v,M)=>M===0?v%2?13616301:12826527:M===3?u[v%2]:9208952),Vn(s,n,c,h,4,ni(2.05,2.55,1.1,1.13),()=>d);for(let[v,M]of[[c,-1],[h,1]]){n.frameAt(v,N);let A=Kt(N,2.05,1.1),R=Kt(N,7.2,1.1),C=Kt(N,2.05,-1,M*5),D=Kt(N,7.2,-1,M*5);s.quad(A,R,D,C,12826527)}let g=e.sc-30,m=e.sc+30;Vn(s,n,g-1,m+1,3,ni(1.4,7.9,5.35,5.65),(v,M)=>M===0?5922928:M===1||M===3?a:15721932),Vn(s,n,g-1,m+1,6,ni(1.4,7.9,5.65,5.75),()=>15327692);for(let v=g;v<=m+.1;v+=7.5)n.frameAt(v,N),s.boxO(Kt(N,6.9,3.2),N.right,N.up,N.tan,.14,2.15,.14,x),s.boxO(Kt(N,6.9,5.2),N.right,N.up,N.tan,.3,.14,.3,a);for(let v=g+4;v<=m;v+=15){n.frameAt(v,N),s.boxO(Kt(N,6.5,1.55,0),N.right,N.up,N.tan,.3,.05,1,p),s.boxO(Kt(N,6.78,1.95,0),N.right,N.up,N.tan,.05,.3,1,p);for(let M of[-.85,.85])s.boxO(Kt(N,6.5,1.3,M),N.right,N.up,N.tan,.28,.2,.05,x)}for(let v=c+7;v<=h-4;v+=15)n.frameAt(v,N),s.boxO(Kt(N,2.9,3.1),N.right,N.up,N.tan,.06,2,.06,x),r.boxO(Kt(N,2.9,5.25),N.right,N.up,N.tan,.2,.22,.2,16773312),s.boxO(Kt(N,2.9,5.5),N.right,N.up,N.tan,.3,.05,.3,x);Vn(s,n,c,h,4,ni(7.05,7.2,1.1,2),(v,M)=>v%2?p:9201220),n.frameAt(e.sc-14,N);let y=Kt(N,12.8,2.6);s.boxO(y,N.right,N.up,N.tan,4,3.8,9,{side:15720640,top:15720640},!0),s.boxO(Kt(N,12.8,6.65),N.right,N.up,N.tan,4.8,.3,9.8,a);{let v=[N.right.x,N.right.y,N.right.z],M=[N.up.x,N.up.y,N.up.z],A=[N.tan.x,N.tan.y,N.tan.z],R=(B,V,Z)=>[y[0]+v[0]*B+M[0]*V+A[0]*Z,y[1]+v[1]*B+M[1]*V+A[1]*Z,y[2]+v[2]*B+M[2]*V+A[2]*Z],C=Pi.set(a).clone().multiplyScalar(.8).getHex(),D=R(-4.7,4.4,-9.8),U=R(4.7,4.4,-9.8),I=R(0,6.6,-9.8),k=R(-4.7,4.4,9.8),X=R(4.7,4.4,9.8),H=R(0,6.6,9.8);s.quad(D,k,H,I,C),s.quad(X,U,I,H,C),s.quad(k,D,U,X,3816776),s.tri(D,I,U,15720640),s.tri(k,X,H,15720640)}for(let v of[-6,-2.5,2,5.4])r.boxO(Kt(N,10.78,2.9,v),N.right,N.up,N.tan,.04,.55,.6,16769696),s.boxO(Kt(N,10.76,2.9,v),N.right,N.up,N.tan,.03,.7,.75,p);s.boxO(Kt(N,10.78,1.7,.2),N.right,N.up,N.tan,.05,1.05,.6,p);let b=v=>ke(Math.floor(e.sc)+v*17,41);for(let v=0;v<6;v++){n.frameAt(e.sc+8+v*3.6,N);let M=5.2+b(v)*1.2;v%2?s.boxO(Kt(N,M,1.1+.4),N.right,N.up,N.tan,.4,.4,.4,[11106367,12618570][v%3%2]):s.add(new _e(.34,.34,.8,8),new ee().makeTranslation(...Kt(N,M,1.5)),8014380)}n.frameAt(e.sc,N),s.boxO(Kt(N,3.3,3.4),N.right,N.up,N.tan,.08,2.3,.08,x),r.boxO(Kt(N,3.3,5.8),N.right,N.up,N.tan,.42,.42,.06,16775136),s.boxO(Kt(N,3.3,5.8,0),N.right,N.up,N.tan,.03,.34,.07,x),n.frameAt(e.stopS+3,N),s.boxO(Kt(N,2.55,2),N.right,N.up,N.tan,.07,1.6,.07,15658734),s.boxO(Kt(N,2.55,3.4),N.right,N.up,N.tan,.42,.32,.05,14168876),r.boxO(Kt(N,2.55,3.4),N.right,N.up,N.tan,.3,.2,.06,16773360),n.frameAt(e.stopS,N),r.boxO(Kt(N,2.3,1.14),N.right,N.up,N.tan,.2,.005,.3,16777215);let _=new ze;_.add(Si(s,En.litDouble),Si(r,En.glowDouble,!1));let S=MM(e.name,o.sub||"",l);i.textures.push(S);let w=new Cn({map:S,side:On});i.materials.push(w);for(let v of[e.sc-44,e.sc+6,e.sc+44]){n.frameAt(v,N);let M=new de(new $n(4.4,1.1),w),A=Kt(N,6.3,4.1);M.position.set(A[0],A[1],A[2]);let R=new ee().makeBasis(N.tan.clone().negate(),N.up,N.right.clone().negate());M.quaternion.setFromRotationMatrix(R),_.add(M);let C=new $;C.boxO(Kt(N,6.55,2.5),N.right,N.up,N.tan,.06,1.4,.06,x),_.add(Si(C,En.lit))}return _}var yh=class{constructor(t,e,i){this.root=new ze,this.root.name="features",t.add(this.root),this.track=e,this.field=i,this.entries=[];let s=(r,o,a,l)=>{let c=(a+l)/2,h=Math.round(e.wrap(c)/e.ds)%e.n;this.entries.push({kind:r,ref:o,s0:a,s1:l,sc:c,cx:e.px[h],cz:e.pz[h],half:(l-a)/2,group:null,owned:{textures:[],materials:[]}})};e.bridges.forEach(r=>s("bridge",r,r.s0-30,r.s1+30)),e.tunnels.forEach(r=>s("tunnel",r,r.s0-12,r.s1+12)),e.stations.forEach(r=>s("station",r,r.s0-10,r.s1+10))}build(t){let e=this.track,i=this.field;if(t.kind==="bridge"){let s=t.ref.style;t.group=s==="wood"?mM(e,i,t.ref):s==="steel"?gM(e,i,t.ref):s==="stone"?xM(e,i,t.ref):yM(e,i,t.ref)}else t.kind==="tunnel"?t.group=bM(e,i,t.ref):t.group=SM(e,i,t.ref,t.owned);t.group.name=t.kind+" "+(t.ref.id||t.ref.name),this.root.add(t.group)}drop(t){this.root.remove(t.group),t.group.traverse(e=>e.geometry&&e.geometry.dispose());for(let e of t.owned.textures)e.dispose();for(let e of t.owned.materials)e.dispose();t.owned={textures:[],materials:[]},t.group=null}update(t,e=4){let i=e>1e8,s=0;for(let r of this.entries){let o=Math.hypot(r.cx-t.x,r.cz-t.z);r.group?o>r.half+1500&&this.drop(r):o<r.half+900&&(i||s===0&&e>.5)&&(this.build(r),s++)}}};var vh=class{constructor(t,e,i,s){this.scene=t,this.track=e,this.field=i,this.q=s,this.root=new ze,this.root.name="world",t.add(this.root),this.chunks=new Map,this.segments=new Map,this.waterMat=Zp(),this.frame=0,this.segCount=Math.ceil(e.L/Gs),this.segMid=[];for(let r=0;r<this.segCount;r++){let o=Math.min(e.n-1,Math.round((r+.5)*Gs/e.ds));this.segMid.push([e.px[o],e.pz[o]])}this.features=new yh(this.root,e,i),this.stats={chunks:0,segments:0,built:0}}setQuality(t){this.q=t,Hf.uFade.value.set(t.cover*.6,t.cover);for(let e of this.chunks.values())this.dropCover(e)}dropCover(t){if(t.cover){t.root.remove(t.cover);for(let e of t.cover.children)e.dispose();t.cover=null}}chunkDist(t,e){let i=t.cx*ae,s=t.cz*ae,r=Math.max(i-e.x,0,e.x-(i+ae)),o=Math.max(s-e.z,0,e.z-(s+ae));return Math.sqrt(r*r+o*o)}buildNearCover(t){let e=this.q.cover;if(!e)return!1;let i=null,s=1/0;for(let r of this.chunks.values()){if(r.cover)continue;let o=this.chunkDist(r,t);o<e&&o<s&&(s=o,i=r)}return i?(i.cover=Xm(i.data,this.field,this.q),i.root.add(i.cover),!0):!1}makeChunk(t,e){let i=Kp(this.field,t,e),s=new ze;s.name=`chunk ${t},${e}`;let r=new de(i.geometry,ah);r.receiveShadow=!0,r.castShadow=!0,r.matrixAutoUpdate=!1,s.add(r);let o=[],a=[];i.minH<Xe-.05&&a.push(Xe);let l=i.x0+ae/2,c=i.z0+ae/2;for(let f of this.track.bridges){if(f.waterY===void 0)continue;let d=Math.round(f.sc/this.track.ds)%this.track.n,p=this.track.px[d]-l,x=this.track.pz[d]-c;p*p+x*x<520*520&&i.minH<f.waterY-.05&&a.push(f.waterY)}for(let f of a){let d=$p(i,f);if(d){let p=new de(d,this.waterMat);p.matrixAutoUpdate=!1,p.renderOrder=5,s.add(p),o.push(p)}}let h=Nm(i,this.field,this.q);s.add(h),this.root.add(s);let u={cx:t,cz:e,root:s,mesh:r,props:h,waters:o,data:i,cover:null,center:new L(l,(i.minH+i.maxH)/2,c)};return this.chunks.set(t+","+e,u),this.stats.built++,u}disposeChunk(t){this.dropCover(t),this.root.remove(t.root),t.mesh.geometry.dispose();for(let e of t.waters)e.geometry.dispose();for(let e of t.props.children)e.dispose()}prime(t,e=2){let i=Math.floor(t.x/ae),s=Math.floor(t.z/ae);for(let r=-e;r<=e;r++)for(let o=-e;o<=e;o++){if(o*o+r*r>e*e+1)continue;let a=i+o+","+(s+r);this.chunks.has(a)||this.makeChunk(i+o,s+r)}for(this.updateSegments(t,99,1e9),this.features.update(t,1e9);this.buildNearCover(t););}updateSegments(t,e=1,i=0){let s=this.q.viewChunks*ae+120,r=s*s,o=0;for(let a=0;a<this.segCount;a++){let[l,c]=this.segMid[a],h=l-t.x,u=c-t.z,f=h*h+u*u<r,d=this.segments.get(a);if(f&&!d&&o<e){let p=Qm(this.track,a);this.root.add(p),this.segments.set(a,p),o++}else!f&&d&&h*h+u*u>(s+150)*(s+150)&&(this.root.remove(d),d.traverse(p=>p.geometry&&p.geometry.dispose()),this.segments.delete(a))}}update(t,e=6){this.frame++;let i=this.q.viewChunks,s=Math.floor(t.x/ae),r=Math.floor(t.z/ae),o=performance.now(),a=null,l=1/0,c=Math.ceil(i),h=[];for(let u=-c;u<=c;u++)for(let f=-c;f<=c;f++){let d=f*f+u*u;if(d>i*i)continue;let p=s+f+","+(r+u);this.chunks.has(p)||h.push([d,s+f,r+u])}if(h.length){h.sort((f,d)=>f[0]-d[0]);let u=0;for(let[,f,d]of h)if(this.makeChunk(f,d),u++,u>=2||performance.now()-o>e)break}if(this.frame%15===0)for(let[u,f]of this.chunks){let d=f.cx-s,p=f.cz-r;d*d+p*p>(i+1.6)*(i+1.6)&&(this.disposeChunk(f),this.chunks.delete(u))}if(performance.now()-o<e&&this.updateSegments(t,1),performance.now()-o<e*.75&&this.buildNearCover(t),this.features.update(t,e-(performance.now()-o)),this.frame%4===0)for(let u of this.chunks.values()){let f=u.center.x-t.x,d=u.center.z-t.z,p=Math.sqrt(f*f+d*d);Fm(u.props,p,this.q),u.cover&&(this.chunkDist(u,t)>this.q.cover+50?this.dropCover(u):qm(u.cover,t.x,t.z,this.q.cover)),u.root.visible=p<(i+.8)*ae}this.stats.chunks=this.chunks.size,this.stats.segments=this.segments.size}updateEnvironment(t,e,i){gr.uTime.value=t,gr.uLamp.value=e.lamp;let s=this.waterMat.uniforms;s.uTime.value=t,s.uHorizon.value.copy(e.horizon),s.uZenith.value.copy(e.skyTop),s.uSunDir.value.copy(i),s.uSunColor.value.copy(e.sunColor);let r=Math.min(1,e.hemi*.55+e.sun*.12);s.uShallow.value.setRGB(.05*r+.01,.44*r+.02,.47*r+.035),s.uDeep.value.setRGB(.006*r+.004,.1*r+.01,.24*r+.025)}};var W=1.2;var _r=.55,ft={wood:9136711,woodDark:6243376,woodLight:11569756,cream:15787208,ceiling:15985362,brass:13214282,steel:3817031,steelLight:8159885,rubber:2369068,floor:7163960,carpet:9251893,glassDark:1911352,gold:14727242,white:16184298,black:1776672,red:12728882,copper:12085306};function bh(n,t,e,i){let s=n-t*2,r=Math.max(1,Math.floor(s/i)),a=-(r*i)/2,l=[];for(let c=0;c<r;c++){let h=a+(c+.5)*i;l.push({a:h-e/2,b:h+e/2,c:h})}return l}function _h(n,t,e,i,s,r,o,a,l){if(r-s<.001)return;let c=t*1.38,h=t*1.5,u=Math.min(c,h),f=Math.max(c,h),d={top:l,bottom:l,nz:l,pz:l};t<0?(d.nx=o,d.px=a):(d.px=o,d.nx=a),n.box(u,e,s,f,i,r,d)}function La(n,t,e){let i=e.L,s=-i/2,r=i/2,{lower:o,upper:a}=e,l=e.wood??ft.wood,c=e.wallEnd??r,h=e.roofEnd??r;n.box(-1.5,.98,s,1.5,W,r,{top:e.floor??ft.floor,side:ft.steel,bottom:ft.steel}),n.box(-1,.55,s+4.4,1,.98,r-4.4,ft.black),n.box(-1.2,.8,s+.4,1.2,.98,s+1.4,ft.black),n.box(-1.2,.8,r-1.4,1.2,.98,r-.4,ft.black),n.box(-1.5,.86,s,-1.4,1.2,r,o),n.box(1.4,.86,s,1.5,1.2,r,o),n.box(-1.5,.82,s-.05,1.5,1,s+.1,ft.steel),n.box(-1.5,.82,r-.1,1.5,1,r+.05,ft.steel);let u=4866104;for(let m of[-1,1]){_h(n,m,W,2.15,s,c,o,l,u);let y=m*1.505;n.box(Math.min(y,m*1.52),2.1,s,Math.max(y,m*1.52),2.15,c,ft.gold),_h(n,m,3.25,3.58,s,c,a,ft.ceiling,u);let b=s,_=e.spans;for(let S of _){S.a>b&&_h(n,m,2.15,3.25,b,S.a,a,l,u),b=S.b;let w=m*1.38;n.box(Math.min(w,w-m*.05),2.13,S.a,Math.max(w,w-m*.05),2.2,S.b,ft.woodDark),n.box(Math.min(w,w-m*.03),3.22,S.a,Math.max(w,w-m*.03),3.27,S.b,ft.brass)}b<c&&_h(n,m,2.15,3.25,b,c,a,l,u);for(let S of e.doors||[]){let w=m*1.506,v=Math.min(w,m*1.535),M=Math.max(w,m*1.535);n.box(v,W,S-.5,M,3.25,S+.5,e.doorColor??o),n.box(v,2.35,S-.38,M+.003*m,3.1,S+.38,ft.glassDark),n.box(v,1.9,S+.36,M+.01*m,2.1,S+.4,ft.brass)}}let f=8,d=m=>3.58+.42*(1-(m/1.5)**2),p=m=>3.5+.34*(1-(m/1.4)**2);for(let m=0;m<f;m++){let y=-1.5+3*m/f,b=-1.5+3*(m+1)/f;n.quad([y,d(y),h],[b,d(b),h],[b,d(b),s],[y,d(y),s],e.roof);let _=Math.max(-1.4,y),S=Math.min(1.4,b);S>_&&n.quad([S,p(S),h],[_,p(_),h],[_,p(_),s],[S,p(S),s],ft.ceiling)}for(let m=s+2;m<h-1.5;m+=3.2)n.box(-.25,3.98,m,.25,4.08,m+.6,ft.steelLight);let x=(m,y,b)=>{let S=y<0?m:m-.12,w=y<0?m+.12:m,v=(M,A,R,C)=>{n.box(M,R,S,A,C,w,{side:ft.cream,nz:y<0?ft.steelLight:l,pz:y<0?l:ft.steelLight,top:ft.cream,bottom:ft.cream})};b==="solid"?v(-1.4,1.4,W,3.6):b==="door"&&(v(-1.4,-_r,W,3.6),v(_r,1.4,W,3.6),v(-_r,_r,3.4,3.6))};x(s,-1,e.front),x(r,1,e.rear);let g=(m,y)=>{let b=.5*y,_=Math.min(m,m+b),S=Math.max(m,m+b);n.box(-.78,1,_,-.62,3.5,S,ft.rubber),n.box(.62,1,_,.78,3.5,S,ft.rubber),n.box(-.78,3.34,_,.78,3.5,S,ft.rubber),n.box(-.78,1,_,.78,W,S,{top:3816774,side:ft.steel,bottom:ft.steel})};e.front==="door"&&g(s,-1),e.rear==="door"&&g(r,1)}function Da(n,t,e=3.8,i=16773312){for(let s of t)n.box(-.16,e-.04,s-.16,.16,e,s+.16,i),n.box(-.5,e-.02,s-.03,.5,e,s+.03,16774872)}function wM(n,t,e,i,s=ft.woodDark,r=-1){let o=r<0?1:-1,a=.5;n.box(t-a*1,W,e-.22,t+a*1,W+.18,e+.22,ft.black),n.box(t-a,W+.18,e-.26,t+a,W+.46,e+.26,{top:i,side:i,bottom:ft.black});let l=e+o*.2-.07,c=e+o*.2+.07;n.box(t-a,W+.46,Math.min(l,c),t+a,W+1,Math.max(l,c),{side:i,top:s,bottom:i}),n.box(t-a,W+.92,Math.min(l,c)-0,t+a,W+1.03,Math.max(l,c),s),n.box(t-a-.05,W+.46,e-.25,t-a,W+.62,e+.25,s),n.box(t+a,W+.46,e-.25,t+a+.05,W+.62,e+.25,s)}function br(n,t,e,i=1){n.cyl(t,W+.22*i,e,.22*i,.17*i,.44*i,8,9062964);let s=me(Math.floor(t*100+e*10));for(let r=0;r<5;r++){let o=r/5*J;n.add(new ve(.14*i,.8*i,4),G(t+Math.cos(o)*.12*i,W+.8*i,e+Math.sin(o)*.12*i,Math.sin(o)*.5,o,-Math.cos(o)*.5),r%2?3967556:3045946)}n.sphere(t,W+1*i,e,.2*i,4890702,0)}function Na(){return{b:new $,g:new $,colliders:[],seats:[],interact:[],extras:[]}}function sg(){let n=Na(),t=16,e=bh(t,2.2,1.35,1.9),i=2060408,s=15721929;La(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.9,6.9],doorColor:1596002});let r=12,o=-5.35;for(let a=0;a<r;a++){let l=o+a*.93;for(let c of[-1,1]){let h=c*.92;wM(n.b,h,l,11024964),n.colliders.push({x0:h-.52,x1:h+.52,z0:l-.3,z1:l+.32});for(let u of[-.25,.25])n.seats.push({x:h+u,z:l,y:W+.46,yaw:0})}}n.b.box(-.32,W,-t/2+.12,.32,W+.012,t/2-.12,{top:ft.carpet,side:ft.carpet});for(let a of[-1,1]){n.b.box(a*1-.38,3,-t/2+1.7,a*1+.38,3.05,t/2-1.7,ft.brass);for(let l of e)n.b.box(a*1.34-.025,2.35,l.a-.04,a*1.34+.025,3.2,l.a+.12,12076351),n.b.box(a*1.34-.025,2.35,l.b-.12,a*1.34+.025,3.2,l.b+.04,12076351)}return Da(n.g,[-5,-2.5,0,2.5,5]),br(n.b,-1.1,-6.2),br(n.b,1.1,6.2),n.colliders.push({x0:-1.4,x1:-.8,z0:-6.45,z1:-5.95},{x0:.8,x1:1.4,z0:5.95,z1:6.45}),n.b.box(-1.35,W,6,-.8,W+.9,7.2,7031346),n.colliders.push({x0:-1.4,x1:-.78,z0:5.9,z1:7.3}),{L:t,...n,name:"COACH",lower:i,upper:s,spans:e,doors:[-6.9,6.9]}}function rg(){let n=Na(),t=16,e=bh(t,2.2,1.35,1.9),i=8004659,s=15721929;La(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.9,6.9],doorColor:6167079,wood:7227954});let r=[-4.4,-1.5,1.4];for(let o of[-1,1]){let a=o*.98;for(let l of r){n.b.box(a-.42,W+.74,l-.46,a+.42,W+.78,l+.46,{top:16117728,side:16117728,bottom:16117728}),n.b.box(a-.42,W+.781,l-.08,a+.42,W+.79,l+.08,12728882),n.b.cyl(a,W+.37,l,.06,.06,.74,6,ft.steel),n.b.cyl(a,W+.02,l,.24,.24,.04,8,ft.steel),n.b.cyl(a,W+.88,l,.03,.05,.2,6,ft.brass),n.g.add(new ve(.1,.12,8),G(a,W+1.04,l),16766858),n.b.cyl(a-.18,W+.82,l+.2,.04,.03,.07,6,16777215),n.b.cyl(a+.16,W+.82,l-.22,.04,.03,.07,6,16777215);for(let c of[-1,1]){let h=l+c*.78;n.b.box(a-.44,W,h-.22,a+.44,W+.2,h+.22,ft.black),n.b.box(a-.44,W+.2,h-.23,a+.44,W+.46,h+.23,3111509),n.b.box(a-.44,W+.46,h+c*.14-.06,a+.44,W+1.02,h+c*.14+.06,3111509),n.seats.push({x:a,z:h,y:W+.46,yaw:c>0?0:Math.PI,bench:!0})}n.colliders.push({x0:a-.46,x1:a+.46,z0:l-1.06,z1:l+1.06})}}n.b.box(.62,W,4,1.38,W+.95,6.3,{top:15262938,side:12076351}),n.b.box(.62,W+.95,4,1.38,W+1,6.3,ft.steelLight),n.b.box(.65,W+1,4.3,1,W+1.28,4.7,ft.steelLight),n.b.cyl(1,W+1.15,5.4,.2,.2,.3,8,ft.steelLight),n.b.box(-1.38,W,4.2,-.98,W+2.1,6.2,5979434);for(let o=0;o<4;o++)n.b.box(-.98,W+.15+o*.5,4.3,-.96,W+.55+o*.5,6.1,8017464);n.colliders.push({x0:.6,x1:1.4,z0:3.95,z1:6.35},{x0:-1.4,x1:-.96,z0:4.15,z1:6.25}),n.g.box(-1.37,2.3,3,-1.35,3,3.9,2767406);for(let o=0;o<4;o++)n.g.box(-1.355,2.45+o*.13,3.1,-1.345,2.51+o*.13,3.1+.45+o%3*.12,15985362);return Da(n.g,[-4.4,-1.5,1.4,4.8]),br(n.b,-1.12,-6.5,.8),n.colliders.push({x0:-1.38,x1:-.86,z0:-6.76,z1:-6.24}),n.interact.push({type:"food",x:1,z:5.2,y:W+1.1,r:1.7,label:"Grab a snack"}),{L:t,...n,name:"DINING",lower:i,upper:s,spans:e,doors:[-6.9,6.9]}}function og(){let n=Na(),t=15,e=bh(t,2.2,1.35,1.9),i=2310008,s=15721929;La(n.b,n.g,{L:t,lower:i,upper:s,roof:14276303,spans:e,front:"door",rear:"door",doors:[-6.4,6.4],doorColor:1716062,wood:6965812}),n.b.box(-.9,W,-4.2,.9,W+.014,1.8,{top:2903951,side:2903951}),n.b.box(-.7,W+.014,-4,.7,W+.02,1.6,{top:15253834,side:15253834}),n.b.box(-.55,W+.02,-3.85,.55,W+.026,1.45,{top:2903951,side:2903951});let r=-5.6,o=-1.8;n.b.box(-1.38,W,r,-.78,W+.22,o,ft.black),n.b.box(-1.38,W+.22,r,-.78,W+.5,o,3496104),n.b.box(-1.38,W+.5,r,-1.2,W+1,o,3496104),n.b.box(-1.38,W+.5,r,-.78,W+.7,r+.15,2837130),n.b.box(-1.38,W+.5,o-.15,-.78,W+.7,o,2837130),n.colliders.push({x0:-1.4,x1:-.76,z0:r-.02,z1:o+.02});for(let c of[-4.9,-3.7,-2.5])n.seats.push({x:-1.05,z:c,y:W+.5,yaw:-Math.PI/2,sofa:!0});for(let c of[-5,-3.2])n.b.box(.78,W,c-.38,1.38,W+.2,c+.38,ft.black),n.b.box(.78,W+.2,c-.38,1.38,W+.5,c+.38,13082670),n.b.box(1.22,W+.5,c-.38,1.38,W+1,c+.38,13082670),n.b.box(.78,W+.5,c-.38,1.38,W+.66,c-.26,10847263),n.b.box(.78,W+.5,c+.26,1.38,W+.66,c+.38,10847263),n.colliders.push({x0:.76,x1:1.4,z0:c-.4,z1:c+.4}),n.seats.push({x:1.05,z:c,y:W+.5,yaw:Math.PI/2});n.b.cyl(0,W+.3,-3,.32,.32,.04,10,ft.woodLight),n.b.cyl(0,W+.15,-3,.05,.05,.3,6,ft.steel);let a=.6;n.b.box(.8,W,a-.5,1.38,W+1.35,a+.5,9054778),n.b.add(new _e(.5,.5,.58,14,1,!1,0,Math.PI),G(1.09,W+1.35,a,0,0,Math.PI/2,1,1,1),9054778),n.b.box(.78,W+.05,a-.46,.8,W+.25,a+.46,ft.steelLight),n.colliders.push({x0:.78,x1:1.4,z0:a-.52,z1:a+.52}),n.interact.push({type:"jukebox",x:.95,z:a,y:W+1.1,r:1.7,label:"Change the music"}),n.extras.push({type:"jukeboxGlow",x:.79,y:W+.55,z:a}),n.b.box(-1.38,W,.2,-1,W+2.1,3.2,5979434);let l=me(12);for(let c=0;c<4;c++){n.b.box(-1,W+.35+c*.5,.2,-.99,W+.38+c*.5,3.2,8017464);let h=.3;for(;h<3.1;){let u=.05+l()*.07,f=.25+l()*.16,d=[12076351,3111509,2837130,14727242,8010378,15261904][Math.floor(l()*6)];n.b.box(-1,W+.38+c*.5,h,-.74,W+.38+c*.5+f,h+u,d),h+=u+.005}}return n.colliders.push({x0:-1.4,x1:-.7,z0:.15,z1:3.25}),n.extras.push({type:"map",x:1.372,y:2.55,z:3.9,w:2.7,h:1.4}),n.b.box(1.36,1.8,2.5,1.385,3.3,5.3,ft.woodDark),n.b.cyl(-1.05,W+.5,4.9,.03,.03,1,6,ft.brass),n.b.sphere(-1.05,W+1.15,4.9,.28,3831992,1),n.b.sphere(-1,W+1.18,4.75,.2,5939278,0),n.colliders.push({x0:-1.3,x1:-.78,z0:4.6,z1:5.2}),br(n.b,1.1,6.15,1),n.colliders.push({x0:.85,x1:1.4,z0:5.9,z1:6.45}),br(n.b,-1.1,-6.15,.9),Da(n.g,[-4.5,-2,.5,3,5.5]),{L:t,...n,name:"LOUNGE",lower:i,upper:s,spans:e,doors:[-6.4,6.4]}}function ag(){let n=Na(),t=17,e=t,i=bh(t,3,1.35,1.9).filter(h=>h.b<4.4),s=12945950,r=15721929,o=4.95;La(n.b,n.g,{L:t,lower:s,upper:r,roof:14276303,spans:i,front:"door",rear:"deck",doors:[-7.4],doorColor:10119954,wood:8017462,wallEnd:o+.06,roofEnd:o+.06});for(let[h,u]of[[-1.4,-.5],[.5,1.4]])n.b.box(h,W,o-.06,u,2,o+.06,{side:6965812,pz:ft.cream,nz:6965812,top:ft.cream}),n.colliders.push({x0:h,x1:u,z0:o-.1,z1:o+.1});n.b.box(-1.4,3.3,o-.06,1.4,3.6,o+.06,{side:ft.cream}),n.b.box(-1.4,2,o-.06,-1.3,3.3,o+.06,ft.cream),n.b.box(1.3,2,o-.06,1.4,3.3,o+.06,ft.cream),n.b.box(-.58,W,o-.06,-.5,3.3,o+.06,ft.cream),n.b.box(.5,W,o-.06,.58,3.3,o+.06,ft.cream),n.b.box(-1.5,.98,4.9,1.5,W+.004,t/2,{top:8084285,side:ft.steel,bottom:ft.steel}),n.b.box(-1.55,3.7,4.9,1.55,3.78,6.6,{top:14276303,side:14276303,bottom:ft.cream});for(let h of[-1.45,1.45])n.b.box(h-.05,W,6.5,h+.05,3.72,6.6,ft.woodDark);let a=1.05;for(let h of[-1.45,1.45]){n.b.box(h-.03,W+a-.04,4.95,h+.03,W+a+.02,t/2-.05,ft.brass),n.b.box(h-.02,W+.5,4.95,h+.02,W+.54,t/2-.05,ft.brass);for(let u=5.3;u<t/2;u+=.55)n.b.box(h-.02,W,u,h+.02,W+a,u+.04,ft.brass)}let l=t/2-.08;n.b.box(-1.45,W+a-.04,l-.03,1.45,W+a+.02,l+.03,ft.brass),n.b.box(-1.45,W+.5,l-.02,1.45,W+.54,l+.02,ft.brass);for(let h=-1.4;h<1.45;h+=.28)n.b.box(h-.02,W,l-.02,h+.02,W+a,l+.02,ft.brass);n.b.box(-.6,W+.58,l-.04,.6,W+.98,l,2046564),n.g.box(-.55,W+.62,l-.005,.55,W+.94,l+.005,3103386);for(let h of[-1.2,1.2])n.b.cyl(h,W+1.35,l,.12,.12,.12,8,ft.steel,Math.PI/2,0,0),n.g.add(new _e(.1,.1,.06,8),G(h,W+1.35,l+.05,Math.PI/2,0,0),16724016);n.b.cyl(-1.3,W+1.9,l-.12,.02,.025,1.8,5,ft.steelLight),n.extras.push({type:"flag",x:-1.3,y:W+2.45,z:l-.12});for(let[h,u,f]of[[-.85,2.7,Math.PI*.8],[.85,2.7,-Math.PI*.8],[-.85,.2,Math.PI*.75],[.85,.2,-Math.PI*.75]])n.b.cyl(h,W+.12,u,.2,.26,.24,8,ft.black),n.b.box(h-.38,W+.24,u-.38,h+.38,W+.5,u+.38,13673774),n.b.box(h-.38,W+.5,u-.38,h+.38,W+1.05,u-.26,13673774),n.colliders.push({x0:h-.42,x1:h+.42,z0:u-.42,z1:u+.42}),n.seats.push({x:h,z:u,y:W+.5,yaw:Math.PI});let c=-.95;n.b.cyl(c,W+.4,1.45,.26,.26,.04,10,ft.woodLight),n.b.cyl(c,W+.2,1.45,.05,.05,.4,6,ft.steel),n.b.cyl(c,W+.5,1.45,.02,.03,.2,6,ft.brass),n.g.add(new ve(.1,.12,8),G(c,W+.64,1.45),16766858),n.colliders.push({x0:c-.28,x1:c+.28,z0:1.17,z1:1.73});for(let h of[-1,1]){n.b.box(h*1.38-(h>0?.55:0),W,-4.6,h*1.38+(h<0?.55:0),W+.46,-1.8,{side:13673774,top:13673774}),n.b.box(h*1.38-(h>0?.12:0),W+.46,-4.6,h*1.38+(h<0?.12:0),W+1,-1.8,13673774),n.colliders.push({x0:h<0?-1.4:.83,x1:h<0?-.83:1.4,z0:-4.65,z1:-1.75});for(let u of[-3.9,-2.7])n.seats.push({x:h*1.1,z:u,y:W+.46,yaw:h*Math.PI/2})}return n.b.box(-.32,W,-t/2+.12,.32,W+.012,4.9,{top:6957621,side:6957621}),br(n.b,-1.1,-7.1,.9),n.colliders.push({x0:-1.4,x1:-.8,z0:-7.4,z1:-6.8}),br(n.b,1.1,4.5,1),n.colliders.push({x0:.85,x1:1.4,z0:4.15,z1:4.85}),Da(n.g,[-5,-2.5,0,2.5]),n.g.box(-.2,3.66,5.6,.2,3.7,6,16773312),n.interact.push({type:"binoculars",x:0,z:7.4,y:W+1.5,r:2.4,label:"Zoom"}),{L:t,...n,name:"OBSERVATION",lower:s,upper:r,spans:i,doors:[-7.4],deckFrom:4.9,rearDeck:!0}}function lg(){let n=Na(),t=12,e=-t/2,i=11741229,s=15721929,r=[{a:-5.55,b:-4.05,c:-4.8},{a:-3.75,b:-2.25,c:-3}],o=[];for(let x of[-.4,1.2,2.8,4.4])o.push({a:x-.45,b:x+.45,c:x});let a=[...r,...o];La(n.b,n.g,{L:t,lower:i,upper:s,roof:3816773,spans:a,front:"cab",rear:"door",doors:[],wood:6965812,floor:3882822});let l=e,c=.14;n.b.box(-1.5,W,l,1.5,2.1,l+c,{nz:i,pz:ft.woodDark,side:i,top:ft.woodDark}),n.b.box(-1.5,3.4,l,1.5,3.62,l+c,{nz:s,pz:ft.cream,side:s,bottom:ft.cream});for(let x of[-.54,.4])n.b.box(x,2.1,l,x+.14,3.4,l+c,{nz:s,pz:ft.cream,side:s});n.b.box(-1.5,2.1,l,-1.38,3.4,l+c,{nz:s,pz:ft.cream,side:s}),n.b.box(1.38,2.1,l,1.5,3.4,l+c,{nz:s,pz:ft.cream,side:s});let h=-1.55;n.b.box(-1.4,W,h-.06,-1.35+0,3.6,h+.06,ft.cream),n.b.box(-.4,W,h-.06,1.4,3.6,h+.06,{side:ft.cream,nz:6965812,pz:6965812}),n.b.box(-1.4,3.15,h-.06,-.4,3.6,h+.06,ft.cream),n.colliders.push({x0:-.4,x1:1.4,z0:h-.1,z1:h+.1},{x0:-1.42,x1:-1.34,z0:h-.1,z1:h+.1});let u=e+c,f=e+.82;n.b.box(-1.38,W,u,1.38,1.95,f,{side:5913384,top:3811872}),n.b.box(-1.38,1.95,u,1.38,2.05,f,2895670),n.colliders.push({x0:-1.4,x1:1.4,z0:e,z1:f+.02}),n.b.cyl(0,W+.22,-3.7,.16,.2,.44,8,ft.steel),n.b.cyl(0,W+.5,-3.7,.34,.34,.12,10,6957614),n.b.box(-.3,W+.55,-3.5,.3,W+1.1,-3.42,6957614),n.colliders.push({x0:-.38,x1:.38,z0:-4.1,z1:-3.3}),n.seats.push({x:0,z:-3.7,y:W+.52,yaw:0,driver:!0}),n.b.box(1,W,-2.7,1.38,W+.45,-1.75,6965812),n.colliders.push({x0:.98,x1:1.4,z0:-2.75,z1:-1.7}),n.seats.push({x:1.2,z:-2.2,y:W+.46,yaw:Math.PI/2}),n.g.add(new an(.1,8,6),G(0,3.45,-3.4),16773312),n.b.cyl(0,3.55,-3.4,.01,.01,.2,4,ft.brass),n.g.box(.8,3.3,-5,.84,3.34,-4.4,16774096),n.b.box(.1,W,-.55,1.4,1.55,4.6,{side:2895670,top:3817031});let d=new _e(.62,.62,5.1,18);n.b.add(d,G(.78,2.18,2,Math.PI/2,0,0),x=>Math.abs((x.z-2)*2%1)<.04?new st(ft.brass):new st(ft.copper));for(let x of[-.3,.9,2.1,3.3,4.4])n.b.add(new _e(.645,.645,.1,18),G(.78,2.18,x,Math.PI/2,0,0),ft.brass);n.b.add(new an(.62,12,8,0,J,0,Math.PI/2),G(.78,2.18,-.55,-Math.PI/2,0,0),ft.copper),n.colliders.push({x0:.08,x1:1.4,z0:-.6,z1:4.65}),n.b.cyl(-1.28,3.25,2.2,.05,.05,7.4,6,ft.brass,Math.PI/2,0,0),n.b.cyl(-1.18,3.1,2.2,.035,.035,7.4,6,ft.steelLight,Math.PI/2,0,0),n.b.cyl(.5,3.3,1,.06,.06,6,6,ft.copper,Math.PI/2,0,0);for(let[x,g]of[[.45,2.55],[.95,2.5],[.7,2]])n.b.cyl(x,g,-.62,.11,.11,.05,10,ft.brass,Math.PI/2,0,0),n.g.add(new _e(.085,.085,.02,10),G(x,g,-.655,Math.PI/2,0,0),16051932),n.b.box(x-.005,g-.01,-.665,x+.005,g+.07,-.655,ft.black);n.b.box(.35,1.5,-.6,1.2,2,-.55,ft.black),n.extras.push({type:"fire",x:.78,y:1.75,z:-.64,w:.55,h:.35}),n.b.box(-1.38,W,1.6,-1.1,W+.5,2.6,8006178),n.b.cyl(-1.28,W+.7,3.4,.09,.09,.5,8,12728882),n.b.cyl(-1.35,W+1.1,4.3,.025,.025,1.5,4,ft.steelLight,.1,0,0),n.colliders.push({x0:-1.4,x1:-1.1,z0:1.55,z1:2.65}),n.b.box(-1.38,W,-1.35,-1,W+.7,-.8,3811872),n.b.add(new Je(.28,0),G(-1.2,W+.8,-1.08,0,0,0,.8,.6,.7),1447706),n.colliders.push({x0:-1.4,x1:-.98,z0:-1.4,z1:-.75}),Da(n.g,[1.4,4.2],3.78,16770728),n.b.add(new _e(.62,.62,5.4,16),G(0,4.55,2.3,Math.PI/2,0,0),x=>Math.abs((x.z-2.3)*1.7%1)<.05?new st(ft.brass):new st(2895670)),n.b.add(new an(.62,12,8,0,J,0,Math.PI/2),G(0,4.55,-.4,-Math.PI/2,0,0),2895670),n.b.add(new _e(.26,.34,1.1,10),G(0,5.45,.9),1908258),n.b.add(new _e(.42,.26,.4,10),G(0,6.15,.9),1908258),n.b.add(new _e(.43,.43,.06,10),G(0,6.35,.9),ft.brass),n.b.add(new an(.34,10,8,0,J,0,Math.PI/2),G(0,5.13,3),ft.brass),n.b.cyl(0,5.17,3,.2,.2,.1,8,ft.brass),n.b.cyl(0,5.25,4.3,.1,.12,.35,8,ft.brass),n.b.add(new an(.2,8,6,0,J,0,Math.PI/2),G(0,5.43,4.3),ft.copper),n.b.cyl(0,5.2,-.1,.05,.07,.35,6,ft.brass),n.b.cyl(0,5.43,-.1,.1,.05,.12,6,ft.brass);let p=e-.02;n.b.quad([-1.4,.75,p],[1.4,.75,p],[0,.32,p-1.5],[0,.32,p-1.5],4869719),n.b.tri([-1.4,1,p],[-1.4,.75,p],[0,.32,p-1.5],9212057),n.b.tri([1.4,.75,p],[1.4,1,p],[0,.32,p-1.5],9212057),n.b.quad([-1.4,1,p],[-1.4,.75,p],[0,.32,p-1.5],[0,1,p-1.5],11741229),n.b.quad([0,1,p-1.5],[0,.32,p-1.5],[1.4,.75,p],[1.4,1,p],10691114),n.b.box(-1.5,1,p-.25,1.5,1.28,p,{side:ft.gold,top:ft.gold,nz:ft.gold});for(let x of[-.95,.95])n.b.cyl(x,1.14,p-.5,.11,.14,.5,8,ft.steelLight,Math.PI/2,0,0),n.b.cyl(x,1.14,p-.78,.2,.2,.06,8,ft.steel,Math.PI/2,0,0);n.b.cyl(0,3.9,p-.1,.42,.46,.4,14,ft.brass,Math.PI/2,0,0),n.g.add(new _e(.36,.36,.05,14),G(0,3.9,p-.33,Math.PI/2,0,0),16774864);for(let x of[-1.25,1.25])n.b.cyl(x,1.8,p-.06,.12,.12,.1,8,ft.steel,Math.PI/2,0,0),n.g.add(new _e(.09,.09,.03,8),G(x,1.8,p-.13,Math.PI/2,0,0),16771488);n.b.box(-.42,1.42,p-.012,.42,1.95,p+0,ft.gold),n.b.box(-.37,1.47,p-.02,.37,1.9,p+0,1316378);for(let x of[-1,1])n.b.box(x*1.5,.88,-5.9,x*1.7,.94,-5.3,ft.steel),n.b.box(x*1.5,.88,4.6,x*1.7,.94,5.4,ft.steel);return{L:t,...n,name:"LOCOMOTIVE",lower:i,upper:s,spans:a,doors:[],cab:!0,cabEnd:-1.55}}function cg(n=.46,t=!0){let e=new $,i=.7175;for(let s of[-1,1])e.cyl(s*i,0,0,n,n,.1,14,2961721,0,0,Math.PI/2),e.cyl(s*(i+.04),0,0,n*.5,n*.5,.06,10,9080729,0,0,Math.PI/2),e.box(s*(i+.085)-.01,n*.1,-.03,s*(i+.085)+.01,n*.92,.03,15263976);return e.cyl(0,0,0,.06,.06,i*2,6,2303532,0,0,Math.PI/2),e.build()}function hg(){let n=new $;n.box(-1,.42,-1.5,-.88,.7,1.5,2764083),n.box(.88,.42,-1.5,1,.7,1.5,2764083),n.box(-1,.6,-.1,1,.72,.1,2764083),n.box(-1,.6,-1.5,1,.72,-1.3,2764083),n.box(-1,.6,1.3,1,.72,1.5,2764083);for(let t of[-.94,.94])for(let e of[-.9,.9])n.cyl(t,.5,e,.09,.09,.4,6,9080729);return n.build()}var fo=class{constructor(t,e,i,s={}){this.track=t,this.w=e,this.h=i,this.opts=s;let r=s.pad??18,o=1/0,a=-1/0,l=1/0,c=-1/0;for(let u=0;u<t.n;u+=8)o=Math.min(o,t.px[u]),a=Math.max(a,t.px[u]),l=Math.min(l,t.pz[u]),c=Math.max(c,t.pz[u]);let h=Math.min((e-2*r)/(a-o),(i-2*r)/(c-l));this.k=h,this.ox=(e-(a-o)*h)/2-o*h,this.oz=(i-(c-l)*h)/2-l*h,this.base=document.createElement("canvas"),this.base.width=e,this.base.height=i,this.paintBase()}mx(t){return t*this.k+this.ox}mz(t){return t*this.k+this.oz}paintBase(){let{track:t,w:e,h:i,opts:s}=this,r=this.base.getContext("2d");if(r.clearRect(0,0,e,i),s.bg&&(r.fillStyle=s.bg,r.fillRect(0,0,e,i)),s.parchment){let a=r.createRadialGradient(e/2,i/2,i*.2,e/2,i/2,e*.7);a.addColorStop(0,"#f4e7c5"),a.addColorStop(1,"#d9c293"),r.fillStyle=a,r.fillRect(0,0,e,i),r.strokeStyle="rgba(90,60,30,0.35)",r.lineWidth=3,r.strokeRect(8,8,e-16,i-16)}r.lineCap="round",r.lineJoin="round";let o=6;for(let a of[0,1]){r.lineWidth=a===0?(s.line??7)+4:s.line??7;let l=-1;r.beginPath();for(let c=0;c<=t.n;c+=o){let h=c%t.n,u=t.zoneAt(h*t.ds),f=this.mx(t.px[h]),d=this.mz(t.pz[h]);u!==l&&c>0?(r.lineTo(f,d),a===1&&r.stroke(),r.beginPath(),r.moveTo(f,d)):c===0?r.moveTo(f,d):r.lineTo(f,d),a===1?r.strokeStyle=vn[u].accent:r.strokeStyle=s.parchment?"rgba(60,40,20,0.8)":"rgba(10,14,22,0.85)",l=u}r.stroke()}r.fillStyle=s.parchment?"#3a2a1a":"#ffffff";for(let a of t.bridges)this.tick(r,a.sc,"#8fd3ff");for(let a of t.tunnels)this.tick(r,a.sc,"#2b2b33");r.font=`700 ${s.labelSize??15}px "Trebuchet MS", Verdana, sans-serif`,r.textAlign="center";for(let a of t.stations){let l=Math.round(t.wrap(a.sc)/t.ds)%t.n,c=this.mx(t.px[l]),h=this.mz(t.pz[l]);if(r.beginPath(),r.arc(c,h,s.station??7,0,Math.PI*2),r.fillStyle="#fff8e8",r.fill(),r.lineWidth=3,r.strokeStyle=s.parchment?"#3a2a1a":"#0b1018",r.stroke(),s.labels){let u=c-e/2,f=h-i/2,d=Math.hypot(u,f)||1,p=c+u/d*28,x=h+f/d*20+5;r.fillStyle=s.parchment?"#3a2a1a":"#fff",r.fillText(a.name,p,x)}}}tick(t,e,i){let s=this.track,r=Math.round(s.wrap(e)/s.ds)%s.n,o=this.mx(s.px[r]),a=this.mz(s.pz[r]);t.beginPath(),t.arc(o,a,3.2,0,Math.PI*2),t.fillStyle=i,t.fill()}draw(t,e,i=0,s=90){let r=this.track;t.drawImage(this.base,0,0);let o=u=>{let f=Math.round(r.wrap(u)/r.ds)%r.n;return[this.mx(r.px[f]),this.mz(r.pz[f])]};t.lineCap="round",t.strokeStyle="#ff3b3b",t.lineWidth=6,t.beginPath();let a=!0;for(let u=0;u<=s;u+=20){let[f,d]=o(e-u);a?t.moveTo(f,d):t.lineTo(f,d),a=!1}t.stroke();let[l,c]=o(e),h=.5+.5*Math.sin(i*5);t.beginPath(),t.arc(l,c,9+h*4,0,Math.PI*2),t.fillStyle=`rgba(255,70,70,${.25-h*.1})`,t.fill(),t.beginPath(),t.arc(l,c,6,0,Math.PI*2),t.fillStyle="#fff",t.fill(),t.lineWidth=3,t.strokeStyle="#ff3b3b",t.stroke()}};var sd=1,rd=.46,TM=1.55,AM=46,RM=.0032,CM=27e-5,ug=2.3,PM=40,IM=[26,24,24,29,25,21,23,19];function LM(){let n={uInterior:{value:0},uWarm:{value:new st(1,.84,.6)}},t=ts(new nn({vertexColors:!0}),{ao:!1,detail:!0}),e=t.onBeforeCompile;return t.customProgramCacheKey=()=>"train-clearcoat-detail",t.onBeforeCompile=i=>{e(i),i.uniforms.uInterior=n.uInterior,i.uniforms.uWarm=n.uWarm,i.fragmentShader=`uniform float uInterior;
uniform vec3 uWarm;
`+i.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
  }`)},t.userData.uni=n,t}var DM=`
attribute float aSize;
attribute float aAlpha;
uniform float uPx;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(1.0, aSize * uPx / max(0.5, -mv.z));
  gl_Position = projectionMatrix * mv;
  vAlpha = aAlpha;
}`,NM=`
uniform vec3 uColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.12, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
}`,po=class{constructor(t=110,e=16054010){this.n=t,this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.age=new Float32Array(t).fill(99),this.life=new Float32Array(t).fill(1),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.a0=new Float32Array(t),this.next=0;let i=new Ge;i.setAttribute("position",new ye(this.pos,3).setUsage(ga)),i.setAttribute("aSize",new ye(this.size,1).setUsage(ga)),i.setAttribute("aAlpha",new ye(this.alpha,1).setUsage(ga)),this.mat=new fn({vertexShader:DM,fragmentShader:NM,transparent:!0,depthWrite:!1,uniforms:{uPx:{value:600},uColor:{value:new st(e)}}}),this.points=new ir(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=8}emit(t,e,i,s,r,o,a,l,c,h){let u=this.next;this.next=(this.next+1)%this.n,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=s,this.vel[u*3+1]=r,this.vel[u*3+2]=o,this.age[u]=0,this.life[u]=a,this.s0[u]=l,this.s1[u]=c,this.a0[u]=h}update(t){for(let i=0;i<this.n;i++){let s=this.age[i]+=t;if(s>=this.life[i]){this.alpha[i]=0,this.size[i]=0;continue}let r=s/this.life[i],o=Math.exp(-.9*t);this.vel[i*3]*=o,this.vel[i*3+2]*=o,this.vel[i*3+1]=this.vel[i*3+1]*Math.exp(-.4*t)+.35*t,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,this.size[i]=Qt(this.s0[i],this.s1[i],Math.sqrt(r)),this.alpha[i]=this.a0[i]*(1-r)*Math.min(1,r*8)}let e=this.points.geometry;e.attributes.position.needsUpdate=!0,e.attributes.aSize.needsUpdate=!0,e.attributes.aAlpha.needsUpdate=!0}};function fg(n,t){let e=document.createElement("canvas");e.width=n,e.height=t;let i=e.getContext("2d"),s=new sr(e);return s.colorSpace=Rn,s.anisotropy=16,{cv:e,ctx:i,tex:s}}function od(n,t,e,i,s,r,o,a,l,c,h,u){let f=.75*Math.PI,d=1.5*Math.PI;n.save(),n.beginPath(),n.arc(t,e,i+9,0,Math.PI*2),n.fillStyle="#c9a24a",n.fill(),n.beginPath(),n.arc(t,e,i+3,0,Math.PI*2),n.fillStyle="#7a5d1f",n.fill(),n.beginPath(),n.arc(t,e,i,0,Math.PI*2),n.fillStyle="#f4efdf",n.fill(),c!=null&&(n.beginPath(),n.arc(t,e,i-9,f+d*(c/r),f+d),n.lineWidth=8,n.strokeStyle="#d8332c",n.stroke());for(let x=0;x<=r+.001;x+=a){let g=f+d*(x/r),m=Math.abs(x/o-Math.round(x/o))<.001,y=i-(m?22:14),b=i-5;n.beginPath(),n.moveTo(t+Math.cos(g)*y,e+Math.sin(g)*y),n.lineTo(t+Math.cos(g)*b,e+Math.sin(g)*b),n.lineWidth=m?4:2,n.strokeStyle="#22262e",n.stroke(),m&&Math.abs(x/l-Math.round(x/l))<.001&&(n.fillStyle="#22262e",n.font=`700 ${Math.round(i*.16)}px "Trebuchet MS", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(String(Math.round(x)),t+Math.cos(g)*(i-38),e+Math.sin(g)*(i-38)))}n.fillStyle="#4a4f59",n.font=`700 ${Math.round(i*.13)}px "Trebuchet MS", sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(h,t,e+i*.38),u&&(n.fillStyle="#d8332c",n.font=`800 ${Math.round(i*.26)}px "Trebuchet MS", sans-serif`,n.fillText(u,t,e+i*.62));let p=f+d*Dt(s,0,1);n.beginPath(),n.moveTo(t-Math.cos(p)*14,e-Math.sin(p)*14),n.lineTo(t+Math.cos(p-.05)*(i-12),e+Math.sin(p-.05)*(i-12)),n.lineTo(t+Math.cos(p+.05)*(i-12),e+Math.sin(p+.05)*(i-12)),n.closePath(),n.fillStyle="#d8332c",n.fill(),n.beginPath(),n.arc(t,e,9,0,Math.PI*2),n.fillStyle="#22262e",n.fill(),n.restore()}function Mh(n,t,e,i,s,r,o){n.save(),n.fillStyle=r?o:"#2c303a",n.strokeStyle="#0d0f14",n.lineWidth=3,n.beginPath(),n.roundRect(t,e,i,36,8),n.fill(),n.stroke(),n.fillStyle=r?"#1a1306":"#7a8190",n.font='800 20px "Trebuchet MS", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+i/2,e+19),n.restore()}function FM(n,t,e,i){n.clearRect(0,0,t,e);let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#2a2f3a"),s.addColorStop(1,"#171a21"),n.fillStyle=s,n.beginPath(),n.roundRect(0,0,t,e,26),n.fill(),n.strokeStyle="#c9a24a",n.lineWidth=6,n.beginPath(),n.roundRect(5,5,t-10,e-10,22),n.stroke();let r=Math.abs(i.v)*3.6;od(n,190,138,118,r/160,160,20,10,40,140,"KM/H",Math.round(r)+""),od(n,512,150,92,i.pressure/12,12,2,1,2,10.5,"BOILER BAR",null),od(n,790,150,92,i.pipe/6,6,1,.5,1,null,"BRAKE PIPE",null);let o=e-54;Mh(n,330,o-130+4,120,"LAMP",i.lamp,"#ffd34a"),Mh(n,330,o-86+4,120,"AUTO",i.auto,"#6bf08a"),Mh(n,330,o-42+4,120,i.dir<0?"REVERSE":"FORWARD",!0,i.dir<0?"#ff9a4a":"#8fd3ff"),Mh(n,575,o-130+4,120,"BELL",i.bell,"#ffd34a"),n.fillStyle="#7a8190",n.font='700 22px "Trebuchet MS", sans-serif',n.textAlign="center",n.fillText("THROTTLE",905,40),n.fillText("BRAKE",975,40);for(let[a,l,c]of[[905,i.throttle,"#6bf08a"],[975,i.brakeIn,"#ff7a5a"]]){n.fillStyle="#0d0f14",n.fillRect(a-20,56,40,170),n.fillStyle=c;let h=166*Dt(l,0,1);n.fillRect(a-17,224-h,34,h)}}var UM=[3.9,5.4,5.4,5,5.6],Sh=class{constructor(t,e){this.track=e,this.root=new ze,this.root.name="train",t.add(this.root),this.mat=LM();let i=[lg(),sg(),rg(),og(),ag()];this.cars=[];let s=0;i.forEach((o,a)=>{let l=new ze;l.name=o.name,l.matrixAutoUpdate=!1;let c=o.b.build();rm(c);let h=new de(c,this.mat);h.castShadow=!0,h.receiveShadow=!0;let u=new de(o.g.build(),En.glow);l.add(h,u),this.root.add(l),this.cars.push({def:o,index:a,L:o.L,u0:s,u1:s+o.L,group:l,bz:UM[a],pos:new L,ax:new L,ay:new L,az:new L,mat:new ee,quat:new on}),s+=o.L+sd}),this.length=s-sd;let r=this.cars.length*2;this.bogies=new fi(hg(),En.lit,r),this.wheels=new fi(cg(rd),En.lit,r*2);for(let o of[this.bogies,this.wheels])o.frustumCulled=!1,o.castShadow=!0,o.matrixAutoUpdate=!1,this.root.add(o);this.s=0,this.v=0,this.dist=0,this.throttle=0,this.brake=0,this.brakeIn=0,this.dir=1,this.horn=!1,this.bell=!1,this.lampMode=0,this.auto=!1,this.dwell=0,this.skipStation=-1,this.pressure=8,this.curv=0,this.grade=0,this.squeal=0,this.accel=0,this.chuffPhase=0,this.chuffs=0,this.events=[],this.stopScored=-1,this.interior=0,this._fa=Bn(),this._fb=Bn(),this._m=new ee,this._l=new ee,this._back=new L,this._v=new L,this._v2=new L,this._q=new on,this.hornAmt=0,this.bellAmt=0,this.gaugeTimer=0,this.mapTimer=0,this.puffs=new po(110),this.root.add(this.puffs.points),this.steam=new po(40,16777215),this.root.add(this.steam.points),this.puffs.points.name="puffs",this.buildCab(),this.buildExtras(),this.buildHeadlight(),this.place()}buildCab(){let t=this.cars[0],e=new ze;e.name="cab",t.group.add(e);let i=new nn({color:13214282}),s=new nn({color:2763827}),r=g=>new nn({color:g}),o=2.05,a=-5.3,l=(g,m,y=1)=>{let b=new de(new _e(.075,.09,.05,10),s);b.position.set(g,o+.025,a);let _=new ze;_.position.set(g,o+.04,a);let S=new de(new _e(.018,.024,.55*y,8),i);S.position.y=.275*y;let w=new de(new an(.058*(y>.8?1:1.2),10,8),r(m));return w.position.y=.58*y,_.add(S,w),e.add(b,_),_};this.levers={throttle:l(.78,14168876),brake:l(-.78,3121242),reverser:l(.3,14727242,.7)},this.gauge=fg(1024,256);let c=new de(new $n(1.7,.425),new Cn({map:this.gauge.tex}));c.position.set(0,2.27,-5.6),c.rotation.x=-.5,e.add(c);let h=new de(new wn(1.78,.5,.05),s);h.position.set(0,2.25,-5.65),h.rotation.x=-.5,e.add(h),this.cord=new ze,this.cord.position.set(.95,3.45,-5);let u=new de(new wn(.014,.95,.014),r(5913122));u.position.y=-.475;let f=new de(new an(.06,8,6),r(14727242));f.position.y=-1,this.cord.add(u,f),e.add(this.cord),this.bellPivot=new ze,this.bellPivot.position.set(0,4.52,-4.2);let d=new de(new _e(.08,.2,.3,10,1,!0),new nn({color:14266954,side:On}));d.position.y=-.2;let p=new de(new an(.05,6,6),s);p.position.y=-.38,this.bellPivot.add(d,p),e.add(this.bellPivot);for(let g of[-.22,.22]){let m=new de(new wn(.04,.4,.04),s);m.position.set(g,4.32,-4.2),e.add(m)}let x=new de(new wn(.5,.04,.04),s);x.position.set(0,4.52,-4.2),e.add(x)}buildExtras(){this.fx={};for(let t of this.cars)for(let e of t.def.extras)if(e.type==="fire"){this.fx.fireMat=new Cn({color:16742938});let i=new de(new $n(e.w,e.h),this.fx.fireMat);i.position.set(e.x,e.y,e.z),i.rotation.y=Math.PI,t.group.add(i),this.fx.fireMesh=i}else if(e.type==="jukeboxGlow"){this.fx.jukeMat=new Cn({color:16732072});let i=new de(new $n(.5,.78),this.fx.jukeMat);i.position.set(e.x-.012,e.y+.45,e.z),i.rotation.y=-Math.PI/2,t.group.add(i)}else if(e.type==="map"){this.mapCanvas=fg(768,400),this.mapRoute=new fo(this.track,768,400,{parchment:!0,labels:!0,pad:52,line:8,labelSize:21,station:9}),this.mapCar=t;let i=new de(new $n(e.w,e.h),new Cn({map:this.mapCanvas.tex}));i.position.set(e.x-.012,e.y,e.z),i.rotation.y=-Math.PI/2,t.group.add(i),this.mapMesh=i}else if(e.type==="flag"){let s=new $n(1,1,8,1);this.fx.flagGeo=s,this.fx.flagMat=new nn({color:16743001,side:On});let r=new de(s,this.fx.flagMat);r.position.set(e.x,e.y,e.z),t.group.add(r),this.fx.flagBase=Float32Array.from(s.attributes.position.array)}}buildHeadlight(){let t=this.cars[0];this.headlight=new ra(16773324,0,150,.55,.7,1.4),this.headlight.position.set(0,3.9,-6.5),this.headlight.target.position.set(0,1.5,-60),t.group.add(this.headlight,this.headlight.target),this.headlightGlow=null}place(){let t=this.track,e=this._fa,i=this._fb,s=this._m,r=this._l,o=this._back,a=0,l=0,c=-this.dist/rd;for(let h of this.cars){let u=this.s-(h.u0+h.L/2);t.frameAt(u+h.bz,e),t.frameAt(u-h.bz,i),h.pos.copy(e.pos).add(i.pos).multiplyScalar(.5),h.az.copy(i.pos).sub(e.pos).normalize(),h.ay.copy(e.up).add(i.up).normalize(),h.ax.crossVectors(h.ay,h.az).normalize(),h.ay.crossVectors(h.az,h.ax).normalize(),h.mat.makeBasis(h.ax,h.ay,h.az).setPosition(h.pos),h.quat.setFromRotationMatrix(h.mat),h.group.matrix.copy(h.mat),h.group.matrixWorldNeedsUpdate=!0;for(let f of[u+h.bz,u-h.bz]){t.frameAt(f,e),o.copy(e.tan).negate(),s.makeBasis(e.right,e.up,o).setPosition(e.pos),this.bogies.setMatrixAt(a++,s);for(let d of[-1.1,1.1])r.makeRotationX(c),r.setPosition(0,rd,d),this.wheels.setMatrixAt(l++,this._v2m(s,r))}}this.bogies.instanceMatrix.needsUpdate=!0,this.wheels.instanceMatrix.needsUpdate=!0,this.root.updateMatrixWorld(!0)}_v2m(t,e){return this._tmpM||(this._tmpM=new ee),this._tmpM.multiplyMatrices(t,e)}carIndexAt(t){for(let e=0;e<this.cars.length;e++){let i=this.cars[e];if(t>=i.u0-1e-6&&t<=i.u1+1e-6)return e}return-1}toWorld(t,e,i,s,r){let o=this.cars;t=Dt(t,0,this.length);for(let a=0;a<o.length;a++){let l=o[a];if(t<=l.u1+1e-6){if(t>=l.u0-1e-6){let d=t-(l.u0+l.L/2);return s.copy(l.pos).addScaledVector(l.ax,e).addScaledVector(l.ay,i).addScaledVector(l.az,d),r&&r.copy(l.quat),a}let c=o[a-1],h=(t-c.u1)/sd,u=this._v.copy(c.pos).addScaledVector(c.ax,e).addScaledVector(c.ay,i).addScaledVector(c.az,c.L/2+(t-c.u1)),f=this._v2.copy(l.pos).addScaledVector(l.ax,e).addScaledVector(l.ay,i).addScaledVector(l.az,-l.L/2-(l.u0-t));return s.copy(u).lerp(f,h),r&&r.copy(c.quat).slerp(l.quat,h),-1}}return-1}blocked(t,e,i){let s=this.cars;if(this.npcBlockers){for(let r of this.npcBlockers)if(Math.hypot(t-r.def.u,e-r.def.x0)<i+.2)return!0}for(let r=0;r<s.length;r++){let o=s[r];if(t>=o.u0&&t<=o.u1)return this._blockedIn(o,t-(o.u0+o.L/2),e,i);let a=s[r+1];if(a&&t>o.u1&&t<a.u0)return Math.abs(e)>.62-i}return!0}_blockedIn(t,e,i,s){let r=t.def,o=t.L/2,a=1.38-s;if(r.rearDeck&&e>r.deckFrom&&(a=1.43-s),Math.abs(i)>a||e+o<s+.1&&(r.cab||Math.abs(i)>_r-.05)||o-e<s+.1&&(r.rearDeck||Math.abs(i)>_r-.05))return!0;for(let h of r.colliders)if(i>h.x0-s&&i<h.x1+s&&e>h.z0-s&&e<h.z1+s)return!0;return!1}seats(){if(this._seats)return this._seats;let t=[];for(let e of this.cars)for(let i of e.def.seats)t.push({car:e.index,u:e.u0+e.L/2+i.z,x:i.x,y:i.y,yaw:i.yaw,driver:!!i.driver,bench:!!i.bench,taken:!1,ref:i});return this._seats=t,t}interactables(){if(this._inter)return this._inter;let t=[];for(let e of this.cars)for(let i of e.def.interact)t.push({...i,car:e.index,u:e.u0+e.L/2+i.z});return this._inter=t,t}setThrottle(t){this.throttle=Dt(t,0,1)}autoControl(t){let e=this.track,i=this._fb,s=e.zoneAt(this.s),r=Math.abs(this.v),o=IM[s];for(let g=0;g<=320;g+=40){e.frameAt(this.s+g,i);let m=Math.abs(i.curv);if(m>1e-4){let y=Math.sqrt(2.4/m);o=Math.min(o,Math.sqrt(y*y+2*1.1*g))}}let a=null,l=1e9;for(let g of e.stations){let m=e.delta(this.s,g.stopS);Math.abs(m)<Math.abs(l)&&(l=m,a=g)}let c=e.nextStation(this.s),h=c.station,u=0,f=!1;if(this.dwell>0)o=0,f=!0,this.dwell-=t,this.dwell<=0&&(this.skipStation=a?a.index:h.index,this.events.push({type:"depart",station:a||h}));else if(h&&this.skipStation!==h.index&&c.dist<520){let g=Math.max(.2,c.dist-1-.25*r),m=r*r/(2*g),y=Math.sqrt(2*.95*Math.max(0,c.dist-1));o=Math.min(o,y),m>.55&&(u=Dt((m*1.05+.12)/ug,0,1)),c.dist<3.5&&(o=0)}if(this.dwell<=0&&a&&this.skipStation!==a.index&&Math.abs(l)<14&&r<.35&&(this.dwell=10),this.skipStation>=0){let g=e.stations[this.skipStation];e.delta(this.s,g.stopS)>60&&(this.skipStation=-1)}let d=o-this.v,p=0,x=0;d>.4?p=Dt(d*.3,.08,1):d<-.25?x=Dt(-d*.3,.05,.9):p=this.v>1?.05:0,u>0&&(x=Math.max(x,u),p=0),(f||o===0&&r<1.2)&&(x=1,p=0),this.dir=1,this.throttle=ln(this.throttle,p,2.2,t),this.brakeIn=ln(this.brakeIn,x,x>this.brakeIn?6:3,t)}update(t,e){let i=this.track;this.auto&&this.autoControl(t),this.brake=ln(this.brake,this.brakeIn,this.brakeIn>this.brake?7:3.5,t),i.frameAt(this.s-25,this._fa);let s=this._fa.grade;this.grade=s,this.curv=this._fa.curv;let r=Math.abs(this.v),o=this.brake>.04?0:this.throttle,a=this.dir*o*TM*(1-Math.pow(Math.min(1,r/AM),1.4));a-=9.81*s*.5;let l=RM*r+CM*r*r,c=this.v+a*t,h=(this.brake*ug+l)*t;Math.abs(c)<=h?c=0:c-=Math.sign(c)*h,Math.abs(c)<.04&&o<.02&&Math.abs(a)<.24&&(c=0),c=Dt(c,-10,PM),this.accel=(c-this.v)/Math.max(t,1e-4),this.v=c;let u=c*t;this.s=i.wrap(this.s+u),this.dist+=u,this.squeal=Dt(c*c*Math.abs(this.curv)/3.2-.35,0,1),this.pressure=ln(this.pressure,6.2+4.2*this.throttle-.3*this.brake,.8,t);let f=1.7+.3*Math.abs(c)+this.throttle*2.5;this.chuffPhase+=f*t,this.chuffPhase>=1&&(this.chuffPhase-=Math.floor(this.chuffPhase),this.chuffs++,this.emitChuff()),this.stationLogic(t),this.place(),this.updateLight(e)}emitChuff(){let t=this.cars[0],e=this._v.set(0,6.5,.9).applyMatrix4(t.mat),i=this._v2.copy(t.az).negate(),s=this.v,r=()=>Math.random()-.5,o=.5+.5*this.throttle;this.puffs.emit(e.x,e.y,e.z,i.x*s+r()*.6,2.4+3*o+Math.random(),i.z*s+r()*.6,1.8+o*1.6,.5,2.8+o,.5*(.4+o))}emitWhistle(){let t=this.cars[0],e=this._v.set(0,5.75,4.3).applyMatrix4(t.mat),i=this._v2.copy(t.az).negate(),s=this.v;this.steam.emit(e.x,e.y,e.z,i.x*s+(Math.random()-.5),2.2+Math.random(),i.z*s+(Math.random()-.5),1.1,.25,1.6,.55)}stationLogic(t){let e=this.track,i=null,s=1e9;for(let r of e.stations){let o=e.delta(this.s,r.stopS);Math.abs(o)<Math.abs(s)&&(s=o,i=r)}if(i&&(Math.abs(s)>120&&this.stopScored===i.index&&(this.stopScored=-1),Math.abs(this.v)<.12&&Math.abs(s)<26&&this.stopScored!==i.index)){this.stopScored=i.index;let r=s,o=Math.abs(r),a=o<2.5?3:o<7?2:o<16?1:0;this.events.push({type:"stop",station:i,error:r,grade:a})}}updateLight(t){let e=this.lightAuto??0,i=this.lampMode===1?1:this.lampMode===2?0:e;this.headlight.intensity=ln(this.headlight.intensity,i*260,6,1/60)}setInterior(t){this.interior=t,this.mat.userData.uni.uInterior.value=t}updateVisuals(t,e,i){if(this.levers.throttle.rotation.x=.5-this.throttle*1,this.levers.brake.rotation.x=-.5+this.brakeIn*1,this.levers.reverser.rotation.x=-this.dir*.45,this.hornAmt=ln(this.hornAmt,this.horn?1:0,14,t),this.cord.position.y=3.45-this.hornAmt*.16,this.bellAmt=ln(this.bellAmt,this.bell?1:0,3,t),this.bellPivot.rotation.x=Math.sin(e*9.5)*.65*this.bellAmt,this.fx.fireMat){let s=.75+.25*Math.sin(e*17)*Math.sin(e*7.3)+.1*Math.sin(e*41);this.fx.fireMat.color.setRGB(1,.35+.3*s,.05+.1*s),this.fx.fireMesh.scale.set(.9+.1*s,.85+.2*s,1)}if(this.fx.jukeMat){let s=i&&i.music;this.fx.jukeMat.color.setHSL(e*.2%1,s?.95:.2,s?.55:.12)}if(this.fx.flagGeo){let s=this.fx.flagGeo.attributes.position,r=this.fx.flagBase,o=.04+Math.abs(this.v)*.004;for(let a=0;a<s.count;a++){let l=r[a*3],c=r[a*3+1],h=l+.5;s.setXYZ(a,Math.sin(h*7-e*11)*o*h,c*.5,h*.95+.03)}s.needsUpdate=!0,this.fx.flagGeo.computeVertexNormals(),i&&i.accent&&(this._flagTarget||(this._flagTarget=new st),this.fx.flagMat.color.lerp(this._flagTarget.set(i.accent),1-Math.exp(-2*t)))}this.gaugeTimer-=t,this.gaugeTimer<=0&&(!i||i.cabNear!==!1)&&(this.gaugeTimer=1/15,FM(this.gauge.ctx,1024,256,{v:this.v,throttle:this.throttle,brakeIn:this.brakeIn,pressure:this.pressure,pipe:5-4.6*this.brake,lamp:this.headlight.intensity>30,auto:this.auto,dir:this.dir,bell:this.bell}),this.gauge.tex.needsUpdate=!0),this.mapTimer-=t,this.mapTimer<=0&&this.mapCanvas&&(!i||i.mapNear)&&(this.mapTimer=.33,this.mapRoute.draw(this.mapCanvas.ctx,this.s,e,this.length),this.mapCanvas.tex.needsUpdate=!0),this.puffs.update(t),this.steam.update(t),this.horn&&(this._whistleT=(this._whistleT||0)-t,this._whistleT<=0&&(this._whistleT=.05,this.emitWhistle()))}setViewScale(t){this.puffs.mat.uniforms.uPx.value=t,this.steam.mat.uniforms.uPx.value=t}reset(t,e=!1){this.s=this.track.wrap(t),this.v=0,this.throttle=0,this.brake=0,this.brakeIn=0,this.dir=1,this.auto=e,this.dwell=0,this.skipStation=-1,this.stopScored=-1,this.place()}jointsPassed(t,e,i){let s=this.cars[t],r=[s.bz+1.1,s.bz-1.1,-s.bz+1.1,-s.bz-1.1],o=0;for(let a of r)o+=Math.abs(Math.floor((i+a)/12)-Math.floor((e+a)/12));return o}};var dg=1.62,mo=.24,pg=2.2,ad=4.3,wh=new ai,mg=new on,SA=new on,Hi=new L,Eh=new L,Fa=new L,zM=new ee,wA=Bn(),Th=class{constructor(t,e){this.train=t,this.field=e,this.track=t.track,this.mode="walk",this.u=20,this.x=0,this.yaw=0,this.pitch=0,this.jump=0,this.vy=0,this.vu=0,this.vx=0,this.seat=null,this.bob=0,this.bobAmt=0,this.bump=0,this.bumpV=0,this.fov=72,this.zoomHeld=!1,this.zoomLevel=0,this.chase={yaw:.6,pitch:.28,dist:26,target:new L,init:!1},this.prompt=null,this.camPos=new L,this.camQuat=new on,this.inside=!0,this.carIndex=0,this.stepTimer=0,this.walking=!1,this.footstep=!1,this.prevMode="walk",this.world=new L,this.worldYaw=0,this.worldVy=0,this.worldGround=0,this.leaveSeatPos=null,this.events=[],this.talkTarget=null,this.roll=0,this.lastZoomBtn=!1}get seated(){return this.mode==="seat"}get driving(){return this.mode==="seat"&&this.seat&&this.seat.driver}placeAt(t,e,i=0){this.u=t,this.x=e,this.yaw=i,this.pitch=0,this.mode="walk",this.seat=null,this.vu=0,this.vx=0,this.jump=0,this.vy=0}sit(t){this.leaveSeatPos={u:this.u,x:this.x,yaw:this.yaw},t.taken=!0,this.seat=t,this.mode="seat",this.u=t.u,this.x=t.x,this.yaw=0,this.pitch=0,this.events.push({type:t.driver?"sitDriver":"sit"})}stand(){if(!this.seat)return;let t=this.seat;t.taken=!1;let e=this.train,i=[],s=this.leaveSeatPos||{u:t.u,x:0};t.driver&&i.push([t.u+.9,0],[t.u+.9,-.6],[t.u+1.2,.3]),i.push([t.u,0],[t.u+.5,0],[t.u-.5,0],[t.u,Math.sign(t.x||1)*-.5],[s.u,s.x]);let r=!1;for(let[o,a]of i)if(!e.blocked(o,a,mo)){this.u=o,this.x=a,r=!0;break}r||(this.u=s.u,this.x=s.x),this.mode="walk",this.seat=null,this.yaw=t.driver?0:this.yaw,this.events.push({type:"stand"})}move(t,e){let i=this.train,s=this.u+t,r=this.x+e;if(!i.blocked(s,r,mo)){this.u=s,this.x=r;return}if(!i.blocked(s,this.x,mo)){this.u=s;return}if(!i.blocked(this.u,r,mo)){this.x=r;return}t&&!i.blocked(this.u+t*.3,this.x,mo)&&(this.u+=t*.3),e&&!i.blocked(this.u,this.x+e*.3,mo)&&(this.x+=e*.3)}update(t,e,i){let s=this.train,r=i.sensitivity??1,o=(e.dx*e.sens+e.touch.lookX*t*2.2)*r,a=(e.dy*e.sens+e.touch.lookY*t*2.2)*r;e.touch.lookX=0,e.touch.lookY=0,this.events.length=0,this.zoomHeld=e.down("KeyZ")||i.zoomForced,e.wheel&&(this.zoomLevel=Dt(this.zoomLevel-e.wheel*.12,0,.8));let l=(this.zoomHeld?.72:0)+this.zoomLevel;this.zoomAmt=ln(this.zoomAmt||0,Dt(l,0,.88),8,t);let c=(i.baseFov??72)*(1-this.zoomAmt);this.fov=ln(this.fov,c,12,t);let h=Dt(this.fov/72,.25,1.1);if(this.mode==="chase")this.updateChase(t,e,o,a);else if(this.mode==="outside")this.updateOutside(t,e,o*h,a*h,i);else{if(this.yaw-=o*h,this.pitch=Dt(this.pitch-a*h,-1.45,1.45),this.mode==="seat"){let u=this.seat&&this.seat.driver?1.9:2.4;this.yaw=Dt(this.yaw,-u,u),this.pitch=Dt(this.pitch,-1,1.2)}this.yaw=((this.yaw+Math.PI)%J+J)%J-Math.PI,this.updateInside(t,e,i)}this.findPrompt(e,i)}updateInside(t,e,i){let s=this.train,r=e.down("ShiftLeft")||e.down("ShiftRight"),o=0,a=0;if(this.mode==="walk"){let l=(e.down("KeyW")||e.down("ArrowUp")?1:0)-(e.down("KeyS")||e.down("ArrowDown")?1:0)+-e.touch.my,c=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0)+(e.down("ArrowRight"),0)+e.touch.mx,h=(e.down("ArrowLeft")?1:0)-(e.down("ArrowRight")?1:0);this.yaw+=h*1.8*t;let u=Math.hypot(l,c),f=u>1?1/u:1,d=(r?ad:pg)*(i.cabinSpeedMul??1),p=Math.sin(this.yaw),x=Math.cos(this.yaw);o=(-p*l+x*c)*f*d,a=(-x*l-p*c)*f*d,this.vx=ln(this.vx,o,14,t),this.vu=ln(this.vu,a,14,t),this.move(this.vu*t,this.vx*t),this.jump===0&&e.hit("Space")&&!i.spaceIsBrake&&(this.vy=4.9,this.jump=.001,this.events.push({type:"jump"})),this.jump>0&&(this.vy-=17*t,this.jump+=this.vy*t,this.jump<=0&&(this.jump=0,this.vy=0,this.events.push({type:"land"})));let g=Math.hypot(this.vx,this.vu);this.walking=g>.4&&this.jump===0,this.bobAmt=ln(this.bobAmt,this.walking?Math.min(1,g/ad+.35):0,8,t);let m=this.bob;this.bob+=g*t*2.1,this.footstep=this.walking&&Math.floor(this.bob/Math.PI)!==Math.floor(m/Math.PI)}else this.vx=this.vu=0,this.walking=!1,this.footstep=!1,this.bobAmt=ln(this.bobAmt,0,8,t);this.poseInside(t,i)}poseInside(t,e){let i=this.train,s=e.time,r=Dt(Math.abs(i.v)/28,0,1);e.joints&&(this.bumpV-=e.joints*(.55+Math.random()*.35)*r),this.bumpV+=(-this.bump*160-this.bumpV*14)*t,this.bump+=this.bumpV*t,this.bump=Dt(this.bump,-.03,.03);let o=e.shake??0,a=Math.sin(s*1.7)*.004*r+Math.sin(s*29)*.0012*r*(1+o*3),l=(Math.sin(s*23)*.0016+Math.sin(s*41.3)*.001)*r*(1+o*3)+this.bump,c=Dt(i.v*i.v*i.curv,-3,3);this.roll=ln(this.roll,-c*.006+Math.sin(s*.9)*.0016*r,4,t);let h,u=this.x,f=this.u;if(this.mode==="seat")h=this.seat.y+.76;else{h=W+dg+this.jump;let x=Math.sin(this.bob)*.012*this.bobAmt;h+=Math.abs(Math.sin(this.bob))*.035*this.bobAmt,u+=x}let d=i.toWorld(f,u+a,h+l,this.camPos,this.camQuat);this.carIndex=d<0?this.carIndex:d;let p=this.yaw+(this.mode==="seat"&&this.seat?this.seat.yaw:0);wh.set(this.pitch,p,this.roll,"YXZ"),mg.setFromEuler(wh),this.camQuat.multiply(mg),this.inside=!0}updateChase(t,e,i,s){let r=this.train,o=this.chase;o.yaw-=i*1.2,o.pitch=Dt(o.pitch+s*1,-.2,1.25),e.wheel&&(o.dist=Dt(o.dist*(1+e.wheel*.1),8,90));let a=r.cars[2];Hi.copy(a.pos).addScaledVector(a.ay,2.6),o.init||(o.target.copy(Hi),o.init=!0),o.target.lerp(Hi,1-Math.exp(-14*t));let l=Math.cos(o.pitch),c=Math.sin(o.pitch);Eh.set(Math.sin(o.yaw)*l,c,Math.cos(o.yaw)*l).multiplyScalar(o.dist),Fa.copy(o.target).addScaledVector(a.ax,Eh.x).addScaledVector(a.ay,Eh.y).addScaledVector(a.az,Eh.z);let h=1,u=9;for(let p=1;p<=u;p++){let x=p/u,g=o.target.x+(Fa.x-o.target.x)*x,m=o.target.z+(Fa.z-o.target.z)*x;if(o.target.y+(Fa.y-o.target.y)*x<this.field.height(g,m)+1){h=Math.max(.1,(p-1.4)/u);break}}o.fr=o.fr===void 0?h:ln(o.fr,h,h<o.fr?22:2.5,t),this.camPos.copy(o.target).lerp(Fa,o.fr);let f=this.field.height(this.camPos.x,this.camPos.z)+1.1;this.camPos.y<f&&(this.camPos.y=f);let d=zM.lookAt(this.camPos,o.target,a.ay);this.camQuat.setFromRotationMatrix(d),this.inside=!1,this.walking=!1,this.footstep=!1,this.vx=this.vu=0}toggleChase(){this.mode==="chase"?this.mode=this.prevMode==="seat"&&this.seat?"seat":"walk":(this.mode==="walk"||this.mode==="seat")&&(this.prevMode=this.mode,this.mode="chase",this.chase.init=!1,this.chase.fr=void 0)}stationHere(){let t=this.track,e=this.train;if(Math.abs(e.v)>.25)return null;for(let i of t.stations){let s=t.delta(e.s,i.stopS);if(s>-70&&s<8)return i}return null}groundAt(t,e){let i=this.track,s=this._nr||(this._nr={d:0,s:0,y:0,lat:0,i:0});i.nearest(t,e,s);for(let r of i.stations){let o=i.delta(s.s,r.sc);if(Math.abs(o)<57&&s.lat>2&&s.lat<7.1)return s.y+1.1}return this.field.height(t,e)}exitTrain(t){let e=this.train,i=this.stationHere();if(!i)return!1;e.toWorld(t,3,1.1,Hi,null),this.world.copy(Hi),this.world.y=this.groundAt(Hi.x,Hi.z);let s=e.cars[e.carIndexAt(t)<0?0:e.carIndexAt(t)];return this.worldYaw=Math.atan2(-s.ax.x,-s.ax.z),this.mode="outside",this.seat&&(this.seat.taken=!1),this.seat=null,this.pitch=0,this.worldVy=0,this.events.push({type:"exit",station:i}),!0}boardTrain(){let t=this.train,e=null,i=1e9;for(let s of t.cars)for(let r of s.def.doors||[]){t.toWorld(s.u0+s.L/2+r,2.6,1.2,Hi,null);let o=Hi.distanceTo(this.world);o<i&&(i=o,e={u:s.u0+s.L/2+r})}return!e||i>4.5?!1:(this.placeAt(e.u,.7,Math.PI/2),this.mode="walk",this.events.push({type:"board"}),!0)}updateOutside(t,e,i,s,r){let o=e.down("ShiftLeft")||e.down("ShiftRight");this.yaw-=i,this.worldYaw-=i,this.pitch=Dt(this.pitch-s,-1.4,1.4);let a=(e.down("KeyW")||e.down("ArrowUp")?1:0)-(e.down("KeyS")||e.down("ArrowDown")?1:0)-e.touch.my,l=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0)+e.touch.mx,c=Math.hypot(a,l),h=c>1?1/c:1,u=o?ad:pg+.4,f=Math.sin(this.worldYaw),d=Math.cos(this.worldYaw),p=(-f*a+d*l)*h*u,x=(-d*a-f*l)*h*u;this.vx=ln(this.vx,p,12,t),this.vu=ln(this.vu,x,12,t);let g=this.world.x+this.vx*t,m=this.world.z+this.vu*t,y=this._nr||(this._nr={d:0,s:0,y:0,lat:0,i:0});this.track.nearest(g,m,y),Math.abs(y.lat)<1.9&&this.groundAt(g,m)<y.y+1&&(g=this.world.x,m=this.world.z);let b=this.stationHere()||this.nearestStation();if(b){let w=Math.round(this.track.wrap(b.sc)/this.track.ds)%this.track.n,v=g-this.track.px[w],M=m-this.track.pz[w];Math.hypot(v,M)>95&&(g=this.world.x,m=this.world.z,this.events.push({type:"toofar"}))}this.world.x=g,this.world.z=m;let _=this.groundAt(g,m);e.hit("Space")&&this.world.y<=_+.02&&(this.worldVy=5),this.worldVy-=17*t,this.world.y+=this.worldVy*t,this.world.y<_&&(this.world.y=_,this.worldVy=0),this.walking=Math.hypot(this.vx,this.vu)>.4&&this.world.y<=_+.05,this.bobAmt=ln(this.bobAmt,this.walking?1:0,8,t);let S=this.bob;this.bob+=Math.hypot(this.vx,this.vu)*t*2.1,this.footstep=this.walking&&Math.floor(this.bob/Math.PI)!==Math.floor(S/Math.PI),this.camPos.set(this.world.x,this.world.y+dg+Math.abs(Math.sin(this.bob))*.035*this.bobAmt,this.world.z),wh.set(this.pitch,this.worldYaw,0,"YXZ"),this.camQuat.setFromEuler(wh),this.inside=!1}nearestStation(){let t=this.track,e=null,i=1e9;for(let s of t.stations){let r=Math.round(t.wrap(s.sc)/t.ds)%t.n,o=Math.hypot(t.px[r]-this.world.x,t.pz[r]-this.world.z);o<i&&(i=o,e=s)}return e}findPrompt(t,e){this.prompt=null;let i=this.train;if(this.mode==="chase")return;if(this.mode==="outside"){this.nearestDoorDistance()<4.5&&(this.prompt={text:"Climb back aboard",key:"E",act:()=>this.boardTrain()});return}if(this.mode==="seat"){this.prompt={text:this.seat.driver?"Leave the driver\u2019s seat":"Stand up",key:"E",act:()=>this.stand()};return}let s=null,r=1e9,o=(l,c,h)=>{c<h&&c<r&&(r=c,s=l)};for(let l of i.seats()){if(l.taken||l.car!==this.carIndex)continue;let c=Math.hypot(l.u-this.u,l.x-this.x);o({text:l.driver?"Take the driver\u2019s seat":"Sit down",key:"E",act:()=>this.sit(l)},c,l.driver?1.25:1.3)}for(let l of i.interactables()){let c=Math.hypot(l.u-this.u,l.x-this.x);o({text:l.label,key:"E",act:()=>this.events.push({type:l.type,item:l})},c,l.r)}if(this.stationHere()&&this.x>.45){let l=i.cars[this.carIndex];for(let c of l.def.doors||[]){let h=l.u0+l.L/2+c,u=Math.abs(h-this.u);o({text:"Step out onto the platform",key:"E",act:()=>this.exitTrain(h)},u*.5,.75)}}this.prompt=s}nearestDoorDistance(){let t=this.train,e=1e9;for(let i of t.cars)for(let s of i.def.doors||[])t.toWorld(i.u0+i.L/2+s,2.6,1.2,Hi,null),e=Math.min(e,Hi.distanceTo(this.world));return e}};function OM(){let n=[];for(let e=0;e<10;e++){let i=e%2?.26:.58,s=Math.PI/2+e/10*Math.PI*2;n.push(new pt(Math.cos(s)*i,Math.sin(s)*i))}let t=new Ls(new gs(n),{depth:.2,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:1});return t.translate(0,0,-.1),t}var BM=[{car:0,x:-.6,y:2.3,z:3.2},{car:1,x:0,y:2.4,z:-6.2},{car:2,x:1,y:3,z:5.2},{car:3,x:-1.05,y:3.15,z:4.9},{car:4,x:0,y:2.8,z:7.7}],Ah=class{constructor(t,e,i){this.track=i,this.train=e,this.geo=OM(),this.mat=new nn({color:16765498,emissive:16751104,emissiveIntensity:.65}),this.items=[];let s=me(777),r=Bn(),o=i.L;for(let a=0;a<8;a++){let l=o*(a/8),c=o*((a+1)/8);for(let h=0;h<5;h++){let u=l+(c-l)*((h+.5)/5)+(s()-.5)*80;i.stationMask(u)>.2&&(u+=160),i.frameAt(u,r);let f=(s()-.5)*1.6,d=2.2+s()*1.2,p=r.pos.clone().addScaledVector(r.right,f).addScaledVector(r.up,d);this.items.push({kind:"rail",s:u,pos:p,got:!1,scale:1,fade:0,zone:a})}}i.stations.forEach((a,l)=>{let c=a.sc+(s()-.5)*50;i.frameAt(c,r);let h=r.pos.clone().addScaledVector(r.right,5).addScaledVector(r.up,2.4);this.items.push({kind:"platform",s:c,pos:h,got:!1,scale:1,fade:0,zone:l,station:l})}),this.mesh=new fi(this.geo,this.mat,this.items.length),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,t.add(this.mesh),this.inside=BM.map(a=>{let l=new de(this.geo,this.mat);return l.scale.setScalar(.5),l.position.set(a.x,a.y,a.z),e.cars[a.car].group.add(l),{...a,mesh:l,got:!1,fade:0}}),this.total=this.items.length+this.inside.length,this.count=0,this.burst=new po(80,16765498),t.add(this.burst.points),this.dummy=new yn,this.events=[]}reset(){for(let t of this.items)t.got=!1,t.scale=1;for(let t of this.inside)t.got=!1,t.mesh.visible=!0,t.mesh.scale.setScalar(.5);this.count=0}collect(t,e){for(let i=0;i<12;i++){let s=Math.random()*Math.PI*2,r=(Math.random()-.3)*3;this.burst.emit(t.x,t.y,t.z,Math.cos(s)*4,r+2,Math.sin(s)*4,.9,.5,.2,.95)}this.count++,this.events.push({type:"star",n:this.count})}update(t,e,i){let s=this.track,r=this.train;this.events.length=0;let o=this.dummy,a=0;for(let l of this.items){if(!l.got)if(l.kind==="rail"){let h=s.delta(r.s,l.s);Math.abs(h)<3.6&&i.mode!=="outside"&&(l.got=!0,this.collect(l.pos,l.zone))}else i.mode==="outside"&&l.pos.distanceToSquared(i.camPos)<2.6*2.6&&(l.got=!0,this.collect(l.pos,l.zone));l.scale=l.got?Math.max(0,l.scale-t*5):Math.min(1,l.scale+t*3),o.position.copy(l.pos),o.position.y+=Math.sin(e*2+a)*.14,o.rotation.set(0,e*1.7+a*.9,Math.sin(e+a)*.1);let c=l.scale*(1+.06*Math.sin(e*5+a));o.scale.setScalar(c*1),o.updateMatrix(),this.mesh.setMatrixAt(a++,o.matrix)}if(this.mesh.instanceMatrix.needsUpdate=!0,i.inside&&i.mode!=="chase")for(let l of this.inside){if(l.got)continue;let c=r.cars[l.car],h=c.u0+c.L/2+l.z;if(Math.hypot(i.u-h,i.x-l.x)<.95&&Math.abs(1.2+1.62+i.jump-l.y)<1.5){l.got=!0,l.mesh.visible=!1;let u=new L(l.x,l.y,l.z).applyMatrix4(c.mat);this.collect(u,0)}}for(let l of this.inside)l.got||(l.mesh.rotation.y=e*1.7,l.mesh.position.y=l.y+Math.sin(e*2+l.z)*.06);return this.burst.update(t),this.events}};var Rh=[14703175,4165592,15909424,5223543,11561686,15764028,2795424,15231651,8031487,13228362],gg=[2899546,4864556,3689016,5909566,3947592,6969916],xg=[15911328,14723450,12946012,9394746,16177080,7029544],yg=[2759956,5913122,13211178,14211288,9054746,1710626,15118410],ld=["Lovely train, lovely day!","Toot the whistle again! My tea wobbles.","You\u2019re doing great, driver!","Have you tried the jukebox?","Psst\u2026 golden stars are hidden aboard.","I\u2019d ride this loop forever.","Choo choo! (Sorry. I can\u2019t help it.)","Mind the gap between the carriages!","Is it just me, or is the engine singing?","Seat 14B has the best view. Don\u2019t tell anyone.","I packed seven sandwiches. Want one?"],kM=[["Fresh pine air! Open the window wider.","I saw a deer back there. Or a very tall dog."],["The whole forest is on fire! The good kind.","Pumpkin pie waits in Amber Hollow!"],["Brrr! Is that the aurora? It\u2019s dancing!","Don\u2019t lick the window. Trust me."],["Those rocks look like layered cake.","A hundred degrees of pure sunshine!"],["Sunset over the sea. Best seat in the house.","I can smell salt and mangoes."],["Gumdrop hills?! I\u2019m having second breakfast.","A rainbow gate! Make a wish!"],["The city never sleeps, and neither does the neon.","Hold your hat, it\u2019s a very tall viaduct."],["Did that ghost just wave at me?","Boo-tiful night for a ride."]];function HM(n,t){let e=new $;switch(e.sphere(0,.16,0,.16,n.skin,1,1,1.05,1),e.box(-.075,.2,-.145,-.045,.235,-.12,1776418),e.box(.045,.2,-.145,.075,.235,-.12,1776418),e.box(-.02,.14,-.165,.02,.18,-.14,n.skin),e.box(-.05,.085,-.15,.05,.1,-.135,9058874),n.hat){case"cap":e.cyl(0,.3,0,.17,.17,.08,10,n.accent),e.box(-.12,.27,-.28,.12,.3,-.12,n.accent);break;case"top":e.cyl(0,.3,0,.2,.2,.03,10,1908260),e.cyl(0,.43,0,.12,.12,.26,10,1908260),e.cyl(0,.34,0,.125,.125,.05,10,n.accent);break;case"beanie":e.add(new an(.175,10,6,0,J,0,Math.PI/2),G(0,.2,0),n.accent),e.sphere(0,.39,0,.05,16777215,0);break;case"cone":e.cone(0,.42,0,.17,.3,8,n.accent),e.sphere(0,.58,0,.04,16769658,0);break;case"chef":e.cyl(0,.32,0,.15,.15,.12,10,16777215),e.sphere(0,.43,0,.18,16777215,1,1,.7,1);break;case"bow":e.add(new ve(.06,.12,5),G(-.09,.34,0,0,0,Math.PI/2),n.accent),e.add(new ve(.06,.12,5),G(.09,.34,0,0,0,-Math.PI/2),n.accent),e.sphere(0,.34,0,.04,n.accent,0),e.add(new an(.168,10,6,0,J,0,Math.PI*.45),G(0,.17,.005),n.hair);break;default:e.add(new an(.168,10,6,0,J,0,Math.PI*.5),G(0,.17,.01),n.hair),e.box(-.17,.1,0,.17,.25,.14,n.hair)}return e.build()}function GM(n){let t=new $,e=n.shirt,i=n.pants;if(n.sitting){t.box(-.2,0,-.1,.2,.58,.12,e),t.box(-.19,-.1,-.5,-.02,.07,.1,i),t.box(.02,-.1,-.5,.19,.07,.1,i),t.box(-.19,-.5,-.5,-.03,-.1,-.34,i),t.box(.03,-.5,-.5,.19,-.1,-.34,i),t.box(-.2,-.54,-.55,-.02,-.46,-.32,2763312),t.box(.02,-.54,-.55,.2,-.46,-.32,2763312);for(let s of[-1,1])t.box(s*.255-.045,.05,-.32,s*.255+.045,.52,-.1,e)}else{t.box(-.2,.74,-.11,.2,1.35,.11,e),t.box(-.19,0,-.09,-.02,.78,.09,i),t.box(.02,0,-.09,.19,.78,.09,i),t.box(-.2,0,-.17,-.02,.07,.1,2763312),t.box(.02,0,-.17,.2,.07,.1,2763312);for(let s of[-1,1])t.box(s*.255-.045,.76,-.06,s*.255+.045,1.32,.06,e);t.box(-.2,.74,-.115,.2,.84,.115,2763312)}return n.scarf&&t.box(-.2,n.sitting?.5:1.27,-.12,.2,n.sitting?.6:1.37,.12,n.accent),n.apron&&t.box(-.2,n.sitting?0:.76,-.125,.2,n.sitting?.4:1.2,-.1,16777215),t.build()}var cd=class{constructor(t,e,i){this.def=t,this.car=i;let s=t.rng,r={shirt:t.shirt??Rh[s()*Rh.length|0],pants:gg[s()*gg.length|0],skin:xg[s()*xg.length|0],hair:yg[s()*yg.length|0],accent:Rh[s()*Rh.length|0],hat:t.hat??["none","none","cap","top","beanie","cone","bow"][s()*7|0],sitting:t.seated,scarf:t.scarf??s()<.25,apron:t.apron};this.group=new ze,this.group.position.set(t.x,t.y,t.z),this.group.rotation.y=t.yaw;let o=t.scale??1;if(this.group.scale.setScalar(o),this.bodyMesh=new de(GM(r),e),this.bodyMesh.castShadow=!0,this.headPivot=new ze,this.headPivot.position.set(0,t.seated?.62:1.38,0),this.headMesh=new de(HM(r,s),e),this.headMesh.castShadow=!0,this.headPivot.add(this.headMesh),this.group.add(this.bodyMesh,this.headPivot),t.shovel){let a=new $;a.box(-.02,0,-.9,.02,.04,.05,8017464),a.box(-.12,-.02,-1.15,.12,.03,-.88,9080729),this.shovel=new de(a.build(),e),this.shovel.position.set(0,.85,-.18),this.group.add(this.shovel)}this.phase=s()*20,this.lineIdx=s()*1e3|0,this.lookAmt=0,this.baseHeadY=this.headPivot.position.y,this.worldHead=new L,this.name=t.name,this.lines=t.lines,this.sitting=!!t.seated,this.u=t.u,this.xx=t.x0,this.bubbleUntil=0}},Ch=class{constructor(t){this.train=t,this.npcs=[],this.rng=me(4242);let e=this.rng,i=t.seats().filter(c=>!c.driver),s=(c,h,u=()=>!0)=>{let f=i.filter(d=>d.car===c&&!d.taken&&u(d));for(let d=f.length-1;d>0;d--){let p=e()*(d+1)|0;[f[d],f[p]]=[f[p],f[d]]}return f.slice(0,h)},r=["Maple","Pip","Mrs. Quill","Otto","Juniper","Baxter","Coco","Ferdinand","Wren","Sprout","Gus","Bea","Mabel","Fitz","Nori","Tuck","Olive","Rufus","Dot","Ziggy"],o=0,a=(c,h,u={})=>{c.taken=!0;let f=t.cars[c.car],d=e()<.18;this.add(c.car,{rng:me(Math.floor(e()*1e9)),seated:!0,x:c.x,y:c.y,z:c.u-(f.u0+f.L/2),yaw:c.yaw,name:r[o++%r.length],lines:h||ld,scale:d?.78:1,...u})};for(let c of s(1,12))a(c);for(let c of s(2,4))a(c);for(let c of s(3,3))a(c);for(let c of s(4,2))a(c);let l=(c,h,u,f,d)=>{let p=t.cars[c];this.add(c,{rng:me(Math.floor(e()*1e9)),seated:!1,x:h,y:W,z:u,yaw:f,name:r[o++%r.length],...d})};l(2,.34,5.2,-Math.PI/2,{name:"Chef Basil",hat:"chef",apron:!0,shirt:16777215,lines:["Fresh soup! Hot! Don\u2019t touch! Yes touch! Okay no.","Today\u2019s special: mystery stew with extra mystery.","Press E at the counter for a snack!"]}),l(0,.78,-1.15,Math.PI,{name:"Stoker Bob",hat:"cap",shirt:6969930,shovel:!0,lines:["More coal! The engine\u2019s hungry.","Pressure\u2019s good, boss. Keep her steady.","Press H to whistle! Hands on the cord."]}),l(3,.1,2.3,Math.PI*.6,{name:"DJ Jules",hat:"beanie",shirt:11561686,lines:["The jukebox has five moods. Press E!","This one\u2019s a banger, and I\u2019m the only judge."]}),l(4,.55,7.35,0,{name:"Lens Larry",hat:"cap",lines:["Say cheese\u2026 to the whole valley!","Hold Z to zoom \u2014 try the far mountains.","Press E on the deck for the big binoculars!"]}),l(1,-.86,-6.75,-Math.PI/2,{name:"Conductor Cleo",hat:"top",shirt:2372170,scarf:!0,lines:["Tickets, please! \u2026Oh, you\u2019re the driver. Carry on!","Next stop is on the map in the lounge.","Mind the platform edge, and the platform edge\u2019s edge."]}),this.train.npcBlockers=[];for(let c of this.npcs)c.sitting||this.train.npcBlockers.push(c);this.current=null,this.bubble=null}add(t,e){let i=this.train.cars[t];e.u=i.u0+i.L/2+e.z,e.x0=e.x;let s=new cd(e,this.train.mat,t);i.group.add(s.group),this.npcs.push(s)}update(t,e,i,s,r){let o=this.train,a=null,l=1e9,c=0,h=0;for(let x=0;x<s.length;x++)s[x]>h&&(h=s[x],c=x);for(let x of this.npcs){x.phase+=t;let g=x.phase;x.bodyMesh.position.y=Math.sin(g*1.9)*.004,x.shovel&&(x.bodyMesh.rotation.x=Math.sin(g*2.4)*.14,x.shovel.position.z=-.18-Math.max(0,Math.sin(g*2.4))*.25,x.shovel.rotation.x=Math.sin(g*2.4)*.5);let m=Math.sin(g*.45)*.55+Math.sin(g*1.3)*.12,y=Math.sin(g*.8)*.06,b=i.x-x.def.x0,_=i.u-x.def.u,S=Math.hypot(b,_),w=i.inside&&S<3.6;if(x.lookAmt=ln(x.lookAmt,w?1:0,4,t),x.lookAmt>.01){let v=b,M=_,R=Math.atan2(-v,-M)-x.def.yaw;R=Math.atan2(Math.sin(R),Math.cos(R)),m=Qt(m,Dt(R,-1.1,1.1),x.lookAmt)}if(x.headPivot.rotation.y=m,x.headPivot.rotation.x=y,i.inside&&i.mode!=="chase"&&S<2.6){let v=i.yaw+(i.seat?i.seat.yaw:0),M=-Math.sin(v),A=-Math.cos(v),R=-b/Math.max(S,.001),C=-_/Math.max(S,.001);M*R+A*C>.35&&S<l&&(l=S,a=x)}}if(a!==this.current&&(this.current=a,a&&a.lineIdx++),this.current&&r&&this.current.lineIdx++,!this.current)return null;let u=this.current,f=u.lines&&u.lines!==ld?u.lines:null,d=kM[c],p;if(f)p=f[u.lineIdx%f.length];else{let x=u.lineIdx%2===0?d:ld;p=x[(u.lineIdx>>1)%x.length]}return u.headMesh.getWorldPosition(u.worldHead),u.worldHead.addScaledVector(o.cars[u.car].ay,.42*(u.def.scale??1)),{npc:u,text:p,name:u.name,pos:u.worldHead}}};var vg=[[.07,.12,.7,.55,[1,.96,.72]],[.2,.85,1.7,.95,[.95,.5,.16]],[.1,1.15,.9,.95,[1,1,1]],[.12,.04,1.3,.35,[.92,.72,.46]],[.11,.1,.9,.45,[1,.82,.62]],[.2,.55,1.5,.95,[1,.5,.8]],[.1,-.4,.6,.7,[.4,.9,1]],[.17,0,2,1,[.65,1,.5]]],VM=`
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
}`,WM=`
varying vec3 vCol;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.2, d) * vA;
  if (a < 0.02) discard;
  gl_FragColor = vec4(vCol, a);
}`,Ph=class{constructor(t=1500){let e=new Float32Array(t*4);for(let r=0;r<t*4;r++)e[r]=Math.random();let i=new Ge;i.setAttribute("position",new ye(new Float32Array(t*3),3)),i.setAttribute("aSeed",new ye(e,4));let s=vg.map(r=>new L(...r[4]));this.mat=new fn({vertexShader:VM,fragmentShader:WM,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCam:{value:new L},uPx:{value:600},uBox:{value:new L(56,28,56)},uVis:{value:1},uW:{value:new Array(8).fill(0)},uCol:{value:s},uP:{value:vg.map(r=>new en(r[0],r[1],r[2],r[3]))}}}),this.points=new ir(i,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=9}update(t,e,i,s,r=1){let o=this.mat.uniforms;o.uTime.value=t,o.uCam.value.copy(e),o.uPx.value=s,o.uVis.value=r;for(let a=0;a<8;a++)o.uW.value[a]=i[a]}};var Ua={major:[0,2,4,5,7,9,11],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],phrygian:[0,1,3,5,7,8,10],mixolydian:[0,2,4,5,7,9,10],pent:[0,2,4,7,9],minorpent:[0,3,5,7,10]},za=n=>440*Math.pow(2,(n-69)/12),_g=[{name:"Journey",desc:"The land\u2019s own music"},{name:"Lofi Rails",desc:"Slow and cosy"},{name:"Arcade Express",desc:"Chiptune sparkle"},{name:"Grand Orchestra",desc:"Big warm strings"},{name:"Quiet",desc:"Just the train"}],Ih=class{constructor(){this.ctx=null,this.on=!1,this.musicVol=.55,this.sfxVol=.9,this.mood=0,this.horn=!1,this.bellOn=!1,this.nextBell=0,this.nextAmbient=[],this.musicStep=0,this.musicTime=0,this.zone=0,this.weights=new Float32Array(8),this.rng=Math.random,this.lastMelody=4,this.muted=!1}start(){if(this.ctx)return this.ctx.resume(),!0;let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;let e=this.ctx=new t;this.on=!0;let i=e.createGain();i.gain.value=.9;let s=e.createDynamicsCompressor();s.threshold.value=-14,s.ratio.value=4,s.attack.value=.01,s.release.value=.2,i.connect(s),s.connect(e.destination),this.out=i;let r=e.sampleRate*2;this.noiseBuf=e.createBuffer(1,r,e.sampleRate);let o=this.noiseBuf.getChannelData(0);for(let m=0;m<r;m++)o[m]=Math.random()*2-1;this.pinkBuf=e.createBuffer(1,r,e.sampleRate);let a=this.pinkBuf.getChannelData(0),l=0,c=0,h=0;for(let m=0;m<r;m++){let y=Math.random()*2-1;l=.99765*l+y*.099046,c=.963*c+y*.2965164,h=.57*h+y*1.0526913,a[m]=(l+c+h+y*.1848)*.2}this.worldBus=e.createGain(),this.worldFilter=e.createBiquadFilter(),this.worldFilter.type="lowpass",this.worldFilter.frequency.value=9e3,this.worldBus.connect(this.worldFilter),this.worldFilter.connect(i),this.sfxBus=e.createGain(),this.sfxBus.gain.value=this.sfxVol,this.sfxBus.connect(i),this.musicBus=e.createGain(),this.musicBus.gain.value=this.musicVol,this.musicBus.connect(i),this.reverb=e.createConvolver();let u=Math.floor(e.sampleRate*2.2),f=e.createBuffer(2,u,e.sampleRate);for(let m=0;m<2;m++){let y=f.getChannelData(m);for(let b=0;b<u;b++)y[b]=(Math.random()*2-1)*Math.pow(1-b/u,2.6)}this.reverb.buffer=f,this.wet=e.createGain(),this.wet.gain.value=0,this.reverb.connect(this.wet),this.wet.connect(i),this.sendWorld=e.createGain(),this.sendWorld.gain.value=.5,this.worldBus.connect(this.sendWorld),this.sendWorld.connect(this.reverb),this.sendMusic=e.createGain(),this.sendMusic.gain.value=.25,this.musicBus.connect(this.sendMusic),this.sendMusic.connect(this.reverb),this.sendSfx=e.createGain(),this.sendSfx.gain.value=.35,this.sfxBus.connect(this.sendSfx),this.sendSfx.connect(this.reverb);let d=(m,y,b,_,S,w)=>{let v=e.createBufferSource();v.buffer=m,v.loop=!0;let M=e.createBiquadFilter();M.type=y,M.frequency.value=b,M.Q.value=_;let A=e.createGain();return A.gain.value=S,v.connect(M),M.connect(A),A.connect(w),v.start(0,Math.random()*1.5),{s:v,f:M,g:A}};this.wind=d(this.pinkBuf,"bandpass",700,.7,0,this.worldBus),this.rumble=d(this.pinkBuf,"lowpass",160,.7,0,this.worldBus),this.hiss=d(this.noiseBuf,"highpass",5500,.5,0,this.worldBus),this.squeal=d(this.noiseBuf,"bandpass",3100,9,0,this.worldBus),this.brakeSq=d(this.noiseBuf,"bandpass",4200,12,0,this.worldBus);let p=e.createOscillator();p.type="sawtooth",p.frequency.value=48;let x=e.createOscillator();x.type="square",x.frequency.value=24;let g=e.createBiquadFilter();return g.type="lowpass",g.frequency.value=140,this.drone=e.createGain(),this.drone.gain.value=0,p.connect(g),x.connect(g),g.connect(this.drone),this.drone.connect(this.worldBus),p.start(),x.start(),this.droneO=[p,x],this.beds={},this.beds.wave=d(this.pinkBuf,"lowpass",500,.5,0,this.worldBus),this.beds.howl=d(this.pinkBuf,"bandpass",520,3,0,this.worldBus),this.beds.cricket=(()=>{let m=e.createOscillator();m.type="sine",m.frequency.value=4400;let y=e.createOscillator();y.type="square",y.frequency.value=18;let b=e.createGain();b.gain.value=.5;let _=e.createGain();_.gain.value=0;let S=e.createGain();return S.gain.value=.5,y.connect(b),b.connect(S.gain),m.connect(S),S.connect(_),_.connect(this.worldBus),m.start(),y.start(),{g:_,o:m,am:y}})(),this.beds.city=(()=>{let m=e.createOscillator();m.type="sawtooth",m.frequency.value=55;let y=e.createOscillator();y.type="sawtooth",y.frequency.value=55.7;let b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=260;let _=e.createGain();return _.gain.value=0,m.connect(b),y.connect(b),b.connect(_),_.connect(this.worldBus),m.start(),y.start(),{g:_}})(),this.nextAmbient=Array(8).fill(1),this.musicTime=e.currentTime+.3,this.bellTime=0,!0}setVolumes(t,e){this.musicVol=t,this.sfxVol=e,this.ctx&&(this.musicBus.gain.setTargetAtTime(this.muted?0:t,this.ctx.currentTime,.05),this.sfxBus.gain.setTargetAtTime(this.muted?0:e,this.ctx.currentTime,.05))}noise(t,e,i,s,r,o,a,l,c,h=.002){let u=this.ctx,f=u.createBufferSource();f.buffer=t||this.noiseBuf;let d=u.createBiquadFilter();d.type=s,d.Q.value=a,d.frequency.setValueAtTime(r,e),o!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(20,o),e+i);let p=u.createGain();p.gain.setValueAtTime(1e-4,e),p.gain.linearRampToValueAtTime(l,e+h),p.gain.exponentialRampToValueAtTime(1e-4,e+i),f.connect(d),d.connect(p),p.connect(c||this.sfxBus),f.start(e,Math.random()*1.2,i+.05)}tone(t,e,i,s,r,o,a,l=.005,c=null){let h=this.ctx,u=h.createOscillator();u.type=r,u.frequency.setValueAtTime(e,t),i!==e&&u.frequency.exponentialRampToValueAtTime(i,t+s);let f=h.createGain();return f.gain.setValueAtTime(1e-4,t),f.gain.linearRampToValueAtTime(o,t+l),f.gain.exponentialRampToValueAtTime(1e-4,t+(c??s)),u.connect(f),f.connect(a||this.sfxBus),u.start(t),u.stop(t+(c??s)+.05),u}chuff(t=1){if(!this.on)return;let e=this.ctx.currentTime;this.noise(this.noiseBuf,e,.16,"bandpass",900,380,.8,.55*t,this.worldBus,.004),this.tone(e,78,40,.14,"sine",.5*t,this.worldBus,.004)}clack(t=1){if(!this.on)return;let e=this.ctx.currentTime;this.noise(this.noiseBuf,e,.05,"bandpass",1900,900,2,.5*t,this.worldBus,.001),this.tone(e,130,60,.07,"sine",.35*t,this.worldBus,.002),this.noise(this.noiseBuf,e+.075,.045,"bandpass",2100,1e3,2,.35*t,this.worldBus,.001)}step(t="wood",e=1){if(!this.on)return;let i=this.ctx.currentTime,s=t==="stone";this.noise(this.noiseBuf,i,s?.05:.08,"lowpass",s?2200:700+Math.random()*200,300,.7,.28*e,this.sfxBus,.002),this.tone(i,s?180:110,60,.07,"sine",.16*e,this.sfxBus)}jump(){this.on&&this.noise(this.noiseBuf,this.ctx.currentTime,.1,"bandpass",600,1400,1,.16,this.sfxBus)}land(){this.step("wood",1.4)}click(){if(!this.on)return;let t=this.ctx.currentTime;this.tone(t,900,1300,.06,"triangle",.14,this.sfxBus)}pop(){if(!this.on)return;let t=this.ctx.currentTime;this.tone(t,300,800,.1,"sine",.25,this.sfxBus)}star(t=0){if(!this.on)return;let e=this.ctx.currentTime,i=880*Math.pow(2,t%7/12);this.tone(e,i,i,.35,"triangle",.22,this.sfxBus,.004,.35),this.tone(e+.07,i*1.5,i*1.5,.4,"sine",.18,this.sfxBus,.004,.4),this.tone(e+.14,i*2,i*2,.5,"sine",.14,this.sfxBus,.004,.5)}chime(t){if(!this.on)return;let e=this.ctx.currentTime;(t>=3?[0,4,7,12,16]:t===2?[0,4,7,12]:t===1?[0,4,7]:[0,-3]).forEach((s,r)=>this.tone(e+r*.11,523*Math.pow(2,s/12),523*Math.pow(2,s/12),.6,"triangle",.2,this.sfxBus,.004,.7))}ding(){if(!this.on)return;let t=this.ctx.currentTime;for(let[e,i]of[[1318,.2],[2093,.1],[3136,.06]])this.tone(t,e,e,1.2,"sine",i,this.sfxBus,.002,1.2)}bellHit(t=1){let e=this.ctx.currentTime;for(let[i,s,r]of[[820,.22,1],[1290,.14,.7],[2330,.08,.45],[3410,.04,.3]])this.tone(e,i,i*.998,r,"sine",s*t,this.worldBus,.001,r);this.noise(this.noiseBuf,e,.03,"highpass",4e3,4e3,.5,.1*t,this.worldBus,.001)}setHorn(t){if(!this.on||t===this.horn)return;this.horn=t;let e=this.ctx,i=e.currentTime;if(t){let s=e.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(.5,i+.06);let r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=2400,r.connect(s),s.connect(this.worldBus);let o=[];for(let[h,u,f]of[[392,"sawtooth",.5],[494,"sawtooth",.45],[588,"triangle",.4],[196,"sine",.5]]){let d=e.createOscillator();d.type=u,d.frequency.setValueAtTime(h*.93,i),d.frequency.linearRampToValueAtTime(h,i+.12);let p=e.createGain();p.gain.value=f;let x=e.createOscillator();x.frequency.value=5.2;let g=e.createGain();g.gain.value=h*.004,x.connect(g),g.connect(d.frequency),d.connect(p),p.connect(r),d.start(i),x.start(i),o.push(d,x)}let a=e.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=2200,l.Q.value=1.2;let c=e.createGain();c.gain.value=.12,a.connect(l),l.connect(c),c.connect(s),a.start(i),o.push(a),this.hornNode={g:s,oscs:o}}else if(this.hornNode){let{g:s,oscs:r}=this.hornNode;s.gain.cancelScheduledValues(i),s.gain.setValueAtTime(s.gain.value,i),s.gain.exponentialRampToValueAtTime(1e-4,i+.35);for(let o of r)o.stop(i+.4);this.hornNode=null}}setBell(t){this.bellOn=t,t&&(this.nextBell=0)}toast(){this.pop()}update(t,e){if(!this.on)return;let i=this.ctx,s=i.currentTime,r=Math.abs(e.speed),o=r/30,a=e.inside?.5:1,l=(u,f)=>u.g.gain.setTargetAtTime(f,s,.12);l(this.wind,Dt(o*o*.5+o*.1,0,.65)*a*(e.deck?1.6:1)),this.wind.f.frequency.setTargetAtTime(400+r*22,s,.2),l(this.rumble,Dt(o*.32+.02+e.throttle*.08,0,.5)*(e.inside?1:.8)),l(this.hiss,Dt(o*o*.1,0,.14)*a),l(this.squeal,e.squeal*.2*(e.inside?.6:1)),this.squeal.f.frequency.setTargetAtTime(2800+Math.sin(s*3.1)*300+r*20,s,.1),l(this.brakeSq,Dt(e.brake*(r>.5?1:0)*Dt(r/8,0,1),0,1)*.14),this.brakeSq.f.frequency.setTargetAtTime(3600+(1-Dt(r/20,0,1))*1800,s,.1);let c=(.05+.18*e.throttle+.04*o)/(1+e.playerU/30);this.drone.gain.setTargetAtTime(c,s,.15),this.droneO[0].frequency.setTargetAtTime(44+r*.9+e.throttle*10,s,.2),this.droneO[1].frequency.setTargetAtTime(22+r*.45+e.throttle*5,s,.2),this.worldFilter.frequency.setTargetAtTime(e.inside?6200:14e3,s,.25),this.wet.gain.setTargetAtTime(e.enclosure*.65,s,.2);let h=e.weights;this.beds.wave.g.gain.setTargetAtTime(h[4]*.2*(.6+.4*Math.sin(s*.6))+0,s,.5),this.beds.wave.f.frequency.setTargetAtTime(380+300*Math.sin(s*.55),s,.3),this.beds.howl.g.gain.setTargetAtTime((h[2]*.22+h[3]*.08+h[7]*.06)*(.6+.4*Math.sin(s*.37)),s,.6),this.beds.howl.f.frequency.setTargetAtTime(380+200*Math.sin(s*.21+1)+h[2]*200,s,.4),this.beds.cricket.g.gain.setTargetAtTime((h[7]*.025+h[3]*.012)*(1-e.enclosure),s,.6),this.beds.cricket.am.frequency.setTargetAtTime(h[7]>h[3]?17:36,s,1),this.beds.city.g.gain.setTargetAtTime(h[6]*.12,s,.6);for(let u=0;u<8;u++)h[u]<.3||e.enclosure>.5||(this.nextAmbient[u]-=t,this.nextAmbient[u]<=0&&(this.nextAmbient[u]=this.ambientEvent(u,s)));this.bellOn&&(this.nextBell-=t,this.nextBell<=0&&(this.nextBell=.5,this.bellHit(.8/(1+e.playerU/40)))),this.weights=h,this.scheduleMusic(e)}ambientEvent(t,e){let i=Math.random,s=this.worldBus;switch(t){case 0:case 1:{let r=2+Math.floor(i()*4),o=t===0?2600+i()*1800:1500+i()*900;for(let a=0;a<r;a++)this.tone(e+a*.12,o*(.9+i()*.3),o*(1.1+i()*.5),.09,"sine",t===0?.05:.04,s,.01);return 1.2+i()*3.2}case 2:for(let r=0;r<3;r++)this.tone(e+r*.22,1600*Math.pow(2,[0,4,7][r]/12)*(i()<.5?1:2),1600*Math.pow(2,[0,4,7][r]/12),1.4,"sine",.025,s,.02);return 4+i()*6;case 3:return this.tone(e,2200,1100,.7,"sawtooth",.025,s,.1),5+i()*8;case 4:return this.tone(e,1700,900,.5,"triangle",.045,s,.05),this.tone(e+.5,1500,800,.45,"triangle",.035,s,.05),3+i()*6;case 5:{let r=Ua.pent;for(let o=0;o<3;o++)this.tone(e+o*.1,za(84+r[Math.floor(i()*5)]),za(84+r[Math.floor(i()*5)]),.5,"sine",.04,s,.004);return 1.5+i()*3}case 6:return this.tone(e,420,420,.25,"square",.02,s,.02),this.tone(e+.35,330,330,.3,"square",.02,s,.02),6+i()*9;default:return i()<.55?(this.tone(e,360,330,.4,"sine",.06,s,.06),this.tone(e+.55,290,260,.6,"sine",.06,s,.06)):(this.tone(e,300,900,1.6,"sine",.035,s,.4,1.7),this.tone(e,303,912,1.6,"sine",.03,s,.4,1.7)),4+i()*7}}scheduleMusic(t){let e=this.ctx;if(this.mood===4)return;let i=0,s=0;for(let m=0;m<8;m++)t.weights[m]>s&&(s=t.weights[m],i=m);i!==this.zone&&s>.55&&(this.zone=i);let r=vn[this.zone].music,{root:o,scale:a,bpm:l,wave:c,pad:h}=r,u=Ua[a],f=1;this.mood===1?(l*=.72,u=Ua.dorian,c="triangle",h="warm",f=.9):this.mood===2?(l=Math.max(l*1.5,128),u=Ua.pent,c="square",h="dry",f=.55):this.mood===3&&(l*=.85,u=Ua.major,c="sawtooth",h="warm",f=.8);let d=60/l,p=d/2,x=e.currentTime+.4;this.musicTime<e.currentTime-.5&&(this.musicTime=e.currentTime+.1);let g=0;for(;this.musicTime<x&&g++<16;){let m=this.musicTime,y=this.musicStep%16,b=Math.floor(this.musicStep/8),S=[0,5,3,4][b%4],w=M=>u[(S+M)%u.length]+12*Math.floor((S+M)/u.length);if(y%8===0){let M=d*4*.98;for(let R of[0,2,4]){let C=za(o+12+w(R)),D=e.createOscillator();D.type=this.mood===3?"sawtooth":h==="glass"?"sine":"triangle",D.frequency.value=C;let U=e.createBiquadFilter();U.type="lowpass",U.frequency.value=this.mood===3?1400:900;let I=e.createGain();I.gain.setValueAtTime(1e-4,m),I.gain.linearRampToValueAtTime(.06*f,m+M*.35),I.gain.linearRampToValueAtTime(1e-4,m+M),D.connect(U),U.connect(I),I.connect(this.musicBus),D.start(m),D.stop(m+M+.05)}let A=za(o-12+w(0));this.tone(m,A,A,d*1.9,"sine",.17*f,this.musicBus,.01,d*1.9)}y%4===0&&(this.mood===2||vn[this.zone].music.bpm>=90)&&y%8!==7&&this.tone(m,110,45,.16,"sine",.14*f,this.musicBus,.002),(this.mood===2||vn[this.zone].music.bpm>=90)&&y%2===1&&this.noise(this.noiseBuf,m,.04,"highpass",7e3,7e3,.5,.025*f,this.musicBus,.001);let v=y%2===0?.62:.34;if(Math.random()<v*(this.mood===2?1.3:1)){let M=this.lastMelody+(Math.random()<.5?-1:1)*(Math.random()<.25?2:1);Math.random()<.08&&(M=w(Math.floor(Math.random()*3)*2)%7+7),M=Dt(M,2,12),this.lastMelody=M;let A=o+24+u[M%u.length]+12*Math.floor(M/u.length)-12,R=za(A),C=p*(Math.random()<.3?3.2:1.6),D=this.mood===2?"square":c==="sawtooth"?"triangle":c;this.tone(m,R,R,C,D,(this.mood===2?.045:.085)*f,this.musicBus,.01,C),this.mood===1&&Math.random()<.3&&this.tone(m+p*.5,R*2,R*2,C*.6,"sine",.03,this.musicBus,.01,C*.6)}this.musicTime+=p,this.musicStep++}}nextMood(){return this.mood=(this.mood+1)%_g.length,_g[this.mood]}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.resume()}};var te=n=>document.getElementById(n),Lh=class{constructor(t){this.track=t,this.hintTimer=0,this.hintMode="",this.lastBanner=-1,this.mapTimer=0,this.mm=te("mm"),this.mmCtx=this.mm.getContext("2d"),this.route=new fo(t,380,300,{pad:22,line:9,station:8}),this.bubble=te("bubble"),this.el={kmh:te("v-kmh"),thr:document.querySelector("#m-thr i"),brk:document.querySelector("#m-brk i"),lamp:te("l-lamp"),auto:te("l-auto"),rev:te("l-rev"),bell:te("l-bell"),prompt:te("prompt"),ptext:te("p-text"),hint:te("hint"),cross:te("cross"),nName:te("n-name"),nTitle:te("n-title"),nBar:te("n-bar"),sCount:te("s-count"),sTotal:te("s-total"),banner:te("banner"),bIc:te("b-ic"),bName:te("b-name"),bSub:te("b-sub"),zoomvig:te("zoomvig")},this.cb={},this.buildChips(te("chips"),e=>{this.selectedZone=e,this.markChips(te("chips"),e),this.cb.onChip&&this.cb.onChip(e)}),this.buildChips(te("p-chips"),e=>this.cb.onWarp&&this.cb.onWarp(e)),this.selectedZone=0,this.markChips(te("chips"),0),te("go-drive").onclick=()=>this.cb.onStart&&this.cb.onStart("drive",this.selectedZone),te("go-ride").onclick=()=>this.cb.onStart&&this.cb.onStart("ride",this.selectedZone),te("p-resume").onclick=()=>this.cb.onResume&&this.cb.onResume(),te("p-auto").onclick=()=>this.cb.onAuto&&this.cb.onAuto(),te("p-chase").onclick=()=>this.cb.onChase&&this.cb.onChase(),te("p-title").onclick=()=>this.cb.onTitle&&this.cb.onTitle();for(let e of[te("qual"),te("p-qual")])e.querySelectorAll("button").forEach(i=>{i.onclick=()=>{document.querySelectorAll("#qual button, #p-qual button").forEach(s=>s.classList.toggle("sel",s.dataset.q===i.dataset.q)),this.cb.onQuality&&this.cb.onQuality(i.dataset.q)}});te("vol-m").oninput=e=>this.cb.onVolume&&this.cb.onVolume(+e.target.value/100,+te("vol-s").value/100),te("vol-s").oninput=e=>this.cb.onVolume&&this.cb.onVolume(+te("vol-m").value/100,+e.target.value/100),te("sens").oninput=e=>this.cb.onSens&&this.cb.onSens(+e.target.value/100),te("s-total").textContent="0"}buildChips(t,e){t.innerHTML="",vn.forEach((i,s)=>{let r=document.createElement("button");r.className="chip",r.style.setProperty("--c",i.accent),r.innerHTML=`${i.name}<small>${i.sub.split(" ").slice(0,4).join(" ")}\u2026</small>`,r.onclick=()=>e(s),t.appendChild(r)})}markChips(t,e){[...t.children].forEach((i,s)=>i.classList.toggle("sel",s===e))}setLoading(t,e){te("load-bar").style.width=Math.round(t*100)+"%",e&&(te("load-text").textContent=e)}hideLoading(){let t=te("loading");t.style.opacity="0",setTimeout(()=>t.classList.add("hidden"),500)}showLoading(t){let e=te("loading");e.classList.remove("hidden"),e.style.opacity="1",this.setLoading(.5,t)}showTitle(t){te("title").classList.toggle("hidden",!t)}showHUD(t){te("hud").classList.toggle("hidden",!t)}showPause(t,e=""){te("pause").classList.toggle("hidden",!t),t&&(te("p-fps").textContent=e)}fade(t){te("fx").style.opacity=t?"1":"0"}setAutoLabel(t){te("p-auto").textContent="Autopilot: "+(t?"on":"off")}banner(t){if(t===this.lastBanner)return;this.lastBanner=t;let e=vn[t];document.documentElement.style.setProperty("--accent",e.accent),this.el.bIc.textContent=e.icon,this.el.bName.textContent=e.name,this.el.bSub.textContent=e.sub,this.el.banner.classList.remove("show"),this.el.banner.offsetWidth,this.el.banner.classList.add("show"),clearTimeout(this._bt),this._bt=setTimeout(()=>this.el.banner.classList.remove("show"),5200)}toast(t,e=""){let i=document.createElement("div");for(i.className="toast",i.innerHTML=t+(e?`<small>${e}</small>`:""),te("toasts").appendChild(i),setTimeout(()=>i.remove(),3500);te("toasts").children.length>3;)te("toasts").firstChild.remove()}hint(t,e){t!==this.hintMode&&(this.hintMode=t,this.el.hint.innerHTML=e,this.hintTimer=14)}update(t,e){let i=this.el;if(i.kmh.textContent=Math.round(Math.abs(e.v)*3.6),i.thr.style.width=Math.round(e.throttle*100)+"%",i.brk.style.width=Math.round(e.brake*100)+"%",i.lamp.classList.toggle("on",e.lamp),i.auto.classList.toggle("on",e.auto),i.rev.classList.toggle("on",e.dir<0),i.bell.classList.toggle("on",e.bell),e.prompt?(i.ptext.textContent=e.prompt.text,i.prompt.classList.add("show")):i.prompt.classList.remove("show"),e.next){let s=e.next.station;e.dwell>0||e.atStation?(i.nTitle.textContent="Now at",i.nName.textContent=s.name+" Station",i.nBar.style.width="100%"):(i.nTitle.textContent="Next stop \xB7 "+(e.next.dist>1e3?(e.next.dist/1e3).toFixed(1)+" km":Math.round(e.next.dist/10)*10+" m"),i.nName.textContent=s.name,i.nBar.style.width=Math.round(Dt(1-e.next.dist/1400,0,1)*100)+"%")}if(i.sCount.textContent=e.stars,i.sTotal.textContent=e.starsTotal,i.cross.style.opacity=e.crosshair?"1":"0",i.zoomvig.style.opacity=e.zoom>.3?String(Dt((e.zoom-.3)*1.5,0,1)):"0",this.hintTimer-=t,i.hint.style.opacity=this.hintTimer>0?"0.95":"0",this.mapTimer-=t,this.mapTimer<=0&&(this.mapTimer=.25,this.route.draw(this.mmCtx,e.sHead,e.time,e.trainLength)),e.bubble){let s=this.bubble;s.firstChild.textContent=e.bubble.name,s.lastChild.textContent=e.bubble.text,s.style.left=Dt(e.bubble.x,150,innerWidth-150)+"px",s.style.top=Dt(e.bubble.y,120,innerHeight-130)+"px",s.classList.add("show")}else this.bubble.classList.remove("show")}setupTouch(t,e){let i=te("stick"),s=i.querySelector("i"),r=te("look"),o=null,a=null,l=0,c=0,h=50;i.addEventListener("pointerdown",x=>{o=x.pointerId,i.setPointerCapture(o),u(x)});let u=x=>{let g=i.getBoundingClientRect(),m=x.clientX-(g.left+g.width/2),y=x.clientY-(g.top+g.height/2),b=Math.hypot(m,y);b>h&&(m=m/b*h,y=y/b*h),s.style.transform=`translate(${m}px, ${y}px)`,t.touch.mx=m/h,t.touch.my=y/h};i.addEventListener("pointermove",x=>{x.pointerId===o&&u(x)});let f=x=>{x.pointerId===o&&(o=null,s.style.transform="",t.touch.mx=0,t.touch.my=0)};i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),r.addEventListener("pointerdown",x=>{a=x.pointerId,r.setPointerCapture(a),l=x.clientX,c=x.clientY}),r.addEventListener("pointermove",x=>{x.pointerId===a&&(t.touch.lookX+=(x.clientX-l)*.012,t.touch.lookY+=(x.clientY-c)*.012,l=x.clientX,c=x.clientY)});let d=x=>{x.pointerId===a&&(a=null)};r.addEventListener("pointerup",d),r.addEventListener("pointercancel",d);let p=(x,g)=>{let m=te(x);m.addEventListener("pointerdown",b=>{m.setPointerCapture(b.pointerId),t.press(g)});let y=()=>t.release(g);m.addEventListener("pointerup",y),m.addEventListener("pointercancel",y)};p("t-e","KeyE"),p("t-jump","Space"),p("t-horn","KeyH"),p("t-brake","KeyX"),p("t-up","KeyR"),p("t-dn","KeyF"),te("t-menu").addEventListener("pointerdown",()=>e&&e()),t.touch.active=!0,te("touch").classList.remove("hidden")}};var Dh=class{constructor(t){this.canvas=t,this.keys=new Set,this.hits=new Set,this.dx=0,this.dy=0,this.wheel=0,this.locked=!1,this.dragging=!1,this.enabled=!1,this.touch={mx:0,my:0,active:!1,lookX:0,lookY:0},this.onLockChange=null,this.onEscape=null,this.lockFailed=!1,this.sens=.0024;let e=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","KeyW","KeyA","KeyS","KeyD"]);addEventListener("keydown",i=>{if(this.enabled){if(i.repeat){e.has(i.code)&&i.preventDefault();return}e.has(i.code)&&i.preventDefault(),this.keys.add(i.code),this.hits.add(i.code),i.code==="Escape"&&this.onEscape&&this.onEscape()}}),addEventListener("keyup",i=>{this.keys.delete(i.code)}),addEventListener("blur",()=>{this.keys.clear(),this.dragging=!1}),t.addEventListener("mousedown",i=>{this.enabled&&((i.button===0||i.button===2)&&(this.dragging=!0),!this.locked&&!this.lockFailed&&this.requestLock())}),addEventListener("mouseup",()=>{this.dragging=!1}),addEventListener("contextmenu",i=>{this.enabled&&i.preventDefault()}),addEventListener("mousemove",i=>{this.enabled&&(this.locked||this.dragging)&&(this.dx+=i.movementX||0,this.dy+=i.movementY||0)}),t.addEventListener("wheel",i=>{this.enabled&&(i.preventDefault(),this.wheel+=Math.sign(i.deltaY))},{passive:!1}),document.addEventListener("pointerlockchange",()=>{let i=this.locked;this.locked=document.pointerLockElement===t,i&&!this.locked&&this.onLockChange&&this.onLockChange(!1)}),document.addEventListener("pointerlockerror",()=>{this.lockFailed=!0})}requestLock(){try{let t=this.canvas.requestPointerLock&&this.canvas.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFailed=!0})}catch{this.lockFailed=!0}}releaseLock(){try{document.pointerLockElement&&document.exitPointerLock()}catch{}}down(t){return this.keys.has(t)}hit(t){return this.hits.has(t)}endFrame(){this.hits.clear(),this.dx=0,this.dy=0,this.wheel=0}press(t){this.keys.add(t),this.hits.add(t)}release(t){this.keys.delete(t)}tap(t){this.hits.add(t)}};var Li=n=>document.getElementById(n),Uh=new URLSearchParams(location.hash.slice(1)),qh=[{name:"low",viewChunks:3.5,density:.45,cover:52,shadow:2048,extent:34,pr:1.5,particles:.4,post:0},{name:"med",viewChunks:4.5,density:.75,cover:76,shadow:3072,extent:46,pr:2,particles:.7,post:1},{name:"high",viewChunks:5.5,density:1,cover:100,shadow:4096,extent:56,pr:2,particles:1,post:2}],XM=.6,Vs=()=>new Promise(n=>requestAnimationFrame(()=>setTimeout(n,0))),bs=(n,t)=>{Li("load-bar").style.width=Math.round(n*100)+"%",t&&(Li("load-text").textContent=t)};function Sg(n){bs(0,n),Li("load-text").style.color="#ffb4a8"}var An,ii,Le,si,Wn,zh,ss,rs,at,Bt,Dn,kh,Hh,he,Xt,sn,xo={viewChunks:4.5,density:.75,cover:76},et={state:"loading",time:0,level:1,autoQuality:!0,res:1,sens:1,zoomForced:!1,binoTimer:0,wasAuto:!1,firstWalk:!0,fps:60,mode:"drive",region:0,titleT:0,muted:!1,warping:!1,stopsPerfect:0,stops:0,enclosure:0,interior:0,px:600},Ms=new Float32Array(8),go={d:0,s:0,y:0,lat:0,i:0},f5=Bn(),Ii=new L,bg=new L,yo=0,Gh=0;var Mg=!1,qM=0,hd=-1,Vh=0;async function YM(){try{An=new Zc({canvas:Li("c"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{Sg("This browser could not start WebGL, so the train can\u2019t leave the station.");return}An.toneMapping=la,si=new hh(An),An.shadowMap.enabled=!0,An.shadowMap.type=lr,ii=new er,Le=new Kn(72,innerWidth/innerHeight,.1,2600),ii.add(Le),bs(.04,"Laying the track\u2026"),await Vs(),Wn=new nh,bs(.2,"Raising hills and valleys\u2026"),await Vs(),zh=new oh(Wn),ss=new ch(ii),bs(.32,"Planting the forests\u2026"),await Vs(),rs=new vh(ii,Wn,zh,xo),bs(.45,"Building the train\u2026"),await Vs(),at=new Sh(ii,Wn),Bt=new Th(at,zh),Dn=new Ah(ii,at,Wn),kh=new Ch(at),Hh=new Ph(1600),ii.add(Hh.points),he=new Ih,bs(.58,"Printing tickets\u2026"),await Vs(),Xt=new Lh(Wn),sn=new Dh(Li("c")),Li("s-total").textContent=String(Dn.total),ZM(),sn.onEscape=()=>{et.state==="play"?Fh():et.state==="pause"&&Oa()},sn.onLockChange=()=>{et.state==="play"&&Fh()},("ontouchstart"in window||navigator.maxTouchPoints>0)&&matchMedia("(pointer: coarse)").matches&&Xt.setupTouch(sn,()=>et.state==="play"?Fh():Oa());let n=Uh.get("q");n==="low"||n==="high"?(et.autoQuality=!1,et.level=n==="low"?0:2):et.level=wg(),vo(et.level,!0),bs(.66,"Warming the engine\u2026"),await Vs();let t=Dt(parseInt(Uh.get("zone")||"0",10)||0,0,7);et.region=t,Zh(t),Kh(0),rs.prime(Le.position,2.2),bs(.86,"Polishing the brass\u2026"),await Vs(),rs.prime(Le.position,3.4),Jh(.016,!0),bs(1,"All aboard!"),await Vs(),An.compile(ii,Le),si.enabled&&(An.setRenderTarget(si.sceneRT),An.compile(ii,Le),An.setRenderTarget(null)),addEventListener("resize",Xh),document.addEventListener("visibilitychange",()=>{document.hidden&&et.state==="play"&&Fh()}),Xh(),Xt.hideLoading(),et.state="title",Xt.showTitle(!0),Xt.showHUD(!1),Ba=performance.now(),requestAnimationFrame(Rg);let e=Uh.get("autostart");e&&(Xt.showTitle(!1),Wh(e==="ride"?"ride":"drive",t,!0))}function wg(){let n=matchMedia("(pointer: coarse)").matches,t=navigator.hardwareConcurrency||4;return n||t<=2?0:1}function Eg(){return Math.max(.5,Math.min(window.devicePixelRatio||1,qh[et.level].pr)*et.res)}function Tg(){return Dt(.32+(1-et.res)*1.1,.32,.85)}function Yh(){let n=Math.min(window.devicePixelRatio||1,qh[et.level].pr);return Dt((et.level>0?1:.75)/n,XM,1)}function Nh(n){et.res=Dt(n,Yh(),1),An.setPixelRatio(Eg()),si.setSharpness(Tg()),Xh()}function vo(n,t=!1){et.level=Dt(n,0,2),et.res=Dt(et.res,Yh(),1);let e=qh[et.level];xo.viewChunks=e.viewChunks,xo.density=e.density,xo.cover=e.cover,rs.setQuality(xo),ss.setShadowQuality(e.shadow,e.extent),An.setPixelRatio(Eg()),si.setLevel(e.post),si.setSharpness(Tg()),rs.waterMat.uniforms.uDetail.value=et.level>0?1:0,Bp(si.enabled?2.6:1,si.enabled),Dn&&Dn.mat.toneMapped===si.enabled&&(Dn.mat.toneMapped=!si.enabled,Dn.mat.emissiveIntensity=si.enabled?2.2:.65,Dn.mat.needsUpdate=!0),t||Xh()}function ZM(){Xt.cb.onChip=n=>{et.state==="title"&&Oh(n,{quiet:!0})},Xt.cb.onStart=(n,t)=>{he.start(),he.setVolumes(he.musicVol,he.sfxVol),et.region!==t?Oh(t,{quiet:!0,then:()=>Wh(n,t)}):Wh(n,t),sn.requestLock()},Xt.cb.onResume=()=>{Oa(),sn.requestLock()},Xt.cb.onAuto=()=>{ud(!at.auto,!0),Xt.setAutoLabel(at.auto)},Xt.cb.onChase=()=>{Oa(),sn.requestLock(),Bt.toggleChase()},Xt.cb.onTitle=()=>KM(),Xt.cb.onWarp=n=>{Oa(),sn.requestLock(),Oh(n)},Xt.cb.onVolume=(n,t)=>he.setVolumes(n,t),Xt.cb.onSens=n=>{et.sens=n},Xt.cb.onQuality=n=>{n==="auto"?(et.autoQuality=!0,vo(wg())):(et.autoQuality=!1,et.res=1,vo(n==="low"?0:2))}}function Zh(n){let t=Wn.stations[n];at.reset(t.stopS,!1),at.skipStation=-1,at.stopScored=n,Dn.reset(),yo=at.chuffs,Gh=at.dist,et.region=n}function Wh(n,t,e=!1){et.mode=n,et.time=0,et.stops=0,et.stopsPerfect=0,et.firstWalk=!0,hd=-1,et.zoomForced=!1,et.region!==t&&Zh(t);let i=Wn.stations[t];if(at.reset(i.stopS,!1),at.stopScored=t,n==="drive"){let s=at.seats().find(r=>r.driver);Bt.placeAt(s.u+.8,0,0),Bt.sit(s),Xt.hint("drive","Open the throttle with <kbd>W</kbd> or <kbd>R</kbd> \xB7 <kbd>H</kbd> whistle \xB7 <kbd>E</kbd> leaves the seat")}else{let s=at.cars[1];Bt.placeAt(s.u0+s.L/2-1.5,0,0),at.auto=!0,at.dwell=4,Xt.hint("ride","Autopilot is driving \xB7 wander the carriages with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> \xB7 <kbd>C</kbd> takes over")}Dn.reset(),yo=at.chuffs,Gh=at.dist,Xt.showTitle(!1),Xt.showHUD(!0),Xt.showPause(!1),Xt.setAutoLabel(at.auto),sn.enabled=!0,sn.keys.clear(),sn.hits.clear(),et.state="play",Xt.lastBanner=-1,setTimeout(()=>Xt.toast(vn[t].name,vn[t].sub),500),Ba=performance.now(),!e&&he.on&&he.chime(2)}function Fh(){et.state==="play"&&(et.state="pause",sn.releaseLock(),sn.keys.clear(),Xt.setAutoLabel(at.auto),Xt.showPause(!0,`${Math.round(et.fps)} fps \xB7 ${qh[et.level].name}${et.autoQuality?" (auto)":""} \xB7 \u2605 ${Dn.count}/${Dn.total} \xB7 ${et.stopsPerfect} perfect stops`),he.suspend(),Li("hud").style.opacity="0.0")}function Oa(){et.state==="pause"&&(et.state="play",Xt.showPause(!1),sn.keys.clear(),sn.hits.clear(),he.resume(),Li("hud").style.opacity="",Ba=performance.now())}function KM(){Xt.showPause(!1),Xt.showHUD(!1),Li("hud").style.opacity="",sn.releaseLock(),sn.enabled=!1,Bt.mode==="outside"&&Bt.boardTrain(),Bt.mode==="chase"&&Bt.toggleChase(),Bt.seat&&Bt.stand(),at.horn=!1,he.setHorn(!1),he.setBell(!1),at.bell=!1,et.state="title",Zh(et.region),Xt.showTitle(!0),he.resume()}function Oh(n,t={}){et.warping||(et.warping=!0,Xt.fade(!0),setTimeout(()=>{let e=et.state!=="title";Bt.mode==="outside"&&Bt.boardTrain(),Zh(n),at.horn=!1,he.setHorn(!1),e&&(at.auto=(et.mode==="ride"&&!Bt.driving,at.auto),at.auto&&(at.dwell=3),Xt.setAutoLabel(at.auto)),Kh(0),rs.prime(Le.position,3),Jh(.016,!0),et.warping=!1,Xt.fade(!1),e&&(Xt.lastBanner=-1),t.then?t.then():e&&Xt.toast(vn[n].name,vn[n].sub)},340))}function ud(n,t=!1){at.auto!==n&&(at.auto=n,n?(at.dwell=0,at.skipStation=-1):at.brakeIn=0,t&&Xt.toast(n?"Autopilot engaged":"Autopilot off",n?"Sit back \u2014 press C to take over":"You have the controls"),Xt.setAutoLabel(n),he.on&&he.click())}function Xh(){let n=innerWidth,t=innerHeight;An.setSize(n,t,!1),si.resize(),Li("c").style.width=n+"px",Li("c").style.height=t+"px",Le.aspect=n/t,fd(Le.fov)}function fd(n){Le.fov=n,Le.updateProjectionMatrix();let t=An.domElement.height;et.px=t/(2*Math.tan(cf.degToRad(n)/2)),at.setViewScale(et.px)}function JM(){let n=Le.aspect;return n>=1.4?72:Qt(96,72,Dt((n-.55)/.85,0,1))}function $M(n){let t=at.cars[0],e=.5+n*.1,i=20+Math.sin(n*.17)*3;Ii.copy(t.pos),Le.position.set(Ii.x+Math.cos(e)*i,Ii.y+4.8+Math.sin(n*.3)*.8,Ii.z+Math.sin(e)*i),bg.copy(Ii).addScaledVector(t.ay,3).addScaledVector(t.az,5),Le.lookAt(bg)}function Kh(n){et.state==="title"||et.state==="loading"?($M(et.titleT),Math.abs(Le.fov-55)>.01&&fd(55)):(Le.position.copy(Bt.camPos),Le.quaternion.copy(Bt.camQuat),Math.abs(Le.fov-Bt.fov)>.01&&fd(Bt.fov)),Le.updateMatrixWorld()}var Ba=0;function jM(n,t){let e=Bt.driving;if(Bt.mode==="outside"){at.throttle=0,at.brakeIn=1,at.horn=!1;return}let s=0;t.down("KeyR")&&(s+=1),t.down("KeyF")&&(s-=1),e&&((t.down("KeyW")||t.down("ArrowUp"))&&(s+=1),(t.down("KeyS")||t.down("ArrowDown"))&&(s-=1),s+=-t.touch.my*.9),s=Dt(s,-1,1);let r=t.down("KeyX")||e&&t.down("Space");(s!==0||r)&&at.auto&&ud(!1,!0),at.auto||(s>0?at.throttle=Dt(at.throttle+s*.42*n,0,1):s<0&&(at.throttle=Dt(at.throttle+s*.7*n,0,1)),at.brakeIn=Op(at.brakeIn,r?1:0,(r?2.6:4.5)*n)),at.horn=t.down("KeyH"),at.horn!==Mg&&(he.setHorn(at.horn),Mg=at.horn),t.hit("KeyB")&&(at.bell=!at.bell,he.setBell(at.bell)),t.hit("KeyL")&&(at.lampMode=(at.lampMode+1)%3,Xt.toast("Headlamp: "+["auto","on","off"][at.lampMode]),he.click()),t.hit("KeyC")&&ud(!at.auto,!0),t.hit("KeyV")&&(Math.abs(at.v)<.3?(at.dir=-at.dir,Xt.toast("Reverser: "+(at.dir>0?"forward":"reverse")),he.click()):Xt.toast("Stop the train first","The reverser only moves at a standstill"))}function QM(n){n.hit("KeyT")&&(Bt.mode==="walk"||Bt.mode==="seat"||Bt.mode==="chase")&&(Bt.toggleChase(),Xt.hint("chase",Bt.mode==="chase"?"Chase camera \xB7 drag to orbit \xB7 scroll to zoom \xB7 <kbd>T</kbd> to return":"")),n.hit("KeyM")&&(et.muted=!et.muted,he.muted=et.muted,he.setVolumes(he.musicVol,he.sfxVol),Xt.toast(et.muted?"Sound off":"Sound on")),n.hit("Escape")&&et.state}function tS(n){for(let t of Bt.events)switch(t.type){case"jump":he.jump();break;case"land":he.land();break;case"sit":he.click(),Xt.hint("sit","Enjoy the view \xB7 <kbd>E</kbd> to stand up");break;case"sitDriver":he.click(),Xt.hint("driver","W/S or R/F throttle \xB7 X or Space brake \xB7 H whistle \xB7 B bell \xB7 L lamp \xB7 C autopilot \xB7 V reverse");break;case"stand":he.click(),et.firstWalk&&(et.firstWalk=!1,Xt.hint("explore","Walk back through the carriages: coach, diner, lounge, observation deck. Sit down, grab a snack, change the music!"));break;case"food":{he.pop();let e=["Hot soup","A warm pretzel","Cocoa with marshmallows","A jam sandwich","Mystery stew (extra mystery)"];Xt.toast("Yum! "+e[(et.time|0)%e.length],"The chef beams at you");break}case"jukebox":{let e=he.nextMood();Xt.toast("Jukebox: "+e.name,e.desc+" \xB7 press E again for another mood"),he.click();break}case"binoculars":et.zoomForced=!et.zoomForced,Xt.toast(et.zoomForced?"Binoculars up":"Binoculars down","Scroll or hold Z to zoom further"),he.click();break;case"exit":et.wasAuto=at.auto,at.auto&&(at.auto=!1,Xt.setAutoLabel(!1)),he.click(),Xt.hint("platform","Stretch your legs \xB7 collect the star on the platform \xB7 <kbd>E</kbd> by the door to climb back aboard"),Xt.toast(t.station.name+" Station","The train will wait for you");break;case"board":he.click(),et.wasAuto&&(at.auto=!0,at.dwell=4,Xt.setAutoLabel(!0));break;case"toofar":Vh<=0&&(Xt.toast("That\u2019s far enough","The train is the other way"),Vh=4);break;default:break}}function eS(){for(let n of at.events)if(n.type==="stop"){et.stops++;let t=n.grade,e=["Overshot!","Close enough","Nice stop!","Perfect stop!"],i=Math.abs(n.error).toFixed(1);Xt.toast(e[t]+" \xB7 "+n.station.name,`${i} m ${n.error>0?"past":"short of"} the marker`),he.on&&he.chime(t),t===3&&et.stopsPerfect++,(!Bt.inside||Bt.driving)&&Xt.hint("stopped","Walk to a door and press <kbd>E</kbd> to step out onto the platform")}else n.type==="depart"&&(he.on&&he.ding(),Xt.toast("Departing "+n.station.name,"Next stop on the line\u2026"));at.events.length=0}function Jh(n,t=!1){let e=sn,i=et.state==="play"||t,s=et.time;et.state==="title"&&(et.titleT+=n),et.state==="play"?(jM(n,e),QM(e),e.hit("KeyE")&&Bt.prompt&&Bt.prompt.act()):et.state==="title"&&(at.throttle=0,at.brakeIn=0),Vh>0&&(Vh-=n),(i||et.state==="title")&&(et.time+=n,at.update(n,et.time));let r=0;if(et.state==="play"){let g=Bt.inside?Math.max(0,Bt.carIndex):2;r=at.jointsPassed(g,Gh,at.dist)}if(et.state==="play"&&(Bt.update(n,e,{sensitivity:et.sens,zoomForced:et.zoomForced,baseFov:JM(),spaceIsBrake:Bt.driving,time:et.time,joints:r,shake:at.squeal*.8+et.enclosure*.3,cabinSpeedMul:1}),tS(),et.zoomForced)){let g=at.cars[4];(Bt.carIndex!==4||Bt.mode!=="walk"||Math.abs(Bt.u-(g.u0+g.L/2+7.4))>3.4)&&(et.zoomForced=!1)}Kh(n);let o;et.state==="title"||et.state==="loading"?o=at.s-10:Bt.mode==="outside"?(Wn.nearest(Bt.world.x,Bt.world.z,go),o=go.s):Bt.mode==="chase"?o=at.s-at.length*.5:o=at.s-Bt.u,qM=o,Wn.zoneWeights(o,Ms);let a=0;if(Wn.nearest(Le.position.x,Le.position.z,go),go.d<4.6&&Math.abs(Le.position.y-go.y)<9){let g=Wn.tunnelInfo(go.s);g&&(a=g.m)}et.enclosure=ln(et.enclosure,a,7,n||.016);let l=Bt.mode==="chase"&&et.state==="play"?at.cars[2].pos:Le.position;ss.update(n,Le,Ms,et.enclosure,l,An),si.setAtmosphere(ss.state,et.enclosure);let c=(xo.viewChunks-.35)*ae;ii.fog.far>c&&(ii.fog.far=c,ii.fog.near=Math.min(ii.fog.near,c*.3)),rs.updateEnvironment(ss.time,ss.state,ss.state.sunDir),rs.update(Le.position,et.state==="play"?4.5:8),at.lightAuto=ss.state.lamp>.34||et.enclosure>.35?1:0;let h=et.state==="play"&&Bt.inside?1:0;et.interior=ln(et.interior,h,6,n||.016),at.setInterior(et.interior*(.62+.38*et.enclosure));let u=Ag(),f=et.state!=="play"||Bt.inside&&Bt.carIndex<=1||Bt.mode==="chase"||Bt.mode==="outside",d=et.state==="play"&&Bt.inside&&Bt.carIndex===3;at.updateVisuals(n,et.time,{music:he&&he.on&&he.mood!==4,accent:vn[u].accent,cabNear:f,mapNear:d});let p=null;if(et.state==="play"){let g=Dn.update(n,et.time,Bt);for(let m of g)he.star(m.n),m.n===1||m.n%10===0||m.n===Dn.total?Xt.toast("\u2605 "+m.n+" / "+Dn.total,m.n===Dn.total?"Every star found \u2014 you\u2019re a legend!":"Golden stars hide all along the line"):Li("stars").animate([{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:260,easing:"ease-out"});p=kh.update(n,et.time,Bt,Ms,e.hit("KeyE")&&!Bt.prompt),eS()}else kh.update(n,et.time,{x:99,u:99,inside:!1,mode:"walk",yaw:0,seat:null},Ms,!1),at.events.length=0;let x=(et.state==="play"&&Bt.mode==="chase",1);if(Hh.update(et.time,Le.position,Ms,et.px,x*(1-.9*et.enclosure)),he.on&&et.state==="play"){let g=at.cars[0],m=Le.position.distanceTo(g.pos);if(at.chuffs!==yo){let _=Math.min(3,at.chuffs-yo);yo=at.chuffs,_>0&&Math.abs(at.v)+at.throttle>.1&&he.chuff(Dt((.35+.65*(.4+.6*at.throttle))/(1+m/45),.1,1))}if(r>0&&Math.abs(at.v)>1){let _=Math.min(3,r);for(let S=0;S<_;S++)he.clack(Dt(Math.abs(at.v)/24,.2,1)*(Bt.inside?1:.6))}Bt.footstep&&he.step(Bt.mode==="outside"?"stone":"wood",1);let y=at.cars[4],b=Bt.inside&&Bt.carIndex===4&&Bt.u-(y.u0+y.L/2)>4.9;he.update(n,{speed:at.v,throttle:at.throttle,brake:at.brake,squeal:at.squeal,inside:Bt.inside&&!b,enclosure:et.enclosure,playerU:m,weights:Ms,deck:b})}if(yo=at.chuffs,Gh=at.dist,et.state==="play"){u!==Xt.lastBanner&&Ms[u]>.55&&Xt.banner(u);let g=Wn.nextStation(at.s),m=Wn.delta(at.s,g.station.stopS),y=nS(),b=Math.abs(y)<40&&Math.abs(at.v)<.5;Bt.driving&&g.dist<380&&hd!==g.station.index&&at.v>4&&!at.auto&&(hd=g.station.index,Xt.hint("st"+g.station.index,`${g.station.name} Station ahead \xB7 ease off and brake gently with <kbd>X</kbd> \xB7 stop at the marker on the platform`));let _={v:at.v,throttle:at.throttle,brake:at.brake,lamp:at.headlight.intensity>30,auto:at.auto,dir:at.dir,bell:at.bell,prompt:Bt.prompt,next:g,dwell:at.dwell,atStation:b,stars:Dn.count,starsTotal:Dn.total,crosshair:Bt.mode!=="chase"&&(sn.locked||sn.dragging),zoom:Bt.zoomAmt||0,sHead:at.s,time:et.time,trainLength:at.length,bubble:null};p&&(Ii.copy(p.pos).project(Le),Ii.z<1&&Ii.z>-1&&Math.abs(Ii.x)<1.2&&Math.abs(Ii.y)<1.2&&(_.bubble={name:p.name,text:p.text,x:(Ii.x*.5+.5)*innerWidth,y:(-Ii.y*.5+.5)*innerHeight})),Xt.update(n,_)}}function Ag(){let n=0,t=0;for(let e=0;e<8;e++)Ms[e]>t&&(t=Ms[e],n=e);return n}function nS(){let n=1e9;for(let t of Wn.stations){let e=Wn.delta(at.s,t.stopS);Math.abs(e)<Math.abs(n)&&(n=e)}return n}var Ws=[],Bh=0,Xs=0,Mr=0,Sr=8;function Rg(n){requestAnimationFrame(Rg);let t=(n-Ba)/1e3;Ba=n,t>0||(t=.016);let e=t;t=Math.min(t,.05),et.fps=Qt(et.fps,1/Math.max(e,.001),.06),et.state==="play"||et.state==="title"?Jh(t):et.state==="pause"&&Kh(0),sn.endFrame(),et.state==="play"&&et.autoQuality&&Pg(e),Cg()}function Cg(){let n=window.__camOverride;return n&&(Le.position.set(n.px,n.py,n.pz),Le.lookAt(n.lx,n.ly,n.lz),n.fov&&n.fov!==Le.fov&&(Le.fov=n.fov,Le.updateProjectionMatrix()),Le.updateMatrixWorld()),si.enabled?si.render(ii,Le,ss.time):(An.info.reset(),An.render(ii,Le)),An.info.render}function Pg(n){if(n>.5||(Bh+=n,Sr-=n,Ws.push(n),Ws.length>90&&Ws.shift(),Bh<1))return;Bh=0;let t=Ws.reduce((e,i)=>e+i,0)/Ws.length;t>1/31?(Xs+=1,Mr=0):t<1/52?(Mr+=1,Xs=Math.max(0,Xs-1)):(Xs=Math.max(0,Xs-1),Mr=Math.max(0,Mr-.5)),!(Sr>0)&&(Xs>=2?(et.res>Yh()+.01?Nh(et.res-.12):et.level>0&&(vo(et.level-1),Nh(.9)),Xs=0,Sr=4,Ws.length=0):Mr>=7&&(et.res<.999?Nh(et.res+.08):et.level<2&&(vo(et.level+1),Nh(.86),Sr=6),Mr=0,Sr=Math.max(Sr,3),Ws.length=0))}window.__game={get state(){return et.state},G:et,params:Uh,get three(){return{renderer:An,scene:ii,camera:Le}},get sys(){return{track:Wn,field:zh,sky:ss,world:rs,train:at,player:Bt,stars:Dn,passengers:kh,particles:Hh,audio:he,ui:Xt,input:sn,post:si}},start:(n="drive",t=0)=>Wh(n,t,!0),warp:n=>Oh(n),setLevel:n=>vo(n),advance(n,t=1/30){let e=0;for(;e<n;)Jh(t),sn.endFrame(),e+=t},key(n,t=!0){t?sn.press(n):sn.release(n)},tap(n){sn.tap(n)},render(){return Cg()},adapt(n,t){for(let e=0;e<t;e+=n)Pg(n);return this.perf()},perf(){return{perfClock:Bh,lowTime:Xs,highTime:Mr,cooldown:Sr,frames:Ws.length,res:et.res,level:et.level,floor:Yh()}},info(){return{state:et.state,mode:Bt.mode,s:at.s,v:at.v,throttle:at.throttle,brake:at.brake,auto:at.auto,u:Bt.u,x:Bt.x,car:Bt.carIndex,prompt:Bt.prompt&&Bt.prompt.text,stars:Dn.count,zone:Ag(),enclosure:et.enclosure,fps:et.fps,level:et.level,chunks:rs.chunks.size,calls:An.info.render.calls,tris:An.info.render.triangles}}};YM().catch(n=>{console.error(n),Sg("Something derailed: "+(n&&n.message?n.message:n))});})();
