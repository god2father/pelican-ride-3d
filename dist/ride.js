(()=>{var Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hf=0,Yc=1,uf=2;var du=1,Ol=2,Hn=3,In=0,Ye=1,Se=2,pi=0,us=1,qc=2,Zc=3,Kc=4,ff=5,Ni=100,df=101,pf=102,mf=103,gf=104,_f=200,xf=201,yf=202,vf=203,Sa=204,ba=205,Mf=206,Sf=207,bf=208,Tf=209,Af=210,wf=211,Ef=212,Rf=213,Cf=214,Ta=0,Aa=1,wa=2,ms=3,Ea=4,Ra=5,Ca=6,Ia=7,kl=0,If=1,Pf=2,mi=0,Lf=1,Df=2,Uf=3,Nf=4,Of=5,kf=6,Ff=7,Jc="attached",Bf="detached",pu=300,gs=301,_s=302,Pa=303,La=304,Co=306,Fi=1e3,Wn=1001,Qs=1002,Be=1003,Fl=1004;var cs=1005;var Xe=1006,Zs=1007;var Cn=1008;var Mn=1009,mu=1010,gu=1011,tr=1012,Bl=1013,Bi=1014,yn=1015,Wi=1016,zl=1017,Gl=1018,xs=1020,_u=35902,xu=1021,yu=1022,on=1023,vu=1024,Mu=1025,fs=1026,ys=1027,Vl=1028,Hl=1029,Su=1030,Wl=1031;var jl=1033,Xr=33776,Yr=33777,qr=33778,Zr=33779,Da=35840,Ua=35841,Na=35842,Oa=35843,ka=36196,Fa=37492,Ba=37496,za=37808,Ga=37809,Va=37810,Ha=37811,Wa=37812,ja=37813,Xa=37814,Ya=37815,qa=37816,Za=37817,Ka=37818,Ja=37819,$a=37820,Qa=37821,Kr=36492,tl=36494,el=36495,bu=36283,nl=36284,il=36285,sl=36286;var vs=2300,Ms=2301,Go=2302,$c=2400,Qc=2401,th=2402,zf=2500;var Tu=0,Io=1,hr=2,Gf=3200,Vf=3201;var Xl=0,Hf=1,fi="",Me="srgb",Ge="srgb-linear",Po="linear",oe="srgb";var qi=7680;var eh=519,Wf=512,jf=513,Xf=514,Au=515,Yf=516,qf=517,Zf=518,Kf=519,rl=35044;var nh="300 es",jn=2e3,Jr=2001,Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ih=1234567,Ks=Math.PI/180,Ss=180/Math.PI;function vn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Te(s,t,e){return Math.max(t,Math.min(e,s))}function Yl(s,t){return(s%t+t)%t}function Jf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function $f(s,t,e){return s!==t?(e-s)/(t-s):0}function Js(s,t,e){return(1-e)*s+e*t}function Qf(s,t,e,n){return Js(s,t,1-Math.exp(-e*n))}function td(s,t=1){return t-Math.abs(Yl(s,t*2)-t)}function ed(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function nd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function id(s,t){return s+Math.floor(Math.random()*(t-s+1))}function sd(s,t){return s+Math.random()*(t-s)}function rd(s){return s*(.5-Math.random())}function od(s){s!==void 0&&(ih=s);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ad(s){return s*Ks}function ld(s){return s*Ss}function cd(s){return(s&s-1)===0&&s!==0}function hd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ud(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fd(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function xn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var De={DEG2RAD:Ks,RAD2DEG:Ss,generateUUID:vn,clamp:Te,euclideanModulo:Yl,mapLinear:Jf,inverseLerp:$f,lerp:Js,damp:Qf,pingpong:td,smoothstep:ed,smootherstep:nd,randInt:id,randFloat:sd,randFloatSpread:rd,seededRandom:od,degToRad:ad,radToDeg:ld,isPowerOfTwo:cd,ceilPowerOfTwo:hd,floorPowerOfTwo:ud,setQuaternionFromProperEuler:fd,normalize:re,denormalize:xn},Tt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=i[0],m=i[3],p=i[6],M=i[1],b=i[4],v=i[7],O=i[2],E=i[5],P=i[8];return r[0]=o*y+a*M+l*O,r[3]=o*m+a*b+l*E,r[6]=o*p+a*v+l*P,r[1]=c*y+h*M+u*O,r[4]=c*m+h*b+u*E,r[7]=c*p+h*v+u*P,r[2]=f*y+d*M+g*O,r[5]=f*m+d*b+g*E,r[8]=f*p+d*v+g*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(i*c-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=f*y,t[4]=(h*e-i*l)*y,t[5]=(i*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new Gt;function wu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dd(){let s=er("canvas");return s.style.display="block",s}var sh={};function Ys(s){s in sh||(sh[s]=!0,console.warn(s))}function pd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function md(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gd(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:Ge,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Po:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rh=[.64,.33,.3,.6,.15,.06],oh=[.2126,.7152,.0722],ah=[.3127,.329],lh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Ge]:{primaries:rh,whitePoint:ah,transfer:Po,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:oh,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:rh,whitePoint:ah,transfer:oe,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:oh,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}});var Zi,ol=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=er("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_d=0,$r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ho(i[o].image)):r.push(Ho(i[o]))}else r=Ho(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ol.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xd=0,Pe=class s extends Yn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Wn,i=Wn,r=Xe,o=Cn,a=on,l=Mn,c=s.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=vn(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Qs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Qs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=pu;Pe.DEFAULT_ANISOTROPY=1;var te=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,O=(p+1)/2,E=(h+f)/4,P=(u+y)/4,L=(g+m)/4;return b>v&&b>O?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=E/n,r=P/n):v>O?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=L/i):O<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(O),n=P/r,i=L/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-y)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends Yn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Pe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $r(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ll=class extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _e=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*y,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let O=Math.sqrt(b),E=Math.atan2(O,p*M);m=Math.sin(m*E)/O,a=Math.sin(a*E)/O}let v=a*M;if(l=l*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+y*v,m===1-a){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wo.copy(this).projectOnVector(t),this.sub(Wo)}reflect(t){return this.sub(Wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new N,hh=new _e,an=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),yr.subVectors(this.max,Bs),Ki.subVectors(t.a,Bs),Ji.subVectors(t.b,Bs),$i.subVectors(t.c,Bs),oi.subVectors(Ji,Ki),ai.subVectors($i,Ji),Ri.subVectors(Ki,$i);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ri.z,Ri.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ri.z,0,-Ri.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ri.y,Ri.x,0];return!jo(e,Ki,Ji,$i,yr)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,Ki,Ji,$i,yr))?!1:(vr.crossVectors(oi,ai),e=[vr.x,vr.y,vr.z],jo(e,Ki,Ji,$i,yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new N,new N,new N,new N,new N,new N,new N,new N],mn=new N,xr=new an,Ki=new N,Ji=new N,$i=new N,oi=new N,ai=new N,Ri=new N,Bs=new N,yr=new N,vr=new N,Ci=new N;function jo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);let a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yd=new an,zs=new N,Xo=new N,tn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Xo)),this.expandByPoint(zs.copy(t.center).sub(Xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fn=new N,Yo=new N,Mr=new N,li=new N,qo=new N,Sr=new N,Zo=new N,gi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Yo.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(Yo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Mr),a=li.dot(this.direction),l=-li.dot(Mr),c=li.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Yo).addScaledVector(Mr,f),d}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,r){qo.subVectors(e,t),Sr.subVectors(n,t),Zo.crossVectors(qo,Sr);let o=this.direction.dot(Zo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);let l=a*this.direction.dot(Sr.crossVectors(li,Sr));if(l<0)return null;let c=a*this.direction.dot(qo.cross(li));if(c<0||l+c>o)return null;let h=-a*li.dot(Zo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,f,d,g,y,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,y,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,Md)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ci.crossVectors(n,Je),ci.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ci.crossVectors(n,Je)),ci.normalize(),br.crossVectors(Je,ci),i[0]=ci.x,i[4]=br.x,i[8]=Je.x,i[1]=ci.y,i[5]=br.y,i[9]=Je.y,i[2]=ci.z,i[6]=br.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],b=n[7],v=n[11],O=n[15],E=i[0],P=i[4],L=i[8],_=i[12],x=i[1],w=i[5],D=i[9],k=i[13],z=i[2],J=i[6],Y=i[10],at=i[14],G=i[3],ot=i[7],ut=i[11],vt=i[15];return r[0]=o*E+a*x+l*z+c*G,r[4]=o*P+a*w+l*J+c*ot,r[8]=o*L+a*D+l*Y+c*ut,r[12]=o*_+a*k+l*at+c*vt,r[1]=h*E+u*x+f*z+d*G,r[5]=h*P+u*w+f*J+d*ot,r[9]=h*L+u*D+f*Y+d*ut,r[13]=h*_+u*k+f*at+d*vt,r[2]=g*E+y*x+m*z+p*G,r[6]=g*P+y*w+m*J+p*ot,r[10]=g*L+y*D+m*Y+p*ut,r[14]=g*_+y*k+m*at+p*vt,r[3]=M*E+b*x+v*z+O*G,r[7]=M*P+b*w+v*J+O*ot,r[11]=M*L+b*D+v*Y+O*ut,r[15]=M*_+b*k+v*at+O*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+y*(+e*l*d-e*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],M=u*m*c-y*f*c+y*l*d-a*m*d-u*l*p+a*f*p,b=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,v=h*y*c-g*u*c+g*a*d-o*y*d-h*a*p+o*u*p,O=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,E=e*M+n*b+i*v+r*O;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return t[0]=M*P,t[1]=(y*f*r-u*m*r-y*i*d+n*m*d+u*i*p-n*f*p)*P,t[2]=(a*m*r-y*l*r+y*i*c-n*m*c-a*i*p+n*l*p)*P,t[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*P,t[4]=b*P,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*P,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*P,t[7]=(o*f*r-h*l*r+h*i*c-e*f*c-o*i*d+e*l*d)*P,t[8]=v*P,t[9]=(g*u*r-h*y*r-g*n*d+e*y*d+h*n*p-e*u*p)*P,t[10]=(o*y*r-g*a*r+g*n*c-e*y*c-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*P,t[12]=O*P,t[13]=(h*y*i-g*u*i+g*n*f-e*y*f-h*n*m+e*u*m)*P,t[14]=(g*a*i-o*y*i-g*n*l+e*y*l+o*n*m-e*a*m)*P,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,M=l*c,b=l*h,v=l*u,O=n.x,E=n.y,P=n.z;return i[0]=(1-(y+p))*O,i[1]=(d+v)*O,i[2]=(g-b)*O,i[3]=0,i[4]=(d-v)*E,i[5]=(1-(f+p))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+b)*P,i[9]=(m-M)*P,i[10]=(1-(f+y))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Qi.set(i[0],i[1],i[2]).length(),o=Qi.set(i[4],i[5],i[6]).length(),a=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);let c=1/r,h=1/o,u=1/a;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=jn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(a===jn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Jr)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=jn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*c,d=(n+i)*h,g,y;if(a===jn)g=(o+r)*u,y=-2*u;else if(a===Jr)g=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qi=new N,gn=new Ft,vd=new N(0,0,0),Md=new N(1,1,1),ci=new N,br=new N,Je=new N,uh=new Ft,fh=new _e,bn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sd=0,dh=new N,ts=new _e,Bn=new Ft,Tr=new N,Gs=new N,bd=new N,Td=new _e,ph=new N(1,0,0),mh=new N(0,1,0),gh=new N(0,0,1),_h={type:"added"},Ad={type:"removed"},es={type:"childadded",child:null},Ko={type:"childremoved",child:null},ee=class s extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new bn,n=new _e,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Gt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tr.copy(t):Tr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Gs,Tr,this.up):Bn.lookAt(Tr,Gs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(Bn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_h),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_h),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ee.DEFAULT_UP=new N(0,1,0);ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new N,zn=new N,Jo=new N,Gn=new N,ns=new N,is=new N,xh=new N,$o=new N,Qo=new N,ta=new N,ea=new te,na=new te,ia=new te,Oi=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_n.subVectors(i,e),zn.subVectors(n,e),Jo.subVectors(t,e);let o=_n.dot(_n),a=_n.dot(zn),l=_n.dot(Jo),c=zn.dot(zn),h=zn.dot(Jo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(o,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return ea.setScalar(0),na.setScalar(0),ia.setScalar(0),ea.fromBufferAttribute(t,e),na.fromBufferAttribute(t,n),ia.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ea,r.x),o.addScaledVector(na,r.y),o.addScaledVector(ia,r.z),o}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),zn.subVectors(t,e),_n.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),_n.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ns.subVectors(i,n),is.subVectors(r,n),$o.subVectors(t,n);let l=ns.dot($o),c=is.dot($o);if(l<=0&&c<=0)return e.copy(n);Qo.subVectors(t,i);let h=ns.dot(Qo),u=is.dot(Qo);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ns,o);ta.subVectors(t,r);let d=ns.dot(ta),g=is.dot(ta);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(is,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return xh.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(xh,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function sa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=Yl(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sa(o,r,t+1/3),this.g=sa(o,r,t),this.b=sa(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=Me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){let n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Yt.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Te(Fe.r*255,0,255))*65536+Math.round(Te(Fe.g*255,0,255))*256+Math.round(Te(Fe.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Fe.copy(this),e);let n=Fe.r,i=Fe.g,r=Fe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Me){Yt.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,i=Fe.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ar);let n=Js(hi.h,Ar.h,e),i=Js(hi.s,Ar.s,e),r=Js(hi.l,Ar.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new xt;xt.NAMES=Eu;var wd=0,qe=class extends Yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=vn(),this.name="",this.blending=us,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ba,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},me=class extends qe{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new N,wr=new Tt,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var eo=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var no=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ed=0,rn=new Ft,ra=new ee,ss=new N,$e=new an,Vs=new an,Ie=new N,pe=class s extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?no:eo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return ra.lookAt(t),ra.updateMatrix(),this.applyMatrix4(ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors($e.min,Vs.min),$e.expandByPoint(Ie),Ie.addVectors($e.max,Vs.max),$e.expandByPoint(Ie)):($e.expandByPoint(Vs.min),$e.expandByPoint(Vs.max))}$e.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(ss.fromBufferAttribute(t,c),Ie.add(ss)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new N,l[L]=new N;let c=new N,h=new N,u=new N,f=new Tt,d=new Tt,g=new Tt,y=new N,m=new N;function p(L,_,x){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[L].add(y),a[_].add(y),a[x].add(y),l[L].add(m),l[_].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,_=M.length;L<_;++L){let x=M[L],w=x.start,D=x.count;for(let k=w,z=w+D;k<z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new N,v=new N,O=new N,E=new N;function P(L){O.fromBufferAttribute(i,L),E.copy(O);let _=a[L];b.copy(_),b.sub(O.multiplyScalar(O.dot(_))).normalize(),v.crossVectors(E,_);let w=v.dot(l[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,w)}for(let L=0,_=M.length;L<_;++L){let x=M[L],w=x.start,D=x.count;for(let k=w,z=w+D;k<z;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new xe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new Ft,Ii=new gi,Er=new tn,vh=new N,Rr=new N,Cr=new N,Ir=new N,oa=new N,Pr=new N,Mh=new N,Lr=new N,Zt=class extends ee{constructor(t=new pe,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(oa.fromBufferAttribute(u,t),o?Pr.addScaledVector(oa,h):Pr.addScaledVector(oa.sub(e),h))}e.add(Pr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Er.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Er,vh)===null||Ii.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,O=b;v<O;v+=3){let E=a.getX(v),P=a.getX(v+1),L=a.getX(v+2);i=Dr(this,p,t,n,c,h,u,E,P,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);i=Dr(this,o,t,n,c,h,u,M,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,O=b;v<O;v+=3){let E=v,P=v+1,L=v+2;i=Dr(this,p,t,n,c,h,u,E,P,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=m,b=m+1,v=m+2;i=Dr(this,o,t,n,c,h,u,M,b,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Rd(s,t,e,n,i,r,o,a){let l;if(t.side===Ye?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===In,a),l===null)return null;Lr.copy(a),Lr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:s}}function Dr(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Rr),s.getVertexPosition(l,Cr),s.getVertexPosition(c,Ir);let h=Rd(s,t,e,n,Rr,Cr,Ir,Mh);if(h){let u=new N;Oi.getBarycoord(Mh,Rr,Cr,Ir,u),i&&(h.uv=Oi.getInterpolatedAttribute(i,a,l,c,u,new Tt)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,l,c,u,new Tt)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Oi.getNormal(Rr,Cr,Ir,f.normal),h.face=f,h.barycoord=u}return h}var Le=class s extends pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(y,m,p,M,b,v,O,E,P,L,_){let x=v/P,w=O/L,D=v/2,k=O/2,z=E/2,J=P+1,Y=L+1,at=0,G=0,ot=new N;for(let ut=0;ut<Y;ut++){let vt=ut*w-k;for(let tt=0;tt<J;tt++){let it=tt*x-D;ot[y]=it*M,ot[m]=vt*b,ot[p]=z,c.push(ot.x,ot.y,ot.z),ot[y]=0,ot[m]=0,ot[p]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(tt/P),u.push(1-ut/L),at+=1}}for(let ut=0;ut<L;ut++)for(let vt=0;vt<P;vt++){let tt=f+vt+J*ut,it=f+vt+J*(ut+1),A=f+(vt+1)+J*(ut+1),I=f+(vt+1)+J*ut;l.push(tt,it,I),l.push(it,A,I),G+=6}a.addGroup(d,G,_),d+=G,f+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function He(s){let t={};for(let e=0;e<s.length;e++){let n=bs(s[e]);for(let i in n)t[i]=n[i]}return t}function Cd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ru(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Id={clone:bs,merge:He},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends qe{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},io=class extends ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ui=new N,Sh=new Tt,bh=new Tt,Ae=class extends io{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,bh),e.subVectors(bh,Sh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,cl=class extends ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ae(rs,os,t,e);i.layers=this.layers,this.add(i);let r=new Ae(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new Ae(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new Ae(rs,os,t,e);a.layers=this.layers,this.add(a);let l=new Ae(rs,os,t,e);l.layers=this.layers,this.add(l);let c=new Ae(rs,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},so=class extends Pe{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new so(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Le(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:pi});r.uniforms.tEquirect.value=e;let o=new Zt(i,r),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Xe),new cl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},aa=new N,Dd=new N,Ud=new Gt,Qe=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=aa.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(aa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ud.getNormalMatrix(t),i=this.coplanarPoint(aa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pi=new tn,Ur=new N,nr=class{constructor(t=new Qe,e=new Qe,n=new Qe,i=new Qe,r=new Qe,o=new Qe){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],y=i[10],m=i[11],p=i[12],M=i[13],b=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,m-d,v-p).normalize(),n[1].setComponents(l+r,f+c,m+d,v+p).normalize(),n[2].setComponents(l+o,f+h,m+g,v+M).normalize(),n[3].setComponents(l-o,f-h,m-g,v-M).normalize(),n[4].setComponents(l-a,f-u,m-y,v-b).normalize(),e===jn)n[5].setComponents(l+a,f+u,m+y,v+b).normalize();else if(e===Jr)n[5].setComponents(a,u,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ur.x=i.normal.x>0?t.max.x:t.min.x,Ur.y=i.normal.y>0?t.max.y:t.min.y,Ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nd(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];s.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var ln=class s extends pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*f-o;for(let b=0;b<c;b++){let v=b*u-r;g.push(v,-M,0),y.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let b=M+c*p,v=M+c*(p+1),O=M+1+c*(p+1),E=M+1+c*p;d.push(b,v,E),d.push(v,O,E)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,Fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Kd=`#ifdef USE_BUMPMAP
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Rp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Up=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Np=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,vm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qm=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,ng=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ig=`#define PHONG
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
}`,sg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,rg=`#define STANDARD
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
}`,og=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ag=`#define TOON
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
}`,lg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cg=`uniform float size;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Od,alphahash_pars_fragment:kd,alphamap_fragment:Fd,alphamap_pars_fragment:Bd,alphatest_fragment:zd,alphatest_pars_fragment:Gd,aomap_fragment:Vd,aomap_pars_fragment:Hd,batching_pars_vertex:Wd,batching_vertex:jd,begin_vertex:Xd,beginnormal_vertex:Yd,bsdfs:qd,iridescence_fragment:Zd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Jd,clipping_planes_pars_fragment:$d,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:fp,colorspace_pars_fragment:dp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:vp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:wp,lights_pars_begin:Ep,lights_toon_fragment:Cp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Pp,lights_phong_pars_fragment:Lp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Up,lights_fragment_begin:Np,lights_fragment_maps:Op,lights_fragment_end:kp,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Hp,map_particle_fragment:Wp,map_particle_pars_fragment:jp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:qp,morphcolor_vertex:Zp,morphnormal_vertex:Kp,morphtarget_pars_vertex:Jp,morphtarget_vertex:$p,normal_fragment_begin:Qp,normal_fragment_maps:tm,normal_pars_fragment:em,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:hm,premultiplied_alpha_fragment:um,project_vertex:fm,dithering_fragment:dm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:xm,shadowmap_vertex:ym,shadowmask_pars_fragment:vm,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:wm,tonemapping_fragment:Em,tonemapping_pars_fragment:Rm,transmission_fragment:Cm,transmission_pars_fragment:Im,uv_pars_fragment:Pm,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Um,background_vert:Nm,background_frag:Om,backgroundCube_vert:km,backgroundCube_frag:Fm,cube_vert:Bm,cube_frag:zm,depth_vert:Gm,depth_frag:Vm,distanceRGBA_vert:Hm,distanceRGBA_frag:Wm,equirect_vert:jm,equirect_frag:Xm,linedashed_vert:Ym,linedashed_frag:qm,meshbasic_vert:Zm,meshbasic_frag:Km,meshlambert_vert:Jm,meshlambert_frag:$m,meshmatcap_vert:Qm,meshmatcap_frag:tg,meshnormal_vert:eg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:sg,meshphysical_vert:rg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:lg,points_vert:cg,points_frag:hg,shadow_vert:ug,shadow_frag:fg,sprite_vert:dg,sprite_frag:pg},dt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Rn={basic:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:He([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:He([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:He([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new xt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:He([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:He([dt.points,dt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:He([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:He([dt.common,dt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:He([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:He([dt.sprite,dt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:He([dt.common,dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:He([dt.lights,dt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Rn.physical={uniforms:He([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Nr={r:0,b:0,g:0},Li=new bn,mg=new Ft;function gg(s,t,e,n,i,r,o){let a=new xt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function y(M){let b=!1,v=g(M);v===null?p(a,l):v&&v.isColor&&(p(v,1),b=!0);let O=s.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===Co)?(h===void 0&&(h=new Zt(new Le(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:bs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Li.copy(b.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(Li)),h.material.toneMapped=Yt.getTransfer(v.colorSpace)!==oe,(u!==v||f!==v.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Zt(new ln(2,2),new ze({name:"BackgroundMaterial",uniforms:bs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(v.colorSpace)!==oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(Nr,Ru(s)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:y,addToRenderList:m}}function _g(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(x,w,D,k,z){let J=!1,Y=u(k,D,w);r!==Y&&(r=Y,c(r.object)),J=d(x,k,D,z),J&&g(x,k,D,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(x,w,D,k),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,w,D){let k=D.wireframe===!0,z=n[x.id];z===void 0&&(z={},n[x.id]=z);let J=z[w.id];J===void 0&&(J={},z[w.id]=J);let Y=J[k];return Y===void 0&&(Y=f(l()),J[k]=Y),Y}function f(x){let w=[],D=[],k=[];for(let z=0;z<e;z++)w[z]=0,D[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:k,object:x,attributes:{},index:null}}function d(x,w,D,k){let z=r.attributes,J=w.attributes,Y=0,at=D.getAttributes();for(let G in at)if(at[G].location>=0){let ut=z[G],vt=J[G];if(vt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(vt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(vt=x.instanceColor)),ut===void 0||ut.attribute!==vt||vt&&ut.data!==vt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function g(x,w,D,k){let z={},J=w.attributes,Y=0,at=D.getAttributes();for(let G in at)if(at[G].location>=0){let ut=J[G];ut===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor));let vt={};vt.attribute=ut,ut&&ut.data&&(vt.data=ut.data),z[G]=vt,Y++}r.attributes=z,r.attributesNum=Y,r.index=k}function y(){let x=r.newAttributes;for(let w=0,D=x.length;w<D;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){let D=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;D[x]=1,k[x]===0&&(s.enableVertexAttribArray(x),k[x]=1),z[x]!==w&&(s.vertexAttribDivisor(x,w),z[x]=w)}function M(){let x=r.newAttributes,w=r.enabledAttributes;for(let D=0,k=w.length;D<k;D++)w[D]!==x[D]&&(s.disableVertexAttribArray(D),w[D]=0)}function b(x,w,D,k,z,J,Y){Y===!0?s.vertexAttribIPointer(x,w,D,z,J):s.vertexAttribPointer(x,w,D,k,z,J)}function v(x,w,D,k){y();let z=k.attributes,J=D.getAttributes(),Y=w.defaultAttributeValues;for(let at in J){let G=J[at];if(G.location>=0){let ot=z[at];if(ot===void 0&&(at==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),at==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){let ut=ot.normalized,vt=ot.itemSize,tt=t.get(ot);if(tt===void 0)continue;let it=tt.buffer,A=tt.type,I=tt.bytesPerElement,U=A===s.INT||A===s.UNSIGNED_INT||ot.gpuType===Bl;if(ot.isInterleavedBufferAttribute){let R=ot.data,B=R.stride,j=ot.offset;if(R.isInstancedInterleavedBuffer){for(let K=0;K<G.locationSize;K++)p(G.location+K,R.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let K=0;K<G.locationSize;K++)m(G.location+K);s.bindBuffer(s.ARRAY_BUFFER,it);for(let K=0;K<G.locationSize;K++)b(G.location+K,vt/G.locationSize,A,ut,B*I,(j+vt/G.locationSize*K)*I,U)}else{if(ot.isInstancedBufferAttribute){for(let R=0;R<G.locationSize;R++)p(G.location+R,ot.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let R=0;R<G.locationSize;R++)m(G.location+R);s.bindBuffer(s.ARRAY_BUFFER,it);for(let R=0;R<G.locationSize;R++)b(G.location+R,vt/G.locationSize,A,ut,vt*I,vt/G.locationSize*R*I,U)}}else if(Y!==void 0){let ut=Y[at];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(G.location,ut);break;case 3:s.vertexAttrib3fv(G.location,ut);break;case 4:s.vertexAttrib4fv(G.location,ut);break;default:s.vertexAttrib1fv(G.location,ut)}}}}M()}function O(){L();for(let x in n){let w=n[x];for(let D in w){let k=w[D];for(let z in k)h(k[z].object),delete k[z];delete w[D]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let D in w){let k=w[D];for(let z in k)h(k[z].object),delete k[z];delete w[D]}delete n[x.id]}function P(x){for(let w in n){let D=n[w];if(D[x.id]===void 0)continue;let k=D[x.id];for(let z in k)h(k[z].object),delete k[z];delete D[x.id]}}function L(){_(),o=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:O,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function xg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==on&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let L=P===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Mn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==yn&&!L)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:O,maxSamples:E}}function vg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Qe,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,b=M*4,v=p.clippingState||null;l.value=v,v=h(g,f,b,d);for(let O=0;O!==b;++O)v[O]=e[O];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=d;b!==y;++b,v+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Mg(s){let t=new WeakMap;function e(o,a){return a===Pa?o.mapping=gs:a===La&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pa||a===La)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hl(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _i=class extends io{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,Th=[.125,.215,.35,.446,.526,.582],ki=20,la=new _i,Ah=new xt,ca=null,ha=0,ua=0,fa=!1,Ui=(1+Math.sqrt(5))/2,as=1/Ui,wh=[new N(-Ui,as,0),new N(Ui,as,0),new N(-as,0,Ui),new N(as,0,Ui),new N(0,Ui,-as),new N(0,Ui,as),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],ro=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ca,ha,ua),this._renderer.xr.enabled=fa,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ca=this._renderer.getRenderTarget(),ha=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:Wi,format:on,colorSpace:Ge,depthBuffer:!1},i=Eh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=bg(r,t,e)}return i}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,n,i){let a=new Ae(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ah),h.toneMapping=mi,h.autoClear=!1;let d=new me({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new Zt(new Le,d),y=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,y=!0):(d.color.copy(Ah),y=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;Or(i,M*b,p>2?b:0,b,b),h.setRenderTarget(i),y&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===gs||t.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Or(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,la)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wh[(i-r-1)%wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ki-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let p=[],M=0;for(let P=0;P<ki;++P){let L=P/y,_=Math.exp(-L*L/2);p.push(_),P===0?M+=_:P<m&&(M+=2*_)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;let v=this._sizeLods[i],O=3*v*(i>b-hs?i-b+hs:0),E=4*(this._cubeSize-v);Or(e,O,E,3*v,2*v),l.setRenderTarget(e),l.render(u,la)}};function Sg(s){let t=[],e=[],n=[],i=s,r=s-hs+1+Th.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-hs?l=Th[o-s+hs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,M=new Float32Array(y*g*d),b=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let P=E%3*2/3-1,L=E>2?0:-1,_=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];M.set(_,y*g*E),b.set(f,m*g*E);let x=[E,E,E,E,E,E];v.set(x,p*g*E)}let O=new pe;O.setAttribute("position",new xe(M,y)),O.setAttribute("uv",new xe(b,m)),O.setAttribute("faceIndex",new xe(v,p)),t.push(O),i>hs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eh(s,t,e){let n=new Sn(s,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function bg(s,t,e){let n=new Float32Array(ki),i=new N(0,1,0);return new ze({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Rh(){return new ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ch(){return new ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pa||l===La,h=l===gs||l===_s;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ro(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new ro(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ag(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function wg(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)t.update(y[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let M=d.array;y=d.version;for(let b=0,v=M.length;b<v;b+=3){let O=M[b+0],E=M[b+1],P=M[b+2];f.push(O,E,E,P,P,O)}}else if(g!==void 0){let M=g.array;y=g.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let O=b+0,E=b+1,P=b+2;f.push(O,E,E,P,P,O)}}else return;let m=new(wu(f)?no:eo)(f,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Eg(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*y[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Cg(s,t,e){let n=new WeakMap,i=new te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let _=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,O=1;v>t.maxTextureSize&&(O=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*O*4*u),P=new Qr(E,v,O,u);P.type=yn,P.needsUpdate=!0;let L=b*4;for(let x=0;x<u;x++){let w=m[x],D=p[x],k=M[x],z=v*O*4*x;for(let J=0;J<w.count;J++){let Y=J*L;d===!0&&(i.fromBufferAttribute(w,J),E[z+Y+0]=i.x,E[z+Y+1]=i.y,E[z+Y+2]=i.z,E[z+Y+3]=0),g===!0&&(i.fromBufferAttribute(D,J),E[z+Y+4]=i.x,E[z+Y+5]=i.y,E[z+Y+6]=i.z,E[z+Y+7]=0),y===!0&&(i.fromBufferAttribute(k,J),E[z+Y+8]=i.x,E[z+Y+9]=i.y,E[z+Y+10]=i.z,E[z+Y+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:P,size:new Tt(v,O)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ig(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ts=class extends Pe{constructor(t,e,n,i,r,o,a,l,c,h=fs){if(h!==fs&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Bi),n===void 0&&h===ys&&(n=xs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Be,this.minFilter=l!==void 0?l:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Iu=new Pe,Ih=new Ts(1,1),Pu=new Qr,Lu=new ll,Du=new so,Ph=[],Lh=[],Dh=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);function Is(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ph[i];if(r===void 0&&(r=new Float32Array(i),Ph[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Lo(s,t){let e=Lh[t];e===void 0&&(e=new Int32Array(t),Lh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function Ng(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Nh.set(n),s.uniformMatrix2fv(this.addr,!1,Nh),Ee(e,n)}}function Og(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Uh.set(n),s.uniformMatrix3fv(this.addr,!1,Uh),Ee(e,n)}}function kg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;Dh.set(n),s.uniformMatrix4fv(this.addr,!1,Dh),Ee(e,n)}}function Fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function Vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function Wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function Xg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ih.compareFunction=Au,r=Ih):r=Iu,e.setTexture2D(t||r,i)}function Yg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Lu,i)}function qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Du,i)}function Zg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pu,i)}function Kg(s){switch(s){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return Ug;case 35674:return Ng;case 35675:return Og;case 35676:return kg;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Hg;case 36295:return Wg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Zg}}function Jg(s,t){s.uniform1fv(this.addr,t)}function $g(s,t){let e=Is(t,this.size,2);s.uniform2fv(this.addr,e)}function Qg(s,t){let e=Is(t,this.size,3);s.uniform3fv(this.addr,e)}function t_(s,t){let e=Is(t,this.size,4);s.uniform4fv(this.addr,e)}function e_(s,t){let e=Is(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function n_(s,t){let e=Is(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function i_(s,t){let e=Is(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function s_(s,t){s.uniform1iv(this.addr,t)}function r_(s,t){s.uniform2iv(this.addr,t)}function o_(s,t){s.uniform3iv(this.addr,t)}function a_(s,t){s.uniform4iv(this.addr,t)}function l_(s,t){s.uniform1uiv(this.addr,t)}function c_(s,t){s.uniform2uiv(this.addr,t)}function h_(s,t){s.uniform3uiv(this.addr,t)}function u_(s,t){s.uniform4uiv(this.addr,t)}function f_(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Iu,r[o])}function d_(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Lu,r[o])}function p_(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Du,r[o])}function m_(s,t,e){let n=this.cache,i=t.length,r=Lo(e,i);we(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Pu,r[o])}function g_(s){switch(s){case 5126:return Jg;case 35664:return $g;case 35665:return Qg;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kg(e.type)}},fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g_(e.type)}},dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},da=/(\w+)(\])?(\[|\.)?/g;function Oh(s,t){s.seq.push(t),s.map[t.id]=t}function __(s,t,e){let n=s.name,i=n.length;for(da.lastIndex=0;;){let r=da.exec(n),o=da.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Oh(e,c===void 0?new ul(a,s,t):new fl(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new dl(a),Oh(e,u)),e=u}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);__(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function kh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var x_=37297,y_=0;function v_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Fh=new Gt;function M_(s){Yt._getMatrix(Fh,Yt.workingColorSpace,s);let t=`mat3( ${Fh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case Po:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+v_(s.getShaderSource(t),o)}else return i}function S_(s,t){let e=M_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function b_(s,t){let e;switch(t){case Lf:e="Linear";break;case Df:e="Reinhard";break;case Uf:e="Cineon";break;case Nf:e="ACESFilmic";break;case kf:e="AgX";break;case Ff:e="Neutral";break;case Of:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kr=new N;function T_(){Yt.getLuminanceCoefficients(kr);let s=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function w_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function qs(s){return s!==""}function zh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(s){return s.replace(R_,I_)}var C_=new Map;function I_(s,t){let e=Ht[t];if(e===void 0){let n=C_.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}var P_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(s){return s.replace(P_,L_)}function L_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Hh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function D_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function U_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N_(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function O_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kl:t="ENVMAP_BLENDING_MULTIPLY";break;case If:t="ENVMAP_BLENDING_MIX";break;case Pf:t="ENVMAP_BLENDING_ADD";break}return t}function k_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function F_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D_(e),c=U_(e),h=N_(e),u=O_(e),f=k_(e),d=A_(e),g=w_(r),y=i.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==mi?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,S_("linearToOutputTexel",e.outputColorSpace),T_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=pl(o),o=zh(o,e),o=Gh(o,e),a=pl(a),a=zh(a,e),a=Gh(a,e),o=Vh(o),a=Vh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,v=M+p+a,O=kh(i,i.VERTEX_SHADER,b),E=kh(i,i.FRAGMENT_SHADER,v);i.attachShader(y,O),i.attachShader(y,E),e.index0AttributeName!==void 0?i.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(y,0,"position"),i.linkProgram(y);function P(w){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(y).trim(),k=i.getShaderInfoLog(O).trim(),z=i.getShaderInfoLog(E).trim(),J=!0,Y=!0;if(i.getProgramParameter(y,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,y,O,E);else{let at=Bh(i,O,"vertex"),G=Bh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(y,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+at+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(k===""||z==="")&&(Y=!1);Y&&(w.diagnostics={runnable:J,programLog:D,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(O),i.deleteShader(E),L=new ps(i,y),_=E_(i,y)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let _;this.getAttributes=function(){return _===void 0&&P(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(y,x_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=O,this.fragmentShader=E,this}var B_=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gl(t),e.set(t,n)),n}},gl=class{constructor(t){this.id=B_++,this.code=t,this.usedTimes=0}};function z_(s,t,e,n,i,r,o){let a=new to,l=new ml,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,x,w,D,k){let z=D.fog,J=k.geometry,Y=_.isMeshStandardMaterial?D.environment:null,at=(_.isMeshStandardMaterial?e:t).get(_.envMap||Y),G=at&&at.mapping===Co?at.image.height:null,ot=g[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let ut=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,vt=ut!==void 0?ut.length:0,tt=0;J.morphAttributes.position!==void 0&&(tt=1),J.morphAttributes.normal!==void 0&&(tt=2),J.morphAttributes.color!==void 0&&(tt=3);let it,A,I,U;if(ot){let se=Rn[ot];it=se.vertexShader,A=se.fragmentShader}else it=_.vertexShader,A=_.fragmentShader,l.update(_),I=l.getVertexShaderID(_),U=l.getFragmentShaderID(_);let R=s.getRenderTarget(),B=s.state.buffers.depth.getReversed(),j=k.isInstancedMesh===!0,K=k.isBatchedMesh===!0,nt=!!_.map,$=!!_.matcap,ft=!!at,F=!!_.aoMap,Wt=!!_.lightMap,Pt=!!_.bumpMap,kt=!!_.normalMap,At=!!_.displacementMap,Jt=!!_.emissiveMap,Lt=!!_.metalnessMap,C=!!_.roughnessMap,S=_.anisotropy>0,X=_.clearcoat>0,st=_.dispersion>0,lt=_.iridescence>0,et=_.sheen>0,Ct=_.transmission>0,mt=S&&!!_.anisotropyMap,Mt=X&&!!_.clearcoatMap,Kt=X&&!!_.clearcoatNormalMap,ct=X&&!!_.clearcoatRoughnessMap,St=lt&&!!_.iridescenceMap,Dt=lt&&!!_.iridescenceThicknessMap,Ut=et&&!!_.sheenColorMap,bt=et&&!!_.sheenRoughnessMap,qt=!!_.specularMap,Vt=!!_.specularColorMap,le=!!_.specularIntensityMap,V=Ct&&!!_.transmissionMap,pt=Ct&&!!_.thicknessMap,Q=!!_.gradientMap,rt=!!_.alphaMap,yt=_.alphaTest>0,gt=!!_.alphaHash,Bt=!!_.extensions,ge=mi;_.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ge=s.toneMapping);let Oe={shaderID:ot,shaderType:_.type,shaderName:_.name,vertexShader:it,fragmentShader:A,defines:_.defines,customVertexShaderID:I,customFragmentShaderID:U,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:K,batchingColor:K&&k._colorsTexture!==null,instancing:j,instancingColor:j&&k.instanceColor!==null,instancingMorph:j&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:R===null?s.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ge,alphaToCoverage:!!_.alphaToCoverage,map:nt,matcap:$,envMap:ft,envMapMode:ft&&at.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:Wt,bumpMap:Pt,normalMap:kt,displacementMap:f&&At,emissiveMap:Jt,normalMapObjectSpace:kt&&_.normalMapType===Hf,normalMapTangentSpace:kt&&_.normalMapType===Xl,metalnessMap:Lt,roughnessMap:C,anisotropy:S,anisotropyMap:mt,clearcoat:X,clearcoatMap:Mt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ct,dispersion:st,iridescence:lt,iridescenceMap:St,iridescenceThicknessMap:Dt,sheen:et,sheenColorMap:Ut,sheenRoughnessMap:bt,specularMap:qt,specularColorMap:Vt,specularIntensityMap:le,transmission:Ct,transmissionMap:V,thicknessMap:pt,gradientMap:Q,opaque:_.transparent===!1&&_.blending===us&&_.alphaToCoverage===!1,alphaMap:rt,alphaTest:yt,alphaHash:gt,combine:_.combine,mapUv:nt&&y(_.map.channel),aoMapUv:F&&y(_.aoMap.channel),lightMapUv:Wt&&y(_.lightMap.channel),bumpMapUv:Pt&&y(_.bumpMap.channel),normalMapUv:kt&&y(_.normalMap.channel),displacementMapUv:At&&y(_.displacementMap.channel),emissiveMapUv:Jt&&y(_.emissiveMap.channel),metalnessMapUv:Lt&&y(_.metalnessMap.channel),roughnessMapUv:C&&y(_.roughnessMap.channel),anisotropyMapUv:mt&&y(_.anisotropyMap.channel),clearcoatMapUv:Mt&&y(_.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&y(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&y(_.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&y(_.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&y(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&y(_.sheenColorMap.channel),sheenRoughnessMapUv:bt&&y(_.sheenRoughnessMap.channel),specularMapUv:qt&&y(_.specularMap.channel),specularColorMapUv:Vt&&y(_.specularColorMap.channel),specularIntensityMapUv:le&&y(_.specularIntensityMap.channel),transmissionMapUv:V&&y(_.transmissionMap.channel),thicknessMapUv:pt&&y(_.thicknessMap.channel),alphaMapUv:rt&&y(_.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(kt||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!J.attributes.uv&&(nt||rt),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:B,skinning:k.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:tt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:nt&&_.map.isVideoTexture===!0&&Yt.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:Jt&&_.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Se,flipSided:_.side===Ye,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Bt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&_.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)x.push(w),x.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(M(x,_),b(x,_),x.push(s.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function M(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function b(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let x=g[_.type],w;if(x){let D=Rn[x];w=Id.clone(D.uniforms)}else w=_.uniforms;return w}function O(_,x){let w;for(let D=0,k=h.length;D<k;D++){let z=h[D];if(z.cacheKey===x){w=z,++w.usedTimes;break}}return w===void 0&&(w=new F_(s,x,_,r),h.push(w)),w}function E(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function P(_){l.remove(_)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:O,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:L}}function G_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function V_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function jh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,y,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||V_),n.length>1&&n.sort(f||Wh),i.length>1&&i.sort(f||Wh)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function H_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new jh,s.set(n,[o])):i>=r.length?(o=new jh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function W_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new xt};break;case"SpotLight":e={position:new N,direction:new N,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function j_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var X_=0;function Y_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function q_(s){let t=new W_,e=j_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,r=new Ft,o=new Ft;function a(c){let h=0,u=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,b=0,v=0,O=0,E=0,P=0;c.sort(Y_);for(let _=0,x=c.length;_<x;_++){let w=c[_],D=w.color,k=w.intensity,z=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=D.r*k,u+=D.g*k,f+=D.b*k;else if(w.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(w.sh.coefficients[Y],k);P++}else if(w.isDirectionalLight){let Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let at=w.shadow,G=e.get(w);G.shadowIntensity=at.intensity,G.shadowBias=at.bias,G.shadowNormalBias=at.normalBias,G.shadowRadius=at.radius,G.shadowMapSize=at.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=w.shadow.matrix,M++}n.directional[d]=Y,d++}else if(w.isSpotLight){let Y=t.get(w);Y.position.setFromMatrixPosition(w.matrixWorld),Y.color.copy(D).multiplyScalar(k),Y.distance=z,Y.coneCos=Math.cos(w.angle),Y.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),Y.decay=w.decay,n.spot[y]=Y;let at=w.shadow;if(w.map&&(n.spotLightMap[O]=w.map,O++,at.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[y]=at.matrix,w.castShadow){let G=e.get(w);G.shadowIntensity=at.intensity,G.shadowBias=at.bias,G.shadowNormalBias=at.normalBias,G.shadowRadius=at.radius,G.shadowMapSize=at.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=J,v++}y++}else if(w.isRectAreaLight){let Y=t.get(w);Y.color.copy(D).multiplyScalar(k),Y.halfWidth.set(w.width*.5,0,0),Y.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=Y,m++}else if(w.isPointLight){let Y=t.get(w);if(Y.color.copy(w.color).multiplyScalar(w.intensity),Y.distance=w.distance,Y.decay=w.decay,w.castShadow){let at=w.shadow,G=e.get(w);G.shadowIntensity=at.intensity,G.shadowBias=at.bias,G.shadowNormalBias=at.normalBias,G.shadowRadius=at.radius,G.shadowMapSize=at.mapSize,G.shadowCameraNear=at.camera.near,G.shadowCameraFar=at.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=w.shadow.matrix,b++}n.point[g]=Y,g++}else if(w.isHemisphereLight){let Y=t.get(w);Y.skyColor.copy(w.color).multiplyScalar(k),Y.groundColor.copy(w.groundColor).multiplyScalar(k),n.hemi[p]=Y,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==b||L.numSpotShadows!==v||L.numSpotMaps!==O||L.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+O-E,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,L.directionalLength=d,L.pointLength=g,L.spotLength=y,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=b,L.numSpotShadows=v,L.numSpotMaps=O,L.numLightProbes=P,n.version=X_++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Xh(s){let t=new q_(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Z_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Xh(s),t.set(i,[a])):r>=o.length?(a=new Xh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _l=class extends qe{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xl=class extends qe{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $_(s,t,e){let n=new nr,i=new Tt,r=new Tt,o=new te,a=new _l({depthPacking:Vf}),l=new xl,c={},h=e.maxTextureSize,u={[In]:Ye,[Ye]:In,[Se]:Se},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:K_,fragmentShader:J_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(E,P,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let _=s.getRenderTarget(),x=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),D=s.state;D.setBlending(pi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let k=p!==Hn&&this.type===Hn,z=p===Hn&&this.type!==Hn;for(let J=0,Y=E.length;J<Y;J++){let at=E[J],G=at.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ot=G.getFrameExtents();if(i.multiply(ot),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ot.x),i.x=r.x*ot.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ot.y),i.y=r.y*ot.y,G.mapSize.y=r.y)),G.map===null||k===!0||z===!0){let vt=this.type!==Hn?{minFilter:Be,magFilter:Be}:{};G.map!==null&&G.map.dispose(),G.map=new Sn(i.x,i.y,vt),G.map.texture.name=at.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let ut=G.getViewportCount();for(let vt=0;vt<ut;vt++){let tt=G.getViewport(vt);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),D.viewport(o),G.updateMatrices(at,vt),n=G.getFrustum(),v(P,L,G.camera,at,this.type)}G.isPointLightShadow!==!0&&this.type===Hn&&M(G,L),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(_,x,w)};function M(E,P){let L=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Sn(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(P,null,L,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(P,null,L,d,y,null)}function b(E,P,L,_){let x=null,w=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)x=w;else if(x=L.isPointLight===!0?l:a,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let D=x.uuid,k=P.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let J=z[k];J===void 0&&(J=x.clone(),z[k]=J,P.addEventListener("dispose",O)),x=J}if(x.visible=P.visible,x.wireframe=P.wireframe,_===Hn?x.side=P.shadowSide!==null?P.shadowSide:P.side:x.side=P.shadowSide!==null?P.shadowSide:u[P.side],x.alphaMap=P.alphaMap,x.alphaTest=P.alphaTest,x.map=P.map,x.clipShadows=P.clipShadows,x.clippingPlanes=P.clippingPlanes,x.clipIntersection=P.clipIntersection,x.displacementMap=P.displacementMap,x.displacementScale=P.displacementScale,x.displacementBias=P.displacementBias,x.wireframeLinewidth=P.wireframeLinewidth,x.linewidth=P.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let D=s.properties.get(x);D.light=L}return x}function v(E,P,L,_,x){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Hn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let k=t.update(E),z=E.material;if(Array.isArray(z)){let J=k.groups;for(let Y=0,at=J.length;Y<at;Y++){let G=J[Y],ot=z[G.materialIndex];if(ot&&ot.visible){let ut=b(E,ot,_,x);E.onBeforeShadow(s,E,P,L,k,ut,G),s.renderBufferDirect(L,null,k,ut,E,G),E.onAfterShadow(s,E,P,L,k,ut,G)}}}else if(z.visible){let J=b(E,z,_,x);E.onBeforeShadow(s,E,P,L,k,J,null),s.renderBufferDirect(L,null,k,J,E,null),E.onAfterShadow(s,E,P,L,k,J,null)}}let D=E.children;for(let k=0,z=D.length;k<z;k++)v(D[k],P,L,_,x)}function O(E){E.target.removeEventListener("dispose",O);for(let L in c){let _=c[L],x=E.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var Q_={[Ta]:Aa,[wa]:Ca,[Ea]:Ia,[ms]:Ra,[Aa]:Ta,[Ca]:wa,[Ia]:Ea,[Ra]:ms};function t0(s,t){function e(){let V=!1,pt=new te,Q=null,rt=new te(0,0,0,0);return{setMask:function(yt){Q!==yt&&!V&&(s.colorMask(yt,yt,yt,yt),Q=yt)},setLocked:function(yt){V=yt},setClear:function(yt,gt,Bt,ge,Oe){Oe===!0&&(yt*=ge,gt*=ge,Bt*=ge),pt.set(yt,gt,Bt,ge),rt.equals(pt)===!1&&(s.clearColor(yt,gt,Bt,ge),rt.copy(pt))},reset:function(){V=!1,Q=null,rt.set(-1,0,0,0)}}}function n(){let V=!1,pt=!1,Q=null,rt=null,yt=null;return{setReversed:function(gt){if(pt!==gt){let Bt=t.get("EXT_clip_control");pt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let ge=yt;yt=null,this.setClear(ge)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?R(s.DEPTH_TEST):B(s.DEPTH_TEST)},setMask:function(gt){Q!==gt&&!V&&(s.depthMask(gt),Q=gt)},setFunc:function(gt){if(pt&&(gt=Q_[gt]),rt!==gt){switch(gt){case Ta:s.depthFunc(s.NEVER);break;case Aa:s.depthFunc(s.ALWAYS);break;case wa:s.depthFunc(s.LESS);break;case ms:s.depthFunc(s.LEQUAL);break;case Ea:s.depthFunc(s.EQUAL);break;case Ra:s.depthFunc(s.GEQUAL);break;case Ca:s.depthFunc(s.GREATER);break;case Ia:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=gt}},setLocked:function(gt){V=gt},setClear:function(gt){yt!==gt&&(pt&&(gt=1-gt),s.clearDepth(gt),yt=gt)},reset:function(){V=!1,Q=null,rt=null,yt=null,pt=!1}}}function i(){let V=!1,pt=null,Q=null,rt=null,yt=null,gt=null,Bt=null,ge=null,Oe=null;return{setTest:function(se){V||(se?R(s.STENCIL_TEST):B(s.STENCIL_TEST))},setMask:function(se){pt!==se&&!V&&(s.stencilMask(se),pt=se)},setFunc:function(se,dn,Nn){(Q!==se||rt!==dn||yt!==Nn)&&(s.stencilFunc(se,dn,Nn),Q=se,rt=dn,yt=Nn)},setOp:function(se,dn,Nn){(gt!==se||Bt!==dn||ge!==Nn)&&(s.stencilOp(se,dn,Nn),gt=se,Bt=dn,ge=Nn)},setLocked:function(se){V=se},setClear:function(se){Oe!==se&&(s.clearStencil(se),Oe=se)},reset:function(){V=!1,pt=null,Q=null,rt=null,yt=null,gt=null,Bt=null,ge=null,Oe=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,b=null,v=null,O=null,E=null,P=new xt(0,0,0),L=0,_=!1,x=null,w=null,D=null,k=null,z=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,at=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=at>=1):G.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=at>=2);let ot=null,ut={},vt=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),it=new te().fromArray(vt),A=new te().fromArray(tt);function I(V,pt,Q,rt){let yt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(V,gt),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<Q;Bt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(pt+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return gt}let U={};U[s.TEXTURE_2D]=I(s.TEXTURE_2D,s.TEXTURE_2D,1),U[s.TEXTURE_CUBE_MAP]=I(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[s.TEXTURE_2D_ARRAY]=I(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),U[s.TEXTURE_3D]=I(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),R(s.DEPTH_TEST),o.setFunc(ms),Pt(!1),kt(Yc),R(s.CULL_FACE),F(pi);function R(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function B(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function j(V,pt){return u[V]!==pt?(s.bindFramebuffer(V,pt),u[V]=pt,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=pt),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function K(V,pt){let Q=d,rt=!1;if(V){Q=f.get(pt),Q===void 0&&(Q=[],f.set(pt,Q));let yt=V.textures;if(Q.length!==yt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Bt=yt.length;gt<Bt;gt++)Q[gt]=s.COLOR_ATTACHMENT0+gt;Q.length=yt.length,rt=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,rt=!0);rt&&s.drawBuffers(Q)}function nt(V){return g!==V?(s.useProgram(V),g=V,!0):!1}let $={[Ni]:s.FUNC_ADD,[df]:s.FUNC_SUBTRACT,[pf]:s.FUNC_REVERSE_SUBTRACT};$[mf]=s.MIN,$[gf]=s.MAX;let ft={[_f]:s.ZERO,[xf]:s.ONE,[yf]:s.SRC_COLOR,[Sa]:s.SRC_ALPHA,[Af]:s.SRC_ALPHA_SATURATE,[bf]:s.DST_COLOR,[Mf]:s.DST_ALPHA,[vf]:s.ONE_MINUS_SRC_COLOR,[ba]:s.ONE_MINUS_SRC_ALPHA,[Tf]:s.ONE_MINUS_DST_COLOR,[Sf]:s.ONE_MINUS_DST_ALPHA,[wf]:s.CONSTANT_COLOR,[Ef]:s.ONE_MINUS_CONSTANT_COLOR,[Rf]:s.CONSTANT_ALPHA,[Cf]:s.ONE_MINUS_CONSTANT_ALPHA};function F(V,pt,Q,rt,yt,gt,Bt,ge,Oe,se){if(V===pi){y===!0&&(B(s.BLEND),y=!1);return}if(y===!1&&(R(s.BLEND),y=!0),V!==ff){if(V!==m||se!==_){if((p!==Ni||v!==Ni)&&(s.blendEquation(s.FUNC_ADD),p=Ni,v=Ni),se)switch(V){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qc:s.blendFunc(s.ONE,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,b=null,O=null,E=null,P.set(0,0,0),L=0,m=V,_=se}return}yt=yt||pt,gt=gt||Q,Bt=Bt||rt,(pt!==p||yt!==v)&&(s.blendEquationSeparate($[pt],$[yt]),p=pt,v=yt),(Q!==M||rt!==b||gt!==O||Bt!==E)&&(s.blendFuncSeparate(ft[Q],ft[rt],ft[gt],ft[Bt]),M=Q,b=rt,O=gt,E=Bt),(ge.equals(P)===!1||Oe!==L)&&(s.blendColor(ge.r,ge.g,ge.b,Oe),P.copy(ge),L=Oe),m=V,_=!1}function Wt(V,pt){V.side===Se?B(s.CULL_FACE):R(s.CULL_FACE);let Q=V.side===Ye;pt&&(Q=!Q),Pt(Q),V.blending===us&&V.transparent===!1?F(pi):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let rt=V.stencilWrite;a.setTest(rt),rt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Jt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?R(s.SAMPLE_ALPHA_TO_COVERAGE):B(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(V){x!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),x=V)}function kt(V){V!==hf?(R(s.CULL_FACE),V!==w&&(V===Yc?s.cullFace(s.BACK):V===uf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):B(s.CULL_FACE),w=V}function At(V){V!==D&&(Y&&s.lineWidth(V),D=V)}function Jt(V,pt,Q){V?(R(s.POLYGON_OFFSET_FILL),(k!==pt||z!==Q)&&(s.polygonOffset(pt,Q),k=pt,z=Q)):B(s.POLYGON_OFFSET_FILL)}function Lt(V){V?R(s.SCISSOR_TEST):B(s.SCISSOR_TEST)}function C(V){V===void 0&&(V=s.TEXTURE0+J-1),ot!==V&&(s.activeTexture(V),ot=V)}function S(V,pt,Q){Q===void 0&&(ot===null?Q=s.TEXTURE0+J-1:Q=ot);let rt=ut[Q];rt===void 0&&(rt={type:void 0,texture:void 0},ut[Q]=rt),(rt.type!==V||rt.texture!==pt)&&(ot!==Q&&(s.activeTexture(Q),ot=Q),s.bindTexture(V,pt||U[V]),rt.type=V,rt.texture=pt)}function X(){let V=ut[ot];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function st(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(V){it.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),it.copy(V))}function bt(V){A.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),A.copy(V))}function qt(V,pt){let Q=c.get(pt);Q===void 0&&(Q=new WeakMap,c.set(pt,Q));let rt=Q.get(V);rt===void 0&&(rt=s.getUniformBlockIndex(pt,V.name),Q.set(V,rt))}function Vt(V,pt){let rt=c.get(pt).get(V);l.get(pt)!==rt&&(s.uniformBlockBinding(pt,rt,V.__bindingPointIndex),l.set(pt,rt))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ot=null,ut={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,b=null,v=null,O=null,E=null,P=new xt(0,0,0),L=0,_=!1,x=null,w=null,D=null,k=null,z=null,it.set(0,0,s.canvas.width,s.canvas.height),A.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:R,disable:B,bindFramebuffer:j,drawBuffers:K,useProgram:nt,setBlending:F,setMaterial:Wt,setFlipSided:Pt,setCullFace:kt,setLineWidth:At,setPolygonOffset:Jt,setScissorTest:Lt,activeTexture:C,bindTexture:S,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:lt,texImage2D:St,texImage3D:Dt,updateUBOMapping:qt,uniformBlockBinding:Vt,texStorage2D:Kt,texStorage3D:ct,texSubImage2D:et,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:Mt,scissor:Ut,viewport:bt,reset:le}}function Yh(s,t,e,n){let i=e0(n);switch(e){case xu:return s*t;case vu:return s*t;case Mu:return s*t*2;case Vl:return s*t/i.components*i.byteLength;case Hl:return s*t/i.components*i.byteLength;case Su:return s*t*2/i.components*i.byteLength;case Wl:return s*t*2/i.components*i.byteLength;case yu:return s*t*3/i.components*i.byteLength;case on:return s*t*4/i.components*i.byteLength;case jl:return s*t*4/i.components*i.byteLength;case Xr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Oa:return Math.max(s,16)*Math.max(t,8)/4;case Da:case Na:return Math.max(s,8)*Math.max(t,8)/2;case ka:case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kr:case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bu:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(s){switch(s){case Mn:case mu:return{byteLength:1,components:1};case tr:case gu:case Wi:return{byteLength:2,components:1};case zl:case Gl:return{byteLength:2,components:4};case Bi:case Bl:case yn:return{byteLength:4,components:1};case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function n0(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):er("canvas")}function y(C,S,X){let st=1,lt=Lt(C);if((lt.width>X||lt.height>X)&&(st=X/Math.max(lt.width,lt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let et=Math.floor(st*lt.width),Ct=Math.floor(st*lt.height);u===void 0&&(u=g(et,Ct));let mt=S?g(et,Ct):u;return mt.width=et,mt.height=Ct,mt.getContext("2d").drawImage(C,0,0,et,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+et+"x"+Ct+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(C,S,X,st,lt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=S;if(S===s.RED&&(X===s.FLOAT&&(et=s.R32F),X===s.HALF_FLOAT&&(et=s.R16F),X===s.UNSIGNED_BYTE&&(et=s.R8)),S===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.R8UI),X===s.UNSIGNED_SHORT&&(et=s.R16UI),X===s.UNSIGNED_INT&&(et=s.R32UI),X===s.BYTE&&(et=s.R8I),X===s.SHORT&&(et=s.R16I),X===s.INT&&(et=s.R32I)),S===s.RG&&(X===s.FLOAT&&(et=s.RG32F),X===s.HALF_FLOAT&&(et=s.RG16F),X===s.UNSIGNED_BYTE&&(et=s.RG8)),S===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.RG8UI),X===s.UNSIGNED_SHORT&&(et=s.RG16UI),X===s.UNSIGNED_INT&&(et=s.RG32UI),X===s.BYTE&&(et=s.RG8I),X===s.SHORT&&(et=s.RG16I),X===s.INT&&(et=s.RG32I)),S===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.RGB8UI),X===s.UNSIGNED_SHORT&&(et=s.RGB16UI),X===s.UNSIGNED_INT&&(et=s.RGB32UI),X===s.BYTE&&(et=s.RGB8I),X===s.SHORT&&(et=s.RGB16I),X===s.INT&&(et=s.RGB32I)),S===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),X===s.UNSIGNED_INT&&(et=s.RGBA32UI),X===s.BYTE&&(et=s.RGBA8I),X===s.SHORT&&(et=s.RGBA16I),X===s.INT&&(et=s.RGBA32I)),S===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),S===s.RGBA){let Ct=lt?Po:Yt.getTransfer(st);X===s.FLOAT&&(et=s.RGBA32F),X===s.HALF_FLOAT&&(et=s.RGBA16F),X===s.UNSIGNED_BYTE&&(et=Ct===oe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(C,S){let X;return C?S===null||S===Bi||S===xs?X=s.DEPTH24_STENCIL8:S===yn?X=s.DEPTH32F_STENCIL8:S===tr&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bi||S===xs?X=s.DEPTH_COMPONENT24:S===yn?X=s.DEPTH_COMPONENT32F:S===tr&&(X=s.DEPTH_COMPONENT16),X}function O(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==Xe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),L(S),S.isVideoTexture&&h.delete(S)}function P(C){let S=C.target;S.removeEventListener("dispose",P),x(S)}function L(C){let S=n.get(C);if(S.__webglInit===void 0)return;let X=C.source,st=f.get(X);if(st){let lt=st[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&_(C),Object.keys(st).length===0&&f.delete(X)}n.remove(C)}function _(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let X=C.source,st=f.get(X);delete st[S.__cacheKey],o.memory.textures--}function x(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let lt=0;lt<S.__webglFramebuffer[st].length;lt++)s.deleteFramebuffer(S.__webglFramebuffer[st][lt]);else s.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)s.deleteFramebuffer(S.__webglFramebuffer[st]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=C.textures;for(let st=0,lt=X.length;st<lt;st++){let et=n.get(X[st]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(X[st])}n.remove(C)}let w=0;function D(){w=0}function k(){let C=w;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),w+=1,C}function z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function J(C,S){let X=n.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(X,C,S);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+S)}function Y(C,S){let X=n.get(C);if(C.version>0&&X.__version!==C.version){A(X,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+S)}function at(C,S){let X=n.get(C);if(C.version>0&&X.__version!==C.version){A(X,C,S);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+S)}function G(C,S){let X=n.get(C);if(C.version>0&&X.__version!==C.version){I(X,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+S)}let ot={[Fi]:s.REPEAT,[Wn]:s.CLAMP_TO_EDGE,[Qs]:s.MIRRORED_REPEAT},ut={[Be]:s.NEAREST,[Fl]:s.NEAREST_MIPMAP_NEAREST,[cs]:s.NEAREST_MIPMAP_LINEAR,[Xe]:s.LINEAR,[Zs]:s.LINEAR_MIPMAP_NEAREST,[Cn]:s.LINEAR_MIPMAP_LINEAR},vt={[Wf]:s.NEVER,[Kf]:s.ALWAYS,[jf]:s.LESS,[Au]:s.LEQUAL,[Xf]:s.EQUAL,[Zf]:s.GEQUAL,[Yf]:s.GREATER,[qf]:s.NOTEQUAL};function tt(C,S){if(S.type===yn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Xe||S.magFilter===Zs||S.magFilter===cs||S.magFilter===Cn||S.minFilter===Xe||S.minFilter===Zs||S.minFilter===cs||S.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ot[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ot[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ot[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ut[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ut[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,vt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Be||S.minFilter!==cs&&S.minFilter!==Cn||S.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function it(C,S){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let st=S.source,lt=f.get(st);lt===void 0&&(lt={},f.set(st,lt));let et=z(S);if(et!==C.__cacheKey){lt[et]===void 0&&(lt[et]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),lt[et].usedTimes++;let Ct=lt[C.__cacheKey];Ct!==void 0&&(lt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&_(S)),C.__cacheKey=et,C.__webglTexture=lt[et].texture}return X}function A(C,S,X){let st=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=s.TEXTURE_3D);let lt=it(C,S),et=S.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+X);let Ct=n.get(et);if(et.version!==Ct.__version||lt===!0){e.activeTexture(s.TEXTURE0+X);let mt=Yt.getPrimaries(Yt.workingColorSpace),Mt=S.colorSpace===fi?null:Yt.getPrimaries(S.colorSpace),Kt=S.colorSpace===fi||mt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ct=y(S.image,!1,i.maxTextureSize);ct=Jt(S,ct);let St=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type),Ut=b(S.internalFormat,St,Dt,S.colorSpace,S.isVideoTexture);tt(st,S);let bt,qt=S.mipmaps,Vt=S.isVideoTexture!==!0,le=Ct.__version===void 0||lt===!0,V=et.dataReady,pt=O(S,ct);if(S.isDepthTexture)Ut=v(S.format===ys,S.type),le&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Ut,ct.width,ct.height):e.texImage2D(s.TEXTURE_2D,0,Ut,ct.width,ct.height,0,St,Dt,null));else if(S.isDataTexture)if(qt.length>0){Vt&&le&&e.texStorage2D(s.TEXTURE_2D,pt,Ut,qt[0].width,qt[0].height);for(let Q=0,rt=qt.length;Q<rt;Q++)bt=qt[Q],Vt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,bt.width,bt.height,St,Dt,bt.data):e.texImage2D(s.TEXTURE_2D,Q,Ut,bt.width,bt.height,0,St,Dt,bt.data);S.generateMipmaps=!1}else Vt?(le&&e.texStorage2D(s.TEXTURE_2D,pt,Ut,ct.width,ct.height),V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct.width,ct.height,St,Dt,ct.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,ct.width,ct.height,0,St,Dt,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Vt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Ut,qt[0].width,qt[0].height,ct.depth);for(let Q=0,rt=qt.length;Q<rt;Q++)if(bt=qt[Q],S.format!==on)if(St!==null)if(Vt){if(V)if(S.layerUpdates.size>0){let yt=Yh(bt.width,bt.height,S.format,S.type);for(let gt of S.layerUpdates){let Bt=bt.data.subarray(gt*yt/bt.data.BYTES_PER_ELEMENT,(gt+1)*yt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,gt,bt.width,bt.height,1,St,Bt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,bt.width,bt.height,ct.depth,St,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Ut,bt.width,bt.height,ct.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?V&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,bt.width,bt.height,ct.depth,St,Dt,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,Ut,bt.width,bt.height,ct.depth,0,St,Dt,bt.data)}else{Vt&&le&&e.texStorage2D(s.TEXTURE_2D,pt,Ut,qt[0].width,qt[0].height);for(let Q=0,rt=qt.length;Q<rt;Q++)bt=qt[Q],S.format!==on?St!==null?Vt?V&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,bt.width,bt.height,St,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,Ut,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,bt.width,bt.height,St,Dt,bt.data):e.texImage2D(s.TEXTURE_2D,Q,Ut,bt.width,bt.height,0,St,Dt,bt.data)}else if(S.isDataArrayTexture)if(Vt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Ut,ct.width,ct.height,ct.depth),V)if(S.layerUpdates.size>0){let Q=Yh(ct.width,ct.height,S.format,S.type);for(let rt of S.layerUpdates){let yt=ct.data.subarray(rt*Q/ct.data.BYTES_PER_ELEMENT,(rt+1)*Q/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,ct.width,ct.height,1,St,Dt,yt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,St,Dt,ct.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,ct.width,ct.height,ct.depth,0,St,Dt,ct.data);else if(S.isData3DTexture)Vt?(le&&e.texStorage3D(s.TEXTURE_3D,pt,Ut,ct.width,ct.height,ct.depth),V&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,St,Dt,ct.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,ct.width,ct.height,ct.depth,0,St,Dt,ct.data);else if(S.isFramebufferTexture){if(le)if(Vt)e.texStorage2D(s.TEXTURE_2D,pt,Ut,ct.width,ct.height);else{let Q=ct.width,rt=ct.height;for(let yt=0;yt<pt;yt++)e.texImage2D(s.TEXTURE_2D,yt,Ut,Q,rt,0,St,Dt,null),Q>>=1,rt>>=1}}else if(qt.length>0){if(Vt&&le){let Q=Lt(qt[0]);e.texStorage2D(s.TEXTURE_2D,pt,Ut,Q.width,Q.height)}for(let Q=0,rt=qt.length;Q<rt;Q++)bt=qt[Q],Vt?V&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,St,Dt,bt):e.texImage2D(s.TEXTURE_2D,Q,Ut,St,Dt,bt);S.generateMipmaps=!1}else if(Vt){if(le){let Q=Lt(ct);e.texStorage2D(s.TEXTURE_2D,pt,Ut,Q.width,Q.height)}V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Dt,ct)}else e.texImage2D(s.TEXTURE_2D,0,Ut,St,Dt,ct);m(S)&&p(st),Ct.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function I(C,S,X){if(S.image.length!==6)return;let st=it(C,S),lt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);let et=n.get(lt);if(lt.version!==et.__version||st===!0){e.activeTexture(s.TEXTURE0+X);let Ct=Yt.getPrimaries(Yt.workingColorSpace),mt=S.colorSpace===fi?null:Yt.getPrimaries(S.colorSpace),Mt=S.colorSpace===fi||Ct===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,ct=S.image[0]&&S.image[0].isDataTexture,St=[];for(let rt=0;rt<6;rt++)!Kt&&!ct?St[rt]=y(S.image[rt],!0,i.maxCubemapSize):St[rt]=ct?S.image[rt].image:S.image[rt],St[rt]=Jt(S,St[rt]);let Dt=St[0],Ut=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),qt=b(S.internalFormat,Ut,bt,S.colorSpace),Vt=S.isVideoTexture!==!0,le=et.__version===void 0||st===!0,V=lt.dataReady,pt=O(S,Dt);tt(s.TEXTURE_CUBE_MAP,S);let Q;if(Kt){Vt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,qt,Dt.width,Dt.height);for(let rt=0;rt<6;rt++){Q=St[rt].mipmaps;for(let yt=0;yt<Q.length;yt++){let gt=Q[yt];S.format!==on?Ut!==null?Vt?V&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt,0,0,gt.width,gt.height,Ut,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt,qt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt,0,0,gt.width,gt.height,Ut,bt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt,qt,gt.width,gt.height,0,Ut,bt,gt.data)}}}else{if(Q=S.mipmaps,Vt&&le){Q.length>0&&pt++;let rt=Lt(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,qt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(ct){Vt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,St[rt].width,St[rt].height,Ut,bt,St[rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,St[rt].width,St[rt].height,0,Ut,bt,St[rt].data);for(let yt=0;yt<Q.length;yt++){let Bt=Q[yt].image[rt].image;Vt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt+1,0,0,Bt.width,Bt.height,Ut,bt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt+1,qt,Bt.width,Bt.height,0,Ut,bt,Bt.data)}}else{Vt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ut,bt,St[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,qt,Ut,bt,St[rt]);for(let yt=0;yt<Q.length;yt++){let gt=Q[yt];Vt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt+1,0,0,Ut,bt,gt.image[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,yt+1,qt,Ut,bt,gt.image[rt])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),et.__version=lt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function U(C,S,X,st,lt,et){let Ct=r.convert(X.format,X.colorSpace),mt=r.convert(X.type),Mt=b(X.internalFormat,Ct,mt,X.colorSpace),Kt=n.get(S),ct=n.get(X);if(ct.__renderTarget=S,!Kt.__hasExternalTextures){let St=Math.max(1,S.width>>et),Dt=Math.max(1,S.height>>et);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,et,Mt,St,Dt,S.depth,0,Ct,mt,null):e.texImage2D(lt,et,Mt,St,Dt,0,Ct,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),kt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,lt,ct.__webglTexture,0,Pt(S)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,lt,ct.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function R(C,S,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let st=S.depthTexture,lt=st&&st.isDepthTexture?st.type:null,et=v(S.stencilBuffer,lt),Ct=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=Pt(S);kt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,et,S.width,S.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,et,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,et,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,C)}else{let st=S.textures;for(let lt=0;lt<st.length;lt++){let et=st[lt],Ct=r.convert(et.format,et.colorSpace),mt=r.convert(et.type),Mt=b(et.internalFormat,Ct,mt,et.colorSpace),Kt=Pt(S);X&&kt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Mt,S.width,S.height):kt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,Mt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function B(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(S.depthTexture);st.__renderTarget=S,(!st.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let lt=st.__webglTexture,et=Pt(S);if(S.depthTexture.format===fs)kt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(S.depthTexture.format===ys)kt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function j(C){let S=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",lt)};st.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=st}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");B(S.__webglFramebuffer,C)}else if(X){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=s.createRenderbuffer(),R(S.__webglDepthbuffer[st],C,!1);else{let lt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),R(S.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function K(C,S,X){let st=n.get(C);S!==void 0&&U(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&j(C)}function nt(C){let S=C.texture,X=n.get(C),st=n.get(S);C.addEventListener("dispose",P);let lt=C.textures,et=C.isWebGLCubeRenderTarget===!0,Ct=lt.length>1;if(Ct||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=S.version,o.memory.textures++),et){X.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[mt]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)X.__webglFramebuffer[mt][Mt]=s.createFramebuffer()}else X.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)X.__webglFramebuffer[mt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let mt=0,Mt=lt.length;mt<Mt;mt++){let Kt=n.get(lt[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&kt(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let mt=0;mt<lt.length;mt++){let Mt=lt[mt];X.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[mt]);let Kt=r.convert(Mt.format,Mt.colorSpace),ct=r.convert(Mt.type),St=b(Mt.internalFormat,Kt,ct,Mt.colorSpace,C.isXRRenderTarget===!0),Dt=Pt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,St,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,X.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),R(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),tt(s.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)U(X.__webglFramebuffer[mt][Mt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Mt);else U(X.__webglFramebuffer[mt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let mt=0,Mt=lt.length;mt<Mt;mt++){let Kt=lt[mt],ct=n.get(Kt);e.bindTexture(s.TEXTURE_2D,ct.__webglTexture),tt(s.TEXTURE_2D,Kt),U(X.__webglFramebuffer,C,Kt,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),m(Kt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,st.__webglTexture),tt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)U(X.__webglFramebuffer[Mt],C,S,s.COLOR_ATTACHMENT0,mt,Mt);else U(X.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,mt,0);m(S)&&p(mt),e.unbindTexture()}C.depthBuffer&&j(C)}function $(C){let S=C.textures;for(let X=0,st=S.length;X<st;X++){let lt=S[X];if(m(lt)){let et=M(C),Ct=n.get(lt).__webglTexture;e.bindTexture(et,Ct),p(et),e.unbindTexture()}}}let ft=[],F=[];function Wt(C){if(C.samples>0){if(kt(C)===!1){let S=C.textures,X=C.width,st=C.height,lt=s.COLOR_BUFFER_BIT,et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=n.get(C),mt=S.length>1;if(mt)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let Kt=n.get(S[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,X,st,0,0,X,st,lt,s.NEAREST),l===!0&&(ft.length=0,F.length=0,ft.push(s.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ft.push(et),F.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let Kt=n.get(S[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Pt(C){return Math.min(i.maxSamples,C.samples)}function kt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Jt(C,S){let X=C.colorSpace,st=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Ge&&X!==fi&&(Yt.getTransfer(X)===oe?(st!==on||lt!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=at,this.setTextureCube=G,this.rebindTextures=K,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=U,this.useMultisampledRTT=kt}function i0(s,t){function e(n,i=fi){let r,o=Yt.getTransfer(i);if(n===Mn)return s.UNSIGNED_BYTE;if(n===zl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mu)return s.BYTE;if(n===gu)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===Bl)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===yn)return s.FLOAT;if(n===Wi)return s.HALF_FLOAT;if(n===xu)return s.ALPHA;if(n===yu)return s.RGB;if(n===on)return s.RGBA;if(n===vu)return s.LUMINANCE;if(n===Mu)return s.LUMINANCE_ALPHA;if(n===fs)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===Vl)return s.RED;if(n===Hl)return s.RED_INTEGER;if(n===Su)return s.RG;if(n===Wl)return s.RG_INTEGER;if(n===jl)return s.RGBA_INTEGER;if(n===Xr||n===Yr||n===qr||n===Zr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ua||n===Na||n===Oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Fa||n===Ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Fa)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===Ga||n===Va||n===Ha||n===Wa||n===ja||n===Xa||n===Ya||n===qa||n===Za||n===Ka||n===Ja||n===$a||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kr)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bu||n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var yl=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},de=class extends ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o0=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Pe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:r0,fragmentShader:o0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ml=class extends Yn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=new vl,m=e.getContextAttributes(),p=null,M=null,b=[],v=[],O=new Tt,E=null,P=new Ae;P.viewport=new te;let L=new Ae;L.viewport=new te;let _=[P,L],x=new yl,w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let I=b[A];return I===void 0&&(I=new $s,b[A]=I),I.getTargetRaySpace()},this.getControllerGrip=function(A){let I=b[A];return I===void 0&&(I=new $s,b[A]=I),I.getGripSpace()},this.getHand=function(A){let I=b[A];return I===void 0&&(I=new $s,b[A]=I),I.getHandSpace()};function k(A){let I=v.indexOf(A.inputSource);if(I===-1)return;let U=b[I];U!==void 0&&(U.update(A.inputSource,A.frame,c||o),U.dispatchEvent({type:A.type,data:A.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",J);for(let A=0;A<b.length;A++){let I=v[A];I!==null&&(v[A]=null,b[A].disconnect(I))}w=null,D=null,y.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(A){if(i=A,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(O),i.renderState.layers===void 0){let I={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,I),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Sn(d.framebufferWidth,d.framebufferHeight,{format:on,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let I=null,U=null,R=null;m.depth&&(R=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=m.stencil?ys:fs,U=m.stencil?xs:Bi);let B={colorFormat:e.RGBA8,depthFormat:R,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(B),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Sn(f.textureWidth,f.textureHeight,{format:on,type:Mn,depthTexture:new Ts(f.textureWidth,f.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),it.setContext(i),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function J(A){for(let I=0;I<A.removed.length;I++){let U=A.removed[I],R=v.indexOf(U);R>=0&&(v[R]=null,b[R].disconnect(U))}for(let I=0;I<A.added.length;I++){let U=A.added[I],R=v.indexOf(U);if(R===-1){for(let j=0;j<b.length;j++)if(j>=v.length){v.push(U),R=j;break}else if(v[j]===null){v[j]=U,R=j;break}if(R===-1)break}let B=b[R];B&&B.connect(U)}}let Y=new N,at=new N;function G(A,I,U){Y.setFromMatrixPosition(I.matrixWorld),at.setFromMatrixPosition(U.matrixWorld);let R=Y.distanceTo(at),B=I.projectionMatrix.elements,j=U.projectionMatrix.elements,K=B[14]/(B[10]-1),nt=B[14]/(B[10]+1),$=(B[9]+1)/B[5],ft=(B[9]-1)/B[5],F=(B[8]-1)/B[0],Wt=(j[8]+1)/j[0],Pt=K*F,kt=K*Wt,At=R/(-F+Wt),Jt=At*-F;if(I.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Jt),A.translateZ(At),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),B[10]===-1)A.projectionMatrix.copy(I.projectionMatrix),A.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let Lt=K+At,C=nt+At,S=Pt-Jt,X=kt+(R-Jt),st=$*nt/C*Lt,lt=ft*nt/C*Lt;A.projectionMatrix.makePerspective(S,X,st,lt,Lt,C),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function ot(A,I){I===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(I.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(i===null)return;let I=A.near,U=A.far;y.texture!==null&&(y.depthNear>0&&(I=y.depthNear),y.depthFar>0&&(U=y.depthFar)),x.near=L.near=P.near=I,x.far=L.far=P.far=U,(w!==x.near||D!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,D=x.far),P.layers.mask=A.layers.mask|2,L.layers.mask=A.layers.mask|4,x.layers.mask=P.layers.mask|L.layers.mask;let R=A.parent,B=x.cameras;ot(x,R);for(let j=0;j<B.length;j++)ot(B[j],R);B.length===2?G(x,P,L):x.projectionMatrix.copy(P.projectionMatrix),ut(A,x,R)};function ut(A,I,U){U===null?A.matrix.copy(I.matrixWorld):(A.matrix.copy(U.matrixWorld),A.matrix.invert(),A.matrix.multiply(I.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(I.projectionMatrix),A.projectionMatrixInverse.copy(I.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Ss*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(A){l=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let vt=null;function tt(A,I){if(h=I.getViewerPose(c||o),g=I,h!==null){let U=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let R=!1;U.length!==x.cameras.length&&(x.cameras.length=0,R=!0);for(let j=0;j<U.length;j++){let K=U[j],nt=null;if(d!==null)nt=d.getViewport(K);else{let ft=u.getViewSubImage(f,K);nt=ft.viewport,j===0&&(t.setRenderTargetTextures(M,ft.colorTexture,f.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(M))}let $=_[j];$===void 0&&($=new Ae,$.layers.enable(j),$.viewport=new te,_[j]=$),$.matrix.fromArray(K.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(K.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(nt.x,nt.y,nt.width,nt.height),j===0&&(x.matrix.copy($.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),R===!0&&x.cameras.push($)}let B=i.enabledFeatures;if(B&&B.includes("depth-sensing")){let j=u.getDepthInformation(U[0]);j&&j.isValid&&j.texture&&y.init(t,j,i.renderState)}}for(let U=0;U<b.length;U++){let R=v[U],B=b[U];R!==null&&B!==void 0&&B.update(R,I,c||o)}vt&&vt(A,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),g=null}let it=new Cu;it.setAnimationLoop(tt),this.setAnimationLoop=function(A){vt=A},this.dispose=function(){}}},Di=new bn,a0=new Ft;function l0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ru(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(Di)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c0(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let v=b.program;n.uniformBlockBinding(M,v)}function c(M,b){let v=i[M.id];v===void 0&&(g(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));let O=b.program;n.updateUBOMapping(M,O);let E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){let b=u();M.__bindingPointIndex=b;let v=s.createBuffer(),O=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,O,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let b=i[M.id],v=M.uniforms,O=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let E=0,P=v.length;E<P;E++){let L=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,x=L.length;_<x;_++){let w=L[_];if(d(w,E,_,O)===!0){let D=w.__offset,k=Array.isArray(w.value)?w.value:[w.value],z=0;for(let J=0;J<k.length;J++){let Y=k[J],at=y(Y);typeof Y=="number"||typeof Y=="boolean"?(w.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,D+z,w.__data)):Y.isMatrix3?(w.__data[0]=Y.elements[0],w.__data[1]=Y.elements[1],w.__data[2]=Y.elements[2],w.__data[3]=0,w.__data[4]=Y.elements[3],w.__data[5]=Y.elements[4],w.__data[6]=Y.elements[5],w.__data[7]=0,w.__data[8]=Y.elements[6],w.__data[9]=Y.elements[7],w.__data[10]=Y.elements[8],w.__data[11]=0):(Y.toArray(w.__data,z),z+=at.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,b,v,O){let E=M.value,P=b+"_"+v;if(O[P]===void 0)return typeof E=="number"||typeof E=="boolean"?O[P]=E:O[P]=E.clone(),!0;{let L=O[P];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return O[P]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(M){let b=M.uniforms,v=0,O=16;for(let P=0,L=b.length;P<L;P++){let _=Array.isArray(b[P])?b[P]:[b[P]];for(let x=0,w=_.length;x<w;x++){let D=_[x],k=Array.isArray(D.value)?D.value:[D.value];for(let z=0,J=k.length;z<J;z++){let Y=k[z],at=y(Y),G=v%O,ot=G%at.boundary,ut=G+ot;v+=ot,ut!==0&&O-ut<at.storage&&(v+=O-ut),D.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=at.storage}}}let E=v%O;return E>0&&(v+=O-E),M.__size=v,M.__cache={},this}function y(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var oo=class{constructor(t={}){let{canvas:e=dd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Me,this.toneMapping=mi,this.toneMappingExposure=1;let v=this,O=!1,E=0,P=0,L=null,_=-1,x=null,w=new te,D=new te,k=null,z=new xt(0),J=0,Y=e.width,at=e.height,G=1,ot=null,ut=null,vt=new te(0,0,Y,at),tt=new te(0,0,Y,at),it=!1,A=new nr,I=!1,U=!1,R=new Ft,B=new Ft,j=new N,K=new te,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function ft(){return L===null?G:1}let F=n;function Wt(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),F===null){let H="webgl2";if(F=Wt(H,T),F===null)throw Wt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Pt,kt,At,Jt,Lt,C,S,X,st,lt,et,Ct,mt,Mt,Kt,ct,St,Dt,Ut,bt,qt,Vt,le,V;function pt(){Pt=new Ag(F),Pt.init(),Vt=new i0(F,Pt),kt=new yg(F,Pt,t,Vt),At=new t0(F,Pt),kt.reverseDepthBuffer&&f&&At.buffers.depth.setReversed(!0),Jt=new Rg(F),Lt=new G_,C=new n0(F,Pt,At,Lt,kt,Vt,Jt),S=new Mg(v),X=new Tg(v),st=new Nd(F),le=new _g(F,st),lt=new wg(F,st,Jt,le),et=new Ig(F,lt,st,Jt),Ut=new Cg(F,kt,C),ct=new vg(Lt),Ct=new z_(v,S,X,Pt,kt,le,ct),mt=new l0(v,Lt),Mt=new H_,Kt=new Z_(Pt),Dt=new gg(v,S,X,At,et,d,l),St=new $_(v,et,kt),V=new c0(F,Jt,kt,At),bt=new xg(F,Pt,Jt),qt=new Eg(F,Pt,Jt),Jt.programs=Ct.programs,v.capabilities=kt,v.extensions=Pt,v.properties=Lt,v.renderLists=Mt,v.shadowMap=St,v.state=At,v.info=Jt}pt();let Q=new Ml(v,F);this.xr=Q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Pt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Pt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(Y,at,!1))},this.getSize=function(T){return T.set(Y,at)},this.setSize=function(T,H,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=T,at=H,e.width=Math.floor(T*G),e.height=Math.floor(H*G),q===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(Y*G,at*G).floor()},this.setDrawingBufferSize=function(T,H,q){Y=T,at=H,G=q,e.width=Math.floor(T*q),e.height=Math.floor(H*q),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(vt)},this.setViewport=function(T,H,q,Z){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,H,q,Z),At.viewport(w.copy(vt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,H,q,Z){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,H,q,Z),At.scissor(D.copy(tt).multiplyScalar(G).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(T){At.setScissorTest(it=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){ut=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(T=!0,H=!0,q=!0){let Z=0;if(T){let W=!1;if(L!==null){let ht=L.texture.format;W=ht===jl||ht===Wl||ht===Hl}if(W){let ht=L.texture.type,_t=ht===Mn||ht===Bi||ht===tr||ht===xs||ht===zl||ht===Gl,wt=Dt.getClearColor(),Et=Dt.getClearAlpha(),Ot=wt.r,zt=wt.g,Rt=wt.b;_t?(g[0]=Ot,g[1]=zt,g[2]=Rt,g[3]=Et,F.clearBufferuiv(F.COLOR,0,g)):(y[0]=Ot,y[1]=zt,y[2]=Rt,y[3]=Et,F.clearBufferiv(F.COLOR,0,y))}else Z|=F.COLOR_BUFFER_BIT}H&&(Z|=F.DEPTH_BUFFER_BIT),q&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Mt.dispose(),Kt.dispose(),Lt.dispose(),S.dispose(),X.dispose(),et.dispose(),le.dispose(),V.dispose(),Ct.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Bc),Q.removeEventListener("sessionend",zc),Ei.stop()};function rt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let T=Jt.autoReset,H=St.enabled,q=St.autoUpdate,Z=St.needsUpdate,W=St.type;pt(),Jt.autoReset=T,St.enabled=H,St.autoUpdate=q,St.needsUpdate=Z,St.type=W}function gt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Bt(T){let H=T.target;H.removeEventListener("dispose",Bt),ge(H)}function ge(T){Oe(T),Lt.remove(T)}function Oe(T){let H=Lt.get(T).programs;H!==void 0&&(H.forEach(function(q){Ct.releaseProgram(q)}),T.isShaderMaterial&&Ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,q,Z,W,ht){H===null&&(H=nt);let _t=W.isMesh&&W.matrixWorld.determinant()<0,wt=af(T,H,q,Z,W);At.setMaterial(Z,_t);let Et=q.index,Ot=1;if(Z.wireframe===!0){if(Et=lt.getWireframeAttribute(q),Et===void 0)return;Ot=2}let zt=q.drawRange,Rt=q.attributes.position,$t=zt.start*Ot,ce=(zt.start+zt.count)*Ot;ht!==null&&($t=Math.max($t,ht.start*Ot),ce=Math.min(ce,(ht.start+ht.count)*Ot)),Et!==null?($t=Math.max($t,0),ce=Math.min(ce,Et.count)):Rt!=null&&($t=Math.max($t,0),ce=Math.min(ce,Rt.count));let ue=ce-$t;if(ue<0||ue===1/0)return;le.setup(W,Z,wt,q,Et);let je,ne=bt;if(Et!==null&&(je=st.get(Et),ne=qt,ne.setIndex(je)),W.isMesh)Z.wireframe===!0?(At.setLineWidth(Z.wireframeLinewidth*ft()),ne.setMode(F.LINES)):ne.setMode(F.TRIANGLES);else if(W.isLine){let It=Z.linewidth;It===void 0&&(It=1),At.setLineWidth(It*ft()),W.isLineSegments?ne.setMode(F.LINES):W.isLineLoop?ne.setMode(F.LINE_LOOP):ne.setMode(F.LINE_STRIP)}else W.isPoints?ne.setMode(F.POINTS):W.isSprite&&ne.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ne.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let It=W._multiDrawStarts,On=W._multiDrawCounts,ie=W._multiDrawCount,pn=Et?st.get(Et).bytesPerElement:1,Yi=Lt.get(Z).currentProgram.getUniforms();for(let Ke=0;Ke<ie;Ke++)Yi.setValue(F,"_gl_DrawID",Ke),ne.render(It[Ke]/pn,On[Ke])}else if(W.isInstancedMesh)ne.renderInstances($t,ue,W.count);else if(q.isInstancedBufferGeometry){let It=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,On=Math.min(q.instanceCount,It);ne.renderInstances($t,ue,On)}else ne.render($t,ue)};function se(T,H,q){T.transparent===!0&&T.side===Se&&T.forceSinglePass===!1?(T.side=Ye,T.needsUpdate=!0,_r(T,H,q),T.side=In,T.needsUpdate=!0,_r(T,H,q),T.side=Se):_r(T,H,q)}this.compile=function(T,H,q=null){q===null&&(q=T),p=Kt.get(q),p.init(H),b.push(p),q.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),T!==q&&T.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Z=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ht=W.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){let wt=ht[_t];se(wt,q,W),Z.add(wt)}else se(ht,q,W),Z.add(ht)}),b.pop(),p=null,Z},this.compileAsync=function(T,H,q=null){let Z=this.compile(T,H,q);return new Promise(W=>{function ht(){if(Z.forEach(function(_t){Lt.get(_t).currentProgram.isReady()&&Z.delete(_t)}),Z.size===0){W(T);return}setTimeout(ht,10)}Pt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let dn=null;function Nn(T){dn&&dn(T)}function Bc(){Ei.stop()}function zc(){Ei.start()}let Ei=new Cu;Ei.setAnimationLoop(Nn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(T){dn=T,Q.setAnimationLoop(T),T===null?Ei.stop():Ei.start()},Q.addEventListener("sessionstart",Bc),Q.addEventListener("sessionend",zc),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,H,L),p=Kt.get(T,b.length),p.init(H),b.push(p),B.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),A.setFromProjectionMatrix(B),U=this.localClippingEnabled,I=ct.init(this.clippingPlanes,U),m=Mt.get(T,M.length),m.init(),M.push(m),Q.enabled===!0&&Q.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&zo(ht,H,-1/0,v.sortObjects)}zo(T,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ot,ut),$=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,$&&Dt.addToRenderList(m,T),this.info.render.frame++,I===!0&&ct.beginShadows();let q=p.state.shadowsArray;St.render(q,T,H),I===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){let ht=H.cameras;if(W.length>0)for(let _t=0,wt=ht.length;_t<wt;_t++){let Et=ht[_t];Vc(Z,W,T,Et)}$&&Dt.render(T);for(let _t=0,wt=ht.length;_t<wt;_t++){let Et=ht[_t];Gc(m,T,Et,Et.viewport)}}else W.length>0&&Vc(Z,W,T,H),$&&Dt.render(T),Gc(m,T,H);L!==null&&(C.updateMultisampleRenderTarget(L),C.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(v,T,H),le.resetDefaultState(),_=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],I===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function zo(T,H,q,Z){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||A.intersectsSprite(T)){Z&&K.setFromMatrixPosition(T.matrixWorld).applyMatrix4(B);let _t=et.update(T),wt=T.material;wt.visible&&m.push(T,_t,wt,q,K.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||A.intersectsObject(T))){let _t=et.update(T),wt=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),K.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),K.copy(_t.boundingSphere.center)),K.applyMatrix4(T.matrixWorld).applyMatrix4(B)),Array.isArray(wt)){let Et=_t.groups;for(let Ot=0,zt=Et.length;Ot<zt;Ot++){let Rt=Et[Ot],$t=wt[Rt.materialIndex];$t&&$t.visible&&m.push(T,_t,$t,q,K.z,Rt)}}else wt.visible&&m.push(T,_t,wt,q,K.z,null)}}let ht=T.children;for(let _t=0,wt=ht.length;_t<wt;_t++)zo(ht[_t],H,q,Z)}function Gc(T,H,q,Z){let W=T.opaque,ht=T.transmissive,_t=T.transparent;p.setupLightsView(q),I===!0&&ct.setGlobalState(v.clippingPlanes,q),Z&&At.viewport(w.copy(Z)),W.length>0&&gr(W,H,q),ht.length>0&&gr(ht,H,q),_t.length>0&&gr(_t,H,q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Vc(T,H,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Sn(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?Wi:Mn,minFilter:Cn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let ht=p.state.transmissionRenderTarget[Z.id],_t=Z.viewport||w;ht.setSize(_t.z,_t.w);let wt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(z),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),$&&Dt.render(q);let Et=v.toneMapping;v.toneMapping=mi;let Ot=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),I===!0&&ct.setGlobalState(v.clippingPlanes,Z),gr(T,q,Z),C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Rt=0,$t=H.length;Rt<$t;Rt++){let ce=H[Rt],ue=ce.object,je=ce.geometry,ne=ce.material,It=ce.group;if(ne.side===Se&&ue.layers.test(Z.layers)){let On=ne.side;ne.side=Ye,ne.needsUpdate=!0,Hc(ue,q,Z,je,ne,It),ne.side=On,ne.needsUpdate=!0,zt=!0}}zt===!0&&(C.updateMultisampleRenderTarget(ht),C.updateRenderTargetMipmap(ht))}v.setRenderTarget(wt),v.setClearColor(z,J),Ot!==void 0&&(Z.viewport=Ot),v.toneMapping=Et}function gr(T,H,q){let Z=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ht=T.length;W<ht;W++){let _t=T[W],wt=_t.object,Et=_t.geometry,Ot=Z===null?_t.material:Z,zt=_t.group;wt.layers.test(q.layers)&&Hc(wt,H,q,Et,Ot,zt)}}function Hc(T,H,q,Z,W,ht){T.onBeforeRender(v,H,q,Z,W,ht),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(v,H,q,Z,T,ht),W.transparent===!0&&W.side===Se&&W.forceSinglePass===!1?(W.side=Ye,W.needsUpdate=!0,v.renderBufferDirect(q,H,Z,W,T,ht),W.side=In,W.needsUpdate=!0,v.renderBufferDirect(q,H,Z,W,T,ht),W.side=Se):v.renderBufferDirect(q,H,Z,W,T,ht),T.onAfterRender(v,H,q,Z,W,ht)}function _r(T,H,q){H.isScene!==!0&&(H=nt);let Z=Lt.get(T),W=p.state.lights,ht=p.state.shadowsArray,_t=W.state.version,wt=Ct.getParameters(T,W.state,ht,H,q),Et=Ct.getProgramCacheKey(wt),Ot=Z.programs;Z.environment=T.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(T.isMeshStandardMaterial?X:S).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",Bt),Ot=new Map,Z.programs=Ot);let zt=Ot.get(Et);if(zt!==void 0){if(Z.currentProgram===zt&&Z.lightsStateVersion===_t)return jc(T,wt),zt}else wt.uniforms=Ct.getUniforms(T),T.onBeforeCompile(wt,v),zt=Ct.acquireProgram(wt,Et),Ot.set(Et,zt),Z.uniforms=wt.uniforms;let Rt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Rt.clippingPlanes=ct.uniform),jc(T,wt),Z.needsLights=cf(T),Z.lightsStateVersion=_t,Z.needsLights&&(Rt.ambientLightColor.value=W.state.ambient,Rt.lightProbe.value=W.state.probe,Rt.directionalLights.value=W.state.directional,Rt.directionalLightShadows.value=W.state.directionalShadow,Rt.spotLights.value=W.state.spot,Rt.spotLightShadows.value=W.state.spotShadow,Rt.rectAreaLights.value=W.state.rectArea,Rt.ltc_1.value=W.state.rectAreaLTC1,Rt.ltc_2.value=W.state.rectAreaLTC2,Rt.pointLights.value=W.state.point,Rt.pointLightShadows.value=W.state.pointShadow,Rt.hemisphereLights.value=W.state.hemi,Rt.directionalShadowMap.value=W.state.directionalShadowMap,Rt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Rt.spotShadowMap.value=W.state.spotShadowMap,Rt.spotLightMatrix.value=W.state.spotLightMatrix,Rt.spotLightMap.value=W.state.spotLightMap,Rt.pointShadowMap.value=W.state.pointShadowMap,Rt.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=zt,Z.uniformsList=null,zt}function Wc(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=ps.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function jc(T,H){let q=Lt.get(T);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function af(T,H,q,Z,W){H.isScene!==!0&&(H=nt),C.resetTextureUnits();let ht=H.fog,_t=Z.isMeshStandardMaterial?H.environment:null,wt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ge,Et=(Z.isMeshStandardMaterial?X:S).get(Z.envMap||_t),Ot=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,zt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Rt=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,ce=!!q.morphAttributes.color,ue=mi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ue=v.toneMapping);let je=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ne=je!==void 0?je.length:0,It=Lt.get(Z),On=p.state.lights;if(I===!0&&(U===!0||T!==x)){let sn=T===x&&Z.id===_;ct.setState(Z,T,sn)}let ie=!1;Z.version===It.__version?(It.needsLights&&It.lightsStateVersion!==On.state.version||It.outputColorSpace!==wt||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Et||Z.fog===!0&&It.fog!==ht||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ct.numPlanes||It.numIntersection!==ct.numIntersection)||It.vertexAlphas!==Ot||It.vertexTangents!==zt||It.morphTargets!==Rt||It.morphNormals!==$t||It.morphColors!==ce||It.toneMapping!==ue||It.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,It.__version=Z.version);let pn=It.currentProgram;ie===!0&&(pn=_r(Z,H,W));let Yi=!1,Ke=!1,ks=!1,fe=pn.getUniforms(),En=It.uniforms;if(At.useProgram(pn.program)&&(Yi=!0,Ke=!0,ks=!0),Z.id!==_&&(_=Z.id,Ke=!0),Yi||x!==T){At.buffers.depth.getReversed()?(R.copy(T.projectionMatrix),md(R),gd(R),fe.setValue(F,"projectionMatrix",R)):fe.setValue(F,"projectionMatrix",T.projectionMatrix),fe.setValue(F,"viewMatrix",T.matrixWorldInverse);let si=fe.map.cameraPosition;si!==void 0&&si.setValue(F,j.setFromMatrixPosition(T.matrixWorld)),kt.logarithmicDepthBuffer&&fe.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&fe.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),x!==T&&(x=T,Ke=!0,ks=!0)}if(W.isSkinnedMesh){fe.setOptional(F,W,"bindMatrix"),fe.setOptional(F,W,"bindMatrixInverse");let sn=W.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),fe.setValue(F,"boneTexture",sn.boneTexture,C))}W.isBatchedMesh&&(fe.setOptional(F,W,"batchingTexture"),fe.setValue(F,"batchingTexture",W._matricesTexture,C),fe.setOptional(F,W,"batchingIdTexture"),fe.setValue(F,"batchingIdTexture",W._indirectTexture,C),fe.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&fe.setValue(F,"batchingColorTexture",W._colorsTexture,C));let Fs=q.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&Ut.update(W,q,pn),(Ke||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,fe.setValue(F,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(En.envMap.value=Et,En.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(En.envMapIntensity.value=H.environmentIntensity),Ke&&(fe.setValue(F,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&lf(En,ks),ht&&Z.fog===!0&&mt.refreshFogUniforms(En,ht),mt.refreshMaterialUniforms(En,Z,G,at,p.state.transmissionRenderTarget[T.id]),ps.upload(F,Wc(It),En,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ps.upload(F,Wc(It),En,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&fe.setValue(F,"center",W.center),fe.setValue(F,"modelViewMatrix",W.modelViewMatrix),fe.setValue(F,"normalMatrix",W.normalMatrix),fe.setValue(F,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let sn=Z.uniformsGroups;for(let si=0,ri=sn.length;si<ri;si++){let Xc=sn[si];V.update(Xc,pn),V.bind(Xc,pn)}}return pn}function lf(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function cf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,H,q){Lt.get(T.texture).__webglTexture=H,Lt.get(T.depthTexture).__webglTexture=q;let Z=Lt.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){let q=Lt.get(T);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,q=0){L=T,E=H,P=q;let Z=!0,W=null,ht=!1,_t=!1;if(T){let Et=Lt.get(T);if(Et.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Et.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Et.__hasExternalTextures)C.rebindTextures(T,Lt.get(T.texture).__webglTexture,Lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Rt=T.depthTexture;if(Et.__boundDepthTexture!==Rt){if(Rt!==null&&Lt.has(Rt)&&(T.width!==Rt.image.width||T.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Ot=T.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(_t=!0);let zt=Lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[H])?W=zt[H][q]:W=zt[H],ht=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?W=Lt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[q]:W=zt,w.copy(T.viewport),D.copy(T.scissor),k=T.scissorTest}else w.copy(vt).multiplyScalar(G).floor(),D.copy(tt).multiplyScalar(G).floor(),k=it;if(At.bindFramebuffer(F.FRAMEBUFFER,W)&&Z&&At.drawBuffers(T,W),At.viewport(w),At.scissor(D),At.setScissorTest(k),ht){let Et=Lt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Et.__webglTexture,q)}else if(_t){let Et=Lt.get(T.texture),Ot=H||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,q||0,Ot)}_=-1},this.readRenderTargetPixels=function(T,H,q,Z,W,ht,_t){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){At.bindFramebuffer(F.FRAMEBUFFER,wt);try{let Et=T.texture,Ot=Et.format,zt=Et.type;if(!kt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Z&&q>=0&&q<=T.height-W&&F.readPixels(H,q,Z,W,Vt.convert(Ot),Vt.convert(zt),ht)}finally{let Et=L!==null?Lt.get(L).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(T,H,q,Z,W,ht,_t){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){let Et=T.texture,Ot=Et.format,zt=Et.type;if(!kt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-Z&&q>=0&&q<=T.height-W){At.bindFramebuffer(F.FRAMEBUFFER,wt);let Rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(H,q,Z,W,Vt.convert(Ot),Vt.convert(zt),0);let $t=L!==null?Lt.get(L).__webglFramebuffer:null;At.bindFramebuffer(F.FRAMEBUFFER,$t);let ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pd(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.deleteBuffer(Rt),F.deleteSync(ce),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,q=0){T.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);let Z=Math.pow(2,-q),W=Math.floor(T.image.width*Z),ht=Math.floor(T.image.height*Z),_t=H!==null?H.x:0,wt=H!==null?H.y:0;C.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,_t,wt,W,ht),At.unbindTexture()},this.copyTextureToTexture=function(T,H,q=null,Z=null,W=0){T.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],H=arguments[2],W=arguments[3]||0,q=null);let ht,_t,wt,Et,Ot,zt,Rt,$t,ce,ue=T.isCompressedTexture?T.mipmaps[W]:T.image;q!==null?(ht=q.max.x-q.min.x,_t=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Et=q.min.x,Ot=q.min.y,zt=q.isBox3?q.min.z:0):(ht=ue.width,_t=ue.height,wt=ue.depth||1,Et=0,Ot=0,zt=0),Z!==null?(Rt=Z.x,$t=Z.y,ce=Z.z):(Rt=0,$t=0,ce=0);let je=Vt.convert(H.format),ne=Vt.convert(H.type),It;H.isData3DTexture?(C.setTexture3D(H,0),It=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(C.setTexture2DArray(H,0),It=F.TEXTURE_2D_ARRAY):(C.setTexture2D(H,0),It=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let On=F.getParameter(F.UNPACK_ROW_LENGTH),ie=F.getParameter(F.UNPACK_IMAGE_HEIGHT),pn=F.getParameter(F.UNPACK_SKIP_PIXELS),Yi=F.getParameter(F.UNPACK_SKIP_ROWS),Ke=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ue.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Et),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,zt);let ks=T.isDataArrayTexture||T.isData3DTexture,fe=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let En=Lt.get(T),Fs=Lt.get(H),sn=Lt.get(En.__renderTarget),si=Lt.get(Fs.__renderTarget);At.bindFramebuffer(F.READ_FRAMEBUFFER,sn.__webglFramebuffer),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ri=0;ri<wt;ri++)ks&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(T).__webglTexture,W,zt+ri),T.isDepthTexture?(fe&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(H).__webglTexture,W,ce+ri),F.blitFramebuffer(Et,Ot,ht,_t,Rt,$t,ht,_t,F.DEPTH_BUFFER_BIT,F.NEAREST)):fe?F.copyTexSubImage3D(It,W,Rt,$t,ce+ri,Et,Ot,ht,_t):F.copyTexSubImage2D(It,W,Rt,$t,ce+ri,Et,Ot,ht,_t);At.bindFramebuffer(F.READ_FRAMEBUFFER,null),At.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else fe?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(It,W,Rt,$t,ce,ht,_t,wt,je,ne,ue.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(It,W,Rt,$t,ce,ht,_t,wt,je,ue.data):F.texSubImage3D(It,W,Rt,$t,ce,ht,_t,wt,je,ne,ue):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,W,Rt,$t,ht,_t,je,ne,ue.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,W,Rt,$t,ue.width,ue.height,je,ue.data):F.texSubImage2D(F.TEXTURE_2D,W,Rt,$t,ht,_t,je,ne,ue);F.pixelStorei(F.UNPACK_ROW_LENGTH,On),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ie),F.pixelStorei(F.UNPACK_SKIP_PIXELS,pn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Yi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke),W===0&&H.generateMipmaps&&F.generateMipmap(It),At.unbindTexture()},this.copyTextureToTexture3D=function(T,H,q=null,Z=null,W=0){return T.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],H=arguments[3],W=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,q,Z,W)},this.initRenderTarget=function(T){Lt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),At.unbindTexture()},this.resetState=function(){E=0,P=0,L=null,At.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}},ao=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var As=class extends ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ir=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new N,sr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var qh=new N,Zh=new te,Kh=new te,h0=new N,Jh=new Ft,Fr=new N,pa=new tn,$h=new Ft,ma=new gi,lo=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jc,this.bindMatrix=new Ft,this.bindMatrixInverse=new Ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fr),this.boundingBox.expandByPoint(Fr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new tn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Fr),this.boundingSphere.expandByPoint(Fr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(i),t.ray.intersectsSphere(pa)!==!1&&($h.copy(i).invert(),ma.copy(t.ray).applyMatrix4($h),!(this.boundingBox!==null&&ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ma)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new te,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Zh.fromBufferAttribute(i.attributes.skinIndex,t),Kh.fromBufferAttribute(i.attributes.skinWeight,t),qh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Kh.getComponent(r);if(o!==0){let a=Zh.getComponent(r);Jh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(h0.copy(qh).applyMatrix4(Jh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},rr=class extends ee{constructor(){super(),this.isBone=!0,this.type="Bone"}},co=class extends Pe{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Be,h=Be,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qh=new Ft,u0=new Ft,ho=class s{constructor(t=[],e=[]){this.uuid=vn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ft)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ft;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:u0;Qh.multiplyMatrices(a,e[r]),Qh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new co(e,t,t,on,yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new rr),this.bones.push(o),this.boneInverses.push(new Ft().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},zi=class extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new Ft,tu=new Ft,Br=[],eu=new an,f0=new Ft,Hs=new Zt,Ws=new tn,We=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,f0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),eu.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Ws.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ls),tu.multiplyMatrices(n,ls),Hs.matrixWorld=tu,Hs.raycast(t,Br);for(let o=0,a=Br.length;o<a;o++){let l=Br[o];l.instanceId=r,l.object=this,e.push(l)}Br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new co(new Float32Array(i*this.count),i,this.count,Vl,yn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var or=class extends qe{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},uo=new N,fo=new N,nu=new Ft,js=new gi,zr=new tn,ga=new N,iu=new N,ws=class extends ee{constructor(t=new pe,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)uo.fromBufferAttribute(e,i-1),fo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=uo.distanceTo(fo);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(i),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;nu.copy(i).invert(),js.copy(t.ray).applyMatrix4(nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),M=h.getX(y+1),b=Gr(this,t,js,l,p,M);b&&e.push(b)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=Gr(this,t,js,l,y,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=Gr(this,t,js,l,y,y+1);p&&e.push(p)}if(this.isLineLoop){let y=Gr(this,t,js,l,g-1,d);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gr(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(uo.fromBufferAttribute(o,i),fo.fromBufferAttribute(o,r),e.distanceSqToSegment(uo,fo,ga,iu)>n)return;ga.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ga);if(!(l<t.near||l>t.far))return{distance:l,point:iu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var su=new N,ru=new N,po=class extends ws{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)su.fromBufferAttribute(e,i),ru.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+su.distanceTo(ru);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},mo=class extends ws{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Gi=class extends qe{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ou=new Ft,Sl=new gi,Vr=new tn,Hr=new N,Es=class extends ee{constructor(t=new pe,e=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(i),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;ou.copy(i).invert(),Sl.copy(t.ray).applyMatrix4(ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);Hr.fromBufferAttribute(u,m),au(Hr,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)Hr.fromBufferAttribute(u,g),au(Hr,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function au(s,t,e,n,i,r,o){let a=Sl.distanceSqToPoint(s);if(a<e){let l=new N;Sl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var go=class extends Pe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,i=[],r=[],o=[],a=new N,l=new Ft;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Te(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Te(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Zl(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Wr=new N,_a=new Zl,xa=new Zl,ya=new Zl,_o=class extends bl{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Wr.subVectors(i[0],i[1]).add(i[0]),c=Wr);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Wr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),_a.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),xa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),ya.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(_a.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),xa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ya.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(_a.calc(l),xa.calc(l),ya.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var xi=class s extends pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class s extends pe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(d,2));function M(){let v=new N,O=new N,E=0,P=(e-t)/n;for(let L=0;L<=r;L++){let _=[],x=L/r,w=x*(e-t)+t;for(let D=0;D<=i;D++){let k=D/i,z=k*l+a,J=Math.sin(z),Y=Math.cos(z);O.x=w*J,O.y=-x*n+m,O.z=w*Y,u.push(O.x,O.y,O.z),v.set(J,P,Y).normalize(),f.push(v.x,v.y,v.z),d.push(k,1-x),_.push(g++)}y.push(_)}for(let L=0;L<i;L++)for(let _=0;_<r;_++){let x=y[_][L],w=y[_+1][L],D=y[_+1][L+1],k=y[_][L+1];(t>0||_!==0)&&(h.push(x,w,k),E+=3),(e>0||_!==r-1)&&(h.push(w,D,k),E+=3)}c.addGroup(p,E,0),p+=E}function b(v){let O=g,E=new Tt,P=new N,L=0,_=v===!0?t:e,x=v===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let w=g;for(let D=0;D<=i;D++){let z=D/i*l+a,J=Math.cos(z),Y=Math.sin(z);P.x=_*Y,P.y=m*x,P.z=_*J,u.push(P.x,P.y,P.z),f.push(0,x,0),E.x=J*.5+.5,E.y=Y*.5*x+.5,d.push(E.x,E.y),g++}for(let D=0;D<i;D++){let k=O+D,z=w+D;v===!0?h.push(z,z+1,k):h.push(z+1,z,k),L+=3}c.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class s extends Tn{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class s extends pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new N,v=new N,O=new N;for(let E=0;E<e.length;E+=3)d(e[E+0],b),d(e[E+1],v),d(e[E+2],O),l(b,v,O,M)}function l(M,b,v,O){let E=O+1,P=[];for(let L=0;L<=E;L++){P[L]=[];let _=M.clone().lerp(v,L/E),x=b.clone().lerp(v,L/E),w=E-L;for(let D=0;D<=w;D++)D===0&&L===E?P[L][D]=_:P[L][D]=_.clone().lerp(x,D/w)}for(let L=0;L<E;L++)for(let _=0;_<2*(E-L)-1;_++){let x=Math.floor(_/2);_%2===0?(f(P[L][x+1]),f(P[L+1][x]),f(P[L][x])):(f(P[L][x+1]),f(P[L+1][x+1]),f(P[L+1][x]))}}function c(M){let b=new N;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let M=new N;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=m(M)/2/Math.PI+.5,O=p(M)/Math.PI+.5;o.push(v,1-O)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],v=o[M+2],O=o[M+4],E=Math.max(b,v,O),P=Math.min(b,v,O);E>.9&&P<.1&&(b<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),O<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,b){let v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function g(){let M=new N,b=new N,v=new N,O=new N,E=new Tt,P=new Tt,L=new Tt;for(let _=0,x=0;_<r.length;_+=9,x+=6){M.set(r[_+0],r[_+1],r[_+2]),b.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),E.set(o[x+0],o[x+1]),P.set(o[x+2],o[x+3]),L.set(o[x+4],o[x+5]),O.copy(M).add(b).add(v).divideScalar(3);let w=m(O);y(E,x+0,M,w),y(P,x+2,b,w),y(L,x+4,v,w)}}function y(M,b,v,O){O<0&&M.x===1&&(o[b]=M.x-1),v.x===0&&v.z===0&&(o[b]=O/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var cn=class s extends Tl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Pn=class s extends pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],b=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let O=0;O<=e;O++){let E=O/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(E+v,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=h[p][M+1],v=h[p][M],O=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&d.push(b,v,E),(p!==n-1||l<Math.PI)&&d.push(v,O,E)}this.setIndex(d),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(y,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xo=class s extends pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let y=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let y=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,M=(i+1)*d+g;o.push(y,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var be=class extends qe{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},en=class extends be{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var yo=class extends qe{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function d0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function p0(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function lu(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function Uu(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var yi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends yi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qc:r=t,a=2*e-n;break;case th:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:o=t,l=2*n-e;break;case th:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,M=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let O=0;O!==a;++O)r[O]=p*o[h+O]+M*o[c+O]+b*o[l+O]+v*o[u+O];return r}},wl=class extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},El=class extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case Ms:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Ms;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&d0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Go,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ms;var vi=class extends hn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=vs;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends hn{};vo.prototype.ValueTypeName="color";var qn=class extends hn{};qn.prototype.ValueTypeName="number";var Rl=class extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)_e.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zn=class extends hn{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};Zn.prototype.ValueTypeName="quaternion";Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends hn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=vs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends hn{};Kn.prototype.ValueTypeName="vector";var Mo=class{constructor(t="",e=-1,n=[],i=zf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=vn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(g0(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(hn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=p0(l);l=lu(l,1,h),c=lu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new qn(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,y){if(d.length!==0){let m=[],p=[];Uu(d,m,p,g),m.length!==0&&y.push(new u(f,m,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)d[f[g].morphTargets[y]]=-1;for(let y in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let b=f[g];m.push(b.time),p.push(b.morphTarget===y?1:0)}i.push(new qn(".morphTargetInfluence["+y+"]",m,p))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(Kn,d+".position",f,"pos",i),n(Zn,d+".quaternion",f,"rot",i),n(Kn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function m0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qn;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return vo;case"quaternion":return Zn;case"bool":case"boolean":return vi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function g0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=m0(s.type);if(s.times===void 0){let e=[],n=[];Uu(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var di={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Cl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},_0=new Cl,Jn=class{constructor(t){this.manager=t!==void 0?t:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vn={},Il=class extends Error{constructor(t,e){super(t),this.response=e}},ar=class extends Jn{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=di.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Vn[t]!==void 0){Vn[t].push({onLoad:e,onProgress:n,onError:i});return}Vn[t]=[],Vn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vn[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,y=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:b,value:v})=>{if(b)p.close();else{y+=v.byteLength;let O=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let E=0,P=h.length;E<P;E++){let L=h[E];L.onProgress&&L.onProgress(O)}p.enqueue(v),M()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Il(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{di.add(t,c);let h=Vn[t];delete Vn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Vn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Vn[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var Pl=class extends Jn{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=di.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=er("img");function l(){h(),di.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var So=class extends Jn{constructor(t){super(t)}load(t,e,n,i){let r=new Pe,o=new Pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Cs=class extends ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},bo=class extends Cs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},va=new Ft,cu=new N,hu=new N,lr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(cu),hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hu),e.updateMatrixWorld(),va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ll=class extends lr{constructor(){super(new Ae(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ss*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},To=class extends Cs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ll}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},uu=new Ft,Xs=new N,Ma=new N,Dl=class extends lr{constructor(){super(new Ae(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new te(2,1,1,1),new te(0,1,1,1),new te(3,1,1,1),new te(1,1,1,1),new te(3,0,1,1),new te(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),Ma.copy(n.position),Ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ma),n.updateMatrixWorld(),i.makeTranslation(-Xs.x,-Xs.y,-Xs.z),uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu)}},Ao=class extends Cs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ul=class extends lr{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Si=class extends Cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ee.DEFAULT_UP),this.updateMatrix(),this.target=new ee,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bi=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var wo=class extends Jn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=di.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),di.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});di.add(t,l),r.manager.itemStart(t)}};var Eo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=fu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function fu(){return performance.now()}var Kl="\\[\\]\\.:\\/",x0=new RegExp("["+Kl+"]","g"),Jl="[^"+Kl+"]",y0="[^"+Kl.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Jl),M0=/(WCOD+)?/.source.replace("WCOD",y0),S0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),T0=new RegExp("^"+v0+M0+S0+b0+"$"),A0=["material","materials","bones","map"],Nl=class{constructor(t,e,n){let i=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x0,"")}static parseTrackName(t){let e=T0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);A0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Nl;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ax=new Float32Array(1);var cr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ro=class extends Yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Nu={type:"change"},Ql={type:"start"},ku={type:"end"},Do=new gi,Ou=new Qe,w0=Math.cos(70*De.DEG2RAD),Re=new N,Ze=2*Math.PI,ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$l=1e-6,Uo=class extends Ro{constructor(t,e=null){super(t,e),this.state=ae.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Hi.ROTATE,TWO:Hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new _e,this._lastTargetPosition=new N,this._quat=new _e().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cr,this._sphericalDelta=new cr,this._scale=1,this._panOffset=new N,this._rotateStart=new Tt,this._rotateEnd=new Tt,this._rotateDelta=new Tt,this._panStart=new Tt,this._panEnd=new Tt,this._panDelta=new Tt,this._dollyStart=new Tt,this._dollyEnd=new Tt,this._dollyDelta=new Tt,this._dollyDirection=new N,this._mouse=new Tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R0.bind(this),this._onPointerDown=E0.bind(this),this._onPointerUp=C0.bind(this),this._onContextMenu=O0.bind(this),this._onMouseWheel=L0.bind(this),this._onKeyDown=D0.bind(this),this._onTouchStart=U0.bind(this),this._onTouchMove=N0.bind(this),this._onMouseDown=I0.bind(this),this._onMouseMove=P0.bind(this),this._interceptControlDown=k0.bind(this),this._interceptControlUp=F0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nu),this.update(),this.state=ae.NONE}update(t=null){let e=this.object.position;Re.copy(e).sub(this.target),Re.applyQuaternion(this._quat),this._spherical.setFromVector3(Re),this.autoRotate&&this.state===ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ze:n>Math.PI&&(n-=Ze),i<-Math.PI?i+=Ze:i>Math.PI&&(i-=Ze),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Re.setFromSpherical(this._spherical),Re.applyQuaternion(this._quatInverse),e.copy(this.target).add(Re),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Re.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Re.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Do.origin.copy(this.object.position),Do.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Do.direction))<w0?this.object.lookAt(this.target):(Ou.setFromNormalAndCoplanarPoint(this.object.up,this.target),Do.intersectPlane(Ou,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$l||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$l||this._lastTargetPosition.distanceToSquared(this.target)>$l?(this.dispatchEvent(Nu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ze/60*this.autoRotateSpeed*t:Ze/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Re.setFromMatrixColumn(e,0),Re.multiplyScalar(-t),this._panOffset.add(Re)}_panUp(t,e){this.screenSpacePanning===!0?Re.setFromMatrixColumn(e,1):(Re.setFromMatrixColumn(e,0),Re.crossVectors(this.object.up,Re)),Re.multiplyScalar(t),this._panOffset.add(Re)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Re.copy(i).sub(this.target);let r=Re.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ze*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ze*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ze*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Tt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function E0(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function R0(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function C0(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ku),this.state=ae.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function I0(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ae.DOLLY;break;case Vi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ae.ROTATE}break;case Vi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ae.PAN}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Ql)}function P0(s){switch(this.state){case ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function L0(s){this.enabled===!1||this.enableZoom===!1||this.state!==ae.NONE||(s.preventDefault(),this.dispatchEvent(Ql),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ku))}function D0(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function U0(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Hi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ae.TOUCH_ROTATE;break;case Hi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ae.TOUCH_PAN;break;default:this.state=ae.NONE}break;case 2:switch(this.touches.TWO){case Hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ae.TOUCH_DOLLY_PAN;break;case Hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ae.TOUCH_DOLLY_ROTATE;break;default:this.state=ae.NONE}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Ql)}function N0(s){switch(this._trackPointer(s),this.state){case ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ae.NONE}}function O0(s){this.enabled!==!1&&s.preventDefault()}function k0(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function F0(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fu=Uint8Array.fromBase64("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vhR7vwAAAADCxUc+vhR7vwAAAADCxUc+6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiAACAvwAAAAAAAACAAACAvwAAAAAAAACA6s5fogAAgL9pa7SivhR7vwAAAADCxUe+6s5fogAAgL9pa7SiwsVHvgAAAAC+FHu/Fe/DvgAAAABeg2y/Fe/DvgAAAABeg2y/2jkOvwAAAAAx21S/6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFvhR7vwAAAADCxUe+ucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF2jkOvwAAAAAx21S/ucASCQAAgD9qddWF8wQ1vwAAAADzBDW/8wQ1vwAAAADzBDW/ucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFMdtUvwAAAADaOQ6/6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiMdtUvwAAAADaOQ6/ucASCQAAgD9qddWFMdtUvwAAAADaOQ4/6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiXoNsvwAAAAAV78O+6s5fogAAgL9pa7SiXoNsvwAAAAAV78O+ucASCQAAgD9qddWFucASCQAAgD9qddWFXoNsvwAAAAAV78M+XoNsvwAAAAAV78M+6s5fogAAgL9pa7SiucASCQAAgD9qddWFvhR7vwAAAADCxUe+6s5fogAAgL9pa7SivhR7vwAAAADCxUe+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AAADAAQAAAAEAAUABgAHAAgABgAJAAcACgALAAwACgANAAsACgAOAA0ACgAPAA4ACgAQABEACgARABIACgATAA8ACgAUABMACgASABUACgAVABYACgAWABcACgAXABgACgAZABQACgAYABkAGgAbABwAGgAcAB0AGgAdAB4AGgAeAB8AGgAfACAAGgAgACEAGgAiACMAGgAhACIAJAAlACYAJwAoACkAKAAqACkAJgArACwAKQAqAC0AKwAuACwAKgAvAC0ALAAuADAALQAvADEALgAyADAALwAzADEAMAAyADQAMgA1ADQAMwA2ADEAMQA2ADcANAA1ADgANwA2ADkANQA6ADgANgA7ADkAPAA9AD4APgA/AEAAOAA6AEEAOQA7AEIAQABDAEQAOgBFAEEARgBHAEgAOwBJAEIASABHAEoARABLAEwAEwAUAE0AIABOACEAQQBFAE8AUABRAFIAQgBJAFMAIABUAE4ASQBVAFMAEwBNAFYARQBXAE8ASABYAFkASABKAFgATABaAFsAXABdAF4AWgBfAFsATwBXAGAAUQBhAFIAUwBVAGIAVABjAE4AWQBYAGQAVQBlAGIAVgBNAGYAWQBkAGcAWwBfAGgAaQBqAGsAXgBsAG0AVwBuAGAAWQBvAHAAWQBnAG8AawBqAHEAawBxAHIAawByAHMAawBzAHQAawB0AHUAYwB2AE4AcABvAHcAYABuAHgAYQB5AFIAYgBlAHoAYwB7AHYAXwB8AGgAZQB9AHoAZgBNAH4AbgB/AHgAcAB3AIAAgAB3AIEAewCCAHYAegB9AIMAewCEAIIAaAB8AIUAFwCGABgAbQCHAIgAfQCJAIMAfgCKAIsAfgBNAIoAeAB/AIwAeQCNAI4AeQCOAFIAfwCPAIwAgACQAJEAgACBAJAAfACSAIUAIgAhAJMAgwCJAJQAhACVAIIAiwCKAJYAjACPAJcAjQCYAJkAjQCZAI4AiQCaAJQAiwCWAJsAjwCcAJcAkQCQAJ0AnQCQAJ4AmACfAJkAmwCWAJ8AlQCgAIIAlwCcAKEAmACiAJ8AlACaAKMAlQCkAKAAnACjAKEAnQCgAKQAnQCeAKAAmgChAKMAmwCfAKIAhQCSAKUAhgCmABgAkwAhAKcAkgCoAKUAkwCnAKkAqgCrAIgAiACrAKwApQCoAK0ApgCuABgAqQCnAK8ArACrALAAqACxAK0AqQCvALIAsgCvALMArQCxALQArgC1ABgAsAC2ALcAsQC4ALQAsgCzALkAtwC6ALsAuAC8ALQAuQCzAL0AvgC/AMAAvgDAAMEAvgDCAL8AwADDAMEAtAC8AMQAtQDFABgAvwDCAMYAwQDDAMcAwwDIAMcAwgDJAMYAxwDIAMoAyADLAMoAyQDMAMYAyQDNAMwAxQDOABgAuwDPANAAdQDRANIAygDLANMAygDTANQAzQDVAMwAzQDWANUAvADXAMQAvQCzANgAzwDZANAA2gDbANwAxADXAN0AxQDeAN8AxQDfAM4A3ADbAOAA0wDhAOIA1gDjANUA1QDjAOQA3gDlAN8A2ACzAOYA0ADZAOcA0QDoANIA3gDpAOUA3gDqAOkA3QDXAOsA3gDsAO0A3gDuAOoA3gDtAO8A3gDvAO4A2QDwAOcA3ADgAPEA1wDyAOsA2ADmAPMA4QD0APUA4wD2AOQA4wD3APYA8wDmAPgA8QDgAPkA6wDyAPoA7AD7APwA7AD8AO0A5wDwAP0A6AD+ANIA8wD4AP8A8AAAAf0A8QABAQIB8QADAQEB8QD5AAMB8gAEAfoA8wAFAQYB8wD/AAUB9AAHAQgB9wAJAfYA9wAKAQkBBgEFAQsBBgEMAQ0BBgEOAQwBBgEPAQ4BBgELAQ8B+gAEARAB+wARARIB+wASAfwA/QAAARMB/gAUAdIABAEVARABBgENARYBAAEXARMBAgEBARgBFgENARkBEAEVARoBEQEbAQEBEQEBARIBEwEXARwBFAEdARkBFAEZAdIAFQEcARoBFgEZAR0BFwEaARwBGAEBARsBBwEeAR8BCgEgAQkBCgEhASABHgEiASMBWAAkASUBWABKACQBIQEmASABIQEnASYBIgEoASkBJQEkASoBJwErASYBJwEsASsBLQEuAS8BLgEtATABLgExAS8BLQEyATABLwExATMBMQE0ATMBMgE1ATABLAE2ASsBLAE3ATYBKAE4ATkBKgEkAToBMwE0ATsBNAE8ATsBNQE9AT4BOAE/AUABOgFBAUIBOgEkAUEBNwFDATYBNwFEAUMBOwE8AUUBPgE9AUYBPAFHAUUBDgEPAUgBPQFJAUYBQAE/AUoBSwFMAU0BSwFNAU4BSwFOAU8BSwFPAVABPwFRAUoBQgFBAVIBRAFTAUMB7gDvAFQBRAFVAVMB7gBWAVcB7gBUAVgB7gBYAVkB7gBZAVoB7gBaAVYBRQFHAVsBSgFRAVwBTAFdAU0BUQFeAVwBUgFfAWABUgFBAV8BVQFhAVMBVQFiAWEBVwFWAWMBDwFkAUgBDwFlAWYBDwFnAWQBDwFoAWcBDwFpAWgBDwFmAWoBDwFqAWkBRwFrAVsBSQFsAW0BXAFeAW4BXQFvAU0BXgFwAW4BYAFxAXIBYAFfAXEBYgFzAWEBYgF0AXMBYwFWAXUBZQF2AWYBcAF3AW4BcAF4AXcBcgFmAXkBcgFxAWYBbwF6AXsBbwF7AU0BdAF4AXMBdAF3AXgBdQF7AXoBdQFWAXsBdgF5AWYBWwFrAXwBawF9AXwBfAF9AX4BfQF/AX4BfgF/AYABWQGBAVoBfwGCAYABaAFpAYMBgQGEAVoBgwFpAYUBgAGCAYYBgQGHAYQBggGIAYYBgwGFAYkBhwGKAYQBiQGFAYsBjAGNAY4BjQGMAY8BjQGQAY4BjAGRAY8BjgGQAZIBkQGTAY8BhgGIAZQBhwGVAYoBjwGTAZYBkAGXAZIBlgGTAZgBkgGXAZkBiAGaAZQBiQGLAZsBlwGcAZkBkwGdAZgBlQGeAYoBmwGLAZ8BmAGdAaABmQGcAaEBlAGaAaIBlQGjAZ4BnAGkAaEBnQGlAaABoAGlAaYBoQGkAacBmgGoAaIBmwGpAaoBmwGfAakBowGrAZ4BpQGsAaYBpAGtAacBrgGvAbABqAGxAaIBqgGpAbIBogGxAbMBowG0AbUBowG2AasBowG1AbYBpwGtAbcBsgGpAbgBswGxAbkBtAG6AbUBsAG7AbwBrAG9Ab4BrQG/AbcBsQHAAbkBsgG4AcEBwQG4AcIBuQHAAcMBugHEAbUBwAHFAcMBwQHCAcYBtwG/AccBxAHIAbUBxgHCAckBvQHKAcsBvwHMAccBwwHFAc0BxAHOAcgBzwHQAdEB0gHTAdQBxQHVAc0BxgHJAdYBzgHXAcgB1gHJAdgB0wHZAdQBzQHVAdoBzgHbAdcB0QHcAd0B0wHeAdkB1QHdAdoB1gHYAd4B3AHaAd0B3wHgAdsB2wHgAdcB3gHYAdkBxwHMAeEBzAHiAeEB4QHiAeMB5AHlAeYB4gHnAeMB4wHnAegB5wHpAegB6AHpAeoB6QHrAeoB6gHrAewB6wHtAewB7AHtAe4B7wHwAVAA8QEAAAUA8gHzAfQB9QHxAQUA9gH1AQUABQBQAPYBUADwAfYBUABSAPcB+AH5AfIB+gFGAAkA+wH8AQkA/AH6AQkARgD6Af0BRgD9Af4BRgD+Af8BRgD/AQACRgAAAgECAQICAkcAAwIEAkcARwBGAAECBQIGAgcCBgIIAgcCBwIIAgkCCAIKAgkC9AELAlIACQIKAgwCCgINAgwCDAINAg4CDQIPAg4CDgIPAhACDwIRAhACEAIRAhICEwIUAhUCEQIWAhIC9wHvAVAAEgIWAhcCFAIYAhkCFgIaAhcCGwL3AVIAFwIaAhwCAgIdAkcAHQIDAkcAGgIeAhwCCwIbAlIAHAIeAh8CAgIgAiECAgIhAh0CHgIiAh8C8wELAvQBHwIiAiMCJAIlAiACIgImAiMC+QHzAfIBJwIoAikCKgIrAvgBJQIhAiACJQIsAiECIwImAi0CJAIuAiUCJgIvAi0CKwL5AfgBKgIwAisC1ADTAOIAMQIyAjACMwI0AjUCNgI3AjgCLQIvAjkCLgI6AiUCOwIyAjECPAI9AjsCSwE+AjwCPwJAAjACMgI/AjACNAJBAjUCKAJCAikCLwJDAjkCQAIrAjAC4gDhAPUAQAI/AkQCNwJFAjgCOQJDAkYCOgJHAiUCQQJIAjUCKAInAkkCQwJKAkYCQAJEAksCNQJIAkwCTQJOAk8CTwJFAk0CRQI3Ak0CSQInAlACSwJEAlECRwJSAiUC9QD0AAgBRgJKAlMCRwJUAlUCRwJVAlICSAJWAkwCSQJQAlcCSgJYAlMCSwJRAlkCTAJWAloCTgJbAk8CWQJRAlsCVwJQAlwCUwJYAl0CVAJeAlwCVAJcAlUCWgJWAl8CTgJgAlsCVgJdAl8CVwJcAl4CWAJfAl0CWQJbAmACCAEHAR8BHwEeASMBJQJSAmECJQJhAmICJQJiAiwCIwEiASkBYwJkAmUCZAJjAmYCYwJnAmYCZAJoAmUCZgJnAmkCZQJoAmoCZwJrAmkCaAJsAmoCKQEoATkBaQJrAm0CagJsAm4CawJvAm0CbAJwAm4COQE4AUABbQJvAnECbgJwAnICbwJzAnECcAJ0AnICPQIyAjsCPgI9AjwCSwF1Aj4CSwF2AnUCSwFQAXYCdwJ4AlABcgJ0AnkCdAJ6AnkCegJ7AnkCeQJ7AnwCfAJ7An0CewJ+An0CfQJ+An8CfgKAAn8CgQKCAoMCfwKAAoQCBAKFAkcAggKGAoMCgAKHAoQCiAJ2AlABhQKJAkcAhAKHAooCiwKMAo0CiQKLAkcAhwKOAooCeAKIAlABhgKPAoMCgwKPApACkQKSAncCigKOApMCjAKUAo0CjgKVApMCkgJ4AncCkQKWApcCmAKZApYCpgGsAb4BlQKaApMCkgKRApcCkwKaApsCjAKcApQCmwKaAp0CnAKeApQCmgKfAp0CmQKXApYCvgG9AcsBnQKfAqACnAKhAp4CnwKiAqACmQKYAqMCowKYAqQCoAKiAqUCogKmAqUCowKkAqcCpwKkAqgCpQKmAqkCpgKqAqkCpwKoAqsCrAKpAqoCqwKoAq0CywHKAeYBygHkAeYB5gHlAa4CiwKNAkcArgLlAa8CrwKwArECsgKzAt8BtAK1ArYCtwK4ArkCuQK6ArcCrAK7AqkCvAKeAr0CvQKeAr4CvgKeAr8CoQLAAr8CngKhAr8CwQLCAuABswLgAd8BwwLSAdQB5QGwAq8CngLEAsUCngK8AsYCngLGAscCngLHAsQCsALIArECxQLEAskCyALKAssCyQLEAswCzQLOAsQCzwKyAt8BswLBAuAB0ALRAtIC0gHTAtQC0gHDAtMCywLKAtUC1gLXAtgC1gLYAtkC1gLZAtoCygLbAtUC3ALMAsQC7QHdAu4B3gLfAtEC4ALhAuIC4gLhAuMC1QLbAuQC1wLlAtgC2wLmAuQCzgLcAsQC5wLoAs0C3QLpAu4B3QLqAukC0QLrAtICugLsArcC5ALmAu0C5QLuAtgC5gLvAu0CzQLwAs4C6gLxAukC6gLyAvEC4QLQAuMCugLzAuwC7QLvAvQC7QL0AvUC9gLYAvcC2ALuAvcC+AL5AucC8gL0AvEC8gL1AvQC4QLgAvcC4AL2AvcCugL6AvMCzgLwAvoC+wL8Av0C/AL7Av4C/AL/Av0C+wIAA/4C/QL/AgED/wICAwED0gIDA9ACtgIEA9QBAQMCAwUD3wLrAtEC4AEGA94CAgMHAwUDCAPDAtQBBQMHAwkDBgPfAt4CwgIKA+ABBwMLAwkDBAMMA9QBCQMLAw0DCgMOA+ABCwMPAw0DEAMIA9QBDgMGA+ABDQMPAxEDCgMSAw4DDwMTAxEDDAMUA9QBFQMWAxQDFAMWA9QBFgMQA9QBFQMUAxcDEQMTAxgDGQMaAxIDEwMbAxgDFQMXAxwDFwMdAxwDHAMdAx4DGgMOAxIDGQMfAxoDGQMgAx8DGAMbAyEDGQMiAyADGwMjAyEDHAMeAyQDIQMjAyUDIgMmAyADIwMnAyUDJAMeAygDKQMqAysDKQMrAywDLQMuAy8DMAMxAzIDMQMwAzMDLQM0AzUDMQM2AzIDMAM3AzMDMgM2AzgDMwM3AzkDNAM6AzUDNgM7AzgDPAMEA7YCLwM9Az4DNwM/AzkDuAJAA7kCQQM6A0IDPgM9A0MDOAM7A0QDAwNFA9ACOQM/A0YDOgNHA0IDPQNIA0MDOwNJA0QDtQI8A7YCPwNKA0YDQAO0ArkCSwNMA00DQgNHA04DRANJA08DRQPjAtACQwNIA1ADHQNRAx4DRgNKA1IDTQNMA1MDVANVA1YDVANXA1UDWANZA1oDLAMrA1sDIANcAx8DIANdA1wDHgNRA14DKwNfA1sDSANgA1ADYQNiA2MDSQNkA08DZQO1ArQCSgNmA1IDRwNnA04DQANoA7QCTgNnA2kDUgNmA2oDUgNqA2sDZwNsA2kDZANtA08DaANlA7QCUANgA24DbwNwA3EDbwNyA3ADYANzA24DYwNiA3QDdQN2A2IDTwNtA3cDRQN4A3kDRQN5A+MCcANyA3oDcAN7A3EDaANAA3wDcQN7A30DcgN+A3oDfwPzAvoCegN+A4ADewOBA30DdwNtA4IDeAODA3kDgAN+A4QDfQOBA4UDbgNzA4YDcwOHA4YDdgN0A2IDbQOIA4IDaAN8A4kDfgOKA4QD8AJ/A/oCgQOLA4UDiQN8A4wDhAOKA40DhQOLA44DigOPA40D6ALwAs0CiwOQA44DggOIA5EDeAOSA4MDhwOTA4YDdgN1A5QDiAOVA5EDiQOMA5YDjgOQA5cDhgOTA5gDlAN1A5kDkgOaA4MDjwObA40D+QLoAucCjQObA5wDkAOdA5cDmAOTA54DkQOVA58DkgOgA5oDmAOeA6EDogOjA6QD+AKjA/kCowP4AqQDjAOlA5YDlwOdA6YDpwOoA6UDlAOZA6kDmQOqA6kDlQOrA58DqAOWA6UDoAOsA5oDrQOuA68DrQOvA7ADsQOyA7MDswOyA7QDnAObA7UDmwO2A7UDnQO3A6YDtQO2A7gDtgO5A7gDtwO6A6YDpgO6A7sDvAPaAL0DvgO/A8ADwQPaALwDwgPbAMEDwwPEA8IDxQPGA8cDugDPALsAxgPIA8kDxgPJA8cD2wDaAMEDyAPDA8kD2gDKA70DywPMA80DzAPOA80DzQPOA88DzgPQA88DvwPRA8ADzwPQA9ID0APTA9IDvwO+A9QD0gPTA9UD0wPWA9UD1AO+A9cD1QPWA9gD1gPZA9gDvgPaA9cD2APZA9sDxwPcA8UD2QPdA9sD2gPeA9cD2gPfA94D2wPdA+AD3APhA8UD3QPiA+AD4wPkA+UD4APiA+YD3APnA+ED6APpA+oD6wPqA+wD4gPtA+YD5QPrA+wD5gPtA+4D5wPvA+ED7QPwA+4D6QPsA+oD7gPwA/ED5wPyA+8D8APzA/ED6QPoA/QD9QP2A/cD9QP3A/gDSQFtAUYB3gP5A+MDbAH6A20BbAH7A/oDwgPEA9sA3wP5A94D/AP9A/4D/gP9A/8D/wP9AwAE+wMBBPoDyAMCBMMDAgTEA8MD+wMDBAEE5APrA+UDBAQFBN8D/QMGBAAEAAQGBAcEBgQIBAcEBwQIBAkEyAMKBAIECAQLBAkE+QPkA+MDCQQLBAwEDQQCBA4EAgQKBA4EDwQQBAQECwQRBAwE+QPfAxIEDgQTBA0EFAQVBA8EDAQRBBYEDgQXBBMEEQQYBBYEBQQSBN8DAwQZBAEEAwQaBBkEDgQbBBcEHAQdBBQEDgQeBBsEHwQdBBwEGAQgBBYEEAQFBAQEFgQgBCEEDgQiBCMEDgQjBB4EIQQgBCQEIgQlBCMEIAQmBCQEJwQQBA8EJAQmBCgEJQQpBCMEGgQqBBkEGgQrBCoEJgQsBCgEFQQnBA8EKAQsBC0EKQQuBC8ELAQwBC0EMQQVBBQELgQyBDMEHQQxBBQELQQwBDQEMgQ1BDMEMAQ2BDQEMQQdBDcENAQ2BDgEMgQ5BDUEKwQ6BCoEKwQ7BDoENgQ8BDgENwQdBD0EOAQ8BD4EOQQ/BDUEPARABD4EPQQdBEEEQgRDBEQEQgREBEUEOwSuAToEOwSvAa4BRQREBEYENQRHBDMENQRIBEcEMwQvBC4ELwRJBCkEHQQfBEoEHQRLBEwEHQRNBEsERAROBEYEHQRPBE0EHQRQBE8EHQRKBFAErwG7AbABUQRSBFMEUgRRBFQEUgRUBFUEUgRWBFMEUwRWBFcEVgRYBFcESQQjBCkEIwRJBFkEIwRZBFoEuwFbBLwBIwRcBF0EIwRaBF4EIwReBF8EIwRfBGAEIwRgBFwEVwRYBGEEWARiBGEETwRQBGMEYQRiBGQEYgRlBGQEYwRQBGYEZARlBGcEZgRQBGgEZQRpBGcEWwTPAbwBWwTQAc8BagRrBGwEbQRuBFwEagQjBF0EagRdBG8EagRvBGsEUARwBGgEUATSAXEEUARyBHAEUARzBHIEUAR0BHMEUAR1BHQEdgR3BHQEdQR2BHQEUAR4BHUEUARxBHgEZwRpBHkEaQR6BHkEeQR6BHsE0AHcAdEBawR8BGwE0gF9BHEE0gF+BH0E0gF/BH4E0gHUAn8EgASBBNQCegSCBHsEfATfAWwE3wF8BIME3wGDBIQEhASFBM8CzwLfAYQEewSCBIYEggSHBIYEhgSHBIgEhwSJBIgEiQSKBIgEiASKBIsEiwSKBIwEbQSNBI4EbgRdBFwEbQSOBG4EdwR2BI8EigSQBIwEdwSPBJEEjQSSBI4EkQSPBJMEjASQBJQEjQSVBJIEkASWBJQEkQSTBJcEkwSYBJcElQSZBJIEmgSbBJwEmgScBJ0EngSfBKAEnwSeBKEEnwSiBKAEngSjBKEEoASiBKQEoQSjBKUEogSmBKQEowSnBKUEpwSoBKUEpQSoBKkEpASmBKoEpgSrBKoEqwSsBKoEqgSsBK0ErQSsBK4ErASvBK4ErgSvBLAErwSxBLAEsASxBLIEhQSzBM8CsQS0BLIEgQR/BNQCsgS0BLUEhQS2BLMEtAS3BLUEgQSABLgEtQS3BLkEugS7BLYEtwS8BLkEgAS9BLgEuwSzBLYEvQS+BLgEugS/BLsEvgS9BMAEuQS8BMEEuQTBBMIEugTDBL8EvgTABMQEwgTBBMUEwwTGBMcEwwTHBL8EwQTIBMUExATJBMoExATABMkEywTMBM0EywTNBM4EAAPPBP4CAAPQBM8E0ATRBM8E0ATSBNEE0gTTBNEE0QTTBNQECgDVBNYECgDWBNcECgDXBNgE2QQQANgE2gTbBBAAEAAKANgEEADZBNoE3ATdBN4EGgDfBOAEGgDhBN8EGgDiBOEE4wTkBBoAGgAjAOME5QTmBOcE5wTmBOgE6ATmBOkE5gTqBOkE6QTqBOsE6gTsBOsE6wTsBO0E7ATuBO0E5ATiBBoA7QTuBO8E2wTwBBAA7gTxBO8E5ATyBOIE8wT0BPUE9AT2BPUE7wTxBPcE8AT4BBAA+QT6BPsE/AT9BP4E+QT/BPoE8QQABfcE5AQBBfIEAgUDBQQF/AT+BAUF/wQGBfoE/wQHBQYFBwUIBQYFBwUJBQgFCgULBQwFBAUDBQ0FCQUOBQ8FBQX+BBAFDAURBRIFEgUTBRQF9wQABRUF8AQWBfgECQUPBQgFFAUXBRgFAAUZBRUFAQUaBfIEAwUbBQ0FBQUQBRwFDgUXBQ8FDQUbBR0FDgUeBRgFDgUYBRcFHAUQBR8FHgUgBRgFFQUZBSEFFgUiBfgEHQUbBSMFIAUkBRgFGQUlBSEFAQUmBRoFGwUnBSMFHAUfBSgFKAUfBSkFIQUlBSoFIgUrBfgEIwUnBSwFIAUmBSQFJQUsBSoFJgUBBSQFJwUqBSwFKAUpBSIFIgUpBSsFKwUtBfgELgUvBTAFLgUwBTEFMQUwBTIFMAUzBTIFMgUzBTQFMwU1BTQFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BTgFOAU5BToFKwU7BS0FOQU8BToFPQUXBRQFOgU8BT4FOwU/BS0FPAVABT4FEwU9BRQFPgVABUEFQgVDBT8FQAVEBUEFEQUTBRIFQQVEBUUFRgVHBUIFRAVIBUUFSQURBQwFSgVLBUwFTQVOBU8FUAVRBVIFTQVTBU4FUAVSBVQFVQVWBVcFVgVYBVcFRQVIBVkFWgVHBUYFTgVTBVsFVgVcBVgFSAVdBVkFCwVJBQwFUwVeBVsFSwVfBUwFYAVhBWIFCwUKBWMFXAVkBVgFWQVdBWUFYgVmBWAFWwVeBWcFXAVoBWQFZAVoBWMFXwVmBUwFXQVnBWUFaAULBWMFXgVlBWcFZgVfBWAFaQVqBWsFagVsBWsFQwUtBT8FawVsBW0FRwVDBUIFYQVaBWIFbAVuBW0FYQVvBVoFbQVuBXAFYQVxBW8FbwVHBVoFbgVyBXAFcAVyBXMFdAV1BXEFcQV1BW8FcgV2BXMFYwUKBXcFcwV2BXgFcQV5BXoFcQV6BXQFPAB7BT0APAB8BXsFPQA/AD4AdgV9BXgFdwUKBX4FPwBDAEAAfAV/BXsFfAWABX8FeAV9BYEFeQWCBXoFQwBLAEQAgAWDBX8FgAWEBYMFfQWFBYEFCgVpAH4FgQWFBYYFggWHBXoFhQWIBYYFaQCJBX4FSwBaAEwAhAVcAIMFhAVdAFwAhgWIBYoFhwWLBXoFiAWMBYoFaQCNBYkFigWMBY4FiwWPBXoFjAWQBY4FaQCRBY0FjgWQBZIFjwWTBXoFaQCUBZEFkAWVBZIFXQBsAF4AaQCWBZQFaQBrAJYFkgWVBZcFmAWZBZoFmQWbBZoFlQWcBZcFlgVrAJ0FngWfBaAFngWgBaEFlwWcBaIFmgWjBZgFnAWkBaIFnQVrAKUFpgWiBacFqAWYBaMFpwWiBaQFqQWlBWsAbACHAG0AoQWgBaoFmAWrBawFmAWsBZkFmwV6BZMFmwWTBZoFmwWtBXoFoAWuBaoFawCvBbAFawCxBa8FawCyBbEFawCzBbIFawDAA7MF0gC0BXUAtAXAA3UAwANrAHUAhwCqAIgAtQW2BbcFtgW4BbcFtwW4BbkFuAW6BbkFuQW6BbsFugW8BbsFuwW8Bb0FrQW+BXoFvAW/Bb0FrQXABb4FvQW/BcEFvgXABcIFwwXEBcIFqwC2ALAAxAW+BcIFwwXFBcoDvwXGBcEFswXAA8cFwQXGBcgFxgXJBcgFxwXAA8oFyAXJBcsFyQXMBcsFygXAA80FzgXKA8UFxAXDBcoDtgC6ALcAywXMBc8FzAXQBc8FzQXAA9EFzwXQBdIF0AXTBdIFwAPRA9EF0gXTBdQF1QXWBc4F0wXXBdQF0QPYBdEF1gW9A84F1AXXBdkF2gXbBdUF1wXcBdkF0QPdBdgF2QXcBd4F3wXgBdoFvQPKA84F3AXhBd4F4gXjBeQF4wXdBeQF3gXhBeUF2wXWBdUF5AXmBeIF4AXbBdoF5gXnBeIF3wXoBeAF5wXmBekF6gXoBesF6AXfBesF4QXsBeUF5wXpBe0F6QXuBe0F7wXwBfEF7wXxBfIF8wX0BfUF8wX1BfYF9gX1BfcF9gX3BfgF+AX3BfkF9wX6BfkF+QX6BcsD+gXMA8sD3QXjBdgFMAE1AfsFNQE+AfsF/AX9Bf4F/wUABgEGAgYDBgQG/wUBBgUGBgYHBggGBAYDBgkGCgYLBgwGDQYOBg8GEAYRBhIGDQYTBg4GEAYSBhQGFQYWBhcG/QUYBv4FCAYHBhkGDAYLBhoGFgYbBhcGBQYBBhwG/QUdBhgGDgYTBh4GFgYfBhsGIAYhBiIGIwYkBiUGAQYmBhwGCAYZBicGEwYoBh4GDAYaBikGIQYqBiIGJAYrBiUGHAYmBiwGLQYuBh0GHgYoBi8GHwYwBjEGGQYyBicGJgYzBiwGGgY0BikGKAY1Bi8GNgY3Bi0GOAY5BjYGMgY6BicGNAY7BikGPAY9BjAGPgY/BjwGOQY3BjYGQAZBBkIGQwZEBkUGPwY9BjwGLAYzBkYGLwY1BkcGMwZIBkYGMgZJBjoGNQZKBkcGNAZLBjsGKgZMBiIGKgZNBkwGLgYYBh0GTgZPBjkGQgZBBkkGSQZBBjoGJQYrBlAGJQZQBlEGRQZEBksGSwZEBjsGGwYfBjEGUgZTBj8GRgZIBlQGNgZVBjgGRwZKBlYGPAZXBj4GUQZQBlgGSwZZBkUGSQZaBkIGWwZcBlIGSAZdBlQGQQZABl4GSgZfBlYGRAZDBmAGTQZhBkwGNwYuBi0GUAZiBlgGPQYxBjAGVAZdBmMGVQZkBjgGVgZfBmUGVwZmBj4GTAZhBmcGaAZCBmkGQgZaBmkGXQZqBmMGXgZABmsGXwZsBmUGYAZDBm0GZAZuBjgGawZABm8GbQZDBm4GZgZvBj4GYwZqBnAGZAZxBm4GZQZsBnIGZgZzBm8GagZyBnAGawZvBnMGbAZwBnIGbQZuBnEGdAZ1BtwEdAbcBHYGdwZ4BnkGdwZ6BngGewZ8Bn0GfgZ/BgAAZwZhBoAGaQaBBmgGWAZiBoIGWQaDBkUGhAaFBoYGhwaIBhoAfAaJBn0GigYGAIsGYgaMBoIGjQY9Bj8GYQaOBoAGjwY3BjkGhQaQBoYGkQYKAJIGfwaTBgAAfQaJBpQGgAaOBpUGgQaWBmgGggaMBpcGgwaYBkUGiAaZBhoAhgaQBpoGegabBngGAACTBpwGnQaeBgEAAACfBqAGAAChBp8GAACiBqEGAADxAaIGAQCcBp0GAQAAAJwGowakBvEBBgClBosGBgCmBqUGBgAIAKYGeAabBqcGBgCoBqkGBgCpBqoGBgCqBqsGqwasBgkACACtBqYGCQAGAKsGdgbcBN4ECgCuBpIGCgCvBq4GCgAMAK8GmAawBrEGsQayBgwAGgCZBrMGswa0BhsAGwAaALMGiQa1BpQGjAa2BpcGUwaNBj8Gjga3BpUGTwaPBjkGkAa4BpoGlAa1BrkGlQa3BroGlga7BmgGlwa2BrwGgwa9BpgGmga4Br4GtQa/BrkGtwbABroGTwZOBsEGtgbCBrwGwwZTBlIGuAbEBr4GuQa/BsUGngbGBgEAugbABscGlgbIBrsGvAbCBskGvQawBpgGvgbEBsoGtAbLBhsAvwbMBsUGpgatBs0GwAbOBscGwQZOBs8GwgbQBskGXAbDBlIGxAbRBsoG0gavBgwAxQbMBtMGngbPBsYGxwbOBtQGyAatBrsGyQbQBtUGsAayBrEGygbRBtYGywZbBhsAzAbUBtMGzQatBsgGzgbTBtQGzwZOBsYG0AbWBtUGXAZbBssG0QbVBtYGsgbSBgwA1wbYBtkG2AbaBtkG2QbaBtsG2gbcBtsG2wbcBt0G3AbeBt0G3QbeBt8GrAbgBgkA3gbhBt8G4gaiBvEB3wbhBuMG4AbkBgkA4QblBuMG5gbiBvEB4wblBucG5Ab7AQkA5QboBucGpAbmBvEB5wboBukG5AbqBvsB6wbsBu0G+wHqBusG6AbuBukGpAajBu8G8AbxBvIG6QbuBvMG6gb0BusG7gb1BvMGowbxBu8G9gb3BvgG8Ab5BvEG8wb1BvoG9AbsBusG9wb6BvgG9Qb4BvoG8Qb5Bu8G+wb8Bv0G+wb+BvwG+wb/Bv4G/AYAB/0G/QYABwEHAAcCBwEH/wYDB/4G/wYEBwMHAQcCBwUHAgcGBwUHBAcHBwMHBAcIBwcHBQcGByUABQclACQACAcnAAcHCAcoACcAJQArACYACQcKBwsHCQcFAgoHCQcGAgUCCgcMBwsHDQcOBw8HEAcRBxIHEwcUBxUHEwcVBxYHDgcXBw8HGAcZBxoHEgcRBxsHGAccBxkHDwcXBx0HHgcfBxQHFwcgBx0HGQchBxoHHQcgB/YGIgcjBx4HIAf3BvYGIQckBxoH8gYlB/AGHwcVBxQHIwcfBx4HIgcmByMHJgciB/AGJwcoB+wGIQcpByQHKQcnByQHJwcpBygHKAcqB+wGKwcsBy0HKwcuBywHLgcvBywHLgcwBy8HLwcwBzEHMAcyBzEHMQcyBzMHMgc0BzMHMwc0BzUHKgftBuwGNAc2BzUHJQcmB/AGNQc2BzcHKgc4B+0GNgc5BzcHJQfyBjoHNwc5BzsHOAc8B+0GOQc9BzsHOgfyBj4HPgfyBj8HPAdAB+0GPQdBBzsHPgc/B0IHOwdBB0MHPAdEB0AHQgc/B0UHRAdGB0AHQwdBB0cHRAdIB0YHQQdJB0cHQgdFB0oHSwdMB00HTgdPB1AHUQdSB1MHTgdQB1QHVQdWB1cHUwdSB1gHTAdZB00HVwdWB1oHVAdQB1sHTAdcB1kHRwdJB10HSAdeB0YHUAdfB1sHVwdaB2AHSQdhB10HSgdFB2IHYgdFB1kHWwdfB2MHXAdkB1kHXQdhB2UHZgdgB2cHZwdoB2YHXwdlB2MHYAdaB2cHYQdjB2UHYgdZB2QHaQdqB2sHagdsB2sHawdsB20HaAdeB2YHbAduB20HWQdFB28HcAdxB0UHcgdGB14HbgdzB20Hbgd0B3MHcQdvB0UHdQd2B3AHaAd3B3IHaAdyB14HeAd5B3UHcwd0B3oHewdyB3wHcgd3B3wHdAd9B3oHcQdwB34Hegd9B38HfAeAB3sHgQeCB3gHCwcMB4MHDAeEB4MHfQeFB38Hdgd+B3AHhgeHB4EHfweFB4gHgAeJB3sHgweEB4oHhAeLB4oHhQeMB4gHjQd2B3UHiAeMB44HiQePB3sHjAeQB44HeQeNB3UHigeLB5EHiweSB5EHjgeQB5MHiQeUB48HkAeVB5MHlgd5B3gHkweVB5cHlAeYB48HlQeZB5cHggeWB3gHlweZB5oHmwecB5gHmQedB5oHngeCB4EHkQeSB58HkQefB6AHoQeeB4EHmweiB6MHmgedB6QHpQemB6IHnQenB6QHngehB6gHqQeqB6sHqAehB6sHrAetB64HrAevB60HsAexB7IHswe0B6oHpAenB7UHoge2B6UHsQe1B7IHtwelB7YHpweyB7UHqAeqB7QHqgeoB6sHoAefBxUCnwcTAhUCrwe4B60HqgepB7kHnAePB5gHrQe4B7oHpQe7B7wHpQe8B6YHowecB5sHpgejB6IHowe9B5wHFQIUAr4HvwfAB8EHwAfCB8EHwQfCB8MHvgcUAhkCwgfEB8MHwwfEB8UHxAfGB8UHxQfGB8cHvQfIB5wHxgfJB8cHhwehB4EHvQfKB8gHxwfJB8sHGQIYAswHhgfNB4cHhgfOB80HhgfPB84H0AfRB9IHzwfTB84HzwfSB9MHyAfKB9QH1QfWB9QHGALXB8wH1gfIB9QH1QfYB9kHyQfaB8sHywfaB9sH2gfcB9sH2wfcB90H3AfeB90HzAfXB98H0gfgB9AH4QfZB9gH1gfVB9kH1wfiB98H3QfeB+MH3gfkB+MH4wfkB+UH5AfmB+UH0gfRB9MH5QfmB+cH6AfpB+EH5gfqB+cH0AfrB+wH7QfuB+8H7wfwB/EH6wfxB+wH6QfyB+EH6AfzB+kH5wfqB/QH6Af1B/MH6gf2B/QH8AfsB/EH9Qf3B/MH9Af2B/gH9Qf5B/cH3wfiB/oH0gf7B+AH4AfrB9AH4gf8B/oH2QfyB/0H8gfZB+EH9gf+B/gH7gfwB+8H+Qf/B/cH+Af+BwAI+AcACAEI+QcCCP8H7gftBwMI7QcECAMIBQgGCAcIBwgGCAgIAggJCP8H+gf8BzMCNgIKCPsH/Ac0AjMC8gcLCP0HCgjgB/sHNgIMCAoINgINCAwINgI4Ag0ICwhCAv0HQgILCA4IQgIOCA8IQgIPCCkCEAgRCBIIEAgTCBEIEQgTCBQIEwgVCBQIFAgVCBYIFQgXCBYIFggXCBgIFwgZCBgIGQgaCBgIGAgaCBsIGggcCBsIGggdCBwIHAgdCB4IHQgfCB4IHggfCCAIDgghCA8IHwgiCCAIDAgNCCMIIwgNCCQIIQglCA8IIAgiCCYIIQgnCCUIIggoCCYIIwgkCCkIKQgkCCoIJwgrCCUIJggoCCwIKAgtCCwIcQJzAi4IcwIvCC4ILggvCDAILwgxCDAIKQgqCDIIJwgzCCsILQg0CCwILQg1CDQIMgg2CDcIOAg5CDoIKgg2CDIIOgg7CDwIPQg+CD8IPghACD8IPghBCEAIQQgzCEAINQhCCDQINQhDCEIIOwg3CDwIPwhECD0IQwhFCEIIQwhGCEUIOQg7CDoIRAhHCD0IRghICEUIOQg4CEkIRQhICEoIRAhLCEcITAhNCE4ITghNCE8IUAhRCFIIUghRCFMIUwhRCFQIMAgxCFUINgg8CDcIKghWCDYIQQgrCDMIKwhBCFcIMQhYCFUIUQhZCFQIWQhaCFQIWQhbCFoIWghbCFwIQQhdCFcIWwheCFwINghWCF8IYAhhCFYIXAheCGIIYwhkCFcIVwhdCGMIXghlCGIIZghfCFYIYghlCGcIZAhoCFcIZQhpCGcIaghmCFYIVQhYCIECWAiCAoECZwhpCGsIaAhsCFcIaQhtCGsIYQhqCFYIawhtCG4IaAhvCGwIbQhwCG4IYQhgCHEIbwhyCGwIbghwCHMIYAh0CHEIYAh1CHQIdQh2CHQIdgh1CHcIcgh4CHkIegh7CHgIbAhyCHkIcAh8CHMIcwh8CH0IfAh+CH0IfQh+CH8IgAh7CHoIfgiBCH8IdwiCCHYIfwiBCIMIegiECIAIhQiGCHUIhwh5CHgIgQiICIMIiQiKCIsIgwiICIwIgwiMCI0IhAiOCIAIiwiKCI8IkAiRCJIIkAiTCJEIkAKPApQIggiJCHYIlQiWCJcIhgh3CHUIhQiYCIYIhQiZCJgIhQiVCJkIlQiaCJkIlQiXCJoIhwibCHkIjwKcCJQInQieCJ8ImwidCHkInQibCKAInQigCJ4IngihCJ8IoQiiCJ8IowikCKIIkwilCJEIigimCKcIigiCCKYIggiKCIkIgAioCHsIgAipCKgIkQilCKoIewiHCHgIlAicCKsIrAitCJYIlgitCJcInAiuCKsIpAifCKIIowivCKQIsAixCLIIsQiwCLMIsQi0CLIIsAi1CLMIswi1CLYItQi3CLYIqwiuCLgIuQi6CJYIrgi7CLgIrwi8CKQItgi3CL0Itwi+CL0IvQi+CL8IvgjACL8IvwjACMEIwAjCCMEIuAi7CMMIxAjFCLkIugisCJYIuwjGCMMIvAjHCKQIyAjJCK8IwQjCCMoIwgjLCMoIygjLCMwIwwjGCKwCzQjOCMQIxgi7AqwCvAjPCMcIywjQCMwIrQLRCKsCugjSCKwIqwLTCM0I1AjVCNYIzwjXCMcI1wjYCMcI1wjUCNgI1AjWCNgI1QjZCNYIzAjQCNoI0AjbCNoI2gjbCNwI2wjdCNwI3QjeCNwI3QjfCN4I3wjgCN4I3wjhCOAI4gjjCMgI5AjlCNYC4AjhCOYI2gJhA9YC5QjnCNYC5witAtYC5wjoCK0C6QjqCOsI6gjSCOsI6QjrCOwI0gjqCKwI7Qi6CLkIxQjtCLkI4AjmCO4I4gjvCPAIyQi8CK8I4wjJCMgI4gjwCOMI6QjsCPEI7AjyCPEI8wj0CPUI7wj2CPAI9Qj0CPcI+Aj5CPoI+Qj4CPsI+Qj8CPoI+Aj9CPsI+gj8CP4I+wj9CP8I/AgACf4I/QgBCf8I/ggACQIJAAkDCQIJ/wgBCQQJAQkFCQQJBAkFCQYJBQkHCQYJzgjFCMQIBgkHCQgJ2QjAAtYICQkKCcACCgkLCcACBwkMCQgJDQnOCM0IsQLIAssCDgkJCcACCAkMCQ8J2QgQCcACDAkRCQ8J0QgSCasCEAkOCcACDwkRCRMJ2QgUCRAJEQkVCRMJEgkWCasCYgNhA9oCEwkVCRcJGAkZCRQJFQkaCRcJFgkbCasCFwkaCRwJHQkeCRgJGgkfCRwJIAkhCSIJIAkjCSQJIwkbCSQJIAkkCSEJIwnTCBsJGwnTCKsCIgkhCSUJGQkQCRQJHgkZCRgJHAkfCSYJHQknCSgJHQkoCR4JHwkpCSYJIgklCSoJKQkrCSYJKgksCS0JKgklCSwJJgkrCS4JLwkwCScJMQkyCTMJMAkoCScJMwkyCTQJNQk2CTcJNgk1CTgJNgk5CTcJNQk6CTgJNwk5CTsJOAk6CTwJOQk9CTsJOgk+CTwJOwk9CT8JPAk+CUAJPQlBCT8JPglCCUAJ0wgNCc0IPwlBCUMJQAlCCUQJCwm/AsACQQlFCUMJQglGCUQJRwnRCK0CRglICUQJSQlHCa0CRAlICUoJCwlLCb8CSglICUwJSwlNCb8CSAlOCUwJ6AhJCa0CTAlOCU8JTQlQCb8C6AhRCUkJTglSCU8JUQlTCVQJUQnoCFMJUwlLA1QJVANWA1AJTwlSCVUJUAlWCVQDUglXCVUJVAlNA1gJVQlXCVkJVQlZCVoJVglbCVQDWAlNA1wJXQlYA14JXQlfCVgDLgMtAzUDLgNgCS8DNQM6A0EDYAk9Ay8DSwNNA1QJVgO/AlAJYQPkCNYCXwlZA1gD");function tc(s,t){if(t===Tu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===hr||t===Io){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===hr)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var No=class extends Jn{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ac(e)}),this.register(function(e){return new lc(e)}),this.register(function(e){return new _c(e)}),this.register(function(e){return new xc(e)}),this.register(function(e){return new yc(e)}),this.register(function(e){return new hc(e)}),this.register(function(e){return new uc(e)}),this.register(function(e){return new fc(e)}),this.register(function(e){return new dc(e)}),this.register(function(e){return new oc(e)}),this.register(function(e){return new pc(e)}),this.register(function(e){return new cc(e)}),this.register(function(e){return new gc(e)}),this.register(function(e){return new mc(e)}),this.register(function(e){return new sc(e)}),this.register(function(e){return new vc(e)}),this.register(function(e){return new Mc(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=bi.extractUrlBase(t);o=bi.resolveURL(c,this.path)}else o=bi.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new ar(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Hu){try{o[Xt.KHR_BINARY_GLTF]=new Sc(t)}catch(u){i&&i(u);return}r=JSON.parse(o[Xt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Cc(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Xt.KHR_MATERIALS_UNLIT:o[u]=new rc;break;case Xt.KHR_DRACO_MESH_COMPRESSION:o[u]=new bc(r,this.dracoLoader);break;case Xt.KHR_TEXTURE_TRANSFORM:o[u]=new Tc;break;case Xt.KHR_MESH_QUANTIZATION:o[u]=new Ac;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function z0(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var Xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sc=class{constructor(t){this.parser=t,this.name=Xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new xt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ge);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Si(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ao(h),c.distance=u;break;case"spot":c=new To(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},rc=class{constructor(){this.name=Xt.KHR_MATERIALS_UNLIT}getMaterialType(){return me}extendParams(t,e,n){let i=[];t.color=new xt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Ge),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Me))}return Promise.all(i)}},oc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},ac=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Tt(a,a)}return Promise.all(r)}},lc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},cc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},hc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new xt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Ge)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Me)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},uc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},fc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new xt().setRGB(a[0],a[1],a[2],Ge),Promise.all(r)}},dc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},pc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new xt().setRGB(a[0],a[1],a[2],Ge),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Me)),Promise.all(r)}},mc=class{constructor(t){this.parser=t,this.name=Xt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},gc=class{constructor(t){this.parser=t,this.name=Xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:en}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},_c=class{constructor(t){this.parser=t,this.name=Xt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},xc=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},yc=class{constructor(t){this.parser=t,this.name=Xt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},vc=class{constructor(t){this.name=Xt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},Mc=class{constructor(t){this.name=Xt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==un.TRIANGLES&&c.mode!==un.TRIANGLE_STRIP&&c.mode!==un.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let y=new Ft,m=new N,p=new _e,M=new N(1,1,1),b=new We(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),b.setMatrixAt(v,y.compose(m,p,M));for(let v in l)if(v==="_COLOR_0"){let O=l[v];b.instanceColor=new zi(O.array,O.itemSize,O.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);ee.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Hu="glTF",ur=12,Bu={JSON:1313821514,BIN:5130562},Sc=class{constructor(t){this.name=Xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,ur),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Hu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ur,r=new DataView(t,ur),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Bu.JSON){let c=new Uint8Array(t,ur+o,a);this.content=n.decode(c)}else if(l===Bu.BIN){let c=ur+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bc=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Ec[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Ec[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=Ps[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let y=d.attributes[g],m=l[g];m!==void 0&&(y.normalized=m)}u(d)},a,c,Ge,f)})})}},Tc=class{constructor(){this.name=Xt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Ac=class{constructor(){this.name=Xt.KHR_MESH_QUANTIZATION}},Oo=class extends yi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,y=g-c,m=-2*d+3*f,p=d-f,M=1-m,b=p-f+u;for(let v=0;v!==a;v++){let O=o[y+v+a],E=o[y+v+l]*h,P=o[g+v+a],L=o[g+v]*h;r[v]=M*O+b*E+m*P+p*L}return r}},G0=new _e,wc=class extends Oo{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return G0.fromArray(r).normalize().toArray(r),r}},un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zu={9728:Be,9729:Xe,9984:Fl,9985:Zs,9986:cs,9987:Cn},Gu={33071:Wn,33648:Qs,10497:Fi},ec={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ec={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},V0={CUBICSPLINE:void 0,LINEAR:Ms,STEP:vs},nc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function H0(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),s.DefaultMaterial}function ji(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Qn(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function W0(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function j0(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function X0(s){let t,e=s.extensions&&s.extensions[Xt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+ic(e.attributes):t=s.indices+":"+ic(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+ic(s.targets[n]);return t}function ic(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Rc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Y0(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var q0=new Ft,Cc=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new z0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new So(this.options.manager):this.textureLoader=new wo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ar(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ji(r,a,i),Qn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Xt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(bi.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=ec[i.type],a=Ps[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new xe(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ec[i.type],c=Ps[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,y,m;if(d&&d!==u){let p=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=e.cache.get(M);b||(y=new c(a,p*d,i.count*d/h),b=new ir(y,d/h),e.cache.add(M,b)),m=new sr(b,l,f%d/h,g)}else a===null?y=new c(i.count*l):y=new c(a,f,i.count*l),m=new xe(y,l,g);if(i.sparse!==void 0){let p=ec.SCALAR,M=Ps[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,O=new M(o[1],b,i.sparse.count*p),E=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new xe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let P=0,L=O.length;P<L;P++){let _=O[P];if(m.setX(_,E[P*l]),l>=2&&m.setY(_,E[P*l+1]),l>=3&&m.setZ(_,E[P*l+2]),l>=4&&m.setW(_,E[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=zu[f.magFilter]||Xe,h.minFilter=zu[f.minFilter]||Cn,h.wrapS=Gu[f.wrapS]||Fi,h.wrapT=Gu[f.wrapT]||Fi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Be&&h.minFilter!==Xe,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(y){let m=new Pe(y);m.needsUpdate=!0,f(m)}),e.load(bi.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Qn(u,o),u.userData.mimeType=o.mimeType||Y0(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Xt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Gi,qe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new or,qe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return be}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[Xt.KHR_MATERIALS_UNLIT]){let u=i[Xt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new xt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ge),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Me)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Se);let h=r.alphaMode||nc.OPAQUE;if(h===nc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===nc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==me&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Tt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==me&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==me){let u=r.emissiveFactor;a.emissive=new xt().setRGB(u[0],u[1],u[2],Ge)}return r.emissiveTexture!==void 0&&o!==me&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Me)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Qn(u,r),e.associations.set(u,{materials:t}),r.extensions&&ji(i,u,r),u})}createUniqueName(t){let e=he.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Vu(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=X0(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Xt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Vu(new pe,c,e),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?H0(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let y=h[d],m=o[d],p,M=c[d];if(m.mode===un.TRIANGLES||m.mode===un.TRIANGLE_STRIP||m.mode===un.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new lo(y,M):new Zt(y,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===un.TRIANGLE_STRIP?p.geometry=tc(p.geometry,Io):m.mode===un.TRIANGLE_FAN&&(p.geometry=tc(p.geometry,hr));else if(m.mode===un.LINES)p=new po(y,M);else if(m.mode===un.LINE_STRIP)p=new ws(y,M);else if(m.mode===un.LINE_LOOP)p=new mo(y,M);else if(m.mode===un.POINTS)p=new Es(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&j0(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Qn(p,r),m.extensions&&ji(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&ji(i,u[0],r),u[0];let f=new de;r.extensions&&ji(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Ae(De.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new _i(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Qn(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ft;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ho(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],y=d.target,m=y.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],y=u[3],m=u[4],p=[];for(let M=0,b=f.length;M<b;M++){let v=f[M],O=d[M],E=g[M],P=y[M],L=m[M];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let _=n._createAnimationTracks(v,O,E,P,L);if(_)for(let x=0;x<_.length;x++)p.push(_[x])}return new Mo(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,q0)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new rr:c.length>1?h=new de:c.length===1?h=c[0]:h=new ee,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Qn(h,r),r.extensions&&ji(n,h,r),r.matrix!==void 0){let u=new Ft;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new de;n.name&&(r.name=i.createUniqueName(n.name)),Qn(r,n),n.extensions&&ji(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof qe||f instanceof Pe)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];Ti[r.path]===Ti.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ti[r.path]){case Ti.weights:c=qn;break;case Ti.rotation:c=Zn;break;case Ti.position:case Ti.scale:c=Kn;break;default:n.itemSize===1?c=qn:c=Kn;break}let h=i.interpolation!==void 0?V0[i.interpolation]:Ms,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ti[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Rc(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Zn?wc:Oo;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Z0(s,t,e){let n=t.attributes,i=new an;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=Rc(Ps[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=Rc(Ps[f.componentType]);l.multiplyScalar(y)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Vu(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Ec[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return Yt.workingColorSpace!==Ge&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Yt.workingColorSpace}" not supported.`),Qn(s,t),Z0(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?W0(s,t.targets,e):s})}var{sin:ko,cos:ju,atan2:Xu,hypot:K0,abs:J0}=Math;function An(s){return 4.29+.44*ko(3*s+.6)+.25*ju(2*s)+.14*ko(5*s)}var ye=(s,t)=>J0(K0(s,t)-An(Xu(s,t))),Ic=(s,t)=>.19-.041*t+.08*ko(s*.8+t*.25),Pc=new _o(Array.from({length:128},(s,t)=>{let e=t*Math.PI/64,n=An(e);return new N(n*ko(e),0,n*ju(e))}),!0);Pc.arcLengthDivisions=2048;var $0=Pc.getLength(),Wu=s=>Pc.getPointAt((s/$0%1+1)%1);function Yu(s,t){let e=Wu(t),n=2.635,i;for(let o=0;o<5;o++){i=Wu(t+n);for(let a of[i,e])a.y=Ic(a.x,a.z);n+=2.635-i.distanceTo(e)}s.position.lerpVectors(e,i,.5),s.position.y+=.012;let r=i.sub(e).normalize();s.rotation.set(0,Xu(-r.z,r.x),Math.asin(r.y),"YZX")}function qu(s,t,e){let n=new de;s.add(n);let i=[],r=[],o=[];for(let[f,d,g,y]of[[-3.3,5.44,-4.5,3.7],[2.6,5.85,-5.4,3.1],[4.3,4.95,-3.6,1.8]]){let m=[],p=[],M=[];for(let v=0;v<166;v++){let O=t()*1.9-.95,E=.13+t()*.5,P=(t()-.5)*1.05,L=t()*1.45,_=.009+.042*t();for(let x=0;x<=16;x++){let w=x/16,D=O+E*(w-.5),k=m.length/3,z=d+.68+.25*Math.sin(D*5)+.15*Math.cos(D*8+P)+P*(1-D*D)+.11*Math.sin(D*12+L*3),J=_*Math.sin(w*Math.PI);for(let Y of[-1,1])m.push(f+D*y,z+Y*J,g+L+.24*Math.sin(D*6)+Y*J*.64),M.push(.72+P,.82+P*.6,1);x&&p.push(k-2,k-1,k,k,k-1,k+1)}}let b=new pe;b.setAttribute("position",new jt(m,3)),b.setAttribute("color",new jt(M,3)),b.setIndex(p),n.add(new Zt(b,new me({vertexColors:!0,side:Se,transparent:!0,opacity:.27,depthWrite:!1})))}for(let f=0;f<11;f++){let d=new de,g,y;do g=t()*12-6,y=t()*12-6;while(ye(g,y)<1.3);for(let m of[-1,1]){let p=new xi(.088,7);p.scale(1,.64,1),p.translate(m*.087,0,0),d.add(new Zt(p,new me({color:[16751388,9887743,16775100][f%3],side:Se})))}s.add(d),r.push({fly:d,x:g,z:y})}let a=new pe,l=new Float32Array(495);a.setAttribute("position",new xe(l,3));let c=new Es(a,new Gi({color:16772523,size:.043,transparent:!0,opacity:.76,depthWrite:!1}));c.frustumCulled=!1,s.add(c);for(let f=0;f<165;f++)i.push([12*t()-6,4*t(),12*t()-6]);let h=new We(new cn(1,0),new me({color:16768932,transparent:!0,opacity:.105,depthWrite:!1}),28);h.frustumCulled=!1,s.add(h);let u=new ee;return(f,d)=>{n.position.set(.39*Math.sin(.26*f),.12*Math.cos(.6*f),.17*Math.cos(f*.3)),r.forEach(({fly:g,x:y,z:m},p)=>{let M=f*1.6+p*9;g.position.set(y+.45*Math.sin(M),e(y,m)+1.18+.21*Math.sin(M*2),m+.38*Math.cos(M)),g.rotation.y=M,g.children.forEach((b,v)=>b.rotation.y=(v?1:-1)*(.75+.64*Math.sin(f*28+p)))}),i.forEach(([g,y,m],p)=>{l[3*p]=g+.78*Math.sin(.8*f+p),l[3*p+1]=y+.44*Math.cos(f+p),l[3*p+2]=m+.44*Math.sin(.6*f+p)}),a.attributes.position.needsUpdate=!0;for(let g=0;g<28;g++){let y=(f*1.75+g/28)%1;(!o[g]||y<o[g].age)&&(o[g]={v:new N(-1.55,.036,0).applyQuaternion(d.quaternion).multiplyScalar(.85).add(d.position)}),o[g].age=y,u.position.copy(o[g].v),u.position.y+=y*.34,u.position.z+=y*.23*Math.sin(g),u.scale.setScalar(.105*Math.sin(Math.PI*y)),u.updateMatrix(),h.setMatrixAt(g,u.matrix)}h.instanceMatrix.needsUpdate=!0}}function Zu(s,t){let e=47,n=()=>(e=e*16807%2147483647)/2147483647,{sin:i,cos:r,hypot:o,abs:a,max:l,min:c,PI:h}=Math,u=tt=>new xt(tt),f=De.smoothstep,d=(tt,it)=>i(tt*1.12+.55*i(it*2)+it*.61)+.58*r(it*1.73-tt*.31)+.22*i(3*tt+it*3),g=(tt,it)=>Ic(tt,it)+f(ye(tt,it),.86,2.1)*(.51-.042*it+.18*i(tt*.88+it)+.15*r(1.3*it)+.07*d(tt,it)+.04*i(5*tt)*r(4*it));function y(tt,it,A=!0){let I=new Zt(tt,it);return I.receiveShadow=!0,I.castShadow=A,s.add(I),I}function m(tt,it){let A=f(l(a(tt),a(it)),6.12,7),I=.052*f(c(a(tt),a(it)),5.96,7)+.009*i(3*tt+2*it)+.005*r(7*tt-it);return[tt*(1-I*A),it*(1-I*A)]}let p=new ln(14,14,240,240).rotateX(-h/2),M=p.attributes.position,b=[];for(let tt=0;tt<M.count;tt++){let it=M.getX(tt),A=M.getZ(tt),I=ye(it,A),U=d(it,A);[it,A]=m(it,A),I=ye(it,A),M.setXYZ(tt,it,g(it,A),A);let R=u(5531698).lerp(u(11695650),f(U,-.4,.1));u(15252601).lerp(u(11170367),.45*(1-f(a(I-.32),.025,.1))).lerp(R,f(I+.05*U+.09*n(),.63+.06*i(it+A),.97)).multiplyScalar(.83+.24*n()+.05*U).toArray(b,tt*3)}p.setAttribute("color",new jt(b,3)),p.computeVertexNormals();let v=()=>new be({vertexColors:!0,flatShading:!0,side:Se}),O=y(p,v()),E=[],P=[],L=[];for(let tt=0;tt<4;tt++)for(let it=0;it<=240;it++){let A=it/240*14-7,I=[A,7,-A,-7][tt],U=[-7,A,7,-A][tt],R=E.length/3;[I,U]=m(I,U),[g(I,U),-.09,-.26,-.62,-.72,-1.02,-1.41,-1.65].forEach((j,K)=>{let nt=K===0?1:1-.004*K-.009*n()-.018*i(I*2+U)*K/7-(K===7?.017:0);if(E.push(I*nt,j+(K?.05*i(2*I+U)+.026*r(4*U-I)+.03*n():0),U*nt),u([7700534,5788466,8541237,6373684,10121296,5521469,3944760,2498349][K]).multiplyScalar(.72+.43*n()).toArray(P,(R+K)*3),it&&K){let $=R+K;L.push($-9,$-8,$,$-9,$,$-1)}})}let _=new pe;_.setAttribute("position",new jt(E,3)),_.setAttribute("color",new jt(P,3)),_.setIndex(L),y(_,v());let x=y(new Le(12.14,.12,12.14),new be({color:3417909}));x.position.y=-1.56;let w=new We(new cn(1,0),new be,16500),D=new ee,k=0;function z(tt,it,A,I,U,R,B){D.position.set(tt,it,A),D.scale.set(I,U,R),D.rotation.set(.3*n(),n()*6,.55*n()-.28),D.updateMatrix(),w.setMatrixAt(k,D.matrix),w.setColorAt(k++,u(B).multiplyScalar(.66+.55*n()))}for(let[tt,it,A]of[[-5.65,-4.8,4.4],[-4.9,-5.4,2.9],[4.85,-5.46,3.15],[-1.36,-1.45,2.8],[-.72,-1.72,1.9],[-5.94,3.55,2.1],[6,4.9,1.6]]){let I=g(tt,it);z(tt,I+.45,it,.11,.65,.11,4796448);for(let U=0;U<870;U++){let R=n(),B=n()*6.283,j=.14*A*(1-R**1.65)*Math.sqrt(n()),K=r(B)*j;z(tt+K+.17*i(R*5+tt)*R+.07*i(R*7),I+.25+A*R,it+i(B)*j,.115,.24,.12,K<-.12&&n()<.47?6848569:n()<.52?1525048:930350)}}for(let tt=0;tt<3200;tt++){let it=n()*13.84-6.92,A=n()*13.84-6.92,I=ye(it,A),U=g(it,A);if(!(c(a(it),a(A))>6.54)){if(I<.94){(I>.48||n()<.15)&&z(it,U+.004,A,.045,.016,.028,12223564);continue}if(d(it,A)<-.32&&n()<.62&&i(it*2.1)*r(A*2.6)>.08){let R=[16730406,16774335,7505151,16762150][Math.floor(a(it+A)*1.25)%4];for(let B=0;B<5;B++)z(it+.044*i(B*1.257),U+.39,A+.044*r(B*1.257),.039,.027,.04,R);z(it,U+.413,A,.033,.024,.033,15706903)}}}for(let tt=0;tt<44;tt++){let it=n()*12.6-6.3,A=n()*12.6-6.3;if(!(ye(it,A)<1.54||d(it,A)>.15))for(let I=0;I<74;I++){let U=n()*6.28,R=n()*.51;z(it+r(U)*R,g(it,A)+.22+.46*(.52-R)+n()*.16,A+i(U)*R,.144,.18,.15,n()<.35?9808702:4285227)}}for(let tt=0;tt<240;tt++){let it=n()*12.4-6.2,A=6.82+n()*.1,I=[it,A,-it,-A][tt%4],U=[-A,it,A,-it][tt%4],R=.07+n()*.23;z(I,-.4-n()*.94,U,R,.68*R,R,6705481)}w.count=k,w.castShadow=w.receiveShadow=!0,s.add(w);let J={value:0},Y={value:new Tt},at=qu(s,n,g);function G(tt){tt.uniforms.skyTime=J,tt.vertexShader=`uniform float skyTime;
`+tt.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vec2 groundXZ=position.xz;
 #ifdef USE_INSTANCING
 groundXZ=instanceMatrix[3].xz;
 #endif
 float cover=sin(groundXZ.x*.63+skyTime*.32+sin(groundXZ.y*.72))+.53*cos(groundXZ.y*.97-skyTime*.27);
 vColor.rgb*=mix(.63,1.06,smoothstep(-1.25,.42,cover));`)}O.material.onBeforeCompile=G,w.material.onBeforeCompile=G;function ot(tt){let it=[],A=[],I=[];function U(nt,$,ft,F){let Wt=it.length/3;it.push(nt-ft,$,0,nt+ft,$,0),I.push(F,F,F,F,F,F),Wt&&A.push(Wt-2,Wt-1,Wt,Wt,Wt-1,Wt+1)}if(U(0,0,tt?.022:.068,.19),U(.02,.45,tt?.018:.045,.61),tt?(U(.04,.63,.014,.8),U(.05,.7,.058,.86),U(.075,.87,.05,1),U(.11,1,.003,1.22)):U(.19,1,.002,1.15),tt){let nt=function($,ft,F,Wt,Pt,kt){let At=it.length/3;it.push($-Pt,ft,0,$+Pt,ft,0,$+F,ft+Wt,.035),A.push(At,At+1,At+2);for(let Jt=0;Jt<9;Jt++)I.push(kt)};for(let $ of[-1,1]){nt(.02,.23,$*.19,.23,.026,.56);for(let ft=0;ft<3;ft++)nt(.05,.67+ft*.064,.097*$,.102,.035,1.08);nt(.082,.86,.08*$,.22,.01,1.25)}}let R=new pe;R.setAttribute("position",new jt(it,3)),R.setAttribute("color",new jt(I,3)),R.setIndex(A),R.computeVertexNormals();let B=new yo({vertexColors:!0,side:Se});B.onBeforeCompile=nt=>{G(nt),nt.uniforms.breeze=J,nt.uniforms.rider=Y,nt.vertexShader=`uniform float breeze;uniform vec2 rider;
`+nt.vertexShader.replace("#include <project_vertex>",`
 vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
 vec2 patchXZ=instanceMatrix[3].xz;
 float gust=sin(patchXZ.x*1.9+patchXZ.y*.85-breeze*2.)+.4*sin(patchXZ.y*3.1+patchXZ.x*3.4-breeze*3.1);
 gust+=.19*sin(dot(patchXZ,vec2(7.,5.))+5.*breeze)+.58*sin(.72*patchXZ.x-breeze*1.12);
 vec2 delta=patchXZ-rider;
 mvPosition.xz+=delta*.29*(1.-smoothstep(.3,1.65,length(delta)))*position.y;
 vColor.rgb*=1.+.22*gust*position.y;
 mvPosition.xz+=vec2(.105,.043)*position.y*position.y*(.55+gust);
 mvPosition=modelViewMatrix*mvPosition;
 gl_Position=projectionMatrix*mvPosition;`)};let j=new We(R,B,58e3),K=0;for(let nt=0;nt<58e3;nt++){let $=n()*13.78-6.89,ft=n()*13.78-6.89,F=ye($,ft),Wt=d($,ft);if(c(a($),a(ft))>6.54||F<.84+n()*.16||Wt>-.16!==tt)continue;let Pt=(tt?.57+.1*Wt:.23)+n()*.19;D.position.set($,g($,ft)-.022,ft),D.scale.set(.75+n()*.45,Pt,1),D.rotation.set(0,n()*h,.27*n()-.13),D.updateMatrix(),j.setMatrixAt(K,D.matrix),j.setColorAt(K++,u(tt?15239444:4354863).lerp(u(tt?16768854:12242245),n()*.7+.14+.13*i(3*$+ft)))}j.count=K,j.receiveShadow=!0,s.add(j)}ot(!0),ot(!1),t.position.set(-10,7,-4),t.color.set(16769709),t.intensity=3.05;let ut=s.children.find(tt=>tt.isHemisphereLight);ut.color.set(13886975),ut.groundColor.set(15904137),ut.intensity=1.48;let vt=new Si(16773050,1.25);return vt.position.set(2,4,-8),s.add(vt),{height:g,groundMesh:O,weather:(tt,it)=>{J.value+=tt,Y.value.set(it.position.x,it.position.z),at(J.value,it)}}}var{sin:Nt,cos:Qt,PI:Ln,hypot:Lc,abs:fr}=Math,nn=Ln*2,dr=(...s)=>new N(...s);function Ku(s,t,e,n){let i=s===1,r=s===2,o=s===3,a=s===4,l=s===5,c={},h=new ee,u=dr(0,1,0),f=[],d=A=>A[Math.floor(n()*A.length)],g=6698014,y=2240581,m=11874342,p=16773326,M=16186367,b=16760664;function v(A,I,U,R,B,j,K,nt=j,$=0){h.position.set(U,R,B),h.scale.set(j,K,nt),typeof $=="number"?h.rotation.set(0,$,0):h.quaternion.copy($),h.updateMatrix(),(c[A]??=[]).push([I,h.matrix.clone()])}let O=A=>(...I)=>v(A,...I),E=O("rock"),P=O("orb"),L=O("box"),_=O("pole"),x=O("glow"),w=O("bulb"),D=O("cone");function k(A,I,U,R,B="pole"){let j=dr(...I),K=dr(...U),nt=K.clone().sub(j);v(B,A,...j.lerp(K,.5).toArray(),R,nt.length(),R,new _e().setFromUnitVectors(u,nt.normalize()))}let z=A=>new _e().setFromAxisAngle(dr(1,0,0),A);function J(A,I,U,R,B){let j={value:0},K=new Zt(new xi(1,96),new ze({clipping:!0,uniforms:{clock:j,deep:{value:new xt(a?8504036:l?1069206:r?27287:2131576)},shallow:{value:new xt(a?15006463:l?6796510:r?4843998:8114096)}},vertexShader:`#include <clipping_planes_pars_vertex>
  varying vec2 uv0;void main(){uv0=position.xy;vec4 mvPosition=modelViewMatrix*vec4(position,1.);
  #include <clipping_planes_vertex>
  gl_Position=projectionMatrix*mvPosition;}`,fragmentShader:`#include <clipping_planes_pars_fragment>
  varying vec2 uv0;uniform vec3 shallow,deep;uniform float clock;
  void main(){
  #include <clipping_planes_fragment>
  vec2 p=uv0;float wave=sin(p.y*88.+clock*2.+sin(23.*p.x+clock))+sin(p.y*116.-p.x*19.-clock);
  float edge=length(p)+wave*.014;
  vec3 col=mix(deep,shallow,smoothstep(.2,1.,edge)+.08*wave);
  col+=vec3(.59,.71,.86)*smoothstep(1.6,1.98,wave)+.31*smoothstep(.92,.96,edge);
  gl_FragColor=vec4(col,1.);}`}));K.rotation.x=-Ln/2,K.scale.set(R,B,1),K.position.set(A,I,U),t.add(K),f.push(nt=>j.value=a?0:nt)}function Y(A,I,U){let R=e(A,I),B=o?5518115:5649464,j=[A+.12,R+U*.54,I];k(B,[A,R-.12,I],j,.058*U);let K=i?[15161735,16751033,16764890,16772587]:d([[9316119,13514775,16737061,16750376],[13130763,15701011,16760087,16768596]]);for(let nt=0;nt<8;nt++){let $=nt*2.4,ft=(.2+n()*.14)*U,F=[A+ft*Nt($),R+U*(.72+nt*.042),I+ft*Qt($)];k(B,j,F,.026*U);for(let Wt=0;Wt<38;Wt++){let Pt=n(),kt=n()*nn,At=U*(.045+n()*.076);E(K[Math.min(3,Math.floor(Pt*2.6+n()*1.4))],F[0]+.37*U*(n()-.5),F[1]+(Pt-.5)*U*.2,F[2]+.18*U*Nt(kt)*n(),At*1.42,At*.91,At*1.3,kt)}}}function at(A,I,U){let R=e(A,I);_(g,A,R+.25*U,I,.046*U,.58*U);for(let B=0;B<6;B++){let j=U*(.285-.036*B),K=R+U*(.28+.127*B);D(l?1652585:1330770,A,K,I,j,.39*U);for(let nt=0;nt<10;nt++){let $=nt*.628+B*1.2,ft=j*(.65+.32*n());E(d(a?[14215934,16777215,15924218]:[1587291,1660010,2314374]),A+ft*.6*Nt($),K-.048*U,I+ft*.6*Qt($),.32*j,.21*j,.61*j,$)}a&&D(M,A,K+.056*U,I,j*.91,.35*U)}}function G(A,I,U,R){let B=a?7553836:9454883;L(5915965,A,U-.27*R,I,2.12*R,.74*R,1.64*R);for(let K=0;K<10;K++){L(K%2?B:11363640,A,U+R*(K+.5)*.123,I,2.03*R,.119*R,1.53*R);for(let nt of[-1,1])P(15050596,A+nt*.94*R,U+R*(K+.5)*.123,I+.77*R,.055*R,.055*R,.042*R)}for(let K=0;K<9;K++)L(B,A,U+(1.24+K*.09)*R,I,R*(1.96-K*.21),.093*R,1.53*R);for(let K of[-1,1]){let nt=new _e().setFromAxisAngle(dr(0,0,1),-K*.7);L(y,A+K*.62*R,U+1.59*R,I,1.69*R,.15*R,2*R,nt);for(let $=0;$<17;$++)L(a?M:d([6498850,8927274,11882030]),A+K*.62*R,U+1.69*R,I+R*($-8)*.121,1.69*R,.109*R,.116*R,nt)}L(g,A-.42*R,U+.5*R,I+.788*R,.53*R,1.01*R,.09*R),w(b,A-.27*R,U+.47*R,I+.85*R,.042*R,.042*R);for(let[K,nt,$]of[[.43,.67,.56],[0,1.5,.32]]){L(g,A+K*R,U+nt*R,I+.78*R,($+.1)*R,($+.1)*R,.07*R);for(let ft of[-1,1])for(let F of[-1,1])x(b,A+(K+ft*$*.25)*R,U+(nt+F*$*.25)*R,I+.83*R,$*.43*R,$*.43*R,.028*R)}L(6631979,A+.59*R,U+1.96*R,I-.29*R,.31*R,.96*R,.32*R),L(a?M:y,A+.59*R,U+2.44*R,I-.29*R,.4*R,.12*R,.42*R);for(let K=0;K<4;K++)L(8541759,A-.41*R,U-.06*R*K,I+(.93+.17*K)*R,.76*R,.13*R,.21*R);let j=new We(new cn(1,1),new me({color:16772577,transparent:!0,opacity:.14,depthWrite:!1}),12);j.frustumCulled=!1,t.add(j),f.push(K=>{for(let nt=0;nt<12;nt++){let $=(K*.36+nt/12)%1;h.position.set(A+(.59+.6*$*$+.12*Nt($*8+K))*R,U+(2.5+$*1.72)*R,I-.29*R),h.scale.setScalar(R*(.09+.16*Nt($*Ln))*(1-$**5)),h.updateMatrix(),j.setMatrixAt(nt,h.matrix)}j.instanceMatrix.needsUpdate=!0})}let ot=[[-5.68,-5.18,3.48],[-4.39,-5.91,2.61],[5.21,-5.45,3.09],[6,-4.2,2.32],[-5.7,4.91,1.65],[5.79,5.39,1.57]];if(i){for(let[A,I,U]of[...ot,[-1.48,-1.31,2.68],[.83,-1.83,1.69]])Y(A,I,U);J(.07,.73,.47,1.63,.76);for(let A=-10;A<=10;A++){let I=.47+A*.128,U=1.25-.0034*A*A;L(12208683,.07,U,I,.81,.085,.121);for(let R of[-1,1]){let B=.07+.382*R;A%2===0&&(_(m,B,U+.178,I,.032,.45),w(b,B,U+.422,I,.041,.054)),L(m,B,U+.34,I,.055,.058,.144,z(A*.052))}}for(let A=0;A<56;A++){let I=n()*nn,U=.41+.48*n(),R=.07+1.63*Nt(I)*U,B=.47+.76*Qt(I)*U;fr(R-.07)<.5||(P(4621390,R,.749,B,.115,.014,.084,I),A%3===0&&P(16753603,R,.79,B,.056,.048))}for(let A=0;A<110;A++){let I=A*nn/110;E(7569523,.07+1.61*Nt(I),.77,.47+.76*Qt(I),.128,.063+n()*.08,.11)}}if(r){let R=function(B,j,K,nt){let $=new Zt(B,new be({color:j,side:Se}));return $.position.set(K,nt,0),U.add($),$};J(0,.78,0,2.38,2.23);let A=-.87,I=-.51;for(let B=0;B<74;B++){let j=B*2.4,K=.96*n();E(d([3426647,7240057,5396578]),A+Nt(j)*K,.87,I+Qt(j)*K,.29,.29+n()*.25,.29)}for(let B=0;B<8;B++){let j=.59-B*.036,K=1.39+B*.348;_(B%4<2?p:m,A,K,I,j,.359),B%2&&L(y,A,K,I+j,.124,.21,.04)}L(g,A,1.62,I+.6,.29,.55,.065);for(let B=0;B<2;B++)_(y,A,4.01+B*.73,I,.57,.088);for(let B=0;B<24;B++){let j=B*nn/24;_(y,A+.535*Nt(j),4.16,I+.535*Qt(j),.014,.28),k(y,[A+.535*Nt(j),4.29,I+.535*Qt(j)],[A+.535*Nt(j+nn/24),4.29,I+.535*Qt(j+nn/24)],.017),B%3===0&&_(y,A+.32*Nt(j),4.37,I+.32*Qt(j),.022,.72)}w(16770971,A,4.37,I,.295,.34),D(m,A,5.01,I,.55,.49),_(y,A,5.35,I,.025,.33);let U=new de;t.add(U),R(new Pn(1,20,10),10044723,0,0).scale.set(.53,.14,.18),R(new Tn(.015,.019,1.28),g,0,.64);for(let B of[-1,1]){let j=new pe;j.setAttribute("position",new jt([B*.032,.2,0,B*.45,.25,0,B*.032,B===1?1.21:1,.01],3)),j.computeVertexNormals(),R(j,B===1?M:16748855,0,0)}f.push(B=>{U.position.set(.98+.22*Nt(.57*B),.858+.026*Nt(2*B),.67+.16*Qt(B*.57)),U.rotation.set(.07*Nt(2*B),-.36+.14*Nt(B*.57),.045*Nt(B*2.4))});for(let[B,j,K]of ot){let nt=e(B,j);P(15977603,B,nt+.016,j,.61,.225,.62);for(let $=0;$<21;$++){let ft=nn*$/21;E($%3?5661552:8751236,B+.55*Nt(ft),nt+.048,j+.55*Qt(ft),.162,.085+.18*n(),.157)}k(9720619,[B,nt+.06,j],[B+.22,nt+K*.83,j],.097);for(let $=0;$<12;$++){let ft=$*2.4,F=.64+n()*.51;for(let Wt=0;Wt<8;Wt++){let Pt=Wt/8;E($%2?1995077:6790456,B+.22+Pt*F*Nt(ft),nt+K*.83+.26*Nt(Ln*Pt)-Pt*Pt*.39,j+Pt*F*Qt(ft),.14*(1-Pt*.68),.061,.21,ft)}}}}if(o||a||l){for(let[A,I,U]of ot)if(!(a&&I<0&&A>0))for(let R=0;R<4;R++){let B=A+.69*Nt(R*1.6),j=I+.67*Qt(R*1.6);ye(B,j)>1.38&&(o?Y:at)(B,j,U*(R?.51+n()*.31:1.2))}}if(o||a){G(-.85,-.91,1.07,1.02),a&&G(5.21,-5.45,e(5.21,-5.45)+.13,.84);for(let[A,I,U]of[[1.58,-1.26,2.94],[-2.17,.36,1.75],[1.98,.07,1.6]])(a?at:Y)(A,I,U);for(let A=0;A<21;A++){let I=1.9+A*.073,U=An(I)+1.06,R=U*Nt(I),B=U*Qt(I),j=e(R,B);if(L(g,R,j+.25,B,.091,.59,.091),A){let K=I-.073,nt=An(K)+1.06,$=nt*Nt(K),ft=nt*Qt(K);for(let F of[.22,.46])k(12223828,[R,j+F,B],[$,e($,ft)+F,ft],.035)}}if(a){let U=e(.95,1.06);P(M,.95,U+.34,1.06,.39,.41),P(M,.95,U+.88,1.06,.285,.29),_(m,.95,U+.65,1.06,.306,.109),L(m,.95-.16,U+.49,1.06+.31,.106,.34,.086),_(y,.95,U+1.15,1.06,.37,.049),_(y,.95,U+1.29,1.06,.245,.29);for(let R of[-1,1])P(y,.95+R*.1,U+.94,1.06+.253,.036,.036),k(g,[.95,U+.43,1.06],[.95+.62*R,U+.77,1.06],.032);k(16347915,[.95,U+.84,1.06+.23],[.95,U+.84,1.06+.51],.058)}else for(let A=0;A<21;A++){let I=n()*2.22-.89,U=.31+n()*.99,R=e(I,U),B=.102+n()*.13;for(let j=0;j<7;j++)E(15227657,I+B*.5*Nt(j*.9),R+B*.68,U+B*.5*Qt(j*.9),.61*B,.83*B,.61*B);_(5334052,I,R+B*1.54,U,.024,.14)}}if(l){J(.54,.78,.59,1.35,.93);let A=-1.14,I=-1.08;_(5531527,A,1.54,I,1.03,1.37);for(let U=0;U<20;U++){let R=U*Ln/10;x(U%3?b:9692671,A+1.027*Nt(R),1.78,I+1.027*Qt(R),.159,.31,.036,R)}_(y,A,2.27,I,1.17,.15),P(10788565,A,2.29,I,1.04,.98);for(let U=0;U<16;U++){let R=U*Ln/8;for(let B=0;B<8;B++){let j=K=>[A+1.06*Nt(R)*Qt(K),2.3+Nt(K),I+1.06*Qt(R)*Qt(K)];k(5396097,j(B*.19),j((B+1)*.19),.014)}}k(y,[A,2.57,I],[A+.95,3.97,I+.7],.21),k(b,[A+.89,3.86,I+.65],[A+.99,4.04,I+.74],.249),w(16772266,2.13,5.67,-4.25,.839,.839);for(let U=0;U<400;U++){let R=n()*15-7.5,B=3.3+n()*3.85,j=.006+.022*n()**3;w(U%3?16382975:16696954,R,B,-6.4+n()*1.42,j,j),U%17===0&&(x(M,R,B,-5.47,.012,.155,.009),x(M,R,B,-5.47,.111,.012,.009))}for(let U=0;U<3;U++){let R=new ln(1,1,84,1),B=R.attributes.position,j=[];for(let nt=0;nt<170;nt++){let $=nt%85/84;j.push(1,1,1,(nt<85?.015:.43)*Nt(Ln*$)*(.67+.32*Nt($*125+U)))}R.setAttribute("color",new jt(j,4));let K=new Zt(R,new me({color:[2555849,6468095,11176959][U],transparent:!0,vertexColors:!0,opacity:1,depthWrite:!1,side:Se}));K.frustumCulled=!1,t.add(K),f.push(nt=>{for(let $=0;$<B.count;$++){let ft=$%85/84;B.setXYZ($,13*ft-6.5,5.1+U*.26+.58*Nt(8*ft+nt*.31+U*.38)+.29*Qt(ft*16-nt*.33)+($<85?(1.3+.45*Qt(35*ft+nt))*Nt(Ln*ft):0),-5.75+.45*Nt(ft*6))}B.needsUpdate=!0})}}if(l){_(2307668,-1.14,.94,-1.08,1.16,.73);for(let A=0;A<22;A++){let I=A*nn/22,U=-1.14+1.106*Nt(I),R=-1.08+1.106*Qt(I);_(b,U,2.42,R,.016,.28),k(p,[U,2.57,R],[-1.14+1.106*Nt(I+nn/22),2.57,-1.08+1.106*Qt(I+nn/22)],.012)}for(let A=0;A<40;A++){let I=A*nn/40;E(4020628,.54+1.34*Nt(I),.82,.59+.95*Qt(I),.135,n()*.14+.05,.125)}}if(o||a)for(let A=0;A<5;A++){let I=3.59+A*.29,U=An(I)+1.09,R=U*Nt(I),B=U*Qt(I),j=e(R,B);_(y,R,j+.59,B,.042,1.21),x(b,R,j+1.23,B,.153,.251,.152),D(y,R,j+1.424,B,.18,.19),a&&D(M,R,j+1.473,B,.142,.15)}if(i||o)for(let A=0;A<185;A++){let I=n()*nn,U=An(I)+.8+n()*.71,R=U*Nt(I),B=U*Qt(I);if(fr(R)>6.38||fr(B)>6.38)continue;let j=e(R,B);if(i)for(let K=0;K<8;K++)E(d([5340982,7510594,9813854]),R+.112*Nt(K),j+.106,B+.112*Qt(K),.095,.081+n()*.136,.109);else _(15385489,R,j+.078,B,.023,.17),P(13321767,R,j+.172,B,.093,.062),w(16773320,R+.031,j+.225,B,.018,.012)}for(let A=0;A<12500;A++){let I=n()*13.5-6.75,U=n()*13.5-6.75,R=ye(I,U),B=Lc(I,U);if(R<.81||r&&B<2.55||i&&Lc((I-.07)/1.78,(U-.47)/.89)<1||l&&Lc((I-.54)/1.46,(U-.59)/1.09)<1||Math.min(fr(I),fr(U))>6.51)continue;let j=e(I,U),K=Nt(I*2+Nt(U*2))+Qt(U*3),nt=n()*6.28;if(r&&B>An(Math.atan2(I,U))+1.38){A%5===0&&E(16056301,I,j+.019,U,.078,.014,.023,nt);continue}if(a){A%13===0&&E(16382975,I,j-.04,U,.26,.083+n()*.06,.214);continue}if(o)E(d([11483417,9973786,16757558,13593122]),I,j+.035,U,.075,.03,.042,nt),A%8===0&&K>0&&E(9850910,I,j+.09,U,.119,.119,.146);else{let $=.105+n()*.18;if(r&&K<.43)continue;if(D(d(r?[8165176,11777108]:l?[2704521,3302787,6703774]:[4683058,8170045,9942592]),I,j+$*.39,U,.062,$,.037,nt),K>.43&&A%3===0){let ft=l?7518974:r?p:K>1.2?16737429:16773831;for(let F=0;F<4;F++)E(ft,I+.039*Nt(F*Ln/2),j+$,U+.039*Qt(F*Ln/2),.044,.032,.045);w(b,I,j+$+.03,U,.021,.019)}}}for(let A=0;A<1250;A++){let I=n()*nn,U=An(I)+(n()>.5?-1:1)*(.58+n()*.31),R=U*Nt(I),B=U*Qt(I);E(a?14609916:10056266,R,e(R,B)+.007,B,.047,.012,.021,I)}let ut={rock:new cn(1,0),orb:new Pn(1,16,10),bulb:new Pn(1,10,8),glow:new Le,box:new Le,pole:new Tn(1,1,1,16),cone:new Rs(1,1,7)};for(let[A,I]of Object.entries(c)){let U=A==="bulb"||A==="glow",R=new We(ut[A],U?new me:new be,I.length);I.forEach(([B,j],K)=>{R.setMatrixAt(K,j),R.setColorAt(K,new xt(B))}),R.castShadow=R.receiveShadow=!U,t.add(R)}let vt=a?680:r?63:218,tt=new We(new cn(1,0),new me({color:[0,16762584,16776166,16748832,15398655,16772471][s]}),vt);tt.frustumCulled=!1,t.add(tt);let it=Array.from({length:vt},()=>[n()*12.4-6.2,n()*6.2,n()*12.4-6.2]);return A=>{for(let I of f)I(A);it.forEach(([I,U,R],B)=>{let j=(U-A*[0,.83,.09,1.17,1.36,0][s]%6.2+6.2)%6.2;h.position.set(I+.58*Nt(A+B),l?.61+.35*Nt(A*1.37+B)+U*.36:j+.26,R+.55*Qt(.67*A+B)),h.rotation.set(A+B,A*1.7,B);let K=[0,.067,.019,.085,.029,.024+.021*Nt(A*2+B)][s];h.scale.set(K,K*(a||l?1:.39),K*.82),h.updateMatrix(),tt.setMatrixAt(B,h.matrix)}),tt.instanceMatrix.needsUpdate=!0}}function Ju(s,t){let e=s.geometry.clone(),n=new Tt,i=new WeakMap,r=e.attributes.position,o=e.attributes.color,a=new Float32Array(r.count);function l(h){if(i.has(h))return i.get(h);let u=new Qe(new N(1,0,0),100);return h.traverse(f=>{f.material&&(f.material.clippingPlanes=[u],f.material.clipShadows=!0,f.material.needsUpdate=!0)}),i.set(h,u),u}let c;return(h,u,f,d)=>{c&&d>=1&&(c!==t?c.removeFromParent():t.visible=!1,c=null,s.geometry=f.geometry);let g=f.isSummer?t:f.extra,y=l(g);if(d>=1){y.constant=100;return}if(!c){c=u.isSummer?t:u.extra,c!==t&&s.parent.add(c),c.visible=!0;let O=h?.matrixWorld.elements;n.set(O?O[0]:1,O?O[2]:0).normalize();for(let E=0;E<r.count;E++)a[E]=r.getX(E)*n.x+r.getZ(E)*n.y}let m=l(c),M=(7*(Math.abs(n.x)+Math.abs(n.y))+.45)*(1-2*d);y.normal.set(n.x,0,n.y),y.constant=-M,m.normal.copy(y.normal).negate(),m.constant=M,s.geometry=e;let b=u.geometry.attributes,v=f.geometry.attributes;for(let O=0;O<r.count;O++){let E=De.smoothstep(a[O]-M,-.78,.78),P=O*3;r.array[P+1]=b.position.array[P+1]*(1-E)+v.position.array[P+1]*E;for(let L=P;L<P+3;L++)o.array[L]=b.color.array[L]*(1-E)+v.color.array[L]*E,e.attributes.normal.array[L]=b.normal.array[L]*(1-E)+v.normal.array[L]*E}e.attributes.normal.needsUpdate=r.needsUpdate=o.needsUpdate=!0}}var{sin:fn,cos:wn,PI:ti,hypot:Q0}=Math;function $u(s,t,e){let n={},i=new ee,r=(..._)=>new N(..._);function o(_,x,w,D,k,z,J,Y,at=0){i.position.set(w,D,k),i.scale.set(z,J,Y),i.rotation.set(0,at,0),typeof at!="number"&&i.quaternion.copy(at),i.updateMatrix(),(n[_]??=[]).push([x,i.matrix.clone()])}let a=(..._)=>o("box",..._),l=(..._)=>o("orb",..._),c=(..._)=>o("lit",..._);function h(_,x,w,D){let k=r(..._),z=r(...x),J=k.clone().lerp(z,.5);a(D,...J.toArray(),w,k.distanceTo(z),w,new _e().setFromUnitVectors(r(0,1,0),z.sub(k).normalize()))}let u=16759897,f=16772031,d=1651787;for(let[_,x,w,D]of[[1.7,-5.96,2.85,.43],[2.91,-5.79,4.95,.57],[4.14,-5.96,3.46,.46],[4.98,-5,2.33,.4],[3.85,-4.93,1.92,.41]]){let k=t(_,x)-.15;o("tower",2641524,_,k+w/2,x,D,w,D*.83);for(let z=0;z<32;z++){let J=z*ti/16;for(let Y=0;Y<w-.17;Y+=.149)e()<.48||c(e()<.28?u:9754618,_+fn(J)*D,k+Y+.1,x+wn(J)*D*.83,.062,.044,.018,J)}for(let z=0;z<w;z+=.296)o("tower",9678270,_,k+z,x,D*1.025,.023,D*.85);for(let z=0;z<3;z++)o("ring",z===2?f:16755541,_,k+w-.14+z*.077,x,D*1.035,.04,D*.86);o("tower",d,_,k+w+.04,x,D*.83,.11,D*.69)}for(let _=0;_<42;_++){let x=e()*12-6,w=-6.49+e()*.66;if(x<-2||ye(x,w)<1)continue;let D=.55+e()*1.28,k=t(x,w);a(3425639,x,k+D*.36,w,.44,D,.31);for(let z=0;z<D*.78;z+=.21)c(z>.7?16166248:10342904,x,k+z,w+.16,.34,.034,.012)}for(let _=0;_<3800;_++){let x=e()*12.98-6.49,w=e()*12.98-6.49;if(ye(x,w)<1.13||Q0(x,w)<3||w<-4.45&&x>1||w<-5&&x<-4.65&&x>-5.9)continue;let D=t(x,w),k=(.11+e()**3*.71)*(w>3?.68:1);o("leaf",[1658701,3176029,5015909,7835208,12412210][Math.floor(e()*4.23)],x,D+k*.38,w,k*.49,k*.69,k*.49)}let g=-5.27,y=-5.21,m=t(g,y);o("tower",7626838,g,m-.22,y,.75,.57,.75);for(let _=0;_<2;_++){let x=m+.05+_*.56,w=.9-_*.18;for(let D=0;D<8;D++){let k=D*ti/4;a(12335138,g+fn(k)*w*.54,x+.25,y+wn(k)*w*.54,.065,.57,.065);for(let z=0;z<7;z++){let J=k+z*ti/28;c(u,g+fn(J)*w*.89,x+.53+.09*wn(8*J),y+wn(J)*w*.89,.1,.034,.05,J)}}o("roof",d,g,x+.69,y,w,.48,w),o("ring",16748589,g,x+.27,y,.27,.35,.27)}let p=(_,x)=>r(g+.54+4.5*_,m+.56-2.27*_-.36*fn(ti*_),-5.15+x*.21),M=[];for(let _ of[-1,1])for(let x=0;x<32;x++)h(p(x/32,_).toArray(),p((x+1)/32,_).toArray(),.019,d);for(let _ of[0,.54,1]){let x=p(_,0);h([x.x,t(x.x,x.z)-.1,x.z],x.toArray(),.064,d),a(d,x.x,x.y,x.z,.085,.07,.62)}for(let _=0;_<8;_++){let x=new de;s.add(x),M.push(x);for(let[w,D,k,z,J]of[[-.15,.02,.31,.021,d],[-.31,.16,.13,.23,_%2?16729375:16759586],[-.2,.22,.034,.27,f]]){let Y=new Zt(new Le(D,k,z),new be({color:J}));Y.position.y=w,x.add(Y)}}let b={value:0},v=new Zt(new xi(1,100),new ze({clipping:!0,uniforms:{clock:b},vertexShader:`#include <clipping_planes_pars_vertex>
varying vec2 p;void main(){p=position.xy;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`
 #include <clipping_planes_pars_fragment>
 uniform float clock; varying vec2 p;
 void main(){
 #include <clipping_planes_fragment>
 float a=sin(101.*p.y+clock*2.+sin(15.*p.x+clock)*1.8)+sin(63.*p.y-22.*p.x-clock);
 float bands=pow(max(0.,sin(p.x*14.+a*.3)),8.);
 vec3 water=mix(vec3(.009,.12,.22),vec3(.045,.48,.55),.38+.35*length(p)+a*.09);
 water+=smoothstep(1.28,1.99,a)*vec3(.23,.39,.51)+bands*vec3(.63,.27,.07)*smoothstep(.4,1.95,a);
 gl_FragColor=vec4(water,1.);
 }`}));v.rotation.x=-ti/2,v.scale.set(2.56,2.28,1),v.position.set(.16,.81,.16),s.add(v),l(5470570,-.32,.79,-.61,1.66,.19,.75),l(1921905,-.35,1.09,-.58,1.33,.32,.52);for(let _=0;_<3;_++)l(_===2?16120831:11983597,-.4+_*.08,1.26+_*.082,-.58,1.46-_*.13,.115+_*.11,.55-_*.061);for(let _=0;_<38;_++){let x=_*ti/19;c(f,-.35+1.29*wn(x),1.13,-.58+.515*fn(x),.034,.134,.03)}for(let _=0;_<12;_++)l(16056319,-.65-_*.026,1.65+_*.046,-.58,.31*(1-_/12),.084,.074);for(let _=0;_<26;_++){let x=-1-_*.073;a(11699545,x,.99,-.51,.081,.077,.25),_%4===0&&a(d,x,.762,-.51,.05,.44,.14)}for(let _=0;_<260;_++){let x=_*ti/130,w=.96+.065*e();o("leaf",6583416,.16+2.56*w*fn(x),.828,.16+2.28*w*wn(x),.1,.04+e()*.09,.098)}for(let _=0;_<2;_++)for(let x=0;x<5;x++){let w=5.13+_*.94,D=2.58+x*.9,k=t(w,D);if(!(ye(w,D)<.88)){a(14268305,w,k+.19,D,.86,.82,.78);for(let z of[-1,1])a(d,w,k+.73,D+z*.246,1.03,.09,.59,new _e().setFromAxisAngle(r(1,0,0),z*.51)),c(u,w,k+.563,D+z*.515,1,.033,.034);for(let z=-1;z<=1;z++)c(16751927,w+z*.24,k+.31,D+.395,.14,.27,.026);a(d,w,k+.89,D,1.12,.064,.07)}}for(let _=0;_<96;_++){let x=_*ti/48,w=6.37*fn(x),D=6.37*wn(x);if(ye(w,D)<.94||D<-3)continue;let k=t(w,D);a(d,w,k+.23,D,.028,.55,.028),c(u,w,k+.53,D,.083,.135,.083)}let O=t(5.58,6.02);for(let _ of[4.79,6.37])a(8727835,_,O+.72,6.24,.107,1.68,.11),a(7693909,_,O+.08,6.24,.21,.42,.21),c(16730400,_,O+.91,6.39,.152,.21,.144);a(6497303,5.58,O+1.35,6.24,1.95,.44,.19);for(let _ of[-1,1])a(d,5.58,O+1.68,6.24+.175*_,2.14,.092,.46,new _e().setFromAxisAngle(r(1,0,0),_*.51));if(c(u,5.58,O+1.545,6.59,2.12,.037,.04),typeof document.createElement("canvas").getContext=="function"){let _=document.createElement("canvas");_.width=512,_.height=160;let x=_.getContext("2d");x.fillStyle="#231e24",x.fillRect(0,0,512,160),x.strokeStyle="#f5c16f",x.lineWidth=6,x.strokeRect(6,6,500,148),x.fillStyle="#ffde8c",x.font='bold 122px "Microsoft YaHei",serif',x.textAlign="center",x.fillText("\u56DE\u9F99\u7A9D",256,122);let w=new go(_);w.colorSpace=Me;let D=new Zt(new ln(1.33,.416),new me({map:w}));D.position.set(5.58,O+1.34,6.35),s.add(D)}for(let _=0;_<102;_++){let x=-1.18+_*.022,w=.16+2.43*fn(x),D=.16+2.16*wn(x);a(_%3?11235401:11631954,w,.929,D,.049,.066,.26,x),_%5===0&&(a(6307378,w,.934,D,.038,.452,.038),c(u,w,1.172,D,.055,.047,.055))}for(let _=0;_<36;_++){let x=_/35,w=-5.35+.55*fn(x*6),D=-4.77+3.63*x,k=t(w,D);a(12563361,w,k+.067,D,.51,.144,.128),_%4===0&&c(f,w+.252,k+.14,D,.041,.092,.043)}let E=new de;s.add(E);function P(_,x,w,D,k,z,J,Y=!1){let at=new Zt(new Le(k,z,J),Y?new me({color:_}):new be({color:_}));at.position.set(x,w,D),E.add(at)}P(9255457,0,0,0,.734,.105,.278),P(16495443,0,.14,0,.456,.171,.235,!0),P(2179666,0,.266,0,.598,.071,.36);for(let _ of[-.216,-.07,.07,.216])P(7418401,_,.151,0,.028,.185,.255);for(let _=0;_<80;_++){let x=_*ti/40;c(_%4?16755775:f,.16+2.56*fn(x),.953,.16+2.267*wn(x),.036,.039,.036)}let L={box:new Le,lit:new Le,tower:new Tn(1,1,1,32),ring:new Tn(1,1,1,32),roof:new Rs(1,1,8),orb:new Pn(1,28,15),leaf:new cn(1,0)};for(let[_,x]of Object.entries(n)){let w=_==="lit"||_==="ring",D=new We(L[_],w?new me:new be,x.length);x.forEach(([k,z],J)=>{D.setColorAt(J,new xt(k)),D.setMatrixAt(J,z)}),D.castShadow=D.receiveShadow=!w,s.add(D)}return _=>{b.value=_,E.position.set(.21+.92*fn(.43*_),.868+.015*wn(2*_),1.13+.19*fn(.86*_)),E.rotation.y=.25*wn(.43*_),M.forEach((x,w)=>{let D=(_*.065+w/4)%2;x.position.copy(p(D<1?D:2-D,D<1?1:-1))})}}var Qu=["\u91D1\u8272\u9EA6\u7530","\u6625\u65E5\u82B1\u56ED","\u6D77\u6EE8\u516C\u8DEF","\u79CB\u65E5\u68EE\u6797","\u51AC\u65E5\u96EA\u539F","\u661F\u7A7A\u4E4B\u591C","\u5F90\u5DDE\u5370\u8C61"],Dc=["#2b4258","#906579","#3087a6","#92482a","#557793","#192366","#364982"],tx=[0,8761172,14337936,11887654,15005439,2377334,4284507],{sin:Uc,cos:Lx,PI:Dx}=Math;function tf(s,t,e,n){let i=new de,r=new de;s.add(i),i.add(r);let o=new Set(s.children),{height:a,groundMesh:l,weather:c}=e(s,t);for(let G of[...s.children])!o.has(G)&&!G.isLight&&(G===l||!G.isInstancedMesh&&G.isMesh&&!G.isPoints?i:r).add(G);let h=l.geometry,u=h.attributes.color,f=h.attributes.position,d=s.children.find(G=>G.isHemisphereLight),g=s.children.at(-1),y=document.querySelector("nav"),m=document.querySelector("select"),p=document.querySelector("small"),M=-1,b=0,v=1,O=0,E=0,P=Qu.map((G,ot)=>{let ut=document.createElement("button");return ut.textContent=G,ut.onclick=()=>L(ot),y.append(ut),m.add(new Option(G,ot)),ut});function L(G){b=G,m.value=G,P.forEach((ot,ut)=>ot.setAttribute("aria-pressed",ut===G))}m.onchange=()=>L(+m.value);let _=Ju(l,r),x=new Map([[0,{isSummer:!0,geometry:h,extra:new de,animate:()=>{}}]]),w=(G,ot)=>De.smoothstep(ye(G,ot),.92,2.04)*2.18*Math.exp(-((G+5.25)**2/3.6+(ot+5.1)**2/4.3));function D(G){if(x.has(G))return x.get(G);let ot=new de,ut=73+G,vt=()=>(ut=ut*16807%2147483647)/2147483647,tt=new xt(12047082),it=u.clone(),A=new xt(tx[G]),I=new xt,U=h.clone(),R=U.attributes.position,B=G===1?[[.07,.47,1.63,.76]]:G===6?[[.16,.16,2.56,2.28]]:G===2?[[0,0,2.38,2.23]]:G===5?[[.54,.59,1.35,.93]]:[];for(let nt=0;nt<R.count;nt++){let $=R.getX(nt),ft=R.getZ(nt),F=ye($,ft);for(let[Wt,Pt,kt,At]of B){let Jt=Math.hypot(($-Wt)/kt,(ft-Pt)/At);if(Jt<1.2){let Lt=De.smoothstep(Jt,.84,1.02),C=R.getY(nt),S=G===1?.73:G===2||G===5?.78:.81;R.setY(nt,De.lerp(S-.31+.39*Lt,C,De.smoothstep(Jt,1.02,1.2)))}}if(I.fromBufferAttribute(u,nt),G===6&&F>.92&&$<0&&ft<0&&R.setY(nt,R.getY(nt)+w($,ft)),G===4&&I.lerp(tt,.63),I.lerp(A,De.smoothstep(F,.61,.98)).multiplyScalar(.91+.13*vt()+.09*Uc($*2+Uc(ft*3))),G===2){let Wt=Math.hypot($,ft)-An(Math.atan2($,ft))+.115*Uc(ft*4+$);if(Wt>1.16){let Pt=De.smoothstep(Wt,1.18,1.65),kt=new xt(4841422).lerp(new xt(26262),De.smoothstep(Wt,1.55,3.3));I.lerp(kt,Pt).lerp(new xt(16775373),.85*Math.exp(-(((Wt-1.49)*13)**2)))}}it.setXYZ(nt,I.r,I.g,I.b)}R.needsUpdate=!0,U.computeVertexNormals(),U.setAttribute("color",it);let j=G===6?$u(ot,(nt,$)=>a(nt,$)+(ye(nt,$)>.92&&nt<0&&$<0?w(nt,$):0),vt):Ku(G,ot,a,vt),K={geometry:U,extra:ot,animate:j};return x.set(G,K),K}let k,z;function J(G){let ot=D(G);k!==ot&&(k&&i.remove(k.extra),k=ot,i.add(ot.extra),l.geometry=ot.geometry,r.visible=G===0,z={color:t.color.clone(),sun:t.intensity,sky:d.intensity,rim:g.intensity},t.color.set([16769709,16772062,16775649,16762235,14740479,9612799,16764324][G]),t.intensity=[3.05,3,3.5,3,2.4,1.45,2.65][G],d.intensity=G===5?.68:G===6?.96:1.48,g.intensity=G===5?.43:1.25,z.to={color:t.color.clone(),sun:t.intensity,sky:d.intensity,rim:g.intensity})}let Y=[6,1,2,3,4,5];function at(){if(!Y.length)return;let G=()=>{D(Y.shift()),at()};globalThis.requestIdleCallback?requestIdleCallback(G,{timeout:800}):typeof window<"u"&&setTimeout(G,140)}return at(),L(0),(G,ot,ut)=>{ot.parent!==i&&i.add(ot),(M<0||v>1&&b!==M)&&(E=M,M=b,D(M),v=E<0||globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?1:0,p.textContent=Qu[M]+" \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2"),O+=G,(M===0||E===0&&v<1)&&c(G,ot),v<1&&D(E).animate(O),D(M).animate(O),J(M);let vt=Math.min(1,v);_(n,x.get(E),x.get(M),vt);let tt=it=>De.lerp(z[it],z.to[it],vt);return t.color.lerpColors(z.color,z.to.color,vt),t.intensity=tt("sun"),d.intensity=tt("sky"),g.intensity=tt("rim"),v=v>=1?2:Math.min(1,v+ut/2.65),{progress:vt,old:Dc[E]||Dc[M],next:Dc[M]}}}function ef(s,t,e,n){let i=new Sn(1,1,{depthTexture:new Ts(1,1),type:s.extensions.has("EXT_color_buffer_float")?Wi:Mn}),r={value:1},o={value:new xt},a={value:new xt},l=new As,c=new _i(-1,1,1,-1,0,1),h=new Tt,u={value:20};l.add(new Zt(new ln(2,2),new ze({uniforms:{wipe:r,before:o,after:a,photo:{value:i.texture},depthMap:{value:i.depthTexture},resolution:{value:h},focus:u},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;uniform sampler2D photo,depthMap;uniform vec2 resolution;uniform float focus;
 uniform float wipe;uniform vec3 before,after;
 float depth(sampler2D depthMap,vec2 p){return 10./(100.-texture2D(depthMap,p).r*99.9);}
 vec3 grade(sampler2D photo,sampler2D depthMap,vec3 bg){
 vec4 base=texture2D(photo,v);if(base.a<.001)return bg;
 float z=depth(depthMap,v),blur=smoothstep(2.4,10.,abs(z-focus))*1.95;
 vec3 col=base.rgb*3.;float weight=3.,occlusion=0.;
 for(int i=0;i<10;i++){
 float a=float(i)*2.4;vec2 off=vec2(cos(a),sin(a))/resolution;
 float dz=z-depth(depthMap,v+off*(2.+float(i)*.78));
 occlusion+=smoothstep(.045,.26,dz)*(1.-smoothstep(.32,.95,dz));
 vec4 tap=texture2D(photo,v+off*(.19+blur));
 col+=tap.rgb;weight+=tap.a;
 }
 col=col/weight*(1.-.045*occlusion);
 col*=vec3(1.055,1.,.955)*(1.-.39*dot(v-.5,v-.5));
 col=col*(1.+col*.34)/(1.+col*.62);
 return mix(bg,col,base.a);
 }
 void main(){
 float edge=mix(1.2,-.2,smoothstep(0.,1.,wipe));
 float mask=smoothstep(edge-.19,edge+.19,v.x);
 float fade=smoothstep(0.,.79,length(v-vec2(.5,.62)));
 vec3 dark=vec3(.0025,.0045,.011);
 gl_FragColor=vec4(grade(photo,depthMap,mix(mix(before,after,mask),dark,fade)),1.);
 #include <colorspace_fragment>
 }`})));let f=new N;return d=>{s.getDrawingBufferSize(h),i.setSize(h.x,h.y),e.updateMatrixWorld(),u.value=-f.copy(n.position).applyMatrix4(e.matrixWorldInverse).z,r.value=d.progress,o.value.set(d.old),a.value.set(d.next),s.setRenderTarget(i),s.render(t,e),s.setRenderTarget(null),s.render(l,c)}}var Us=s=>document.querySelector(s),wi=new oo({canvas:Us("canvas"),antialias:!0,alpha:!0}),ni=new As,ei=new Ae(36,1,.1,100),Un=new Uo(ei,wi.domElement);wi.localClippingEnabled=!0;wi.setPixelRatio(Math.min(devicePixelRatio,1.5));wi.shadowMap.enabled=!0;wi.shadowMap.type=Ol;ni.background=new xt(10083322);ni.fog=new ao(12446463,.036);ei.position.set(4,3.6,10);Un.target.set(0,2.4,0);Un.enablePan=!1;Un.maxPolarAngle=1.56;Un.minDistance=6;Un.maxDistance=17;Un.enableDamping=!0;window.onresize=()=>{ei.aspect=innerWidth/innerHeight,ei.fov=Math.max(39,2*Math.atan(.41/ei.aspect)*57.3),ei.updateProjectionMatrix(),wi.setSize(innerWidth,innerHeight,!1)};window.onresize();ni.add(new bo(16775935,16768970,1.85));var ii=new Si(16773074,2.25);ii.position.set(5,9,4);ii.castShadow=!0;ii.shadow.mapSize.set(1536,1536);ii.shadow.normalBias=.018;ni.add(ii);var Dn=1386558,Xi=16775920,Os=14952992,Ls=16749586,ex=10140361,Nc=(...s)=>new N(...s);function sf(s,t,e,n,i){return s.add(t),t.position.set(e,n,i),t}function Ns(s,...t){return sf(s,new de,...t)}function Bo(s,t,e,...n){let i=sf(s,new Zt(t,new be({color:e,roughness:.55})),...n);return i.castShadow=i.receiveShadow=!0,i}var nx=new Pn(1,36,24);function Ce(s,t,e,n,i,r,o,a){let l=Bo(s,nx,t,e,n,i);return l.scale.set(r,o,a),l}function nf(s,t,e,n,i,r,o,a){return Bo(s,new Le(r,o,a),t,e,n,i)}function Fo(s,t,e){let n=Nc(...t),i=Nc(...e);return s.position.lerpVectors(n,i,.5),s.scale.y=n.distanceTo(i),s.quaternion.setFromUnitVectors(Nc(0,1,0),i.sub(n).normalize()),s}function Ai(s,t,e,n,i=.055){return Fo(Bo(s,new Tn(i,i,1,16),t,0,0,0),e,n)}function Oc(s,t,e,n,i,r,o){return Bo(s,new xo(r,o,14,72),t,e,n,i)}var Ue=Ns(ni,0,0,0),Ne=Ns(Ue,0,0,0),rf=[],kc=[];for(let s of[-1,1]){let t=Ns(Ue,s*1.55,1,0);rf.push(t),Oc(t,Dn,0,0,0,.91,.09),Oc(t,Xi,0,0,0,.833,.032),Ce(t,Dn,0,0,0,.12,.12,.18);for(let i=0;i<18;i++){let r=i*Math.PI/9;Ai(t,ex,[0,0,.06*(-1)**i],[.82*Math.cos(r),.82*Math.sin(r),0],.013)}nf(t,Ls,0,.68,0,.075,.16,.05);for(let i of[[-1.55,1,-.43,2.08],[-1.55,1,0,.94],[1.55,1,1.1,2.19]])Ai(Ue,Os,[i[0],i[1],s*.136],[i[2],i[3],0],.048);let e=s*.35;kc.push([s,Ai(Ue,Ls,[0,0,0],[1,0,0],.09),Ai(Ue,Ls,[0,0,0],[1,0,0],.072),Ai(Ue,Dn,[0,0,0],[1,0,0],.045),Ns(Ue,0,0,e)]);let n=kc.at(-1)[4];nf(n,Dn,0,0,0,.36,.07,.27);for(let i=-1;i<=1;i++)Ce(n,Ls,.075,.096,i*.075,.24,.075,.085).rotation.y=-i*.2}for(let[s,t,e,n]of[[0,.94,-.55,2.42],[0,.94,1.1,2.12],[-.44,2.07,1.1,2.12],[1.19,1.94,.99,2.57]])Ai(Ue,Os,[s,t,0],[e,n,0],.078);var Fc=Ns(Ue,0,.94,.164),ix=Oc(Fc,Dn,0,0,0,.215,.045);new No().parseAsync(Fu.buffer,"").then(({scene:s})=>{s.rotation.x=Math.PI/2,s.traverse(t=>{t.isMesh&&(t.material=new be({color:14192946,metalness:.54,roughness:.33}),t.castShadow=t.receiveShadow=!0)}),Fc.add(s),ix.visible=!1}).catch(console.error);Ai(Ue,Dn,[0,.94,-.23],[0,.94,.23],.043);Ce(Ue,Dn,-.58,2.42,0,.49,.11,.31);Ai(Ue,Dn,[.99,2.57,-.63],[.99,2.57,.63]);Ce(Ue,Ls,1,2.68,.24,.105,.1,.105);Ce(Ne,Xi,-.46,2.97,0,1.03,.66,.63).rotation.z=.19;Ce(Ne,Xi,.05,3.59,0,.446,.87,.43).rotation.z=-.18;Ce(Ne,Xi,.26,4.24,0,.65,.63,.6);Ce(Ne,16745248,1.12,3.88,0,1.01,.36,.415).rotation.z=.19;Ce(Ne,Ls,1.38,4.16,0,1.08,.14,.46).rotation.z=-.055;Ce(Ne,Os,.17,4.67,0,.65,.36,.61);Ce(Ne,Os,.71,4.63,0,.54,.062,.54);Ce(Ne,Xi,.15,5.02,0,.085,.065,.085);Ce(Ne,Os,.032,3.55,0,.54,.185,.51);var of=Ns(Ne,-.32,3.6,0);for(let s=0;s<14;s++)Ce(of,Os,-s*.115,0,0,.155,.135,.062);for(let s of[-1,1]){Ce(Ne,Dn,.55,4.39,s*.513,.105,.14,.07),Ce(Ne,Xi,.59,4.44,s*.562,.036,.041,.027),Ce(Ne,Dn,-1.36,3.04,s*.19,.58,.16,.21).rotation.z=-.32,Ce(Ne,15003638,.075,2.99,s*.54,1.04,.276,.206).rotation.z=-.38;for(let t=0;t<3;t++)Ce(Ne,Xi,-.34+t*.22,3.03-t*.08,s*.694,.29,.094,.072).rotation.z=-.39}ni.background=null;ni.fog=null;ei.position.set(12,13,21);Un.target.set(0,1.65,0);Un.maxDistance=45;Un.minDistance=9;ii.position.set(8,13,6);Object.assign(ii.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:40});ii.shadow.camera.updateProjectionMatrix();Ue.scale.setScalar(.85);var sx=tf(ni,ii,Zu,ei);var rx=ef(wi,ni,ei,Ue),pr=0,Ds=!0,mr;Us("input").oninput=s=>Us("output").value=s.target.value+" km/h";Us("#play").onclick=function(){Ds=!Ds,this.textContent=Ds?"\u2161":"\u25B6",this.ariaLabel=Ds?"\u6682\u505C":"\u7EE7\u7EED"};Us("#bell").onclick=()=>{mr??=new AudioContext;for(let s of[0,.14]){let t=mr.createOscillator(),e=mr.createGain(),n=mr.currentTime+s;t.frequency.value=s?1520:1890,e.gain.setValueAtTime(.13,n),e.gain.exponentialRampToValueAtTime(1e-4,n+.8),t.connect(e).connect(mr.destination),t.start(n),t.stop(n+.81)}};var ox=new Eo;wi.setAnimationLoop(()=>{let s=Math.min(.05,ox.getDelta());Ds&&(pr+=s*Us("input").value*.27);let t=pr*.65;Fc.rotation.z=-t,Yu(Ue,pr*.85);let e=sx(Ds?s:0,Ue,s);rf.forEach(n=>n.rotation.z=-pr),Ne.position.y=.035*Math.sin(2*t),of.children.forEach((n,i)=>n.position.y=i*.013+.08*Math.sin(pr*2-i*.49));for(let[n,i,r,o,a]of kc){let l=n*.34*Math.cos(t),c=.94-n*.34*Math.sin(t),h=n*.35;a.position.set(l,c,h);let u=[-.4,2.54+Ne.position.y,h],f=[l-.09,c+.12,h],d=f[0]-u[0],g=f[1]-u[1],y=Math.hypot(d,g),m=Math.sqrt(.99**2-y*y/4)/y,p=[u[0]+d/2-g*m,u[1]+g/2+d*m,h];Fo(i,u,p),Fo(r,p,f),Fo(o,[0,.94,n*.21],[l,c,n*.24])}Un.update(),rx(e)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
