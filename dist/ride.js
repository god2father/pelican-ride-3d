(()=>{var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},od=0,kh=1,ad=2;var nf=1,wc=2,bi=3,ci=0,En=1,Pe=2,Yi=0,js=1,Oh=2,Fh=3,Bh=4,ld=5,ps=100,cd=101,hd=102,ud=103,fd=104,dd=200,pd=201,md=202,gd=203,ul=204,fl=205,_d=206,xd=207,yd=208,vd=209,Md=210,Sd=211,bd=212,Td=213,wd=214,dl=0,pl=1,ml=2,Zs=3,gl=4,_l=5,xl=6,yl=7,Ac=0,Ad=1,Ed=2,qi=0,Rd=1,Cd=2,Id=3,Pd=4,Ld=5,Dd=6,Ud=7,zh="attached",Nd="detached",sf=300,Ks=301,Js=302,vl=303,Ml=304,ma=306,ti=1e3,Ti=1001,Or=1002,pn=1003,Ec=1004;var Hs=1005;var An=1006,Dr=1007;var li=1008;var ei=1009,rf=1010,of=1011,Fr=1012,Rc=1013,_s=1014,$n=1015,Ss=1016,Cc=1017,Ic=1018,$s=1020,af=35902,lf=1021,cf=1022,Vn=1023,hf=1024,uf=1025,Xs=1026,Qs=1027,Pc=1028,Lc=1029,ff=1030,Dc=1031;var Uc=1033,Uo=33776,No=33777,ko=33778,Oo=33779,Sl=35840,bl=35841,Tl=35842,wl=35843,Al=36196,El=37492,Rl=37496,Cl=37808,Il=37809,Pl=37810,Ll=37811,Dl=37812,Ul=37813,Nl=37814,kl=37815,Ol=37816,Fl=37817,Bl=37818,zl=37819,Gl=37820,Vl=37821,Fo=36492,Hl=36494,Wl=36495,df=36283,jl=36284,Xl=36285,Yl=36286;var tr=2300,er=2301,Ia=2302,Gh=2400,Vh=2401,Hh=2402,kd=2500;var pf=0,ga=1,qr=2,Od=3200,Fd=3201;var Nc=0,Bd=1,ji="",Ve="srgb",gn="srgb-linear",_a="linear",Re="srgb";var Rs=7680;var Wh=519,zd=512,Gd=513,Vd=514,mf=515,Hd=516,Wd=517,jd=518,Xd=519,ql=35044;var jh="300 es",wi=2e3,Bo=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Ur=Math.PI/180,nr=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Ke(i,t,e){return Math.max(t,Math.min(e,i))}function kc(i,t){return(i%t+t)%t}function Yd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qd(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function Zd(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function Kd(i,t=1){return t-Math.abs(kc(i,t*2)-t)}function Jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tp(i,t){return i+Math.random()*(t-i)}function ep(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(Xh=i);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ip(i){return i*Ur}function sp(i){return i*nr}function rp(i){return(i&i-1)===0&&i!==0}function op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ke={DEG2RAD:Ur,RAD2DEG:nr,generateUUID:Qn,clamp:Ke,euclideanModulo:kc,mapLinear:Yd,inverseLerp:qd,lerp:Nr,damp:Zd,pingpong:Kd,smoothstep:Jd,smootherstep:$d,randInt:Qd,randFloat:tp,randFloatSpread:ep,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:ap,setQuaternionFromProperEuler:lp,normalize:Ae,denormalize:Jn},Ht=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],S=s[4],x=s[7],F=s[2],P=s[5],L=s[8];return r[0]=o*_+a*b+l*F,r[3]=o*m+a*S+l*P,r[6]=o*p+a*x+l*L,r[1]=c*_+h*b+u*F,r[4]=c*m+h*S+u*P,r[7]=c*p+h*x+u*L,r[2]=f*_+d*b+g*F,r[5]=f*m+d*S+g*P,r[8]=f*p+d*x+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new ce;function gf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cp(){let i=Br("canvas");return i.style.display="block",i}var Yh={};function Pr(i){i in Yh||(Yh[i]=!0,console.warn(i))}function hp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function up(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Re&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Re&&(i.r=Ys(i.r),i.g=Ys(i.g),i.b=Ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ji?_a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qh=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],Kh=[.3127,.329],Jh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[gn]:{primaries:qh,whitePoint:Kh,transfer:_a,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:qh,whitePoint:Kh,transfer:Re,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});var Cs,Zl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Cs===void 0&&(Cs=Br("canvas")),Cs.width=t.width,Cs.height=t.height;let n=Cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dp=0,zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pp=0,an=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=An,o=li,a=Vn,l=ei,c=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Qn(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=sf;an.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,x=(d+1)/2,F=(p+1)/2,P=(h+f)/4,L=(u+_)/4,D=(g+m)/4;return S>x&&S>F?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=P/n,r=L/n):x>F?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=P/s,r=D/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=L/r,s=D/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Go=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let F=Math.sqrt(S),P=Math.atan2(F,p*b);m=Math.sin(m*P)/F,a=Math.sin(a*P)/F}let x=a*b;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new B,Qh=new be,Hn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),oo.subVectors(this.max,br),Is.subVectors(t.a,br),Ps.subVectors(t.b,br),Ls.subVectors(t.c,br),Bi.subVectors(Ps,Is),zi.subVectors(Ls,Ps),as.subVectors(Is,Ls);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-as.z,as.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,as.z,0,-as.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-as.y,as.x,0];return!Ua(e,Is,Ps,Ls,oo)||(e=[1,0,0,0,1,0,0,0,1],!Ua(e,Is,Ps,Ls,oo))?!1:(ao.crossVectors(Bi,zi),e=[ao.x,ao.y,ao.z],Ua(e,Is,Ps,Ls,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_i=[new B,new B,new B,new B,new B,new B,new B,new B],qn=new B,ro=new Hn,Is=new B,Ps=new B,Ls=new B,Bi=new B,zi=new B,as=new B,br=new B,oo=new B,ao=new B,ls=new B;function Ua(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mp=new Hn,Tr=new B,Na=new B,kn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Na)),this.expandByPoint(Tr.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new B,ka=new B,lo=new B,Gi=new B,Oa=new B,co=new B,Fa=new B,Zi=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ka.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(ka);let r=t.distanceTo(e)*.5,o=-this.direction.dot(lo),a=Gi.dot(this.direction),l=-Gi.dot(lo),c=Gi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ka).addScaledVector(lo,f),d}intersectSphere(t,e){xi.subVectors(t.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){Oa.subVectors(e,t),co.subVectors(n,t),Fa.crossVectors(Oa,co);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gi.subVectors(this.origin,t);let l=a*this.direction.dot(co.crossVectors(Gi,co));if(l<0)return null;let c=a*this.direction.dot(Oa.cross(Gi));if(c<0||l+c>o)return null;let h=-a*Gi.dot(Fa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ds.setFromMatrixColumn(t,0).length(),r=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Vi.crossVectors(n,Dn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Vi.crossVectors(n,Dn)),Vi.normalize(),ho.crossVectors(Dn,Vi),s[0]=Vi.x,s[4]=ho.x,s[8]=Dn.x,s[1]=Vi.y,s[5]=ho.y,s[9]=Dn.y,s[2]=Vi.z,s[6]=ho.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],S=n[7],x=n[11],F=n[15],P=s[0],L=s[4],D=s[8],y=s[12],v=s[1],N=s[5],H=s[9],V=s[13],tt=s[2],st=s[6],et=s[10],xt=s[14],rt=s[3],St=s[7],wt=s[11],Ut=s[15];return r[0]=o*P+a*v+l*tt+c*rt,r[4]=o*L+a*N+l*st+c*St,r[8]=o*D+a*H+l*et+c*wt,r[12]=o*y+a*V+l*xt+c*Ut,r[1]=h*P+u*v+f*tt+d*rt,r[5]=h*L+u*N+f*st+d*St,r[9]=h*D+u*H+f*et+d*wt,r[13]=h*y+u*V+f*xt+d*Ut,r[2]=g*P+_*v+m*tt+p*rt,r[6]=g*L+_*N+m*st+p*St,r[10]=g*D+_*H+m*et+p*wt,r[14]=g*y+_*V+m*xt+p*Ut,r[3]=b*P+S*v+x*tt+F*rt,r[7]=b*L+S*N+x*st+F*St,r[11]=b*D+S*H+x*et+F*wt,r[15]=b*y+S*V+x*xt+F*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],b=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,S=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,F=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,P=e*b+n*S+s*x+r*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=b*L,t[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*L,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*L,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*L,t[4]=S*L,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*L,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*L,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*L,t[8]=x*L,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*p-e*u*p)*L,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*L,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*L,t[12]=F*L,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*m+e*u*m)*L,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*L,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=l*c,S=l*h,x=l*u,F=n.x,P=n.y,L=n.z;return s[0]=(1-(_+p))*F,s[1]=(d+x)*F,s[2]=(g-S)*F,s[3]=0,s[4]=(d-x)*P,s[5]=(1-(f+p))*P,s[6]=(m+b)*P,s[7]=0,s[8]=(g+S)*L,s[9]=(m-b)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),a=Ds.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===wi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Bo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,g,_;if(a===wi)g=(o+r)*u,_=-2*u;else if(a===Bo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ds=new B,Zn=new ae,gp=new B(0,0,0),_p=new B(1,1,1),Vi=new B,ho=new B,Dn=new B,tu=new ae,eu=new be,ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,nu=new B,Us=new be,yi=new ae,uo=new B,wr=new B,yp=new B,vp=new be,iu=new B(1,0,0),su=new B(0,1,0),ru=new B(0,0,1),ou={type:"added"},Mp={type:"removed"},Ns={type:"childadded",child:null},Ba={type:"childremoved",child:null},me=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new ii,n=new be,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ce}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uo.copy(t):uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(wr,uo,this.up):yi.lookAt(uo,wr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(yi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};me.DEFAULT_UP=new B(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new B,vi=new B,za=new B,Mi=new B,ks=new B,Os=new B,au=new B,Ga=new B,Va=new B,Ha=new B,Wa=new Se,ja=new Se,Xa=new Se,ms=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),vi.subVectors(n,e),za.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(vi),l=Kn.dot(za),c=vi.dot(vi),h=vi.dot(za),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wa.setScalar(0),ja.setScalar(0),Xa.setScalar(0),Wa.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Xa,r.z),o}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),vi.subVectors(t,e),Kn.cross(vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Os.subVectors(r,n),Ga.subVectors(t,n);let l=ks.dot(Ga),c=Os.dot(Ga);if(l<=0&&c<=0)return e.copy(n);Va.subVectors(t,s);let h=ks.dot(Va),u=Os.dot(Va);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);Ha.subVectors(t,r);let d=ks.dot(Ha),g=Os.dot(Ha);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Os,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return au.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(au,a);let p=1/(m+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(ks,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=kc(t,1),e=Ke(e,0,1),n=Ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return pe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=_f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return pe.fromWorkingColorSpace(dn.copy(this),t),Math.round(Ke(dn.r*255,0,255))*65536+Math.round(Ke(dn.g*255,0,255))*256+Math.round(Ke(dn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ve){pe.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(fo);let n=Nr(Hi.h,fo.h,e),s=Nr(Hi.s,fo.s,e),r=Nr(Hi.l,fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new vt;vt.NAMES=_f;var Sp=0,Rn=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Qn(),this.name="",this.blending=js,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rs,this.stencilZFail=Rs,this.stencilZPass=Rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ce=class extends Rn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new B,po=new Ht,Ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ql&&(t.usage=this.usage),t}};var Ho=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},bp=0,Gn=new ae,qa=new me,Fs=new B,Un=new Hn,Ar=new Hn,on=new B,xe=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?Wo:Ho)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Un.min,Ar.min),Un.expandByPoint(on),on.addVectors(Un.max,Ar.max),Un.expandByPoint(on)):(Un.expandByPoint(Ar.min),Un.expandByPoint(Ar.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)on.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(on));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(t,c),on.add(Fs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new B,l[D]=new B;let c=new B,h=new B,u=new B,f=new Ht,d=new Ht,g=new Ht,_=new B,m=new B;function p(D,y,v){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(N),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(N),a[D].add(_),a[y].add(_),a[v].add(_),l[D].add(m),l[y].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,y=b.length;D<y;++D){let v=b[D],N=v.start,H=v.count;for(let V=N,tt=N+H;V<tt;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new B,x=new B,F=new B,P=new B;function L(D){F.fromBufferAttribute(s,D),P.copy(F);let y=a[D];S.copy(y),S.sub(F.multiplyScalar(F.dot(y))).normalize(),x.crossVectors(P,y);let N=x.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,N)}for(let D=0,y=b.length;D<y;++D){let v=b[D],N=v.start,H=v.count;for(let V=N,tt=N+H;V<tt;V+=3)L(t.getX(V+0)),L(t.getX(V+1)),L(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ne(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lu=new ae,cs=new Zi,mo=new kn,cu=new B,go=new B,_o=new B,xo=new B,Za=new B,yo=new B,hu=new B,vo=new B,Zt=class extends me{constructor(t=new xe,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Za.fromBufferAttribute(u,t),o?yo.addScaledVector(Za,h):yo.addScaledVector(Za.sub(e),h))}e.add(yo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(mo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(mo,cu)===null||cs.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),cs.copy(t.ray).applyMatrix4(lu),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,F=S;x<F;x+=3){let P=a.getX(x),L=a.getX(x+1),D=a.getX(x+2);s=Mo(this,p,t,n,c,h,u,P,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=Mo(this,o,t,n,c,h,u,b,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,F=S;x<F;x+=3){let P=x,L=x+1,D=x+2;s=Mo(this,p,t,n,c,h,u,P,L,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=m,S=m+1,x=m+2;s=Mo(this,o,t,n,c,h,u,b,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tp(i,t,e,n,s,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ci,a),l===null)return null;vo.copy(a),vo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:i}}function Mo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,go),i.getVertexPosition(l,_o),i.getVertexPosition(c,xo);let h=Tp(i,t,e,n,go,_o,xo,hu);if(h){let u=new B;ms.getBarycoord(hu,go,_o,xo,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,l,c,u,new Ht)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,l,c,u,new Ht)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};ms.getNormal(go,_o,xo,f.normal),h.face=f,h.barycoord=u}return h}var Be=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(_,m,p,b,S,x,F,P,L,D,y){let v=x/L,N=F/D,H=x/2,V=F/2,tt=P/2,st=L+1,et=D+1,xt=0,rt=0,St=new B;for(let wt=0;wt<et;wt++){let Ut=wt*N-V;for(let ut=0;ut<st;ut++){let $=ut*v-H;St[_]=$*b,St[m]=Ut*S,St[p]=tt,c.push(St.x,St.y,St.z),St[_]=0,St[m]=0,St[p]=P>0?1:-1,h.push(St.x,St.y,St.z),u.push(ut/L),u.push(1-wt/D),xt+=1}}for(let wt=0;wt<D;wt++)for(let Ut=0;Ut<L;Ut++){let ut=f+Ut+st*wt,$=f+Ut+st*(wt+1),E=f+(Ut+1)+st*(wt+1),I=f+(Ut+1)+st*wt;l.push(ut,$,I),l.push($,E,I),rt+=6}a.addGroup(d,rt,y),d+=rt,f+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function wp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Ap={clone:ir,merge:yn},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Rn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jo=class extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new B,uu=new Ht,fu=new Ht,Je=class extends jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,uu,fu),e.subVectors(fu,uu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,zs=1,$l=class extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new Je(Bs,zs,t,e);r.layers=this.layers,this.add(r);let o=new Je(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new Je(Bs,zs,t,e);a.layers=this.layers,this.add(a);let l=new Je(Bs,zs,t,e);l.layers=this.layers,this.add(l);let c=new Je(Bs,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends an{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ql=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Yi});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),a=e.minFilter;return e.minFilter===li&&(e.minFilter=An),new $l(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ka=new B,Cp=new B,Ip=new ce,Nn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ka.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ip.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new kn,So=new B,zr=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],b=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+o,f+h,m+g,x+b).normalize(),n[3].setComponents(l-o,f-h,m-g,x-b).normalize(),n[4].setComponents(l-a,f-u,m-_,x-S).normalize(),e===wi)n[5].setComponents(l+a,f+u,m+_,x+S).normalize();else if(e===Bo)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var vn=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let S=0;S<c;S++){let x=S*u-r;g.push(x,-b,0),_.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let S=b+c*p,x=b+c*(p+1),F=b+1+c*(p+1),P=b+1+c*p;d.push(S,x,P),d.push(x,F,P)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Xp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,em=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Pm=`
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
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
#endif`,n0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i0=`#ifdef USE_CLEARCOATMAP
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
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a0=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,u0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,z0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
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
}`,j0=`#include <common>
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,ng=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Up,alphamap_pars_fragment:Np,alphatest_fragment:kp,alphatest_pars_fragment:Op,aomap_fragment:Fp,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:Gp,begin_vertex:Vp,beginnormal_vertex:Hp,bsdfs:Wp,iridescence_fragment:jp,bumpmap_pars_fragment:Xp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Kp,color_fragment:Jp,color_pars_fragment:$p,color_pars_vertex:Qp,color_vertex:tm,common:em,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:fm,envmap_pars_vertex:dm,envmap_physical_pars_fragment:Tm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:_m,fog_pars_fragment:xm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:vm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Em,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Im,lights_fragment_begin:Pm,lights_fragment_maps:Lm,lights_fragment_end:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Om,map_fragment:Fm,map_pars_fragment:Bm,map_particle_fragment:zm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Hm,morphinstance_vertex:Wm,morphcolor_vertex:jm,morphnormal_vertex:Xm,morphtarget_pars_vertex:Ym,morphtarget_vertex:qm,normal_fragment_begin:Zm,normal_fragment_maps:Km,normal_pars_fragment:Jm,normal_pars_vertex:$m,normal_vertex:Qm,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:e0,clearcoat_normal_fragment_maps:n0,clearcoat_pars_fragment:i0,iridescence_pars_fragment:s0,opaque_fragment:r0,packing:o0,premultiplied_alpha_fragment:a0,project_vertex:l0,dithering_fragment:c0,dithering_pars_fragment:h0,roughnessmap_fragment:u0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:d0,shadowmap_pars_vertex:p0,shadowmap_vertex:m0,shadowmask_pars_fragment:g0,skinbase_vertex:_0,skinning_pars_vertex:x0,skinning_vertex:y0,skinnormal_vertex:v0,specularmap_fragment:M0,specularmap_pars_fragment:S0,tonemapping_fragment:b0,tonemapping_pars_fragment:T0,transmission_fragment:w0,transmission_pars_fragment:A0,uv_pars_fragment:E0,uv_pars_vertex:R0,uv_vertex:C0,worldpos_vertex:I0,background_vert:P0,background_frag:L0,backgroundCube_vert:D0,backgroundCube_frag:U0,cube_vert:N0,cube_frag:k0,depth_vert:O0,depth_frag:F0,distanceRGBA_vert:B0,distanceRGBA_frag:z0,equirect_vert:G0,equirect_frag:V0,linedashed_vert:H0,linedashed_frag:W0,meshbasic_vert:j0,meshbasic_frag:X0,meshlambert_vert:Y0,meshlambert_frag:q0,meshmatcap_vert:Z0,meshmatcap_frag:K0,meshnormal_vert:J0,meshnormal_frag:$0,meshphong_vert:Q0,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ng,meshtoon_vert:ig,meshtoon_frag:sg,points_vert:rg,points_frag:og,shadow_vert:ag,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Nt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ai={basic:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:yn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:yn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new vt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:yn([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:yn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:yn([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:yn([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:yn([Nt.common,Nt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:yn([Nt.lights,Nt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ai.physical={uniforms:yn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var bo={r:0,b:0,g:0},us=new ii,ug=new ae;function fg(i,t,e,n,s,r,o){let a=new vt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function _(b){let S=!1,x=g(b);x===null?p(a,l):x&&x.isColor&&(p(x,1),S=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,S){let x=g(S);x&&(x.isCubeTexture||x.mapping===ma)?(h===void 0&&(h=new Zt(new Be(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:ir(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(S.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ug.makeRotationFromEuler(us)),h.material.toneMapped=pe.getTransfer(x.colorSpace)!==Re,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Zt(new vn(2,2),new ln({name:"BackgroundMaterial",uniforms:ir(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=pe.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,S){b.getRGB(bo,xf(i)),n.buffers.color.setClear(bo.r,bo.g,bo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),l=S,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m}}function dg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,N,H,V,tt){let st=!1,et=u(V,H,N);r!==et&&(r=et,c(r.object)),st=d(v,V,H,tt),st&&g(v,V,H,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(st||o)&&(o=!1,x(v,N,H,V),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,N,H){let V=H.wireframe===!0,tt=n[v.id];tt===void 0&&(tt={},n[v.id]=tt);let st=tt[N.id];st===void 0&&(st={},tt[N.id]=st);let et=st[V];return et===void 0&&(et=f(l()),st[V]=et),et}function f(v){let N=[],H=[],V=[];for(let tt=0;tt<e;tt++)N[tt]=0,H[tt]=0,V[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:V,object:v,attributes:{},index:null}}function d(v,N,H,V){let tt=r.attributes,st=N.attributes,et=0,xt=H.getAttributes();for(let rt in xt)if(xt[rt].location>=0){let wt=tt[rt],Ut=st[rt];if(Ut===void 0&&(rt==="instanceMatrix"&&v.instanceMatrix&&(Ut=v.instanceMatrix),rt==="instanceColor"&&v.instanceColor&&(Ut=v.instanceColor)),wt===void 0||wt.attribute!==Ut||Ut&&wt.data!==Ut.data)return!0;et++}return r.attributesNum!==et||r.index!==V}function g(v,N,H,V){let tt={},st=N.attributes,et=0,xt=H.getAttributes();for(let rt in xt)if(xt[rt].location>=0){let wt=st[rt];wt===void 0&&(rt==="instanceMatrix"&&v.instanceMatrix&&(wt=v.instanceMatrix),rt==="instanceColor"&&v.instanceColor&&(wt=v.instanceColor));let Ut={};Ut.attribute=wt,wt&&wt.data&&(Ut.data=wt.data),tt[rt]=Ut,et++}r.attributes=tt,r.attributesNum=et,r.index=V}function _(){let v=r.newAttributes;for(let N=0,H=v.length;N<H;N++)v[N]=0}function m(v){p(v,0)}function p(v,N){let H=r.newAttributes,V=r.enabledAttributes,tt=r.attributeDivisors;H[v]=1,V[v]===0&&(i.enableVertexAttribArray(v),V[v]=1),tt[v]!==N&&(i.vertexAttribDivisor(v,N),tt[v]=N)}function b(){let v=r.newAttributes,N=r.enabledAttributes;for(let H=0,V=N.length;H<V;H++)N[H]!==v[H]&&(i.disableVertexAttribArray(H),N[H]=0)}function S(v,N,H,V,tt,st,et){et===!0?i.vertexAttribIPointer(v,N,H,tt,st):i.vertexAttribPointer(v,N,H,V,tt,st)}function x(v,N,H,V){_();let tt=V.attributes,st=H.getAttributes(),et=N.defaultAttributeValues;for(let xt in st){let rt=st[xt];if(rt.location>=0){let St=tt[xt];if(St===void 0&&(xt==="instanceMatrix"&&v.instanceMatrix&&(St=v.instanceMatrix),xt==="instanceColor"&&v.instanceColor&&(St=v.instanceColor)),St!==void 0){let wt=St.normalized,Ut=St.itemSize,ut=t.get(St);if(ut===void 0)continue;let $=ut.buffer,E=ut.type,I=ut.bytesPerElement,U=E===i.INT||E===i.UNSIGNED_INT||St.gpuType===Rc;if(St.isInterleavedBufferAttribute){let R=St.data,G=R.stride,Z=St.offset;if(R.isInstancedInterleavedBuffer){for(let J=0;J<rt.locationSize;J++)p(rt.location+J,R.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let J=0;J<rt.locationSize;J++)m(rt.location+J);i.bindBuffer(i.ARRAY_BUFFER,$);for(let J=0;J<rt.locationSize;J++)S(rt.location+J,Ut/rt.locationSize,E,wt,G*I,(Z+Ut/rt.locationSize*J)*I,U)}else{if(St.isInstancedBufferAttribute){for(let R=0;R<rt.locationSize;R++)p(rt.location+R,St.meshPerAttribute);v.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let R=0;R<rt.locationSize;R++)m(rt.location+R);i.bindBuffer(i.ARRAY_BUFFER,$);for(let R=0;R<rt.locationSize;R++)S(rt.location+R,Ut/rt.locationSize,E,wt,Ut*I,Ut/rt.locationSize*R*I,U)}}else if(et!==void 0){let wt=et[xt];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(rt.location,wt);break;case 3:i.vertexAttrib3fv(rt.location,wt);break;case 4:i.vertexAttrib4fv(rt.location,wt);break;default:i.vertexAttrib1fv(rt.location,wt)}}}}b()}function F(){D();for(let v in n){let N=n[v];for(let H in N){let V=N[H];for(let tt in V)h(V[tt].object),delete V[tt];delete N[H]}delete n[v]}}function P(v){if(n[v.id]===void 0)return;let N=n[v.id];for(let H in N){let V=N[H];for(let tt in V)h(V[tt].object),delete V[tt];delete N[H]}delete n[v.id]}function L(v){for(let N in n){let H=n[N];if(H[v.id]===void 0)continue;let V=H[v.id];for(let tt in V)h(V[tt].object),delete V[tt];delete H[v.id]}}function D(){y(),o=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:y,dispose:F,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function pg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Vn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let D=L===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==ei&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==$n&&!D)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:F,maxSamples:P}}function gg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Nn,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,S=b*4,x=p.clippingState||null;l.value=x,x=h(g,f,S,d);for(let F=0;F!==S;++F)x[F]=e[F];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==_;++S,x+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function _g(i){let t=new WeakMap;function e(o,a){return a===vl?o.mapping=Ks:a===Ml&&(o.mapping=Js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vl||a===Ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ql(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ki=class extends jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,du=[.125,.215,.35,.446,.526,.582],gs=20,Ja=new Ki,pu=new vt,$a=null,Qa=0,tl=0,el=!1,ds=(1+Math.sqrt(5))/2,Gs=1/ds,mu=[new B(-ds,Gs,0),new B(ds,Gs,0),new B(-Gs,0,ds),new B(Gs,0,ds),new B(0,ds,-Gs),new B(0,ds,Gs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){$a=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,Qa,tl),this._renderer.xr.enabled=el,t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Ss,format:Vn,colorSpace:gn,depthBuffer:!1},s=gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(r)),this._blurMaterial=yg(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Ja)}_sceneToCubeUV(t,e,n,s){let a=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(pu),h.toneMapping=qi,h.autoClear=!1;let d=new Ce({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),g=new Zt(new Be,d),_=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,_=!0):(d.color.copy(pu),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let S=this._cubeSize;To(s,b*S,p>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ks||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;To(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ja)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mu[(s-r-1)%mu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*gs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],b=0;for(let L=0;L<gs;++L){let D=L/_,y=Math.exp(-D*D/2);p.push(y),L===0?b+=y:L<m&&(b+=2*y)}for(let L=0;L<p.length;L++)p[L]=p[L]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let x=this._sizeLods[s],F=3*x*(s>S-Ws?s-S+Ws:0),P=4*(this._cubeSize-x);To(e,F,P,3*x,2*x),l.setRenderTarget(e),l.render(u,Ja)}};function xg(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+du.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ws?l=du[o-i+Ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),S=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let P=0;P<d;P++){let L=P%3*2/3-1,D=P>2?0:-1,y=[L,D,0,L+2/3,D,0,L+2/3,D+1,0,L,D,0,L+2/3,D+1,0,L,D+1,0];b.set(y,_*g*P),S.set(f,m*g*P);let v=[P,P,P,P,P,P];x.set(v,p*g*P)}let F=new xe;F.setAttribute("position",new Ne(b,_)),F.setAttribute("uv",new Ne(S,m)),F.setAttribute("faceIndex",new Ne(x,p)),t.push(F),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gu(i,t,e){let n=new ni(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function To(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yg(i,t,e){let n=new Float32Array(gs),s=new B(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function _u(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function xu(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function vg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===vl||l===Ml,h=l===Ks||l===Js;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yo(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Yo(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Mg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let S=0,x=b.length;S<x;S+=3){let F=b[S+0],P=b[S+1],L=b[S+2];f.push(F,P,P,L,L,F)}}else if(g!==void 0){let b=g.array;_=g.version;for(let S=0,x=b.length/3-1;S<x;S+=3){let F=S+0,P=S+1,L=S+2;f.push(F,P,P,L,L,F)}}else return;let m=new(gf(f)?Wo:Ho)(f,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function bg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wg(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let x=a.attributes.position.count*S,F=1;x>t.maxTextureSize&&(F=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let P=new Float32Array(x*F*4*u),L=new Go(P,x,F,u);L.type=$n,L.needsUpdate=!0;let D=S*4;for(let v=0;v<u;v++){let N=m[v],H=p[v],V=b[v],tt=x*F*4*v;for(let st=0;st<N.count;st++){let et=st*D;d===!0&&(s.fromBufferAttribute(N,st),P[tt+et+0]=s.x,P[tt+et+1]=s.y,P[tt+et+2]=s.z,P[tt+et+3]=0),g===!0&&(s.fromBufferAttribute(H,st),P[tt+et+4]=s.x,P[tt+et+5]=s.y,P[tt+et+6]=s.z,P[tt+et+7]=0),_===!0&&(s.fromBufferAttribute(V,st),P[tt+et+8]=s.x,P[tt+et+9]=s.y,P[tt+et+10]=s.z,P[tt+et+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Ht(x,F)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ag(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sr=class extends an{constructor(t,e,n,s,r,o,a,l,c,h=Xs){if(h!==Xs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Xs&&(n=_s),n===void 0&&h===Qs&&(n=$s),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vf=new an,yu=new sr(1,1),Mf=new Go,Sf=new Jl,bf=new Xo,vu=[],Mu=[],Su=new Float32Array(16),bu=new Float32Array(9),Tu=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=Mu[t];e===void 0&&(e=new Int32Array(t),Mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Eg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),Qe(e,n)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),Qe(e,n)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if($e(e,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),Qe(e,n)}}function Ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yu.compareFunction=mf,r=yu):r=vf,e.setTexture2D(t||r,s)}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sf,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bf,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mf,s)}function Xg(i){switch(i){case 5126:return Eg;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return kg;case 35669:case 35673:return Og;case 5125:return Fg;case 36294:return Bg;case 36295:return zg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return jg}}function Yg(i,t){i.uniform1fv(this.addr,t)}function qg(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function Zg(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function Kg(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $g(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function t_(i,t){i.uniform1iv(this.addr,t)}function e_(i,t){i.uniform2iv(this.addr,t)}function n_(i,t){i.uniform3iv(this.addr,t)}function i_(i,t){i.uniform4iv(this.addr,t)}function s_(i,t){i.uniform1uiv(this.addr,t)}function r_(i,t){i.uniform2uiv(this.addr,t)}function o_(i,t){i.uniform3uiv(this.addr,t)}function a_(i,t){i.uniform4uiv(this.addr,t)}function l_(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vf,r[o])}function c_(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sf,r[o])}function h_(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||bf,r[o])}function u_(i,t,e){let n=this.cache,s=t.length,r=xa(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mf,r[o])}function f_(i){switch(i){case 5126:return Yg;case 35664:return qg;case 35665:return Zg;case 35666:return Kg;case 35674:return Jg;case 35675:return $g;case 35676:return Qg;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}var tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f_(e.type)}},nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nl=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function d_(i,t,e){let n=i.name,s=n.length;for(nl.lastIndex=0;;){let r=nl.exec(n),o=nl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wu(e,c===void 0?new tc(a,i,t):new ec(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new nc(a),wu(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var p_=37297,m_=0;function g_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Eu=new ce;function __(i){pe._getMatrix(Eu,pe.workingColorSpace,i);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ru(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+g_(i.getShaderSource(t),o)}else return s}function x_(i,t){let e=__(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y_(i,t){let e;switch(t){case Rd:e="Linear";break;case Cd:e="Reinhard";break;case Id:e="Cineon";break;case Pd:e="ACESFilmic";break;case Dd:e="AgX";break;case Ud:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wo=new B;function v_(){pe.getLuminanceCoefficients(wo);let i=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function S_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Lr(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Iu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(i){return i.replace(T_,A_)}var w_=new Map;function A_(i,t){let e=he[t];if(e===void 0){let n=w_.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ic(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(E_,R_)}function R_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function C_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function I_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case Js:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Js&&(t="ENVMAP_MODE_REFRACTION"),t}function L_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ac:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function D_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=C_(e),c=I_(e),h=P_(e),u=L_(e),f=D_(e),d=M_(e),g=S_(r),_=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),p.length>0&&(p+=`
`)):(m=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),p=[Lu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?he.tonemapping_pars_fragment:"",e.toneMapping!==qi?y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),v_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),o=ic(o),o=Cu(o,e),o=Iu(o,e),a=ic(a),a=Cu(a,e),a=Iu(a,e),o=Pu(o),a=Pu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+o,x=b+p+a,F=Au(s,s.VERTEX_SHADER,S),P=Au(s,s.FRAGMENT_SHADER,x);s.attachShader(_,F),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(N){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(_).trim(),V=s.getShaderInfoLog(F).trim(),tt=s.getShaderInfoLog(P).trim(),st=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(st=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,F,P);else{let xt=Ru(s,F,"vertex"),rt=Ru(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+xt+`
`+rt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(V===""||tt==="")&&(et=!1);et&&(N.diagnostics={runnable:st,programLog:H,vertexShader:{log:V,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(F),s.deleteShader(P),D=new qs(s,_),y=b_(s,_)}let D;this.getUniforms=function(){return D===void 0&&L(this),D};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,p_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=P,this}var N_=0,sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rc(t),e.set(t,n)),n}},rc=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function k_(i,t,e,n,s,r,o){let a=new Vo,l=new sc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,N,H,V){let tt=H.fog,st=V.geometry,et=y.isMeshStandardMaterial?H.environment:null,xt=(y.isMeshStandardMaterial?e:t).get(y.envMap||et),rt=xt&&xt.mapping===ma?xt.image.height:null,St=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let wt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ut=wt!==void 0?wt.length:0,ut=0;st.morphAttributes.position!==void 0&&(ut=1),st.morphAttributes.normal!==void 0&&(ut=2),st.morphAttributes.color!==void 0&&(ut=3);let $,E,I,U;if(St){let ge=ai[St];$=ge.vertexShader,E=ge.fragmentShader}else $=y.vertexShader,E=y.fragmentShader,l.update(y),I=l.getVertexShaderID(y),U=l.getFragmentShaderID(y);let R=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),Z=V.isInstancedMesh===!0,J=V.isBatchedMesh===!0,_t=!!y.map,lt=!!y.matcap,Lt=!!xt,z=!!y.aoMap,oe=!!y.lightMap,Vt=!!y.bumpMap,Gt=!!y.normalMap,Ct=!!y.displacementMap,Qt=!!y.emissiveMap,Bt=!!y.metalnessMap,C=!!y.roughnessMap,w=y.anisotropy>0,Q=y.clearcoat>0,ft=y.dispersion>0,M=y.iridescence>0,k=y.sheen>0,ot=y.transmission>0,q=w&&!!y.anisotropyMap,ht=Q&&!!y.clearcoatMap,Et=Q&&!!y.clearcoatNormalMap,at=Q&&!!y.clearcoatRoughnessMap,dt=M&&!!y.iridescenceMap,bt=M&&!!y.iridescenceThicknessMap,Kt=k&&!!y.sheenColorMap,Tt=k&&!!y.sheenRoughnessMap,ee=!!y.specularMap,Jt=!!y.specularColorMap,ie=!!y.specularIntensityMap,j=ot&&!!y.transmissionMap,Dt=ot&&!!y.thicknessMap,ct=!!y.gradientMap,gt=!!y.alphaMap,Pt=y.alphaTest>0,kt=!!y.alphaHash,se=!!y.extensions,Le=qi;y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Xe={shaderID:St,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:E,defines:y.defines,customVertexShaderID:I,customFragmentShaderID:U,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:J,batchingColor:J&&V._colorsTexture!==null,instancing:Z,instancingColor:Z&&V.instanceColor!==null,instancingMorph:Z&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:R===null?i.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gn,alphaToCoverage:!!y.alphaToCoverage,map:_t,matcap:lt,envMap:Lt,envMapMode:Lt&&xt.mapping,envMapCubeUVHeight:rt,aoMap:z,lightMap:oe,bumpMap:Vt,normalMap:Gt,displacementMap:f&&Ct,emissiveMap:Qt,normalMapObjectSpace:Gt&&y.normalMapType===Bd,normalMapTangentSpace:Gt&&y.normalMapType===Nc,metalnessMap:Bt,roughnessMap:C,anisotropy:w,anisotropyMap:q,clearcoat:Q,clearcoatMap:ht,clearcoatNormalMap:Et,clearcoatRoughnessMap:at,dispersion:ft,iridescence:M,iridescenceMap:dt,iridescenceThicknessMap:bt,sheen:k,sheenColorMap:Kt,sheenRoughnessMap:Tt,specularMap:ee,specularColorMap:Jt,specularIntensityMap:ie,transmission:ot,transmissionMap:j,thicknessMap:Dt,gradientMap:ct,opaque:y.transparent===!1&&y.blending===js&&y.alphaToCoverage===!1,alphaMap:gt,alphaTest:Pt,alphaHash:kt,combine:y.combine,mapUv:_t&&_(y.map.channel),aoMapUv:z&&_(y.aoMap.channel),lightMapUv:oe&&_(y.lightMap.channel),bumpMapUv:Vt&&_(y.bumpMap.channel),normalMapUv:Gt&&_(y.normalMap.channel),displacementMapUv:Ct&&_(y.displacementMap.channel),emissiveMapUv:Qt&&_(y.emissiveMap.channel),metalnessMapUv:Bt&&_(y.metalnessMap.channel),roughnessMapUv:C&&_(y.roughnessMap.channel),anisotropyMapUv:q&&_(y.anisotropyMap.channel),clearcoatMapUv:ht&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Et&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(y.sheenRoughnessMap.channel),specularMapUv:ee&&_(y.specularMap.channel),specularColorMapUv:Jt&&_(y.specularColorMap.channel),specularIntensityMapUv:ie&&_(y.specularIntensityMap.channel),transmissionMapUv:j&&_(y.transmissionMap.channel),thicknessMapUv:Dt&&_(y.thicknessMap.channel),alphaMapUv:gt&&_(y.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(Gt||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!st.attributes.uv&&(_t||gt),fog:!!tt,useFog:y.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:G,skinning:V.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:ut,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:_t&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===Re,decodeVideoTextureEmissive:Qt&&y.emissiveMap.isVideoTexture===!0&&pe.getTransfer(y.emissiveMap.colorSpace)===Re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pe,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:se&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&y.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)v.push(N),v.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(b(v,y),S(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function b(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let v=g[y.type],N;if(v){let H=ai[v];N=Ap.clone(H.uniforms)}else N=y.uniforms;return N}function F(y,v){let N;for(let H=0,V=h.length;H<V;H++){let tt=h[H];if(tt.cacheKey===v){N=tt,++N.usedTimes;break}}return N===void 0&&(N=new U_(i,v,y,r),h.push(N)),N}function P(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function L(y){l.remove(y)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:F,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:D}}function O_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function F_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Du(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||F_),n.length>1&&n.sort(f||Du),s.length>1&&s.sort(f||Du)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function B_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Uu,i.set(n,[o])):s>=r.length?(o=new Uu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new vt};break;case"SpotLight":e={position:new B,direction:new B,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function W_(i){let t=new z_,e=G_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ae,o=new ae;function a(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,S=0,x=0,F=0,P=0,L=0;c.sort(H_);for(let y=0,v=c.length;y<v;y++){let N=c[y],H=N.color,V=N.intensity,tt=N.distance,st=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=H.r*V,u+=H.g*V,f+=H.b*V;else if(N.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(N.sh.coefficients[et],V);L++}else if(N.isDirectionalLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let xt=N.shadow,rt=e.get(N);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,n.directionalShadow[d]=rt,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=N.shadow.matrix,b++}n.directional[d]=et,d++}else if(N.isSpotLight){let et=t.get(N);et.position.setFromMatrixPosition(N.matrixWorld),et.color.copy(H).multiplyScalar(V),et.distance=tt,et.coneCos=Math.cos(N.angle),et.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),et.decay=N.decay,n.spot[_]=et;let xt=N.shadow;if(N.map&&(n.spotLightMap[F]=N.map,F++,xt.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[_]=xt.matrix,N.castShadow){let rt=e.get(N);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,n.spotShadow[_]=rt,n.spotShadowMap[_]=st,x++}_++}else if(N.isRectAreaLight){let et=t.get(N);et.color.copy(H).multiplyScalar(V),et.halfWidth.set(N.width*.5,0,0),et.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=et,m++}else if(N.isPointLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),et.distance=N.distance,et.decay=N.decay,N.castShadow){let xt=N.shadow,rt=e.get(N);rt.shadowIntensity=xt.intensity,rt.shadowBias=xt.bias,rt.shadowNormalBias=xt.normalBias,rt.shadowRadius=xt.radius,rt.shadowMapSize=xt.mapSize,rt.shadowCameraNear=xt.camera.near,rt.shadowCameraFar=xt.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=et,g++}else if(N.isHemisphereLight){let et=t.get(N);et.skyColor.copy(N.color).multiplyScalar(V),et.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[p]=et,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==F||D.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+F-P,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,D.directionalLength=d,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=F,D.numLightProbes=L,n.version=V_++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let S=c[p];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Nu(i){let t=new W_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function j_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nu(i),t.set(s,[a])):r>=o.length?(a=new Nu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var oc=class extends Rn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ac=class extends Rn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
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
}`;function q_(i,t,e){let n=new zr,s=new Ht,r=new Ht,o=new Se,a=new oc({depthPacking:Fd}),l=new ac,c={},h=e.maxTextureSize,u={[ci]:En,[En]:ci,[Pe]:Pe},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:X_,fragmentShader:Y_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nf;let p=this.type;this.render=function(P,L,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Yi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=p!==bi&&this.type===bi,tt=p===bi&&this.type!==bi;for(let st=0,et=P.length;st<et;st++){let xt=P[st],rt=xt.shadow;if(rt===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(rt.autoUpdate===!1&&rt.needsUpdate===!1)continue;s.copy(rt.mapSize);let St=rt.getFrameExtents();if(s.multiply(St),r.copy(rt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,rt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,rt.mapSize.y=r.y)),rt.map===null||V===!0||tt===!0){let Ut=this.type!==bi?{minFilter:pn,magFilter:pn}:{};rt.map!==null&&rt.map.dispose(),rt.map=new ni(s.x,s.y,Ut),rt.map.texture.name=xt.name+".shadowMap",rt.camera.updateProjectionMatrix()}i.setRenderTarget(rt.map),i.clear();let wt=rt.getViewportCount();for(let Ut=0;Ut<wt;Ut++){let ut=rt.getViewport(Ut);o.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),H.viewport(o),rt.updateMatrices(xt,Ut),n=rt.getFrustum(),x(L,D,rt.camera,xt,this.type)}rt.isPointLightShadow!==!0&&this.type===bi&&b(rt,D),rt.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,N)};function b(P,L){let D=t.update(_);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,D,f,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,D,d,_,null)}function S(P,L,D,y){let v=null,N=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)v=N;else if(v=D.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let H=v.uuid,V=L.uuid,tt=c[H];tt===void 0&&(tt={},c[H]=tt);let st=tt[V];st===void 0&&(st=v.clone(),tt[V]=st,L.addEventListener("dispose",F)),v=st}if(v.visible=L.visible,v.wireframe=L.wireframe,y===bi?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:u[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let H=i.properties.get(v);H.light=D}return v}function x(P,L,D,y,v){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===bi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);let V=t.update(P),tt=P.material;if(Array.isArray(tt)){let st=V.groups;for(let et=0,xt=st.length;et<xt;et++){let rt=st[et],St=tt[rt.materialIndex];if(St&&St.visible){let wt=S(P,St,y,v);P.onBeforeShadow(i,P,L,D,V,wt,rt),i.renderBufferDirect(D,null,V,wt,P,rt),P.onAfterShadow(i,P,L,D,V,wt,rt)}}}else if(tt.visible){let st=S(P,tt,y,v);P.onBeforeShadow(i,P,L,D,V,st,null),i.renderBufferDirect(D,null,V,st,P,null),P.onAfterShadow(i,P,L,D,V,st,null)}}let H=P.children;for(let V=0,tt=H.length;V<tt;V++)x(H[V],L,D,y,v)}function F(P){P.target.removeEventListener("dispose",F);for(let D in c){let y=c[D],v=P.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var Z_={[dl]:pl,[ml]:xl,[gl]:yl,[Zs]:_l,[pl]:dl,[xl]:ml,[yl]:gl,[_l]:Zs};function K_(i,t){function e(){let j=!1,Dt=new Se,ct=null,gt=new Se(0,0,0,0);return{setMask:function(Pt){ct!==Pt&&!j&&(i.colorMask(Pt,Pt,Pt,Pt),ct=Pt)},setLocked:function(Pt){j=Pt},setClear:function(Pt,kt,se,Le,Xe){Xe===!0&&(Pt*=Le,kt*=Le,se*=Le),Dt.set(Pt,kt,se,Le),gt.equals(Dt)===!1&&(i.clearColor(Pt,kt,se,Le),gt.copy(Dt))},reset:function(){j=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let j=!1,Dt=!1,ct=null,gt=null,Pt=null;return{setReversed:function(kt){if(Dt!==kt){let se=t.get("EXT_clip_control");Dt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let Le=Pt;Pt=null,this.setClear(Le)}Dt=kt},getReversed:function(){return Dt},setTest:function(kt){kt?R(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(kt){ct!==kt&&!j&&(i.depthMask(kt),ct=kt)},setFunc:function(kt){if(Dt&&(kt=Z_[kt]),gt!==kt){switch(kt){case dl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=kt}},setLocked:function(kt){j=kt},setClear:function(kt){Pt!==kt&&(Dt&&(kt=1-kt),i.clearDepth(kt),Pt=kt)},reset:function(){j=!1,ct=null,gt=null,Pt=null,Dt=!1}}}function s(){let j=!1,Dt=null,ct=null,gt=null,Pt=null,kt=null,se=null,Le=null,Xe=null;return{setTest:function(ge){j||(ge?R(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function(ge){Dt!==ge&&!j&&(i.stencilMask(ge),Dt=ge)},setFunc:function(ge,bn,Tn){(ct!==ge||gt!==bn||Pt!==Tn)&&(i.stencilFunc(ge,bn,Tn),ct=ge,gt=bn,Pt=Tn)},setOp:function(ge,bn,Tn){(kt!==ge||se!==bn||Le!==Tn)&&(i.stencilOp(ge,bn,Tn),kt=ge,se=bn,Le=Tn)},setLocked:function(ge){j=ge},setClear:function(ge){Xe!==ge&&(i.clearStencil(ge),Xe=ge)},reset:function(){j=!1,Dt=null,ct=null,gt=null,Pt=null,kt=null,se=null,Le=null,Xe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,S=null,x=null,F=null,P=null,L=new vt(0,0,0),D=0,y=!1,v=null,N=null,H=null,V=null,tt=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,xt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),et=xt>=1):rt.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),et=xt>=2);let St=null,wt={},Ut=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),$=new Se().fromArray(Ut),E=new Se().fromArray(ut);function I(j,Dt,ct,gt){let Pt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(j,kt),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<ct;se++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Dt,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Dt+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return kt}let U={};U[i.TEXTURE_2D]=I(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=I(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=I(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=I(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),R(i.DEPTH_TEST),o.setFunc(Zs),Vt(!1),Gt(kh),R(i.CULL_FACE),z(Yi);function R(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function G(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function Z(j,Dt){return u[j]!==Dt?(i.bindFramebuffer(j,Dt),u[j]=Dt,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Dt),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Dt),!0):!1}function J(j,Dt){let ct=d,gt=!1;if(j){ct=f.get(Dt),ct===void 0&&(ct=[],f.set(Dt,ct));let Pt=j.textures;if(ct.length!==Pt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,se=Pt.length;kt<se;kt++)ct[kt]=i.COLOR_ATTACHMENT0+kt;ct.length=Pt.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function _t(j){return g!==j?(i.useProgram(j),g=j,!0):!1}let lt={[ps]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[hd]:i.FUNC_REVERSE_SUBTRACT};lt[ud]=i.MIN,lt[fd]=i.MAX;let Lt={[dd]:i.ZERO,[pd]:i.ONE,[md]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[_d]:i.DST_ALPHA,[gd]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[vd]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[bd]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function z(j,Dt,ct,gt,Pt,kt,se,Le,Xe,ge){if(j===Yi){_===!0&&(G(i.BLEND),_=!1);return}if(_===!1&&(R(i.BLEND),_=!0),j!==ld){if(j!==m||ge!==y){if((p!==ps||x!==ps)&&(i.blendEquation(i.FUNC_ADD),p=ps,x=ps),ge)switch(j){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}b=null,S=null,F=null,P=null,L.set(0,0,0),D=0,m=j,y=ge}return}Pt=Pt||Dt,kt=kt||ct,se=se||gt,(Dt!==p||Pt!==x)&&(i.blendEquationSeparate(lt[Dt],lt[Pt]),p=Dt,x=Pt),(ct!==b||gt!==S||kt!==F||se!==P)&&(i.blendFuncSeparate(Lt[ct],Lt[gt],Lt[kt],Lt[se]),b=ct,S=gt,F=kt,P=se),(Le.equals(L)===!1||Xe!==D)&&(i.blendColor(Le.r,Le.g,Le.b,Xe),L.copy(Le),D=Xe),m=j,y=!1}function oe(j,Dt){j.side===Pe?G(i.CULL_FACE):R(i.CULL_FACE);let ct=j.side===En;Dt&&(ct=!ct),Vt(ct),j.blending===js&&j.transparent===!1?z(Yi):z(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let gt=j.stencilWrite;a.setTest(gt),gt&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Qt(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(j){v!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),v=j)}function Gt(j){j!==od?(R(i.CULL_FACE),j!==N&&(j===kh?i.cullFace(i.BACK):j===ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),N=j}function Ct(j){j!==H&&(et&&i.lineWidth(j),H=j)}function Qt(j,Dt,ct){j?(R(i.POLYGON_OFFSET_FILL),(V!==Dt||tt!==ct)&&(i.polygonOffset(Dt,ct),V=Dt,tt=ct)):G(i.POLYGON_OFFSET_FILL)}function Bt(j){j?R(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function C(j){j===void 0&&(j=i.TEXTURE0+st-1),St!==j&&(i.activeTexture(j),St=j)}function w(j,Dt,ct){ct===void 0&&(St===null?ct=i.TEXTURE0+st-1:ct=St);let gt=wt[ct];gt===void 0&&(gt={type:void 0,texture:void 0},wt[ct]=gt),(gt.type!==j||gt.texture!==Dt)&&(St!==ct&&(i.activeTexture(ct),St=ct),i.bindTexture(j,Dt||U[j]),gt.type=j,gt.texture=Dt)}function Q(){let j=wt[St];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function M(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function k(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ot(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function q(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Et(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Kt(j){$.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),$.copy(j))}function Tt(j){E.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),E.copy(j))}function ee(j,Dt){let ct=c.get(Dt);ct===void 0&&(ct=new WeakMap,c.set(Dt,ct));let gt=ct.get(j);gt===void 0&&(gt=i.getUniformBlockIndex(Dt,j.name),ct.set(j,gt))}function Jt(j,Dt){let gt=c.get(Dt).get(j);l.get(Dt)!==gt&&(i.uniformBlockBinding(Dt,gt,j.__bindingPointIndex),l.set(Dt,gt))}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},St=null,wt={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,S=null,x=null,F=null,P=null,L=new vt(0,0,0),D=0,y=!1,v=null,N=null,H=null,V=null,tt=null,$.set(0,0,i.canvas.width,i.canvas.height),E.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:R,disable:G,bindFramebuffer:Z,drawBuffers:J,useProgram:_t,setBlending:z,setMaterial:oe,setFlipSided:Vt,setCullFace:Gt,setLineWidth:Ct,setPolygonOffset:Qt,setScissorTest:Bt,activeTexture:C,bindTexture:w,unbindTexture:Q,compressedTexImage2D:ft,compressedTexImage3D:M,texImage2D:dt,texImage3D:bt,updateUBOMapping:ee,uniformBlockBinding:Jt,texStorage2D:Et,texStorage3D:at,texSubImage2D:k,texSubImage3D:ot,compressedTexSubImage2D:q,compressedTexSubImage3D:ht,scissor:Kt,viewport:Tt,reset:ie}}function ku(i,t,e,n){let s=J_(n);switch(e){case lf:return i*t;case hf:return i*t;case uf:return i*t*2;case Pc:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case ff:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case cf:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case Uc:return i*t*4/s.components*s.byteLength;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case Sl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Al:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fo:case Hl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case df:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xl:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J_(i){switch(i){case ei:case rf:return{byteLength:1,components:1};case Fr:case of:case Ss:return{byteLength:2,components:1};case Cc:case Ic:return{byteLength:2,components:4};case _s:case Rc:case $n:return{byteLength:4,components:1};case af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function $_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return d?new OffscreenCanvas(C,w):Br("canvas")}function _(C,w,Q){let ft=1,M=Bt(C);if((M.width>Q||M.height>Q)&&(ft=Q/Math.max(M.width,M.height)),ft<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let k=Math.floor(ft*M.width),ot=Math.floor(ft*M.height);u===void 0&&(u=g(k,ot));let q=w?g(k,ot):u;return q.width=k,q.height=ot,q.getContext("2d").drawImage(C,0,0,k,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+k+"x"+ot+")."),q}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,w,Q,ft,M=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let k=w;if(w===i.RED&&(Q===i.FLOAT&&(k=i.R32F),Q===i.HALF_FLOAT&&(k=i.R16F),Q===i.UNSIGNED_BYTE&&(k=i.R8)),w===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(k=i.R8UI),Q===i.UNSIGNED_SHORT&&(k=i.R16UI),Q===i.UNSIGNED_INT&&(k=i.R32UI),Q===i.BYTE&&(k=i.R8I),Q===i.SHORT&&(k=i.R16I),Q===i.INT&&(k=i.R32I)),w===i.RG&&(Q===i.FLOAT&&(k=i.RG32F),Q===i.HALF_FLOAT&&(k=i.RG16F),Q===i.UNSIGNED_BYTE&&(k=i.RG8)),w===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(k=i.RG8UI),Q===i.UNSIGNED_SHORT&&(k=i.RG16UI),Q===i.UNSIGNED_INT&&(k=i.RG32UI),Q===i.BYTE&&(k=i.RG8I),Q===i.SHORT&&(k=i.RG16I),Q===i.INT&&(k=i.RG32I)),w===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(k=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(k=i.RGB16UI),Q===i.UNSIGNED_INT&&(k=i.RGB32UI),Q===i.BYTE&&(k=i.RGB8I),Q===i.SHORT&&(k=i.RGB16I),Q===i.INT&&(k=i.RGB32I)),w===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),Q===i.UNSIGNED_INT&&(k=i.RGBA32UI),Q===i.BYTE&&(k=i.RGBA8I),Q===i.SHORT&&(k=i.RGBA16I),Q===i.INT&&(k=i.RGBA32I)),w===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),w===i.RGBA){let ot=M?_a:pe.getTransfer(ft);Q===i.FLOAT&&(k=i.RGBA32F),Q===i.HALF_FLOAT&&(k=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(k=ot===Re?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function x(C,w){let Q;return C?w===null||w===_s||w===$s?Q=i.DEPTH24_STENCIL8:w===$n?Q=i.DEPTH32F_STENCIL8:w===Fr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_s||w===$s?Q=i.DEPTH_COMPONENT24:w===$n?Q=i.DEPTH_COMPONENT32F:w===Fr&&(Q=i.DEPTH_COMPONENT16),Q}function F(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==An?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function P(C){let w=C.target;w.removeEventListener("dispose",P),D(w),w.isVideoTexture&&h.delete(w)}function L(C){let w=C.target;w.removeEventListener("dispose",L),v(w)}function D(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Q=C.source,ft=f.get(Q);if(ft){let M=ft[w.__cacheKey];M.usedTimes--,M.usedTimes===0&&y(C),Object.keys(ft).length===0&&f.delete(Q)}n.remove(C)}function y(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Q=C.source,ft=f.get(Q);delete ft[w.__cacheKey],o.memory.textures--}function v(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let M=0;M<w.__webglFramebuffer[ft].length;M++)i.deleteFramebuffer(w.__webglFramebuffer[ft][M]);else i.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ft]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=C.textures;for(let ft=0,M=Q.length;ft<M;ft++){let k=n.get(Q[ft]);k.__webglTexture&&(i.deleteTexture(k.__webglTexture),o.memory.textures--),n.remove(Q[ft])}n.remove(C)}let N=0;function H(){N=0}function V(){let C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function tt(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function st(C,w){let Q=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){let ft=C.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(Q,C,w);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+w)}function et(C,w){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){E(Q,C,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+w)}function xt(C,w){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){E(Q,C,w);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+w)}function rt(C,w){let Q=n.get(C);if(C.version>0&&Q.__version!==C.version){I(Q,C,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+w)}let St={[ti]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},wt={[pn]:i.NEAREST,[Ec]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Dr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Ut={[zd]:i.NEVER,[Xd]:i.ALWAYS,[Gd]:i.LESS,[mf]:i.LEQUAL,[Vd]:i.EQUAL,[jd]:i.GEQUAL,[Hd]:i.GREATER,[Wd]:i.NOTEQUAL};function ut(C,w){if(w.type===$n&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===An||w.magFilter===Dr||w.magFilter===Hs||w.magFilter===li||w.minFilter===An||w.minFilter===Dr||w.minFilter===Hs||w.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,St[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,St[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,St[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,wt[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,wt[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pn||w.minFilter!==Hs&&w.minFilter!==li||w.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $(C,w){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P));let ft=w.source,M=f.get(ft);M===void 0&&(M={},f.set(ft,M));let k=tt(w);if(k!==C.__cacheKey){M[k]===void 0&&(M[k]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),M[k].usedTimes++;let ot=M[C.__cacheKey];ot!==void 0&&(M[C.__cacheKey].usedTimes--,ot.usedTimes===0&&y(w)),C.__cacheKey=k,C.__webglTexture=M[k].texture}return Q}function E(C,w,Q){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);let M=$(C,w),k=w.source;e.bindTexture(ft,C.__webglTexture,i.TEXTURE0+Q);let ot=n.get(k);if(k.version!==ot.__version||M===!0){e.activeTexture(i.TEXTURE0+Q);let q=pe.getPrimaries(pe.workingColorSpace),ht=w.colorSpace===ji?null:pe.getPrimaries(w.colorSpace),Et=w.colorSpace===ji||q===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let at=_(w.image,!1,s.maxTextureSize);at=Qt(w,at);let dt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),Kt=S(w.internalFormat,dt,bt,w.colorSpace,w.isVideoTexture);ut(ft,w);let Tt,ee=w.mipmaps,Jt=w.isVideoTexture!==!0,ie=ot.__version===void 0||M===!0,j=k.dataReady,Dt=F(w,at);if(w.isDepthTexture)Kt=x(w.format===Qs,w.type),ie&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Kt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Kt,at.width,at.height,0,dt,bt,null));else if(w.isDataTexture)if(ee.length>0){Jt&&ie&&e.texStorage2D(i.TEXTURE_2D,Dt,Kt,ee[0].width,ee[0].height);for(let ct=0,gt=ee.length;ct<gt;ct++)Tt=ee[ct],Jt?j&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Tt.width,Tt.height,dt,bt,Tt.data):e.texImage2D(i.TEXTURE_2D,ct,Kt,Tt.width,Tt.height,0,dt,bt,Tt.data);w.generateMipmaps=!1}else Jt?(ie&&e.texStorage2D(i.TEXTURE_2D,Dt,Kt,at.width,at.height),j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,dt,bt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,at.width,at.height,0,dt,bt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Jt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Kt,ee[0].width,ee[0].height,at.depth);for(let ct=0,gt=ee.length;ct<gt;ct++)if(Tt=ee[ct],w.format!==Vn)if(dt!==null)if(Jt){if(j)if(w.layerUpdates.size>0){let Pt=ku(Tt.width,Tt.height,w.format,w.type);for(let kt of w.layerUpdates){let se=Tt.data.subarray(kt*Pt/Tt.data.BYTES_PER_ELEMENT,(kt+1)*Pt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,kt,Tt.width,Tt.height,1,dt,se)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Tt.width,Tt.height,at.depth,dt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Kt,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?j&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Tt.width,Tt.height,at.depth,dt,bt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Kt,Tt.width,Tt.height,at.depth,0,dt,bt,Tt.data)}else{Jt&&ie&&e.texStorage2D(i.TEXTURE_2D,Dt,Kt,ee[0].width,ee[0].height);for(let ct=0,gt=ee.length;ct<gt;ct++)Tt=ee[ct],w.format!==Vn?dt!==null?Jt?j&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Tt.width,Tt.height,dt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?j&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Tt.width,Tt.height,dt,bt,Tt.data):e.texImage2D(i.TEXTURE_2D,ct,Kt,Tt.width,Tt.height,0,dt,bt,Tt.data)}else if(w.isDataArrayTexture)if(Jt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Kt,at.width,at.height,at.depth),j)if(w.layerUpdates.size>0){let ct=ku(at.width,at.height,w.format,w.type);for(let gt of w.layerUpdates){let Pt=at.data.subarray(gt*ct/at.data.BYTES_PER_ELEMENT,(gt+1)*ct/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,at.width,at.height,1,dt,bt,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,dt,bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,at.width,at.height,at.depth,0,dt,bt,at.data);else if(w.isData3DTexture)Jt?(ie&&e.texStorage3D(i.TEXTURE_3D,Dt,Kt,at.width,at.height,at.depth),j&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,dt,bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,at.width,at.height,at.depth,0,dt,bt,at.data);else if(w.isFramebufferTexture){if(ie)if(Jt)e.texStorage2D(i.TEXTURE_2D,Dt,Kt,at.width,at.height);else{let ct=at.width,gt=at.height;for(let Pt=0;Pt<Dt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,Kt,ct,gt,0,dt,bt,null),ct>>=1,gt>>=1}}else if(ee.length>0){if(Jt&&ie){let ct=Bt(ee[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Kt,ct.width,ct.height)}for(let ct=0,gt=ee.length;ct<gt;ct++)Tt=ee[ct],Jt?j&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,dt,bt,Tt):e.texImage2D(i.TEXTURE_2D,ct,Kt,dt,bt,Tt);w.generateMipmaps=!1}else if(Jt){if(ie){let ct=Bt(at);e.texStorage2D(i.TEXTURE_2D,Dt,Kt,ct.width,ct.height)}j&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,bt,at)}else e.texImage2D(i.TEXTURE_2D,0,Kt,dt,bt,at);m(w)&&p(ft),ot.__version=k.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function I(C,w,Q){if(w.image.length!==6)return;let ft=$(C,w),M=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Q);let k=n.get(M);if(M.version!==k.__version||ft===!0){e.activeTexture(i.TEXTURE0+Q);let ot=pe.getPrimaries(pe.workingColorSpace),q=w.colorSpace===ji?null:pe.getPrimaries(w.colorSpace),ht=w.colorSpace===ji||ot===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Et=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,dt=[];for(let gt=0;gt<6;gt++)!Et&&!at?dt[gt]=_(w.image[gt],!0,s.maxCubemapSize):dt[gt]=at?w.image[gt].image:w.image[gt],dt[gt]=Qt(w,dt[gt]);let bt=dt[0],Kt=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),ee=S(w.internalFormat,Kt,Tt,w.colorSpace),Jt=w.isVideoTexture!==!0,ie=k.__version===void 0||ft===!0,j=M.dataReady,Dt=F(w,bt);ut(i.TEXTURE_CUBE_MAP,w);let ct;if(Et){Jt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ee,bt.width,bt.height);for(let gt=0;gt<6;gt++){ct=dt[gt].mipmaps;for(let Pt=0;Pt<ct.length;Pt++){let kt=ct[Pt];w.format!==Vn?Kt!==null?Jt?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,0,0,kt.width,kt.height,Kt,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,ee,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,0,0,kt.width,kt.height,Kt,Tt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt,ee,kt.width,kt.height,0,Kt,Tt,kt.data)}}}else{if(ct=w.mipmaps,Jt&&ie){ct.length>0&&Dt++;let gt=Bt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,ee,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(at){Jt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,dt[gt].width,dt[gt].height,Kt,Tt,dt[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,dt[gt].width,dt[gt].height,0,Kt,Tt,dt[gt].data);for(let Pt=0;Pt<ct.length;Pt++){let se=ct[Pt].image[gt].image;Jt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,0,0,se.width,se.height,Kt,Tt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,ee,se.width,se.height,0,Kt,Tt,se.data)}}else{Jt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Kt,Tt,dt[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ee,Kt,Tt,dt[gt]);for(let Pt=0;Pt<ct.length;Pt++){let kt=ct[Pt];Jt?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,0,0,Kt,Tt,kt.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Pt+1,ee,Kt,Tt,kt.image[gt])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),k.__version=M.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function U(C,w,Q,ft,M,k){let ot=r.convert(Q.format,Q.colorSpace),q=r.convert(Q.type),ht=S(Q.internalFormat,ot,q,Q.colorSpace),Et=n.get(w),at=n.get(Q);if(at.__renderTarget=w,!Et.__hasExternalTextures){let dt=Math.max(1,w.width>>k),bt=Math.max(1,w.height>>k);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?e.texImage3D(M,k,ht,dt,bt,w.depth,0,ot,q,null):e.texImage2D(M,k,ht,dt,bt,0,ot,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,M,at.__webglTexture,0,Vt(w)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,M,at.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function R(C,w,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ft=w.depthTexture,M=ft&&ft.isDepthTexture?ft.type:null,k=x(w.stencilBuffer,M),ot=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=Vt(w);Gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,k,w.width,w.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,k,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,k,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,C)}else{let ft=w.textures;for(let M=0;M<ft.length;M++){let k=ft[M],ot=r.convert(k.format,k.colorSpace),q=r.convert(k.type),ht=S(k.internalFormat,ot,q,k.colorSpace),Et=Vt(w);Q&&Gt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,ht,w.width,w.height):Gt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,ht,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ht,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(w.depthTexture);ft.__renderTarget=w,(!ft.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),st(w.depthTexture,0);let M=ft.__webglTexture,k=Vt(w);if(w.depthTexture.format===Xs)Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,M,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,M,0);else if(w.depthTexture.format===Qs)Gt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,M,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,M,0);else throw new Error("Unknown depthTexture format")}function Z(C){let w=n.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ft=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let M=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",M)};ft.addEventListener("dispose",M),w.__depthDisposeCallback=M}w.__boundDepthTexture=ft}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");G(w.__webglFramebuffer,C)}else if(Q){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),R(w.__webglDepthbuffer[ft],C,!1);else{let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,k)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),R(w.__webglDepthbuffer,C,!1);else{let ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,M=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,M),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,M)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function J(C,w,Q){let ft=n.get(C);w!==void 0&&U(ft.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Z(C)}function _t(C){let w=C.texture,Q=n.get(C),ft=n.get(w);C.addEventListener("dispose",L);let M=C.textures,k=C.isWebGLCubeRenderTarget===!0,ot=M.length>1;if(ot||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,o.memory.textures++),k){Q.__webglFramebuffer=[];for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer[q]=[];for(let ht=0;ht<w.mipmaps.length;ht++)Q.__webglFramebuffer[q][ht]=i.createFramebuffer()}else Q.__webglFramebuffer[q]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let q=0;q<w.mipmaps.length;q++)Q.__webglFramebuffer[q]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(ot)for(let q=0,ht=M.length;q<ht;q++){let Et=n.get(M[q]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Gt(C)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let q=0;q<M.length;q++){let ht=M[q];Q.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[q]);let Et=r.convert(ht.format,ht.colorSpace),at=r.convert(ht.type),dt=S(ht.internalFormat,Et,at,ht.colorSpace,C.isXRRenderTarget===!0),bt=Vt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,Q.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),R(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let q=0;q<6;q++)if(w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)U(Q.__webglFramebuffer[q][ht],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ht);else U(Q.__webglFramebuffer[q],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let q=0,ht=M.length;q<ht;q++){let Et=M[q],at=n.get(Et);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),ut(i.TEXTURE_2D,Et),U(Q.__webglFramebuffer,C,Et,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,0),m(Et)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,ft.__webglTexture),ut(q,w),w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)U(Q.__webglFramebuffer[ht],C,w,i.COLOR_ATTACHMENT0,q,ht);else U(Q.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,q,0);m(w)&&p(q),e.unbindTexture()}C.depthBuffer&&Z(C)}function lt(C){let w=C.textures;for(let Q=0,ft=w.length;Q<ft;Q++){let M=w[Q];if(m(M)){let k=b(C),ot=n.get(M).__webglTexture;e.bindTexture(k,ot),p(k),e.unbindTexture()}}}let Lt=[],z=[];function oe(C){if(C.samples>0){if(Gt(C)===!1){let w=C.textures,Q=C.width,ft=C.height,M=i.COLOR_BUFFER_BIT,k=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(C),q=w.length>1;if(q)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);let Et=n.get(w[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,Q,ft,0,0,Q,ft,M,i.NEAREST),l===!0&&(Lt.length=0,z.length=0,Lt.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Lt.push(k),z.push(k),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);let Et=n.get(w[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Vt(C){return Math.min(s.maxSamples,C.samples)}function Gt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ct(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Qt(C,w){let Q=C.colorSpace,ft=C.format,M=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Q!==gn&&Q!==ji&&(pe.getTransfer(Q)===Re?(ft!==Vn||M!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),w}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.setTexture2D=st,this.setTexture2DArray=et,this.setTexture3D=xt,this.setTextureCube=rt,this.rebindTextures=J,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=U,this.useMultisampledRTT=Gt}function Q_(i,t){function e(n,s=ji){let r,o=pe.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Cc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===af)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return i.BYTE;if(n===of)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===cf)return i.RGB;if(n===Vn)return i.RGBA;if(n===hf)return i.LUMINANCE;if(n===uf)return i.LUMINANCE_ALPHA;if(n===Xs)return i.DEPTH_COMPONENT;if(n===Qs)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===ff)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Uo||n===No||n===ko||n===Oo)if(o===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===bl||n===Tl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===El||n===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===El)return o===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===kl||n===Ol||n===Fl||n===Bl||n===zl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ll)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return o===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Hl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fo)return o===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===df||n===jl||n===Xl||n===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lc=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}},tx={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:ex,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hc=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=new cc,m=e.getContextAttributes(),p=null,b=null,S=[],x=[],F=new Ht,P=null,L=new Je;L.viewport=new Se;let D=new Je;D.viewport=new Se;let y=[L,D],v=new lc,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let I=S[E];return I===void 0&&(I=new kr,S[E]=I),I.getTargetRaySpace()},this.getControllerGrip=function(E){let I=S[E];return I===void 0&&(I=new kr,S[E]=I),I.getGripSpace()},this.getHand=function(E){let I=S[E];return I===void 0&&(I=new kr,S[E]=I),I.getHandSpace()};function V(E){let I=x.indexOf(E.inputSource);if(I===-1)return;let U=S[I];U!==void 0&&(U.update(E.inputSource,E.frame,c||o),U.dispatchEvent({type:E.type,data:E.inputSource}))}function tt(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",st);for(let E=0;E<S.length;E++){let I=x[E];I!==null&&(x[E]=null,S[E].disconnect(I))}N=null,H=null,_.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){a=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let I={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,I),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ni(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let I=null,U=null,R=null;m.depth&&(R=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,I=m.stencil?Qs:Xs,U=m.stencil?$s:_s);let G={colorFormat:e.RGBA8,depthFormat:R,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(G),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new ni(f.textureWidth,f.textureHeight,{format:Vn,type:ei,depthTexture:new sr(f.textureWidth,f.textureHeight,U,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function st(E){for(let I=0;I<E.removed.length;I++){let U=E.removed[I],R=x.indexOf(U);R>=0&&(x[R]=null,S[R].disconnect(U))}for(let I=0;I<E.added.length;I++){let U=E.added[I],R=x.indexOf(U);if(R===-1){for(let Z=0;Z<S.length;Z++)if(Z>=x.length){x.push(U),R=Z;break}else if(x[Z]===null){x[Z]=U,R=Z;break}if(R===-1)break}let G=S[R];G&&G.connect(U)}}let et=new B,xt=new B;function rt(E,I,U){et.setFromMatrixPosition(I.matrixWorld),xt.setFromMatrixPosition(U.matrixWorld);let R=et.distanceTo(xt),G=I.projectionMatrix.elements,Z=U.projectionMatrix.elements,J=G[14]/(G[10]-1),_t=G[14]/(G[10]+1),lt=(G[9]+1)/G[5],Lt=(G[9]-1)/G[5],z=(G[8]-1)/G[0],oe=(Z[8]+1)/Z[0],Vt=J*z,Gt=J*oe,Ct=R/(-z+oe),Qt=Ct*-z;if(I.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(Qt),E.translateZ(Ct),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),G[10]===-1)E.projectionMatrix.copy(I.projectionMatrix),E.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let Bt=J+Ct,C=_t+Ct,w=Vt-Qt,Q=Gt+(R-Qt),ft=lt*_t/C*Bt,M=Lt*_t/C*Bt;E.projectionMatrix.makePerspective(w,Q,ft,M,Bt,C),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function St(E,I){I===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(I.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let I=E.near,U=E.far;_.texture!==null&&(_.depthNear>0&&(I=_.depthNear),_.depthFar>0&&(U=_.depthFar)),v.near=D.near=L.near=I,v.far=D.far=L.far=U,(N!==v.near||H!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),N=v.near,H=v.far),L.layers.mask=E.layers.mask|2,D.layers.mask=E.layers.mask|4,v.layers.mask=L.layers.mask|D.layers.mask;let R=E.parent,G=v.cameras;St(v,R);for(let Z=0;Z<G.length;Z++)St(G[Z],R);G.length===2?rt(v,L,D):v.projectionMatrix.copy(L.projectionMatrix),wt(E,v,R)};function wt(E,I,U){U===null?E.matrix.copy(I.matrixWorld):(E.matrix.copy(U.matrixWorld),E.matrix.invert(),E.matrix.multiply(I.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(I.projectionMatrix),E.projectionMatrixInverse.copy(I.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=nr*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(E){l=E,f!==null&&(f.fixedFoveation=E),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=E)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Ut=null;function ut(E,I){if(h=I.getViewerPose(c||o),g=I,h!==null){let U=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let R=!1;U.length!==v.cameras.length&&(v.cameras.length=0,R=!0);for(let Z=0;Z<U.length;Z++){let J=U[Z],_t=null;if(d!==null)_t=d.getViewport(J);else{let Lt=u.getViewSubImage(f,J);_t=Lt.viewport,Z===0&&(t.setRenderTargetTextures(b,Lt.colorTexture,f.ignoreDepthValues?void 0:Lt.depthStencilTexture),t.setRenderTarget(b))}let lt=y[Z];lt===void 0&&(lt=new Je,lt.layers.enable(Z),lt.viewport=new Se,y[Z]=lt),lt.matrix.fromArray(J.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(J.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(_t.x,_t.y,_t.width,_t.height),Z===0&&(v.matrix.copy(lt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),R===!0&&v.cameras.push(lt)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")){let Z=u.getDepthInformation(U[0]);Z&&Z.isValid&&Z.texture&&_.init(t,Z,s.renderState)}}for(let U=0;U<S.length;U++){let R=x[U],G=S[U];R!==null&&G!==void 0&&G.update(R,I,c||o)}Ut&&Ut(E,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),g=null}let $=new yf;$.setAnimationLoop(ut),this.setAnimationLoop=function(E){Ut=E},this.dispose=function(){}}},fs=new ii,ix=new ae;function sx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===En&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===En&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),S=b.envMap,x=b.envMapRotation;S&&(m.envMap.value=S,fs.copy(x),fs.x*=-1,fs.y*=-1,fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(ix.makeRotationFromEuler(fs)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let x=S.program;n.uniformBlockBinding(b,x)}function c(b,S){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let F=S.program;n.updateUBOMapping(b,F);let P=t.render.frame;r[b.id]!==P&&(f(b),r[b.id]=P)}function h(b){let S=u();b.__bindingPointIndex=S;let x=i.createBuffer(),F=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,F,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=s[b.id],x=b.uniforms,F=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let P=0,L=x.length;P<L;P++){let D=Array.isArray(x[P])?x[P]:[x[P]];for(let y=0,v=D.length;y<v;y++){let N=D[y];if(d(N,P,y,F)===!0){let H=N.__offset,V=Array.isArray(N.value)?N.value:[N.value],tt=0;for(let st=0;st<V.length;st++){let et=V[st],xt=_(et);typeof et=="number"||typeof et=="boolean"?(N.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,H+tt,N.__data)):et.isMatrix3?(N.__data[0]=et.elements[0],N.__data[1]=et.elements[1],N.__data[2]=et.elements[2],N.__data[3]=0,N.__data[4]=et.elements[3],N.__data[5]=et.elements[4],N.__data[6]=et.elements[5],N.__data[7]=0,N.__data[8]=et.elements[6],N.__data[9]=et.elements[7],N.__data[10]=et.elements[8],N.__data[11]=0):(et.toArray(N.__data,tt),tt+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,S,x,F){let P=b.value,L=S+"_"+x;if(F[L]===void 0)return typeof P=="number"||typeof P=="boolean"?F[L]=P:F[L]=P.clone(),!0;{let D=F[L];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return F[L]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function g(b){let S=b.uniforms,x=0,F=16;for(let L=0,D=S.length;L<D;L++){let y=Array.isArray(S[L])?S[L]:[S[L]];for(let v=0,N=y.length;v<N;v++){let H=y[v],V=Array.isArray(H.value)?H.value:[H.value];for(let tt=0,st=V.length;tt<st;tt++){let et=V[tt],xt=_(et),rt=x%F,St=rt%xt.boundary,wt=rt+St;x+=St,wt!==0&&F-wt<xt.storage&&(x+=F-wt),H.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=xt.storage}}}let P=x%F;return P>0&&(x+=F-P),b.__size=x,b.__cache={},this}function _(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var qo=class{constructor(t={}){let{canvas:e=cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=qi,this.toneMappingExposure=1;let x=this,F=!1,P=0,L=0,D=null,y=-1,v=null,N=new Se,H=new Se,V=null,tt=new vt(0),st=0,et=e.width,xt=e.height,rt=1,St=null,wt=null,Ut=new Se(0,0,et,xt),ut=new Se(0,0,et,xt),$=!1,E=new zr,I=!1,U=!1,R=new ae,G=new ae,Z=new B,J=new Se,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Lt(){return D===null?rt:1}let z=n;function oe(T,W){return e.getContext(T,W)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),z===null){let W="webgl2";if(z=oe(W,T),z===null)throw oe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Vt,Gt,Ct,Qt,Bt,C,w,Q,ft,M,k,ot,q,ht,Et,at,dt,bt,Kt,Tt,ee,Jt,ie,j;function Dt(){Vt=new Mg(z),Vt.init(),Jt=new Q_(z,Vt),Gt=new mg(z,Vt,t,Jt),Ct=new K_(z,Vt),Gt.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),Qt=new Tg(z),Bt=new O_,C=new $_(z,Vt,Ct,Bt,Gt,Jt,Qt),w=new _g(x),Q=new vg(x),ft=new Pp(z),ie=new dg(z,ft),M=new Sg(z,ft,Qt,ie),k=new Ag(z,M,ft,Qt),Kt=new wg(z,Gt,C),at=new gg(Bt),ot=new k_(x,w,Q,Vt,Gt,ie,at),q=new sx(x,Bt),ht=new B_,Et=new j_(Vt),bt=new fg(x,w,Q,Ct,k,d,l),dt=new q_(x,k,Gt),j=new rx(z,Qt,Gt,Ct),Tt=new pg(z,Vt,Qt),ee=new bg(z,Vt,Qt),Qt.programs=ot.programs,x.capabilities=Gt,x.extensions=Vt,x.properties=Bt,x.renderLists=ht,x.shadowMap=dt,x.state=Ct,x.info=Qt}Dt();let ct=new hc(x,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=Vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(T){T!==void 0&&(rt=T,this.setSize(et,xt,!1))},this.getSize=function(T){return T.set(et,xt)},this.setSize=function(T,W,nt=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=T,xt=W,e.width=Math.floor(T*rt),e.height=Math.floor(W*rt),nt===!0&&(e.style.width=T+"px",e.style.height=W+"px"),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(et*rt,xt*rt).floor()},this.setDrawingBufferSize=function(T,W,nt){et=T,xt=W,rt=nt,e.width=Math.floor(T*nt),e.height=Math.floor(W*nt),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(Ut)},this.setViewport=function(T,W,nt,it){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,W,nt,it),Ct.viewport(N.copy(Ut).multiplyScalar(rt).round())},this.getScissor=function(T){return T.copy(ut)},this.setScissor=function(T,W,nt,it){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,W,nt,it),Ct.scissor(H.copy(ut).multiplyScalar(rt).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(T){Ct.setScissorTest($=T)},this.setOpaqueSort=function(T){St=T},this.setTransparentSort=function(T){wt=T},this.getClearColor=function(T){return T.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(T=!0,W=!0,nt=!0){let it=0;if(T){let X=!1;if(D!==null){let Mt=D.texture.format;X=Mt===Uc||Mt===Dc||Mt===Lc}if(X){let Mt=D.texture.type,Ot=Mt===ei||Mt===_s||Mt===Fr||Mt===$s||Mt===Cc||Mt===Ic,Wt=bt.getClearColor(),jt=bt.getClearAlpha(),re=Wt.r,le=Wt.g,Xt=Wt.b;Ot?(g[0]=re,g[1]=le,g[2]=Xt,g[3]=jt,z.clearBufferuiv(z.COLOR,0,g)):(_[0]=re,_[1]=le,_[2]=Xt,_[3]=jt,z.clearBufferiv(z.COLOR,0,_))}else it|=z.COLOR_BUFFER_BIT}W&&(it|=z.DEPTH_BUFFER_BIT),nt&&(it|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),ht.dispose(),Et.dispose(),Bt.dispose(),w.dispose(),Q.dispose(),k.dispose(),ie.dispose(),j.dispose(),ot.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",vr),ct.removeEventListener("sessionend",O),K.stop()};function gt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let T=Qt.autoReset,W=dt.enabled,nt=dt.autoUpdate,it=dt.needsUpdate,X=dt.type;Dt(),Qt.autoReset=T,dt.enabled=W,dt.autoUpdate=nt,dt.needsUpdate=it,dt.type=X}function kt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let W=T.target;W.removeEventListener("dispose",se),Le(W)}function Le(T){Xe(T),Bt.remove(T)}function Xe(T){let W=Bt.get(T).programs;W!==void 0&&(W.forEach(function(nt){ot.releaseProgram(nt)}),T.isShaderMaterial&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,nt,it,X,Mt){W===null&&(W=_t);let Ot=X.isMesh&&X.matrixWorld.determinant()<0,Wt=At(T,W,nt,it,X);Ct.setMaterial(it,Ot);let jt=nt.index,re=1;if(it.wireframe===!0){if(jt=M.getWireframeAttribute(nt),jt===void 0)return;re=2}let le=nt.drawRange,Xt=nt.attributes.position,_e=le.start*re,De=(le.start+le.count)*re;Mt!==null&&(_e=Math.max(_e,Mt.start*re),De=Math.min(De,(Mt.start+Mt.count)*re)),jt!==null?(_e=Math.max(_e,0),De=Math.min(De,jt.count)):Xt!=null&&(_e=Math.max(_e,0),De=Math.min(De,Xt.count));let Oe=De-_e;if(Oe<0||Oe===1/0)return;ie.setup(X,it,Wt,nt,jt);let wn,Te=Tt;if(jt!==null&&(wn=ft.get(jt),Te=ee,Te.setIndex(wn)),X.isMesh)it.wireframe===!0?(Ct.setLineWidth(it.wireframeLinewidth*Lt()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(X.isLine){let qt=it.linewidth;qt===void 0&&(qt=1),Ct.setLineWidth(qt*Lt()),X.isLineSegments?Te.setMode(z.LINES):X.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else X.isPoints?Te.setMode(z.POINTS):X.isSprite&&Te.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Te.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Te.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let qt=X._multiDrawStarts,gi=X._multiDrawCounts,we=X._multiDrawCount,Yn=jt?ft.get(jt).bytesPerElement:1,Es=Bt.get(it).currentProgram.getUniforms();for(let Ln=0;Ln<we;Ln++)Es.setValue(z,"_gl_DrawID",Ln),Te.render(qt[Ln]/Yn,gi[Ln])}else if(X.isInstancedMesh)Te.renderInstances(_e,Oe,X.count);else if(nt.isInstancedBufferGeometry){let qt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,gi=Math.min(nt.instanceCount,qt);Te.renderInstances(_e,Oe,gi)}else Te.render(_e,Oe)};function ge(T,W,nt){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,Ft(T,W,nt),T.side=ci,T.needsUpdate=!0,Ft(T,W,nt),T.side=Pe):Ft(T,W,nt)}this.compile=function(T,W,nt=null){nt===null&&(nt=T),p=Et.get(nt),p.init(W),S.push(p),nt.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),T!==nt&&T.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let it=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Mt=X.material;if(Mt)if(Array.isArray(Mt))for(let Ot=0;Ot<Mt.length;Ot++){let Wt=Mt[Ot];ge(Wt,nt,X),it.add(Wt)}else ge(Mt,nt,X),it.add(Mt)}),S.pop(),p=null,it},this.compileAsync=function(T,W,nt=null){let it=this.compile(T,W,nt);return new Promise(X=>{function Mt(){if(it.forEach(function(Ot){Bt.get(Ot).currentProgram.isReady()&&it.delete(Ot)}),it.size===0){X(T);return}setTimeout(Mt,10)}Vt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let bn=null;function Tn(T){bn&&bn(T)}function vr(){K.stop()}function O(){K.start()}let K=new yf;K.setAnimationLoop(Tn),typeof self<"u"&&K.setContext(self),this.setAnimationLoop=function(T){bn=T,ct.setAnimationLoop(T),T===null?K.stop():K.start()},ct.addEventListener("sessionstart",vr),ct.addEventListener("sessionend",O),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(W),W=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,W,D),p=Et.get(T,S.length),p.init(W),S.push(p),G.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),E.setFromProjectionMatrix(G),U=this.localClippingEnabled,I=at.init(this.clippingPlanes,U),m=ht.get(T,b.length),m.init(),b.push(m),ct.enabled===!0&&ct.isPresenting===!0){let Mt=x.xr.getDepthSensingMesh();Mt!==null&&A(Mt,W,-1/0,x.sortObjects)}A(T,W,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(St,wt),lt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,lt&&bt.addToRenderList(m,T),this.info.render.frame++,I===!0&&at.beginShadows();let nt=p.state.shadowsArray;dt.render(nt,T,W),I===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let Mt=W.cameras;if(X.length>0)for(let Ot=0,Wt=Mt.length;Ot<Wt;Ot++){let jt=Mt[Ot];yt(it,X,T,jt)}lt&&bt.render(T);for(let Ot=0,Wt=Mt.length;Ot<Wt;Ot++){let jt=Mt[Ot];Y(m,T,jt,jt.viewport)}}else X.length>0&&yt(it,X,T,W),lt&&bt.render(T),Y(m,T,W);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(x,T,W),ie.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],I===!0&&at.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function A(T,W,nt,it){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)nt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||E.intersectsSprite(T)){it&&J.setFromMatrixPosition(T.matrixWorld).applyMatrix4(G);let Ot=k.update(T),Wt=T.material;Wt.visible&&m.push(T,Ot,Wt,nt,J.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||E.intersectsObject(T))){let Ot=k.update(T),Wt=T.material;if(it&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),J.copy(T.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),J.copy(Ot.boundingSphere.center)),J.applyMatrix4(T.matrixWorld).applyMatrix4(G)),Array.isArray(Wt)){let jt=Ot.groups;for(let re=0,le=jt.length;re<le;re++){let Xt=jt[re],_e=Wt[Xt.materialIndex];_e&&_e.visible&&m.push(T,Ot,_e,nt,J.z,Xt)}}else Wt.visible&&m.push(T,Ot,Wt,nt,J.z,null)}}let Mt=T.children;for(let Ot=0,Wt=Mt.length;Ot<Wt;Ot++)A(Mt[Ot],W,nt,it)}function Y(T,W,nt,it){let X=T.opaque,Mt=T.transmissive,Ot=T.transparent;p.setupLightsView(nt),I===!0&&at.setGlobalState(x.clippingPlanes,nt),it&&Ct.viewport(N.copy(it)),X.length>0&&mt(X,W,nt),Mt.length>0&&mt(Mt,W,nt),Ot.length>0&&mt(Ot,W,nt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function yt(T,W,nt,it){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new ni(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Ss:ei,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let Mt=p.state.transmissionRenderTarget[it.id],Ot=it.viewport||N;Mt.setSize(Ot.z,Ot.w);let Wt=x.getRenderTarget();x.setRenderTarget(Mt),x.getClearColor(tt),st=x.getClearAlpha(),st<1&&x.setClearColor(16777215,.5),x.clear(),lt&&bt.render(nt);let jt=x.toneMapping;x.toneMapping=qi;let re=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),I===!0&&at.setGlobalState(x.clippingPlanes,it),mt(T,nt,it),C.updateMultisampleRenderTarget(Mt),C.updateRenderTargetMipmap(Mt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Xt=0,_e=W.length;Xt<_e;Xt++){let De=W[Xt],Oe=De.object,wn=De.geometry,Te=De.material,qt=De.group;if(Te.side===Pe&&Oe.layers.test(it.layers)){let gi=Te.side;Te.side=En,Te.needsUpdate=!0,pt(Oe,nt,it,wn,Te,qt),Te.side=gi,Te.needsUpdate=!0,le=!0}}le===!0&&(C.updateMultisampleRenderTarget(Mt),C.updateRenderTargetMipmap(Mt))}x.setRenderTarget(Wt),x.setClearColor(tt,st),re!==void 0&&(it.viewport=re),x.toneMapping=jt}function mt(T,W,nt){let it=W.isScene===!0?W.overrideMaterial:null;for(let X=0,Mt=T.length;X<Mt;X++){let Ot=T[X],Wt=Ot.object,jt=Ot.geometry,re=it===null?Ot.material:it,le=Ot.group;Wt.layers.test(nt.layers)&&pt(Wt,W,nt,jt,re,le)}}function pt(T,W,nt,it,X,Mt){T.onBeforeRender(x,W,nt,it,X,Mt),T.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(x,W,nt,it,T,Mt),X.transparent===!0&&X.side===Pe&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,x.renderBufferDirect(nt,W,it,X,T,Mt),X.side=ci,X.needsUpdate=!0,x.renderBufferDirect(nt,W,it,X,T,Mt),X.side=Pe):x.renderBufferDirect(nt,W,it,X,T,Mt),T.onAfterRender(x,W,nt,it,X,Mt)}function Ft(T,W,nt){W.isScene!==!0&&(W=_t);let it=Bt.get(T),X=p.state.lights,Mt=p.state.shadowsArray,Ot=X.state.version,Wt=ot.getParameters(T,X.state,Mt,W,nt),jt=ot.getProgramCacheKey(Wt),re=it.programs;it.environment=T.isMeshStandardMaterial?W.environment:null,it.fog=W.fog,it.envMap=(T.isMeshStandardMaterial?Q:w).get(T.envMap||it.environment),it.envMapRotation=it.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,re===void 0&&(T.addEventListener("dispose",se),re=new Map,it.programs=re);let le=re.get(jt);if(le!==void 0){if(it.currentProgram===le&&it.lightsStateVersion===Ot)return Rt(T,Wt),le}else Wt.uniforms=ot.getUniforms(T),T.onBeforeCompile(Wt,x),le=ot.acquireProgram(Wt,jt),re.set(jt,le),it.uniforms=Wt.uniforms;let Xt=it.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xt.clippingPlanes=at.uniform),Rt(T,Wt),it.needsLights=de(T),it.lightsStateVersion=Ot,it.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.lightProbe.value=X.state.probe,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.directionalShadowMap.value=X.state.directionalShadowMap,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotShadowMap.value=X.state.spotShadowMap,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMap.value=X.state.pointShadowMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),it.currentProgram=le,it.uniformsList=null,le}function It(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=qs.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Rt(T,W){let nt=Bt.get(T);nt.outputColorSpace=W.outputColorSpace,nt.batching=W.batching,nt.batchingColor=W.batchingColor,nt.instancing=W.instancing,nt.instancingColor=W.instancingColor,nt.instancingMorph=W.instancingMorph,nt.skinning=W.skinning,nt.morphTargets=W.morphTargets,nt.morphNormals=W.morphNormals,nt.morphColors=W.morphColors,nt.morphTargetsCount=W.morphTargetsCount,nt.numClippingPlanes=W.numClippingPlanes,nt.numIntersection=W.numClipIntersection,nt.vertexAlphas=W.vertexAlphas,nt.vertexTangents=W.vertexTangents,nt.toneMapping=W.toneMapping}function At(T,W,nt,it,X){W.isScene!==!0&&(W=_t),C.resetTextureUnits();let Mt=W.fog,Ot=it.isMeshStandardMaterial?W.environment:null,Wt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:gn,jt=(it.isMeshStandardMaterial?Q:w).get(it.envMap||Ot),re=it.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,le=!!nt.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Xt=!!nt.morphAttributes.position,_e=!!nt.morphAttributes.normal,De=!!nt.morphAttributes.color,Oe=qi;it.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Oe=x.toneMapping);let wn=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,Te=wn!==void 0?wn.length:0,qt=Bt.get(it),gi=p.state.lights;if(I===!0&&(U===!0||T!==v)){let zn=T===v&&it.id===y;at.setState(it,T,zn)}let we=!1;it.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==gi.state.version||qt.outputColorSpace!==Wt||X.isBatchedMesh&&qt.batching===!1||!X.isBatchedMesh&&qt.batching===!0||X.isBatchedMesh&&qt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&qt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&qt.instancing===!1||!X.isInstancedMesh&&qt.instancing===!0||X.isSkinnedMesh&&qt.skinning===!1||!X.isSkinnedMesh&&qt.skinning===!0||X.isInstancedMesh&&qt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&qt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&qt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&qt.instancingMorph===!1&&X.morphTexture!==null||qt.envMap!==jt||it.fog===!0&&qt.fog!==Mt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==at.numPlanes||qt.numIntersection!==at.numIntersection)||qt.vertexAlphas!==re||qt.vertexTangents!==le||qt.morphTargets!==Xt||qt.morphNormals!==_e||qt.morphColors!==De||qt.toneMapping!==Oe||qt.morphTargetsCount!==Te)&&(we=!0):(we=!0,qt.__version=it.version);let Yn=qt.currentProgram;we===!0&&(Yn=Ft(it,W,X));let Es=!1,Ln=!1,Mr=!1,Fe=Yn.getUniforms(),oi=qt.uniforms;if(Ct.useProgram(Yn.program)&&(Es=!0,Ln=!0,Mr=!0),it.id!==y&&(y=it.id,Ln=!0),Es||v!==T){Ct.buffers.depth.getReversed()?(R.copy(T.projectionMatrix),up(R),fp(R),Fe.setValue(z,"projectionMatrix",R)):Fe.setValue(z,"projectionMatrix",T.projectionMatrix),Fe.setValue(z,"viewMatrix",T.matrixWorldInverse);let Oi=Fe.map.cameraPosition;Oi!==void 0&&Oi.setValue(z,Z.setFromMatrixPosition(T.matrixWorld)),Gt.logarithmicDepthBuffer&&Fe.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Fe.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Ln=!0,Mr=!0)}if(X.isSkinnedMesh){Fe.setOptional(z,X,"bindMatrix"),Fe.setOptional(z,X,"bindMatrixInverse");let zn=X.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Fe.setValue(z,"boneTexture",zn.boneTexture,C))}X.isBatchedMesh&&(Fe.setOptional(z,X,"batchingTexture"),Fe.setValue(z,"batchingTexture",X._matricesTexture,C),Fe.setOptional(z,X,"batchingIdTexture"),Fe.setValue(z,"batchingIdTexture",X._indirectTexture,C),Fe.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Fe.setValue(z,"batchingColorTexture",X._colorsTexture,C));let Sr=nt.morphAttributes;if((Sr.position!==void 0||Sr.normal!==void 0||Sr.color!==void 0)&&Kt.update(X,nt,Yn),(Ln||qt.receiveShadow!==X.receiveShadow)&&(qt.receiveShadow=X.receiveShadow,Fe.setValue(z,"receiveShadow",X.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(oi.envMap.value=jt,oi.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&W.environment!==null&&(oi.envMapIntensity.value=W.environmentIntensity),Ln&&(Fe.setValue(z,"toneMappingExposure",x.toneMappingExposure),qt.needsLights&&zt(oi,Mr),Mt&&it.fog===!0&&q.refreshFogUniforms(oi,Mt),q.refreshMaterialUniforms(oi,it,rt,xt,p.state.transmissionRenderTarget[T.id]),qs.upload(z,It(qt),oi,C)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(qs.upload(z,It(qt),oi,C),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Fe.setValue(z,"center",X.center),Fe.setValue(z,"modelViewMatrix",X.modelViewMatrix),Fe.setValue(z,"normalMatrix",X.normalMatrix),Fe.setValue(z,"modelMatrix",X.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let zn=it.uniformsGroups;for(let Oi=0,Fi=zn.length;Oi<Fi;Oi++){let Nh=zn[Oi];j.update(Nh,Yn),j.bind(Nh,Yn)}}return Yn}function zt(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function de(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,W,nt){Bt.get(T.texture).__webglTexture=W,Bt.get(T.depthTexture).__webglTexture=nt;let it=Bt.get(T);it.__hasExternalTextures=!0,it.__autoAllocateDepthBuffer=nt===void 0,it.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,W){let nt=Bt.get(T);nt.__webglFramebuffer=W,nt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,nt=0){D=T,P=W,L=nt;let it=!0,X=null,Mt=!1,Ot=!1;if(T){let jt=Bt.get(T);if(jt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(z.FRAMEBUFFER,null),it=!1;else if(jt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(jt.__hasExternalTextures)C.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(jt.__boundDepthTexture!==Xt){if(Xt!==null&&Bt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let re=T.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ot=!0);let le=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(le[W])?X=le[W][nt]:X=le[W],Mt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?X=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(le)?X=le[nt]:X=le,N.copy(T.viewport),H.copy(T.scissor),V=T.scissorTest}else N.copy(Ut).multiplyScalar(rt).floor(),H.copy(ut).multiplyScalar(rt).floor(),V=$;if(Ct.bindFramebuffer(z.FRAMEBUFFER,X)&&it&&Ct.drawBuffers(T,X),Ct.viewport(N),Ct.scissor(H),Ct.setScissorTest(V),Mt){let jt=Bt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,jt.__webglTexture,nt)}else if(Ot){let jt=Bt.get(T.texture),re=W||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.__webglTexture,nt||0,re)}y=-1},this.readRenderTargetPixels=function(T,W,nt,it,X,Mt,Ot){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Wt=Wt[Ot]),Wt){Ct.bindFramebuffer(z.FRAMEBUFFER,Wt);try{let jt=T.texture,re=jt.format,le=jt.type;if(!Gt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-it&&nt>=0&&nt<=T.height-X&&z.readPixels(W,nt,it,X,Jt.convert(re),Jt.convert(le),Mt)}finally{let jt=D!==null?Bt.get(D).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(T,W,nt,it,X,Mt,Ot){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(Wt=Wt[Ot]),Wt){let jt=T.texture,re=jt.format,le=jt.type;if(!Gt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=T.width-it&&nt>=0&&nt<=T.height-X){Ct.bindFramebuffer(z.FRAMEBUFFER,Wt);let Xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(W,nt,it,X,Jt.convert(re),Jt.convert(le),0);let _e=D!==null?Bt.get(D).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,_e);let De=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hp(z,De,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.deleteBuffer(Xt),z.deleteSync(De),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,W=null,nt=0){T.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1]);let it=Math.pow(2,-nt),X=Math.floor(T.image.width*it),Mt=Math.floor(T.image.height*it),Ot=W!==null?W.x:0,Wt=W!==null?W.y:0;C.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,nt,0,0,Ot,Wt,X,Mt),Ct.unbindTexture()},this.copyTextureToTexture=function(T,W,nt=null,it=null,X=0){T.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),it=arguments[0]||null,T=arguments[1],W=arguments[2],X=arguments[3]||0,nt=null);let Mt,Ot,Wt,jt,re,le,Xt,_e,De,Oe=T.isCompressedTexture?T.mipmaps[X]:T.image;nt!==null?(Mt=nt.max.x-nt.min.x,Ot=nt.max.y-nt.min.y,Wt=nt.isBox3?nt.max.z-nt.min.z:1,jt=nt.min.x,re=nt.min.y,le=nt.isBox3?nt.min.z:0):(Mt=Oe.width,Ot=Oe.height,Wt=Oe.depth||1,jt=0,re=0,le=0),it!==null?(Xt=it.x,_e=it.y,De=it.z):(Xt=0,_e=0,De=0);let wn=Jt.convert(W.format),Te=Jt.convert(W.type),qt;W.isData3DTexture?(C.setTexture3D(W,0),qt=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),qt=z.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),qt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let gi=z.getParameter(z.UNPACK_ROW_LENGTH),we=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Yn=z.getParameter(z.UNPACK_SKIP_PIXELS),Es=z.getParameter(z.UNPACK_SKIP_ROWS),Ln=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,jt),z.pixelStorei(z.UNPACK_SKIP_ROWS,re),z.pixelStorei(z.UNPACK_SKIP_IMAGES,le);let Mr=T.isDataArrayTexture||T.isData3DTexture,Fe=W.isDataArrayTexture||W.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let oi=Bt.get(T),Sr=Bt.get(W),zn=Bt.get(oi.__renderTarget),Oi=Bt.get(Sr.__renderTarget);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,Oi.__webglFramebuffer);for(let Fi=0;Fi<Wt;Fi++)Mr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,X,le+Fi),T.isDepthTexture?(Fe&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(W).__webglTexture,X,De+Fi),z.blitFramebuffer(jt,re,Mt,Ot,Xt,_e,Mt,Ot,z.DEPTH_BUFFER_BIT,z.NEAREST)):Fe?z.copyTexSubImage3D(qt,X,Xt,_e,De+Fi,jt,re,Mt,Ot):z.copyTexSubImage2D(qt,X,Xt,_e,De+Fi,jt,re,Mt,Ot);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Fe?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(qt,X,Xt,_e,De,Mt,Ot,Wt,wn,Te,Oe.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(qt,X,Xt,_e,De,Mt,Ot,Wt,wn,Oe.data):z.texSubImage3D(qt,X,Xt,_e,De,Mt,Ot,Wt,wn,Te,Oe):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,X,Xt,_e,Mt,Ot,wn,Te,Oe.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,X,Xt,_e,Oe.width,Oe.height,wn,Oe.data):z.texSubImage2D(z.TEXTURE_2D,X,Xt,_e,Mt,Ot,wn,Te,Oe);z.pixelStorei(z.UNPACK_ROW_LENGTH,gi),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,we),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Yn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Es),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ln),X===0&&W.generateMipmaps&&z.generateMipmap(qt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(T,W,nt=null,it=null,X=0){return T.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,it=arguments[1]||null,T=arguments[2],W=arguments[3],X=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,W,nt,it,X)},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ct.unbindTexture()},this.resetState=function(){P=0,L=0,D=null,Ct.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}},Zo=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rr=class extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new B,Vr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ou=new B,Fu=new Se,Bu=new Se,ox=new B,zu=new ae,Ao=new B,il=new kn,Gu=new ae,sl=new Zi,Ko=class extends Zt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new ae,this.bindMatrixInverse=new ae,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Hn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ao),this.boundingSphere.expandByPoint(Ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(s),t.ray.intersectsSphere(il)!==!1&&(Gu.copy(s).invert(),sl.copy(t.ray).applyMatrix4(Gu),!(this.boundingBox!==null&&sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Fu.fromBufferAttribute(s.attributes.skinIndex,t),Bu.fromBufferAttribute(s.attributes.skinWeight,t),Ou.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Bu.getComponent(r);if(o!==0){let a=Fu.getComponent(r);zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ox.copy(Ou).applyMatrix4(zu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends me{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jo=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,h=pn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new ae,ax=new ae,$o=class i{constructor(t=[],e=[]){this.uuid=Qn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ae)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ae;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ax;Vu.multiplyMatrices(a,e[r]),Vu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Jo(e,t,t,Vn,$n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Hr),this.bones.push(o),this.boneInverses.push(new ae().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},xs=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new ae,Hu=new ae,Eo=[],Wu=new Hn,lx=new ae,Er=new Zt,Rr=new kn,cn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Wu.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Rr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Hu.multiplyMatrices(n,Vs),Er.matrixWorld=Hu,Er.raycast(t,Eo);for(let o=0,a=Eo.length;o<a;o++){let l=Eo[o];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jo(new Float32Array(s*this.count),s,this.count,Pc,$n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wr=class extends Rn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qo=new B,ta=new B,ju=new ae,Cr=new Zi,Ro=new kn,rl=new B,Xu=new B,or=class extends me{constructor(t=new xe,e=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qo.fromBufferAttribute(e,s-1),ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qo.distanceTo(ta);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;ju.copy(s).invert(),Cr.copy(t.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=h.getX(_),b=h.getX(_+1),S=Co(this,t,Cr,l,p,b);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),p=Co(this,t,Cr,l,_,m);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=Co(this,t,Cr,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=Co(this,t,Cr,l,g-1,d);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Co(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Qo.fromBufferAttribute(o,s),ta.fromBufferAttribute(o,r),e.distanceSqToSegment(Qo,ta,rl,Xu)>n)return;rl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(rl);if(!(l<t.near||l>t.far))return{distance:l,point:Xu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Yu=new B,qu=new B,ea=class extends or{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yu.fromBufferAttribute(e,s),qu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yu.distanceTo(qu);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},na=class extends or{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ys=class extends Rn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zu=new ae,uc=new Zi,Io=new kn,Po=new B,ar=class extends me{constructor(t=new xe,e=new ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;Zu.copy(s).invert(),uc.copy(t.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Po.fromBufferAttribute(u,m),Ku(Po,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Po.fromBufferAttribute(u,g),Ku(Po,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ku(i,t,e,n,s,r,o){let a=uc.distanceSqToPoint(i);if(a<e){let l=new B;uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lr=class extends an{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ht:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],o=[],a=new B,l=new ae;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ke(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Fc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Lo=new B,ol=new Fc,al=new Fc,ll=new Fc,ia=class extends fc{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lo.subVectors(s[0],s[1]).add(s[0]),c=Lo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ol.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),al.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),ll.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),al.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ll.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ol.calc(l),al.calc(l),ll.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var cr=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new Ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function b(){let x=new B,F=new B,P=0,L=(e-t)/n;for(let D=0;D<=r;D++){let y=[],v=D/r,N=v*(e-t)+t;for(let H=0;H<=s;H++){let V=H/s,tt=V*l+a,st=Math.sin(tt),et=Math.cos(tt);F.x=N*st,F.y=-v*n+m,F.z=N*et,u.push(F.x,F.y,F.z),x.set(st,L,et).normalize(),f.push(x.x,x.y,x.z),d.push(V,1-v),y.push(g++)}_.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){let v=_[y][D],N=_[y+1][D],H=_[y+1][D+1],V=_[y][D+1];(t>0||y!==0)&&(h.push(v,N,V),P+=3),(e>0||y!==r-1)&&(h.push(N,H,V),P+=3)}c.addGroup(p,P,0),p+=P}function S(x){let F=g,P=new Ht,L=new B,D=0,y=x===!0?t:e,v=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let N=g;for(let H=0;H<=s;H++){let tt=H/s*l+a,st=Math.cos(tt),et=Math.sin(tt);L.x=y*et,L.y=m*v,L.z=y*st,u.push(L.x,L.y,L.z),f.push(0,v,0),P.x=st*.5+.5,P.y=et*.5*v+.5,d.push(P.x,P.y),g++}for(let H=0;H<s;H++){let V=F+H,tt=N+H;x===!0?h.push(tt,tt+1,V):h.push(tt+1,tt,V),D+=3}c.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class i extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let S=new B,x=new B,F=new B;for(let P=0;P<e.length;P+=3)d(e[P+0],S),d(e[P+1],x),d(e[P+2],F),l(S,x,F,b)}function l(b,S,x,F){let P=F+1,L=[];for(let D=0;D<=P;D++){L[D]=[];let y=b.clone().lerp(x,D/P),v=S.clone().lerp(x,D/P),N=P-D;for(let H=0;H<=N;H++)H===0&&D===P?L[D][H]=y:L[D][H]=y.clone().lerp(v,H/N)}for(let D=0;D<P;D++)for(let y=0;y<2*(P-D)-1;y++){let v=Math.floor(y/2);y%2===0?(f(L[D][v+1]),f(L[D+1][v]),f(L[D][v])):(f(L[D][v+1]),f(L[D+1][v+1]),f(L[D+1][v]))}}function c(b){let S=new B;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(b),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){let b=new B;for(let S=0;S<r.length;S+=3){b.x=r[S+0],b.y=r[S+1],b.z=r[S+2];let x=m(b)/2/Math.PI+.5,F=p(b)/Math.PI+.5;o.push(x,1-F)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let S=o[b+0],x=o[b+2],F=o[b+4],P=Math.max(S,x,F),L=Math.min(S,x,F);P>.9&&L<.1&&(S<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),F<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,S){let x=b*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){let b=new B,S=new B,x=new B,F=new B,P=new Ht,L=new Ht,D=new Ht;for(let y=0,v=0;y<r.length;y+=9,v+=6){b.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),P.set(o[v+0],o[v+1]),L.set(o[v+2],o[v+3]),D.set(o[v+4],o[v+5]),F.copy(b).add(S).add(x).divideScalar(3);let N=m(F);_(P,v+0,b,N),_(L,v+2,S,N),_(D,v+4,x,N)}}function _(b,S,x,F){F<0&&b.x===1&&(o[S]=b.x-1),x.x===0&&x.z===0&&(o[S]=F/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mn=class i extends dc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mn=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],S=p/n,x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let F=0;F<=e;F++){let P=F/e;u.x=-t*Math.cos(s+P*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+P*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(P+x,1-S),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let S=h[p][b+1],x=h[p][b],F=h[p+1][b],P=h[p+1][b+1];(p!==0||o>0)&&d.push(S,x,P),(p!==n-1||l<Math.PI)&&d.push(x,F,P)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sa=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new B,u=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(_,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var te=class extends Rn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends te{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ra=class extends Rn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Do(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hx(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Ju(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function Tf(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:r=t,a=2*e-n;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,l=2*n-e;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let F=0;F!==a;++F)r[F]=p*o[h+F]+b*o[c+F]+S*o[l+F]+x*o[u+F];return r}},mc=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},gc=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case er:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&cx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=er;var $i=class extends Wn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=tr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends Wn{};oa.prototype.ValueTypeName="color";var Ci=class extends Wn{};Ci.prototype.ValueTypeName="number";var _c=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)be.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ii=class extends Wn{InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Wn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=tr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Wn{};Pi.prototype.ValueTypeName="vector";var aa=class{constructor(t="",e=-1,n=[],s=kd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Qn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(fx(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=hx(l);l=Ju(l,1,h),c=Ju(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ci(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let m=[],p=[];Tf(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let b=0;b!==f[g].morphTargets.length;++b){let S=f[g];m.push(S.time),p.push(S.morphTarget===_?1:0)}s.push(new Ci(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+e[u].name+"]";n(Pi,d+".position",f,"pos",s),n(Ii,d+".quaternion",f,"rot",s),n(Pi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ux(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return oa;case"quaternion":return Ii;case"bool":case"boolean":return $i;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function fx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ux(i.type);if(i.times===void 0){let e=[],n=[];Tf(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}var Xi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},dx=new xc,Li=class{constructor(t){this.manager=t!==void 0?t:dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Li.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},yc=class extends Error{constructor(t,e){super(t),this.response=e}},jr=class extends Li{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Xi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Si[t]!==void 0){Si[t].push({onLoad:e,onProgress:n,onError:s});return}Si[t]=[],Si[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Si[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){b();function b(){u.read().then(({done:S,value:x})=>{if(S)p.close();else{_+=x.byteLength;let F=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let P=0,L=h.length;P<L;P++){let D=h[P];D.onProgress&&D.onProgress(F)}p.enqueue(x),b()}},S=>{p.error(S)})}}});return new Response(m)}else throw new yc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Xi.add(t,c);let h=Si[t];delete Si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Si[t];if(h===void 0)throw this.manager.itemError(t),c;delete Si[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var vc=class extends Li{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Xi.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Br("img");function l(){h(),Xi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var la=class extends Li{constructor(t){super(t)}load(t,e,n,s){let r=new an,o=new vc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},hr=class extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ca=class extends hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cl=new ae,$u=new B,Qu=new B,Xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$u.setFromMatrixPosition(t.matrixWorld),e.position.copy($u),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Mc=class extends Xr{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=nr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ha=class extends hr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},tf=new ae,Ir=new B,hl=new B,Sc=class extends Xr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new Se(2,1,1,1),new Se(0,1,1,1),new Se(3,1,1,1),new Se(1,1,1,1),new Se(3,0,1,1),new Se(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ir),hl.copy(n.position),hl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hl),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),tf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf)}},ua=class extends hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},bc=class extends Xr{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var es=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var fa=class extends Li{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Xi.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xi.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Xi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Xi.add(t,l),r.manager.itemStart(t)}};var da=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ef(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=ef();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function ef(){return performance.now()}var Bc="\\[\\]\\.:\\/",px=new RegExp("["+Bc+"]","g"),zc="[^"+Bc+"]",mx="[^"+Bc.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",zc),_x=/(WCOD+)?/.source.replace("WCOD",mx),xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),vx=new RegExp("^"+gx+_x+xx+yx+"$"),Mx=["material","materials","bones","map"],Tc=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(px,"")}static parseTrackName(t){let e=vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Tc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var Yr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ke(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var pa=class extends Ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var wf={type:"change"},Vc={type:"start"},Ef={type:"end"},ya=new Zi,Af=new Nn,Sx=Math.cos(70*ke.DEG2RAD),tn=new B,Cn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gc=1e-6,va=class extends pa{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:Ms.ROTATE,TWO:Ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new be,this._lastTargetPosition=new B,this._quat=new be().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Yr,this._sphericalDelta=new Yr,this._scale=1,this._panOffset=new B,this._rotateStart=new Ht,this._rotateEnd=new Ht,this._rotateDelta=new Ht,this._panStart=new Ht,this._panEnd=new Ht,this._panDelta=new Ht,this._dollyStart=new Ht,this._dollyEnd=new Ht,this._dollyDelta=new Ht,this._dollyDirection=new B,this._mouse=new Ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tx.bind(this),this._onPointerDown=bx.bind(this),this._onPointerUp=wx.bind(this),this._onContextMenu=Lx.bind(this),this._onMouseWheel=Rx.bind(this),this._onKeyDown=Cx.bind(this),this._onTouchStart=Ix.bind(this),this._onTouchMove=Px.bind(this),this._onMouseDown=Ax.bind(this),this._onMouseMove=Ex.bind(this),this._interceptControlDown=Dx.bind(this),this._interceptControlUp=Ux.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wf),this.update(),this.state=Ie.NONE}update(t=null){let e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ya.origin.copy(this.object.position),ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ya.direction))<Sx?this.object.lookAt(this.target):(Af.setFromNormalAndCoplanarPoint(this.object.up,this.target),ya.intersectPlane(Af,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gc||this._lastTargetPosition.distanceToSquared(this.target)>Gc?(this.dispatchEvent(wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function bx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Tx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function wx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ef),this.state=Ie.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ax(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ie.DOLLY;break;case vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}break;case vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Vc)}function Ex(i){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Rx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(i.preventDefault(),this.dispatchEvent(Vc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ef))}function Cx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Ix(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ms.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ie.TOUCH_ROTATE;break;case Ms.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case Ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ie.TOUCH_DOLLY_PAN;break;case Ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Vc)}function Px(i){switch(this._trackPointer(i),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ie.NONE}}function Lx(i){this.enabled!==!1&&i.preventDefault()}function Dx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ux(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rf=Uint8Array.fromBase64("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vhR7vwAAAADCxUc+vhR7vwAAAADCxUc+6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiAACAvwAAAAAAAACAAACAvwAAAAAAAACA6s5fogAAgL9pa7SivhR7vwAAAADCxUe+6s5fogAAgL9pa7SiwsVHvgAAAAC+FHu/Fe/DvgAAAABeg2y/Fe/DvgAAAABeg2y/2jkOvwAAAAAx21S/6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFvhR7vwAAAADCxUe+ucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF2jkOvwAAAAAx21S/ucASCQAAgD9qddWF8wQ1vwAAAADzBDW/8wQ1vwAAAADzBDW/ucASCQAAgD9qddWFucASCQAAgD9qddWFucASCQAAgD9qddWF6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiucASCQAAgD9qddWFucASCQAAgD9qddWFMdtUvwAAAADaOQ6/6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiMdtUvwAAAADaOQ6/ucASCQAAgD9qddWFMdtUvwAAAADaOQ4/6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7Si6s5fogAAgL9pa7SiXoNsvwAAAAAV78O+6s5fogAAgL9pa7SiXoNsvwAAAAAV78O+ucASCQAAgD9qddWFucASCQAAgD9qddWFXoNsvwAAAAAV78M+XoNsvwAAAAAV78M+6s5fogAAgL9pa7SiucASCQAAgD9qddWFvhR7vwAAAADCxUe+6s5fogAAgL9pa7SivhR7vwAAAADCxUe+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AAADAAQAAAAEAAUABgAHAAgABgAJAAcACgALAAwACgANAAsACgAOAA0ACgAPAA4ACgAQABEACgARABIACgATAA8ACgAUABMACgASABUACgAVABYACgAWABcACgAXABgACgAZABQACgAYABkAGgAbABwAGgAcAB0AGgAdAB4AGgAeAB8AGgAfACAAGgAgACEAGgAiACMAGgAhACIAJAAlACYAJwAoACkAKAAqACkAJgArACwAKQAqAC0AKwAuACwAKgAvAC0ALAAuADAALQAvADEALgAyADAALwAzADEAMAAyADQAMgA1ADQAMwA2ADEAMQA2ADcANAA1ADgANwA2ADkANQA6ADgANgA7ADkAPAA9AD4APgA/AEAAOAA6AEEAOQA7AEIAQABDAEQAOgBFAEEARgBHAEgAOwBJAEIASABHAEoARABLAEwAEwAUAE0AIABOACEAQQBFAE8AUABRAFIAQgBJAFMAIABUAE4ASQBVAFMAEwBNAFYARQBXAE8ASABYAFkASABKAFgATABaAFsAXABdAF4AWgBfAFsATwBXAGAAUQBhAFIAUwBVAGIAVABjAE4AWQBYAGQAVQBlAGIAVgBNAGYAWQBkAGcAWwBfAGgAaQBqAGsAXgBsAG0AVwBuAGAAWQBvAHAAWQBnAG8AawBqAHEAawBxAHIAawByAHMAawBzAHQAawB0AHUAYwB2AE4AcABvAHcAYABuAHgAYQB5AFIAYgBlAHoAYwB7AHYAXwB8AGgAZQB9AHoAZgBNAH4AbgB/AHgAcAB3AIAAgAB3AIEAewCCAHYAegB9AIMAewCEAIIAaAB8AIUAFwCGABgAbQCHAIgAfQCJAIMAfgCKAIsAfgBNAIoAeAB/AIwAeQCNAI4AeQCOAFIAfwCPAIwAgACQAJEAgACBAJAAfACSAIUAIgAhAJMAgwCJAJQAhACVAIIAiwCKAJYAjACPAJcAjQCYAJkAjQCZAI4AiQCaAJQAiwCWAJsAjwCcAJcAkQCQAJ0AnQCQAJ4AmACfAJkAmwCWAJ8AlQCgAIIAlwCcAKEAmACiAJ8AlACaAKMAlQCkAKAAnACjAKEAnQCgAKQAnQCeAKAAmgChAKMAmwCfAKIAhQCSAKUAhgCmABgAkwAhAKcAkgCoAKUAkwCnAKkAqgCrAIgAiACrAKwApQCoAK0ApgCuABgAqQCnAK8ArACrALAAqACxAK0AqQCvALIAsgCvALMArQCxALQArgC1ABgAsAC2ALcAsQC4ALQAsgCzALkAtwC6ALsAuAC8ALQAuQCzAL0AvgC/AMAAvgDAAMEAvgDCAL8AwADDAMEAtAC8AMQAtQDFABgAvwDCAMYAwQDDAMcAwwDIAMcAwgDJAMYAxwDIAMoAyADLAMoAyQDMAMYAyQDNAMwAxQDOABgAuwDPANAAdQDRANIAygDLANMAygDTANQAzQDVAMwAzQDWANUAvADXAMQAvQCzANgAzwDZANAA2gDbANwAxADXAN0AxQDeAN8AxQDfAM4A3ADbAOAA0wDhAOIA1gDjANUA1QDjAOQA3gDlAN8A2ACzAOYA0ADZAOcA0QDoANIA3gDpAOUA3gDqAOkA3QDXAOsA3gDsAO0A3gDuAOoA3gDtAO8A3gDvAO4A2QDwAOcA3ADgAPEA1wDyAOsA2ADmAPMA4QD0APUA4wD2AOQA4wD3APYA8wDmAPgA8QDgAPkA6wDyAPoA7AD7APwA7AD8AO0A5wDwAP0A6AD+ANIA8wD4AP8A8AAAAf0A8QABAQIB8QADAQEB8QD5AAMB8gAEAfoA8wAFAQYB8wD/AAUB9AAHAQgB9wAJAfYA9wAKAQkBBgEFAQsBBgEMAQ0BBgEOAQwBBgEPAQ4BBgELAQ8B+gAEARAB+wARARIB+wASAfwA/QAAARMB/gAUAdIABAEVARABBgENARYBAAEXARMBAgEBARgBFgENARkBEAEVARoBEQEbAQEBEQEBARIBEwEXARwBFAEdARkBFAEZAdIAFQEcARoBFgEZAR0BFwEaARwBGAEBARsBBwEeAR8BCgEgAQkBCgEhASABHgEiASMBWAAkASUBWABKACQBIQEmASABIQEnASYBIgEoASkBJQEkASoBJwErASYBJwEsASsBLQEuAS8BLgEtATABLgExAS8BLQEyATABLwExATMBMQE0ATMBMgE1ATABLAE2ASsBLAE3ATYBKAE4ATkBKgEkAToBMwE0ATsBNAE8ATsBNQE9AT4BOAE/AUABOgFBAUIBOgEkAUEBNwFDATYBNwFEAUMBOwE8AUUBPgE9AUYBPAFHAUUBDgEPAUgBPQFJAUYBQAE/AUoBSwFMAU0BSwFNAU4BSwFOAU8BSwFPAVABPwFRAUoBQgFBAVIBRAFTAUMB7gDvAFQBRAFVAVMB7gBWAVcB7gBUAVgB7gBYAVkB7gBZAVoB7gBaAVYBRQFHAVsBSgFRAVwBTAFdAU0BUQFeAVwBUgFfAWABUgFBAV8BVQFhAVMBVQFiAWEBVwFWAWMBDwFkAUgBDwFlAWYBDwFnAWQBDwFoAWcBDwFpAWgBDwFmAWoBDwFqAWkBRwFrAVsBSQFsAW0BXAFeAW4BXQFvAU0BXgFwAW4BYAFxAXIBYAFfAXEBYgFzAWEBYgF0AXMBYwFWAXUBZQF2AWYBcAF3AW4BcAF4AXcBcgFmAXkBcgFxAWYBbwF6AXsBbwF7AU0BdAF4AXMBdAF3AXgBdQF7AXoBdQFWAXsBdgF5AWYBWwFrAXwBawF9AXwBfAF9AX4BfQF/AX4BfgF/AYABWQGBAVoBfwGCAYABaAFpAYMBgQGEAVoBgwFpAYUBgAGCAYYBgQGHAYQBggGIAYYBgwGFAYkBhwGKAYQBiQGFAYsBjAGNAY4BjQGMAY8BjQGQAY4BjAGRAY8BjgGQAZIBkQGTAY8BhgGIAZQBhwGVAYoBjwGTAZYBkAGXAZIBlgGTAZgBkgGXAZkBiAGaAZQBiQGLAZsBlwGcAZkBkwGdAZgBlQGeAYoBmwGLAZ8BmAGdAaABmQGcAaEBlAGaAaIBlQGjAZ4BnAGkAaEBnQGlAaABoAGlAaYBoQGkAacBmgGoAaIBmwGpAaoBmwGfAakBowGrAZ4BpQGsAaYBpAGtAacBrgGvAbABqAGxAaIBqgGpAbIBogGxAbMBowG0AbUBowG2AasBowG1AbYBpwGtAbcBsgGpAbgBswGxAbkBtAG6AbUBsAG7AbwBrAG9Ab4BrQG/AbcBsQHAAbkBsgG4AcEBwQG4AcIBuQHAAcMBugHEAbUBwAHFAcMBwQHCAcYBtwG/AccBxAHIAbUBxgHCAckBvQHKAcsBvwHMAccBwwHFAc0BxAHOAcgBzwHQAdEB0gHTAdQBxQHVAc0BxgHJAdYBzgHXAcgB1gHJAdgB0wHZAdQBzQHVAdoBzgHbAdcB0QHcAd0B0wHeAdkB1QHdAdoB1gHYAd4B3AHaAd0B3wHgAdsB2wHgAdcB3gHYAdkBxwHMAeEBzAHiAeEB4QHiAeMB5AHlAeYB4gHnAeMB4wHnAegB5wHpAegB6AHpAeoB6QHrAeoB6gHrAewB6wHtAewB7AHtAe4B7wHwAVAA8QEAAAUA8gHzAfQB9QHxAQUA9gH1AQUABQBQAPYBUADwAfYBUABSAPcB+AH5AfIB+gFGAAkA+wH8AQkA/AH6AQkARgD6Af0BRgD9Af4BRgD+Af8BRgD/AQACRgAAAgECAQICAkcAAwIEAkcARwBGAAECBQIGAgcCBgIIAgcCBwIIAgkCCAIKAgkC9AELAlIACQIKAgwCCgINAgwCDAINAg4CDQIPAg4CDgIPAhACDwIRAhACEAIRAhICEwIUAhUCEQIWAhIC9wHvAVAAEgIWAhcCFAIYAhkCFgIaAhcCGwL3AVIAFwIaAhwCAgIdAkcAHQIDAkcAGgIeAhwCCwIbAlIAHAIeAh8CAgIgAiECAgIhAh0CHgIiAh8C8wELAvQBHwIiAiMCJAIlAiACIgImAiMC+QHzAfIBJwIoAikCKgIrAvgBJQIhAiACJQIsAiECIwImAi0CJAIuAiUCJgIvAi0CKwL5AfgBKgIwAisC1ADTAOIAMQIyAjACMwI0AjUCNgI3AjgCLQIvAjkCLgI6AiUCOwIyAjECPAI9AjsCSwE+AjwCPwJAAjACMgI/AjACNAJBAjUCKAJCAikCLwJDAjkCQAIrAjAC4gDhAPUAQAI/AkQCNwJFAjgCOQJDAkYCOgJHAiUCQQJIAjUCKAInAkkCQwJKAkYCQAJEAksCNQJIAkwCTQJOAk8CTwJFAk0CRQI3Ak0CSQInAlACSwJEAlECRwJSAiUC9QD0AAgBRgJKAlMCRwJUAlUCRwJVAlICSAJWAkwCSQJQAlcCSgJYAlMCSwJRAlkCTAJWAloCTgJbAk8CWQJRAlsCVwJQAlwCUwJYAl0CVAJeAlwCVAJcAlUCWgJWAl8CTgJgAlsCVgJdAl8CVwJcAl4CWAJfAl0CWQJbAmACCAEHAR8BHwEeASMBJQJSAmECJQJhAmICJQJiAiwCIwEiASkBYwJkAmUCZAJjAmYCYwJnAmYCZAJoAmUCZgJnAmkCZQJoAmoCZwJrAmkCaAJsAmoCKQEoATkBaQJrAm0CagJsAm4CawJvAm0CbAJwAm4COQE4AUABbQJvAnECbgJwAnICbwJzAnECcAJ0AnICPQIyAjsCPgI9AjwCSwF1Aj4CSwF2AnUCSwFQAXYCdwJ4AlABcgJ0AnkCdAJ6AnkCegJ7AnkCeQJ7AnwCfAJ7An0CewJ+An0CfQJ+An8CfgKAAn8CgQKCAoMCfwKAAoQCBAKFAkcAggKGAoMCgAKHAoQCiAJ2AlABhQKJAkcAhAKHAooCiwKMAo0CiQKLAkcAhwKOAooCeAKIAlABhgKPAoMCgwKPApACkQKSAncCigKOApMCjAKUAo0CjgKVApMCkgJ4AncCkQKWApcCmAKZApYCpgGsAb4BlQKaApMCkgKRApcCkwKaApsCjAKcApQCmwKaAp0CnAKeApQCmgKfAp0CmQKXApYCvgG9AcsBnQKfAqACnAKhAp4CnwKiAqACmQKYAqMCowKYAqQCoAKiAqUCogKmAqUCowKkAqcCpwKkAqgCpQKmAqkCpgKqAqkCpwKoAqsCrAKpAqoCqwKoAq0CywHKAeYBygHkAeYB5gHlAa4CiwKNAkcArgLlAa8CrwKwArECsgKzAt8BtAK1ArYCtwK4ArkCuQK6ArcCrAK7AqkCvAKeAr0CvQKeAr4CvgKeAr8CoQLAAr8CngKhAr8CwQLCAuABswLgAd8BwwLSAdQB5QGwAq8CngLEAsUCngK8AsYCngLGAscCngLHAsQCsALIArECxQLEAskCyALKAssCyQLEAswCzQLOAsQCzwKyAt8BswLBAuAB0ALRAtIC0gHTAtQC0gHDAtMCywLKAtUC1gLXAtgC1gLYAtkC1gLZAtoCygLbAtUC3ALMAsQC7QHdAu4B3gLfAtEC4ALhAuIC4gLhAuMC1QLbAuQC1wLlAtgC2wLmAuQCzgLcAsQC5wLoAs0C3QLpAu4B3QLqAukC0QLrAtICugLsArcC5ALmAu0C5QLuAtgC5gLvAu0CzQLwAs4C6gLxAukC6gLyAvEC4QLQAuMCugLzAuwC7QLvAvQC7QL0AvUC9gLYAvcC2ALuAvcC+AL5AucC8gL0AvEC8gL1AvQC4QLgAvcC4AL2AvcCugL6AvMCzgLwAvoC+wL8Av0C/AL7Av4C/AL/Av0C+wIAA/4C/QL/AgED/wICAwED0gIDA9ACtgIEA9QBAQMCAwUD3wLrAtEC4AEGA94CAgMHAwUDCAPDAtQBBQMHAwkDBgPfAt4CwgIKA+ABBwMLAwkDBAMMA9QBCQMLAw0DCgMOA+ABCwMPAw0DEAMIA9QBDgMGA+ABDQMPAxEDCgMSAw4DDwMTAxEDDAMUA9QBFQMWAxQDFAMWA9QBFgMQA9QBFQMUAxcDEQMTAxgDGQMaAxIDEwMbAxgDFQMXAxwDFwMdAxwDHAMdAx4DGgMOAxIDGQMfAxoDGQMgAx8DGAMbAyEDGQMiAyADGwMjAyEDHAMeAyQDIQMjAyUDIgMmAyADIwMnAyUDJAMeAygDKQMqAysDKQMrAywDLQMuAy8DMAMxAzIDMQMwAzMDLQM0AzUDMQM2AzIDMAM3AzMDMgM2AzgDMwM3AzkDNAM6AzUDNgM7AzgDPAMEA7YCLwM9Az4DNwM/AzkDuAJAA7kCQQM6A0IDPgM9A0MDOAM7A0QDAwNFA9ACOQM/A0YDOgNHA0IDPQNIA0MDOwNJA0QDtQI8A7YCPwNKA0YDQAO0ArkCSwNMA00DQgNHA04DRANJA08DRQPjAtACQwNIA1ADHQNRAx4DRgNKA1IDTQNMA1MDVANVA1YDVANXA1UDWANZA1oDLAMrA1sDIANcAx8DIANdA1wDHgNRA14DKwNfA1sDSANgA1ADYQNiA2MDSQNkA08DZQO1ArQCSgNmA1IDRwNnA04DQANoA7QCTgNnA2kDUgNmA2oDUgNqA2sDZwNsA2kDZANtA08DaANlA7QCUANgA24DbwNwA3EDbwNyA3ADYANzA24DYwNiA3QDdQN2A2IDTwNtA3cDRQN4A3kDRQN5A+MCcANyA3oDcAN7A3EDaANAA3wDcQN7A30DcgN+A3oDfwPzAvoCegN+A4ADewOBA30DdwNtA4IDeAODA3kDgAN+A4QDfQOBA4UDbgNzA4YDcwOHA4YDdgN0A2IDbQOIA4IDaAN8A4kDfgOKA4QD8AJ/A/oCgQOLA4UDiQN8A4wDhAOKA40DhQOLA44DigOPA40D6ALwAs0CiwOQA44DggOIA5EDeAOSA4MDhwOTA4YDdgN1A5QDiAOVA5EDiQOMA5YDjgOQA5cDhgOTA5gDlAN1A5kDkgOaA4MDjwObA40D+QLoAucCjQObA5wDkAOdA5cDmAOTA54DkQOVA58DkgOgA5oDmAOeA6EDogOjA6QD+AKjA/kCowP4AqQDjAOlA5YDlwOdA6YDpwOoA6UDlAOZA6kDmQOqA6kDlQOrA58DqAOWA6UDoAOsA5oDrQOuA68DrQOvA7ADsQOyA7MDswOyA7QDnAObA7UDmwO2A7UDnQO3A6YDtQO2A7gDtgO5A7gDtwO6A6YDpgO6A7sDvAPaAL0DvgO/A8ADwQPaALwDwgPbAMEDwwPEA8IDxQPGA8cDugDPALsAxgPIA8kDxgPJA8cD2wDaAMEDyAPDA8kD2gDKA70DywPMA80DzAPOA80DzQPOA88DzgPQA88DvwPRA8ADzwPQA9ID0APTA9IDvwO+A9QD0gPTA9UD0wPWA9UD1AO+A9cD1QPWA9gD1gPZA9gDvgPaA9cD2APZA9sDxwPcA8UD2QPdA9sD2gPeA9cD2gPfA94D2wPdA+AD3APhA8UD3QPiA+AD4wPkA+UD4APiA+YD3APnA+ED6APpA+oD6wPqA+wD4gPtA+YD5QPrA+wD5gPtA+4D5wPvA+ED7QPwA+4D6QPsA+oD7gPwA/ED5wPyA+8D8APzA/ED6QPoA/QD9QP2A/cD9QP3A/gDSQFtAUYB3gP5A+MDbAH6A20BbAH7A/oDwgPEA9sA3wP5A94D/AP9A/4D/gP9A/8D/wP9AwAE+wMBBPoDyAMCBMMDAgTEA8MD+wMDBAEE5APrA+UDBAQFBN8D/QMGBAAEAAQGBAcEBgQIBAcEBwQIBAkEyAMKBAIECAQLBAkE+QPkA+MDCQQLBAwEDQQCBA4EAgQKBA4EDwQQBAQECwQRBAwE+QPfAxIEDgQTBA0EFAQVBA8EDAQRBBYEDgQXBBMEEQQYBBYEBQQSBN8DAwQZBAEEAwQaBBkEDgQbBBcEHAQdBBQEDgQeBBsEHwQdBBwEGAQgBBYEEAQFBAQEFgQgBCEEDgQiBCMEDgQjBB4EIQQgBCQEIgQlBCMEIAQmBCQEJwQQBA8EJAQmBCgEJQQpBCMEGgQqBBkEGgQrBCoEJgQsBCgEFQQnBA8EKAQsBC0EKQQuBC8ELAQwBC0EMQQVBBQELgQyBDMEHQQxBBQELQQwBDQEMgQ1BDMEMAQ2BDQEMQQdBDcENAQ2BDgEMgQ5BDUEKwQ6BCoEKwQ7BDoENgQ8BDgENwQdBD0EOAQ8BD4EOQQ/BDUEPARABD4EPQQdBEEEQgRDBEQEQgREBEUEOwSuAToEOwSvAa4BRQREBEYENQRHBDMENQRIBEcEMwQvBC4ELwRJBCkEHQQfBEoEHQRLBEwEHQRNBEsERAROBEYEHQRPBE0EHQRQBE8EHQRKBFAErwG7AbABUQRSBFMEUgRRBFQEUgRUBFUEUgRWBFMEUwRWBFcEVgRYBFcESQQjBCkEIwRJBFkEIwRZBFoEuwFbBLwBIwRcBF0EIwRaBF4EIwReBF8EIwRfBGAEIwRgBFwEVwRYBGEEWARiBGEETwRQBGMEYQRiBGQEYgRlBGQEYwRQBGYEZARlBGcEZgRQBGgEZQRpBGcEWwTPAbwBWwTQAc8BagRrBGwEbQRuBFwEagQjBF0EagRdBG8EagRvBGsEUARwBGgEUATSAXEEUARyBHAEUARzBHIEUAR0BHMEUAR1BHQEdgR3BHQEdQR2BHQEUAR4BHUEUARxBHgEZwRpBHkEaQR6BHkEeQR6BHsE0AHcAdEBawR8BGwE0gF9BHEE0gF+BH0E0gF/BH4E0gHUAn8EgASBBNQCegSCBHsEfATfAWwE3wF8BIME3wGDBIQEhASFBM8CzwLfAYQEewSCBIYEggSHBIYEhgSHBIgEhwSJBIgEiQSKBIgEiASKBIsEiwSKBIwEbQSNBI4EbgRdBFwEbQSOBG4EdwR2BI8EigSQBIwEdwSPBJEEjQSSBI4EkQSPBJMEjASQBJQEjQSVBJIEkASWBJQEkQSTBJcEkwSYBJcElQSZBJIEmgSbBJwEmgScBJ0EngSfBKAEnwSeBKEEnwSiBKAEngSjBKEEoASiBKQEoQSjBKUEogSmBKQEowSnBKUEpwSoBKUEpQSoBKkEpASmBKoEpgSrBKoEqwSsBKoEqgSsBK0ErQSsBK4ErASvBK4ErgSvBLAErwSxBLAEsASxBLIEhQSzBM8CsQS0BLIEgQR/BNQCsgS0BLUEhQS2BLMEtAS3BLUEgQSABLgEtQS3BLkEugS7BLYEtwS8BLkEgAS9BLgEuwSzBLYEvQS+BLgEugS/BLsEvgS9BMAEuQS8BMEEuQTBBMIEugTDBL8EvgTABMQEwgTBBMUEwwTGBMcEwwTHBL8EwQTIBMUExATJBMoExATABMkEywTMBM0EywTNBM4EAAPPBP4CAAPQBM8E0ATRBM8E0ATSBNEE0gTTBNEE0QTTBNQECgDVBNYECgDWBNcECgDXBNgE2QQQANgE2gTbBBAAEAAKANgEEADZBNoE3ATdBN4EGgDfBOAEGgDhBN8EGgDiBOEE4wTkBBoAGgAjAOME5QTmBOcE5wTmBOgE6ATmBOkE5gTqBOkE6QTqBOsE6gTsBOsE6wTsBO0E7ATuBO0E5ATiBBoA7QTuBO8E2wTwBBAA7gTxBO8E5ATyBOIE8wT0BPUE9AT2BPUE7wTxBPcE8AT4BBAA+QT6BPsE/AT9BP4E+QT/BPoE8QQABfcE5AQBBfIEAgUDBQQF/AT+BAUF/wQGBfoE/wQHBQYFBwUIBQYFBwUJBQgFCgULBQwFBAUDBQ0FCQUOBQ8FBQX+BBAFDAURBRIFEgUTBRQF9wQABRUF8AQWBfgECQUPBQgFFAUXBRgFAAUZBRUFAQUaBfIEAwUbBQ0FBQUQBRwFDgUXBQ8FDQUbBR0FDgUeBRgFDgUYBRcFHAUQBR8FHgUgBRgFFQUZBSEFFgUiBfgEHQUbBSMFIAUkBRgFGQUlBSEFAQUmBRoFGwUnBSMFHAUfBSgFKAUfBSkFIQUlBSoFIgUrBfgEIwUnBSwFIAUmBSQFJQUsBSoFJgUBBSQFJwUqBSwFKAUpBSIFIgUpBSsFKwUtBfgELgUvBTAFLgUwBTEFMQUwBTIFMAUzBTIFMgUzBTQFMwU1BTQFNAU1BTYFNQU3BTYFNgU3BTgFNwU5BTgFOAU5BToFKwU7BS0FOQU8BToFPQUXBRQFOgU8BT4FOwU/BS0FPAVABT4FEwU9BRQFPgVABUEFQgVDBT8FQAVEBUEFEQUTBRIFQQVEBUUFRgVHBUIFRAVIBUUFSQURBQwFSgVLBUwFTQVOBU8FUAVRBVIFTQVTBU4FUAVSBVQFVQVWBVcFVgVYBVcFRQVIBVkFWgVHBUYFTgVTBVsFVgVcBVgFSAVdBVkFCwVJBQwFUwVeBVsFSwVfBUwFYAVhBWIFCwUKBWMFXAVkBVgFWQVdBWUFYgVmBWAFWwVeBWcFXAVoBWQFZAVoBWMFXwVmBUwFXQVnBWUFaAULBWMFXgVlBWcFZgVfBWAFaQVqBWsFagVsBWsFQwUtBT8FawVsBW0FRwVDBUIFYQVaBWIFbAVuBW0FYQVvBVoFbQVuBXAFYQVxBW8FbwVHBVoFbgVyBXAFcAVyBXMFdAV1BXEFcQV1BW8FcgV2BXMFYwUKBXcFcwV2BXgFcQV5BXoFcQV6BXQFPAB7BT0APAB8BXsFPQA/AD4AdgV9BXgFdwUKBX4FPwBDAEAAfAV/BXsFfAWABX8FeAV9BYEFeQWCBXoFQwBLAEQAgAWDBX8FgAWEBYMFfQWFBYEFCgVpAH4FgQWFBYYFggWHBXoFhQWIBYYFaQCJBX4FSwBaAEwAhAVcAIMFhAVdAFwAhgWIBYoFhwWLBXoFiAWMBYoFaQCNBYkFigWMBY4FiwWPBXoFjAWQBY4FaQCRBY0FjgWQBZIFjwWTBXoFaQCUBZEFkAWVBZIFXQBsAF4AaQCWBZQFaQBrAJYFkgWVBZcFmAWZBZoFmQWbBZoFlQWcBZcFlgVrAJ0FngWfBaAFngWgBaEFlwWcBaIFmgWjBZgFnAWkBaIFnQVrAKUFpgWiBacFqAWYBaMFpwWiBaQFqQWlBWsAbACHAG0AoQWgBaoFmAWrBawFmAWsBZkFmwV6BZMFmwWTBZoFmwWtBXoFoAWuBaoFawCvBbAFawCxBa8FawCyBbEFawCzBbIFawDAA7MF0gC0BXUAtAXAA3UAwANrAHUAhwCqAIgAtQW2BbcFtgW4BbcFtwW4BbkFuAW6BbkFuQW6BbsFugW8BbsFuwW8Bb0FrQW+BXoFvAW/Bb0FrQXABb4FvQW/BcEFvgXABcIFwwXEBcIFqwC2ALAAxAW+BcIFwwXFBcoDvwXGBcEFswXAA8cFwQXGBcgFxgXJBcgFxwXAA8oFyAXJBcsFyQXMBcsFygXAA80FzgXKA8UFxAXDBcoDtgC6ALcAywXMBc8FzAXQBc8FzQXAA9EFzwXQBdIF0AXTBdIFwAPRA9EF0gXTBdQF1QXWBc4F0wXXBdQF0QPYBdEF1gW9A84F1AXXBdkF2gXbBdUF1wXcBdkF0QPdBdgF2QXcBd4F3wXgBdoFvQPKA84F3AXhBd4F4gXjBeQF4wXdBeQF3gXhBeUF2wXWBdUF5AXmBeIF4AXbBdoF5gXnBeIF3wXoBeAF5wXmBekF6gXoBesF6AXfBesF4QXsBeUF5wXpBe0F6QXuBe0F7wXwBfEF7wXxBfIF8wX0BfUF8wX1BfYF9gX1BfcF9gX3BfgF+AX3BfkF9wX6BfkF+QX6BcsD+gXMA8sD3QXjBdgFMAE1AfsFNQE+AfsF/AX9Bf4F/wUABgEGAgYDBgQG/wUBBgUGBgYHBggGBAYDBgkGCgYLBgwGDQYOBg8GEAYRBhIGDQYTBg4GEAYSBhQGFQYWBhcG/QUYBv4FCAYHBhkGDAYLBhoGFgYbBhcGBQYBBhwG/QUdBhgGDgYTBh4GFgYfBhsGIAYhBiIGIwYkBiUGAQYmBhwGCAYZBicGEwYoBh4GDAYaBikGIQYqBiIGJAYrBiUGHAYmBiwGLQYuBh0GHgYoBi8GHwYwBjEGGQYyBicGJgYzBiwGGgY0BikGKAY1Bi8GNgY3Bi0GOAY5BjYGMgY6BicGNAY7BikGPAY9BjAGPgY/BjwGOQY3BjYGQAZBBkIGQwZEBkUGPwY9BjwGLAYzBkYGLwY1BkcGMwZIBkYGMgZJBjoGNQZKBkcGNAZLBjsGKgZMBiIGKgZNBkwGLgYYBh0GTgZPBjkGQgZBBkkGSQZBBjoGJQYrBlAGJQZQBlEGRQZEBksGSwZEBjsGGwYfBjEGUgZTBj8GRgZIBlQGNgZVBjgGRwZKBlYGPAZXBj4GUQZQBlgGSwZZBkUGSQZaBkIGWwZcBlIGSAZdBlQGQQZABl4GSgZfBlYGRAZDBmAGTQZhBkwGNwYuBi0GUAZiBlgGPQYxBjAGVAZdBmMGVQZkBjgGVgZfBmUGVwZmBj4GTAZhBmcGaAZCBmkGQgZaBmkGXQZqBmMGXgZABmsGXwZsBmUGYAZDBm0GZAZuBjgGawZABm8GbQZDBm4GZgZvBj4GYwZqBnAGZAZxBm4GZQZsBnIGZgZzBm8GagZyBnAGawZvBnMGbAZwBnIGbQZuBnEGdAZ1BtwEdAbcBHYGdwZ4BnkGdwZ6BngGewZ8Bn0GfgZ/BgAAZwZhBoAGaQaBBmgGWAZiBoIGWQaDBkUGhAaFBoYGhwaIBhoAfAaJBn0GigYGAIsGYgaMBoIGjQY9Bj8GYQaOBoAGjwY3BjkGhQaQBoYGkQYKAJIGfwaTBgAAfQaJBpQGgAaOBpUGgQaWBmgGggaMBpcGgwaYBkUGiAaZBhoAhgaQBpoGegabBngGAACTBpwGnQaeBgEAAACfBqAGAAChBp8GAACiBqEGAADxAaIGAQCcBp0GAQAAAJwGowakBvEBBgClBosGBgCmBqUGBgAIAKYGeAabBqcGBgCoBqkGBgCpBqoGBgCqBqsGqwasBgkACACtBqYGCQAGAKsGdgbcBN4ECgCuBpIGCgCvBq4GCgAMAK8GmAawBrEGsQayBgwAGgCZBrMGswa0BhsAGwAaALMGiQa1BpQGjAa2BpcGUwaNBj8Gjga3BpUGTwaPBjkGkAa4BpoGlAa1BrkGlQa3BroGlga7BmgGlwa2BrwGgwa9BpgGmga4Br4GtQa/BrkGtwbABroGTwZOBsEGtgbCBrwGwwZTBlIGuAbEBr4GuQa/BsUGngbGBgEAugbABscGlgbIBrsGvAbCBskGvQawBpgGvgbEBsoGtAbLBhsAvwbMBsUGpgatBs0GwAbOBscGwQZOBs8GwgbQBskGXAbDBlIGxAbRBsoG0gavBgwAxQbMBtMGngbPBsYGxwbOBtQGyAatBrsGyQbQBtUGsAayBrEGygbRBtYGywZbBhsAzAbUBtMGzQatBsgGzgbTBtQGzwZOBsYG0AbWBtUGXAZbBssG0QbVBtYGsgbSBgwA1wbYBtkG2AbaBtkG2QbaBtsG2gbcBtsG2wbcBt0G3AbeBt0G3QbeBt8GrAbgBgkA3gbhBt8G4gaiBvEB3wbhBuMG4AbkBgkA4QblBuMG5gbiBvEB4wblBucG5Ab7AQkA5QboBucGpAbmBvEB5wboBukG5AbqBvsB6wbsBu0G+wHqBusG6AbuBukGpAajBu8G8AbxBvIG6QbuBvMG6gb0BusG7gb1BvMGowbxBu8G9gb3BvgG8Ab5BvEG8wb1BvoG9AbsBusG9wb6BvgG9Qb4BvoG8Qb5Bu8G+wb8Bv0G+wb+BvwG+wb/Bv4G/AYAB/0G/QYABwEHAAcCBwEH/wYDB/4G/wYEBwMHAQcCBwUHAgcGBwUHBAcHBwMHBAcIBwcHBQcGByUABQclACQACAcnAAcHCAcoACcAJQArACYACQcKBwsHCQcFAgoHCQcGAgUCCgcMBwsHDQcOBw8HEAcRBxIHEwcUBxUHEwcVBxYHDgcXBw8HGAcZBxoHEgcRBxsHGAccBxkHDwcXBx0HHgcfBxQHFwcgBx0HGQchBxoHHQcgB/YGIgcjBx4HIAf3BvYGIQckBxoH8gYlB/AGHwcVBxQHIwcfBx4HIgcmByMHJgciB/AGJwcoB+wGIQcpByQHKQcnByQHJwcpBygHKAcqB+wGKwcsBy0HKwcuBywHLgcvBywHLgcwBy8HLwcwBzEHMAcyBzEHMQcyBzMHMgc0BzMHMwc0BzUHKgftBuwGNAc2BzUHJQcmB/AGNQc2BzcHKgc4B+0GNgc5BzcHJQfyBjoHNwc5BzsHOAc8B+0GOQc9BzsHOgfyBj4HPgfyBj8HPAdAB+0GPQdBBzsHPgc/B0IHOwdBB0MHPAdEB0AHQgc/B0UHRAdGB0AHQwdBB0cHRAdIB0YHQQdJB0cHQgdFB0oHSwdMB00HTgdPB1AHUQdSB1MHTgdQB1QHVQdWB1cHUwdSB1gHTAdZB00HVwdWB1oHVAdQB1sHTAdcB1kHRwdJB10HSAdeB0YHUAdfB1sHVwdaB2AHSQdhB10HSgdFB2IHYgdFB1kHWwdfB2MHXAdkB1kHXQdhB2UHZgdgB2cHZwdoB2YHXwdlB2MHYAdaB2cHYQdjB2UHYgdZB2QHaQdqB2sHagdsB2sHawdsB20HaAdeB2YHbAduB20HWQdFB28HcAdxB0UHcgdGB14HbgdzB20Hbgd0B3MHcQdvB0UHdQd2B3AHaAd3B3IHaAdyB14HeAd5B3UHcwd0B3oHewdyB3wHcgd3B3wHdAd9B3oHcQdwB34Hegd9B38HfAeAB3sHgQeCB3gHCwcMB4MHDAeEB4MHfQeFB38Hdgd+B3AHhgeHB4EHfweFB4gHgAeJB3sHgweEB4oHhAeLB4oHhQeMB4gHjQd2B3UHiAeMB44HiQePB3sHjAeQB44HeQeNB3UHigeLB5EHiweSB5EHjgeQB5MHiQeUB48HkAeVB5MHlgd5B3gHkweVB5cHlAeYB48HlQeZB5cHggeWB3gHlweZB5oHmwecB5gHmQedB5oHngeCB4EHkQeSB58HkQefB6AHoQeeB4EHmweiB6MHmgedB6QHpQemB6IHnQenB6QHngehB6gHqQeqB6sHqAehB6sHrAetB64HrAevB60HsAexB7IHswe0B6oHpAenB7UHoge2B6UHsQe1B7IHtwelB7YHpweyB7UHqAeqB7QHqgeoB6sHoAefBxUCnwcTAhUCrwe4B60HqgepB7kHnAePB5gHrQe4B7oHpQe7B7wHpQe8B6YHowecB5sHpgejB6IHowe9B5wHFQIUAr4HvwfAB8EHwAfCB8EHwQfCB8MHvgcUAhkCwgfEB8MHwwfEB8UHxAfGB8UHxQfGB8cHvQfIB5wHxgfJB8cHhwehB4EHvQfKB8gHxwfJB8sHGQIYAswHhgfNB4cHhgfOB80HhgfPB84H0AfRB9IHzwfTB84HzwfSB9MHyAfKB9QH1QfWB9QHGALXB8wH1gfIB9QH1QfYB9kHyQfaB8sHywfaB9sH2gfcB9sH2wfcB90H3AfeB90HzAfXB98H0gfgB9AH4QfZB9gH1gfVB9kH1wfiB98H3QfeB+MH3gfkB+MH4wfkB+UH5AfmB+UH0gfRB9MH5QfmB+cH6AfpB+EH5gfqB+cH0AfrB+wH7QfuB+8H7wfwB/EH6wfxB+wH6QfyB+EH6AfzB+kH5wfqB/QH6Af1B/MH6gf2B/QH8AfsB/EH9Qf3B/MH9Af2B/gH9Qf5B/cH3wfiB/oH0gf7B+AH4AfrB9AH4gf8B/oH2QfyB/0H8gfZB+EH9gf+B/gH7gfwB+8H+Qf/B/cH+Af+BwAI+AcACAEI+QcCCP8H7gftBwMI7QcECAMIBQgGCAcIBwgGCAgIAggJCP8H+gf8BzMCNgIKCPsH/Ac0AjMC8gcLCP0HCgjgB/sHNgIMCAoINgINCAwINgI4Ag0ICwhCAv0HQgILCA4IQgIOCA8IQgIPCCkCEAgRCBIIEAgTCBEIEQgTCBQIEwgVCBQIFAgVCBYIFQgXCBYIFggXCBgIFwgZCBgIGQgaCBgIGAgaCBsIGggcCBsIGggdCBwIHAgdCB4IHQgfCB4IHggfCCAIDgghCA8IHwgiCCAIDAgNCCMIIwgNCCQIIQglCA8IIAgiCCYIIQgnCCUIIggoCCYIIwgkCCkIKQgkCCoIJwgrCCUIJggoCCwIKAgtCCwIcQJzAi4IcwIvCC4ILggvCDAILwgxCDAIKQgqCDIIJwgzCCsILQg0CCwILQg1CDQIMgg2CDcIOAg5CDoIKgg2CDIIOgg7CDwIPQg+CD8IPghACD8IPghBCEAIQQgzCEAINQhCCDQINQhDCEIIOwg3CDwIPwhECD0IQwhFCEIIQwhGCEUIOQg7CDoIRAhHCD0IRghICEUIOQg4CEkIRQhICEoIRAhLCEcITAhNCE4ITghNCE8IUAhRCFIIUghRCFMIUwhRCFQIMAgxCFUINgg8CDcIKghWCDYIQQgrCDMIKwhBCFcIMQhYCFUIUQhZCFQIWQhaCFQIWQhbCFoIWghbCFwIQQhdCFcIWwheCFwINghWCF8IYAhhCFYIXAheCGIIYwhkCFcIVwhdCGMIXghlCGIIZghfCFYIYghlCGcIZAhoCFcIZQhpCGcIaghmCFYIVQhYCIECWAiCAoECZwhpCGsIaAhsCFcIaQhtCGsIYQhqCFYIawhtCG4IaAhvCGwIbQhwCG4IYQhgCHEIbwhyCGwIbghwCHMIYAh0CHEIYAh1CHQIdQh2CHQIdgh1CHcIcgh4CHkIegh7CHgIbAhyCHkIcAh8CHMIcwh8CH0IfAh+CH0IfQh+CH8IgAh7CHoIfgiBCH8IdwiCCHYIfwiBCIMIegiECIAIhQiGCHUIhwh5CHgIgQiICIMIiQiKCIsIgwiICIwIgwiMCI0IhAiOCIAIiwiKCI8IkAiRCJIIkAiTCJEIkAKPApQIggiJCHYIlQiWCJcIhgh3CHUIhQiYCIYIhQiZCJgIhQiVCJkIlQiaCJkIlQiXCJoIhwibCHkIjwKcCJQInQieCJ8ImwidCHkInQibCKAInQigCJ4IngihCJ8IoQiiCJ8IowikCKIIkwilCJEIigimCKcIigiCCKYIggiKCIkIgAioCHsIgAipCKgIkQilCKoIewiHCHgIlAicCKsIrAitCJYIlgitCJcInAiuCKsIpAifCKIIowivCKQIsAixCLIIsQiwCLMIsQi0CLIIsAi1CLMIswi1CLYItQi3CLYIqwiuCLgIuQi6CJYIrgi7CLgIrwi8CKQItgi3CL0Itwi+CL0IvQi+CL8IvgjACL8IvwjACMEIwAjCCMEIuAi7CMMIxAjFCLkIugisCJYIuwjGCMMIvAjHCKQIyAjJCK8IwQjCCMoIwgjLCMoIygjLCMwIwwjGCKwCzQjOCMQIxgi7AqwCvAjPCMcIywjQCMwIrQLRCKsCugjSCKwIqwLTCM0I1AjVCNYIzwjXCMcI1wjYCMcI1wjUCNgI1AjWCNgI1QjZCNYIzAjQCNoI0AjbCNoI2gjbCNwI2wjdCNwI3QjeCNwI3QjfCN4I3wjgCN4I3wjhCOAI4gjjCMgI5AjlCNYC4AjhCOYI2gJhA9YC5QjnCNYC5witAtYC5wjoCK0C6QjqCOsI6gjSCOsI6QjrCOwI0gjqCKwI7Qi6CLkIxQjtCLkI4AjmCO4I4gjvCPAIyQi8CK8I4wjJCMgI4gjwCOMI6QjsCPEI7AjyCPEI8wj0CPUI7wj2CPAI9Qj0CPcI+Aj5CPoI+Qj4CPsI+Qj8CPoI+Aj9CPsI+gj8CP4I+wj9CP8I/AgACf4I/QgBCf8I/ggACQIJAAkDCQIJ/wgBCQQJAQkFCQQJBAkFCQYJBQkHCQYJzgjFCMQIBgkHCQgJ2QjAAtYICQkKCcACCgkLCcACBwkMCQgJDQnOCM0IsQLIAssCDgkJCcACCAkMCQ8J2QgQCcACDAkRCQ8J0QgSCasCEAkOCcACDwkRCRMJ2QgUCRAJEQkVCRMJEgkWCasCYgNhA9oCEwkVCRcJGAkZCRQJFQkaCRcJFgkbCasCFwkaCRwJHQkeCRgJGgkfCRwJIAkhCSIJIAkjCSQJIwkbCSQJIAkkCSEJIwnTCBsJGwnTCKsCIgkhCSUJGQkQCRQJHgkZCRgJHAkfCSYJHQknCSgJHQkoCR4JHwkpCSYJIgklCSoJKQkrCSYJKgksCS0JKgklCSwJJgkrCS4JLwkwCScJMQkyCTMJMAkoCScJMwkyCTQJNQk2CTcJNgk1CTgJNgk5CTcJNQk6CTgJNwk5CTsJOAk6CTwJOQk9CTsJOgk+CTwJOwk9CT8JPAk+CUAJPQlBCT8JPglCCUAJ0wgNCc0IPwlBCUMJQAlCCUQJCwm/AsACQQlFCUMJQglGCUQJRwnRCK0CRglICUQJSQlHCa0CRAlICUoJCwlLCb8CSglICUwJSwlNCb8CSAlOCUwJ6AhJCa0CTAlOCU8JTQlQCb8C6AhRCUkJTglSCU8JUQlTCVQJUQnoCFMJUwlLA1QJVANWA1AJTwlSCVUJUAlWCVQDUglXCVUJVAlNA1gJVQlXCVkJVQlZCVoJVglbCVQDWAlNA1wJXQlYA14JXQlfCVgDLgMtAzUDLgNgCS8DNQM6A0EDYAk9Ay8DSwNNA1QJVgO/AlAJYQPkCNYCXwlZA1gD");function Hc(i,t){if(t===pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===qr||t===ga){let e=i.getIndex();if(e===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===qr)for(let o=1;o<=n;o++)s.push(e.getX(0)),s.push(e.getX(o)),s.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(e.getX(o)),s.push(e.getX(o+1)),s.push(e.getX(o+2))):(s.push(e.getX(o+2)),s.push(e.getX(o+1)),s.push(e.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}var Ma=class extends Li{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Kc(e)}),this.register(function(e){return new Jc(e)}),this.register(function(e){return new oh(e)}),this.register(function(e){return new ah(e)}),this.register(function(e){return new lh(e)}),this.register(function(e){return new Qc(e)}),this.register(function(e){return new th(e)}),this.register(function(e){return new eh(e)}),this.register(function(e){return new nh(e)}),this.register(function(e){return new Zc(e)}),this.register(function(e){return new ih(e)}),this.register(function(e){return new $c(e)}),this.register(function(e){return new rh(e)}),this.register(function(e){return new sh(e)}),this.register(function(e){return new Yc(e)}),this.register(function(e){return new ch(e)}),this.register(function(e){return new hh(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=es.extractUrlBase(t);o=es.resolveURL(c,this.path)}else o=es.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new jr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Df){try{o[fe.KHR_BINARY_GLTF]=new uh(t)}catch(u){s&&s(u);return}r=JSON.parse(o[fe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new xh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case fe.KHR_MATERIALS_UNLIT:o[u]=new qc;break;case fe.KHR_DRACO_MESH_COMPRESSION:o[u]=new fh(r,this.dracoLoader);break;case fe.KHR_TEXTURE_TRANSFORM:o[u]=new dh;break;case fe.KHR_MESH_QUANTIZATION:o[u]=new ph;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function kx(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}var fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yc=class{constructor(t){this.parser=t,this.name=fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new vt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ts(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ua(h),c.distance=u;break;case"spot":c=new ha(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},qc=class{constructor(){this.name=fe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ce}extendParams(t,e,n){let s=[];t.color=new vt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],gn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Ve))}return Promise.all(s)}},Zc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Kc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Ht(a,a)}return Promise.all(r)}},Jc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},$c=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Qc=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new vt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ve)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},th=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},eh=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new vt().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},nh=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ih=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new vt().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ve)),Promise.all(r)}},sh=class{constructor(t){this.parser=t,this.name=fe.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},rh=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){let n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},oh=class{constructor(t){this.parser=t,this.name=fe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},ah=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},lh=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},ch=class{constructor(t){this.name=fe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},hh=class{constructor(t){this.name=fe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new ae,m=new B,p=new be,b=new B(1,1,1),S=new cn(g.geometry,g.material,f);for(let x=0;x<f;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&b.fromBufferAttribute(l.SCALE,x),S.setMatrixAt(x,_.compose(m,p,b));for(let x in l)if(x==="_COLOR_0"){let F=l[x];S.instanceColor=new xs(F.array,F.itemSize,F.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);me.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Df="glTF",Zr=12,Cf={JSON:1313821514,BIN:5130562},uh=class{constructor(t){this.name=fe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Df)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zr,r=new DataView(t,Zr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Cf.JSON){let c=new Uint8Array(t,Zr+o,a);this.content=n.decode(c)}else if(l===Cf.BIN){let c=Zr+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=fe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=gh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=gh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=fr[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},a,c,gn,f)})})}},dh=class{constructor(){this.name=fe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},ph=class{constructor(){this.name=fe.KHR_MESH_QUANTIZATION}},Sa=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,g=t*c,_=g-c,m=-2*d+3*f,p=d-f,b=1-m,S=p-f+u;for(let x=0;x!==a;x++){let F=o[_+x+a],P=o[_+x+l]*h,L=o[g+x+a],D=o[g+x]*h;r[x]=b*F+S*P+m*L+p*D}return r}},Ox=new be,mh=class extends Sa{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Ox.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},If={9728:pn,9729:An,9984:Ec,9985:Dr,9986:Hs,9987:li},Pf={33071:Ti,33648:Or,10497:ti},Wc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Fx={CUBICSPLINE:void 0,LINEAR:er,STEP:tr},jc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new te({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function bs(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Di(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function zx(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Gx(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Vx(i){let t,e=i.extensions&&i.extensions[fe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Xc(e.attributes):t=i.indices+":"+Xc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Xc(i.targets[n]);return t}function Xc(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function _h(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Hx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wx=new ae,xh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new kx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new la(this.options.manager):this.textureLoader=new fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return bs(r,a,s),Di(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[fe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(es.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=Wc[s.type],a=fr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Ne(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Wc[s.type],c=fr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(d&&d!==u){let p=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=e.cache.get(b);S||(_=new c(a,p*d,s.count*d/h),S=new Gr(_,d/h),e.cache.add(b,S)),m=new Vr(S,l,f%d/h,g)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),m=new Ne(_,l,g);if(s.sparse!==void 0){let p=Wc.SCALAR,b=fr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,F=new b(o[1],S,s.sparse.count*p),P=new c(o[2],x,s.sparse.count*l);a!==null&&(m=new Ne(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let L=0,D=F.length;L<D;L++){let y=F[L];if(m.setX(y,P[L*l]),l>=2&&m.setY(y,P[L*l+1]),l>=3&&m.setZ(y,P[L*l+2]),l>=4&&m.setW(y,P[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=If[f.magFilter]||An,h.minFilter=If[f.minFilter]||li,h.wrapS=Pf[f.wrapS]||ti,h.wrapT=Pf[f.wrapT]||ti,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pn&&h.minFilter!==An,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=s.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;e.isImageBitmapLoader===!0&&(g=function(_){let m=new an(_);m.needsUpdate=!0,f(m)}),e.load(es.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Di(u,o),u.userData.mimeType=o.mimeType||Hx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[fe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[fe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[fe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ys,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Wr,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return te}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[fe.KHR_MATERIALS_UNLIT]){let u=s[fe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new vt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ve)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Pe);let h=r.alphaMode||jc.OPAQUE;if(h===jc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===jc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ce&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ht(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ce&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ce){let u=r.emissiveFactor;a.emissive=new vt().setRGB(u[0],u[1],u[2],gn)}return r.emissiveTexture!==void 0&&o!==Ce&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Ve)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Di(u,r),e.associations.set(u,{materials:t}),r.extensions&&bs(s,u,r),u})}createUniqueName(t){let e=Ue.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Lf(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=Vx(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[fe.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Lf(new xe,c,e),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Bx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=o[d],p,b=c[d];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Ko(_,b):new Zt(_,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?p.geometry=Hc(p.geometry,ga):m.mode===jn.TRIANGLE_FAN&&(p.geometry=Hc(p.geometry,qr));else if(m.mode===jn.LINES)p=new ea(_,b);else if(m.mode===jn.LINE_STRIP)p=new or(_,b);else if(m.mode===jn.LINE_LOOP)p=new na(_,b);else if(m.mode===jn.POINTS)p=new ar(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Gx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Di(p,r),m.extensions&&bs(s,p,m),e.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&bs(s,u[0],r),u[0];let f=new Ee;r.extensions&&bs(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Je(ke.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Ki(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Di(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new ae;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new $o(a,l)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let b=0,S=f.length;b<S;b++){let x=f[b],F=d[b],P=g[b],L=_[b],D=m[b];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let y=n._createAnimationTracks(x,F,P,L,D);if(y)for(let v=0;v<y.length;v++)p.push(y[v])}return new aa(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Wx)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Hr:c.length>1?h=new Ee:c.length===1?h=c[0]:h=new me,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&bs(n,h,r),r.matrix!==void 0){let u=new ae;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new Ee;n.name&&(r.name=s.createUniqueName(n.name)),Di(r,n),n.extensions&&bs(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Rn||f instanceof an)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,l=[];ns[r.path]===ns.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ns[r.path]){case ns.weights:c=Ci;break;case ns.rotation:c=Ii;break;case ns.position:case ns.scale:c=Pi;break;default:n.itemSize===1?c=Ci:c=Pi;break}let h=s.interpolation!==void 0?Fx[s.interpolation]:er,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+ns[r.path],e.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=_h(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Ii?mh:Sa;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jx(i,t,e){let n=t.attributes,s=new Hn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),a.normalized){let h=_h(fr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new B,l=new B;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=_h(fr[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Lf(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=gh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return pe.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pe.workingColorSpace}" not supported.`),Di(i,t),jx(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?zx(i,t.targets,e):i})}var{sin:ba,cos:Nf,atan2:kf,hypot:Xx,abs:Yx}=Math;function He(i){return 4.29+.44*ba(3*i+.6)+.25*Nf(2*i)+.14*ba(5*i)}var en=(i,t)=>Yx(Xx(i,t)-He(kf(i,t))),nn=(i,t)=>.19-.041*t+.08*ba(i*.8+t*.25),yh=new ia(Array.from({length:128},(i,t)=>{let e=t*Math.PI/64,n=He(e);return new B(n*ba(e),0,n*Nf(e))}),!0);yh.arcLengthDivisions=2048;var qx=yh.getLength(),Uf=i=>yh.getPointAt((i/qx%1+1)%1);function Of(i,t){let e=Uf(t),n=2.635,s;for(let o=0;o<5;o++){s=Uf(t+n);for(let a of[s,e])a.y=nn(a.x,a.z);n+=2.635-s.distanceTo(e)}i.position.lerpVectors(e,s,.5),i.position.y+=.012;let r=s.sub(e).normalize();i.rotation.set(0,kf(-r.z,r.x),Math.asin(r.y),"YZX")}function Ff(i,t,e){let n=new Ee;i.add(n);let s=[],r=[],o=[];for(let[f,d,g,_]of[[-3.3,5.44,-4.5,3.7],[2.6,5.85,-5.4,3.1],[4.3,4.95,-3.6,1.8]]){let m=[],p=[],b=[];for(let x=0;x<166;x++){let F=t()*1.9-.95,P=.13+t()*.5,L=(t()-.5)*1.05,D=t()*1.45,y=.009+.042*t();for(let v=0;v<=16;v++){let N=v/16,H=F+P*(N-.5),V=m.length/3,tt=d+.68+.25*Math.sin(H*5)+.15*Math.cos(H*8+L)+L*(1-H*H)+.11*Math.sin(H*12+D*3),st=y*Math.sin(N*Math.PI);for(let et of[-1,1])m.push(f+H*_,tt+et*st,g+D+.24*Math.sin(H*6)+et*st*.64),b.push(.72+L,.82+L*.6,1);v&&p.push(V-2,V-1,V,V,V-1,V+1)}}let S=new xe;S.setAttribute("position",new $t(m,3)),S.setAttribute("color",new $t(b,3)),S.setIndex(p),n.add(new Zt(S,new Ce({vertexColors:!0,side:Pe,transparent:!0,opacity:.27,depthWrite:!1})))}for(let f=0;f<11;f++){let d=new Ee,g,_;do g=t()*12-6,_=t()*12-6;while(en(g,_)<1.3);for(let m of[-1,1]){let p=new cr(.088,7);p.scale(1,.64,1),p.translate(m*.087,0,0),d.add(new Zt(p,new Ce({color:[16751388,9887743,16775100][f%3],side:Pe})))}i.add(d),r.push({fly:d,x:g,z:_})}let a=new xe,l=new Float32Array(495);a.setAttribute("position",new Ne(l,3));let c=new ar(a,new ys({color:16772523,size:.043,transparent:!0,opacity:.76,depthWrite:!1}));c.frustumCulled=!1,i.add(c);for(let f=0;f<165;f++)s.push([12*t()-6,4*t(),12*t()-6]);let h=new cn(new mn(1,0),new Ce({color:16768932,transparent:!0,opacity:.105,depthWrite:!1}),28);h.frustumCulled=!1,i.add(h);let u=new me;return(f,d)=>{n.position.set(.39*Math.sin(.26*f),.12*Math.cos(.6*f),.17*Math.cos(f*.3)),r.forEach(({fly:g,x:_,z:m},p)=>{let b=f*1.6+p*9;g.position.set(_+.45*Math.sin(b),e(_,m)+1.18+.21*Math.sin(b*2),m+.38*Math.cos(b)),g.rotation.y=b,g.children.forEach((S,x)=>S.rotation.y=(x?1:-1)*(.75+.64*Math.sin(f*28+p)))}),s.forEach(([g,_,m],p)=>{l[3*p]=g+.78*Math.sin(.8*f+p),l[3*p+1]=_+.44*Math.cos(f+p),l[3*p+2]=m+.44*Math.sin(.6*f+p)}),a.attributes.position.needsUpdate=!0;for(let g=0;g<28;g++){let _=(f*1.75+g/28)%1;(!o[g]||_<o[g].age)&&(o[g]={v:new B(-1.55,.036,0).applyQuaternion(d.quaternion).multiplyScalar(.85).add(d.position)}),o[g].age=_,u.position.copy(o[g].v),u.position.y+=_*.34,u.position.z+=_*.23*Math.sin(g),u.scale.setScalar(.105*Math.sin(Math.PI*_)),u.updateMatrix(),h.setMatrixAt(g,u.matrix)}h.instanceMatrix.needsUpdate=!0}}function Ts(i,t){let{max:e,min:n,abs:s,sin:r,cos:o}=Math,a=ke.smoothstep(e(s(i),s(t)),6.12,7),l=.052*ke.smoothstep(n(s(i),s(t)),5.96,7)+.009*r(3*i+2*t)+.005*o(7*i-t);return[i*(1-l*a),t*(1-l*a)]}function Bf(i,t){let e=47,n=()=>(e=e*16807%2147483647)/2147483647,{sin:s,cos:r,hypot:o,abs:a,max:l,min:c,PI:h}=Math,u=ut=>new vt(ut),f=ke.smoothstep,d=(ut,$)=>s(ut*1.12+.55*s($*2)+$*.61)+.58*r($*1.73-ut*.31)+.22*s(3*ut+$*3),g=(ut,$)=>nn(ut,$)+f(en(ut,$),.86,2.1)*(.51-.042*$+.18*s(ut*.88+$)+.15*r(1.3*$)+.07*d(ut,$)+.04*s(5*ut)*r(4*$));function _(ut,$,E=!0){let I=new Zt(ut,$);return I.receiveShadow=!0,I.castShadow=E,i.add(I),I}let m=new vn(14,14,240,240).rotateX(-h/2),p=m.attributes.position,b=[];for(let ut=0;ut<p.count;ut++){let $=p.getX(ut),E=p.getZ(ut),I=en($,E),U=d($,E);[$,E]=Ts($,E),I=en($,E),p.setXYZ(ut,$,g($,E),E);let R=u(5531698).lerp(u(11695650),f(U,-.4,.1));u(15252601).lerp(u(11170367),.45*(1-f(a(I-.32),.025,.1))).lerp(R,f(I+.05*U+.09*n(),.63+.06*s($+E),.97)).multiplyScalar(.83+.24*n()+.05*U).toArray(b,ut*3)}m.setAttribute("color",new $t(b,3)),m.computeVertexNormals();let S=()=>new te({vertexColors:!0,flatShading:!0,side:Pe}),x=_(m,S()),F=[],P=[],L=[];for(let ut=0;ut<4;ut++)for(let $=0;$<=240;$++){let E=$/240*14-7,I=[E,7,-E,-7][ut],U=[-7,E,7,-E][ut],R=F.length/3;[I,U]=Ts(I,U),[g(I,U),-.09,-.26,-.62,-.72,-1.02,-1.41,-1.65].forEach((Z,J)=>{let _t=J===0?1:1-.004*J-.009*n()-.018*s(I*2+U)*J/7-(J===7?.017:0);if(F.push(I*_t,Z+(J?.05*s(2*I+U)+.026*r(4*U-I)+.03*n():0),U*_t),u([7700534,5788466,8541237,6373684,10121296,5521469,3944760,2498349][J]).multiplyScalar(.72+.43*n()).toArray(P,(R+J)*3),$&&J){let lt=R+J;L.push(lt-9,lt-8,lt,lt-9,lt,lt-1)}})}let D=new xe;D.setAttribute("position",new $t(F,3)),D.setAttribute("color",new $t(P,3)),D.setIndex(L);let y=_(D,S()),v=_(new Be(12.14,.12,12.14),new te({color:3417909}));v.position.y=-1.56;let N=new cn(new mn(1,0),new te,16500),H=new me,V=0;function tt(ut,$,E,I,U,R,G){H.position.set(ut,$,E),H.scale.set(I,U,R),H.rotation.set(.3*n(),n()*6,.55*n()-.28),H.updateMatrix(),N.setMatrixAt(V,H.matrix),N.setColorAt(V++,u(G).multiplyScalar(.66+.55*n()))}for(let[ut,$,E]of[[-5.65,-4.8,4.4],[-4.9,-5.4,2.9],[4.85,-5.46,3.15],[-1.36,-1.45,2.8],[-.72,-1.72,1.9],[-5.94,3.55,2.1],[6,4.9,1.6]]){let I=g(ut,$);tt(ut,I+.45,$,.11,.65,.11,4796448);for(let U=0;U<870;U++){let R=n(),G=n()*6.283,Z=.14*E*(1-R**1.65)*Math.sqrt(n()),J=r(G)*Z;tt(ut+J+.17*s(R*5+ut)*R+.07*s(R*7),I+.25+E*R,$+s(G)*Z,.115,.24,.12,J<-.12&&n()<.47?6848569:n()<.52?1525048:930350)}}for(let ut=0;ut<3200;ut++){let $=n()*13.84-6.92,E=n()*13.84-6.92,I=en($,E),U=g($,E);if(!(c(a($),a(E))>6.54)){if(I<.94){(I>.48||n()<.15)&&tt($,U+.004,E,.045,.016,.028,12223564);continue}if(d($,E)<-.32&&n()<.62&&s($*2.1)*r(E*2.6)>.08){let R=[16730406,16774335,7505151,16762150][Math.floor(a($+E)*1.25)%4];for(let G=0;G<5;G++)tt($+.044*s(G*1.257),U+.39,E+.044*r(G*1.257),.039,.027,.04,R);tt($,U+.413,E,.033,.024,.033,15706903)}}}for(let ut=0;ut<44;ut++){let $=n()*12.6-6.3,E=n()*12.6-6.3;if(!(en($,E)<1.54||d($,E)>.15))for(let I=0;I<74;I++){let U=n()*6.28,R=n()*.51;tt($+r(U)*R,g($,E)+.22+.46*(.52-R)+n()*.16,E+s(U)*R,.144,.18,.15,n()<.35?9808702:4285227)}}for(let ut=0;ut<240;ut++){let $=n()*12.4-6.2,E=6.82+n()*.1,I=[$,E,-$,-E][ut%4],U=[-E,$,E,-$][ut%4],R=.07+n()*.23;tt(I,-.4-n()*.94,U,R,.68*R,R,6705481)}N.count=V,N.castShadow=N.receiveShadow=!0,i.add(N);let st={value:0},et={value:new Ht},xt=Ff(i,n,g);function rt(ut){ut.uniforms.skyTime=st,ut.vertexShader=`uniform float skyTime;
`+ut.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
 vec2 groundXZ=position.xz;
 #ifdef USE_INSTANCING
 groundXZ=instanceMatrix[3].xz;
 #endif
 float cover=sin(groundXZ.x*.63+skyTime*.32+sin(groundXZ.y*.72))+.53*cos(groundXZ.y*.97-skyTime*.27);
 vColor.rgb*=mix(.63,1.06,smoothstep(-1.25,.42,cover));`)}x.material.onBeforeCompile=rt,N.material.onBeforeCompile=rt;function St(ut){let $=[],E=[],I=[];function U(_t,lt,Lt,z){let oe=$.length/3;$.push(_t-Lt,lt,0,_t+Lt,lt,0),I.push(z,z,z,z,z,z),oe&&E.push(oe-2,oe-1,oe,oe,oe-1,oe+1)}if(U(0,0,ut?.022:.068,.19),U(.02,.45,ut?.018:.045,.61),ut?(U(.04,.63,.014,.8),U(.05,.7,.058,.86),U(.075,.87,.05,1),U(.11,1,.003,1.22)):U(.19,1,.002,1.15),ut){let _t=function(lt,Lt,z,oe,Vt,Gt){let Ct=$.length/3;$.push(lt-Vt,Lt,0,lt+Vt,Lt,0,lt+z,Lt+oe,.035),E.push(Ct,Ct+1,Ct+2);for(let Qt=0;Qt<9;Qt++)I.push(Gt)};for(let lt of[-1,1]){_t(.02,.23,lt*.19,.23,.026,.56);for(let Lt=0;Lt<3;Lt++)_t(.05,.67+Lt*.064,.097*lt,.102,.035,1.08);_t(.082,.86,.08*lt,.22,.01,1.25)}}let R=new xe;R.setAttribute("position",new $t($,3)),R.setAttribute("color",new $t(I,3)),R.setIndex(E),R.computeVertexNormals();let G=new ra({vertexColors:!0,side:Pe});G.onBeforeCompile=_t=>{rt(_t),_t.uniforms.breeze=st,_t.uniforms.rider=et,_t.vertexShader=`uniform float breeze;uniform vec2 rider;
`+_t.vertexShader.replace("#include <project_vertex>",`
 vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
 vec2 patchXZ=instanceMatrix[3].xz;
 float gust=sin(patchXZ.x*1.9+patchXZ.y*.85-breeze*2.)+.4*sin(patchXZ.y*3.1+patchXZ.x*3.4-breeze*3.1);
 gust+=.19*sin(dot(patchXZ,vec2(7.,5.))+5.*breeze)+.58*sin(.72*patchXZ.x-breeze*1.12);
 vec2 delta=patchXZ-rider;
 mvPosition.xz+=delta*.29*(1.-smoothstep(.3,1.65,length(delta)))*position.y;
 vColor.rgb*=1.+.22*gust*position.y;
 mvPosition.xz+=vec2(.105,.043)*position.y*position.y*(.55+gust);
 mvPosition=modelViewMatrix*mvPosition;
 gl_Position=projectionMatrix*mvPosition;`)};let Z=new cn(R,G,58e3),J=0;for(let _t=0;_t<58e3;_t++){let lt=n()*13.78-6.89,Lt=n()*13.78-6.89,z=en(lt,Lt),oe=d(lt,Lt);if(c(a(lt),a(Lt))>6.54||z<.84+n()*.16||oe>-.16!==ut)continue;let Vt=(ut?.57+.1*oe:.23)+n()*.19;H.position.set(lt,g(lt,Lt)-.022,Lt),H.scale.set(.75+n()*.45,Vt,1),H.rotation.set(0,n()*h,.27*n()-.13),H.updateMatrix(),Z.setMatrixAt(J,H.matrix),Z.setColorAt(J++,u(ut?15239444:4354863).lerp(u(ut?16768854:12242245),n()*.7+.14+.13*s(3*lt+Lt)))}Z.count=J,Z.receiveShadow=!0,i.add(Z)}St(!0),St(!1),t.position.set(-10,7,-4),t.color.set(16769709),t.intensity=3.05;let wt=i.children.find(ut=>ut.isHemisphereLight);wt.color.set(13886975),wt.groundColor.set(15904137),wt.intensity=1.48;let Ut=new ts(16773050,1.25);return Ut.position.set(2,4,-8),i.add(Ut),{height:g,groundMesh:x,cliffMesh:y,weather:(ut,$)=>{st.value+=ut,et.value.set($.position.x,$.position.z),xt(st.value,$)}}}var{sin:ne,cos:ye,PI:ui,hypot:vh,abs:Kr}=Math,Fn=ui*2,Jr=(...i)=>new B(...i);function zf(i,t,e,n){let s=i===1,r=i===2,o=i===3,a=i===4,l=i===5,c={},h=new me,u=Jr(0,1,0),f=[],d=E=>E[Math.floor(n()*E.length)],g=6698014,_=2240581,m=11874342,p=16773326,b=16186367,S=16760664;function x(E,I,U,R,G,Z,J,_t=Z,lt=0){h.position.set(U,R,G),h.scale.set(Z,J,_t),typeof lt=="number"?h.rotation.set(0,lt,0):h.quaternion.copy(lt),h.updateMatrix(),(c[E]??=[]).push([I,h.matrix.clone()])}let F=E=>(...I)=>x(E,...I),P=F("rock"),L=F("orb"),D=F("box"),y=F("pole"),v=F("glow"),N=F("bulb"),H=F("cone");function V(E,I,U,R,G="pole"){let Z=Jr(...I),J=Jr(...U),_t=J.clone().sub(Z);x(G,E,...Z.lerp(J,.5).toArray(),R,_t.length(),R,new be().setFromUnitVectors(u,_t.normalize()))}let tt=E=>new be().setFromAxisAngle(Jr(1,0,0),E);function st(E,I,U,R,G){let Z={value:0},J=new Zt(new cr(1,96),new ln({clipping:!0,uniforms:{clock:Z,deep:{value:new vt(a?8504036:l?1069206:r?27287:2131576)},shallow:{value:new vt(a?15006463:l?6796510:r?4843998:8114096)}},vertexShader:`#include <clipping_planes_pars_vertex>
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
  gl_FragColor=vec4(col,1.);}`}));J.rotation.x=-ui/2,J.scale.set(R,G,1),J.position.set(E,I,U),t.add(J),f.push(_t=>Z.value=a?0:_t)}function et(E,I,U){let R=e(E,I),G=o?5518115:5649464,Z=[E+.12,R+U*.54,I];V(G,[E,R-.12,I],Z,.058*U);let J=s?[15161735,16751033,16764890,16772587]:d([[9316119,13514775,16737061,16750376],[13130763,15701011,16760087,16768596]]);for(let _t=0;_t<8;_t++){let lt=_t*2.4,Lt=(.2+n()*.14)*U,z=[E+Lt*ne(lt),R+U*(.72+_t*.042),I+Lt*ye(lt)];V(G,Z,z,.026*U);for(let oe=0;oe<38;oe++){let Vt=n(),Gt=n()*Fn,Ct=U*(.045+n()*.076);P(J[Math.min(3,Math.floor(Vt*2.6+n()*1.4))],z[0]+.37*U*(n()-.5),z[1]+(Vt-.5)*U*.2,z[2]+.18*U*ne(Gt)*n(),Ct*1.42,Ct*.91,Ct*1.3,Gt)}}}function xt(E,I,U){let R=e(E,I);y(g,E,R+.25*U,I,.046*U,.58*U);for(let G=0;G<6;G++){let Z=U*(.285-.036*G),J=R+U*(.28+.127*G);H(l?1652585:1330770,E,J,I,Z,.39*U);for(let _t=0;_t<10;_t++){let lt=_t*.628+G*1.2,Lt=Z*(.65+.32*n());P(d(a?[14215934,16777215,15924218]:[1587291,1660010,2314374]),E+Lt*.6*ne(lt),J-.048*U,I+Lt*.6*ye(lt),.32*Z,.21*Z,.61*Z,lt)}a&&H(b,E,J+.056*U,I,Z*.91,.35*U)}}function rt(E,I,U,R){let G=a?7553836:9454883;D(5915965,E,U-.27*R,I,2.12*R,.74*R,1.64*R);for(let J=0;J<10;J++){D(J%2?G:11363640,E,U+R*(J+.5)*.123,I,2.03*R,.119*R,1.53*R);for(let _t of[-1,1])L(15050596,E+_t*.94*R,U+R*(J+.5)*.123,I+.77*R,.055*R,.055*R,.042*R)}for(let J=0;J<9;J++)D(G,E,U+(1.24+J*.09)*R,I,R*(1.96-J*.21),.093*R,1.53*R);for(let J of[-1,1]){let _t=new be().setFromAxisAngle(Jr(0,0,1),-J*.7);D(_,E+J*.62*R,U+1.59*R,I,1.69*R,.15*R,2*R,_t);for(let lt=0;lt<17;lt++)D(a?b:d([6498850,8927274,11882030]),E+J*.62*R,U+1.69*R,I+R*(lt-8)*.121,1.69*R,.109*R,.116*R,_t)}D(g,E-.42*R,U+.5*R,I+.788*R,.53*R,1.01*R,.09*R),N(S,E-.27*R,U+.47*R,I+.85*R,.042*R,.042*R);for(let[J,_t,lt]of[[.43,.67,.56],[0,1.5,.32]]){D(g,E+J*R,U+_t*R,I+.78*R,(lt+.1)*R,(lt+.1)*R,.07*R);for(let Lt of[-1,1])for(let z of[-1,1])v(S,E+(J+Lt*lt*.25)*R,U+(_t+z*lt*.25)*R,I+.83*R,lt*.43*R,lt*.43*R,.028*R)}D(6631979,E+.59*R,U+1.96*R,I-.29*R,.31*R,.96*R,.32*R),D(a?b:_,E+.59*R,U+2.44*R,I-.29*R,.4*R,.12*R,.42*R);for(let J=0;J<4;J++)D(8541759,E-.41*R,U-.06*R*J,I+(.93+.17*J)*R,.76*R,.13*R,.21*R);let Z=new cn(new mn(1,1),new Ce({color:16772577,transparent:!0,opacity:.14,depthWrite:!1}),12);Z.frustumCulled=!1,t.add(Z),f.push(J=>{for(let _t=0;_t<12;_t++){let lt=(J*.36+_t/12)%1;h.position.set(E+(.59+.6*lt*lt+.12*ne(lt*8+J))*R,U+(2.5+lt*1.72)*R,I-.29*R),h.scale.setScalar(R*(.09+.16*ne(lt*ui))*(1-lt**5)),h.updateMatrix(),Z.setMatrixAt(_t,h.matrix)}Z.instanceMatrix.needsUpdate=!0})}let St=[[-5.68,-5.18,3.48],[-4.39,-5.91,2.61],[5.21,-5.45,3.09],[6,-4.2,2.32],[-5.7,4.91,1.65],[5.79,5.39,1.57]];if(s){for(let[E,I,U]of[...St,[-1.48,-1.31,2.68],[.83,-1.83,1.69]])et(E,I,U);st(.07,.73,.47,1.63,.76);for(let E=-10;E<=10;E++){let I=.47+E*.128,U=1.25-.0034*E*E;D(12208683,.07,U,I,.81,.085,.121);for(let R of[-1,1]){let G=.07+.382*R;E%2===0&&(y(m,G,U+.178,I,.032,.45),N(S,G,U+.422,I,.041,.054)),D(m,G,U+.34,I,.055,.058,.144,tt(E*.052))}}for(let E=0;E<56;E++){let I=n()*Fn,U=.41+.48*n(),R=.07+1.63*ne(I)*U,G=.47+.76*ye(I)*U;Kr(R-.07)<.5||(L(4621390,R,.749,G,.115,.014,.084,I),E%3===0&&L(16753603,R,.79,G,.056,.048))}for(let E=0;E<110;E++){let I=E*Fn/110;P(7569523,.07+1.61*ne(I),.77,.47+.76*ye(I),.128,.063+n()*.08,.11)}}if(r){let R=function(G,Z,J,_t){let lt=new Zt(G,new te({color:Z,side:Pe}));return lt.position.set(J,_t,0),U.add(lt),lt};st(0,.78,0,2.38,2.23);let E=-.87,I=-.51;for(let G=0;G<74;G++){let Z=G*2.4,J=.96*n();P(d([3426647,7240057,5396578]),E+ne(Z)*J,.87,I+ye(Z)*J,.29,.29+n()*.25,.29)}for(let G=0;G<8;G++){let Z=.59-G*.036,J=1.39+G*.348;y(G%4<2?p:m,E,J,I,Z,.359),G%2&&D(_,E,J,I+Z,.124,.21,.04)}D(g,E,1.62,I+.6,.29,.55,.065);for(let G=0;G<2;G++)y(_,E,4.01+G*.73,I,.57,.088);for(let G=0;G<24;G++){let Z=G*Fn/24;y(_,E+.535*ne(Z),4.16,I+.535*ye(Z),.014,.28),V(_,[E+.535*ne(Z),4.29,I+.535*ye(Z)],[E+.535*ne(Z+Fn/24),4.29,I+.535*ye(Z+Fn/24)],.017),G%3===0&&y(_,E+.32*ne(Z),4.37,I+.32*ye(Z),.022,.72)}N(16770971,E,4.37,I,.295,.34),H(m,E,5.01,I,.55,.49),y(_,E,5.35,I,.025,.33);let U=new Ee;t.add(U),R(new Mn(1,20,10),10044723,0,0).scale.set(.53,.14,.18),R(new hn(.015,.019,1.28),g,0,.64);for(let G of[-1,1]){let Z=new xe;Z.setAttribute("position",new $t([G*.032,.2,0,G*.45,.25,0,G*.032,G===1?1.21:1,.01],3)),Z.computeVertexNormals(),R(Z,G===1?b:16748855,0,0)}f.push(G=>{U.position.set(.98+.22*ne(.57*G),.858+.026*ne(2*G),.67+.16*ye(G*.57)),U.rotation.set(.07*ne(2*G),-.36+.14*ne(G*.57),.045*ne(G*2.4))});for(let[G,Z,J]of St){let _t=e(G,Z);L(15977603,G,_t+.016,Z,.61,.225,.62);for(let lt=0;lt<21;lt++){let Lt=Fn*lt/21;P(lt%3?5661552:8751236,G+.55*ne(Lt),_t+.048,Z+.55*ye(Lt),.162,.085+.18*n(),.157)}V(9720619,[G,_t+.06,Z],[G+.22,_t+J*.83,Z],.097);for(let lt=0;lt<12;lt++){let Lt=lt*2.4,z=.64+n()*.51;for(let oe=0;oe<8;oe++){let Vt=oe/8;P(lt%2?1995077:6790456,G+.22+Vt*z*ne(Lt),_t+J*.83+.26*ne(ui*Vt)-Vt*Vt*.39,Z+Vt*z*ye(Lt),.14*(1-Vt*.68),.061,.21,Lt)}}}}if(o||a||l){for(let[E,I,U]of St)if(!(a&&I<0&&E>0))for(let R=0;R<4;R++){let G=E+.69*ne(R*1.6),Z=I+.67*ye(R*1.6);en(G,Z)>1.38&&(o?et:xt)(G,Z,U*(R?.51+n()*.31:1.2))}}if(o||a){rt(-.85,-.91,1.07,1.02),a&&rt(5.21,-5.45,e(5.21,-5.45)+.13,.84);for(let[E,I,U]of[[1.58,-1.26,2.94],[-2.17,.36,1.75],[1.98,.07,1.6]])(a?xt:et)(E,I,U);for(let E=0;E<21;E++){let I=1.9+E*.073,U=He(I)+1.06,R=U*ne(I),G=U*ye(I),Z=e(R,G);if(D(g,R,Z+.25,G,.091,.59,.091),E){let J=I-.073,_t=He(J)+1.06,lt=_t*ne(J),Lt=_t*ye(J);for(let z of[.22,.46])V(12223828,[R,Z+z,G],[lt,e(lt,Lt)+z,Lt],.035)}}if(a){let U=e(.95,1.06);L(b,.95,U+.34,1.06,.39,.41),L(b,.95,U+.88,1.06,.285,.29),y(m,.95,U+.65,1.06,.306,.109),D(m,.95-.16,U+.49,1.06+.31,.106,.34,.086),y(_,.95,U+1.15,1.06,.37,.049),y(_,.95,U+1.29,1.06,.245,.29);for(let R of[-1,1])L(_,.95+R*.1,U+.94,1.06+.253,.036,.036),V(g,[.95,U+.43,1.06],[.95+.62*R,U+.77,1.06],.032);V(16347915,[.95,U+.84,1.06+.23],[.95,U+.84,1.06+.51],.058)}else for(let E=0;E<21;E++){let I=n()*2.22-.89,U=.31+n()*.99,R=e(I,U),G=.102+n()*.13;for(let Z=0;Z<7;Z++)P(15227657,I+G*.5*ne(Z*.9),R+G*.68,U+G*.5*ye(Z*.9),.61*G,.83*G,.61*G);y(5334052,I,R+G*1.54,U,.024,.14)}}if(l){st(.54,.78,.59,1.35,.93);let E=-1.14,I=-1.08;y(5531527,E,1.54,I,1.03,1.37);for(let U=0;U<20;U++){let R=U*ui/10;v(U%3?S:9692671,E+1.027*ne(R),1.78,I+1.027*ye(R),.159,.31,.036,R)}y(_,E,2.27,I,1.17,.15),L(10788565,E,2.29,I,1.04,.98);for(let U=0;U<16;U++){let R=U*ui/8;for(let G=0;G<8;G++){let Z=J=>[E+1.06*ne(R)*ye(J),2.3+ne(J),I+1.06*ye(R)*ye(J)];V(5396097,Z(G*.19),Z((G+1)*.19),.014)}}V(_,[E,2.57,I],[E+.95,3.97,I+.7],.21),V(S,[E+.89,3.86,I+.65],[E+.99,4.04,I+.74],.249),N(16772266,2.13,5.67,-4.25,.839,.839);for(let U=0;U<400;U++){let R=n()*15-7.5,G=3.3+n()*3.85,Z=.006+.022*n()**3;N(U%3?16382975:16696954,R,G,-6.4+n()*1.42,Z,Z),U%17===0&&(v(b,R,G,-5.47,.012,.155,.009),v(b,R,G,-5.47,.111,.012,.009))}for(let U=0;U<3;U++){let R=new vn(1,1,84,1),G=R.attributes.position,Z=[];for(let _t=0;_t<170;_t++){let lt=_t%85/84;Z.push(1,1,1,(_t<85?.015:.43)*ne(ui*lt)*(.67+.32*ne(lt*125+U)))}R.setAttribute("color",new $t(Z,4));let J=new Zt(R,new Ce({color:[2555849,6468095,11176959][U],transparent:!0,vertexColors:!0,opacity:1,depthWrite:!1,side:Pe}));J.frustumCulled=!1,t.add(J),f.push(_t=>{for(let lt=0;lt<G.count;lt++){let Lt=lt%85/84;G.setXYZ(lt,13*Lt-6.5,5.1+U*.26+.58*ne(8*Lt+_t*.31+U*.38)+.29*ye(Lt*16-_t*.33)+(lt<85?(1.3+.45*ye(35*Lt+_t))*ne(ui*Lt):0),-5.75+.45*ne(Lt*6))}G.needsUpdate=!0})}}if(l){y(2307668,-1.14,.94,-1.08,1.16,.73);for(let E=0;E<22;E++){let I=E*Fn/22,U=-1.14+1.106*ne(I),R=-1.08+1.106*ye(I);y(S,U,2.42,R,.016,.28),V(p,[U,2.57,R],[-1.14+1.106*ne(I+Fn/22),2.57,-1.08+1.106*ye(I+Fn/22)],.012)}for(let E=0;E<40;E++){let I=E*Fn/40;P(4020628,.54+1.34*ne(I),.82,.59+.95*ye(I),.135,n()*.14+.05,.125)}}if(o||a)for(let E=0;E<5;E++){let I=3.59+E*.29,U=He(I)+1.09,R=U*ne(I),G=U*ye(I),Z=e(R,G);y(_,R,Z+.59,G,.042,1.21),v(S,R,Z+1.23,G,.153,.251,.152),H(_,R,Z+1.424,G,.18,.19),a&&H(b,R,Z+1.473,G,.142,.15)}if(s||o)for(let E=0;E<185;E++){let I=n()*Fn,U=He(I)+.8+n()*.71,R=U*ne(I),G=U*ye(I);if(Kr(R)>6.38||Kr(G)>6.38)continue;let Z=e(R,G);if(s)for(let J=0;J<8;J++)P(d([5340982,7510594,9813854]),R+.112*ne(J),Z+.106,G+.112*ye(J),.095,.081+n()*.136,.109);else y(15385489,R,Z+.078,G,.023,.17),L(13321767,R,Z+.172,G,.093,.062),N(16773320,R+.031,Z+.225,G,.018,.012)}for(let E=0;E<12500;E++){let I=n()*13.5-6.75,U=n()*13.5-6.75,R=en(I,U),G=vh(I,U);if(R<.81||r&&G<2.55||s&&vh((I-.07)/1.78,(U-.47)/.89)<1||l&&vh((I-.54)/1.46,(U-.59)/1.09)<1||Math.min(Kr(I),Kr(U))>6.51)continue;let Z=e(I,U),J=ne(I*2+ne(U*2))+ye(U*3),_t=n()*6.28;if(r&&G>He(Math.atan2(I,U))+1.38){E%5===0&&P(16056301,I,Z+.019,U,.078,.014,.023,_t);continue}if(a){E%13===0&&P(16382975,I,Z-.04,U,.26,.083+n()*.06,.214);continue}if(o)P(d([11483417,9973786,16757558,13593122]),I,Z+.035,U,.075,.03,.042,_t),E%8===0&&J>0&&P(9850910,I,Z+.09,U,.119,.119,.146);else{let lt=.105+n()*.18;if(r&&J<.43)continue;if(H(d(r?[8165176,11777108]:l?[2704521,3302787,6703774]:[4683058,8170045,9942592]),I,Z+lt*.39,U,.062,lt,.037,_t),J>.43&&E%3===0){let Lt=l?7518974:r?p:J>1.2?16737429:16773831;for(let z=0;z<4;z++)P(Lt,I+.039*ne(z*ui/2),Z+lt,U+.039*ye(z*ui/2),.044,.032,.045);N(S,I,Z+lt+.03,U,.021,.019)}}}for(let E=0;E<1250;E++){let I=n()*Fn,U=He(I)+(n()>.5?-1:1)*(.58+n()*.31),R=U*ne(I),G=U*ye(I);P(a?14609916:10056266,R,e(R,G)+.007,G,.047,.012,.021,I)}let wt={rock:new mn(1,0),orb:new Mn(1,16,10),bulb:new Mn(1,10,8),glow:new Be,box:new Be,pole:new hn(1,1,1,16),cone:new Ri(1,1,7)};for(let[E,I]of Object.entries(c)){let U=E==="bulb"||E==="glow",R=new cn(wt[E],U?new Ce:new te,I.length);I.forEach(([G,Z],J)=>{R.setMatrixAt(J,Z),R.setColorAt(J,new vt(G))}),R.castShadow=R.receiveShadow=!U,t.add(R)}let Ut=a?680:r?63:218,ut=new cn(new mn(1,0),new Ce({color:[0,16762584,16776166,16748832,15398655,16772471][i]}),Ut);ut.frustumCulled=!1,t.add(ut);let $=Array.from({length:Ut},()=>[n()*12.4-6.2,n()*6.2,n()*12.4-6.2]);return E=>{for(let I of f)I(E);$.forEach(([I,U,R],G)=>{let Z=(U-E*[0,.83,.09,1.17,1.36,0][i]%6.2+6.2)%6.2;h.position.set(I+.58*ne(E+G),l?.61+.35*ne(E*1.37+G)+U*.36:Z+.26,R+.55*ye(.67*E+G)),h.rotation.set(E+G,E*1.7,G);let J=[0,.067,.019,.085,.029,.024+.021*ne(E*2+G)][i];h.scale.set(J,J*(a||l?1:.39),J*.82),h.updateMatrix(),ut.setMatrixAt(G,h.matrix)}),ut.instanceMatrix.needsUpdate=!0}}function Gf(i,t,e){let n=i.geometry.clone(),s=new Ht,r=new WeakMap,o=n.attributes.position,a=n.attributes.color,l=new Float32Array(o.count),c=e?e.geometry.clone():null,h=c?.attributes.position,u=c?.attributes.color,f=h?new Float32Array(h.count):null;function d(_){if(r.has(_))return r.get(_);let m=new Nn(new B(1,0,0),100);return _.traverse(p=>{if(!p.material)return;let b=Array.isArray(p.material)?p.material:[p.material];for(let S of b)S.clippingPlanes=[m],S.clipShadows=!0,S.needsUpdate=!0}),r.set(_,m),m}let g;return(_,m,p,b)=>{g&&b>=1&&(g!==t?g.removeFromParent():t.visible=!1,g=null,i.geometry=p.geometry,e&&p.cliffGeometry&&(e.geometry=p.cliffGeometry));let S=p.isSummer?t:p.extra,x=d(S);if(b>=1){x.constant=100,e&&p.cliffGeometry&&e.geometry!==p.cliffGeometry&&(e.geometry=p.cliffGeometry);return}if(!g){g=m.isSummer?t:m.extra,g!==t&&i.parent.add(g),g.visible=!0;let v=_?.matrixWorld.elements;s.set(v?v[0]:1,v?v[2]:0).normalize();for(let N=0;N<o.count;N++)l[N]=o.getX(N)*s.x+o.getZ(N)*s.y;if(h)for(let N=0;N<h.count;N++)f[N]=h.getX(N)*s.x+h.getZ(N)*s.y}let F=d(g),L=(7*(Math.abs(s.x)+Math.abs(s.y))+.45)*(1-2*b);x.normal.set(s.x,0,s.y),x.constant=-L,F.normal.copy(x.normal).negate(),F.constant=L,i.geometry=n;let D=m.geometry.attributes,y=p.geometry.attributes;for(let v=0;v<o.count;v++){let N=ke.smoothstep(l[v]-L,-.78,.78),H=v*3;o.array[H+1]=D.position.array[H+1]*(1-N)+y.position.array[H+1]*N;for(let V=H;V<H+3;V++)a.array[V]=D.color.array[V]*(1-N)+y.color.array[V]*N,n.attributes.normal.array[V]=D.normal.array[V]*(1-N)+y.normal.array[V]*N}if(n.attributes.normal.needsUpdate=o.needsUpdate=a.needsUpdate=!0,e&&m.cliffGeometry&&p.cliffGeometry)if(m.cliffGeometry===p.cliffGeometry)e.geometry=p.cliffGeometry;else{e.geometry=c;let v=m.cliffGeometry.attributes,N=p.cliffGeometry.attributes;for(let H=0;H<h.count;H++){let V=ke.smoothstep(f[H]-L,-.78,.78),tt=H*3;h.array[tt+1]=v.position.array[tt+1]*(1-V)+N.position.array[tt+1]*V;for(let st=tt;st<tt+3;st++)u.array[st]=v.color.array[st]*(1-V)+N.color.array[st]*V}h.needsUpdate=u.needsUpdate=!0}}}var{sin:ve,cos:We,atan2:Hf,hypot:Sh,abs:Wf,max:pr,min:Zx,PI:In,exp:Mh}=Math,Ta=In*2,ws=(i=0,t=0,e=0)=>new B(i,t,e),sn=ke.smoothstep,Ni=ke.lerp,By=ke.clamp,Ui=-.22,bh=[-.38,-.52],$r=[-5.18,-5.18],Kx=[{x:1.72,z:-5.92,h:2.82,rx:.44,rz:.37,rot:-.08,slant:.06},{x:2.92,z:-5.78,h:4.85,rx:.58,rz:.47,rot:-.12,slant:.16},{x:4.16,z:-5.92,h:3.42,rx:.46,rz:.38,rot:-.15,slant:.09},{x:5.12,z:-4.96,h:2.35,rx:.41,rz:.35,rot:-.24,slant:.05},{x:3.96,z:-4.9,h:1.96,rx:.4,rz:.33,rot:-.18,slant:.04}],Jx=[{x:-1.55,z:-6.18,w:.68,d:.48,h:1.45},{x:-.65,z:-6.22,w:.58,d:.44,h:1.78},{x:.22,z:-6.15,w:.66,d:.46,h:1.58},{x:.98,z:-6.08,w:.54,d:.44,h:2.05},{x:5.58,z:-5.78,w:.62,d:.52,h:1.62},{x:5.95,z:-4.12,w:.58,d:.54,h:1.38},{x:6.02,z:-2.95,w:.52,d:.48,h:1.12}],$x=[{x:5.18,z:2.42,w:.88,d:.74,h:.78,rot:-.15,gable:!0},{x:6.05,z:2.68,w:.76,d:.7,h:.92,rot:-.2,gable:!1},{x:5.12,z:3.52,w:.84,d:.76,h:.86,rot:.08,gable:!0},{x:6.08,z:3.72,w:.78,d:.72,h:.76,rot:.04,gable:!0},{x:5.08,z:4.58,w:.82,d:.72,h:.82,rot:.12,gable:!1},{x:6.02,z:4.78,w:.8,d:.74,h:.94,rot:.06,gable:!0}],Qx=[5.48,5.96];function Vf(i,t){return ve(i*.9+.4*ve(t*1.1))*.5+We(t*1.25-.35*i)*.32+ve(i*2.4+t*1.9)*.18}function Pn(i,t){let e=Hf(i,t),n=Sh(i,t),s=He(e),r=Wf(n-s),o=nn(i,t),a=Vf(i,t),l=(i-$r[0])/2.15,c=(t-$r[1])/2.25,h=2.22*Mh(-(l*l+c*c)*1.05),u=1.08*Mh(-(((i+3.15)/1.75)**2+((t+5.55)/1.25)**2)),f=.92*Mh(-(((i+5.85)/1.25)**2+((t+2.95)/1.75)**2)),d=sn(n-s,.62,1.55)*sn(-i,-.4,2.8)*sn(-t,-.2,2.8),g=pr(h,u,f)*d*(.94+.12*a),_=1-sn(n-s,-1.18,-.72),m=pr(0,s-.72-n),p=Ni(-.44,-.84,sn(m,0,1.05))+.04*ve(i*1.6+t*1.2)+.03*We(t*2.1-i*1.4),b=Sh((i-bh[0])/1.44,(t-bh[1])/.74),S=1-sn(b,.72,1.08),x=.22+.05*Vf(i*2.4,t*2.4),F=sn(n-s,.68,1.35),P=(.38+.04*a)*F*(1-sn(-i,1.5,3.5)*sn(-t,1.2,3.2)),L=o+F*(.28+.08*a),D=Ni(o,L,F);D=pr(D,P),D+=g,D=Ni(D,p,_),D=Ni(D,pr(D,x),S*_);let y=1-sn(r,.58,.82);D=Ni(D,o,y);let v=new vt,N=Ui-D,H=1-sn(r,.52,.84);if(N>0)v.set(2639962).lerp(new vt(794163),sn(N,0,.45));else{let V=new vt(2441784),tt=new vt(3820852),st=new vt(4935250),et=new vt(4475736);v.copy(V).lerp(tt,sn(a,-.3,.4)),v.lerp(st,sn(D,1.05,2.25)*.62);let xt=sn(i,1,2.8)*F,rt=sn(i,.8,2.2)*sn(-t,4.1,5.2),St=sn(i,3.8,4.9)*sn(t,1.5,2.6);v.lerp(et,pr(rt,St,xt*.35)*.85),v.lerp(new vt(6120038),H*.82),v.lerp(new vt(3365444),S*.8)}return v.multiplyScalar(.88+.16*a+.04*ve(i*3.4+t*2.7)),{y:D,color:v,depth:N}}function jf(i,t){let e=i.clone(),n=e.attributes.position,s=e.attributes.color,r=new vt,o=[6712692,5923434,5133664,4343892,3685962,3159618,2699067,2370102];for(let a=0;a<4;a++)for(let l=0;l<=240;l++){let c=l/240*14-7,h=[c,7,-c,-7][a],u=[-7,c,7,-c][a];[h,u]=t(h,u);let f=Pn(h,u).y,d=(a*241+l)*8,g=f;for(let _=0;_<8;_++){let m=_===0?0:.01*ve(h*4.2+u*3.7+_*1.5)+.006*We(h*8.5-u*6.8),p=_===0?1:1-.003*_-.012*ve(h*2+u*1.7)*_/7+m-(_===7?.015:0),b=_===0?f:Ni(f,-1.65,_/7)+.038*ve(h*2.9-u*2.1+_*.5)*(_<7?1:0),S=_===0?f:Zx(g-.02,b);g=S,n.setXYZ(d+_,h*p,S,u*p),r.set(o[_]);let x=.88+.16*ve(h*1.7+u*2.1+_*1.3);r.multiplyScalar(x),s.setXYZ(d+_,r.r,r.g,r.b)}}return n.needsUpdate=!0,s.needsUpdate=!0,e.computeVertexNormals(),e}function dr(i,t,e,n=[1,1],s=!0){if(typeof document>"u"||typeof document.createElement!="function")return null;let r=document.createElement("canvas");if(!r?.getContext)return null;r.width=i,r.height=t;let o=r.getContext("2d");if(!o)return null;e(o,i,t);let a=new lr(r);return a.wrapS=a.wrapT=ti,a.repeat.set(n[0],n[1]),s&&(a.colorSpace=Ve),a.needsUpdate=!0,a}function ty(){let i=(a,l)=>{let c=ve(a*12.9898+l*78.233)*43758.5453;return c-Math.floor(c)},t=dr(512,512,(a,l,c)=>{a.fillStyle="#1c3554",a.fillRect(0,0,l,c);let h=16,u=28,f=l/h,d=c/u;for(let g=0;g<u;g++){if(g%9===0){a.fillStyle="#7e94a8",a.fillRect(0,g*d,l,d*.52);continue}for(let _=0;_<h;_++){let m=i(g,_);m<.26?a.fillStyle="#ffd78a":m<.44?a.fillStyle="#99d4ff":m<.58?a.fillStyle="#3d6f98":a.fillStyle="#182d46",a.fillRect(_*f+2,g*d+2,f-4,d-4)}}},[1,1],!0),e=dr(512,512,(a,l,c)=>{a.fillStyle="#000",a.fillRect(0,0,l,c);let h=16,u=28,f=l/h,d=c/u;for(let g=0;g<u;g++)if(g%9!==0)for(let _=0;_<h;_++){let m=i(g,_);if(m<.26)a.fillStyle="#ffbf5a";else if(m<.42)a.fillStyle="#68b4ff";else continue;a.fillRect(_*f+2,g*d+2,f-4,d-4)}},[1,1],!0),n=dr(256,256,(a,l,c)=>{a.fillStyle="#a8aeb4",a.fillRect(0,0,l,c);let h=12,u=c/h;for(let f=0;f<h;f++){let d=f%2*-16;for(;d<l;){let _=142+(f*19+Math.abs(d)*7)%30;a.fillStyle=`rgb(${_-2},${_+2},${_+8})`,a.fillRect(d+1.5,f*u+1.5,29,u-3),d+=32}}},[2,1.5],!0),s=dr(256,256,(a,l,c)=>{a.fillStyle="#3b485c",a.fillRect(0,0,l,c);let h=18,u=l/h;for(let g=0;g<h;g++){let _=a.createLinearGradient(g*u,0,(g+1)*u,0);_.addColorStop(0,"#263040"),_.addColorStop(.48,"#687c96"),_.addColorStop(1,"#263040"),a.fillStyle=_,a.fillRect(g*u,0,u,c)}let f=12,d=c/f;for(let g=0;g<f;g++)a.fillStyle="rgba(20,26,36,0.35)",a.fillRect(0,g*d,l,2)},[2,1.5],!0),r=dr(256,256,(a,l,c)=>{a.fillStyle="#3c434f",a.fillRect(0,0,l,c);for(let h=0;h<700;h++){let u=h*73%l,f=h*137%c;a.fillStyle=h%2?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.08)",a.fillRect(u,f,4,3)}a.fillStyle="#a8aab0",a.fillRect(0,0,l,16),a.fillRect(0,c-16,l,16),a.fillStyle="#e5c176";for(let h=0;h<l;h+=36)a.fillRect(h,c*.5-2,18,4)},[20,1],!0),o=dr(512,160,(a,l,c)=>{a.fillStyle="#1f191d",a.fillRect(0,0,l,c),a.strokeStyle="#f5c36b",a.lineWidth=8,a.strokeRect(8,8,l-16,c-16),a.strokeStyle="#9b6b28",a.lineWidth=2,a.strokeRect(18,18,l-36,c-36),a.fillStyle="#ffe192",a.font='bold 104px "Microsoft YaHei","STKaiti",serif',a.textAlign="center",a.textBaseline="middle",a.fillText("\u56DE\u9F99\u7A9D",l/2,c/2+4)},[1,1],!0);return{facadeMap:t,facadeEmit:e,brickMap:n,roofMap:s,roadMap:r,plaqueTex:o}}function ey(i){let t=new Map,e=new me,n=ws(0,1,0);function s(a,l,c,h,u,f,d,g,_,m,p=0,b=!0){let S=t.get(a);S||(S={geo:l,mat:c,items:[],cast:b},t.set(a,S)),e.position.set(u,f,d),e.scale.set(g,_,m),typeof p=="number"?e.rotation.set(0,p,0):e.quaternion.copy(p),e.updateMatrix(),S.items.push([h,e.matrix.clone()])}function r(a,l,c,h,u,f,d,g=!0){let _=ws(...u),m=ws(...f),p=m.clone().sub(_),b=p.length();if(b<1e-4)return;let S=new be().setFromUnitVectors(n,p.normalize());s(a,l,c,h,(_.x+m.x)*.5,(_.y+m.y)*.5,(_.z+m.z)*.5,d,b,d,S,g)}function o(){for(let[a,l]of t){if(!l.items.length)continue;let c=new cn(l.geo,l.mat,l.items.length);c.name="xuzhou-"+a;let h=new vt;l.items.forEach(([u,f],d)=>{c.setMatrixAt(d,f),h.set(u),c.setColorAt(d,h)}),c.castShadow=l.cast,c.receiveShadow=!0,i.add(c)}}return{add:s,rod:r,flush:o}}function Xf(i,t,e,n){let s=ty(),r=ey(i),o=new Be(1,1,1),a=new hn(1,1,1,24),l=new hn(1,1,1,8),c=new Ri(1,1,8),h=new mn(1,0),u=new Mn(1,16,12),f=new te({map:s.facadeMap,emissive:16777215,emissiveMap:s.facadeEmit,emissiveIntensity:.85,roughness:.24,metalness:.62}),d=new te({map:s.brickMap,roughness:.88,metalness:.02}),g=new te({map:s.roofMap,roughness:.76,metalness:.08}),_=new te({roughness:.88,metalness:.04}),m=new te({roughness:.82,metalness:.02}),p=new te({roughness:.36,metalness:.75}),b=new te({roughness:.86,metalness:0,flatShading:!0}),S=new Ce,x=(M,k,ot,q,ht,Et,at,dt,bt=0)=>r.add(M,o,M==="glass"?f:M==="brick"?d:M==="roof"?g:M==="stone"?_:M==="wood"?m:M==="steel"?p:S,k,ot,q,ht,Et,at,dt,bt,M!=="lit"),F=(M,k,ot,q,ht,Et,at,dt=Et,bt=0)=>r.add(M+"-c",M==="stone"?l:a,M==="glass"?f:M==="stone"?_:M==="wood"?m:M==="steel"?p:S,k,ot,q,ht,Et,at,dt,bt,M!=="lit"),P=(M,k,ot,q,ht,Et,at,dt=0)=>r.add("leaf",h,b,M,k,ot,q,ht,Et,at,dt,!0),L=(M,k,ot,q,ht)=>r.rod(M+"-c",a,M==="steel"?p:m,k,ot,q,ht,!0),D={value:0},y=new vn(9.6,9.6,96,96).rotateX(-In/2),v=y.attributes.position,N=new Float32Array(v.count);for(let M=0;M<v.count;M++){let k=v.getX(M),ot=v.getZ(M);N[M]=Ui-Pn(k,ot).y,v.setY(M,Ui)}let H=y.index.array,V=[];for(let M=0;M<H.length;M+=3){let k=H[M],ot=H[M+1],q=H[M+2];(N[k]>-.08||N[ot]>-.08||N[q]>-.08)&&V.push(k,ot,q)}y.setIndex(V),y.setAttribute("aDepth",new Ne(N,1)),y.computeVertexNormals();let tt=new ln({clipping:!0,transparent:!0,depthWrite:!1,side:Pe,uniforms:{clock:D},vertexShader:`#include <clipping_planes_pars_vertex>
  attribute float aDepth;
  uniform float clock;
  varying float vDepth;
  varying vec3 vWorld;
  void main(){
   vDepth=aDepth;
   vec3 p=position;
   p.y+=sin(p.x*3.2+clock*1.4)*0.008*smoothstep(0.,0.22,aDepth);
   vec4 wp=modelMatrix*vec4(p,1.);
   vWorld=wp.xyz;
   vec4 mvPosition=viewMatrix*wp;
   #include <clipping_planes_vertex>
   gl_Position=projectionMatrix*mvPosition;
  }`,fragmentShader:`#include <clipping_planes_pars_fragment>
  uniform float clock;
  varying float vDepth;
  varying vec3 vWorld;
  void main(){
   #include <clipping_planes_fragment>
   float d=max(0.,vDepth);
   vec2 p=vWorld.xz;
   float r1=sin(p.x*8.5+p.y*5.2+clock*1.8);
   float r2=cos(p.x*6.1-p.y*9.3-clock*1.4);
   float wave=(r1+r2*.75)*.5;
   // \u84DD\u8C03\u591C\u666F\u6E56\u8272\uFF1A\u8FD1\u5CB8\u9752\u84DD -> \u6E56\u5FC3\u6DF1\u975B
   vec3 col=mix(vec3(.08,.34,.48),vec3(.022,.095,.22),smoothstep(.04,.46,d));
   // \u5012\u6620\u4E1C\u5317\u82CF\u5B81\u4E94\u5854\u7684\u7EC6\u817B\u7834\u788E\u6A2A\u5411\u6CE2\u7EB9\u91D1\u84DD\u5149\u5F71
   float rippleBand=sin(p.y*28.+clock*1.9+r1*1.4)*.5+.5;
   float fineWave=pow(max(0.,sin(p.y*42.-r2*1.8-clock*2.2)),3.0);
   float towerGlow=exp(-pow((p.x-1.15)/.78,2.0))*smoothstep(-2.3,.85,-p.y);
   col+=vec3(.92,.64,.26)*towerGlow*rippleBand*(.16+.34*fineWave);
   col+=vec3(.42,.74,.96)*towerGlow*(1.-rippleBand)*.12;
   // \u6E56\u5FC3\u6C34\u65CF\u9986\u51B0\u84DD\u67D4\u5149\u5012\u5F71
   float aqDist=length((p-vec2(-0.38,-0.52))/vec2(1.45,.88));
   float aqGlow=exp(-pow(max(0.,aqDist-.72)/.42,2.0));
   col+=vec3(.28,.64,.90)*aqGlow*(.14+.16*rippleBand);
   // \u67D4\u548C\u5CB8\u8FB9\u53CD\u5149\u9AD8\u5149
   col+=vec3(.32,.54,.76)*smoothstep(.68,.98,wave)*.12;
   float edgeFoam=exp(-pow((d-.022)/.022,2.0));
   col=mix(col,vec3(.58,.76,.90),edgeFoam*.32);
   float alpha=mix(.72,.96,smoothstep(0.01,.28,d));
   alpha*=smoothstep(-0.015,.02,vDepth);
   if(alpha<.02)discard;
   gl_FragColor=vec4(col,alpha);
  }`}),st=new Zt(y,tt);st.name="xuzhou-lake",st.renderOrder=2,i.add(st);let et=200,xt=[],rt=[],St=[];for(let M=0;M<=et;M++){let k=M/et*Ta,ot=He(k);for(let q of[-1,1]){let ht=ot+q*.64,Et=ht*ve(k),at=ht*We(k),dt=nn(Et,at)+.011;xt.push(Et,dt,at),rt.push(M/et,q<0?0:1)}if(M>0){let q=M*2;St.push(q-2,q-1,q,q-1,q+1,q)}}let wt=new xe;wt.setAttribute("position",new $t(xt,3)),wt.setAttribute("uv",new $t(rt,2)),wt.setIndex(St),wt.computeVertexNormals();let Ut=new te({map:s.roadMap,color:s.roadMap?16777215:4344408,roughness:.84,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),ut=new Zt(wt,Ut);ut.name="xuzhou-road",ut.receiveShadow=!0,i.add(ut);let $=M=>{let k=He(M);return[k*ve(M),k*We(M)]},E=M=>{let[k,ot]=$(M-.015),[q,ht]=$(M+.015);return Hf(q-k,ht-ot)},I=84;for(let M=0;M<I;M++){let k=(M+.5)/I*Ta,ot=He(k),q=E(k)+In/2,ht=ot*(Ta/I)*1.28,Et=ot-.88,at=Et*ve(k),dt=Et*We(k),bt=nn(at,dt),Kt=pr(.38,bt-(Ui-.55));if(x("stone",M%2?6186351:6712696,at,bt-Kt*.5+.01,dt,ht,Kt,.26,q),x("wood",9265986,at,bt+.03,dt,ht+.02,.045,.34,q),M%6===0){let Tt=(ot-.9)*ve(k),ee=(ot-.9)*We(k),Jt=nn(Tt,ee);F("steel",1977402,Tt,Jt+.28,ee,.024,.5),x("lit",16764274,Tt,Jt+.56,ee,.065,.09,.065,q),F("steel",1977402,Tt,Jt+.62,ee,.055,.03)}if(M%5===0&&dt>-2.6){let Tt=(ot+.96)*ve(k),ee=(ot+.96)*We(k),Jt=nn(Tt,ee);F("steel",2043196,Tt,Jt+.26,ee,.022,.46),x("lit",16761444,Tt,Jt+.52,ee,.06,.085,.06,q)}}x("stone",4608612,3.55,.45,-5.52,4.45,.82,1.65,-.12),x("glass",16777215,3.55,.92,-5.42,4.05,.52,1.25,-.12),x("steel",2438473,3.55,1.2,-5.42,4.1,.05,1.3,-.12),x("lit",16763508,3.55,1.21,-4.8,3.95,.05,.04,-.12);for(let M of Kx){let k=Pn(M.x,M.z).y-.12;F("stone",5003885,M.x,k-.25,M.z,M.rx*1.06,.75,M.rz*1.06,M.rot);let ot=3;for(let q=0;q<ot;q++){let ht=q/ot,Et=M.h/ot,at=Ni(1,.86,ht);F("glass",16777215,M.x,k+Et*(q+.5),M.z,M.rx*at,Et+.02,M.rz*at,M.rot),F("steel",11978966,M.x,k+Et*(q+1),M.z,M.rx*at*1.03,.04,M.rz*at*1.03,M.rot)}for(let q=0;q<4;q++){let ht=M.rot+q*In/2,Et=M.x+ve(ht)*M.rx*.94,at=M.z+We(ht)*M.rz*.94;x("lit",q%2?16760411:9425663,Et,k+M.h*.5,at,.028,M.h*.94,.028,ht)}for(let q=0;q<3;q++)F("lit",q===2?16773572:16756820,M.x,k+M.h-.14+q*.07,M.z,M.rx*.89,.036,M.rz*.89,M.rot);F("steel",2241352,M.x,k+M.h+.08,M.z,M.rx*.76,M.slant+.12,M.rz*.76,M.rot),M.h>4.2&&(L("steel",13162726,[M.x,k+M.h+.22,M.z],[M.x,k+M.h+.72,M.z],.022),r.add("lit",u,S,16766850,M.x,k+M.h+.73,M.z,.045,.045,.045,0,!1))}for(let M of Jx){let k=Pn(M.x,M.z).y-.15;x("stone",3556956,M.x,k-.2,M.z,M.w*1.04,.55,M.d*1.04,0),x("glass",16777215,M.x,k+M.h*.5,M.z,M.w,M.h,M.d,0),x("steel",2372680,M.x,k+M.h+.04,M.z,M.w*1.02,.08,M.d*1.02,0),x("lit",16763506,M.x,k+M.h+.09,M.z,M.w*.86,.028,M.d*.86,0)}let[U,R]=$r,G=Pn(U,R).y;F("stone",9275522,U,G-.22,R,.92,.58,.92,In/8),F("stone",13354426,U,G+.08,R,.88,.12,.88,In/8);for(let M=0;M<8;M++){let k=M*In/4+In/8;x("stone",14472907,U+ve(k)*.79,G+.22,R+We(k)*.79,.08,.22,.08,k)}for(let M=0;M<2;M++){let k=G+.14+M*.56,ot=.86-M*.2;for(let q=0;q<8;q++){let ht=q*In/4;x("wood",12072226,U+ve(ht)*ot*.56,k+.26,R+We(ht)*ot*.56,.065,.54,.065,ht);for(let Et=0;Et<3;Et++){let at=ht+(Et-1)*.22;x("lit",16759896,U+ve(at)*ot*.92,k+.52+.05*We(8*at),R+We(at)*ot*.92,.14,.032,.045,at)}}if(r.add("roof-cone",c,g,16777215,U,k+.68,R,ot*1.08,.44,ot*1.08,In/8,!0),M===0)for(let q=0;q<4;q++){let ht=q*In/2+In/4;x("lit",16733228,U+ve(ht)*ot*.82,k+.4,R+We(ht)*ot*.82,.075,.11,.075,ht)}F("lit",16752440,U,k+.26,R,.24,.32,.24,0)}F("lit",16107624,U,G+1.66,R,.07,.16,.07,0),L("steel",13804622,[U,G+1.72,R],[U,G+1.94,R],.02);for(let M=0;M<30;M++){let k=M/29,ot=-5.28+.48*ve(k*5.2),q=-4.55+3.35*k,ht=Pn(ot,q).y;x("stone",M%2?12104358:10985877,ot,ht+.04,q,.48,.1,.16,0),M%4===0&&x("lit",16768921,ot+.26,ht+.14,q,.045,.1,.045,0)}let Z=(M,k)=>ws(U+.62+4.35*M,G+.52-2.08*M-.34*ve(In*M),-5.02+k*.2);for(let M of[-1,1])for(let k=0;k<28;k++)L("steel",2438730,Z(k/28,M).toArray(),Z((k+1)/28,M).toArray(),.018);for(let M of[0,.5,1]){let k=Z(M,0),ot=Pn(k.x,k.z).y-.12;for(let q of[-1,1])L("steel",3557984,[k.x+q*.18,ot,k.z+q*.14],[k.x,k.y,k.z+q*.08],.042);x("steel",2899794,k.x,k.y,k.z,.1,.075,.58,0)}let J=Z(1,0),_t=Pn(J.x,J.z).y;x("wood",7095083,J.x,_t+.26,J.z,.58,.48,.68,0),x("roof",2371132,J.x,_t+.56,J.z,.76,.08,.86,0),x("lit",16763248,J.x,_t+.51,J.z+.42,.74,.032,.03,0);let lt=[];for(let M=0;M<8;M++){let k=new Ee,ot=new Zt(new Be(.022,.28,.022),p);ot.position.y=-.14,k.add(ot);let q=new Zt(new Be(.17,.14,.22),new te({color:M%2?15222820:15904296,roughness:.5}));q.position.y=-.29,k.add(q);let ht=new Zt(new Be(.22,.034,.26),new te({color:16313554,roughness:.8}));ht.position.y=-.18,k.add(ht),i.add(k),lt.push(k)}let[Lt,z]=bh;for(let M=0;M<32;M++){let k=M*Ta/32,ot=Lt+1.42*We(k),q=z+.72*ve(k);x("stone",8159882,ot,Ui-.1,q,.28,.54,.16,-k)}let oe=.22;F("stone",4019564,Lt,oe+.08,z,1.22,.16,.5,0),r.add("aqGlass",a,S,10411263,Lt,oe+.24,z,1.12,.18,.44,0,!1);for(let M=0;M<3;M++)r.add("aqShell",u,new te({color:15791866,roughness:.38,metalness:.1}),15923195,Lt-.04+M*.05,oe+.32+M*.08,z,1.24-M*.14,.16+M*.09,.48-M*.06,0,!0);for(let M=0;M<7;M++){let k=M/6,ot=Lt-.42-k*.24,q=oe+.68+k*.46;r.add("aqFin",u,_,16186367,ot,q,z,.28*(1-k*.55),.075,.075,0,!0)}for(let M=0;M<20;M++){let k=M/19,ot=Ni(-1.58,-2.88,k),q=Ni(-.48,-.36+.14*ve(k*In),k);x("wood",M%2?10383692:9331521,ot,Ui+.26,q,.08,.055,.26,0),M%4===0&&(x("stone",5792366,ot,Ui-.05,q,.06,.6,.16,0),x("lit",16764276,ot,Ui+.4,q+.12,.04,.06,.04,0))}let Vt=new Ee;Vt.name="xuzhou-boat";function Gt(M,k,ot,q,ht,Et,at,dt=!1){let bt=new Zt(new Be(ht,Et,at),dt?new Ce({color:M}):new te({color:M,roughness:.7}));return bt.position.set(k,ot,q),Vt.add(bt),bt}Gt(8205598,0,0,0,.82,.11,.3),Gt(10109988,-.42,.06,0,.16,.07,.24).rotation.z=-.35,Gt(10109988,.42,.06,0,.16,.07,.24).rotation.z=.35,Gt(16759896,0,.15,0,.52,.17,.25,!0);for(let M of[-.24,-.08,.08,.24])Gt(7088152,M,.15,0,.03,.19,.27);Gt(2240578,0,.27,0,.66,.065,.38),Gt(16437362,0,.35,0,.36,.1,.2,!0),Gt(2042684,0,.43,0,.48,.055,.28),i.add(Vt);for(let M of $x){let k=Pn(M.x,M.z).y,ot=M.rot,q=ve(ot),ht=We(ot),Et=(at,dt,bt)=>[M.x+at*ht+bt*q,k+dt,M.z-at*q+bt*ht];if(x("stone",7107194,...Et(0,-.18,0),M.w*1.04,.46,M.d*1.04,ot),x("brick",16777215,...Et(0,M.h*.5,0),M.w,M.h,M.d,ot),M.gable)for(let at of[-1,1])for(let dt=0;dt<3;dt++)x("stone",15131094,...Et(at*M.w*.5,M.h+.08+dt*.1,0),.058,.11,M.d*(.94-dt*.28),ot),x("roof",16777215,...Et(at*M.w*.5,M.h+.14+dt*.1,0),.09,.034,M.d*(.98-dt*.28),ot);for(let at of[-1,1]){let dt=new be().setFromAxisAngle(ws(0,1,0),ot).multiply(new be().setFromAxisAngle(ws(1,0,0),at*.48));x("roof",16777215,...Et(0,M.h+.16,at*M.d*.26),M.w+.18,.07,M.d*.64,dt),x("lit",16763496,...Et(0,M.h+.02,at*(M.d*.5+.04)),M.w+.14,.036,.036,ot)}x("roof",13688040,...Et(0,M.h+.33,0),M.w+.2,.06,.07,ot);for(let at of[1,-1])for(let dt of[-.26,0,.26])x("wood",7093798,...Et(dt*M.w,M.h*.44,at*(M.d*.5+.012)),.16,.28,.025,ot),x("lit",16763238,...Et(dt*M.w,M.h*.44,at*(M.d*.5+.026)),.125,.22,.022,ot);for(let at of[-1,1])x("wood",7093798,...Et(at*(M.w*.5+.012),M.h*.44,0),.025,.26,.18,ot),x("lit",16763238,...Et(at*(M.w*.5+.026),M.h*.44,0),.022,.2,.14,ot)}let[Ct,Qt]=Qx,Bt=Pn(Ct,Qt).y;for(let M of[-.74,-.3,.3,.74]){let k=Wf(M)>.5;x("stone",10130314,Ct+M,Bt+.1,Qt,.18,.36,.18,0),x("wood",11023906,Ct+M,Bt+(k?.68:.84),Qt,k?.09:.11,k?1.24:1.58,k?.09:.11,0),x("lit",16734252,Ct+M,Bt+(k?.88:1.06),Qt+.11,.095,.14,.095,0)}x("wood",8006428,Ct,Bt+1.26,Qt,1.64,.34,.18,0);for(let M of[-1,1]){let k=new be().setFromAxisAngle(ws(1,0,0),M*.5);x("roof",16777215,Ct,Bt+1.58,Qt+M*.17,1.88,.08,.4,k),x("roof",16777215,Ct-.82,Bt+1.22,Qt+M*.14,.52,.06,.3,k),x("roof",16777215,Ct+.82,Bt+1.22,Qt+M*.14,.52,.06,.3,k)}if(x("lit",16763240,Ct,Bt+1.45,Qt+.33,1.84,.034,.036,0),s.plaqueTex){let M=new Zt(new vn(1.06,.32),new Ce({map:s.plaqueTex}));M.position.set(Ct,Bt+1.26,Qt+.15),i.add(M)}for(let M=0;M<760;M++){let k=e()*13-6.5,ot=e()*13-6.5;if(en(k,ot)<.98)continue;let q=Pn(k,ot);if(q.depth>-.08||k>.95&&ot<-4.1||k>4.35&&ot>1.8||Sh(k-$r[0],ot-$r[1])<1.06)continue;let ht=.24+e()*.58,Et=[2251850,3240532,4620886,7572034,12084272],at=Et[Math.floor(e()*Et.length)];P(at,k,q.y+ht*.38,ot,ht*.48,ht*.6,ht*.48,e()*6),M%3===0&&P(Et[(Math.floor(e()*Et.length)+1)%Et.length],k+.14*(e()-.5),q.y+ht*.62,ot+.14*(e()-.5),ht*.32,ht*.36,ht*.32,e()*6)}for(let[M,k]of[[-1.18,-.48],[.38,-.52],[.12,-.18]]){let ot=Pn(M,k).y;L("wood",5061164,[M,ot-.04,k],[M+.06,ot+.55,k],.038);for(let q=0;q<5;q++)P(2974792,M+.06+ve(q*1.2)*.14,ot+.52+e()*.12,k+We(q*1.2)*.14,.16,.2,.16,q)}r.flush();let C=72,w=Array.from({length:C},()=>[e()*11.5-5.75,.5+e()*4.2,e()*11.5-5.75]),Q=new cn(new mn(.024,0),new Ce({color:16768904}),C);Q.name="xuzhou-fireflies",Q.frustumCulled=!1,i.add(Q);let ft=new me;return M=>{D.value=M,Vt.position.set(.24+.92*ve(.42*M),Ui+.045+.015*We(2*M),1.18+.26*ve(.84*M)),Vt.rotation.set(.025*ve(1.8*M),.26*We(.42*M),.03*We(2.1*M)),lt.forEach((k,ot)=>{let q=(M*.065+ot/4)%2;k.position.copy(Z(q<1?q:2-q,q<1?1:-1))});for(let k=0;k<C;k++){let[ot,q,ht]=w[k];ft.position.set(ot+.35*ve(M*.7+k),q+.25*ve(M*1.1+k*1.7),ht+.35*We(M*.6+k)),ft.scale.setScalar(.65+.55*ve(M*2.4+k)),ft.updateMatrix(),Q.setMatrixAt(k,ft.matrix)}Q.instanceMatrix.needsUpdate=!0}}var{sin:Yt,cos:ue,atan2:wa,hypot:to,abs:Qr,max:Ze,min:mr,PI:ze,sqrt:Vy,exp:eo,floor:Hy}=Math,Xn=ze*2,fi=(i=0,t=0,e=0)=>new B(i,t,e),Me=ke.smoothstep,Ge=ke.lerp,ny=ke.clamp,qe=-.34,wh=.96,Aa=.25,no=[-1.15,-.65],Ah=[{x:-3.92,z:5.32,r:.72,h:.48},{x:-.88,z:6.05,r:.64,h:.42},{x:4.68,z:5.12,r:.82,h:.5},{x:5.62,z:2.45,r:.68,h:.44},{x:5.78,z:-2.25,r:.74,h:.46},{x:1.38,z:-1.92,r:.52,h:.4}],iy=[{type:"C",x:-5.65,z:-1.05,rot:1.25,s:.78,wall:15250023,shutter:3301976,roof:11029297,awning:12992302},{type:"A",x:-5.52,z:-2.48,rot:.95,s:.72,wall:14250834,shutter:2972510,roof:9846824},{type:"B",x:-4.45,z:-3.68,rot:.62,s:.74,wall:15783586,shutter:3694192,roof:11621942},{type:"C",x:-1.95,z:-5.62,rot:.14,s:.8,wall:15112072,shutter:2774614,roof:10175531,awning:2846335},{type:"A",x:-.42,z:-5.65,rot:-.04,s:.74,wall:15517820,shutter:3564634,roof:10898223},{type:"B",x:1.18,z:-5.82,rot:-.18,s:.78,wall:15983816,shutter:3037300,roof:11555636},{type:"C",x:3.32,z:-5.48,rot:-.48,s:.76,wall:14187350,shutter:3826770,roof:9977383,awning:13732405},{type:"A",x:-5.78,z:-4.12,rot:.78,s:.74,wall:15848616,shutter:2905700,roof:10372395},{type:"D",x:-4.58,z:-5.48,rot:.48,s:.88,wall:16050386,shutter:4871522,roof:11029809},{type:"A",x:-3.18,z:-6.02,rot:.28,s:.68,wall:14582370,shutter:3169620,roof:9846824},{type:"B",x:.42,z:-6.22,rot:-.1,s:.66,wall:15052125,shutter:2972520,roof:10372653},{type:"A",x:2.28,z:-6.16,rot:-.3,s:.68,wall:15784373,shutter:3893588,roof:11556149}],sy=[{kind:"cypress",x:-5.95,z:-.15,h:1.85},{kind:"cypress",x:-5.92,z:-3.25,h:2.15},{kind:"cypress",x:-3.68,z:-4.62,h:2.05},{kind:"cypress",x:-2.78,z:-5.22,h:1.75},{kind:"cypress",x:1.88,z:-5.48,h:1.95},{kind:"cypress",x:4.45,z:-4.92,h:1.78},{kind:"pine",x:-5.52,z:1.12,h:1.52},{kind:"pine",x:-3.85,z:-5.95,h:1.68},{kind:"pine",x:4.18,z:-5.88,h:1.55},{kind:"pine",x:5.62,z:-4.15,h:1.48},{kind:"pine",x:5.25,z:-5.65,h:1.62},{kind:"pine",x:-2.25,z:-.25,h:1.32}];function ry(i,t){let e=((i-t+ze)%Xn+Xn)%Xn-ze;return Qr(e)}function Th(i,t){return Yt(i*.91+.42*Yt(t*1.12))*.5+ue(t*1.23-.35*i)*.32+Yt(i*2.4+t*1.9)*.18}function Eh(i){return 1-Me(ry(i,wh),Aa-.07,Aa+.09)}function Sn(i,t){let e=wa(i,t),n=to(i,t),s=He(e),r=Qr(n-s),o=nn(i,t),a=Th(i,t),l=Eh(e),c=Me(-t,1,2.85),h=Me(-i,2.55,4.15)*Me(-t,-1.35,.55),u=Ze(c,h)*Me(n-s,.55,1.08),f=1-Me(i,2.6,5.2)*Me(t,-3.8,-1.2),d=u*(1-l)*f,g=Me(n-s,.78,1.38),_=Me(Ze(-t-4.05,(-i-4.25)*.92-.55+a*.18),0,1.25),m=eo(-(((i+4.58)/1.45)**2+((t+5.48)/1.35)**2)),p=Ze(g*(.98+.14*a),0),b=Ze(_*(1.76+.18*a),m*2.25),S=Ze(o+.14,Ge(p,Ze(p,b),Ze(_,m))),x=1-Me(n-s,-1.18,-.74),F=Ze(0,s-.74-n),P=Ge(-.56,-1.04,Me(F,0,1.15))+.07*Yt(i*1.4+t*.9)+.04*ue(t*2.3-i*1.1),L=to((i-no[0])/1.08,(t-no[1])/.96),D=eo(-L*L*1.35),y=eo(-(((t+.55+(i+2.05)*.22)/.42)**2))*Me(i,-3.35,-2.45)*(1-Me(i,-1.25,-.95)),v=Ge(-.78,.44+.09*Th(i*2.8,t*2.8),Me(D,.12,.72)),N=Me(n-s,.72,1.22)*(1-d*.96),H=Ze(0,n-s-.72),V=Ge(-.42,-.94,Me(H,0,2.35))+.06*Yt(i*1.3-t*.8)+.04*ue(i*2.7+t*2.1),tt=-10;for(let E of Ah){let I=to(i-E.x,t-E.z)/E.r;if(I<1.45){let U=E.h*(1-Me(I,.15,1.18))+.06*Th(i*3.9,t*3.9);tt=Ze(tt,-.46+U)}}let st=o;st=Ge(st,P,x);let xt=Me(D,.1,.75)*x;st=Ge(st,Ze(st,v),xt),st=Ge(st,Ze(st,-.12),y*.85*x),st=Ge(st,S,d),st=Ge(st,V,N),tt>-.9&&(st=Ze(st,tt));let rt=l*Me(Qr(n-s),0,1.45)*(1-Me(Qr(n-s),1.05,1.55)),St=-.92+.05*Yt(i*2.2+t*1.8);st=Ge(st,St,rt*.98);let wt=(1-l)*(1-Me(r,.64,.82));st=Ge(st,o,wt);let Ut=new vt,ut=qe-st,$=(1-l)*(1-Me(r,.55,.82));if(ut>0){let E=new vt(13812634),I=new vt(10208438),U=new vt(2050399);Ut.copy(E).lerp(I,Me(ut,0,.22)).lerp(U,Me(ut,.18,.62));let R=Me(tt,-.45,-.1)*.45;Ut.lerp(new vt(5200469),R)}else{let E=new vt(7106153),I=new vt(12958372),U=new vt(10914157),R=new vt(7243076),G=new vt(11969640),Z=R.clone().lerp(G,Me(a,-.35,.35)),J=I.clone().lerp(U,Me(a,-.25,.45));Ut.copy(E).lerp(J,Me(-ut,0,.18));let _t=Me(st,.52,1.02)*Me(n-s,.88,1.55)*(1-Me(Qr(a-.1),.28,.55)*.3);Ut.lerp(Z,_t*.68),Ut.lerp(J,xt*.85),Ut.lerp(new vt(14010283),$*.92)}return Ut.multiplyScalar(.9+.12*a+.04*Yt(i*3.7+t*2.9)),{y:st,color:Ut,depth:ut,landMask:d,channelMask:l}}function Yf(i,t){let e=i.clone(),n=e.attributes.position,s=e.attributes.color,r=new vt,o=[13352357,11638910,9403753,6973282,5068379,3621710,2568766,1778733];for(let a=0;a<4;a++)for(let l=0;l<=240;l++){let c=l/240*14-7,h=[c,7,-c,-7][a],u=[-7,c,7,-c][a];[h,u]=t(h,u);let f=Sn(h,u).y,d=(a*241+l)*8,g=[f,f-.18,f-.42,-.66,-.9,-1.18,-1.44,-1.65],_=f;for(let m=0;m<8;m++){let p=m===0?0:.012*Yt(h*4.7+u*3.9+m*1.7)+.007*ue(h*9.2-u*7.3),b=m===0?1:1-.003*m-.012*Yt(h*2.1+u*1.7)*m/7+p-(m===7?.015:0),S=m===0?f:mr(_-.02,Ge(f,-1.65,m/7)+.042*Yt(h*3.2-u*2.4+m*.6)*(m<7?1:0)),x=m===0?f:mr(g[m],_-.015);_=mr(x,S),n.setXYZ(d+m,h*b,m===0?f:_,u*b),r.set(o[m]),m<=2&&f<qe&&r.lerp(new vt(2973298),.48);let F=.86+.18*Yt(h*1.9+u*2.3+m*1.6)+.08*ue(h*6.1-u*4.7);r.multiplyScalar(F),s.setXYZ(d+m,r.r,r.g,r.b)}}return n.needsUpdate=!0,s.needsUpdate=!0,e.computeVertexNormals(),e}function is(i,t,e,n=[1,1],s=!0){if(typeof document>"u"||typeof document.createElement!="function")return null;let r=document.createElement("canvas");if(!r?.getContext)return null;r.width=i,r.height=t;let o=r.getContext("2d");if(!o)return null;e(o,i,t);let a=new lr(r);return a.wrapS=a.wrapT=ti,a.repeat.set(n[0],n[1]),s&&(a.colorSpace=Ve),a.needsUpdate=!0,a}function oy(){let i=is(256,256,(l,c,h)=>{l.fillStyle="#f3efe8",l.fillRect(0,0,c,h);for(let f=0;f<900;f++){let d=f*73%c,g=f*137%h,_=4+f%14;l.fillStyle=f%2?"rgba(255,255,255,0.08)":"rgba(90,72,58,0.06)",l.fillRect(d,g,_,_*.8)}let u=l.createLinearGradient(0,h*.72,0,h);u.addColorStop(0,"rgba(70,58,48,0)"),u.addColorStop(1,"rgba(70,58,48,0.22)"),l.fillStyle=u,l.fillRect(0,h*.72,c,h*.28)},[1,1],!0),t=is(256,256,(l,c,h)=>{l.fillStyle="#808080",l.fillRect(0,0,c,h);for(let u=0;u<1600;u++){let f=u*97%c,d=u*53%h,g=105+u*29%50;l.fillStyle=`rgb(${g},${g},${g})`,l.fillRect(f,d,3+u%6,2+u%4)}},[2,2],!1),e=is(256,256,(l,c,h)=>{l.fillStyle="#a84c31",l.fillRect(0,0,c,h);let u=16,f=c/u;for(let _=0;_<u;_++){let m=l.createLinearGradient(_*f,0,(_+1)*f,0);m.addColorStop(0,"rgba(40,12,8,0.42)"),m.addColorStop(.42,"rgba(245,165,120,0.24)"),m.addColorStop(1,"rgba(40,12,8,0.45)"),l.fillStyle=m,l.fillRect(_*f,0,f,h)}let d=12,g=h/d;for(let _=0;_<d;_++){l.fillStyle="rgba(35,14,10,0.28)",l.fillRect(0,_*g,c,2.2);for(let m=0;m<u;m++)(_*7+m*13)%5===0?(l.fillStyle="rgba(255,210,165,0.14)",l.fillRect(m*f+1,_*g+2,f-2,g-3)):(_*3+m*11)%7===0&&(l.fillStyle="rgba(65,25,18,0.16)",l.fillRect(m*f+1,_*g+2,f-2,g-3))}},[2,1.5],!0),n=is(256,256,(l,c,h)=>{l.fillStyle="#808080",l.fillRect(0,0,c,h);let u=16,f=c/u;for(let _=0;_<u;_++){let m=l.createLinearGradient(_*f,0,(_+1)*f,0);m.addColorStop(0,"#222"),m.addColorStop(.5,"#eee"),m.addColorStop(1,"#222"),l.fillStyle=m,l.fillRect(_*f,0,f,h)}let d=12,g=h/d;for(let _=0;_<d;_++)l.fillStyle="#181818",l.fillRect(0,_*g,c,2)},[2,1.5],!1),s=is(256,256,(l,c,h)=>{l.fillStyle="#8f887b",l.fillRect(0,0,c,h);let u=8,f=h/u;for(let d=0;d<u;d++){let g=d%2*-18;for(;g<c;){let _=32+(d*17+Math.abs(g)*3)%26,m=168+(d*29+Math.abs(g)*7)%46;l.fillStyle=`rgb(${m},${m-8},${m-20})`,l.fillRect(g+2,d*f+2,_-3,f-3),g+=_}}},[2,1],!0),r=is(256,256,(l,c,h)=>{l.fillStyle="#353535",l.fillRect(0,0,c,h);let u=8,f=h/u;for(let d=0;d<u;d++){let g=d%2*-18;for(;g<c;){let _=32+(d*17+Math.abs(g)*3)%26;l.fillStyle="#d4d4d4",l.fillRect(g+2,d*f+2,_-3,f-3),g+=_}}},[2,1],!1),o=is(256,256,(l,c,h)=>{l.fillStyle="#cfc4af",l.fillRect(0,0,c,h);let u=10,f=h/u;for(let d=0;d<u;d++){let g=d%2*-14;for(;g<c;){let _=28+(d*13+Math.abs(g)*5)%22,m=202+(d*19+Math.abs(g)*11)%30;l.fillStyle=`rgb(${m},${m-9},${m-22})`,l.fillRect(g+1.5,d*f+1.5,_-3,f-3),g+=_}}l.fillStyle="rgba(255,250,235,0.22)",l.fillRect(0,0,c,10),l.fillRect(0,h-10,c,10)},[18,1],!0),a=is(128,128,(l,c,h)=>{l.fillStyle="#785038",l.fillRect(0,0,c,h);for(let u=0;u<36;u++)l.fillStyle=u%2?"rgba(45,25,15,0.22)":"rgba(215,175,130,0.12)",l.fillRect(0,u*(h/36),c,2)},[1,1],!0);return{plasterMap:i,plasterBump:t,tileMap:e,tileBump:n,stoneMap:s,stoneBump:r,roadMap:o,woodMap:a}}function ay(i){let t=new Map,e=new me,n=fi(0,1,0);function s(a,l,c,h,u,f,d,g,_,m,p=0,b=!0){let S=t.get(a);S||(S={geo:l,mat:c,items:[],cast:b},t.set(a,S)),e.position.set(u,f,d),e.scale.set(g,_,m),typeof p=="number"?e.rotation.set(0,p,0):e.quaternion.copy(p),e.updateMatrix(),S.items.push([h,e.matrix.clone()])}function r(a,l,c,h,u,f,d,g=!0){let _=fi(...u),m=fi(...f),p=m.clone().sub(_),b=p.length();if(b<1e-4)return;let S=new be().setFromUnitVectors(n,p.normalize());s(a,l,c,h,(_.x+m.x)*.5,(_.y+m.y)*.5,(_.z+m.z)*.5,d,b,d,S,g)}function o(){let a=[];for(let[l,c]of t){if(!c.items.length)continue;let h=new cn(c.geo,c.mat,c.items.length);h.name="coast-"+l;let u=new vt;c.items.forEach(([f,d],g)=>{h.setMatrixAt(g,d),u.set(f),h.setColorAt(g,u)}),h.castShadow=c.cast,h.receiveShadow=!0,i.add(h),a.push(h)}return a}return{add:s,rod:r,flush:o}}function qf(i,t,e,n){let s=oy(),r=ay(i),o=[],a=new Be(1,1,1),l=new hn(1,1,1,16),c=new hn(1,1,1,8),h=new Ri(1,1,12),u=new Ri(1,1,8),f=new mn(1,1),d=new mn(1,0),g=new Mn(1,14,10),_=new te({map:s.plasterMap,bumpMap:s.plasterBump,bumpScale:.018,roughness:.88,metalness:0}),m=new te({map:s.tileMap,bumpMap:s.tileBump,bumpScale:.03,roughness:.74,metalness:0}),p=new te({map:s.stoneMap,bumpMap:s.stoneBump,bumpScale:.028,roughness:.92,metalness:.02}),b=new te({bumpMap:s.stoneBump,bumpScale:.025,roughness:.94,metalness:.02,flatShading:!0}),S=new te({map:s.woodMap,roughness:.82,metalness:0}),x=new te({roughness:.38,metalness:.78}),F=new te({roughness:.44,metalness:.52}),P=new te({roughness:.86,metalness:0,flatShading:!0}),L=new te({roughness:.9,metalness:0}),D=new Ce,y=(O,K,A,Y,yt,mt,pt,Ft,It=0)=>r.add(O,a,O==="plaster"?_:O==="roof"?m:O==="stone"?p:O==="wood"?S:O==="iron"?x:O==="fabric"?L:O==="glow"?D:F,K,A,Y,yt,mt,pt,Ft,It,O!=="glow"),v=(O,K,A,Y,yt,mt,pt,Ft=mt,It=0)=>r.add(O+"-c",O==="stone"?c:l,O==="plaster"?_:O==="stone"?p:O==="wood"?S:O==="iron"?x:O==="copper"?F:D,K,A,Y,yt,mt,pt,Ft,It,O!=="glow"),N=(O,K,A,Y,yt,mt,pt,Ft=0)=>r.add("rock",f,b,O,K,A,Y,yt,mt,pt,Ft,!0),H=(O,K,A,Y,yt,mt,pt,Ft=0)=>r.add("leaf",d,P,O,K,A,Y,yt,mt,pt,Ft,!0),V=(O,K,A,Y,yt)=>r.rod(O+"-c",l,O==="wood"?S:O==="iron"?x:L,K,A,Y,yt,!0),tt={value:0},st=112,et=new vn(14,14,st,st).rotateX(-ze/2),xt=et.attributes.position,rt=new Float32Array(xt.count),St=new Float32Array(xt.count);for(let O=0;O<xt.count;O++){let K=xt.getX(O),A=xt.getZ(O);[K,A]=n(K,A);let Y=Sn(K,A).y,yt=qe-Y;xt.setXYZ(O,K,qe,A),rt[O]=yt;let mt=0;for(let Ft of Ah){let It=to(K-Ft.x,A-Ft.z);mt=Ze(mt,eo(-(((It-Ft.r*.72)/.26)**2)))}let pt=to((K-no[0])/1.08,(A-no[1])/.96);mt=Ze(mt,eo(-(((pt-.98)/.22)**2))),St[O]=mt}let wt=et.index.array,Ut=[];for(let O=0;O<wt.length;O+=3){let K=wt[O],A=wt[O+1],Y=wt[O+2];(rt[K]>-.08||rt[A]>-.08||rt[Y]>-.08)&&Ut.push(K,A,Y)}et.setIndex(Ut),et.setAttribute("aDepth",new Ne(rt,1)),et.setAttribute("aFoam",new Ne(St,1)),et.computeVertexNormals();let ut=new ln({clipping:!0,transparent:!0,depthWrite:!1,side:Pe,uniforms:{clock:tt,sunDir:{value:fi(-8.8,8.6,6.2).normalize()},shallow:{value:new vt(5432020)},mid:{value:new vt(821421)},deep:{value:new vt(407139)}},vertexShader:`#include <clipping_planes_pars_vertex>
  attribute float aDepth;
  attribute float aFoam;
  uniform float clock;
  varying float vDepth;
  varying float vFoam;
  varying vec3 vWorld;
  varying float vWave;
  void main(){
   vDepth=aDepth;vFoam=aFoam;
   vec3 p=position;
   float amp=smoothstep(0.0,0.32,aDepth);
   float w=sin(p.x*2.1+clock*1.45+sin(p.z*1.3+clock*.7)*.9)*0.013
          +cos(p.z*2.6-clock*1.2+p.x*1.1)*0.010;
   p.y+=w*amp;
   vWave=w;
   vec4 wp=modelMatrix*vec4(p,1.);
   vWorld=wp.xyz;
   vec4 mvPosition=viewMatrix*wp;
   #include <clipping_planes_vertex>
   gl_Position=projectionMatrix*mvPosition;
  }`,fragmentShader:`#include <clipping_planes_pars_fragment>
  uniform float clock;
  uniform vec3 sunDir,shallow,mid,deep;
  varying float vDepth;
  varying float vFoam;
  varying vec3 vWorld;
  varying float vWave;
  void main(){
   #include <clipping_planes_fragment>
   float d=max(0.,vDepth);
   vec2 p=vWorld.xz;
   float r1=sin(p.x*6.2+p.y*3.7+clock*1.65);
   float r2=cos(p.x*4.4-p.y*7.1-clock*1.35);
   float r3=sin(p.x*11.5+p.y*9.3+clock*2.25);
   float ripple=(r1+r2*.7+r3*.35)*.5;
   // \u6D45\u6EE9\u7126\u6563\u5FAE\u5149
   float caustics=pow(max(0.,sin(p.x*8.5+r2*.7+clock*.8)*sin(p.y*8.2-r1*.7-clock*.6)),3.0);
   // \u989C\u8272\u968F\u6C34\u6DF1\u4ECE\u900F\u660E\u6D45\u7EFF\u6E10\u53D8\u81F3\u975B\u84DD
   vec3 col=mix(shallow,mid,smoothstep(0.06,0.34,d));
   col=mix(col,deep,smoothstep(0.28,0.68,d));
   col+=vec3(.18,.32,.28)*caustics*(1.-smoothstep(0.05,0.42,d));
   // \u83F2\u6D85\u5C14\u5929\u5149\u53CD\u5C04\u4E0E\u6696\u8272\u592A\u9633\u95EA\u70C1\u9AD8\u5149
   vec3 N=normalize(vec3(r1*.06+r3*.03,1.0,r2*.06-r3*.025));
   vec3 V=normalize(cameraPosition-vWorld);
   float fres=pow(1.-max(dot(N,V),0.),3.2);
   col=mix(col,vec3(.56,.79,.93),fres*.36);
   vec3 H=normalize(sunDir+V);
   float spec=pow(max(dot(N,H),0.),96.0);
   col+=vec3(1.,.95,.82)*spec*.92;
   // \u6D6A\u82B1\u6CBF\u5CB8\u7EBF\u548C\u7901\u77F3\u52A8\u6001\u805A\u6563\uFF08\u67D4\u548C\u7EC6\u817B\uFF0C\u4E0D\u5F62\u6210\u751F\u786C\u767D\u5708\uFF09
   float shoreBand=exp(-pow((d-0.028)/.026,2.0));
   float surge=.52+.48*sin(d*46.-clock*2.4+ripple*2.1);
   float foamMask=clamp((shoreBand*(.48+.42*surge))+vFoam*.26*(.45+.55*sin(clock*2.0+p.x*4.5+p.y*3.5)),0.,1.);
   float foamNoise=smoothstep(.05,.62,sin(p.x*18.+clock*.9)*cos(p.y*16.-clock*.7)+.35);
   float foam=foamMask*(.32+.68*foamNoise);
   col=mix(col,vec3(.96,.99,1.),foam*.72);
   // \u900F\u660E\u5EA6\uFF1A\u8FD1\u5CB8\u900F\u51FA\u6D77\u5E95\u6D45\u6C99\uFF0C\u6DF1\u6D77\u9010\u6E10\u4E0D\u900F\u660E
   float alpha=mix(.54,.92,smoothstep(0.02,.44,d));
   alpha=max(alpha,foam*.84);
   alpha*=smoothstep(-0.01,.025,vDepth);
   if(alpha<.02)discard;
   gl_FragColor=vec4(col,alpha);
  }`}),$=new Zt(et,ut);$.name="coast-sea",$.renderOrder=2,i.add($);let E=[],I=[],U=[],R=new vt(4114628),G=new vt(737897),Z=new vt;for(let O=0;O<4;O++){let A=E.length/3;for(let Y=0;Y<=160;Y++){let yt=Y/160*14-7,mt=[yt,7,-yt,-7][O],pt=[-7,yt,7,-yt][O];[mt,pt]=n(mt,pt);let Ft=Sn(mt,pt).y,It=mr(qe,Ft-.01),Rt=Ze(qe,It);E.push(mt,Rt,pt,mt,It,pt);let At=ny(qe-Ft,0,1);if(Z.copy(R).lerp(G,.18),I.push(Z.r,Z.g,Z.b),Z.copy(R).lerp(G,Me(At,0,.6)),I.push(Z.r,Z.g,Z.b),Y>0){let zt=A+Y*2;U.push(zt-2,zt-1,zt,zt-1,zt+1,zt)}}}let J=new xe;J.setAttribute("position",new $t(E,3)),J.setAttribute("color",new $t(I,3)),J.setIndex(U);let _t=new Ce({vertexColors:!0,transparent:!0,opacity:.68,side:Pe,depthWrite:!1}),lt=new Zt(J,_t);lt.name="coast-sea-walls",lt.renderOrder=3,i.add(lt);let Lt=200,z=[],oe=[],Vt=[],Gt=.66;for(let O=0;O<=Lt;O++){let K=O/Lt*Xn,A=He(K),Y=Yt(K),yt=ue(K);for(let mt of[-1,1]){let pt=A+mt*Gt,Ft=pt*Y,It=pt*yt,Rt=nn(Ft,It)+.011;z.push(Ft,Rt,It),oe.push(O/Lt,mt<0?0:1)}if(O>0){let mt=O*2;Vt.push(mt-2,mt-1,mt,mt-1,mt+1,mt)}}let Ct=new xe;Ct.setAttribute("position",new $t(z,3)),Ct.setAttribute("uv",new $t(oe,2)),Ct.setIndex(Vt),Ct.computeVertexNormals();let Qt=new te({map:s.roadMap,bumpMap:s.stoneBump,bumpScale:.012,color:s.roadMap?16777215:14076856,roughness:.85,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),Bt=new Zt(Ct,Qt);Bt.name="coast-road",Bt.receiveShadow=!0,i.add(Bt);let C=wh-Aa-.06,w=wh+Aa+.06,Q=O=>{let K=He(O);return[K*Yt(O),K*ue(O)]},ft=O=>{let[K,A]=Q(O-.015),[Y,yt]=Q(O+.015);return wa(Y-K,yt-A)},M=24,k=null,ot=null;for(let O=0;O<=M;O++){let K=O/M,A=Ge(C,w,K),Y=He(A),[yt,mt]=Q(A),pt=nn(yt,mt),Ft=ft(A)+ze/2,It=Y*(w-C)/M*1.28;y("stone",13813681,yt,pt-.068,mt,It,.085,1.62,Ft);for(let Rt of[-1,1]){let At=(Y+Rt*.84)*Yt(A),zt=(Y+Rt*.84)*ue(A);y("stone",13353130,At,pt+.16,zt,It+.03,.32,.11,Ft),y("plaster",15656403,At,pt+.33,zt,It+.04,.055,.15,Ft)}if(K>.08&&K<.92){let Rt=Yt(K*ze),At=Ge(-.24,pt-.13,Rt*.92+.06);for(let zt of[-1,1]){let de=(Y+zt*.72)*Yt(A),T=(Y+zt*.72)*ue(A);y("stone",O===12?15458766:11313290,de,At,T,It+.02,.085,.2,Ft)}}}for(let O of[C+.01,w-.01]){let K=He(O),A=ft(O)+ze/2;for(let Y of[-1,1]){let yt=(K+Y*.7)*Yt(O),mt=(K+Y*.7)*ue(O),pt=nn(yt,mt),Ft=pt+1.02;y("stone",10129793,yt,pt-Ft*.5,mt,.44,Ft,.42,A),Y===1&&(v("iron",2635071,yt,pt+.6,mt,.028,.64),y("glow",16769953,yt,pt+.96,mt,.085,.12,.085,A),v("iron",2635071,yt,pt+1.05,mt,.07,.04))}}let q=96;for(let O=0;O<q;O++){let K=O/q*Xn,A=(O+1)/q*Xn,Y=(K+A)*.5;if(Eh(Y)>.1)continue;let yt=He(Y),mt=ft(Y)+ze/2,pt=yt*(Xn/q)*1.28,Ft=yt-.9,It=Ft*Yt(Y),Rt=Ft*ue(Y),At=nn(It,Rt),zt=Sn(It,Rt).y,de=Ze(.28,At-mr(zt,qe-.22)+.06);y("stone",O%2?10918793:11576723,It,At-de*.5+.01,Rt,pt,de,.26,mt),y("plaster",14866629,It,At+.03,Rt,pt+.02,.055,.32,mt);let T=yt+.94,W=T*Yt(Y),nt=T*ue(Y),it=nn(W,nt),X=Sn(W,nt);if(X.landMask>.26){let Mt=Ze(.58,X.y-it+.42);y("stone",O%2?11707019:11049089,W,it+Mt*.5-.16,nt,pt+.06,Mt,.32,mt),y("plaster",14866112,W,it+Mt-.13,nt,pt+.06,.06,.38,mt),O%8===0&&y("stone",10062968,W-.14*Yt(Y),it+Mt*.46-.14,nt-.14*ue(Y),.22,Mt*.94,.2,mt)}else{let Mt=Ze(.34,it-mr(X.y,qe-.22)+.06);y("stone",O%2?10327173:10985103,W,it-Mt*.5+.01,nt,pt+.04,Mt,.28,mt),y("plaster",14735042,W,it+.03,nt,pt+.05,.055,.34,mt)}}let ht=32,Et=null,at=null;for(let O=0;O<ht;O++){let K=O/ht*Xn,A=He(K);if(Eh(K)>.14){Et=at=null;continue}let Y=A-.9,yt=Y*Yt(K),mt=Y*ue(K),pt=nn(yt,mt);y("stone",14471870,yt,pt+.18,mt,.12,.3,.12,K),Et&&V("wood",12888704,Et,[yt,pt+.26,mt],.019),Et=[yt,pt+.26,mt];let Ft=A+.94,It=Ft*Yt(K),Rt=Ft*ue(K),At=nn(It,Rt);if(Sn(It,Rt).landMask<=.26?(y("stone",14998214,It,At+.18,Rt,.13,.3,.13,K),at&&V("wood",12099448,at,[It,At+.26,Rt],.02),at=[It,At+.26,Rt]):at=null,O%4===0){let zt=(A-.92)*Yt(K),de=(A-.92)*ue(K),T=nn(zt,de);v("iron",2437693,zt,T+.62,de,.026,1.06),y("glow",16768921,zt,T+1.2,de,.08,.125,.08,K),v("iron",2437693,zt,T+1.28,de,.075,.04)}}let[dt,bt]=no;for(let O=0;O<28;O++){let K=O*2.399,A=.35+e()*.68,Y=dt+Yt(K)*A,yt=bt+ue(K)*A,mt=Sn(Y,yt).y;N(O%3===0?4805464:O%3===1?8290684:11050896,Y,Ge(qe-.15,Ze(qe+.06,mt+.06),e()),yt,.22+e()*.2,.16+e()*.16,.2+e()*.18,K)}v("stone",9275517,dt,.45,bt,.88,.92),v("stone",13353131,dt,.92,bt,.76,.28);for(let O=0;O<5;O++){let K=.45+O*.18;y("stone",13813941,dt+Yt(K)*.78,.68+O*.075,bt+ue(K)*.78,.28,.08,.22,K)}y("stone",14668993,dt+.04,1.34,bt+.62,.38,.58,.12,0),y("wood",5190434,dt+.04,1.31,bt+.67,.26,.48,.05,0),y("glow",16768146,dt+.28,1.52,bt+.69,.055,.085,.055,0);let Kt=8;for(let O=0;O<Kt;O++){let K=O/Kt,A=Ge(.56,.37,K),Y=1.22+O*.33;if(v("plaster",O%4<2?16117216:12075057,dt,Y,bt,A,.34),O>=1&&O<=6){let yt=O*.75+.2;y("iron",1912123,dt+Yt(yt)*(A-.01),Y,bt+ue(yt)*(A-.01),.1,.18,.045,yt),y("glow",16769958,dt+Yt(yt)*(A+.005),Y,bt+ue(yt)*(A+.005),.06,.12,.03,yt)}}let Tt=3.74;for(let O=0;O<12;O++){let K=O*Xn/12;y("stone",14669251,dt+Yt(K)*.42,Tt-.12,bt+ue(K)*.42,.08,.16,.18,K)}v("stone",15064267,dt,Tt,bt,.54,.09);for(let O=0;O<24;O++){let K=O*Xn/24,A=K+Xn/24;V("iron",2240572,[dt+Yt(K)*.51,Tt+.04,bt+ue(K)*.51],[dt+Yt(K)*.51,Tt+.28,bt+ue(K)*.51],.012),V("iron",2240572,[dt+Yt(K)*.51,Tt+.28,bt+ue(K)*.51],[dt+Yt(A)*.51,Tt+.28,bt+ue(A)*.51],.014)}let ee=new te({color:16773572,emissive:16764006,emissiveIntensity:1.15,roughness:.2,metalness:.1}),Jt=new Zt(new hn(.24,.24,.46,16),ee);Jt.name="coast-lighthouse-lamp",Jt.position.set(dt,Tt+.29,bt),i.add(Jt);for(let O=0;O<8;O++){let K=O*Xn/8;V("iron",2240572,[dt+Yt(K)*.31,Tt+.05,bt+ue(K)*.31],[dt+Yt(K)*.31,Tt+.53,bt+ue(K)*.31],.016)}v("iron",2240572,dt,Tt+.54,bt,.36,.07),r.add("copper",h,F,4818038,dt,Tt+.76,bt,.38,.4,.38,0,!0),V("iron",2043192,[dt,Tt+.94,bt],[dt,Tt+1.26,bt],.016),r.add("iron",g,x,14461266,dt,Tt+1.27,bt,.04,.04,.04,0,!1);for(let O=0;O<14;O++){let K=O/13,A=Ge(-1.95,-3.22,K),Y=Ge(-.48,-.12+.22*Yt(K*ze),K),yt=.82;y("stone",O%2?10787724:12103325,A,qe-.44+yt*.5,Y,.34,yt,.42,-.2),y("plaster",14866629,A,qe+.4,Y,.36,.055,.46,-.2),O%4===1&&v("iron",2701122,A,qe+.48,Y+.12,.04,.11)}for(let O=0;O<11;O++){let K=-.12+O*.14,A=-.98+O*.055;if(y("wood",O%2?9726537:11041877,K,qe+.18,A,.12,.045,.52,.35),O%4===0)for(let Y of[-1,1])v("wood",6242862,K+Y*.05,qe-.14,A+Y*.21,.034,.74)}y("wood",9265470,.55,qe+.27,-.72,.17,.14,.15,.4),y("wood",11107404,.72,qe+.26,-.64,.14,.12,.14,-.25);for(let O of Ah)for(let K=0;K<14;K++){let A=K*2.4+O.x,Y=e()*O.r*.78,yt=O.x+Yt(A)*Y,mt=O.z+ue(A)*Y,pt=Sn(yt,mt).y,Ft=.14+e()*.18;N(K%3===0?5266013:K%3===1?9078654:11774619,yt,pt-.03,mt,Ft*1.3,Ft*.72,Ft*1.1,A)}function ie(O,K,A,Y,yt,mt,pt,Ft=.35){let It=Yt(Y),Rt=ue(Y),At=(zt,de,T)=>[O+zt*Rt+T*It,K+de,A-zt*It+T*Rt];y("stone",15459026,...At(0,0,.012),yt+.07,mt+.07,.035,Y),y("stone",14471614,...At(0,-mt*.5-.025,.038),yt+.11,.035,.075,Y),y("iron",2242120,...At(0,0,.028),yt-.02,mt-.02,.015,Y);for(let zt of[-1,1])y("wood",pt,...At(zt*(yt*.5+yt*.23),0,.032+.015*Ft),yt*.44,mt+.01,.022,Y+zt*Ft*.32)}function j(O,K,A,Y,yt,mt){let pt=Yt(Y),Ft=ue(Y),It=(At,zt,de)=>[O+At*Ft+de*pt,K+zt,A-At*pt+de*Ft];for(let At of[-1,1])y("stone",14076854,...It(At*(yt*.34),-.07,mt*.42),.06,.14,mt*.75,Y);y("stone",15392974,...It(0,0,mt*.5),yt,.05,mt,Y);let Rt=.22;y("iron",2503744,...It(0,Rt,mt*.94),yt,.02,.02,Y);for(let At=-2;At<=2;At++)V("iron",2503744,It(At*yt*.22,.02,mt*.94),It(At*yt*.22,Rt,mt*.94),.01);for(let At of[-1,1])V("iron",2503744,It(At*yt*.48,Rt,0),It(At*yt*.48,Rt,mt*.94),.01),V("iron",2503744,It(At*yt*.48,.02,mt*.5),It(At*yt*.48,Rt,mt*.5),.01);y("roof",11029553,...It(0,.07,mt*.78),yt*.62,.085,.1,Y);for(let At=-2;At<=2;At++)H(At%2?3829048:4948031,...It(At*yt*.11,.13,mt*.78),.055,.04,.045,Y),At%2===0&&H(14698558,...It(At*yt*.11,.17,mt*.78),.034,.032,.034,Y)}function Dt(O,K,A,Y,yt,mt,pt,Ft=.36){let It=Yt(Y),Rt=ue(Y),At=(W,nt,it)=>[O+W*Rt+it*It,K+nt,A-W*It+it*Rt],zt=mt*.5/ue(Ft)+.14,de=new be().setFromAxisAngle(fi(0,1,0),Y);for(let W of[-1,1]){let nt=new be().setFromAxisAngle(fi(1,0,0),W*Ft),it=de.clone().multiply(nt);y("roof",pt,...At(0,mt*.25*Math.tan(Ft)-.01,W*mt*.26),yt+.22,.075,zt,it);for(let X=-2;X<=2;X++)y("wood",6438955,...At(X*yt*.19,-.03,W*(mt*.5+.07)),.045,.045,.12,Y)}y("roof",8205344,...At(0,mt*.5*Math.tan(Ft)+.03,0),yt+.24,.065,.09,Y);for(let W=0;W<3;W++){let nt=W/3;y("plaster",15261387,...At(0,.02+nt*mt*.34*Math.tan(Ft),0),yt-.06,.065,mt*(.84-nt*.62),Y)}let T=At(yt*.28,mt*.5*Math.tan(Ft)+.18,-mt*.16);y("plaster",15129802,...T,.15,.36,.15,Y),y("roof",9255460,T[0],T[1]+.2,T[2],.19,.045,.19,Y)}let ct=[];for(let O of iy){let K=Sn(O.x,O.z).y,A=O.s,Y=O.rot,yt=Yt(Y),mt=ue(Y),pt=(It,Rt,At)=>[O.x+It*mt+At*yt,K+Rt,O.z-It*yt+At*mt],Ft=1.45*A;if(y("stone",10129793,...pt(0,-Ft*.5+.12*A,0),1.05*A,Ft,.92*A,Y),O.type==="A"){let It=.92*A,Rt=.78*A,At=1.88*A;y("plaster",O.wall,...pt(0,At*.5+.08*A,0),It,At,Rt,Y),y("stone",15064008,...pt(0,.34*A,Rt*.5+.01),.34*A,.52*A,.04*A,Y),y("wood",5913126,...pt(0,.3*A,Rt*.5+.03),.25*A,.45*A,.04*A,Y),ie(...pt(-.24*A,1.02*A,Rt*.5),Y,.19*A,.28*A,O.shutter,.4),ie(...pt(.24*A,1.02*A,Rt*.5),Y,.19*A,.28*A,O.shutter,.2),j(...pt(0,.82*A,Rt*.5),Y,.62*A,.24*A),ie(...pt(-.22*A,1.52*A,Rt*.5),Y,.18*A,.25*A,O.shutter,.15),ie(...pt(.22*A,1.52*A,Rt*.5),Y,.18*A,.25*A,O.shutter,.55),ie(...pt(-.2*A,.98*A,-Rt*.5),Y+ze,.18*A,.24*A,O.shutter,.3),ie(...pt(.2*A,1.48*A,-Rt*.5),Y+ze,.18*A,.24*A,O.shutter,.15),y("wood",6044711,...pt(0,.32*A,-Rt*.5-.02),.22*A,.42*A,.04*A,Y+ze),Dt(...pt(0,At+.08*A,0),Y,It,Rt,O.roof,.34),ct.push([O.x,K+At*.78,O.z])}else if(O.type==="B"){let It=1.18*A,Rt=.86*A,At=.82*A,zt=.78*A;y("plaster",O.wall,...pt(0,At*.5+.08*A,0),It,At,Rt,Y),y("plaster",O.wall,...pt(-.18*A,At+zt*.5+.08*A,-.06*A),It*.68,zt,Rt*.84,Y);let de=pt(.34*A,At+.08*A,.04*A);y("stone",15261387,de[0],de[1],de[2],.48*A,.05*A,.76*A,Y);for(let T of[-.18,.18])for(let W of[-.28,.28])V("wood",7096366,pt(.34*A+T*A,At+.1*A,.04*A+W*A),pt(.34*A+T*A,At+.62*A,.04*A+W*A),.022*A);for(let T=0;T<4;T++)V("wood",7096366,pt(.16*A,At+.62*A,(-.26+T*.18)*A),pt(.52*A,At+.62*A,(-.26+T*.18)*A),.018*A),H(T%2?4552762:14241400,...pt((.22+T*.09)*A,At+.66*A,(-.2+T*.14)*A),.12*A,.07*A,.11*A,Y);ie(...pt(-.32*A,.52*A,Rt*.5),Y,.21*A,.26*A,O.shutter,.3),ie(...pt(.26*A,.52*A,Rt*.5),Y,.21*A,.26*A,O.shutter,.45),ie(...pt(-.18*A,At+.46*A,.36*A),Y,.2*A,.26*A,O.shutter,.2),ie(...pt(-.24*A,At+.45*A,-.42*A),Y+ze,.19*A,.24*A,O.shutter,.25),ie(...pt(.22*A,.48*A,-Rt*.5),Y+ze,.2*A,.25*A,O.shutter,.3),Dt(...pt(-.18*A,At+zt+.08*A,-.06*A),Y,It*.68,Rt*.84,O.roof,.35),ct.push([O.x,K+At+zt*.45,O.z])}else if(O.type==="C"){let It=1.08*A,Rt=.82*A,At=1.32*A;y("plaster",O.wall,...pt(0,At*.5+.08*A,0),It,At,Rt,Y);for(let de of[-.24,.24])y("stone",15129800,...pt(de*A,.32*A,Rt*.5+.01),.34*A,.48*A,.04*A,Y),y("wood",4599071,...pt(de*A,.29*A,Rt*.5+.03),.24*A,.42*A,.035*A,Y);let zt=new be().setFromAxisAngle(fi(0,1,0),Y).multiply(new be().setFromAxisAngle(fi(1,0,0),.42));for(let de=-3;de<=3;de++)y("fabric",de%2?16183264:O.awning,...pt(de*.135*A,.63*A,Rt*.5+.18*A),.135*A,.03*A,.38*A,zt);ie(...pt(-.25*A,1*A,Rt*.5),Y,.19*A,.27*A,O.shutter,.35),ie(...pt(.25*A,1*A,Rt*.5),Y,.19*A,.27*A,O.shutter,.2),j(...pt(0,.81*A,Rt*.5),Y,.52*A,.18*A),ie(...pt(-.2*A,.94*A,-Rt*.5),Y+ze,.19*A,.24*A,O.shutter,.25),ie(...pt(.2*A,.46*A,-Rt*.5),Y+ze,.19*A,.24*A,O.shutter,.4),Dt(...pt(0,At+.08*A,0),Y,It,Rt,O.roof,.34),ct.push([O.x,K+At*.74,O.z])}else{let It=1.08*A,Rt=1.28*A,At=1.18*A;y("plaster",O.wall,...pt(0,At*.5+.08*A,0),It,At,Rt,Y),y("stone",14537406,...pt(0,.34*A,Rt*.5+.01),.38*A,.52*A,.05*A,Y),y("wood",5058849,...pt(0,.3*A,Rt*.5+.03),.26*A,.44*A,.04*A,Y),v("iron",3886429,...pt(0,.82*A,Rt*.5+.02),.16*A,.04*A,.16*A,new be().setFromAxisAngle(fi(0,1,0),Y).multiply(new be().setFromAxisAngle(fi(1,0,0),ze/2))),ie(...pt(-.24*A,.62*A,-Rt*.5),Y+ze,.16*A,.38*A,O.shutter,.08),ie(...pt(.24*A,.62*A,-Rt*.5),Y+ze,.16*A,.38*A,O.shutter,.08);for(let de of[-.48,.48])y("stone",14471614,...pt(de*A,.48*A,-Rt*.5-.05),.12*A,.92*A,.14*A,Y);Dt(...pt(0,At+.08*A,0),Y,It,Rt,O.roof,.42);let zt=pt(.44*A,1.18*A,-.32*A);y("plaster",O.wall,zt[0],zt[1],zt[2],.44*A,2.24*A,.44*A,Y),y("stone",14998214,zt[0],zt[1]+.75*A,zt[2],.49*A,.06*A,.49*A,Y);for(let de=0;de<4;de++){let T=Y+de*ze/2;y("iron",2437693,zt[0]+Yt(T)*.225*A,zt[1]+.92*A,zt[2]+ue(T)*.225*A,.14*A,.24*A,.04*A,T)}y("stone",14998214,zt[0],zt[1]+1.13*A,zt[2],.52*A,.06*A,.52*A,Y),r.add("copper",u,F,4818038,zt[0],zt[1]+1.46*A,zt[2],.3*A,.62*A,.3*A,Y+ze/8),V("iron",14461266,[zt[0],zt[1]+1.75*A,zt[2]],[zt[0],zt[1]+1.98*A,zt[2]],.016*A)}}for(let[O,K,A,Y]of[[-4.85,-2.85,-4.25,-4.85],[-1.15,-5.15,-1.28,-6.05],[2.42,-5.05,2.65,-5.95]])for(let mt=0;mt<9;mt++){let pt=mt/8,Ft=Ge(O,A,pt),It=Ge(K,Y,pt),Rt=Sn(Ft,It).y;y("stone",mt%2?14142904:13155751,Ft,Rt+.03,It,.46,.08,.19,wa(A-O,Y-K))}let gt=[];for(let[O,K]of[[0,1],[3,4],[4,5]]){let A=ct[O],Y=ct[K];if(!A||!Y)continue;V("wood",7103836,A,Y,.01);let yt=[],mt=[16183526,14701122,4756148,15911262,6200436];for(let pt=1;pt<=4;pt++){let Ft=pt/5,It=new Zt(new Be(.13,.16,.018),new te({color:mt[(O+pt)%mt.length],roughness:.9}));It.position.set(Ge(A[0],Y[0],Ft),Ge(A[1],Y[1],Ft)-.09,Ge(A[2],Y[2],Ft)),It.rotation.y=wa(Y[0]-A[0],Y[2]-A[2]),It.castShadow=!0,i.add(It),yt.push({m:It,phase:pt*1.3+O})}gt.push(...yt)}for(let O of sy){let K=Sn(O.x,O.z).y;if(O.kind==="cypress"){v("wood",6044968,O.x,K+.18,O.z,.05,.55);for(let A=0;A<8;A++){let Y=A/7,yt=Ge(.21,.05,Y**1.35)*(.85+.25*Yt(Y*ze));H(A%2?2970422:4024126,O.x,K+.36+Y*O.h*.78,O.z,yt,.26,yt,A*.8)}}else{let A=O.x+.1,Y=O.z-.06,yt=K+O.h*.54;V("wood",7031346,[O.x,K-.1,O.z],[A,yt,Y],.078),H(5405246,O.x-.08,K+.07,O.z+.1,.18,.11,.16,.4),H(6589252,O.x+.14,K+.06,O.z-.08,.14,.09,.15,1.2);for(let mt=0;mt<4;mt++){let pt=mt*1.57+.35,Ft=A+Yt(pt)*.36,It=Y+ue(pt)*.36,Rt=yt+.19;V("wood",7031346,[A,yt-.1,Y],[Ft,Rt,It],.036);for(let At=0;At<7;At++){let zt=At*.9+pt;H(At%2?4353849:6261058,Ft+Yt(zt)*.19,Rt+.09+e()*.11,It+ue(zt)*.19,.26+e()*.08,.13,.24,zt)}}H(5668926,A,yt+.34,Y,.42,.15,.38,0)}}for(let O=0;O<58;O++){let K=e()*12.6-6.3,A=e()*12.6-6.3,Y=Sn(K,A);Y.depth>-.08||en(K,A)<1.08||Y.y>2.38||Yt(K*1.8+A*1.3)<0||(H(O%3?5274686:7443782,K,Y.y+.06,A,.15+e()*.09,.09+e()*.05,.14+e()*.08,e()*6),O%5===0&&H(14901882,K+.05,Y.y+.13,A+.03,.055,.045,.055,0),O%7===0&&N(11116689,K+.12,Y.y-.02,A-.1,.16,.11,.14,e()*6))}for(let[O,K,A]of[[5.85,-4.95,.34],[6.12,-4.12,.28],[5.48,-3.35,.26],[6.22,-5.68,.32],[4.88,-5.95,.25]]){let Y=Sn(O,K).y;N(10458759,O,Y-.06,K,A*1.4,A*.8,A*1.2,O+K)}r.flush();let Pt=new Ee;Pt.name="coast-sailboat";let kt=new Zt(new Mn(1,22,12),new te({color:9190441,roughness:.7}));kt.scale.set(.56,.15,.21),kt.castShadow=!0,Pt.add(kt);let se=new Zt(new Be(.96,.045,.34),new te({color:16051680,roughness:.8}));se.position.y=.08,Pt.add(se);let Le=new Zt(new hn(.016,.022,1.32,10),S);Le.position.set(.04,.68,0),Le.castShadow=!0,Pt.add(Le);let Xe=new Zt(new hn(.012,.012,.58,8),S);Xe.rotation.z=ze/2,Xe.position.set(-.25,.24,0),Pt.add(Xe);function ge(O,K){let A=new xe;A.setAttribute("position",new $t(O,3)),A.computeVertexNormals();let Y=new Zt(A,new te({color:K,side:Pe,roughness:.88}));Y.castShadow=!0,Pt.add(Y)}ge([.03,.24,0,-.49,.26,-.06,.03,1.26,0],16644074),ge([.06,.24,0,.48,.22,.05,.06,1.08,0],14904124),i.add(Pt);let bn=[];for(let[O,K,A,Y,yt]of[[.12,-.38,.85,2846353,0],[-.82,.72,.28,13191734,2.1]]){let mt=new Ee,pt=new Zt(new Mn(1,16,10),new te({color:Y,roughness:.68}));pt.scale.set(.34,.1,.15),pt.castShadow=!0,mt.add(pt);let Ft=new Zt(new Be(.54,.032,.22),S);Ft.position.y=.05,mt.add(Ft);let It=new Zt(new Be(.09,.03,.2),new te({color:15984850,roughness:.8}));It.position.set(.05,.08,0),mt.add(It),i.add(mt),bn.push({g:mt,bx:O,bz:K,rot:A,phase:yt})}let Tn=new xe;Tn.setAttribute("position",new $t([0,0,.042,0,0,-.042,.14,.025,.018,0,0,-.042,.14,.025,-.032,.14,.025,.018,.14,.025,.018,.14,.025,-.032,.27,-.01,-.015],3)),Tn.computeVertexNormals();let vr=[];for(let O=0;O<6;O++){let K=new Ee,A=new Ce({color:16579574,side:Pe}),Y=new Zt(Tn,A);Y.scale.x=-1,K.add(Y);let yt=new Zt(Tn,A);K.add(yt);let mt=new Zt(new Mn(.032,6,5),A);mt.scale.set(1.6,.8,.8),K.add(mt),i.add(K),vr.push({gull:K,wl:Y,wr:yt,rad:1.9+O*.58,height:3.6+e()*1.6,speed:.32+O%3*.11,phase:O*1.12})}return O=>{tt.value=O,Pt.position.set(1.05+.22*Yt(.48*O),qe+.06+.022*Yt(1.9*O),.85+.18*ue(.48*O)),Pt.rotation.set(.055*Yt(1.8*O),-.48+.18*Yt(.48*O),.04*Yt(2.1*O));for(let K of bn)K.g.position.set(K.bx,qe+.04+.018*Yt(1.7*O+K.phase),K.bz),K.g.rotation.set(.045*Yt(1.5*O+K.phase),K.rot+.04*Yt(.7*O+K.phase),.055*ue(1.9*O+K.phase));for(let K of vr){let A=O*K.speed+K.phase;K.gull.position.set(Yt(A)*K.rad,K.height+.24*Yt(A*2.2),ue(A)*K.rad-.4),K.gull.rotation.y=A+ze/2;let Y=.38*Yt(O*5.4+K.phase*2.1);K.wl.rotation.z=Y,K.wr.rotation.z=-Y}for(let K of gt)K.m.rotation.z=.09*Yt(O*2.1+K.phase);ee.emissiveIntensity=1+.35*Yt(O*1.9)}}var Zf=["\u91D1\u8272\u9EA6\u7530","\u6625\u65E5\u82B1\u56ED","\u6D77\u6EE8\u516C\u8DEF","\u79CB\u65E5\u68EE\u6797","\u51AC\u65E5\u96EA\u539F","\u661F\u7A7A\u4E4B\u591C","\u5F90\u5DDE\u5370\u8C61"],Rh=["#2b4258","#906579","#24759c","#92482a","#557793","#192366","#1c2b56"],ly=[0,8761172,14337936,11887654,15005439,2377334,4284507],cy=[[-10,7,-4],[-10,7,-4],[-8.8,8.6,6.2],[-10,7,-4],[-10,7,-4],[-10,7,-4],[-9,10,5]],hy=[13886975,13886975,12576511,13886975,13886975,13886975,6061769],uy=[15904137,15904137,15253909,15904137,15904137,15904137,4078156],{sin:Kf,cos:$y,PI:Qy}=Math;function Jf(i,t,e,n){let s=new Ee,r=new Ee;i.add(s),s.add(r);let o=new Set(i.children),{height:a,groundMesh:l,cliffMesh:c,weather:h}=e(i,t);for(let $ of[...i.children])!o.has($)&&!$.isLight&&($===l||!$.isInstancedMesh&&$.isMesh&&!$.isPoints?s:r).add($);let u=l.geometry,f=u.attributes.color,d=u.attributes.position,g=c?.geometry,_=i.children.find($=>$.isHemisphereLight),m=i.children.at(-1),p=document.querySelector("nav"),b=document.querySelector("select"),S=document.querySelector("small"),x=-1,F=0,P=1,L=0,D=0,y=Zf.map(($,E)=>{let I=document.createElement("button");return I.textContent=$,I.onclick=()=>v(E),p.append(I),b.add(new Option($,E)),I});function v($){F=$,b.value=$,y.forEach((E,I)=>E.setAttribute("aria-pressed",I===$))}b.onchange=()=>v(+b.value);let N=Gf(l,r,c),H=new Map([[0,{isSummer:!0,geometry:u,cliffGeometry:g,extra:new Ee,animate:()=>{}}]]),V=($,E)=>ke.smoothstep(en($,E),.92,2.04)*2.18*Math.exp(-(($+5.25)**2/3.6+(E+5.1)**2/4.3));function tt($){if(H.has($))return H.get($);let E=new Ee,I=73+$,U=()=>(I=I*16807%2147483647)/2147483647,R=new vt(12047082),G=f.clone(),Z=new vt(ly[$]),J=new vt,_t=u.clone(),lt=_t.attributes.position,Lt=$===1?[[.07,.47,1.63,.76]]:$===5?[[.54,.59,1.35,.93]]:[];for(let Gt=0;Gt<lt.count;Gt++){let Ct=lt.getX(Gt),Qt=lt.getZ(Gt),Bt=en(Ct,Qt);if($===2){let C=Sn(Ct,Qt);lt.setY(Gt,C.y),G.setXYZ(Gt,C.color.r,C.color.g,C.color.b);continue}if($===6){let C=Pn(Ct,Qt);lt.setY(Gt,C.y),G.setXYZ(Gt,C.color.r,C.color.g,C.color.b);continue}for(let[C,w,Q,ft]of Lt){let M=Math.hypot((Ct-C)/Q,(Qt-w)/ft);if(M<1.2){let k=ke.smoothstep(M,.84,1.02),ot=lt.getY(Gt),q=$===1?.73:$===5?.78:.81;lt.setY(Gt,ke.lerp(q-.31+.39*k,ot,ke.smoothstep(M,1.02,1.2)))}}J.fromBufferAttribute(f,Gt),$===4&&J.lerp(R,.63),J.lerp(Z,ke.smoothstep(Bt,.61,.98)).multiplyScalar(.91+.13*U()+.09*Kf(Ct*2+Kf(Qt*3))),G.setXYZ(Gt,J.r,J.g,J.b)}lt.needsUpdate=!0,_t.computeVertexNormals(),_t.setAttribute("color",G);let z=$===2&&g?Yf(g,Ts):$===6&&g?jf(g,Ts):g,oe=$===6?Xf(E,a,U,Ts):$===2?qf(E,a,U,Ts):zf($,E,a,U),Vt={geometry:_t,cliffGeometry:z,extra:E,animate:oe};return H.set($,Vt),Vt}let st,et;function xt($){let E=tt($);if(st===E)return;st&&s.remove(st.extra),st=E,s.add(E.extra),l.geometry=E.geometry,c&&E.cliffGeometry&&(c.geometry=E.cliffGeometry),r.visible=$===0,et={color:t.color.clone(),sun:t.intensity,sky:_.intensity,rim:m?.intensity??1.25,sunPos:t.position.clone(),hemiCol:_.color.clone(),hemiGnd:_.groundColor.clone()},t.color.set([16769709,16772062,16771522,16762235,14740479,9612799,10404095][$]),t.intensity=[3.05,3,3.25,3,2.4,1.45,1.85][$],_.intensity=$===5?.68:$===6?1.04:$===2?1.52:1.48;let I=$===5?.43:$===2?1.15:$===6?.95:1.25;m&&(m.intensity=I),et.to={color:t.color.clone(),sun:t.intensity,sky:_.intensity,rim:I,sunPos:new B(...cy[$]),hemiCol:new vt(hy[$]),hemiGnd:new vt(uy[$])}}let rt=[6,1,2,3,4,5];function St(){if(!rt.length)return;let $=()=>{tt(rt.shift()),St()};globalThis.requestIdleCallback?requestIdleCallback($,{timeout:800}):typeof window<"u"&&setTimeout($,140)}let wt=globalThis.location?.search?.includes("instant=1"),Ut=globalThis.location?.search?.match(/sweep=([0-9.]+)/),ut=Ut?Math.max(0,Math.min(1,parseFloat(Ut[1]))):null;return St(),v(0),($,E,I)=>{E.parent!==s&&s.add(E),(x<0||P>1&&F!==x)&&(D=x,x=F,tt(x),P=D<0||wt||globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?1:0,S.textContent=Zf[x]+" \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2"),L+=$;let U=ut!==null&&D>=0&&x!==D?ut:Math.min(1,P);(x===0||D===0&&U<1)&&h($,E),U<1&&tt(D).animate(L),tt(x).animate(L),xt(x);let R=U;N(n,H.get(D),H.get(x),R);let G=J=>ke.lerp(et[J],et.to[J],R);t.color.lerpColors(et.color,et.to.color,R),t.position.lerpVectors(et.sunPos,et.to.sunPos,R),_.color.lerpColors(et.hemiCol,et.to.hemiCol,R),_.groundColor.lerpColors(et.hemiGnd,et.to.hemiGnd,R),t.intensity=G("sun"),_.intensity=G("sky"),m&&(m.intensity=G("rim"));let Z=P<1&&F!==x?.18:2.65;return P=P>=1?2:Math.min(1,P+I/Z),{progress:R,old:Rh[D]||Rh[x],next:Rh[x]}}}function $f(i,t,e,n){let s=new ni(1,1,{depthTexture:new sr(1,1),type:i.extensions.has("EXT_color_buffer_float")?Ss:ei}),r={value:1},o={value:new vt},a={value:new vt},l=new rr,c=new Ki(-1,1,1,-1,0,1),h=new Ht,u={value:20};l.add(new Zt(new vn(2,2),new ln({uniforms:{wipe:r,before:o,after:a,photo:{value:s.texture},depthMap:{value:s.depthTexture},resolution:{value:h},focus:u},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 v;uniform sampler2D photo,depthMap;uniform vec2 resolution;uniform float focus;
 uniform float wipe;uniform vec3 before,after;
 float depth(sampler2D depthMap,vec2 p){return 10./(100.-texture2D(depthMap,p).r*99.9);}
 vec3 grade(sampler2D photo,sampler2D depthMap,vec3 bg){
 vec4 base=texture2D(photo,v);if(base.a<.001)return bg;
 float z=depth(depthMap,v),occlusion=0.;
 for(int i=0;i<10;i++){
 float a=float(i)*2.4;vec2 off=vec2(cos(a),sin(a))/resolution;
 float dz=z-depth(depthMap,v+off*(2.+float(i)*.78));
 occlusion+=smoothstep(.045,.26,dz)*(1.-smoothstep(.32,.95,dz));
 }
 vec3 col=base.rgb*(1.-.045*occlusion);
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
 }`})));let f=new B;return d=>{i.getDrawingBufferSize(h),s.setSize(h.x,h.y),e.updateMatrixWorld(),u.value=-f.copy(n.position).applyMatrix4(e.matrixWorldInverse).z,r.value=d.progress,o.value.set(d.old),a.value.set(d.next),i.setRenderTarget(s),i.render(t,e),i.setRenderTarget(null),i.render(l,c)}}var si=i=>document.querySelector(i),os=new qo({canvas:si("canvas"),antialias:!0,alpha:!0}),mi=new rr,Bn=new Je(36,1,.1,100),_n=new va(Bn,os.domElement);os.localClippingEnabled=!0;os.setPixelRatio(Math.min(devicePixelRatio,1.5));os.shadowMap.enabled=!0;os.shadowMap.type=wc;mi.background=new vt(10083322);mi.fog=new Zo(12446463,.036);Bn.position.set(4,3.6,10);_n.target.set(0,2.4,0);_n.enablePan=!1;_n.maxPolarAngle=1.56;_n.minDistance=6;_n.maxDistance=17;_n.enableDamping=!0;window.onresize=()=>{Bn.aspect=innerWidth/innerHeight,Bn.fov=Math.max(39,2*Math.atan(.41/Bn.aspect)*57.3),Bn.updateProjectionMatrix(),os.setSize(innerWidth,innerHeight,!1)};window.onresize();mi.add(new ca(16775935,16768970,1.85));var ki=new ts(16773074,2.25);ki.position.set(5,9,4);ki.castShadow=!0;ki.shadow.mapSize.set(1536,1536);ki.shadow.normalBias=.018;mi.add(ki);var di=1386558,As=16775920,yr=14952992,gr=16749586,fy=10140361,Ch=(...i)=>new B(...i);function nd(i,t,e,n,s){return i.add(t),t.position.set(e,n,s),t}function xr(i,...t){return nd(i,new Ee,...t)}function Ca(i,t,e,...n){let s=nd(i,new Zt(t,new te({color:e,roughness:.55})),...n);return s.castShadow=s.receiveShadow=!0,s}var dy=new Mn(1,36,24);function rn(i,t,e,n,s,r,o,a){let l=Ca(i,dy,t,e,n,s);return l.scale.set(r,o,a),l}function Qf(i,t,e,n,s,r,o,a){return Ca(i,new Be(r,o,a),t,e,n,s)}function Ea(i,t,e){let n=Ch(...t),s=Ch(...e);return i.position.lerpVectors(n,s,.5),i.scale.y=n.distanceTo(s),i.quaternion.setFromUnitVectors(Ch(0,1,0),s.sub(n).normalize()),i}function ss(i,t,e,n,s=.055){return Ea(Ca(i,new hn(s,s,1,16),t,0,0,0),e,n)}function Lh(i,t,e,n,s,r,o){return Ca(i,new sa(r,o,14,72),t,e,n,s)}var je=xr(mi,0,0,0),un=xr(je,0,0,0),id=[],Dh=[];for(let i of[-1,1]){let t=xr(je,i*1.55,1,0);id.push(t),Lh(t,di,0,0,0,.91,.09),Lh(t,As,0,0,0,.833,.032),rn(t,di,0,0,0,.12,.12,.18);for(let s=0;s<18;s++){let r=s*Math.PI/9;ss(t,fy,[0,0,.06*(-1)**s],[.82*Math.cos(r),.82*Math.sin(r),0],.013)}Qf(t,gr,0,.68,0,.075,.16,.05);for(let s of[[-1.55,1,-.43,2.08],[-1.55,1,0,.94],[1.55,1,1.1,2.19]])ss(je,yr,[s[0],s[1],i*.136],[s[2],s[3],0],.048);let e=i*.35;Dh.push([i,ss(je,gr,[0,0,0],[1,0,0],.09),ss(je,gr,[0,0,0],[1,0,0],.072),ss(je,di,[0,0,0],[1,0,0],.045),xr(je,0,0,e)]);let n=Dh.at(-1)[4];Qf(n,di,0,0,0,.36,.07,.27);for(let s=-1;s<=1;s++)rn(n,gr,.075,.096,s*.075,.24,.075,.085).rotation.y=-s*.2}for(let[i,t,e,n]of[[0,.94,-.55,2.42],[0,.94,1.1,2.12],[-.44,2.07,1.1,2.12],[1.19,1.94,.99,2.57]])ss(je,yr,[i,t,0],[e,n,0],.078);var Uh=xr(je,0,.94,.164),py=Lh(Uh,di,0,0,0,.215,.045);new Ma().parseAsync(Rf.buffer,"").then(({scene:i})=>{i.rotation.x=Math.PI/2,i.traverse(t=>{t.isMesh&&(t.material=new te({color:14192946,metalness:.54,roughness:.33}),t.castShadow=t.receiveShadow=!0)}),Uh.add(i),py.visible=!1}).catch(console.error);ss(je,di,[0,.94,-.23],[0,.94,.23],.043);rn(je,di,-.58,2.42,0,.49,.11,.31);ss(je,di,[.99,2.57,-.63],[.99,2.57,.63]);rn(je,gr,1,2.68,.24,.105,.1,.105);rn(un,As,-.46,2.97,0,1.03,.66,.63).rotation.z=.19;rn(un,As,.05,3.59,0,.446,.87,.43).rotation.z=-.18;rn(un,As,.26,4.24,0,.65,.63,.6);rn(un,16745248,1.12,3.88,0,1.01,.36,.415).rotation.z=.19;rn(un,gr,1.38,4.16,0,1.08,.14,.46).rotation.z=-.055;rn(un,yr,.17,4.67,0,.65,.36,.61);rn(un,yr,.71,4.63,0,.54,.062,.54);rn(un,As,.15,5.02,0,.085,.065,.085);rn(un,yr,.032,3.55,0,.54,.185,.51);var sd=xr(un,-.32,3.6,0);for(let i=0;i<14;i++)rn(sd,yr,-i*.115,0,0,.155,.135,.062);for(let i of[-1,1]){rn(un,di,.55,4.39,i*.513,.105,.14,.07),rn(un,As,.59,4.44,i*.562,.036,.041,.027),rn(un,di,-1.36,3.04,i*.19,.58,.16,.21).rotation.z=-.32,rn(un,15003638,.075,2.99,i*.54,1.04,.276,.206).rotation.z=-.38;for(let t=0;t<3;t++)rn(un,As,-.34+t*.22,3.03-t*.08,i*.694,.29,.094,.072).rotation.z=-.39}mi.background=null;mi.fog=null;Bn.position.set(12,13,21);_n.target.set(0,1.65,0);_n.maxDistance=45;_n.minDistance=9;ki.position.set(8,13,6);Object.assign(ki.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.1,far:40});ki.shadow.camera.updateProjectionMatrix();je.scale.setScalar(.85);var my=Jf(mi,ki,Bf,Bn);var gy=$f(os,mi,Bn,je),rs=0,pi=!0,io;si("input").oninput=i=>si("output").value=i.target.value+" km/h";si("#play").onclick=function(){pi=!pi,this.textContent=pi?"\u2161":"\u25B6",this.ariaLabel=pi?"\u6682\u505C":"\u7EE7\u7EED"};si("#bell").onclick=()=>{io??=new AudioContext;for(let i of[0,.14]){let t=io.createOscillator(),e=io.createGain(),n=io.currentTime+i;t.frequency.value=i?1520:1890,e.gain.setValueAtTime(.13,n),e.gain.exponentialRampToValueAtTime(1e-4,n+.8),t.connect(e).connect(io.destination),t.start(n),t.stop(n+.81)}};var _y=new da,ri=new URLSearchParams(location.search),rd=ri.get("bench"),Ra=performance.now(),td=Ra,so=[],Ih=0,Ph=0,ed=Ra,xy=performance.memory?.usedJSHeapSize||0,_r=null;rd&&(_r=document.createElement("div"),_r.style.cssText="position:fixed;top:10px;left:50%;transform:translateX(-50%);background:rgba(11,25,45,.88);color:#ffdf89;font:12px monospace;padding:6px 12px;border-radius:12px;border:1px solid #ffffff45;z-index:99;pointer-events:none;white-space:nowrap",document.body.append(_r));os.setAnimationLoop(()=>{let i=Math.min(.05,_y.getDelta());pi&&(rs+=i*si("input").value*.27);let t=rs*.65;Uh.rotation.z=-t,Of(je,rs*.85);let e=my(pi?i:0,je,i);id.forEach(n=>n.rotation.z=-rs),un.position.y=.035*Math.sin(2*t),sd.children.forEach((n,s)=>n.position.y=s*.013+.08*Math.sin(rs*2-s*.49));for(let[n,s,r,o,a]of Dh){let l=n*.34*Math.cos(t),c=.94-n*.34*Math.sin(t),h=n*.35;a.position.set(l,c,h);let u=[-.4,2.54+un.position.y,h],f=[l-.09,c+.12,h],d=f[0]-u[0],g=f[1]-u[1],_=Math.hypot(d,g),m=Math.sqrt(.99**2-_*_/4)/_,p=[u[0]+d/2-g*m,u[1]+g/2+d*m,h];Ea(s,u,p),Ea(r,p,f),Ea(o,[0,.94,n*.21],[l,c,n*.24])}if(_n.update(),gy(e),_r){let n=performance.now(),s=n-td;if(td=n,n-Ra>3e3){so.push(s),so.length>120&&so.shift(),s>Ih&&(Ih=s);let r=[...so].sort((h,u)=>h-u),o=r[r.length>>1]||s,a=o>0?(1e3/o).toFixed(1):"0.0",l=performance.memory?.usedJSHeapSize||0,c=l?` | heap ${(l/1048576).toFixed(1)}MB (\u0394${((l-xy)/1048576).toFixed(1)})`:"";_r.textContent=`FPS\u4E2D\u4F4D ${a} | \u4E2D\u4F4D ${o.toFixed(1)}ms | \u6700\u957F ${Ih.toFixed(1)}ms | \u91C7\u6837 ${so.length}${c}`}else _r.textContent=`\u9884\u70ED\u4E2D... ${((n-Ra)/1e3).toFixed(1)}s`;if(rd==="cycle"&&Ph<21&&n-ed>1200){ed=n,Ph++;let r=si("select");r.value=String(Ph%7),r.onchange?.()}}});globalThis.__pelican={cam:Bn,ctrl:_n,bike:je,scene:mi,setTime(i){rs=i},setPaused(i){pi=!i;let t=si("#play");t.textContent=pi?"\u2161":"\u25B6",t.ariaLabel=pi?"\u6682\u505C":"\u7EE7\u7EED"},setRiderVisible(i){je.visible=i},setCamera(i,t){Bn.position.set(...i),_n.target.set(...t),_n.update()},getState:()=>({t:rs,run:pi,speed:+si("input").value,camPos:Bn.position.toArray(),target:_n.target.toArray(),bikePos:je.position.toArray(),sceneLabel:si("small").textContent})};ri.has("t")&&(rs=parseFloat(ri.get("t"))||0);ri.get("paused")==="1"&&globalThis.__pelican.setPaused(!0);ri.get("rider")==="0"&&(je.visible=!1);if(ri.has("cam")){let i=ri.get("cam").split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&Bn.position.set(...i)}if(ri.has("target")){let i=ri.get("target").split(",").map(Number);i.length===3&&i.every(Number.isFinite)&&_n.target.set(...i)}_n.update();if(ri.has("scene")){let i=parseInt(ri.get("scene"),10);if(i>=0&&i<=6){let t=si("select");t.value=String(i),t.onchange?.()}}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
